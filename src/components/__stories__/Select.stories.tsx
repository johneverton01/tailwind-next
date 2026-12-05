import type { Meta, StoryObj } from '@storybook/react'
import { fn } from '@storybook/test'
import { Select } from '../Form/Select'
import { SelectItem } from '../Form/Select/SelectItem'

const meta = {
	title: 'Components/Form/Select',
	component: Select,
	tags: ['autodocs'],
	args: {
		placeholder: 'Select a country...',
		onValueChange: fn(),
		children: (
			<>
				<SelectItem value='br' text='Brazil' />
				<SelectItem value='us' text='United States' />
				<SelectItem value='pt' text='Portugal' />
			</>
		),
	},
	argTypes: {
		children: { control: false },
	},
	decorators: [
		(Story) => (
			<div className='w-80'>
				<Story />
			</div>
		),
	],
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithDefaultValue: Story = {
	args: { defaultValue: 'br' },
}

export const Open: Story = {
	args: { defaultOpen: true },
	decorators: [
		(Story) => (
			<div className='h-60'>
				<Story />
			</div>
		),
	],
}

export const Dark: Story = {
	parameters: { themes: { themeOverride: 'dark' } },
}

export const DarkOpen: Story = {
	...Open,
	args: { defaultOpen: true, defaultValue: 'br' },
	parameters: { themes: { themeOverride: 'dark' } },
}
