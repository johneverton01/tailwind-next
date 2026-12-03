import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Textarea } from '../Form/Textarea'

describe('Textarea', () => {
	it('renders a textarea', () => {
		render(<Textarea placeholder='Bio' />)

		expect(screen.getByRole('textbox')).toBeInTheDocument()
	})

	it('applies the default styles', () => {
		render(<Textarea />)

		expect(screen.getByRole('textbox')).toHaveClass('min-h-[120px]', 'resize-y')
	})

	it('accepts user input', async () => {
		render(<Textarea />)

		const textarea = screen.getByRole('textbox')
		await userEvent.type(textarea, 'Hello world')

		expect(textarea).toHaveValue('Hello world')
	})

	it('forwards native props', () => {
		render(<Textarea id='bio' defaultValue='Initial' disabled />)

		const textarea = screen.getByRole('textbox')
		expect(textarea).toHaveAttribute('id', 'bio')
		expect(textarea).toHaveValue('Initial')
		expect(textarea).toBeDisabled()
	})
})
