import { Injectable, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { getContent } from '../../content';
import { splitLang } from './paths';

/** Tracks the active language from the URL, for components outside the router outlet. */
@Injectable({ providedIn: 'root' })
export class LangService {
  private readonly router = inject(Router);

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  readonly lang = computed(() => splitLang(this.url())[0]);
  /** Current path without language prefix — used by the language switcher. */
  readonly neutralPath = computed(() => splitLang(this.url())[1]);
  readonly content = computed(() => getContent(this.lang()));
}
