import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import PasswordGenerator from '@/components/tools/password-generator'

// Mock the password generation library
vi.mock('@/lib/password', () => ({
  generatePassword: vi.fn(() => 'TestPassword123!'),
  getPasswordStrength: vi.fn(() => ({ score: 3, text: 'Strong' })),
}))

// Mock the toast hook
vi.mock('@/hooks/use-toast', () => ({
  useToast: () => ({
    toast: vi.fn(),
  }),
}))

// Mock clipboard API
Object.assign(navigator, {
  clipboard: {
    writeText: vi.fn(() => Promise.resolve()),
  },
})

describe('PasswordGenerator', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders password generator with default settings', () => {
    render(<PasswordGenerator />)
    
    expect(screen.getByText('Password Generator')).toBeInTheDocument()
    expect(screen.getByTestId('text-length-display')).toHaveTextContent('16')
    expect(screen.getByTestId('checkbox-uppercase')).toBeChecked()
    expect(screen.getByTestId('checkbox-lowercase')).toBeChecked()
    expect(screen.getByTestId('checkbox-numbers')).toBeChecked()
    expect(screen.getByTestId('checkbox-symbols')).not.toBeChecked()
  })

  it('generates password when settings change', async () => {
    render(<PasswordGenerator />)
    
    const lengthSlider = screen.getByTestId('slider-password-length')
    fireEvent.change(lengthSlider.querySelector('input')!, { target: { value: '20' } })
    
    await waitFor(() => {
      expect(screen.getByTestId('input-generated-password')).toHaveValue('TestPassword123!')
    })
  })

  it('copies password to clipboard', async () => {
    const user = userEvent.setup()
    render(<PasswordGenerator />)
    
    const copyButton = screen.getByTestId('button-copy-password')
    await user.click(copyButton)
    
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith('TestPassword123!')
  })

  it('regenerates password when button clicked', async () => {
    const user = userEvent.setup()
    render(<PasswordGenerator />)
    
    const regenerateButton = screen.getByTestId('button-regenerate-password')
    await user.click(regenerateButton)
    
    // Should call generate password function
    await waitFor(() => {
      expect(screen.getByTestId('input-generated-password')).toHaveValue('TestPassword123!')
    })
  })

  it('validates bulk count input', async () => {
    const user = userEvent.setup()
    render(<PasswordGenerator />)
    
    const bulkInput = screen.getByTestId('input-bulk-count')
    await user.clear(bulkInput)
    await user.type(bulkInput, '150')
    
    await waitFor(() => {
      expect(bulkInput).toHaveValue(100) // Should be capped at 100
    })
  })

  it('shows error when no character types selected', async () => {
    const user = userEvent.setup()
    render(<PasswordGenerator />)
    
    // Uncheck all character types
    await user.click(screen.getByTestId('checkbox-uppercase'))
    await user.click(screen.getByTestId('checkbox-lowercase'))
    await user.click(screen.getByTestId('checkbox-numbers'))
    
    // Try to generate
    const regenerateButton = screen.getByTestId('button-regenerate-password')
    await user.click(regenerateButton)
    
    await waitFor(() => {
      expect(screen.getByText(/Please select at least one character type/)).toBeInTheDocument()
    })
  })

  it('resets to default settings', async () => {
    const user = userEvent.setup()
    render(<PasswordGenerator />)
    
    // Change some settings
    const symbolsCheckbox = screen.getByTestId('checkbox-symbols')
    await user.click(symbolsCheckbox)
    
    // Reset to defaults
    const resetButton = screen.getByTestId('button-reset-defaults')
    await user.click(resetButton)
    
    await waitFor(() => {
      expect(screen.getByTestId('checkbox-symbols')).not.toBeChecked()
      expect(screen.getByTestId('text-length-display')).toHaveTextContent('16')
    })
  })

  it('downloads bulk passwords', async () => {
    const user = userEvent.setup()
    
    // Mock document.createElement and click
    const mockAnchor = {
      href: '',
      download: '',
      click: vi.fn(),
    }
    vi.spyOn(document, 'createElement').mockReturnValue(mockAnchor as any)
    
    render(<PasswordGenerator />)
    
    const bulkButton = screen.getByTestId('button-generate-bulk')
    await user.click(bulkButton)
    
    await waitFor(() => {
      expect(mockAnchor.click).toHaveBeenCalled()
    })
  })
})