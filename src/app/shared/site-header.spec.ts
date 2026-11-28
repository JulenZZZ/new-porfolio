import { TestBed, ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { LanguageService } from '../core/language.service';
import { ThemeService } from '../core/theme.service';
import { provideTestTranslations } from '../../testing/translations';
import { SiteHeader } from './site-header';

describe('SiteHeader', () => {
  let fixture: ComponentFixture<SiteHeader>;
  let previous: string | null;

  beforeEach(() => {
    previous = localStorage.getItem('theme');
    localStorage.setItem('theme', 'light');
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideTestTranslations()],
    });
    TestBed.inject(LanguageService).use('en');
    fixture = TestBed.createComponent(SiteHeader);
    fixture.detectChanges();
  });

  afterEach(() => {
    if (previous === null) localStorage.removeItem('theme');
    else localStorage.setItem('theme', previous);
    document.documentElement.removeAttribute('data-theme');
    document.body.style.overflow = '';
  });

  it('renders the localized desktop navigation', () => {
    const links = [...fixture.nativeElement.querySelectorAll('.desktop-nav__link')];
    expect(links.map((a) => (a as HTMLElement).textContent!.trim())).toEqual([
      'Home',
      'About',
      'Portfolio',
      'Contact',
    ]);
  });

  it('toggles dark mode from the header button', () => {
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('.icon-btn');
    expect(button.getAttribute('aria-label')).toBe('Switch to dark mode');

    button.click();
    fixture.detectChanges();

    expect(TestBed.inject(ThemeService).currentTheme()).toBe('dark');
    expect(button.getAttribute('aria-label')).toBe('Switch to light mode');
  });

  it('opens the mobile menu from the burger button', () => {
    const burger: HTMLButtonElement = fixture.nativeElement.querySelector('.burger');
    expect(burger.getAttribute('aria-expanded')).toBe('false');

    burger.click();
    fixture.detectChanges();

    expect(burger.getAttribute('aria-expanded')).toBe('true');
    expect(fixture.nativeElement.querySelector('.menu-overlay')).toBeTruthy();
  });
});
