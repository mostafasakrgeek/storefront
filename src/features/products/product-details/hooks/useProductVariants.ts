import { useState, useMemo, useEffect } from 'react';
import type { Product, ProductVariation, ProductAttribute } from '../types/index';

interface UseProductVariantsReturn {
  selectedOptions: Record<number, number>;
  matchedVariation: ProductVariation | null;
  selectionComplete: boolean;
  currentPrice: number;
  currentSku: string;
  currentVariantStock: number;
  availableOptionsMap: Record<number, Set<number>>;
  handleOptionChange: (attributeId: number, optionId: number) => void;
  resetSelections: () => void;
}

function findMatchedVariation(
  variations: ProductVariation[],
  selectedOptionIds: number[]
): ProductVariation | null {
  const selectedSet = new Set(selectedOptionIds);

  return (
    variations.find((v) => {
      if (v.attribute_tag_ids.length !== selectedSet.size) return false;
      return v.attribute_tag_ids.every((id) => selectedSet.has(id));
    }) ?? null
  );
}

/**
 * Get the selected options (attributeId -> optionId) from a variation's attribute_tag_ids
 */
function extractVariationOptions(
  variation: ProductVariation,
  attributes: ProductAttribute[]
): Record<number, number> {
  const result: Record<number, number> = {};

  attributes.forEach((attr) => {
    const selectedOptionId = attr.options.find((opt) =>
      variation.attribute_tag_ids.includes(opt.id)
    )?.id;

    if (selectedOptionId) {
      result[attr.id] = selectedOptionId;
    }
  });

  return result;
}

/**
 * Get the initial default variant selection
 * Priority: default_variation_id with quantity > 0, or next variant with quantity > 0
 */
function getDefaultVariantSelection(
  product: Product | null
): Record<number, number> {
  if (!product || !product.is_variant || product.variations.length === 0) {
    return {};
  }

  let selectedVariation: ProductVariation | null = null;

  // If default_variation_id is provided, try to use it
  if (product.default_variation_id) {
    const defaultVariation = product.variations.find(
      (v) => v.id === product.default_variation_id
    );

    // Use default variant if it exists and has stock
    if (defaultVariation && defaultVariation.quantity > 0) {
      selectedVariation = defaultVariation;
    } else if (defaultVariation && defaultVariation.quantity === 0) {
      // Fallback: find the first variant with quantity > 0
      selectedVariation =
        product.variations.find((v) => v.quantity > 0) ?? null;
    }
  } else {
    // No default_variation_id, use first variant with stock
    selectedVariation = product.variations.find((v) => v.quantity > 0) ?? null;
  }

  if (!selectedVariation) {
    return {};
  }

  return extractVariationOptions(selectedVariation, product.attributes);
}

function getAvailableOptionIds(
  attributes: ProductAttribute[],
  variations: ProductVariation[],
  selectedOptions: Record<number, number>,
  currentAttributeId: number
): Set<number> {
  // Collect option IDs selected on every OTHER attribute
  const otherSelectedIds = Object.entries(selectedOptions)
    .filter(([attrId]) => Number(attrId) !== currentAttributeId)
    .map(([, optId]) => optId);

  const available = new Set<number>();

  variations.forEach((v) => {
    const matchesOthers = otherSelectedIds.every((id) =>
      v.attribute_tag_ids.includes(id)
    );
    if (!matchesOthers) return;

    const attr = attributes.find((a) => a.id === currentAttributeId);
    attr?.options.forEach((opt) => {
      if (v.attribute_tag_ids.includes(opt.id)) {
        available.add(opt.id);
      }
    });
  });

  return available;
}

export function useProductVariants(product: Product | null): UseProductVariantsReturn {
  // { attributeId: selectedOptionId }  e.g. { 1: 1, 2: 2 } = Size:Small + Color:Blue
  const [selectedOptions, setSelectedOptions] = useState<Record<number, number>>({});

  // Initialize with default variant on mount
  useEffect(() => {
    const initialSelection = getDefaultVariantSelection(product);
    setSelectedOptions(initialSelection);
  }, [product?.id]); // Only re-run if product ID changes

  const selectedOptionIds = Object.values(selectedOptions);

  // Find the variation that exactly matches current selections (or null)
  const matchedVariation = useMemo(
    () =>
      product?.is_variant && product.variations.length
        ? findMatchedVariation(product.variations, selectedOptionIds)
        : null,
    [product, selectedOptionIds]
  );

  // Are all attributes selected?
  const selectionComplete =
    product != null && selectedOptionIds.length === product.attributes.length;

  // Current price: use matched variation's price if available, else base price
  const currentPrice = matchedVariation?.price ?? product?.price ?? 0;

  // Current SKU
  const currentSku = matchedVariation?.sku ?? product?.sku ?? '';

  // Current stock for the selected variant
  const currentVariantStock = matchedVariation?.quantity ?? product?.quantity ?? 0;

  // Per-attribute available options map (for disabling)
  const availableOptionsMap = useMemo(() => {
    if (!product) return {};
    const map: Record<number, Set<number>> = {};
    product.attributes.forEach((attr) => {
      map[attr.id] = getAvailableOptionIds(
        product.attributes,
        product.variations,
        selectedOptions,
        attr.id
      );
    });
    return map;
  }, [product, selectedOptions]);

  // Select or deselect an option
  const handleOptionChange = (attributeId: number, optionId: number) => {
    setSelectedOptions((prev) => {
      // Toggle off if clicking the already-selected option
      if (prev[attributeId] === optionId) {
        const next = { ...prev };
        delete next[attributeId];
        return next;
      }
      return { ...prev, [attributeId]: optionId };
    });
  };

  // Reset all selections
  const resetSelections = () => setSelectedOptions({});

  return {
    selectedOptions,        // { attrId: optionId }
    matchedVariation,       // the resolved variation object or null
    selectionComplete,      // true when every attribute has a pick
    currentPrice,           // reactive price
    currentSku,             // reactive SKU
    currentVariantStock,           // reactive stock count
    availableOptionsMap,    // { attrId: Set<optionId> } — for disabling
    handleOptionChange,     // call this from ProductColors / ProductSize
    resetSelections,
  };
}