import type { Meta, StoryObj } from '@storybook/react'
import { Textarea } from '../Form/Textarea'

const meta = {
	title: 'Components/Form/Textarea',
	component: Textarea,
	tags: ['autodocs'],
	args: {
		placeholder: 'Write a short introduction...',
	},
	decorators: [
		(Story) => (
			<div className='w-96'>
				<Story />
			</div>
		),
	],
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithValue: Story = {
	args: {
		defaultValue:
			"I'm a Product Designer based in Melbourne, Australia. I specialise in UX/UI design, brand strategy, and Webflow development.",
	},
}

export const Disabled: Story = {
	args: { disabled: true, defaultValue: 'Read only content' },
}

export const Dark: Story = {
	parameters: { themes: { themeOverride: 'dark' } },
}

export const DarkWithValue: Story = {
	...WithValue,
	parameters: { themes: { themeOverride: 'dark' } },
}
