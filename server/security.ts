// Security utilities and middleware

export function sanitizeInput(input: string | undefined): string {
  if (!input) return '';
  
  // Remove potentially dangerous characters and limit length
  return input
    .replace(/[<>'"&]/g, '') // Remove HTML/XML special characters
    .replace(/[{}]/g, '') // Remove braces that could be used for template injection
    .trim()
    .slice(0, 1000); // Limit length to prevent buffer overflow
}

export function sanitizeNumericInput(input: any): number {
  const num = Number(input);
  if (isNaN(num) || !isFinite(num)) return 0;
  return Math.max(0, Math.min(num, 999999)); // Clamp between 0 and 999999
}

export function sanitizeFilename(filename: string): string {
  if (!filename) return 'file';
  
  return filename
    .replace(/[^a-zA-Z0-9._-]/g, '') // Only allow alphanumeric, dots, underscores, hyphens
    .slice(0, 50); // Limit length
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email) && email.length <= 254;
}

export function validateURL(url: string): boolean {
  try {
    const urlObj = new URL(url);
    return ['http:', 'https:'].includes(urlObj.protocol);
  } catch {
    return false;
  }
}

// Rate limiting configuration
export const rateLimits = {
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
};

// Content Security Policy
export const cspDirectives = {
  defaultSrc: ["'self'"],
  styleSrc: ["'self'", "'unsafe-inline'", "fonts.googleapis.com"],
  fontSrc: ["'self'", "fonts.gstatic.com"],
  imgSrc: ["'self'", "data:", "blob:"],
  scriptSrc: ["'self'"],
  connectSrc: ["'self'"],
  frameSrc: ["'none'"],
  objectSrc: ["'none'"],
  baseUri: ["'self'"],
  formAction: ["'self'"],
};