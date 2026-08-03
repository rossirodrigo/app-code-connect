import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AuthLayout } from './AuthLayout'

describe('AuthLayout', () => {
  it('renders the media slot and children content', () => {
    render(
      <AuthLayout media={<div>hero media</div>}>
        <div>form content</div>
      </AuthLayout>,
    )
    expect(screen.getByText('hero media')).toBeInTheDocument()
    expect(screen.getByText('form content')).toBeInTheDocument()
  })

  it('exposes a single main landmark', () => {
    render(
      <AuthLayout media={<div>hero media</div>}>
        <div>form content</div>
      </AuthLayout>,
    )
    expect(screen.getByRole('main')).toBeInTheDocument()
  })
})
