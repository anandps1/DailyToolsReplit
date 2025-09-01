import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { useMutation } from "@tanstack/react-query";
import { Plus, Trash2, Download, Save } from "lucide-react";

interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
}

interface InvoiceData {
  companyName: string;
  companyAddress: string;
  companyEmail: string;
  companyPhone: string;
  clientName: string;
  clientAddress: string;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  currency: string;
  items: InvoiceItem[];
  notes: string;
  terms: string;
  taxRate: number;
  discount: number;
}

export default function InvoiceGenerator() {
  const [invoiceData, setInvoiceData] = useState<InvoiceData>({
    companyName: "",
    companyAddress: "",
    companyEmail: "",
    companyPhone: "",
    clientName: "",
    clientAddress: "",
    invoiceNumber: "INV-001",
    invoiceDate: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    currency: "USD",
    items: [{ id: '1', description: "", quantity: 1, rate: 0 }],
    notes: "",
    terms: "",
    taxRate: 0,
    discount: 0,
  });

  const { toast } = useToast();

  const generatePDFMutation = useMutation({
    mutationFn: async (data: InvoiceData) => {
      const response = await apiRequest('POST', '/api/invoice/generate', data);
      return response.blob();
    },
    onSuccess: (pdfBlob) => {
      const url = URL.createObjectURL(pdfBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `invoice-${invoiceData.invoiceNumber}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
      
      toast({
        title: "Success!",
        description: "Invoice PDF generated and downloaded",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to generate PDF",
        variant: "destructive",
      });
    },
  });

  const saveInvoiceMutation = useMutation({
    mutationFn: async (data: InvoiceData) => {
      return apiRequest('POST', '/api/invoice/save', data);
    },
    onSuccess: () => {
      toast({
        title: "Saved!",
        description: "Invoice data saved successfully",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to save invoice",
        variant: "destructive",
      });
    },
  });

  const addItem = () => {
    const newItem: InvoiceItem = {
      id: Date.now().toString(),
      description: "",
      quantity: 1,
      rate: 0,
    };
    setInvoiceData(prev => ({
      ...prev,
      items: [...prev.items, newItem],
    }));
  };

  const removeItem = (id: string) => {
    setInvoiceData(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== id),
    }));
  };

  const updateItem = (id: string, field: keyof InvoiceItem, value: string | number) => {
    setInvoiceData(prev => ({
      ...prev,
      items: prev.items.map(item => 
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const calculateSubtotal = () => {
    return invoiceData.items.reduce((sum, item) => sum + (item.quantity * item.rate), 0);
  };

  const calculateTax = () => {
    return calculateSubtotal() * (invoiceData.taxRate / 100);
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax() - invoiceData.discount;
  };

  const generatePDF = () => {
    generatePDFMutation.mutate(invoiceData);
  };

  const saveInvoice = () => {
    saveInvoiceMutation.mutate(invoiceData);
  };

  const saveAsJSON = () => {
    const blob = new Blob([JSON.stringify(invoiceData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `invoice-${invoiceData.invoiceNumber}.json`;
    a.click();
    URL.revokeObjectURL(url);

    toast({
      title: "Downloaded!",
      description: "Invoice data downloaded as JSON",
    });
  };

  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-2xl font-semibold mb-6">Invoice Generator</h2>
        <div className="space-y-8">
          {/* Invoice Header */}
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Company Information</h3>
              <div className="space-y-3">
                <div>
                  <Label className="text-sm font-medium mb-1">Company Name</Label>
                  <Input
                    placeholder="Your Company Name"
                    value={invoiceData.companyName}
                    onChange={(e) => setInvoiceData(prev => ({ ...prev, companyName: e.target.value }))}
                    className="mt-1"
                    data-testid="input-company-name"
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium mb-1">Address</Label>
                  <Textarea
                    rows={3}
                    placeholder="Company Address"
                    value={invoiceData.companyAddress}
                    onChange={(e) => setInvoiceData(prev => ({ ...prev, companyAddress: e.target.value }))}
                    className="resize-none mt-1"
                    data-testid="textarea-company-address"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-sm font-medium mb-1">Email</Label>
                    <Input
                      type="email"
                      placeholder="company@email.com"
                      value={invoiceData.companyEmail}
                      onChange={(e) => setInvoiceData(prev => ({ ...prev, companyEmail: e.target.value }))}
                      className="mt-1"
                      data-testid="input-company-email"
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-medium mb-1">Phone</Label>
                    <Input
                      type="tel"
                      placeholder="+1 (555) 123-4567"
                      value={invoiceData.companyPhone}
                      onChange={(e) => setInvoiceData(prev => ({ ...prev, companyPhone: e.target.value }))}
                      className="mt-1"
                      data-testid="input-company-phone"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-medium">Client Information</h3>
              <div className="space-y-3">
                <div>
                  <Label className="text-sm font-medium mb-1">Client Name</Label>
                  <Input
                    placeholder="Client Company Name"
                    value={invoiceData.clientName}
                    onChange={(e) => setInvoiceData(prev => ({ ...prev, clientName: e.target.value }))}
                    className="mt-1"
                    data-testid="input-client-name"
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium mb-1">Client Address</Label>
                  <Textarea
                    rows={3}
                    placeholder="Client Address"
                    value={invoiceData.clientAddress}
                    onChange={(e) => setInvoiceData(prev => ({ ...prev, clientAddress: e.target.value }))}
                    className="resize-none mt-1"
                    data-testid="textarea-client-address"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-sm font-medium mb-1">Invoice Date</Label>
                    <Input
                      type="date"
                      value={invoiceData.invoiceDate}
                      onChange={(e) => setInvoiceData(prev => ({ ...prev, invoiceDate: e.target.value }))}
                      className="mt-1"
                      data-testid="input-invoice-date"
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-medium mb-1">Due Date</Label>
                    <Input
                      type="date"
                      value={invoiceData.dueDate}
                      onChange={(e) => setInvoiceData(prev => ({ ...prev, dueDate: e.target.value }))}
                      className="mt-1"
                      data-testid="input-due-date"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-sm font-medium mb-1">Invoice #</Label>
                    <Input
                      placeholder="INV-001"
                      value={invoiceData.invoiceNumber}
                      onChange={(e) => setInvoiceData(prev => ({ ...prev, invoiceNumber: e.target.value }))}
                      className="mt-1"
                      data-testid="input-invoice-number"
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-medium mb-1">Currency</Label>
                    <Select value={invoiceData.currency} onValueChange={(value) => setInvoiceData(prev => ({ ...prev, currency: value }))}>
                      <SelectTrigger className="mt-1" data-testid="select-currency">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD ($)</SelectItem>
                        <SelectItem value="EUR">EUR (€)</SelectItem>
                        <SelectItem value="GBP">GBP (£)</SelectItem>
                        <SelectItem value="INR">INR (₹)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Invoice Items */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium">Invoice Items</h3>
              <Button onClick={addItem} data-testid="button-add-item">
                <Plus className="h-4 w-4 mr-2" />
                Add Item
              </Button>
            </div>
            
            <div className="border border-border rounded-lg overflow-hidden">
              <div className="grid grid-cols-12 gap-2 p-3 bg-muted text-sm font-medium">
                <div className="col-span-5">Description</div>
                <div className="col-span-2">Quantity</div>
                <div className="col-span-2">Rate</div>
                <div className="col-span-2">Amount</div>
                <div className="col-span-1"></div>
              </div>
              {invoiceData.items.map((item, index) => (
                <div key={item.id} className="grid grid-cols-12 gap-2 p-3 border-t border-border">
                  <div className="col-span-5">
                    <Input
                      placeholder="Item description"
                      value={item.description}
                      onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                      className="text-sm"
                      data-testid={`input-item-description-${index}`}
                    />
                  </div>
                  <div className="col-span-2">
                    <Input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => updateItem(item.id, 'quantity', parseInt(e.target.value) || 1)}
                      className="text-sm"
                      data-testid={`input-item-quantity-${index}`}
                    />
                  </div>
                  <div className="col-span-2">
                    <Input
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="0.00"
                      value={item.rate}
                      onChange={(e) => updateItem(item.id, 'rate', parseFloat(e.target.value) || 0)}
                      className="text-sm"
                      data-testid={`input-item-rate-${index}`}
                    />
                  </div>
                  <div className="col-span-2 flex items-center">
                    <span className="text-sm text-muted-foreground" data-testid={`text-item-amount-${index}`}>
                      ${(item.quantity * item.rate).toFixed(2)}
                    </span>
                  </div>
                  <div className="col-span-1 flex items-center">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => removeItem(item.id)}
                      className="text-destructive hover:text-destructive/80 p-1"
                      data-testid={`button-remove-item-${index}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Info and Totals */}
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Additional Information</h3>
              <div>
                <Label className="text-sm font-medium mb-1">Notes</Label>
                <Textarea
                  rows={4}
                  placeholder="Thank you for your business!"
                  value={invoiceData.notes}
                  onChange={(e) => setInvoiceData(prev => ({ ...prev, notes: e.target.value }))}
                  className="resize-none mt-1"
                  data-testid="textarea-invoice-notes"
                />
              </div>
              <div>
                <Label className="text-sm font-medium mb-1">Terms & Conditions</Label>
                <Textarea
                  rows={4}
                  placeholder="Payment due within 30 days..."
                  value={invoiceData.terms}
                  onChange={(e) => setInvoiceData(prev => ({ ...prev, terms: e.target.value }))}
                  className="resize-none mt-1"
                  data-testid="textarea-invoice-terms"
                />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-medium">Invoice Summary</h3>
              <div className="bg-muted rounded-lg p-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Subtotal:</span>
                  <span data-testid="text-subtotal">${calculateSubtotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Tax Rate:</span>
                  <div className="flex items-center gap-1">
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      step="0.1"
                      value={invoiceData.taxRate}
                      onChange={(e) => setInvoiceData(prev => ({ ...prev, taxRate: parseFloat(e.target.value) || 0 }))}
                      className="w-16 px-2 py-1 text-xs text-right"
                      data-testid="input-tax-rate"
                    />
                    <span className="text-xs">%</span>
                  </div>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Tax Amount:</span>
                  <span data-testid="text-tax-amount">${calculateTax().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Discount:</span>
                  <div className="flex items-center gap-1">
                    <Input
                      type="number"
                      min="0"
                      step="0.01"
                      value={invoiceData.discount}
                      onChange={(e) => setInvoiceData(prev => ({ ...prev, discount: parseFloat(e.target.value) || 0 }))}
                      className="w-16 px-2 py-1 text-xs text-right"
                      data-testid="input-discount"
                    />
                    <span className="text-xs">$</span>
                  </div>
                </div>
                <hr className="border-border" />
                <div className="flex justify-between font-semibold">
                  <span>Total:</span>
                  <span data-testid="text-total-amount">${calculateTotal().toFixed(2)}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button 
                  onClick={generatePDF} 
                  className="flex-1"
                  disabled={generatePDFMutation.isPending}
                  data-testid="button-generate-pdf"
                >
                  <Download className="h-4 w-4 mr-2" />
                  {generatePDFMutation.isPending ? "Generating..." : "Generate PDF"}
                </Button>
                <Button 
                  onClick={saveAsJSON} 
                  variant="secondary"
                  data-testid="button-save-json"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save JSON
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
