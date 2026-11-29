import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Faq } from '../../content';

/** Native <details> accordion: zero JS, and answers stay in the HTML for crawlers. */
@Component({
  selector: 'app-faq-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="faq">
      @for (f of faqs(); track f.q; let i = $index) {
        <details class="faq__item" [open]="openFirst() && i === 0">
          <summary class="faq__q">{{ f.q }}</summary>
          <div class="faq__a"><p>{{ f.a }}</p></div>
        </details>
      }
    </div>
  `,
})
export class FaqList {
  readonly faqs = input.required<Faq[]>();
  /** Open the first answer by default. */
  readonly openFirst = input(false);
}
