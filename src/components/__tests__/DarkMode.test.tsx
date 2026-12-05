import * as Tabs from '@radix-ui/react-tabs'
import { render, screen } from '@testing-library/react'
import { Home } from 'lucide-react'
import { describe, expect, it, vi } from 'vitest'
import { Button } from '../Button'
import * as FileInput from '../Form/FileInput'
import { FileItem } from '../Form/FileInput/FileItem'
import { Select } from '../Form/Select'
import { SelectItem } from '../Form/Select/SelectItem'
import { Textarea } from '../Form/Textarea'
import { SettingsTabs } from '../SettingsTabs'
import { TabItem } from '../SettingsTabs/TabItem'
import { Sidebar } from '../Sidebar'
import { NavItem } from '../Sidebar/MainNavigation/NavItem'
import { Profile } from '../Sidebar/Profile'
import { UsedSpaceWidget } from '../Sidebar/UsedSpaceWidget'
import { Logo } from '../Sidebar/logo'
import * as Input from '../input'

vi.mock('@formkit/auto-animate/react', () => ({
	useAutoAnimate: () => [() => {}],
}))

/**
 * Tailwind is configured with `darkMode: 'class'`, so dark styles apply when
 * an ancestor has the `dark` class. jsdom does not compute Tailwind CSS, so
 * these tests make sure every component ships its `dark:` variants and that
 * no malformed dark class slips in (e.g. `dar:` or classes glued together).
 */
function renderDark(ui: React.ReactElement) {
	return render(<div className='dark'>{ui}</div>)
}

function allClasses(container: HTMLElement) {
	return Array.from(container.querySelectorAll('[class]')).flatMap((el) =>
		(el.getAttribute('class') ?? '').split(/\s+/).filter(Boolean),
	)
}

function expectWellFormedDarkClasses(container: HTMLElement) {
	for (const cls of allClasses(container)) {
		// `dark` must only appear as a whole variant prefix
		if (cls.includes('dark')) {
			expect(cls, `malformed class "${cls}"`).toMatch(/(^|:)dark:|^dark$/)
		}
		expect(cls, `typo variant in "${cls}"`).not.toMatch(/(^|:)dar:/)
		expect(cls, `trailing dot in "${cls}"`).not.toMatch(/\.$/)
	}
}

describe('Dark mode', () => {
	describe('Button', () => {
		it.each([
			['primary', ['dark:bg-violet-500', 'dark:hover:bg-violet-600']],
			['outline', ['dark:border-zinc-700', 'dark:text-zinc-400']],
			['ghost', ['dark:text-zinc-400', 'dark:hover:bg-white/5']],
		] as const)('%s variant has dark styles', (variant, classes) => {
			renderDark(<Button variant={variant}>Label</Button>)

			expect(screen.getByRole('button')).toHaveClass(...classes)
		})
	})

	describe('Input', () => {
		it('root and control have dark styles', () => {
			const { container } = renderDark(
				<Input.Root data-testid='root'>
					<Input.Control placeholder='Search' />
				</Input.Root>,
			)

			expect(screen.getByTestId('root')).toHaveClass(
				'dark:border-zinc-700',
				'dark:bg-zinc-800',
			)
			expect(screen.getByPlaceholderText('Search')).toHaveClass(
				'dark:text-zinc-100',
				'dark:placeholder-zinc-400',
			)
			expectWellFormedDarkClasses(container)
		})
	})

	describe('Textarea', () => {
		it('has dark styles', () => {
			const { container } = renderDark(<Textarea />)

			expect(screen.getByRole('textbox')).toHaveClass(
				'dark:border-zinc-700',
				'dark:bg-zinc-800',
				'dark:text-zinc-100',
			)
			expectWellFormedDarkClasses(container)
		})
	})

	describe('Select', () => {
		it('trigger has dark styles', () => {
			const { container } = renderDark(
				<Select placeholder='Select...'>
					<SelectItem value='br' text='Brazil' />
				</Select>,
			)

			expect(screen.getByRole('combobox')).toHaveClass(
				'focus:ring-violet-100',
				'dark:border-zinc-700',
				'dark:bg-zinc-800',
			)
			expectWellFormedDarkClasses(container)
		})

		it('open content and items have dark styles', () => {
			render(
				<div className='dark'>
					<Select placeholder='Select...' defaultOpen>
						<SelectItem value='br' text='Brazil' />
					</Select>
				</div>,
			)

			expect(screen.getByRole('listbox')).toHaveClass('dark:bg-zinc-800')
			expect(screen.getByRole('option')).toHaveClass(
				'dark:data-[highlighted]:bg-zinc-700',
			)
			expect(screen.getByText('Brazil')).toHaveClass('dark:text-zinc-100')
			expectWellFormedDarkClasses(document.body)
		})
	})

	describe('FileInput', () => {
		it.each([
			['progress', 'dark:border-zinc-700'],
			['complete', 'dark:border-violet-300/30'],
			['error', 'dark:bg-error-500/5'],
		] as const)('FileItem %s state has dark styles', (state, cls) => {
			const { container } = renderDark(
				<FileItem name='file.png' size={1024} state={state} />,
			)

			expect(container.querySelector('.group')).toHaveClass(cls)
			expectWellFormedDarkClasses(container)
		})

		it('trigger and image preview have dark styles', () => {
			const { container } = renderDark(
				<FileInput.Root>
					<FileInput.ImagePreview />
					<FileInput.Trigger />
					<FileInput.Control />
				</FileInput.Root>,
			)

			expect(container.querySelector('label')).toHaveClass(
				'dark:border-zinc-800',
				'dark:hover:bg-zinc-800',
			)
			expect(container.querySelector('.rounded-full')).toHaveClass(
				'dark:bg-violet-500/10',
			)
			expectWellFormedDarkClasses(container)
		})
	})

	describe('SettingsTabs', () => {
		it('TabItem has dark styles for text, hover and active state', () => {
			renderDark(
				<Tabs.Root defaultValue='tab1'>
					<Tabs.List>
						<TabItem value='tab1' title='My details' isSelected />
					</Tabs.List>
				</Tabs.Root>,
			)

			expect(screen.getByRole('tab')).toHaveClass(
				'dark:text-zinc-300',
				'dark:hover:text-violet-300',
				'dark:data-[state=active]:text-violet-300',
			)
		})

		it('tab list has dark border and well formed classes', () => {
			const { container } = renderDark(<SettingsTabs />)

			expect(screen.getByRole('tablist')).toHaveClass('dark:border-zinc-700')
			expect(
				container.querySelector('.dark\\:bg-violet-300'),
			).toBeInTheDocument()
			expectWellFormedDarkClasses(container)
		})
	})

	describe('Sidebar', () => {
		it('Logo has dark text', () => {
			renderDark(<Logo />)

			expect(screen.getByText('Untitled UI').parentElement).toHaveClass(
				'dark:text-zinc-100',
			)
		})

		it('NavItem has dark styles', () => {
			renderDark(<NavItem title='Home' icon={Home} />)

			expect(screen.getByText('Home')).toHaveClass('dark:text-zinc-100')
			expect(screen.getByText('Home').closest('a')).toHaveClass(
				'dark:hover:bg-zinc-800',
			)
		})

		it('UsedSpaceWidget has dark styles', () => {
			const { container } = renderDark(<UsedSpaceWidget />)

			expect(screen.getByText('Used space')).toHaveClass('dark:text-zinc-100')
			expect(screen.getByText(/used 80% of your available space/)).toHaveClass(
				'text-violet-500',
				'dark:text-zinc-400',
			)
			expectWellFormedDarkClasses(container)
		})

		it('Profile has dark styles', () => {
			renderDark(<Profile />)

			expect(screen.getByText('John Everton')).toHaveClass('dark:text-zinc-100')
			expect(screen.getByText('johneverton44@gmail.com')).toHaveClass(
				'dark:text-zinc-400',
			)
		})

		it('Sidebar container has dark background and border', () => {
			const { container } = renderDark(<Sidebar />)

			const root = container.firstElementChild?.firstElementChild
			expect(root).toHaveClass('dark:bg-zinc-900', 'dark:border-zinc-800')
			expectWellFormedDarkClasses(container)
		})
	})
})
