import { SITE_CONFIG } from '../../config/site.config';
import { TechnicianCopy } from '../types';

const brand = SITE_CONFIG.brand.name;

/**
 * Technician profile, from Yakish-Lee Devnarain's CV. Personal phone/email and references
 * are deliberately NOT published. Client brands from contract work (Pepkor, Capitec, Spar,
 * Bargain Books, Hungry Lion) are described generically — confirm before naming them.
 */
export const TECHNICIAN_EN: TechnicianCopy = {
  metaTitle: `Yakish-Lee Devnarain | Field Technician | ${brand}`,
  metaDescription:
    'Meet Yakish-Lee Devnarain, field technician at Indomisa IT Solutions: 5+ years installing fibre, WiFi, Cisco Meraki networks, VSAT and CCTV across the KZN South Coast.',
  name: 'Yakish-Lee Devnarain',
  role: `Field Technician · ${brand}`,
  cardText:
    'Five years of fibre, WiFi, Cisco networking, VSAT and CCTV work for national retailers and banks — now bringing the same standard to homes and businesses on the South Coast.',
  cardLink: 'Meet your technician',
  kicker: 'Meet your technician',
  bio: [
    'Yakish-Lee is the technician you will meet when you book Indomisa IT Solutions. Based in Shelly Beach, he has spent the past five years as a contracted field technician for national IT service providers, installing and supporting networks in retail stores, ATM sites and offices across KwaZulu-Natal.',
    'That work covered everything from fibre cutovers and network cabinets to Cisco Meraki switches, VSAT links and PoE CCTV — often hundreds of kilometres from base, with a store waiting to trade. The same attention to detail and calm troubleshooting now goes into every home, farm and small business job.',
  ],
  facts: [
    { value: '5+', label: 'years in the field (since 2021)' },
    { value: 'KZN-wide', label: 'retail, bank and office sites supported' },
    { value: 'Code 8', label: 'licensed driver — comes to you' },
  ],
  skillsHeading: 'Skills and specialities',
  skills: [
    {
      group: 'Networking',
      items: [
        'Cisco Meraki switches and Cisco device configuration',
        'Router configuration (Cisco, FastNet, TP-Link)',
        'Network cabinets, patching and 28-port switch deployment',
        'Structured cabling through ceilings and server rooms',
        'RJ45 crimping and cable testing',
      ],
    },
    {
      group: 'Internet & signal',
      items: [
        'Fibre cutovers from ONT to router without downtime',
        'Signal investigations and Wi-Fi surveys',
        'SIM / LTE signal improvement with external antennas',
        'VSAT installation and configuration, incl. ATM sites',
        'Backup (secondary) router setups for redundancy',
      ],
    },
    {
      group: 'Wi-Fi, CCTV & smart home',
      items: [
        'Access point installation, including on ceilings',
        'Home router and Wi-Fi setup',
        'PoE CCTV camera installation and configuration',
        'Smart home installs such as smart switches',
        'On-site support when a site is offline',
      ],
    },
  ],
  experienceHeading: 'Experience',
  experience: [
    {
      role: 'Contracted Field Technician',
      org: 'BCX FastNet',
      period: '2025 – present',
      points: [
        'Installing and configuring Cisco Meraki switches for a national grocery retailer',
        'Router, Wi-Fi and access point installations; fibre cutovers and signal investigations',
        'Network cabling in cabinets and server rooms; VSAT and FastNet router configuration',
        'On-site support for offline sites',
      ],
    },
    {
      role: 'Contracted Field Technician',
      org: 'Metacom',
      period: '2021 – present',
      points: [
        'Network cabinet installation and patching in national retail chain stores across the KZN South Coast',
        'Router, Wi-Fi and access point installations; fibre cutovers and signal investigations',
        'Network and VSAT cabling for bank ATM sites; VSAT and router configuration',
        'PoE CCTV camera installation; on-site offline support in surrounding towns',
      ],
    },
    {
      role: 'Field Technician',
      org: 'Private house calls',
      period: 'Ongoing',
      points: [
        'Ceiling-mounted access points for whole-home Wi-Fi',
        'Household router configuration and setup',
        'Smart home installations such as smart switches',
      ],
    },
  ],
  extrasHeading: 'How he works',
  extras: [
    'Attention to detail — neat, labelled cabling and tested connections',
    'Calm under pressure — used to getting businesses back online fast',
    'Customer-focused — explains what was done in plain language',
    'Willing to travel long distances to reach you',
    'Languages: English (fluent)',
  ],
  ctaHeading: 'Book Yakish-Lee for your job',
  ctaText: 'Call or WhatsApp with your area and what you need — he will confirm the call-out cost upfront.',
};
