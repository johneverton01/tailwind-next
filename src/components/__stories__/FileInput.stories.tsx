import type { Meta, StoryObj } from '@storybook/react'
import * as FileInput from '../Form/FileInput'

const meta = {
	title: 'Components/Form/FileInput',
	component: FileInput.Root,
	tags: ['autodocs'],
	decorators: [
		(Story) => (
			<div className='w-[32rem]'>
				<Story />
			</div>
		),
	],
} satisfies Meta<typeof FileInput.Root>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
	render: (args) => (
		<FileInput.Root {...args}>
			<FileInput.Trigger />
			<FileInput.FileList />
			<FileInput.Control multiple />
		</FileInput.Root>
	),
}

export const SingleFile: Story = {
	render: (args) => (
		<FileInput.Root {...args}>
			<FileInput.Trigger />
			<FileInput.FileList />
			<FileInput.Control />
		</FileInput.Root>
	),
}

export const WithImagePreview: Story = {
	render: (args) => (
		<FileInput.Root {...args} className='flex items-start gap-5'>
			<FileInput.ImagePreview />
			<FileInput.Trigger />
			<FileInput.Control accept='image/*' />
		</FileInput.Root>
	),
}

export const Dark: Story = {
	...Default,
	parameters: { themes: { themeOverride: 'dark' } },
}

export const DarkWithImagePreview: Story = {
	...WithImagePreview,
	parameters: { themes: { themeOverride: 'dark' } },
}
