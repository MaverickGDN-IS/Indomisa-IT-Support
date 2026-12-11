import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Lang, getContent } from '../../content';
import { link } from '../core/paths';
import { Icon } from './icon';

/** Photo files for the technician (public/team). */
export const TECH_PHOTO = 'team/yakish-lee-devnarain';

/** "Meet your technician" card: square photo, name, role, one line and a link to the profile. */
@Component({
  selector: 'app-technician-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  template: `
    @let t = c();
    <div class="tech-card">
      <picture>
        <source [attr.srcset]="photo + '-square.webp'" type="image/webp" />
        <img class="tech-card__photo" [src]="photo + '-square.jpg'" [alt]="t.name" width="400" height="400" loading="lazy" decoding="async" />
      </picture>
      <div class="tech-card__body">
        <p class="kicker">{{ t.kicker }}</p>
        <h2 class="tech-card__name">{{ t.name }}</h2>
        <p class="tech-card__role">{{ t.role }}</p>
        <p>{{ t.cardText }}</p>
        <a class="btn" [routerLink]="href()"><app-icon name="arrow" [size]="16" />{{ t.cardLink }}</a>
      </div>
    </div>
  `,
})
export class TechnicianCard {
  readonly lang = input.required<Lang>();
  protected readonly photo = TECH_PHOTO;
  protected readonly c = computed(() => getContent(this.lang()).technician);
  protected readonly href = computed(() => link(this.lang(), '/about/technician'));
}
