import { ServiceCopy, ServiceSlug } from '../types';

/**
 * isiZulu service copy.
 * REVIEW: Drafted for launch — have a native isiZulu speaker review before going live.
 * Technical terms (Wi-Fi, router, fibre, CCTV, LTE) are kept as commonly used locally.
 */
export const SERVICES_ZU: Record<ServiceSlug, ServiceCopy> = {
  'fibre-installation-cutovers': {
    name: 'Ukufakwa kwe-Fibre nokushintsha (Cutovers)',
    summary: 'Uthuthela ku-fibre noma ushintsha i-ISP? Sikwenzela ukushintsha, ukusetha i-router ne-Wi-Fi ngokushesha.',
    metaTitle: 'Ukufakwa kwe-Fibre ePort Shepstone | Fibre Cutovers KZN',
    metaDescription: 'Ochwepheshe be-fibre ePort Shepstone naseNingizimu Ugu. Sisetha i-router, sishintsha i-ISP, sifaka izintambo ne-Wi-Fi. Bhuka namuhla.',
    h1: 'Ukufakwa kwe-Fibre nokushintsha ePort Shepstone naseNingizimu Ugu',
    intro: [
      'Ulayini wakho we-fibre usuxhunyiwe odongeni — kodwa umsebenzi uphela uma wonke amagumbi, amadivayisi namakhamera esesebenza. Sinakekela konke okuphakathi kwebhokisi le-fibre (ONT) namadivayisi akho: ukushintsha usuka ku-ADSL, LTE noma enye i-ISP, ukufaka nokusetha i-router, izintambo zangaphakathi ne-Wi-Fi endlini yonke.',
      'Sisebenza namakhaya, izindlu zamaholide namabhizinisi kusukela ePort Shepstone kuya eMargate, eHibberdene nasezindaweni zangaphakathi, futhi sihlela umsebenzi ukuze ungahlali isikhathi eside ungaxhunyiwe.',
    ],
    features: [
      { title: 'Ukushintsha i-ISP nolayini', text: 'Ukusuka ku-ADSL, LTE noma enye i-ISP ye-fibre. Sihlola ulayini nesivinini ngaphambi kokuhamba.' },
      { title: 'Ukuxhuma i-ONT ne-router', text: 'I-router ixhunywa futhi isethwe ngokwe-ISP yakho, ne-Wi-Fi enegama nephasiwedi evikelekile.' },
      { title: 'Ukususa iphoyinti le-fibre', text: 'Sifaka izintambo ezinhle ukusuka ku-ONT ziye lapho inethiwekhi yakho idingeka khona.' },
      { title: 'Ukudlulisela ucingo lwasendlini ku-VoIP', text: 'Usizo lokuhambisa inombolo yocingo lwakho ku-VoIP nge-fibre.' },
      { title: 'Amabhizinisi', text: 'Ukushintsha okuhleliwe ngemva kwamahora omsebenzi — kuhlanganise amaphrinta, imishini ye-POS namakhamera.' },
      { title: 'Ukuhlola isivinini', text: 'Sihlola isivinini ngentambo nange-Wi-Fi uma siqeda, ukuze wazi ukuthi uthola lokho okukhokhelayo.' },
    ],
    idealFor: [
      'Amakhaya asuka ku-ADSL noma ku-LTE eya ku-fibre',
      'Abashintsha i-ISP ye-fibre futhi badinga i-router isethwe kabusha',
      'Amahhovisi angakwazi ukuhlala isikhathi eside engaxhunyiwe',
      'Abanikazi bezindlu zamaholide abangekho ekhaya',
    ],
    faqs: [
      { q: 'Yini i-fibre cutover?', a: 'Ukushintsha usuka oxhumanweni lwakho oludala (ADSL, LTE noma enye i-ISP) uye ku-fibre entsha. Kubandakanya ukuxhuma nokusetha i-router, ukudlulisa amadivayisi nokuhlola.' },
      { q: 'Niyawufaka yini ulayini we-fibre uze endlini yami?', a: 'I-fibre efika endaweni yakho ifakwa inkampani yenethiwekhi ye-fibre emgwaqweni wakho. Thina siqala ebhokisini le-fibre (ONT) ngaphakathi — i-router, izintambo, i-Wi-Fi namadivayisi.' },
      { q: 'Ningayisetha i-router esenginayo?', a: 'Yebo, uma isekela i-fibre nezilungiselelo ze-ISP yakho. Uma ingakwazi, sizokweluleka nge-router efanele.' },
      { q: 'Kuthatha isikhathi esingakanani?', a: 'Ekhaya kuvame ukuthatha ihora elilodwa kuya kwamabili. Amabhizinisi ahlelwa kusengaphambili.' },
    ],
  },

  'signal-investigations': {
    name: 'Ukuphenya iSignali',
    summary: 'I-Wi-Fi iyanqamuka, i-LTE ibuthakathaka noma i-satellite ayizinzile? Sithola imbangela yangempela siyilungise.',
    metaTitle: 'Ukuphenya iSignali ye-Wi-Fi ePort Shepstone | Lungisa iSignali',
    metaDescription: 'I-Wi-Fi ebuthakathaka, i-LTE enqamukayo noma isignali ye-VSAT engalungile eNingizimu Ugu? Siyahlola, sithole inkinga, siyilungise. Bhuka manje.',
    h1: 'Ukuphenya iSignali ye-Wi-Fi, LTE ne-Satellite',
    intro: [
      'I-inthanethi ehamba kancane ivame ukusolwa ku-ISP kanti imbangela isendlini: i-router endaweni engafanele, izindonga eziwugqinsi, ukuphazamiseka okuvela komakhelwane, intambo eyonakele, isitsha se-satellite esingaqondile noma i-router ye-LTE endaweni engenasignali.',
      'Sisebenzisa amathuluzi okuhlola afanele ukukala i-Wi-Fi, amandla esignali yeselula nekhwalithi kalayini, bese sikunika umphumela ocacile nesixazululo.',
    ],
    features: [
      { title: 'Ukuhlola ukufinyelela kwe-Wi-Fi', text: 'Sikala isignali egumbini ngalinye nangaphandle, sithole izindawo ezingenasignali.' },
      { title: 'Ukuhlola isignali ye-LTE / 5G', text: 'Sikala isignali evela emibhoshongweni eseduze sithole indawo engcono kakhulu, noma sincome i-antenna yangaphandle.' },
      { title: 'Isignali ye-VSAT nokuqondisa isitsha', text: 'Ukuqondisa isitsha, ukuhlola izintambo nezixhumi, nokukala ikhwalithi yesignali.' },
      { title: 'Ukuthola amaphutha ezintambo', text: 'Sihlola izintambo zenethiwekhi ne-coax ukuthi azinakho yini ukwephuka noma umonakalo wamanzi namagundane.' },
      { title: 'Ukuphazamiseka', text: 'Sithola amadivayisi noma amanethiwekhi omakhelwane aphazamisa i-Wi-Fi yakho bese sisetha kabusha.' },
      { title: 'Umbiko obhaliwe', text: 'Isifinyezo esilula salokho esikutholile nentengo yokulungisa, ngaphambi kokuthi kuqale umsebenzi.' },
    ],
    idealFor: [
      'Amakhaya lapho i-Wi-Fi ingafiki emakamelweni, engadini noma echibini',
      'Izindawo zasemaphandleni nasemagqumeni ezinesignali ebuthakathaka',
      'Amabhizinisi anemishini yamakhadi ehlala inqamuka',
      'Noma ubani i-ISP yakhe ethi "ulayini uphilile" kodwa i-inthanethi ayisebenzi',
    ],
    faqs: [
      { q: 'Kungani i-Wi-Fi yami ihlala inqamuka?', a: 'Izimbangela ezivamile ibanga noma izindonga phakathi kwe-router nedivayisi, ukuphazamiseka okuvela komakhelwane, i-router endala, noma intambo enephutha. Ukuphenya isignali kukutshela ukuthi iyiphi.' },
      { q: 'Ningayithuthukisa isignali ye-LTE ebuthakathaka?', a: 'Kaningi, yebo. Ukususa i-router noma ukufaka i-antenna yangaphandle ebheke embhoshongweni oseduze kwenza umehluko omkhulu.' },
      { q: 'Ngikhokhela ukulungisa ngalo lolo suku?', a: 'Siqala ngokukunika imiphumela nekhotheshini. Izinto ezilula zingalungiswa ngalo lolo suku uma uvuma.' },
    ],
  },

  'network-cabling': {
    name: 'Izintambo zeNethiwekhi ne-VSAT',
    summary: 'Izintambo ze-Cat6 ezinhle nezihloliwe, amaphoyinti edatha nezintambo ze-VSAT emakhaya, emahhovisi nasemapulazini.',
    metaTitle: 'Izintambo zeNethiwekhi ePort Shepstone | Cat6 ne-VSAT',
    metaDescription: 'Ukufakwa kwezintambo zenethiwekhi eNingizimu Ugu lwe-KZN: amaphoyinti e-Cat6, ama-patch panel, izintambo zangaphandle ne-coax ye-VSAT. Thola ikhotheshini mahhala.',
    h1: 'Izintambo zeNethiwekhi nezintambo ze-VSAT',
    intro: [
      'I-Wi-Fi ilula, kodwa intambo isengukuxhumana okuthembeke kakhulu kuma-TV, amadeski, ama-access point, amakhamera namaseva. Sifaka izintambo ezinhle, ezixhunywe kahle nezihloliwe — kusukela ephoyintini elilodwa kuya ehhovisi lonke.',
      'Siphinde sifake izintambo ze-coax zezinhlelo ze-satellite (VSAT), kuhlanganise nezintambo zangaphandle ezimelana nelanga emapulazini nasemalogini.',
    ],
    features: [
      { title: 'Amaphoyinti edatha e-Cat6', text: 'Amabhokisi asodongeni afakwa ngokwezinga, ukuze iphoyinti ngalinye linikeze isivinini esigcwele.' },
      { title: 'Ama-patch panel namakhabethe', text: 'Amarakhi nama-patch panel ukuze inethiwekhi yakho ihleleke futhi kube lula ukuyinakekela.' },
      { title: 'Izintambo zangaphandle', text: 'Izintambo ezivikelekile eziya ezakhiweni ezingaphandle, emasangweni nasemakhamera.' },
      { title: 'I-coax ye-VSAT', text: 'I-coax esuka esitsheni iye kumodemu, ixhunywe kahle futhi ivikelwe emanzini.' },
      { title: 'Ukuhlola nokubhala amalebula', text: 'Intambo ngayinye iyahlolwa futhi ibhalwe ilebula nhlangothi zombili.' },
      { title: 'Umsebenzi ohlanzekile', text: 'Ama-trunking nama-conduit abukeka kahle futhi avikela izintambo.' },
    ],
    idealFor: [
      'Amahhovisi nezitolo ezisungulwayo noma ezikhulayo',
      'Amakhaya afuna ukuxhuma ama-TV namadeski ngentambo',
      'Amapulazi namalogi axhuma izakhiwo ezahlukene',
      'Ukufakwa kwe-CCTV okudinga izintambo ezithembekile',
    ],
    faqs: [
      { q: 'Ingabe i-Cat6 ingcono kune-Wi-Fi?', a: 'Kumadivayisi angahambi, yebo. Intambo inikeza ukuxhumana okushesha nokuzinzile, futhi ishiyela i-Wi-Fi amafoni nama-laptop.' },
      { q: 'Ningafaka intambo eya endlini engaphandle?', a: 'Yebo. Kuya ngebanga, sisebenzisa i-Cat6 yangaphandle ku-conduit, noma isixhumanisi esingenantambo lapho ukumba kungenzeki.' },
      { q: 'Yini izintambo ze-VSAT?', a: 'Izinhlelo ze-VSAT zisebenzisa intambo ye-coax phakathi kwesitsha nemodemu. I-coax engalungile ivame ukubangela izinkinga zesignali.' },
    ],
  },

  'vsat-satellite-internet': {
    name: 'Ukufakwa kwe-VSAT ne-Inthanethi ye-Satellite',
    summary: 'I-inthanethi ethembekile lapho i-fibre ne-LTE kungafiki khona — ukufaka isitsha, ukusiqondisa, izintambo ne-Wi-Fi.',
    metaTitle: 'I-VSAT ne-Inthanethi ye-Satellite | Port Shepstone nasemaphandleni',
    metaDescription: 'Ukufakwa kwe-VSAT ne-inthanethi ye-satellite emapulazini, emalogini nasemakhaya asemaphandleni ase-Ugu. Ukuqondisa isitsha ne-Wi-Fi. Xhumana nathi.',
    h1: 'Ukufakwa kwe-VSAT ne-Inthanethi ye-Satellite emaphandleni ase-KZN',
    intro: [
      'Akuzona zonke izindawo eNingizimu Ugu noma ezindaweni zangaphakathi zase-Ugu ezine-fibre noma umbhoshongo oqinile weselula. I-inthanethi ye-satellite (VSAT) ivame ukuba ukuphela kwendlela ethembekile emapulazini, emalogini, ezikoleni, emitholampilo nasemakhaya asemaphandleni.',
      'Sifaka, siqondise futhi sinakekele izinhlelo ze-satellite ngokuphelele: ukubopha isitsha ngokuqinile, izintambo ezivikelekile, ukusetha imodemu ne-router, nokwandisa i-Wi-Fi.',
    ],
    features: [
      { title: 'Ukuhlola indawo', text: 'Sihlola ukubona isathelayithi, izindawo zokubopha, izindlela zezintambo nogesi.' },
      { title: 'Ukufaka nokuqondisa isitsha', text: 'Ukubopha okuqinile odongeni, ophahleni noma esigxotsheni nokuqondisa ngokunembile.' },
      { title: 'Izintambo nokuvikela esimweni sezulu', text: 'Izintambo ezinezixhumi ezivalwe kahle ukuvimbela amanzi.' },
      { title: 'I-router nokwandisa i-Wi-Fi', text: 'Ukuxhuma imodemu ne-router efanele nama-access point ukuze indawo yonke ifinyelelwe.' },
      { title: 'Ukuqondisa kabusha nokulungisa', text: 'Isitsha siphushwe umoya noma isignali yehlile? Siyahlola siqondise kabusha.' },
      { title: 'Ugesi wokulondoloza', text: 'I-UPS ukuze i-inthanethi ihlale isebenza ngesikhathi sokucinywa kukagesi.' },
    ],
    idealFor: [
      'Amapulazi nemisebenzi yezolimo engaphakathi kwePort Shepstone',
      'Amalogi nezindlu zezivakashi ase-Oribi Gorge nasePaddock',
      'Izikole, imitholampilo nezikhungo zomphakathi zasemaphandleni',
      'Amakhaya angenayo i-fibre ne-LTE ethembekile',
    ],
    faqs: [
      { q: 'Ingabe i-satellite ilungele ama-video call?', a: 'Izinsiza zesimanje ze-satellite ziyakwazi ukuphequlula, ukubuka amavidiyo nama-video call. I-VSAT endala inokubambezeleka okukhulu; sizokuchazela ukuthi yini engcono endaweni yakho.' },
      { q: 'Niyayinikeza insiza ye-satellite uqobo?', a: 'Sigxile ekufakeni, ekuqondiseni, ezintambo nakwinethiwekhi. Singakweluleka ngabahlinzeki abafanele endaweni yakho.' },
      { q: 'Kwenzekani uma umoya uqinile usinyakazisa isitsha?', a: 'Sisebenzisa izibopho eziqinile, kodwa uma kudingeka singaqondisa kabusha isitsha.' },
    ],
  },

  'router-wifi-installation': {
    name: 'Ukufakwa kwe-Router, i-Wi-Fi nama-Extender',
    summary: 'Ama-router, i-mesh Wi-Fi, ama-access point nama-extender ukuze i-Wi-Fi ifinyelele yonke indawo — endlini, engadini nasehhovisi.',
    metaTitle: 'Ukufakwa kwe-Router ne-Wi-Fi Extender ePort Shepstone',
    metaDescription: 'Ukufakwa kwe-router, i-mesh Wi-Fi, ama-access point nama-Wi-Fi extender eNingizimu Ugu. I-Wi-Fi eqinile kuwo wonke amagumbi. Shayela noma usithumelele i-WhatsApp.',
    h1: 'Ukufakwa kwe-Router, i-Mesh Wi-Fi nama-Wi-Fi Extender',
    intro: [
      'Amakhaya amaningi namahhovisi amancane anikezwa i-router eyodwa ye-ISP ekhoneni — futhi isignali iyaphela ngaphambi kokufika emakamelweni okulala noma ngaphandle. Sakha i-Wi-Fi efinyelela yonke indawo yakho.',
      'Kuya ngendawo, sisebenzisa ama-router asezingeni, izinhlelo ze-mesh, ama-access point axhunywe ngentambo noma ama-extender abekwe kahle, ngegama lenethiwekhi elilodwa.',
    ],
    features: [
      { title: 'Ukufakwa kwe-router', text: 'Ama-router amasha noma athuthukisiwe afakwa, asethwe futhi avikelwe.' },
      { title: 'Izinhlelo ze-mesh Wi-Fi', text: 'I-mesh yendlu yonke — ilungele izindlu ezinezitezi nezindlu ezinde.' },
      { title: 'Ama-access point anentambo', text: 'Ama-access point asophahleni noma odongeni emahhovisi nasezindlini zezivakashi.' },
      { title: 'Ama-Wi-Fi extender', text: 'Ama-extender abekwe futhi asethwe kahle lapho kudingeka isixazululo esishibhile.' },
      { title: 'I-Wi-Fi yangaphandle', text: 'Ama-access point angangeni manzi echibini, engadini nasezindlini zamaholide.' },
      { title: 'I-Wi-Fi yezivakashi', text: 'Inethiwekhi ehlukile yezivakashi, ehlukaniswe namadivayisi akho.' },
    ],
    idealFor: [
      'Izindlu ezinkulu nezinezitezi ezimbili',
      'Izindlu zezivakashi, ama-B&B nezindlu zokuqasha zamaholide',
      'Amahhovisi amancane nezitolo ezinamadivayisi amaningi',
      'Noma ubani i-extender yakhe "esebenza ngezinye izikhathi"',
    ],
    faqs: [
      { q: 'I-mesh noma i-extender — yikuphi engikudingayo?', a: 'Ama-extender ayisixazululo esishibhile segumbi elilodwa. I-mesh noma ama-access point anentambo angcono endlini yonke namadivayisi amaningi.' },
      { q: 'Ningasebenzisa i-router ye-ISP yami?', a: 'Yebo. Sivame ukugcina i-router ye-ISP bese sengeza i-mesh noma ama-access point.' },
      { q: 'Ngizothola igama elilodwa le-Wi-Fi endlini yonke?', a: 'Yebo, nge-mesh noma ama-access point aphathwayo uthola igama elilodwa, futhi amadivayisi ashintshela ngokuzenzakalelayo kwesiqine kakhulu.' },
    ],
  },

  'router-configuration': {
    name: 'Ukusetha i-Router nokuvikeleka kweNethiwekhi',
    summary: 'Ukusetha i-router ngokuphephile, amaphasiwedi e-Wi-Fi, i-port forwarding, ukulawula kwabazali nokubuka amakhamera ukude.',
    metaTitle: 'Ukusetha i-Router ePort Shepstone | Wi-Fi ne-Port Forwarding',
    metaDescription: 'Ukusetha i-router eNingizimu Ugu: i-Wi-Fi evikelekile, izilungiselelo ze-ISP, i-port forwarding ye-CCTV, ukulawula kwabazali ne-Wi-Fi yezivakashi.',
    h1: 'Ukusetha i-Router nokuvikeleka kweNethiwekhi',
    intro: [
      'I-router esanda kuphuma ebhokisini — noma esenephasiwedi ye-ISP yokuqala — ihamba kancane futhi ayiphephile. Sisetha ama-router ngendlela efanele yokuxhumana kwakho nezidingo zakho.',
      'Kusukela ekushintsheni igama nephasiwedi ye-Wi-Fi kuya ku-port forwarding ye-CCTV noma ukulawula kwabazali, sikwenza kahle futhi sikubhalele izilungiselelo.',
    ],
    features: [
      { title: 'Izilungiselelo ze-ISP', text: 'I-PPPoE, i-VLAN ne-DHCP kubahlinzeki be-fibre, LTE ne-satellite.' },
      { title: 'Ukuvikeleka kwe-Wi-Fi', text: 'Amaphasiwedi aqinile, i-WPA2/WPA3 nokushintsha ama-login okuqala.' },
      { title: 'I-port forwarding nokufinyelela ukude', text: 'Ukubuka i-CCTV ukude ngokuphepha — akusekho "uhlelo luthi i-offline".' },
      { title: 'Ukulawula kwabazali', text: 'Ukuhlunga okuqukethwe, amashejuli nemikhawulo yamadivayisi ezingane.' },
      { title: 'I-Wi-Fi yezivakashi nama-VLAN', text: 'Amanethiwekhi ahlukile ezivakashi, amakhamera, i-POS noma abasebenzi.' },
      { title: 'Ukubuyekeza i-firmware', text: 'I-firmware entsha nezilungiselelo ezigciniwe ukuze kube lula ukubuyisela.' },
    ],
    idealFor: [
      'Ama-router amasha noma ukushintsha i-ISP',
      'Izinhlelo ze-CCTV ezingabukeki ukude',
      'Imindeni efuna ukulawula kwabazali',
      'Amabhizinisi ahlukanisa amanethiwekhi ezivakashi nawabasebenzi',
    ],
    faqs: [
      { q: 'Ningayisetha i-router yami ukude?', a: 'Kaningi, yebo — uma ukwazi ukungena ku-inthanethi, singaxhuma ngokuphephile. Uma kungenjalo, siyeza kuwe.' },
      { q: 'Kungani ngingakwazi ukubuka amakhamera ami efonini?', a: 'Ngokuvamile kungenxa yokuthi ukufinyelela ukude noma i-port forwarding akusethiwe, noma i-ISP yakho isebenzisa i-CGNAT. Siyahlola bese siyisetha kahle.' },
      { q: 'Kuphephile ukugcina iphasiwedi yokuqala ye-router?', a: 'Cha. Amaphasiwedi okuqala aziwa ngumphakathi. Ukuwashintsha kungenye yezinto zokuqala esizenzayo.' },
    ],
  },

  'cctv-installation': {
    name: 'Ukufakwa kwamaKhamera e-CCTV',
    summary: 'Amakhamera e-IP ne-HD, ama-NVR nokubuka efonini — afakwe, asethwe futhi asekelwe ngabantu bendawo.',
    metaTitle: 'Ukufakwa kwe-CCTV ePort Shepstone | Amakhamera Okuphepha',
    metaDescription: 'Ukufakwa kwamakhamera e-CCTV ePort Shepstone, eMargate nasezindaweni eziseduze. Amakhamera e-IP, ama-NVR, ukubona ebusuku nokubuka efonini. Ikhotheshini mahhala.',
    h1: 'Ukufakwa kwamaKhamera e-CCTV ePort Shepstone naseNingizimu Ugu',
    intro: [
      'I-CCTV enhle ingaphezu kwamakhamera asodongeni. Ukubekwa kwawo, izintambo, ukurekhoda, ukubona ebusuku nokubuka ukude okuthembekile yikho okwenza izithombe zibe wusizo uma uzidinga.',
      'Sihlela futhi sifake izinhlelo ze-CCTV emakhaya, ezindlini zamaholide, ezitolo, emahhovisi nasemapulazini, bese sisetha konke ukuze ukwazi ukubuka efonini yakho.',
    ],
    features: [
      { title: 'Ukuhlola indawo', text: 'Sihamba nawe endaweni ukuhlela izindawo zamakhamera, iminyango, imigwaqo nemingcele.' },
      { title: 'Amakhamera e-IP ne-HD', text: 'Amakhamera asezingeni anokubona ebusuku nokumelana nesimo sezulu.' },
      { title: 'Ukurekhoda nge-NVR / DVR', text: 'Iziqopha ezinesikhala esanele sokugcina izithombe isikhathi osidingayo.' },
      { title: 'Ukubuka efonini', text: 'Ukusetha uhlelo nenethiwekhi ukuze ubuke bukhoma noma okurekhodiwe noma kuphi.' },
      { title: 'Ugesi nokulondoloza', text: 'Izintambo ze-PoE ne-UPS ukuze amakhamera aqhubeke erekhoda ngesikhathi sokucinywa kukagesi.' },
      { title: 'Ukuthuthukisa nokulungisa', text: 'Ukulungisa izinhlelo ezikhona: amakhamera angasebenzi, ama-hard drive onakele namaphasiwedi alahlekile.' },
    ],
    idealFor: [
      'Amakhaya nezindlu zamaholide ezivame ukungabi nabantu',
      'Izitolo, amahhovisi nezindlu zokugcina impahla',
      'Amapulazi anemingcele emikhulu',
      'Ama-body corporate nezakhiwo ezihlanganyelwe',
    ],
    faqs: [
      { q: 'Amakhamera ami azosebenza ngesikhathi sokucinywa kukagesi?', a: 'Yebo, uma uhlelo luxhunywe ku-UPS noma kugesi wokulondoloza.' },
      { q: 'Ngingawabuka amakhamera efonini yami?', a: 'Yebo. Wonke uhlelo esilufakayo lusethelwa ukubuka efonini, nge-login yakho evikelekile.' },
      { q: 'Ningalungisa uhlelo lwe-CCTV olufakwe ngomunye umuntu?', a: 'Yebo. Sivame ukulungisa nokuthuthukisa izinhlelo ezikhona.' },
      { q: 'Ngizoba nezinsuku ezingaki zokurekhodiwe?', a: 'Kuya ngenani lamakhamera, ikhwalithi nobukhulu be-hard drive — ngokuvamile amasonto amabili kuya kwamane.' },
    ],
  },

  'onsite-offline-support': {
    name: 'Usizo lwe-IT Endaweni Yakho (Offline Support)',
    summary: 'I-inthanethi ayisebenzi? Idivayisi inenkinga? Uchwepheshe uza kuwe — ekhaya, ehhovisi noma epulazini.',
    metaTitle: 'Usizo lwe-IT Endaweni ePort Shepstone | Uchwepheshe Uza Kuwe',
    metaDescription: 'I-inthanethi ayisebenzi noma inkinga ye-IT ongakwazi ukuyixazulula ukude? Ochwepheshe bethu beza kuwe ePort Shepstone naseNingizimu Ugu. Shayela manje.',
    h1: 'Usizo lwe-IT Endaweni Yakho nalapho Ungaxhunyiwe',
    intro: [
      'Ezinye izinkinga azikwazi ukulungiswa ocingweni — ikakhulukazi uma inkinga ukuthi awuxhunyiwe ku-inthanethi. Ochwepheshe bethu beza ekhaya, ehhovisi, esitolo noma epulazini lakho ukuthola nokulungisa izinkinga.',
      'Sisiza ngakho konke kusukela ku-"inthanethi ayisebenzi" nezinkinga zephrinta kuya ekusetheni amadivayisi amasha nokusiza labo abangajwayele ubuchwepheshe.',
    ],
    features: [
      { title: 'Uma i-inthanethi ingasebenzi', text: 'Sithola ukuthi ulayini, i-router, izintambo noma idivayisi, bese sikubuyisela ku-inthanethi.' },
      { title: 'Ukusetha amadivayisi', text: 'Ama-PC amasha, ama-laptop, ama-smart TV, amaphrinta namafoni.' },
      { title: 'Amaphrinta nama-scanner', text: 'Amaphrinta enethiwekhi afakwa futhi ahlanganyelwe.' },
      { title: 'Usizo lwasekhaya', text: 'Usizo olunesineke, olungenamagama anzima, kwabadala nanoma ubani ofuna izinto zisebenze.' },
      { title: 'Amabhizinisi amancane', text: 'Ukuvakasha uma kudingeka emahhovisi nasezitolo ezingenaye umuntu we-IT.' },
      { title: 'Ukulandelela', text: 'Uma kukhona esingakuqeda ukude kamuva, sikusetha ngaphambi kokuhamba.' },
    ],
    idealFor: [
      'Noma ubani i-inthanethi yakhe engasebenzi',
      'Abadala nabasekhaya abathanda umuntu ozayo',
      'Amabhizinisi amancane angenaye umuntu we-IT',
      'Izindlu zamaholide ezilungiselelwa izivakashi',
    ],
    faqs: [
      { q: 'Kusho ukuthini "offline support"?', a: 'Kusho usizo olungadingi ukuthi uxhunywe ku-inthanethi — uchwepheshe uza kuwe. Kulungile uma i-inthanethi yakho ingasebenzi.' },
      { q: 'Niyayikhokhisa imali yokuza (call-out fee)?', a: 'Imali yokuza incike ebangeni ukusuka ePort Shepstone nesikhathi sosuku. Sihlale sikutshela intengo ngaphambi kokuhamba.' },
      { q: 'Ninikeza usizo ngemva kwamahora omsebenzi?', a: 'Yebo, ezimweni eziphuthumayo — ikakhulukazi emabhizinisini. Xhumana nathi.' },
    ],
  },

  'lte-5g-antenna-installation': {
    name: 'Ukufakwa kwe-Router ne-Antenna ye-LTE / 5G',
    summary: 'Ama-antenna angaphandle e-LTE/5G nokusetha i-router ukuze i-inthanethi yeselula ishesha futhi izinze.',
    metaTitle: 'Ukufakwa kwe-Antenna ye-LTE ne-5G eNingizimu Ugu KZN',
    metaDescription: 'Thuthukisa i-LTE ne-5G ebuthakathaka nge-antenna yangaphandle nokusetha i-router ePort Shepstone, eHibberdene, ePort Edward nasemaphandleni ase-Ugu.',
    h1: 'Ukufakwa kwe-Router ye-LTE / 5G ne-Antenna Yangaphandle',
    intro: [
      'Lapho i-fibre ingakafiki khona, i-LTE ne-5G iyona ndlela elandelayo engcono — kodwa ama-router angaphakathi avame ukuhluleka ngenxa yezindonga, amagquma nebanga ukusuka embhoshongweni.',
      'Sihlola isignali endaweni yakho, bese sifaka i-antenna yangaphandle, iqondiswe kahle futhi ixhunywe ku-router yakho.',
    ],
    features: [
      { title: 'Ukuhlola imibhoshongo nesignali', text: 'Sithola ukuthi yimiphi imibhoshongo esebenza endaweni yakho nalapho isignali iqine khona.' },
      { title: 'Ama-antenna angaphandle', text: 'Ama-antenna aqondile noma ama-omni afakwa ophahleni, odongeni noma esigxotsheni.' },
      { title: 'Amayunithi e-LTE angaphandle', text: 'Ama-router angaphandle lapho izintambo ezinde zingalahlekelwa isignali.' },
      { title: 'Ukusetha i-router', text: 'I-APN, ukukhetha ama-band nokusetha i-Wi-Fi ukuze i-SIM yakho isebenze kahle.' },
      { title: 'I-LTE njengesilondolozi', text: 'I-LTE ishintshela ngokuzenzakalelayo uma i-fibre ingasebenzi.' },
    ],
    idealFor: [
      'Izindawo ezingenayo i-fibre emgwaqweni',
      'Amakhaya asemagqumeni nasezigodini',
      'Amabhizinisi adinga ukuxhumana okulondolozayo',
      'Amakhaya asemaphandleni',
    ],
    faqs: [
      { q: 'Ingabe i-antenna yangaphandle izosiza ngempela?', a: 'Ezindaweni eziningi ezinesignali ebuthakathaka, yebo. Ukuphakamisa i-antenna nokuyiqondisa embhoshongweni ofanele kwenza umehluko omkhulu.' },
      { q: 'Ingabe i-LTE ingaba isilondolozi se-fibre yami?', a: 'Yebo. Singasetha i-router ishintshele ku-LTE ngokuzenzakalelayo uma i-fibre iphazamiseka.' },
    ],
  },

  'power-backup-ups': {
    name: 'I-UPS Yokulondoloza Ugesi (Load-shedding)',
    summary: 'Gcina i-Wi-Fi, i-fibre, amakhamera nama-alamu esebenza ngesikhathi sokucinywa kukagesi nge-UPS efanele.',
    metaTitle: 'I-UPS ye-Router ne-Load-shedding ePort Shepstone',
    metaDescription: 'Hlala uxhunyiwe ngesikhathi se-load-shedding. I-UPS ye-router, i-fibre ONT, i-CCTV nezinto zenethiwekhi eNingizimu Ugu lwe-KZN.',
    h1: 'I-UPS Yokulondoloza ye-Wi-Fi, i-Fibre ne-CCTV',
    intro: [
      'Amanethiwekhi e-fibre avame ukuqhubeka esebenza ngesikhathi se-load-shedding — kodwa i-router yakho, i-ONT namakhamera kuyacima uma ugesi ucima. I-UPS encane efanele ikugcina uxhunyiwe amahora.',
      'Sikala futhi sifake ugesi wokulondoloza wezinto zakho zenethiwekhi, kusukela kuma-mini-UPS e-router kuya kuma-UPS amakhulu emahhovisi.',
    ],
    features: [
      { title: 'I-mini-UPS ye-router ne-ONT', text: 'Amayunithi amancane agcina i-fibre ne-Wi-Fi isebenza amahora ambalwa.' },
      { title: 'Ukulondoloza i-CCTV', text: 'Ugesi wamakhamera, ama-NVR nama-switch ukuze ukurekhoda kuqhubeke.' },
      { title: 'I-UPS yehhovisi', text: 'Ama-UPS amaseva, ama-switch nama-PC abalulekile.' },
      { title: 'Ukukala isikhathi', text: 'Sibala izidingo zakho ukuze uthenge usayizi ofanele.' },
      { title: 'Ukushintsha amabhethri', text: 'Ukuhlola nokushintsha amabhethri e-UPS asekhathele.' },
    ],
    idealFor: [
      'Abasebenza ekhaya abangafuni ukunqamuka',
      'Amakhaya ane-CCTV nama-alamu',
      'Izitolo ezinemishini yamakhadi',
      'Amahhovisi anamaseva',
    ],
    faqs: [
      { q: 'I-mini-UPS izogcina i-Wi-Fi yami isebenza isikhathi esingakanani?', a: 'Ngokuvamile amahora amane kuya kwayisishiyagalombili ku-ONT ne-router, kuya ngezinto nobukhulu bebhethri.' },
      { q: 'Ingabe i-fibre iyasebenza ngesikhathi se-load-shedding?', a: 'Kaningi, yebo — inethiwekhi ye-fibre inogesi wayo wokulondoloza. Udinga nje ugesi ku-ONT ne-router yakho.' },
    ],
  },

  'computer-laptop-repairs': {
    name: 'Ukulungiswa kwamaKhompyutha nama-Laptop',
    summary: 'Ama-PC ahamba kancane, amagciwane, izikrini eziphukile, ukuthuthukisa nokubuyisa idatha.',
    metaTitle: 'Ukulungiswa kwamaKhompyutha nama-Laptop ePort Shepstone',
    metaDescription: 'Ukulungiswa kwamakhompyutha nama-laptop ePort Shepstone: ukususa amagciwane, ukuthuthukisa nge-SSD ne-RAM, ukufaka kabusha i-Windows, izikrini namabhethri.',
    h1: 'Ukulungiswa kwamaKhompyutha nama-Laptop',
    intro: [
      'Ikhompyutha ehamba kancane noma ephukile ichitha isikhathi nemali. Sihlola futhi silungise ama-desktop nama-laptop, ngekhotheshini ecacile ngaphambi kokuqala umsebenzi.',
      'Amakhompyutha amaningi ahamba kancane angathuthukiswa nge-SSD ne-RAM esikhundleni sokuthenga elisha — sizokutshela ngokwethembeka ukuthi yini engcono.',
    ],
    features: [
      { title: 'Ukusheshisa nokuthuthukisa', text: 'I-SSD ne-RAM ezenza imishini emidala izwakale intsha.' },
      { title: 'Ukususa amagciwane', text: 'Ukuhlanza amagciwane nokufaka isivikelo.' },
      { title: 'Ukufaka kabusha i-Windows', text: 'Ukufaka okusha namafayela akho nezinhlelo ziyadluliselwa.' },
      { title: 'Ukulungisa izingxenye', text: 'Izikrini, amakhibhodi, amabhethri namachweba okushaja.' },
      { title: 'Ukubuyisa idatha', text: 'Ukubuyisa amafayela kuma-drive onakele lapho kungenzeka.' },
      { title: 'Ukusetha i-PC entsha', text: 'Ukusetha nokudlulisa idatha usuka emshinini wakho omdala.' },
    ],
    idealFor: ['Abasebenzisi basekhaya nabafundi', 'Amabhizinisi amancane', 'Noma ubani onekhompyutha ehamba kancane'],
    faqs: [
      { q: 'Kufanelekile ukuthuthukisa i-laptop yami endala?', a: 'Kaningi, yebo. I-SSD ingenye yezindlela ezingabizi kakhulu. Sizokweluleka ngokwethembeka.' },
      { q: 'Ningawabuyisa amafayela ami?', a: 'Ezimweni eziningi. Yeka ukusebenzisa idivayisi bese uxhumana nathi ngokushesha.' },
    ],
  },

  'remote-it-support': {
    name: 'Usizo lwe-IT Ukude (Remote Support)',
    summary: 'Usizo olusheshayo ngokuxhumana okuvikelekile — izinkinga zesofthiwe, i-imeyili nezilungiselelo.',
    metaTitle: 'Usizo lwe-IT Ukude | Usizo lwe-IT eNingizimu Ugu KZN',
    metaDescription: 'Usizo lwe-IT olusheshayo noluvikelekile ukude oluvela kochwepheshe baseNingizimu Ugu. I-imeyili, isofthiwe, amaphrinta nezilungiselelo ze-router.',
    h1: 'Usizo lwe-IT Ukude',
    intro: [
      'Uma uxhunyiwe ku-inthanethi, izinkinga eziningi zingaxazululwa ngemizuzu ngaphandle kokuvakasha. Ngemvume yakho, uchwepheshe wethu uxhuma ngokuphephile kukhompyutha yakho alungise inkinga ubuka.',
      'Usizo lokude lulungele izinkinga zesofthiwe, ukusetha i-imeyili, amaphrinta nezilungiselelo ze-router — futhi lutholakala kumakhasimende noma kuphi.',
    ],
    features: [
      { title: 'Ukuxhumana okuvikelekile', text: 'Ukuxhumana okubethelwe okuvumayo futhi ongakuqeda noma nini.' },
      { title: 'Isofthiwe ne-imeyili', text: 'I-Outlook, i-Gmail, i-Microsoft 365 nezinhlelo zansuku zonke.' },
      { title: 'Amaphrinta nama-driver', text: 'Ukufaka ama-driver nokwenza amaphrinta asebenze futhi.' },
      { title: 'Izinguquko ze-router ne-Wi-Fi', text: 'Ukushintsha amaphasiwedi nezilungiselelo ngaphandle kokuvakasha.' },
      { title: 'Ukuqeqesha okusheshayo', text: 'Sikukhombisa ukuthi ungakwenza kanjani ngenkathi silungisa.' },
    ],
    idealFor: ['Abasekhaya abanemibuzo yesofthiwe', 'Amabhizinisi afuna usizo olusheshayo', 'Abanikazi bezindlu zamaholide abahlala kwenye indawo'],
    faqs: [
      { q: 'Ingabe usizo lokude luphephile?', a: 'Yebo. Sixhuma kuphela ngemvume yakho, ubona konke esikwenzayo, futhi ungakuqeda noma nini.' },
      { q: 'Kuthiwani uma usizo lokude lungakwazi ukukulungisa?', a: 'Sizobhuka ukuvakasha futhi ukhokhela kuphela umsebenzi owenziwe.' },
    ],
  },

  'business-it-support': {
    name: 'Usizo lwe-IT Lwamabhizinisi Amancane',
    summary: 'Amanethiwekhi, i-Wi-Fi, i-CCTV, i-imeyili, ukulondoloza idatha namadivayisi emahhovisi nasezitolo zaseNingizimu Ugu.',
    metaTitle: 'Usizo lwe-IT Lwamabhizinisi ePort Shepstone',
    metaDescription: 'Usizo lwe-IT lwamabhizinisi amancane ePort Shepstone, eShelly Beach naseMargate: amanethiwekhi, i-Wi-Fi, i-imeyili, ukulondoloza idatha ne-CCTV.',
    h1: 'Usizo lwe-IT Lwamabhizinisi Amancane eNingizimu Ugu',
    intro: [
      'Amabhizinisi amaningi aseNingizimu Ugu mancane kakhulu ukuba nomuntu we-IT osebenza isikhathi esigcwele, kodwa ancike kakhulu kubuchwepheshe. Sisebenza njengomnyango wakho we-IT — sitholakala uma usidinga.',
      'Sinakekela amanethiwekhi, i-Wi-Fi, i-imeyili, amadivayisi, ukulondoloza idatha, i-CCTV nokuxhumana emahhovisi, ezitolo, emahhovisi ezempilo, ezindlini zezivakashi nasezikoleni.',
    ],
    features: [
      { title: 'Amanethiwekhi ehhovisi', text: 'Izintambo, ama-switch, i-Wi-Fi nokuhlukanisa amanethiwekhi ezivakashi nawebhizinisi.' },
      { title: 'I-imeyili ne-Microsoft 365 / Google Workspace', text: 'I-imeyili yochwepheshe ku-domain yakho.' },
      { title: 'Ukulondoloza idatha', text: 'Ukulondoloza okuzenzakalelayo endaweni nasefwini.' },
      { title: 'Ukuphatha amadivayisi', text: 'Ukusetha nokunakekela ama-PC, ama-laptop, amaphrinta ne-POS.' },
      { title: 'Ukuxhumana nesilondolozi', text: 'I-fibre ne-LTE yokulondoloza ukuze imishini yamakhadi ihlale ixhunyiwe.' },
      { title: 'Izinhlelo zokusekela', text: 'Izinhlelo zanyanga zonke ezinezindleko ezaziwayo.' },
    ],
    idealFor: ['Amahhovisi nezindawo zochwepheshe', 'Izitolo nezindawo zokudlela', 'Izindlu zezivakashi namalogi', 'Izikole nama-NGO'],
    faqs: [
      { q: 'Ninazo izinkontileka zanyanga zonke?', a: 'Yebo. Sinezinhlelo zanyanga zonke nokukhokha ngokwesidingo. Xhumana nathi.' },
      { q: 'Ningasiza nge-POPIA nokuvikeleka kwedatha?', a: 'Singafaka izisekelo zobuchwepheshe — ukulondoloza idatha, ukulawula ukufinyelela, amaphasiwedi aqinile namanethiwekhi avikelekile.' },
    ],
  },

  'email-backup-cloud': {
    name: 'Ukusetha i-Imeyili, Ukulondoloza neFu (Cloud)',
    summary: 'I-imeyili yochwepheshe ku-domain yakho, i-Microsoft 365 / Google Workspace nokulondoloza okuzenzakalelayo.',
    metaTitle: 'I-Imeyili Yebhizinisi Nokulondoloza | Microsoft 365 KZN',
    metaDescription: 'I-imeyili yebhizinisi ku-domain yakho, ukusetha i-Microsoft 365 ne-Google Workspace, ukudlulisa nokulondoloza okuzenzakalelayo eNingizimu Ugu.',
    h1: 'Ukusetha i-Imeyili, Ukulondoloza Idatha neFu',
    intro: [
      'Ukulahlekelwa i-imeyili noma amafayela kungenye yezinkinga ze-IT ezicindezela kakhulu — futhi engavimbeka. Sisetha i-imeyili yochwepheshe nokulondoloza okuthembekile.',
      'Sisingatha ukusetha okusha nokudlulisa usuka ku-hosting endala noma kuma-akhawunti omuntu siqu.',
    ],
    features: [
      { title: 'I-imeyili ye-domain', text: 'wena@ibhizinisilakho.co.za, isethwe kumafoni nakumakhompyutha.' },
      { title: 'I-Microsoft 365 ne-Google Workspace', text: 'Iseluleko samalayisense, ukusetha nokudlulisa.' },
      { title: 'Ukudlulisa i-imeyili', text: 'Ukuhambisa amabhokisi e-imeyili amadala ngaphandle kokulahlekelwa imilayezo.' },
      { title: 'Ukulondoloza okuzenzakalelayo', text: 'Ukulondoloza endaweni nasefwini kuma-PC nama-laptop.' },
      { title: 'Ukuhlela ukubuyisa izithombe namafayela', text: 'Siqinisekisa ukuthi izithombe zomndeni namafayela ebhizinisi agcinwe ezindaweni ezingaphezu kweyodwa.' },
    ],
    idealFor: ['Amabhizinisi asasebenzisa i-Gmail/Outlook yomuntu siqu', 'Noma ubani ongenalo ilondolozo', 'Amahhovisi ashiya i-hosting endala ye-imeyili'],
    faqs: [
      { q: 'Ningayidlulisela i-imeyili yami endala ku-Microsoft 365?', a: 'Yebo. Sidlulisa amabhokisi e-imeyili, oxhumana nabo namakhalenda, bese sisetha amadivayisi akho.' },
      { q: 'Iyiphi indlela engcono yokulondoloza?', a: 'Landela umthetho we-3-2-1: amakhophi amathathu edatha yakho, ezinhlotsheni ezimbili zesitoreji, elilodwa lingekho endaweni (isibonelo efwini).' },
    ],
  },
};
