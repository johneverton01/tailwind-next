import * as Tabs from '@radix-ui/react-tabs'
import type { Meta, StoryObj } from '@storybook/react'
import { TabItem } from '../SettingsTabs/TabItem'

const meta = {
	title: 'Components/SettingsTabs/TabItem',
	component: TabItem,
	tags: ['autodocs'],
	args: {
		value: 'tab1',
		title: 'My details',
		isSelected: false,
	},
	render: (args) => (
		<Tabs.Root value={args.isSelected ? args.value : undefined}>
			<Tabs.List className='flex items-center gap-4 border-b border-zinc-200'>
				<TabItem {...args} />
			</Tabs.List>
		</Tabs.Root>
	),
} satisfies Meta<typeof TabItem>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Selected: Story = {
	args: { isSelected: true },
}

export const DarkSelected: Story = {
	args: { isSelected: true },
	parameters: { themes: { themeOverride: 'dark' } },
}
