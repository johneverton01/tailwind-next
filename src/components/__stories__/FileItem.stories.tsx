import type { Meta, StoryObj } from '@storybook/react'
import { FileItem } from '../Form/FileInput/FileItem'

const meta = {
	title: 'Components/Form/FileInput/FileItem',
	component: FileItem,
	tags: ['autodocs'],
	args: {
		name: 'Tech design requirements.pdf',
		size: 1024 * 200,
	},
	argTypes: {
		state: {
			control: 'inline-radio',
			options: ['progress', 'complete', 'error'],
		},
	},
	decorators: [
		(Story) => (
			<div className='w-[32rem]'>
				<Story />
			</div>
		),
	],
} satisfies Meta<typeof FileItem>

export default meta
type Story = StoryObj<typeof meta>

export const Progress: Story = {
	args: { state: 'progress' },
}

export const Complete: Story = {
	args: { state: 'complete' },
}

export const ErrorState: Story = {
	args: { state: 'error' },
}

export const DarkProgress: Story = {
	args: { state: 'progress' },
	parameters: { themes: { themeOverride: 'dark' } },
}

export const DarkComplete: Story = {
	args: { state: 'complete' },
	parameters: { themes: { themeOverride: 'dark' } },
}

export const DarkError: Story = {
	args: { state: 'error' },
	parameters: { themes: { themeOverride: 'dark' } },
}
