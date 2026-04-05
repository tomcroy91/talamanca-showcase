// ============================================
// TALAMANCA SHOWCASE — CURATED PORTFOLIO DATA
// Agent-facing data: no debt, IRR, or extraction details
// ============================================

export const properties = [
  {
    id: 'brock-house',
    name: 'Brock House',
    address: 'Brock House, Broxburn, West Lothian',
    type: 'Industrial',
    subType: 'Multi-let Workshop/Warehouse',
    acquisitionDate: '2019-10-01',
    purchasePrice: 175200,
    capex: 300000,
    totalCost: 475200,
    currentValuation: 1800000,
    capitalGain: 1324800,
    siteArea: 1.3,
    totalSqft: 18900,
    passingRent: 151000,
    yieldOnValue: 0.084,
    yieldOnCost: 0.318,
    numberOfUnits: 5,
    notes: 'Five-unit industrial estate acquired Oct 2019. Full refurbishment programme completed 2020. All units let on long leases with RPI-linked reviews. Flagship asset demonstrating value-add capability.',
    tenants: [
      { name: 'Field & Forest Machinery', unit: 'Unit 1', rentPA: 25000, leaseStart: '2020-04-01', leaseEnd: '2030-04-01', reviewType: 'RPI' },
      { name: 'Russell Leisure Ltd', unit: 'Unit 2', rentPA: 40500, leaseStart: '2020-03-03', leaseEnd: '2030-03-02', reviewType: 'RPI' },
      { name: 'Powerflow Solutions Ltd', unit: 'Unit 3', rentPA: 27500, leaseStart: '2020-07-24', leaseEnd: '2030-07-03', reviewType: 'RPI' },
      { name: 'Indespension Ltd', unit: 'Unit 4', rentPA: 37500, leaseStart: '2020-12-11', leaseEnd: '2030-12-11', reviewType: 'RPI' },
      { name: 'Field & Forest Machinery', unit: 'Upper Car Park', rentPA: 5500, leaseStart: null, leaseEnd: null, reviewType: 'Rolling' },
      { name: 'Bunk Campers Ltd', unit: 'Lower Car Park', rentPA: 15000, leaseStart: null, leaseEnd: null, reviewType: 'Rolling' },
    ],
    valueAddStory: 'Acquired for just £175,200 — a distressed multi-let estate. Invested £300,000 in comprehensive refurbishment. Fully let within 12 months. Now valued at £1.8M — a 3.8x return on total cost.',
  },
  {
    id: '6a-dunnet',
    name: '6A Dunnet Way',
    address: '6A Dunnet Way, Broxburn, West Lothian',
    type: 'Industrial',
    subType: 'Industrial Unit',
    acquisitionDate: '2021-07-01',
    purchasePrice: 290000,
    capex: 90000,
    totalCost: 380000,
    currentValuation: 525000,
    capitalGain: 145000,
    siteArea: 0.83,
    totalSqft: 4334,
    passingRent: 40000,
    yieldOnValue: 0.076,
    yieldOnCost: 0.105,
    numberOfUnits: 1,
    notes: 'Single-let industrial unit adjacent to Brock House. Refurbished and let on 10-year lease to S.A. Equipment Ltd. Strategic bolt-on acquisition expanding our Broxburn cluster.',
    tenants: [
      { name: 'S.A. Equipment Ltd', unit: 'Full Unit', rentPA: 40000, leaseStart: '2022-01-19', leaseEnd: '2032-01-18', reviewType: 'Market' },
    ],
    valueAddStory: 'Purchased for £290,000 and invested £90,000 in refurbishment. Let on a 10-year lease at £40,000 p.a. Now valued at £525,000 — 38% uplift on total cost.',
  },
  {
    id: 'armadale',
    name: 'Units 1&2 Armadale',
    address: 'Units 1&2, Armadale, West Lothian',
    type: 'Industrial',
    subType: 'Industrial/Yard',
    acquisitionDate: '2022-08-01',
    purchasePrice: 605000,
    capex: 150000,
    totalCost: 755000,
    currentValuation: 965000,
    capitalGain: 210000,
    siteArea: 0.67,
    totalSqft: 12031,
    passingRent: 72500,
    yieldOnValue: 0.075,
    yieldOnCost: 0.096,
    numberOfUnits: 1,
    notes: 'Two interconnected industrial units with substantial yard area. Let to Sunbelt Rentals Ltd on a 10-year lease. National covenant tenant providing strong income security.',
    tenants: [
      { name: 'Sunbelt Rentals Ltd', unit: 'Units 1 & 2', rentPA: 72500, leaseStart: '2023-04-01', leaseEnd: '2033-04-05', reviewType: 'Market' },
    ],
    valueAddStory: 'Acquired for £605,000 with £150,000 invested in yard and building improvements. Let to Sunbelt Rentals (national covenant) at £72,500 p.a. Valued at £965,000 — 28% uplift.',
  },
  {
    id: 'saltire',
    name: 'Saltire House & Yard',
    address: 'Saltire House & Yard, West Lothian',
    type: 'Industrial',
    subType: 'Office/Yard',
    acquisitionDate: '2023-06-01',
    purchasePrice: 310000,
    capex: 50000,
    totalCost: 360000,
    currentValuation: 500000,
    capitalGain: 140000,
    siteArea: 0.75,
    totalSqft: 3588,
    passingRent: 36400,
    yieldOnValue: 0.073,
    yieldOnCost: 0.101,
    numberOfUnits: 2,
    notes: 'Mixed-use office and yard facility. Two tenants providing diversified income. Light-touch refurbishment delivered strong yield on cost.',
    tenants: [
      { name: 'John N Dunn', unit: 'Main Office & Yard', rentPA: 22000, leaseStart: '2023-06-30', leaseEnd: '2033-06-30', reviewType: 'Market' },
      { name: 'Field & Forest Machinery', unit: 'Yard Area', rentPA: 14400, leaseStart: '2023-06-01', leaseEnd: null, reviewType: 'Rolling' },
    ],
    valueAddStory: 'Purchased for £310,000 with £50,000 of works. Multi-let to two tenants producing £36,400 p.a. Valued at £500,000 — 39% return on cost.',
  },
  {
    id: '14-dunnet',
    name: '14 Dunnet Way',
    address: '14 Dunnet Way, Broxburn, West Lothian',
    type: 'Industrial',
    subType: 'Warehouse/Distribution',
    acquisitionDate: '2023-10-01',
    purchasePrice: 600000,
    capex: 200000,
    totalCost: 800000,
    currentValuation: 1702002,
    capitalGain: 902002,
    siteArea: 1.89,
    totalSqft: 25991,
    passingRent: 140000,
    yieldOnValue: 0.082,
    yieldOnCost: 0.175,
    numberOfUnits: 2,
    notes: 'Large warehouse subdivided into two units. Major refurbishment creating modern distribution space. Our highest-value single asset and largest building by floor area.',
    tenants: [
      { name: 'MSL Transport', unit: 'Warehouse (North)', rentPA: 70000, leaseStart: '2023-12-01', leaseEnd: '2033-06-30', reviewType: 'Market' },
      { name: 'Blue Parrot', unit: 'Warehouse (South)', rentPA: 70000, leaseStart: '2023-12-01', leaseEnd: '2033-06-30', reviewType: 'Market' },
    ],
    valueAddStory: 'Acquired an unloved warehouse for £600,000. Invested £200,000 to subdivide and refurbish into two modern units. Rent doubled to £140,000 p.a. Now valued at £1.7M — 2.1x return on cost.',
  },
  {
    id: 'edgefield',
    name: '1 Edgefield Road',
    address: '1 Edgefield Road, Loanhead, Midlothian',
    type: 'Industrial',
    subType: 'Industrial Unit',
    acquisitionDate: '2025-01-01',
    purchasePrice: 412500,
    capex: 180000,
    totalCost: 592500,
    currentValuation: 1035000,
    capitalGain: 442500,
    siteArea: 0.45,
    totalSqft: 7411,
    passingRent: 84000,
    yieldOnValue: 0.081,
    yieldOnCost: 0.142,
    numberOfUnits: 2,
    notes: 'Two-unit industrial property in Loanhead. Subdivided and refurbished to create two lettable units. Both units now fully let.',
    tenants: [
      { name: 'Quantum Controls Ltd', unit: 'Unit 1A', rentPA: 48000, leaseStart: '2025-11-17', leaseEnd: '2035-11-17', reviewType: 'Market/CPI' },
      { name: 'Primal Fitness Limited', unit: 'Unit 1B', rentPA: 36000, leaseStart: '2026-04-01', leaseEnd: null, reviewType: 'Rolling' },
    ],
    valueAddStory: 'Purchased for £412,500 and invested £180,000 in subdivision and refurbishment. Two units now producing £84,000 p.a. Valued at £1.035M — 75% uplift on total cost.',
  },
  {
    id: 'winchester',
    name: '4 Winchester Avenue',
    address: '4 Winchester Avenue, Denny, Stirlingshire',
    type: 'Industrial',
    subType: 'Waste Management/Yard',
    acquisitionDate: '2025-02-01',
    purchasePrice: 560000,
    capex: 30000,
    totalCost: 590000,
    currentValuation: 1600000,
    capitalGain: 1010000,
    siteArea: 1.01,
    totalSqft: 23878,
    passingRent: 120000,
    yieldOnValue: 0.075,
    yieldOnCost: 0.203,
    numberOfUnits: 1,
    notes: 'Large industrial unit with extensive yard. Single-let to an established waste management operator on a 10-year lease with no break. Three scheduled rent reviews.',
    tenants: [
      { name: "Nathan's Waste Savers", unit: 'Full Site', rentPA: 120000, leaseStart: '2025-01-01', leaseEnd: '2035-01-01', reviewType: 'Market' },
    ],
    valueAddStory: 'Acquired for £560,000 with minimal works (£30,000). Let on a 10-year FRI lease with no break at £120,000 p.a. Immediate revaluation to £1.6M — a 2.7x return driven by below-market purchase price.',
  },
  {
    id: 'cumbernauld',
    name: 'Cumbernauld Unit',
    address: '2 Dunns Wood Road, Cumbernauld, North Lanarkshire',
    type: 'Industrial',
    subType: 'Industrial Unit',
    acquisitionDate: '2025-12-01',
    purchasePrice: 450000,
    capex: 200000,
    totalCost: 650000,
    currentValuation: 1400000,
    capitalGain: 750000,
    siteArea: 0.5,
    totalSqft: 13000,
    passingRent: 100000,
    yieldOnValue: 0.071,
    yieldOnCost: 0.154,
    numberOfUnits: 1,
    notes: 'Latest acquisition. Industrial unit under refurbishment with tenant in negotiation. Expected lease commencement October 2026.',
    tenants: [
      { name: 'TBC — from Oct 2026', unit: 'Full Unit', rentPA: 100000, leaseStart: '2025-12-01', leaseEnd: null, reviewType: 'TBC' },
    ],
    valueAddStory: 'Purchased for £450,000 with £200,000 refurbishment underway. Expected rent of £100,000 p.a. once let. Already valued at £1.4M — a 2.2x return on anticipated total cost.',
  },
];

// ── PORTFOLIO SUMMARY METRICS ──
export const portfolioStats = {
  numberOfProperties: 8,
  totalGAV: 9527002,
  totalSqft: 109133,
  totalAcres: 7.4,
  totalPassingRent: 743900,
  totalCapitalDeployed: 4602700,
  totalPurchasePrice: 3402700,
  totalCapex: 1200000,
  totalCapitalGain: 4924302,
  returnOnCost: 1.07,
  yieldOnCost: 0.162,
  yieldOnValue: 0.078,
  avgPurchasePricePerSqft: 41.90,
  avgCurrentValuePerSqft: 86.73,
};

// ── ACQUISITION TIMELINE ──
export const acquisitionTimeline = [
  { date: 'Oct 2019', property: 'Brock House, Broxburn', price: 175200, capex: 300000, totalCost: 475200, currentValue: 1800000, sqft: 18900, rent: 151000, id: 'brock-house' },
  { date: 'Jul 2021', property: '6A Dunnet Way', price: 290000, capex: 90000, totalCost: 380000, currentValue: 525000, sqft: 4334, rent: 40000, id: '6a-dunnet' },
  { date: 'Aug 2022', property: 'Units 1&2 Armadale', price: 605000, capex: 150000, totalCost: 755000, currentValue: 965000, sqft: 12031, rent: 72500, id: 'armadale' },
  { date: 'Jun 2023', property: 'Saltire House & Yard', price: 310000, capex: 50000, totalCost: 360000, currentValue: 500000, sqft: 3588, rent: 36400, id: 'saltire' },
  { date: 'Oct 2023', property: '14 Dunnet Way', price: 600000, capex: 200000, totalCost: 800000, currentValue: 1702002, sqft: 25991, rent: 140000, id: '14-dunnet' },
  { date: 'Jan 2025', property: '1 Edgefield Road', price: 412500, capex: 180000, totalCost: 592500, currentValue: 1035000, sqft: 7411, rent: 84000, id: 'edgefield' },
  { date: 'Feb 2025', property: '4 Winchester Ave, Denny', price: 560000, capex: 30000, totalCost: 590000, currentValue: 1600000, sqft: 23878, rent: 120000, id: 'winchester' },
  { date: 'Dec 2025', property: 'Cumbernauld Unit', price: 450000, capex: 200000, totalCost: 650000, currentValue: 1400000, sqft: 13000, rent: 100000, id: 'cumbernauld' },
];

// ── PORTFOLIO GROWTH (FY2020–FY2025) ──
export const portfolioGrowth = [
  { year: 'FY2020', gav: 1288990, nav: 691104, properties: 2, rent: 56311 },
  { year: 'FY2021', gav: 2005000, nav: 969561, properties: 2, rent: 143351 },
  { year: 'FY2022', gav: 3014000, nav: 1255964, properties: 3, rent: 180393 },
  { year: 'FY2023', gav: 5191426, nav: 2165511, properties: 5, rent: 213306 },
  { year: 'FY2024', gav: 5492002, nav: 2331374, properties: 6, rent: 543067 },
  { year: 'FY2025', gav: 8130739, nav: 3328891, properties: 8, rent: 726453 },
];

// ── TRACK RECORD SUMMARY STATS ──
export const trackRecordStats = {
  totalDeals: 8,
  yearsActive: 6,
  avgGapBetweenDeals: 10.6,
  totalCapitalDeployed: 4602700,
  totalValueCreated: 4924302,
  avgValuePerDeal: 615538,
  gavGrowth: '£1.3M to £9.5M',
  allProfitable: true,
  avgUplift: 1.07,
};

// ── GROWTH NARRATIVES ──
export const growthNarratives = [
  { year: 'FY2020', text: 'Platform launched with acquisition of Brock House industrial estate (4 units + yard), Broxburn. First banking facility established.' },
  { year: 'FY2021', text: 'Full year of Brock House income. All units let. Portfolio stabilised. Asset values up 40% year-on-year.' },
  { year: 'FY2022', text: 'Added 6A Dunnet Way as strategic adjacent acquisition. Expanded banking facility. Portfolio value crossed £3M.' },
  { year: 'FY2023', text: 'Transformational year — acquired Units 1&2 Armadale, Saltire House, and 14 Dunnet Way. Portfolio value nearly doubled.' },
  { year: 'FY2024', text: '1 Edgefield Road acquired and refurbished. Tamsquared established as second vehicle with 4 Winchester Avenue, Denny.' },
  { year: 'FY2025', text: 'Cumbernauld unit acquired. Combined portfolio surpassed £8M. Platform now spans 8 properties across Central Scotland.' },
];

// ── UTILITY FUNCTIONS ──
export const formatCurrency = (value) => {
  if (value >= 1000000) {
    return `£${(value / 1000000).toFixed(1)}M`;
  }
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 }).format(value);
};

export const formatNumber = (value) => {
  return new Intl.NumberFormat('en-GB').format(value);
};

export const formatPercent = (value) => {
  return `${(value * 100).toFixed(1)}%`;
};
