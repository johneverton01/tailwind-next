import type { Meta, StoryObj } from '@storybook/react'
import { fn } from '@storybook/test'
import { LogOut } from 'lucide-react'
import { Button } from '../Button'

const meta = {
	title: 'Components/Button',
	component: Button,
	tags: ['autodocs'],
	args: {
		children: 'Save',
		onClick: fn(),
	},
	argTypes: {
		variant: {
			control: 'inline-radio',
			options: ['primary', 'outline', 'ghost'],
		},
		disabled: { control: 'boolean' },
	},
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
	args: { variant: 'primary' },
}

export const Outline: Story = {
	args: { variant: 'outline', children: 'Cancel' },
}

export const Ghost: Story = {
	args: {
		variant: 'ghost',
		children: <LogOut className='h-5 w-5 text-zinc-500' />,
	},
}

export const Disabled: Story = {
	args: { disabled: true },
}

export const DarkPrimary: Story = {
	args: { variant: 'primary' },
	parameters: { themes: { themeOverride: 'dark' } },
}

export const DarkOutline: Story = {
	args: { variant: 'outline', children: 'Cancel' },
	parameters: { themes: { themeOverride: 'dark' } },
}

export const DarkGhost: Story = {
	args: {
		variant: 'ghost',
		children: <LogOut className='h-5 w-5' />,
	},
	parameters: { themes: { themeOverride: 'dark' } },
}
