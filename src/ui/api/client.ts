const API_URL = 'http://localhost:3000/api'

export const apiClient = async (
  endpoint: string,
  options?: RequestInit
) => {
  const token = localStorage.getItem('token')

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && {
        Authorization: `Bearer ${token}`,
      }),
      ...options?.headers,
    },
  })

  if (!response.ok) {
    const error = await response.json()

    console.log('Api error:', response.status, error)

    throw new Error(error.message || 'Request failed')
  }

  return response.json()
}