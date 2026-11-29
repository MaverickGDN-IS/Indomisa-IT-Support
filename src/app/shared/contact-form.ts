import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { SITE_CONFIG } from '../../config/site.config';
import { AREAS, Lang, SERVICES, getContent } from '../../content';
import { whatsappLink } from '../core/paths';

type Status = 'idle' | 'sending' | 'success' | 'error';

/**
 * Quote / call-out request form.
 * - With `forms.endpoint` set in site.config.ts: POSTs JSON to it (Formspree, Getform, own API…).
 * - Without: opens WhatsApp with the enquiry pre-filled, so leads are never lost.
 */
@Component({
  selector: 'app-contact-form',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let f = ui().form;
    <form class="form" (submit)="submit($event)">
      <h2 class="form__title">{{ f.heading }}</h2>
      <p class="muted">{{ f.intro }}</p>

      <div class="form__row">
        <label class="field">
          <span class="field__label">{{ f.name }} *</span>
          <input name="name" type="text" autocomplete="name" required maxlength="100" />
        </label>
        <label class="field">
          <span class="field__label">{{ f.phone }} *</span>
          <input name="phone" type="tel" autocomplete="tel" inputmode="tel" required maxlength="30" />
        </label>
      </div>

      <label class="field">
        <span class="field__label">{{ f.email }}</span>
        <input name="email" type="email" autocomplete="email" maxlength="120" />
      </label>

      <div class="form__row">
        <label class="field">
          <span class="field__label">{{ f.area }} *</span>
          <select name="area" required>
            <option value="">{{ f.selectPlaceholder }}</option>
            @for (a of areas; track a.slug) {
              <option [value]="a.name" [selected]="a.slug === presetArea()">{{ a.name }}</option>
            }
            <option [value]="f.other">{{ f.other }}</option>
          </select>
        </label>
        <label class="field">
          <span class="field__label">{{ f.service }} *</span>
          <select name="service" required>
            <option value="">{{ f.selectPlaceholder }}</option>
            @for (s of services(); track s.slug) {
              <option [value]="s.name" [selected]="s.slug === presetService()">{{ s.name }}</option>
            }
            <option [value]="f.other">{{ f.other }}</option>
          </select>
        </label>
      </div>

      <label class="field">
        <span class="field__label">{{ f.message }} *</span>
        <textarea name="message" rows="5" required maxlength="2000"></textarea>
      </label>

      <!-- Honeypot: hidden from people, bots fill it in -->
      <label class="hp" aria-hidden="true">Leave empty <input name="_gotcha" type="text" tabindex="-1" autocomplete="off" /></label>

      <label class="check">
        <input name="consent" type="checkbox" required />
        <span>{{ f.consent }}</span>
      </label>

      @if (!hasEndpoint) {
        <p class="muted small">{{ f.viaWhatsapp }}</p>
      }

      <button class="btn btn--primary btn--lg" type="submit" [disabled]="status() === 'sending'">
        {{ status() === 'sending' ? f.sending : f.submit }}
      </button>

      <div aria-live="polite">
        @if (status() === 'success') {
          <p class="alert alert--success">{{ f.success }}</p>
        } @else if (status() === 'error') {
          <p class="alert alert--error">{{ f.error }}</p>
        }
      </div>
    </form>
  `,
})
export class ContactForm {
  readonly lang = input.required<Lang>();
  readonly presetService = input<string | null>(null);
  readonly presetArea = input<string | null>(null);

  protected readonly status = signal<Status>('idle');
  protected readonly hasEndpoint = !!SITE_CONFIG.forms.endpoint;
  protected readonly ui = computed(() => getContent(this.lang()).ui);
  protected readonly areas = AREAS.filter((a) => a.region !== 'district');
  protected readonly services = computed(() => {
    const c = getContent(this.lang());
    return SERVICES.map((s) => ({ slug: s.slug, name: c.services[s.slug].name }));
  });

  protected async submit(event: Event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    if (!form.reportValidity()) return;

    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    if (data['_gotcha']) return; // bot

    const summary = `${data['service']} — ${data['area']}\n${data['message']}\n\n${data['name']} · ${data['phone']}${data['email'] ? ' · ' + data['email'] : ''}`;

    if (!this.hasEndpoint) {
      window.open(whatsappLink(this.lang(), '\n' + summary), '_blank', 'noopener');
      this.status.set('success');
      form.reset();
      return;
    }

    this.status.set('sending');
    try {
      const res = await fetch(SITE_CONFIG.forms.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, language: this.lang(), page: location.pathname, _subject: `Website enquiry: ${data['service']} (${data['area']})` }),
      });
      if (!res.ok) throw new Error(String(res.status));
      this.status.set('success');
      form.reset();
    } catch {
      this.status.set('error');
    }
  }
}
