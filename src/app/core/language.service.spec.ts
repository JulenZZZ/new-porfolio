import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TranslateService } from '@ngx-translate/core';
import { DEFAULT_LANG } from '../i18n/routes.i18n';
import { LanguageService } from './language.service';
import { provideTestTranslations } from '../../testing/translations';

describe('LanguageService', () => {
  let service: LanguageService;
  let translate: TranslateService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideTestTranslations()] });
    service = TestBed.inject(LanguageService);
    translate = TestBed.inject(TranslateService);
  });

  it('creates with the default language active', () => {
    expect(service).toBeTruthy();
    expect(service.currentLang()).toBe(DEFAULT_LANG);
  });

  it('detect() uses the browser language when nothing is stored', () => {
    window.localStorage.clear();
    spyOn(translate, 'getBrowserLang').and.returnValue('en');
    expect(service.detect()).toBe('en');
  });

  it('detect() picks Spanish for a Spanish browser', () => {
    window.localStorage.clear();
    spyOn(translate, 'getBrowserLang').and.returnValue('es');
    expect(service.detect()).toBe('es');
  });

  it('detect() falls back to the default for an unsupported browser language', () => {
    window.localStorage.clear();
    spyOn(translate, 'getBrowserLang').and.returnValue('de');
    expect(service.detect()).toBe(DEFAULT_LANG);
  });

  it('use() switches language, <html lang> and persists the choice', () => {
    service.use('en');
    expect(service.currentLang()).toBe('en');
    expect(document.documentElement.lang).toBe('en');
    expect(window.localStorage.getItem('jz-lang')).toBe('en');
    expect(translate.getFallbackLang()).toBeNull();

    service.use('pl');
    expect(service.currentLang()).toBe('pl');
    expect(document.documentElement.lang).toBe('pl');
  });

  it('declares <html lang> during prerender without persisting anything', () => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [provideTestTranslations(), { provide: PLATFORM_ID, useValue: 'server' }],
    });
    window.localStorage.removeItem('jz-lang');

    TestBed.inject(LanguageService).use('es');

    expect(document.documentElement.getAttribute('lang')).toBe('es');
    expect(window.localStorage.getItem('jz-lang')).toBeNull();
  });

  it('detect() honors the persisted choice', () => {
    service.use('en');
    expect(service.detect()).toBe('en');
  });
});
