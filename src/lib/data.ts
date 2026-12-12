// Central content model for the Fewdot site.
// Status labels are intentionally honest: nothing is presented as generally
// available until it is.

export type ProductStatus = "Scope review" | "In development" | "Concept preview" | "Preview";

export type Product = {
  slug: string;
  name: string;
  short: string;
  status: ProductStatus;
  category: "AI & Creative" | "Communication & Security" | "Business Operations";
  icon: "sparkles" | "mail" | "key" | "users" | "id" | "image";
  tagline: string;
  description: string;
  hue: string; // tailwind-friendly gradient classes for visuals
  features: { title: string; body: string }[];
  audience: string[];
  principles: string[];
};

export const products: Product[] = [
  {
    slug: "dotspeaks",
    name: "Dotspeaks",
    short: "Business consulting and creative growth, in one guided platform.",
    status: "Scope review",
    category: "AI & Creative",
    icon: "sparkles",
    tagline: "Strategy, brand and growth — guided by people who have built brands.",
    description:
      "A proposed business consulting and creative growth platform spanning branding, marketing, sales, and strategy. Dotspeaks packages a decade of brand-building practice into structured playbooks, reviewed by humans.",
    hue: "from-violet-500 to-indigo-600",
    features: [
      { title: "Brand diagnostics", body: "Structured questionnaires that map positioning, audience and visual identity gaps." },
      { title: "Growth playbooks", body: "Step-by-step plans for launches, catalogues and marketplace presence." },
      { title: "Consultant review", body: "Every recommendation is reviewed by an experienced strategist before delivery." },
      { title: "Progress tracking", body: "Milestones and outcomes in one shared workspace with your team." },
    ],
    audience: ["Founders launching a D2C brand", "Marketing teams refreshing a brand", "Sales leaders planning growth"],
    principles: ["Human-reviewed advice", "Clear scope before commitment", "No invented benchmarks"],
  },
  {
    slug: "dotmails",
    name: "Dotmails",
    short: "Organized, accountable team correspondence.",
    status: "In development",
    category: "Communication & Security",
    icon: "mail",
    tagline: "Team email that knows who owns what.",
    description:
      "A focused communication workspace concept for organized, accountable team correspondence — shared inboxes, clear ownership and calm defaults.",
    hue: "from-sky-500 to-indigo-500",
    features: [
      { title: "Shared inboxes", body: "Route client and vendor threads to the right owner automatically." },
      { title: "Ownership & handoff", body: "Every conversation has an owner, a status and a visible history." },
      { title: "Templates", body: "Reusable, approved replies for quotes, briefs and delivery notes." },
      { title: "Focus modes", body: "Batch notifications so teams can do deep work between replies." },
    ],
    audience: ["Client-service teams", "Studios handling many briefs", "Operations & procurement"],
    principles: ["Accountability by default", "Privacy-first storage", "Calm notifications"],
  },
  {
    slug: "dotmask",
    name: "Dotmask",
    short: "Passwords and secrets with clear access controls.",
    status: "In development",
    category: "Communication & Security",
    icon: "key",
    tagline: "Every credential, owned and accounted for.",
    description:
      "A planned password and secrets workspace designed around clear access, responsible controls and audit-ready history for small and growing teams.",
    hue: "from-emerald-500 to-teal-600",
    features: [
      { title: "Shared vaults", body: "Group credentials by client, project or team with role-based access." },
      { title: "Access reviews", body: "Periodic prompts to confirm who still needs access to what." },
      { title: "Audit history", body: "See when a secret was created, viewed, rotated or shared." },
      { title: "Offboarding", body: "Revoke access across vaults in one step when people move on." },
    ],
    audience: ["IT & security leads", "Agencies managing client accounts", "Growing startups"],
    principles: ["Least-privilege access", "Transparent audit trail", "Security claims only once verified"],
  },
  {
    slug: "dot-crm",
    name: "Dot CRM",
    short: "Contacts, opportunities and shared context — without clutter.",
    status: "Concept preview",
    category: "Business Operations",
    icon: "users",
    tagline: "A customer workspace your whole team actually opens.",
    description:
      "A clear customer workspace concept for contacts, opportunities, activities, and shared context — shaped by years of managing 100+ brand relationships.",
    hue: "from-amber-500 to-orange-600",
    features: [
      { title: "Unified contacts", body: "People, companies and conversations in one clean timeline." },
      { title: "Simple pipelines", body: "Drag-and-drop opportunities with stages that match how you sell." },
      { title: "Activity context", body: "Notes, calls and files attached where the next person needs them." },
      { title: "Light reporting", body: "Weekly snapshots of pipeline health without spreadsheet gymnastics." },
    ],
    audience: ["Sales teams", "Agency account managers", "Founders doing sales"],
    principles: ["Clarity over feature count", "Your data stays yours", "Fast to learn"],
  },
  {
    slug: "dot-hrm",
    name: "Dot HRM",
    short: "Records, onboarding, leave and approvals for people teams.",
    status: "Concept preview",
    category: "Business Operations",
    icon: "id",
    tagline: "People operations, made humane and simple.",
    description:
      "A proposed people operations platform for employee records, onboarding, leave, and approvals — designed for teams like ours, with 35+ people across studio and office.",
    hue: "from-pink-500 to-rose-600",
    features: [
      { title: "Employee records", body: "A single, permissioned source of truth for every team member." },
      { title: "Onboarding flows", body: "Checklists that welcome new hires and keep paperwork on track." },
      { title: "Leave & attendance", body: "Requests, balances and calendars that everyone can see." },
      { title: "Approvals", body: "Clear, auditable approvals for leave, expenses and documents." },
    ],
    audience: ["HR & people ops", "Studio and production managers", "Small business owners"],
    principles: ["Respect for employee data", "Transparent approvals", "Mobile-friendly by default"],
  },
  {
    slug: "ai-commerce-studio",
    name: "AI Commerce Studio",
    short: "One product image, reviewed into a world of campaign directions.",
    status: "Preview",
    category: "AI & Creative",
    icon: "image",
    tagline: "Your product, faithfully. Every direction, reviewed.",
    description:
      "A creative workspace concept for turning clean product imagery into reviewed commerce variations — built on 1 lakh+ completed e-commerce and catalogue projects.",
    hue: "from-indigo-500 to-fuchsia-600",
    features: [
      { title: "Controlled style directions", body: "Minimal, editorial, lifestyle and seasonal looks with brand guardrails." },
      { title: "Original-to-output review", body: "Side-by-side comparison so the product itself is never altered." },
      { title: "Version history", body: "Every variation tracked, approved and exportable." },
      { title: "Marketplace-ready exports", body: "Crops and specs prepared for common marketplace listings." },
    ],
    audience: ["E-commerce brands", "Catalogue & marketplace teams", "Creative studios"],
    principles: ["Product fidelity first", "Human approval before publishing", "Clear usage rights"],
  },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);

export const solutions = [
  {
    slug: "commerce",
    label: "Commerce",
    title: "Turn product inputs into flexible creative systems.",
    body: "Start from a single approved product shot and build catalogue, marketplace and campaign assets that stay true to the product.",
    image: "/images/ecom-5.jpg",
    products: ["ai-commerce-studio", "dotspeaks"],
    points: ["Catalogue-standard and premium looks", "Marketplace-ready crops", "Human review on every output"],
  },
  {
    slug: "creative-teams",
    label: "Creative teams",
    title: "Keep briefs, reviews and approvals in one rhythm.",
    body: "Production know-how from thousands of shoots, turned into tools that help creative teams move from brief to approved asset faster.",
    image: "/images/studio-1.jpg",
    products: ["ai-commerce-studio", "dotmails"],
    points: ["Brief-to-delivery tracking", "Side-by-side review", "Shared, approved templates"],
  },
  {
    slug: "sales",
    label: "Sales",
    title: "Give every deal the context it deserves.",
    body: "Contacts, opportunities and conversations in one calm workspace — so follow-ups never fall through the cracks.",
    image: "/images/sales-1.jpg",
    products: ["dot-crm", "dotmails"],
    points: ["Simple, visual pipelines", "Activity history on every contact", "Accountable shared inboxes"],
  },
  {
    slug: "people-ops",
    label: "People ops",
    title: "Onboard, support and grow your people.",
    body: "Records, leave and approvals that are clear for managers and respectful for employees.",
    image: "/images/team-2.jpg",
    products: ["dot-hrm"],
    points: ["Guided onboarding", "Transparent leave balances", "Auditable approvals"],
  },
  {
    slug: "it-security",
    label: "IT & security",
    title: "Know who can access what — always.",
    body: "Shared vaults, access reviews and audit history for teams that handle client credentials every day.",
    image: "/images/work-1.jpg",
    products: ["dotmask", "dotmails"],
    points: ["Role-based vaults", "Periodic access reviews", "One-step offboarding"],
  },
];

export const legacy = [
  { title: "Breakbounce", tag: "Apparel campaign", image: "/fewdot/work/breakbounce.jpg", category: "Apparel" },
  { title: "Swiggy", tag: "Food & tabletop", image: "/fewdot/work/swiggy.jpg", category: "Food" },
  { title: "Dream11", tag: "Sports apparel", image: "/fewdot/work/dream-11.jpg", category: "Apparel" },
  { title: "Delishaas", tag: "Food campaign", image: "/fewdot/work/delicious.jpg", category: "Food" },
  { title: "Loom & Spin", tag: "Fashion catalogue", image: "/fewdot/work/loom-and-spin.jpg", category: "E-commerce" },
  { title: "FanCode", tag: "Digital content", image: "/fewdot/work/fancode.jpg", category: "Digital" },
  { title: "Minus One", tag: "Lifestyle editorial", image: "/fewdot/work/minus-one.jpg", category: "Apparel" },
  { title: "Ajio", tag: "E-commerce catalogue", image: "/fewdot/work/perfomax.jpg", category: "E-commerce" },
  { title: "Ginger · Lifestyle", tag: "Innerwear catalogue", image: "/fewdot/work/ginger.jpg", category: "E-commerce" },
];

export const services = [
  {
    title: "Production House",
    image: "/images/studio-1.jpg",
    items: [
      { name: "Creative shoot concept", body: "Unique themes, visual styles and storytelling techniques for distinctive content." },
      { name: "Pre-production", body: "Script development, location scouting, talent selection and equipment preparation." },
      { name: "Post-production", body: "Editing, colour grading, special effects and sound design." },
    ],
  },
  {
    title: "E-commerce",
    image: "/images/ecom-4.jpg",
    items: [
      { name: "Catalogue standard shoot", body: "Essential product images with clean, consistent setups." },
      { name: "Catalogue premium shoot", body: "Stylised setups and enhanced visual elements for premium presentation." },
      { name: "Video shoot", body: "Dynamic product video for a more immersive shopping experience." },
    ],
  },
  {
    title: "Digital Content",
    image: "/images/digital-1.jpg",
    items: [
      { name: "Content writing", body: "Written material that informs, engages and promotes your brand." },
      { name: "Product documentation", body: "Clear, instructive content that helps users understand products." },
      { name: "Infographics", body: "Concise visual explanations of complex ideas and data." },
    ],
  },
];

export const clients = [
  { name: "Myntra", src: "/fewdot/clients/a-01.png" },
  { name: "Jockey", src: "/fewdot/clients/b-01.png" },
  { name: "At Home", src: "/fewdot/clients/c-01.png" },
  { name: "Wildcraft", src: "/fewdot/clients/d-01.png" },
  { name: "Aditya Birla", src: "/fewdot/clients/e-01.png" },
  { name: "ICICI Bank", src: "/fewdot/clients/f-01.png" },
  { name: "Healofy", src: "/fewdot/clients/g-01.png" },
  { name: "Max", src: "/fewdot/clients/h-01.png" },
  { name: "Titan", src: "/fewdot/clients/i-01.png" },
  { name: "JBL", src: "/fewdot/clients/j-01.png" },
  { name: "Arvind", src: "/fewdot/clients/k-01.png" },
  { name: "Kushal's", src: "/fewdot/clients/l-01.png" },
  { name: "Lifestyle", src: "/fewdot/clients/m-01.png" },
  { name: "Flipkart", src: "/fewdot/clients/n-01.png" },
  { name: "Jabong", src: "/fewdot/clients/o-01.png" },
  { name: "Home Centre", src: "/fewdot/clients/p-01.png" },
  { name: "Indigo Nation", src: "/fewdot/clients/q-01.png" },
  { name: "Jealous 21", src: "/fewdot/clients/r-01.png" },
  { name: "Nilkamal", src: "/fewdot/clients/s-01.png" },
  { name: "Brigade", src: "/fewdot/clients/t-01.png" },
  { name: "Skult", src: "/fewdot/clients/u-01.png" },
  { name: "The Indian Garage Co", src: "/fewdot/clients/v-01.png" },
  { name: "Zomato", src: "/fewdot/clients/w-01.png" },
  { name: "Swiggy", src: "/fewdot/clients/x-01.png" },
  { name: "Crocodile", src: "/fewdot/clients/y-01.png" },
  { name: "Breakbounce", src: "/fewdot/clients/z-01.png" },
  { name: "Itsy Bitsy", src: "/fewdot/clients/zy-01.png" },
  { name: "Speedo", src: "/fewdot/clients/zz-01.png" },
];

export const stats = [
  { value: 10, suffix: "+", label: "Years of operation" },
  { value: 1, suffix: " Lakh+", label: "Projects completed" },
  { value: 100, suffix: "+", label: "Brands served" },
  { value: 35, suffix: "+", label: "Team members" },
];

export const timeline = [
  { year: "2006–11", title: "Visual Arts", body: "Training in visual communication, composition and production craft." },
  { year: "2011–13", title: "Myntra", body: "E-commerce imagery — where the systems behind great catalogues became clear." },
  { year: "2013", title: "Fewdot founded", body: "A Bengaluru production house for catalogue, creative imagery and video." },
  { year: "2013–24", title: "100+ brands", body: "1 lakh+ projects and 20+ brand launches across apparel, food and lifestyle." },
  { year: "Now", title: "Fewdot 2.0", body: "Turning production know-how into a connected family of AI and business products." },
];

export const articles = [
  {
    slug: "why-creative-systems-need-human-review",
    kicker: "Perspective",
    title: "Why creative systems need human review",
    excerpt: "Automation can multiply output. Judgment is what keeps that output on-brand, accurate and fair.",
    image: "/images/studio-3.jpg",
    minutes: 6,
    date: "Dec 2026",
  },
  {
    slug: "building-product-images-for-flexible-reuse",
    kicker: "Field guide",
    title: "Building product images for flexible reuse",
    excerpt: "How to shoot once and prepare a source image that works across catalogues, ads and AI-assisted variations.",
    image: "/images/ecom-1.jpg",
    minutes: 6,
    date: "Nov 2026",
  },
  {
    slug: "fewdot-reimagined",
    kicker: "Company",
    title: "Fewdot. Reimagined: preserving the work behind the change",
    excerpt: "A decade of production taught us where creative teams lose time. Here's what we're building next — and why.",
    image: "/images/studio-1.jpg",
    minutes: 6,
    date: "Oct 2026",
  },
];

export const faqs = [
  {
    q: "Is Fewdot still a creative production company?",
    a: "Yes. Creative Legacy preserves Fewdot's production history and portfolio, and our Bengaluru studio continues to serve brands. Current service availability is confirmed through the contact page.",
  },
  {
    q: "Which Fewdot products are available now?",
    a: "Each product carries a clear status — Preview, In development, Concept preview or Scope review. Nothing is marked available until it is. Join Fewdot Notes to hear when access opens.",
  },
  {
    q: "How is AI used responsibly?",
    a: "AI assists; people decide. Outputs are reviewed against the original before they are approved, product fidelity is protected, and usage rights are tracked for every asset.",
  },
  {
    q: "Do products share customer data?",
    a: "Products share a common identity, but each keeps its own product data. Data is not shared between products without explicit permission.",
  },
  {
    q: "Can I still explore historical portfolio work?",
    a: "Absolutely. The Creative Legacy section showcases selected work across apparel, food, e-commerce and digital content.",
  },
];

export const contact = {
  phone: "+91 97 4242 3838",
  phoneHref: "tel:+919742423838",
  email: "Vinay.pm@fewdot.co.in",
  company: "Fewdot Creative Solutions Pvt Ltd",
  address:
    "#27, 1st floor, Muneshwara Layout, Kudlu Rd, opp. BTR Garden, AECS Layout – A Block, Singasandra, Bengaluru, Karnataka 560068",
  linkedin: "https://www.linkedin.com/company/fewdot-creative-solution-pvt-ltd-/",
  instagram: "https://www.instagram.com/fewdot",
  facebook: "https://m.facebook.com/fewdotstudio/",
  founderLinkedin: "https://www.linkedin.com/in/vinay-pm",
};

export const nav = {
  products: products.map((p) => ({ label: p.name, href: `/products/${p.slug}`, desc: p.short, icon: p.icon, status: p.status })),
  solutions: solutions.map((s) => ({ label: s.label, href: `/solutions#${s.slug}`, desc: s.title })),
  company: [
    { label: "About", href: "/company", desc: "Our story from production house to products." },
    { label: "Founder", href: "/company#founder", desc: "Meet Vinay PM." },
    { label: "Vision & values", href: "/company#vision", desc: "What guides how we build." },
    { label: "Journey", href: "/company#journey", desc: "2006 to Fewdot 2.0." },
    { label: "Careers", href: "/company#careers", desc: "Build the next chapter with us." },
    { label: "Contact", href: "/contact", desc: "Talk to the Fewdot team." },
  ],
  resources: [
    { label: "Blog", href: "/resources", desc: "Perspectives and company updates." },
    { label: "Guides", href: "/resources#guides", desc: "Practical field guides." },
    { label: "Help", href: "/contact", desc: "Questions? We're here." },
  ],
};
