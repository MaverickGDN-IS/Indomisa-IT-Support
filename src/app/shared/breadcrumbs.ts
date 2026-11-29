import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface Crumb {
  name: string;
  /** Site-relative (language-prefixed) URL. Omit for the current page. */
  href?: string;
}

@Component({
  selector: 'app-breadcrumbs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        @for (c of items(); track c.name; let last = $last) {
          <li>
            @if (c.href && !last) {
              <a [routerLink]="c.href">{{ c.name }}</a>
            } @else {
              <span aria-current="page">{{ c.name }}</span>
            }
          </li>
        }
      </ol>
    </nav>
  `,
})
export class Breadcrumbs {
  readonly items = input.required<Crumb[]>();
}
