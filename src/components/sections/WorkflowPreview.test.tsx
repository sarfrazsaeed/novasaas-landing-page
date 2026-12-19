import { describe, expect, it } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import WorkflowPreview from './WorkflowPreview'

describe('WorkflowPreview', () => {
  it('switches workflows and runs every step locally', async () => {
    const user = userEvent.setup()
    render(<WorkflowPreview />)
    await user.click(screen.getByRole('button', { name: 'Client onboarding' }))
    expect(
      screen.getByRole('heading', { name: 'Client onboarding' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Inspect Contract signed' }),
    ).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Run sample' }))
    expect(screen.getByRole('button', { name: 'Running…' })).toBeDisabled()
    await waitFor(
      () =>
        expect(screen.getByRole('status')).toHaveTextContent(
          'All three steps passed.',
        ),
      { timeout: 3500 },
    )
    expect(screen.getByText('129')).toBeInTheDocument()
    expect(screen.getByText('3/3')).toBeInTheDocument()
  })
  it('resets an in-progress sample when another workflow is selected', async () => {
    const user = userEvent.setup()
    render(<WorkflowPreview />)
    await user.click(screen.getByRole('button', { name: 'Run sample' }))
    await user.click(screen.getByRole('button', { name: 'Weekly reporting' }))
    expect(screen.getByRole('status')).toHaveTextContent(
      'Weekly reporting ready to run',
    )
    expect(screen.getByRole('button', { name: 'Run sample' })).toBeEnabled()
    expect(screen.getByText('0/3')).toBeInTheDocument()
  })
  it('inspects a selected step, expands its payload and resets the simulator', async () => {
    const user = userEvent.setup()
    render(<WorkflowPreview />)
    const node = screen.getByRole('button', {
      name: 'Inspect Enrich & qualify',
    })
    await user.click(node)
    expect(node).toHaveAttribute('aria-pressed', 'true')
    await user.click(screen.getByRole('button', { name: 'Sample payload' }))
    expect(screen.getByText(/"score": 84/)).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Reset sample' }))
    expect(
      screen.getByRole('button', { name: 'Inspect New lead received' }),
    ).toHaveAttribute('aria-pressed', 'true')
    expect(
      screen.getByRole('button', { name: 'Sample payload' }),
    ).toHaveAttribute('aria-expanded', 'false')
  })
})
