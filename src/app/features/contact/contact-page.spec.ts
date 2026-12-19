import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ContactPage } from './contact-page';
import { LanguageService } from '../../core/language.service';
import { SeoService } from '../../core/seo.service';
import { provideTestTranslations } from '../../../testing/translations';

describe('ContactPage', () => {
  let fixture: ComponentFixture<ContactPage>;
  let seoSpy: jasmine.SpyObj<SeoService>;
  let languages: LanguageService;

  beforeEach(async () => {
    seoSpy = jasmine.createSpyObj<SeoService>('SeoService', [
      'build',
      'setAlternates',
      'setJsonLd',
    ]);
    await TestBed.configureTestingModule({
      imports: [ContactPage],
      providers: [
        { provide: SeoService, useValue: seoSpy },
        provideTestTranslations(),
      ],
    }).compileComponents();
    languages = TestBed.inject(LanguageService);
    languages.use('en');
    fixture = TestBed.createComponent(ContactPage);
    fixture.detectChanges();
  });

  it('offers the contact form and keeps the email link as an alternative', () => {
    expect(fixture.nativeElement.querySelector('app-contact-form form')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('.big-mail')).toBeTruthy();
  });

  it('renders a big mailto CTA with per-language subject', () => {
    const big = fixture.nativeElement.querySelector('.big-mail');
    const href = big.getAttribute('href');
    expect(href).toContain('mailto:julenz485@gmail.com?subject=');
    expect(decodeURIComponent(href)).toContain('inquiry from your website');
    languages.use('pl');
    fixture.detectChanges();
    expect(
      decodeURIComponent(fixture.nativeElement.querySelector('.big-mail').getAttribute('href')),
    ).toContain('wiadomość ze strony');
  });

  it('copies the email with aria-live confirmation', fakeAsync(() => {
    const writeText = spyOn(navigator.clipboard, 'writeText').and.resolveTo(undefined);
    const btn = fixture.nativeElement.querySelector('.mail-actions .btn-ghost');
    btn.click();
    tick();
    fixture.detectChanges();
    expect(writeText).toHaveBeenCalledWith('julenz485@gmail.com');
    const live = fixture.nativeElement.querySelector('.copied[aria-live="polite"]');
    expect(live.textContent).toContain('copied to clipboard');
  }));

  it('renders LinkedIn/GitHub/Fiverr cards, CV link and availability note', () => {
    const cards = fixture.nativeElement.querySelectorAll('.social-card');
    expect(cards.length).toBe(3);
    expect(cards[2].getAttribute('href')).toBe('https://www.fiverr.com/jzulaika');
    expect(fixture.nativeElement.querySelector('.meta a[href*="drive.google.com"]')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('.meta p').textContent).toContain(
      'open to new opportunities',
    );
  });

  it('builds SEO meta and alternates on init', () => {
    expect(seoSpy.build).toHaveBeenCalledTimes(1);
    expect(seoSpy.build.calls.mostRecent().args[0].canonical).toContain('/en/contact');
    expect(seoSpy.setAlternates).toHaveBeenCalledTimes(1);
  });
});
