import * as SelectPrimitive from '@radix-ui/react-select'
import type { Meta, StoryObj } from '@storybook/react'
import { SelectItem } from '../Form/Select/SelectItem'

const meta = {
	title: 'Components/Form/Select/SelectItem',
	component: SelectItem,
	tags: ['autodocs'],
	args: {
		value: 'br',
		text: 'Brazil',
	},
	render: (args) => (
		<SelectPrimitive.Root open value='br'>
			<SelectPrimitive.Trigger className='sr-only'>
				<SelectPrimitive.Value />
			</SelectPrimitive.Trigger>
			<SelectPrimitive.Content
				position='popper'
				className='w-72 rounded-lg border border-zinc-200 bg-white shadow-sm'
			>
				<SelectPrimitive.Viewport>
					<SelectItem {...args} />
				</SelectPrimitive.Viewport>
			</SelectPrimitive.Content>
		</SelectPrimitive.Root>
	),
} satisfies Meta<typeof SelectItem>

export default meta
type Story = StoryObj<typeof meta>

export const Selected: Story = {}

export const NotSelected: Story = {
	args: { value: 'us', text: 'United States' },
}

export const DarkSelected: Story = {
	parameters: { themes: { themeOverride: 'dark' } },
}
