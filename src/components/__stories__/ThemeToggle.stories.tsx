import type { Meta, StoryObj } from '@storybook/react'
import { ThemeProvider } from 'next-themes'
import { ThemeToggle } from '../ThemeToggle'

/**
 * ThemeToggle depends on `next-themes`, so each story wraps it in its own
 * ThemeProvider. Clicking the button switches the `dark` class on <html>,
 * just like in the app.
 */
const meta = {
	title: 'Components/ThemeToggle',
	component: ThemeToggle,
	tags: ['autodocs'],
	decorators: [
		(Story, { parameters }) => (
			<ThemeProvider
				attribute='class'
				defaultTheme={parameters.initialTheme ?? 'light'}
				enableSystem={false}
				storageKey={`sb-theme-toggle-${parameters.initialTheme ?? 'light'}`}
			>
				<Story />
			</ThemeProvider>
		),
	],
} satisfies Meta<typeof ThemeToggle>

export default meta
type Story = StoryObj<typeof meta>

export const Light: Story = {
	parameters: { initialTheme: 'light' },
}

export const Dark: Story = {
	parameters: {
		initialTheme: 'dark',
		themes: { themeOverride: 'dark' },
	},
}
