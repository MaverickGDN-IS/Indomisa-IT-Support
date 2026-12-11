import { SITE_CONFIG } from '../../config/site.config';
import { ContentBundle } from '../types';
import { AREAS_ZU } from './areas';
import { TERMS_EN } from '../en/terms';
import { HELP_ZU } from './help';
import { TECHNICIAN_ZU } from './technician';
import { SERVICES_ZU } from './services';

const brand = SITE_CONFIG.brand.name;

const VOWEL = /^[AEIOUaeiou]/;
/** Locative "in <town>": ePort Shepstone, eMargate, e-Uvongo. */
const loc = (town: string) => (VOWEL.test(town) ? `e-${town}` : `e${town}`);
/** Noun-class prefix for a place name as subject: iMargate, i-Uvongo. */
const subj = (town: string) => (VOWEL.test(town) ? `i-${town}` : `i${town}`);

/** isiZulu site copy. REVIEW: have a native isiZulu speaker review before launch. */
export const CONTENT_ZU: ContentBundle = {
  lang: 'zu',

  ui: {
    nav: { home: 'Ikhaya', services: 'Izinsiza', areas: 'Izindawo', help: 'Usizo', about: 'Ngathi', faq: 'Imibuzo', contact: 'Xhumana nathi' },
    cta: {
      call: 'Sishayele',
      callNumber: (phone) => `Shayela ${phone}`, // REVIEW
      whatsapp: 'Sithumelele i-WhatsApp',
      quote: 'Thola ikhotheshini mahhala',
      email: 'Sithumelele i-imeyili',
      viewService: 'Buka insiza',
      allServices: 'Zonke izinsiza',
      allAreas: 'Zonke izindawo esizisebenzelayo',
      learnMore: 'Funda kabanzi',
    },
    common: {
      // REVIEW (native speaker): help-page UI strings
      helpHeading: 'Izinkinga ezivamile esizilungisayo',
      helpIntro: 'I-WiFi ayisebenzi, i-inthanethi ihamba kancane, amakhamera awaxhumekile noma i-laptop ihamba kancane? Qala ngenkinga — ikhasi ngalinye linokuhlola okusheshayo ongakuzama, futhi singeza uma kungakalungi.',
      quickChecks: 'Ukuhlola okusheshayo ongakuzama kuqala',
      whenToCall: 'Shayela uchwepheshe uma',
      howWeFix: 'Indlela esikulungisa ngayo',
      problemsIn: (town) => `Izinkinga ezivamile esizilungisayo ${loc(town)}`,
      allHelp: 'Zonke izinkinga ezivamile',
      skipToContent: 'Yeqela okuqukethwe',
      languageName: 'isiZulu',
      switchLanguage: 'English',
      breadcrumbHome: 'Ikhaya',
      faqHeading: 'Imibuzo evame ukubuzwa',
      idealFor: 'Kulungele',
      whatWeDo: 'Esikwenzayo',
      relatedServices: 'Izinsiza ezihlobene',
      areasWeServe: 'Izindawo esizisebenzelayo',
      popularIn: (town) => `Izinsiza ezidumile ${loc(town)}`,
      nearbyAreas: 'Izindawo eziseduze',
      allServicesIn: (town) => `Zonke izinsiza ze-IT nezochwepheshe ${loc(town)}`,
      contactHeading: 'Xhumana nathi',
      hours: 'Amahora okusebenza',
      closed: 'Kuvaliwe',
      days: {
        Monday: 'UMsombuluko', Tuesday: 'ULwesibili', Wednesday: 'ULwesithathu', Thursday: 'ULwesine',
        Friday: 'ULwesihlanu', Saturday: 'UMgqibelo', Sunday: 'ISonto',
      },
      followUs: 'Silandele',
      serviceAreaNote: 'Sisebenzela iPort Shepstone neNingizimu Ugu lwe-KZN kuze kube seTheku, ngaphakathi kuya eXopo, eKokstad naseMatatiele, naseMpumalanga Kapa kuya ePort St Johns naseMthatha.', // REVIEW
      rights: 'Wonke amalungelo agodliwe.',
      privacy: 'Inqubomgomo yobumfihlo',
      terms: 'Imigomo nemibandela', // REVIEW
      important: 'Kubalulekile', // REVIEW
      // REVIEW (native speaker): area link anchor text + base label
      areaLink: (town) => `Uchwepheshe we-IT ${loc(town)}`,
      baseLabel: 'Isizinda',
      approxDistance: (km) => `Cishe ama-${km} km ukusuka ePort Shepstone`,
      callOutHeading: 'Bhuka uchwepheshe',
      ctaBandTitle: 'Udinga uchwepheshe? Singabendawo futhi sikulungele ukusiza.',
      ctaBandText: 'Shayela, thumela i-WhatsApp noma umlayezo, sizokuphendula ngokushesha ngesikhathi nekhotheshini.',
      menu: 'Imenyu',
      close: 'Vala',
    },
    categories: {
      connectivity: 'I-inthanethi nokuxhumana',
      networking: 'Amanethiwekhi ne-Wi-Fi',
      security: 'Ukuphepha',
      support: 'Usizo lwe-IT',
    },
    regions: {
      south: 'INingizimu Ugu nePondoland', // REVIEW
      north: 'Ugu olusenyakatho kuya eXopo', // REVIEW
      inland: 'IHarding, iKokstad neMthatha', // REVIEW
      district: 'Isifunda sonke',
    },
    form: {
      heading: 'Cela ikhotheshini noma ukuvakashelwa',
      intro: 'Sitshele ukuthi udingani nokuthi ukuphi. Sivame ukuphendula emahoreni ambalwa omsebenzi.',
      name: 'Igama lakho',
      phone: 'Inombolo yocingo / i-WhatsApp',
      email: 'I-imeyili (uma uthanda)',
      area: 'Indawo yakho',
      service: 'Insiza oyidingayo',
      message: 'Sitshele ngenkinga noma umsebenzi',
      consent: 'Ngiyavuma ukuthi imininingwane yami ingasetshenziswa ukuphendula lo mbuzo, ngokwenqubomgomo yobumfihlo.',
      submit: 'Thumela isicelo',
      sending: 'Kuyathunyelwa…',
      success: 'Siyabonga! Umlayezo wakho uthunyelwe. Sizoxhumana nawe maduze.',
      error: 'Uxolo, kukhona okungahambanga kahle. Sicela usishayele noma usithumelele i-WhatsApp.',
      selectPlaceholder: 'Sicela ukhethe…',
      other: 'Okunye / angiqinisekile',
      required: 'Kuyadingeka',
      viaWhatsapp: 'Isicelo sakho sizovuleka ku-WhatsApp ukuze usithumele kithi.',
    },
    notFound: {
      title: 'Ikhasi alitholakalanga',
      text: 'Uxolo, asilitholanga lelo khasi. Kungenzeka lisusiwe.',
      back: 'Buyela ekhasini lokuqala',
    },
  },

  home: {
    metaTitle: `Uchwepheshe we-IT ePort Shepstone | Fibre, Wi-Fi ne-CCTV | ${brand}`,
    metaDescription:
      'Ochwepheshe be-IT bendawo ePort Shepstone naseNingizimu Ugu lwe-KZN. I-fibre, ukusetha i-Wi-Fi ne-router, i-VSAT, izintambo zenethiwekhi, i-CCTV nosizo lwe-IT.',
    eyebrow: 'IPort Shepstone · INingizimu Ugu lwe-KZN · Isifunda sase-Ugu',
    h1: 'Ochwepheshe be-IT ePort Shepstone: i-Fibre, i-Wi-Fi, i-CCTV nosizo lweNethiwekhi',
    lead:
      'Ochwepheshe bendawo abathembekile bamakhaya, amabhizinisi namapulazi — kusukela ekushintsheleni ku-fibre nokusetha i-router kuya ku-VSAT, izintambo zenethiwekhi, i-CCTV nosizo uma ungaxhunyiwe.',
    servicesHeading: 'Izinsiza ze-IT nezenethiwekhi eNingizimu Ugu', // REVIEW
    servicesIntro:
      'Konke okuphakathi kwe-inthanethi emgwaqweni wakho namadivayisi asezandleni zakho — kufakwa, kusethwa futhi kusekelwa ngochwepheshe bendawo.',
    // REVIEW (native speaker): hero finder + new home strings
    h1Highlight: 'i-Fibre, i-Wi-Fi, i-CCTV',
    finder: {
      title: 'Thola uchwepheshe eduze kwakho',
      meta: (towns, services) => `Amadolobha angu-${towns} · Izinsiza ezingu-${services}`,
      serviceLabel: 'Udingani?',
      servicePlaceholder: 'Khetha insiza…',
      areaLabel: 'Ukuphi?',
      areaPlaceholder: 'Khetha indawo yakho…',
      submit: 'Thola uchwepheshe',
    },
    trustSubs: {
      base: 'Ochwepheshe bendawo, abatholakala kalula',
      response: 'Ezindaweni eziningi eduze kwasePort Shepstone',
      afterHours: 'Lapho ibhizinisi lakho lingeke lilinde',
      experience: 'Amakhaya, amabhizinisi namapulazi',
    },
    processTitle: 'Kusukela ocingweni lokuqala kuze kulungiswe — ngezinyathelo ezine',
    areasTitle: 'Uchwepheshe wakho we-IT, kusukela eNingizimu Ugu kuya eMthatha', // REVIEW
    allServicesCount: (n) => `Zonke izinsiza ezingu-${n}`,
    faqAside: 'Awuyitholi impendulo yakho? Shayela noma usithumelele i-WhatsApp — sijabule ukukusiza.',
    whyHeading: `Kungani amakhasimende aseNingizimu Ugu ekhetha i-${brand}`,
    why: [
      { title: 'Singabendawo futhi siseduze', text: 'Sisekelwe ePort Shepstone, ngakho sifika kuwe ngokushesha.' },
      { title: 'Amanani acacile', text: 'Sikutshela izindleko ngaphambi kokuqala. Azikho izimanga.' },
      { title: 'Uchwepheshe oyedwa wakho konke', text: 'I-fibre, i-Wi-Fi, izintambo, i-CCTV namakhompyutha — awudingi ukushayela izinkampani ezintathu.' },
      { title: 'Umsebenzi ohlanzekile nohloliwe', text: 'Yonke intambo iyahlolwa, konke kuyabhalwa, futhi sishiya indawo ihlanzekile.' },
      { title: 'Usizo olulula', text: 'Sichaza esikutholile nesikwenzile, ngaphandle kwamagama anzima.' },
      { title: 'Usizo ngemva komsebenzi', text: 'Uma kukhona okungalungile kamuva, siyabuya sikulungise.' },
    ],
    processHeading: 'Kusebenza kanjani',
    process: [
      { title: 'Xhumana nathi', text: 'Shayela, thumela i-WhatsApp noma ugcwalise ifomu nendawo yakho.' },
      { title: 'Ikhotheshini nokubhuka', text: 'Sikutshela izindleko kusengaphambili futhi sibhuke isikhathi esikufanelayo.' },
      { title: 'Senza umsebenzi', text: 'Uchwepheshe uyafaka, asethe noma alungise — futhi ahlole konke.' },
      { title: 'Usizo oluqhubekayo', text: 'Sitholakala ocingweni noma ku-WhatsApp uma udinga usizo kamuva.' },
    ],
    areasHeading: 'Izindawo esizisebenzelayo',
    areasIntro:
      'Kusukela ePort Shepstone sihamba imizila emithathu njalo: ogwini kuya ePort Edward bese kuya ePort St Johns, enyakatho kuya ePark Rynie bese ngaphakathi kuya eXopo nase-Umzimkulu, nangomgwaqo i-N2 ngeHarding neKokstad kuya eMthatha — kanye neKokstad kuya eMatatiele. Siphinde sisebenzele iTheku lonke.', // REVIEW
    faqs: [
      { q: 'Nisebenzela ziphi izindawo?', a: 'Sisekelwe ePort Shepstone futhi sisebenzela yonke iNingizimu Ugu lwe-KZN kusukela ePark Rynie nase-Umzinto kuya ePort Edward, ngaphakathi kuya eHarding, eXopo, e-Umzimkulu, eKokstad naseMatatiele, naseMpumalanga Kapa ngeBizana, iFlagstaff neLusikisiki kuya ePort St Johns, nangomgwaqo i-N2 kuya eMthatha. Siphinde sisebenzele iTheku lonke.' },
      { q: 'Nisebenza namakhaya noma amabhizinisi kuphela?', a: 'Kokubili. Sisiza abanikazi bamakhaya, abanikazi bezindlu zamaholide, amabhizinisi amancane, amapulazi, amalogi, izikole nemitholampilo.' },
      { q: 'Ningafika ngalo lolo suku?', a: 'Ezindaweni eziningi eziseduze nePort Shepstone singafika ngalo lolo suku noma ngosuku olulandelayo. Xhumana nathi ukuze uhlole.' },
      { q: 'Ngiyithola kanjani ikhotheshini?', a: 'Sishayele noma usithumelele i-WhatsApp, noma ugcwalise ifomu nendawo yakho nalokho okudingayo.' },
    ],
  },

  servicesIndex: {
    metaTitle: `Izinsiza ze-IT nezochwepheshe | Port Shepstone | ${brand}`,
    metaDescription:
      'I-fibre, ukuphenya isignali, izintambo zenethiwekhi ne-VSAT, ukufakwa kwe-router ne-Wi-Fi, i-CCTV, i-UPS, ukulungiswa kwamakhompyutha nosizo lwe-IT eNingizimu Ugu.',
    h1: 'Izinsiza ze-IT nezochwepheshe',
    intro: [
      'Kusukela lapho i-inthanethi ifika endaweni yakho kuya kudivayisi yokugcina egumbini elikude kakhulu, siyafaka, sisethe futhi sisekele. Buka izinsiza zethu ngezansi noma uxhumane nathi uma ungaqiniseki ukuthi udingani.',
    ],
  },

  // REVIEW (native speaker)
  helpIndex: {
    metaTitle: `Usizo Lwe-WiFi, I-inthanethi Namakhompyutha | ePort Shepstone | ${brand}`,
    metaDescription:
      'I-WiFi ayisebenzi, i-inthanethi ihamba kancane, i-fibre icimile, i-CCTV ayixhumekile noma i-laptop ihamba kancane? Izixazululo ezisheshayo nochwepheshe bendawo ePort Shepstone naseNingizimu Ugu.',
    h1: 'Usizo lwe-WiFi, i-inthanethi namakhompyutha — izinkinga ezivamile esizilungisayo',
    intro: [
      'Abantu abaningi abaseshi "izinsiza zenethiwekhi" — baseshi lokho okungalungile. Khetha inkinga yakho ngezansi ukuze uthole ukuhlola okusheshayo ongakwenza ngokwakho ngokuphepha.',
      'Uma kusengasebenzi, sishayele noma usithumelele i-WhatsApp. Asizimele, sisebenza nabo bonke abahlinzeki be-inthanethi, futhi siyeza kusukela ePort Shepstone ogwini lonke nangaphakathi.',
    ],
  },
  areasIndex: {
    metaTitle: `Izindawo Esizisebenzelayo | Ochwepheshe be-IT KZN | ${brand}`,
    metaDescription:
      'Ochwepheshe be-IT, fibre, Wi-Fi ne-CCTV ePort Shepstone, eMargate, eHibberdene, eThekwini, eXopo, eKokstad, eMatatiele, eBizana, eLusikisiki, ePort St Johns, eMthatha nasemadolobheni aphakathi.',
    h1: 'Izindawo Esizisebenzelayo: iNingizimu Ugu, iKZN eseningizimu neMpumalanga Kapa', // REVIEW
    intro: [
      'Sisekelwe ePort Shepstone futhi sihamba imizila ejwayelekile ogwini, ngaphakathi eningizimu ye-KZN naseMpumalanga Kapa. Amadolobha akude avakashelwa ngezinsuku zomzila ezihleliwe ukuze izindleko zibe phansi. Khetha indawo yakho ngezansi.', // REVIEW
      'Awuyiboni indawo yakho? Kungenzeka siyayisebenzela. Xhumana nathi.',
    ],
  },

  about: {
    metaTitle: `Ngathi | Ochwepheshe be-IT bendawo ePort Shepstone | ${brand}`,
    metaDescription: `I-${brand} yibhizinisi le-IT nezochwepheshe elisePort Shepstone elisebenzela amakhaya, amabhizinisi namapulazi eNingizimu Ugu.`,
    h1: `Mayelana ne-${brand}`,
    intro: [
      `I-${brand} yibhizinisi lendawo le-IT nezochwepheshe elisePort Shepstone, KwaZulu-Natal. Sisiza amakhaya, amabhizinisi, amapulazi nezinhlangano ukuthi zihlale zixhunyiwe, ziphephile futhi zikhiqiza.`,
    ],
    sections: [
      { heading: 'Esikwenzayo', body: ['Sigxile engxenyeni yobuchwepheshe esebenzayo: ukwenza i-fibre ne-satellite isebenze, ukwakha i-Wi-Fi efinyelela yonke indawo, ukufaka izintambo zenethiwekhi, ukufaka i-CCTV nokulungisa izinkinga ze-IT.'] },
      { heading: 'Indlela esisebenza ngayo', body: ['Sikholelwa emananini acacile, emsebenzini ohlanzekile nasezincazelweni ezicacile. Sihlola konke ngaphambi kokuhamba futhi sihlala sitholakala ngemva kwalokho.'] },
      { heading: 'Esibasizayo', body: ['Abanikazi bamakhaya nezindlu zamaholide, amabhizinisi amancane nezitolo, izindlu zezivakashi namalogi, amapulazi, izikole, imitholampilo nezinhlangano zomphakathi.'] },
    ],
  },

  contact: {
    metaTitle: `Xhumana Nathi | Uchwepheshe we-IT ePort Shepstone | ${brand}`,
    metaDescription: `Xhumana ne-${brand} nge-fibre, i-Wi-Fi, i-CCTV, izintambo nosizo lwe-IT ePort Shepstone naseNingizimu Ugu. Shayela, i-WhatsApp noma umlayezo.`,
    h1: 'Xhumana Nathi',
    intro: [
      'Indlela esheshayo yokufinyelela kithi ngocingo noma nge-WhatsApp. Ungasebenzisa nefomu elingezansi — sitshele indawo yakho nalokho okudingayo.',
    ],
  },

  faq: {
    metaTitle: `Imibuzo Evame Ukubuzwa | IT, Fibre, Wi-Fi ne-CCTV | ${brand}`,
    metaDescription: 'Izimpendulo zemibuzo evamile mayelana ne-fibre, i-Wi-Fi, i-VSAT, i-CCTV, imali yokuza nosizo lwe-IT eNingizimu Ugu lwe-KZN.',
    h1: 'Imibuzo Evame Ukubuzwa',
    intro: ['Awuyitholi impendulo yakho? Sishayele noma usithumelele i-WhatsApp.'],
    groups: [
      {
        heading: 'Ukubhuka namanani',
        faqs: [
          { q: 'Niyayikhokhisa imali yokuza?', a: 'Imali yokuza incike ebangeni ukusuka ePort Shepstone nesikhathi sosuku. Sihlale sikutshela intengo kusengaphambili.' },
          { q: 'Ninikeza amakhotheshini mahhala?', a: 'Yebo, emisebenzini eminingi singakunika ikhotheshini ngencazelo nezithombe. Imisebenzi emikhulu ingadinga ukuvakashelwa kuqala.' },
          { q: 'Nemukela ziphi izindlela zokukhokha?', a: 'I-EFT namakhadi. Cela uma udinga ikhotheshini noma i-invoyisi esemthethweni.' },
          { q: 'Niyasebenza ngemva kwamahora noma ngezimpelasonto?', a: 'Sisebenza ngoMgqibelo ekuseni futhi singahlela umsebenzi ngemva kwamahora emabhizinisini nasezimweni eziphuthumayo.' },
        ],
      },
      {
        heading: 'I-inthanethi ne-Wi-Fi',
        faqs: [
          { q: 'I-ISP yami ithi ulayini uphilile, kodwa i-inthanethi ihamba kancane. Ningasiza?', a: 'Yebo. Izinkinga eziningi ze-"inthanethi ehamba kancane" zisendlini — indawo ye-router, ukuphazamiseka kwe-Wi-Fi, izintambo noma amadivayisi.' },
          { q: 'Ningangisiza ngikhethe umhlinzeki we-fibre noma we-LTE?', a: 'Singakweluleka ngokusebenza kahle endaweni yakho, futhi sisethe noma yimuphi umhlinzeki owukhethayo.' },
          { q: 'I-inthanethi yami izosebenza ngesikhathi se-load-shedding?', a: 'I-fibre ivame ukusebenza; udinga ugesi wokulondoloza we-router nebhokisi le-fibre. Sifaka ama-UPS amancane.' },
        ],
      },
      {
        heading: 'I-CCTV nokuphepha',
        faqs: [
          { q: 'Ningasetha ukubuka efonini kumakhamera ami akhona?', a: 'Ngokuvamile, yebo. Singasetha isiqopha ne-router ukuze ubuke ukude ngokuphepha.' },
          { q: 'Niyawafaka amakhamera emapulazini?', a: 'Yebo, kuhlanganise izintambo ezinde, izixhumanisi ezingenantambo nogesi welanga noma i-UPS.' },
        ],
      },
    ],
  },

  privacy: {
    metaTitle: `Inqubomgomo Yobumfihlo | ${brand}`,
    metaDescription: `Indlela i-${brand} eqoqa, esebenzisa futhi evikela ngayo imininingwane yakho ngokomthetho we-POPIA.`,
    h1: 'Inqubomgomo Yobumfihlo',
    intro: [`Le nqubomgomo ichaza ukuthi i-${brand} iqoqa futhi isebenzisa kanjani imininingwane yomuntu siqu, ngokoMthetho Wokuvikelwa Kolwazi Lomuntu Siqu (POPIA).`, 'Kubuyekezwe okokugcina: 9 Disemba 2026.'],
    sections: [
      { heading: 'Esikuqoqayo', body: ['Uma uxhumana nathi siqoqa imininingwane osinika yona — njengegama lakho, inombolo yocingo, i-imeyili, indawo nencazelo yalokho okudingayo.'] },
      { heading: 'Indlela esiyisebenzisa ngayo', body: ['Sisebenzisa imininingwane yakho kuphela ukuphendula umbuzo wakho, ukunikeza amakhotheshini nezinsiza, nokuthumela ama-invoyisi. Asiyidayisi imininingwane yakho.'] },
      { heading: 'Ukwabelana', body: ['Sabelana ngemininingwane kuphela nabahlinzeki besevisi esibasebenzisayo ukuqhuba ibhizinisi lethu (isibonelo, umhlinzeki we-imeyili noma wefomu, kanye neGoogle yokuhlaziywa kwewebhusayithi — bheka ngezansi), futhi kuphela uma kudingeka.'] },
      { heading: 'Amalungelo akho', body: ['Ungacela ukubona, ukulungisa noma ukususa imininingwane esinayo ngawe ngokuxhumana nathi.'] },
      // REVIEW (native speaker): analytics section
      {
        heading: 'Ukuhlaziywa kwewebhusayithi nama-cookie',
        body: [
          'Sisebenzisa i-Google Analytics, elayishwa nge-Google Tag Manager, ukuze siqonde ukuthi abantu bayithola kanjani futhi bayisebenzisa kanjani le webhusayithi ukuze siyithuthukise. Zombili ziyizinsiza ezinikezwa yiGoogle.',
          'I-Google Analytics iqoqa imininingwane efana namakhasi owavakashelayo, ukuthi ufike kanjani esayithini (isibonelo, ngokusesha ku-Google), uhlobo lwedivayisi yakho, isiphequluli nendawo ocishe ukuyo (idolobha noma isifunda), nokuthi uhlala isikhathi esingakanani. Siphinde sirekhode uma othile ecindezela izinkinobho zethu zocingo noma ze-WhatsApp noma esebenzisa ukusesha okuthi "Thola uchwepheshe", kuhlanganise insiza nendawo ekhethiwe — kodwa hhayi lokho osibhalela kona.',
          'Le mininingwane isetshenziswa iyinqwaba (isibonelo, "bangaki abantu abavakashele ikhasi losizo lwe-WiFi kule nyanga"). Asiyisebenzisi ukukuhlonza, futhi asilithumeli igama lakho, inombolo yocingo noma imilayezo ku-Google Analytics. I-Google Analytics ayigcini amakheli e-IP aphelele.',
          'I-Google Analytics isebenzisa ama-cookie — amafayela amancane agcinwa esipheqululini sakho (afana no-_ga no-_ga_*) — ukuze ibone ukuvakasha okuphindayo. IGoogle ingase icubungule le datha kumaseva angaphandle kweNingizimu Afrika, ngaphansi kwemigomo yayo yobumfihlo (policies.google.com/privacy).',
          'Ungavimba noma ususe ama-cookie ezilungiselelweni zesiphequluli sakho, uphequlule ngewindi elingasese, noma ufake i-add-on yeGoogle yokuphuma (tools.google.com/dlpage/gaoptout). Iwebhusayithi isebenza kahle ngaphandle kwama-cookie okuhlaziya.',
        ],
      },
    ],
  },

  areaTemplates: {
    metaTitle: (town) => `Uchwepheshe we-IT ${loc(town)} | Fibre, Wi-Fi ne-CCTV | ${brand}`,
    metaDescription: (town, province) =>
      `Ochwepheshe be-IT nenethiwekhi ${loc(town)}, ${province === 'Eastern Cape' ? 'eMpumalanga Kapa' : 'KZN'}. I-fibre, ukusetha i-Wi-Fi ne-router, i-VSAT, izintambo, i-CCTV nosizo lwe-IT. Shayela noma i-WhatsApp.`,
    h1: (town) => `Izinsiza zochwepheshe be-IT neNethiwekhi ${loc(town)}`,
    faqs: (town, km) => [
      {
        q: `Niyeza yini ${loc(town)}?`,
        a: km && km > 120
          ? `Yebo. ${subj(town)} icishe ibe ngama-${km} km ukusuka ePort Shepstone futhi isemzileni wethu ojwayelekile. Ukuvakasha kuhlelwa ngezinsuku zomzila ukuze izindleko zohambo zibe phansi — sikutshela usuku nemali yokuza kusengaphambili.` // REVIEW
          : km
          ? `Yebo. ${subj(town)} icishe ibe ngama-${km} km ukusuka ePort Shepstone futhi iyingxenye yendawo esiyisebenzelayo njalo. Sikutshela imali yokuza kusengaphambili.`
          : `Yebo. ${subj(town)} iyingxenye yendawo yethu eyinhloko, ngakho singafika ngokushesha.`,
      },
      {
        q: `Yiziphi izinsiza ze-IT eninikeza ${loc(town)}?`,
        a: `${loc(town).replace(/^e/, "E")} sinikeza ukushintshela ku-fibre, ukuphenya isignali, izintambo zenethiwekhi ne-VSAT, ukufakwa kwe-router ne-Wi-Fi, i-CCTV, i-UPS, ukulungiswa kwamakhompyutha nosizo lwe-IT endaweni nolokude.`,
      },
      {
        q: `Ngimbhuka kanjani uchwepheshe ${loc(town)}?`,
        a: `Sishayele noma usithumelele i-WhatsApp, noma usebenzise ifomu bese ukhetha ${subj(town)} njengendawo yakho.`,
      },
    ],
  },

  services: SERVICES_ZU,
  help: HELP_ZU,
  technician: TECHNICIAN_ZU,
  // Terms stay in English (the binding version); the isiZulu page shows them with this notice.
  terms: {
    ...TERMS_EN,
    metaTitle: `Imigomo Nemibandela | ${brand}`,
    h1: 'Imigomo Nemibandela', // REVIEW
    notice: 'Le migomo itholakala ngesiNgisi kuphela. Uma unemibuzo, sicela uxhumane nathi ngaphambi kokwamukela ikhotheshini.', // REVIEW
  },
  areas: AREAS_ZU,
};
