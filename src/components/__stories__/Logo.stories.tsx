import type { Meta, StoryObj } from '@storybook/react'
import { Logo } from '../Sidebar/logo'

const meta = {
	title: 'Components/Sidebar/Logo',
	component: Logo,
	tags: ['autodocs'],
} satisfies Meta<typeof Logo>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Dark: Story = {
	parameters: { themes: { themeOverride: 'dark' } },
}
