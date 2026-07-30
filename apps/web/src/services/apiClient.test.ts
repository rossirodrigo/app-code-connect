import { AxiosError, AxiosHeaders } from 'axios'
import { afterEach, describe, expect, it } from 'vitest'
import { apiClient } from './apiClient'
import { clearToken, getToken, setToken } from './tokenStorage'

// Reach into axios's internal interceptor chain to unit-test the handlers
// directly, since there's no request actually leaving in these tests.
type InterceptorHandler<T> = { fulfilled: (value: T) => T; rejected?: (error: unknown) => unknown }
function getRequestInterceptor() {
  const manager = (apiClient.interceptors.request as unknown as {
    handlers: InterceptorHandler<import('axios').InternalAxiosRequestConfig>[]
  })
  return manager.handlers[0]
}
function getResponseInterceptor() {
  const manager = (apiClient.interceptors.response as unknown as {
    handlers: InterceptorHandler<unknown>[]
  })
  return manager.handlers[0]
}

describe('apiClient', () => {
  afterEach(() => {
    clearToken()
  })

  it('attaches the Authorization header when a token is stored', () => {
    setToken('my-token')
    const config = { headers: new AxiosHeaders() }
    const result = getRequestInterceptor().fulfilled(config as never)
    expect(result.headers.Authorization).toBe('Bearer my-token')
  })

  it('does not attach an Authorization header when no token is stored', () => {
    const config = { headers: new AxiosHeaders() }
    const result = getRequestInterceptor().fulfilled(config as never)
    expect(result.headers.Authorization).toBeUndefined()
  })

  it('clears the stored token on a 401 response', async () => {
    setToken('my-token')
    const error = new AxiosError('Unauthorized', undefined, undefined, undefined, {
      status: 401,
      data: {},
      statusText: 'Unauthorized',
      headers: {},
      config: {} as never,
    })

    await expect(getResponseInterceptor().rejected?.(error)).rejects.toBe(error)
    expect(getToken()).toBeNull()
  })

  it('leaves the stored token when the error is not a 401', async () => {
    setToken('my-token')
    const error = new AxiosError('Server error', undefined, undefined, undefined, {
      status: 500,
      data: {},
      statusText: 'Internal Server Error',
      headers: {},
      config: {} as never,
    })

    await expect(getResponseInterceptor().rejected?.(error)).rejects.toBe(error)
    expect(getToken()).toBe('my-token')
  })
})
