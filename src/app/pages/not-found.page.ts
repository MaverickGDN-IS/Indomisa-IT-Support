import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Lang, getContent } from '../../content';
import { link } from '../core/paths';
import { SeoService } from '../core/seo.service';

@Component({
  selector: 'app-not-found-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section class="dark page-hero page-hero--center">
      <div class="container container--narrow">
        <h1>{{ nf().title }}</h1>
        <p class="lead">{{ nf().text }}</p>
        <a class="btn btn--primary" [routerLink]="home()">{{ nf().back }}</a>
      </div>
    </section>
  `,
})
export class NotFoundPage {
  readonly lang = input<Lang>('en');
  protected readonly nf = computed(() => getContent(this.lang()).ui.notFound);
  protected readonly home = computed(() => link(this.lang(), '/'));

  constructor() {
    const seo = inject(SeoService);
    effect(() => {
      seo.update({ lang: this.lang(), path: '/404', title: this.nf().title, description: this.nf().text, noindex: true });
    });
  }
}
