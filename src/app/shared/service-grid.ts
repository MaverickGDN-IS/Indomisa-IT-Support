import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Lang, SERVICES, ServiceSlug, getContent } from '../../content';
import { link } from '../core/paths';
import { Icon } from './icon';

@Component({
  selector: 'app-service-grid',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  template: `
    <ul class="card-grid" [class.card-grid--4]="fourUp()">
      @for (s of items(); track s.slug) {
        <li class="card" [id]="s.slug">
          <span class="card__icon"><app-icon [name]="s.icon" [size]="26" /></span>
          <h3 class="card__title"><a [routerLink]="s.href" class="card__link">{{ s.name }}</a></h3>
          <p class="card__text">{{ s.summary }}</p>
          <span class="card__more" aria-hidden="true">{{ more() }} <app-icon name="arrow" [size]="16" /></span>
        </li>
      }
    </ul>
  `,
})
export class ServiceGrid {
  readonly lang = input.required<Lang>();
  /** Restrict to these slugs (in this order). Defaults to all services. */
  readonly only = input<ServiceSlug[] | null>(null);
  /** Fixed 4-column grid (home page) instead of auto-fill. */
  readonly fourUp = input(false);

  protected readonly more = computed(() => getContent(this.lang()).ui.cta.viewService);
  protected readonly items = computed(() => {
    const content = getContent(this.lang());
    const only = this.only();
    const metas = only ? only.map((slug) => SERVICES.find((s) => s.slug === slug)!).filter(Boolean) : SERVICES;
    return metas.map((s) => ({
      slug: s.slug,
      icon: s.icon,
      name: content.services[s.slug].name,
      summary: content.services[s.slug].summary,
      href: link(this.lang(), `/services/${s.slug}`),
    }));
  });
}
