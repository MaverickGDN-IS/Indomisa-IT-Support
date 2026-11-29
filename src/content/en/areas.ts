import { AreaCopy, AreaSlug } from '../types';

/**
 * One unique intro per area. Keep these genuinely local — Google treats
 * near-identical "city swap" pages as doorway pages. Add real job examples,
 * landmarks and customer stories here over time; that is what ranks.
 */
export const AREAS_EN: Record<AreaSlug, AreaCopy> = {
  'port-shepstone': {
    summary: 'Our home base — fast call-outs across the CBD, Marburg, Oslo Beach and surrounds.',
    intro: [
      'Port Shepstone is our home base, which means the fastest response times and same-day call-outs for most jobs in town. We support homes, offices, shops and industrial premises across the CBD, the Marburg industrial area, Albersville, Merlewood and the surrounding suburbs.',
      'As the commercial hub of the Ray Nkonyeni municipality, Port Shepstone has a growing fibre footprint alongside many properties still on LTE. We help residents and businesses make the move to fibre, keep their networks secure and keep cameras, card machines and Wi-Fi running through load-shedding.',
    ],
  },
  'shelly-beach': {
    summary: 'Fibre cutovers, Wi-Fi and CCTV for homes and the busy Shelly Beach retail strip.',
    intro: [
      'Shelly Beach combines established residential streets with one of the South Coast\'s busiest retail and business nodes. We regularly help shops, medical rooms and offices here with network cabling, POS connectivity, LTE failover and CCTV.',
      'For homeowners, the most common requests are fibre cutovers, mesh Wi-Fi for multi-level homes on the hillside, and camera systems with remote viewing — all just a few minutes from our Port Shepstone base.',
    ],
  },
  'uvongo': {
    summary: 'Whole-home Wi-Fi, fibre setups and CCTV for Uvongo homes and holiday properties.',
    intro: [
      'Uvongo\'s mix of permanent residents, retirees and holiday homes means we see a lot of Wi-Fi coverage and remote-management requests here. Large homes and sea-facing properties often need mesh Wi-Fi or access points to reach every room and the patio.',
      'We also set up CCTV with phone viewing for owners who are away for part of the year, and patient, in-person IT support for residents who prefer someone to come to the house.',
    ],
  },
  'margate': {
    summary: 'Business IT, guest-house Wi-Fi, CCTV and power backup in Margate.',
    intro: [
      'Margate\'s tourism economy runs on reliable connectivity. Guest houses, restaurants, holiday apartments and retailers need guest Wi-Fi that works, card machines that stay online and cameras that keep recording during power cuts.',
      'We install and support business networks, separate guest Wi-Fi, LTE backup and UPS solutions across Margate and Manaba Beach, as well as helping residents with fibre, routers and home Wi-Fi.',
    ],
  },
  'ramsgate': {
    summary: 'Wi-Fi coverage, signal investigations and CCTV for Ramsgate homes and businesses.',
    intro: [
      'In Ramsgate we often work on properties with challenging layouts — long single-storey homes, hillside sites and homes with outbuildings — where a single router simply does not cover the space.',
      'Signal investigations, mesh Wi-Fi and outdoor access points are our most common jobs here, along with CCTV installation for homes and small businesses along the main road.',
    ],
  },
  'southbroom': {
    summary: 'Premium Wi-Fi, CCTV and remote support for Southbroom homes and estates.',
    intro: [
      'Southbroom\'s larger homes, estates and holiday properties typically need more than a basic router. We design Wi-Fi systems that cover the house, garden and entertainment areas, with guest networks for visitors.',
      'Because many Southbroom owners split their time between here and elsewhere, we also set up remote camera viewing and remote IT support so issues can be checked without a site visit.',
    ],
  },
  'port-edward': {
    summary: 'LTE antennas, signal fixes, Wi-Fi and CCTV in Port Edward and the far south coast.',
    intro: [
      'Port Edward sits at the southern end of our service area, near the Eastern Cape border, where fibre availability is patchier and mobile signal can vary sharply between properties.',
      'We test signal on-site and install external LTE/5G antennas or outdoor units where needed, then build reliable Wi-Fi and CCTV on top. We group jobs in the area to keep call-out costs reasonable.',
    ],
  },
  'oslo-beach': {
    summary: 'Minutes from our base — fibre, Wi-Fi and cameras for Oslo Beach homes.',
    intro: [
      'Oslo Beach is just north of Port Shepstone, so residents here benefit from quick response times. Fibre cutovers and router setups are our most common jobs, followed by Wi-Fi coverage upgrades for homes on the slopes above the beach.',
      'We also install and repair CCTV systems and offer on-site help for residents who need devices, TVs and printers set up.',
    ],
  },
  'umtentweni': {
    summary: 'Fibre, router setup, Wi-Fi coverage and CCTV for Umtentweni residents.',
    intro: [
      'Umtentweni is a growing residential area with a mix of newer fibre-connected homes and properties still relying on LTE. We help households get the best out of whichever connection they have.',
      'Typical jobs include fibre cutovers, moving the fibre point to a better position, mesh Wi-Fi installs and CCTV with remote viewing.',
    ],
  },
  'sea-park': {
    summary: 'Wi-Fi, signal improvement, CCTV and remote IT help in Sea Park.',
    intro: [
      'Sea Park\'s quiet residential streets are home to many retirees and remote workers who depend on a stable connection. We troubleshoot dropping Wi-Fi, extend coverage across the home and set up backup power so calls and streaming continue during load-shedding.',
      'We also offer remote support for quick fixes, and in-person help when it is easier to sit down together.',
    ],
  },
  'southport': {
    summary: 'Home Wi-Fi, LTE antennas, signal testing and cameras in Southport.',
    intro: [
      'In Southport we often help homes where mobile signal is weaker than expected, using signal testing and external antennas to improve LTE performance, or setting up fibre where it is available.',
      'We also install Wi-Fi systems to cover larger plots, and CCTV systems for homes and holiday properties.',
    ],
  },
  'hibberdene': {
    summary: 'Signal investigations, LTE antennas, Wi-Fi and CCTV around Hibberdene.',
    intro: [
      'Hibberdene and the surrounding coastal villages sit between Port Shepstone and Scottburgh, with a mix of resort, residential and rural properties. Signal quality can vary a great deal between the beachfront and the hills behind it.',
      'We carry out on-site signal investigations, install external LTE antennas and mesh Wi-Fi, and fit CCTV systems with remote viewing for permanent and holiday homes.',
    ],
  },
  'pennington': {
    summary: 'Signal, Wi-Fi and remote support for Pennington\'s homes and retirement communities.',
    intro: [
      'Pennington is known for its retirement and lifestyle communities, where friendly, patient IT support matters as much as technical skill. We help residents with Wi-Fi coverage, devices, email and video-calling family.',
      'For properties with weak signal we test and install antennas, and we offer remote support so many issues can be fixed without anyone needing to travel.',
    ],
  },
  'umzinto': {
    summary: 'Business networks, cabling, CCTV and computer repairs in Umzinto.',
    intro: [
      'Umzinto is an important commercial and agricultural centre in the Umdoni area. Businesses here need dependable networks, cameras and computers — and support that can get to them.',
      'We install structured cabling and Wi-Fi for offices and shops, CCTV for premises and yards, and repair and upgrade computers and laptops. We schedule visits to the area to keep travel costs down.',
    ],
  },
  'marburg': {
    summary: 'Industrial and business cabling, CCTV, power backup and IT support in Marburg.',
    intro: [
      'Marburg\'s industrial and commercial area just outside Port Shepstone is home to workshops, warehouses, factories and offices with demanding connectivity and security needs.',
      'We install network cabling across large premises, link outbuildings, set up CCTV for yards and perimeters, and provide UPS backup to keep systems and cameras running through outages. Residential customers in Marburg get the same quick service.',
    ],
  },
  'gamalakhe': {
    summary: 'LTE routers, Wi-Fi, computer repairs and CCTV for Gamalakhe homes and businesses.',
    intro: [
      'Gamalakhe is one of the largest communities in the Port Shepstone area, with a growing number of home businesses, spaza shops, schools and students who rely on mobile data and LTE routers.',
      'We help households and small businesses get stronger signal and Wi-Fi, repair and upgrade computers and laptops, and install CCTV for homes and shops — with affordable, upfront pricing.',
    ],
  },
  'oribi-gorge': {
    summary: 'Satellite internet, signal solutions and power backup for lodges and farms around Oribi Gorge.',
    intro: [
      'The Oribi Gorge area\'s lodges, farms and adventure venues are a long way from fibre and often in valleys where mobile signal is weak or non-existent. Satellite internet (VSAT) and carefully placed LTE antennas are usually the answer.',
      'We survey the site, install and align the dish or antenna, run weather-proof cabling, and extend Wi-Fi to guest rooms and outbuildings — with UPS backup so guests stay connected.',
    ],
  },
  'paddock': {
    summary: 'VSAT, LTE antennas and CCTV for farms and rural homes around Paddock.',
    intro: [
      'Paddock and the surrounding farmland west of Port Shepstone are classic rural-connectivity territory: long distances, hills and few towers. We help farms, farmhouses and rural businesses get reliable internet with VSAT or external LTE antennas.',
      'We also install farm CCTV for gates, sheds and perimeters, and network cabling to link the main house with workshops and staff quarters.',
    ],
  },
  'izingolweni': {
    summary: 'Satellite and LTE internet, computer repairs and power backup in Izingolweni.',
    intro: [
      'Izingolweni and the surrounding rural communities often have limited fibre and inconsistent mobile signal. We help schools, clinics, shops and households connect reliably using LTE antennas or satellite internet.',
      'We also repair and upgrade computers and laptops and provide UPS backup so connections and devices keep running through power cuts.',
    ],
  },
  'harding': {
    summary: 'VSAT, business IT, LTE antennas and cabling for Harding and uMuziwabantu.',
    intro: [
      'Harding is the main town in the uMuziwabantu area, inland on the road to the Eastern Cape, and the surrounding forestry and farming operations need connectivity that works far from the coast.',
      'We install satellite internet and LTE antenna systems for farms and rural sites, and provide network cabling, Wi-Fi and IT support for businesses and offices in town. Visits are scheduled so travel stays cost-effective.',
    ],
  },
  'ugu-district': {
    summary: 'Coverage across the Ugu District — coastal towns, inland communities and farms.',
    intro: [
      'From Hibberdene and Umzinto in the north to Port Edward in the south, and inland to Harding, we serve customers across the Ugu District Municipality — covering Ray Nkonyeni, Umdoni, Umzumbe and uMuziwabantu.',
      'Whether you need a fibre cutover in town, satellite internet on a farm, CCTV for a business or a technician to sort out a network problem, we can help. Call or WhatsApp with your location and we will confirm availability and call-out costs upfront.',
    ],
  },
};
