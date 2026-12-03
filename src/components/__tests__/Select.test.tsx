import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Select } from '../Form/Select'
import { SelectItem } from '../Form/Select/SelectItem'

function renderSelect(props: Partial<Parameters<typeof Select>[0]> = {}) {
	return render(
		<Select placeholder='Select a country...' {...props}>
			<SelectItem value='br' text='Brazil' />
			<SelectItem value='us' text='United States' />
		</Select>,
	)
}

describe('Select', () => {
	it('renders the placeholder', () => {
		renderSelect()

		expect(screen.getByRole('combobox')).toHaveTextContent(
			'Select a country...',
		)
	})

	it('does not show options while closed', () => {
		renderSelect()

		expect(screen.queryByRole('option')).not.toBeInTheDocument()
	})

	it('opens and lists the options when clicked', async () => {
		renderSelect()

		await userEvent.click(screen.getByRole('combobox'))

		expect(screen.getByRole('listbox')).toBeInTheDocument()
		expect(screen.getByRole('option', { name: 'Brazil' })).toBeInTheDocument()
		expect(
			screen.getByRole('option', { name: 'United States' }),
		).toBeInTheDocument()
	})

	it('selects an option and calls onValueChange', async () => {
		const onValueChange = vi.fn()
		renderSelect({ onValueChange })

		await userEvent.click(screen.getByRole('combobox'))
		await userEvent.click(screen.getByRole('option', { name: 'Brazil' }))

		expect(onValueChange).toHaveBeenCalledWith('br')
		expect(screen.getByRole('combobox')).toHaveTextContent('Brazil')
	})

	it('renders the selected default value', () => {
		renderSelect({ defaultValue: 'us' })

		expect(screen.getByRole('combobox')).toHaveTextContent('United States')
	})
})
