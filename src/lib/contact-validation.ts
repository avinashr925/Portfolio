import { isValidEmail } from '@/config/site';

export interface ContactPayloadInput {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  honeypot?: unknown;
}

export type ContactValidationResult =
  | {
      valid: true;
      isSpam: true;
    }
  | {
      valid: true;
      isSpam: false;
      cleanName: string;
      cleanEmail: string;
      cleanMessage: string;
    }
  | {
      valid: false;
      error: string;
    };

export function validateContactPayload(body: unknown): ContactValidationResult {
  if (!body || typeof body !== 'object') {
    return { valid: false, error: 'Invalid request body format.' };
  }

  const record = body as ContactPayloadInput;

  if (typeof record.honeypot === 'string' && record.honeypot.trim().length > 0) {
    return { valid: true, isSpam: true };
  }

  const cleanName = typeof record.name === 'string' ? record.name.trim() : '';
  const cleanEmail = typeof record.email === 'string' ? record.email.trim() : '';
  const cleanMessage = typeof record.message === 'string' ? record.message.trim() : '';

  if (!cleanName || cleanName.length < 2 || cleanName.length > 100) {
    return { valid: false, error: 'Name must be between 2 and 100 characters.' };
  }

  if (!isValidEmail(cleanEmail) || cleanEmail.length > 120) {
    return { valid: false, error: 'Please provide a valid email address.' };
  }

  if (!cleanMessage || cleanMessage.length < 10 || cleanMessage.length > 3000) {
    return { valid: false, error: 'Message must be between 10 and 3,000 characters.' };
  }

  return {
    valid: true,
    isSpam: false,
    cleanName,
    cleanEmail,
    cleanMessage,
  };
}
