'use client'
import { Menu, Search } from 'lucide-react'
import * as Input from '../input'
import * as Collapsible from '@radix-ui/react-collapsible'
import { MainNavigation } from './MainNavigation'
import { Profile } from './Profile'
import { UsedSpaceWidget } from './UsedSpaceWidget'
import { Logo } from './logo'
import { Button } from '../Button'

export function Sidebar() {
	return (
		<Collapsible.Root className='border-b border-zinc-200 bg-white dark:bg-zinc-900 dark:border-zinc-800 p-4 flex flex-col gap-6 fixed top-0 left-0 right-0 data-[state=open]:h-screen data-[state=open]:bottom-0 lg:data-[state=closed]:bottom-0 lg:data-[state=closed]:h-screen z-20 lg:right-auto lg:w-80 lg:border-r lg:px-5'>
		<div className='flex items-center justify-between'>
				<Logo />
				<Collapsible.Trigger asChild className='lg:hidden'>
					<Button variant='ghost'>
						<Menu className='w-6 h-6' />
					</Button>
				</Collapsible.Trigger>
		</div>
			
			<Collapsible.Content forceMount className='flex flex-1 flex-col gap-6 data-[state=closed]:hidden lg:data-[state=closed]:flex'>
			<Input.Root>
				<Input.Prefix>
					<Search className='h-5 w-5 text-zinc-500' />
				</Input.Prefix>
				<Input.Control placeholder='Search...' />
			</Input.Root>
			<MainNavigation />
			<UsedSpaceWidget />

			<div className='h-px bg-zinc-200 dark:bg-zinc-700' />

			<Profile />
			</Collapsible.Content>
		</Collapsible.Root>
	)
}
