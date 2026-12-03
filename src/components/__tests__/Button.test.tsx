import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Button } from '../Button'

describe('Button', () => {
	it('renders its children', () => {
		render(<Button>Save</Button>)

		expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument()
	})

	it('uses the primary variant by default', () => {
		render(<Button>Save</Button>)

		expect(screen.getByRole('button')).toHaveClass('bg-violet-600')
	})

	it('applies the outline variant', () => {
		render(<Button variant='outline'>Cancel</Button>)

		const button = screen.getByRole('button')
		expect(button).toHaveClass('border', 'border-zinc-300')
		expect(button).not.toHaveClass('bg-violet-600')
	})

	it('applies the ghost variant', () => {
		render(<Button variant='ghost'>Ghost</Button>)

		const button = screen.getByRole('button')
		expect(button).toHaveClass('shadow-none', 'text-zinc-500')
		expect(button).not.toHaveClass('bg-violet-600')
	})

	it('merges a custom className', () => {
		render(<Button className='w-full'>Save</Button>)

		expect(screen.getByRole('button')).toHaveClass('w-full', 'bg-violet-600')
	})

	it('forwards native button props', () => {
		render(
			<Button type='submit' form='settings'>
				Save
			</Button>,
		)

		const button = screen.getByRole('button')
		expect(button).toHaveAttribute('type', 'submit')
		expect(button).toHaveAttribute('form', 'settings')
	})

	it('calls onClick when clicked', async () => {
		const onClick = vi.fn()
		render(<Button onClick={onClick}>Save</Button>)

		await userEvent.click(screen.getByRole('button'))

		expect(onClick).toHaveBeenCalledTimes(1)
	})

	it('does not call onClick when disabled', async () => {
		const onClick = vi.fn()
		render(
			<Button onClick={onClick} disabled>
				Save
			</Button>,
		)

		await userEvent.click(screen.getByRole('button'))

		expect(onClick).not.toHaveBeenCalled()
	})
})
