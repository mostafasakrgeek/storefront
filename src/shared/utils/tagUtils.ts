export function filterExcludedTags(
  tags: Array<{ name: string; id: string }>,
  excludeTagNames: string[] = []
) {
  return tags.filter((tag) => {
    const normalizedTagName = tag.name.toLowerCase().trim();
    return !excludeTagNames.some(
      (excludeName) => excludeName.toLowerCase().trim() === normalizedTagName
    );
  });
}

export function getTagBgColor(tagName: string): string {
  const normalizedName = tagName.toLowerCase();
  const colorMap: Record<string, string> = {
    hot: '#EE5858',
    'best seller': '#2db224',
    'out of stock': '#929FA5',
  };
  return colorMap[normalizedName] || 'var(--color-primary)';
}
