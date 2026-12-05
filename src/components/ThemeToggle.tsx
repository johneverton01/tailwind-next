'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from './Button'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  function handleTheme(theme: 'light' | 'dark') {
    setTheme(theme)
  }

  return (
    <div>
      {theme !== 'light' ? (
        <Button variant='ghost' onClick={() => handleTheme('light')}>
        <Sun className='w-5 h-5'/>
      </Button>
      ) : (
      <Button variant='ghost' onClick={() => handleTheme('dark')}>
        <Moon className='w-5 h-5'/>
      </Button>)}
    </div>
  )
}