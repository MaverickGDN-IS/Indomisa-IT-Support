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
  // ---- Route 1 extension: Pondoland, Eastern Cape -------------------------
  'bizana': {
    summary: 'LTE antennas, satellite internet, UPS backup and business IT in Bizana and surrounding villages.',
    intro: [
      'Bizana (Mbizana) is the first major Eastern Cape town on our coastal route, inland from Port Edward. Shops, offices, schools and clinics in town rely on LTE and fixed-wireless connections that can be unreliable, especially in bad weather or during load-shedding.',
      'We install external LTE antennas and routers, set up satellite internet where mobile signal will not reach, and add UPS backup so card machines, cameras and Wi-Fi keep working. Visits are planned along our Port Edward route to keep travel costs fair.',
    ],
  },
  'flagstaff': {
    summary: 'Satellite and LTE internet, computer repairs and power backup for Flagstaff.',
    intro: [
      'Flagstaff sits between Bizana and Lusikisiki in the Ingquza Hill area, surrounded by rural villages where fibre is not available and mobile signal varies from hill to valley.',
      'We help homes, schools, spazas and small businesses get dependable internet with satellite (VSAT) systems or properly aimed LTE antennas, repair and set up computers and laptops, and add battery backup so connections survive power cuts.',
    ],
  },
  'lusikisiki': {
    summary: 'Business IT, LTE connectivity, CCTV and computer repairs for busy Lusikisiki.',
    intro: [
      'Lusikisiki is a busy commercial town and a hub for the surrounding Ingquza Hill villages. Retailers, offices, pharmacies and service businesses here need stable internet for payments, ordering and staff, plus cameras to protect stock.',
      'We install and support small business networks, LTE routers with external antennas, CCTV with phone viewing and UPS backup, and repair desktops and laptops — on scheduled visits along our coastal route.',
    ],
  },
  'port-st-johns': {
    summary: 'Satellite internet, guest-house Wi-Fi and signal fixes for Port St Johns on the Wild Coast.',
    intro: [
      'Port St Johns, at the mouth of the Umzimvubu River on the Wild Coast, is surrounded by steep hills that block mobile signal in many places. Guest houses, backpackers and homes often struggle with patchy LTE.',
      'We run signal investigations to find the best option for each property, install satellite internet where needed, and set up guest Wi-Fi that covers rooms, decks and gardens — with battery backup for load-shedding. Visits are scheduled as the furthest stop on our coastal route.',
    ],
  },

  // ---- Route 2 + 4: N2 inland to Mthatha, Kokstad to Matatiele -------------
  'kokstad': {
    summary: 'Business networks, fibre, CCTV and IT support in Kokstad and East Griqualand.',
    intro: [
      'Kokstad is the commercial centre of East Griqualand on the N2, with offices, retailers, schools, farms and government services that all depend on reliable connectivity.',
      'We set up and support business networks and Wi-Fi, fibre and LTE connections, structured cabling and CCTV in town, and satellite or LTE antenna solutions for farms in the surrounding area. Kokstad is also the starting point of our Matatiele route.',
    ],
  },
  'matatiele': {
    summary: 'Satellite and LTE internet, CCTV and business IT for Matatiele and nearby farms.',
    intro: [
      'Matatiele lies in the foothills of the Drakensberg near the Lesotho border, reached from Kokstad. Farms and rural homes in the area often sit beyond good mobile coverage, while businesses in town need dependable internet and security.',
      'We install satellite internet and high-gain LTE antennas, secure camera systems with remote viewing, and office networks and Wi-Fi for local businesses. Visits are planned via Kokstad to keep call-out costs reasonable.',
    ],
  },
  'mount-ayliff': {
    summary: 'LTE antennas, computer repairs and business IT support in Mount Ayliff.',
    intro: [
      'Mount Ayliff is an N2 town in the Umzimvubu area serving a wide ring of rural villages. Government offices, schools, shops and clinics here need computers that work and internet that stays up.',
      'We install routers with external LTE antennas to improve signal, repair and set up computers and printers, set up small office networks and add UPS backup — on scheduled visits along our N2 route.',
    ],
  },
  'mount-frere': {
    summary: 'Business IT, LTE connectivity, CCTV and computer support for Mount Frere.',
    intro: [
      'Mount Frere (KwaBhaca) is a busy N2 town and trading centre for the surrounding Umzimvubu villages, with shops, banks, offices and schools in a compact town centre.',
      'We help businesses with networks and Wi-Fi, LTE failover, CCTV and point-of-sale connectivity, and help schools and offices keep their computers running. Visits are booked along our N2 route between Kokstad and Mthatha.',
    ],
  },
  'qumbu': {
    summary: 'Satellite and LTE internet, computer repairs and power backup for Qumbu.',
    intro: [
      'Qumbu, in the Mhlontlo area between Mount Frere and Tsolo, is surrounded by rural communities where fibre is unavailable and mobile signal can be weak.',
      'We set up satellite internet and LTE antenna systems for homes, schools and businesses, repair and maintain computers, and install battery backup so connectivity keeps going during power cuts.',
    ],
  },
  'tsolo': {
    summary: 'LTE and satellite connectivity, computer support and small business IT in Tsolo.',
    intro: [
      'Tsolo, just before Mthatha on our N2 route, serves rural villages and agricultural institutions where reliable internet is essential for learning and admin.',
      'We install and align LTE antennas, set up satellite internet where needed, network classrooms and offices, and repair and maintain computers and laptops.',
    ],
  },
  'mthatha': {
    summary: 'Business networks, fibre, cabling and CCTV in Mthatha — the end of our N2 route.',
    intro: [
      'Mthatha is the largest city on our routes and the business hub of the OR Tambo region, home to government departments, Walter Sisulu University, hospitals, retailers and a wide range of offices.',
      'We provide office networks and structured cabling, fibre and LTE connections, Wi-Fi coverage, CCTV and ongoing IT support for businesses and organisations, with visits scheduled as the furthest point of our N2 route.',
    ],
  },

  // ---- Route 3: north coast, then inland to Ixopo and Umzimkulu ------------
  'mtwalume': {
    summary: 'LTE antennas, Wi-Fi and signal fixes for Mtwalume homes and holiday houses.',
    intro: [
      'Mtwalume is a small coastal village between Hibberdene and Pennington, with holiday homes near the river mouth and rural communities inland where signal can drop off quickly.',
      'We find the cause of weak or unstable connections, install external LTE antennas and mesh Wi-Fi, and add battery backup so routers keep running through load-shedding.',
    ],
  },
  'park-rynie': {
    summary: 'Fibre, Wi-Fi, CCTV and business IT for Park Rynie homes and its industrial area.',
    intro: [
      'Park Rynie, next to Scottburgh in the Umdoni area, combines residential streets and holiday homes with an industrial area of workshops, warehouses and factories.',
      'For businesses we install network cabling, Wi-Fi across large buildings and yards, CCTV and IT support; for homeowners we handle fibre cutovers, router setup and whole-home Wi-Fi.',
    ],
  },
  'high-flats': {
    summary: 'Satellite internet, LTE antennas and power backup for High Flats farms and homes.',
    intro: [
      'High Flats is a farming village on the road from Umzinto to Ixopo, with timber, sugar and cattle farms spread across rolling hills where mobile signal is inconsistent.',
      'We install satellite (VSAT) internet and long-range LTE antennas, link farm buildings with outdoor Wi-Fi, and add UPS backup — planned along our Ixopo route.',
    ],
  },
  'ixopo': {
    summary: 'Business IT, LTE connectivity, CCTV and satellite internet for Ixopo and surrounds.',
    intro: [
      'Ixopo is the main town of the Ubuhlebezwe area, serving surrounding farms, schools and communities with shops, offices and agricultural businesses.',
      'We set up office networks and Wi-Fi, LTE and satellite connections, CCTV for businesses and farms, and support computers and backups for local organisations.',
    ],
  },
  'umzimkulu': {
    summary: 'LTE connectivity, computer repairs and business IT support in Umzimkulu.',
    intro: [
      'Umzimkulu sits on the Umzimkulu River near the Eastern Cape border and is the end of our Ixopo route, serving a large rural area of villages, schools and small businesses.',
      'We install LTE routers and antennas to improve signal, repair and set up computers, network small offices and add UPS backup so equipment keeps working through power cuts.',
    ],
  },

  // ---- Metro-wide page ----------------------------------------------------
  'durban': {
    summary: 'Business networks, fibre, cabling, CCTV and IT support across greater Durban.',
    intro: [
      'We cover Durban as a whole — the eThekwini metro from Amanzimtoti and the South Durban basin to the CBD, Berea, Pinetown, Westville, Durban North and Umhlanga. Offices, shops, warehouses, schools and homes across the city rely on fibre and Wi-Fi that simply has to work.',
      'We install and support business networks and structured cabling, fibre cutovers and router setup, Wi-Fi coverage for large buildings, CCTV with remote viewing and UPS backup for load-shedding. Durban jobs are booked in advance so we can plan the trip up the coast and confirm the call-out cost upfront.',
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
