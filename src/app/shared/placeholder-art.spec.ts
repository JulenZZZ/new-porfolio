import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PlaceholderArt } from './placeholder-art';

describe('PlaceholderArt', () => {
  let fixture: ComponentFixture<PlaceholderArt>;

  function setup(inputs: Record<string, unknown>): HTMLElement {
    fixture = TestBed.createComponent(PlaceholderArt);
    fixture.componentRef.setInput('alt', 'Example art');
    for (const [name, value] of Object.entries(inputs)) {
      fixture.componentRef.setInput(name, value);
    }
    fixture.detectChanges();
    return fixture.nativeElement;
  }

  it('shows the monogram when there is no image', () => {
    const el = setup({});
    expect(el.querySelector('.monogram')?.textContent).toContain('JZ');
    expect(el.querySelector('img')).toBeNull();
    expect(el.querySelector('[role="img"]')?.getAttribute('aria-label')).toBe('Example art');
  });

  it('applies the requested aspect ratio', () => {
    const frame = setup({ ratio: '10 / 9' }).querySelector<HTMLElement>('.placeholder-art')!;
    expect(frame.style.aspectRatio).toBe('10 / 9');
  });

  it('lazy-loads images unless they have priority', () => {
    const lazy = setup({ src: 'data:,' }).querySelector('img')!;
    expect(lazy.getAttribute('loading')).toBe('lazy');

    const eager = setup({ src: 'data:,', priority: true }).querySelector('img')!;
    expect(eager.getAttribute('loading')).toBe('eager');
    expect(eager.getAttribute('fetchpriority')).toBe('high');
  });

  it('falls back to the monogram when the image fails to load', () => {
    const el = setup({ src: 'data:,' });
    el.querySelector('img')!.dispatchEvent(new Event('error'));
    fixture.detectChanges();
    expect(el.querySelector('img')).toBeNull();
    expect(el.querySelector('.monogram')).toBeTruthy();
  });
});
