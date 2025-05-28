import axios, { AxiosRequestConfig, AxiosResponse } from 'axios'

const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api'

// Configuração base do axios
const axiosInstance = axios.create({
  baseURL: baseUrl,
  withCredentials: true,
  timeout: 10000 // 10 segundos de timeout
})

// Interceptor para tratamento de erros
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Lança o erro no formato esperado
    if (error.response) {
      throw error.response.data || error.response
    }
    throw error
  }
)

/**
 * Interface para a configuração da requisição
 */
interface RequestConfig extends Omit<AxiosRequestConfig, 'url' | 'method'> {
  url: string
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'
}

/**
 * Tipo para o segundo parâmetro das funções (opções adicionais)
 */
export type SecondParameter<T> = T extends (first: any, second: infer P) => any
  ? P
  : never

/**
 * Fetcher customizado usando Axios que adapta a resposta para o formato esperado
 * @template T Tipo dos dados retornados pela API
 */
export const customFetcher = async <T>(
  config: RequestConfig,
  options: AxiosRequestConfig = {}
): Promise<T> => {
  // Mescla as configurações
  const mergedConfig: AxiosRequestConfig = {
    ...config,
    ...options,
    // Se options tem headers, mescla com os headers do config
    headers: {
      ...config.headers,
      ...options.headers
    }
  }

  // Remove a barra inicial se existir, pois o baseURL já termina com /api
  const cleanUrl = config.url.startsWith('/') ? config.url.slice(1) : config.url
  mergedConfig.url = cleanUrl

  try {
    const response: AxiosResponse = await axiosInstance(mergedConfig)

    return response.data as unknown as T
  } catch (error) {
    // O interceptor já trata os erros, então apenas relança
    throw error
  }
}
