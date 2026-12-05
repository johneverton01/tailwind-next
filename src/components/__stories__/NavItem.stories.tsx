import type { Meta, StoryObj } from '@storybook/react'
import { BarChart, Home, Users } from 'lucide-react'
import { NavItem } from '../Sidebar/MainNavigation/NavItem'

const icons = { Home, BarChart, Users }

const meta = {
	title: 'Components/Sidebar/NavItem',
	component: NavItem,
	tags: ['autodocs'],
	args: {
		title: 'Home',
		icon: Home,
	},
	argTypes: {
		icon: {
			options: Object.keys(icons),
			mapping: icons,
			control: 'select',
		},
	},
	decorators: [
		(Story) => (
			<div className='w-72'>
				<Story />
			</div>
		),
	],
} satisfies Meta<typeof NavItem>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Dashboard: Story = {
	args: { title: 'Dashboard', icon: BarChart },
}

export const Dark: Story = {
	parameters: { themes: { themeOverride: 'dark' } },
}
