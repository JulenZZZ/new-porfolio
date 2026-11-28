import { TestBed } from '@angular/core/testing';
import { CtaBlock, type CtaLink } from './cta-block';

describe('CtaBlock', () => {
  function setup(primary: CtaLink, secondary?: CtaLink): HTMLElement {
    const fixture = TestBed.createComponent(CtaBlock);
    fixture.componentRef.setInput('title', 'Title');
    fixture.componentRef.setInput('primary', primary);
    fixture.componentRef.setInput('secondary', secondary);
    fixture.detectChanges();
    return fixture.nativeElement;
  }

  it('renders only the primary link when there is no secondary one', () => {
    const links = setup({ label: 'Go', href: '/en' }).querySelectorAll('a');
    expect(links.length).toBe(1);
    expect(links[0].getAttribute('href')).toBe('/en');
    expect(links[0].getAttribute('target')).toBeNull();
  });

  it('opens external links in a new tab', () => {
    const el = setup(
      { label: 'Go', href: '/en' },
      { label: 'Out', href: 'https://example.com/', external: true },
    );
    const external = el.querySelector('.cta__secondary')!;
    expect(external.getAttribute('target')).toBe('_blank');
    expect(external.getAttribute('rel')).toBe('noopener');
  });
});
