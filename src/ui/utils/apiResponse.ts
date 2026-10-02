export const getArrayResponse = <Value,>(response: unknown): Value[] => {
  if (Array.isArray(response)) return response as Value[]
  if (
    response &&
    typeof response === 'object' &&
    'data' in response &&
    Array.isArray(response.data)
  ) {
    return response.data as Value[]
  }
  return []
}