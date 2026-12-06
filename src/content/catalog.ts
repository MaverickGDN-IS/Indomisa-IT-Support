import { AreaMeta, AreaSlug, HelpMeta, HelpSlug, ServiceMeta, ServiceSlug } from './types';

/**
 * Services, in display order. To remove a service: delete it here, from the
 * `ServiceSlug` union in types.ts, and from en/zu services files.
 */
export const SERVICES: ServiceMeta[] = [
  { slug: 'fibre-installation-cutovers', icon: 'fibre', category: 'connectivity', featured: true, related: ['router-configuration', 'router-wifi-installation', 'network-cabling'] },
  { slug: 'signal-investigations', icon: 'signal', category: 'connectivity', featured: true, related: ['router-wifi-installation', 'lte-5g-antenna-installation', 'vsat-satellite-internet'] },
  { slug: 'network-cabling', icon: 'cable', category: 'networking', featured: true, related: ['router-wifi-installation', 'cctv-installation', 'business-it-support'] },
  { slug: 'vsat-satellite-internet', icon: 'satellite', category: 'connectivity', featured: true, related: ['signal-investigations', 'network-cabling', 'power-backup-ups'] },
  { slug: 'router-wifi-installation', icon: 'router', category: 'networking', featured: true, related: ['router-configuration', 'signal-investigations', 'network-cabling'] },
  { slug: 'router-configuration', icon: 'settings', category: 'networking', featured: true, related: ['router-wifi-installation', 'fibre-installation-cutovers', 'remote-it-support'] },
  { slug: 'cctv-installation', icon: 'camera', category: 'security', featured: true, related: ['network-cabling', 'power-backup-ups', 'router-configuration'] },
  { slug: 'onsite-offline-support', icon: 'wrench', category: 'support', featured: true, related: ['computer-laptop-repairs', 'remote-it-support', 'business-it-support'] },
  { slug: 'lte-5g-antenna-installation', icon: 'antenna', category: 'connectivity', featured: false, related: ['signal-investigations', 'router-configuration', 'vsat-satellite-internet'] },
  { slug: 'power-backup-ups', icon: 'battery', category: 'networking', featured: false, related: ['cctv-installation', 'router-wifi-installation', 'business-it-support'] },
  { slug: 'computer-laptop-repairs', icon: 'laptop', category: 'support', featured: false, related: ['onsite-offline-support', 'email-backup-cloud', 'remote-it-support'] },
  { slug: 'remote-it-support', icon: 'remote', category: 'support', featured: false, related: ['onsite-offline-support', 'business-it-support', 'router-configuration'] },
  { slug: 'business-it-support', icon: 'building', category: 'support', featured: false, related: ['network-cabling', 'email-backup-cloud', 'cctv-installation'] },
  { slug: 'email-backup-cloud', icon: 'backup', category: 'support', featured: false, related: ['business-it-support', 'computer-laptop-repairs', 'remote-it-support'] },
];

/**
 * Areas served, grouped by the routes we travel from Port Shepstone (see AreaMeta.region).
 * Distances are APPROXIMATE road distances from Port Shepstone CBD along that route —
 * check and adjust. Order within a region = display order (route order).
 */
export const AREAS: AreaMeta[] = [
  // Route 1 — Port Shepstone south along the coast, then into Pondoland (Eastern Cape)
  { slug: 'port-shepstone', name: 'Port Shepstone', region: 'south', distanceKm: null, municipality: 'Ray Nkonyeni Local Municipality', province: 'KwaZulu-Natal', popularServices: ['fibre-installation-cutovers', 'business-it-support', 'cctv-installation', 'network-cabling'], nearby: ['oslo-beach', 'marburg', 'shelly-beach', 'umtentweni'] },
  { slug: 'shelly-beach', name: 'Shelly Beach', region: 'south', distanceKm: 6, municipality: 'Ray Nkonyeni Local Municipality', province: 'KwaZulu-Natal', popularServices: ['fibre-installation-cutovers', 'router-wifi-installation', 'cctv-installation', 'business-it-support'], nearby: ['port-shepstone', 'uvongo', 'margate'] },
  { slug: 'uvongo', name: 'Uvongo', region: 'south', distanceKm: 12, municipality: 'Ray Nkonyeni Local Municipality', province: 'KwaZulu-Natal', popularServices: ['router-wifi-installation', 'fibre-installation-cutovers', 'cctv-installation', 'signal-investigations'], nearby: ['shelly-beach', 'margate', 'port-shepstone'] },
  { slug: 'margate', name: 'Margate', region: 'south', distanceKm: 20, municipality: 'Ray Nkonyeni Local Municipality', province: 'KwaZulu-Natal', popularServices: ['business-it-support', 'router-wifi-installation', 'cctv-installation', 'power-backup-ups'], nearby: ['uvongo', 'ramsgate', 'shelly-beach'] },
  { slug: 'ramsgate', name: 'Ramsgate', region: 'south', distanceKm: 23, municipality: 'Ray Nkonyeni Local Municipality', province: 'KwaZulu-Natal', popularServices: ['router-wifi-installation', 'signal-investigations', 'cctv-installation', 'fibre-installation-cutovers'], nearby: ['margate', 'southbroom', 'uvongo'] },
  { slug: 'southbroom', name: 'Southbroom', region: 'south', distanceKm: 28, municipality: 'Ray Nkonyeni Local Municipality', province: 'KwaZulu-Natal', popularServices: ['router-wifi-installation', 'signal-investigations', 'cctv-installation', 'remote-it-support'], nearby: ['ramsgate', 'port-edward', 'margate'] },
  { slug: 'port-edward', name: 'Port Edward', region: 'south', distanceKm: 45, municipality: 'Ray Nkonyeni Local Municipality', province: 'KwaZulu-Natal', popularServices: ['lte-5g-antenna-installation', 'signal-investigations', 'cctv-installation', 'router-wifi-installation'], nearby: ['southbroom', 'bizana', 'izingolweni'] },
  { slug: 'bizana', name: 'Bizana', region: 'south', distanceKm: 95, municipality: 'Winnie Madikizela-Mandela Local Municipality', province: 'Eastern Cape', popularServices: ['lte-5g-antenna-installation', 'vsat-satellite-internet', 'business-it-support', 'power-backup-ups'], nearby: ['port-edward', 'flagstaff'] },
  { slug: 'flagstaff', name: 'Flagstaff', region: 'south', distanceKm: 140, municipality: 'Ingquza Hill Local Municipality', province: 'Eastern Cape', popularServices: ['vsat-satellite-internet', 'lte-5g-antenna-installation', 'computer-laptop-repairs', 'power-backup-ups'], nearby: ['bizana', 'lusikisiki'] },
  { slug: 'lusikisiki', name: 'Lusikisiki', region: 'south', distanceKm: 175, municipality: 'Ingquza Hill Local Municipality', province: 'Eastern Cape', popularServices: ['business-it-support', 'lte-5g-antenna-installation', 'cctv-installation', 'computer-laptop-repairs'], nearby: ['flagstaff', 'port-st-johns'] },
  { slug: 'port-st-johns', name: 'Port St Johns', region: 'south', distanceKm: 225, municipality: 'Port St Johns Local Municipality', province: 'Eastern Cape', popularServices: ['vsat-satellite-internet', 'router-wifi-installation', 'signal-investigations', 'power-backup-ups'], nearby: ['lusikisiki', 'mthatha'] },

  // Route 3 — north along the coast to Park Rynie, then inland via High Flats to Ixopo and Umzimkulu
  { slug: 'oslo-beach', name: 'Oslo Beach', region: 'north', distanceKm: 4, municipality: 'Ray Nkonyeni Local Municipality', province: 'KwaZulu-Natal', popularServices: ['fibre-installation-cutovers', 'router-wifi-installation', 'cctv-installation', 'signal-investigations'], nearby: ['port-shepstone', 'umtentweni', 'marburg'] },
  { slug: 'umtentweni', name: 'Umtentweni', region: 'north', distanceKm: 6, municipality: 'Ray Nkonyeni Local Municipality', province: 'KwaZulu-Natal', popularServices: ['fibre-installation-cutovers', 'router-wifi-installation', 'signal-investigations', 'cctv-installation'], nearby: ['oslo-beach', 'sea-park', 'port-shepstone'] },
  { slug: 'sea-park', name: 'Sea Park', region: 'north', distanceKm: 8, municipality: 'Ray Nkonyeni Local Municipality', province: 'KwaZulu-Natal', popularServices: ['router-wifi-installation', 'signal-investigations', 'cctv-installation', 'remote-it-support'], nearby: ['umtentweni', 'southport', 'port-shepstone'] },
  { slug: 'southport', name: 'Southport', region: 'north', distanceKm: 11, municipality: 'Ray Nkonyeni Local Municipality', province: 'KwaZulu-Natal', popularServices: ['router-wifi-installation', 'signal-investigations', 'cctv-installation', 'lte-5g-antenna-installation'], nearby: ['sea-park', 'hibberdene', 'umtentweni'] },
  { slug: 'hibberdene', name: 'Hibberdene', region: 'north', distanceKm: 25, municipality: 'Ray Nkonyeni Local Municipality', province: 'KwaZulu-Natal', popularServices: ['signal-investigations', 'lte-5g-antenna-installation', 'router-wifi-installation', 'cctv-installation'], nearby: ['southport', 'mtwalume', 'sea-park'] },
  { slug: 'mtwalume', name: 'Mtwalume', region: 'north', distanceKm: 38, municipality: 'Umzumbe Local Municipality', province: 'KwaZulu-Natal', popularServices: ['lte-5g-antenna-installation', 'signal-investigations', 'router-wifi-installation', 'power-backup-ups'], nearby: ['hibberdene', 'pennington'] },
  { slug: 'pennington', name: 'Pennington', region: 'north', distanceKm: 45, municipality: 'Umdoni Local Municipality', province: 'KwaZulu-Natal', popularServices: ['signal-investigations', 'router-wifi-installation', 'remote-it-support', 'lte-5g-antenna-installation'], nearby: ['mtwalume', 'park-rynie', 'umzinto'] },
  { slug: 'park-rynie', name: 'Park Rynie', region: 'north', distanceKm: 55, municipality: 'Umdoni Local Municipality', province: 'KwaZulu-Natal', popularServices: ['fibre-installation-cutovers', 'router-wifi-installation', 'cctv-installation', 'business-it-support'], nearby: ['pennington', 'umzinto', 'durban'] },
  { slug: 'umzinto', name: 'Umzinto', region: 'north', distanceKm: 58, municipality: 'Umdoni Local Municipality', province: 'KwaZulu-Natal', popularServices: ['business-it-support', 'network-cabling', 'cctv-installation', 'computer-laptop-repairs'], nearby: ['park-rynie', 'pennington', 'high-flats'] },
  { slug: 'durban', name: 'Durban', region: 'north', distanceKm: 120, municipality: 'eThekwini Metropolitan Municipality', province: 'KwaZulu-Natal', popularServices: ['business-it-support', 'fibre-installation-cutovers', 'network-cabling', 'cctv-installation'], nearby: ['park-rynie', 'umzinto', 'pennington'] },
  { slug: 'high-flats', name: 'High Flats', region: 'north', distanceKm: 100, municipality: 'Ubuhlebezwe Local Municipality', province: 'KwaZulu-Natal', popularServices: ['vsat-satellite-internet', 'lte-5g-antenna-installation', 'signal-investigations', 'power-backup-ups'], nearby: ['umzinto', 'ixopo'] },
  { slug: 'ixopo', name: 'Ixopo', region: 'north', distanceKm: 125, municipality: 'Ubuhlebezwe Local Municipality', province: 'KwaZulu-Natal', popularServices: ['business-it-support', 'lte-5g-antenna-installation', 'cctv-installation', 'vsat-satellite-internet'], nearby: ['high-flats', 'umzimkulu'] },
  { slug: 'umzimkulu', name: 'Umzimkulu', region: 'north', distanceKm: 175, municipality: 'Umzimkulu Local Municipality', province: 'KwaZulu-Natal', popularServices: ['lte-5g-antenna-installation', 'computer-laptop-repairs', 'business-it-support', 'power-backup-ups'], nearby: ['ixopo', 'harding', 'kokstad'] },

  // Route 2 — inland on the N2 via Harding and Kokstad to Mthatha; Route 4 — Kokstad to Matatiele
  { slug: 'marburg', name: 'Marburg', region: 'inland', distanceKm: 5, municipality: 'Ray Nkonyeni Local Municipality', province: 'KwaZulu-Natal', popularServices: ['network-cabling', 'cctv-installation', 'business-it-support', 'power-backup-ups'], nearby: ['port-shepstone', 'oslo-beach', 'gamalakhe'] },
  { slug: 'gamalakhe', name: 'Gamalakhe', region: 'inland', distanceKm: 15, municipality: 'Ray Nkonyeni Local Municipality', province: 'KwaZulu-Natal', popularServices: ['lte-5g-antenna-installation', 'router-wifi-installation', 'computer-laptop-repairs', 'cctv-installation'], nearby: ['marburg', 'port-shepstone', 'oribi-gorge'] },
  { slug: 'oribi-gorge', name: 'Oribi Gorge', region: 'inland', distanceKm: 21, municipality: 'Ray Nkonyeni Local Municipality', province: 'KwaZulu-Natal', popularServices: ['vsat-satellite-internet', 'signal-investigations', 'lte-5g-antenna-installation', 'power-backup-ups'], nearby: ['paddock', 'gamalakhe', 'marburg'] },
  { slug: 'paddock', name: 'Paddock', region: 'inland', distanceKm: 30, municipality: 'Ray Nkonyeni Local Municipality', province: 'KwaZulu-Natal', popularServices: ['vsat-satellite-internet', 'lte-5g-antenna-installation', 'signal-investigations', 'cctv-installation'], nearby: ['oribi-gorge', 'izingolweni', 'harding'] },
  { slug: 'izingolweni', name: 'Izingolweni', region: 'inland', distanceKm: 35, municipality: 'Ray Nkonyeni Local Municipality', province: 'KwaZulu-Natal', popularServices: ['vsat-satellite-internet', 'lte-5g-antenna-installation', 'computer-laptop-repairs', 'power-backup-ups'], nearby: ['paddock', 'harding', 'port-edward'] },
  { slug: 'harding', name: 'Harding', region: 'inland', distanceKm: 85, municipality: 'uMuziwabantu Local Municipality', province: 'KwaZulu-Natal', popularServices: ['vsat-satellite-internet', 'business-it-support', 'lte-5g-antenna-installation', 'network-cabling'], nearby: ['izingolweni', 'kokstad', 'umzimkulu'] },
  { slug: 'kokstad', name: 'Kokstad', region: 'inland', distanceKm: 160, municipality: 'Greater Kokstad Local Municipality', province: 'KwaZulu-Natal', popularServices: ['business-it-support', 'fibre-installation-cutovers', 'cctv-installation', 'network-cabling'], nearby: ['harding', 'matatiele', 'mount-ayliff'] },
  { slug: 'matatiele', name: 'Matatiele', region: 'inland', distanceKm: 235, municipality: 'Matatiele Local Municipality', province: 'Eastern Cape', popularServices: ['vsat-satellite-internet', 'lte-5g-antenna-installation', 'business-it-support', 'cctv-installation'], nearby: ['kokstad', 'mount-frere'] },
  { slug: 'mount-ayliff', name: 'Mount Ayliff', region: 'inland', distanceKm: 200, municipality: 'Umzimvubu Local Municipality', province: 'Eastern Cape', popularServices: ['lte-5g-antenna-installation', 'computer-laptop-repairs', 'business-it-support', 'power-backup-ups'], nearby: ['kokstad', 'mount-frere'] },
  { slug: 'mount-frere', name: 'Mount Frere', region: 'inland', distanceKm: 240, municipality: 'Umzimvubu Local Municipality', province: 'Eastern Cape', popularServices: ['lte-5g-antenna-installation', 'business-it-support', 'cctv-installation', 'computer-laptop-repairs'], nearby: ['mount-ayliff', 'qumbu', 'matatiele'] },
  { slug: 'qumbu', name: 'Qumbu', region: 'inland', distanceKm: 290, municipality: 'Mhlontlo Local Municipality', province: 'Eastern Cape', popularServices: ['vsat-satellite-internet', 'lte-5g-antenna-installation', 'computer-laptop-repairs', 'power-backup-ups'], nearby: ['mount-frere', 'tsolo'] },
  { slug: 'tsolo', name: 'Tsolo', region: 'inland', distanceKm: 315, municipality: 'Mhlontlo Local Municipality', province: 'Eastern Cape', popularServices: ['lte-5g-antenna-installation', 'vsat-satellite-internet', 'computer-laptop-repairs', 'business-it-support'], nearby: ['qumbu', 'mthatha'] },
  { slug: 'mthatha', name: 'Mthatha', region: 'inland', distanceKm: 340, municipality: 'King Sabata Dalindyebo Local Municipality', province: 'Eastern Cape', popularServices: ['business-it-support', 'fibre-installation-cutovers', 'network-cabling', 'cctv-installation'], nearby: ['tsolo', 'qumbu', 'port-st-johns'] },

  { slug: 'ugu-district', name: 'Ugu District', region: 'district', distanceKm: null, municipality: 'Ugu District Municipality', province: 'KwaZulu-Natal', popularServices: ['fibre-installation-cutovers', 'vsat-satellite-internet', 'cctv-installation', 'business-it-support'], nearby: ['port-shepstone', 'margate', 'harding', 'umzinto'] },
];

export const HQ_AREA: AreaSlug = 'port-shepstone';

export function serviceMeta(slug: string): ServiceMeta | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function areaMeta(slug: string): AreaMeta | undefined {
  return AREAS.find((a) => a.slug === slug);
}

export const SERVICE_SLUGS: ServiceSlug[] = SERVICES.map((s) => s.slug);
export const AREA_SLUGS: AreaSlug[] = AREAS.map((a) => a.slug);

/**
 * Everyday problems people search for ("wifi not working port shepstone"). Each gets a help
 * page at /help/{slug} that links to the services that fix it. Order = display order.
 */
export const HELP_TOPICS: HelpMeta[] = [
  { slug: 'wifi-not-working', icon: 'router', services: ['router-wifi-installation', 'router-configuration', 'onsite-offline-support'] },
  { slug: 'slow-internet', icon: 'clock', services: ['signal-investigations', 'router-wifi-installation', 'fibre-installation-cutovers'] },
  { slug: 'weak-wifi-signal', icon: 'signal', services: ['router-wifi-installation', 'network-cabling', 'signal-investigations'] },
  { slug: 'fibre-not-working', icon: 'fibre', services: ['fibre-installation-cutovers', 'router-configuration', 'onsite-offline-support'] },
  { slug: 'internet-down-load-shedding', icon: 'battery', services: ['power-backup-ups', 'router-configuration', 'onsite-offline-support'] },
  { slug: 'cctv-not-working', icon: 'camera', services: ['cctv-installation', 'router-configuration', 'power-backup-ups'] },
  { slug: 'slow-laptop-computer', icon: 'laptop', services: ['computer-laptop-repairs', 'remote-it-support', 'email-backup-cloud'] },
  { slug: 'poor-cellphone-signal', icon: 'antenna', services: ['lte-5g-antenna-installation', 'signal-investigations', 'vsat-satellite-internet'] },
];

export const HELP_SLUGS: HelpSlug[] = HELP_TOPICS.map((h) => h.slug);

export function helpMeta(slug: string): HelpMeta | undefined {
  return HELP_TOPICS.find((h) => h.slug === slug);
}
