/* MGD: Water Treatment Incremental - v4 Core Engine */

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
    id: "scada_pumps",
    name: "PLC Pump Sequencer (Auto-Buy Pumps)",
    reqText: "Reach 10,000 lifetime gallons pumped (or pass 2 CEU questions).",
    desc: "Automatically purchases affordable hand-pump cylinders and extraction pumps every second."
  },
  {
    id: "scada_pid",
    name: "Closed-Loop Chlorine PID Controller",
    reqText: "Dial in 12.5% Hypo within 1.00 - 1.50 mg/L Free Residual across 3 weather shifts.",
    desc: "Automatically adjusts your Stunner peristaltic feeder to hold a 1.25 mg/L free chlorine residual during storms."
  },
  {
    id: "scada_train",
    name: "Automated Filter & Backwash Sequencer",
    reqText: "Reach 0.25 MGD plant flow with at least 1 Greensand Filter installed.",
    desc: "Automatically installs Treatment Train upgrades whenever utility cash exceeds unit cost."
  },
  {
    id: "scada_prestige",
    name: "SCADA Auto-License Relay",
    reqText: "Accumulate 15 Operator License Credits (Class C Certification).",
    desc: "Automatically submits DEP License Upgrade paperwork when pending credits reach +5."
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
  }
];

const DEFAULT_STATE = {
  water: 0,
  cash: 0,
  lifetimeWater: 0,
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
    scada_pumps: false,
    scada_pid: false,
    scada_train: false,
    scada_prestige: false
  },
  scadaEnabled: {
    scada_pumps: true,
    scada_pid: true,
    scada_train: true,
    scada_prestige: false
  },
  credits: 0,
  stateAgency: "PA",
  ceuCount: 0,
  quizIdx: 0,
  nextQuizTime: 0,
  lastTick: Date.now()
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem("mgd_water_save_v4");
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      pumps: { ...DEFAULT_STATE.pumps, ...(parsed.pumps || {}) },
      train: { ...DEFAULT_STATE.train, ...(parsed.train || {}) },
      gear: { ...DEFAULT_STATE.gear, ...(parsed.gear || {}) },
      scadaUnlocked: { ...DEFAULT_STATE.scadaUnlocked, ...(parsed.scadaUnlocked || {}) },
      scadaEnabled: { ...DEFAULT_STATE.scadaEnabled, ...(parsed.scadaEnabled || {}) }
    };
  } catch (e) {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  state.lastTick = Date.now();
  localStorage.setItem("mgd_water_save_v4", JSON.stringify(state));
}

function showToast(msg) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.style.display = "block";
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(function() { t.style.display = "none"; }, 4200);
}

/* Hydraulic & Treatment Math */
function getGpmMultiplier() {
  let mult = 1 + (state.credits * 0.25);
  if (state.stateAgency === "OH" || state.stateAgency === "TX") mult *= 1.15;
  mult *= (1 + state.ceuCount * 0.10);
  return mult;
}

function getTotalGPM() {
  let baseGpm = 0;
  for (const p of PUMPS) {
    baseGpm += (state.pumps[p.id] || 0) * p.gpm;
  }
  return baseGpm * getGpmMultiplier();
}

function getFreeResidual() {
  const weather = WEATHER_EVENTS[state.weatherIdx % WEATHER_EVENTS.length];
  return state.targetDose - weather.demand;
}

function isResidualInTarget() {
  const res = getFreeResidual();
  return res >= 1.0 && res <= 1.5;
}

function getMunicipalRatePerGallon() {
  let rate = 1.50;

  if (state.gear.stunner_45) {
    if (isResidualInTarget()) {
      rate *= 1.75;
    } else if (getFreeResidual() > 0) {
      rate *= 1.15;
    }
  }
  if (state.gear.golvibond_md100) rate *= 1.50;
  if (state.gear.hax_2100q) rate *= 1.75;
  if (state.gear.stunner_85) rate *= 2.00;
  if (state.gear.hax_tu5300) rate *= 2.50;

  for (const tr of TRAIN_STAGES) {
    const cnt = state.train[tr.id] || 0;
    if (cnt > 0) {
      rate *= Math.pow(tr.rateMult, cnt);
    }
  }

  rate *= (1 + state.credits * 0.20);
  if (state.stateAgency === "PA" || state.stateAgency === "NJ" || state.stateAgency === "CA") {
    rate *= 1.15;
  }
  rate *= (1 + state.ceuCount * 0.10);
  return rate;
}

function getEffectiveRatePerGallon() {
  const muniRate = getMunicipalRatePerGallon();
  const filters = state.train.dual_filter || 0;
  if (filters < 6 || state.upwDiversion <= 0) {
    return muniRate;
  }
  const divFrac = state.upwDiversion / 100;
  // Two-pass RO + EDI recovers 75% of diverted feedwater as Type I Ultrapure worth 18x municipal rate
  const upwRate = muniRate * 18.0 * 0.75;
  return (muniRate * (1 - divFrac)) + (upwRate * divFrac);
}

function getPendingCredits() {
  if (state.lifetimeWater < 50000) return 0;
  return Math.floor(Math.sqrt(state.lifetimeWater / 50000));
}

function fmtNum(n) {
  if (n >= 1e9) return (n / 1e9).toFixed(2) + "B";
  if (n >= 1e6) return (n / 1e6).toFixed(2) + "M";
  if (n >= 1e4) return (n / 1e3).toFixed(1) + "K";
  return n.toLocaleString(undefined, { maximumFractionDigits: 2 });
}

function fmtMoney(n) {
  if (n >= 1e9) return "$" + (n / 1e9).toFixed(2) + "B";
  if (n >= 1e6) return "$" + (n / 1e6).toFixed(2) + "M";
  if (n >= 1e4) return "$" + (n / 1e3).toFixed(2) + "K";
  return "$" + n.toFixed(2);
}

/* Offline Progress (100% Uncapped & Safe) */
function applyOfflineProgress() {
  const now = Date.now();
  const elapsedSec = Math.max(0, (now - (state.lastTick || now)) / 1000);
  if (elapsedSec > 5) {
    const gpm = getTotalGPM();
    if (gpm > 0) {
      const gallonsEarned = (gpm / 60) * elapsedSec;
      state.lifetimeWater += gallonsEarned;
      if (state.gear.auto_meter && state.autoSellOn) {
        const cashEarned = gallonsEarned * getEffectiveRatePerGallon();
        state.cash += cashEarned;
        showToast("Offline " + Math.floor(elapsedSec / 60) + "m: Treated & sold " + fmtNum(gallonsEarned) + " gal for " + fmtMoney(cashEarned) + ".");
      } else {
        state.water += gallonsEarned;
        showToast("Offline " + Math.floor(elapsedSec / 60) + "m: Pumped " + fmtNum(gallonsEarned) + " gal into storage.");
      }
    }
  }
  state.lastTick = now;
}

/* Challenge Checks & SCADA Automation */
function checkScadaChallenges() {
  const gpm = getTotalGPM();
  const mgd = (gpm * 1440) / 1e6;

  if (!state.scadaUnlocked.scada_pumps && (state.lifetimeWater >= 10000 || state.ceuCount >= 2)) {
    state.scadaUnlocked.scada_pumps = true;
    showToast("SCADA Unlocked: PLC Pump Sequencer (Auto-Buy Pumps)!");
  }

  if (state.gear.stunner_45 && isResidualInTarget() && state.lastStormScoredIdx !== state.weatherIdx) {
    state.lastStormScoredIdx = state.weatherIdx;
    state.stormsDialedCount += 1;
    if (!state.scadaUnlocked.scada_pid && state.stormsDialedCount >= 3) {
      state.scadaUnlocked.scada_pid = true;
      showToast("SCADA Unlocked: Closed-Loop Chlorine PID Controller!");
    }
  }

  if (!state.scadaUnlocked.scada_train && mgd >= 0.25 && (state.train.greensand || 0) >= 1) {
    state.scadaUnlocked.scada_train = true;
    showToast("SCADA Unlocked: Automated Filter & Backwash Sequencer!");
  }

  if (!state.scadaUnlocked.scada_prestige && state.credits >= 15) {
    state.scadaUnlocked.scada_prestige = true;
    showToast("SCADA Unlocked: SCADA Auto-License Relay!");
  }
}

function runScadaAutomation() {
  if (state.scadaUnlocked.scada_pid && state.scadaEnabled.scada_pid && state.gear.stunner_45) {
    const weather = WEATHER_EVENTS[state.weatherIdx % WEATHER_EVENTS.length];
    const idealDose = Math.min(6.0, Math.max(0.5, Number((weather.demand + 1.25).toFixed(1))));
    if (state.targetDose !== idealDose) {
      state.targetDose = idealDose;
      const slider = document.getElementById("dose-slider");
      if (slider) slider.value = idealDose;
    }
  }

  if (state.scadaUnlocked.scada_pumps && state.scadaEnabled.scada_pumps) {
    const nextCyl = CYLINDERS[state.cylinderIdx + 1];
    if (nextCyl && state.cash >= nextCyl.cost) {
      upgradeCylinder();
    }
    for (let i = PUMPS.length - 1; i >= 0; i--) {
      const p = PUMPS[i];
      const owned = state.pumps[p.id] || 0;
      const cost = p.baseCost * Math.pow(p.costMult, owned);
      if (state.cash >= cost) {
        buyPump(p.id);
        break;
      }
    }
  }

  if (state.scadaUnlocked.scada_train && state.scadaEnabled.scada_train) {
    for (let i = TRAIN_STAGES.length - 1; i >= 0; i--) {
      const tr = TRAIN_STAGES[i];
      const owned = state.train[tr.id] || 0;
      const cost = tr.baseCost * Math.pow(tr.costMult, owned);
      if (state.cash >= cost) {
        buyTrainStage(tr.id);
        break;
      }
    }
  }

  if (state.scadaUnlocked.scada_prestige && state.scadaEnabled.scada_prestige) {
    if (getPendingCredits() >= 5) {
      triggerPrestige(true);
    }
  }
}

/* Rendering */
function renderStaticLists() {
  const pumpList = document.getElementById("pump-list");
  let pumpHtml = "";
  for (const p of PUMPS) {
    const baseMgd = ((p.gpm * 1440) / 1e6).toFixed(4);
    pumpHtml +=
      '<div class="card">' +
        '<div class="card-header">' +
          '<span class="card-title">' + p.name + '</span>' +
          '<span class="card-tag" id="cnt-' + p.id + '">Owned: 0</span>' +
        '</div>' +
        '<div class="card-desc">' + p.brandNote + ' | ' + p.desc + '</div>' +
        '<div class="card-math" id="spec-' + p.id + '">Output: ' + p.gpm + ' GPM (' + baseMgd + ' MGD) each</div>' +
        '<button class="btn-buy" id="buy-' + p.id + '" onclick="buyPump('' + p.id + '')">' +
          '<span>Install Unit (+' + p.gpm + ' GPM base)</span>' +
          '<span id="cost-' + p.id + '">$0.00</span>' +
        '</button>' +
      '</div>';
  }
  pumpList.innerHTML = pumpHtml;

  const trainList = document.getElementById("train-list");
  let trainHtml = "";
  for (const tr of TRAIN_STAGES) {
    trainHtml +=
      '<div class="card">' +
        '<div class="card-header">' +
          '<span class="card-title">' + tr.name + '</span>' +
          '<span class="card-tag" id="tr-cnt-' + tr.id + '">Built: 0</span>' +
        '</div>' +
        '<div class="card-desc">' + tr.tag + ' | ' + tr.desc + '</div>' +
        '<button class="btn-buy" id="buy-tr-' + tr.id + '" onclick="buyTrainStage('' + tr.id + '')">' +
          '<span>Construct Stage (' + tr.rateMult + 'x Rate)</span>' +
          '<span id="tr-cost-' + tr.id + '">$0.00</span>' +
        '</button>' +
      '</div>';
  }
  trainList.innerHTML = trainHtml;

  const chemList = document.getElementById("chem-list");
  let chemHtml = "";
  for (const g of CHEM_GEAR) {
    chemHtml +=
      '<div class="card">' +
        '<div class="card-header">' +
          '<span class="card-title">' + g.name + '</span>' +
          '<span class="card-tag">' + g.tag + '</span>' +
        '</div>' +
        '<div class="card-desc">' + g.desc + '</div>' +
        '<button class="btn-buy" id="buy-gear-' + g.id + '" onclick="buyGear('' + g.id + '')">' +
          '<span id="lbl-gear-' + g.id + '">Purchase Equipment</span>' +
          '<span>' + fmtMoney(g.cost) + '</span>' +
        '</button>' +
      '</div>';
  }
  chemList.innerHTML = chemHtml;

  const scadaList = document.getElementById("scada-list");
  let scadaHtml = "";
  for (const sc of SCADA_CHALLENGES) {
    scadaHtml +=
      '<div class="card">' +
        '<div class="card-header">' +
          '<span class="card-title">' + sc.name + '</span>' +
          '<span class="card-tag" id="sc-status-' + sc.id + '">LOCKED</span>' +
        '</div>' +
        '<div class="card-desc">' + sc.desc + '</div>' +
        '<div class="card-math">Unlock Challenge: ' + sc.reqText + '</div>' +
        '<button class="btn-buy" id="sc-toggle-' + sc.id + '" onclick="toggleScada('' + sc.id + '')" disabled>' +
          '<span id="sc-btn-lbl-' + sc.id + '">Complete Challenge to Unlock</span>' +
          '<span id="sc-btn-state-' + sc.id + '">OFF</span>' +
        '</button>' +
      '</div>';
  }
  scadaList.innerHTML = scadaHtml;
}

function updateUI() {
  const cyl = CYLINDERS[state.cylinderIdx];
  const gpm = getTotalGPM();
  const mgd = (gpm * 1440) / 1e6;
  const effRate = getEffectiveRatePerGallon();

  document.getElementById("hdr-agency").textContent = state.stateAgency + " DEP // OPERATOR SCADA";
  document.getElementById("hdr-license").textContent = state.credits + " License Credits";
  document.getElementById("hdr-water").textContent = fmtNum(state.water) + " gal";
  document.getElementById("hdr-flow").textContent = fmtNum(gpm) + " GPM (" + mgd.toFixed(4) + " MGD)";
  document.getElementById("hdr-cash").textContent = fmtMoney(state.cash);
  document.getElementById("hdr-rate").textContent = fmtMoney(effRate) + " / gal | " + getGpmMultiplier().toFixed(2) + "x Flow";

  document.getElementById("cylinder-spec").textContent =
    cyl.name + " | " + cyl.oz + " oz (" + cyl.gal.toFixed(4) + " gal) / stroke";
  document.getElementById("btn-stroke").textContent =
    "STROKE HAND PUMP (+" + cyl.gal.toFixed(4) + " gal)";
  document.getElementById("btn-sell").textContent =
    "SELL WATER (" + fmtMoney(state.water * effRate) + ")";

  const autoBtn = document.getElementById("btn-autosell");
  if (!state.gear.auto_meter) {
    autoBtn.textContent = "AUTO-METER: LOCKED";
    autoBtn.classList.remove("on");
  } else {
    autoBtn.textContent = state.autoSellOn ? "AUTO-METER: ON" : "AUTO-METER: OFF";
    autoBtn.classList.toggle("on", state.autoSellOn);
  }

  const cylCard = document.getElementById("card-cylinder");
  const nextCyl = CYLINDERS[state.cylinderIdx + 1];
  if (nextCyl) {
    const disAttr = state.cash < nextCyl.cost ? "disabled" : "";
    cylCard.innerHTML =
      '<div class="card-header">' +
        '<span class="card-title">Upgrade to ' + nextCyl.name + '</span>' +
        '<span class="card-tag">' + nextCyl.oz + ' oz / stroke</span>' +
      '</div>' +
      '<div class="card-desc">Increases manual hand-pump output to ' + nextCyl.gal.toFixed(4) + ' gal/stroke.</div>' +
      '<button class="btn-buy" onclick="upgradeCylinder()" ' + disAttr + '>' +
        '<span>Upgrade Cylinder</span>' +
        '<span>' + fmtMoney(nextCyl.cost) + '</span>' +
      '</button>';
  } else {
    cylCard.innerHTML =
      '<div class="card-header">' +
        '<span class="card-title">' + cyl.name + '</span>' +
        '<span class="card-tag">MAX BORE</span>' +
      '</div>' +
      '<div class="card-desc">Maximum hand-pump cylinder installed (' + cyl.gal.toFixed(4) + ' gal/stroke).</div>';
  }

  for (const p of PUMPS) {
    const owned = state.pumps[p.id] || 0;
    const cost = p.baseCost * Math.pow(p.costMult, owned);
    const unitGpm = p.gpm * getGpmMultiplier();
    const unitMgd = ((unitGpm * 1440) / 1e6).toFixed(4);
    document.getElementById("cnt-" + p.id).textContent = "Owned: " + owned;
    document.getElementById("spec-" + p.id).textContent =
      "Each: " + fmtNum(unitGpm) + " GPM (" + unitMgd + " MGD) | Total: " + fmtNum(unitGpm * owned) + " GPM";
    document.getElementById("cost-" + p.id).textContent = fmtMoney(cost);
    document.getElementById("buy-" + p.id).disabled = state.cash < cost;
  }

  for (const tr of TRAIN_STAGES) {
    const owned = state.train[tr.id] || 0;
    const cost = tr.baseCost * Math.pow(tr.costMult, owned);
    document.getElementById("tr-cnt-" + tr.id).textContent = "Built: " + owned;
    document.getElementById("tr-cost-" + tr.id).textContent = fmtMoney(cost);
    document.getElementById("buy-tr-" + tr.id).disabled = state.cash < cost;
  }

  // Ultrapure 6-Filter Gate
  const filterCnt = state.train.dual_filter || 0;
  const upwSlider = document.getElementById("upw-slider");
  const upwStatus = document.getElementById("upw-status");
  if (filterCnt >= 6) {
    upwSlider.disabled = false;
    upwStatus.textContent = "ONLINE (18.2 MOhm-cm)";
  } else {
    upwSlider.disabled = true;
    upwStatus.textContent = "Requires 6 Dual-Media Filters";
  }
  upwSlider.value = state.upwDiversion;
  document.getElementById("upw-div-display").textContent = state.upwDiversion + "%";
  const divGpd = gpm * 1440 * (state.upwDiversion / 100) * 0.75;
  const upwRevSec = ((gpm / 60) * (state.upwDiversion / 100) * 0.75) * (getMunicipalRatePerGallon() * 18.0);
  document.getElementById("upw-math").innerHTML =
    "Filters Installed: " + filterCnt + " / 6 | RO Recovery: 75%<br>" +
    "Ultrapure Output: " + fmtNum(divGpd) + " GPD (" + fmtMoney(upwRevSec) + "/sec)";

  // Weather & Chlorine Demand
  const weather = WEATHER_EVENTS[state.weatherIdx % WEATHER_EVENTS.length];
  const freeRes = getFreeResidual();
  const inTarget = isResidualInTarget();
  document.getElementById("weather-title").textContent = weather.name;
  document.getElementById("weather-desc").textContent = weather.desc;
  document.getElementById("demand-math").textContent =
    "Influent Cl2 Demand: " + weather.demand.toFixed(2) + " mg/L | Target Free Residual: 1.00 - 1.50 mg/L";
  document.getElementById("dose-display").textContent = state.targetDose.toFixed(1) + " mg/L";

  if (!state.gear.stunner_45) {
    document.getElementById("chem-status").textContent = "Feeder Not Installed";
  } else {
    document.getElementById("chem-status").textContent = inTarget ? "COMPLIANT (+75%)" : "OFF-TARGET (+15%)";
  }

  const lbsDay = mgd * state.targetDose * 8.34;
  document.getElementById("chem-math").innerHTML =
    "Feed = " + mgd.toFixed(4) + " MGD x " + state.targetDose.toFixed(1) + " mg/L x 8.34 = " + lbsDay.toFixed(3) + " lbs/day<br>" +
    "12.5% Hypo = " + lbsDay.toFixed(3) + " GPD | Free Residual: " + freeRes.toFixed(2) + " mg/L (Storms Dialed: " + state.stormsDialedCount + "/3)";

  for (const g of CHEM_GEAR) {
    const btn = document.getElementById("buy-gear-" + g.id);
    const lbl = document.getElementById("lbl-gear-" + g.id);
    if (state.gear[g.id]) {
      btn.disabled = true;
      lbl.textContent = "INSTALLED & CALIBRATED";
    } else {
      btn.disabled = state.cash < g.cost;
      lbl.textContent = "Purchase Equipment";
    }
  }

  // SCADA Tab
  for (const sc of SCADA_CHALLENGES) {
    const unlocked = state.scadaUnlocked[sc.id];
    const enabled = state.scadaEnabled[sc.id];
    document.getElementById("sc-status-" + sc.id).textContent = unlocked ? "UNLOCKED" : "LOCKED";
    const btn = document.getElementById("sc-toggle-" + sc.id);
    btn.disabled = !unlocked;
    document.getElementById("sc-btn-lbl-" + sc.id).textContent = unlocked ? "Toggle Relay Automation" : "Complete Challenge to Unlock";
    document.getElementById("sc-btn-state-" + sc.id).textContent = unlocked ? (enabled ? "ACTIVE" : "PAUSED") : "LOCKED";
  }

  // DEP License Prestige Tab
  let currentRank = DEP_RANKS[0].title;
  for (const r of DEP_RANKS) {
    if (state.credits >= r.minCredits) currentRank = r.title;
  }
  const pending = getPendingCredits();
  document.getElementById("dep-rank-title").textContent = currentRank;
  document.getElementById("dep-mult-tag").textContent =
    "+" + (state.credits * 25) + "% Flow / +" + (state.credits * 20) + "% Rate";
  document.getElementById("dep-math").innerHTML =
    "Lifetime Treated: " + fmtNum(state.lifetimeWater) + " gal (" + (state.lifetimeWater / 1e6).toFixed(4) + " MG)<br>" +
    "Pending Credits: +" + pending + " Credits (Requires 50K gal lifetime)";

  const pBtn = document.getElementById("btn-prestige");
  pBtn.disabled = pending <= 0;
  pBtn.textContent = "APPLY FOR LICENSE UPGRADE (+" + pending + " CREDITS)";

  document.getElementById("state-select").value = state.stateAgency;
  document.getElementById("ceu-tag").textContent = "CEU Mult: " + (1 + state.ceuCount * 0.10).toFixed(2) + "x";
  renderQuizBox();
}

function renderQuizBox() {
  const container = document.getElementById("quiz-container");
  const now = Date.now();
  if (now < state.nextQuizTime) {
    const rem = Math.ceil((state.nextQuizTime - now) / 1000);
    container.innerHTML = '<div class="card-math">Next CEU exam module available in ' + rem + 's...</div>';
    container.dataset.renderedIdx = -1;
    return;
  }
  const qObj = QUIZ_BANK[state.quizIdx % QUIZ_BANK.length];
  if (container.dataset.renderedIdx == state.quizIdx && container.querySelector(".quiz-opt")) return;
  container.dataset.renderedIdx = state.quizIdx;
  let optsHtml = '<div style="font-size:13px; font-weight:700; color:#fff; margin-bottom:10px;">' + qObj.q + '</div>';
  for (let i = 0; i < qObj.opts.length; i++) {
    optsHtml += '<button class="quiz-opt" onclick="answerQuiz(' + i + ')">' + qObj.opts[i] + '</button>';
  }
  container.innerHTML = optsHtml;
}

/* Player Actions */
document.getElementById("btn-stroke").addEventListener("click", function() {
  const gal = CYLINDERS[state.cylinderIdx].gal;
  state.water += gal;
  state.lifetimeWater += gal;
  updateUI();
});

document.getElementById("btn-sell").addEventListener("click", function() {
  if (state.water <= 0) return;
  state.cash += state.water * getEffectiveRatePerGallon();
  state.water = 0;
  updateUI();
});

document.getElementById("btn-autosell").addEventListener("click", function() {
  if (!state.gear.auto_meter) {
    showToast("Install the Badger M25 Inline Totalizer in Chem first.");
    return;
  }
  state.autoSellOn = !state.autoSellOn;
  updateUI();
});

function upgradeCylinder() {
  const next = CYLINDERS[state.cylinderIdx + 1];
  if (!next || state.cash < next.cost) return;
  state.cash -= next.cost;
  state.cylinderIdx += 1;
  updateUI();
}

function buyPump(id) {
  const p = PUMPS.find(function(x) { return x.id === id; });
  const owned = state.pumps[id] || 0;
  const cost = p.baseCost * Math.pow(p.costMult, owned);
  if (state.cash < cost) return;
  state.cash -= cost;
  state.pumps[id] = owned + 1;
  updateUI();
}

function buyTrainStage(id) {
  const tr = TRAIN_STAGES.find(function(x) { return x.id === id; });
  const owned = state.train[id] || 0;
  const cost = tr.baseCost * Math.pow(tr.costMult, owned);
  if (state.cash < cost) return;
  state.cash -= cost;
  state.train[id] = owned + 1;
  if (id === "dual_filter" && state.train[id] === 6) {
    showToast("6 Dual-Media Filters Online! Type I Ultrapure RO/EDI Loop Unlocked!");
  }
  updateUI();
}

function buyGear(id) {
  const g = CHEM_GEAR.find(function(x) { return x.id === id; });
  if (!g || state.gear[id] || state.cash < g.cost) return;
  state.cash -= g.cost;
  state.gear[id] = true;
  if (id === "auto_meter") state.autoSellOn = true;
  updateUI();
}

function toggleScada(id) {
  if (!state.scadaUnlocked[id]) return;
  state.scadaEnabled[id] = !state.scadaEnabled[id];
  updateUI();
}

document.getElementById("upw-slider").addEventListener("input", function(e) {
  state.upwDiversion = parseInt(e.target.value, 10);
  updateUI();
});

document.getElementById("dose-slider").addEventListener("input", function(e) {
  state.targetDose = parseFloat(e.target.value);
  updateUI();
});

document.getElementById("state-select").addEventListener("change", function(e) {
  state.stateAgency = e.target.value;
  updateUI();
});

function answerQuiz(idx) {
  const qObj = QUIZ_BANK[state.quizIdx % QUIZ_BANK.length];
  if (idx === qObj.ans) {
    state.ceuCount += 1;
    state.nextQuizTime = Date.now() + 25000;
    showToast("Correct! " + qObj.exp + " (+10% Permanent CEU Mult)");
  } else {
    state.nextQuizTime = Date.now() + 12000;
    showToast("Incorrect. " + qObj.exp + " Try again in 12s.");
  }
  state.quizIdx += 1;
  document.getElementById("quiz-container").dataset.renderedIdx = -1;
  updateUI();
}

function triggerPrestige(isAuto) {
  const earned = getPendingCredits();
  if (earned <= 0) return;
  state.credits += earned;
  state.water = 0;
  state.lifetimeWater = 0;
  state.cylinderIdx = 0;
  state.upwDiversion = 0;
  for (const k in state.pumps) state.pumps[k] = 0;
  for (const k in state.train) state.train[k] = 0;
  for (const k in state.gear) state.gear[k] = false;
  state.cash = 0;
  state.autoSellOn = false;
  showToast((isAuto ? "SCADA Auto-Prestige: " : "License Upgraded! ") + "Earned +" + earned + " Credits.");
  saveState();
  updateUI();
}

document.getElementById("btn-prestige").addEventListener("click", function() {
  triggerPrestige(false);
});

document.getElementById("btn-hard-reset").addEventListener("click", function() {
  localStorage.removeItem("mgd_water_save_v4");
  state = structuredClone(DEFAULT_STATE);
  updateUI();
  showToast("Save wiped. Starting fresh at the Byson Model 1900 pitcher pump.");
});

document.querySelectorAll(".nav-btn").forEach(function(btn) {
  btn.addEventListener("click", function() {
    document.querySelectorAll(".nav-btn").forEach(function(b) { b.classList.remove("active"); });
    document.querySelectorAll(".tab-view").forEach(function(v) { v.classList.remove("active"); });
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(function() {});
}

/* Main Loop */
renderStaticLists();
applyOfflineProgress();
updateUI();

setInterval(function() {
  const now = Date.now();
  if (now >= state.nextWeatherTime) {
    state.weatherIdx = (state.weatherIdx + 1) % WEATHER_EVENTS.length;
    state.nextWeatherTime = now + 90000;
    const w = WEATHER_EVENTS[state.weatherIdx];
    showToast("Weather Shift: " + w.name + " (Cl2 Demand: " + w.demand.toFixed(1) + " mg/L)");
  }

  const dt = 0.1;
  const gpm = getTotalGPM();
  if (gpm > 0) {
    const gal = (gpm / 60) * dt;
    state.lifetimeWater += gal;
    if (state.gear.auto_meter && state.autoSellOn) {
      state.cash += gal * getEffectiveRatePerGallon();
    } else {
      state.water += gal;
    }
  }

  checkScadaChallenges();
  updateUI();
}, 100);

setInterval(function() {
  runScadaAutomation();
  saveState();
}, 1500);
