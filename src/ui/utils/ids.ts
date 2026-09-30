export const getId = (
  value: string | { _id?: string } | null | undefined,
): string => {
  if (!value) return ''

  if (typeof value === 'string') {
    return value
  }

  return String(value._id ?? '')
}