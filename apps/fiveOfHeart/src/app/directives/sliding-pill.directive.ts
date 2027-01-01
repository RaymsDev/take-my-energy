import {
  afterNextRender,
  Directive,
  ElementRef,
  inject,
  Input,
  OnDestroy,
} from '@angular/core';

/**
 * Slides one shared highlight behind the active child instead of toggling a
 * background on each of them. Without JavaScript the child keeps its own.
 */
@Directive({ selector: '[appSlidingPill]', host: { class: 'pill-host' } })
export class SlidingPillDirective implements OnDestroy {
  /** Selector of the active child. */
  @Input({ required: true }) appSlidingPill!: string;

  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  private mutations?: MutationObserver;
  private resizes?: ResizeObserver;

  constructor() {
    afterNextRender(() => {
      const place = () => this.place();
      this.mutations = new MutationObserver(place);
      this.mutations.observe(this.host, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ['class', 'aria-pressed'],
      });
      this.resizes = new ResizeObserver(place);
      this.resizes.observe(this.host);
      place();
    });
  }

  ngOnDestroy(): void {
    this.mutations?.disconnect();
    this.resizes?.disconnect();
  }

  private place(): void {
    const active = this.host.querySelector<HTMLElement>(this.appSlidingPill);
    this.host.classList.toggle('pill-on', !!active?.offsetWidth);
    if (!active?.offsetWidth) return;

    const { style } = this.host;
    style.setProperty('--pill-x', `${active.offsetLeft}px`);
    style.setProperty('--pill-y', `${active.offsetTop}px`);
    style.setProperty('--pill-w', `${active.offsetWidth}px`);
    style.setProperty('--pill-h', `${active.offsetHeight}px`);
  }
}
