import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renders the skip link and main content region', () => {
    render(<App />)
    expect(screen.getByText('Skip to content')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
  })
})
