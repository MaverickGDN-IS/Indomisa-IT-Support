import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AREAS, AreaSlug, Lang, getContent } from '../../content';
import { link } from '../core/paths';
import { Icon } from './icon';

/**
 * Areas grouped by region, as internal links.
 * - `chips` (default): compact tag list, every region incl. the district page.
 * - `rows`: framed columns per region with keyword anchor text ("IT technician {Town}")
 *   and distance from base; the district page is linked underneath.
 */
@Component({
  selector: 'app-area-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  template: `
    @if (variant() === 'rows') {
      <div class="area-cols">
        @for (g of groups(); track g.region) {
          @if (g.region !== 'district') {
            <div class="area-col">
              <h3><app-icon name="pin" [size]="18" />{{ g.label }}</h3>
              <ul>
                @for (a of g.areas; track a.slug) {
                  <li>
                    <a class="area-row" [routerLink]="a.href">
                      <span>{{ a.anchor }}</span>
                      <span class="area-row__km" [class.area-row__km--base]="a.base">{{ a.km }}</span>
                    </a>
                  </li>
                }
              </ul>
            </div>
          }
        }
      </div>
      @for (g of groups(); track g.region) {
        @if (g.region === 'district') {
          @for (a of g.areas; track a.slug) {
            <p class="area-district"><a [routerLink]="a.href">{{ a.anchor }} →</a></p>
          }
        }
      }
    } @else {
      <div class="area-groups">
        @for (g of groups(); track g.region) {
          <div class="area-group">
            <h3 class="area-group__title">{{ g.label }}</h3>
            <ul class="chip-list">
              @for (a of g.areas; track a.slug) {
                <li><a class="chip" [routerLink]="a.href">{{ a.name }}</a></li>
              }
            </ul>
          </div>
        }
      </div>
    }
  `,
})
export class AreaList {
  readonly lang = input.required<Lang>();
  readonly exclude = input<AreaSlug | null>(null);
  readonly variant = input<'chips' | 'rows'>('chips');

  protected readonly groups = computed(() => {
    const ui = getContent(this.lang()).ui;
    const regions = ['south', 'north', 'inland', 'district'] as const;
    return regions
      .map((region) => ({
        region,
        label: ui.regions[region],
        areas: AREAS.filter((a) => a.region === region && a.slug !== this.exclude()).map((a) => ({
          slug: a.slug,
          name: a.name,
          anchor: ui.common.areaLink(a.name),
          base: !a.distanceKm,
          km: a.distanceKm ? `${a.distanceKm} km` : ui.common.baseLabel,
          href: link(this.lang(), `/areas/${a.slug}`),
        })),
      }))
      .filter((g) => g.areas.length);
  });
}
