import { siteConfig } from '../config/siteConfig';
import { ServiceCategoryInfo, ServiceItem } from '../types';

export const SERVICE_CATEGORIES: ServiceCategoryInfo[] = [
  {
    id: 'electrical',
    name: 'Electrical Services',
    shortName: 'Electrical',
    summary:
      'Safe residential wiring, ceiling fan mounting, switchboard diagnostics, and indoor lighting setups.',
  },
  {
    id: 'plumbing',
    name: 'Plumbing Services',
    shortName: 'Plumbing',
    summary:
      'Leak detection, tap and valve replacements, bathroom pipework, and domestic water motor installations.',
  },
  {
    id: 'inverter',
    name: 'Inverter Services',
    shortName: 'Inverter',
    summary:
      'Home backup inverter wiring, battery health checkups, and rapid fault troubleshooting.',
  },
  {
    id: 'home-repairs',
    name: 'Home Repairs',
    shortName: 'Home Repairs',
    summary:
      'Preventive household upkeep, minor fixture fixes, and clean residential appliance installations.',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  // ELECTRICAL SERVICES
  {
    id: 'electrical-wiring',
    categoryId: 'electrical',
    categoryLabel: 'Electrical Services',
    indexNumber: '01',
    title: 'Electrical wiring',
    description:
      'Complete room rewiring, circuit load balancing, MCB upgrades, and concealed fault tracing for safe residential power.',
    typicalVisitTime: '90–180 min visit',
    imageSrc: siteConfig.images.electrical,
    imageAlt: 'Residential electrical wiring and clean wall circuit controls',
    imageObjectPosition: 'center center',
  },
  {
    id: 'fan-installation',
    categoryId: 'electrical',
    categoryLabel: 'Electrical Services',
    indexNumber: '02',
    title: 'Fan installation',
    description:
      'Balanced mounting and regulator wiring for ceiling fans, wall-mounted fans, and bathroom exhaust units.',
    typicalVisitTime: '45–60 min visit',
    imageSrc: siteConfig.images.hero,
    imageAlt: 'Home technician inspecting electrical distribution and ceiling fixtures',
    imageObjectPosition: 'right center',
  },
  {
    id: 'switch-socket-repairs',
    categoryId: 'electrical',
    categoryLabel: 'Electrical Services',
    indexNumber: '03',
    title: 'Switch and socket repairs',
    description:
      'Replacement of burnt or loose wall sockets, modular switchboard plates, dimmer modules, and heavy-appliance power points.',
    typicalVisitTime: '30–60 min visit',
    imageSrc: siteConfig.images.electrical,
    imageAlt: 'Modern white residential switches and wall sockets',
    imageObjectPosition: 'right center',
  },
  {
    id: 'lighting-installation',
    categoryId: 'electrical',
    categoryLabel: 'Electrical Services',
    indexNumber: '04',
    title: 'Lighting installation',
    description:
      'Precision installation of recessed LED downlights, pendant lamps, under-cabinet strips, and outdoor security fixtures.',
    typicalVisitTime: '45–90 min visit',
    imageSrc: siteConfig.images.electrical,
    imageAlt: 'Recessed ceiling LED lighting in a bright contemporary home',
    imageObjectPosition: 'left top',
  },

  // PLUMBING SERVICES
  {
    id: 'tap-repairs',
    categoryId: 'plumbing',
    categoryLabel: 'Plumbing Services',
    indexNumber: '05',
    title: 'Tap repairs',
    description:
      'Repair and replacement of dripping mixer taps, worn ceramic cartridges, angle valves, and kitchen sink faucets.',
    typicalVisitTime: '30–45 min visit',
    imageSrc: siteConfig.images.plumbing,
    imageAlt: 'Brushed chrome bathroom tap and clean ceramic washbasin',
    imageObjectPosition: 'center top',
  },
  {
    id: 'pipe-leakage-repairs',
    categoryId: 'plumbing',
    categoryLabel: 'Plumbing Services',
    indexNumber: '06',
    title: 'Pipe leakage repairs',
    description:
      'Accurate sealing and section replacement for leaking copper, CPVC, and PEX water supply or drainage lines.',
    typicalVisitTime: '60–120 min visit',
    imageSrc: siteConfig.images.plumbing,
    imageAlt: 'Neatly aligned copper and PEX residential water supply piping',
    imageObjectPosition: 'center bottom',
  },
  {
    id: 'bathroom-plumbing',
    categoryId: 'plumbing',
    categoryLabel: 'Plumbing Services',
    indexNumber: '07',
    title: 'Bathroom plumbing',
    description:
      'Flush tank servicing, shower mixer fitting, trap clearing, and washbasin drainage setup with leak testing.',
    typicalVisitTime: '60–120 min visit',
    imageSrc: siteConfig.images.plumbing,
    imageAlt: 'Contemporary bathroom sink plumbing and chrome fittings',
    imageObjectPosition: 'left center',
  },
  {
    id: 'water-motor-installation',
    categoryId: 'plumbing',
    categoryLabel: 'Plumbing Services',
    indexNumber: '08',
    title: 'Water motor installation',
    description:
      'Proper alignment, non-return valve fitting, and electrical cutoff connection for domestic booster and sump water pumps.',
    typicalVisitTime: '90–150 min visit',
    imageSrc: siteConfig.images.plumbing,
    imageAlt: 'Residential water supply lines and shut-off valves',
    imageObjectPosition: 'right bottom',
  },

  // INVERTER SERVICES
  {
    id: 'inverter-installation',
    categoryId: 'inverter',
    categoryLabel: 'Inverter Services',
    indexNumber: '09',
    title: 'Inverter installation',
    description:
      'Safe home inverter setup, dedicated backup line mapping to your distribution board, and load capacity verification.',
    typicalVisitTime: '90–150 min visit',
    imageSrc: siteConfig.images.inverter,
    imageAlt: 'Wall-mounted residential power inverter and tidy conduit wiring',
    imageObjectPosition: 'center top',
  },
  {
    id: 'battery-maintenance',
    categoryId: 'inverter',
    categoryLabel: 'Inverter Services',
    indexNumber: '10',
    title: 'Battery maintenance',
    description:
      'Terminal descaling, distilled water top-up, specific-gravity check, and charging voltage calibration for longer battery life.',
    typicalVisitTime: '45–60 min visit',
    imageSrc: siteConfig.images.inverter,
    imageAlt: 'Residential backup battery units neatly installed in a clean utility alcove',
    imageObjectPosition: 'left bottom',
  },
  {
    id: 'inverter-troubleshooting',
    categoryId: 'inverter',
    categoryLabel: 'Inverter Services',
    indexNumber: '11',
    title: 'Inverter troubleshooting',
    description:
      'Fast diagnostics for backup tripping, low-charging alarms, changeover relay faults, and overload shutdowns.',
    typicalVisitTime: '45–90 min visit',
    imageSrc: siteConfig.images.inverter,
    imageAlt: 'Residential inverter and circuit panel system diagnostics',
    imageObjectPosition: 'right center',
  },

  // HOME REPAIRS
  {
    id: 'general-home-maintenance',
    categoryId: 'home-repairs',
    categoryLabel: 'Home Repairs',
    indexNumber: '12',
    title: 'General home maintenance',
    description:
      'Scheduled preventive inspection of household electrical points, plumbing joints, hinges, and safety fixtures in one visit.',
    typicalVisitTime: '90–120 min visit',
    imageSrc: siteConfig.images.aboutTeam,
    imageAlt: 'VoltNest technicians reviewing a home maintenance checklist',
    imageObjectPosition: 'center top',
  },
  {
    id: 'minor-household-repairs',
    categoryId: 'home-repairs',
    categoryLabel: 'Home Repairs',
    indexNumber: '13',
    title: 'Minor household repairs',
    description:
      'Dependable fixes for wall mounts, curtain brackets, cabinet alignments, door latches, and everyday household hardware.',
    typicalVisitTime: '45–90 min visit',
    imageSrc: siteConfig.images.homeRepairs,
    imageAlt: 'Precision hand tools laid out cleanly on a mat for household repairs',
    imageObjectPosition: 'right bottom',
  },
  {
    id: 'appliance-installation',
    categoryId: 'home-repairs',
    categoryLabel: 'Home Repairs',
    indexNumber: '14',
    title: 'Appliance installation',
    description:
      'Clean hookup and testing for water purifiers, washing machines, geysers, kitchen chimneys, and countertop appliances.',
    typicalVisitTime: '60–90 min visit',
    imageSrc: siteConfig.images.homeRepairs,
    imageAlt: 'Technician installing and testing a modern household kitchen appliance',
    imageObjectPosition: 'center center',
  },
];
