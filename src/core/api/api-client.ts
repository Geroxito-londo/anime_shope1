import axios, { type AxiosError } from 'axios'

import { API_BASE_URL, REQUEST_TIMEOUT } from '@/core/config/api.config'

const readableMessage = (error: AxiosError<{ message?: string }>) => {
  const apiMessage = error.response?.data?.message
  if (apiMessage) return apiMessage
  if (error.response?.status) return `Error HTTP ${error.response.status}.`
  return error.message || 'No fue posible completar la solicitud.'
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: REQUEST_TIMEOUT,
})

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error)) {
      return Promise.reject(new Error(readableMessage(error)))
    }

    return Promise.reject(
      error instanceof Error ? error : new Error('Error desconocido.'),
    )
  },
)
