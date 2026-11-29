import { Injectable } from '@angular/core';

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
  /** Honeypot: stays empty for real visitors. */
  website: string;
}

export type ContactResult = 'sent' | 'invalid' | 'rate_limited' | 'failed';

/** Sends the contact form to the `/api/contact` serverless function. */
@Injectable({ providedIn: 'root' })
export class ContactFormService {
  async send(message: ContactMessage): Promise<ContactResult> {
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(message),
        signal: AbortSignal.timeout(15000),
      });
      if (response.status === 429) return 'rate_limited';
      if (response.status === 400) return 'invalid';
      if (!response.ok) return 'failed';
      /* A static host can answer 200 with HTML: only trust the function. */
      const body = (await response.json()) as { ok?: boolean };
      return body.ok === true ? 'sent' : 'failed';
    } catch {
      return 'failed';
    }
  }
}
