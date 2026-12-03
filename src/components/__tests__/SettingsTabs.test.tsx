import * as Tabs from '@radix-ui/react-tabs'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { SettingsTabs } from '../SettingsTabs'
import { TabItem } from '../SettingsTabs/TabItem'

describe('TabItem', () => {
	function renderTabItem(isSelected?: boolean) {
		return render(
			<Tabs.Root defaultValue='tab1'>
				<Tabs.List>
					<TabItem value='tab1' title='My details' isSelected={isSelected} />
				</Tabs.List>
			</Tabs.Root>,
		)
	}

	it('renders the title as a tab', () => {
		renderTabItem()

		expect(screen.getByRole('tab', { name: 'My details' })).toBeInTheDocument()
	})

	it('renders the active indicator when selected', () => {
		const { container } = renderTabItem(true)

		expect(container.querySelector('.bg-violet-700')).toBeInTheDocument()
	})

	it('does not render the active indicator when not selected', () => {
		const { container } = renderTabItem(false)

		expect(container.querySelector('.bg-violet-700')).not.toBeInTheDocument()
	})
})

describe('SettingsTabs', () => {
	const titles = [
		'My details',
		'Profile',
		'Password',
		'Team',
		'Plan',
		'Billing',
		'Email',
		'Notifications',
		'Integrations',
		'API',
	]

	it('renders all tabs', () => {
		render(<SettingsTabs />)

		expect(screen.getAllByRole('tab')).toHaveLength(titles.length)
		for (const title of titles) {
			expect(screen.getByRole('tab', { name: title })).toBeInTheDocument()
		}
	})

	it('selects the first tab by default', () => {
		render(<SettingsTabs />)

		expect(screen.getByRole('tab', { name: 'My details' })).toHaveAttribute(
			'data-state',
			'active',
		)
	})

	it('changes the active tab on click', async () => {
		render(<SettingsTabs />)

		await userEvent.click(screen.getByRole('tab', { name: 'Billing' }))

		expect(screen.getByRole('tab', { name: 'Billing' })).toHaveAttribute(
			'data-state',
			'active',
		)
		expect(screen.getByRole('tab', { name: 'My details' })).toHaveAttribute(
			'data-state',
			'inactive',
		)
	})
})
