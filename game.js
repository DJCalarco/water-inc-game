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
    desc: "KMnO4 oxidation + Greensand media removes iron & manganese. Adds +35% contract rate per unit."
  },
  {
    id: "coag_floc",
    name: "PACl Coagulation & Flocculation Basin",
    tag: "Surface Water Train",
    baseCost: 2200,
    costMult: 1.55,
    rateMult: 1.45,
    desc: "Polyaluminum chloride rapid mix + paddle flocculators build settleable pin-floc. Adds +45% rate per unit."
  },
  {
    id: "clarifier",
    name: "Inclined Tube Settler Clarifier",
    tag: "Sedimentation",
    baseCost: 12000,
    costMult: 1.65,
    rateMult: 1.55,
    desc: "High-rate lamella plate sedimentation drops raw turbidity prior to filtration. Adds +55% rate per unit."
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

const PRIMACY_AGENCIES = {
  PA: { label: "PA DEP // OPERATOR SCADA" },
  NJ: { label: "NJDEP // OPERATOR SCADA" },
  OH: { label: "OHIO EPA // OPERATOR SCADA" },
  TX: { label: "TCEQ // OPERATOR SCADA" },
  CA: { label: "SWRCB // OPERATOR SCADA" }
};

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
const MAX_QUIZ_REPEAT_BONUS = 1.0; // +100% cap
const WEATHER_MIN_MS = 60000;      // 60s minimum between shifts
const WEATHER_MAX_MS = 150000;     // 150s maximum between shifts

function randomWeatherDelayMs() {
  return WEATHER_MIN_MS + Math.floor(Math.random() * (WEATHER_MAX_MS - WEATHER_MIN_MS));
}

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
  nextWeatherTime: Date.now() + randomWeatherDelayMs(),
  stormsDialedCount: 0,
  complianceStreak: 0,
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
let toastTimer = null;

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
    merged.quizRepeatBonus = Math.min(MAX_QUIZ_REPEAT_BONUS, Math.max(0, Number(merged.quizRepeatBonus) || 0));
    merged.complianceStreak = Math.max(0, parseInt(merged.complianceStreak, 10) || 0);
    if (!merged.nextWeatherTime || merged.nextWeatherTime < Date.now()) {
      merged.nextWeatherTime = Date.now() + randomWeatherDelayMs();
    }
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

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  el.style.display = "block";
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove("show");
    el.style.display = "none";
  }, 3000);
}

function fmt(n, d = 2) {
  if (!isFinite(n)) return "0";
  const a = Math.abs(n);
  if (a >= 1e15) return n.toExponential(2);
  if (a >= 1e12) return (n / 1e12).toFixed(2) + "T";
  if (a >= 1e9)  return (n / 1e9).toFixed(2) + "B";
  if (a >= 1e6)  return (n / 1e6).toFixed(2) + "M";
  if (a >= 1e3)  return (n / 1e3).toFixed(2) + "k";
  return n.toFixed(d);
}

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function setHtml(id, html) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = html;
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
    let unitGpm = p.gpm;
    if (state.primacyState === "OH" && (p.id === "ghouls_10gs05" || p.id === "ghouls_25gs15")) {
      unitGpm *= 1.15;
    }
    if (state.primacyState === "TX" && (p.id === "flomotion_sc75" || p.id === "ghouls_3196" || p.id === "peerless_vtp")) {
      unitGpm *= 1.15;
    }
    gpm += (state.pumps[p.id] || 0) * unitGpm;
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

function isResidualInSpec() {
  const res = getFreeResidual();
  return res >= 1.0 && res <= 1.5;
}

function getComplianceMultiplier() {
  if (!state.gear.stunner_45) return 1.0;
  const res = getFreeResidual();
  let bonus = 1.0;
  if (res >= 1.0 && res <= 1.5) bonus = 1.75;
  else if (res >= 0.5 && res <= 2.0) bonus = 1.25;
  else if (res < 0.2) bonus = 0.60;
  else bonus = 0.90;

  if (state.primacyState === "NJ" && bonus > 1.0) {
    bonus *= 1.15;
  }
  if (res >= 1.0 && res <= 1.5 && state.complianceStreak > 0) {
    const streakBonus = Math.min(0.25, state.complianceStreak * 0.05);
    bonus *= 1 + streakBonus;
  }
  return bonus;
}

function getCeuMultiplier() {
  const uniqueMult = 1 + state.quizAnsweredUnique.length * 0.10;
  const repeatMult = 1 + Math.min(MAX_QUIZ_REPEAT_BONUS, state.quizRepeatBonus);
  return uniqueMult * repeatMult;
}

function getRatePerGallon() {
  let rate = 1.50;
  let trainMult = 1.0;
  for (const t of TRAIN_STAGES) {
    const c = state.train[t.id] || 0;
    if (c > 0) {
      trainMult += (t.rateMult - 1.0) * c;
    }
  }
  rate *= trainMult;
  if (state.gear.golvibond_md100) rate *= 1.50;
  if (state.gear.hax_2100q) rate *= 1.75;
  if (state.gear.stunner_85) rate *= 2.00;
  if (state.gear.hax_tu5300) rate *= 2.50;
  if (state.primacyState === "PA") rate *= 1.15;
  if (state.primacyState === "CA" && (state.gear.golvibond_md100 || state.gear.hax_2100q || state.gear.hax_tu5300)) {
    rate *= 1.15;
  }
  rate *= getComplianceMultiplier();
  rate *= getCeuMultiplier();
  if (state.licenseCredits > 0) {
    rate *= 1 + state.licenseCredits * 0.20;
  }
  return rate;
}

function getUpwOutputPerSec() {
  if ((state.train.dual_filter || 0) < 6 || state.upwDiversion <= 0) {
    return { galPerSec: 0, gpd: 0, cashPerSec: 0 };
  }
  const totalGalPerSec = getCurrentGpm() / 60;
  const upwGalPerSec = totalGalPerSec * (state.upwDiversion / 100);
  const upwRate = getRatePerGallon() * 4.0 * (state.primacyState === "CA" ? 1.15 : 1.0);
  return {
    galPerSec: upwGalPerSec,
    gpd: upwGalPerSec * 86400,
    cashPerSec: upwGalPerSec * upwRate
  };
}

function getCashPerSec() {
  const gpm = getCurrentGpm();
  const galPerSec = gpm / 60;
  const upw = getUpwOutputPerSec();
  const netGalPerSec = Math.max(0, galPerSec - upw.galPerSec);
  const potableCashPerSec = state.gear.auto_meter && state.autoSellOn
    ? netGalPerSec * getRatePerGallon()
    : 0;
  return potableCashPerSec + upw.cashPerSec;
}

function getPendingLicenseCredits() {
  if (state.lifetimeWater < 50000) return 0;
  const totalPossible = Math.floor(Math.sqrt(state.lifetimeWater / 50000));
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
  showToast("Sold water for $" + fmt(earned));
  renderAll();
}

function toggleAutoSell() {
  if (!state.gear.auto_meter) {
    showToast("Install Badger M25 Inline Totalizer in Chem tab first.");
    return;
  }
  state.autoSellOn = !state.autoSellOn;
  renderAll();
}

function buyCylinder(idx) {
  const cyl = CYLINDERS[idx];
  if (!cyl || idx <= state.cylinderIdx) return;
  if (state.cash < cyl.cost) return;
  state.cash -= cyl.cost;
  state.cylinderIdx = idx;
  showToast("Upgraded to " + cyl.name);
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
  showToast("Installed " + g.name);
  renderAll();
}

function checkScadaUnlocks() {
  const t1Done = state.scadaUnlocked.t1_manual && state.scadaUnlocked.scada_pumps;
  const t2Done = state.scadaUnlocked.scada_pid && state.scadaUnlocked.scada_train;

  if (!state.scadaUnlocked.t1_manual && state.totalStrokes >= 100) {
    state.scadaUnlocked.t1_manual = true;
    showToast("SCADA Unlocked: Manual Priming (+10% surge)");
  }
  if (
    !state.scadaUnlocked.scada_pumps &&
    (state.lifetimeWater >= 10000 || state.quizAnsweredUnique.length >= 3)
  ) {
    state.scadaUnlocked.scada_pumps = true;
    showToast("SCADA Unlocked: PLC Pump Sequencer");
  }
  if (t1Done) {
    if (!state.scadaUnlocked.scada_pid && state.stormsDialedCount >= 3) {
      state.scadaUnlocked.scada_pid = true;
      showToast("SCADA Unlocked: Chlorine PID Controller");
    }
    const mgd = (getCurrentGpm() * 1440) / 1e6;
    if (!state.scadaUnlocked.scada_train && mgd >= 0.25 && (state.train.greensand || 0) >= 1) {
      state.scadaUnlocked.scada_train = true;
      showToast("SCADA Unlocked: Filter & Backwash Sequencer");
    }
  }
  if (t2Done) {
    if (!state.scadaUnlocked.t3_endurance && state.totalStrokes >= 1000) {
      state.scadaUnlocked.t3_endurance = true;
      showToast("SCADA Unlocked: Endurance Operator (+10% flow)");
    }
    if (!state.scadaUnlocked.scada_prestige && state.licenseCredits >= 15) {
      state.scadaUnlocked.scada_prestige = true;
      showToast("SCADA Unlocked: Auto-License Relay");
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
  if (state.scadaUnlocked.scada_pumps) {
    state.pumps.ghouls_10gs05 = 1;
  }
  saveState();
  showToast("License Upgraded! +" + pending + " Credits");
  renderAll();
}

function hardReset() {
  if (!confirm("Wipe ALL save data, licenses, and progress?")) return;
  localStorage.removeItem(SAVE_KEY);
  state = cloneDefaults();
  saveState();
  showToast("Save data wiped.");
  renderAll();
}

function answerQuiz(optIdx) {
  const q = QUIZ_BANK[currentQuizIdx];
  if (!q) return;
  if (optIdx === q.ans) {
    const isNew = !state.quizAnsweredUnique.includes(currentQuizIdx);
    if (isNew) {
      state.quizAnsweredUnique.push(currentQuizIdx);
      showToast("Correct! +10% permanent CEU efficiency.");
    } else if (state.quizRepeatBonus < MAX_QUIZ_REPEAT_BONUS) {
      state.quizRepeatBonus = Math.min(MAX_QUIZ_REPEAT_BONUS, state.quizRepeatBonus + 0.0001);
      showToast("Correct (repeat)! +0.01% bonus.");
    } else {
      showToast("Correct! Repeat CEU bonus maxed (+100%).");
    }
    checkScadaUnlocks();
  } else {
    showToast("Incorrect: " + q.exp);
  }
  currentQuizIdx = (currentQuizIdx + 1) % QUIZ_BANK.length;
  saveState();
  renderAll();
}

function switchTab(tabId) {
  document.querySelectorAll(".tab-view").forEach(el => el.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-tab") === tabId);
  });
  const target = document.getElementById(tabId);
  if (target) target.classList.add("active");
}

function updateChemNavAlert() {
  const btn = document.querySelector('.nav-btn[data-tab="tab-chem"]') ||
              document.querySelector('.nav-btn[data-tab="chem"]');
  if (!btn) return;
  const outOfSpec = state.gear.stunner_45 && !isResidualInSpec();
  btn.textContent = outOfSpec ? "CHEM !" : "CHEM";
  btn.style.color = outOfSpec ? "#fbbf24" : "";
}

function renderHeader() {
  const gpm = getCurrentGpm();
  const mgd = (gpm * 1440) / 1e6;
  const rate = getRatePerGallon();
  const flowMult = getFlowMultiplier();
  const cashPerSec = getCashPerSec();
  const agency = PRIMACY_AGENCIES[state.primacyState] || PRIMACY_AGENCIES.PA;

  setText("hdr-agency", agency.label);
  setText("hdr-license", state.licenseCredits + " License Credits");
  setText("hdr-water", fmt(state.water) + " gal");
  setText("hdr-flow", fmt(gpm, 2) + " GPM (" + mgd.toFixed(4) + " MGD)");
  setText("hdr-cash", "$" + fmt(state.cash));

  let rateLine = "$" + fmt(rate, 2) + "/gal | " + fmt(flowMult, 2) + "x Flow";
  if (cashPerSec > 0) rateLine += " | +$" + fmt(cashPerSec) + "/s";
  if (state.gear.stunner_45) {
    const res = getFreeResidual();
    const ok = isResidualInSpec();
    rateLine += ` | Cl2 ${res.toFixed(2)}${ok ? " OK" : "!"}`;
  }
  setText("hdr-rate", rateLine);
  updateChemNavAlert();
}

function renderPumps() {
  const cyl = CYLINDERS[state.cylinderIdx] || CYLINDERS[0];
  const strokeAmt = cyl.gal * getFlowMultiplier();
  setText("cylinder-spec", `${cyl.name} | ${cyl.oz} oz (${cyl.gal.toFixed(4)} gal) / stroke`);
  setText("btn-stroke", `STROKE HAND PUMP (+${strokeAmt.toFixed(4)} gal)`);

  const sellVal = state.water * getRatePerGallon();
  setText("btn-sell", `SELL WATER ($${fmt(sellVal)})`);

  const autoBtn = document.getElementById("btn-autosell");
  if (autoBtn) {
    if (!state.gear.auto_meter) {
      autoBtn.textContent = "AUTO-METER: LOCKED";
      autoBtn.classList.remove("on");
    } else {
      autoBtn.textContent = state.autoSellOn ? "AUTO-METER: ON" : "AUTO-METER: OFF";
      autoBtn.classList.toggle("on", state.autoSellOn);
    }
  }

  const nextCyl = CYLINDERS[state.cylinderIdx + 1];
  if (nextCyl) {
    const canAfford = state.cash >= nextCyl.cost;
    setHtml("card-cylinder", `
      <div class="card-header">
        <span class="card-title">${nextCyl.name}</span>
        <span class="card-tag">${nextCyl.oz} oz / stroke</span>
      </div>
      <div class="card-desc">Upgrades manual stroke output to ${nextCyl.gal.toFixed(4)} gal before multipliers.</div>
      <button class="btn-buy" ${canAfford ? "" : "disabled"} onclick="buyCylinder(${state.cylinderIdx + 1})">
        <span>Upgrade Cylinder</span>
        <span>$${fmt(nextCyl.cost, 0)}</span>
      </button>
    `);
  } else {
    setHtml("card-cylinder", `
      <div class="card-header">
        <span class="card-title">${cyl.name}</span>
        <span class="card-tag">MAXED</span>
      </div>
      <div class="card-desc">Highest-output hand pump cylinder installed.</div>
    `);
  }

  const pumpHtml = PUMPS.map(p => {
    const owned = state.pumps[p.id] || 0;
    const cost = getPumpCost(p);
    const canAfford = state.cash >= cost;
    return `
      <div class="card">
        <div class="card-header">
          <span class="card-title">${p.name}</span>
          <span class="card-tag">${owned} owned</span>
        </div>
        <div class="card-desc">${p.brandNote} — ${p.desc}</div>
        <button class="btn-buy" ${canAfford ? "" : "disabled"} onclick="buyPump('${p.id}')">
          <span>Install Unit (+${p.gpm} GPM)</span>
          <span>$${fmt(cost, 0)}</span>
        </button>
      </div>
    `;
  }).join("");
  setHtml("pump-list", pumpHtml);
}

function renderTrain() {
  const trainHtml = TRAIN_STAGES.map(t => {
    const owned = state.train[t.id] || 0;
    const cost = getTrainCost(t);
    const canAfford = state.cash >= cost;
    const addPct = Math.round((t.rateMult - 1) * 100);
    return `
      <div class="card">
        <div class="card-header">
          <span class="card-title">${t.name}</span>
          <span class="card-tag">${t.tag} (${owned})</span>
        </div>
        <div class="card-desc">${t.desc}</div>
        <button class="btn-buy" ${canAfford ? "" : "disabled"} onclick="buyTrain('${t.id}')">
          <span>Install Stage (+${addPct}%)</span>
          <span>$${fmt(cost, 0)}</span>
        </button>
      </div>
    `;
  }).join("");
  setHtml("train-list", trainHtml);

  const dualCount = state.train.dual_filter || 0;
  const unlocked = dualCount >= 6;
  const slider = document.getElementById("upw-slider");
  if (slider) {
    slider.disabled = !unlocked;
    slider.value = state.upwDiversion;
  }
  setText("upw-status", unlocked ? "ONLINE (18.2 MOhm-cm)" : "Requires 6 Dual-Media Filters");
  setText("upw-div-display", state.upwDiversion + "%");
  const upw = getUpwOutputPerSec();
  setHtml("upw-math", `
    Filters Installed: ${dualCount} / 6<br />
    Ultrapure Output: ${fmt(upw.gpd)} GPD ($${fmt(upw.cashPerSec)}/sec)
  `);
}

function renderChem() {
  const w = WEATHER_EVENTS[state.weatherIdx] || WEATHER_EVENTS[0];
  const res = getFreeResidual();
  const gpm = getCurrentGpm();
  const mgd = (gpm * 1440) / 1e6;
  const lbsPerDay = mgd * state.targetDose * 8.34;
  const hypoGpd = lbsPerDay / 1.04;
  const streakPct = Math.min(25, state.complianceStreak * 5);

  setText("weather-title", w.name);
  setText(
    "chem-status",
    state.gear.stunner_45
      ? `Compliance: ${getComplianceMultiplier().toFixed(2)}x${streakPct > 0 ? ` (+${streakPct}% streak)` : ""}`
      : "Feeder Not Installed"
  );
  setText("weather-desc", w.desc);
  setText("demand-math", `Influent Cl2 Demand: ${w.demand.toFixed(2)} mg/L | Target Free Residual: 1.00 - 1.50 mg/L`);
  setText("dose-display", state.targetDose.toFixed(1) + " mg/L");
  const slider = document.getElementById("dose-slider");
  if (slider && document.activeElement !== slider) {
    slider.value = state.targetDose;
  }
  setHtml("chem-math", `
    Feed = ${mgd.toFixed(4)} MGD x ${state.targetDose.toFixed(1)} mg/L x 8.34 = ${lbsPerDay.toFixed(3)} lbs/day<br />
    12.5% Hypo = ${hypoGpd.toFixed(3)} GPD | Free Residual: ${res.toFixed(2)} mg/L
  `);

  const chemHtml = CHEM_GEAR.map(g => {
    const owned = !!state.gear[g.id];
    const canAfford = state.cash >= g.cost;
    return `
      <div class="card">
        <div class="card-header">
          <span class="card-title">${g.name}</span>
          <span class="card-tag">${owned ? "INSTALLED" : g.tag}</span>
        </div>
        <div class="card-desc">${g.desc}</div>
        ${owned
          ? `<button class="btn-buy" disabled><span>Installed</span><span>ACTIVE</span></button>`
          : `<button class="btn-buy" ${canAfford ? "" : "disabled"} onclick="buyGear('${g.id}')"><span>Install Equipment</span><span>$${fmt(g.cost, 0)}</span></button>`
        }
      </div>
    `;
  }).join("");
  setHtml("chem-list", chemHtml);
}

function renderScada() {
  const scadaHtml = SCADA_CHALLENGES.map(s => {
    const unlocked = !!state.scadaUnlocked[s.id];
    const enabled = !!state.scadaEnabled[s.id];
    return `
      <div class="card">
        <div class="card-header">
          <span class="card-title">${s.name}</span>
          <span class="card-tag">${unlocked ? (enabled ? "ONLINE" : "PAUSED") : "LOCKED"}</span>
        </div>
        <div class="card-desc"><strong>Requirement:</strong> ${s.reqText}<br />${s.desc}</div>
        ${unlocked
          ? `<button class="btn-buy" onclick="state.scadaEnabled['${s.id}']=!state.scadaEnabled['${s.id}'];renderScada();"><span>Relay Control</span><span>${enabled ? "TURN OFF" : "TURN ON"}</span></button>`
          : `<button class="btn-buy" disabled><span>Challenge Incomplete</span><span>LOCKED</span></button>`
        }
      </div>
    `;
  }).join("");
  setHtml("scada-list", scadaHtml);
}

function renderLicense() {
  const pending = getPendingLicenseCredits();
  const flowPct = state.licenseCredits * 15;
  const ratePct = state.licenseCredits * 20;
  setText("dep-rank-title", getDepRank());
  setText("dep-mult-tag", `+${flowPct}% Flow / +${ratePct}% Rate`);
  setText("dep-math", `Lifetime Treated: ${fmt(state.lifetimeWater, 0)} gal | Pending Credits: +${pending} (Requires 50K gal)`);

  const pBtn = document.getElementById("btn-prestige");
  if (pBtn) {
    pBtn.disabled = pending <= 0;
    pBtn.textContent = `APPLY FOR LICENSE UPGRADE (+${pending} CREDITS)`;
  }

  const sel = document.getElementById("state-select");
  if (sel) sel.value = state.primacyState;

  setText("ceu-tag", `CEU Mult: ${getCeuMultiplier().toFixed(2)}x`);
  const q = QUIZ_BANK[currentQuizIdx];
  if (q) {
    setHtml("quiz-container", `
      <div style="font-size:13px; margin:8px 0; color:#fff;"><strong>Q${currentQuizIdx + 1}/${QUIZ_BANK.length}:</strong> ${q.q}</div>
      ${q.opts.map((o, i) => `
        <button class="btn-buy" style="margin-top:6px;" onclick="answerQuiz(${i})">
          <span>${o}</span>
          <span>SELECT</span>
        </button>
      `).join("")}
    `);
  }
}

function renderAll() {
  renderHeader();
  renderPumps();
  renderTrain();
  renderChem();
  renderScada();
  renderLicense();
}

function tick() {
  const now = Date.now();
  const dt = Math.min(2, Math.max(0, (now - state.lastTick) / 1000));
  state.lastTick = now;

  const gpm = getCurrentGpm();
  const galPerSec = gpm / 60;
  const upw = getUpwOutputPerSec();
  if (galPerSec > 0) {
    const netGalPerSec = Math.max(0, galPerSec - upw.galPerSec);
    const produced = netGalPerSec * dt;
    state.water += produced;
    state.lifetimeWater += galPerSec * dt;
  }
  if (upw.cashPerSec > 0) {
    state.cash += upw.cashPerSec * dt;
  }

  if (state.gear.auto_meter && state.autoSellOn && state.water > 0) {
    state.cash += state.water * getRatePerGallon();
    state.water = 0;
  }

  if (now >= state.nextWeatherTime) {
    if (state.gear.stunner_45) {
      if (isResidualInSpec()) {
        state.complianceStreak = Math.min(5, state.complianceStreak + 1);
      } else {
        state.complianceStreak = 0;
      }
    }
    let nextIdx = state.weatherIdx;
    while (nextIdx === state.weatherIdx && WEATHER_EVENTS.length > 1) {
      nextIdx = Math.floor(Math.random() * WEATHER_EVENTS.length);
    }
    state.weatherIdx = nextIdx;
    state.nextWeatherTime = now + randomWeatherDelayMs();
    const w = WEATHER_EVENTS[state.weatherIdx];
    showToast(`Weather Shift: ${w.name} (Demand ${w.demand.toFixed(1)} mg/L)`);
  }

  if (state.gear.stunner_45 && isResidualInSpec() && state.lastStormScoredIdx !== state.weatherIdx) {
    state.lastStormScoredIdx = state.weatherIdx;
    state.stormsDialedCount += 1;
  }

  checkScadaUnlocks();
  runScadaAutomation();
  renderAll();
}

function wireEvents() {
  const strokeBtn = document.getElementById("btn-stroke");
  if (strokeBtn) strokeBtn.addEventListener("click", doHandPump);

  const sellBtn = document.getElementById("btn-sell");
  if (sellBtn) sellBtn.addEventListener("click", sellAllWater);

  const autoBtn = document.getElementById("btn-autosell");
  if (autoBtn) autoBtn.addEventListener("click", toggleAutoSell);

  const prestigeBtn = document.getElementById("btn-prestige");
  if (prestigeBtn) prestigeBtn.addEventListener("click", prestigeReset);

  const hardResetBtn = document.getElementById("btn-hard-reset");
  if (hardResetBtn) hardResetBtn.addEventListener("click", hardReset);

  const doseSlider = document.getElementById("dose-slider");
  if (doseSlider) {
    doseSlider.addEventListener("input", e => {
      state.targetDose = parseFloat(e.target.value);
      renderChem();
    });
  }

  const upwSlider = document.getElementById("upw-slider");
  if (upwSlider) {
    upwSlider.addEventListener("input", e => {
      state.upwDiversion = parseInt(e.target.value, 10) || 0;
      renderTrain();
    });
  }

  const stateSelect = document.getElementById("state-select");
  if (stateSelect) {
    stateSelect.addEventListener("change", e => {
      state.primacyState = e.target.value;
      saveState();
      renderAll();
    });
  }

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  wireEvents();
  renderAll();
  setInterval(tick, 1000);
  setInterval(saveState, 5000);
});
