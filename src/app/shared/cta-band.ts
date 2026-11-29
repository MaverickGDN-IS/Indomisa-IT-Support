import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { SITE_CONFIG } from '../../config/site.config';
import { LangService } from '../core/lang.service';
import { telLink, whatsappLink } from '../core/paths';
import { Icon } from './icon';

@Component({
  selector: 'app-cta-band',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    <section class="cta-band">
      <div class="container cta-band__inner">
        <div>
          <h2 class="cta-band__title">{{ ui().common.ctaBandTitle }}</h2>
          <p>{{ ui().common.ctaBandText }}</p>
        </div>
        <div class="btn-row">
          <a class="btn btn--primary btn--lg" [href]="tel"><app-icon name="phone" [size]="18" />{{ ui().cta.callNumber(phone) }}</a>
          <a class="btn btn--outline-light btn--lg" [href]="wa()" target="_blank" rel="noopener"><app-icon name="whatsapp" [size]="18" />{{ ui().cta.whatsapp }}</a>
        </div>
      </div>
    </section>
  `,
})
export class CtaBand {
  private readonly langSvc = inject(LangService);
  protected readonly ui = computed(() => this.langSvc.content().ui);
  protected readonly tel = telLink();
  protected readonly wa = computed(() => whatsappLink(this.langSvc.lang()));
  protected readonly phone = SITE_CONFIG.contact.phoneDisplay;
}
