import axios from 'axios'
import type { AxiosRequestConfig, AxiosResponse } from 'axios'

export const USER_API =
  import.meta.env.NODE_ENV === 'production'
    ? import.meta.env.VITE_API_URL_PROD
    : import.meta.env.VITE_API_URL

type RequestOptions = Omit<AxiosRequestConfig, 'baseURL'>

export const client = (options: RequestOptions = {}) => {
  const defaultOptions = {
    baseURL: USER_API,
    timeout: 60 * 2 * 1000, // Waiting 2 min
    ...options
    // axios interceptors at AppRouter.tsx to add Header authorization token when logged in
  }

  return {
    get: <T = unknown>(url: string, options: RequestOptions = {}) =>
      axios.get(url, { ...defaultOptions, ...options }),
    post: <T = unknown, D = unknown>(
      url: string,
      data: D,
      options: RequestOptions = {}
    ) =>
      axios.post(url, data, { ...defaultOptions, ...options }),
    put: <T = unknown, D = unknown>(
      url: string,
      data: D,
      options: RequestOptions = {}
    ) =>
      axios.put(url, data, { ...defaultOptions, ...options }),
    delete: <T = unknown>(url: string, options: RequestOptions = {}) =>
      axios.delete(url, { ...defaultOptions, ...options })
  }
}

export const clientDownloadFile = (
  url: string,
  params: Record<string, string | number | boolean> = {},
  timeout = 60 * 10 * 1000 // 10 minutes
): Promise<AxiosResponse<Blob>> => {
  // options should have url and params values
  return axios({
    baseURL: USER_API,
    method: 'get',
    responseType: 'blob',
    timeout,
    url,
    params
  })
}

export const clientUploadFile = (
  url: string,
  file: Blob,
  customParams: Record<string, string | Blob> = {}
): Promise<AxiosResponse<unknown>> => {
  const formData = new FormData()
  formData.append('file', file)
  for (const [key, value] of Object.entries(customParams)) {
    formData.append(key, value)
  }
  return axios({
    baseURL: USER_API,
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data'
    },
    method: 'post',
    url
  })
}
