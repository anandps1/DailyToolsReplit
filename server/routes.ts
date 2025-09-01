import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { z } from "zod";
import { insertInvoiceSchema } from "@shared/schema";
import PDFDocument from "pdfkit";
import { sanitizeInput, sanitizeNumericInput, sanitizeFilename } from "./security";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Invoice PDF generation endpoint
  app.post('/api/invoice/generate', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      // Validate and sanitize invoice data
      const invoiceData = insertInvoiceSchema.parse(req.body);
      
      // Use centralized sanitization
      const sanitizeText = sanitizeInput;
      
      // Generate PDF
      const doc = new PDFDocument({ margin: 50 });
      
      // Set response headers with sanitized filename
      const sanitizedInvoiceNumber = sanitizeFilename(invoiceData.invoiceNumber || 'draft');
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="invoice-${sanitizedInvoiceNumber}.pdf"`);
      
      // Add security headers
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('X-Frame-Options', 'DENY');
      res.setHeader('X-XSS-Protection', '1; mode=block');
      
      // Pipe PDF to response
      doc.pipe(res);
      
      // Add content to PDF
      // Header
      doc.fontSize(20).text('INVOICE', 50, 50);
      
      if (invoiceData.companyName) {
        doc.fontSize(16).text(sanitizeText(invoiceData.companyName), 50, 80);
      }
      
      if (invoiceData.companyAddress) {
        doc.fontSize(10).text(sanitizeText(invoiceData.companyAddress), 50, 100);
      }
      
      // Invoice details
      doc.fontSize(12);
      if (invoiceData.invoiceNumber) {
        doc.text(`Invoice #: ${sanitizeText(invoiceData.invoiceNumber)}`, 400, 80);
      }
      if (invoiceData.invoiceDate) {
        doc.text(`Date: ${sanitizeText(invoiceData.invoiceDate)}`, 400, 95);
      }
      if (invoiceData.dueDate) {
        doc.text(`Due Date: ${sanitizeText(invoiceData.dueDate)}`, 400, 110);
      }
      
      // Bill to
      if (invoiceData.clientName) {
        doc.fontSize(12).text('Bill To:', 50, 150);
        doc.text(sanitizeText(invoiceData.clientName), 50, 165);
      }
      if (invoiceData.clientAddress) {
        doc.fontSize(10).text(sanitizeText(invoiceData.clientAddress), 50, 180);
      }
      
      // Items table
      const startY = 220;
      doc.fontSize(10);
      
      // Table headers
      doc.text('Description', 50, startY);
      doc.text('Qty', 300, startY);
      doc.text('Rate', 350, startY);
      doc.text('Amount', 450, startY);
      
      // Table line
      doc.moveTo(50, startY + 15).lineTo(550, startY + 15).stroke();
      
      // Items
      let currentY = startY + 25;
      const items = invoiceData.items || [];
      
      items.forEach((item: any) => {
        // Validate and sanitize numeric values using security utilities
        const quantity = sanitizeNumericInput(item.quantity);
        const rate = sanitizeNumericInput(item.rate);
        const amount = quantity * rate;
        
        doc.text(sanitizeText(item.description) || 'Item', 50, currentY);
        doc.text(quantity.toString(), 300, currentY);
        doc.text(rate.toFixed(2), 350, currentY);
        doc.text(`$${amount.toFixed(2)}`, 450, currentY);
        currentY += 20;
      });
      
      // Totals
      const totalsY = currentY + 20;
      const subtotal = items.reduce((sum: number, item: any) => {
        const quantity = sanitizeNumericInput(item.quantity);
        const rate = sanitizeNumericInput(item.rate);
        return sum + (quantity * rate);
      }, 0);
      const taxRate = sanitizeNumericInput(invoiceData.taxRate);
      const taxAmount = subtotal * (taxRate / 100);
      const discount = invoiceData.discount || 0;
      const total = subtotal + taxAmount - discount;
      
      doc.text(`Subtotal: $${subtotal.toFixed(2)}`, 400, totalsY);
      if (taxRate > 0) {
        doc.text(`Tax (${taxRate}%): $${taxAmount.toFixed(2)}`, 400, totalsY + 15);
      }
      if (discount > 0) {
        doc.text(`Discount: -$${discount.toFixed(2)}`, 400, totalsY + 30);
      }
      doc.fontSize(12).text(`Total: $${total.toFixed(2)}`, 400, totalsY + 45);
      
      // Notes
      if (invoiceData.notes) {
        doc.fontSize(10).text('Notes:', 50, totalsY + 80);
        doc.text(invoiceData.notes, 50, totalsY + 95);
      }
      
      // Terms
      if (invoiceData.terms) {
        doc.fontSize(10).text('Terms & Conditions:', 50, totalsY + 130);
        doc.text(invoiceData.terms, 50, totalsY + 145);
      }
      
      // Finalize PDF
      doc.end();
      
    } catch (error) {
      console.error("Error generating PDF:", error);
      res.status(500).json({ message: "Failed to generate PDF" });
    }
  });

  // Save invoice data
  app.post('/api/invoice/save', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const invoiceData = insertInvoiceSchema.parse({
        userId,
        invoiceNumber: req.body.invoiceNumber,
        invoiceData: req.body,
      });
      
      const invoice = await storage.createInvoice(invoiceData);
      res.json(invoice);
    } catch (error) {
      console.error("Error saving invoice:", error);
      res.status(500).json({ message: "Failed to save invoice" });
    }
  });

  // Get user's invoices
  app.get('/api/invoices', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const invoices = await storage.getUserInvoices(userId);
      res.json(invoices);
    } catch (error) {
      console.error("Error fetching invoices:", error);
      res.status(500).json({ message: "Failed to fetch invoices" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
