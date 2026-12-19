import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('App', () => {
  it('renders the skip link and main content region', () => {
    render(<App />)
    expect(screen.getByText('Skip to content')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
  })
})

describe('Page interactions', () => {
  it('switches pricing between monthly and yearly and expands FAQ', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /yearly/i }))
    expect(
      screen.getByText('$288 per year · illustrative pricing'),
    ).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Monthly' }))
    expect(
      screen.getAllByText('Billed monthly · illustrative pricing'),
    ).toHaveLength(2)
    const question = screen.getByRole('button', {
      name: 'Can I try a sample without signing up?',
    })
    await user.click(question)
    expect(question).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(/Every step is simulated locally/i)).toBeVisible()
    await user.click(question)
    expect(question).toHaveAttribute('aria-expanded', 'false')
  })
  it('opens and closes mobile navigation when a link is selected', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Open navigation' }))
    const nav = screen.getByRole('navigation', { name: 'Mobile navigation' })
    await user.click(within(nav).getByText('Pricing'))
    expect(
      screen.queryByRole('navigation', { name: 'Mobile navigation' }),
    ).not.toBeInTheDocument()
  })
})
