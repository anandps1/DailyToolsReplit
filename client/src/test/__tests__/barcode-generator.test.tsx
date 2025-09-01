import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import BarcodeGenerator from '@/components/tools/barcode-generator'

// Mock the barcode generation library
vi.mock('@/lib/barcode', () => ({
  generateBarcode: vi.fn(() => Promise.resolve('data:image/png;base64,mock-barcode')),
}))

// Mock the toast hook
vi.mock('@/hooks/use-toast', () => ({
  useToast: () => ({
    toast: vi.fn(),
  }),
}))

describe('BarcodeGenerator', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders barcode generator with default settings', () => {
    render(<BarcodeGenerator />)
    
    expect(screen.getByText('Barcode Generator')).toBeInTheDocument()
    expect(screen.getByTestId('select-barcode-type')).toBeInTheDocument()
    expect(screen.getByTestId('input-barcode-value')).toBeInTheDocument()
    expect(screen.getByTestId('input-barcode-width')).toHaveValue(2)
    expect(screen.getByTestId('input-barcode-height')).toHaveValue(100)
  })

  it('generates barcode when value is entered', async () => {
    const user = userEvent.setup()
    render(<BarcodeGenerator />)
    
    const valueInput = screen.getByTestId('input-barcode-value')
    await user.type(valueInput, 'TEST123')
    
    const generateButton = screen.getByTestId('button-generate-barcode')
    await user.click(generateButton)
    
    await waitFor(() => {
      expect(screen.getByTestId('img-barcode-preview')).toBeInTheDocument()
    })
  })

  it('validates EAN13 format', async () => {
    const user = userEvent.setup()
    render(<BarcodeGenerator />)
    
    // Select EAN13 barcode type
    const typeSelect = screen.getByTestId('select-barcode-type')
    await user.click(typeSelect)
    const ean13Option = screen.getByRole('option', { name: /EAN-13/ })
    await user.click(ean13Option)
    
    const valueInput = screen.getByTestId('input-barcode-value')
    await user.type(valueInput, 'invalid')
    
    const generateButton = screen.getByTestId('button-generate-barcode')
    await user.click(generateButton)
    
    await waitFor(() => {
      expect(screen.getByText(/EAN-13 requires exactly 12-13 digits/)).toBeInTheDocument()
    })
  })

  it('validates UPC format', async () => {
    const user = userEvent.setup()
    render(<BarcodeGenerator />)
    
    // Select UPC barcode type
    const typeSelect = screen.getByTestId('select-barcode-type')
    await user.click(typeSelect)
    const upcOption = screen.getByRole('option', { name: /UPC-A/ })
    await user.click(upcOption)
    
    const valueInput = screen.getByTestId('input-barcode-value')
    await user.type(valueInput, 'invalid')
    
    const generateButton = screen.getByTestId('button-generate-barcode')
    await user.click(generateButton)
    
    await waitFor(() => {
      expect(screen.getByText(/UPC-A requires exactly 11-12 digits/)).toBeInTheDocument()
    })
  })

  it('validates width boundaries', async () => {
    const user = userEvent.setup()
    render(<BarcodeGenerator />)
    
    const widthInput = screen.getByTestId('input-barcode-width')
    await user.clear(widthInput)
    await user.type(widthInput, '10')
    
    await waitFor(() => {
      expect(widthInput).toHaveValue(4) // Should be capped at 4
    })
  })

  it('validates height boundaries', async () => {
    const user = userEvent.setup()
    render(<BarcodeGenerator />)
    
    const heightInput = screen.getByTestId('input-barcode-height')
    await user.clear(heightInput)
    await user.type(heightInput, '300')
    
    await waitFor(() => {
      expect(heightInput).toHaveValue(200) // Should be capped at 200
    })
  })

  it('clears barcode and value', async () => {
    const user = userEvent.setup()
    render(<BarcodeGenerator />)
    
    const valueInput = screen.getByTestId('input-barcode-value')
    await user.type(valueInput, 'TEST123')
    
    const clearButton = screen.getByTestId('button-clear-barcode')
    await user.click(clearButton)
    
    await waitFor(() => {
      expect(valueInput).toHaveValue('')
    })
  })

  it('resets to default settings', async () => {
    const user = userEvent.setup()
    render(<BarcodeGenerator />)
    
    // Change some settings
    const widthInput = screen.getByTestId('input-barcode-width')
    await user.clear(widthInput)
    await user.type(widthInput, '3')
    
    const resetButton = screen.getByTestId('button-reset-barcode-defaults')
    await user.click(resetButton)
    
    await waitFor(() => {
      expect(widthInput).toHaveValue(2)
    })
  })

  it('changes barcode type and clears value', async () => {
    const user = userEvent.setup()
    render(<BarcodeGenerator />)
    
    const valueInput = screen.getByTestId('input-barcode-value')
    await user.type(valueInput, 'TEST123')
    
    const typeSelect = screen.getByTestId('select-barcode-type')
    await user.click(typeSelect)
    const ean13Option = screen.getByRole('option', { name: /EAN-13/ })
    await user.click(ean13Option)
    
    await waitFor(() => {
      expect(valueInput).toHaveValue('') // Should be cleared when type changes
    })
  })

  it('downloads barcode as PNG', async () => {
    const user = userEvent.setup()
    
    // Mock document.createElement and click
    const mockAnchor = {
      href: '',
      download: '',
      click: vi.fn(),
    }
    vi.spyOn(document, 'createElement').mockReturnValue(mockAnchor as any)
    
    render(<BarcodeGenerator />)
    
    const valueInput = screen.getByTestId('input-barcode-value')
    await user.type(valueInput, 'TEST123')
    
    const generateButton = screen.getByTestId('button-generate-barcode')
    await user.click(generateButton)
    
    await waitFor(() => {
      expect(screen.getByTestId('img-barcode-preview')).toBeInTheDocument()
    })
    
    const downloadButton = screen.getByTestId('button-download-barcode-png')
    await user.click(downloadButton)
    
    expect(mockAnchor.click).toHaveBeenCalled()
  })
})