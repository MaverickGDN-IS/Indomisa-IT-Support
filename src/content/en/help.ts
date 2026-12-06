import { HelpCopy, HelpSlug } from '../types';

/**
 * Everyday-problem pages. Written the way people actually search ("wifi not working",
 * "internet slow", "laptop repairs near me") plus the town, with honest self-help first.
 * Keep the quick checks safe for non-technical people; anything risky = call us.
 */
export const HELP_EN: Record<HelpSlug, HelpCopy> = {
  'wifi-not-working': {
    name: 'WiFi not working',
    summary: 'Connected but no internet, WiFi keeps dropping or the router lights look wrong? Start here.',
    metaTitle: 'WiFi Not Working? WiFi Help in Port Shepstone & South Coast',
    metaDescription:
      'WiFi not working or keeps disconnecting? Try these quick checks, or get a local technician to fix your WiFi and router in Port Shepstone and the South Coast.',
    h1: 'WiFi not working? Local WiFi help in Port Shepstone and the South Coast',
    intro: [
      'Your phone says "connected, no internet", the WiFi keeps dropping, or it has simply disappeared. It happens to everyone, and most of the time it can be fixed quickly.',
      'Try the quick checks below first. If your WiFi still is not working, our technicians can come out and sort it, whatever internet you have: Telkom/Openserve, Vodacom, MTN, Rain, Afrihost or another provider, on fibre, LTE or satellite.',
    ],
    checks: [
      { title: 'Restart the router properly', text: 'Switch the router (and the fibre box, if you have one) off at the wall, wait 30 seconds and switch on again. Give it 3–5 minutes to fully start.' },
      { title: 'Check the lights', text: 'A red or flashing "Internet", "PON" or "LOS" light usually means the problem is on the line, not your WiFi. Note which light it is — it helps us.' },
      { title: 'Try another device', text: 'If one phone or laptop has no internet but others work, the problem is that device. Forget the WiFi network on it and reconnect.' },
      { title: 'Check your data or account', text: 'For LTE or prepaid packages, check you still have data. Some providers cut the service if an account is overdue.' },
      { title: 'Plug in with a cable', text: 'If a laptop works on a network cable but not on WiFi, the router\'s WiFi is the problem. If neither works, it is the connection.' },
    ],
    whenToCall: [
      'The router keeps restarting or the lights never settle',
      'Your provider says the line is fine but the WiFi still drops',
      'Only some rooms or devices lose WiFi',
      'You changed the router or provider and nothing connects any more',
      'You need it working today for work, school or your business',
    ],
    howWeFix: [
      'We test the line, the router and the WiFi separately, so we fix the actual cause instead of guessing. That might mean reconfiguring or replacing the router, moving it, changing WiFi channels, or adding a mesh point or access point.',
      'If the fault is on your provider\'s side, we tell you exactly what to report so they can fix it faster.',
    ],
    faqs: [
      { q: 'Why does my phone say "connected, no internet"?', a: 'Your phone is connected to the router, but the router has no internet. Restart the router and fibre box. If the internet light stays red or off, the line or account is the problem, not your WiFi.' },
      { q: 'Can you fix WiFi from any provider?', a: 'Yes. We are independent, so we work with Telkom/Openserve, Vodacom, MTN, Rain, Afrihost and any other fibre, LTE or satellite provider.' },
      { q: 'Do you come out to the house?', a: 'Yes. We do call-outs from Port Shepstone along the South Coast and inland. Many router problems can also be fixed remotely if the internet is working.' },
      { q: 'How much does it cost to fix WiFi?', a: 'It depends on the cause. We confirm the call-out cost upfront before we come out, and quote any parts (like a new router) before fitting them.' },
    ],
    whatsapp: 'Hi, my WiFi is not working. Can you help? My area is: ',
  },

  'slow-internet': {
    name: 'Slow internet',
    summary: 'Paying for fast internet but videos buffer and pages crawl? Find out where the speed is going.',
    metaTitle: 'Slow Internet or Slow WiFi? Fix It in Port Shepstone & South Coast',
    metaDescription:
      'Internet slow, videos buffering or WiFi speed far below what you pay for? Quick checks, plus local technicians to fix slow internet in Port Shepstone and the South Coast.',
    h1: 'Slow internet or slow WiFi? Get the speed you pay for',
    intro: [
      'Slow internet is one of the most common problems we see. Often the line is fine and the speed is being lost inside the house: an old router, a crowded WiFi channel, too many devices, or WiFi trying to reach through thick walls.',
      'Use the checks below to narrow it down. If it is still slow, we can test every part of your connection and fix the weak link.',
    ],
    checks: [
      { title: 'Run a speed test next to the router', text: 'Use speedtest.net or fast.com right next to the router, then in the room where it is slow. A big drop between the two points to WiFi coverage, not the line.' },
      { title: 'Test with a cable', text: 'If a laptop on a network cable gets full speed but WiFi does not, the router\'s WiFi is the bottleneck.' },
      { title: 'Count the devices', text: 'TVs streaming, phones backing up and game downloads all share the same connection. Pause big downloads and test again.' },
      { title: 'Restart the router', text: 'Routers slow down after weeks without a restart. Switch it off at the wall for 30 seconds.' },
      { title: 'Check your package', text: 'Make sure your package speed (e.g. 25 or 50 Mbps) matches what you are expecting, and that LTE data has not been throttled after a cap.' },
    ],
    whenToCall: [
      'Speed is slow even right next to the router or on a cable',
      'Speed is fine in one room but terrible elsewhere',
      'It slows down every evening or when everyone is home',
      'Your router is more than 4–5 years old or was the free one from the provider',
      'LTE speed is poor and you suspect weak signal',
    ],
    howWeFix: [
      'We measure speed at the line, at the router and in each room, then fix the weak point. That might be a better router, a mesh WiFi system, a network cable to the TV or office, or moving the router to a central spot.',
      'For LTE, we test the signal and can fit an outdoor antenna; for fibre, we check the line and router settings and tell you if your provider needs to fix something.',
    ],
    faqs: [
      { q: 'Why is my internet slow at night?', a: 'More people in your home (and your area) are online in the evening. If speed on a cable is fine but WiFi is slow, your router is struggling with many devices; if both are slow, it may be your provider or, on LTE, a busy tower.' },
      { q: 'Will a new router make my internet faster?', a: 'Often, yes — if your current router is old or the free basic one. A modern router or mesh system won\'t make the line faster than your package, but it gets that speed to your devices.' },
      { q: 'Is fibre or LTE faster?', a: 'Fibre is usually faster and much more stable. Where fibre is not available, a properly installed LTE antenna can make a big difference.' },
    ],
    whatsapp: 'Hi, my internet is very slow. Can you help? My area is: ',
  },

  'weak-wifi-signal': {
    name: 'WiFi doesn\'t reach every room',
    summary: 'WiFi fine in the lounge but weak in bedrooms, the garden or the flat out back? Fix the dead spots.',
    metaTitle: 'Weak WiFi Signal? WiFi Extenders & Mesh Installed | Port Shepstone',
    metaDescription:
      'WiFi doesn\'t reach the bedroom, garden or cottage? We install WiFi extenders, boosters, mesh WiFi and access points in Port Shepstone and on the South Coast.',
    h1: 'WiFi doesn\'t reach every room? Extenders, mesh and boosters installed properly',
    intro: [
      'One router in the corner of the house rarely covers everything — especially in double-storey homes, long single-storey homes, houses with thick walls, or properties with a cottage, pool area or office outside.',
      'Cheap plug-in WiFi boosters often make things worse. We work out where the signal drops and install the right fix: mesh WiFi, an access point with a cable back to the router, or an outdoor link to another building.',
    ],
    checks: [
      { title: 'Move the router', text: 'Get it out of cupboards, off the floor and away from the TV, fish tank or microwave. A high, central spot makes a big difference.' },
      { title: 'Use the 5 GHz network close by', text: 'If your router shows two networks, 5 GHz is faster nearby; 2.4 GHz reaches further but is slower.' },
      { title: 'Check the booster\'s position', text: 'A WiFi extender must be placed where the signal is still good — halfway, not in the dead room itself.' },
      { title: 'Restart everything', text: 'Restart the router and any extenders. Old extenders often lose their connection and need to be set up again.' },
    ],
    whenToCall: [
      'You need WiFi in an outbuilding, cottage, workshop or garden',
      'Your extender keeps disconnecting or makes everything slower',
      'You have a double-storey or large home',
      'Your CCTV cameras or smart TV keep losing WiFi',
    ],
    howWeFix: [
      'We do a quick WiFi survey of your property, then install mesh WiFi or access points where they are actually needed. Where possible, we run a network cable to the far point, which gives full speed rather than a weaker repeated signal.',
      'For separate buildings we use outdoor point-to-point links or buried cabling. Everything is set up on one network name, so your phone switches automatically as you walk around.',
    ],
    faqs: [
      { q: 'Is mesh WiFi better than a WiFi extender?', a: 'Usually, yes. Mesh systems work together as one network and hand your phone over smoothly. Basic extenders halve the speed and often create a second network name.' },
      { q: 'Can you get WiFi to my cottage or workshop?', a: 'Yes — with a network cable, an outdoor access point, or a wireless point-to-point link between the buildings.' },
      { q: 'Do I need to buy new equipment?', a: 'Not always. Sometimes moving the router and adjusting settings is enough. If equipment is needed, we quote it before installing.' },
    ],
    whatsapp: 'Hi, my WiFi doesn\'t reach all the rooms. Can you help? My area is: ',
  },

  'fibre-not-working': {
    name: 'Fibre not working',
    summary: 'Red LOS light, fibre router offline or just installed and nothing works? Here is what to do.',
    metaTitle: 'Fibre Not Working? Fibre Router Help Port Shepstone & South Coast',
    metaDescription:
      'Fibre down, red LOS light or new fibre not connecting? Quick checks and local technicians for fibre router setup and fibre problems in Port Shepstone and the South Coast.',
    h1: 'Fibre not working? Help with fibre routers and connections',
    intro: [
      'With fibre there are two boxes: the fibre box on the wall (the ONT, installed by the network) and your router. Knowing which one is unhappy tells you who can fix it.',
      'Use the checks below. If it is the router, the WiFi or the cabling inside your home, we can come and fix it. If it is the line, we help you log the right fault with your provider.',
    ],
    checks: [
      { title: 'Look at the fibre box (ONT)', text: 'A red "LOS" or "Alarm" light means no signal on the fibre line — that is a line fault for your provider. Do not unplug or bend the thin fibre cable.' },
      { title: 'Check the cable to the router', text: 'The network cable from the fibre box must go into the router\'s WAN / Internet port. Make sure both ends click in.' },
      { title: 'Restart both boxes', text: 'Switch off the fibre box and router, wait 30 seconds, switch the fibre box on first, then the router.' },
      { title: 'Check with your provider', text: 'Look for outage notices in your area or on your provider\'s app, and make sure the account is active.' },
    ],
    whenToCall: [
      'The fibre box is green but the router has no internet',
      'You switched providers and the router doesn\'t connect',
      'The fibre box is in the garage and you need the router elsewhere',
      'Your new fibre is installed but nothing in the house works yet',
    ],
    howWeFix: [
      'We set up and configure the router for your provider (PPPoE, VLAN or DHCP settings), check the WiFi and run neat cabling from the fibre box to where you actually need the router.',
      'If the problem is on the line itself, we confirm it with tests and tell you exactly what to report so your provider sends the right team.',
    ],
    faqs: [
      { q: 'What does the red LOS light mean?', a: 'LOS means "loss of signal" on the fibre line. It is a line fault that your fibre provider must fix. Report it to them with your account number.' },
      { q: 'Can I use my own router on fibre?', a: 'Usually, yes, if it has an Ethernet WAN port and supports your provider\'s settings. We can set it up for you.' },
      { q: 'Can you move my fibre router to another room?', a: 'Yes. We run a network cable from the fibre box to the new spot so the router sits centrally and the WiFi covers the house.' },
    ],
    whatsapp: 'Hi, my fibre is not working. Can you help? My area is: ',
  },

  'internet-down-load-shedding': {
    name: 'Internet down during load-shedding',
    summary: 'WiFi dies every time the power goes off? Keep your router, fibre and cameras running.',
    metaTitle: 'Internet Down During Load-shedding? Router UPS | Port Shepstone',
    metaDescription:
      'Lose WiFi every time the power goes out? We install router UPS and battery backup for fibre, WiFi and CCTV in Port Shepstone and the South Coast. Stay online.',
    h1: 'Internet goes down during load-shedding? Keep your WiFi on',
    intro: [
      'When the power goes off, your router and fibre box go off too — and in many areas, fibre itself keeps working during load-shedding. A small, correctly sized backup keeps you online for hours.',
      'It also protects your router from the power surges that often come when the electricity returns.',
    ],
    checks: [
      { title: 'Check if the fibre still works', text: 'In many areas fibre stays up during outages. If your neighbours with backup stay online, a router UPS will work for you too.' },
      { title: 'Check router power after outages', text: 'If the router does not come back on after the power returns, the power adapter may be damaged by a surge.' },
      { title: 'LTE users', text: 'Cell towers have their own batteries, but they can run out during long outages. A backup still keeps your router on for as long as the tower is up.' },
    ],
    whenToCall: [
      'You work from home and lose internet every outage',
      'Your CCTV cameras stop recording when the power goes off',
      'You want the fibre box, router and cameras all backed up',
      'Your router died after a power surge',
    ],
    howWeFix: [
      'We work out how much power your router, fibre box and cameras use, then install a mini DC UPS or a proper UPS sized for the hours you need, with surge protection.',
      'For businesses we can back up the full network cabinet, including switches, card machines and the CCTV recorder.',
    ],
    faqs: [
      { q: 'How long will a router UPS last?', a: 'A good mini DC UPS keeps a typical router and fibre box running for roughly 4–8 hours, depending on the equipment. We size it for your load-shedding schedule.' },
      { q: 'Does fibre work during load-shedding?', a: 'Often yes, as long as your router and fibre box have power. LTE also works while the cell tower\'s batteries last.' },
      { q: 'Can you back up CCTV cameras too?', a: 'Yes. Cameras and the recorder need more power, so we size a larger UPS or battery for them.' },
    ],
    whatsapp: 'Hi, my internet goes down during load-shedding. Can you help with a backup? My area is: ',
  },

  'cctv-not-working': {
    name: 'CCTV not working',
    summary: 'Cameras offline, can\'t view them on your phone, or nothing recorded when you needed it?',
    metaTitle: 'CCTV Not Working? CCTV Repairs & Installers | Port Shepstone',
    metaDescription:
      'CCTV cameras offline, can\'t view cameras on your phone or not recording? Local CCTV installers and repairs in Port Shepstone, Margate and the South Coast.',
    h1: 'CCTV not working? Get your cameras back online and recording',
    intro: [
      'Cameras only help if they are recording and you can see them when you need to. Common problems are cameras dropping off, the phone app no longer connecting after a router change, and recorders with a full or failed hard drive.',
      'Try the checks below. If your cameras are still offline, we can repair, reconfigure or upgrade the system — even if someone else installed it.',
    ],
    checks: [
      { title: 'Check the recorder (NVR/DVR)', text: 'Make sure the recorder is on and the screen shows the cameras. A beeping recorder often means a hard drive problem.' },
      { title: 'Did the router change?', text: 'A new router or new internet provider usually breaks remote phone viewing. The cameras still record, but the app can\'t reach them.' },
      { title: 'Check power after an outage', text: 'Load-shedding surges often damage camera power supplies. If several cameras went off at once, check the power.' },
      { title: 'Update the app', text: 'Update the viewing app on your phone and log in again.' },
    ],
    whenToCall: [
      'One or more cameras show "no signal" or "offline"',
      'You can\'t see your cameras on your phone any more',
      'The recorder is beeping or not saving footage',
      'Picture is blurry, dark at night or cameras were moved',
      'You want to add cameras or upgrade an old system',
    ],
    howWeFix: [
      'We test cameras, cabling, power and the recorder, replace what has failed, and set up secure remote viewing on your phone again after router or provider changes.',
      'We also add UPS backup so cameras keep recording through load-shedding, and can upgrade old analogue systems to clear IP cameras.',
    ],
    faqs: [
      { q: 'Can you fix CCTV someone else installed?', a: 'Yes. We work on most brands of cameras and recorders, whoever installed them.' },
      { q: 'Why can\'t I see my cameras on my phone any more?', a: 'Usually because the router or internet provider changed. The recorder needs to be reconnected to the new network and remote access set up again.' },
      { q: 'Do my cameras record during load-shedding?', a: 'Only if the recorder and cameras have backup power. We can add a UPS sized for your system.' },
    ],
    whatsapp: 'Hi, my CCTV cameras are not working. Can you help? My area is: ',
  },

  'slow-laptop-computer': {
    name: 'Slow laptop or computer',
    summary: 'Laptop takes forever to start, freezes or keeps showing pop-ups? Speed it up or get it repaired.',
    metaTitle: 'Slow Laptop or Computer? Laptop Repairs Port Shepstone & South Coast',
    metaDescription:
      'Slow laptop, virus pop-ups, broken screen or won\'t switch on? Computer and laptop repairs and upgrades in Port Shepstone, Margate and the South Coast.',
    h1: 'Slow laptop or computer? Laptop and PC repairs on the South Coast',
    intro: [
      'A laptop that takes ages to start or freezes all the time is usually fixable — often for much less than a new one. The most common fixes are an SSD upgrade, more memory, removing junk and viruses, or a clean reinstall.',
      'We also repair broken screens, keyboards, batteries and charging ports, and recover files from computers that won\'t start.',
    ],
    checks: [
      { title: 'Restart it properly', text: 'Use Restart (not just closing the lid). Windows updates often need a restart to finish.' },
      { title: 'Check storage space', text: 'If the C: drive is almost full, the computer slows right down. Delete large old downloads and empty the recycle bin.' },
      { title: 'Close what starts automatically', text: 'In Task Manager → Startup, disable apps you don\'t need running all the time.' },
      { title: 'Back up your files now', text: 'If the computer is very slow or making noises, copy important files to a flash drive or the cloud before it gets worse.' },
    ],
    whenToCall: [
      'It takes minutes to start or freezes regularly',
      'Pop-ups, strange toolbars or a possible virus',
      'Cracked screen, broken keyboard, battery won\'t charge',
      'It won\'t switch on and you need your files',
      'You need it set up for work: email, printer, WiFi and software',
    ],
    howWeFix: [
      'We diagnose the cause, then recommend the most cost-effective fix — an SSD and memory upgrade can make an older laptop feel new. We remove viruses, reinstall Windows cleanly and move your files across.',
      'We can help on-site around Port Shepstone, and many software problems can be fixed remotely.',
    ],
    faqs: [
      { q: 'Is it worth fixing an old laptop?', a: 'Often, yes. An SSD upgrade is one of the best-value repairs. We tell you honestly if a repair is not worth it.' },
      { q: 'Can you get my files off a laptop that won\'t start?', a: 'In most cases, yes, as long as the drive is not physically destroyed.' },
      { q: 'Can you set up a new laptop for me?', a: 'Yes. We move your files across and set up email, WiFi, printers and the software you use.' },
    ],
    whatsapp: 'Hi, my laptop/computer needs help. The problem is: ',
  },

  'poor-cellphone-signal': {
    name: 'Bad signal or no LTE at home',
    summary: 'No bars indoors, LTE router keeps dropping, or you live where fibre doesn\'t reach?',
    metaTitle: 'Bad Signal or Weak LTE at Home? Antenna Installation South Coast KZN',
    metaDescription:
      'Weak LTE, bad cellphone signal or no internet in rural areas? We install LTE/5G antennas and satellite internet around Port Shepstone, the South Coast and inland.',
    h1: 'Bad signal or weak LTE at home? Get a stable connection',
    intro: [
      'Hills, valleys, thick walls and distance from the tower all weaken mobile signal. On the South Coast and inland, it is common to have one bar indoors and full signal on the roof.',
      'An outdoor LTE/5G antenna aimed at the best tower can turn an unusable connection into a reliable one. Where there is no usable signal at all, satellite internet is the answer.',
    ],
    checks: [
      { title: 'Move the LTE router', text: 'Try it on a high windowsill facing the nearest tower, away from metal roofs and thick walls.' },
      { title: 'Check the signal bars', text: 'Most LTE routers show signal strength in their app or settings page. Note the reading in different spots.' },
      { title: 'Check the network', text: 'Compare with neighbours on other networks — sometimes a different network has a much better tower near you.' },
    ],
    whenToCall: [
      'LTE keeps dropping or is very slow',
      'You only get signal outside or on the roof',
      'You live on a farm or rural property far from the tower',
      'Fibre is not available in your area',
    ],
    howWeFix: [
      'We test signal from different towers and networks, then install a correctly aimed outdoor antenna with quality cable and set up your router for the best band.',
      'If mobile signal is too weak, we install satellite (VSAT) internet. Either way, we finish with WiFi that covers your home or business.',
    ],
    faqs: [
      { q: 'Will an LTE antenna really help?', a: 'In most weak-signal areas, yes — an outdoor antenna mounted high and aimed at the best tower often improves speed and stability dramatically.' },
      { q: 'Can you boost cellphone signal for calls?', a: 'We focus on internet. With good WiFi, most phones can make WiFi calls, which solves indoor call problems for many people.' },
      { q: 'What if there is no signal at all?', a: 'Then satellite internet is the reliable option. We install and align the dish and set up WiFi.' },
    ],
    whatsapp: 'Hi, I have bad signal / weak LTE at home. Can you help? My area is: ',
  },
};
