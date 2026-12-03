import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(() => {
	cleanup()
})

// Polyfills required by Radix UI primitives (Select) in jsdom
if (typeof window !== 'undefined') {
	window.HTMLElement.prototype.scrollIntoView ??= () => {}
	window.HTMLElement.prototype.hasPointerCapture ??= () => false
	window.HTMLElement.prototype.releasePointerCapture ??= () => {}
	window.ResizeObserver ??= class {
		observe() {}
		unobserve() {}
		disconnect() {}
	}
	URL.createObjectURL ??= () => 'blob:mock-url'
}
