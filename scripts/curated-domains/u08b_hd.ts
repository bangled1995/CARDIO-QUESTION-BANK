import { compileOntologyUnits, f4, type OntologyDiseaseUnit } from './ontologyCompiler';

const U08B_UNITS: OntologyDiseaseUnit[] = [
  {
    code: 'hd_19',
    bucketId: 'haemodialysis_krt',
    topic: 'Haemodialysis',
    syndromeTitle: 'Long Interdialytic Interval ("Killer Gap") Arrhythmias, Sudden Cardiac Death & Dialysate Potassium/Magnesium Personalisation',
    guidelineIds: ['ukka_hyperkalaemia_2023', 'erbp_era_older_ckd_hdf_2024'],
    pathophysiology:
      'Thrice-weekly HD imposes a 68-hour weekend hiatus driving progressive hyperkalaemia and volume overload prior to the first weekly session, followed by steep transmembrane potassium/calcium shifts during that session.',
    kdigoRec:
      'Avoid ultra-low potassium dialysate (<2.0 mmol/L, especially 0–1.0 mmol/L K+ baths) during routine maintenance HD because rapid intracellular-to-extracellular K+ gradient shifts lengthen QT dispersion and provoke ventricular fibrillation.',
    euroUsRec:
      'UKKA 2023 supports interdialytic oral potassium binders (sodium zirconium cyclosilicate 5 g on non-dialysis days or patiromer) in recurrent pre-HD K+ ≥6.0–6.5 mmol/L to avoid 1.0 mmol/L dialysate baths (DIALIZE trial).',
    trialEvidence:
      'Implantable loop recorder studies (MiD, CRIC/USRDS) show bradyarrhythmias/asystole peak at the end of the 68-hour long interdialytic gap, while DIALIZE proved SZC maintains pre-HD normokalaemia.',
    facets: [
      f4(
        'diag',
        'Implantable Loop Recorder Rhythms Across the 68-Hour Long Interdialytic Gap',
        'on Monday-Wednesday-Friday HD suffers a witnessed syncopal arrest at 06:30 Monday morning just before transport to dialysis; implantable loop recorder interrogation is reviewed.',
        [
          ['Timing', 'Hour 66 of 68h weekend gap', 'End of long gap', 'Critical'],
          ['Pre-arrest K+ (ED)', '6.9 mmol/L', '3.5–5.5', 'Critical'],
        ],
        'Which terminal arrhythmia is most frequently captured by implantable loop recorders at the end of the long interdialytic interval in HD patients?',
        'Severe progressive bradycardia, high-grade AV block, and pause-dependent asystole (outnumbering primary polymorphic VT/VF in modern ILR cohorts)',
        'Contrary to historical assumptions that sudden death on HD is purely VF, implantable loop recorder studies (MiD, Wong et al.) showed severe bradycardia and asystole dominate at the end of the 68h hyperkalaemic/acidotic gap.',
        'hd_diag',
        'Sudden cardiac arrest at the end of the 68-hour weekend HD gap is predominantly hyperkalaemic/uraemic bradycardia-asystole.'
      ),
      f4(
        'mech',
        'Arrhythmogenicity of 1.0 mmol/L Potassium Dialysate Baths',
        'with persistent pre-Monday serum potassium 6.3 mmol/L is switched to a 1.0 mmol/L K+ / 1.25 mmol/L Ca2+ dialysate bath and experiences multifocal PVCs and syncope at hour 3 of HD.',
        [
          ['Pre-HD K+', '6.3 mmol/L', '3.5–5.5', 'High'],
          ['Dialysate K+ / Ca2+', '1.0 mmol/L / 1.25 mmol/L', '2.0–3.0 / 1.25–1.50', 'Critical'],
          ['Serum Mg2+', '0.66 mmol/L', '0.70–1.10', 'Low'],
        ],
        'Why does combining a 1.0 mmol/L K+ bath with low-normal Ca2+ and hypomagnesaemia trigger intradialytic arrhythmias?',
        'Steep extracellular K+ depletion hyperpolarises resting membrane potential while simultaneous Ca2+ drop and low Mg2+ prolong ventricular repolarisation (QTc dispersion), promoting early afterdepolarisations and torsades/VF',
        'Large serum-to-dialysate K+ gradients (>4 mmol/L) coupled with 1.25 mmol/L Ca2+ and low Mg2+ markedly prolong QTc and double sudden death odds in DOPPS.',
        'hd_mech',
        'Avoid 0–1.0 mmol/L K+ dialysate baths; steep K+ flux plus low Ca2+/Mg2+ prolongs QTc and provokes malignant arrhythmias.'
      ),
      f4(
        'guide',
        'Management of Recurrent Pre-Dialysis Hyperkalaemia (DIALIZE & UKKA 2023)',
        'adherent to dietary counselling has pre-Monday serum potassium 6.4–6.7 mmol/L despite spKt/V 1.48, bicarbonate 23 mmol/L, and 2.0 mmol/L K+ dialysate.',
        [
          ['Pre-Monday K+', '6.6 mmol/L', '4.0–5.9', 'Critical'],
          ['spKt/V', '1.48', '≥1.20', 'Normal'],
        ],
        'Which evidence-based intervention safely blunts the weekend potassium surge without resorting to arrhythmogenic 1.0 mmol/L K+ baths?',
        'Prescribe sodium zirconium cyclosilicate (start 5 g once daily ONLY on non-dialysis days) or patiromer alongside review of constipation and non-essential K+-retaining drugs',
        'In the phase 3b DIALIZE trial, SZC 5–15 g administered on non-dialysis days maintained pre-HD K+ 4.0–5.0 mmol/L in 41% vs 1% placebo without excessive intradialytic hypokalaemia.',
        'hd_guide',
        'Dose SZC on non-dialysis days (DIALIZE regimen) to control long-gap hyperkalaemia while keeping dialysate K+ ≥2.0 mmol/L.'
      ),
      f4(
        'comp',
        'Proton-Pump Inhibitor Hypomagnesaemia & Vascular/Arrhythmic Risk on HD',
        'taking long-term omeprazole on HD with a 0.50 mmol/L Mg2+ dialysate bath presents with muscle cramps, QTc 498 ms, and serum magnesium 0.58 mmol/L.',
        [
          ['Serum magnesium', '0.58 mmol/L', '0.70–1.10', 'Low'],
          ['Dialysate Mg2+', '0.50 mmol/L', '0.50–0.75', 'Low'],
        ],
        'What combined mechanism causes hypomagnesaemia here and how should it be corrected?',
        'PPI suppression of intestinal TRPM6/7 Mg2+ absorption plus diffusive loss into 0.50 mmol/L Mg2+ dialysate; deprescribe unnecessary PPI and increase dialysate Mg2+ toward 0.75 mmol/L',
        'Even in anuric HD patients, intestinal TRPM6 absorption determines pre-HD Mg2+; PPIs block TRPM6 while 0.50 mmol/L baths remove ionised Mg2+, worsening QTc prolongation and vascular calcification.',
        'hd_comp',
        'Deprescribe unnecessary PPIs and avoid low-Mg2+ baths in hypomagnesaemic HD patients.'
      ),
    ],
  },
  {
    code: 'hd_20',
    bucketId: 'haemodialysis_krt',
    topic: 'Haemodialysis',
    syndromeTitle: 'Antimicrobial & Anticoagulant Prescribing on Haemodialysis — Vancomycin Troughs, Cefepime/Acyclovir Neurotoxicity & Apixaban vs Warfarin',
    guidelineIds: ['kdigo_ckd_2024', 'erbp_era_older_ckd_hdf_2024'],
    pathophysiology:
      'High-flux polysulfone membranes clear 25–40% of vancomycin (1,449 Da) and high fractions of beta-lactams/aminoglycosides per session, while unadjusted cefepime, meropenem, or valaciclovir cross the uraemic blood-brain barrier to antagonise GABA-A receptors.',
    kdigoRec:
      'Administer dialysable antimicrobials AFTER haemodialysis sessions rather than immediately pre-HD, and monitor therapeutic pre-dialysis vancomycin/aminoglycoside levels.',
    euroUsRec:
      'European/US cardiology-nephrology consensus notes warfarin carries high bleeding, stroke uncertainty, and calciphylaxis risk in AF on HD; RENAL-AF and AXADIA-AF compared apixaban with VKA on HD.',
    trialEvidence:
      'RENAL-AF and AXADIA-AF showed similar bleeding/thromboembolic rates between apixaban 2.5 mg BD and warfarin (with high time-out-of-range on warfarin), while VALKYRIE favoured low-dose rivaroxaban + vitamin K2 over VKA.',
    facets: [
      f4(
        'diag',
        'Cefepime-Induced Non-Convulsive Status Epilepticus on Haemodialysis',
        'on thrice-weekly HD receives intravenous cefepime 2 g every 8 hours (unadjusted) for Pseudomonas pneumonia and 72 hours later develops facial myoclonus, mutism, and fluctuating stupor without focal lateralising signs.',
        [
          ['Cefepime regimen', '2 g IV q8h (unadjusted for ESKD)', '500 mg–1 g post-HD / q24h', 'Critical'],
          ['CRP', '38 mg/L (improving from 190)', '<5', 'High'],
          ['CT head', 'No acute infarct or bleed', 'Normal', 'Normal'],
        ],
        'What is the diagnosis, urgent investigation, and definitive treatment?',
        'Cefepime-induced GABA-A receptor antagonism causing non-convulsive status epilepticus — perform urgent EEG, discontinue cefepime, and perform urgent high-flux haemodialysis (removes ~70% of cefepime in 3–4h)',
        'Cefepime is 85% renally excreted and <20% protein-bound; unadjusted dosing in ESKD causes triphasic waves/NCSE rapidly reversible by stopping cefepime and performing urgent IHD.',
        'hd_diag',
        'Myoclonus + unexplained stupor on cefepime (or acyclovir) in ESKD = neurotoxicity/NCSE; stop drug and dialyse urgently.'
      ),
      f4(
        'mech',
        'Vancomycin Dosing Across High-Flux vs Low-Flux Haemodialysis',
        'with MRSA tunnelled catheter bacteraemia receives weight-based loading vancomycin on high-flux polysulfone HD.',
        [
          ['Vancomycin MW', '1,449 Da', 'Middle-small glycopeptide', 'Normal'],
          ['Pre-HD vancomycin level', '12.4 mg/L', '15–20 mg/L for MRSA bacteraemia', 'Low'],
        ],
        'Why do historical "once-every-7-days" low-flux vancomycin regimens fail on modern high-flux haemodialysis?',
        'Modern high-flux membranes clear ~25–40% of circulating vancomycin during each 4-hour session, requiring post-HD maintenance redosing (guided by pre-HD levels of 15–20 mg/L) after every session',
        'Low-flux cellulose membranes could not clear 1,449-Da vancomycin, whereas high-flux synthetic dialysers remove ~30–40% per session (followed by tissue rebound); post-HD redosing is essential.',
        'hd_mech',
        'High-flux HD removes 25–40% of vancomycin per session; dose post-HD based on pre-dialysis trough targets (15–20 mg/L).'
      ),
      f4(
        'guide',
        'Aminoglycoside Timing & Irreversible Vestibulotoxicity on HD',
        'develops empirical Gram-negative exit-site/bacteraemic sepsis on HD and receives gentamicin.',
        [
          ['Residual urine output', '0 mL/24h', 'Anuric', 'Critical'],
          ['Pre-HD gentamicin trough', '3.8 mg/L', '<2.0 mg/L pre-HD', 'High'],
        ],
        'What specific organ toxicity remains a major threat when aminoglycosides are given to completely anuric HD patients, and how should dosing be timed?',
        'Irreversible cochlear/vestibular hair-cell ototoxicity (oscillopsia and ataxia without vertigo) — administer reduced doses post-dialysis guided by pre-HD levels and switch early once susceptibilities return',
        'Even when native kidneys are already non-functioning, aminoglycoside accumulation destroys inner-ear vestibular hair cells causing permanent disabling oscillopsia ("bobbing vision" on walking).',
        'hd_guide',
        'Anuric HD patients remain highly vulnerable to irreversible aminoglycoside vestibulotoxicity; monitor pre-HD levels and de-escalate early.'
      ),
      f4(
        'comp',
        'Atrial Fibrillation Anticoagulation Dilemmas in ESKD (AXADIA-AF, RENAL-AF, VALKYRIE)',
        'aged 74 on thrice-weekly HD develops non-valvular atrial fibrillation (CHA2DS2-VASc 4) with a history of recurrent upper GI angiodysplasia bleeds and severe vascular calcification.',
        [
          ['CHA2DS2-VASc', '4', 'High stroke risk', 'High'],
          ['Prior GI angiodysplasia bleed', '2 episodes requiring transfusion', 'High bleed risk', 'Critical'],
        ],
        'Which nuanced evidence appraisal reflects current randomised AF anticoagulation trials on maintenance haemodialysis?',
        'Warfarin shows no proven net stroke reduction in HD observational cohorts while promoting major bleeding and calciphylaxis (via MGP inhibition); individualised shared decision-making (including withholding OAC or considering trial-tested reduced DOAC/LAAO where appropriate) is warranted',
        'Warfarin inhibits vitamin K-dependent matrix Gla protein (accelerating calciphylaxis) and spent >50% time outside therapeutic INR in RENAL-AF/AXADIA-AF, with major bleeding vastly exceeding ischaemic stroke events.',
        'hd_comp',
        'Routine warfarin in HD AF carries high bleeding and calciphylaxis hazard without clear net survival benefit; individualise rigorously.'
      ),
    ],
  },
  {
    code: 'hd_21',
    bucketId: 'haemodialysis_krt',
    topic: 'Haemodialysis',
    syndromeTitle: 'Dialyser Membrane Biophysics — Diffusive Mass Transfer (KoA), Convective Sieving, Medium Cut-Off (Expanded HD / HDx) & Albumin Loss',
    guidelineIds: ['erbp_era_older_ckd_hdf_2024'],
    trialIds: ['trial_hemo', 'trial_convince'],
    pathophysiology:
      'Small solutes (<500 Da: urea, creatinine, K+) clear predominantly by concentration-gradient diffusion (governed by Qb, Qd, and membrane KoA), whereas larger middle molecules (12–45 kDa: beta-2m, kappa/lambda FLCs, IL-6) require convective solvent drag or internal filtration.',
    kdigoRec:
      'Use biocompatible synthetic high-flux membranes rather than unsubstituted cellulosic low-flux membranes to avoid complement C3a/C5a activation and improve middle-molecule clearance.',
    euroUsRec:
      'ERA/ERBP notes medium cut-off (MCO / expanded HD) membranes achieve internal filtration-backfiltration clearance of large middle molecules (up to ~45 kDa) without exogenous replacement fluid when online HDF infrastructure is unavailable.',
    trialEvidence:
      'CONVINCE showed mortality reduction with ≥23 L post-dilution online HDF vs high-flux HD; MCO dialyser RCTs show superior lambda free light chain (45 kDa) reduction vs high-flux HD with modest controlled albumin loss (<3.5 g/session).',
    facets: [
      f4(
        'diag',
        'Rate-Limiting Determinant of Small-Solute Diffusive Clearance on HD',
        'has persistent sub-target spKt/V of 1.04 despite a large-surface-area high-KoA dialyser (KoA 1,200 mL/min) and 4-hour session duration; catheter arterial-venous lines were reversed due to poor inflow at Qb 210 mL/min.',
        [
          ['spKt/V', '1.04', '≥1.20 (target 1.40)', 'Low'],
          ['Effective blood flow (Qb)', '210 mL/min (lines reversed)', '300–400 mL/min', 'Low'],
          ['Dialysate flow (Qd)', '500 mL/min', '500–800', 'Normal'],
        ],
        'What intervention will yield the largest immediate gain in diffusive urea clearance?',
        'Restore non-reversed high blood flow (Qb ≥300–350 mL/min) and abolish access recirculation (line reversal creates 15–25% recirculation and throttles blood-side urea delivery)',
        'For small solutes with high KoA membranes, urea clearance is blood-flow limited; line reversal in central catheters causes 15–25% immediate cardiopulmonary/local recirculation, slashing effective clearance.',
        'hd_diag',
        'Reversing central venous catheter lines induces 15–25% access recirculation and throttles Qb, causing low spKt/V.'
      ),
      f4(
        'mech',
        'Filtration Fraction Ceiling in Post-Dilution vs Pre-Dilution Online HDF',
        'on post-dilution online HDF with blood flow (Qb) 320 mL/min and haematocrit 38% triggers repeated high transmembrane pressure (TMP) and haemoconcentration alarms as total ultrafiltration reaches 115 mL/min.',
        [
          ['Blood flow (Qb)', '320 mL/min', '≥350 preferred for high-volume HDF', 'Low'],
          ['Filtration fraction (Quf / Qb)', '36%', '≤25–30% in post-dilution HDF', 'Critical'],
          ['Haematocrit', '38%', '33–36%', 'High'],
        ],
        'Why must total filtration fraction (substitution + net UF divided by blood flow) be capped at ≤25–30% in post-dilution HDF?',
        'Exceeding a 25–30% filtration fraction concentrates intraluminal red cells and plasma proteins (>60% intra-fibre haematocrit), creating a secondary protein polarisation cake that spikes TMP and clots hollow fibres',
        'Post-dilution HDF is maximally efficient per litre of substitution fluid because solute is undiluted, but removing >25–30% of whole blood flow causes severe haemoconcentration and fibre clotting.',
        'hd_mech',
        'Post-dilution online HDF requires Qb ≥350–400 mL/min to achieve ≥23 L convection while keeping filtration fraction ≤25–30%.'
      ),
      f4(
        'guide',
        'Medium Cut-Off (MCO / Expanded HD) vs High Cut-Off (HCO) Membranes',
        'at a satellite unit lacking online ultrapure substitution-fluid generators has refractory restless legs and high lambda free light chains (45 kDa); membrane options are compared.',
        [
          ['Serum albumin', '37 g/L', '35–50', 'Normal'],
          ['Target middle molecules', '25–45 kDa (YKL-40, lambda FLC)', 'Large middle molecules', 'High'],
        ],
        'How do Medium Cut-Off (MCO) membranes differ critically from High Cut-Off (HCO) myeloma membranes for chronic thrice-weekly dialysis?',
        'MCO membranes feature tight pore-size distribution just below albumin (66.5 kDa), clearing 25–45 kDa large middle molecules via internal filtration while restricting albumin loss (<2–3.5 g/session), whereas HCO membranes lose 15–40 g albumin/session and are unsafe for chronic maintenance HD',
        'HCO dialysers cause profound hypoalbuminaemia (and failed MYRE/EuLITE superiority in cast nephropathy), whereas MCO (expanded HD) sharply steepens the sieving curve below 65 kDa for safe chronic use.',
        'hd_guide',
        'MCO membranes permit chronic expanded middle-molecule HD without exogenous substitution fluid; HCO membranes cause massive albumin depletion.'
      ),
      f4(
        'comp',
        'Complement Activation & Unsubstituted Cellulose Biocompatibility',
        'studied in dialyser biophysics exhibits transient profound neutropenia and pulmonary leukostasis 15 minutes into dialysis when exposed to unmodified Regenerated Cellulose (Cuprophan) versus synthetic polysulfone.',
        [
          ['15-min leukocyte count', '1.1 ×10⁹/L (transient sequestration)', '4.0–11.0', 'Low'],
          ['Complement fragment', 'Marked C3a / C5a generation', 'Minimal', 'High'],
        ],
        'Which chemical group on unmodified cellulose triggers alternative complement pathway activation?',
        'Free surface hydroxyl (-OH) groups covalently bind C3b and generate anaphylatoxins C3a/C5a, upregulating neutrophil Mac-1 (CD11b/CD18) pulmonary capillary sequestration',
        'Replacing free hydroxyl groups (cellulose triacetate) or using synthetic hydrophobic/hydrophilic polymers (polysulfone, polyethersulfone, PMMA) abrogates alternative-pathway C3a/C5a leukostasis.',
        'hd_comp',
        'Free hydroxyl groups on unmodified cellulose activate alternative complement (C3a/C5a), causing 15-minute intradialytic neutropenia and hypoxia.'
      ),
    ],
  },
  {
    code: 'hd_22',
    bucketId: 'haemodialysis_krt',
    topic: 'Haemodialysis',
    syndromeTitle: 'Tunnelled Central Venous Catheter Dysfunction, Fibrin Sheaths, Thrombolytic Dwell Locks & Superior Vena Cava Syndrome',
    guidelineIds: ['kdoqi_vascular_access_2019'],
    pathophysiology:
      'Endothelial trauma at catheter insertion and right atrial tip contact initiate within days a circumferential collagenous/smooth-muscle pericatheter sleeve ("fibrin sheath") that acts as a one-way ball valve allowing saline flushing while collapsing during negative-pressure aspiration.',
    kdigoRec:
      'Minimise central venous catheter duration ("Fistula/Graft or PD as appropriate per ESKD Life-Plan") and strictly avoid subclavian vein cannulation because >40% develop central subclavian stenosis ruining ipsilateral arm AVF outflow.',
    euroUsRec:
      'KDOQI 2019 recommends intraluminal alteplase (tPA 1–2 mg/lumen dwell) as first-line therapy for thrombotic catheter malfunction, advancing to fluoroscopic guidewire catheter exchange +/- balloon fibrin-sheath disruption if refractory.',
    trialEvidence:
      'Pre-CLOT demonstrated once-weekly recombinant tPA lock replacing heparin mid-week halved catheter malfunction and reduced catheter-related bacteraemia compared with thrice-weekly heparin locks.',
    facets: [
      f4(
        'diag',
        'One-Way Ball-Valve Aspiration Failure ("Flushes Easily, Won’t Aspirate")',
        'with a 5-month-old right internal jugular tunnelled cuffed HD catheter has normal catheter position at the cavoatrial junction on CXR; both lumens flush effortlessly with 0.9% saline, yet arterial blood flow collapses with -250 mmHg arterial pressure alarms above Qb 160 mL/min.',
        [
          ['Saline injection', 'Effortless infusion', 'Patent lumen', 'Normal'],
          ['Blood aspiration', 'Immediate collapse / chatter at Qb >160', 'Qb ≥300 mL/min', 'Critical'],
          ['Catheter tip position', 'Cavoatrial junction (normal)', 'RA/CAJ', 'Normal'],
        ],
        'What mechanical lesion classically produces effortless infusion with inability to aspirate?',
        'Pericatheter fibrin/fibrocellular sheath overhanging the distal catheter tip ports as a one-way flap valve during negative-pressure aspiration',
        'Early (<2 weeks) malfunction usually reflects malposition/kink, whereas late (>2–4 weeks) inability to aspirate despite easy flushing is the hallmark of a pericatheter fibrin sheath.',
        'hd_diag',
        'Late catheter dysfunction that flushes easily but cannot aspirate = pericatheter fibrin sheath one-way flap valve.'
      ),
      f4(
        'mech',
        'Why Subclavian Dialysis Catheters Are Contraindicated (KDOQI 2019)',
        'requiring urgent acute HD has bilateral internal jugular thrombosis; an inexperienced operator proposes a left subclavian tunnelled HD catheter despite a planned left brachiocephalic AVF.',
        [
          ['Proposed vein', 'Left subclavian vein', 'Right IJ > Left IJ > Femoral', 'Critical'],
          ['Planned permanent access', 'Left brachiocephalic AVF', 'Ipsilateral arm', 'High'],
        ],
        'Why does KDOQI 2019 strongly advise against subclavian vein dialysis catheterisation whenever future ipsilateral upper-extremity access is possible?',
        'Mechanical compression of the subclavian vein between the clavicle and first rib induces >30–50% high-grade subclavian venous stenosis, causing massive arm oedema and failure once an ipsilateral AVF increases venous return',
        'Subclavian stenosis often remains clinically occult until an ipsilateral AVF is created, at which point high arterialised venous outflow unmasks severe arm/breast swelling and access failure.',
        'hd_mech',
        'Never place subclavian HD catheters in limbs eligible for future AVF/AVG due to >40% subclavian stenosis risk.'
      ),
      f4(
        'guide',
        'Stepwise Management of Refractory Fibrin-Sheath Catheter Malfunction (KDOQI 2019)',
        'with a tunnelled right IJ catheter fails two consecutive 60-minute intraluminal alteplase (2 mg/lumen) dwells, achieving maximum Qb of only 170 mL/min without signs of exit-site or tunnel infection.',
        [
          ['Post-tPA max Qb', '170 mL/min', '≥300 mL/min', 'Low'],
          ['Infection status', 'Afebrile, clean tunnel/exit site', 'Uninfected', 'Normal'],
        ],
        'What is the preferred definitive interventional procedure that preserves the venotomy site?',
        'Fluoroscopy-guided over-the-wire catheter exchange combined with angioplasty balloon disruption of the pericatheter fibrin sheath',
        'Simple wire exchange straight back into an intact fibrin sock leads to rapid recurrence; balloon disruption of the sheath during over-the-wire exchange restores >300 mL/min flow while preserving central veins.',
        'hd_guide',
        'When tPA locks fail in an uninfected tunnelled catheter, perform over-the-wire exchange with balloon fibrin-sheath disruption.'
      ),
      f4(
        'comp',
        'Superior Vena Cava (SVC) Syndrome & Downhill Oesophageal Varices on HD',
        'with a history of 6 prior bilateral internal jugular tunnelled catheters and a functioning right brachiocephalic AVF develops facial plethora, neck/chest wall collateral veins, laryngeal oedema, and haematemesis from upper-third ("downhill") oesophageal varices.',
        [
          ['Upper GI endoscopy', 'Proximal upper-third oesophageal varices (normal liver)', 'Absent', 'Critical'],
          ['CT venogram', 'Near-occlusive distal SVC stenosis', 'Patent SVC', 'Critical'],
        ],
        'What drives proximal "downhill" oesophageal varices in this patient and what is the primary endovascular treatment?',
        'High-flow AVF venous return blocked by SVC occlusion decompresses retrogradely via superior oesophageal veins into the azygos system — treat with urgent endovascular SVC balloon venoplasty (+/- stenting if elastic recoil)',
        'Unlike cirrhotic portal hypertension ("uphill" distal oesophageal varices), SVC obstruction above the azygos arch in HD patients forces arterialised AVF blood downward through upper oesophageal veins.',
        'hd_comp',
        'Facial plethora + upper-third ("downhill") oesophageal varices in a non-cirrhotic HD patient = SVC obstruction amplified by an ipsilateral AVF.'
      ),
    ],
  },
  {
    code: 'hd_23',
    bucketId: 'haemodialysis_krt',
    topic: 'Haemodialysis',
    syndromeTitle: 'Transitioning to & from Haemodialysis — Failed Kidney Allograft Return, PD-to-HD Transfer & Urgent-Start HD Prevention',
    guidelineIds: ['kdigo_tx_2009', 'erbp_descartes_transplant_2022', 'kdoqi_vascular_access_2019'],
    pathophysiology:
      'Patients returning to haemodialysis with a failing kidney allograft represent a uniquely high-mortality cohort (>15–20% 1-year mortality) due to chronic inflammation, central catheter reliance, HLA sensitisation upon abrupt immunosuppression withdrawal, and graft intolerance syndrome.',
    kdigoRec:
      'Prepare vascular or peritoneal access early as allograft eGFR declines <20 mL/min/1.73 m², stop antimetabolites (MMF/azathioprine) on dialysis return, and individualise slow calcineurin-inhibitor taper based on re-transplantation candidacy and residual graft urine output.',
    euroUsRec:
      'ERA DESCARTES 2022 advises maintaining low-dose CNI in re-transplant candidates expected to receive a living-donor or timely deceased-donor kidney within 1–2 years to prevent de novo donor-specific antibodies (dnDSA) and graft intolerance syndrome.',
    trialEvidence:
      'Registry data (USRDS, ANZDATA, UKRR) show catheter-initiated return to HD after graft loss doubles sepsis mortality compared with pre-created AVF or PD transition.',
    facets: [
      f4(
        'diag',
        'Graft Intolerance Syndrome After Returning to Haemodialysis',
        'restarted maintenance HD 4 months ago after chronic antibody-mediated allograft failure; tacrolimus and prednisolone were completely stopped 3 weeks ago, and the patient now presents with persistent low-grade fever (38.2°C), haematuria, tender swollen iliac fossa graft, CRP 145 mg/L, ESA-refractory anaemia, and sterile blood/urine cultures.',
        [
          ['CRP', '145 mg/L', '<5', 'High'],
          ['Haemoglobin', '76 g/L (ESA-resistant)', '100–120', 'Low'],
          ['Blood & urine cultures', 'Repeatedly sterile', 'Negative', 'Normal'],
        ],
        'What is the diagnosis and effective first-line medical/interventional management?',
        'Allograft intolerance syndrome (acute immunological rejection in the non-functioning in-situ graft after immunosuppression withdrawal) — treat initially with pulse/oral corticosteroids after excluding infection, reserving graft embolisation or nephrectomy for steroid-refractory cases',
        'Abrupt cessation of CNI/steroids triggers acute rejection within the retained failed graft causing fever of unknown origin, tender graft swelling, haematuria, high CRP, and profound EPO resistance.',
        'hd_diag',
        'Fever + tender iliac graft + haematuria + high CRP + ESA resistance weeks after tapering immunosuppression on HD = graft intolerance syndrome.'
      ),
      f4(
        'mech',
        'HLA Sensitisation & Broad cPRA Surge Following Failed Graft Nephrectomy/Withdrawal',
        'aged 34 returns to HD after losing a first deceased-donor kidney and awaits re-listing for a second transplant; abrupt complete withdrawal of tacrolimus and surgical transplant nephrectomy are considered.',
        [
          ['Current cPRA', '22%', '0–100%', 'Low'],
          ['Re-transplant plan', 'Active waiting list / potential living donor', 'Eligible', 'Normal'],
        ],
        'Why do complete immunosuppression withdrawal AND surgical allograft nephrectomy frequently push calculated PRA (cPRA) above 95%?',
        'Stopping CNI triggers unopposed germinal-centre memory B-cell expansion against mismatched donor HLA, while removing the graft eliminates the "antigenic sponge" that previously absorbed circulating DSA',
        'Retained allografts bind donor-specific antibodies while low-dose tacrolimus restrains Tfh/B-cell alloactivation; nephrectomy plus drug cessation unleashes high-titre broad anti-HLA antibodies.',
        'hd_mech',
        'Avoid routine prophylactic nephrectomy and abrupt CNI cessation in re-transplant candidates to prevent >95% cPRA sensitisation.'
      ),
      f4(
        'guide',
        'Immunosuppression Adjustment Upon Starting Maintenance HD After Graft Loss (DESCARTES 2022)',
        'with chronic transplant glomerulopathy initiates thrice-weekly HD via a pre-formed radiocephalic AVF while still passing 900 mL/day urine from the failing graft on tacrolimus, MMF 1 g BD, and prednisolone 5 mg.',
        [
          ['Residual graft urine', '900 mL/24h', 'Preserved', 'Normal'],
          ['WBC', '4.3 ×10⁹/L', '4.0–11.0', 'Normal'],
        ],
        'Which immunosuppression adjustment balances infection prevention against preservation of residual graft diuresis and HLA unsensitised status?',
        'Discontinue the antiproliferative agent (mycophenolate mofetil) immediately upon starting dialysis, maintain physiological/low-dose prednisolone (avoiding adrenal crisis), and continue low-trough tacrolimus while re-listing and residual diuresis persist',
        'Continuing full triple therapy on HD causes lethal opportunistic sepsis, whereas stopping MMF immediately cuts infection risk while low-dose CNI preserves residual urine output and blocks dnDSA.',
        'hd_guide',
        'On dialysis return after graft failure: stop MMF/azathioprine immediately, avoid abrupt steroid adrenal crisis, and individualise slow CNI taper.'
      ),
      f4(
        'comp',
        'Mandatory Temporary Transfer from Peritoneal Dialysis to Haemodialysis',
        'on automated PD develops refractory fungal (Candida albicans) peritonitis requiring urgent Tenckhoff catheter removal and temporary haemodialysis.',
        [
          ['PD effluent culture', 'Candida albicans', 'Sterile', 'Critical'],
          ['Minimum peritoneal rest', '≥2–4 weeks post-catheter removal + antifungal therapy', 'Required', 'High'],
        ],
        'Which vascular access choice is safest for temporary 4-to-8-week bridging haemodialysis when return to PD or future arm AVF is planned?',
        'Ultrasound-guided right internal jugular tunnelled cuffed venous catheter, strictly sparing peripheral forearm/brachial veins and subclavian veins',
        'Right IJ tunnelled catheter provides lowest central venous stenosis and infection rates during temporary bridging HD while preserving peripheral cephalic/basilic veins should permanent HD later be needed.',
        'hd_comp',
        'Use a right internal jugular tunnelled catheter for temporary PD-to-HD bridging, strictly protecting forearm and subclavian veins.'
      ),
    ],
  },
  {
    code: 'hd_24',
    bucketId: 'haemodialysis_krt',
    topic: 'Haemodialysis',
    syndromeTitle: 'Nutrition, Micronutrients & Metabolic Complications on HD — Carnitine, Water-Soluble Vitamins, Hyperhomocysteinaemia & Post-Dialysis Fatigue',
    guidelineIds: ['kdigo_ckd_2024', 'erbp_era_older_ckd_hdf_2024'],
    pathophysiology:
      'Each 4-hour high-flux HD or HDF session strips 6–12 g of free amino acids along with water-soluble vitamins (B1, B6, B9/folate, vitamin C), whereas fat-soluble vitamins A (retinol-binding protein complex) and K behave oppositely.',
    kdigoRec:
      'Target higher dietary protein intake on maintenance dialysis (1.0–1.2 g/kg/day per KDOQI 2020 nutrition guidelines, versus 0.8 g/kg/day in non-dialysis CKD) to offset dialytic amino-acid losses and catabolism.',
    euroUsRec:
      'Supplement water-soluble vitamins when dietary intake is poor (capping vitamin C at ≤60–100 mg/day to avoid secondary oxalosis) and strictly avoid vitamin A supplementation due to hypervitaminosis A toxicity.',
    trialEvidence:
      'HOST and Heinz trials showed high-dose folate/B6/B12 lowered homocysteine on HD without reducing cardiovascular events; FHN showed frequent 6×/week HD shortened post-dialysis recovery time vs conventional 3×/week HD.',
    facets: [
      f4(
        'diag',
        'Wernicke Encephalopathy & High-Dose Vitamin C Oxalosis Traps on HD',
        'with severe anorexia and persistent vomiting on thrice-weekly high-flux HD receives intravenous 5% dextrose hydration and develops acute ophthalmoplegia (bilateral abducens palsy), horizontal nystagmus, ataxia, and confusion.',
        [
          ['Serum albumin', '27 g/L', '35–50', 'Low'],
          ['Trigger', 'IV dextrose load without prior B-vitamin repletion', 'Precipitant', 'Critical'],
        ],
        'Which dialysable micronutrient deficiency was precipitated by intravenous glucose loading?',
        'Acute thiamine (vitamin B1, MW 265 Da) deficiency causing Wernicke encephalopathy, exacerbated by dialytic water-soluble thiamine clearance and poor intake',
        'Thiamine is small and unbound, losing up to 40–50% of plasma concentration per high-flux/HDF session; administering IV glucose consumes remaining thiamine pyrophosphate cofactor, precipitating Wernicke encephalopathy.',
        'hd_diag',
        'Malnourished HD patients lose unbound thiamine across high-flux dialysers; always give parenteral thiamine BEFORE IV dextrose.'
      ),
      f4(
        'mech',
        'Why Vitamin A Is Contraindicated While Vitamin C Must Be Capped on HD',
        'starts an over-the-counter general multivitamin containing 5,000 IU retinol (vitamin A) and 1,000 mg ascorbic acid (vitamin C) daily while anuric on HD and develops hypercalcaemia, alopecia, bone pain, and soft-tissue calcium oxalate deposits.',
        [
          ['Corrected calcium', '2.84 mmol/L (PTH suppressed at 4.1 pmol/L)', '2.20–2.60', 'High'],
          ['Plasma oxalate', '92 µmol/L', '<5', 'Critical'],
        ],
        'What dual metabolic mechanisms explain hypervitaminosis A hypercalcaemia and vitamin C-induced systemic oxalosis in ESKD?',
        'Impaired renal catabolism of retinol-binding protein accumulates vitamin A (stimulating osteoclastic bone resorption), while excess ascorbic acid is metabolised directly to poorly cleared oxalate that precipitates once plasma oxalate exceeds ~30–45 µmol/L',
        'Standard OTC multivitamins are dangerous on HD: retinol accumulates causing PTH-independent hypercalcaemia and hepatotoxicity, while high-dose vitamin C (>200–500 mg/day) causes myocardial/vascular oxalosis.',
        'hd_mech',
        'Use renal-specific water-soluble vitamins only: avoid vitamin A completely and cap vitamin C at 60–100 mg/day on HD.'
      ),
      f4(
        'guide',
        'Dietary Protein Shift from Non-Dialysis CKD G4 to Maintenance Haemodialysis (KDOQI 2020)',
        'who previously followed a 0.75 g/kg/day protein prescription in CKD G4 initiates thrice-weekly online HDF; normalised protein catabolic rate (nPCR) is 0.72 g/kg/day and serum albumin falls from 39 to 33 g/L.',
        [
          ['nPCR', '0.72 g/kg/day', '1.0–1.2 g/kg/day on HD', 'Low'],
          ['Serum albumin', '33 g/L', '≥38', 'Low'],
        ],
        'How must dietary protein guidance change immediately upon transitioning from non-dialysis CKD to maintenance haemodialysis?',
        'Increase dietary protein intake to 1.0–1.2 g/kg/day (tracking steady-state nPCR ≥1.0 g/kg/day) to compensate for 6–12 g/session dialytic amino-acid loss and inflammatory catabolism',
        'Continuing pre-dialysis protein restriction after starting HD precipitates rapid sarcopenia and protein-energy wasting, which is one of the strongest predictors of dialysis mortality.',
        'hd_guide',
        'Lift pre-dialysis protein restriction once HD starts: target 1.0–1.2 g/kg/day dietary protein (nPCR ≥1.0 g/kg/day).'
      ),
      f4(
        'comp',
        'Determinants & Reduction of Post-Dialysis Recovery Time ("Dialysis Hangover")',
        'reports needing 9 hours of bed rest after every 4-hour HD session ("washed-out" fatigue), during which pre-HD plasma osmolality drops from 316 to 288 mOsm/kg with UF rate 12.8 mL/kg/h.',
        [
          ['Post-HD recovery time', '9 hours', '<2 hours desirable', 'High'],
          ['Osmolality drop', '28 mOsm/kg in 4h', 'Rapid osmotic shift', 'High'],
        ],
        'Which prescription modifications have the strongest evidence for shortening prolonged post-dialysis recovery time?',
        'Lower hourly ultrafiltration/osmotic shift rates via longer or more frequent dialysis (e.g. nocturnal or short daily HD, per FHN) and cool dialysate temperature (35.5–36.0°C) to prevent cerebral/myocardial hypoperfusion',
        'Each additional hour of post-dialysis recovery time correlates linearly with hospitalisation and mortality in DOPPS; FHN and Eldehni RCTs showed frequent/longer sessions and cool dialysate protect white-matter and myocardial perfusion.',
        'hd_comp',
        'Prolonged post-dialysis recovery time (>4–6h) predicts mortality and improves with slower UF rates, longer/frequent sessions, and cool dialysate.'
      ),
    ],
  },
  {
    code: 'hd_25',
    bucketId: 'haemodialysis_krt',
    topic: 'Haemodialysis',
    syndromeTitle: 'Technical Pitfalls in Urea Kinetic Sampling, Access Recirculation & Supportive Withdrawal of Haemodialysis',
    guidelineIds: ['kdoqi_vascular_access_2019', 'erbp_era_older_ckd_hdf_2024'],
    trialIds: ['trial_hemo'],
    pathophysiology:
      'Post-dialysis blood urea undergoes rapid 2-minute cardiopulmonary recirculation and 30-minute tissue rebound; sampling mistakes artificially lower post-HD urea and falsely inflate calculated spKt/V, masking severe access failure.',
    kdigoRec:
      'Standardise post-dialysis blood urea sampling using the 15-second slow-blood-flow method (Qb 50–100 mL/min, Qd off) from the arterial port to capture true venous equilibration without access recirculation artefact.',
    euroUsRec:
      'ERA/ERBP and KDIGO Supportive Care guidelines endorse structured shared decision-making, psychiatric depression screening, time-limited trials, and specialist palliative symptom control when patients consider dialysis withdrawal.',
    trialEvidence:
      'Access kinetic studies prove drawing post-HD urea at full blood flow during active access recirculation spuriously inflates URR/spKt/V, whereas stopping Qb for 15 seconds exposes recirculation.',
    facets: [
      f4(
        'diag',
        'Standardised Slow-Flow Post-Dialysis Urea Sampling & Spurious Adequacy',
        'presents with anorexia and pericardial rub (pre-HD urea 34 mmol/L), yet last month’s recorded URR was 78% because a nurse drew the post-HD blood sample directly from the venous return line while blood pump speed remained 350 mL/min.',
        [
          ['Pre-HD urea', '34.0 mmol/L', '15–25', 'Critical'],
          ['Recorded URR (venous line)', '78% (artefactual)', '≥65%', 'Normal'],
        ],
        'What is the correct KDOQI protocol for post-dialysis urea sampling, and why did the recorded URR mask severe under-dialysis?',
        'Turn dialysate flow off/minimum UF, slow blood pump to 50–100 mL/min for 15 seconds, then draw from the ARTERIAL port — sampling from the venous return line measures freshly dialysed blood (~2–4 mmol/L urea), producing a falsely high URR/spKt/V',
        'Drawing from the venous line (or at full pump speed during access recirculation) samples freshly cleared dialyser effluent rather than systemic arterial blood, dangerously hiding under-dialysis.',
        'hd_diag',
        'Always sample post-HD urea from the arterial port after 15 seconds of slow flow (Qb 50–100 mL/min, Qd off) to avoid recirculation artefact.'
      ),
      f4(
        'mech',
        'Two-Needle Urea-Based Access Recirculation Calculation',
        'with rising venous dynamic pressures (210 mmHg) undergoes a formal urea-based recirculation test: arterial-port urea at full Qb is 14.0 mmol/L, venous-port urea is 4.0 mmol/L, and systemic arterial-port urea after 15–30s slow-flow is 18.0 mmol/L.',
        [
          ['Systemic urea (S)', '18.0 mmol/L', 'Reference', 'High'],
          ['Arterial line urea (A)', '14.0 mmol/L', 'Equals S if 0% recirculation', 'Normal'],
          ['Venous line urea (V)', '4.0 mmol/L', 'Post-dialyser', 'Low'],
        ],
        'What is the calculated access recirculation percentage [(S - A) / (S - V) × 100], and what lesion does it signify?',
        '28.6% access recirculation [(18 - 14) / (18 - 4) × 100], exceeding the >10% urea recirculation threshold and indicating critical venous outflow stenosis downstream of the venous needle',
        'Recirculation = (S - A)/(S - V) = 4/14 = 28.6%; values >10% by urea method (or >5% by ultrasound dilution) indicate severe outflow stenosis forcing dialysed venous blood retrogradely into the arterial needle.',
        'hd_mech',
        'Access recirculation = (S - A) / (S - V) × 100; >10% urea recirculation signals critical outflow stenosis or needle misplacement.'
      ),
      f4(
        'guide',
        'Structured Clinical Approach to Patient-Requested Withdrawal of Maintenance HD',
        'aged 81 with progressive metastatic malignancy, severe frailty, and recurrent intradialytic hypotension expresses a consistent, capacitous wish over three clinic visits to discontinue maintenance haemodialysis.',
        [
          ['Decision-making capacity', 'Intact & consistent across 3 reviews', 'Assessed', 'Normal'],
          ['Depression screen', 'No reversible depressive disorder or acute uraemic delirium', 'Excluded', 'Normal'],
        ],
        'What ethical and clinical pathway is recommended by KDIGO Supportive Care and ERA/ERBP guidelines?',
        'Verify decision-making capacity, exclude reversible depression/uraemic encephalopathy or treatable symptom distress, hold a family/MDT goals-of-care meeting, respect autonomous refusal, and transition seamlessly to renal palliative care (furosemide/opioid/antisecretory symptom control)',
        'Capacitous refusal or withdrawal of life-sustaining KRT is ethically and legally valid; clinicians must first exclude reversible triggers (undertreated pain, depression, modifiable dialysis intolerance) before transitioning to specialist palliative comfort care (median survival ~7–10 days if anuric).',
        'hd_guide',
        'When a capacitous patient requests HD withdrawal, screen for reversible depression/symptoms, then honour autonomy with proactive renal palliative care.'
      ),
    ],
  },
];

export const U08B_BLUEPRINTS = compileOntologyUnits(U08B_UNITS);
