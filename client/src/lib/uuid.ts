import { v4 as uuidv4 } from 'uuid';

// UUID v7 implementation (time-ordered)
function uuidv7(): string {
  const timestamp = Date.now();
  const timestampHex = timestamp.toString(16).padStart(12, '0');
  
  // Generate random bytes for the rest
  const randomBytes = new Array(16);
  for (let i = 0; i < 16; i++) {
    randomBytes[i] = Math.floor(Math.random() * 256);
  }
  
  // Set version (7) and variant bits
  randomBytes[6] = (randomBytes[6] & 0x0f) | 0x70; // Version 7
  randomBytes[8] = (randomBytes[8] & 0x3f) | 0x80; // Variant 10
  
  // Combine timestamp and random bytes
  const hex = timestampHex + randomBytes.map(b => b.toString(16).padStart(2, '0')).join('');
  
  // Format as UUID
  return [
    hex.substring(0, 8),
    hex.substring(8, 12),
    hex.substring(12, 16),
    hex.substring(16, 20),
    hex.substring(20, 32)
  ].join('-');
}

interface UUIDOptions {
  uppercase: boolean;
  hyphens: boolean;
  braces: boolean;
}

export function generateUUID(version: 'v4' | 'v7' = 'v4'): string {
  return version === 'v4' ? uuidv4() : uuidv7();
}

export function formatUUID(uuid: string, options: UUIDOptions): string {
  let formatted = uuid;
  
  // Remove hyphens if not wanted
  if (!options.hyphens) {
    formatted = formatted.replace(/-/g, '');
  }
  
  // Convert case
  if (options.uppercase) {
    formatted = formatted.toUpperCase();
  } else {
    formatted = formatted.toLowerCase();
  }
  
  // Add braces if requested
  if (options.braces) {
    formatted = `{${formatted}}`;
  }
  
  return formatted;
}

export function generateUUIDs(count: number, version: 'v4' | 'v7' = 'v4', options: UUIDOptions): string[] {
  const uuids: string[] = [];
  
  for (let i = 0; i < count; i++) {
    const uuid = generateUUID(version);
    uuids.push(formatUUID(uuid, options));
  }
  
  return uuids;
}

export function validateUUID(uuid: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-7][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
}
