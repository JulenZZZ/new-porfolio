import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  inject,
  input,
  signal,
} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';
import { ContactFormService, ContactResult } from '../../services/contact-form.service';

/* Same limits as api/contact.ts, which is the check that really counts. */
const EMAIL = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]{2,}$/;

type Field = 'name' | 'email' | 'message';

/** Contact form with accessible errors and an email fallback. */
@Component({
  selector: 'app-contact-form',
  imports: [ReactiveFormsModule, TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form [formGroup]="form" method="post" novalidate (ngSubmit)="submit()">
      @for (field of fields; track field.id) {
        <div class="field">
          <label [for]="'contact-' + field.id">{{ 'contact.form.' + field.id | translate }}</label>
          @if (field.id === 'message') {
            <textarea
              id="contact-message"
              formControlName="message"
              rows="6"
              maxlength="4000"
              required
              [attr.aria-invalid]="invalid('message')"
              [attr.aria-describedby]="invalid('message') ? 'contact-message-error' : null"
            ></textarea>
          } @else {
            <input
              [id]="'contact-' + field.id"
              [type]="field.type"
              [formControlName]="field.id"
              [attr.autocomplete]="field.id"
              [attr.maxlength]="field.max"
              required
              [attr.aria-invalid]="invalid(field.id)"
              [attr.aria-describedby]="invalid(field.id) ? 'contact-' + field.id + '-error' : null"
            />
          }
          @if (invalid(field.id)) {
            <p class="error" [id]="'contact-' + field.id + '-error'">
              {{ 'contact.form.' + field.id + 'Error' | translate }}
            </p>
          }
        </div>
      }

      <div class="trap" aria-hidden="true">
        <label for="contact-website">Website</label>
        <input id="contact-website" formControlName="website" tabindex="-1" autocomplete="off" />
      </div>

      <p class="privacy">{{ 'contact.form.privacy' | translate }}</p>
      <button type="submit" class="btn-primary" [disabled]="!ready() || sending()">
        {{ (sending() ? 'contact.form.sending' : 'contact.form.send') | translate }}
      </button>

      <div class="status" role="status">
        @if (result(); as state) {
          <p [class.error]="state !== 'sent'">{{ 'contact.form.result.' + state | translate }}</p>
          @if (state !== 'sent') {
            <a [href]="mailtoHref()">{{ 'contact.form.fallback' | translate }}</a>
          }
        }
      </div>
    </form>
  `,
  styles: `
    form {
      display: grid;
      gap: var(--space-5);
      padding: var(--space-6);
      background: var(--surface);
      border: 1px solid var(--line);
      border-radius: var(--radius-card);
    }
    .field {
      display: grid;
      gap: var(--space-2);
    }
    label {
      font-weight: 600;
    }
    input,
    textarea {
      width: 100%;
      min-height: 44px;
      padding: var(--space-3);
      font: inherit;
      color: var(--ink);
      background: var(--bg);
      border: 1px solid var(--muted);
      border-radius: var(--radius-card);
    }
    textarea {
      resize: vertical;
    }
    input:focus-visible,
    textarea:focus-visible {
      outline: var(--focus-ring);
      outline-offset: var(--focus-offset);
    }
    [aria-invalid='true'] {
      border-color: var(--ember);
      border-width: 2px;
    }
    .error {
      font-weight: 600;
    }
    .error::before {
      content: '⚠ ';
    }
    .privacy {
      font-size: 0.875rem;
      color: var(--muted);
    }
    button {
      justify-self: start;
    }
    button:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    .trap {
      position: absolute;
      left: -10000px;
      width: 1px;
      height: 1px;
      overflow: hidden;
    }
  `,
})
export class ContactForm {
  /** Email link offered when the message cannot be sent. */
  readonly mailtoHref = input.required<string>();

  private readonly service = inject(ContactFormService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly builder = inject(NonNullableFormBuilder);

  protected readonly fields = [
    { id: 'name', type: 'text', max: 80 },
    { id: 'email', type: 'email', max: 254 },
    { id: 'message', type: 'text', max: 4000 },
  ] as const;

  protected readonly form = this.builder.group({
    name: ['', [Validators.required, Validators.pattern(/^\s*\S[\s\S]*\S\s*$/)]],
    email: ['', [Validators.required, Validators.pattern(EMAIL)]],
    message: ['', [Validators.required, Validators.pattern(/^\s*\S[\s\S]{8,}\S\s*$/)]],
    website: [''],
  });

  /** False in the prerendered HTML, so it cannot be submitted before JS runs. */
  protected readonly ready = signal(false);
  protected readonly sending = signal(false);
  protected readonly submitted = signal(false);
  protected readonly result = signal<ContactResult | null>(null);

  constructor() {
    afterNextRender(() => this.ready.set(true));
  }

  protected invalid(field: Field): boolean {
    return this.submitted() && this.form.controls[field].invalid;
  }

  async submit(): Promise<void> {
    if (this.sending()) return;
    this.submitted.set(true);
    this.result.set(null);
    if (this.form.invalid) {
      const first = this.fields.find((field) => this.form.controls[field.id].invalid);
      this.host.nativeElement.querySelector<HTMLElement>(`#contact-${first?.id}`)?.focus();
      return;
    }
    this.sending.set(true);
    const result = await this.service.send(this.form.getRawValue());
    this.sending.set(false);
    this.result.set(result);
    if (result === 'sent') {
      this.form.reset();
      this.submitted.set(false);
    }
  }
}
