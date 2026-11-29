import { AreaMeta, AreaSlug, ServiceMeta, ServiceSlug } from './types';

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
 * Areas served. Distances are approximate road distances from Port Shepstone
 * CBD — check and adjust. Order within a region = display order.
 */
export const AREAS: AreaMeta[] = [
  { slug: 'port-shepstone', name: 'Port Shepstone', region: 'south', distanceKm: null, municipality: 'Ray Nkonyeni Local Municipality', popularServices: ['fibre-installation-cutovers', 'business-it-support', 'cctv-installation', 'network-cabling'], nearby: ['oslo-beach', 'marburg', 'shelly-beach', 'umtentweni'] },
  { slug: 'shelly-beach', name: 'Shelly Beach', region: 'south', distanceKm: 6, municipality: 'Ray Nkonyeni Local Municipality', popularServices: ['fibre-installation-cutovers', 'router-wifi-installation', 'cctv-installation', 'business-it-support'], nearby: ['port-shepstone', 'uvongo', 'margate'] },
  { slug: 'uvongo', name: 'Uvongo', region: 'south', distanceKm: 12, municipality: 'Ray Nkonyeni Local Municipality', popularServices: ['router-wifi-installation', 'fibre-installation-cutovers', 'cctv-installation', 'signal-investigations'], nearby: ['shelly-beach', 'margate', 'port-shepstone'] },
  { slug: 'margate', name: 'Margate', region: 'south', distanceKm: 20, municipality: 'Ray Nkonyeni Local Municipality', popularServices: ['business-it-support', 'router-wifi-installation', 'cctv-installation', 'power-backup-ups'], nearby: ['uvongo', 'ramsgate', 'shelly-beach'] },
  { slug: 'ramsgate', name: 'Ramsgate', region: 'south', distanceKm: 23, municipality: 'Ray Nkonyeni Local Municipality', popularServices: ['router-wifi-installation', 'signal-investigations', 'cctv-installation', 'fibre-installation-cutovers'], nearby: ['margate', 'southbroom', 'uvongo'] },
  { slug: 'southbroom', name: 'Southbroom', region: 'south', distanceKm: 28, municipality: 'Ray Nkonyeni Local Municipality', popularServices: ['router-wifi-installation', 'signal-investigations', 'cctv-installation', 'remote-it-support'], nearby: ['ramsgate', 'port-edward', 'margate'] },
  { slug: 'port-edward', name: 'Port Edward', region: 'south', distanceKm: 45, municipality: 'Ray Nkonyeni Local Municipality', popularServices: ['lte-5g-antenna-installation', 'signal-investigations', 'cctv-installation', 'router-wifi-installation'], nearby: ['southbroom', 'ramsgate', 'izingolweni'] },

  { slug: 'oslo-beach', name: 'Oslo Beach', region: 'north', distanceKm: 4, municipality: 'Ray Nkonyeni Local Municipality', popularServices: ['fibre-installation-cutovers', 'router-wifi-installation', 'cctv-installation', 'signal-investigations'], nearby: ['port-shepstone', 'umtentweni', 'marburg'] },
  { slug: 'umtentweni', name: 'Umtentweni', region: 'north', distanceKm: 6, municipality: 'Ray Nkonyeni Local Municipality', popularServices: ['fibre-installation-cutovers', 'router-wifi-installation', 'signal-investigations', 'cctv-installation'], nearby: ['oslo-beach', 'sea-park', 'port-shepstone'] },
  { slug: 'sea-park', name: 'Sea Park', region: 'north', distanceKm: 8, municipality: 'Ray Nkonyeni Local Municipality', popularServices: ['router-wifi-installation', 'signal-investigations', 'cctv-installation', 'remote-it-support'], nearby: ['umtentweni', 'southport', 'port-shepstone'] },
  { slug: 'southport', name: 'Southport', region: 'north', distanceKm: 11, municipality: 'Ray Nkonyeni Local Municipality', popularServices: ['router-wifi-installation', 'signal-investigations', 'cctv-installation', 'lte-5g-antenna-installation'], nearby: ['sea-park', 'hibberdene', 'umtentweni'] },
  { slug: 'hibberdene', name: 'Hibberdene', region: 'north', distanceKm: 25, municipality: 'Ray Nkonyeni Local Municipality', popularServices: ['signal-investigations', 'lte-5g-antenna-installation', 'router-wifi-installation', 'cctv-installation'], nearby: ['southport', 'pennington', 'sea-park'] },
  { slug: 'pennington', name: 'Pennington', region: 'north', distanceKm: 45, municipality: 'Umdoni Local Municipality', popularServices: ['signal-investigations', 'router-wifi-installation', 'remote-it-support', 'lte-5g-antenna-installation'], nearby: ['hibberdene', 'umzinto'] },
  { slug: 'umzinto', name: 'Umzinto', region: 'north', distanceKm: 55, municipality: 'Umdoni Local Municipality', popularServices: ['business-it-support', 'network-cabling', 'cctv-installation', 'computer-laptop-repairs'], nearby: ['pennington', 'hibberdene'] },

  { slug: 'marburg', name: 'Marburg', region: 'inland', distanceKm: 5, municipality: 'Ray Nkonyeni Local Municipality', popularServices: ['network-cabling', 'cctv-installation', 'business-it-support', 'power-backup-ups'], nearby: ['port-shepstone', 'oslo-beach', 'gamalakhe'] },
  { slug: 'gamalakhe', name: 'Gamalakhe', region: 'inland', distanceKm: 15, municipality: 'Ray Nkonyeni Local Municipality', popularServices: ['lte-5g-antenna-installation', 'router-wifi-installation', 'computer-laptop-repairs', 'cctv-installation'], nearby: ['marburg', 'port-shepstone', 'oribi-gorge'] },
  { slug: 'oribi-gorge', name: 'Oribi Gorge', region: 'inland', distanceKm: 21, municipality: 'Ray Nkonyeni Local Municipality', popularServices: ['vsat-satellite-internet', 'signal-investigations', 'lte-5g-antenna-installation', 'power-backup-ups'], nearby: ['paddock', 'gamalakhe', 'marburg'] },
  { slug: 'paddock', name: 'Paddock', region: 'inland', distanceKm: 30, municipality: 'Ray Nkonyeni Local Municipality', popularServices: ['vsat-satellite-internet', 'lte-5g-antenna-installation', 'signal-investigations', 'cctv-installation'], nearby: ['oribi-gorge', 'izingolweni', 'harding'] },
  { slug: 'izingolweni', name: 'Izingolweni', region: 'inland', distanceKm: 35, municipality: 'Ray Nkonyeni Local Municipality', popularServices: ['vsat-satellite-internet', 'lte-5g-antenna-installation', 'computer-laptop-repairs', 'power-backup-ups'], nearby: ['paddock', 'harding', 'port-edward'] },
  { slug: 'harding', name: 'Harding', region: 'inland', distanceKm: 85, municipality: 'uMuziwabantu Local Municipality', popularServices: ['vsat-satellite-internet', 'business-it-support', 'lte-5g-antenna-installation', 'network-cabling'], nearby: ['izingolweni', 'paddock'] },

  { slug: 'ugu-district', name: 'Ugu District', region: 'district', distanceKm: null, municipality: 'Ugu District Municipality', popularServices: ['fibre-installation-cutovers', 'vsat-satellite-internet', 'cctv-installation', 'business-it-support'], nearby: ['port-shepstone', 'margate', 'harding', 'umzinto'] },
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
