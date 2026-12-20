(function () {
  "use strict";

  const CHAPTER_STOPS = [0.00, 0.30, 0.54, 0.77, 0.96];
  const WINDOWS = {
    t12: [0.09, 0.22],
    t23: [0.38, 0.49],
    t34: [0.62, 0.73],
    t45: [0.835, 0.925]
  };
  const REDUCED_MOTION = new URLSearchParams(window.location.search).get("reducedMotion") === "1";

  const CAPSULES = [
    {
      id: "cap-syr",
      name: "Sterile Luer-Lock Syringes & Needles",
      cas: "ISO 7886-1 · SD01-SYR",
      trialSku: "SD01-SYR-01",
      moqSku: "SD01-SYR-02",
      moqCtns: 50,
      tabs: [
        { label: "Clinical Spec", text: "USP Class VI clear medical PP barrels (1mL to 50mL), latex-free synthetic polyisoprene stoppers, siliconized SUS304 tri-bevel or blunt reconstitution needles (18G to 27G)." },
        { label: "Sterility & Shelf", text: "In-house ISO 11135 EO validated (SAL 10^-6), pyrogen-free LAL release, 5-year shelf life in EN 556-1 medical dialysis paper and film blister peel-pouches." },
        { label: "FCL Packing", text: "Tender Bulk 2,400 pcs/ctn or Retail OEM 1,800 pcs/ctn at 0.068 CBM and 14.5 kg per 5-ply tropicalized export carton." }
      ]
    },
    {
      id: "cap-ivs",
      name: "Disposable Precision IV Infusion Sets",
      cas: "ISO 8536-4 · SD01-IVS",
      trialSku: "SD01-IVS-01",
      moqSku: "SD01-IVS-02",
      moqCtns: 50,
      tabs: [
        { label: "Flow & Filter", text: "Bacteria-retentive vented ABS spike, crystal-clear 20 drops/mL drip chamber with 15-micron fluid filter, precision V-track roller clamp, and Luer-Lock connector." },
        { label: "DEHP-Free Option", text: "Available in standard medical PVC or DEHP-free TOTM kink-resistant 150cm to 180cm tubing with Y-injection port and optional scalp vein needle." },
        { label: "FCL Packing", text: "Tender Bulk 500 sets/ctn or Retail OEM 400 sets/ctn at 0.062 CBM and 12.8 kg per export carton." }
      ]
    },
    {
      id: "cap-swb",
      name: "Sterile Nylon Flocked Swabs & Tubes",
      cas: "CLSI M40-A2 · SD01-SWB",
      trialSku: "SD01-SWB-01",
      moqSku: "SD01-SWB-02",
      moqCtns: 40,
      tabs: [
        { label: ">92% Elution", text: "Electrostatic perpendicular Nylon 66 micro-fiber tip delivering >92% specimen release, RNase/DNase free, with precision 80mm or 30mm breakpoint ABS shaft." },
        { label: "Tube Pairing", text: "Paired with leak-proof clear PP/PET sterile transport tubes (screw cap) or individual clinical peel-pouches for diagnostics and hospital labs." },
        { label: "FCL Packing", text: "High-density 3,000 pcs/ctn (Tender Bulk) or 2,000 pcs/ctn (Retail OEM) at 0.056 CBM and 11.2 kg gross weight." }
      ]
    },
    {
      id: "cap-cat",
      name: "100% Silicone Foley Catheters & Dressings",
      cas: "ISO 20696 / EN 13726",
      trialSku: "SD01-CAT-01",
      moqSku: "SD01-DRS-01",
      moqCtns: 30,
      tabs: [
        { label: "Silicone Foley", text: "Platinum-cured 100% transparent medical silicone (Fr12 to Fr24) with atraumatic rounded tip, symmetrical low-pressure cuff balloon, and double sterile peel-pouch." },
        { label: "Wound Dressings", text: "Translucent bevel-edged hydrocolloid moist-healing pads, breathable spunlace non-woven island dressings, and 100% bleached USP Type VII sterile gauze swabs." },
        { label: "FCL Packing", text: "Foley catheters pack 400 pcs/ctn (0.058 CBM, 10.6 kg); sterile wound dressings pack 1,200 pcs/ctn for mixed 40HQ loading." }
      ]
    }
  ];

  const SKUS = [
    { code: "SD01-SYR-01", cat: "Syringes", name: "3mL Luer-Lock Syringe + 23G 1\" Needle (MOH Tender Bulk)", pack: "2,400 pcs/ctn", units: 2400, dim: "52x38x34", cbm: 0.068, gw: 14.5 },
    { code: "SD01-SYR-02", cat: "Syringes", name: "5mL Luer-Lock Syringe + 21G 1.5\" Needle (MOH Tender Bulk)", pack: "2,400 pcs/ctn", units: 2400, dim: "52x38x34", cbm: 0.068, gw: 14.5 },
    { code: "SD01-SYR-03", cat: "Syringes", name: "3mL Luer-Lock Syringe + 23G Needle (Pharmacy Retail Box)", pack: "1,800 pcs/ctn", units: 1800, dim: "52x38x34", cbm: 0.068, gw: 14.2 },
    { code: "SD01-SYR-04", cat: "Syringes", name: "10mL Luer-Lock Syringe + 18G Reconstitution Needle", pack: "1,200 pcs/ctn", units: 1200, dim: "54x38x34", cbm: 0.070, gw: 13.8 },
    { code: "SD01-SYR-05", cat: "Syringes", name: "1mL Low Dead-Space Vaccine Syringe + 25G/27G Needle", pack: "3,200 pcs/ctn", units: 3200, dim: "52x38x34", cbm: 0.068, gw: 13.4 },
    { code: "SD01-SYR-06", cat: "Syringes", name: "50mL Luer-Lock Perfusion / Dilution Syringe (EO Peel-Pouch)", pack: "360 pcs/ctn", units: 360, dim: "56x40x36", cbm: 0.081, gw: 12.6 },

    { code: "SD01-IVS-01", cat: "IV Sets", name: "Precision IV Infusion Set 20 drops/mL + 15um Filter (Tender)", pack: "500 sets/ctn", units: 500, dim: "52x36x33", cbm: 0.062, gw: 12.8 },
    { code: "SD01-IVS-02", cat: "IV Sets", name: "DEHP-Free TOTM IV Infusion Set 180cm + Luer-Lock (Tender)", pack: "500 sets/ctn", units: 500, dim: "52x36x33", cbm: 0.062, gw: 12.8 },
    { code: "SD01-IVS-03", cat: "IV Sets", name: "Precision IV Infusion Set + Y-Site + 21G Needle (Retail Box)", pack: "400 sets/ctn", units: 400, dim: "52x36x33", cbm: 0.062, gw: 12.2 },
    { code: "SD01-IVS-04", cat: "IV Sets", name: "Pediatric Micro-Drip IV Set 60 drops/mL + 100mL Burette", pack: "200 sets/ctn", units: 200, dim: "56x38x34", cbm: 0.072, gw: 11.4 },
    { code: "SD01-IVS-05", cat: "IV Sets", name: "Blood Transfusion Set 200um Mesh Filter + 18G Needle", pack: "400 sets/ctn", units: 400, dim: "52x36x33", cbm: 0.062, gw: 12.6 },

    { code: "SD01-SWB-01", cat: "Flocked Swabs", name: "Nasopharyngeal Nylon Flocked Swab 80mm Breakpoint (Tender)", pack: "3,000 pcs/ctn", units: 3000, dim: "48x36x32", cbm: 0.056, gw: 11.2 },
    { code: "SD01-SWB-02", cat: "Flocked Swabs", name: "Oropharyngeal Flocked Swab 30mm + Screw-Cap Transport Tube", pack: "2,000 sets/ctn", units: 2000, dim: "48x36x32", cbm: 0.056, gw: 11.8 },
    { code: "SD01-SWB-03", cat: "Flocked Swabs", name: "Individual Peel-Pouch Flocked Swab (Clinical Retail OEM)", pack: "2,000 pcs/ctn", units: 2000, dim: "48x36x32", cbm: 0.056, gw: 10.4 },
    { code: "SD01-SWB-04", cat: "Flocked Swabs", name: "Pediatric Ultra-Fine Flocked Applicator + Sterile Tube", pack: "2,400 sets/ctn", units: 2400, dim: "48x36x32", cbm: 0.056, gw: 11.0 },

    { code: "SD01-CAT-01", cat: "Catheters", name: "100% Silicone 2-Way Foley Catheter Fr16 5-15mL (Tender)", pack: "400 pcs/ctn", units: 400, dim: "50x36x32", cbm: 0.058, gw: 10.6 },
    { code: "SD01-CAT-02", cat: "Catheters", name: "100% Silicone 2-Way Foley Catheter Fr18 5-15mL (Tender)", pack: "400 pcs/ctn", units: 400, dim: "50x36x32", cbm: 0.058, gw: 10.8 },
    { code: "SD01-CAT-03", cat: "Catheters", name: "100% Silicone 3-Way Irrigation Foley Fr20 (Retail Double Pouch)", pack: "300 pcs/ctn", units: 300, dim: "50x36x32", cbm: 0.058, gw: 10.2 },
    { code: "SD01-CAT-04", cat: "Catheters", name: "Pediatric 100% Silicone Foley Catheter Fr8 / Fr10 with Stylet", pack: "400 pcs/ctn", units: 400, dim: "50x36x32", cbm: 0.058, gw: 9.8 },

    { code: "SD01-DRS-01", cat: "Dressings", name: "Hydrocolloid Bevel-Edge Sterile Dressing 10x10cm (EN 13726)", pack: "1,200 pcs/ctn", units: 1200, dim: "46x34x32", cbm: 0.050, gw: 9.6 },
    { code: "SD01-DRS-02", cat: "Dressings", name: "Hydrocolloid Sacral Bordered Sterile Dressing 15x15cm", pack: "600 pcs/ctn", units: 600, dim: "48x36x32", cbm: 0.055, gw: 10.2 },
    { code: "SD01-DRS-03", cat: "Dressings", name: "Spunlace Non-Woven Adhesive Island Dressing 10x20cm", pack: "1,200 pcs/ctn", units: 1200, dim: "48x36x32", cbm: 0.055, gw: 9.8 },
    { code: "SD01-DRS-04", cat: "Dressings", name: "Transparent PU Waterproof IV Cannula Dressing 6x7cm", pack: "2,400 pcs/ctn", units: 2400, dim: "46x34x30", cbm: 0.047, gw: 8.8 },
    { code: "SD01-DRS-05", cat: "Dressings", name: "USP Type VII 10x10cm 8-Ply Folded Sterile Gauze Swabs (5s)", pack: "1,200 packs/ctn", units: 1200, dim: "52x38x34", cbm: 0.067, gw: 11.4 }
  ];

  const PRESETS = {
    trial: {
      "SD01-SYR-01": 10,
      "SD01-IVS-01": 10,
      "SD01-SWB-01": 8,
      "SD01-CAT-01": 6,
      "SD01-DRS-01": 8
    },
    "20gp": {
      "SD01-SYR-01": 140,
      "SD01-SYR-02": 100,
      "SD01-IVS-01": 80,
      "SD01-SWB-01": 50,
      "SD01-CAT-01": 40,
      "SD01-DRS-01": 40
    },
    "40hq": {
      "SD01-SYR-01": 240,
      "SD01-SYR-02": 180,
      "SD01-SYR-05": 100,
      "SD01-IVS-01": 160,
      "SD01-IVS-02": 100,
      "SD01-SWB-01": 100,
      "SD01-CAT-01": 80,
      "SD01-DRS-01": 80,
      "SD01-DRS-03": 60
    }
  };

  const bom = {};
  let activeFilter = "all";
  let searchQuery = "";

  const track = document.getElementById("scroll-track");
  const scenes = Array.from(document.querySelectorAll(".scene"));
  const frames = Array.from(document.querySelectorAll(".scene-frame"));
  const beats = Array.from(document.querySelectorAll(".beat"));
  const dots = Array.from(document.querySelectorAll(".cdot"));
  const msegs = Array.from(document.querySelectorAll(".mseg"));
  const coverTitle = document.getElementById("cover-title");
  const s1Mid = document.querySelector('[data-layer="s1-mid"]');
  const s1Near = document.querySelector('[data-layer="s1-near"]');
  const t12El = document.getElementById("trans-12");
  const t23El = document.getElementById("trans-23");
  const t34El = document.getElementById("trans-34");
  const t45El = document.getElementById("trans-45");
  const doorLeft = document.getElementById("door-left");
  const doorRight = document.getElementById("door-right");

  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const seg = (p, a, b) => clamp01((p - a) / (b - a));
  const easeTheatrical = (t) => 0.60 * (0.5 - 0.5 * Math.cos(Math.PI * t)) + 0.40 * t;
  const isFinePointer = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
  const isMobilePortrait = () => window.matchMedia("(max-width: 768px) and (orientation: portrait)").matches;

  const loadedPictures = new WeakSet();
  let analyticsTriggered = false;

  function hydratePicture(pic) {
    if (!pic || loadedPictures.has(pic)) return Promise.resolve();
    loadedPictures.add(pic);
    pic.querySelectorAll("source[data-srcset]").forEach((s) => {
      s.setAttribute("srcset", s.getAttribute("data-srcset"));
      s.removeAttribute("data-srcset");
    });
    const img = pic.querySelector("img[data-src]");
    if (!img) return Promise.resolve();
    const srcVal = img.getAttribute("data-src") || "";
    img.setAttribute("src", srcVal);
    img.removeAttribute("data-src");
    if (img.complete || srcVal.startsWith("data:")) return Promise.resolve();
    return new Promise((resolve) => {
      img.addEventListener("load", resolve, { once: true });
      img.addEventListener("error", resolve, { once: true });
      setTimeout(resolve, 260);
    });
  }

  function warmGroup(groupIdx) {
    return Promise.all(Array.from(document.querySelectorAll(`picture[data-group="${groupIdx}"]`)).map(hydratePicture));
  }

  function triggerDeferredAnalytics() {
    if (analyticsTriggered) return;
    analyticsTriggered = true;
    window.__sasupplyAnalyticsReady = true;
  }

  function startStagedPreload() {
    const s1Imgs = Array.from(document.querySelectorAll("#scene-1 img"));
    const s1Done = Promise.all(
      s1Imgs.map((img) => (img.complete ? Promise.resolve() : new Promise((r) => { img.addEventListener("load", r, { once: true }); img.addEventListener("error", r, { once: true }); })))
    );
    s1Done.then(async () => {
      await hydratePicture(document.querySelector('[data-prop="t12"]'));
      await warmGroup(0);
      triggerDeferredAnalytics();
      await warmGroup(1);
      await warmGroup(2);
      await warmGroup(3);
    });
    setTimeout(triggerDeferredAnalytics, 4500);
  }

  let targetPX = 0;
  let targetPY = 0;
  let currPX = 0;
  let currPY = 0;
  let currentP = 0;
  let lastNativeScrollY = 0;
  let activeStop = 0;
  let isAnimatingChapter = false;
  let cooldownUntil = 0;
  let rafId = 0;
  let touchSnapTimer = 0;

  function anyDialogOpen() {
    return Array.from(document.querySelectorAll("dialog")).some((d) => d.open);
  }

  function getNativeScrollProgress() {
    const scrollEl = document.scrollingElement || document.documentElement;
    const maxScroll = Math.max(1, (track ? track.offsetHeight : scrollEl.scrollHeight) - window.innerHeight);
    const sy = window.scrollY || scrollEl.scrollTop || 0;
    return clamp01(sy / maxScroll);
  }

  function getProgress() {
    return currentP;
  }

  function setScrollProgress(p) {
    currentP = clamp01(p);
    try {
      const scrollEl = document.scrollingElement || document.documentElement;
      const maxScroll = Math.max(1, (track ? track.offsetHeight : scrollEl.scrollHeight) - window.innerHeight);
      const targetY = Math.round(currentP * maxScroll);
      lastNativeScrollY = targetY;
      window.scrollTo(0, targetY);
    } catch (_) {}
  }

  function nearestStopIndex(p) {
    let best = 0;
    let dist = Infinity;
    CHAPTER_STOPS.forEach((s, i) => {
      const d = Math.abs(p - s);
      if (d < dist) {
        dist = d;
        best = i;
      }
    });
    return best;
  }

  function isAtRestStop(p) {
    return CHAPTER_STOPS.some((s) => Math.abs(p - s) < 0.004);
  }

  function renderStage(p) {
    const nearStop = nearestStopIndex(p);
    activeStop = nearStop;

    dots.forEach((d, i) => d.classList.toggle("is-active", i === nearStop));
    msegs.forEach((m, i) => m.classList.toggle("is-active", i <= nearStop));

    if (p > 0.04) hydratePicture(document.querySelector('[data-prop="t12"]'));
    if (p > 0.08) warmGroup(0);
    if (p > 0.30) warmGroup(1);
    if (p > 0.54) warmGroup(2);
    if (p > 0.76) warmGroup(3);

    const w12 = seg(p, WINDOWS.t12[0], WINDOWS.t12[1]);
    const w23 = seg(p, WINDOWS.t23[0], WINDOWS.t23[1]);
    const w34 = seg(p, WINDOWS.t34[0], WINDOWS.t34[1]);
    const w45 = seg(p, WINDOWS.t45[0], WINDOWS.t45[1]);

    scenes[0].style.visibility = p < WINDOWS.t12[1] ? "visible" : "hidden";
    scenes[0].style.pointerEvents = nearStop === 0 ? "auto" : "none";

    scenes[1].style.visibility = p > WINDOWS.t12[0] && p < WINDOWS.t23[1] ? "visible" : "hidden";
    scenes[1].style.pointerEvents = nearStop === 1 ? "auto" : "none";
    scenes[1].style.clipPath = p < WINDOWS.t12[1] ? `inset(0 ${(100 - w12 * 100).toFixed(2)}% 0 0)` : "none";

    scenes[2].style.visibility = p > WINDOWS.t23[0] && p < WINDOWS.t34[1] ? "visible" : "hidden";
    scenes[2].style.pointerEvents = nearStop === 2 ? "auto" : "none";
    if (p < WINDOWS.t23[1]) {
      const rad = w23 < 0.38 ? 0 : clamp01((w23 - 0.38) / 0.62) * 115;
      scenes[2].style.clipPath = `circle(${rad.toFixed(2)}% at 50% 50%)`;
    } else {
      scenes[2].style.clipPath = "none";
    }

    scenes[3].style.visibility = p > WINDOWS.t34[0] && p < WINDOWS.t45[1] ? "visible" : "hidden";
    scenes[3].style.pointerEvents = nearStop === 3 ? "auto" : "none";
    scenes[3].style.clipPath = p < WINDOWS.t34[1] ? `inset(0 0 0 ${(100 - w34 * 100).toFixed(2)}%)` : "none";

    scenes[4].style.visibility = p > WINDOWS.t45[0] ? "visible" : "hidden";
    scenes[4].style.pointerEvents = nearStop === 4 ? "auto" : "none";
    if (p < WINDOWS.t45[1]) {
      const openPhase = w45 < 0.62 ? 0 : clamp01((w45 - 0.62) / 0.38);
      const insetX = ((1 - openPhase) * 50).toFixed(2);
      scenes[4].style.clipPath = `inset(0 ${insetX}% 0 ${insetX}%)`;
    } else {
      scenes[4].style.clipPath = "none";
    }

    if (w12 > 0 && w12 < 1) {
      t12El.style.visibility = "visible";
      t12El.style.transform = `translate3d(${(-72 + w12 * 144).toFixed(2)}%, 0, 0)`;
    } else {
      t12El.style.visibility = "hidden";
      t12El.style.transform = "translate3d(-120%, 0, 0)";
    }

    if (w23 > 0 && w23 < 1) {
      t23El.style.visibility = "visible";
      let sc = 1;
      let op = 1;
      if (w23 < 0.36) {
        const k = w23 / 0.36;
        sc = 0.28 + k * 1.12;
        op = clamp01(k * 2.2);
      } else if (w23 <= 0.64) {
        sc = 1.40;
        op = 1;
      } else {
        const k = (w23 - 0.64) / 0.36;
        sc = 1.40 + k * 1.35;
        op = clamp01(1 - k * 1.25);
      }
      t23El.style.opacity = op.toFixed(3);
      t23El.style.transform = `scale(${sc.toFixed(4)}) rotate(${(-24 + w23 * 135).toFixed(2)}deg)`;
    } else {
      t23El.style.visibility = "hidden";
      t23El.style.opacity = "0";
      t23El.style.transform = "scale(0.28)";
    }

    if (w34 > 0 && w34 < 1) {
      t34El.style.visibility = "visible";
      t34El.style.transform = `translate3d(${(72 - w34 * 144).toFixed(2)}%, 0, 0)`;
    } else {
      t34El.style.visibility = "hidden";
      t34El.style.transform = "translate3d(120%, 0, 0)";
    }

    if (w45 > 0 && w45 < 1) {
      t45El.style.visibility = "visible";
      let offsetPct = 0;
      if (w45 < 0.36) offsetPct = (1 - w45 / 0.36) * 100;
      else if (w45 <= 0.62) offsetPct = 0;
      else offsetPct = ((w45 - 0.62) / 0.38) * 102;
      doorLeft.style.transform = `translate3d(${(-offsetPct).toFixed(2)}%, 0, 0)`;
      doorRight.style.transform = `translate3d(${offsetPct.toFixed(2)}%, 0, 0)`;
    } else {
      t45El.style.visibility = "hidden";
      doorLeft.style.transform = "translate3d(-105%, 0, 0)";
      doorRight.style.transform = "translate3d(105%, 0, 0)";
    }

    const beatOpacity = [
      p < 0.08 ? 1 : clamp01(1 - (p - 0.08) / 0.04),
      p > 0.23 && p < 0.37 ? 1 : p >= 0.20 && p <= 0.23 ? (p - 0.20) / 0.03 : p >= 0.37 && p <= 0.40 ? 1 - (p - 0.37) / 0.03 : 0,
      p > 0.50 && p < 0.61 ? 1 : p >= 0.47 && p <= 0.50 ? (p - 0.47) / 0.03 : p >= 0.61 && p <= 0.64 ? 1 - (p - 0.61) / 0.03 : 0,
      p > 0.74 && p < 0.83 ? 1 : p >= 0.71 && p <= 0.74 ? (p - 0.71) / 0.03 : p >= 0.83 && p <= 0.855 ? 1 - (p - 0.83) / 0.025 : 0,
      p > 0.93 ? 1 : p >= 0.90 && p <= 0.93 ? (p - 0.90) / 0.03 : 0
    ];
    beats.forEach((b, i) => {
      b.style.opacity = beatOpacity[i].toFixed(3);
    });

    const atRest = isAtRestStop(p);
    const pointerIdle = Math.abs(currPX) < 0.002 && Math.abs(currPY) < 0.002;
    const vwRatio = window.innerWidth / Math.max(1, window.innerHeight);
    const maxScrollScale = vwRatio >= 1.48 ? 1.024 : 1.018;

    frames.forEach((fr, idx) => {
      if (atRest) {
        fr.style.transform = "matrix(1, 0, 0, 1, 0, 0)";
      } else {
        const localDist = Math.abs(p - CHAPTER_STOPS[idx]);
        const sc = 1 + Math.min(1, localDist * 4) * (maxScrollScale - 1);
        fr.style.transform = `scale(${sc.toFixed(4)})`;
      }
    });

    if (!isFinePointer || isMobilePortrait() || anyDialogOpen() || (atRest && pointerIdle)) {
      if (coverTitle) coverTitle.style.transform = "matrix(1, 0, 0, 1, 0, 0)";
      if (s1Mid) s1Mid.style.transform = "matrix(1, 0, 0, 1, 0, 0)";
      if (s1Near) s1Near.style.transform = "matrix(1, 0, 0, 1, 0, 0)";
    } else {
      if (coverTitle) coverTitle.style.transform = `translate3d(${(currPX * 1.8).toFixed(2)}px, ${(currPY * 0.8).toFixed(2)}px, 0)`;
      if (s1Mid) s1Mid.style.transform = `translate3d(${(currPX * 2.5).toFixed(2)}px, ${(currPY * 1.0).toFixed(2)}px, 0)`;
      if (s1Near) s1Near.style.transform = `translate3d(${(currPX * 5.0).toFixed(2)}px, ${(currPY * 2.0).toFixed(2)}px, 0)`;
    }
  }

  function tick() {
    currPX += (targetPX - currPX) * 0.06;
    currPY += (targetPY - currPY) * 0.06;
    if (Math.abs(currPX) < 0.001 && targetPX === 0) currPX = 0;
    if (Math.abs(currPY) < 0.001 && targetPY === 0) currPY = 0;
    renderStage(getProgress());
    if (Math.abs(targetPX - currPX) > 0.001 || Math.abs(targetPY - currPY) > 0.001) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = 0;
    }
  }

  function scheduleRender() {
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  async function glideToStop(targetIdx) {
    const idx = Math.max(0, Math.min(CHAPTER_STOPS.length - 1, targetIdx));
    const startP = currentP;
    const endP = CHAPTER_STOPS[idx];
    if (Math.abs(endP - startP) < 0.003) {
      setScrollProgress(endP);
      renderStage(endP);
      return;
    }
    if (isAnimatingChapter) return;
    isAnimatingChapter = true;

    try {
      const propMap = ["t12", "t23", "t34", "t45l"];
      const activePropKey = propMap[Math.min(activeStop, idx)];
      const propPic = document.querySelector(`[data-prop="${activePropKey}"]`);
      if (idx > 0) warmGroup(idx - 1);
      if (idx === 4) hydratePicture(document.querySelector('[data-prop="t45r"]'));
      if (propPic) {
        await Promise.race([hydratePicture(propPic), new Promise((r) => setTimeout(r, 280))]);
      }

      if (REDUCED_MOTION) {
        setScrollProgress(endP);
        renderStage(endP);
        return;
      }

      const duration = 1550;
      const t0 = performance.now();
      await new Promise((resolve) => {
        function step(now) {
          const raw = clamp01((now - t0) / duration);
          const eased = easeTheatrical(raw);
          const curP = startP + (endP - startP) * eased;
          setScrollProgress(curP);
          renderStage(curP);
          if (raw < 1) requestAnimationFrame(step);
          else {
            setScrollProgress(endP);
            renderStage(endP);
            resolve();
          }
        }
        requestAnimationFrame(step);
      });
    } finally {
      isAnimatingChapter = false;
      cooldownUntil = performance.now() + 260;
    }
  }

  window.addEventListener(
    "wheel",
    (e) => {
      if (anyDialogOpen() || isMobilePortrait()) return;
      e.preventDefault();
      const now = performance.now();
      if (isAnimatingChapter || now < cooldownUntil) return;
      if (Math.abs(e.deltaY) < 2) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      const nextIdx = Math.max(0, Math.min(CHAPTER_STOPS.length - 1, activeStop + dir));
      if (nextIdx !== activeStop) glideToStop(nextIdx);
    },
    { passive: false }
  );

  window.addEventListener("keydown", (e) => {
    if (anyDialogOpen()) return;
    if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
      e.preventDefault();
      glideToStop(activeStop + 1);
    } else if (e.key === "ArrowUp" || e.key === "PageUp") {
      e.preventDefault();
      glideToStop(activeStop - 1);
    }
  });

  window.addEventListener(
    "scroll",
    () => {
      if (isAnimatingChapter || anyDialogOpen()) return;
      const sy = window.scrollY || (document.scrollingElement ? document.scrollingElement.scrollTop : 0);
      if (Math.abs(sy - lastNativeScrollY) < 2) return;
      lastNativeScrollY = sy;
      currentP = getNativeScrollProgress();
      renderStage(currentP);
      if (isMobilePortrait()) {
        clearTimeout(touchSnapTimer);
        touchSnapTimer = setTimeout(() => {
          if (!isAnimatingChapter && !anyDialogOpen()) {
            const targetIdx = nearestStopIndex(currentP);
            if (Math.abs(currentP - CHAPTER_STOPS[targetIdx]) > 0.01) glideToStop(targetIdx);
          }
        }, 140);
      }
    },
    { passive: true }
  );

  let touchStartY = 0;
  window.addEventListener("touchstart", (e) => {
    if (anyDialogOpen() || !e.touches.length) return;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  window.addEventListener("touchend", (e) => {
    if (anyDialogOpen() || !e.changedTouches.length) return;
    const dy = touchStartY - e.changedTouches[0].clientY;
    const scrollEl = document.scrollingElement || document.documentElement;
    if (Math.abs(dy) > 42 && scrollEl.scrollHeight <= window.innerHeight + 10) {
      glideToStop(activeStop + (dy > 0 ? 1 : -1));
    }
  }, { passive: true });

  if (isFinePointer) {
    window.addEventListener("mousemove", (e) => {
      if (anyDialogOpen() || isMobilePortrait()) return;
      targetPX = ((e.clientX / Math.max(1, window.innerWidth)) - 0.5) * 2;
      targetPY = ((e.clientY / Math.max(1, window.innerHeight)) - 0.5) * 2;
      scheduleRender();
    }, { passive: true });
    document.addEventListener("mouseleave", () => {
      targetPX = 0;
      targetPY = 0;
      scheduleRender();
    });
  }

  dots.forEach((d) => d.addEventListener("click", () => glideToStop(Number(d.dataset.stop))));
  document.getElementById("btn-scroll-top").addEventListener("click", () => glideToStop(0));
  const nextChapterBtn = document.getElementById("btn-next-chapter");
  if (nextChapterBtn) nextChapterBtn.addEventListener("click", () => glideToStop(1));

  function lockPage(lock) {
    document.documentElement.classList.toggle("dialog-locked", lock);
    document.body.classList.toggle("dialog-locked", lock);
    if (lock) {
      targetPX = 0;
      targetPY = 0;
      currPX = 0;
      currPY = 0;
      renderStage(getProgress());
    }
  }

  document.querySelectorAll("[data-open-dialog]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dlg = document.getElementById(btn.dataset.openDialog);
      if (dlg && !dlg.open) {
        lockPage(true);
        dlg.showModal();
      }
    });
  });

  document.querySelectorAll("dialog.workbench-dialog").forEach((dlg) => {
    dlg.addEventListener("close", () => {
      if (!anyDialogOpen()) lockPage(false);
    });
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });
    const closeBtn = dlg.querySelector("[data-close-dialog]");
    if (closeBtn) closeBtn.addEventListener("click", () => dlg.close());
  });

  function renderCapsules() {
    const host = document.getElementById("capsule-grid");
    host.innerHTML = "";
    CAPSULES.forEach((cap) => {
      const card = document.createElement("article");
      card.className = "capsule-card";
      card.innerHTML = `
        <div class="capsule-top">
          <h3>${cap.name}</h3>
          <span class="cas-tag">${cap.cas}</span>
        </div>
        <div class="tab-row" role="tablist">
          ${cap.tabs.map((t, i) => `<button type="button" class="spec-tab${i === 0 ? " is-active" : ""}" data-tab="${i}">${t.label}</button>`).join("")}
        </div>
        <div class="tab-body">${cap.tabs[0].text}</div>
        <div class="cap-actions">
          <button type="button" class="cap-btn" data-add-sku="${cap.trialSku}" data-add-qty="1">+1 Trial Carton</button>
          <button type="button" class="cap-btn cap-btn-solid" data-add-sku="${cap.moqSku}" data-add-qty="${cap.moqCtns}">+MOQ (${cap.moqCtns} ctns)</button>
        </div>
      `;
      const tabs = card.querySelectorAll(".spec-tab");
      const body = card.querySelector(".tab-body");
      tabs.forEach((tb) => {
        tb.addEventListener("click", () => {
          tabs.forEach((x) => x.classList.remove("is-active"));
          tb.classList.add("is-active");
          body.textContent = cap.tabs[Number(tb.dataset.tab)].text;
        });
      });
      card.querySelectorAll("[data-add-sku]").forEach((b) => {
        b.addEventListener("click", () => adjustBom(b.dataset.addSku, Number(b.dataset.addQty)));
      });
      host.appendChild(card);
    });
  }

  function renderSkus() {
    const tbody = document.getElementById("sku-tbody");
    const mcards = document.getElementById("sku-mobile-cards");
    const q = searchQuery.trim().toLowerCase();
    const list = SKUS.filter((s) => {
      const catOk = activeFilter === "all" || s.cat === activeFilter;
      const textOk = !q || `${s.code} ${s.name} ${s.cat} ${s.pack}`.toLowerCase().includes(q);
      return catOk && textOk;
    });

    tbody.innerHTML = list.map((s) => {
      const qty = bom[s.code] || 0;
      return `
        <tr>
          <td class="sku-code">${s.code}</td>
          <td>${s.name}</td>
          <td>${s.pack}</td>
          <td>${s.dim}</td>
          <td>${s.cbm.toFixed(3)}</td>
          <td>${s.gw.toFixed(1)}</td>
          <td>
            <div class="qty-ctrl">
              <button type="button" class="qty-btn" data-sku="${s.code}" data-delta="-1" aria-label="Decrease ${s.code}">-</button>
              <span class="qty-val">${qty}</span>
              <button type="button" class="qty-btn" data-sku="${s.code}" data-delta="1" aria-label="Increase ${s.code}">+</button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    mcards.innerHTML = list.map((s) => {
      const qty = bom[s.code] || 0;
      return `
        <div class="sku-mcard">
          <div class="sku-mcard-top">
            <span class="sku-code">${s.code}</span>
            <div class="qty-ctrl">
              <button type="button" class="qty-btn" data-sku="${s.code}" data-delta="-1">-</button>
              <span class="qty-val">${qty}</span>
              <button type="button" class="qty-btn" data-sku="${s.code}" data-delta="1">+</button>
            </div>
          </div>
          <strong>${s.name}</strong>
          <span>${s.pack} · ${s.dim} cm · ${s.cbm.toFixed(3)} CBM · ${s.gw.toFixed(1)} kg</span>
        </div>
      `;
    }).join("");

    document.querySelectorAll(".qty-btn[data-sku]").forEach((btn) => {
      btn.addEventListener("click", () => adjustBom(btn.dataset.sku, Number(btn.dataset.delta)));
    });
  }

  function adjustBom(code, delta) {
    const next = Math.max(0, (bom[code] || 0) + delta);
    if (next === 0) delete bom[code];
    else bom[code] = next;
    renderSkus();
    renderBom();
  }

  function renderBom() {
    let totalCtns = 0;
    let totalUnits = 0;
    let totalCbm = 0;
    let totalGw = 0;
    const rows = [];

    SKUS.forEach((s) => {
      const qty = bom[s.code] || 0;
      if (qty > 0) {
        totalCtns += qty;
        totalUnits += qty * s.units;
        totalCbm += qty * s.cbm;
        totalGw += qty * s.gw;
        rows.push({ sku: s, qty });
      }
    });

    const pallets = totalCbm > 0 ? Math.max(1, Math.ceil(totalCbm / 1.45)) : 0;
    const targetCap = totalCbm > 28 ? 68.0 : 28.0;
    const targetName = totalCbm > 28 ? "40HQ 68.0 CBM Reference" : "20GP 28.0 CBM Reference";
    const fillPct = Math.min(100, (totalCbm / targetCap) * 100);

    document.querySelectorAll("[data-bom-count]").forEach((el) => { el.textContent = String(totalCtns); });
    document.getElementById("kpi-ctns").textContent = String(totalCtns);
    document.getElementById("kpi-units").textContent = totalUnits.toLocaleString("en-US");
    document.getElementById("kpi-cbm").textContent = totalCbm.toFixed(3);
    document.getElementById("kpi-gw").textContent = `${totalGw.toFixed(1)} kg`;
    document.getElementById("kpi-pallets").textContent = String(pallets);
    document.getElementById("fill-target-label").textContent = `Container Utilization (${targetName})`;
    document.getElementById("fill-pct").textContent = `${fillPct.toFixed(1)}%`;
    document.getElementById("fill-bar").style.width = `${fillPct.toFixed(1)}%`;

    const itemsHost = document.getElementById("bom-items");
    if (rows.length === 0) {
      itemsHost.innerHTML = `<div class="bom-row"><span>No cartons selected yet. Choose a preset above or add SKUs from the 24-SKU matrix.</span></div>`;
    } else {
      itemsHost.innerHTML = rows.map(({ sku, qty }) => `
        <div class="bom-row">
          <div>
            <strong class="sku-code">${sku.code}</strong>
            <div>${sku.name}</div>
          </div>
          <div class="qty-ctrl">
            <button type="button" class="qty-btn" data-bom-sku="${sku.code}" data-delta="-1">-</button>
            <span class="qty-val">${qty}</span>
            <button type="button" class="qty-btn" data-bom-sku="${sku.code}" data-delta="1">+</button>
          </div>
        </div>
      `).join("");
      itemsHost.querySelectorAll("[data-bom-sku]").forEach((b) => {
        b.addEventListener("click", () => adjustBom(b.dataset.bomSku, Number(b.dataset.delta)));
      });
    }

    const lines = [
      "SASUPPLY SD-01 STERILE MEDICAL CONSUMABLES EXPORT RFQ",
      "Portal: https://consumables.sasupply.cn/",
      "Recipient: Wade Zuo, Sales Director (wade@sasupply.cn / +86 15376737107)",
      "Base: 18,000 m2 ISO Class 8 Cleanroom + In-House ISO 11135 EO Center",
      "Dispatch Hub: Qingdao Jiaozhou JZ-13 Consolidation Warehouse (30/40/30 Terms)",
      ""
    ];
    if (rows.length === 0) {
      lines.push("Requested Dossier: ISO 13485, CE MDR, FDA 510(k), EO Sterilization Records, FSC, and FOB Qingdao FCL Quotation.");
    } else {
      lines.push("Selected Carton Schedule:");
      rows.forEach(({ sku, qty }, i) => {
        lines.push(`${i + 1}. ${sku.code} | ${sku.name} | Qty: ${qty} ctns (${(qty * sku.units).toLocaleString("en-US")} units) | ${(qty * sku.cbm).toFixed(3)} CBM | ${(qty * sku.gw).toFixed(1)} kg`);
      });
      lines.push("");
      lines.push(`Totals: ${totalCtns} cartons | ${totalUnits.toLocaleString("en-US")} sterile units | ${totalCbm.toFixed(3)} CBM | ${totalGw.toFixed(1)} kg G.W. | Est. ${pallets} pallets`);
      lines.push("Please provide FOB Qingdao / CIF quotation, lot COA, EO sterilization records, and lead time.");
    }
    const rfqText = lines.join("\n").replace(/\*/g, "");
    document.getElementById("rfq-output").value = rfqText;
    document.getElementById("btn-rfq-wa").href = `https://wa.me/8615376737107?text=${encodeURIComponent(rfqText)}`;
    document.getElementById("btn-rfq-mail").href = `mailto:wade@sasupply.cn?subject=${encodeURIComponent("SASUPPLY SD-01 ISO Class 8 Sterile Medical Consumables RFQ")}&body=${encodeURIComponent(rfqText)}`;
  }

  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      Object.keys(bom).forEach((k) => delete bom[k]);
      Object.assign(bom, PRESETS[btn.dataset.preset]);
      renderSkus();
      renderBom();
    });
  });

  document.getElementById("btn-bom-clear").addEventListener("click", () => {
    Object.keys(bom).forEach((k) => delete bom[k]);
    renderSkus();
    renderBom();
  });

  document.getElementById("btn-rfq-copy").addEventListener("click", async () => {
    const txt = document.getElementById("rfq-output").value;
    try { await navigator.clipboard.writeText(txt); } catch (_) {
      document.getElementById("rfq-output").select();
      document.execCommand("copy");
    }
    const btn = document.getElementById("btn-rfq-copy");
    btn.textContent = "Copied RFQ";
    setTimeout(() => { btn.textContent = "Copy RFQ Text"; }, 1600);
  });

  document.querySelectorAll("#sku-filters .pill").forEach((p) => {
    p.addEventListener("click", () => {
      document.querySelectorAll("#sku-filters .pill").forEach((x) => x.classList.remove("is-active"));
      p.classList.add("is-active");
      activeFilter = p.dataset.cat;
      renderSkus();
    });
  });

  document.getElementById("sku-search").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderSkus();
  });

  renderCapsules();
  Object.assign(bom, PRESETS.trial);
  renderSkus();
  renderBom();
  renderStage(getProgress());
  startStagedPreload();
  window.addEventListener("resize", () => renderStage(getProgress()), { passive: true });
})();
