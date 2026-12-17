/* MGD: Water Treatment Incremental - v5 Core Engine */

const CYLINDERS = [
  { name: "Byson Model 1900 Shallow Pitcher", oz: 19, gal: 0.1484375, cost: 0 },
  { name: "Byson 2.5\" Brass Cylinder", oz: 28, gal: 0.21875, cost: 4 },
  { name: "Byson 3.0\" High-Output Cylinder", oz: 40, gal: 0.3125, cost: 18 },
  { name: "Byson 3.5\" Heavy Pitcher", oz: 56, gal: 0.4375, cost: 75 },
  { name: "Byson Dual-Action Deep Well", oz: 80, gal: 0.625, cost: 350 }
];

const PUMPS = [
  {
    id: "ghouls_10gs05",
    name: "Ghouls 10GS05 Submersible",
    brandNote: "4\" Stainless Well End | 0.5 HP",
    gpm: 10,
    baseCost: 8,
    costMult: 1.15,
    desc: "Continuous 10 GPM well extraction (14,400 GPD / 0.0144 MGD)."
  },
  {
    id: "ghouls_25gs15",
    name: "Ghouls 25GS15 High-Lift",
    brandNote: "4\" Multi-Stage Well | 1.5 HP",
    gpm: 25,
    baseCost: 95,
    costMult: 1.16,
    desc: "25 GPM aquifer pump pushing 0.036 MGD per unit."
  },
  {
    id: "flomotion_sc75",
    name: "Flomotion SC-75 Split-Case",
    brandNote: "Raw Surface Intake Booster",
    gpm: 180,
    baseCost: 950,
    costMult: 1.17,
    desc: "180 GPM horizontal split-case booster delivering 0.2592 MGD per unit."
  },
  {
    id: "ghouls_3196",
    name: "Ghouls 3196 i-FRAME Process",
    brandNote: "ANSI Centrifugal Transfer Pump",
    gpm: 700,
    baseCost: 8200,
    costMult: 1.18,
    desc: "Heavy industrial centrifugal transfer pump rated at 700 GPM (1.008 MGD each)."
  },
  {
    id: "peerless_vtp",
    name: "Pierless 16HH Vertical Turbine",
    brandNote: "High-Service Clearwell Pump",
    gpm: 3500,
    baseCost: 75000,
    costMult: 1.20,
    desc: "Municipal vertical turbine delivering 3,500 GPM (5.04 MGD) to distribution."
  }
];

const TRAIN_STAGES = [
  {
    id: "greensand",
    name: "Manganese Greensand Pressure Filter",
    tag: "Fe / Mn Oxidation",
    baseCost: 300,
    costMult: 1.45,
    rateMult: 1.35,
    desc: "KMnO4 oxidation + Greensand media removes iron & manganese. Multiplies contract rate by 1.35x per unit."
  },
  {
    id: "coag_floc",
    name: "PACl Coagulation & Flocculation Basin",
    tag: "Surface Water Train",
    baseCost: 2200,
    costMult: 1.55,
    rateMult: 1.45,
    desc: "Polyaluminum chloride rapid mix + paddle flocculators build settleable pin-floc. Multiplies rate by 1.45x per unit."
  },
  {
    id: "clarifier",
    name: "Inclined Tube Settler Clarifier",
    tag: "Sedimentation",
    baseCost: 12000,
    costMult: 1.65,
    rateMult: 1.55,
    desc: "High-rate lamella plate sedimentation drops raw turbidity prior to filtration. Multiplies rate by 1.55x per unit."
  },
  {
    id: "dual_filter",
    name: "Dual-Media Anthracite / Sand Filter",
    tag: "Ultrapure Gate (6 Req)",
    baseCost: 45000,
    costMult: 1.75,
    rateMult: 1.75,
    desc: "Deep-bed gravity filter achieving < 0.10 NTU effluent. Install 6 filters to unlock Type I Ultrapure RO/EDI."
  }
];

const CHEM_GEAR = [
  {
    id: "auto_meter",
    name: "Badger M25 Inline Totalizer",
    tag: "Auto-Sell",
    cost: 15,
    desc: "Automatically meters and sells finished water every second without manual button presses."
  },
  {
    id: "stunner_45",
    name: "Stunner 45MHP10 Peristaltic",
    tag: "10 GPD Feeder",
    cost: 65,
    desc: "Injects 12.5% Sodium Hypochlorite. Unlocks live Chlorine Demand & Storm Residual bonuses (+75% max)."
  },
  {
    id: "golvibond_md100",
    name: "Golvibond MD100 Colorimeter",
    tag: "DPD Free Cl2",
    cost: 420,
    desc: "Photometric DPD free & total chlorine verification. Multiplies water revenue by 1.50x."
  },
  {
    id: "hax_2100q",
    name: "Hax 2100Q Portable Turbidimeter",
    tag: "< 0.30 NTU",
    cost: 2800,
    desc: "Verifies filter effluent turbidity compliance. Multiplies water revenue by 1.75x."
  },
  {
    id: "stunner_85",
    name: "Stunner 85MHP17 Heavy Skid",
    tag: "17-85 GPD Feeder",
    cost: 16000,
    desc: "High-capacity peristaltic chemical skid for MGD-scale plants. Multiplies water revenue by 2.00x."
  },
  {
    id: "hax_tu5300",
    name: "Hax TU5300sc Online Laser",
    tag: "360x90 SCADA",
    cost: 90000,
    desc: "Continuous laser turbidimetry tied into plant SCADA. Multiplies water revenue by 2.50x."
  }
];

const SCADA_CHALLENGES = [
  {
    id: "t1_manual",
    tier: 1,
    name: "Tier 1: Manual Priming (100 Strokes)",
    reqText: "Perform 100 individual hand-pump strokes.",
    desc: "Reward: Unlocks permanent +5% Hand Pump Surge effectiveness (Total +10% flow surge)."
  },
  {
    id: "scada_pumps",
    tier: 1,
    name: "Tier 1: PLC Pump Sequencer",
    reqText: "Reach 10,000 lifetime gallons pumped (or answer 3 unique CEU questions).",
    desc: "Reward: Automatically purchases affordable hand-pump cylinders and extraction pumps."
  },
  {
    id: "scada_pid",
    tier: 2,
    name: "Tier 2: Closed-Loop Chlorine PID Controller",
    reqText: "Complete all Tier 1 challenges, then hit 1.00 - 1.50 mg/L Free Residual across 3 weather shifts.",
    desc: "Reward: Automatically adjusts your Stunner feeder to hold a 1.25 mg/L free chlorine residual."
  },
  {
    id: "scada_train",
    tier: 2,
    name: "Tier 2: Automated Filter & Backwash Sequencer",
    reqText: "Complete all Tier 1 challenges, then reach 0.25 MGD with at least 1 Greensand Filter.",
    desc: "Reward: Automatically installs Treatment Train upgrades whenever cash exceeds unit cost."
  },
  {
    id: "t3_endurance",
    tier: 3,
    name: "Tier 3: Endurance Operator (1,000 Strokes)",
    reqText: "Complete all Tier 2 challenges, then reach 1,000 total hand-pump strokes.",
    desc: "Reward: Permanent +10% All Plant Flow bonus across all license resets."
  },
  {
    id: "scada_prestige",
    tier: 3,
    name: "Tier 3: SCADA Auto-License Relay",
    reqText: "Complete all Tier 2 challenges, then accumulate 15 Operator License Credits.",
    desc: "Reward: Automatically submits DEP License Upgrade paperwork when pending credits reach +5."
  }
];

const WEATHER_EVENTS = [
  { name: "Clear Weather Baseline", demand: 1.2, desc: "Stable aquifer/intake organics. Target Dose = 1.20 + (1.00 to 1.50) = 2.20 to 2.70 mg/L." },
  { name: "Spring Runoff Event", demand: 2.1, desc: "Elevated TOC & iron demand. Adjust dose to keep Free Residual between 1.00 and 1.50 mg/L." },
  { name: "Heavy Rainstorm & Turbidity Spike", demand: 3.4, desc: "High chlorine demand surge! Recalculate Dose = 3.40 + Free Residual (1.00 to 1.50 mg/L)." },
  { name: "Summer Algae Bloom", demand: 2.8, desc: "Warm raw water chlorine demand. Set Dose between 3.80 and 4.30 mg/L for +75% compliance bonus." },
  { name: "Cold Winter Low-Demand", demand: 0.8, desc: "Slow reaction kinetics. Lower Dose to 1.80 - 2.30 mg/L to avoid over-chlorination." }
];

const DEP_RANKS = [
  { minCredits: 0, title: "Trainee Operator (Unlicensed)" },
  { minCredits: 1, title: "Class E - Small Water System" },
  { minCredits: 5, title: "Class D - Up to 0.1 MGD" },
  { minCredits: 15, title: "Class C - Up to 1.0 MGD" },
  { minCredits: 40, title: "Class B - Up to 5.0 MGD" },
  { minCredits: 100, title: "Class A - Unlimited MGD (Subclasses 1-12)" }
];

const QUIZ_BANK = [
  {
    q: "How many pounds of pure chlorine per day are required to dose 2.0 MGD at 2.5 mg/L?",
    opts: ["41.7 lbs/day", "20.85 lbs/day", "83.4 lbs/day", "16.68 lbs/day"],
    ans: 0,
    exp: "2.0 MGD x 2.5 mg/L x 8.34 = 41.7 lbs/day."
  },
  {
    q: "A pump delivers 350 GPM continuously. What is its daily flow in MGD?",
    opts: ["0.350 MGD", "0.504 MGD", "0.840 MGD", "1.440 MGD"],
    ans: 1,
    exp: "350 GPM x 1,440 min/day = 504,000 GPD = 0.504 MGD."
  },
  {
    q: "One gallon of water weighs approximately how many pounds in standard operator math?",
    opts: ["7.48 lbs", "8.34 lbs", "10.0 lbs", "62.4 lbs"],
    ans: 1,
    exp: "1 gallon of water = 8.34 lbs."
  },
  {
    q: "If Influent Chlorine Demand is 3.4 mg/L and Target Free Residual is 1.2 mg/L, what must your Dose be?",
    opts: ["2.2 mg/L", "4.6 mg/L", "3.4 mg/L", "1.2 mg/L"],
    ans: 1,
    exp: "Dose = Demand (3.4) + Free Residual (1.2) = 4.6 mg/L."
  },
  {
    q: "Under the Surface Water Treatment Rule, combined filter effluent turbidity must be <= what NTU in 95% of monthly samples?",
    opts: ["1.0 NTU", "0.3 NTU", "0.05 NTU", "5.0 NTU"],
    ans: 1,
    exp: "Combined filter effluent turbidity must be <= 0.3 NTU in at least 95% of samples."
  },
  {
    q: "What is the theoretical resistivity of 100% pure Type I Ultrapure water at 25 C?",
    opts: ["1.0 MOhm-cm", "10.0 MOhm-cm", "18.2 MOhm-cm", "50.0 MOhm-cm"],
    ans: 2,
    exp: "Type I Ultrapure water reaches 18.2 MOhm-cm resistivity."
  },
  {
    q: "How many gallons are in 1 cubic foot of water?",
    opts: ["8.34 gal", "7.48 gal", "62.4 gal", "12.0 gal"],
    ans: 1,
    exp: "1 cubic foot of water holds 7.48 gallons."
  },
  {
    q: "What is the EPA Maximum Contaminant Level (MCL) for Nitrate (as N) in drinking water?",
    opts: ["1.0 mg/L", "4.0 mg/L", "10 mg/L", "20 mg/L"],
    ans: 2,
    exp: "The federal MCL for nitrate as nitrogen is 10 mg/L."
  },
  {
    q: "A 12.5% sodium hypochlorite solution contains approximately how many pounds of available chlorine per gallon?",
    opts: ["0.52 lbs/gal", "1.04 lbs/gal", "2.08 lbs/gal", "8.34 lbs/gal"],
    ans: 1,
    exp: "12.5% hypo is roughly 1.04 lbs available Cl2 per gallon."
  },
  {
    q: "How many minutes are in one 24-hour day for GPM-to-GPD conversions?",
    opts: ["720 min", "1,200 min", "1,440 min", "86,400 min"],
    ans: 2,
    exp: "24 hours x 60 minutes = 1,440 minutes/day."
  },
  {
    q: "A clearwell holds 150,000 gallons and flow is 250 GPM. What is the theoretical detention time?",
    opts: ["6 hours", "10 hours", "12 hours", "24 hours"],
    ans: 1,
    exp: "150,000 gal / 250 GPM = 600 min = 10 hours."
  },
  {
    q: "Which test method is most commonly used in the field to measure free and total chlorine residual?",
    opts: ["Jar test", "DPD colorimetric", "Titration for hardness", "Nephelometry"],
    ans: 1,
    exp: "DPD colorimetric testing is standard for free and total chlorine."
  },
  {
    q: "What is the primary purpose of adding alum or PACl during coagulation?",
    opts: ["Raise pH", "Kill viruses", "Neutralize particle charges to form floc", "Remove hardness"],
    ans: 2,
    exp: "Coagulants destabilize negatively charged colloids so they clump into floc."
  },
  {
    q: "What unit is used to express turbidity measured by a nephelometer?",
    opts: ["mg/L", "NTU", "ppm", "psi"],
    ans: 1,
    exp: "Turbidity is measured in Nephelometric Turbidity Units (NTU)."
  },
  {
    q: "If pressure at a hydrant drops from 60 psi to 30 psi, how many feet of head was lost?",
    opts: ["30 ft", "69.3 ft", "13.0 ft", "90 ft"],
    ans: 1,
    exp: "1 psi = 2.31 ft of head. 30 psi x 2.31 = 69.3 ft."
  },
  {
    q: "Which chemical is typically used to regenerate manganese greensand filter media?",
    opts: ["Sodium hydroxide", "Potassium permanganate (KMnO4)", "Hydrochloric acid", "Ferric chloride"],
    ans: 1,
    exp: "KMnO4 oxidizes iron/manganese and regenerates greensand media."
  },
  {
    q: "What is the minimum distribution system pressure generally required under normal operating conditions?",
    opts: ["10 psi", "20 psi", "40 psi", "60 psi"],
    ans: 1,
    exp: "Most primacy agencies require at least 20 psi at all points during peak demand/fire flow."
  },
  {
    q: "Under the Total Coliform Rule, what action level triggers a Level 1 assessment if exceeded?",
    opts: ["Zero detections allowed", "5.0% positive monthly samples (>=40 samples/mo)", "25% positive", "1.0 mg/L"],
    ans: 1,
    exp: "Exceeding 5.0% total coliform-positive samples triggers a Level 1 assessment."
  },
  {
    q: "CT value in disinfection compliance stands for:",
    opts: ["Chlorine x Temperature", "Concentration x Contact Time", "Coagulation x Turbidity", "Clearwell x Throughput"],
    ans: 1,
    exp: "CT = Disinfectant Concentration (mg/L) x Contact Time (minutes)."
  },
  {
    q: "What is the primary cause of red water complaints from iron in a distribution system?",
    opts: ["High pH above 9.0", "Excess chlorine residual", "Corrosion / unoxidized soluble iron", "Too much fluoride"],
    ans: 2,
    exp: "Oxidized iron (ferric) precipitates out and discolors water."
  },
  {
    q: "A 1.0 mg/L concentration is equivalent to which ratio?",
    opts: ["1 part per hundred", "1 part per thousand", "1 part per million (ppm)", "1 part per billion (ppb)"],
    ans: 2,
    exp: "1 mg/L = 1 part per million (ppm) in dilute aqueous solutions."
  },
  {
    q: "What is the recommended minimum free chlorine residual at the far ends of a distribution system?",
    opts: ["0.0 mg/L", "0.2 mg/L", "1.5 mg/L", "4.0 mg/L"],
    ans: 1,
    exp: "EPA/state rules generally require detectable residual (commonly >= 0.2 mg/L free Cl2)."
  },
  {
    q: "Which of the following is the primary disinfection byproduct (DBP) class regulated under the Stage 2 DBP Rule?",
    opts: ["Nitrates", "Trihalomethanes (TTHMs) & HAA5", "Sulfates", "Calcium carbonate"],
    ans: 1,
    exp: "TTHMs and HAA5 form when chlorine reacts with natural organic matter."
  },
  {
    q: "What lab test is used to determine the optimum coagulant dose for changing raw water turbidity?",
    opts: ["BOD test", "Jar test", "Secchi disk", "Sieve analysis"],
    ans: 1,
    exp: "Jar testing simulates plant rapid mix, flocculation, and settling at lab scale."
  },
  {
    q: "How many gallons of water weigh 1,000 pounds?",
    opts: ["100 gal", "119.9 gal", "133.7 gal", "250 gal"],
    ans: 1,
    exp: "1,000 lbs / 8.34 lbs/gal = 119.9 gallons."
  }
];

const SAVE_KEY = "mgd_water_inc_v5_save";

const DEFAULT_STATE = {
  water: 0,
  cash: 0,
  lifetimeWater: 0,
  totalStrokes: 0,
  cylinderIdx: 0,
  pumps: {
    ghouls_10gs05: 0,
    ghouls_25gs15: 0,
    flomotion_sc75: 0,
    ghouls_3196: 0,
    peerless_vtp: 0
  },
  train: {
    greensand: 0,
    coag_floc: 0,
    clarifier: 0,
    dual_filter: 0
  },
  upwDiversion: 0,
  gear: {
    auto_meter: false,
    stunner_45: false,
    golvibond_md100: false,
    hax_2100q: false,
    stunner_85: false,
    hax_tu5300: false
  },
  autoSellOn: false,
  targetDose: 2.5,
  weatherIdx: 0,
  nextWeatherTime: Date.now() + 90000,
  stormsDialedCount: 0,
  lastStormScoredIdx: -1,
  scadaUnlocked: {
    t1_manual: false,
    scada_pumps: false,
    scada_pid: false,
    scada_train: false,
    t3_endurance: false,
    scada_prestige: false
  },
  scadaEnabled: {
    t1_manual: true,
    scada_pumps: true,
    scada_pid: true,
    scada_train: true,
    t3_endurance: true,
    scada_prestige: true
  },
  licenseCredits: 0,
  primacyState: "PA",
  quizAnsweredUnique: [],
  quizRepeatBonus: 0,
  surgeUntil: 0,
  lastTick: Date.now()
};

let state = loadState();
let currentQuizIdx = 0;

function cloneDefaults() {
  return JSON.parse(JSON.stringify(DEFAULT_STATE));
}

function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return cloneDefaults();
    const parsed = JSON.parse(raw);
    const merged = cloneDefaults();
    Object.assign(merged, parsed);
    merged.pumps = Object.assign(cloneDefaults().pumps, parsed.pumps || {});
    merged.train = Object.assign(cloneDefaults().train, parsed.train || {});
    merged.gear = Object.assign(cloneDefaults().gear, parsed.gear || {});
    merged.scadaUnlocked = Object.assign(cloneDefaults().scadaUnlocked, parsed.scadaUnlocked || {});
    merged.scadaEnabled = Object.assign(cloneDefaults().scadaEnabled, parsed.scadaEnabled || {});
    if (!Array.isArray(merged.quizAnsweredUnique)) merged.quizAnsweredUnique = [];
    merged.lastTick = Date.now();
    return merged;
  } catch (e) {
    return cloneDefaults();
  }
}

function saveState() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch (e) {}
}

function fmt(n, d = 2) {
  if (!isFinite(n)) return "0";
  if (Math.abs(n) >= 1e9) return (n / 1e9).toFixed(2) + "B";
  if (Math.abs(n) >= 1e6) return (n / 1e6).toFixed(2) + "M";
  if (Math.abs(n) >= 1e3) return (n / 1e3).toFixed(2) + "k";
  return n.toFixed(d);
}

function getPumpCost(p) {
  const count = state.pumps[p.id] || 0;
  return Math.floor(p.baseCost * Math.pow(p.costMult, count));
}

function getTrainCost(t) {
  const count = state.train[t.id] || 0;
  return Math.floor(t.baseCost * Math.pow(t.costMult, count));
}

function getBaseGpm() {
  let gpm = 0;
  for (const p of PUMPS) {
    gpm += (state.pumps[p.id] || 0) * p.gpm;
  }
  return gpm;
}

function getFlowMultiplier() {
  let mult = 1;
  if (state.scadaUnlocked.t3_endurance) mult *= 1.10;
  if (Date.now() < state.surgeUntil) {
    mult *= state.scadaUnlocked.t1_manual ? 1.10 : 1.05;
  }
  if (state.licenseCredits > 0) {
    mult *= 1 + state.licenseCredits * 0.15;
  }
  return mult;
}

function getCurrentGpm() {
  return getBaseGpm() * getFlowMultiplier();
}

function getFreeResidual() {
  const w = WEATHER_EVENTS[state.weatherIdx] || WEATHER_EVENTS[0];
  return state.targetDose - w.demand;
}

function getComplianceMultiplier() {
  if (!state.gear.stunner_45) return 1.0;
  const res = getFreeResidual();
  if (res >= 1.0 && res <= 1.5) return 1.75;
  if (res >= 0.5 && res <= 2.0) return 1.25;
  if (res < 0.2) return 0.6;
  return 0.9;
}

function getRatePerGallon() {
  let rate = 0.04;
  for (const t of TRAIN_STAGES) {
    const c = state.train[t.id] || 0;
    if (c > 0) rate *= Math.pow(t.rateMult, c);
  }
  if (state.gear.golvibond_md100) rate *= 1.50;
  if (state.gear.hax_2100q) rate *= 1.75;
  if (state.gear.stunner_85) rate *= 2.00;
  if (state.gear.hax_tu5300) rate *= 2.50;
  rate *= getComplianceMultiplier();
  if (state.quizRepeatBonus > 0) rate *= 1 + state.quizRepeatBonus;
  if (state.licenseCredits > 0) rate *= 1 + state.licenseCredits * 0.20;
  return rate;
}

function getPendingLicenseCredits() {
  const lifetimeMgdDays = state.lifetimeWater / 100000;
  const totalPossible = Math.floor(Math.sqrt(lifetimeMgdDays) * 2.5);
  return Math.max(0, totalPossible - state.licenseCredits);
}

function getDepRank() {
  let title = DEP_RANKS[0].title;
  for (const r of DEP_RANKS) {
    if (state.licenseCredits >= r.minCredits) title = r.title;
  }
  return title;
}

function doHandPump() {
  const cyl = CYLINDERS[state.cylinderIdx] || CYLINDERS[0];
  const added = cyl.gal * getFlowMultiplier();
  state.water += added;
  state.lifetimeWater += added;
  state.totalStrokes += 1;
  state.surgeUntil = Date.now() + 4000;
  checkScadaUnlocks();
  renderAll();
}

function sellAllWater() {
  if (state.water <= 0) return;
  const earned = state.water * getRatePerGallon();
  state.cash += earned;
  state.water = 0;
  renderAll();
}

function buyCylinder(idx) {
  const cyl = CYLINDERS[idx];
  if (!cyl || idx <= state.cylinderIdx) return;
  if (state.cash < cyl.cost) return;
  state.cash -= cyl.cost;
  state.cylinderIdx = idx;
  renderAll();
}

function buyPump(id) {
  const p = PUMPS.find(x => x.id === id);
  if (!p) return;
  const cost = getPumpCost(p);
  if (state.cash < cost) return;
  state.cash -= cost;
  state.pumps[id] = (state.pumps[id] || 0) + 1;
  renderAll();
}

function buyTrain(id) {
  const t = TRAIN_STAGES.find(x => x.id === id);
  if (!t) return;
  const cost = getTrainCost(t);
  if (state.cash < cost) return;
  state.cash -= cost;
  state.train[id] = (state.train[id] || 0) + 1;
  checkScadaUnlocks();
  renderAll();
}

function buyGear(id) {
  const g = CHEM_GEAR.find(x => x.id === id);
  if (!g || state.gear[id]) return;
  if (state.cash < g.cost) return;
  state.cash -= g.cost;
  state.gear[id] = true;
  if (id === "auto_meter") state.autoSellOn = true;
  renderAll();
}

function checkScadaUnlocks() {
  const t1Done = state.scadaUnlocked.t1_manual && state.scadaUnlocked.scada_pumps;
  const t2Done = state.scadaUnlocked.scada_pid && state.scadaUnlocked.scada_train;

  if (!state.scadaUnlocked.t1_manual && state.totalStrokes >= 100) {
    state.scadaUnlocked.t1_manual = true;
  }
  if (
    !state.scadaUnlocked.scada_pumps &&
    (state.lifetimeWater >= 10000 || state.quizAnsweredUnique.length >= 3)
  ) {
    state.scadaUnlocked.scada_pumps = true;
  }
  if (t1Done) {
    if (!state.scadaUnlocked.scada_pid && state.stormsDialedCount >= 3) {
      state.scadaUnlocked.scada_pid = true;
    }
    const mgd = (getCurrentGpm() * 1440) / 1e6;
    if (!state.scadaUnlocked.scada_train && mgd >= 0.25 && (state.train.greensand || 0) >= 1) {
      state.scadaUnlocked.scada_train = true;
    }
  }
  if (t2Done) {
    if (!state.scadaUnlocked.t3_endurance && state.totalStrokes >= 1000) {
      state.scadaUnlocked.t3_endurance = true;
    }
    if (!state.scadaUnlocked.scada_prestige && state.licenseCredits >= 15) {
      state.scadaUnlocked.scada_prestige = true;
    }
  }
}

function runScadaAutomation() {
  if (state.scadaUnlocked.scada_pumps && state.scadaEnabled.scada_pumps) {
    const nextCyl = state.cylinderIdx + 1;
    if (CYLINDERS[nextCyl] && state.cash >= CYLINDERS[nextCyl].cost) {
      buyCylinder(nextCyl);
    }
    for (const p of PUMPS) {
      const cost = getPumpCost(p);
      if (state.cash >= cost) {
        state.cash -= cost;
        state.pumps[p.id] = (state.pumps[p.id] || 0) + 1;
      }
    }
  }
  if (state.scadaUnlocked.scada_pid && state.scadaEnabled.scada_pid && state.gear.stunner_45) {
    const w = WEATHER_EVENTS[state.weatherIdx] || WEATHER_EVENTS[0];
    state.targetDose = Number((w.demand + 1.25).toFixed(2));
  }
  if (state.scadaUnlocked.scada_train && state.scadaEnabled.scada_train) {
    for (const t of TRAIN_STAGES) {
      const cost = getTrainCost(t);
      if (state.cash >= cost) {
        state.cash -= cost;
        state.train[t.id] = (state.train[t.id] || 0) + 1;
      }
    }
  }
  if (state.scadaUnlocked.scada_prestige && state.scadaEnabled.scada_prestige) {
    if (getPendingLicenseCredits() >= 5) {
      prestigeReset();
    }
  }
}

function prestigeReset() {
  const pending = getPendingLicenseCredits();
  if (pending <= 0) return;
  const keep = {
    licenseCredits: state.licenseCredits + pending,
    primacyState: state.primacyState,
    quizAnsweredUnique: state.quizAnsweredUnique.slice(),
    quizRepeatBonus: state.quizRepeatBonus,
    scadaUnlocked: Object.assign({}, state.scadaUnlocked),
    scadaEnabled: Object.assign({}, state.scadaEnabled),
    totalStrokes: state.totalStrokes
  };
  state = cloneDefaults();
  Object.assign(state, keep);
  saveState();
  renderAll();
}

function answerQuiz(optIdx) {
  const q = QUIZ_BANK[currentQuizIdx];
  const fb = document.getElementById("quiz-feedback");
  if (!q) return;
  if (optIdx === q.ans) {
    const isNew = !state.quizAnsweredUnique.includes(currentQuizIdx);
    if (isNew) {
      state.quizAnsweredUnique.push(currentQuizIdx);
      state.licenseCredits += 1;
      if (fb) fb.textContent = "Correct! +1 License Credit. " + q.exp;
    } else {
      state.quizRepeatBonus += 0.0001; // +0.01% repeat reward
      if (fb) fb.textContent = "Correct (repeat)! +0.01% permanent rate bonus. " + q.exp;
    }
    checkScadaUnlocks();
  } else {
    if (fb) fb.textContent = "Incorrect. " + q.exp;
  }
  currentQuizIdx = (currentQuizIdx + 1) % QUIZ_BANK.length;
  saveState();
  renderQuiz();
  renderHeader();
}

function tick() {
  const now = Date.now();
  const dt = Math.min(2, Math.max(0, (now - state.lastTick) / 1000));
  state.lastTick = now;

  const galPerSec = getCurrentGpm() / 60;
  if (galPerSec > 0) {
    const produced = galPerSec * dt;
    state.water += produced;
    state.lifetimeWater += produced;
  }

  if (state.gear.auto_meter && state.autoSellOn && state.water > 0) {
    state.cash += state.water * getRatePerGallon();
    state.water = 0;
  }

  if (now >= state.nextWeatherTime) {
    state.weatherIdx = (state.weatherIdx + 1) % WEATHER_EVENTS.length;
    state.nextWeatherTime = now + 90000;
  }

  if (state.gear.stunner_45) {
    const res = getFreeResidual();
    if (res >= 1.0 && res <= 1.5 && state.lastStormScoredIdx !== state.weatherIdx) {
      state.lastStormScoredIdx = state.weatherIdx;
      state.stormsDialedCount += 1;
    }
  }

  checkScadaUnlocks();
  runScadaAutomation();
  renderHeader();
}

function switchTab(tabName) {
  document.querySelectorAll(".tab-panel").forEach(el => {
    el.style.display = "none";
    el.classList.remove("active");
  });
  document.querySelectorAll(".tab-btn, [data-tab]").forEach(btn => {
    btn.classList.remove("active");
    if (btn.getAttribute("data-tab") === tabName) btn.classList.add("active");
  });
  const target = document.getElementById("tab-" + tabName) || document.getElementById(tabName);
  if (target) {
    target.style.display = "block";
    target.classList.add("active");
  }
}

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function renderHeader() {
  const gpm = getCurrentGpm();
  const mgd = (gpm * 1440) / 1e6;
  setText("stat-cash", "$" + fmt(state.cash));
  setText("stat-water", fmt(state.water) + " gal");
  setText("stat-gpm", fmt(gpm, 1) + " GPM");
  setText("stat-mgd", mgd.toFixed(4) + " MGD");
  setText("stat-rate", "$" + getRatePerGallon().toFixed(3) + "/gal");
  setText("stat-credits", String(state.licenseCredits));
  setText("stat-rank", getDepRank());
  setText("stat-strokes", String(state.totalStrokes));
}

function renderPumps() {
  const box = document.getElementById("pumps-list");
  if (!box) return;
  let html = "";
  CYLINDERS.forEach((c, idx) => {
    if (idx === state.cylinderIdx + 1) {
      html += `<div class="card"><strong>${c.name}</strong><div>${c.oz} oz / stroke (${c.gal.toFixed(3)} gal)</div><button onclick="buyCylinder(${idx})">Upgrade $${fmt(c.cost, 0)}</button></div>`;
    }
  });
  PUMPS.forEach(p => {
    const owned = state.pumps[p.id] || 0;
    const cost = getPumpCost(p);
    html += `<div class="card"><strong>${p.name}</strong> (${owned})<div>${p.brandNote} — ${p.gpm} GPM</div><div>${p.desc}</div><button onclick="buyPump('${p.id}')">Buy $${fmt(cost, 0)}</button></div>`;
  });
  box.innerHTML = html;
}

function renderTrain() {
  const box = document.getElementById("train-list");
  if (!box) return;
  box.innerHTML = TRAIN_STAGES.map(t => {
    const owned = state.train[t.id] || 0;
    const cost = getTrainCost(t);
    return `<div class="card"><strong>${t.name}</strong> (${owned}) <span>[${t.tag}]</span><div>${t.desc}</div><button onclick="buyTrain('${t.id}')">Install $${fmt(cost, 0)}</button></div>`;
  }).join("");
}

function renderChem() {
  const box = document.getElementById("chem-list");
  if (!box) return;
  const w = WEATHER_EVENTS[state.weatherIdx] || WEATHER_EVENTS[0];
  const res = getFreeResidual();
  let html = `<div class="card"><strong>Weather: ${w.name}</strong><div>Demand: ${w.demand.toFixed(2)} mg/L | Dose: ${state.targetDose.toFixed(2)} mg/L | Free Cl2: ${res.toFixed(2)} mg/L (${getComplianceMultiplier()}x)</div><div>${w.desc}</div><input type="range" min="0" max="8" step="0.1" value="${state.targetDose}" oninput="state.targetDose=parseFloat(this.value);renderChem();" /></div>`;
  html += CHEM_GEAR.map(g => {
    const owned = !!state.gear[g.id];
    return `<div class="card"><strong>${g.name}</strong> <span>[${g.tag}]</span><div>${g.desc}</div>${owned ? "<button disabled>Installed</button>" : `<button onclick="buyGear('${g.id}')">Buy $${fmt(g.cost, 0)}</button>`}</div>`;
  }).join("");
  box.innerHTML = html;
}

function renderScada() {
  const box = document.getElementById("scada-list");
  if (!box) return;
  box.innerHTML = SCADA_CHALLENGES.map(s => {
    const unlocked = !!state.scadaUnlocked[s.id];
    const enabled = !!state.scadaEnabled[s.id];
    return `<div class="card"><strong>${s.name}</strong><div>Req: ${s.reqText}</div><div>${s.desc}</div>${unlocked ? `<button onclick="state.scadaEnabled['${s.id}']=!state.scadaEnabled['${s.id}'];renderScada();">${enabled ? "Active (ON)" : "Paused (OFF)"}</button>` : "<span>Locked</span>"}</div>`;
  }).join("");
}

function renderQuiz() {
  const box = document.getElementById("quiz-box");
  if (!box) return;
  const q = QUIZ_BANK[currentQuizIdx];
  if (!q) return;
  box.innerHTML = `<div class="card"><strong>CEU Question ${currentQuizIdx + 1}/${QUIZ_BANK.length}</strong><p>${q.q}</p>${q.opts.map((o, i) => `<button onclick="answerQuiz(${i})">${o}</button>`).join("")}<div id="quiz-feedback"></div></div>`;
}

function renderAll() {
  renderHeader();
  renderPumps();
  renderTrain();
  renderChem();
  renderScada();
  renderQuiz();
}

function wireEvents() {
  const handBtn = document.getElementById("hand-pump-btn") || document.getElementById("btn-pump");
  if (handBtn) handBtn.addEventListener("click", doHandPump);
  const sellBtn = document.getElementById("sell-btn") || document.getElementById("btn-sell");
  if (sellBtn) sellBtn.addEventListener("click", sellAllWater);
  const prestigeBtn = document.getElementById("prestige-btn") || document.getElementById("btn-prestige");
  if (prestigeBtn) prestigeBtn.addEventListener("click", prestigeReset);
  document.querySelectorAll("[data-tab]").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  wireEvents();
  renderAll();
  setInterval(tick, 1000);
  setInterval(saveState, 5000);
});
