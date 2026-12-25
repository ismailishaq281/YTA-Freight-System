import { Plane, Ship, Truck, FileCheck2, Warehouse, HardHat } from 'lucide-react';

export type ServiceDef = {
  slug: string;
  title: string;
  short: string;
  icon: typeof Plane;
  intro: string;
  features: string[];
  process: { step: string; detail: string }[];
  faq: { q: string; a: string }[];
};

export const SERVICES: ServiceDef[] = [
  {
    slug: 'air-freight',
    title: 'Air Freight',
    short: 'Express & consolidated airfreight worldwide via KHI, LHE and ISB.',
    icon: Plane,
    intro:
      'Scheduled consolidations and direct charters out of Jinnah International (KHI), Allama Iqbal (LHE) and Islamabad (ISB) — connecting Pakistani exporters with 90+ airports across the Middle East, EU, UK, US and Far East.',
    features: [
      'Daily consolidations to DXB, DOH, LHR, FRA, JFK and HKG',
      'Temperature-controlled & pharma lanes (CEIV-aligned agents)',
      'Dangerous Goods handling by IATA-certified staff',
      'Door-to-door service with pickup from anywhere in Pakistan',
      'Airline-neutral rates — we book the best, not the house carrier',
      'Online AWB tracking and proactive milestone alerts',
    ],
    process: [
      { step: 'Enquiry & rate', detail: 'Share dimensions and ready date — you get an all-in airfreight quote within 2 working hours.' },
      { step: 'Pickup & docs', detail: 'Our team collects the cargo, builds the AWB, HAWB and export documents.' },
      { step: 'Export clearance', detail: 'In-house brokers clear the shipment via WeBOC/PSW and tender to the airline.' },
      { step: 'Flight & tracking', detail: 'Live milestones from uplift to arrival, shared through email + the YTA portal.' },
      { step: 'Delivery', detail: 'Destination agent handles import clearance and last-mile to the consignee.' },
    ],
    faq: [
      { q: 'How fast can airfreight leave Karachi?', a: 'Same-day tender is possible if cargo reaches our warehouse before 13:00 PKT.' },
      { q: 'Do you handle perishables?', a: 'Yes — textiles, pharma, fresh produce and halal meat are routine lanes for us.' },
      { q: 'Can you issue a HAWB in our name?', a: 'Absolutely — neutral HAWBs can be issued for freight forwarders and NVOCCs.' },
    ],
  },
  {
    slug: 'sea-freight',
    title: 'Sea Freight (FCL / LCL)',
    short: 'FCL and LCL via Karachi Port, Port Qasim and Gwadar to 500+ global ports.',
    icon: Ship,
    intro:
      'Contracted allocations on 12 major shipping lines out of KICT, SAPT, QICT and PICT give us fast confirmations on standard, reefer and OOG containers to every major gateway worldwide.',
    features: [
      'FCL in 20’, 40’, 40’HC, reefer, flatrack and open-top equipment',
      'Weekly LCL consolidations to Dubai, Jebel Ali, Dammam, Hamburg and NY',
      'NVOCC bills of lading in our own house format (YTAB/HBL)',
      'Free time negotiation and reefer pre-trip inspections',
      'VGM declaration and shipping instructions handled in-house',
      'Pre-shipment and cargo insurance arranged on request',
    ],
    process: [
      { step: 'Booking', detail: 'We confirm space with the best-fit carrier and issue a booking within 24 hours.' },
      { step: 'Container & stuffing', detail: 'Empty pickup, factory or warehouse stuffing, sealing and photographs.' },
      { step: 'Customs & gate-in', detail: 'Export clearance, VGM, SI and gate-in before cut-off at KICT/SAPT/QICT.' },
      { step: 'Sail & tracking', detail: 'Ocean tracking and T/S monitoring to destination, with ETA refreshes.' },
      { step: 'Destination', detail: 'Our overseas partners handle import clearance and inland delivery.' },
    ],
    faq: [
      { q: 'Do you sign as carrier on your HBL?', a: 'Yes — we operate as an NVOCC and issue our own house bills.' },
      { q: 'Minimum chargeable for LCL?', a: 'One CBM / 1,000 kg, whichever is higher. Smaller cargo can be sent airfreight or courier.' },
      { q: 'Can you handle hazardous sea shipments?', a: 'Yes for IMO Classes 2, 3, 4, 6, 8 and 9 subject to line acceptance.' },
    ],
  },
  {
    slug: 'land-transport',
    title: 'Land Transport',
    short: 'Nationwide trucking and Afghan Transit Trade (ATT) corridor services.',
    icon: Truck,
    intro:
      'A 200+ vehicle partner fleet covering every industrial city in Pakistan, plus full Afghan Transit Trade documentation to Kabul, Kandahar, Mazar-e-Sharif and Central Asia via Torkham and Chaman.',
    features: [
      'Flatbed, container trailer, high-cube and bonded carrier options',
      'Afghan Transit Trade (ATT) — end-to-end documentation & bonding',
      'Dedicated loads from KHI port to LHE, ISB, FSD, PEW and QTA',
      'LTL / part-load consolidations on major lanes 3x/week',
      'GPS tracking on every vehicle, live ETA sharing',
      'Specialised low-bed trailers for ODC and project moves',
    ],
    process: [
      { step: 'Order', detail: 'Pickup and drop-off addresses, cargo type and weight — we quote and confirm the truck.' },
      { step: 'Dispatch', detail: 'Driver details and GPS link shared before loading; HSE briefing completed.' },
      { step: 'In-transit', detail: 'Live GPS, checkpoint updates and proactive alerts if ETA slips.' },
      { step: 'Delivery & POD', detail: 'Signed POD and e-receipts filed to your portal within 24 hours of delivery.' },
    ],
    faq: [
      { q: 'Is cargo insured in transit?', a: 'Standard carrier liability applies; full all-risk insurance is available on request.' },
      { q: 'Do you operate at night?', a: 'Yes — 24/7 dispatch on the Karachi–Lahore–Islamabad corridor.' },
      { q: 'How is ATT bonding handled?', a: 'We lodge the T1 and arrange bonded carrier escort right through to the Afghan border.' },
    ],
  },
  {
    slug: 'customs-clearance',
    title: 'Customs Clearance',
    short: 'Licensed WeBOC/PSW brokerage for sea, air and land shipments.',
    icon: FileCheck2,
    intro:
      'In-house licensed customs agents handle every GD type — Home Consumption, Bonded, Re-export, Temporary Import, DTRE, EOU, Baggage and Transit — through WeBOC and the Pakistan Single Window (PSW).',
    features: [
      'Licensed WeBOC/PSW broker across Karachi, Lahore and Islamabad',
      'HS classification, valuation ruling and SRO application support',
      'Rebate, duty drawback and DTRE schemes',
      'FTA/PTA preferential clearance (China, Malaysia, Sri Lanka, Indonesia, Turkey)',
      'Examination handling, assessment follow-up and OOC coordination',
      'Post-clearance audit (PCA) and valuation dispute representation',
    ],
    process: [
      { step: 'Document check', detail: 'We review the invoice, packing list, BL/AWB, COO and any permits before filing.' },
      { step: 'GD filing', detail: 'GD lodged in WeBOC/PSW with correct HS code and valuation.' },
      { step: 'Assessment', detail: 'Our team follows the examination and assessment counters daily until out-of-charge.' },
      { step: 'Delivery order', detail: 'DO collected, terminal charges settled, and container released for transport.' },
    ],
    faq: [
      { q: 'How long is average sea clearance?', a: 'Green-channel GDs clear the same day; red/yellow typically 1–3 working days.' },
      { q: 'Do you handle DTRE and EOU?', a: 'Yes — end-to-end from scheme approval to annual audits.' },
      { q: 'Can you file a valuation review?', a: 'Yes — we routinely represent importers before the Directorate of Valuation.' },
    ],
  },
  {
    slug: 'warehousing',
    title: 'Warehousing & Distribution',
    short: 'Bonded and general storage, pick-pack and last-mile across Pakistan.',
    icon: Warehouse,
    intro:
      'Two in-house facilities — a 45,000 sq ft bonded warehouse at Port Qasim and a 60,000 sq ft distribution hub at Super Highway, Karachi — plus partner facilities in Lahore and Islamabad.',
    features: [
      'Bonded & general storage, racked and block-stacked',
      'Pick, pack, label and kitting for e-commerce and retail',
      'Reverse logistics and returns processing',
      'B2B distribution to every major city in Pakistan',
      'Barcode / RFID inventory management, real-time dashboards',
      '24/7 CCTV, armed security, and insured premises',
    ],
    process: [
      { step: 'Inbound', detail: 'ASN received, truck slotted, unloading and quality check photographed.' },
      { step: 'Putaway', detail: 'Barcode scan to bin location; live stock visible in your dashboard within 2 hours.' },
      { step: 'Order & pick', detail: 'Orders imported via API or CSV, picked, packed and QC’d by trained operators.' },
      { step: 'Dispatch', detail: 'Same-day dispatch cut-off at 16:00 PKT via our 3PL last-mile partners.' },
    ],
    faq: [
      { q: 'Do you integrate with Shopify / WooCommerce?', a: 'Yes — REST API, Shopify, WooCommerce and Daraz connectors available.' },
      { q: 'How are storage charges calculated?', a: 'Per pallet-day or per cubic-metre-day, billed monthly in arrears.' },
      { q: 'Minimum contract?', a: 'Three months for racked storage; one-off storage available on bonded.' },
    ],
  },
  {
    slug: 'project-cargo',
    title: 'Project Cargo & Heavy Lift',
    short: 'ODC, breakbulk and turnkey project logistics for industry and energy.',
    icon: HardHat,
    intro:
      'From a 48-metre wind-turbine blade to a 120-tonne transformer, we plan and execute oversized and heavy-lift moves end-to-end — route survey, permits, specialised trailers, breakbulk chartering and on-site supervision.',
    features: [
      'Route surveys and permit coordination with NHA, motorway police and local authorities',
      'Hydraulic axle (SPMT), low-bed, extendable trailers up to 150 T',
      'Breakbulk, Ro-Ro and part-charter sea options',
      'In-plant rigging, lifting-plan review and crane coordination',
      'Import clearance under project SRO / temporary import schemes',
      'Dedicated project manager and daily progress reporting',
    ],
    process: [
      { step: 'Feasibility', detail: 'Survey route, bridges and turning radii; produce a method statement and schedule.' },
      { step: 'Permits & lift plan', detail: 'Secure NHA/motorway permits; engineer-approved lift and lashing plan.' },
      { step: 'Execution', detail: 'Escorted convoy, night moves if required, 24/7 control room coverage.' },
      { step: 'Handover', detail: 'On-site unloading, positioning and signed handover with photos and report.' },
    ],
    faq: [
      { q: 'What is your heaviest single lift?', a: 'We have successfully moved a 185-tonne transformer from KPT to Jamshoro.' },
      { q: 'Do you handle wind-energy cargo?', a: 'Yes — blades, hubs, nacelles and towers from KPT to Thar and Jhimpir wind corridors.' },
      { q: 'Do you provide insurance for project moves?', a: 'Yes — project-specific all-risk cargo and transit insurance is arranged with top local insurers.' },
    ],
  },
];

export const getService = (slug?: string) => SERVICES.find((s) => s.slug === slug);
