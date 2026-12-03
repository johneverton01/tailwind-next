import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import * as Input from '../input'

describe('Input', () => {
	it('renders root, prefix and control', () => {
		render(
			<Input.Root data-testid='root'>
				<Input.Prefix data-testid='prefix'>@</Input.Prefix>
				<Input.Control placeholder='Search...' />
			</Input.Root>,
		)

		expect(screen.getByTestId('root')).toBeInTheDocument()
		expect(screen.getByTestId('prefix')).toHaveTextContent('@')
		expect(screen.getByPlaceholderText('Search...')).toBeInTheDocument()
	})

	it('applies the default styles to root and control', () => {
		render(
			<Input.Root data-testid='root'>
				<Input.Control placeholder='Name' />
			</Input.Root>,
		)

		expect(screen.getByTestId('root')).toHaveClass('rounded-lg', 'border')
		expect(screen.getByPlaceholderText('Name')).toHaveClass('flex-1')
	})

	it('allows typing in the control', async () => {
		const onChange = vi.fn()
		render(
			<Input.Root>
				<Input.Control placeholder='Name' onChange={onChange} />
			</Input.Root>,
		)

		const input = screen.getByPlaceholderText('Name')
		await userEvent.type(input, 'John')

		expect(input).toHaveValue('John')
		expect(onChange).toHaveBeenCalledTimes(4)
	})

	it('forwards native input props', () => {
		render(
			<Input.Root>
				<Input.Control id='email' type='email' defaultValue='a@b.com' />
			</Input.Root>,
		)

		const input = screen.getByDisplayValue('a@b.com')
		expect(input).toHaveAttribute('id', 'email')
		expect(input).toHaveAttribute('type', 'email')
	})
})
