import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import UUIDGenerator from '@/components/tools/uuid-generator'

// Mock the UUID generation library
vi.mock('@/lib/uuid', () => ({
  generateUUID: vi.fn(() => '123e4567-e89b-12d3-a456-426614174000'),
  generateUUIDs: vi.fn((count) => Array.from({ length: count }, (_, i) => `123e4567-e89b-12d3-a456-42661417400${i}`)),
}))

// Mock the toast hook
vi.mock('@/hooks/use-toast', () => ({
  useToast: () => ({
    toast: vi.fn(),
  }),
}))

describe('UUIDGenerator', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders UUID generator with default settings', () => {
    render(<UUIDGenerator />)
    
    expect(screen.getByText('UUID Generator')).toBeInTheDocument()
    expect(screen.getByTestId('radio-uuid-v4')).toBeChecked()
    expect(screen.getByTestId('input-uuid-quantity')).toHaveValue(5)
    expect(screen.getByTestId('checkbox-uuid-uppercase')).toBeChecked()
    expect(screen.getByTestId('checkbox-uuid-hyphens')).toBeChecked()
    expect(screen.getByTestId('checkbox-uuid-braces')).not.toBeChecked()
  })

  it('generates UUIDs when button clicked', async () => {
    const user = userEvent.setup()
    render(<UUIDGenerator />)
    
    const generateButton = screen.getByTestId('button-generate-uuids')
    await user.click(generateButton)
    
    await waitFor(() => {
      expect(screen.getByTestId('textarea-uuid-output')).toHaveValue()
    })
  })

  it('switches between UUID versions', async () => {
    const user = userEvent.setup()
    render(<UUIDGenerator />)
    
    const v7Radio = screen.getByTestId('radio-uuid-v7')
    await user.click(v7Radio)
    
    await waitFor(() => {
      expect(v7Radio).toBeChecked()
      expect(screen.getByTestId('radio-uuid-v4')).not.toBeChecked()
    })
  })

  it('validates quantity boundaries', async () => {
    const user = userEvent.setup()
    render(<UUIDGenerator />)
    
    const quantityInput = screen.getByTestId('input-uuid-quantity')
    await user.clear(quantityInput)
    await user.type(quantityInput, '1500')
    
    await waitFor(() => {
      expect(quantityInput).toHaveValue(1000) // Should be capped at 1000
    })
  })

  it('generates correct number of UUIDs', async () => {
    const user = userEvent.setup()
    render(<UUIDGenerator />)
    
    const quantityInput = screen.getByTestId('input-uuid-quantity')
    await user.clear(quantityInput)
    await user.type(quantityInput, '3')
    
    const generateButton = screen.getByTestId('button-generate-uuids')
    await user.click(generateButton)
    
    await waitFor(() => {
      const output = screen.getByTestId('textarea-uuid-output')
      const lines = output.value.split('\n').filter(line => line.trim())
      expect(lines).toHaveLength(3)
    })
  })

  it('toggles format options', async () => {
    const user = userEvent.setup()
    render(<UUIDGenerator />)
    
    const uppercaseCheckbox = screen.getByTestId('checkbox-uuid-uppercase')
    const bracesCheckbox = screen.getByTestId('checkbox-uuid-braces')
    
    await user.click(uppercaseCheckbox)
    await user.click(bracesCheckbox)
    
    await waitFor(() => {
      expect(uppercaseCheckbox).not.toBeChecked()
      expect(bracesCheckbox).toBeChecked()
    })
  })

  it('clears generated UUIDs', async () => {
    const user = userEvent.setup()
    render(<UUIDGenerator />)
    
    // Generate some UUIDs first
    const generateButton = screen.getByTestId('button-generate-uuids')
    await user.click(generateButton)
    
    await waitFor(() => {
      expect(screen.getByTestId('textarea-uuid-output')).toHaveValue()
    })
    
    const clearButton = screen.getByTestId('button-clear-uuids')
    await user.click(clearButton)
    
    await waitFor(() => {
      expect(screen.getByTestId('textarea-uuid-output')).toHaveValue('')
    })
  })

  it('resets to default settings', async () => {
    const user = userEvent.setup()
    render(<UUIDGenerator />)
    
    // Change some settings
    const v7Radio = screen.getByTestId('radio-uuid-v7')
    await user.click(v7Radio)
    
    const quantityInput = screen.getByTestId('input-uuid-quantity')
    await user.clear(quantityInput)
    await user.type(quantityInput, '10')
    
    const resetButton = screen.getByTestId('button-reset-uuid-defaults')
    await user.click(resetButton)
    
    await waitFor(() => {
      expect(screen.getByTestId('radio-uuid-v4')).toBeChecked()
      expect(quantityInput).toHaveValue(5)
    })
  })

  it('copies UUIDs to clipboard', async () => {
    const user = userEvent.setup()
    render(<UUIDGenerator />)
    
    // Generate some UUIDs first
    const generateButton = screen.getByTestId('button-generate-uuids')
    await user.click(generateButton)
    
    await waitFor(() => {
      expect(screen.getByTestId('textarea-uuid-output')).toHaveValue()
    })
    
    const copyButton = screen.getByTestId('button-copy-uuids')
    await user.click(copyButton)
    
    expect(navigator.clipboard.writeText).toHaveBeenCalled()
  })

  it('downloads UUIDs as text file', async () => {
    const user = userEvent.setup()
    
    // Mock document.createElement and click
    const mockAnchor = {
      href: '',
      download: '',
      click: vi.fn(),
    }
    vi.spyOn(document, 'createElement').mockReturnValue(mockAnchor as any)
    
    render(<UUIDGenerator />)
    
    // Generate some UUIDs first
    const generateButton = screen.getByTestId('button-generate-uuids')
    await user.click(generateButton)
    
    await waitFor(() => {
      expect(screen.getByTestId('textarea-uuid-output')).toHaveValue()
    })
    
    const downloadButton = screen.getByTestId('button-download-uuids')
    await user.click(downloadButton)
    
    expect(mockAnchor.click).toHaveBeenCalled()
  })
})