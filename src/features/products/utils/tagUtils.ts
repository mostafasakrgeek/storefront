export interface Tag {
  id: number;
  name: string;
}

/**
 * Normalizes tag name by ensuring first character is uppercase
 */
export function normalizeTagName(tagName: string): string {
  if (!tagName || tagName.length === 0) return tagName;
  return tagName.charAt(0).toUpperCase() + tagName.slice(1).toLowerCase();
}

/**
 * Filters tags by excluding specified tag names (case-insensitive, whitespace-trimmed)
 */
export function filterExcludedTags(tags: Tag[] = [], excludeTagNames: string[] = []): Tag[] {
  return tags.filter((tag) => {
    const normalizedTagName = tag.name.toLowerCase().trim();
    return !excludeTagNames.some(
      (excludeName) => excludeName.toLowerCase().trim() === normalizedTagName
    );
  });
}

/**
 * Gets the background color for a tag based on its name
 */
export function getTagBgColor(tagName: string): string {
  const normalizedName = tagName.toLowerCase();
  const colorMap: Record<string, string> = {
    hot: '#EE5858',
    'best seller': '#2db224',
    'best sellers': '#2db224',
    'new arrivals': 'var(--color-primary)',
    'out of stock': '#929FA5',
  };
  return colorMap[normalizedName] || 'var(--color-primary)';
}

/**
 * Filters tags to only include Hot, Best Seller, or New Arrival tags
 */
export function filterSpecialTags(tags: Tag[] = []): {
  onImage: Tag[];
  newArrival: Tag | null;
} {
  const onImageTags: Tag[] = [];
  let newArrivalTag: Tag | null = null;

  tags.forEach((tag) => {
    const normalizedName = tag.name.toLowerCase().trim();
    if (
      normalizedName === 'hot' ||
      normalizedName === 'best seller' ||
      normalizedName === 'best sellers'
    ) {
      onImageTags.push(tag);
    } else if (normalizedName === 'new arrival' || normalizedName === 'new arrivals') {
      newArrivalTag = tag;
    }
  });

  return { onImage: onImageTags, newArrival: newArrivalTag };
}
