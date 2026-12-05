import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Home } from 'lucide-react'
import { describe, expect, it } from 'vitest'
import { Sidebar } from '../Sidebar'
import { MainNavigation } from '../Sidebar/MainNavigation'
import { NavItem } from '../Sidebar/MainNavigation/NavItem'
import { Profile } from '../Sidebar/Profile'
import { UsedSpaceWidget } from '../Sidebar/UsedSpaceWidget'
import { Logo } from '../Sidebar/logo'

// NavItem renders an <a> without a real href, so it has no implicit
// "link" role. Find the anchor through its visible text instead.
function getNavLink(title: string) {
	return screen.getByText(title).closest('a')
}

describe('Logo', () => {
	it('renders the brand name and svg', () => {
		const { container } = render(<Logo />)

		expect(screen.getByText('Untitled UI')).toBeInTheDocument()
		expect(container.querySelector('svg')).toBeInTheDocument()
	})
})

describe('NavItem', () => {
	it('renders the title inside an anchor', () => {
		render(<NavItem title='Home' icon={Home} />)

		expect(getNavLink('Home')).toBeInTheDocument()
	})

	it('renders the icon and chevron', () => {
		const { container } = render(<NavItem title='Home' icon={Home} />)

		expect(container.querySelectorAll('svg')).toHaveLength(2)
	})
})

describe('MainNavigation', () => {
	it('renders all navigation items', () => {
		render(<MainNavigation />)

		for (const title of [
			'Home',
			'Dashboard',
			'Projects',
			'Tasks',
			'Reporting',
			'Users',
		]) {
			expect(getNavLink(title)).toBeInTheDocument()
		}
		expect(document.querySelectorAll('nav a')).toHaveLength(6)
	})
})

describe('UsedSpaceWidget', () => {
	it('renders support and settings links', () => {
		render(<UsedSpaceWidget />)

		expect(getNavLink('Support')).toBeInTheDocument()
		expect(getNavLink('Settings')).toBeInTheDocument()
	})

	it('renders the used space card with actions', () => {
		render(<UsedSpaceWidget />)

		expect(screen.getByText('Used space')).toBeInTheDocument()
		expect(
			screen.getByText(/used 80% of your available space/),
		).toBeInTheDocument()
		expect(screen.getByRole('button', { name: 'Dismiss' })).toBeInTheDocument()
		expect(
			screen.getByRole('button', { name: 'Upgrade plan' }),
		).toBeInTheDocument()
	})
})

describe('Profile', () => {
	it('renders user info and avatar', () => {
		const { container } = render(<Profile />)

		expect(screen.getByText('John Everton')).toBeInTheDocument()
		expect(screen.getByText('johneverton44@gmail.com')).toBeInTheDocument()
		expect(container.querySelector('img')).toHaveAttribute(
			'src',
			'https://github.com/johneverton01.png',
		)
	})

	it('renders the theme toggle and logout buttons', () => {
		const { container } = render(<Profile />)

		expect(screen.getAllByRole('button')).toHaveLength(2)
		expect(container.querySelector('.lucide-log-out')).toBeInTheDocument()
	})
})

describe('Sidebar', () => {
	it('renders all sections', () => {
		render(<Sidebar />)

		expect(screen.getByText('Untitled UI')).toBeInTheDocument()
		expect(screen.getByPlaceholderText('Search...')).toBeInTheDocument()
		expect(getNavLink('Dashboard')).toBeInTheDocument()
		expect(screen.getByText('Used space')).toBeInTheDocument()
		expect(screen.getByText('John Everton')).toBeInTheDocument()
	})

	it('toggles the mobile menu with the menu button', async () => {
		const { container } = render(<Sidebar />)
		const root = container.firstElementChild as HTMLElement
		const menuButton = container.querySelector('.lucide-menu')
			?.parentElement as HTMLElement

		expect(root).toHaveAttribute('data-state', 'closed')
		expect(menuButton).toHaveAttribute('aria-expanded', 'false')

		await userEvent.click(menuButton)

		expect(root).toHaveAttribute('data-state', 'open')
		expect(menuButton).toHaveAttribute('aria-expanded', 'true')

		await userEvent.click(menuButton)

		expect(root).toHaveAttribute('data-state', 'closed')
	})

	it('keeps the content mounted while closed (shown on desktop)', () => {
		render(<Sidebar />)

		expect(screen.getByPlaceholderText('Search...')).toBeInTheDocument()
	})
})
