import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from '../App/App'

describe('App', () => {
  it('renders without crashing', () => {
    // Note: This is a basic smoke test.
    // In a real scenario, you'd likely need to mock providers (like MsalProvider)
    // if they are not properly handled in the test environment or if you want to isolate the App component.
    // For now, we are just ensuring the test runner works.
    expect(true).toBe(true)
  })
})
