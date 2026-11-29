import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LanguageService } from '../../core/language.service';
import { ContactFormService, ContactResult } from '../../services/contact-form.service';
import { provideTestTranslations } from '../../../testing/translations';
import { ContactForm } from './contact-form';

describe('ContactForm', () => {
  let fixture: ComponentFixture<ContactForm>;
  let send: jasmine.Spy;
  let el: HTMLElement;

  beforeEach(async () => {
    send = jasmine.createSpy('send').and.resolveTo('sent' as ContactResult);
    TestBed.configureTestingModule({
      providers: [provideTestTranslations(), { provide: ContactFormService, useValue: { send } }],
    });
    TestBed.inject(LanguageService).use('en');
    fixture = TestBed.createComponent(ContactForm);
    fixture.componentRef.setInput('mailtoHref', 'mailto:owner@example.com');
    el = fixture.nativeElement;
    document.body.appendChild(el);
    await render();
  });

  afterEach(() => el.remove());

  async function render(): Promise<void> {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  function type(id: string, value: string): void {
    const field = el.querySelector<HTMLInputElement>(`#contact-${id}`)!;
    field.value = value;
    field.dispatchEvent(new Event('input'));
  }

  async function submit(): Promise<void> {
    el.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
    await render();
  }

  async function submitValid(): Promise<void> {
    type('name', 'Ada Lovelace');
    type('email', 'ada@example.com');
    type('message', 'Hello, I have a project.');
    await submit();
  }

  it('labels every visible field and posts, so data never lands in the URL', () => {
    for (const id of ['name', 'email', 'message']) {
      expect(el.querySelector(`label[for="contact-${id}"]`)).withContext(id).toBeTruthy();
    }
    expect(el.querySelector('form')!.getAttribute('method')).toBe('post');
    expect(el.querySelector('.privacy')!.textContent).toContain('Resend');
  });

  it('shows errors, focuses the first one and sends nothing', async () => {
    await submit();
    expect(send).not.toHaveBeenCalled();
    expect(el.querySelectorAll('[aria-invalid="true"]').length).toBe(3);
    expect(document.activeElement?.id).toBe('contact-name');
    expect(el.querySelector('#contact-email-error')).toBeTruthy();
  });

  it('rejects text made of spaces', async () => {
    type('name', '   ');
    type('email', 'ada@example.com');
    type('message', '             ');
    await submit();
    expect(send).not.toHaveBeenCalled();
  });

  it('sends a valid message, confirms and clears the form', async () => {
    await submitValid();
    expect(send).toHaveBeenCalledOnceWith({
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      message: 'Hello, I have a project.',
      website: '',
    });
    expect(el.querySelector('[role="status"]')!.textContent).toContain('Message sent');
    expect(el.querySelector<HTMLInputElement>('#contact-name')!.value).toBe('');
    expect(el.querySelector('[aria-invalid="true"]')).toBeNull();
  });

  it('keeps the text and offers email when sending fails', async () => {
    send.and.resolveTo('failed');
    await submitValid();
    expect(el.querySelector('[role="status"] a')!.getAttribute('href')).toBe(
      'mailto:owner@example.com',
    );
    expect(el.querySelector<HTMLInputElement>('#contact-name')!.value).toBe('Ada Lovelace');
  });
});

describe('ContactFormService', () => {
  const message = { name: 'Ada', email: 'ada@example.com', message: 'Hello there!', website: '' };
  const cases: [string, Response, ContactResult][] = [
    ['a confirmed send', Response.json({ ok: true }), 'sent'],
    ['a rate limit', new Response('', { status: 429 }), 'rate_limited'],
    ['a rejected message', new Response('', { status: 400 }), 'invalid'],
    ['a server error', new Response('', { status: 503 }), 'failed'],
    ['an HTML page instead of the function', new Response('<html></html>'), 'failed'],
  ];

  for (const [label, response, expected] of cases) {
    it(`reports ${label} as ${expected}`, async () => {
      spyOn(window, 'fetch').and.resolveTo(response);
      expect(await TestBed.inject(ContactFormService).send(message)).toBe(expected);
    });
  }
});
