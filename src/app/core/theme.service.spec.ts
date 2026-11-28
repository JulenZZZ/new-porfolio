import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  let previous: string | null;

  beforeEach(() => {
    previous = localStorage.getItem('theme');
    localStorage.removeItem('theme');
  });

  afterEach(() => {
    if (previous === null) localStorage.removeItem('theme');
    else localStorage.setItem('theme', previous);
    document.documentElement.removeAttribute('data-theme');
  });

  function prefersDark(matches: boolean): void {
    spyOn(window, 'matchMedia').and.returnValue({ matches } as MediaQueryList);
  }

  it('follows the system preference when nothing is saved', () => {
    prefersDark(true);
    expect(TestBed.inject(ThemeService).currentTheme()).toBe('dark');
  });

  it('prefers the saved theme over the system preference', () => {
    prefersDark(true);
    localStorage.setItem('theme', 'light');
    expect(TestBed.inject(ThemeService).currentTheme()).toBe('light');
  });

  it('toggles the theme, updating <html data-theme> and storage', () => {
    prefersDark(false);
    const service = TestBed.inject(ThemeService);
    TestBed.tick();
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');

    service.toggleTheme();
    TestBed.tick();
    expect(service.currentTheme()).toBe('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');

    service.toggleTheme();
    expect(service.currentTheme()).toBe('light');
  });

  it('stays light and touches no browser API during prerender', () => {
    const media = spyOn(window, 'matchMedia');
    TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: 'server' }] });
    expect(TestBed.inject(ThemeService).currentTheme()).toBe('light');
    expect(media).not.toHaveBeenCalled();
  });
});
