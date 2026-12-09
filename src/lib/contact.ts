import { profile } from '@/config/profile';
import { isValidEmail } from '@/config/site';
import { validateContactPayload } from '@/lib/contact-validation';

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
  honeypot?: string;
}

export interface ContactSubmissionResult {
  success: boolean;
  status: 'sent' | 'not_configured' | 'validation_error' | 'rate_limited' | 'network_error' | 'server_error';
  message: string;
  mailtoUrl?: string;
}

export async function submitContactForm(data: ContactFormData): Promise<ContactSubmissionResult> {
  const validation = validateContactPayload(data);
  if (!validation.valid) {
    return {
      success: false,
      status: 'validation_error',
      message: validation.error,
    };
  }

  if (validation.isSpam) {
    return {
      success: true,
      status: 'sent',
      message: 'Your message has been received.',
    };
  }

  const { cleanName: name, cleanEmail: email, cleanMessage: message } = validation;
  const honeypot = data.honeypot?.trim() || '';

  const recipient = isValidEmail(profile.socials.email) ? profile.socials.email : '';
  const mailtoSubject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const mailtoBody = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
  );
  const mailtoUrl = recipient
    ? `mailto:${recipient}?subject=${mailtoSubject}&body=${mailtoBody}`
    : undefined;

  const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim() || '/api/contact';

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        message,
        honeypot,
        timestamp: new Date().toISOString(),
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const result = await res.json().catch(() => null);

    if (!res.ok) {
      if (res.status === 429) {
        return {
          success: false,
          status: 'rate_limited',
          message: result?.message || 'Rate limit exceeded. Please wait a few minutes before trying again.',
          mailtoUrl,
        };
      }
      return {
        success: false,
        status: (result?.status as ContactSubmissionResult['status']) || 'server_error',
        message: result?.message || 'The server could not accept the message. Please try email instead.',
        mailtoUrl,
      };
    }

    return {
      success: true,
      status: 'sent',
      message: result?.message || 'Your message has been received.',
      mailtoUrl: result?.mailtoUrl || mailtoUrl,
    };
  } catch (err: unknown) {
    const isAbort = err instanceof Error && err.name === 'AbortError';
    return {
      success: false,
      status: 'network_error',
      message: isAbort
        ? 'Request timed out. Please try emailing directly.'
        : 'Network failure while sending the message. Please try again or use direct email.',
      mailtoUrl,
    };
  }
}
