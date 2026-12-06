import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HELP_TOPICS, HelpSlug, Lang, getContent } from '../../content';
import { link } from '../core/paths';
import { Icon } from './icon';

/**
 * Everyday-problem links ("WiFi not working", "Slow laptop"…).
 * - cards (default): icon + plain-language title + summary, for the home and help pages.
 * - chips: compact keyword links, e.g. under each town page.
 */
@Component({
  selector: 'app-help-grid',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  template: `
    @if (variant() === 'chips') {
      <ul class="chip-list">
        @for (h of items(); track h.slug) {
          <li><a class="chip" [routerLink]="h.href">{{ h.name }}</a></li>
        }
      </ul>
    } @else {
      <ul class="card-grid card-grid--4">
        @for (h of items(); track h.slug) {
          <li class="card">
            <span class="card__icon"><app-icon [name]="h.icon" [size]="26" /></span>
            <h3 class="card__title"><a [routerLink]="h.href" class="card__link">{{ h.name }}</a></h3>
            <p class="card__text">{{ h.summary }}</p>
            <span class="card__more" aria-hidden="true">{{ more() }} <app-icon name="arrow" [size]="16" /></span>
          </li>
        }
      </ul>
    }
  `,
})
export class HelpGrid {
  readonly lang = input.required<Lang>();
  readonly variant = input<'cards' | 'chips'>('cards');
  /** Leave one topic out (the page you are on). */
  readonly exclude = input<HelpSlug | null>(null);

  protected readonly more = computed(() => getContent(this.lang()).ui.cta.learnMore);
  protected readonly items = computed(() => {
    const c = getContent(this.lang());
    return HELP_TOPICS.filter((h) => h.slug !== this.exclude()).map((h) => ({
      slug: h.slug,
      icon: h.icon,
      name: c.help[h.slug].name,
      summary: c.help[h.slug].summary,
      href: link(this.lang(), `/help/${h.slug}`),
    }));
  });
}
