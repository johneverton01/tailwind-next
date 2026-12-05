import type { Meta, StoryObj } from '@storybook/react'
import { Profile } from '../Sidebar/Profile'

const meta = {
	title: 'Components/Sidebar/Profile',
	component: Profile,
	tags: ['autodocs'],
	decorators: [
		(Story) => (
			<div className='w-72'>
				<Story />
			</div>
		),
	],
} satisfies Meta<typeof Profile>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Dark: Story = {
	parameters: { themes: { themeOverride: 'dark' } },
}
