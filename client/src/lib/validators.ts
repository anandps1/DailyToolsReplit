import { z } from "zod";

// Password Generator Validation
export const passwordOptionsSchema = z.object({
  length: z.number().min(8).max(64),
  uppercase: z.boolean(),
  lowercase: z.boolean(),
  numbers: z.boolean(),
  symbols: z.boolean(),
  excludeAmbiguous: z.boolean(),
  excludeSimilar: z.boolean(),
}).refine(data => data.uppercase || data.lowercase || data.numbers || data.symbols, {
  message: "At least one character type must be selected",
});

// QR Code Generator Validation
export const qrCodeOptionsSchema = z.object({
  text: z.string().min(1, "Text is required"),
  size: z.enum(["256", "512", "1024"]),
  errorCorrection: z.enum(["L", "M", "Q", "H"]),
  fgColor: z.string().regex(/^#[0-9A-F]{6}$/i, "Invalid color format"),
  bgColor: z.string().regex(/^#[0-9A-F]{6}$/i, "Invalid color format"),
  margin: z.number().min(0).max(10),
});

// Barcode Generator Validation
export const barcodeOptionsSchema = z.object({
  value: z.string().min(1, "Value is required"),
  type: z.enum(["CODE128", "EAN13", "CODE39", "UPC"]),
  width: z.number().min(1).max(4),
  height: z.number().min(20).max(200),
  showText: z.boolean(),
  quietZone: z.boolean(),
}).refine(data => {
  if (data.type === "EAN13") {
    return /^\d{12,13}$/.test(data.value);
  }
  if (data.type === "UPC") {
    return /^\d{11,12}$/.test(data.value);
  }
  return true;
}, {
  message: "Invalid value for selected barcode type",
  path: ["value"],
});

// UUID Generator Validation
export const uuidOptionsSchema = z.object({
  version: z.enum(["v4", "v7"]),
  quantity: z.number().min(1).max(1000),
  uppercase: z.boolean(),
  hyphens: z.boolean(),
  braces: z.boolean(),
});

// Invoice Generator Validation
export const invoiceItemSchema = z.object({
  id: z.string(),
  description: z.string().min(1, "Description is required"),
  quantity: z.number().min(1, "Quantity must be at least 1"),
  rate: z.number().min(0, "Rate must be non-negative"),
});

export const invoiceDataSchema = z.object({
  companyName: z.string().min(1, "Company name is required"),
  companyAddress: z.string().optional(),
  companyEmail: z.string().email().optional().or(z.literal("")),
  companyPhone: z.string().optional(),
  clientName: z.string().min(1, "Client name is required"),
  clientAddress: z.string().optional(),
  invoiceNumber: z.string().min(1, "Invoice number is required"),
  invoiceDate: z.string().min(1, "Invoice date is required"),
  dueDate: z.string().min(1, "Due date is required"),
  currency: z.enum(["USD", "EUR", "GBP", "INR"]),
  items: z.array(invoiceItemSchema).min(1, "At least one item is required"),
  notes: z.string().optional(),
  terms: z.string().optional(),
  taxRate: z.number().min(0).max(100),
  discount: z.number().min(0),
});

// Signature Maker Validation
export const signatureOptionsSchema = z.object({
  penColor: z.string().regex(/^#[0-9A-F]{6}$/i, "Invalid color format"),
  penSize: z.number().min(1).max(10),
  background: z.enum(["transparent", "white", "custom"]),
  bgColor: z.string().regex(/^#[0-9A-F]{6}$/i, "Invalid color format"),
});

// Form validation helpers
export type PasswordOptions = z.infer<typeof passwordOptionsSchema>;
export type QRCodeOptions = z.infer<typeof qrCodeOptionsSchema>;
export type BarcodeOptions = z.infer<typeof barcodeOptionsSchema>;
export type UUIDOptions = z.infer<typeof uuidOptionsSchema>;
export type InvoiceItem = z.infer<typeof invoiceItemSchema>;
export type InvoiceData = z.infer<typeof invoiceDataSchema>;
export type SignatureOptions = z.infer<typeof signatureOptionsSchema>;
