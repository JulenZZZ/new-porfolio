import { TestBed, ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { LanguageService } from '../core/language.service';
import { ScrollService } from '../core/scroll.service';
import { provideTestTranslations } from '../../testing/translations';
import { SiteFooter } from './site-footer';

describe('SiteFooter', () => {
  let fixture: ComponentFixture<SiteFooter>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideTestTranslations()],
    });
    TestBed.inject(LanguageService).use('en');
    fixture = TestBed.createComponent(SiteFooter);
    fixture.detectChanges();
  });

  it('takes the social links from the contact data', () => {
    const href = (label: string) =>
      fixture.nativeElement.querySelector(`a[aria-label="${label}"]`).getAttribute('href');
    expect(href('Email')).toBe('mailto:julenz485@gmail.com');
    expect(href('LinkedIn')).toContain('linkedin.com/in/');
    expect(href('GitHub')).toBe('https://github.com/JulenZZZ');
    expect(href('Fiverr')).toBe('https://www.fiverr.com/jzulaika');
  });

  it('shows the current year', () => {
    expect(fixture.nativeElement.querySelector('.site-footer__legal').textContent).toContain(
      String(new Date().getFullYear()),
    );
  });

  it('scrolls to the top from the back-to-top button', () => {
    const toTop = spyOn(TestBed.inject(ScrollService), 'scrollToTop');
    fixture.nativeElement.querySelector('.site-footer__top').click();
    expect(toTop).toHaveBeenCalled();
  });
});
