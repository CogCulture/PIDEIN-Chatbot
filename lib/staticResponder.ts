import {
  ABOUT_PIDEIN,
  POSITIONING,
  COMPETITORS,
  CONTENT_SOURCE_URL,
  PIDEIN_PRODUCTS,
  PRODUCT_CATEGORIES,
  DIY_SOLUTIONS,
} from "@/constants/pideinData";

// Fully static, zero-network response generator. No LLM, no embeddings, no
// database — every reply is assembled from the hardcoded facts in
// constants/pideinData.ts via keyword/intent matching. This keeps the
// prototype runnable with no API keys of any kind.

const SMALL_TALK_RE =
  /^(hi+|hey+|hello+|yo|namaste|hola|thanks|thank you|thankyou|ty|ok|okay|kk|cool|great|nice|awesome|bye|goodbye|good morning|good evening|good afternoon|how are you)\b[\s!.?]*$/i;

const THANKS_RE = /^(thanks|thank you|thankyou|ty)\b/i;
const BYE_RE = /^(bye|goodbye)\b/i;
const IDENTITY_RE = /\b(who are you|what('?s| is) your name|what can you do|what are you)\b/i;
const ABOUT_RE = /\b(what is pidein|who is pidein|about pidein|tell me about pidein|what does pidein do|company overview|what does pidein offer overall)\b/i;

// Comparison intent is checked before vertical keywords so a message like
// "how do you compare to Siemens on factory automation controllers" gets the
// positioning reply, not an incidental Factory Automation product blurb.
const COMPETITOR_NAME_RE = new RegExp(
  COMPETITORS.map((c) => c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"),
  "i"
);
const COMPETITOR_GENERIC_RE = /\b(competitor|competitors|alternative|alternatives|versus|\bvs\.?\b|compare(d)? to|better than)\b/i;

const VERTICAL_PATTERNS: [string, RegExp][] = [
  ["automotive", /\b(automotive|ev\b|electric vehicle|electric mobility|\bcar\b|vehicle|battery pack|powertrain)\b/i],
  ["hvac", /\b(hvac|heating|ventilation|air.?condition|cooling system|compressor|climate control)\b/i],
  ["infrastructure-ict", /\b(infrastructure|\bict\b|connectivity|interconnect|smart infrastructure|network(ing)? component)\b/i],
  ["factory-automation", /\b(factory automation|manufacturing|automation line|\brobot|sensing|machine vision|controller|production line|\bplc\b)\b/i],
];

const GENERAL_SOLUTIONS_RE =
  /\b(range of solutions|what (do|does) pidein offer|what products? does pidein|verticals|product portfolio|solutions? overview|what (all )?do you offer)\b/i;

const PRICING_RE = /\b(price|pricing|cost|how much|quote|quotation|bulk (pricing|discount))\b/i;

const PARTNERSHIP_RE =
  /\b(partner|partnership|partnering|\boem\b|distributor|distribution|reseller|dealer|channel|system integrator|become a partner)\b/i;

const TROUBLESHOOT_PATTERNS: [keyof typeof DIY_SOLUTIONS, RegExp][] = [
  ["equipment_not_powering", /\b(not powering|won'?t power|power(ing)? on|dead unit|not turning on|no power)\b/i],
  ["hvac_underperforming", /\b(hvac|air.?condition|cooling|compressor).{0,30}(underperform|not cooling|not working|weak|low output)\b/i],
  ["automation_line_fault", /\b(line fault|line stopped|unexpected stop|production (line )?stopped|automation.{0,20}fault)\b/i],
  ["automotive_component_issue", /\b(automotive|vehicle|ev).{0,30}(issue|problem|fail|fault)\b/i],
];

const GENERIC_TROUBLE_RE = /\b(not working|broken|fault|faulty|issue|problem|trouble|support|ticket|repair|defective)\b/i;

function smallTalkReply(q: string, userName?: string): string {
  const name = userName ? ` ${userName}` : "";
  if (THANKS_RE.test(q)) {
    return "You're welcome! Let me know if there's anything else about PIDEIN's solutions I can help with.";
  }
  if (BYE_RE.test(q)) {
    return "Thanks for stopping by. Reach out anytime you have a question about PIDEIN's solutions.";
  }
  return `Hello${name}! I'm ARC, PIDEIN's digital solutions assistant. I can help you explore our solutions across **Automotive**, **HVAC**, **Infrastructure & ICT**, and **Factory Automation**, or connect you with the right team for quotes, support, or partnerships. What can I help you with today?`;
}

function identityReply(): string {
  return "I'm ARC, PIDEIN's digital solutions assistant. I can answer questions about PIDEIN's Automotive, HVAC, Infrastructure & ICT, and Factory Automation solutions, help you request a quote, raise a support ticket, or connect you with the right team.";
}

function aboutReply(): string {
  return `${ABOUT_PIDEIN} We're ${POSITIONING}\n\nOur core verticals are **Automotive**, **HVAC**, **Infrastructure & ICT**, and **Factory Automation**.\n\n[Learn more](action:${CONTENT_SOURCE_URL})`;
}

function verticalReply(key: string): string {
  const cat = PRODUCT_CATEGORIES.find((c) => c.key === key);
  if (!cat) return fallbackReply();
  const products = PIDEIN_PRODUCTS.filter((p) => p.category === key).slice(0, 2);
  let text = `**${cat.name}**: ${cat.desc}\n\n`;
  if (products.length) {
    text += products.map((p) => `- **${p.name}**: ${p.description}`).join("\n") + "\n\n";
  }
  text += `[Learn more](action:${cat.link})`;
  return text;
}

function allVerticalsReply(): string {
  const list = PRODUCT_CATEGORIES.map((c) => `- **${c.name}**: ${c.desc}`).join("\n");
  return `PIDEIN offers solutions across four verticals:\n\n${list}\n\nWhich one would you like to explore?`;
}

function pricingReply(): string {
  return "Solution pricing depends on your specific requirements, so I don't have fixed prices to share here. The fastest way to get a tailored quote is via **Request a Quote** in the menu: share your solution of interest, estimated quantity, and timeline, and our team will follow up with a customised proposal.";
}

function partnershipReply(): string {
  return `PIDEIN works with OEMs and component manufacturers, system integrators and technology partners, industry consultants and channel partners, and engineering professionals across Automotive, HVAC, Infrastructure & ICT, and Factory Automation.\n\nEngagements typically start with a technical and commercial discussion to scope requirements. Share your company, region, and area of interest via **Speak with a Specialist → Partnership & OEM**, and the PIDEIN partner engagement team will follow up.\n\n[Visit PIDEIN](action:${CONTENT_SOURCE_URL})`;
}

function troubleshootingReply(key: keyof typeof DIY_SOLUTIONS): string {
  const sol = DIY_SOLUTIONS[key];
  const steps = sol.steps.map((s, i) => `${i + 1}. ${s}`).join("\n");
  return `**${sol.title}**\n\n${steps}\n\nIf this doesn't resolve it, raise a support ticket via **Technical Support** in the menu.`;
}

function genericTroubleshootingReply(): string {
  return "I'm sorry to hear you're running into an issue. For the fastest resolution, please raise a support ticket via **Technical Support** in the menu with the product name, serial number (if available), and a description of the issue. Our team will follow up.";
}

function competitorReply(): string {
  return "I can't speak to specific other providers, but I can tell you what sets PIDEIN apart: deep engineering heritage, India-specific manufacturing and support, proven reliability across Automotive, HVAC, Infrastructure & ICT, and Factory Automation, and the backing of Panasonic's broader technology ecosystem. Want to explore how PIDEIN fits your specific requirement?";
}

function fallbackReply(): string {
  return "I'm here to help with PIDEIN's **Automotive**, **HVAC**, **Infrastructure & ICT**, and **Factory Automation** solutions! You can also use the menu for quotes, technical support, or to speak with a specialist. What would you like to explore?";
}

export function generateReply(userMessage: string, userName?: string): string {
  const q = (userMessage || "").trim();
  const ql = q.toLowerCase();

  if (!q) return fallbackReply();
  if (SMALL_TALK_RE.test(q)) return smallTalkReply(q, userName);
  if (IDENTITY_RE.test(ql)) return identityReply();
  if (COMPETITOR_NAME_RE.test(q) || COMPETITOR_GENERIC_RE.test(ql)) return competitorReply();

  // Specific troubleshooting symptoms are checked before generic vertical
  // keywords — a message like "HVAC system not cooling properly" should get
  // the DIY troubleshooting steps, not a generic HVAC product blurb, even
  // though it also contains the vertical name "HVAC".
  for (const [key, re] of TROUBLESHOOT_PATTERNS) {
    if (re.test(ql)) return troubleshootingReply(key);
  }

  // Vertical-specific keywords are checked before the generic ABOUT_RE —
  // "tell me about PIDEIN HVAC solutions" contains the substring "tell me
  // about PIDEIN" (which ABOUT_RE would otherwise match) but the user is
  // asking about a specific vertical, which is the more useful/specific reply.
  for (const [key, re] of VERTICAL_PATTERNS) {
    if (re.test(ql)) return verticalReply(key);
  }

  if (ABOUT_RE.test(ql)) return aboutReply();
  if (GENERAL_SOLUTIONS_RE.test(ql)) return allVerticalsReply();
  if (PRICING_RE.test(ql)) return pricingReply();
  if (PARTNERSHIP_RE.test(ql)) return partnershipReply();
  if (GENERIC_TROUBLE_RE.test(ql)) return genericTroubleshootingReply();

  return fallbackReply();
}
