import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SITE_CONFIG } from '../../config/site.config';
import { HREFLANG, Lang } from '../../content';
import { LangService } from '../core/lang.service';
import { baseHref, link, telLink } from '../core/paths';
import { BrandLogo } from './brand-logo';
import { Icon } from './icon';

@Component({
  selector: 'app-site-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, BrandLogo, Icon],
  template: `
    <a class="skip-link" href="#main">{{ ui().common.skipToContent }}</a>
    <header class="site-header">
      <div class="container site-header__inner">
        <a [routerLink]="l('/')" class="site-header__brand" [attr.aria-label]="brandName">
          <app-brand-logo [onDark]="true" />
        </a>

        <a class="btn btn--primary site-header__call" [href]="tel" [attr.aria-label]="ui().cta.call + ' ' + phone">
          <app-icon name="phone" [size]="18" />
        </a>

        <button
          type="button"
          class="site-header__toggle"
          [attr.aria-expanded]="open()"
          aria-controls="primary-nav"
          (click)="open.set(!open())"
        >
          <span class="sr-only">{{ open() ? ui().common.close : ui().common.menu }}</span>
          <span class="burger" [class.burger--open]="open()"></span>
        </button>

        <nav id="primary-nav" class="site-nav" [class.site-nav--open]="open()" [attr.aria-label]="ui().common.menu">
          <ul>
            @for (item of nav(); track item.path) {
              <li>
                <a
                  [routerLink]="l(item.path)"
                  routerLinkActive="is-active"
                                    (click)="open.set(false)"
                  >{{ item.label }}</a
                >
              </li>
            }
          </ul>
          <div class="site-nav__actions">
            <a class="btn btn--ghost lang-switch" [href]="otherHref()" [attr.hreflang]="otherHreflang()" [attr.lang]="other()">
              {{ ui().common.switchLanguage }}
            </a>
            <a class="btn btn--primary btn--sm" [href]="tel">
              <app-icon name="phone" [size]="16" />
              <span>{{ phone }}</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  `,
})
export class SiteHeader {
  private readonly langSvc = inject(LangService);
  protected readonly open = signal(false);
  protected readonly brandName = SITE_CONFIG.brand.name;
  protected readonly phone = SITE_CONFIG.contact.phoneDisplay;
  protected readonly tel = telLink();

  protected readonly ui = computed(() => this.langSvc.content().ui);
  protected readonly other = computed<Lang>(() => (this.langSvc.lang() === 'en' ? 'zu' : 'en'));
  protected readonly otherHreflang = computed(() => HREFLANG[this.other()]);
  protected readonly otherHref = computed(() => baseHref(this.other(), this.langSvc.neutralPath()));

  protected readonly nav = computed(() => {
    const n = this.ui().nav;
    return [
      { path: '/services', label: n.services },
      { path: '/areas', label: n.areas },
      { path: '/help', label: n.help },
      { path: '/about', label: n.about },
      { path: '/faq', label: n.faq },
      { path: '/contact', label: n.contact },
    ];
  });

  protected l(path: string) {
    return link(this.langSvc.lang(), path);
  }
}
