import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ScrollService } from './scroll.service';

describe('ScrollService', () => {
  let service: ScrollService;
  let scrollTo: jasmine.Spy;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    service = TestBed.inject(ScrollService);
    scrollTo = spyOn(window, 'scrollTo');
  });

  it('scrolls smoothly to the top', () => {
    service.scrollToTop();
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' } as never);
  });

  it('scrolls to an existing fragment target', () => {
    const target = document.createElement('section');
    target.id = 'scroll-target';
    document.body.appendChild(target);
    const into = spyOn(target, 'scrollIntoView');

    service.scrollToFragment('scroll-target');

    expect(into).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });
    target.remove();
  });

  it('falls back to the top for an unknown fragment', () => {
    service.scrollToFragment('does-not-exist');
    expect(scrollTo).toHaveBeenCalled();
  });
});
