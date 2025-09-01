import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import QRGenerator from '@/components/tools/qr-generator'

// Mock the QR generation library
vi.mock('@/lib/qr', () => ({
  generateQRCode: vi.fn(() => Promise.resolve('data:image/png;base64,mock-qr-code')),
}))

// Mock the toast hook
vi.mock('@/hooks/use-toast', () => ({
  useToast: () => ({
    toast: vi.fn(),
  }),
}))

describe('QRGenerator', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders QR generator with default settings', () => {
    render(<QRGenerator />)
    
    expect(screen.getByText('QR Code Generator')).toBeInTheDocument()
    expect(screen.getByTestId('textarea-qr-input')).toBeInTheDocument()
    expect(screen.getByTestId('select-qr-size')).toBeInTheDocument()
    expect(screen.getByTestId('select-qr-error')).toBeInTheDocument()
  })

  it('generates QR code when text is entered', async () => {
    const user = userEvent.setup()
    render(<QRGenerator />)
    
    const textArea = screen.getByTestId('textarea-qr-input')
    await user.type(textArea, 'https://example.com')
    
    await waitFor(() => {
      expect(screen.getByTestId('img-qr-preview')).toBeInTheDocument()
    })
  })

  it('shows error for same foreground and background colors', async () => {
    const user = userEvent.setup()
    render(<QRGenerator />)
    
    const textArea = screen.getByTestId('textarea-qr-input')
    await user.type(textArea, 'test')
    
    const fgColor = screen.getByTestId('input-qr-fg-color')
    const bgColor = screen.getByTestId('input-qr-bg-color')
    
    await user.clear(fgColor)
    await user.type(fgColor, '#ff0000')
    await user.clear(bgColor)
    await user.type(bgColor, '#ff0000')
    
    await waitFor(() => {
      expect(screen.getByText(/Foreground and background colors cannot be the same/)).toBeInTheDocument()
    })
  })

  it('validates text length limit', async () => {
    const user = userEvent.setup()
    render(<QRGenerator />)
    
    const textArea = screen.getByTestId('textarea-qr-input')
    const longText = 'a'.repeat(5000) // Exceeds QR code limit
    await user.type(textArea, longText)
    
    const generateButton = screen.getByTestId('button-generate-qr')
    await user.click(generateButton)
    
    await waitFor(() => {
      expect(screen.getByText(/Text is too long for QR code/)).toBeInTheDocument()
    })
  })

  it('clears QR code and text', async () => {
    const user = userEvent.setup()
    render(<QRGenerator />)
    
    const textArea = screen.getByTestId('textarea-qr-input')
    await user.type(textArea, 'test text')
    
    const clearButton = screen.getByTestId('button-clear-qr')
    await user.click(clearButton)
    
    await waitFor(() => {
      expect(textArea).toHaveValue('')
    })
  })

  it('changes QR code size', async () => {
    const user = userEvent.setup()
    render(<QRGenerator />)
    
    const textArea = screen.getByTestId('textarea-qr-input')
    await user.type(textArea, 'test')
    
    const sizeSelect = screen.getByTestId('select-qr-size')
    await user.click(sizeSelect)
    
    // Click on 1024x1024 option
    const option1024 = screen.getByRole('option', { name: /1024x1024/ })
    await user.click(option1024)
    
    await waitFor(() => {
      expect(screen.getByText('1024x1024 pixels')).toBeInTheDocument()
    })
  })

  it('resets to default settings', async () => {
    const user = userEvent.setup()
    render(<QRGenerator />)
    
    // Change some settings
    const textArea = screen.getByTestId('textarea-qr-input')
    await user.type(textArea, 'test text')
    
    const resetButton = screen.getByTestId('button-reset-qr-defaults')
    await user.click(resetButton)
    
    await waitFor(() => {
      expect(textArea).toHaveValue('')
    })
  })

  it('downloads QR code as PNG', async () => {
    const user = userEvent.setup()
    
    // Mock document.createElement and click
    const mockAnchor = {
      href: '',
      download: '',
      click: vi.fn(),
    }
    vi.spyOn(document, 'createElement').mockReturnValue(mockAnchor as any)
    
    render(<QRGenerator />)
    
    const textArea = screen.getByTestId('textarea-qr-input')
    await user.type(textArea, 'test')
    
    await waitFor(() => {
      expect(screen.getByTestId('img-qr-preview')).toBeInTheDocument()
    })
    
    const downloadButton = screen.getByTestId('button-download-qr-png')
    await user.click(downloadButton)
    
    expect(mockAnchor.click).toHaveBeenCalled()
  })
})