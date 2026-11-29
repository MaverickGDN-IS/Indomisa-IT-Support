import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { LangService } from '../core/lang.service';
import { telLink, whatsappLink } from '../core/paths';
import { Icon } from './icon';

/** Sticky call / WhatsApp bar on small screens — the main mobile conversion path. */
@Component({
  selector: 'app-mobile-cta-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    <div class="mobile-cta">
      <a class="mobile-cta__btn mobile-cta__btn--call" [href]="tel"><app-icon name="phone" [size]="20" />{{ ui().cta.call }}</a>
      <a class="mobile-cta__btn mobile-cta__btn--wa" [href]="wa()" target="_blank" rel="noopener"><app-icon name="whatsapp" [size]="20" />WhatsApp</a>
    </div>
  `,
})
export class MobileCtaBar {
  private readonly langSvc = inject(LangService);
  protected readonly ui = computed(() => this.langSvc.content().ui);
  protected readonly tel = telLink();
  protected readonly wa = computed(() => whatsappLink(this.langSvc.lang()));
}
