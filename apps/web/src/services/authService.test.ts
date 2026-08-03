import { describe, expect, it, vi } from 'vitest'
import { apiClient } from './apiClient'
import { getMe, login, register } from './authService'

vi.mock('./apiClient', () => ({
  apiClient: {
    post: vi.fn(),
    get: vi.fn(),
  },
}))

const mockedApiClient = vi.mocked(apiClient, true)

describe('authService', () => {
  it('register posts to /auth/register with the payload and returns the response data', async () => {
    const responseData = { accessToken: 'token', user: { id: '1', name: 'Ana', email: 'ana@test.com' } }
    mockedApiClient.post.mockResolvedValueOnce({ data: responseData })

    const payload = { name: 'Ana', email: 'ana@test.com', password: 'secret1' }
    const result = await register(payload)

    expect(mockedApiClient.post).toHaveBeenCalledWith('/auth/register', payload)
    expect(result).toEqual(responseData)
  })

  it('login posts to /auth/login with the payload and returns the response data', async () => {
    const responseData = { accessToken: 'token', user: { id: '1', name: 'Ana', email: 'ana@test.com' } }
    mockedApiClient.post.mockResolvedValueOnce({ data: responseData })

    const payload = { email: 'ana@test.com', password: 'secret1' }
    const result = await login(payload)

    expect(mockedApiClient.post).toHaveBeenCalledWith('/auth/login', payload)
    expect(result).toEqual(responseData)
  })

  it('login propagates errors from the api client', async () => {
    const error = new Error('Invalid credentials')
    mockedApiClient.post.mockRejectedValueOnce(error)

    await expect(login({ email: 'ana@test.com', password: 'wrong' })).rejects.toThrow(
      'Invalid credentials',
    )
  })

  it('getMe fetches /auth/me and returns the response data', async () => {
    const user = { id: '1', name: 'Ana', email: 'ana@test.com' }
    mockedApiClient.get.mockResolvedValueOnce({ data: user })

    const result = await getMe()

    expect(mockedApiClient.get).toHaveBeenCalledWith('/auth/me')
    expect(result).toEqual(user)
  })
})
