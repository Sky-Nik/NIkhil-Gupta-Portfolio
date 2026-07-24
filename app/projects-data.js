export const projects = [
  {
    id: "ice",
    featured: true,
    category: "Business Analytics",
    eyebrow: "Enterprise data warehouse",
    title: "ICE Entertainment",
    summary:
      "Unified disconnected sales and ERP systems into a star-schema warehouse designed to answer board-level questions on revenue, cost, and margin.",
    impact: "50,000+ records · 500 stores · 10 countries",
    tools: ["MySQL", "Pentaho", "SQL", "Dimensional modelling"],
    github: "https://github.com/Sky-Nik/ICE-Entertainment-Data-Warehouse",
    report: "/downloads/ICE_Entertainment_Technical_Report.pdf",
    secondaryReport: "/downloads/ICE_Entertainment_Star_Schema.pdf",
    secondaryReportLabel: "Star schema PDF",
    visual: "warehouse",
    thumbStat: "50K+ records",
    problem:
      "ICE Entertainment's sales and ERP systems sat in separate databases with no shared structure, so leadership couldn't get a straight answer on revenue, cost, or margin across 500 stores in 10 countries without manual spreadsheet reconciliation.",
    outcome:
      "Designed and built a star-schema data warehouse that unified 50,000+ records from both systems into consistent fact and dimension tables, enabling direct SQL and BI queries for revenue, cost, and margin questions across store, product, and time.",
    execSummary:
      "ICE Entertainment ran two disconnected systems — Informix for sales, Oracle for cost and inventory — and neither could tell leadership how profitable the business really was, by product, customer, or market. “The objective is to provide a global truth,” as the brief put it. I designed and built a MySQL star-schema warehouse, driven by a five-layer Pentaho ETL pipeline, that unifies both systems into one source of truth so management can query revenue, cost, and margin directly instead of reconciling spreadsheets.",
    diagram:
      "https://raw.githubusercontent.com/Sky-Nik/ICE-Entertainment-Data-Warehouse/main/Reports/data_flow_architecture.svg",
    diagramCaption: "Five-layer ETL architecture: staging → integration → warehouse → presentation → access.",
    schemaTables: [
      { name: "fact_sales", rows: "50,000", description: "One row per order line item — qty, revenue, cost, and margin in USD." },
      { name: "dim_date", rows: "10,592", description: "Calendar and fiscal attributes; fiscal year runs September to August." },
      { name: "dim_customer", rows: "5,000", description: "Customer demographics, location, and market segment with SCD Type 2 history." },
      { name: "dim_product", rows: "1,000", description: "Product catalogue with a 3-level hierarchy: Category → Type → Product." },
      { name: "dim_store", rows: "500", description: "Store locations with a 6-level geographic hierarchy." },
      { name: "dim_currency", rows: "175", description: "Monthly exchange rates for multi-currency to USD conversion." },
      { name: "dim_subscription", rows: "3,000", description: "Customer subscription packages and pricing." },
    ],
  },
  {
    id: "ecomove",
    featured: true,
    category: "AI & ML",
    eyebrow: "Demand forecasting",
    title: "EcoMoveUS",
    summary:
      "Built a regression workflow to forecast bike-rental demand from weather, calendar, and temporal features, supporting fleet and staffing decisions.",
    impact: "Random Forest: R² 0.941 · RMSE 50.24",
    tools: ["Python", "Pandas", "Scikit-learn", "Random Forest"],
    github: "https://github.com/Sky-Nik/Machine-Learning-Model-for-EcomoveUS",
    report: "/downloads/EcoMoveUS_Machine_Learning_Report.pdf",
    visual: "ml",
    thumbStat: "R² 0.941",
    problem:
      "EcoMoveUS needed to anticipate bike-rental demand ahead of time so it could plan fleet distribution and staffing, instead of reacting to demand after it happened and losing rides to empty stations.",
    outcome:
      "Trained and compared regression models on weather, calendar, and temporal features; the Random Forest model explained 94.1% of demand variance (R² 0.941, RMSE 50.24), giving a reliable forecast to plan fleet and staffing decisions around.",
    execSummary:
      "EcoMoveUS needed to forecast bike-rental demand ahead of time to plan fleet rebalancing and staffing, rather than reacting after demand had already been missed. I cleaned and feature-engineered weather, calendar, and temporal data, then benchmarked a linear regression baseline against a Random Forest ensemble. Random Forest explained 94.1% of demand variance versus 41.5% for the linear baseline, with hour of day standing out as the single dominant driver.",
    diagram: "/images/projects/ecomove-hourly-heatmap.png",
    diagramCaption: "Average rentals by weekday and hour, from the exploratory analysis — the morning and evening commute peaks are the main driver the model picks up on.",
    methodology: [
      { title: "Data cleaning", detail: "Range checks on temperature, humidity, and wind speed; removal of invalid records and outliers." },
      { title: "Feature engineering", detail: "Expanded hour, weekday, season, and business-day fields; added interaction terms (Hour × Temperature, Temp × Humidity); one-hot encoded categorical variables." },
      { title: "Modelling", detail: "80/20 train-test split (random_state=42); Linear Regression baseline versus Random Forest (100 estimators)." },
      { title: "Evaluation", detail: "Compared RMSE and R² on the held-out test set, then reviewed feature importance for interpretability." },
    ],
    modelComparison: [
      {
        metric: "R²",
        note: "variance explained · higher is better",
        models: [
          { name: "Linear Regression", value: 0.415, display: "0.415" },
          { name: "Random Forest", value: 0.941, display: "0.941", winner: true },
        ],
      },
      {
        metric: "RMSE",
        note: "prediction error · lower is better",
        models: [
          { name: "Linear Regression", value: 157.63, display: "157.63" },
          { name: "Random Forest", value: 50.24, display: "50.24", winner: true },
        ],
      },
    ],
    featureImportance: [
      { feature: "Hour of day", importance: 0.685128 },
      { feature: "Temperature (°C)", importance: 0.078604 },
      { feature: "Business day", importance: 0.070095 },
      { feature: "Feeling temperature (°C)", importance: 0.039817 },
      { feature: "Season: Winter", importance: 0.02023 },
      { feature: "Humidity (%)", importance: 0.020119 },
    ],
  },
  {
    id: "portfolio-optimisation",
    category: "Business Analytics",
    eyebrow: "Decision modelling · LP / ILP / NLP",
    title: "Investment Portfolio Optimisation",
    summary:
      "Built three Excel Solver optimisation models — linear, integer, and nonlinear — to construct an ASX equity portfolio under real sector, risk, and allocation constraints.",
    impact: "10 ASX stocks · 5 sectors · 3 optimisation models",
    tools: ["Excel Solver", "Linear Programming", "Integer Programming", "Nonlinear Programming", "Sensitivity Analysis"],
    report: "/downloads/Investment_Portfolio_Optimisation_Report.pdf",
    secondaryReport: "/downloads/Investment_Portfolio_Optimisation_Model.xlsx",
    secondaryReportLabel: "Excel Solver model",
    visual: "portfolio",
    thumbStat: "3 optimisation models",
    problem:
      "An investor holding ten ASX-listed stocks across five sectors needed a defensible way to allocate capital — maximising return under real constraints on sector minimums, single-stock exposure, and risk-category weighting — rather than picking stocks by feel.",
    outcome:
      "Built and solved three Excel Solver models: a Simplex LP for proportional allocation (1.37% monthly expected return under 13 constraints), a binary ILP for discrete stock selection (7 of 10 stocks, excluding the three weakest performers), and a GRG Nonlinear model minimising portfolio variance via the full covariance matrix. Sensitivity analysis then identified which constraints were actually costing the portfolio return.",
    execSummary:
      "I modelled the same ten-stock, five-sector ASX universe three different ways to answer three different questions. A Simplex LP found the return-maximising proportional allocation (1.37% expected monthly return, 13 constraints on risk and sector exposure). A binary ILP found the best discrete 7-stock portfolio, consistently excluding the same three weakest performers the LP had already zeroed out — cross-validating the recommendation across two different optimisation approaches. A GRG Nonlinear model then flipped the objective, minimising portfolio variance via the full covariance matrix while guaranteeing at least 1.50% monthly return. Sensitivity analysis on the LP model showed the risk cap on the highest-risk assets was the single most expensive constraint, worth roughly 0.027% of return per 1% it was relaxed.",
    diagram: "/images/projects/portfolio-lp-model.png",
    diagramCaption: "The actual Excel Solver LP model — objective function, decision variables, and all 13 constraints.",
    keyNumbers: [
      { value: "10", label: "ASX stocks modelled across 5 sectors" },
      { value: "3", label: "optimisation techniques — LP, ILP, NLP" },
      { value: "1.37%", label: "LP-optimal monthly expected return" },
      { value: "13", label: "constraints in the LP model" },
    ],
  },
  {
    id: "alpine-peak",
    category: "Business Analytics",
    eyebrow: "Monte Carlo simulation",
    title: "Alpine Peak Snow Resort",
    summary:
      "Built a 1,000-trial Monte Carlo simulation to test room-rate and overbooking strategy for a 50-room alpine resort, weighing expected profit against downside risk.",
    impact: "$450/night beats $350/night by +47.9% mean daily profit",
    tools: ["Excel", "Monte Carlo Simulation", "Probability Distributions", "Risk Analysis"],
    report: "/downloads/Alpine_Peak_Snow_Resort_Simulation_Report.pdf",
    secondaryReport: "/downloads/Alpine_Peak_Snow_Resort_Simulation_Model.xlsx",
    secondaryReportLabel: "Excel simulation model",
    visual: "simulation",
    thumbStat: "1,000 trials",
    problem:
      "Alpine Peak Snow Resort's Sales Manager had to set a nightly room rate and an overbooking allowance for peak season, under three sources of uncertainty — booking volume, late cancellations, and daily operating costs — without a reliable way to compare strategies on both expected profit and downside risk.",
    outcome:
      "Built a single-day stochastic profit model combining four calibrated random inputs (Poisson bookings and walk-ins, Binomial cancellations, Normal misc. costs) and ran a 1,000-trial Monte Carlo simulation across two pricing scenarios. The $450/night strategy delivered a mean daily profit of $14,442 versus $9,767 at $350 — a statistically significant 47.9% uplift, confirmed by non-overlapping 95% confidence intervals, with a lower probability of a bad day.",
    execSummary:
      "The Sales Manager needed to choose a room rate and overbooking limit for peak season without a reliable way to weigh expected profit against downside risk. I built a stochastic profit model with four calibrated random inputs — Poisson-distributed online reservations and walk-ins, Binomial late cancellations under the resort's non-refundable policy, and Normal miscellaneous costs — and ran a 1,000-trial Monte Carlo simulation across a $350 vs $450 nightly rate and a 5% vs 10% overbooking allowance. The $450 strategy with a 5% overbooking limit won on every measure: +47.9% mean daily profit ($14,442 vs $9,767), non-overlapping 95% confidence intervals confirming the gap is real, and a lower chance of a bad day (0.6% vs 10.5% chance of profit under roughly $9,000). Demand volume, not cost control, turned out to be the dominant driver of profit, by a factor of about ten.",
    diagram: "/images/projects/alpine-conceptual-model.png",
    diagramCaption: "The conceptual decision model — stochastic inputs, decision variables, and fixed inputs flowing through to daily net profit.",
    keyNumbers: [
      { value: "1,000", label: "Monte Carlo trials per scenario" },
      { value: "$14,442", label: "mean daily profit at $450/night" },
      { value: "+47.9%", label: "profit uplift vs $350/night" },
      { value: "~$561K", label: "projected uplift across a 120-day season" },
    ],
    modelComparison: [
      {
        metric: "Mean daily net profit",
        note: "1,000-trial Monte Carlo · higher is better",
        models: [
          { name: "$350 / night", value: 9767, display: "$9,767" },
          { name: "$450 / night", value: 14442, display: "$14,442", winner: true },
        ],
      },
    ],
  },
  {
    id: "vicgoods-logistics",
    featured: true,
    category: "Business Analytics",
    eyebrow: "Network & transportation modelling",
    title: "VicGoods Logistics",
    summary:
      "Built a linear-programming transhipment model to minimise weekly freight cost across a 3-tier network of plants, distribution centres, and retail outlets in Victoria, then stress-tested it against route disruption.",
    impact: "Min weekly freight cost: $6,943 · 5 plants · 2 DCs · 6 outlets",
    tools: ["Excel Solver", "Linear Programming", "Transportation Modelling", "Sensitivity Analysis"],
    report: "/downloads/VicGoods_Logistics_Network_Report.pptx",
    secondaryReport: "/downloads/VicGoods_Logistics_Network_Model.xlsx",
    secondaryReportLabel: "Excel Solver model",
    visual: "network",
    thumbStat: "$6,943/week",
    problem:
      "VicGoods Logistics needed to route freight from five plants through two distribution centres to six retail outlets across Victoria at minimum weekly cost, across 27 candidate routes with unbalanced supply (800 pallets/week) against demand (550 pallets/week) — and needed to know how resilient that plan was if a key route went down.",
    outcome:
      "Built a 27-route Simplex LP transhipment model that found a $6,943/week minimum-cost solution using just 10 active routes, leaving two distant plants idle as freight-uncompetitive. Simulated a disruption scenario blocking the network's two busiest corridors, and found it could still meet 100% of demand — at a 9.03% cost increase ($7,570/week) — with sensitivity analysis identifying Campbellfield (P2) as the single most valuable node to expand.",
    execSummary:
      "VicGoods needed to move freight from five plants through two distribution centres to six Victorian retail outlets at minimum cost, across 27 candidate routes with 800 pallets/week of supply against 550 pallets/week of demand. I built a Simplex LP transhipment model that found a $6,943/week optimum using only 10 of the 27 routes, idling the two most distant plants (Wodonga, Mildura) as freight-uncompetitive. To test resilience, I then blocked the network's two busiest corridors — a combined 50.9% of weekly volume — and re-solved: the network still met all demand, at a 9.03% cost premium ($7,570/week), with every disrupted unit absorbed by the Laverton North distribution centre. Sensitivity analysis showed Campbellfield's plant capacity was the single most valuable lever in the network, saving $7.70 per additional pallet of capacity.",
    diagram: "/images/projects/vicgoods-flow-network.png",
    diagramCaption: "The optimal flow network — arrow thickness shows pallets/week from each plant, through the two DCs, to each retail outlet.",
    keyNumbers: [
      { value: "27", label: "candidate routes modelled" },
      { value: "$6,943", label: "minimum weekly freight cost" },
      { value: "10", label: "active routes in the optimum" },
      { value: "+9.0%", label: "cost impact of a 2-route disruption" },
    ],
    modelComparison: [
      {
        metric: "Weekly freight cost",
        note: "Simplex LP transhipment model · lower is better",
        models: [
          { name: "Base network", value: 6943, display: "$6,943", winner: true },
          { name: "2 routes disrupted", value: 7570, display: "$7,570" },
        ],
      },
    ],
  },
  {
    id: "goodnews-bookstore",
    featured: true,
    category: "Business Analytics",
    eyebrow: "Descriptive analytics & visualisation",
    title: "GoodNews National Bookstore",
    summary:
      "Designed an interactive Tableau dashboard for a national bookstore chain, turning raw sales, membership, and financial data into a live, explorable story for decision-makers.",
    impact: "Live interactive Tableau dashboard",
    tools: ["Tableau", "Data Visualisation", "Descriptive Analytics"],
    liveDashboard: "https://www.nikhilgupta.org.in/goodnews.html",
    tableauEmbed: true,
    visual: "dashboard",
    thumbStat: "Live dashboard",
    problem:
      "GoodNews National Bookstore — one of Australia's major book retailers, spanning physical stores and an online platform — had raw transaction, membership, and product data but no single view connecting sales performance, customer behaviour, and financial outcomes for decision-makers.",
    outcome:
      "Designed and built an interactive Tableau dashboard that turns book sales transactions, customer behaviour, membership data, product categories, promotions, and financial performance into a single explorable story — published live for stakeholders to interact with directly, rather than reading a static report.",
    execSummary:
      "GoodNews National Bookstore needed its sales, membership, and financial data to be usable by decision-makers, not just analysts. I designed an interactive Tableau dashboard — covering transactions, customer behaviour, membership, product categories, promotions, and financial performance — published as a live, explorable tool rather than a static report.",
  },
];
