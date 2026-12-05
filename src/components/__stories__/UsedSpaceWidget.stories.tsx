import type { Meta, StoryObj } from '@storybook/react'
import { UsedSpaceWidget } from '../Sidebar/UsedSpaceWidget'

const meta = {
	title: 'Components/Sidebar/UsedSpaceWidget',
	component: UsedSpaceWidget,
	tags: ['autodocs'],
	decorators: [
		(Story) => (
			<div className='w-72'>
				<Story />
			</div>
		),
	],
} satisfies Meta<typeof UsedSpaceWidget>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Dark: Story = {
	parameters: { themes: { themeOverride: 'dark' } },
}
