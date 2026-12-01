import { AreaCopy, AreaSlug } from '../types';

/** isiZulu area copy. REVIEW: have a native isiZulu speaker review before launch. */
export const AREAS_ZU: Record<AreaSlug, AreaCopy> = {
  'port-shepstone': {
    summary: 'Lapho sisekelwe khona — siyafika ngokushesha edolobheni, eMarburg, e-Oslo Beach nasezindaweni eziseduze.',
    intro: [
      'IPort Shepstone yikhaya lethu, okusho ukuthi siyafika ngokushesha futhi kaningi ngalo lolo suku. Sisiza amakhaya, amahhovisi, izitolo nezimboni edolobheni, endaweni yezimboni yaseMarburg, e-Albersville, eMerlewood nasezindaweni eziseduze.',
      'Njengesikhungo sezohwebo sikamasipala waseRay Nkonyeni, iPort Shepstone ine-fibre ekhulayo kanti izindawo eziningi zisasebenzisa i-LTE. Sisiza izakhamuzi namabhizinisi ukuthuthela ku-fibre, ukuvikela amanethiwekhi abo nokugcina amakhamera ne-Wi-Fi isebenza ngesikhathi se-load-shedding.',
    ],
  },
  'shelly-beach': {
    summary: 'I-fibre, i-Wi-Fi ne-CCTV emakhaya nasezitolo zaseShelly Beach.',
    intro: [
      'IShelly Beach ihlanganisa imigwaqo yokuhlala nesinye sezikhungo zokuthenga ezimatasa kakhulu eNingizimu Ugu. Sivame ukusiza izitolo, amahhovisi ezempilo namahhovisi ngezintambo zenethiwekhi, ukuxhumana kwe-POS, i-LTE yokulondoloza ne-CCTV.',
      'Kubanikazi bamakhaya, izicelo ezivame kakhulu ukushintshela ku-fibre, i-mesh Wi-Fi ezindlini ezinezitezi namakhamera abukwa efonini.',
    ],
  },
  'uvongo': {
    summary: 'I-Wi-Fi yendlu yonke, i-fibre ne-CCTV emakhaya nasezindlini zamaholide zase-Uvongo.',
    intro: [
      'E-Uvongo kunezakhamuzi ezihlala njalo, abathathe umhlalaphansi nezindlu zamaholide, ngakho sithola izicelo eziningi ze-Wi-Fi nokuphatha ukude. Izindlu ezinkulu zivame ukudinga i-mesh Wi-Fi noma ama-access point.',
      'Siphinde sisethe i-CCTV ebukwa efonini kubanikazi abangekho isikhathi esithile sonyaka, nosizo lwe-IT olunesineke ekhaya.',
    ],
  },
  'margate': {
    summary: 'I-IT yamabhizinisi, i-Wi-Fi yezindlu zezivakashi, i-CCTV ne-UPS eMargate.',
    intro: [
      'Umnotho wezokuvakasha waseMargate uncike ekuxhumaneni okuthembekile. Izindlu zezivakashi, izindawo zokudlela nezitolo zidinga i-Wi-Fi yezivakashi esebenzayo, imishini yamakhadi ehlala ixhunyiwe namakhamera aqhubeka erekhoda.',
      'Sifaka futhi sisekele amanethiwekhi amabhizinisi, i-Wi-Fi yezivakashi, i-LTE yokulondoloza ne-UPS eMargate naseManaba Beach, futhi sisiza izakhamuzi nge-fibre ne-Wi-Fi yasekhaya.',
    ],
  },
  'ramsgate': {
    summary: 'I-Wi-Fi, ukuphenya isignali ne-CCTV emakhaya nasemabhizinisini aseRamsgate.',
    intro: [
      'ERamsgate sivame ukusebenza ezindaweni ezinezakhiwo ezinzima — izindlu ezinde, izindawo ezisemagqumeni nezindlu ezinezakhiwo ezingaphandle — lapho i-router eyodwa ingafinyeleli yonke indawo.',
      'Ukuphenya isignali, i-mesh Wi-Fi nama-access point angaphandle yimisebenzi yethu evame kakhulu lapha, kanye nokufakwa kwe-CCTV.',
    ],
  },
  'southbroom': {
    summary: 'I-Wi-Fi esezingeni eliphezulu, i-CCTV nosizo lokude emakhaya aseSouthbroom.',
    intro: [
      'Izindlu ezinkulu nezindlu zamaholide zaseSouthbroom zivame ukudinga okungaphezu kwe-router evamile. Siklama izinhlelo ze-Wi-Fi ezifinyelela endlini, engadini nasezindaweni zokuzijabulisa, ne-Wi-Fi yezivakashi.',
      'Ngoba abanikazi abaningi abahlali lapha njalo, siphinde sisethe ukubuka amakhamera ukude nosizo lwe-IT ukude.',
    ],
  },
  'port-edward': {
    summary: 'Ama-antenna e-LTE, ukulungisa isignali, i-Wi-Fi ne-CCTV ePort Edward.',
    intro: [
      'IPort Edward isekugcineni eningizimu yendawo esiyisebenzelayo, eduze nomngcele weMpumalanga Kapa, lapho i-fibre ingatholakali yonke indawo futhi isignali yeselula ihluka kakhulu.',
      'Sihlola isignali endaweni bese sifaka ama-antenna e-LTE/5G angaphandle lapho kudingeka, bese sakha i-Wi-Fi ne-CCTV ethembekile. Sihlanganisa imisebenzi yendawo ukuze izindleko zokuza zibe phansi.',
    ],
  },
  'oslo-beach': {
    summary: 'Imizuzu nje ukusuka kithi — i-fibre, i-Wi-Fi namakhamera emakhaya ase-Oslo Beach.',
    intro: [
      'I-Oslo Beach isenyakatho nePort Shepstone, ngakho izakhamuzi zilapha zithola usizo ngokushesha. Ukushintshela ku-fibre nokusetha ama-router yimisebenzi evame kakhulu.',
      'Siphinde sifake futhi silungise izinhlelo ze-CCTV, futhi sisize ngokusetha amadivayisi, ama-TV namaphrinta.',
    ],
  },
  'umtentweni': {
    summary: 'I-fibre, ukusetha i-router, i-Wi-Fi ne-CCTV kwizakhamuzi zase-Umtentweni.',
    intro: [
      'I-Umtentweni iyindawo yokuhlala ekhulayo enamakhaya amasha axhunywe ku-fibre nezindawo ezisasebenzisa i-LTE. Sisiza imindeni ukuthi ithole okungcono kakhulu kunoma yikuphi ukuxhumana enakho.',
      'Imisebenzi evamile ukushintshela ku-fibre, ukususa iphoyinti le-fibre, i-mesh Wi-Fi ne-CCTV ebukwa ukude.',
    ],
  },
  'sea-park': {
    summary: 'I-Wi-Fi, ukuthuthukisa isignali, i-CCTV nosizo lwe-IT eSea Park.',
    intro: [
      'ESea Park kuhlala abantu abaningi abathathe umhlalaphansi nabasebenza ekhaya abadinga ukuxhumana okuzinzile. Silungisa i-Wi-Fi enqamukayo, sandise ukufinyelela futhi sifake ugesi wokulondoloza.',
      'Sinikeza usizo lokude lwezinto ezisheshayo, nosizo lomuntu siqu uma kulula ukuhlala phansi ndawonye.',
    ],
  },
  'southport': {
    summary: 'I-Wi-Fi yasekhaya, ama-antenna e-LTE, ukuhlola isignali namakhamera eSouthport.',
    intro: [
      'ESouthport sivame ukusiza amakhaya lapho isignali yeselula ibuthakathaka, sisebenzisa ukuhlola isignali nama-antenna angaphandle ukuthuthukisa i-LTE, noma sisethe i-fibre lapho itholakala khona.',
      'Siphinde sifake i-Wi-Fi yamapulazi amakhulu ne-CCTV emakhaya nasezindlini zamaholide.',
    ],
  },
  'hibberdene': {
    summary: 'Ukuphenya isignali, ama-antenna e-LTE, i-Wi-Fi ne-CCTV eHibberdene.',
    intro: [
      'IHibberdene nemizana eseduze isephakathi kwePort Shepstone neScottburgh, inezindawo zokuphumula, zokuhlala nezasemaphandleni. Ikhwalithi yesignali ingahluka kakhulu phakathi kogu namagquma angemuva.',
      'Senza ukuphenya isignali endaweni, sifake ama-antenna e-LTE angaphandle ne-mesh Wi-Fi, futhi sifake i-CCTV ebukwa ukude.',
    ],
  },
  'pennington': {
    summary: 'Isignali, i-Wi-Fi nosizo lokude emakhaya nasemiphakathini yabadala ePennington.',
    intro: [
      'IPennington yaziwa ngemiphakathi yabathathe umhlalaphansi, lapho usizo lwe-IT olunobungane nolunesineke lubaluleke njengekhono lobuchwepheshe. Sisiza izakhamuzi nge-Wi-Fi, amadivayisi, i-imeyili nokushaya ama-video call emndenini.',
      'Ezindaweni ezinesignali ebuthakathaka siyahlola futhi sifake ama-antenna, futhi sinikeza usizo lokude.',
    ],
  },
  'umzinto': {
    summary: 'Amanethiwekhi amabhizinisi, izintambo, i-CCTV nokulungiswa kwamakhompyutha e-Umzinto.',
    intro: [
      'I-Umzinto iyisikhungo esibalulekile sezohwebo nezolimo endaweni yase-Umdoni. Amabhizinisi lapha adinga amanethiwekhi athembekile, amakhamera namakhompyutha — nosizo olungafika kuwo.',
      'Sifaka izintambo ne-Wi-Fi emahhovisi nasezitolo, i-CCTV ezakhiweni nasemagcekeni, futhi silungise amakhompyutha nama-laptop. Sihlela ukuvakasha ukuze izindleko zohambo zibe phansi.',
    ],
  },
  'marburg': {
    summary: 'Izintambo zezimboni namabhizinisi, i-CCTV, i-UPS nosizo lwe-IT eMarburg.',
    intro: [
      'Indawo yezimboni nezohwebo yaseMarburg ngaphandle nje kwePort Shepstone inezindawo zokusebenzela, izindlu zokugcina impahla, amafekthri namahhovisi anezidingo eziphezulu zokuxhumana nokuphepha.',
      'Sifaka izintambo zenethiwekhi ezakhiweni ezinkulu, sixhume izakhiwo ezingaphandle, sisethe i-CCTV yamagceke nemingcele, futhi sinikeze i-UPS. Amakhasimende asemakhaya aseMarburg athola usizo olusheshayo olufanayo.',
    ],
  },
  'gamalakhe': {
    summary: 'Ama-router e-LTE, i-Wi-Fi, ukulungiswa kwamakhompyutha ne-CCTV emakhaya nasemabhizinisini aseGamalakhe.',
    intro: [
      'IGamalakhe ingenye yemiphakathi emikhulu endaweni yasePort Shepstone, enamabhizinisi amaningi asekhaya, izitolo zama-spaza, izikole nabafundi abancike kudatha yeselula nama-router e-LTE.',
      'Sisiza imindeni namabhizinisi amancane ukuthola isignali ne-Wi-Fi eqinile, silungise futhi sithuthukise amakhompyutha nama-laptop, futhi sifake i-CCTV — ngamanani afinyelelekayo nacacile.',
    ],
  },
  'oribi-gorge': {
    summary: 'I-inthanethi ye-satellite, izixazululo zesignali ne-UPS emalogini nasemapulazini ase-Oribi Gorge.',
    intro: [
      'Amalogi, amapulazi nezindawo zokuzijabulisa zase-Oribi Gorge zikude ne-fibre futhi zivame ukuba sezigodini lapho isignali yeselula ibuthakathaka noma ingekho. I-inthanethi ye-satellite (VSAT) nama-antenna e-LTE abekwe kahle yikho okuyisixazululo.',
      'Sihlola indawo, sifake futhi siqondise isitsha noma i-antenna, sifake izintambo ezimelana nesimo sezulu, futhi sandise i-Wi-Fi emakamelweni ezivakashi — ne-UPS.',
    ],
  },
  'paddock': {
    summary: 'I-VSAT, ama-antenna e-LTE ne-CCTV emapulazini nasemakhaya asemaphandleni asePaddock.',
    intro: [
      'IPaddock namapulazi aseduze entshonalanga yePort Shepstone yindawo evamile yokuxhumana kwasemaphandleni: amabanga amade, amagquma nemibhoshongo embalwa. Sisiza amapulazi namabhizinisi asemaphandleni ukuthola i-inthanethi ethembekile nge-VSAT noma ama-antenna e-LTE.',
      'Siphinde sifake i-CCTV yamapulazi yamasango, amashede nemingcele, nezintambo zenethiwekhi ezixhuma indlu enkulu nezindawo zokusebenzela.',
    ],
  },
  'izingolweni': {
    summary: 'I-inthanethi ye-satellite ne-LTE, ukulungiswa kwamakhompyutha ne-UPS e-Izingolweni.',
    intro: [
      'I-Izingolweni nemiphakathi yasemaphandleni eseduze ivame ukuba ne-fibre encane nesignali yeselula engathembekile. Sisiza izikole, imitholampilo, izitolo nemindeni ukuxhumana ngokuthembekile sisebenzisa ama-antenna e-LTE noma i-satellite.',
      'Siphinde silungise futhi sithuthukise amakhompyutha nama-laptop, futhi sinikeze i-UPS ukuze ukuxhumana kuqhubeke ngesikhathi sokucinywa kukagesi.',
    ],
  },
  'harding': {
    summary: 'I-VSAT, i-IT yamabhizinisi, ama-antenna e-LTE nezintambo eHarding nase-uMuziwabantu.',
    intro: [
      'IHarding yidolobha elikhulu endaweni yase-uMuziwabantu, ngaphakathi emgwaqweni oya eMpumalanga Kapa, futhi imisebenzi yamahlathi nezolimo eseduze idinga ukuxhumana okusebenza kude nogu.',
      'Sifaka i-inthanethi ye-satellite nezinhlelo ze-antenna ye-LTE emapulazini, futhi sinikeze izintambo zenethiwekhi, i-Wi-Fi nosizo lwe-IT emabhizinisini asedolobheni. Ukuvakasha kuyahlelwa ukuze izindleko zohambo zibe phansi.',
    ],
  },
  // REVIEW (native speaker): route towns added Dec 2026
  // ---- Umzila 1: iPondoland, eMpumalanga Kapa -----------------------------
  'bizana': {
    summary: 'Ama-antenna e-LTE, i-inthanethi ye-satellite, i-UPS ne-IT yamabhizinisi eBizana nasemaphandleni aseduze.',
    intro: [
      'IBizana (iMbizana) yidolobha lokuqala elikhulu laseMpumalanga Kapa emzileni wethu wogu, ngaphakathi kusuka ePort Edward. Izitolo, amahhovisi, izikole nemitholampilo kuthembele ku-LTE okungathembekile, ikakhulukazi uma isimo sezulu sibi noma kunokucishwa kukagesi.',
      'Sifaka ama-antenna e-LTE angaphandle nama-router, i-inthanethi ye-satellite lapho isiginali yeselula ingafiki khona, kanye ne-UPS ukuze imishini yamakhadi, amakhamera ne-Wi-Fi kuqhubeke kusebenza. Ukuvakasha kuhlelwa emzileni wethu wasePort Edward ukuze izindleko zohambo zibe phansi.',
    ],
  },
  'flagstaff': {
    summary: 'I-inthanethi ye-satellite ne-LTE, ukulungiswa kwamakhompyutha ne-UPS eFlagstaff.',
    intro: [
      'IFlagstaff iphakathi kweBizana neLusikisiki endaweni yase-Ingquza Hill, izungezwe yimizana yasemaphandleni lapho i-fibre ingekho khona futhi isiginali yeselula ishintsha kusuka egqumeni kuya esigodini.',
      'Sisiza amakhaya, izikole, izitolo namabhizinisi amancane ukuthola i-inthanethi ethembekile nge-satellite (VSAT) noma ama-antenna e-LTE aqondiswe kahle, silungise amakhompyutha nama-laptop, futhi sifake amabhethri okugcina ukuze uxhumano luqhubeke uma ugesi ucishiwe.',
    ],
  },
  'lusikisiki': {
    summary: 'I-IT yamabhizinisi, i-LTE, i-CCTV nokulungiswa kwamakhompyutha eLusikisiki.',
    intro: [
      'ILusikisiki yidolobha lezohwebo elimatasa futhi liyisikhungo semizana yase-Ingquza Hill. Izitolo, amahhovisi namakhemisi lapha adinga i-inthanethi ezinzile yokukhokha nokuoda, kanye namakhamera okuvikela impahla.',
      'Sifaka futhi sisekele amanethiwekhi amabhizinisi amancane, ama-router e-LTE anama-antenna angaphandle, i-CCTV ebukwa ocingweni ne-UPS, futhi silungisa amakhompyutha — ngokuvakasha okuhleliwe emzileni wethu wogu.',
    ],
  },
  'port-st-johns': {
    summary: 'I-inthanethi ye-satellite, i-Wi-Fi yezindlu zezivakashi nokulungisa isiginali ePort St Johns.',
    intro: [
      'IPort St Johns, emlonyeni woMfula uMzimvubu eWild Coast, izungezwe amagquma aphakeme avimba isiginali yeselula ezindaweni eziningi. Izindlu zezivakashi namakhaya kuvame ukuba ne-LTE engazinzile.',
      'Sihlola isiginali ukuze sithole indlela engcono kuleyo ndawo, sifake i-inthanethi ye-satellite lapho kudingeka khona, futhi sisethe i-Wi-Fi yezivakashi efinyelela emakamelweni nasezingadini — namabhethri okugcina. Ukuvakasha kuhlelwa njengendawo ekude kakhulu emzileni wethu wogu.',
    ],
  },

  // ---- Umzila 2 no-4: i-N2 ukuya eMthatha, iKokstad ukuya eMatatiele -------
  'kokstad': {
    summary: 'Amanethiwekhi amabhizinisi, i-fibre, i-CCTV nosizo lwe-IT eKokstad nase-East Griqualand.',
    intro: [
      'IKokstad yisikhungo sezohwebo sase-East Griqualand emgwaqweni i-N2, inamahhovisi, izitolo, izikole, amapulazi nezinsiza zikahulumeni konke okudinga ukuxhumana okuthembekile.',
      'Sisetha futhi sisekele amanethiwekhi amabhizinisi ne-Wi-Fi, uxhumano lwe-fibre ne-LTE, izintambo zenethiwekhi ne-CCTV edolobheni, kanye ne-satellite noma ama-antenna e-LTE emapulazini aseduze. IKokstad futhi iyisiqalo somzila wethu oya eMatatiele.',
    ],
  },
  'matatiele': {
    summary: 'I-inthanethi ye-satellite ne-LTE, i-CCTV ne-IT yamabhizinisi eMatatiele nasemapulazini aseduze.',
    intro: [
      'IMatatiele isezansi kweDrakensberg eduze nomngcele waseLesotho, futhi ifinyelelwa kusuka eKokstad. Amapulazi namakhaya asemaphandleni avame ukuba ngaphandle kwesiginali enhle yeselula, kanti amabhizinisi edolobheni adinga i-inthanethi nokuphepha okuthembekile.',
      'Sifaka i-inthanethi ye-satellite nama-antenna e-LTE anamandla, izinhlelo zamakhamera ezibukwa ukude, namanethiwekhi ehhovisi ne-Wi-Fi yamabhizinisi endawo. Ukuvakasha kuhlelwa ngeKokstad ukuze izindleko zibe phansi.',
    ],
  },
  'mount-ayliff': {
    summary: 'Ama-antenna e-LTE, ukulungiswa kwamakhompyutha nosizo lwe-IT yamabhizinisi eMount Ayliff.',
    intro: [
      'IMount Ayliff yidolobha elisemgwaqweni i-N2 endaweni yase-Umzimvubu, elisebenzela imizana eminingi yasemaphandleni. Amahhovisi kahulumeni, izikole, izitolo nemitholampilo lapha kudinga amakhompyutha asebenzayo ne-inthanethi ehlala ikhona.',
      'Sifaka ama-router anama-antenna e-LTE angaphandle ukuthuthukisa isiginali, silungise futhi sisethe amakhompyutha nama-printer, sisethe amanethiwekhi amahhovisi amancane futhi sifake i-UPS — ngokuvakasha okuhleliwe emzileni wethu we-N2.',
    ],
  },
  'mount-frere': {
    summary: 'I-IT yamabhizinisi, i-LTE, i-CCTV nosizo lwamakhompyutha eMount Frere.',
    intro: [
      'IMount Frere (KwaBhaca) yidolobha elimatasa elisemgwaqweni i-N2 futhi liyisikhungo sezohwebo semizana yase-Umzimvubu, linezitolo, amabhange, amahhovisi nezikole maphakathi nedolobha.',
      'Sisiza amabhizinisi ngamanethiwekhi ne-Wi-Fi, i-LTE yokwesekela, i-CCTV nokuxhumana kwemishini yokukhokha, futhi sisiza izikole namahhovisi ukugcina amakhompyutha esebenza. Ukuvakasha kubhukwa emzileni wethu we-N2 phakathi kweKokstad neMthatha.',
    ],
  },
  'qumbu': {
    summary: 'I-inthanethi ye-satellite ne-LTE, ukulungiswa kwamakhompyutha ne-UPS eQumbu.',
    intro: [
      'IQumbu, endaweni yaseMhlontlo phakathi kweMount Frere neTsolo, izungezwe yimiphakathi yasemaphandleni lapho i-fibre ingekho futhi isiginali yeselula ingaba buthaka.',
      'Sisetha i-inthanethi ye-satellite nezinhlelo zama-antenna e-LTE emakhaya, ezikoleni nasemabhizinisini, silungise futhi sinakekele amakhompyutha, futhi sifake amabhethri okugcina ukuze uxhumano luqhubeke uma ugesi ucishiwe.',
    ],
  },
  'tsolo': {
    summary: 'Uxhumano lwe-LTE ne-satellite, usizo lwamakhompyutha ne-IT yamabhizinisi amancane eTsolo.',
    intro: [
      'ITsolo, ngaphambi kweMthatha emzileni wethu we-N2, isebenzela imizana yasemaphandleni nezikhungo zezolimo lapho i-inthanethi ethembekile ibalulekile ekufundeni nasekuphathweni.',
      'Sifaka futhi siqondise ama-antenna e-LTE, sisethe i-inthanethi ye-satellite lapho kudingeka khona, sixhumanise amakilasi namahhovisi, futhi silungise amakhompyutha nama-laptop.',
    ],
  },
  'mthatha': {
    summary: 'Amanethiwekhi amabhizinisi, i-fibre, izintambo ne-CCTV eMthatha — ekugcineni komzila wethu we-N2.',
    intro: [
      'IMthatha yidolobha elikhulu kunawo wonke emizileni yethu futhi iyisikhungo sezamabhizinisi esifundeni sase-OR Tambo, inemikhakha kahulumeni, iWalter Sisulu University, izibhedlela, izitolo namahhovisi amaningi.',
      'Sinikeza amanethiwekhi amahhovisi nezintambo, uxhumano lwe-fibre ne-LTE, i-Wi-Fi, i-CCTV nosizo lwe-IT oluqhubekayo emabhizinisini nasezinhlanganweni, ngokuvakasha okuhleliwe njengendawo ekude kakhulu emzileni wethu we-N2.',
    ],
  },

  // ---- Umzila 3: ugu olusenyakatho, bese kuya ngaphakathi eXopo nase-Umzimkulu --
  'mtwalume': {
    summary: 'Ama-antenna e-LTE, i-Wi-Fi nokulungisa isiginali emakhaya nasezindlini zamaholide eMtwalume.',
    intro: [
      'IMtwalume yidolobhana elincane elisogwini phakathi kweHibberdene nePennington, linezindlu zamaholide eduze nomlomo womfula kanye nemiphakathi yasemaphandleni ngaphakathi lapho isiginali yehla ngokushesha.',
      'Sithola imbangela yokuxhumana okubuthaka noma okungazinzile, sifake ama-antenna e-LTE angaphandle ne-mesh Wi-Fi, futhi sengeze amabhethri okugcina ukuze ama-router aqhubeke esebenza uma ugesi ucishiwe.',
    ],
  },
  'park-rynie': {
    summary: 'I-fibre, i-Wi-Fi, i-CCTV ne-IT yamabhizinisi emakhaya nasendaweni yezimboni ePark Rynie.',
    intro: [
      'IPark Rynie, eduze kweScottburgh endaweni yase-Umdoni, ihlanganisa imigwaqo yokuhlala nezindlu zamaholide nendawo yezimboni enezinkundla zokusebenzela, izinqolobane nezimboni.',
      'Emabhizinisini sifaka izintambo zenethiwekhi, i-Wi-Fi ezakhiweni ezinkulu nasemagcekeni, i-CCTV nosizo lwe-IT; emakhaya sisingatha ukushintshela ku-fibre, ukusetha i-router ne-Wi-Fi yendlu yonke.',
    ],
  },
  'high-flats': {
    summary: 'I-inthanethi ye-satellite, ama-antenna e-LTE ne-UPS emapulazini nasemakhaya aseHigh Flats.',
    intro: [
      'IHigh Flats yidolobhana lezolimo emgwaqweni osuka e-Umzinto uya eXopo, linamapulazi amahlathi, kashukela nezinkomo asakazeke emagqumeni lapho isiginali yeselula ingazinzile.',
      'Sifaka i-inthanethi ye-satellite (VSAT) nama-antenna e-LTE afinyelela kude, sixhumanise izakhiwo zepulazi nge-Wi-Fi yangaphandle, futhi sifake i-UPS — kuhlelwe emzileni wethu waseXopo.',
    ],
  },
  'ixopo': {
    summary: 'I-IT yamabhizinisi, i-LTE, i-CCTV ne-inthanethi ye-satellite eXopo nasezindaweni ezizungezile.',
    intro: [
      'IXopo yidolobha elikhulu lendawo yase-Ubuhlebezwe, elisebenzela amapulazi, izikole nemiphakathi ezungezile ngezitolo, amahhovisi namabhizinisi ezolimo.',
      'Sisetha amanethiwekhi ehhovisi ne-Wi-Fi, uxhumano lwe-LTE ne-satellite, i-CCTV yamabhizinisi namapulazi, futhi sisekela amakhompyutha nokugcinwa kwedatha ezinhlanganweni zendawo.',
    ],
  },
  'umzimkulu': {
    summary: 'Uxhumano lwe-LTE, ukulungiswa kwamakhompyutha nosizo lwe-IT yamabhizinisi e-Umzimkulu.',
    intro: [
      'I-Umzimkulu isoMfula uMzimkulu eduze nomngcele waseMpumalanga Kapa futhi iwukuphela komzila wethu waseXopo, isebenzela indawo enkulu yasemaphandleni enemizana, izikole namabhizinisi amancane.',
      'Sifaka ama-router e-LTE nama-antenna ukuthuthukisa isiginali, silungise futhi sisethe amakhompyutha, sixhumanise amahhovisi amancane futhi sifake i-UPS ukuze imishini iqhubeke isebenza uma ugesi ucishiwe.',
    ],
  },

  // REVIEW (native speaker): Durban metro page
  'durban': {
    summary: 'Amanethiwekhi amabhizinisi, i-fibre, izintambo, i-CCTV nosizo lwe-IT kulo lonke iTheku.',
    intro: [
      'Sisebenzela iTheku lonke — umasipala wase-eThekwini kusukela e-Amanzimtoti naseNingizimu yeTheku kuya maphakathi nedolobha, eBerea, ePinetown, eWestville, eDurban North nase-Umhlanga. Amahhovisi, izitolo, izinqolobane, izikole namakhaya kulo lonke idolobha kuthembele ku-fibre ne-Wi-Fi okumele kusebenze njalo.',
      'Sifaka futhi sisekele amanethiwekhi amabhizinisi nezintambo, ukushintshela ku-fibre nokusetha i-router, i-Wi-Fi ezakhiweni ezinkulu, i-CCTV ebukwa ukude ne-UPS ngesikhathi sokucishwa kukagesi. Imisebenzi yaseTheku ibhukwa kusengaphambili ukuze sihlele uhambo futhi sikutshele imali yokuza kusenesikhathi.',
    ],
  },
  'ugu-district': {
    summary: 'Sisebenza kuso sonke isiFunda sase-Ugu — amadolobha asogwini, imiphakathi yangaphakathi namapulazi.',
    intro: [
      'Kusukela eHibberdene nase-Umzinto enyakatho kuya ePort Edward eningizimu, nangaphakathi kuya eHarding, sisebenzela amakhasimende kuso sonke isiFunda sikaMasipala wase-Ugu — kuhlanganise iRay Nkonyeni, i-Umdoni, i-Umzumbe ne-uMuziwabantu.',
      'Noma ngabe udinga ukushintshela ku-fibre edolobheni, i-inthanethi ye-satellite epulazini, i-CCTV yebhizinisi noma uchwepheshe wokulungisa inethiwekhi, singasiza. Shayela noma usithumelele i-WhatsApp nendawo yakho.',
    ],
  },
};
