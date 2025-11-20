export const normalizeColor = (c?: string | null) => {
  if (!c) return undefined;
  const trimmed = c.trim();
  return trimmed.startsWith("#") ? trimmed : `#${trimmed}`;
};