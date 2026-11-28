import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { LanguageSwitcher } from './language-switcher';
import { provideTestTranslations } from '../../testing/translations';

@Component({ template: '' })
class DummyComponent {}

describe('LanguageSwitcher', () => {
  let fixture: ComponentFixture<LanguageSwitcher>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LanguageSwitcher],
      providers: [
        provideRouter([{ path: '**', component: DummyComponent }]),
        provideTestTranslations(),
      ],
    }).compileComponents();
    router = TestBed.inject(Router);
    await router.navigateByUrl('/pl/o-mnie');
    fixture = TestBed.createComponent(LanguageSwitcher);
    fixture.detectChanges();
  });

  it('marks the current language with aria-current (no link)', () => {
    const current = fixture.nativeElement.querySelector('[aria-current="true"]') as HTMLElement;
    expect(current?.textContent).toContain('Polski');
  });

  it('renders a real <a hreflang> to the same page in English', () => {
    const link = fixture.nativeElement.querySelector('a[hreflang="en"]') as HTMLAnchorElement;
    expect(link?.getAttribute('href')).toBe('/en/about');
  });

  it('offers the same page in Spanish with its full name', () => {
    const link = fixture.nativeElement.querySelector('a[hreflang="es"]') as HTMLAnchorElement;
    expect(link?.getAttribute('href')).toBe('/es/sobre-mi');
    expect(link?.textContent?.trim()).toBe('Español');
    expect(link?.getAttribute('lang')).toBe('es');
  });

  it('navigates to the same page without reload on click', async () => {
    const link = fixture.nativeElement.querySelector('a[hreflang="en"]') as HTMLAnchorElement;
    link.click();
    await fixture.whenStable();
    expect(router.url).toBe('/en/about');
  });
});
