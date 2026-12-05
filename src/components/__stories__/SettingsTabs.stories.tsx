import type { Meta, StoryObj } from '@storybook/react'
import { SettingsTabs } from '../SettingsTabs'

const meta = {
	title: 'Components/SettingsTabs',
	component: SettingsTabs,
	tags: ['autodocs'],
} satisfies Meta<typeof SettingsTabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Dark: Story = {
	parameters: { themes: { themeOverride: 'dark' } },
}
