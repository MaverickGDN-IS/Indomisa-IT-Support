import { Routes } from '@angular/router';
import { Lang } from '../content';
import { AreaDetailPage } from './pages/area-detail.page';
import { AreasPage } from './pages/areas.page';
import { HelpDetailPage } from './pages/help-detail.page';
import { HelpPage } from './pages/help.page';
import { HomePage } from './pages/home.page';
import { TechnicianPage } from './pages/technician.page';
import { NotFoundPage } from './pages/not-found.page';
import { ServiceDetailPage } from './pages/service-detail.page';
import { ServicesPage } from './pages/services.page';
import { AboutPage, ContactPage, FaqPage, PrivacyPage, TermsPage } from './pages/simple-pages';

/**
 * Same page tree per language. English lives at the root, isiZulu under /zu.
 * `lang` (route data) and `slug` (route param) are bound to page inputs via
 * withComponentInputBinding().
 */
function pages(lang: Lang): Routes {
  return [
    { path: '', component: HomePage, data: { lang } },
    { path: 'services', component: ServicesPage, data: { lang } },
    { path: 'services/:slug', component: ServiceDetailPage, data: { lang } },
    { path: 'areas', component: AreasPage, data: { lang } },
    { path: 'areas/:slug', component: AreaDetailPage, data: { lang } },
    { path: 'help', component: HelpPage, data: { lang } },
    { path: 'help/:slug', component: HelpDetailPage, data: { lang } },
    { path: 'about', component: AboutPage, data: { lang } },
    { path: 'about/technician', component: TechnicianPage, data: { lang } },
    { path: 'contact', component: ContactPage, data: { lang } },
    { path: 'faq', component: FaqPage, data: { lang } },
    { path: 'privacy', component: PrivacyPage, data: { lang } },
    { path: 'terms', component: TermsPage, data: { lang } },
  ];
}

export const routes: Routes = [
  { path: 'zu', children: pages('zu') },
  ...pages('en'),
  { path: '404', component: NotFoundPage },
  { path: '**', component: NotFoundPage },
];
