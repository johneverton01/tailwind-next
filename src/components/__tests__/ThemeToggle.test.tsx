import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeProvider } from 'next-themes'
import { afterEach, describe, expect, it } from 'vitest'
import { ThemeToggle } from '../ThemeToggle'

function renderWithTheme(defaultTheme: 'light' | 'dark') {
	return render(
		<ThemeProvider
			attribute='class'
			defaultTheme={defaultTheme}
			enableSystem={false}
		>
			<ThemeToggle />
		</ThemeProvider>,
	)
}

const html = document.documentElement

describe('ThemeToggle', () => {
	afterEach(() => {
		localStorage.clear()
		html.className = ''
		html.removeAttribute('style')
	})

	it('shows the moon icon in light mode', () => {
		const { container } = renderWithTheme('light')

		expect(container.querySelector('.lucide-moon')).toBeInTheDocument()
		expect(container.querySelector('.lucide-sun')).not.toBeInTheDocument()
		expect(html).not.toHaveClass('dark')
	})

	it('shows the sun icon in dark mode', () => {
		const { container } = renderWithTheme('dark')

		expect(container.querySelector('.lucide-sun')).toBeInTheDocument()
		expect(container.querySelector('.lucide-moon')).not.toBeInTheDocument()
		expect(html).toHaveClass('dark')
	})

	it('switches from light to dark when clicked', async () => {
		const { container } = renderWithTheme('light')

		await userEvent.click(screen.getByRole('button'))

		expect(html).toHaveClass('dark')
		expect(container.querySelector('.lucide-sun')).toBeInTheDocument()
		expect(localStorage.getItem('theme')).toBe('dark')
	})

	it('switches from dark to light when clicked', async () => {
		const { container } = renderWithTheme('dark')

		await userEvent.click(screen.getByRole('button'))

		expect(html).not.toHaveClass('dark')
		expect(html).toHaveClass('light')
		expect(container.querySelector('.lucide-moon')).toBeInTheDocument()
		expect(localStorage.getItem('theme')).toBe('light')
	})

	it('renders a ghost button', () => {
		renderWithTheme('light')

		expect(screen.getByRole('button')).toHaveClass('shadow-none')
	})
})
