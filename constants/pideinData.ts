// ─── CORE BRAND FACTS (verbatim) ────────────────────────────────────────────

export const ABOUT_PIDEIN =
  "Panasonic Industry and Energy India (PIDEIN) is the B2B business division of Panasonic, offering advanced technology, components and integrated solutions that support industrial innovation and business transformation.";

export const POSITIONING =
  "a technology-driven solutions partner enabling industrial progress through innovation, reliability and engineering excellence.";

// Primary buyers/users PIDEIN serves day to day.
export const CORE_AUDIENCES = [
  "Procurement & Purchase Teams",
  "R&D and Design Engineers",
  "Business & Technical Decision-Makers",
  "Manufacturing & Operations Teams",
];

// Broader ecosystem PIDEIN engages for partnerships, integration and distribution.
export const SECONDARY_AUDIENCE = [
  "OEMs and component manufacturers",
  "System integrators and technology partners",
  "Industry consultants and channel partners",
  "Engineering professionals and industry stakeholders",
];

// Recognized only so the bot can detect a competitor mention and decline to
// discuss it by name — these must NEVER be rendered in any bot-facing output.
export const COMPETITORS = [
  "Rockwell Automation",
  "Schneider Electric",
  "Siemens Digital Industries Software",
  "Mitsubishi Electric",
  "Omron Industrial Automation",
];

// Verified live (200 OK) regional Panasonic Industry site — the generic
// "www.panasonic.com/global/industry/" path is not a reachable page, so this
// is used as the main/fallback destination wherever a dedicated vertical page
// isn't confirmed to exist.
export const CONTENT_SOURCE_URL = "https://industry.panasonic.eu/";
export const INDUSTRIES_OVERVIEW_URL = "https://industry.panasonic.eu/industries";

export interface PideinProduct {
  name: string;
  model: string;
  category: string;
  price?: string;
  description: string;
  features: string[];
  useCases: string[];
  link: string;
}

export interface DIYSolution {
  title: string;
  steps: string[];
}

// ─── SOLUTIONS ───────────────────────────────────────────────────────────────

export const PIDEIN_PRODUCTS: PideinProduct[] = [
  // ─ Automotive ─
  {
    name: "PIDEIN EV Battery Pack Components",
    model: "EV-BPC",
    category: "automotive",
    price: "Contact for pricing",
    description: "Battery cells, modules, and thermal-management components engineered for electric-vehicle powertrains, built for durability and energy density in Indian operating conditions.",
    features: [
      "High energy-density cell chemistry",
      "Integrated thermal management",
      "Designed for automotive-grade reliability",
      "Supports modular pack architectures",
    ],
    useCases: ["Electric two-wheelers", "Electric passenger vehicles", "Commercial EV fleets"],
    link: "https://industry.panasonic.eu/industries/automotive-mobility",
  },
  {
    name: "PIDEIN Automotive Relays & Switches",
    model: "AUTO-RS",
    category: "automotive",
    price: "Contact for pricing",
    description: "Compact relays, switches, and connectors for automotive electrical systems, engineered for vibration resistance and long duty cycles.",
    features: [
      "High switching endurance",
      "Vibration and temperature resistant housing",
      "Compact footprint for space-constrained harnesses",
    ],
    useCases: ["Body control modules", "Powertrain control", "EV charging circuits"],
    link: "https://industry.panasonic.eu/industries/automotive-mobility",
  },

  // ─ HVAC ─
  {
    name: "PIDEIN Commercial HVAC Compressors",
    model: "HVAC-CC",
    category: "hvac",
    price: "Contact for pricing",
    description: "Energy-efficient compressors and heat-exchange components for commercial and industrial heating, ventilation, and air-conditioning systems.",
    features: [
      "High seasonal energy-efficiency ratio",
      "Variable-speed operation",
      "Engineered for continuous-duty commercial use",
    ],
    useCases: ["Commercial buildings", "Industrial cooling", "District HVAC systems"],
    link: "https://industry.panasonic.eu/industries",
  },
  {
    name: "PIDEIN Industrial Climate Control Systems",
    model: "HVAC-ICS",
    category: "hvac",
    price: "Contact for pricing",
    description: "Integrated climate-control systems for manufacturing environments requiring precise temperature and humidity control.",
    features: [
      "Precision temperature control",
      "Humidity management for cleanroom-adjacent environments",
      "Scalable for large facility footprints",
    ],
    useCases: ["Manufacturing plants", "Warehousing", "Process-sensitive production lines"],
    link: "https://industry.panasonic.eu/industries",
  },

  // ─ Infrastructure & ICT ─
  {
    name: "PIDEIN Infrastructure Connectivity Components",
    model: "ICT-CC",
    category: "infrastructure-ict",
    price: "Contact for pricing",
    description: "Connectors, interconnects, and infrastructure-grade components supporting resilient data and power connectivity for industrial and public infrastructure projects.",
    features: [
      "Rugged, long-life connector design",
      "Designed for high-reliability infrastructure deployments",
      "Supports scalable connectivity architectures",
    ],
    useCases: ["Smart infrastructure projects", "Industrial networking", "Public and private sector deployments"],
    link: "https://industry.panasonic.eu/industries/communication-infrastructure",
  },

  // ─ Factory Automation ─
  {
    name: "PIDEIN Factory Automation Controllers",
    model: "FA-CTRL",
    category: "factory-automation",
    price: "Contact for pricing",
    description: "Programmable controllers and sensing components for manufacturing automation, designed to improve line efficiency, quality, and uptime.",
    features: [
      "High-speed I/O processing",
      "Integration with common industrial communication protocols",
      "Built for continuous production-line duty",
    ],
    useCases: ["Assembly line automation", "Quality inspection systems", "Production monitoring"],
    link: "https://industry.panasonic.eu/industries/factory-automation",
  },
  {
    name: "PIDEIN Industrial Sensing & Vision Components",
    model: "FA-SV",
    category: "factory-automation",
    price: "Contact for pricing",
    description: "Sensors and machine-vision components that support precision, speed, and productivity improvements on manufacturing lines.",
    features: [
      "High-precision sensing",
      "Fast cycle-time compatible",
      "Designed for harsh factory-floor conditions",
    ],
    useCases: ["Robotic pick-and-place", "In-line quality checks", "Process monitoring"],
    link: "https://industry.panasonic.eu/industries/factory-automation",
  },
];

// ─── TROUBLESHOOTING GUIDES ─────────────────────────────────────────────────

export const DIY_SOLUTIONS: Record<string, DIYSolution> = {
  equipment_not_powering: {
    title: "Industrial Equipment Not Powering On",
    steps: [
      "**Check Power Supply**: Verify incoming supply voltage matches the equipment's rated input and that upstream breakers/fuses have not tripped.",
      "**Inspect Connectors**: Check that power and control connectors are fully seated and free of corrosion or damage.",
      "**Check Status Indicators**: Most PIDEIN components report fault states via status LEDs. Note the pattern and consult the product's technical documentation.",
      "**Controlled Restart**: Power down fully, wait 30 seconds, and restart to clear transient faults.",
      "**Escalate**: If the issue persists, raise a support ticket with the serial number and fault description for engineering follow-up.",
    ],
  },
  hvac_underperforming: {
    title: "HVAC System Underperforming",
    steps: [
      "**Check Filters & Airflow**: Confirm filters are clean and airflow is not restricted.",
      "**Verify Setpoints**: Confirm the controller setpoints match the intended operating profile.",
      "**Inspect Compressor Status**: Check for unusual noise, vibration, or error codes on the compressor control panel.",
      "**Review Load Conditions**: Significant changes in facility load or occupancy can affect perceived performance, so compare against baseline readings.",
      "**Escalate**: Contact technical support with the unit model and observed symptoms for further diagnosis.",
    ],
  },
  automation_line_fault: {
    title: "Automation Line Fault / Unexpected Stop",
    steps: [
      "**Check Fault Codes**: Read the controller's fault log for the specific error code reported.",
      "**Inspect Sensors**: Verify sensing and vision components are clean, aligned, and within their rated operating range.",
      "**Check Communication Links**: Confirm all automation network links (fieldbus/Ethernet) are active with no dropped connections.",
      "**Review Recent Changes**: Check whether a recent configuration, firmware, or mechanical change coincides with the fault.",
      "**Escalate**: Log a support ticket with the controller model and fault code for engineering support.",
    ],
  },
  automotive_component_issue: {
    title: "Automotive Component Performance Issue",
    steps: [
      "**Visual Inspection**: Check for visible damage, corrosion, or loose connections on the affected component.",
      "**Check Diagnostic Codes**: If integrated with a vehicle/system diagnostic bus, review reported fault codes.",
      "**Verify Operating Conditions**: Confirm the component is operating within its rated temperature and load range.",
      "**Document Batch/Serial Info**: Record the part's batch or serial number for traceability.",
      "**Escalate**: Raise a support ticket with the component details for engineering review.",
    ],
  },
};

// ─── SOLUTION CATEGORIES (VERTICALS) ────────────────────────────────────────

export const PRODUCT_CATEGORIES = [
  {
    name: "Automotive",
    desc: "Components and solutions supporting electric mobility and automotive innovation.",
    key: "automotive",
    link: "https://industry.panasonic.eu/industries/automotive-mobility",
    query: "Tell me about PIDEIN's automotive and EV component solutions.",
  },
  {
    name: "HVAC",
    desc: "Advanced technologies and components for heating, ventilation and air-conditioning systems.",
    key: "hvac",
    link: "https://industry.panasonic.eu/industries",
    query: "Tell me about PIDEIN's HVAC solutions.",
  },
  {
    name: "Infrastructure & ICT",
    desc: "Solutions enabling connectivity, infrastructure development and technological advancement.",
    key: "infrastructure-ict",
    link: "https://industry.panasonic.eu/industries/communication-infrastructure",
    query: "What infrastructure and ICT solutions does PIDEIN offer?",
  },
  {
    name: "Factory Automation",
    desc: "Components and technologies that improve manufacturing efficiency, automation and productivity.",
    key: "factory-automation",
    link: "https://industry.panasonic.eu/industries/factory-automation",
    query: "Tell me about PIDEIN's factory automation solutions.",
  },
];

// ─── PARTNER / OEM INFORMATION ───────────────────────────────────────────────

export const PARTNER_INFO = `
PIDEIN OEM & PARTNER ENGAGEMENT: GENERAL INFORMATION
Source: https://industry.panasonic.eu/

PIDEIN (Panasonic Industry and Energy India) works with OEMs and component manufacturers, system integrators and technology partners, industry consultants and channel partners, and engineering professionals and industry stakeholders to deliver components and integrated solutions across Automotive, HVAC, Infrastructure & ICT, and Factory Automation.

ENGAGEMENT MODEL:
- PIDEIN partners with OEMs and system integrators on joint engineering and solution deployment across its four verticals.
- Engagements typically start with a technical and commercial discussion to scope requirements before any partnership terms are discussed.

HOW TO ENQUIRE ABOUT PARTNERING WITH PIDEIN:
- Visit: https://industry.panasonic.eu/
- For partnership, OEM, or distribution enquiries, direct users to submit an enquiry so the relevant regional team can follow up. Do not provide a specific phone number or address unless it appears in the retrieved <context>.

IMPORTANT: Do NOT invent partner portal URLs, approval timelines, named partner companies, or registration steps that are not listed above or present in retrieved context. If someone asks to become a partner, direct them to submit an enquiry via the website and offer to collect their details for follow-up.
`;
