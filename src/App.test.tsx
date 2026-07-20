import { render, screen } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import App from './App'

afterEach(() => {
  document.body.innerHTML = ''
})

test('renders the hello-world heading', () => {
  render(<App />)
  const heading = screen.getByRole('heading', { level: 1 })
  expect(heading.textContent).toContain('Hello, world')
})

test('links to the repository', () => {
  render(<App />)
  const link = screen.getByRole('link', { name: /repository/i })
  expect(link.getAttribute('href')).toContain('github.com')
})
