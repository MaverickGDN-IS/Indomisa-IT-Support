import { SITE_CONFIG } from '../../config/site.config';
import { ContentBundle } from '../types';
import { AREAS_EN } from './areas';
import { HELP_EN } from './help';
import { TECHNICIAN_EN } from './technician';
import { TERMS_EN } from './terms';
import { SERVICES_EN } from './services';

const brand = SITE_CONFIG.brand.name;

export const CONTENT_EN: ContentBundle = {
  lang: 'en',

  ui: {
    nav: { home: 'Home', services: 'Services', areas: 'Areas', help: 'Help', about: 'About', faq: 'FAQ', contact: 'Contact' },
    cta: {
      call: 'Call us',
      callNumber: (phone) => `Call ${phone}`,
      whatsapp: 'WhatsApp us',
      quote: 'Get a free quote',
      email: 'Email us',
      viewService: 'View service',
      allServices: 'All services',
      allAreas: 'All areas we serve',
      learnMore: 'Learn more',
    },
    common: {
      helpHeading: 'Common problems we fix',
      helpIntro: 'WiFi not working, slow internet, cameras offline or a slow laptop? Start with the problem — each page has quick checks you can try, and we can come out if it still is not sorted.',
      quickChecks: 'Quick checks you can try first',
      whenToCall: 'Call a technician if',
      howWeFix: 'How we fix it',
      problemsIn: (town) => `Common problems we fix in ${town}`,
      allHelp: 'All common problems',
      skipToContent: 'Skip to content',
      languageName: 'English',
      switchLanguage: 'isiZulu',
      breadcrumbHome: 'Home',
      faqHeading: 'Frequently asked questions',
      idealFor: 'Ideal for',
      whatWeDo: 'What we do',
      relatedServices: 'Related services',
      areasWeServe: 'Areas we serve',
      popularIn: (town) => `Popular services in ${town}`,
      nearbyAreas: 'Nearby areas',
      allServicesIn: (town) => `All IT & technician services in ${town}`,
      contactHeading: 'Contact us',
      hours: 'Opening hours',
      closed: 'Closed',
      days: {
        Monday: 'Monday', Tuesday: 'Tuesday', Wednesday: 'Wednesday', Thursday: 'Thursday',
        Friday: 'Friday', Saturday: 'Saturday', Sunday: 'Sunday',
      },
      followUs: 'Follow us',
      serviceAreaNote: 'Serving Port Shepstone and the KZN South Coast up to Durban, inland to Ixopo, Kokstad and Matatiele, and the Eastern Cape to Port St Johns and Mthatha.',
      rights: 'All rights reserved.',
      privacy: 'Privacy policy',
      terms: 'Terms & conditions',
      important: 'Important',
      areaLink: (town) => `IT technician ${town}`,
      baseLabel: 'Base',
      approxDistance: (km) => `About ${km} km from Port Shepstone`,
      callOutHeading: 'Book a technician',
      ctaBandTitle: 'Need a technician? We\'re local and ready to help.',
      ctaBandText: 'Call, WhatsApp or send us a message and we\'ll get back to you quickly with availability and an upfront quote.',
      menu: 'Menu',
      close: 'Close',
    },
    categories: {
      connectivity: 'Internet & connectivity',
      networking: 'Networking & Wi-Fi',
      security: 'Security',
      support: 'IT support',
    },
    regions: {
      south: 'South Coast & Pondoland',
      north: 'North Coast to Ixopo',
      inland: 'Harding, Kokstad & Mthatha',
      district: 'District-wide',
    },
    form: {
      heading: 'Request a quote or call-out',
      intro: 'Tell us what you need and where you are. We usually reply within a few working hours.',
      name: 'Your name',
      phone: 'Phone / WhatsApp number',
      email: 'Email (optional)',
      area: 'Your area',
      service: 'Service needed',
      message: 'Tell us about the problem or job',
      consent: 'I agree that my details may be used to respond to this enquiry, in line with the privacy policy.',
      submit: 'Send request',
      sending: 'Sending…',
      success: 'Thank you! Your message has been sent. We will be in touch soon.',
      error: 'Sorry, something went wrong. Please call or WhatsApp us instead.',
      selectPlaceholder: 'Please choose…',
      other: 'Other / not sure',
      required: 'Required',
      viaWhatsapp: 'Your request will open in WhatsApp so you can send it to us.',
    },
    notFound: {
      title: 'Page not found',
      text: 'Sorry, we couldn\'t find that page. It may have moved.',
      back: 'Go to the home page',
    },
  },

  home: {
    metaTitle: `IT Technician Port Shepstone | WiFi, Computer & CCTV Help | ${brand}`,
    metaDescription:
      'WiFi not working, slow internet, fibre or CCTV problems, or a laptop that needs fixing? Local IT technicians in Port Shepstone and the South Coast. Call or WhatsApp.',
    eyebrow: 'Port Shepstone · KZN South Coast · Ugu District',
    h1: 'IT Technicians in Port Shepstone for Fibre, Wi-Fi, CCTV & Network Support',
    lead:
      'Local, reliable technicians for homes, businesses and farms — from fibre cutovers and router setup to VSAT, network cabling, CCTV and on-site support when you are offline.',
    servicesHeading: 'IT & network services on the South Coast',
    servicesIntro:
      'Everything between the internet in your street and the devices in your hands — installed, configured and supported by local technicians.',
    h1Highlight: 'Fibre, Wi-Fi, CCTV',
    finder: {
      title: 'Find a technician near you',
      meta: (towns, services) => `${towns} towns · ${services} services`,
      serviceLabel: 'What do you need?',
      servicePlaceholder: 'Choose a service…',
      areaLabel: 'Where are you?',
      areaPlaceholder: 'Choose your area…',
      submit: 'Find a technician',
    },
    trustSubs: {
      base: 'Local technicians, quick to reach you',
      response: 'Most areas near Port Shepstone',
      afterHours: 'When your business can\x27t wait',
      experience: 'Homes, businesses and farms',
    },
    processTitle: 'From first call to fixed — in four steps',
    areasTitle: 'Your IT technician, from the South Coast to Mthatha',
    allServicesCount: (n) => `All ${n} services`,
    faqAside: 'Can\x27t find your answer? Call or WhatsApp us — we are happy to help.',
    whyHeading: `Why South Coast customers choose ${brand}`,
    why: [
      { title: 'Local and close by', text: 'Based in Port Shepstone, so we get to you quickly across the South Coast and inland.' },
      { title: 'Upfront pricing', text: 'We confirm call-out and job costs before we start. No surprises.' },
      { title: 'One technician for everything', text: 'Fibre, Wi-Fi, cabling, CCTV and computers — no need to call three different companies.' },
      { title: 'Neat, tested work', text: 'Every cable tested, every setup documented, and we leave the site clean.' },
      { title: 'Plain-language help', text: 'We explain what we found and what we did, without the jargon.' },
      { title: 'Support after the job', text: 'If something isn\'t right afterwards, we come back and sort it out.' },
    ],
    processHeading: 'How it works',
    process: [
      { title: 'Get in touch', text: 'Call, WhatsApp or send the form with your area and what you need.' },
      { title: 'Quote and booking', text: 'We confirm costs upfront and book a time that suits you.' },
      { title: 'We do the job', text: 'A technician installs, configures or repairs — and tests everything.' },
      { title: 'Ongoing support', text: 'We are a call or WhatsApp away if you need help later.' },
    ],
    areasHeading: 'Areas we serve',
    areasIntro:
      'From our Port Shepstone base we travel three regular routes: down the coast to Port Edward and on to Port St Johns, up the coast to Park Rynie and inland to Ixopo and Umzimkulu, and along the N2 through Harding and Kokstad to Mthatha — plus Kokstad to Matatiele. We also cover the greater Durban area.',
    faqs: [
      { q: 'Which areas do you cover?', a: 'We are based in Port Shepstone and cover the whole KZN South Coast from Park Rynie and Umzinto to Port Edward, inland to Harding, Ixopo, Umzimkulu, Kokstad and Matatiele, and into the Eastern Cape via Bizana, Flagstaff and Lusikisiki to Port St Johns, and along the N2 to Mthatha. We also cover the greater Durban area.' },
      { q: 'Do you work with homes or only businesses?', a: 'Both. We help homeowners, holiday-home owners, small businesses, farms, lodges, schools and clinics.' },
      { q: 'Can you come out the same day?', a: 'For most areas close to Port Shepstone we can offer same-day or next-day call-outs, depending on availability. Contact us to check.' },
      { q: 'How do I get a quote?', a: 'Call or WhatsApp us, or fill in the contact form with your area and what you need. We will reply with an upfront quote or arrange a site visit for larger jobs.' },
    ],
  },

  servicesIndex: {
    metaTitle: `WiFi, Fibre, CCTV & Computer Services | Port Shepstone | ${brand}`,
    metaDescription:
      'WiFi installation, fibre router setup, CCTV installers, network cabling, LTE antennas, UPS for load-shedding, laptop repairs and IT support on the KZN South Coast.',
    h1: 'IT and Technician Services',
    intro: [
      'From the moment the internet reaches your property to the last device in the furthest room, we install, configure and support it. Browse our services below or contact us if you are not sure what you need — we will help you work it out.',
    ],
  },

  helpIndex: {
    metaTitle: `WiFi, Internet & Computer Help | Port Shepstone & South Coast | ${brand}`,
    metaDescription:
      'WiFi not working, slow internet, fibre down, CCTV offline or a slow laptop? Quick fixes to try, plus local technicians in Port Shepstone and the South Coast.',
    h1: 'WiFi, internet and computer help — common problems we fix',
    intro: [
      'Most people do not search for "network services" — they search for what is wrong. Pick your problem below for quick checks you can safely try yourself.',
      'If it is still not working, call or WhatsApp us. We are independent, work with every internet provider, and come out from Port Shepstone across the South Coast and inland.',
    ],
  },
  areasIndex: {
    metaTitle: `Areas We Serve | IT Technicians South Coast, Kokstad & Mthatha | ${brand}`,
    metaDescription:
      'IT, fibre, Wi-Fi and CCTV technicians serving Port Shepstone, Margate, Hibberdene, Durban, Ixopo, Kokstad, Matatiele, Bizana, Lusikisiki, Port St Johns, Mthatha and towns in between.',
    h1: 'Areas We Serve: South Coast, Southern KZN & Eastern Cape',
    intro: [
      'We are based in Port Shepstone and travel regular routes along the coast, inland through southern KZN and into the Eastern Cape. Towns further out are visited on planned route days to keep call-out costs fair. Choose your area below to see the services most requested there.',
      'Don\'t see your town? We probably still cover it. Contact us with your location.',
    ],
  },

  about: {
    metaTitle: `About Us | Local IT Technicians in Port Shepstone | ${brand}`,
    metaDescription: `${brand} is a Port Shepstone-based IT and technician business serving homes, businesses and farms across the KZN South Coast.`,
    h1: `About ${brand}`,
    intro: [
      `${brand} is a local IT and technician business based in Port Shepstone, KwaZulu-Natal. We help homes, businesses, farms and organisations across the South Coast stay connected, secure and productive.`,
    ],
    sections: [
      {
        heading: 'What we do',
        body: [
          'We specialise in the practical, hands-on side of technology: getting fibre and satellite connections working, building Wi-Fi that reaches every corner, running neat network cabling, installing CCTV and sorting out the IT problems that stop you working.',
        ],
      },
      {
        heading: 'How we work',
        body: [
          'We believe in upfront pricing, tidy work and clear explanations. We test everything before we leave, document what we have done, and stay available when you need us afterwards.',
          // TODO: Replace with your own story — who founded the business, when, and why. Real detail builds trust and helps SEO.
        ],
      },
      {
        heading: 'Who we help',
        body: [
          'Homeowners and holiday-home owners, small businesses and shops, guest houses and lodges, farms and rural properties, schools, clinics and community organisations — along the South Coast and inland to Kokstad, Ixopo and Mthatha.',
        ],
      },
    ],
  },

  contact: {
    metaTitle: `Contact Us | IT Technician Port Shepstone | ${brand}`,
    metaDescription: `Contact ${brand} for fibre, Wi-Fi, CCTV, cabling and IT support in Port Shepstone and the KZN South Coast. Call, WhatsApp or send a message.`,
    h1: 'Contact Us',
    intro: [
      'The fastest way to reach us is by phone or WhatsApp. You can also use the form below — tell us your area and what you need, and we will get back to you with availability and a quote.',
    ],
  },

  faq: {
    metaTitle: `FAQ | WiFi, Fibre, CCTV & Computer Questions | ${brand}`,
    metaDescription:
      'Answers to common questions about fibre cutovers, Wi-Fi, VSAT, CCTV, call-out fees and IT support on the KZN South Coast.',
    h1: 'Frequently Asked Questions',
    intro: ['Can\'t find your answer? Call or WhatsApp us — we are happy to help.'],
    groups: [
      {
        heading: 'Booking and pricing',
        faqs: [
          { q: 'Do you charge a call-out fee?', a: 'Call-out fees depend on how far you are from Port Shepstone and the time of day. We always confirm the cost upfront before travelling.' },
          { q: 'Do you give free quotes?', a: 'Yes, for most jobs we can quote from a description and photos. Larger installations may need a site visit first.' },
          { q: 'Which payment methods do you accept?', a: 'EFT and card payments. Please ask if you need a formal quote or invoice for your business.' }, // TODO: confirm
          { q: 'Do you work after hours or on weekends?', a: 'We work Saturday mornings and can arrange after-hours work for businesses and emergencies.' },
        ],
      },
      {
        heading: 'Internet and Wi-Fi',
        faqs: [
          { q: 'My ISP says the line is fine, but my internet is slow. Can you help?', a: 'Yes. Most "slow internet" problems are inside the property — router placement, Wi-Fi interference, cabling or devices. A signal investigation finds the real cause.' },
          { q: 'Can you help me choose a fibre or LTE provider?', a: 'We can advise on what works well in your area based on our experience, and set up whichever provider you choose.' },
          { q: 'Will my internet work during load-shedding?', a: 'Fibre often stays up during load-shedding; you need backup power for your router and fibre box. We install small UPS units that keep you online for hours.' },
        ],
      },
      {
        heading: 'CCTV and security',
        faqs: [
          { q: 'Can you set up phone viewing on my existing cameras?', a: 'Usually, yes. We can configure your recorder and router for secure remote viewing, or advise if the equipment needs upgrading.' },
          { q: 'Do you install cameras on farms?', a: 'Yes, including long cable runs, wireless links to remote buildings and solar or UPS backup.' },
        ],
      },
    ],
  },

  privacy: {
    metaTitle: `Privacy Policy | ${brand}`,
    metaDescription: `How ${brand} collects, uses and protects your personal information in line with POPIA.`,
    h1: 'Privacy Policy',
    intro: [
      // TODO: Have this reviewed for your business. This is a plain-language starting point, not legal advice.
      `This policy explains how ${brand} collects and uses personal information, in line with the Protection of Personal Information Act (POPIA).`,
      'Last updated: 9 December 2026.',
    ],
    sections: [
      { heading: 'What we collect', body: ['When you contact us we collect the details you give us — such as your name, phone number, email address, area and a description of what you need.'] },
      { heading: 'How we use it', body: ['We use your information only to respond to your enquiry, provide quotes and services, and send invoices. We do not sell your information or use it for unrelated marketing without your consent.'] },
      { heading: 'Sharing', body: ['We only share information with service providers we use to run our business (for example, our email or form provider, and Google for website analytics — see below), and only as needed.'] },
      { heading: 'Your rights', body: ['You may ask to see, correct or delete the personal information we hold about you by contacting us using the details on this website.'] },
      {
        heading: 'Website analytics and cookies',
        body: [
          'We use Google Analytics, loaded through Google Tag Manager, to understand how people find and use this website so we can improve it. Both are services provided by Google.',
          'Google Analytics collects information such as the pages you visit, how you arrived at the site (for example, a Google search), your device type, browser and approximate location (city or region), and how long you stay. We also record when someone taps our phone or WhatsApp buttons or uses the "Find a technician" search, including the service and area chosen — but not what you write to us.',
          'This information is used in aggregate (for example, "how many people visited the WiFi help page this month"). We do not use it to identify you, and we do not send your name, phone number or messages to Google Analytics. Google Analytics does not store full IP addresses.',
          'Google Analytics uses cookies — small files stored in your browser (such as _ga and _ga_*) — to recognise returning visits. Google may process this data on servers outside South Africa, under its own privacy terms (policies.google.com/privacy).',
          'You can block or delete cookies in your browser settings, browse in a private window, or install Google\'s opt-out add-on (tools.google.com/dlpage/gaoptout). The website works normally without analytics cookies.',
        ],
      },
    ],
  },

  areaTemplates: {
    metaTitle: (town) => `IT Technician ${town} | WiFi, Computer & CCTV Help | ${brand}`,
    metaDescription: (town, province) =>
      `WiFi not working or slow internet in ${town}? Local IT technicians for WiFi and router setup, fibre, CCTV, LTE antennas and computer repairs in ${town}, ${province === 'Eastern Cape' ? 'Eastern Cape' : 'KZN'}. Call or WhatsApp.`,
    h1: (town) => `IT Technician and Network Services in ${town}`,
    faqs: (town, km) => [
      {
        q: `Do you offer call-outs to ${town}?`,
        a: km && km > 120
          ? `Yes. ${town} is about ${km} km from our Port Shepstone base and is on one of our regular routes. Visits are planned on route days to keep travel costs fair — we confirm the date and call-out cost upfront.`
          : km
          ? `Yes. ${town} is about ${km} km from our Port Shepstone base and is part of our regular service area. We confirm the call-out cost upfront.`
          : `Yes. ${town} is part of our core service area, so we can usually offer fast call-outs.`,
      },
      {
        q: `What IT services do you provide in ${town}?`,
        a: `In ${town} we provide fibre cutovers, signal investigations, network and VSAT cabling, router and Wi-Fi installation, router configuration, CCTV installation, UPS backup, computer repairs and on-site and remote IT support.`,
      },
      {
        q: `How do I book a technician in ${town}?`,
        a: `Call or WhatsApp us, or use the contact form and select ${town} as your area. We will confirm availability and an upfront quote.`,
      },
    ],
  },

  services: SERVICES_EN,
  help: HELP_EN,
  terms: TERMS_EN,
  technician: TECHNICIAN_EN,
  areas: AREAS_EN,
};
