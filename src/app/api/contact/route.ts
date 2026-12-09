import { NextRequest, NextResponse } from 'next/server';
import { profile } from '@/config/profile';
import { isValidEmail } from '@/config/site';
import { validateContactPayload } from '@/lib/contact-validation';
import { checkContactRateLimit } from '@/lib/rate-limit';

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return req.headers.get('x-real-ip') || '127.0.0.1';
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const rate = await checkContactRateLimit(ip);

    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          status: 'rate_limited',
          message: `Too many requests. Please try again in ${rate.resetInSeconds} seconds.`,
        },
        {
          status: 429,
          headers: { 'Retry-After': String(rate.resetInSeconds) },
        }
      );
    }

    const body = await req.json().catch(() => null);
    const validation = validateContactPayload(body);

    if (!validation.valid) {
      return NextResponse.json(
        {
          success: false,
          status: 'validation_error',
          message: validation.error,
        },
        { status: 400 }
      );
    }

    if (validation.isSpam) {
      return NextResponse.json(
        {
          success: true,
          status: 'sent',
          message: 'Message processed successfully.',
        },
        { status: 200 }
      );
    }

    const { cleanName, cleanEmail, cleanMessage } = validation;

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl && webhookUrl.startsWith('http')) {
      try {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: cleanName,
            email: cleanEmail,
            message: cleanMessage,
            ip,
            timestamp: new Date().toISOString(),
          }),
        });
      } catch (err) {
        console.error('Failed to forward contact submission to webhook:', err);
      }
    }

    const recipient = isValidEmail(profile.socials.email) ? profile.socials.email : '';
    const mailtoSubject = encodeURIComponent(`Portfolio inquiry from ${cleanName}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${cleanName}\nEmail: ${cleanEmail}\n\nMessage:\n${cleanMessage}`
    );
    const mailtoUrl = recipient
      ? `mailto:${recipient}?subject=${mailtoSubject}&body=${mailtoBody}`
      : undefined;

    return NextResponse.json(
      {
        success: true,
        status: 'sent',
        message: 'Your message was received. Thank you for reaching out!',
        mailtoUrl,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error('Contact endpoint exception:', err);
    return NextResponse.json(
      {
        success: false,
        status: 'server_error',
        message: 'An unexpected server error occurred. Please try emailing directly.',
      },
      { status: 500 }
    );
  }
}
