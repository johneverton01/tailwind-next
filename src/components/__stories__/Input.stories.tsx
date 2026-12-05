import type { Meta, StoryObj } from '@storybook/react'
import { Mail, Search } from 'lucide-react'
import * as Input from '../input'

const meta = {
	title: 'Components/Input',
	component: Input.Control,
	tags: ['autodocs'],
	args: {
		placeholder: 'Search...',
	},
	decorators: [
		(Story) => (
			<div className='w-80'>
				<Story />
			</div>
		),
	],
	render: (args) => (
		<Input.Root>
			<Input.Control {...args} />
		</Input.Root>
	),
} satisfies Meta<typeof Input.Control>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithValue: Story = {
	args: { defaultValue: 'CTO', id: 'role' },
}

export const WithPrefix: Story = {
	render: (args) => (
		<Input.Root>
			<Input.Prefix>
				<Search className='h-5 w-5 text-zinc-500' />
			</Input.Prefix>
			<Input.Control {...args} />
		</Input.Root>
	),
}

export const Email: Story = {
	args: {
		type: 'email',
		placeholder: 'you@example.com',
	},
	render: (args) => (
		<Input.Root>
			<Input.Prefix>
				<Mail className='h-5 w-5 text-zinc-500' />
			</Input.Prefix>
			<Input.Control {...args} />
		</Input.Root>
	),
}

export const Dark: Story = {
	...WithPrefix,
	parameters: { themes: { themeOverride: 'dark' } },
}
