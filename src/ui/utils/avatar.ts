export const avatarWithFallback = (
  avatar: string | null | undefined,
  fallback: string,
): string =>
  avatar && avatar.trim() !== '' ? avatar : fallback