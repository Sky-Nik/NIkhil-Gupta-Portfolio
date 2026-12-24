// Single source of truth. Every string below is taken from Nikhil_Gupta_Resume.docx.

// Flip to true after running scripts/stitch-hero.py (creates public/hero/idle.* + intro.*).
export const HERO_VIDEO = true;

// Speech-bubble captions for the intro, shown while the browser keeps sound locked.
// `at` = seconds into intro.mp4 (printed by stitch-hero.py).
export const HERO_LINES = [
  { at: 4.7, text: "Hi!" }, // wave in the stand-up clip
  { at: 6.2, text: "Hey, I'm Nikhil. I've just finished my Master's in Business Analytics at Deakin — let me show you what I've built." },
  { at: 13.3, text: "" }, // he walks back to the desk
];

export const PROFILE = {
  name: "Nikhil Gupta",
  first: "Nikhil",
  initials: "NG",
  role: "Junior Business Analyst / Data Analyst",
  headline: "Business & Data",
  headlineAccent: "Analyst.",
  stack: "SQL · Python · Tableau · Power BI · Excel",
  heroDesc:
    "19 months as a full-time Business Analyst at Upride Networks, a Master of Business Analytics from Deakin, and a donor risk model built on 60,942 World Vision Australia records.",
  email: "nikhilgupta.au@gmail.com",
  phone: "+61 466 887 948",
  phoneHref: "tel:+61466887948",
  location: "Melbourne, VIC",
  visa: "Student visa, applying for Temporary Graduate visa (subclass 485)",
  resumeSummary:
    "Business and Data Analyst with 19 months of full-time Business Analyst experience at Upride Networks and a completed Master of Business Analytics from Deakin University. Uses SQL, Python, Power BI and Tableau to turn stakeholder requirements and messy data into models, dashboards and clear recommendations. Built a donor risk model and scoring app on 60,942 World Vision Australia records, selected for presentation to the client, and launched an artist booking marketplace that reached 30 sign-ups in its first two days.",
  github: "https://github.com/Sky-Nik",
  linkedin: "https://linkedin.com/in/nikhil-gupta-au",
  website: "https://www.nikhilgupta.org.in",
  resume: "/Nikhil_Gupta_Resume.docx",
  graduation: "Oct 2026",
};

// Social profiles shown in the hero and contact. Empty href = hidden.
export const SOCIALS: { name: string; href: string; icon: string }[] = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/nikhil-gupta-au/", icon: "linkedin" },
  { name: "GitHub", href: "https://github.com/Sky-Nik", icon: "github" },
  { name: "YouTube", href: "https://www.youtube.com/@SkyByNik", icon: "youtube" },
  { name: "Instagram", href: "https://www.instagram.com/nikhilgupta.au/", icon: "instagram" },
  { name: "Medium", href: "https://medium.com/@nikhil191199", icon: "medium" },
].filter((s) => s.href);

// Life outside work (from the previous portfolio's page of the same name).
export const LIFE = {
  intro: "Travel stories, photography, golf, flying, and scuba diving — the things that keep me curious when I step away from the data.",
  hero: { src: "/life/hero-cliffs.webp", alt: "Nikhil at the Pinnacles lookout, Phillip Island" },
  videos: [
    { id: "n-enEnAfaEM", title: "Dhanushkodi: The Last Road — ghost town, ocean and drone views" },
    { id: "II1CRQ961dw", title: "Unplanned adventure at Ramadevara Betta — Karnataka travel vlog" },
    { id: "DhDr0wACjng", title: "SkyByNik travel video" },
  ],
  gallery: [
    "travel-twelve-apostles", "flying-cockpit-gauges", "photography-koala", "golf-driving-range", "scuba-reef",
    "travel-lake-overlook", "flying-wing-coast", "photography-penguin", "travel-aerial-beach", "photography-sun",
    "flying-drone-launch", "travel-melbourne-zoo", "photography-goanna", "photography-ferris-wheel", "photography-car",
    "travel-family-roadtrip", "photography-aerial-melbourne", "flying-cockpit-selfie", "travel-aerial-campus", "travel-reservoir",
    "travel-gondola", "photography-twelve-apostles-2", "photography-twelve-apostles-3", "travel-yarra-boat", "travel-car-ocean",
    "flying-fort-aerial-1", "flying-marina-1", "flying-marina-2", "flying-headland", "flying-beach-aerial",
    "flying-pier-topdown", "flying-fort-aerial-2", "flying-mountain", "travel-apartment-complex", "flying-sandbar",
    "photography-full-moon", "photography-half-moon-1", "photography-half-moon-2",
  ],
};

export const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export type Skill = { n: number; sym: string; name: string; family: string; logo: string; projects: string[] };

export const SKILL_FAMILIES = ["Data & Programming", "Analysis & Reporting", "Tools", "Build", "Concepts"];

const S = (sym: string, name: string, family: string, logo: string, projects: string[] = []) => ({ sym, name, family, logo, projects });
export const SKILLS: Skill[] = [
  S("Sq", "SQL", "Data & Programming", "sql", ["ICE Entertainment"]),
  S("My", "MySQL", "Data & Programming", "mysql", ["ICE Entertainment"]),
  S("Py", "Python", "Data & Programming", "python", ["World Vision Australia", "Headstart", "JARVIS"]),
  S("Et", "ETL (Pentaho)", "Data & Programming", "etl", ["ICE Entertainment"]),
  S("Tb", "Tableau", "Analysis & Reporting", "tableau", ["GoodNews National Bookstore"]),
  S("Pb", "Power BI", "Analysis & Reporting", "powerbi", ["World Vision Australia"]),
  S("Ex", "Advanced Excel", "Analysis & Reporting", "excel", ["World Vision Australia"]),
  S("Pq", "Power Query", "Analysis & Reporting", "powerquery", ["World Vision Australia"]),
  S("Pp", "PowerPoint", "Analysis & Reporting", "slides"),
  S("Dv", "Data Visualisation", "Analysis & Reporting", "chart", ["GoodNews National Bookstore", "World Vision Australia"]),
  S("Cu", "ClickUp", "Tools", "clickup", ["World Vision Australia"]),
  S("Hs", "HubSpot (CRM)", "Tools", "hubspot"),
  S("Nx", "Next.js", "Build", "nextjs", ["Crackerjack", "Kerbside"]),
  S("Sb", "Supabase", "Build", "supabase", ["Crackerjack", "Kerbside"]),
  S("Cl", "Claude API", "Build", "claude", ["JARVIS"]),
  S("Ap", "Apify", "Build", "scrape", ["JARVIS"]),
  S("Lr", "Logistic Regression", "Concepts", "regression", ["World Vision Australia"]),
  S("Pm", "Predictive Modelling", "Concepts", "predict", ["Headstart", "World Vision Australia"]),
  S("Dw", "Data Warehousing", "Concepts", "warehouse", ["ICE Entertainment"]),
  S("Rq", "Requirements Gathering", "Concepts", "requirements", ["World Vision Australia", "Headstart"]),
  S("Fc", "Forecasting", "Concepts", "forecast", ["Upride Networks"]),
  S("Ag", "AI Agents", "Concepts", "agent", ["JARVIS", "Crackerjack"]),
  S("Sp", "Sprint Delivery", "Concepts", "sprint", ["World Vision Australia"]),
  S("Pa", "Pricing Analysis", "Concepts", "pricing", ["TapCraft Studio"]),
].map((s, i) => ({ n: i + 1, ...s }));

type Bar = { name: string; value: number; display: string; winner?: boolean };
export type Project = {
  id: string; index: string; title: string;
  /** Project mark: an image path (/logos/…) or a TechLogo icon key. */
  logo: string; kicker: string; category: string; description: string;
  features: string[]; tech: { name: string; logo: string }[];
  ui: "booking" | "tax" | "agents" | "dashboard" | "schema" | "ml" | "portfolio" | "simulation" | "network";
  impact: string;
  links: { href: string; label: string; download?: boolean }[];
  // Case-study page (/projects/[id]): every field optional, sections render only when present.
  problem?: string; outcome?: string; summary?: string;
  diagram?: { src: string; caption: string };
  keyNumbers?: { value: string; label: string }[];
  comparisons?: { metric: string; note: string; models: Bar[] }[];
  importance?: { feature: string; importance: number }[];
  methodology?: { title: string; detail: string }[];
  schema?: { name: string; rows: string; description: string }[];
  tableau?: string; // Tableau Public view path, embedded on the case-study page
};

const dl = (file: string, label: string) => ({ href: `/downloads/${file}`, label, download: true });

// Sources: Nikhil_Gupta_Resume.docx + the case studies from the previous portfolio's projects page.
export const PROJECTS: Project[] = [
  {
    id: "kerbside", index: "01", logo: "/logos/kerbside.svg", title: "Kerbside", kicker: "Tax & logbook app for rideshare drivers · Personal project", category: "Product", ui: "tax",
    impact: "Live web app · installs on any phone",
    description:
      "Built and launched Kerbside, a web app that keeps Australian Uber, DiDi and food-delivery drivers ready for tax time: weekly earnings with GST, receipts read straight from a phone photo, a 12-week car logbook, and BAS and tax reports ready to lodge.",
    features: ["BAS figures (G1, 1A, 1B) worked out", "Receipt photos read on the phone", "12-week car logbook", "Logbook vs cents-per-km, picked automatically", "Works offline · installs like an app", "Read-only link for your accountant"],
    tech: [{ name: "Next.js", logo: "nextjs" }, { name: "Supabase", logo: "supabase" }],
    links: [{ href: "https://kerbside-au.vercel.app", label: "Visit Kerbside" }],
    problem: "Rideshare drivers in Australia must register for GST from their first trip, lodge a BAS every quarter and keep a 12-week car logbook, but most track it all in shoeboxes and spreadsheets, and miss deductions or pay their accountant to untangle it.",
    outcome: "Launched kerbside-au.vercel.app: drivers fill in a week's earnings from one screenshot, snap receipts, and get BAS and tax-summary PDFs that line up with the ATO forms, plus a read-only link to send their accountant.",
    summary: "I built it end to end: the GST and car-expense rules for the 2026-27 year, a row-level-secured Supabase backend, in-browser OCR that reads receipt photos and earnings screenshots without sending them anywhere, and an offline-first installable app with push reminders for BAS due dates, open shifts and missing fuel receipts. The tax logic is covered by 40 automated tests.",
    diagram: { src: "/projects/kerbside-dashboard.webp", caption: "The Kerbside dashboard: a week's earnings by platform, what to set aside for tax, and reminders for what's due next." },
    keyNumbers: [{ value: "5", label: "platforms: Uber, DiDi, Uber Eats, DoorDash, HungryPanda" }, { value: "3", label: "lodge-ready PDF reports: BAS, tax summary, receipts" }, { value: "12", label: "week car logbook, with odometer photos" }, { value: "40", label: "automated tests on the tax rules" }],
    methodology: [
      { title: "Earnings & GST", detail: "Weekly earnings by platform, split into fares, tips, promotions and fees, with GST worked out the way the ATO expects for rideshare." },
      { title: "Receipts & bank import", detail: "Receipt photos and earnings screenshots read on the phone; a bank CSV import flags work expenses and payouts that were never entered." },
      { title: "Car logbook", detail: "Start and end a shift with odometer photos; fuel top-up readings fill any gaps, and the app picks logbook or cents-per-km, whichever saves more." },
      { title: "Reports & sharing", detail: "BAS, tax-summary and receipts PDFs, a full data export, and a read-only link an accountant can open without an account." },
    ],
  },
  {
    id: "crackerjack", index: "02", logo: "/logos/crackerjack.png", title: "Crackerjack", kicker: "Artist booking marketplace · Personal project", category: "Product", ui: "booking",
    impact: "30 sign-ups in the first two days",
    description:
      "Built and launched crackerjack.live in my spare time: a marketplace where event organisers in India find, book and pay live performers (DJs, bands, singers, photographers), with artist profiles, booking requests, quotes and contracts.",
    features: ["30 sign-ups in the first two days", "20 artists, 10 organisers", "Held-payment flow", "Tiered cancellation refunds", "Bill-splitting across up to 8 people", "“Jack”, an AI event planner"],
    tech: [{ name: "Next.js", logo: "nextjs" }, { name: "Supabase", logo: "supabase" }],
    links: [{ href: "https://crackerjack.live", label: "Visit crackerjack.live" }],
    problem: "Event organisers in India had no simple way to find, book and pay live performers (DJs, bands, singers and photographers) with clear quotes, contracts and protection for both sides.",
    outcome: "Launched crackerjack.live with artist profiles, booking requests, quotes and contracts. It reached 30 sign-ups (20 artists, 10 organisers) in the first two days after launch.",
    summary: "I designed a held-payment flow: the organiser pays up front and the fee is released to the artist only after both sides confirm the show. Around it sit tiered cancellation refunds, disputes, bill-splitting across up to 8 people, and “Jack”, an AI assistant that plans an event within budget.",
    diagram: { src: "/projects/crackerjack-home.webp", caption: "The crackerjack.live homepage: search for artists by skill, with Jack, the AI event planner, a tap away." },
    keyNumbers: [{ value: "30", label: "sign-ups in the first two days" }, { value: "20", label: "artists" }, { value: "10", label: "organisers" }, { value: "8", label: "people per split bill" }],
  },
  {
    id: "jarvis", index: "03", logo: "agent", title: "JARVIS", kicker: "Multi-agent AI assistant · Personal project", category: "AI & ML", ui: "agents",
    impact: "7 cooperating AI agents",
    description:
      "A voice-driven system of 7 AI agents: a daily job-data pipeline that scrapes Seek, LinkedIn and Indeed, a resume checker modelled on a 7-reviewer hiring panel, an application assistant that drafts fact-checked cover letters, and a finance agent that turns bank statements into weekly reports.",
    features: ["7 cooperating agents", "Scam & expired-post filter", "Never submits without approval", "Shared conversation memory", "Wake words + local TTS", "Next: Gmail & Telegram updates"],
    tech: [{ name: "Python", logo: "python" }, { name: "Claude API", logo: "claude" }, { name: "Apify", logo: "scrape" }],
    links: [],
    problem: "Job hunting means scanning several boards every day, filtering out scams and expired posts, tailoring each application and keeping track of money: repetitive work that eats the time needed to actually prepare.",
    outcome: "Built a voice-driven system of 7 AI agents that share one conversation memory and respond to wake words with local text-to-speech voices.",
    summary: "In progress: Gmail reply tracking and daily updates by email and Telegram bot. Planned: a social media agent to manage my accounts.",
    methodology: [
      { title: "Job pipeline", detail: "Daily scrape of Seek, LinkedIn and Indeed; scam and expired-post filter; each role scored against my skills." },
      { title: "Resume checker", detail: "Modelled on a 7-reviewer hiring panel; rejects any claim not in my verified master resume." },
      { title: "Application assistant", detail: "Drafts fact-checked cover letters and never submits without my approval." },
      { title: "Finance agent", detail: "Turns bank statement PDFs into weekly earnings, expenses, savings and subscription reports." },
    ],
  },
  {
    id: "ice", index: "04", logo: "warehouse", title: "ICE Entertainment", kicker: "Enterprise data warehouse · Academic project", category: "Business Analytics", ui: "schema",
    impact: "50,000+ records · 500 stores · 10 countries",
    description:
      "Reconciled disconnected sales and ERP systems into a dimensional data warehouse for a global retailer (500 stores, 10 countries), loading 50,000+ records through a 5-layer Pentaho ETL pipeline.",
    features: ["500 stores, 10 countries", "50,000+ records loaded", "5-layer ETL pipeline", "Star-schema model", "5 management questions answered", "Revenue, cost & margin by market"],
    tech: [{ name: "MySQL", logo: "mysql" }, { name: "Pentaho", logo: "etl" }, { name: "SQL", logo: "sql" }],
    links: [
      { href: "https://github.com/Sky-Nik/ICE-Entertainment-Data-Warehouse", label: "View on GitHub" },
      dl("ICE_Entertainment_Technical_Report.pdf", "Technical report"),
      dl("ICE_Entertainment_Star_Schema.pdf", "Star schema PDF"),
    ],
    problem: "ICE Entertainment's sales and ERP systems sat in separate databases with no shared structure, so leadership couldn't get a straight answer on revenue, cost, or margin across 500 stores in 10 countries without manual spreadsheet reconciliation.",
    outcome: "Designed and built a star-schema data warehouse that unified 50,000+ records from both systems into consistent fact and dimension tables, enabling direct SQL and BI queries for revenue, cost, and margin questions across store, product, and time.",
    summary: "ICE ran two disconnected systems (Informix for sales, Oracle for cost and inventory) and neither could tell leadership how profitable the business really was, by product, customer, or market. I designed and built a MySQL star-schema warehouse, driven by a five-layer Pentaho ETL pipeline, that unifies both systems into one source of truth so management can query revenue, cost, and margin directly.",
    diagram: { src: "/projects/ice-data-flow.svg", caption: "Five-layer ETL architecture: staging → integration → warehouse → presentation → access." },
    schema: [
      { name: "fact_sales", rows: "50,000", description: "One row per order line item: qty, revenue, cost, and margin in USD." },
      { name: "dim_date", rows: "10,592", description: "Calendar and fiscal attributes; fiscal year runs September to August." },
      { name: "dim_customer", rows: "5,000", description: "Customer demographics, location, and market segment with SCD Type 2 history." },
      { name: "dim_product", rows: "1,000", description: "Product catalogue with a 3-level hierarchy: Category → Type → Product." },
      { name: "dim_store", rows: "500", description: "Store locations with a 6-level geographic hierarchy." },
      { name: "dim_currency", rows: "175", description: "Monthly exchange rates for multi-currency to USD conversion." },
      { name: "dim_subscription", rows: "3,000", description: "Customer subscription packages and pricing." },
    ],
  },
  {
    id: "ecomove", index: "05", logo: "predict", title: "EcoMoveUS", kicker: "Demand forecasting · Machine learning", category: "AI & ML", ui: "ml",
    impact: "Random Forest: R² 0.941 · RMSE 50.24",
    description: "Built a regression workflow to forecast bike-rental demand from weather, calendar, and temporal features, supporting fleet and staffing decisions.",
    features: ["R² 0.941 vs 0.415 baseline", "RMSE 50.24", "Hour of day: 68.5% importance", "Interaction features", "80/20 held-out test", "Feature-importance review"],
    tech: [{ name: "Python", logo: "python" }, { name: "Pandas", logo: "chart" }, { name: "Scikit-learn", logo: "predict" }],
    links: [{ href: "https://github.com/Sky-Nik/Machine-Learning-Model-for-EcomoveUS", label: "View on GitHub" }, dl("EcoMoveUS_Machine_Learning_Report.pdf", "ML report")],
    problem: "EcoMoveUS needed to anticipate bike-rental demand ahead of time so it could plan fleet distribution and staffing, instead of reacting to demand after it happened and losing rides to empty stations.",
    outcome: "Trained and compared regression models on weather, calendar, and temporal features; the Random Forest model explained 94.1% of demand variance (R² 0.941, RMSE 50.24), giving a reliable forecast to plan fleet and staffing decisions around.",
    summary: "I cleaned and feature-engineered weather, calendar, and temporal data, then benchmarked a linear regression baseline against a Random Forest ensemble. Random Forest explained 94.1% of demand variance versus 41.5% for the linear baseline, with hour of day standing out as the single dominant driver.",
    diagram: { src: "/projects/ecomove-hourly-heatmap.webp", caption: "Average rentals by weekday and hour: the morning and evening commute peaks are the main driver the model picks up on." },
    methodology: [
      { title: "Data cleaning", detail: "Range checks on temperature, humidity, and wind speed; removal of invalid records and outliers." },
      { title: "Feature engineering", detail: "Expanded hour, weekday, season, and business-day fields; added interaction terms (Hour × Temperature, Temp × Humidity); one-hot encoded categorical variables." },
      { title: "Modelling", detail: "80/20 train-test split (random_state=42); Linear Regression baseline versus Random Forest (100 estimators)." },
      { title: "Evaluation", detail: "Compared RMSE and R² on the held-out test set, then reviewed feature importance for interpretability." },
    ],
    comparisons: [
      { metric: "R²", note: "variance explained · higher is better", models: [{ name: "Linear Regression", value: 0.415, display: "0.415" }, { name: "Random Forest", value: 0.941, display: "0.941", winner: true }] },
      { metric: "RMSE", note: "prediction error · lower is better", models: [{ name: "Linear Regression", value: 157.63, display: "157.63" }, { name: "Random Forest", value: 50.24, display: "50.24", winner: true }] },
    ],
    importance: [
      { feature: "Hour of day", importance: 0.685128 },
      { feature: "Temperature (°C)", importance: 0.078604 },
      { feature: "Business day", importance: 0.070095 },
      { feature: "Feeling temperature (°C)", importance: 0.039817 },
      { feature: "Season: Winter", importance: 0.02023 },
      { feature: "Humidity (%)", importance: 0.020119 },
    ],
  },
  {
    id: "vicgoods-logistics", index: "06", logo: "network", title: "VicGoods Logistics", kicker: "Network & transportation modelling", category: "Business Analytics", ui: "network",
    impact: "Min weekly freight cost: $6,943",
    description: "Built a linear-programming transhipment model to minimise weekly freight cost across a 3-tier network of plants, distribution centres, and retail outlets in Victoria, then stress-tested it against route disruption.",
    features: ["27 candidate routes", "10 active in the optimum", "5 plants · 2 DCs · 6 outlets", "2-route disruption test", "+9.0% cost under disruption", "Sensitivity analysis"],
    tech: [{ name: "Excel Solver", logo: "excel" }, { name: "Linear Programming", logo: "regression" }],
    links: [dl("VicGoods_Logistics_Network_Report.pptx", "Report (PPTX)"), dl("VicGoods_Logistics_Network_Model.xlsx", "Excel Solver model")],
    problem: "VicGoods needed to route freight from five plants through two distribution centres to six retail outlets across Victoria at minimum weekly cost, across 27 candidate routes with unbalanced supply (800 pallets/week) against demand (550 pallets/week), and needed to know how resilient that plan was if a key route went down.",
    outcome: "Built a 27-route Simplex LP transhipment model that found a $6,943/week minimum-cost solution using just 10 active routes, leaving two distant plants idle as freight-uncompetitive. A disruption scenario blocking the two busiest corridors still met 100% of demand at a 9.03% cost increase ($7,570/week).",
    summary: "The optimum used only 10 of the 27 routes, idling the two most distant plants (Wodonga, Mildura). Blocking the network's two busiest corridors (a combined 50.9% of weekly volume) still met all demand, with every disrupted unit absorbed by the Laverton North distribution centre. Sensitivity analysis showed Campbellfield's plant capacity was the single most valuable lever, saving $7.70 per additional pallet.",
    diagram: { src: "/projects/vicgoods-flow-network.webp", caption: "The optimal flow network: arrow thickness shows pallets/week from each plant, through the two DCs, to each retail outlet." },
    keyNumbers: [{ value: "27", label: "candidate routes modelled" }, { value: "$6,943", label: "minimum weekly freight cost" }, { value: "10", label: "active routes in the optimum" }, { value: "+9.0%", label: "cost impact of a 2-route disruption" }],
    comparisons: [{ metric: "Weekly freight cost", note: "Simplex LP transhipment model · lower is better", models: [{ name: "Base network", value: 6943, display: "$6,943", winner: true }, { name: "2 routes disrupted", value: 7570, display: "$7,570" }] }],
  },
  {
    id: "goodnews-bookstore", index: "07", logo: "chart", title: "GoodNews Bookstore", kicker: "Interactive Tableau dashboard · Academic project", category: "Business Analytics", ui: "dashboard",
    impact: "Live interactive Tableau dashboard",
    description: "Designed and published a live, interactive dashboard (KPIs, maps, comparisons) linking sales, customer behaviour, membership, promotions and financials for a national bookstore chain.",
    features: ["KPI overview", "Maps", "Comparisons", "Membership & promotions", "Customer behaviour", "Financials"],
    tech: [{ name: "Tableau", logo: "tableau" }],
    links: [{ href: "https://public.tableau.com/views/Assesment3_17587210464800/GoodNewsDashboard", label: "Open in Tableau Public" }],
    problem: "GoodNews National Bookstore, spanning physical stores and an online platform, had raw transaction, membership, and product data but no single view connecting sales performance, customer behaviour, and financial outcomes for decision-makers.",
    outcome: "Designed and built an interactive Tableau dashboard that turns sales transactions, customer behaviour, membership, product categories, promotions, and financial performance into a single explorable story, published live for stakeholders to interact with directly.",
    tableau: "Assesment3_17587210464800/GoodNewsDashboard",
  },
  {
    id: "portfolio-optimisation", index: "08", logo: "pie", title: "Portfolio Optimisation", kicker: "Decision modelling · LP / ILP / NLP", category: "Business Analytics", ui: "portfolio",
    impact: "10 ASX stocks · 3 optimisation models",
    description: "Built three Excel Solver optimisation models (linear, integer, and nonlinear) to construct an ASX equity portfolio under real sector, risk, and allocation constraints.",
    features: ["10 ASX stocks, 5 sectors", "LP: 1.37% monthly return", "ILP: best 7-stock portfolio", "NLP: minimum variance", "13 constraints", "Sensitivity analysis"],
    tech: [{ name: "Excel Solver", logo: "excel" }, { name: "Optimisation", logo: "regression" }],
    links: [dl("Investment_Portfolio_Optimisation_Report.pdf", "Report"), dl("Investment_Portfolio_Optimisation_Model.xlsx", "Excel Solver model")],
    problem: "An investor holding ten ASX-listed stocks across five sectors needed a defensible way to allocate capital, maximising return under real constraints on sector minimums, single-stock exposure, and risk-category weighting, rather than picking stocks by feel.",
    outcome: "Built and solved three Excel Solver models: a Simplex LP for proportional allocation (1.37% monthly expected return under 13 constraints), a binary ILP for discrete stock selection (7 of 10 stocks), and a GRG Nonlinear model minimising portfolio variance via the full covariance matrix.",
    summary: "The binary ILP consistently excluded the same three weakest performers the LP had already zeroed out, cross-validating the recommendation across two approaches. The NLP flipped the objective, minimising variance while guaranteeing at least 1.50% monthly return. Sensitivity analysis showed the risk cap on the highest-risk assets was the most expensive constraint, worth roughly 0.027% of return per 1% it was relaxed.",
    diagram: { src: "/projects/portfolio-lp-model.webp", caption: "The Excel Solver LP model: objective function, decision variables, and all 13 constraints." },
    keyNumbers: [{ value: "10", label: "ASX stocks across 5 sectors" }, { value: "3", label: "optimisation techniques: LP, ILP, NLP" }, { value: "1.37%", label: "LP-optimal monthly expected return" }, { value: "13", label: "constraints in the LP model" }],
  },
  {
    id: "alpine-peak", index: "09", logo: "mountain", title: "Alpine Peak Resort", kicker: "Monte Carlo simulation", category: "Business Analytics", ui: "simulation",
    impact: "$450/night beats $350 by +47.9% profit",
    description: "Built a 1,000-trial Monte Carlo simulation to test room-rate and overbooking strategy for a 50-room alpine resort, weighing expected profit against downside risk.",
    features: ["1,000 trials per scenario", "4 calibrated random inputs", "+47.9% mean daily profit", "Non-overlapping 95% CIs", "0.6% vs 10.5% bad-day risk", "~$561K season uplift"],
    tech: [{ name: "Excel", logo: "excel" }, { name: "Simulation", logo: "forecast" }],
    links: [dl("Alpine_Peak_Snow_Resort_Simulation_Report.pdf", "Report"), dl("Alpine_Peak_Snow_Resort_Simulation_Model.xlsx", "Excel simulation model")],
    problem: "The resort's Sales Manager had to set a nightly room rate and an overbooking allowance for peak season, under uncertain booking volume, late cancellations, and daily operating costs, without a reliable way to compare strategies on both expected profit and downside risk.",
    outcome: "Built a single-day stochastic profit model with four calibrated random inputs (Poisson bookings and walk-ins, Binomial cancellations, Normal costs) and ran 1,000 trials per scenario. $450/night delivered a mean daily profit of $14,442 versus $9,767 at $350, a statistically significant 47.9% uplift.",
    summary: "The $450 strategy with a 5% overbooking limit won on every measure: higher mean profit, non-overlapping 95% confidence intervals confirming the gap is real, and a lower chance of a bad day (0.6% vs 10.5% chance of profit under roughly $9,000). Demand volume, not cost control, turned out to be the dominant driver of profit, by a factor of about ten.",
    diagram: { src: "/projects/alpine-conceptual-model.webp", caption: "The conceptual decision model: stochastic inputs, decision variables, and fixed inputs flowing through to daily net profit." },
    keyNumbers: [{ value: "1,000", label: "Monte Carlo trials per scenario" }, { value: "$14,442", label: "mean daily profit at $450/night" }, { value: "+47.9%", label: "profit uplift vs $350/night" }, { value: "~$561K", label: "projected uplift across a 120-day season" }],
    comparisons: [{ metric: "Mean daily net profit", note: "1,000-trial Monte Carlo · higher is better", models: [{ name: "$350 / night", value: 9767, display: "$9,767" }, { name: "$450 / night", value: 14442, display: "$14,442", winner: true }] }],
  },
];

export type Stop = { year: string; title: string; place: string; detail: string; kind: "edu" | "work" };

// Chronological: education + experience + leadership as one path.
export const PATH: Stop[] = [
  { year: "2018 – 2022", kind: "edu", title: "B.E. Electronics & Communications Engineering", place: "RV College of Engineering", detail: "Aug 2018 – Aug 2022" },
  { year: "2022 – 2024", kind: "work", title: "Business Analyst", place: "Upride Networks Pvt Ltd · Bangalore", detail: "Forecast fleet requirements from booking trends; managed ~100 bookings a month (~AUD 10,000 monthly revenue); converted 70–80% of enquiries across 50 gated communities." },
  { year: "2024 – 2025", kind: "work", title: "Career break", place: "Prepared applications to study in Australia", detail: "Jun 2024 – Feb 2025" },
  { year: "2025 – 2026", kind: "edu", title: "Master of Business Analytics", place: "Deakin University · Melbourne", detail: "Feb 2025 – Oct 2026" },
  { year: "2026", kind: "work", title: "Founder & Business Analyst", place: "TapCraft Studio · side business", detail: "9 months of 3D-printed merchandise for college clubs; channel and pricing analysis won about 20 clients and AUD 1,500+ in revenue." },
  { year: "2026", kind: "work", title: "Robotics Division Head", place: "Deakin Engineering Society", detail: "Coordinated project teams, ran technical workshops, secured sponsorships and delivered prototypes for campus demos." },
  { year: "2026", kind: "work", title: "Data Analyst Intern (part-time)", place: "Headstart · Melbourne", detail: "Analysed 71 sales consultations (39% close rate) in Python; delivered a sales listening checklist and two CRM requirements." },
  { year: "2026", kind: "work", title: "Data Analyst, Industry Project", place: "World Vision Australia · Deakin", detail: "Joined six source tables into 60,942 donors, built an explainable 0.850 ROC-AUC risk model and a scoring app presented to World Vision." },
];

export type Achievement = { value: number; decimals?: number; prefix?: string; suffix?: string; label: string; caption: string; detail: string; logo: string };

export const ACHIEVEMENTS: Achievement[] = [
  { value: 60942, label: "Donor records", caption: "World Vision Australia", detail: "Six inconsistent tables joined into one validated dataset", logo: "powerbi" },
  { value: 0.85, decimals: 3, label: "ROC-AUC", caption: "Explainable risk model", detail: "Logistic regression, chosen so fundraisers can read the scores", logo: "python" },
  { value: 30, label: "Sign-ups in 2 days", caption: "Crackerjack launch", detail: "20 artists and 10 organisers", logo: "nextjs" },
  { value: 19, label: "Months as a BA", caption: "Upride Networks", detail: "Full-time Business Analyst, Nov 2022 – Jun 2024", logo: "forecast" },
  { value: 80, prefix: "70–", suffix: "%", label: "Enquiry conversion", caption: "Upride Networks", detail: "Across 50 gated communities via WhatsApp", logo: "pricing" },
  { value: 50000, suffix: "+", label: "Records via ETL", caption: "ICE Entertainment", detail: "5-layer Pentaho pipeline, 500 stores in 10 countries", logo: "etl" },
  { value: 1500, prefix: "AUD ", suffix: "+", label: "Revenue", caption: "TapCraft Studio", detail: "About 20 clients from Instagram & Facebook ads", logo: "chart" },
];
