import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { SITE_CONFIG } from '../../config/site.config';

/** Renders the configured logo image, or a text wordmark if no logo is set. */
@Component({
  selector: 'app-brand-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (src(); as s) {
      <img [src]="'/' + s" [alt]="name" [width]="w" [height]="h" [style.height.px]="height()" class="brand-logo__img" decoding="async" />
    } @else {
      <span class="brand-logo__text">{{ name }}</span>
    }
  `,
  styles: `
    :host { display: inline-flex; align-items: center; }
    .brand-logo__img { width: auto; display: block; }
    .brand-logo__text { font-family: var(--font-heading); font-weight: 800; font-size: 1.25rem; letter-spacing: -0.01em; }
  `,
})
export class BrandLogo {
  readonly onDark = input(false);
  /** Rendered height in px (width follows the logo's aspect ratio). */
  readonly height = input(SITE_CONFIG.brand.logoHeight);
  protected readonly name = SITE_CONFIG.brand.name;
  protected readonly w = SITE_CONFIG.brand.logoWidth;
  protected readonly h = SITE_CONFIG.brand.logoHeight;
  protected readonly src = computed(() =>
    this.onDark() ? (SITE_CONFIG.brand.logoOnDark ?? SITE_CONFIG.brand.logo) : SITE_CONFIG.brand.logo,
  );
}
