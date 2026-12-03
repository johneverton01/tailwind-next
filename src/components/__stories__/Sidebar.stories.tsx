import type { Meta, StoryObj } from '@storybook/react'
import { Sidebar } from '../Sidebar'

const meta = {
	title: 'Components/Sidebar',
	component: Sidebar,
	tags: ['autodocs'],
	parameters: {
		layout: 'fullscreen',
	},
	decorators: [
		(Story) => (
			<div className='flex min-h-screen w-80'>
				<Story />
			</div>
		),
	],
} satisfies Meta<typeof Sidebar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
