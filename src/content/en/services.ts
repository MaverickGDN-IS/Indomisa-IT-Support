import { ServiceCopy, ServiceSlug } from '../types';

export const SERVICES_EN: Record<ServiceSlug, ServiceCopy> = {
  'fibre-installation-cutovers': {
    name: 'Fibre Installation & Cutovers',
    summary: 'Moving to fibre or switching ISP? We handle the cutover, router setup and Wi-Fi so you are back online fast.',
    metaTitle: 'Fibre Cutovers & Installation Port Shepstone | KZN South Coast',
    metaDescription: 'Fibre cutover and installation technicians in Port Shepstone and the South Coast. ONT-to-router setup, ISP migrations, in-house cabling and Wi-Fi. Book today.',
    h1: 'Fibre Installation & Cutovers in Port Shepstone and the South Coast',
    intro: [
      'Your fibre line is live at the wall — but the job is only done when every room, device and camera is working on it. We take care of everything between the fibre box (ONT) and your devices: the cutover from ADSL, LTE or another ISP, router installation and configuration, internal network cabling and whole-home Wi-Fi.',
      'We work with homes, holiday homes and businesses from Port Shepstone to Margate, Hibberdene and inland, and we schedule cutovers to keep downtime to a minimum — after hours for businesses where needed.',
    ],
    features: [
      { title: 'ISP and line cutovers', text: 'Switching from ADSL/copper, LTE or another fibre ISP. We move your service, test the line and confirm speeds before we leave.' },
      { title: 'ONT to router setup', text: 'Router connected and configured for your ISP (PPPoE, VLAN or DHCP), with a secure Wi-Fi name and password.' },
      { title: 'Moving the fibre point', text: 'Need the router in the study, not the garage? We run neat internal cabling from the ONT to where your network actually needs to be.' },
      { title: 'Landline & VoIP migration', text: 'Help moving your landline number to VoIP over fibre so you can cancel the copper line.' },
      { title: 'Business cutovers', text: 'Planned, after-hours switchovers for offices and shops — including printers, POS devices, cameras and static IP setups.' },
      { title: 'Speed and stability testing', text: 'Wired and wireless speed tests at hand-over, so you know you are getting what you pay for.' },
    ],
    idealFor: [
      'Homes moving from ADSL or LTE to fibre',
      'Anyone switching fibre ISP and needing the router reconfigured',
      'Offices that cannot afford a long outage during the changeover',
      'Holiday-home owners who need it done while they are away',
    ],
    faqs: [
      { q: 'What is a fibre cutover?', a: 'A cutover is the switch from your old connection (ADSL, LTE, or a previous fibre ISP) to your new fibre service. It includes connecting and configuring the router, moving devices across and testing, so there is as little downtime as possible.' },
      { q: 'Do you install the actual fibre line to my property?', a: 'The fibre to your property is installed by the fibre network operator in your street. We take over from the fibre box (ONT) inside — router, cabling, Wi-Fi and devices — and can liaise with your ISP if the line itself has a fault.' },
      { q: 'Can you set up a router I already own?', a: 'Yes, as long as it supports fibre (WAN Ethernet) and your ISP\'s settings. If it does not, we will recommend a suitable router.' },
      { q: 'How long does a cutover take?', a: 'A typical home cutover takes one to two hours. Business cutovers depend on the number of devices and are planned with you in advance.' },
    ],
  },

  'signal-investigations': {
    name: 'Signal Investigations',
    summary: 'Dropping Wi-Fi, weak LTE or unstable satellite? We find the real cause and fix it — not just guess.',
    metaTitle: 'Wi-Fi & Signal Investigations Port Shepstone | Fix Weak Signal',
    metaDescription: 'Weak Wi-Fi, dropping LTE or poor VSAT signal on the South Coast? Our technicians survey, diagnose and fix signal problems at homes and businesses. Book now.',
    h1: 'Wi-Fi, LTE and Satellite Signal Investigations',
    intro: [
      'Slow or dropping internet is often blamed on the ISP when the real cause is inside the property: a router in the wrong place, thick walls, interference from neighbours, a damaged cable, a mis-aligned dish or an LTE router sitting in a dead spot.',
      'Our signal investigations use proper testing tools to measure Wi-Fi coverage, mobile signal strength and line quality, then give you a clear finding and a fix — whether that is moving equipment, adding an access point, fitting an external antenna or re-aligning a dish.',
    ],
    features: [
      { title: 'Wi-Fi coverage surveys', text: 'We map signal strength room-by-room and outside, identify dead zones and check channel congestion from neighbouring networks.' },
      { title: 'LTE / 5G signal testing', text: 'We measure signal from nearby towers and find the best position — or recommend an external antenna to boost it.' },
      { title: 'VSAT signal & alignment', text: 'Dish pointing, cable and connector checks, and signal-quality readings for satellite internet systems.' },
      { title: 'Cable & line fault finding', text: 'Testing network and coax cabling for breaks, poor terminations and water or rodent damage.' },
      { title: 'Interference diagnosis', text: 'Identifying devices or neighbouring networks that disrupt your Wi-Fi and reconfiguring to avoid them.' },
      { title: 'Written findings', text: 'A plain-language summary of what we found and what it will cost to fix, before any work starts.' },
    ],
    idealFor: [
      'Homes where Wi-Fi does not reach bedrooms, the garden or the pool area',
      'Rural and hillside properties with weak cellular signal',
      'Businesses with card machines or POS devices that keep dropping offline',
      'Anyone whose ISP says "the line is fine" but the internet is not',
    ],
    faqs: [
      { q: 'Why does my Wi-Fi keep dropping?', a: 'Common causes are distance or walls between the router and the device, channel interference from neighbours, an overloaded or outdated router, or a faulty cable. A signal investigation tells you exactly which one it is.' },
      { q: 'Can you improve weak LTE signal?', a: 'Often, yes. Repositioning the router or fitting an external directional antenna aimed at the nearest tower can make a large difference, especially on hillsides and inland properties.' },
      { q: 'Do I pay for the fix on the same visit?', a: 'We give you the findings and a quote first. Simple fixes can usually be done on the same visit if you approve.' },
    ],
  },

  'network-cabling': {
    name: 'Network & VSAT Cabling',
    summary: 'Neat, tested Cat6 network cabling, data points and satellite (VSAT) cabling for homes, offices and farms.',
    metaTitle: 'Network Cabling Port Shepstone | Cat6, Data Points & VSAT Cable',
    metaDescription: 'Professional network cabling on the KZN South Coast: Cat6 data points, patch panels, outdoor runs and VSAT coax cabling. Tested and labelled. Get a free quote.',
    h1: 'Network Cabling and VSAT Cabling',
    intro: [
      'Wi-Fi is convenient, but a cable is still the most reliable connection for TVs, desks, access points, cameras and servers. We install neat, properly terminated and tested network cabling — from a single data point to a full office or multi-building site.',
      'We also run and terminate coax cabling for VSAT satellite systems, including outdoor-rated and UV-resistant runs for farms, lodges and remote sites.',
    ],
    features: [
      { title: 'Cat6 / Cat6A data points', text: 'Wall boxes and face plates installed and terminated to standard, so every point delivers full speed.' },
      { title: 'Patch panels & cabinets', text: 'Racks, patch panels and cable management so your network is tidy, labelled and easy to maintain.' },
      { title: 'Outdoor & building-to-building runs', text: 'UV-rated and conduit-protected cabling to outbuildings, gates, cameras and garden cottages.' },
      { title: 'VSAT coax cabling', text: 'Low-loss coax from dish to modem, correctly terminated and weather-sealed to prevent signal loss.' },
      { title: 'Testing and labelling', text: 'Every cable tested and labelled at both ends, with a simple layout record for your files.' },
      { title: 'Neat finishing', text: 'Trunking, conduit and ceiling runs that look professional and keep cables protected.' },
    ],
    idealFor: [
      'Offices and shops setting up or expanding',
      'Homes wanting wired connections to TVs, desks and access points',
      'Farms, lodges and estates linking outbuildings',
      'CCTV installs that need reliable cabling to each camera',
    ],
    faqs: [
      { q: 'Is Cat6 better than Wi-Fi?', a: 'For fixed devices, yes. A cable gives a faster, more stable connection with no interference, and frees up Wi-Fi for phones and laptops.' },
      { q: 'Can you run cable to my outbuilding or cottage?', a: 'Yes. Depending on distance we use outdoor-rated Cat6 in conduit, or a wireless point-to-point link where trenching is impractical.' },
      { q: 'What is VSAT cabling?', a: 'VSAT systems use coaxial cable between the satellite dish and the indoor modem. Poor-quality or badly terminated coax is a common cause of satellite signal problems, so it pays to have it installed correctly.' },
    ],
  },

  'vsat-satellite-internet': {
    name: 'VSAT & Satellite Internet Installation',
    summary: 'Reliable internet where fibre and LTE cannot reach — dish installation, alignment, cabling and Wi-Fi.',
    metaTitle: 'VSAT & Satellite Internet Installation | Port Shepstone & Rural KZN',
    metaDescription: 'VSAT and satellite internet installation for farms, lodges and rural homes around Port Shepstone, Harding and the Ugu district. Dish alignment and Wi-Fi. Enquire now.',
    h1: 'VSAT and Satellite Internet Installation for Rural KZN',
    intro: [
      'Not every property on the South Coast or in the Ugu hinterland has fibre in the street or a strong cellular tower nearby. Satellite internet (VSAT) is often the only dependable option for farms, lodges, schools, clinics and rural homes.',
      'We install, align and maintain satellite systems end to end: mounting the dish securely, running and sealing the cabling, configuring the modem and router, and extending Wi-Fi across the house, office or farm buildings.',
    ],
    features: [
      { title: 'Site survey', text: 'Checking line of sight to the satellite, mounting options, cable routes and power before installation.' },
      { title: 'Dish installation & alignment', text: 'Secure wall, roof or pole mounts and precise alignment for the strongest signal.' },
      { title: 'Cabling & weather-proofing', text: 'Low-loss cable runs with sealed connectors to prevent water ingress and signal loss.' },
      { title: 'Router & Wi-Fi extension', text: 'Connecting the modem to a proper router and access points so the whole property is covered.' },
      { title: 'Re-alignment & repairs', text: 'Dish knocked out of alignment by wind, or a signal that has degraded? We diagnose and re-point.' },
      { title: 'Power backup', text: 'UPS solutions so your satellite internet stays up during load-shedding and power dips.' },
    ],
    idealFor: [
      'Farms and agricultural operations inland of Port Shepstone',
      'Lodges, guest houses and game farms around Oribi Gorge and Paddock',
      'Rural schools, clinics and community centres',
      'Homes beyond fibre and with unreliable LTE coverage',
    ],
    faqs: [
      { q: 'Is satellite internet good enough for video calls?', a: 'Modern satellite services handle browsing, streaming and video calls well. Older geostationary VSAT has higher latency, which can be noticeable on calls; we will explain the trade-offs for your site.' },
      { q: 'Do you supply the satellite service itself?', a: 'We focus on installation, alignment, cabling and networking. We can advise on suitable providers for your location and install the equipment they supply.' },
      { q: 'What happens if the dish moves in strong wind?', a: 'We use solid mounts to prevent it, but if alignment shifts we can re-point the dish and check the cabling on a call-out.' },
    ],
  },

  'router-wifi-installation': {
    name: 'Router, Wi-Fi & Extender Installation',
    summary: 'Routers, mesh Wi-Fi, access points and Wi-Fi extenders installed for full coverage — house, garden and office.',
    metaTitle: 'Router & Wi-Fi Extender Installation Port Shepstone | Mesh Wi-Fi',
    metaDescription: 'Router, mesh Wi-Fi, access point and Wi-Fi extender installation on the KZN South Coast. Strong Wi-Fi in every room and outside. Call or WhatsApp to book.',
    h1: 'Router, Mesh Wi-Fi and Wi-Fi Extender Installation',
    intro: [
      'Most homes and small offices are served by a single ISP router in a corner — and the signal fades long before it reaches the bedrooms, the patio or the back office. We design and install Wi-Fi that actually covers your space.',
      'Depending on the property we use quality routers, mesh systems, wired access points or properly placed extenders, and we set them up so devices roam smoothly between them with one network name.',
    ],
    features: [
      { title: 'Router installation', text: 'New or upgraded routers installed, configured and secured for fibre, LTE or satellite connections.' },
      { title: 'Mesh Wi-Fi systems', text: 'Whole-home mesh with seamless roaming — ideal for multi-storey and long single-storey homes.' },
      { title: 'Wired access points', text: 'Ceiling or wall-mounted access points for offices, guest houses and larger homes, connected by cable for full speed.' },
      { title: 'Wi-Fi extenders', text: 'Correctly placed and configured extenders where a budget fix is enough.' },
      { title: 'Outdoor Wi-Fi', text: 'Weatherproof access points for pool areas, gardens, workshops and holiday rentals.' },
      { title: 'Guest networks', text: 'Separate guest Wi-Fi for visitors and Airbnb guests, isolated from your own devices.' },
    ],
    idealFor: [
      'Double-storey and large homes with Wi-Fi dead spots',
      'Guest houses, B&Bs and holiday rentals',
      'Small offices and shops with many devices',
      'Anyone whose extender "works sometimes"',
    ],
    faqs: [
      { q: 'Mesh or extender — which do I need?', a: 'Extenders are a low-cost fix for one weak room. Mesh systems or wired access points are better for whole-home coverage and many devices, because they manage roaming and do not halve your speed the way basic extenders can.' },
      { q: 'Can you use my ISP\'s router?', a: 'Yes. We often keep the ISP router as the gateway and add mesh or access points to extend coverage.' },
      { q: 'Will I get one Wi-Fi name for the whole house?', a: 'Yes, with mesh or managed access points you get a single network name and devices switch automatically to the strongest point.' },
    ],
  },

  'router-configuration': {
    name: 'Router Configuration & Network Security',
    summary: 'Secure router setup, Wi-Fi passwords, port forwarding, parental controls, VLANs and remote camera access.',
    metaTitle: 'Router Configuration Port Shepstone | Wi-Fi Setup & Port Forwarding',
    metaDescription: 'Router configuration on the South Coast: secure Wi-Fi, ISP settings, port forwarding for CCTV, parental controls, guest Wi-Fi and VLANs. On-site or remote.',
    h1: 'Router Configuration and Network Security',
    intro: [
      'A router straight out of the box — or one left on the ISP default password — is slow, insecure and frustrating. We configure routers properly for your connection and your needs.',
      'From changing the Wi-Fi name and password to port forwarding for CCTV, setting up VLANs for a business or adding parental controls for the kids, we get it right and document the settings for you.',
    ],
    features: [
      { title: 'ISP & WAN setup', text: 'PPPoE, VLAN tagging and DHCP settings for fibre, LTE and satellite providers.' },
      { title: 'Wi-Fi security', text: 'Strong passwords, WPA2/WPA3, hidden admin pages and changed default logins.' },
      { title: 'Port forwarding & remote access', text: 'Secure remote viewing for CCTV, NVRs and other devices — no more "the app says offline".' },
      { title: 'Parental controls', text: 'Content filtering, schedules and device limits for children.' },
      { title: 'Guest Wi-Fi & VLANs', text: 'Separate networks for guests, cameras, POS or staff to keep business systems safe.' },
      { title: 'Firmware updates & backup', text: 'Up-to-date firmware and a saved configuration so recovery is quick if a router fails.' },
    ],
    idealFor: [
      'New routers or ISP changes',
      'CCTV systems that cannot be viewed remotely',
      'Families wanting parental controls',
      'Businesses separating guest, staff and payment networks',
    ],
    faqs: [
      { q: 'Can you configure my router remotely?', a: 'In many cases, yes — if you can get online, we can connect securely and make changes. Otherwise we come to you.' },
      { q: 'Why can\'t I view my cameras from my phone?', a: 'Usually because remote access, port forwarding or the camera\'s cloud service has not been configured, or your ISP uses carrier-grade NAT. We diagnose which and set it up properly.' },
      { q: 'Is it safe to keep the default router password?', a: 'No. Default admin passwords are publicly known. Changing them is one of the first things we do.' },
    ],
  },

  'cctv-installation': {
    name: 'CCTV Camera Installation',
    summary: 'IP and HD CCTV cameras, NVRs and remote viewing on your phone — installed, configured and supported locally.',
    metaTitle: 'CCTV Installation Port Shepstone | Security Cameras South Coast',
    metaDescription: 'CCTV camera installation in Port Shepstone, Margate and surrounds. IP cameras, NVRs, night vision and remote phone viewing. Homes, farms and businesses. Free quote.',
    h1: 'CCTV Camera Installation in Port Shepstone and the South Coast',
    intro: [
      'Good CCTV is about more than cameras on a wall. Placement, cabling, recording, night vision and reliable remote viewing are what make footage useful when you need it.',
      'We design and install CCTV systems for homes, holiday homes, shops, offices and farms, then configure everything so you can watch live and recorded footage from your phone — and we stay around to support it.',
    ],
    features: [
      { title: 'Site assessment', text: 'We walk the property with you to plan camera positions, coverage of entrances, driveways and boundaries.' },
      { title: 'IP and HD cameras', text: 'Quality cameras with night vision, weatherproofing and options for colour night view and smart detection.' },
      { title: 'NVR / DVR recording', text: 'Recorders with sized storage so you keep the footage you need for the time you need.' },
      { title: 'Remote phone viewing', text: 'App setup and network configuration so you can view live and play back from anywhere.' },
      { title: 'Power & backup', text: 'PoE cabling and UPS backup so cameras keep recording during load-shedding.' },
      { title: 'Upgrades & repairs', text: 'Fixing existing systems: offline cameras, failed hard drives, lost passwords and broken remote access.' },
    ],
    idealFor: [
      'Homes and holiday homes that are often unoccupied',
      'Shops, offices and warehouses',
      'Farms and smallholdings with large perimeters',
      'Body corporates and complexes',
    ],
    faqs: [
      { q: 'Will my cameras work during load-shedding?', a: 'They will if the system is on a UPS or backup power. We size backup so the cameras, recorder and router stay up during outages.' },
      { q: 'Can I view my cameras on my phone?', a: 'Yes. Every system we install is set up for remote viewing on your phone, with your own secure login.' },
      { q: 'Can you fix a CCTV system someone else installed?', a: 'Yes. We regularly repair and upgrade existing systems, including recovering access and replacing faulty cameras or drives.' },
      { q: 'How many days of footage will I have?', a: 'It depends on the number of cameras, resolution and hard-drive size. We size storage to what you need — commonly two to four weeks.' },
    ],
  },

  'onsite-offline-support': {
    name: 'On-site & Offline IT Support',
    summary: 'Internet down? Device not working? A technician comes to you — at home, the office or the farm.',
    metaTitle: 'On-site IT Support Port Shepstone | IT Technician Call-outs',
    metaDescription: 'Internet down or IT problem you can\'t fix remotely? Our technicians come to you across Port Shepstone and the South Coast. Fast call-outs. Call or WhatsApp now.',
    h1: 'On-site and Offline IT Support',
    intro: [
      'Some problems cannot be fixed over the phone — especially when the problem is that you are offline. Our technicians come to your home, office, shop or farm to diagnose and fix IT and connectivity issues in person.',
      'We support everything from "the internet is down" and printer problems to new device setup, network faults and helping less tech-confident customers get comfortable with their devices.',
    ],
    features: [
      { title: 'Internet-down call-outs', text: 'We find out whether it is the line, the router, the cabling or a device, and get you back online.' },
      { title: 'Device setup', text: 'New PCs, laptops, smart TVs, printers and phones set up and connected.' },
      { title: 'Printer & scanner support', text: 'Network printers installed and shared, scanning to email or folders configured.' },
      { title: 'Home-user help', text: 'Patient, jargon-free help for seniors and anyone who just wants things to work.' },
      { title: 'Small business support', text: 'Ad-hoc call-outs for offices and shops without in-house IT.' },
      { title: 'Follow-up support', text: 'If it is something we can finish remotely later, we set that up before we leave.' },
    ],
    idealFor: [
      'Anyone whose internet is down and can\'t get remote help',
      'Seniors and home users who prefer someone in person',
      'Small businesses without an IT person',
      'Holiday homes being prepared for guests',
    ],
    faqs: [
      { q: 'What does "offline support" mean?', a: 'It means support that does not depend on you being online — a technician comes to you in person. It is ideal when your internet is down or when a problem is easier to solve face to face.' },
      { q: 'Do you charge a call-out fee?', a: 'Call-out fees depend on distance from Port Shepstone and the time of day. We always confirm the cost before we travel.' },
      { q: 'Do you offer after-hours support?', a: 'Yes, for urgent issues — especially for businesses. Contact us to arrange.' },
    ],
  },

  'lte-5g-antenna-installation': {
    name: 'LTE / 5G Router & Antenna Installation',
    summary: 'External LTE/5G antennas and router setup for faster, steadier mobile internet where fibre is not available.',
    metaTitle: 'LTE & 5G Antenna Installation South Coast KZN | Boost Signal',
    metaDescription: 'Boost weak LTE and 5G internet with external antenna installation and router setup in Port Shepstone, Hibberdene, Port Edward and rural Ugu. Book a signal test.',
    h1: 'LTE / 5G Router and External Antenna Installation',
    intro: [
      'Where fibre has not reached yet, LTE and 5G are the next best option — but indoor routers often struggle with thick walls, hills and distance from the tower.',
      'We test the signal at your property, then install an external directional or omni antenna, correctly aimed and cabled to your router. The result is usually a faster, far more stable connection.',
    ],
    features: [
      { title: 'Tower and signal survey', text: 'We find which towers serve your area and where on the property the signal is strongest.' },
      { title: 'External antennas', text: 'Directional or omni-directional antennas mounted on the roof, wall or mast.' },
      { title: 'Outdoor LTE units', text: 'All-in-one outdoor routers where long cable runs would lose too much signal.' },
      { title: 'Router configuration', text: 'APN, band locking and Wi-Fi setup for the best performance from your SIM.' },
      { title: 'Failover setups', text: 'LTE as automatic backup for fibre so a business never fully goes offline.' },
    ],
    idealFor: [
      'Properties without fibre in the street',
      'Hillside and valley homes with weak signal',
      'Businesses needing a backup connection',
      'Rural homes inland of the coast',
    ],
    faqs: [
      { q: 'Will an external antenna really help?', a: 'In most weak-signal locations, yes. Getting the antenna above roof level and pointing it at the right tower makes a big difference to speed and stability.' },
      { q: 'Can LTE be a backup for my fibre?', a: 'Yes. We can configure a router to switch to LTE automatically when the fibre goes down.' },
    ],
  },

  'power-backup-ups': {
    name: 'Load-shedding & UPS Backup for Networks',
    summary: 'Keep Wi-Fi, fibre, cameras and alarms running through power cuts with correctly sized UPS solutions.',
    metaTitle: 'Router UPS & Load-shedding Backup Port Shepstone | Stay Online',
    metaDescription: 'Stay online during load-shedding. UPS and DC backup for routers, fibre ONTs, CCTV and network equipment on the KZN South Coast. Sized and installed properly.',
    h1: 'Load-shedding and UPS Backup for Wi-Fi, Fibre and CCTV',
    intro: [
      'Fibre networks often stay up during load-shedding — but your router, ONT and cameras go dark when the power does. A small, correctly sized UPS keeps you online for hours.',
      'We size and install backup for your network equipment, from compact DC mini-UPS units for a router to rack UPS systems for offices and CCTV.',
    ],
    features: [
      { title: 'Router & ONT mini-UPS', text: 'Compact DC units that keep fibre and Wi-Fi up for several hours.' },
      { title: 'CCTV backup', text: 'Backup for cameras, NVRs and PoE switches so recording continues.' },
      { title: 'Office & rack UPS', text: 'Line-interactive and online UPS units for servers, switches and critical PCs.' },
      { title: 'Runtime sizing', text: 'We calculate your load and runtime needs so you buy the right size — no more, no less.' },
      { title: 'Battery replacement', text: 'Testing and replacing tired UPS batteries.' },
    ],
    idealFor: [
      'Remote workers who cannot afford to drop calls',
      'Homes with CCTV and alarm systems',
      'Shops with card machines and POS',
      'Offices with servers or network cabinets',
    ],
    faqs: [
      { q: 'How long will a mini-UPS keep my Wi-Fi on?', a: 'Typically four to eight hours for a fibre ONT and router, depending on the equipment and the battery size.' },
      { q: 'Does fibre work during load-shedding?', a: 'Often, yes — the fibre network has its own backup. You just need power at your end for the ONT and router, which is what a UPS provides.' },
    ],
  },

  'computer-laptop-repairs': {
    name: 'Computer & Laptop Repairs',
    summary: 'Slow PCs, viruses, broken screens, upgrades and data recovery for desktops and laptops.',
    metaTitle: 'Computer & Laptop Repairs Port Shepstone | PC Technician',
    metaDescription: 'Computer and laptop repairs in Port Shepstone and the South Coast: virus removal, SSD and RAM upgrades, Windows reinstalls, screen and battery replacement.',
    h1: 'Computer and Laptop Repairs',
    intro: [
      'A slow or broken computer costs time and money. We diagnose and repair desktops and laptops for home users, students and businesses, with clear quotes before any work is done.',
      'Many slow computers can be transformed by an SSD and memory upgrade instead of being replaced — we will tell you honestly whether repair or replacement makes more sense.',
    ],
    features: [
      { title: 'Speed-ups & upgrades', text: 'SSD and RAM upgrades that can make older machines feel new.' },
      { title: 'Virus & malware removal', text: 'Cleaning infections and setting up protection to prevent them coming back.' },
      { title: 'Windows reinstall & setup', text: 'Fresh installs with your files, programs and email moved across.' },
      { title: 'Hardware repairs', text: 'Screens, keyboards, batteries, charging ports and power supplies.' },
      { title: 'Data recovery', text: 'Recovering files from failing or crashed drives where possible.' },
      { title: 'New PC setup', text: 'Unboxing, setup and data transfer from your old machine.' },
    ],
    idealFor: ['Home users and students', 'Small businesses', 'Anyone with a slow or crashing computer'],
    faqs: [
      { q: 'Is it worth upgrading my old laptop?', a: 'Often, yes. An SSD upgrade is one of the most cost-effective improvements you can make. We will advise honestly if replacement is better value.' },
      { q: 'Can you recover my files?', a: 'In many cases. Stop using the device and contact us — the sooner we look at it, the better the chances.' },
    ],
  },

  'remote-it-support': {
    name: 'Remote IT Support',
    summary: 'Fast help over a secure remote connection — software issues, email, settings and troubleshooting.',
    metaTitle: 'Remote IT Support South Africa | KZN South Coast IT Help',
    metaDescription: 'Quick, secure remote IT support from our South Coast technicians. Email, software, printers, router settings and troubleshooting without waiting for a call-out.',
    h1: 'Remote IT Support',
    intro: [
      'If you are online, many problems can be solved in minutes without a call-out. With your permission, our technician connects securely to your computer to diagnose and fix the issue while you watch.',
      'Remote support is ideal for software problems, email setup, printer drivers, router settings and quick "how do I…" questions — and it is available to customers anywhere, not only on the South Coast.',
    ],
    features: [
      { title: 'Secure remote sessions', text: 'Encrypted connections that you approve and can end at any time.' },
      { title: 'Software & email fixes', text: 'Outlook, Gmail, Microsoft 365, browsers and everyday programs.' },
      { title: 'Printer & driver setup', text: 'Installing drivers and getting printers working again.' },
      { title: 'Router & Wi-Fi changes', text: 'Password changes, settings and checks without a site visit.' },
      { title: 'Quick training', text: 'Showing you how to do something while we fix it.' },
    ],
    idealFor: ['Home users with software questions', 'Businesses wanting fast help', 'Holiday-home owners living elsewhere'],
    faqs: [
      { q: 'Is remote support safe?', a: 'Yes. We only connect with your permission, you can see everything we do, and you can end the session at any time.' },
      { q: 'What if remote support can\'t fix it?', a: 'We will book an on-site visit and you only pay for the work done.' },
    ],
  },

  'business-it-support': {
    name: 'Small Business IT Support',
    summary: 'Networks, Wi-Fi, CCTV, email, backups and devices for South Coast offices, shops and practices.',
    metaTitle: 'Business IT Support Port Shepstone | Small Business IT Services',
    metaDescription: 'IT support for small businesses in Port Shepstone, Shelly Beach and Margate: networks, Wi-Fi, email, backups, CCTV and on-site support. Ask about support plans.',
    h1: 'IT Support for Small Businesses on the South Coast',
    intro: [
      'Most South Coast businesses are too small for a full-time IT person, but too dependent on technology to go without one. We act as your IT department — on call when you need us, without the salary.',
      'We look after networks, Wi-Fi, email, devices, backups, CCTV and connectivity for offices, shops, medical and professional practices, guest houses and schools.',
    ],
    features: [
      { title: 'Office networks', text: 'Cabling, switches, Wi-Fi and secure separation of guest and business networks.' },
      { title: 'Email & Microsoft 365 / Google Workspace', text: 'Professional email on your own domain, set up and managed.' },
      { title: 'Backups', text: 'Automatic local and cloud backups so a failed drive or ransomware does not cost you your data.' },
      { title: 'Device management', text: 'Setting up and maintaining PCs, laptops, printers and POS devices.' },
      { title: 'Connectivity & failover', text: 'Fibre with LTE backup so your card machines and systems stay online.' },
      { title: 'Support plans', text: 'Monthly support options for predictable costs and priority response.' },
    ],
    idealFor: ['Offices and professional practices', 'Retail shops and restaurants', 'Guest houses and lodges', 'Schools and NGOs'],
    faqs: [
      { q: 'Do you offer monthly support contracts?', a: 'Yes. We offer flexible monthly plans as well as pay-as-you-go call-outs. Contact us for options that fit your business size.' },
      { q: 'Can you help with POPIA and data security?', a: 'We can put the technical basics in place — backups, access control, strong passwords and secured networks — which support your POPIA obligations.' },
    ],
  },

  'email-backup-cloud': {
    name: 'Email, Backup & Cloud Setup',
    summary: 'Professional email on your domain, Microsoft 365 / Google Workspace, and automatic backups.',
    metaTitle: 'Business Email & Backup Setup | Microsoft 365 South Coast KZN',
    metaDescription: 'Business email on your own domain, Microsoft 365 and Google Workspace setup, migrations and automatic backups for South Coast homes and businesses.',
    h1: 'Email, Backup and Cloud Setup',
    intro: [
      'Losing email or files is one of the most stressful IT problems there is — and one of the most preventable. We set up professional email and reliable backups so your information is always safe.',
      'We handle new setups and migrations from old hosting or personal accounts, with minimal disruption.',
    ],
    features: [
      { title: 'Domain email', text: 'you@yourbusiness.co.za, set up on phones and computers.' },
      { title: 'Microsoft 365 & Google Workspace', text: 'Licensing advice, setup, migration and user management.' },
      { title: 'Email migration', text: 'Moving old mailboxes without losing messages, contacts or calendars.' },
      { title: 'Automatic backups', text: 'Local and cloud backup for PCs, laptops and important folders.' },
      { title: 'Photo & file recovery planning', text: 'Making sure family photos and business files are backed up in more than one place.' },
    ],
    idealFor: ['Businesses still using personal Gmail/Outlook addresses', 'Anyone without a backup', 'Offices moving from old email hosting'],
    faqs: [
      { q: 'Can you move my old email to Microsoft 365?', a: 'Yes. We migrate mailboxes, contacts and calendars, and set up your devices on the new service.' },
      { q: 'What is the best way to back up?', a: 'Follow the 3-2-1 rule: three copies of your data, on two types of storage, with one off-site (for example in the cloud). We set this up for you.' },
    ],
  },
};
