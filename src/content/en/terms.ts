import { SITE_CONFIG } from '../../config/site.config';
import { TermsCopy } from '../types';

const c = SITE_CONFIG;
const company = c.brand.registrationNumber
  ? `${c.brand.legalName}, Reg. No. ${c.brand.registrationNumber}`
  : c.brand.legalName;

/**
 * Terms & Conditions for quotes, invoices and services. English is the binding version
 * (the isiZulu page shows this text with a note). Not legal advice — have it reviewed.
 */
export const TERMS_EN: TermsCopy = {
  metaTitle: `Terms & Conditions | ${c.brand.name}`,
  metaDescription: `Terms and conditions for quotes, installations and IT support services by ${c.brand.name}, Port Shepstone and the South Coast.`,
  h1: 'Terms & Conditions',
  intro: [
    `These terms apply to all quotes, invoices and services provided by ${company} ("we", "us").`,
    'Last updated: 10 December 2026.',
  ],
  sections: [
    {
      heading: 'Acceptance & validity',
      body: ['A quote is valid until the expiry date shown on it. Acceptance in writing (including email or WhatsApp) or payment of the deposit constitutes acceptance of these terms.'],
    },
    {
      heading: 'Payment',
      body: ['A 50% deposit is required before work is scheduled or equipment is ordered. The balance is payable on completion. Invoices are due within 7 days of the invoice date. Overdue amounts attract interest at the rate prescribed under the Prescribed Rate of Interest Act, 55 of 1975.'],
    },
    {
      heading: 'Ownership of equipment',
      body: ['All equipment supplied remains our property until paid for in full. We may remove unpaid equipment on reasonable notice.'],
    },
    {
      heading: 'Scope & changes',
      body: ['Only the items listed on the quote are included. Additional work, equipment or return visits caused by site conditions outside our control (for example no power, no access, or nobody present to let us in) will be quoted and charged separately. A call-out fee applies to every site visit.'],
    },
    {
      heading: 'Exclusions',
      body: ['Unless stated otherwise on the quote, our services exclude:'],
      list: [
        'SIM cards, data and internet service fees',
        'Electrical work, structural or roof work',
        'Building, body corporate or landlord permissions',
        'Third-party software licences',
      ],
    },
    {
      heading: 'Client data & backups',
      important: true,
      body: ['The client is responsible for backing up all data before any work begins. We take reasonable care with every device, but we are not liable for the loss of data, software or settings.'],
    },
    {
      heading: 'Warranty',
      body: ['Our workmanship is guaranteed for 3 months from the date of completion. Equipment carries the manufacturer\'s warranty and any warranty implied by the Consumer Protection Act, 68 of 2008. Warranty does not cover damage caused by power surges, lightning, water, misuse, or work done by third parties.'],
    },
    {
      heading: 'Limitation of liability',
      important: true,
      body: ['Except where caused by our gross negligence, our total liability for any claim is limited to the value of the relevant quote or invoice. We are not liable for indirect or consequential losses, such as loss of income, profit or business interruption.'],
    },
    {
      heading: 'Cancellation',
      body: ['Deposits cover equipment ordered for the job. If a job is cancelled, the deposit is refundable only for items that can be returned to our supplier, less any supplier restocking fee and any work already done.'],
    },
    {
      heading: 'Access & safety',
      body: ['The client must provide safe access to the site, working power points and any permissions required (for example body corporate or landlord approval) before installation day.'],
    },
    {
      heading: 'Privacy',
      body: ['We handle client information in line with the Protection of Personal Information Act (POPIA) and use it only to provide our services. See our privacy policy for details.'],
    },
    {
      heading: 'Questions',
      body: [`If anything in these terms is unclear, contact us before accepting a quote: ${c.contact.email} · WhatsApp ${c.contact.phoneDisplay}.`],
    },
  ],
};
