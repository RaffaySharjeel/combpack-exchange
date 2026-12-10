/**
 * Strips HTML angle brackets, control characters, and excess whitespace
 * to sanitize user-entered text before storing or rendering.
 */
export function sanitizeText(input: string, maxLength = 140): string {
  return input
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/[<>`]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Sanitizes a Pakistani phone / WhatsApp input keeping digits, +, spaces, and dashes.
 */
export function sanitizePhone(input: string): string {
  return input
    .replace(/[^0-9+\-\s()]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 24);
}

/**
 * Validates that a phone string has between 10 and 15 digits.
 */
export function isValidPakistanPhone(input: string): boolean {
  const digits = input.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

/**
 * Clamps numeric inputs cleanly within finite bounds.
 */
export function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, Math.round(value)));
}

/**
 * Formats PKR amounts with tabular commas.
 */
export function formatPKR(amount: number): string {
  return `PKR ${Math.round(amount).toLocaleString('en-PK')}`;
}

/**
 * Formats kilograms cleanly.
 */
export function formatKg(kg: number): string {
  return `${Math.round(kg).toLocaleString('en-PK')} kg`;
}
