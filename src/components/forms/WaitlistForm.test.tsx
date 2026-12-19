import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import WaitlistForm from './WaitlistForm'
import * as mockApi from '../../lib/mockApi'

describe('WaitlistForm', () => {
  it('shows a validation error when submitted empty', async () => {
    const user = userEvent.setup()
    render(<WaitlistForm />)

    await user.click(screen.getByRole('button', { name: /join the waitlist/i }))

    expect(await screen.findByRole('alert')).toHaveTextContent(
      /enter your email/i,
    )
  })

  it('shows a validation error for an invalid email', async () => {
    const user = userEvent.setup()
    render(<WaitlistForm />)

    await user.type(screen.getByLabelText(/work email/i), 'not-an-email')
    await user.click(screen.getByRole('button', { name: /join the waitlist/i }))

    expect(await screen.findByRole('alert')).toHaveTextContent(/valid email/i)
  })

  it('disables the submit button while submitting and reaches a success state', async () => {
    const user = userEvent.setup()
    let resolveSubmit: () => void = () => {}
    vi.spyOn(mockApi, 'mockJoinWaitlist').mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveSubmit = resolve
        }),
    )

    render(<WaitlistForm />)

    await user.type(screen.getByLabelText(/work email/i), 'jane@example.com')
    await user.click(screen.getByRole('button', { name: /join the waitlist/i }))

    const submitButton = await screen.findByRole('button', { name: /joining/i })
    expect(submitButton).toBeDisabled()

    resolveSubmit()

    expect(await screen.findByRole('status')).toHaveTextContent(
      /demo complete/i,
    )
    expect(mockApi.mockJoinWaitlist).toHaveBeenCalledWith('jane@example.com')
  })
})
