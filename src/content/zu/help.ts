import { HelpCopy, HelpSlug } from '../types';

/**
 * REVIEW (native speaker): isiZulu drafts of the everyday-problem help pages.
 * Technical words people actually use (WiFi, router, fibre, LTE, CCTV) are kept in English.
 */
export const HELP_ZU: Record<HelpSlug, HelpCopy> = {
  'wifi-not-working': {
    name: 'I-WiFi ayisebenzi',
    summary: 'Uxhumene kodwa ayikho i-inthanethi, i-WiFi iyanqamuka noma izibani ze-router zibukeka zingalungile? Qala lapha.',
    metaTitle: 'I-WiFi Ayisebenzi? Usizo Lwe-WiFi ePort Shepstone',
    metaDescription:
      'I-WiFi ayisebenzi noma iyanqamuka? Zama lokhu kuhlola okusheshayo, noma uthole uchwepheshe wendawo ozolungisa i-WiFi ne-router yakho ePort Shepstone naseNingizimu Ugu.',
    h1: 'I-WiFi ayisebenzi? Usizo lwe-WiFi lwendawo ePort Shepstone naseNingizimu Ugu',
    intro: [
      'Ifoni yakho ithi "connected, no internet", i-WiFi iyaqhubeka inqamuka, noma ivele yanyamalala. Kwenzeka kuwo wonke umuntu, futhi ngokuvamile kungalungiswa ngokushesha.',
      'Zama ukuhlola okungezansi kuqala. Uma i-WiFi yakho isengasebenzi, ochwepheshe bethu bangeza bazoyilungisa, noma ngabe usebenzisa iTelkom/Openserve, iVodacom, i-MTN, iRain, i-Afrihost noma omunye umhlinzeki, nge-fibre, i-LTE noma i-satellite.',
    ],
    checks: [
      { title: 'Qala kabusha i-router kahle', text: 'Cisha i-router (nebhokisi le-fibre uma unalo) odongeni, ulinde imizuzwana engama-30 bese uyavula futhi. Yinike imizuzu emi-3 kuya kwemi-5 ukuze iqale ngokuphelele.' },
      { title: 'Bheka izibani', text: 'Isibani esibomvu noma esicwazimulayo esithi "Internet", "PON" noma "LOS" ngokuvamile sisho ukuthi inkinga isentanjeni, hhayi ku-WiFi yakho. Bhala phansi ukuthi yisiphi isibani — kuyasisiza.' },
      { title: 'Zama enye idivayisi', text: 'Uma ifoni eyodwa noma i-laptop ingenayo i-inthanethi kodwa ezinye zisebenza, inkinga ikuleyo divayisi. Khohlwa inethiwekhi ye-WiFi kuyo bese uxhuma kabusha.' },
      { title: 'Bheka idatha noma i-akhawunti yakho', text: 'Ku-LTE noma kumaphakheji akhokhelwa kuqala, bheka ukuthi usenayo idatha. Abanye abahlinzeki bayayinqamula insizakalo uma i-akhawunti isalele.' },
      { title: 'Xhuma ngentambo', text: 'Uma i-laptop isebenza ngentambo yenethiwekhi kodwa hhayi nge-WiFi, inkinga yi-WiFi ye-router. Uma kungasebenzi kokubili, inkinga wuxhumano.' },
    ],
    whenToCall: [
      'I-router iyaqhubeka iziqalisa kabusha noma izibani azizinzi',
      'Umhlinzeki wakho uthi intambo ilungile kodwa i-WiFi isanqamuka',
      'Amakamelo athile noma amadivayisi athile kuphela alahlekelwa yi-WiFi',
      'Ushintshe i-router noma umhlinzeki futhi akukho okusaxhumeka',
      'Uyidinga isebenza namuhla ngenxa yomsebenzi, isikole noma ibhizinisi lakho',
    ],
    howWeFix: [
      'Sihlola intambo, i-router ne-WiFi ngokwehlukana, ukuze silungise imbangela yangempela esikhundleni sokuqagela. Lokho kungase kusho ukulungisa kabusha noma ukushintsha i-router, ukuyisusa, ukushintsha iziteshi ze-WiFi, noma ukwengeza i-mesh noma i-access point.',
      'Uma iphutha lisohlangothini lomhlinzeki wakho, sikutshela kahle ukuthi yini okufanele uyibike ukuze bayilungise ngokushesha.',
    ],
    faqs: [
      { q: 'Kungani ifoni yami ithi "connected, no internet"?', a: 'Ifoni yakho ixhumene ne-router, kodwa i-router ayinayo i-inthanethi. Qala kabusha i-router nebhokisi le-fibre. Uma isibani se-inthanethi sihlala sibomvu noma sicimile, inkinga yintambo noma i-akhawunti, hhayi i-WiFi yakho.' },
      { q: 'Ningayilungisa i-WiFi yanoma yimuphi umhlinzeki?', a: 'Yebo. Asizimele, ngakho sisebenza neTelkom/Openserve, iVodacom, i-MTN, iRain, i-Afrihost nanoma yimuphi omunye umhlinzeki we-fibre, i-LTE noma i-satellite.' },
      { q: 'Niyeza yini ekhaya?', a: 'Yebo. Siyeza kusukela ePort Shepstone ogwini lonke nangaphakathi. Izinkinga eziningi ze-router zingalungiswa nangokukude uma i-inthanethi isebenza.' },
      { q: 'Kubiza malini ukulungisa i-WiFi?', a: 'Kuya ngembangela. Sikutshela imali yokuza kusengaphambili, futhi sikunikeza intengo yanoma yiziphi izingxenye (njenge-router entsha) ngaphambi kokuzifaka.' },
    ],
    whatsapp: 'Sawubona, i-WiFi yami ayisebenzi. Ningangisiza? Indawo yami: ',
  },

  'slow-internet': {
    name: 'I-inthanethi ehamba kancane',
    summary: 'Ukhokhela i-inthanethi esheshayo kodwa amavidiyo ayama-ma futhi amakhasi ahamba kancane? Thola ukuthi ijubane liyaphi.',
    metaTitle: 'I-inthanethi Ehamba Kancane? Kulungise ePort Shepstone',
    metaDescription:
      'I-inthanethi ihamba kancane, amavidiyo ayama noma ijubane le-WiFi lingaphansi kakhulu kwalokho okukhokhelayo? Ukuhlola okusheshayo nochwepheshe bendawo ePort Shepstone naseNingizimu Ugu.',
    h1: 'I-inthanethi noma i-WiFi ehamba kancane? Thola ijubane olikhokhelayo',
    intro: [
      'I-inthanethi ehamba kancane ingenye yezinkinga esizibona kakhulu. Ngokuvamile intambo ilungile futhi ijubane lilahleka ngaphakathi endlini: i-router endala, isiteshi se-WiFi esiminyene, amadivayisi amaningi kakhulu, noma i-WiFi ezama ukudlula ezindongeni eziwugqinsi.',
      'Sebenzisa ukuhlola okungezansi ukuze uthole inkinga. Uma isahamba kancane, singahlola zonke izingxenye zoxhumano lwakho silungise indawo ebuthakathaka.',
    ],
    checks: [
      { title: 'Hlola ijubane eduze kwe-router', text: 'Sebenzisa i-speedtest.net noma i-fast.com eduze kwe-router, bese kuba sekamelweni lapho ihamba kancane khona. Ukwehla okukhulu phakathi kwakho kubonisa ukuthi inkinga yi-WiFi, hhayi intambo.' },
      { title: 'Hlola ngentambo', text: 'Uma i-laptop exhumeke ngentambo ithola ijubane eliphelele kodwa i-WiFi ingalitholi, i-WiFi ye-router iyinkinga.' },
      { title: 'Bala amadivayisi', text: 'Ama-TV abukisa amavidiyo, amafoni enza i-backup nokulanda imidlalo konke kwabelana ngoxhumano olufanayo. Misa ukulanda okukhulu bese uhlola futhi.' },
      { title: 'Qala kabusha i-router', text: 'Ama-router ayahamba kancane emva kwamasonto engaqalwanga kabusha. Yicishe odongeni imizuzwana engama-30.' },
      { title: 'Bheka iphakheji yakho', text: 'Qinisekisa ukuthi ijubane lephakheji yakho (isb. 25 noma 50 Mbps) liyafana nalokho okulindele, nokuthi idatha ye-LTE ayinciphisiwe emva kokufinyelela umkhawulo.' },
    ],
    whenToCall: [
      'Ijubane lihamba kancane ngisho eduze kwe-router noma ngentambo',
      'Ijubane lilungile ekamelweni elilodwa kodwa libi kwezinye izindawo',
      'Ihamba kancane njalo kusihlwa noma uma wonke umuntu esekhaya',
      'I-router yakho ineminyaka engaphezu kwemi-4–5 noma yileyo yamahhala yomhlinzeki',
      'Ijubane le-LTE libi futhi usola ukuthi isiginali ibuthaka',
    ],
    howWeFix: [
      'Sikala ijubane entanjeni, ku-router nasekamelweni ngalinye, bese silungisa indawo ebuthakathaka. Lokho kungaba yi-router engcono, uhlelo lwe-mesh WiFi, intambo yenethiwekhi eya ku-TV noma ehhovisi, noma ukusa i-router endaweni emaphakathi.',
      'Ku-LTE, sihlola isiginali futhi singafaka i-antenna yangaphandle; ku-fibre, sihlola intambo nezilungiselelo ze-router futhi sikutshele uma umhlinzeki wakho kudingeka alungise okuthile.',
    ],
    faqs: [
      { q: 'Kungani i-inthanethi yami ihamba kancane ebusuku?', a: 'Abantu abaningi ekhaya lakho (nasendaweni yakho) basebenzisa i-inthanethi kusihlwa. Uma ijubane ngentambo lilungile kodwa i-WiFi ihamba kancane, i-router yakho iyahlupheka ngamadivayisi amaningi; uma kokubili kuhamba kancane, kungaba ngumhlinzeki noma, ku-LTE, umbhoshongo omatasa.' },
      { q: 'Ingabe i-router entsha izokwenza i-inthanethi yami isheshe?', a: 'Ngokuvamile, yebo — uma i-router yakho yamanje indala noma iyileyo eyisisekelo yamahhala. I-router yesimanje noma i-mesh ngeke yenze intambo isheshe ngaphezu kwephakheji yakho, kodwa iletha lelo jubane kumadivayisi akho.' },
      { q: 'Yikuphi okusheshayo, i-fibre noma i-LTE?', a: 'I-fibre ngokuvamile isheshayo futhi izinzile kakhulu. Lapho i-fibre ingatholakali khona, i-antenna ye-LTE efakwe kahle ingenza umehluko omkhulu.' },
    ],
    whatsapp: 'Sawubona, i-inthanethi yami ihamba kancane kakhulu. Ningangisiza? Indawo yami: ',
  },

  'weak-wifi-signal': {
    name: 'I-WiFi ayifiki kuwo wonke amakamelo',
    summary: 'I-WiFi ilungile egumbini lokuphumula kodwa ibuthaka emakamelweni okulala, engadini noma endlini engemuva? Lungisa izindawo ezingenayo.',
    metaTitle: 'I-WiFi Ebuthaka? Ama-Extender ne-Mesh Afakwa ePort Shepstone',
    metaDescription:
      'I-WiFi ayifiki ekamelweni lokulala, engadini noma endlini encane? Sifaka ama-WiFi extender, ama-booster, i-mesh WiFi nama-access point ePort Shepstone naseNingizimu Ugu.',
    h1: 'I-WiFi ayifiki kuwo wonke amakamelo? Ama-extender, i-mesh nama-booster afakwa kahle',
    intro: [
      'I-router eyodwa ekhoneni lendlu ayivamile ukufinyelela yonke indawo — ikakhulukazi ezindlini ezinezitezi ezimbili, ezindlini ezinde, ezindlini ezinezindonga eziwugqinsi, noma ezakhiweni ezinendlu encane, indawo yechibi noma ihhovisi ngaphandle.',
      'Ama-WiFi booster ashibhile avame ukwenza izinto zibe zimbi kakhulu. Sithola ukuthi isiginali yehla kuphi bese sifaka isixazululo esifanele: i-mesh WiFi, i-access point enentambo ebuyela ku-router, noma uxhumano lwangaphandle oluya kwesinye isakhiwo.',
    ],
    checks: [
      { title: 'Susa i-router', text: 'Yikhiphe emakhabetheni, phansi naseduze kwe-TV, ithangi lezinhlanzi noma i-microwave. Indawo ephakeme nemaphakathi yenza umehluko omkhulu.' },
      { title: 'Sebenzisa inethiwekhi ye-5 GHz eduze', text: 'Uma i-router yakho ibonisa amanethiwekhi amabili, i-5 GHz isheshayo eduze; i-2.4 GHz ifinyelela kude kodwa ihamba kancane.' },
      { title: 'Bheka indawo ye-booster', text: 'I-WiFi extender kufanele ibekwe lapho isiginali isenhle khona — maphakathi, hhayi ekamelweni elingenayo isiginali.' },
      { title: 'Qala kabusha konke', text: 'Qala kabusha i-router nanoma yimaphi ama-extender. Ama-extender amadala avame ukulahlekelwa wuxhumano futhi adinga ukusethwa futhi.' },
    ],
    whenToCall: [
      'Udinga i-WiFi esakhiweni esingaphandle, endlini encane, endaweni yokusebenzela noma engadini',
      'I-extender yakho iyaqhubeka inqamuka noma yenza konke kuhambe kancane',
      'Unendlu enezitezi ezimbili noma enkulu',
      'Amakhamera akho e-CCTV noma i-smart TV iyaqhubeka ilahlekelwa yi-WiFi',
    ],
    howWeFix: [
      'Senza ukuhlola okusheshayo kwe-WiFi endaweni yakho, bese sifaka i-mesh WiFi noma ama-access point lapho edingeka khona ngempela. Lapho kungenzeka, sidonsa intambo yenethiwekhi iye endaweni ekude, okunikeza ijubane eliphelele esikhundleni sesiginali ephindaphindwayo ebuthaka.',
      'Ezakhiweni ezihlukene sisebenzisa uxhumano lwangaphandle noma izintambo ezigqitshwe phansi. Konke kusethwa ngegama elilodwa lenethiwekhi, ngakho ifoni yakho izishintshela ngokwayo njengoba uhamba.',
    ],
    faqs: [
      { q: 'Ingabe i-mesh WiFi ingcono kune-WiFi extender?', a: 'Ngokuvamile, yebo. Izinhlelo ze-mesh zisebenza ndawonye njengenethiwekhi eyodwa futhi zidlulisela ifoni yakho kahle. Ama-extender ayisisekelo anciphisa ijubane ngesigamu futhi avame ukwenza igama lenethiwekhi lesibili.' },
      { q: 'Ningayiletha i-WiFi endlini yami encane noma endaweni yokusebenzela?', a: 'Yebo — ngentambo yenethiwekhi, i-access point yangaphandle, noma uxhumano olungenantambo phakathi kwezakhiwo.' },
      { q: 'Ngidinga ukuthenga imishini emisha?', a: 'Hhayi njalo. Kwesinye isikhathi ukususa i-router nokulungisa izilungiselelo kwanele. Uma kudingeka imishini, sikunikeza intengo ngaphambi kokuyifaka.' },
    ],
    whatsapp: 'Sawubona, i-WiFi yami ayifiki kuwo wonke amakamelo. Ningangisiza? Indawo yami: ',
  },

  'fibre-not-working': {
    name: 'I-fibre ayisebenzi',
    summary: 'Isibani esibomvu se-LOS, i-router ye-fibre ayixhumekile noma isanda kufakwa futhi akukho okusebenzayo? Nakhu okufanele ukwenze.',
    metaTitle: 'I-Fibre Ayisebenzi? Usizo Lwe-Router Ye-Fibre ePort Shepstone',
    metaDescription:
      'I-fibre ayisebenzi, isibani esibomvu se-LOS noma i-fibre entsha ayixhumeki? Ukuhlola okusheshayo nochwepheshe bendawo be-router ye-fibre ePort Shepstone naseNingizimu Ugu.',
    h1: 'I-fibre ayisebenzi? Usizo ngama-router e-fibre noxhumano',
    intro: [
      'Ku-fibre kunamabhokisi amabili: ibhokisi le-fibre odongeni (i-ONT, efakwa yinethiwekhi) ne-router yakho. Ukwazi ukuthi yikuphi okunenkinga kukutshela ukuthi ubani ongakulungisa.',
      'Sebenzisa ukuhlola okungezansi. Uma kuyi-router, i-WiFi noma izintambo ngaphakathi endlini yakho, singeza sikulungise. Uma kuyintambo, sikusiza ukubika iphutha elifanele kumhlinzeki wakho.',
    ],
    checks: [
      { title: 'Bheka ibhokisi le-fibre (i-ONT)', text: 'Isibani esibomvu esithi "LOS" noma "Alarm" sisho ukuthi ayikho isiginali entanjeni ye-fibre — lelo yiphutha lentambo lomhlinzeki wakho. Ungayikhiphi noma uyigobe intambo encane ye-fibre.' },
      { title: 'Bheka intambo eya ku-router', text: 'Intambo yenethiwekhi esuka ebhokisini le-fibre kufanele ingene embotsheni ye-WAN / Internet ye-router. Qinisekisa ukuthi zombili izinhloko zingene kahle.' },
      { title: 'Qala kabusha womabili amabhokisi', text: 'Cisha ibhokisi le-fibre ne-router, ulinde imizuzwana engama-30, uvule ibhokisi le-fibre kuqala, bese kuba yi-router.' },
      { title: 'Hlola nomhlinzeki wakho', text: 'Bheka izaziso zokuphazamiseka endaweni yakho noma ku-app yomhlinzeki wakho, futhi uqinisekise ukuthi i-akhawunti iyasebenza.' },
    ],
    whenToCall: [
      'Ibhokisi le-fibre liluhlaza kodwa i-router ayinayo i-inthanethi',
      'Ushintshe umhlinzeki futhi i-router ayixhumeki',
      'Ibhokisi le-fibre lise-garaji futhi udinga i-router kwenye indawo',
      'I-fibre yakho entsha ifakiwe kodwa akukho okusebenzayo endlini okwamanje',
    ],
    howWeFix: [
      'Sisetha futhi silungiselele i-router yomhlinzeki wakho (izilungiselelo ze-PPPoE, i-VLAN noma i-DHCP), sihlole i-WiFi futhi sidonse intambo ehlelekile esuka ebhokisini le-fibre iye lapho uyidinga khona i-router.',
      'Uma inkinga isentanjeni ngokwayo, siyiqinisekisa ngokuhlola futhi sikutshele kahle ukuthi yini okufanele uyibike ukuze umhlinzeki wakho athumele ithimba elifanele.',
    ],
    faqs: [
      { q: 'Isibani esibomvu se-LOS sisho ukuthini?', a: 'I-LOS isho "ukulahlekelwa yisiginali" entanjeni ye-fibre. Yiphutha lentambo okumele umhlinzeki wakho we-fibre alilungise. Libike kubo nenombolo yakho ye-akhawunti.' },
      { q: 'Ngingasebenzisa i-router yami ku-fibre?', a: 'Ngokuvamile, yebo, uma inembotsha ye-Ethernet WAN futhi isekela izilungiselelo zomhlinzeki wakho. Singakusethela yona.' },
      { q: 'Ningayisusa i-router yami ye-fibre iye kwelinye ikamelo?', a: 'Yebo. Sidonsa intambo yenethiwekhi esuka ebhokisini le-fibre iye endaweni entsha ukuze i-router ibe maphakathi futhi i-WiFi ifinyelele indlu yonke.' },
    ],
    whatsapp: 'Sawubona, i-fibre yami ayisebenzi. Ningangisiza? Indawo yami: ',
  },

  'internet-down-load-shedding': {
    name: 'I-inthanethi iyacima ngesikhathi sokucishwa kukagesi',
    summary: 'I-WiFi iyacima njalo uma ugesi ucishwa? Gcina i-router, i-fibre namakhamera akho kusebenza.',
    metaTitle: 'I-inthanethi Iyacima Uma Ugesi Ucishwa? I-UPS Ye-Router ePort Shepstone',
    metaDescription:
      'Ulahlekelwa yi-WiFi njalo uma ugesi ucishwa? Sifaka i-UPS ye-router namabhethri okugcina e-fibre, i-WiFi ne-CCTV ePort Shepstone naseNingizimu Ugu.',
    h1: 'I-inthanethi iyacima ngesikhathi sokucishwa kukagesi? Gcina i-WiFi yakho ikhanyile',
    intro: [
      'Uma ugesi ucishwa, i-router yakho nebhokisi le-fibre nakho kuyacima — kodwa ezindaweni eziningi, i-fibre uqobo iqhubeka isebenza ngesikhathi sokucishwa kukagesi. Ibhethri elincane elilinganiswe kahle likugcina uxhumekile amahora amaningi.',
      'Liphinde livikele i-router yakho ekugxumeni kukagesi okuvame ukwenzeka uma ugesi ubuya.',
    ],
    checks: [
      { title: 'Bheka ukuthi i-fibre isasebenza', text: 'Ezindaweni eziningi i-fibre ihlala isebenza ngesikhathi sokucishwa kukagesi. Uma omakhelwane abanamabhethri behlala bexhumekile, i-UPS ye-router izosebenza nakuwe.' },
      { title: 'Bheka amandla e-router emva kokucishwa', text: 'Uma i-router ingabuyi emva kokubuya kukagesi, i-adaptha yayo kungenzeka yonakaliswe wukugxuma kukagesi.' },
      { title: 'Abasebenzisa i-LTE', text: 'Imibhoshongo yeselula inamabhethri ayo, kodwa angaphela uma ugesi ucishwe isikhathi eside. Ibhethri lisagcina i-router yakho isebenza inqobo nje uma umbhoshongo usasebenza.' },
    ],
    whenToCall: [
      'Usebenzela ekhaya futhi ulahlekelwa yi-inthanethi njalo uma ugesi ucishwa',
      'Amakhamera akho e-CCTV ayayeka ukuqopha uma ugesi ucishwa',
      'Ufuna ibhokisi le-fibre, i-router namakhamera konke kube nebhethri',
      'I-router yakho yafa emva kokugxuma kukagesi',
    ],
    howWeFix: [
      'Sithola ukuthi i-router yakho, ibhokisi le-fibre namakhamera kusebenzisa amandla angakanani, bese sifaka i-mini DC UPS noma i-UPS efanele elinganiselwe amahora owadingayo, nesivikelo sokugxuma kukagesi.',
      'Emabhizinisini singenza ibhethri lekhabethe lonke lenethiwekhi, kuhlanganise ama-switch, imishini yamakhadi nerekhoda ye-CCTV.',
    ],
    faqs: [
      { q: 'I-UPS ye-router ihlala isikhathi esingakanani?', a: 'I-mini DC UPS enhle igcina i-router evamile nebhokisi le-fibre kusebenza cishe amahora angu-4–8, kuya ngemishini. Siyilinganisa ngokohlelo lwakho lokucishwa kukagesi.' },
      { q: 'Ingabe i-fibre iyasebenza uma ugesi ucishiwe?', a: 'Ngokuvamile yebo, inqobo nje uma i-router yakho nebhokisi le-fibre kunamandla. I-LTE nayo iyasebenza inqobo nje uma amabhethri ombhoshongo eselula esekhona.' },
      { q: 'Ningawenza ibhethri namakhamera e-CCTV?', a: 'Yebo. Amakhamera nerekhoda kudinga amandla amaningi, ngakho silinganisa i-UPS noma ibhethri elikhulu lawo.' },
    ],
    whatsapp: 'Sawubona, i-inthanethi yami iyacima uma ugesi ucishwa. Ningangisiza ngebhethri? Indawo yami: ',
  },

  'cctv-not-working': {
    name: 'I-CCTV ayisebenzi',
    summary: 'Amakhamera awaxhumekile, awukwazi ukuwabona ocingweni, noma akukho okuqoshiwe ngesikhathi uwadinga?',
    metaTitle: 'I-CCTV Ayisebenzi? Ukulungiswa Nokufakwa Kwe-CCTV ePort Shepstone',
    metaDescription:
      'Amakhamera e-CCTV awaxhumekile, awukwazi ukuwabona ocingweni noma awaqophi? Abafaki nabalungisi be-CCTV bendawo ePort Shepstone, eMargate naseNingizimu Ugu.',
    h1: 'I-CCTV ayisebenzi? Buyisela amakhamera akho axhumeke futhi aqophe',
    intro: [
      'Amakhamera asiza kuphela uma eqopha futhi ungawabona uma uwadinga. Izinkinga ezivamile ngamakhamera anqamukayo, i-app yocingo engasaxhumeki emva kokushintsha i-router, namarekhoda ane-hard drive egcwele noma eyonakele.',
      'Zama ukuhlola okungezansi. Uma amakhamera akho esengaxhumekile, singalungisa, silungiselele kabusha noma sithuthukise uhlelo — ngisho noma lufakwe ngomunye umuntu.',
    ],
    checks: [
      { title: 'Bheka irekhoda (i-NVR/DVR)', text: 'Qinisekisa ukuthi irekhoda ivuliwe futhi isikrini sibonisa amakhamera. Irekhoda ekhalayo ngokuvamile isho inkinga ye-hard drive.' },
      { title: 'Ingabe i-router ishintshile?', text: 'I-router entsha noma umhlinzeki omusha we-inthanethi ngokuvamile kwephula ukubuka ngocingo. Amakhamera asaqopha, kodwa i-app ayikwazi ukuwafinyelela.' },
      { title: 'Bheka amandla emva kokucishwa kukagesi', text: 'Ukugxuma kukagesi ngokuvamile konakalisa izinto zamandla zamakhamera. Uma amakhamera amaningi acime ngesikhathi esisodwa, bheka amandla.' },
      { title: 'Buyekeza i-app', text: 'Buyekeza i-app yokubuka efonini yakho bese ungena futhi.' },
    ],
    whenToCall: [
      'Ikhamera eyodwa noma ngaphezulu ibonisa "no signal" noma "offline"',
      'Awusakwazi ukubona amakhamera akho ocingweni',
      'Irekhoda iyakhala noma ayigcini okuqoshiwe',
      'Isithombe asicacile, simnyama ebusuku noma amakhamera asusiwe',
      'Ufuna ukwengeza amakhamera noma ukuthuthukisa uhlelo oludala',
    ],
    howWeFix: [
      'Sihlola amakhamera, izintambo, amandla nerekhoda, sishintshe okonakele, futhi sisethe kabusha ukubuka okuphephile ocingweni lwakho emva kokushintsha i-router noma umhlinzeki.',
      'Siphinde sengeze i-UPS ukuze amakhamera aqhubeke eqopha ngesikhathi sokucishwa kukagesi, futhi singathuthukisa izinhlelo ezindala ze-analogue zibe ngamakhamera e-IP acacile.',
    ],
    faqs: [
      { q: 'Ningayilungisa i-CCTV efakwe ngomunye umuntu?', a: 'Yebo. Sisebenza ezinhlotsheni eziningi zamakhamera namarekhoda, noma ngubani owawafaka.' },
      { q: 'Kungani ngingasakwazi ukubona amakhamera ami ocingweni?', a: 'Ngokuvamile kungenxa yokuthi i-router noma umhlinzeki we-inthanethi ushintshile. Irekhoda idinga ukuxhunywa kabusha kunethiwekhi entsha futhi ukufinyelela kokude kusethwe futhi.' },
      { q: 'Ingabe amakhamera ami ayaqopha uma ugesi ucishiwe?', a: 'Kuphela uma irekhoda namakhamera kunamandla okugcina. Singengeza i-UPS elinganiselwe uhlelo lwakho.' },
    ],
    whatsapp: 'Sawubona, amakhamera ami e-CCTV awasebenzi. Ningangisiza? Indawo yami: ',
  },

  'slow-laptop-computer': {
    name: 'I-laptop noma ikhompyutha ehamba kancane',
    summary: 'I-laptop ithatha isikhathi eside ukuvuleka, iyabanda noma iqhubeka ibonisa ama-pop-up? Yisheshise noma uyilungise.',
    metaTitle: 'I-Laptop Ehamba Kancane? Ukulungiswa Kwama-Laptop ePort Shepstone',
    metaDescription:
      'I-laptop ehamba kancane, ama-pop-up egciwane, isikrini esiphukile noma ayivuleki? Ukulungiswa nokuthuthukiswa kwamakhompyutha nama-laptop ePort Shepstone, eMargate naseNingizimu Ugu.',
    h1: 'I-laptop noma ikhompyutha ehamba kancane? Ukulungiswa kwama-laptop nama-PC eNingizimu Ugu',
    intro: [
      'I-laptop ethatha isikhathi eside ukuvuleka noma ebanda njalo ngokuvamile iyalungiseka — kaningi ngemali encane kakhulu kunentsha. Ukulungisa okuvame kakhulu ukuthuthukiswa kwe-SSD, inkumbulo eyengeziwe, ukususa imfucumfucu namagciwane, noma ukufaka kabusha okuhlanzekile.',
      'Siphinde silungise izikrini eziphukile, amakhibhodi, amabhethri nezimbotsha zokushaja, futhi sibuyise amafayela kumakhompyutha angavuleki.',
    ],
    checks: [
      { title: 'Yiqale kabusha kahle', text: 'Sebenzisa u-Restart (hhayi ukuvala isivalo nje). Izibuyekezo ze-Windows ngokuvamile zidinga ukuqalwa kabusha ukuze ziqedele.' },
      { title: 'Bheka isikhala sokugcina', text: 'Uma i-drive C: isicishe igcwale, ikhompyutha ihamba kancane kakhulu. Susa okulandiwe okukhulu okudala bese uthulula i-recycle bin.' },
      { title: 'Vala okuqala ngokuzenzakalela', text: 'Ku-Task Manager → Startup, vimba ama-app ongadingi ukuthi ahlale esebenza njalo.' },
      { title: 'Yenza i-backup yamafayela akho manje', text: 'Uma ikhompyutha ihamba kancane kakhulu noma yenza imisindo, kopisha amafayela abalulekile ku-flash drive noma ku-cloud ngaphambi kokuthi kube kubi kakhulu.' },
    ],
    whenToCall: [
      'Ithatha imizuzu ukuvuleka noma iyabanda njalo',
      'Ama-pop-up, ama-toolbar angajwayelekile noma igciwane okungenzeka',
      'Isikrini esiqhekekile, ikhibhodi ephukile, ibhethri elingashaji',
      'Ayivuleki futhi udinga amafayela akho',
      'Uyidinga isethelwe umsebenzi: i-imeyili, i-printer, i-WiFi nesofthiwe',
    ],
    howWeFix: [
      'Sithola imbangela, bese sincoma isixazululo esingabizi kakhulu — ukuthuthukiswa kwe-SSD nenkumbulo kungenza i-laptop endala izizwe intsha. Sisusa amagciwane, sifaka kabusha i-Windows ngokuhlanzekile futhi sidlulisele amafayela akho.',
      'Singasiza endaweni yakho eduze nePort Shepstone, futhi izinkinga eziningi zesofthiwe zingalungiswa ukude.',
    ],
    faqs: [
      { q: 'Kufanelekile ukulungisa i-laptop endala?', a: 'Ngokuvamile, yebo. Ukuthuthukiswa kwe-SSD kungenye yezindlela zokulungisa ezinenzuzo enkulu. Sikutshela ngokwethembeka uma ukulungisa kungafanele.' },
      { q: 'Ningawakhipha amafayela ami ku-laptop engavuleki?', a: 'Ezimweni eziningi, yebo, inqobo nje uma i-drive ingonakele ngokomzimba.' },
      { q: 'Ningangisethela i-laptop entsha?', a: 'Yebo. Sidlulisela amafayela akho futhi sisethe i-imeyili, i-WiFi, ama-printer nesofthiwe oyisebenzisayo.' },
    ],
    whatsapp: 'Sawubona, i-laptop/ikhompyutha yami idinga usizo. Inkinga yile: ',
  },

  'poor-cellphone-signal': {
    name: 'Isiginali embi noma ayikho i-LTE ekhaya',
    summary: 'Awekho ama-bar ngaphakathi, i-router ye-LTE iyaqhubeka inqamuka, noma uhlala lapho i-fibre ingafiki khona?',
    metaTitle: 'Isiginali Embi Noma I-LTE Ebuthaka? Ukufakwa Kwe-Antenna KZN',
    metaDescription:
      'I-LTE ebuthaka, isiginali yeselula embi noma ayikho i-inthanethi emaphandleni? Sifaka ama-antenna e-LTE/5G ne-inthanethi ye-satellite ePort Shepstone, eNingizimu Ugu nangaphakathi.',
    h1: 'Isiginali embi noma i-LTE ebuthaka ekhaya? Thola uxhumano oluzinzile',
    intro: [
      'Amagquma, izigodi, izindonga eziwugqinsi nebanga elisuka embhoshongweni konke kwenza isiginali yeselula ibe buthaka. ENingizimu Ugu nangaphakathi, kuvamile ukuba ne-bar elilodwa ngaphakathi kanti isiginali igcwele ophahleni.',
      'I-antenna yangaphandle ye-LTE/5G ebhekiswe embhoshongweni ongcono ingaguqula uxhumano olungasebenzi lube oluthembekile. Lapho kungekho isiginali esebenzisekayo nhlobo, i-inthanethi ye-satellite iyimpendulo.',
    ],
    checks: [
      { title: 'Susa i-router ye-LTE', text: 'Yizame efasiteleni eliphakeme elibheke umbhoshongo oseduze, kude nophahla lwensimbi nezindonga eziwugqinsi.' },
      { title: 'Bheka ama-bar esiginali', text: 'Ama-router amaningi e-LTE abonisa amandla esiginali ku-app yawo noma ekhasini lezilungiselelo. Bhala phansi lokho okufundwayo ezindaweni ezahlukene.' },
      { title: 'Bheka inethiwekhi', text: 'Qhathanisa nomakhelwane abasebenzisa amanye amanethiwekhi — kwesinye isikhathi inethiwekhi ehlukile inombhoshongo ongcono kakhulu eduze kwakho.' },
    ],
    whenToCall: [
      'I-LTE iyaqhubeka inqamuka noma ihamba kancane kakhulu',
      'Uthola isiginali kuphela ngaphandle noma ophahleni',
      'Uhlala epulazini noma endaweni yasemaphandleni ekude nombhoshongo',
      'I-fibre ayitholakali endaweni yakho',
    ],
    howWeFix: [
      'Sihlola isiginali esuka emibhoshongweni nasemanethiwekhini ahlukene, bese sifaka i-antenna yangaphandle ebhekiswe kahle enentambo esezingeni eliphezulu futhi sisethe i-router yakho ukuze isebenzise i-band engcono.',
      'Uma isiginali yeselula ibuthaka kakhulu, sifaka i-inthanethi ye-satellite (VSAT). Noma kunjalo, siqeda nge-WiFi efinyelela ikhaya noma ibhizinisi lakho.',
    ],
    faqs: [
      { q: 'Ingabe i-antenna ye-LTE izosiza ngempela?', a: 'Ezindaweni eziningi ezinesiginali ebuthaka, yebo — i-antenna yangaphandle efakwe phezulu futhi ibhekiswe embhoshongweni ongcono ngokuvamile ithuthukisa ijubane nokuzinza kakhulu.' },
      { q: 'Ningayiqinisa isiginali yeselula yezingcingo?', a: 'Sigxila ku-inthanethi. Nge-WiFi enhle, amafoni amaningi angenza izingcingo nge-WiFi, okuxazulula izinkinga zezingcingo ngaphakathi kubantu abaningi.' },
      { q: 'Kuthiwani uma kungekho isiginali nhlobo?', a: 'Khona-ke i-inthanethi ye-satellite iyindlela ethembekile. Sifaka futhi siqondise isitsha bese sisetha i-WiFi.' },
    ],
    whatsapp: 'Sawubona, nginesiginali embi / i-LTE ebuthaka ekhaya. Ningangisiza? Indawo yami: ',
  },
};
