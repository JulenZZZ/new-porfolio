import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { projectsEn } from '../data/projects.en';
import { ProjectGrid } from './project-grid';

describe('ProjectGrid', () => {
  function setup(lang: 'pl' | 'en'): HTMLElement {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(ProjectGrid);
    fixture.componentRef.setInput('projects', projectsEn);
    fixture.componentRef.setInput('lang', lang);
    fixture.componentRef.setInput('hrefPrefix', `/${lang}/portfolio`);
    fixture.detectChanges();
    return fixture.nativeElement;
  }

  it('renders one card per project, in the given order', () => {
    const titles = [...setup('en').querySelectorAll('.project-card h3')].map((h) => h.textContent);
    expect(titles).toEqual(projectsEn.map((project) => project.title));
  });

  it('links each card to its detail page', () => {
    const link = setup('en').querySelector('.project-card__link');
    expect(link?.getAttribute('href')).toBe('/en/portfolio/yourmed');
  });

  it('localizes the tagline', () => {
    const tagline = setup('pl').querySelector('.project-card p');
    expect(tagline?.textContent).toBe(projectsEn[0].tagline.pl);
  });
});
