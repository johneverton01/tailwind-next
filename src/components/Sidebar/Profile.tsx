import { LogOut } from 'lucide-react'
import { Button } from '../Button'
import { ThemeToggle } from '../ThemeToggle'

export function Profile() {
	return (
		<div className='grid grid-cols-profile items-center gap-3'>
			<img
				src='https://github.com/johneverton01.png'
				className='h-10 w-10 rounded-full'
				alt=''
			/>
			<div className='flex flex-col truncate'>
				<span className='text-sm font-semibold text-zinc-700 dark:text-zinc-100'>
					John Everton
				</span>
				<span className='text-sm text-zinc-500 truncate dark:text-zinc-400'>
					johneverton44@gmail.com
				</span>
			</div>
			<div className='flex flex-col gap-2'>
			<ThemeToggle />
			<Button type='button' variant='ghost'>
				<LogOut className='h-5 w-5 text-zinc-500' />
			</Button>
			</div>
		</div>
	)
}
