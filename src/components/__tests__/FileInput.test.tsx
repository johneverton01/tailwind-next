import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import * as FileInput from '../Form/FileInput'
import { FileItem } from '../Form/FileInput/FileItem'

// jsdom does not implement the Web Animations API used by auto-animate
vi.mock('@formkit/auto-animate/react', () => ({
	useAutoAnimate: () => [() => {}],
}))

function createFile(name: string, size = 1024, type = 'image/png') {
	const file = new File(['x'], name, { type })
	Object.defineProperty(file, 'size', { value: size })
	return file
}

function getFileInput(container: HTMLElement) {
	return container.querySelector('input[type="file"]') as HTMLInputElement
}

describe('FileItem', () => {
	it('renders name and formatted size in progress state', () => {
		render(<FileItem name='photo.png' size={2048} />)

		expect(screen.getByText('photo.png')).toBeInTheDocument()
		expect(screen.getByText('2.0KB')).toBeInTheDocument()
		expect(screen.getByText('80%')).toBeInTheDocument()
		expect(screen.getByRole('button')).toBeInTheDocument()
	})

	it('renders 100% and no delete button in complete state', () => {
		render(<FileItem name='photo.png' size={2048} state='complete' />)

		expect(screen.getByText('100%')).toBeInTheDocument()
		expect(screen.queryByRole('button')).not.toBeInTheDocument()
	})

	it('renders the error message and retry button in error state', () => {
		render(<FileItem name='photo.png' size={2048} state='error' />)

		expect(
			screen.getByText('Upload failed, please try again.'),
		).toBeInTheDocument()
		expect(
			screen.getByRole('button', { name: 'Try again' }),
		).toBeInTheDocument()
		expect(screen.queryByText('2.0KB')).not.toBeInTheDocument()
	})
})

describe('FileInput', () => {
	it('links the trigger label to the hidden input', () => {
		const { container } = render(
			<FileInput.Root>
				<FileInput.Trigger />
				<FileInput.Control />
			</FileInput.Root>,
		)

		const input = getFileInput(container)
		expect(screen.getByText('Click to upload')).toBeInTheDocument()
		expect(screen.getByLabelText(/Click to upload/)).toBe(input)
		expect(input).toHaveClass('sr-only')
	})

	it('shows the placeholder avatar when no file is selected', () => {
		const { container } = render(
			<FileInput.Root>
				<FileInput.ImagePreview />
			</FileInput.Root>,
		)

		expect(container.querySelector('img')).not.toBeInTheDocument()
		expect(container.querySelector('svg')).toBeInTheDocument()
	})

	it('shows an image preview after selecting a file', async () => {
		const { container } = render(
			<FileInput.Root>
				<FileInput.ImagePreview />
				<FileInput.Control />
			</FileInput.Root>,
		)

		await userEvent.upload(getFileInput(container), createFile('avatar.png'))

		expect(container.querySelector('img')).toHaveAttribute('src')
	})

	it('lists selected files', async () => {
		const { container } = render(
			<FileInput.Root>
				<FileInput.Control />
				<FileInput.FileList />
			</FileInput.Root>,
		)

		await userEvent.upload(getFileInput(container), createFile('doc.png', 1024))

		expect(screen.getByText('doc.png')).toBeInTheDocument()
		expect(screen.getByText('1.0KB')).toBeInTheDocument()
	})

	it('replaces files when multiple is false', async () => {
		const { container } = render(
			<FileInput.Root>
				<FileInput.Control />
				<FileInput.FileList />
			</FileInput.Root>,
		)
		const input = getFileInput(container)

		await userEvent.upload(input, createFile('first.png'))
		await userEvent.upload(input, createFile('second.png'))

		expect(screen.queryByText('first.png')).not.toBeInTheDocument()
		expect(screen.getByText('second.png')).toBeInTheDocument()
	})

	it('accumulates files when multiple is true', async () => {
		const { container } = render(
			<FileInput.Root>
				<FileInput.Control multiple />
				<FileInput.FileList />
			</FileInput.Root>,
		)
		const input = getFileInput(container)

		await userEvent.upload(input, [createFile('a.png'), createFile('b.png')])
		await userEvent.upload(input, createFile('c.png'))

		expect(screen.getByText('a.png')).toBeInTheDocument()
		expect(screen.getByText('b.png')).toBeInTheDocument()
		expect(screen.getByText('c.png')).toBeInTheDocument()
	})
})
