import type { Meta, StoryObj } from '@storybook/react'
import { MainNavigation } from '../Sidebar/MainNavigation'

const meta = {
	title: 'Components/Sidebar/MainNavigation',
	component: MainNavigation,
	tags: ['autodocs'],
	decorators: [
		(Story) => (
			<div className='w-72'>
				<Story />
			</div>
		),
	],
} satisfies Meta<typeof MainNavigation>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Dark: Story = {
	parameters: { themes: { themeOverride: 'dark' } },
}
