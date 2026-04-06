export function formatPrice(value: number, currency?: string) {
  if (value === undefined || value === null || isNaN(value)) {
    return `${currency || ''} 0`;
  }
  return `${currency} ${value.toLocaleString()}`;
}

export function formatNumber(value: number): string {
  if (value === undefined || value === null || isNaN(value)) {
    return '0';
  }
  return value.toLocaleString();
}

export function getDiscountPercent(price: number, originalPrice?: number): number {
  if (typeof originalPrice !== 'number' || originalPrice <= 0 || originalPrice <= price) {
    return 0;
  }

  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export const formatPriceFixed2 = (value: number, currency: string) => {
  if (value === undefined || value === null || Number.isNaN(value)) {
    return `${currency} 0.00`;
  }

  const fixed = value.toFixed(2); // keeps trailing zeros
  const [intPart, decPart] = fixed.split('.');
  const localizedInt = Number(intPart).toLocaleString('en-US');

  return `${currency} ${localizedInt}.${decPart}`;
};
