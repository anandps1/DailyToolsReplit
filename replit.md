# Daily Utilities Generator Web App

## Overview

This is a comprehensive web application that provides six essential utility tools: password generation, QR code creation, barcode generation, UUID creation, invoice generation, and digital signature creation. The app is built with a modern full-stack architecture using Express.js backend, React frontend with TypeScript, and PostgreSQL database with Drizzle ORM. The application emphasizes user experience with a clean, responsive design using Tailwind CSS and shadcn/ui components.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side is built with React 18 and TypeScript, utilizing a component-based architecture with shadcn/ui for consistent UI components. The frontend uses Wouter for client-side routing and TanStack React Query for efficient data fetching and caching. The design system is powered by Tailwind CSS with custom CSS variables for theming support (light/dark modes). The application follows a modular structure with dedicated components for each utility tool, shared UI components, and custom hooks for common functionality.

### Backend Architecture  
The server is built with Express.js and uses a layered architecture pattern. The API layer handles HTTP requests and responses, while the storage layer abstracts database operations through an interface-based design. The backend implements Replit's authentication system with session management using PostgreSQL session storage. API routes are organized by feature with proper error handling middleware and request logging. The server also handles PDF generation for invoices using PDFKit.

### Data Storage Solutions
The application uses PostgreSQL as the primary database with Drizzle ORM for type-safe database operations. The database schema includes tables for user management (required for Replit Auth), session storage, and invoice persistence. The Drizzle configuration supports PostgreSQL dialect with migrations managed through the `drizzle-kit` package. Database connections are handled through Neon's serverless driver with connection pooling.

### Authentication and Authorization
Authentication is handled through Replit's OpenID Connect (OIDC) authentication system. The implementation uses Passport.js with the OpenID Connect strategy for handling OAuth flows. User sessions are managed with express-session and stored in PostgreSQL using connect-pg-simple. The authentication middleware protects API routes and provides user context throughout the application. User data is automatically synchronized on login through the upsert pattern.

### External Dependencies
The application integrates several key libraries for utility generation: `qrcode` for QR code generation, `jsbarcode` for barcode creation, `uuid` for UUID generation, `signature_pad` for digital signatures, and `pdfkit` for invoice PDF generation. The frontend uses Radix UI primitives through shadcn/ui for accessible component foundations. Development tooling includes Vite for fast builds and hot reloading, with TypeScript for type safety across the entire stack. The app is designed to deploy on platforms like Vercel or Netlify with environment variable configuration for database connections and session secrets.