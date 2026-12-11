import { SITE_CONFIG } from '../../config/site.config';
import { TechnicianCopy } from '../types';

const brand = SITE_CONFIG.brand.name;

/** REVIEW (native speaker): isiZulu draft of the technician profile. Technical terms stay in English. */
export const TECHNICIAN_ZU: TechnicianCopy = {
  metaTitle: `Yakish-Lee Devnarain | Uchwepheshe Wasensimini | ${brand}`,
  metaDescription:
    'Hlangana noYakish-Lee Devnarain, uchwepheshe wasensimini e-Indomisa IT Solutions: iminyaka engu-5+ efaka i-fibre, i-WiFi, amanethiwekhi e-Cisco Meraki, i-VSAT ne-CCTV eNingizimu Ugu lwe-KZN.',
  name: 'Yakish-Lee Devnarain',
  role: `Uchwepheshe Wasensimini · ${brand}`,
  cardText:
    'Iminyaka emihlanu yomsebenzi we-fibre, i-WiFi, amanethiwekhi e-Cisco, i-VSAT ne-CCTV ezitolo zikazwelonke nasemabhange — manje uletha lelo zinga emakhaya nasemabhizinisini aseNingizimu Ugu.',
  cardLink: 'Hlangana nochwepheshe wakho',
  kicker: 'Hlangana nochwepheshe wakho',
  bio: [
    'U-Yakish-Lee nguchwepheshe ozohlangana naye uma ubhuka i-Indomisa IT Solutions. Uhlala eShelly Beach, futhi eminyakeni emihlanu edlule ubesebenza njengochwepheshe wasensimini onenkontileka wezinkampani zikazwelonke ze-IT, efaka futhi esekela amanethiwekhi ezitolo, ezindaweni ze-ATM nasemahhovisi kulo lonke elaseKwaZulu-Natal.',
    'Lowo msebenzi uhlanganisa yonke into kusukela ekushintsheleni ku-fibre namakhabethe enethiwekhi kuya kuma-switch e-Cisco Meraki, uxhumano lwe-VSAT ne-CCTV ye-PoE — kaningi amakhilomitha angamakhulu kude nekhaya, isitolo silinde ukuvula. Lokho kunaka imininingwane nokuxazulula izinkinga ngokuzola manje kungena kuwo wonke umsebenzi wasekhaya, wasepulazini nowebhizinisi elincane.',
  ],
  facts: [
    { value: '5+', label: 'iminyaka emsebenzini (kusukela ngo-2021)' },
    { value: 'KZN yonke', label: 'izitolo, amabhange namahhovisi asekelwe' },
    { value: 'Code 8', label: 'unelayisensi yokushayela — uyeza kuwe' },
  ],
  skillsHeading: 'Amakhono nobuchwepheshe',
  skills: [
    {
      group: 'Amanethiwekhi',
      items: [
        'Ama-switch e-Cisco Meraki nokulungiselelwa kwemishini ye-Cisco',
        'Ukulungiselelwa kwama-router (Cisco, FastNet, TP-Link)',
        'Amakhabethe enethiwekhi, i-patching nokufakwa kwama-switch angama-port angu-28',
        'Izintambo ezihlelekile ophahleni nasemakamelweni amaseva',
        'Ukucindezela i-RJ45 nokuhlola izintambo',
      ],
    },
    {
      group: 'I-inthanethi nesiginali',
      items: [
        'Ukushintshela ku-fibre kusuka ku-ONT kuya ku-router ngaphandle kokunqamuka',
        'Ukuhlola isiginali nokuhlola i-Wi-Fi',
        'Ukuthuthukisa isiginali ye-SIM / LTE ngama-antenna angaphandle',
        'Ukufakwa nokulungiselelwa kwe-VSAT, kuhlanganise nezindawo ze-ATM',
        'Ukusetha ama-router esibili okwesekela',
      ],
    },
    {
      group: 'I-Wi-Fi, i-CCTV nekhaya elihlakaniphile',
      items: [
        'Ukufakwa kwama-access point, kuhlanganise nophahleni',
        'Ukusetha i-router ne-Wi-Fi yasekhaya',
        'Ukufakwa nokulungiselelwa kwamakhamera e-CCTV e-PoE',
        'Ukufakwa kwezinto zekhaya elihlakaniphile njengama-smart switch',
        'Usizo endaweni uma isayithi lingaxhumekile',
      ],
    },
  ],
  experienceHeading: 'Isipiliyoni',
  experience: [
    {
      role: 'Uchwepheshe Wasensimini Onenkontileka',
      org: 'BCX FastNet',
      period: '2025 – manje',
      points: [
        'Ukufaka nokulungiselela ama-switch e-Cisco Meraki esitolo sokudla sikazwelonke',
        'Ukufakwa kwama-router, i-Wi-Fi nama-access point; ukushintshela ku-fibre nokuhlola isiginali',
        'Izintambo zenethiwekhi emakhabetheni nasemakamelweni amaseva; ukulungiselelwa kwe-VSAT nama-router e-FastNet',
        'Usizo endaweni ezindaweni ezingaxhumekile',
      ],
    },
    {
      role: 'Uchwepheshe Wasensimini Onenkontileka',
      org: 'Metacom',
      period: '2021 – manje',
      points: [
        'Ukufakwa kwamakhabethe enethiwekhi ne-patching ezitolo zikazwelonke eNingizimu Ugu lwe-KZN',
        'Ukufakwa kwama-router, i-Wi-Fi nama-access point; ukushintshela ku-fibre nokuhlola isiginali',
        'Izintambo zenethiwekhi ne-VSAT ezindaweni ze-ATM zamabhange; ukulungiselelwa kwe-VSAT nama-router',
        'Ukufakwa kwamakhamera e-CCTV e-PoE; usizo endaweni emadolobheni aseduze',
      ],
    },
    {
      role: 'Uchwepheshe Wasensimini',
      org: 'Izingcingo zasekhaya ezizimele',
      period: 'Kuyaqhubeka',
      points: [
        'Ama-access point aphahleni ukuze i-Wi-Fi ifinyelele indlu yonke',
        'Ukulungiselelwa nokusetha ama-router asekhaya',
        'Ukufakwa kwezinto zekhaya elihlakaniphile njengama-smart switch',
      ],
    },
  ],
  extrasHeading: 'Indlela asebenza ngayo',
  extras: [
    'Unaka imininingwane — izintambo ezihlelekile, ezinamalebula nokuxhumana okuhloliwe',
    'Uzolile ngaphansi kwengcindezi — ujwayele ukubuyisela amabhizinisi ku-inthanethi ngokushesha',
    'Ugxile kumakhasimende — uchaza okwenziwe ngolimi olulula',
    'Uzimisele ukuhamba amabanga amade ukuze afike kuwe',
    'Izilimi: IsiNgisi (uyasikhuluma kahle)',
  ],
  ctaHeading: 'Bhuka u-Yakish-Lee ngomsebenzi wakho',
  ctaText: 'Shayela noma uthumele i-WhatsApp nendawo yakho nalokho okudingayo — uzokutshela imali yokuza kusengaphambili.',
};
