import * as Input from '@/components/input'
import { SettingsTabs } from '@/components/SettingsTabs'
import { Bold, Italic, Link, List, ListOrdered, Mail } from 'lucide-react'
import * as FileInput from '@/components/Form/FileInput'
import { Select } from '@/components/Form/Select'
import { SelectItem } from '@/components/Form/Select/SelectItem'
import { Textarea } from '@/components/Form/Textarea'
import { Button } from '@/components/Button'


export default function Home() {
	return (
		<>
			<h1 className='text-3xl font-medium text-zinc-900 dark:text-zinc-100'>Settings</h1>
			<SettingsTabs />
			<div className='mt-6 flex flex-col'>
				<div className='flex flex-col lg:flex-row justify-between gap-4 lg:items-center pb-5 border-b border-zinc-200 dark:border-zinc-700'>
					<div className='space-y-1'>
						<h2 className='text-lg font-medium text-zinc-900 dark:text-zinc-100'>Personal info</h2>
						<span className='text-sm text-zinc-500 dark:text-zinc-400'>
							Update your photo and personal details here.
						</span>
					</div>
					<div className='flex items-center gap-2'>
						<Button
							type='button'
							variant='outline'
						>
							Cancel
						</Button>
						<Button
							type='submit'
							form='settings'
						>
							Save
						</Button>
					</div>
				</div>
				<form
					id='settings'
					action=''
					className='mt-6 flex flex-col w-full gap-5 divide-y divide-zinc-200 dark:divide-zinc-700'
				>
					<div className='flex flex-col lg:grid lg:grid-cols-form gap-3'>
						<label
							htmlFor='firsName'
							className='text-sm font-medium text-zinc-700 dark:text-zinc-300'
						>
							Name
						</label>
						<div className='flex flex-col lg:grid gap-6 lg:grid-cols-2'>
							<Input.Root>
								<Input.Control
									placeholder='First name'
									id='firstName'
									defaultValue='John'
								/>
							</Input.Root>

						<div className='flex flex-col gap-3 lg:block'>
								<label
							htmlFor='lastName'
							className='text-sm font-medium text-zinc-700 dark:text-zinc-300 lg:sr-only'
						>
							Last Name
						</label>
							<Input.Root>
								<Input.Control
									placeholder='Last name'
									id='lastName'
									defaultValue='Everton'
								/>
							</Input.Root>
						</div>
						</div>
					</div>

					<div className='flex flex-col lg:grid lg:grid-cols-form gap-3 pt-5'>
						<label
							htmlFor='email'
							className='text-sm font-medium text-zinc-700 dark:text-zinc-300'
						>
							Email
						</label>
						<Input.Root>
							<Input.Prefix>
								<Mail className='h-5 w-5 text-zinc-500' />
							</Input.Prefix>
							<Input.Control
								placeholder='Email'
								id='email'
								type='email'
								defaultValue='johneverton44@gmail.com'
							/>
						</Input.Root>
					</div>

					<div className='flex flex-col lg:grid lg:grid-cols-form gap-3 pt-5'>
						<label
							htmlFor='email'
							className='text-sm font-medium text-zinc-700 dark:text-zinc-300'
						>
							Your photo
							<span className='text-sm font-normal text-zinc-500 block mt-0.5'>
								This will be displayed on your profile.
							</span>
						</label>
							<FileInput.Root className="flex flex-col gap-5 lg:flex-row lg:items-start">
								<FileInput.ImagePreview />
								<FileInput.Trigger />
								<FileInput.Control />
							</FileInput.Root>
					</div>

					<div className='flex flex-col lg:grid lg:grid-cols-form gap-3 pt-5'>
						<label htmlFor='role' className='text-sm font-medium text-zinc-700 dark:text-zinc-300'>
							Role
						</label>
						<Input.Root>
							<Input.Control placeholder='Role' id='role' defaultValue='CTO' />
						</Input.Root>
					</div>

					<div className='flex flex-col lg:grid lg:grid-cols-form gap-3 pt-5'>
						<label
							htmlFor='country'
							className='text-sm font-medium text-zinc-700 dark:text-zinc-300'
						>
							Country
						</label>
						<Select placeholder='Select a country...'>
							<SelectItem value='br' text='Brazil' />
							<SelectItem value='us' text='Unit State' />
						</Select>
					</div>

					<div className='flex flex-col lg:grid lg:grid-cols-form gap-3 pt-5'>
						<label
							htmlFor='timeZone'
							className='text-sm font-medium text-zinc-700 dark:text-zinc-300'
						>
							TimeZone
						</label>
						<Select placeholder='Select a timezone...'>
							<SelectItem value='UTC-08:00' text='Pacific Standard Time (UTC-08:00)' />
							<SelectItem value='UTC-03:00' text='American São Paulo Time (UTC-03:00)' />
						</Select>
					</div>

					<div className='flex flex-col lg:grid lg:grid-cols-form gap-3 pt-5'>
						<label htmlFor='bio' className='text-sm font-medium text-zinc-700 dark:text-zinc-300'>
							Bio
							<span className='text-sm font-normal text-zinc-500 block mt-0.5'>
								Write a short introduction.
							</span>
						</label>
						<div className='space-y-3'>
							<div className=' flex flex-col lg:grid lg:grid-cols-2 gap-3'>
								<Select placeholder='' defaultValue='normal'>
									<SelectItem value="normal" defaultChecked text='Normal Text' />
									<SelectItem value="md" defaultChecked text='Markdown' />
								</Select>

								<div className='flex items-center gap-1'>
									<Button 
										type='button'
										variant='ghost'
									>
										<Bold className='h-4 w-4 text-zinc-500' strokeWidth={3} />
									</Button>
									<Button 
										type='button'
										variant='ghost'
									>
										<Italic className='h-4 w-4 text-zinc-500' strokeWidth={3} />
									</Button>
									<Button 
										type='button'
										variant='ghost'
									>
										<Link className='h-4 w-4 text-zinc-500' strokeWidth={3} />
									</Button>
									<Button 
										type='button'
										variant='ghost'
									>
										<List className='h-4 w-4 text-zinc-500' strokeWidth={3} />
									</Button>
									<Button 
										type='button'
										variant='ghost'
									>
										<ListOrdered className='h-4 w-4 text-zinc-500' strokeWidth={3} />
									</Button>
								</div>
							</div>
							<Textarea
							 	id='bio'
							 	defaultValue="I'm a Product Designer based in Melbourne, Australia. I specialise in UX/UI design, brand strategy, and Webflow development."
							 />
						</div>
					</div>

					<div className='flex flex-col lg:grid lg:grid-cols-form gap-3 pt-5'>
						<label
							htmlFor='projects'
							className='text-sm font-medium text-zinc-700 dark:text-zinc-300'
						>
							Portfolio projects
							<span className='text-sm font-normal text-zinc-500 block mt-0.5'>
								Share a few snippets of your work.
							</span>
						</label>
						<FileInput.Root>
							<FileInput.Trigger />
							<FileInput.FileList />
							<FileInput.Control multiple />
						</FileInput.Root>
					</div>

					<div className='flex items-center justify-end gap-2 pt-5'>
							<Button
							type='button'
							variant='outline'
						>
							Cancel
						</Button>
						<Button
							type='submit'
							form='settings'
						>
							Save
						</Button>
					</div>
				</form>
			</div>
		</>
	)
}
