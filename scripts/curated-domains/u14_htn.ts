import { compileOntologyUnits, f4, type OntologyDiseaseUnit } from './ontologyCompiler';

const U14_UNITS: OntologyDiseaseUnit[] = [
  {
    code: 'htn_01',
    bucketId: 'hypertension_renovascular',
    topic: 'Hypertension',
    syndromeTitle: 'Blood Pressure Targets & Standardised Measurement Across Guidelines — KDIGO 2021 (<120 mmHg SPRINT) vs ESH 2023 / ESC 2024 (<130/80 mmHg)',
    guidelineIds: ['kdigo_bp_2021', 'esh_2023_htn', 'esc_bp_2024', 'acc_aha_bp_ckd'],
    pathophysiology:
      'Casual rushed office readings exceed standardised quiet automated office blood pressure (AOBP: 5 min rest, quiet room, proper cuff, average of multiple readings) by ~10–15 mmHg systolic; pushing casual non-standardised systolic BP <120 mmHg causes true orthostatic hypotension and syncope.',
    kdigoRec:
      'KDIGO 2021 suggests targeting systolic BP <120 mmHg (Grade 2B, derived from SPRINT) in non-dialysis CKD ONLY when measured via strictly standardised AOBP preparation (excluding kidney transplant and dialysis patients).',
    euroUsRec:
      'ESH 2023 (<140/90 generally; <130/80 in albuminuric CKD, never <120/70!) and ESC 2024 (120–129 mmHg if tolerated) diverge from KDIGO <120 mmHg because SPRINT excluded diabetes, proteinuria >1 g/day, ADPKD, and eGFR <20.',
    trialEvidence:
      'SPRINT CKD subgroup (n=2,646) reduced major CV events and all-cause mortality by 25–28% targeting standardised SBP <120 vs <140 mmHg, whereas ACCORD-BP in diabetes was neutral for the primary composite (significant stroke reduction only).',
    facets: [
      f4(
        'diag',
        'Standardised AOBP Mandatory Precondition for KDIGO 2021 Systolic <120 mmHg Target',
        'with CKD G3b (eGFR 38 mL/min/1.73 m², uACR 42 mg/mmol) has a single rushed triage blood pressure of 134/78 mmHg immediately after walking into clinic; an intern proposes doubling antihypertensives to reach <120 mmHg.',
        [
          ['Triage casual BP', '134/78 mmHg (averages ~10–15 mmHg higher than SPRINT standardised AOBP!)', 'Non-standardised', 'High'],
        ],
        'Why does KDIGO 2021 explicitly label targeting systolic BP <120 mmHg POTENTIALLY HARMFUL when applied to routine non-standardised casual clinic readings?',
        'Casual clinic readings overestimate standardised SPRINT AOBP by 10–15 mmHg; titrating casual BP <120 mmHg drives true systolic BP into the 100–105 mmHg range, precipitating falls, syncope, and ischaemic AKI',
        'KDIGO 2021 Practice Point 1.1.1 mandates 5-minute seated rest, back/arm support, cuff at heart level, no caffeine/talking, and averaged validated automated readings.',
        'htn_diag',
        'Never apply the KDIGO 2021 <120 mmHg target to casual unstandardised clinic BP readings (overestimate AOBP by 10–15 mmHg, causing iatrogenic hypotension/AKI).'
      ),
      f4(
        'mech',
        'SPRINT Exclusion Populations Where Strict <120 mmHg Lacks Direct RCT Proof',
        'evaluates four hypertensive nephrology outpatients: (A) kidney transplant recipient, (B) ADPKD patient, (C) heavy nephrotic glomerulonephritis (proteinuria 4.5 g/d), and (D) CKD G4 with eGFR 17 mL/min/1.73 m².',
        [
          ['KDIGO 2021 kidney transplant target', '<130/80 mmHg (NOT <120 mmHg!)', 'Distinct target', 'Normal'],
        ],
        'Which populations were excluded from SPRINT, and what target does KDIGO 2021 set specifically for kidney transplant recipients?',
        'SPRINT excluded diabetes, kidney transplant recipients, ADPKD, proteinuria ≥1 g/day, and eGFR <20 mL/min/1.73 m²; KDIGO 2021 specifically sets a <130/80 mmHg target using standardised BP for adult kidney transplant recipients (first-line DHP-CCB or ARB)',
        'Denervated solitary kidney allografts lack sympathetic autoregulation buffers, making <130/80 mmHg safer than <120 mmHg.',
        'htn_mech',
        'SPRINT excluded diabetes, transplant, ADPKD, proteinuria ≥1 g/d, and eGFR <20; KDIGO 2021 targets <130/80 mmHg (not <120) in kidney transplant recipients.'
      ),
      f4(
        'guide',
        'Key Society Divergence — KDIGO 2021 (<120) vs ESH 2023 (<130–139, Floor 120/70) vs ESC 2024 (120–129)',
        'chairs a European nephrology guideline audit comparing KDIGO 2021, ESH 2023, and ESC 2024 blood pressure targets for a 64-year-old with diabetic CKD G3b and uACR 65 mg/mmol.',
        [
          ['KDIGO 2021', 'SBP <120 mmHg (standardised AOBP)', 'Most intensive', 'Normal'],
          ['ESH 2023 / ESC 2024', 'ESH: <130/80 if proteinuric (avoid <120/70!); ESC 2024: 120–129 mmHg if tolerated', 'Safety floor', 'Normal'],
        ],
        'Which comparative statement accurately captures the KDIGO vs European (ESH 2023 / ESC 2024) guideline divergence?',
        'KDIGO 2021 extrapolates SPRINT to suggest standardised SBP <120 mmHg across CKD (including diabetes), whereas ESH 2023 cautions against <120/70 mmHg (targeting 120–129 / <130/80 in albuminuric CKD) and ESC 2024 recommends 120–129 mmHg when tolerated ("ALARA" if frail)',
        'High-yield Part-H multi-society comparison tested directly in European specialty exams.',
        'htn_guide',
        'KDIGO 2021 targets standardised SBP <120 mmHg, whereas ESH 2023 sets 120/70 mmHg as a lower safety floor and ESC 2024 targets 120–129 mmHg.'
      ),
      f4(
        'comp',
        'Ambulatory 24-Hour BP Phenotypes in CKD — Masked Uncontrolled Hypertension & Non-Dipping / Reverse Dipping',
        'with CKD G3b has clinic AOBP 124/76 mmHg ("controlled"), yet progressive LVH on echocardiogram; 24-hour ABPM reveals daytime average 142/88 mmHg and nocturnal sleep average 148/92 mmHg ("reverse dipper").',
        [
          ['Clinic BP vs 24h ABPM', '124/76 mmHg vs 144/90 mmHg ("Masked Hypertension" present in ~30% of CKD!)', '<130/80 24h', 'Critical'],
        ],
        'What ABPM phenotype is present and why is it so prevalent and prognostically ominous in CKD?',
        'Masked hypertension with nocturnal reverse dipping (driven by impaired daytime natriuresis necessitating pressure-natriuresis overnight plus sympathetic/OSA surge) — carries cardiovascular and ESKD progression risk matching sustained uncontrolled hypertension!',
        'CRIC and AASK cohorts proved clinic BP alone misclassifies >30–40% of CKD patients due to nocturnal non-dipping/masked hypertension (helped by dietary Na+ <2 g/d and evening/24h-acting regimens).',
        'htn_comp',
        'Masked nocturnal non-dipping/reverse-dipping hypertension affects ~30% of CKD patients with normal clinic BP and strongly predicts ESKD and CV events; confirm via 24h ABPM.'
      ),
    ],
  },
  {
    code: 'htn_02',
    bucketId: 'hypertension_renovascular',
    topic: 'Hypertension',
    syndromeTitle: 'Chlorthalidone in Advanced CKD Stage 4 (CLICK Trial), Resistant Hypertension Fourth-Line Spironolactone (PATHWAY-2) & Baxdrostat/Aprocitentan',
    guidelineIds: ['kdigo_bp_2021', 'kdigo_ckd_2024', 'esh_2023_htn'],
    pathophysiology:
      'Apparent treatment-resistant hypertension (uncontrolled on maximum tolerated ACEi/ARB + DHP-CCB + thiazide/loop diuretic, confirmed out-of-office after excluding non-adherence!) is driven predominantly by covert sodium retention and autonomous aldosterone breakthrough.',
    kdigoRec:
      'Confirm true resistant hypertension via 24h ABPM/home BP and adherence verification; contrary to outdated "stop thiazides at eGFR <30" dogma, chlorthalidone potently lowers 24h BP in CKD G4 (CLICK trial!).',
    euroUsRec:
      'PATHWAY-2 established spironolactone (25–50 mg) as the most effective fourth-line agent when eGFR ≥45 (and K+ ≤4.5); in CKD G4 (eGFR 15–29) where spironolactone hyperkalaemia risk is high (AMBER used patiromer rescue), ESH 2023 / KDIGO 2024 endorse chlorthalidone (CLICK) or loop diuretics + beta/alpha-blockade.',
    trialEvidence:
      'CLICK (Agarwal NEJM 2021, 160 CKD G4 patients, mean eGFR 23 mL/min/1.73 m²) proved chlorthalidone 12.5→50 mg reduced 24-hour ambulatory SBP by -10.5 mmHg and uACR by 50% at 12 weeks!',
    facets: [
      f4(
        'diag',
        'CLICK Trial (NEJM 2021) — Chlorthalidone Efficacy & Electrolyte Monitoring in CKD Stage 4',
        'with CKD G4 (eGFR 22 mL/min/1.73 m², uACR 85 mg/mmol, K+ 4.9 mmol/L) has uncontrolled 24h ABPM (148/86 mmHg) on valsartan, amlodipine, and furosemide; a pharmacist objects to adding chlorthalidone 12.5 mg "because thiazides stop working below eGFR 30".',
        [
          ['CLICK trial mean eGFR', '23.2 mL/min/1.73 m² (CKD Stage 4)', '15–29', 'Low'],
          ['12-week 24h SBP & uACR drop', '-10.5 mmHg & -50% albuminuria!', 'Highly effective', 'Normal'],
        ],
        'What did the randomised CLICK trial demonstrate, and what reversible adverse effects require close biochemical monitoring when combining chlorthalidone with a loop diuretic?',
        'Chlorthalidone (starting 12.5 mg daily) lowers 24h ambulatory SBP by >10 mmHg and halves albuminuria in CKD Stage 4, requiring close surveillance for reversible haemodynamic eGFR dips, hypokalaemia, hyponatraemia, hyperuricaemia/gout, and orthostatic dizziness (especially if co-prescribed with loop diuretics!)',
        'CLICK overturned decades of textbook dogma against thiazide-like diuretics in CKD Stage 4 (use lowest effective 12.5–25 mg dose if already on a loop diuretic).',
        'htn_diag',
        'CLICK (NEJM 2021) proved chlorthalidone (12.5–50 mg) lowers 24h SBP by 10.5 mmHg and uACR by 50% in CKD Stage 4 (eGFR 15–29), requiring monitoring for hypokalaemia, hyponatraemia, hyperuricaemia, and reversible Cr rises.'
      ),
      f4(
        'mech',
        'Pseudo-Resistant Hypertension — Non-Adherence (#1 Cause), White-Coat Effect & NSAID/Sympathomimetic/Liquorice Confounders',
        'prescribed 5 antihypertensive drugs still has clinic BP 176/104 mmHg; before referring for invasive renal denervation or adrenal vein sampling, structured workup is initiated.',
        [
          ['Prevalence of partial/complete non-adherence in "resistant HTN"', '~40–50% on LC-MS/MS urine drug screening or directly observed therapy!', 'Excluded first!', 'Critical'],
        ],
        'What three mandatory exclusions define TRUE treatment-resistant hypertension over "apparent/pseudo-resistant" hypertension?',
        '(1) Exclude White-Coat Effect via 24h ABPM or home BP monitoring, (2) Verify medication adherence (pharmacy refills, LC-MS/MS urinary antihypertensive assay, or witnessed pill intake + BP watch), and (3) Audit interfering substances (high dietary Na+ >200 mmol/d urinary Na+, NSAIDs, oral contraceptives, VEGF inhibitors, erythropoietin, ciclosporin/tacrolimus, liquorice)',
        'High dietary salt intake (>10–12 g/day salt, measured by 24h urine Na+ >200 mmol/d) completely blunts ACEi/ARB efficacy even in adherent patients!',
        'htn_mech',
        'Before diagnosing true resistant hypertension, exclude white-coat effect (ABPM), medication non-adherence (~50% via urine LC-MS/DOT), and excessive Na+ intake / NSAIDs / VEGF-inhibitors.'
      ),
      f4(
        'guide',
        'PATHWAY-2 Fourth-Line Spironolactone & AMBER Trial Patiromer-Enabled Spironolactone in CKD',
        'with CKD G3a (eGFR 52 mL/min/1.73 m², K+ 4.2 mmol/L) has confirmed adherent ABPM-proven resistant hypertension (152/94 mmHg) on ramipril 10 mg + amlodipine 10 mg + indapamide 2.5 mg.',
        [
          ['PATHWAY-2 head-to-head comparison', 'Spironolactone 25–50 mg vs Bisoprolol vs Doxazosin vs Placebo', 'Spironolactone won decisively!', 'Normal'],
        ],
        'Which fourth-line drug achieved by far the greatest home/ABPM reduction in PATHWAY-2, and how did the AMBER trial enable its continuation at lower eGFR (25–45 mL/min/1.73 m²)?',
        'Spironolactone (25–50 mg daily; eplerenone if gynaecomastia) outperformed bisoprolol and doxazosin by >4–5 mmHg because resistant hypertension is predominantly sodium/aldosterone-driven; in eGFR 25–45 mL/min/1.73 m², the AMBER trial showed co-prescribing oral patiromer doubled the proportion of patients able to stay on spironolactone (86% vs 66%) without hyperkalaemia!',
        'Avoid initiating spironolactone if baseline K+ >4.5–5.0 mmol/L or eGFR <25–30 without specialist K+-binder co-management.',
        'htn_guide',
        'PATHWAY-2 proved spironolactone is the superior 4th-line agent in resistant hypertension; AMBER showed patiromer safely maintains spironolactone in eGFR 25–45 mL/min/1.73 m².'
      ),
      f4(
        'comp',
        'Catheter-Based Renal Sympathetic Denervation (SPYRAL HTN-ON MED / RADIANCE-HTN) & Dual Endothelin Antagonist Aprocitentan (PRECISION)',
        'with true adherent resistant hypertension (eGFR 54 mL/min/1.73 m², normal renal arteries without FMD or stenosis) asks about modern sham-controlled catheter renal denervation trials and newly approved endothelin receptor antagonism.',
        [
          ['Second-gen sham-controlled RDN trials (RADIANCE / SPYRAL)', 'Modest significant ~4–6 mmHg 24h SBP reduction vs sham (eGFR ≥40–45; excluded FMD/RAS/transplant)', 'Adjunct option', 'Normal'],
          ['PRECISION trial (Aprocitentan)', 'Dual ETA/ETB antagonist lowered office/24h BP in resistant HTN (main side effect: dose-dependent fluid oedema!)', 'FDA/EMA approved', 'Normal'],
        ],
        'How do ESH 2023 / ESC 2024 position second-generation ultrasound/radiofrequency renal denervation after early SYMPLICITY HTN-3 failure?',
        'Second-generation circumferential multi-electrode radiofrequency/ultrasound renal denervation may be considered at high-volume centres for uncontrolled resistant hypertension ONLY when eGFR is ≥40 mL/min/1.73 m² (ESH 2023 Class IIb; never in FMD, significant RAS, or single/transplanted kidneys!), delivering a modest ~5 mmHg 24h SBP reduction',
        'SYMPLICITY HTN-3 failed due to incomplete circumferential ablation and medication churn; modern RADIANCE-HTN TRIO and SPYRAL proved biological efficacy (~4–6 mmHg ABPM drop), though pharmacotherapy (spironolactone/chlorthalidone) yields larger BP reductions.',
        'htn_comp',
        'ESH 2023 / ESC 2024 permit catheter renal denervation as an adjunct in resistant HTN only when eGFR ≥40 mL/min/1.73 m² and FMD/RAS are excluded (~5 mmHg 24h SBP reduction).'
      ),
    ],
  },
  {
    code: 'htn_03',
    bucketId: 'hypertension_renovascular',
    topic: 'Hypertension',
    syndromeTitle: 'Atherosclerotic Renovascular Disease (ARVD) — ASTRAL & CORAL Neutrality vs High-Risk Revascularisation Phenotypes ("Pickering Syndrome" Flash Pulmonary Oedema)',
    guidelineIds: ['kdigo_bp_2021', 'esh_2023_htn'],
    pathophysiology:
      'Unilateral atherosclerotic renal artery stenosis (2-kidney-1-clip Goldblatt) activates renin-angiotensin vasoconstriction while the contralateral healthy kidney excretes salt; BILATERAL critical RAS or solitary-kidney RAS (1-kidney-1-clip) causes pressure-natriuresis failure, volume expansion, flash pulmonary oedema ("Pickering syndrome"), and >30% acute eGFR drop on ACEi/ARB!',
    kdigoRec:
      'Manage stable unilateral or mild-moderate atherosclerotic RAS medically (statin, antiplatelet, smoking cessation, careful ACEi/ARB + CCB/diuretic BP control) per ASTRAL and CORAL.',
    euroUsRec:
      'Reserve percutaneous renal artery angioplasty + ostial stenting in ARVD strictly for HIGH-RISK CLINICAL PHENOTYPES excluded/under-represented in ASTRAL/CORAL: recurrent unexplained flash pulmonary oedema ("Pickering syndrome"), rapidly progressive bilateral/solitary ischaemic AKI, or refractory hypertension with >30% recurrent AKI preventing necessary RAAS blockade.',
    trialEvidence:
      'ASTRAL (NEJM 2009, n=806) and CORAL (NEJM 2014, n=947) conclusively showed routine renal artery stenting PLUS optimal medical therapy provided ZERO cardiovascular, blood-pressure, or renal-survival advantage over medical therapy alone (while causing ~3–7% procedural atheroembolism/hematoma/dissection!).',
    facets: [
      f4(
        'diag',
        'Stable Unilateral Ostial Atherosclerotic Renal Artery Stenosis — Applying ASTRAL & CORAL Trial Evidence',
        '71-year-old smoker with peripheral vascular disease, stable CKD G3b (eGFR 41 mL/min/1.73 m² unchanged over 2 years), BP 138/78 mmHg on candesartan + amlodipine + atorvastatin, and zero heart failure admissions has an incidental 75% right ostial atherosclerotic renal artery stenosis found on CT angiography (left kidney 11.2 cm normal, right kidney 9.8 cm).',
        [
          ['Clinical course', 'Stable eGFR, controlled BP on medical therapy, no flash pulmonary oedema', 'ASTRAL/CORAL population!', 'Normal'],
        ],
        'What management is dictated by the landmark ASTRAL and CORAL randomised trials?',
        'Continue intensive medical therapy ONLY (high-intensity statin, antiplatelet, smoking cessation, candesartan + amlodipine) and DO NOT perform prophylactic renal artery angioplasty/stenting (which offers zero renal or CV benefit while risking cholesterol crystal atheroembolism!)',
        'Stenting stable incidental atherosclerotic RAS exposes the patient to irreversible cholesterol atheroembolism with zero upside.',
        'htn_diag',
        'ASTRAL and CORAL proved routine renal artery stenting adds zero renal or CV benefit over medical therapy (statin + antiplatelet + RAASi) in stable atherosclerotic RAS.'
      ),
      f4(
        'mech',
        '"Pickering Syndrome" — Recurrent Flash Pulmonary Oedema with Preserved Left Ventricular Systolic Function in Bilateral RAS',
        '74-year-old with carotid bruits and preserved LVEF (60% on echo, normal valves) suffers THREE emergency intubations in 4 months for sudden nocturnal "flash" acute pulmonary oedema, PLUS creatinine doubling from 135 to 310 µmol/L whenever ramipril 2.5 mg is introduced; MRA/CTA reveals 85% left ostial RAS and totally occluded atrophic 6.2 cm right kidney.',
        [
          ['Pathognomonic clinical triad', 'Recurrent flash pulmonary oedema (normal LVEF!) + >30–50% AKI on ACEi + critical solitary-functioning/bilateral RAS', 'Pickering syndrome!', 'Critical'],
        ],
        'Why is endovascular ostial stenting of the viable left kidney strongly indicated HERE despite ASTRAL/CORAL?',
        'Solitary-functioning critical RAS ("Pickering syndrome") causes impaired pressure-natriuresis, sympathetic/aldosterone surge, and angiotensin-II-dependent GFR — high-risk rescue cohorts (Ritchie et al. / ESH 2023) demonstrate >75–80% abolition of recurrent flash pulmonary oedema and safe restoration of cardioprotective ACEi tolerance after ostial stenting of the viable (>8 cm) kidney!',
        'Note: do NOT revascularise a chronically shrunken cortical-scarred <7 cm kidney (non-viable parenchyma with intrarenal RI >0.80 will not recover!).',
        'htn_mech',
        'Recurrent flash pulmonary oedema ("Pickering syndrome") + >30% ACEi-induced AKI in bilateral or solitary-viable (>8 cm) RAS is a key evidence-supported indication for renal artery ostial stenting.'
      ),
      f4(
        'guide',
        'Evaluating Viability Before Revascularising an Atrophic Stenotic Kidney (Kidney Length <7 cm & Intrarenal Resistive Index >0.80)',
        'with uncontrolled hypertension has complete 95% occlusion of the left renal artery supplying a shrunken 6.1 cm hyperechoic left kidney (split DMSA function 7%, intrarenal Doppler Resistive Index 0.86) and a normal 11.8 cm right kidney (93% split function).',
        [
          ['Left kidney metrics', 'Length 6.1 cm (<7–8 cm), <10% DMSA function, cortical thinning, Doppler RI 0.86 (>0.80 Radermacher NEJM predictor of non-response!)', 'Irreversibly fibrotic', 'Critical'],
        ],
        'Will stenting this 6.1 cm kidney improve GFR or blood pressure?',
        'NO — kidney length <7 cm, cortical thickness <0.5 cm, <10–15% split function, and intrarenal Doppler RI >0.80 (Radermacher et al., NEJM) indicate irreversible parenchymal glomerulosclerosis/IFTA where stenting yields zero GFR recovery and carries procedural atheroembolic risk to the contralateral healthy kidney!',
        'Manage medically with ACEi/ARB (the healthy contralateral 11.8 cm kidney maintains total GFR safely!).',
        'htn_guide',
        'Do NOT stent a stenotic kidney that is <7 cm, <10% split DMSA function, or has intrarenal Doppler RI >0.80 (Radermacher NEJM)—irreversible parenchymal fibrosis precludes recovery.'
      ),
      f4(
        'comp',
        'Post-Angioplasty / Post-Coronary-Catheter Cholesterol Crystal Atheroembolic Renal Disease ("Blue Toe Syndrome")',
        '3 weeks after femoral-approach renal/coronary angiography and warfarin initiation develops subacute stepwise rising creatinine (140 → 430 µmol/L over 4 weeks), livedo reticularis over legs/abdomen, painful cyanotic "purple/blue toes" WITH PALPABLE PEDAL PULSES, Hollenhorst retinal plaques, peripheral eosinophilia (1.4 ×10⁹/L), hypocomplementaemia (low C3!), and biconvex needle-shaped ("cholesterol cleft") ghosts inside arcuate arteries on biopsy.',
        [
          ['Distinguishing timing & signs vs Contrast AKI', 'Delayed subacute 1–6 week onset (Contrast AKI peaks days 2–5 & recovers!) + palpable pulses + livedo/blue toes + eosinophilia + low C3!', 'Atheroembolism', 'Critical'],
        ],
        'Why do eosinophilia and low C3 mimic ANCA/lupus vasculitis in cholesterol atheroembolism, and how should anticoagulation and statins be managed?',
        'Exposed intra-arterial cholesterol crystals trigger intense foreign-body giant-cell inflammation and alternative complement activation (causing eosinophilia/eosinophiluria and transient low C3 that traps unwary clinicians into futile immunosuppression!) — initiate high-intensity STATIN therapy (stabilises aortic plaques), control BP, avoid repeat arterial catheterisation, and WITHHOLD warfarin/anticoagulation unless a mechanical valve/acute PE strictly mandates it (anticoagulants dissolve protective fibrin caps over ulcerated aortic plaques, perpetuating crystal showers!)',
        'Classic triple-board-trap: subacute post-angiogram AKI + eosinophilia + low C3 + palpable pedal pulses with blue toes = Cholesterol Atheroembolic Disease (NOT contrast nephropathy, NOT polyarteritis/ANCA!).',
        'htn_comp',
        'Subacute AKI 1–6 weeks post-angiography + livedo/blue toes with palpable pulses + eosinophilia + low C3 + biopsy vascular biconvex clefts = Cholesterol Atheroembolism: start high-dose statin and avoid unnecessary anticoagulation.'
      ),
    ],
  },
  {
    code: 'htn_04',
    bucketId: 'hypertension_renovascular',
    topic: 'Hypertension',
    syndromeTitle: 'Fibromuscular Dysplasia (FMD) — Medial Fibroplasia "String-of-Beads" vs Focal Intimal FMD, Balloon Angioplasty WITHOUT Stenting & Mandatory Brain-to-Pelvis Vascular Screening',
    guidelineIds: ['esh_2023_htn', 'esc_bp_2024'],
    sexBias: 'F',
    pathophysiology:
      'Non-atherosclerotic, non-inflammatory arterial wall dysplasia predominantly affecting young-to-middle-aged women (~85–90% female): multifocal medial FMD (~80–85%, mid-to-distal renal artery "string-of-beads" where aneurysms exceed normal arterial calibre) vs focal intimal FMD (~15%, younger <30y patients, single smooth concentric tubular stenosis).',
    kdigoRec:
      'Suspect FMD in onset of severe hypertension <35 years, abrupt worsening BP in a premenopausal woman, abdominal flank bruit, spontaneous coronary artery dissection (SCAD), or carotid/vertebral dissection.',
    euroUsRec:
      '2019 International FMD Consensus (Gornik et al., ESH/SVM) establishes TWO cardinal rules: (1) Treat renal FMD hypertension via percutaneous transluminal BALLOON ANGIOPLASTY ALONE (WITHOUT stenting — unlike ostial ARVD, metallic stents kink/fracture in mobile mid-distal renal arteries; reserve stents strictly for flow-limiting dissection/rupture!), and (2) Every FMD patient MUST undergo at least ONE lifetime head-to-pelvis CTA or MRA because ~65% have multisite cervical/intracranial aneurysms or dissections!',
    trialEvidence:
      'Meta-analyses (Trinquart Hypertension) show balloon angioplasty cures or markedly improves hypertension in 50–80% of younger, short-duration focal/multifocal renal FMD!',
    facets: [
      f4(
        'diag',
        'Multifocal Medial FMD Angiographic Appearance & Revascularisation Technique (Balloon Alone vs Stent)',
        '29-year-old non-smoking woman presents with recent-onset Grade 3 hypertension (184/112 mmHg), mild hypokalaemia (3.3 mmol/L, secondary hyperaldosteronism), a right epigastric systolic-diastolic bruit, and CT angiography showing classic alternating stenoses and ectasias ("string-of-beads") in the MID-TO-DISTAL main right renal artery (sparing the aortic ostium!).',
        [
          ['Location vs Atherosclerosis', 'Mid-to-distal renal artery (atherosclerosis involves proximal 1 cm aortic ostium!)', 'Multifocal medial FMD', 'Critical'],
          ['Correct endovascular intervention', 'Percutaneous Balloon Angioplasty ALONE (NO routine stent!)', 'High cure rate in young onset', 'Normal'],
        ],
        'What is the definitive revascularisation procedure of choice, and why are routine vascular stents avoided?',
        'Percutaneous transluminal renal balloon angioplasty WITHOUT stent placement (confirming translesional >10% pressure gradient at catheterisation; stents are avoided in mobile mid-distal renal arteries due to respiratory kinking, stent fracture, and in-stent restenosis, reserved solely as bail-out for dissection or perforation)',
        'Contrast sharply: Ostial Atherosclerotic RAS = elastic plaque recoil REQUIRES ostial stenting; Mid-distal FMD = balloon angioplasty ALONE!',
        'htn_diag',
        'Mid-to-distal "string-of-beads" in a young woman = Multifocal FMD: treat with percutaneous balloon angioplasty ALONE (no stent unless bail-out dissection; contrast ostial ARVD which requires stenting).'
      ),
      f4(
        'mech',
        'Mandatory Head-to-Pelvis Vascular Screening After Diagnosing Renal FMD (2019 International Consensus)',
        '34-year-old woman undergoes successful balloon angioplasty of right renal artery FMD normalizing her blood pressure off medications; she has never had headaches or neurological symptoms.',
        [
          ['Prevalence of occult intracranial aneurysms / cervical FMD in renal FMD', '~65% multisite vascular involvement (~12–20% harbour intracranial saccular aneurysms!)', 'Asymptomatic until SAH/dissection!', 'Critical'],
        ],
        'What systemic vascular imaging is recommended by the International FMD Consensus in EVERY patient diagnosed with renal FMD regardless of symptoms?',
        'Perform at least ONE lifetime brain-to-pelvis cross-sectional CTA or contrast MRA (including intracranial Circle of Willis, carotid/vertebral, mesenteric, and external iliac arteries) to detect silent intracranial aneurysms and cervical/visceral dissections, plus prescribe low-dose aspirin 75–100 mg where appropriate',
        'Also recognise the converse: ~50–65% of women presenting to cardiology with Spontaneous Coronary Artery Dissection (SCAD) have underlying extracoronary renal/iliac/cervical FMD!',
        'htn_mech',
        'Every patient diagnosed with renal FMD requires a one-time head-to-pelvis CTA/MRA to screen for silent intracranial aneurysms (~15%) and carotid/vertebral/iliac FMD (~65%), and note strong overlap with SCAD.'
      ),
      f4(
        'guide',
        'Focal (Intimal) FMD vs Takayasu Arteritis — Inflammatory Markers & Wall Thickening',
        'compares two 23-year-old women with severe renovascular hypertension and a single smooth concentric mid-renal artery stenosis: Patient 1 has normal CRP (1 mg/L), normal ESR (4 mm/h), and normal aortic wall; Patient 2 has night sweats, absent left radial pulse, >25 mmHg inter-arm BP discrepancy, ESR 88 mm/h, CRP 64 mg/L, and circumferential FDG-avid thoracoabdominal aortic wall thickening.',
        [
          ['Patient 1', 'Focal FMD (normal ESR/CRP, no mural inflammation → immediate balloon angioplasty!)', 'Non-inflammatory', 'Normal'],
          ['Patient 2', 'Takayasu large-vessel arteritis (active mural inflammation → suppress with steroids + anti-TNF/tocilizumab BEFORE any endovascular intervention!)', 'Active vasculitis', 'Critical'],
        ],
        'Why must endovascular angioplasty be DEFERRED during active untreated Takayasu arteritis (unlike Focal FMD)?',
        'Performing balloon angioplasty or bypass grafting into an actively inflamed Takayasu arterial wall carries >50–70% early restenosis, thrombosis, or anastomotic pseudoaneurysm — induce remission FIRST with systemic glucocorticoids + steroid-sparing methotrexate/azathioprine/anti-TNF/tocilizumab until ESR/CRP/PET normalise before revascularising persistent stenoses!',
        'Unless acute organ-threatening infarction demands emergency rescue, always quieten large-vessel arteritis medically before endovascular dilatation.',
        'htn_guide',
        'Focal FMD has normal ESR/CRP (immediate balloon angioplasty); Takayasu arteritis has limb claudication/pulse loss, high ESR/CRP, and aortic wall thickening (induce medical remission BEFORE angioplasty to prevent >60% restenosis).'
      ),
      f4(
        'comp',
        'Segmental Renal Infarction from Spontaneous Renal Artery Dissection in FMD',
        '38-year-old woman with sudden-onset severe right flank pain mimicking nephrolithiasis, microscopic haematuria, fever 37.8°C, BP 176/106 mmHg, negative non-contrast stone CT, and markedly elevated serum LDH (1,150 U/L) with normal ALT/AST undergoes contrast-enhanced CT showing a sharp wedge-shaped cortical perfusion defect and an intimal flap in a branch renal artery.',
        [
          ['Diagnostic triad of acute renal infarction', 'Acute flank pain + negative non-contrast stone CT + markedly elevated serum LDH (normal transaminases) -> confirm via IV contrast CT!', 'Often misdiagnosed as colic/pyelonephritis!', 'Critical'],
        ],
        'What laboratory clue should immediately trigger contrast-enhanced CT when non-contrast stone CT is negative in acute flank pain?',
        'Markedly elevated serum lactate dehydrogenase (LDH >600–1,000 U/L released from infarcted renal cortex, with minimal transaminase change) — reveals acute renal thromboembolism (AF) or spontaneous renal artery dissection (underlying FMD in young women!)',
        'Over 50% of acute renal infarctions are missed on initial ED presentation because clinicians stop at a negative non-contrast stone KUB CT without checking LDH or ordering IV contrast CT!',
        'htn_comp',
        'Acute flank pain + negative non-contrast stone CT + sky-high serum LDH = Acute Renal Infarction (AF embolism or spontaneous FMD renal artery dissection); confirm urgently with IV contrast CT.'
      ),
    ],
  },
  {
    code: 'htn_05',
    bucketId: 'hypertension_renovascular',
    topic: 'Hypertension',
    syndromeTitle: 'Primary Aldosteronism (Conn Syndrome) — Aldosterone-to-Renin Ratio (ARR) Drug Washout/Confounders, Confirmatory Saline/Captopril Testing & Adrenal Vein Sampling (>35y CT Discordance!)',
    guidelineIds: ['esh_2023_htn', 'esc_bp_2024'],
    pathophysiology:
      'Primary aldosteronism accounts for ~8–12% of ALL hypertension and ~20% of resistant hypertension (OVER 60% are NORMOKALAEMIC at diagnosis!), causing disproportionate myocardial fibrosis, atrial fibrillation, and glomerular hyperfiltration albuminuria FAR exceeding BP-matched essential hypertension!',
    kdigoRec:
      'Do NOT wait for hypokalaemia (<40% sensitivity!) to screen for Primary Aldosteronism: screen resistant HTN, HTN + spontaneous/diuretic hypokalaemia, HTN + adrenal incidentaloma, HTN + atrial fibrillation, HTN + OSA, or young onset <40y using morning seated Aldosterone-to-Renin Ratio (ARR).',
    euroUsRec:
      'Endocrine Society & ESH 2023 / ESC 2024 rules: (1) Correct hypokalaemia BEFORE measuring aldosterone (low K+ suppresses zona glomerulosa aldosterone causing false negatives!), (2) Stop MRAs (spironolactone/eplerenone/amiloride) for ≥4–6 weeks before ARR (most other drugs can stay if interpreted wisely; non-interfering bridge = verapamil slow-release + doxazosin/hydralazine), and (3) Perform bilateral Adrenal Vein Sampling (AVS) before unilateral adrenalectomy in surgical candidates >35 years because adrenal CT misclassifies ~35–40% due to non-functioning incidentalomas vs microadenomas!',
    trialEvidence:
      'Hundemer et al. cohort studies proved MRA-treated PA patients whose plasma renin REMAINS suppressed (<1 ng/mL/h) suffer 3× higher AF/CV/renal events than patients titrated high enough on MRA to UNSUPPRESS renin (or cured surgically)!',
    facets: [
      f4(
        'diag',
        'Antihypertensive Confounders on the Aldosterone-to-Renin Ratio (Beta-Blocker False-Positives vs ACEi/ARB/Diuretic/MRA Effects)',
        'evaluates morning seated ARR screening on current medications: Patient A takes atenolol (suppresses renin heavily → FALSE-POSITIVE high ARR with low-normal aldosterone!); Patient B takes spironolactone 50 mg + ramipril + furosemide (unsuppresses renin → FALSE-NEGATIVE low ARR!).',
        [
          ['Mandatory 4–6 week washout drug class', 'Mineralocorticoid receptor antagonists (spironolactone/eplerenone) & high-dose amiloride!', 'Ruin ARR & AVS lateralisation', 'Critical'],
          ['Classic FALSE-POSITIVE ARR culprits', 'Beta-blockers, central alpha-2 agonists (clonidine/methyldopa), NSAIDs, oral oestrogen (if DRC measured instead of PRA!)', 'Suppress renin >> aldosterone', 'High'],
        ],
        'What happens if plasma renin is ALREADY completely undetectable/suppressed WHILE a patient is taking high-dose ACEi/ARB + thiazide (WITHOUT spironolactone) alongside elevated aldosterone?',
        'Because ACEi/ARBs and thiazides normally RAISE renin, finding completely suppressed renin PLUS elevated aldosterone (>350–400 pmol/L) WHILE ON an ACEi/ARB/diuretic is an unequivocally POSITIVE screen for Primary Aldosteronism WITHOUT needing a risky drug washout! (Only wash out MRAs ≥4–6 weeks, bridging severe HTN safely with slow-release verapamil + doxazosin/hydralazine)',
        'Also always replete K+ ≥4.0 mmol/L BEFORE drawing ARR, because hypokalaemia suppresses aldosterone secretion directly!',
        'htn_diag',
        'ARR rules: wash out spironolactone/eplerenone/amiloride for ≥4–6 weeks (bridge with verapamil SR + doxazosin) and replete K+ first; beta-blockers/NSAIDs cause false-positive ARRs, whereas suppressed renin WHILE ON ACEi/ARB/diuretic strongly confirms PA!'
      ),
      f4(
        'mech',
        'Why Adrenal CT Alone Cannot Guide Unilateral Adrenalectomy Over Age 35 — Mandatory Adrenal Vein Sampling (AVS)',
        '54-year-old surgical candidate with biochemically confirmed Primary Aldosteronism (failed saline suppression test: post-2L-saline aldosterone 490 pmol/L) has an adrenal CT showing a clean 1.4 cm lipid-rich left adrenal nodule and a normal-appearing right adrenal gland; surgery offers immediate left laparoscopic adrenalectomy without Adrenal Vein Sampling.',
        [
          ['Discordance rate between CT & AVS >35–40y', '~38% discordance! (Left nodule may be a benign non-functioning incidentaloma while a 3 mm CT-invisible microadenoma or bilateral hyperplasia sits on the right!)', 'Removing wrong gland!', 'Critical'],
        ],
        'Why do Endocrine Society and ESH 2023 guidelines mandate bilateral Adrenal Vein Sampling (AVS) prior to surgery here (and what is the single young-patient exception where AVS may be bypassed)?',
        'Non-functioning adrenal cortical incidentalomas increase steeply after age 35–40 while aldosterone-producing microadenomas (<6 mm) are invisible on CT (~38% wrong surgery/failure rate from CT alone!); AVS may ONLY be bypassed in patients aged <35 years presenting with spontaneous hypokalaemia, marked aldosterone excess (>830 pmol/L), AND a clear solitary unilateral cortical adenoma (>1 cm) with a completely normal contralateral gland',
        'Verify successful right adrenal vein cannulation via the Selectivity Index (Adrenal Vein Cortisol ÷ IVC Cortisol ≥2 unstimulated or ≥3–5 post-ACTH cosyntropin), then Lateralisation Index (Cortisol-corrected Aldosterone dominant ÷ non-dominant ≥4 post-ACTH)!',
        'htn_mech',
        'Perform bilateral Adrenal Vein Sampling before surgery in PA >35 years (~38% CT discordance due to incidentalomas vs microadenomas); bypass AVS ONLY if age <35y + spontaneous hypokalaemia + florid PA + solitary unilateral adenoma.'
      ),
      f4(
        'guide',
        'Unmasking "Masked CKD" After Curing Primary Aldosteronism — Glomerular Hyperfiltration Reversal',
        'with unilateral aldosterone-producing adenoma and baseline pre-operative "normal" eGFR of 82 mL/min/1.73 m² (plus uACR 58 mg/mmol) undergoes curative left laparoscopic adrenalectomy; 1 month post-op BP is 122/76 mmHg off all drugs, uACR normalises to 4 mg/mmol, and eGFR stabilises at 56 mL/min/1.73 m².',
        [
          ['Pre-op eGFR vs Post-cure eGFR', '82 → 56 mL/min/1.73 m² (chronic aldosterone expansion had hyperfiltered surviving nephrons, masking underlying hypertensive nephrosclerosis!)', 'Expected benign haemodynamic drop!', 'High'],
        ],
        'Why does eGFR routinely fall by ~15–25 mL/min/1.73 m² immediately after surgical adrenalectomy OR adequate MRA initiation in Primary Aldosteronism?',
        'Chronic aldosterone excess expands plasma volume and induces glomerular hyperfiltration + albuminuria that artificially inflates pre-treatment eGFR ("masked CKD"); abolishing hyperfiltration unmasks true baseline nephron mass while HALVING long-term structural GFR loss and abolishing albuminuria!',
        'Reassure surgeons and patients (and titrate MRA in bilateral PA high enough to unsuppress plasma renin >1 ng/mL/h per Hundemer et al. to match surgical CV protection!).',
        'htn_guide',
        'Curing Primary Aldosteronism (adrenalectomy or renin-unsuppressing MRA) reverses aldosterone-driven glomerular hyperfiltration, causing an expected benign 15–25 mL/min eGFR drop ("unmasking CKD") while halting albuminuria and long-term fibrosis.'
      ),
      f4(
        'comp',
        'Glucocorticoid-Remediable Aldosteronism (Familial Hyperaldosteronism Type I — CYP11B1/CYP11B2 Chimeric Gene)',
        '17-year-old normokalaemic girl with severe hypertension (178/108 mmHg, suppressed renin, high aldosterone) has a mother and uncle who suffered fatal intracranial berry-aneurysm haemorrhagic strokes before age 40; starting hydrochlorothiazide precipitates sudden K+ 2.4 mmol/L.',
        [
          ['Genetic fusion', 'Unequal crossing-over fusing ACTH-regulated CYP11B1 promoter onto CYP11B2 aldosterone synthase coding sequence in zona fasciculata!', 'Elevated 18-oxocortisol / 18-hydroxycortisol', 'Critical'],
        ],
        'What specific genetic test, vascular screening, and targeted ultra-low-dose therapy govern Familial Hyperaldosteronism Type I (GRA)?',
        'Confirm CYP11B1/CYP11B2 chimeric gene via genetic PCR (putting aldosterone synthesis under PITUITARY ACTH control rather than angiotensin II!), perform brain MRA screening for intracranial aneurysms (all GRA patients!), and treat with the lowest physiological bedtime dose of long-acting glucocorticoid (dexamethasone 0.125–0.25 mg at night to suppress morning ACTH without Cushingoid toxicity) +/- eplerenone/amiloride',
        'Cerebral haemorrhage under age 40 + family history of early juvenile hypertension + severe thiazide-induced hypokalaemia = classic GRA (FH-I)!',
        'htn_comp',
        'Juvenile PA + family history of early haemorrhagic stroke (<40y) = Glucocorticoid-Remediable Aldosteronism (FH-I: ACTH-driven CYP11B1/CYP11B2 chimera); screen Circle of Willis MRA and treat with bedtime ultra-low-dose dexamethasone +/- eplerenone.'
      ),
    ],
  },
  {
    code: 'htn_06',
    bucketId: 'hypertension_renovascular',
    topic: 'Hypertension',
    syndromeTitle: 'Phaeochromocytoma & Sympathetic Paraganglioma (PPGL) — Plasma Free Metanephrines, Mandatory Alpha-BEFORE-Beta Blockade & Genetic Succinate Dehydrogenase (SDHB) / VHL / RET Syndromes',
    guidelineIds: ['esh_2023_htn', 'esc_bp_2024'],
    pathophysiology:
      'Chromaffin tumours continuously leak O-methylated catecholamine metabolites (normetanephrine/metanephrine via intratumoural COMT even between paroxysmal blood-pressure crises!), causing alpha-1 vasoconstrictive volume contraction + beta-1 tachycardia.',
    kdigoRec:
      'Screen with supine PLASMA FREE METANEPHRINES or 24-hour fractionated urinary metanephrines (>97–99% sensitivity — superior to episodic parent adrenaline/noradrenaline or obsolete VMA!).',
    euroUsRec:
      'ABSOLUTE PRE-OPERATIVE RULE: Initiate alpha-adrenergic blockade (phenoxybenzamine or selective doxazosin) PLUS high-sodium diet + generous fluid expansion for 7–14 days BEFORE ever adding a beta-blocker! Giving a beta-blocker first (especially non-selective propranolol/labetalol!) blocks vasodilatory skeletal-muscle beta-2 receptors, leaving alpha-1 vasoconstriction completely UNOPPOSED and precipitating lethal hypertensive crisis + acute pulmonary oedema!',
    trialEvidence:
      'Up to 35–40% of apparently sporadic PPGLs harbour germline mutations (highest across ALL human solid tumours — offer universal genetic testing!): SDHB (extra-adrenal sympathetic paraganglioma with >35–50% metastatic malignancy risk!), VHL (clear-cell RCC + retinal/cerebellar haemangioblastoma + exclusively NORADRENERGIC normetanephrine phaeo!), RET MEN2A/2B (medullary thyroid + PHPT + ADRENERGIC phaeo), NF1.',
    facets: [
      f4(
        'diag',
        'Catastrophic Hypertensive Crisis Triggered by Unopposed Alpha-1 Stimulation After Propranolol / Metoclopramide / Corticosteroids',
        '42-year-old with episodic pounding headaches, drenching pallor/diaphoresis, palpitations, orthostatic hypotension, and a 4.5 cm hypervascular adrenal mass (>30 Hounsfield units on non-contrast CT!) is prescribed oral propranolol 40 mg TDS for sinus tachycardia (118 bpm) BEFORE alpha-blockade (or given IV metoclopramide for nausea); 90 minutes later BP explodes to 265/150 mmHg with flash pulmonary oedema!',
        [
          ['Fatal error', 'Beta-blockade BEFORE alpha-blockade blocks vasodilatory beta-2 receptors → unopposed alpha-1 peripheral vasoconstriction!', 'Also triggered by D2-antagonist metoclopramide, glucagon, tramadol/SNRI, & steroids!', 'Critical'],
        ],
        'What immediate intravenous vasodilator rescues this crisis, and what is the mandatory 10–14 day pre-operative preparation sequence?',
        'Rescue acutely with intravenous phentolamine, sodium nitroprusside, or nicardipine; prepare pre-operatively with 10–14 days of alpha-blockade FIRST (doxazosin or phenoxybenzamine per PRESCRIPT trial) PLUS high-sodium diet (>5 g/d) and fluid volume expansion (reversing chronic catecholamine volume contraction to prevent post-resection vasoplegic shock!), adding beta-1 blockade ONLY AFTER orthostatic alpha-blockade is established',
        'Note: Labetalol has a 7:1 beta-to-alpha blockade ratio and CAN ALSO trigger paradoxical hypertensive crisis in phaeochromocytoma—never use labetalol as sole initial agent in PPGL!',
        'htn_diag',
        'In phaeochromocytoma/paraganglioma, NEVER start a beta-blocker (or labetalol/metoclopramide) before 7–14 days of alpha-blockade (doxazosin/phenoxybenzamine) + high-salt volume expansion (unopposed alpha-1 crisis!).'
      ),
      f4(
        'mech',
        'Diagnostic Superiority of Plasma Free Metanephrines & Tricyclic/SNRI/Levodopa False-Positive Confounders',
        'taking venlafaxine (SNRI) or amitriptyline (TCA) has mildly elevated plasma free normetanephrine (1.6× ULN, normal metanephrine) during resistant hypertension workup.',
        [
          ['Diagnostic cut-off rule', 'Elevation >3–4× upper reference limit is virtually 100% pathognomonic of PPGL; mild 1–2× borderline normetanephrine is commonly drug/stress artefact!', 'Clonidine suppression test resolves borderline!', 'High'],
        ],
        'Why do plasma free metanephrines have >98% sensitivity even when blood pressure is normal between spells, and what causes mild 1.5× normetanephrine false-positives?',
        'Chromaffin tumour cells express membrane-bound catechol-O-methyltransferase (COMT) that leaks free metanephrines CONTINUOUSLY and independently of episodic exocytotic catecholamine bursts; TCAs, SNRIs, phenoxybenzamine, sympathomimetics, and OSA inhibit neuronal norepinephrine reuptake causing mild (<2–3× ULN) normetanephrine elevations (distinguished by supine rest draw or clonidine suppression test)',
        'Always draw plasma free metanephrines after 20–30 minutes of SUPINE rest (seated draws increase false positives 2.5-fold!).',
        'htn_mech',
        'Supine plasma free metanephrines achieve >98% sensitivity via continuous intratumoural COMT leakage (>3–4× ULN = PPGL; mild 1.5–2× normetanephrine rise often reflects seated draw, TCAs/SNRIs, or OSA).'
      ),
      f4(
        'guide',
        'Universal Germline Genetic Testing in PPGL — Von Hippel-Lindau (VHL Renal Cancer Link) vs SDHB Metastatic Risk',
        '28-year-old presents with bilateral adrenal phaeochromocytomas secreting PURELY normetanephrine (normal metanephrine — VHL tumours lack PNMT!), multiple bilateral renal cysts with a 3.2 cm solid enhancing clear-cell renal cell carcinoma, and a retinal haemangioblastoma.',
        [
          ['VHL biochemical signature', 'Strictly NORADRENERGIC (normetanephrine ONLY; vs RET MEN2 which is adrenergic metanephrine-high!)', 'VHL HIF-2alpha stabilisation', 'Critical'],
          ['Targeted VHL RCC/haemangioblastoma oral drug', 'Belzutifan (oral HIF-2alpha inhibitor, LITESPARK-004 NEJM)!', 'Nephron-sparing', 'Normal'],
        ],
        'Which syndrome links bilateral noradrenergic phaeochromocytoma + multifocal clear-cell RCC + CNS/retinal haemangioblastomas, and how are VHL renal tumours managed surgically/medically?',
        'Von Hippel-Lindau disease (germline VHL tumour-suppressor loss stabilising HIF-2alpha; ALWAYS screen plasma metanephrines BEFORE taking a VHL patient to theatre for partial nephrectomy/neurosurgery so an undiagnosed phaeo doesn’t kill them under anaesthesia!), managing VHL clear-cell RCCs via active surveillance until 3.0 cm ("3 cm rule" nephron-sparing partial nephrectomy/ablation) or oral HIF-2alpha inhibitor BELZUTIFAN!',
        'Also remember SDHB germline mutations cause extra-adrenal sympathetic paragangliomas + SDH-deficient RCC + GIST with >35–50% metastatic malignancy risk (functional Ga-68 DOTATATE PET/CT superiority!).',
        'htn_guide',
        'VHL links strictly noradrenergic phaeochromocytoma + clear-cell RCC ("3 cm nephron-sparing rule" / belzutifan HIF-2alpha inhibitor) + CNS/retinal haemangioblastomas; always exclude phaeo BEFORE any VHL surgery! SDHB confers >35% metastatic paraganglioma risk.'
      ),
      f4(
        'comp',
        'Severe Post-Resection Hypotension & Rebound Insulin-Mediated Hypoglycaemia Immediately After Adrenalectomy for Phaeochromocytoma',
        '2 hours after curative laparoscopic resection of a 6 cm catecholamine-secreting phaeochromocytoma becomes drowsy, diaphoretic, BP 78/44 mmHg, and capillary blood glucose plunges to 1.7 mmol/L!',
        [
          ['Dual post-excision physiology', '(1) Abrupt loss of catecholamines + residual phenoxybenzamine vasoplegia + (2) Removal of alpha-2 pancreatic beta-cell tonic inhibition → sudden rebound hyperinsulinaemic hypoglycaemia!', 'Occurs in 15–25% post-op!', 'Critical'],
        ],
        'Why does severe hypoglycaemia strike within hours of clamping the adrenal vein during phaeochromocytoma excision?',
        'Circulating catecholamines chronically suppress pancreatic beta-cell insulin release via alpha-2-adrenergic receptors while driving hepatic glycogenolysis; clamping the tumour vein abruptly removes alpha-2 inhibition, unleashing a surge of endogenous INSULIN into glycogen-depleted stores — monitor blood glucose hourly for 24–48h post-op alongside volume/vasopressor support!',
        'Classic peri-operative ICU nephrology/endocrinology trap.',
        'htn_comp',
        'Clamping the adrenal vein in phaeochromocytoma abruptly removes alpha-2 inhibition of pancreatic beta cells, causing acute rebound hyperinsulinaemic hypoglycaemia alongside vasoplegic hypotension—check glucose hourly post-op!'
      ),
    ],
  },
  {
    code: 'htn_07',
    bucketId: 'hypertension_renovascular',
    topic: 'Hypertension',
    syndromeTitle: 'Hypertensive Emergencies & Malignant Hypertension — Thrombotic Microangiopathy (MHT-TMA vs TTP vs Complement aHUS), Controlled MAP Reduction (20–25%) & Specific Contraindicated Scenarios',
    guidelineIds: ['esc_bp_2024', 'esh_2023_htn'],
    pathophysiology:
      'Hypertensive EMERGENCY requires severe BP elevation (typically >180/110–120 mmHg) PLUS ACUTE hypertension-mediated target-organ damage (grade III/IV flame-haemorrhage/papilloedema malignant retinopathy, encephalopathy/PRES, aortic dissection, acute cardiogenic pulmonary oedema, eclampsia, or malignant nephrosclerosis TMA); severe asymptomatic BP without acute organ injury ("hypertensive urgency") NEVER requires IV agents or rapid ED lowering!',
    kdigoRec:
      'In malignant hypertension with microangiopathic haemolysis + thrombocytopenia + oliguric AKI: ALWAYS send emergency ADAMTS13 activity (<10% = TTP) AND note that up to 35–50% of young patients presenting with "malignant hypertension + severe renal TMA" actually harbour underlying genetic COMPLEMENT-MEDIATED aHUS (CFH/CFI/C3) failing to recover renal function despite BP control alone (Cavero / Timmermans cohorts)!',
    euroUsRec:
      'ESC 2024 / ESH 2023 acute intravenous BP rate-of-lowering targets: (1) Malignant HTN / Hypertensive Encephalopathy: reduce MAP by 20–25% over the first 1–2 hours (using IV labetalol or nicardipine — NEVER >25–30% drop, which crosses shifted rightward cerebral/renal autoregulation causing watershed stroke and cortical necrosis!); (2) Acute Aortic Dissection: IMMEDIATE <5–10 min drop to SBP <120 mmHg AND HR <60 bpm (IV esmolol/labetalol FIRST before vasodilator!); (3) Acute Cardiogenic Pulmonary Oedema: immediate SBP <140 mmHg (IV nitroglycerin/nitroprusside + loop diuretic — NO beta-blocker!).',
    trialEvidence:
      'INTERACT2 / ATACH-2 in acute intracerebral haemorrhage support smooth SBP lowering toward ~140 mmHg avoiding wide >60 mmHg crashes into acute kidney injury (ATACH-2 targeting 110–139 doubled renal adverse events without neurological benefit!).',
    facets: [
      f4(
        'diag',
        'Malignant Hypertension Thrombotic Microangiopathy vs TTP vs Masked Genetic Complement aHUS',
        '33-year-old presents with blurred vision, bilateral retinal flame haemorrhages + optic disc swelling (Keith-Wagener-Barker Grade IV), BP 238/142 mmHg, platelets 68 ×10⁹/L, Hb 84 g/L, 2% schistocytes, LDH 780 U/L, creatinine 520 µmol/L, and ADAMTS13 activity 64%.',
        [
          ['Platelets & ADAMTS13', 'Platelets 68 ×10⁹/L (rarely <30 in MHT, vs <20 in TTP!) & ADAMTS13 64% (>10% excludes TTP!)', 'Excludes TTP; avoids futile PLEX!', 'Critical'],
          ['Crucial follow-up trap if AKI fails to improve after 5–7d of BP control', '~35–50% of young "malignant HTN TMA" patients progressing to ESKD actually have underlying genetic Complement-Mediated aHUS (CFH/C3/CFI) where hypertension was the RESULT/trigger, rescued by Eculizumab!', 'Screen complement if non-recovering!', 'Critical'],
        ],
        'How is this patient managed in the first 2 hours, why is plasmapheresis unnecessary at ADAMTS13 64%, and when should complement aHUS be suspected?',
        'Lower MAP smoothly by 20–25% over 1–2 hours with continuous IV nicardipine or IV labetalol (plus start oral ACEi/CCB cautiously once volume-replete — MHT is intensely renin-driven & natriuresis-volume-depleted, so AVOID loop diuretics unless pulmonary oedema exists!); ADAMTS13 >10% excludes TTP, and if haemolysis/AKI fail to improve within 3–7 days of strict BP control (or family history/normal retinal fundi exist!), evaluate urgently for genetic Complement aHUS and anti-C5 eculizumab!',
        'Also note: pressure-natriuresis makes pure malignant hypertension patients INTRAVASCULARLY HYPOVOLAEMIC—giving IV furosemide triggers renin-angiotensin shock and anuria!',
        'htn_diag',
        'Malignant HTN + TMA (Grade III/IV retinopathy, ADAMTS13 >10%, platelets typically >30–50): lower MAP 20–25% in 1–2h with IV nicardipine/labetalol (avoid diuretics—patients are pressure-natriuresis hypovolaemic!), and suspect underlying Complement aHUS (eculizumab) if TMA/AKI fails to improve despite BP control.'
      ),
      f4(
        'mech',
        'Right-Shifted Cerebral & Renal Autoregulation Curve — Why Sublingual Nifedipine or >30% Rapid BP Drop Causes Blindness, Stroke & AKI',
        'with chronic severe hypertension presents with headache and BP 224/132 mmHg; an outdated clinic administers fast-acting sublingual/oral capsule nifedipine (or bolus IV hydralazine), crashing BP to 112/64 mmHg in 25 minutes and precipitating acute bilateral watershed hemiparesis, ischaemic optic neuropathy blindness, and oliguric AKI.',
        [
          ['Normal vs Chronic HTN Cerebral Autoregulation plateau', 'Shifts rightward from MAP 60–150 mmHg → MAP 110–180+ mmHg via medial vascular hypertrophy!', 'Dropping MAP <110 causes cerebral/optic hypoperfusion!', 'Critical'],
        ],
        'Why does dropping blood pressure to a "normal" 112/64 mmHg cause cerebral and optic nerve infarction in chronic severe hypertension?',
        'Chronic vascular remodelling shifts the lower limit of cerebral, optic-head, and renal autoregulation sharply RIGHTWARD (from MAP ~60 mmHg up to MAP ~110–120 mmHg); dropping MAP by >25–30% pushes perfusion below the shifted lower autoregulatory knee into acute watershed infarction — sublingual/immediate-release nifedipine and unpredictable IV hydralazine boluses are strictly CONTRAINDICATED!',
        'And in asymptomatic "hypertensive urgency" (BP 205/115 mmHg with ZERO acute organ damage), ESC 2024 recommends outpatient oral medication reinstatement/intensification over days-to-weeks—zero ED IV therapy!',
        'htn_mech',
        'Chronic HTN shifts cerebral/renal autoregulation rightward: never drop MAP >20–25% initially in malignant HTN/encephalopathy, never use immediate-release nifedipine, and treat asymptomatic severe HTN ("urgency") purely with gradual oral therapy.'
      ),
      f4(
        'guide',
        'Acute Stanford Type A/B Aortic Dissection vs Acute Ischaemic Stroke Permissive Hypertension Rules (ESC 2024)',
        'contrasts two emergency room patients with BP 206/114 mmHg: Patient 1 has tearing interscapular pain and CT-proven acute aortic dissection (creatinine 190 µmol/L); Patient 2 has right middle cerebral artery acute ischaemic stroke NOT receiving thrombolysis/thrombectomy.',
        [
          ['Patient 1 (Aortic Dissection)', 'FASTEST target in medicine: HR <60 bpm FIRST (IV esmolol/labetalol to cut dP/dt shear!) THEN SBP 100–120 mmHg within 5–10 minutes!', 'Immediate!', 'Critical'],
          ['Patient 2 (Acute Ischaemic Stroke, non-tPA)', 'PERMISSIVE HYPERTENSION! Do NOT lower BP acutely unless ≥220/120 mmHg (and then lower by only 15% over 24h; if receiving IV tPA, keep <185/110)!', 'Penumbra perfusion!', 'Critical'],
        ],
        'Why must IV beta-blockade precede arterial vasodilators (nitroprusside/nicardipine) in acute aortic dissection, while acute non-thrombolysed ischaemic stroke leaves BP 206/114 mmHg UNTREATED?',
        'In aortic dissection, giving a pure vasodilator first triggers reflex sympathetic tachycardia increasing left-ventricular ejection velocity (dP/dt shear force) and propagating the intimal tear — always establish IV beta-blockade (HR <60) FIRST to reach SBP <120 mmHg in minutes; conversely, ischaemic stroke penumbra lacks autoregulation and depends linearly on systemic perfusion (permissive HTN up to 220/120 unless tPA <185/110 or concurrent dissection/pulmonary oedema)',
        'High-yield acute-care contrast: Aortic Dissection = immediate HR <60 + SBP <120; Ischaemic Stroke = permissive HTN up to 220/120!',
        'htn_guide',
        'Acute Aortic Dissection requires immediate IV beta-blockade FIRST (HR <60 bpm to reduce dP/dt shear) + vasodilator to SBP <120 mmHg in minutes; non-tPA Acute Ischaemic Stroke requires permissive hypertension up to 220/120 mmHg.'
      ),
      f4(
        'comp',
        'Sodium Nitroprusside Cyanide & Thiocyanate Toxicity in Renal vs Hepatic Impairment',
        'post-cardiac/vascular ICU patient with CKD G4 (eGFR 18 mL/min/1.73 m²) receives a high-dose (>3–5 µg/kg/min) prolonged (>48h) sodium nitroprusside infusion and develops unexplained confusion, hyperreflexia/seizures, tachyphylaxis to nitroprusside, bright-red venous blood (high central venous SvO2 88% — histotoxic hypoxia!), and severe lactic acidosis.',
        [
          ['Nitroprusside structure', 'Each molecule contains FIVE cyanide (CN-) groups! Hepatic rhodanese + thiosulfate converts CN- into renally excreted THIOCYANATE!', 'Dual organ toxicity', 'Critical'],
        ],
        'How do cyanide toxicity (acute/hepatic/thiosulfate depletion) and thiocyanate toxicity (renal failure accumulation!) arise from prolonged sodium nitroprusside, and how are they treated?',
        'Nitroprusside releases 5 CN- ions per molecule (blocking mitochondrial cytochrome c oxidase → high SvO2 + severe lactic acidosis if infusion >2–4 µg/kg/min exhausts hepatic thiosulfate; rescued by hydroxocobalamin + sodium thiosulfate!), while hepatic rhodanese converts CN- into THIOCYANATE which accumulates in CKD/AKI causing delirium, psychosis, hypothyroidism, and seizures (cleared rapidly by haemodialysis!) — prefer clevidipine/nicardipine/labetalol over prolonged nitroprusside in CKD!',
        'High central venous O2 saturation (>85%) + rising lactate on nitroprusside = inability of poisoned mitochondria to extract oxygen (cyanide toxicity)!',
        'htn_comp',
        'Prolonged/high-dose sodium nitroprusside releases 5 CN- groups per molecule causing mitochondrial cyanide lactic acidosis (high venous SvO2 >85%; treat with hydroxocobalamin + thiosulfate) and renally accumulated thiocyanate neurotoxicity in CKD (prefer nicardipine/labetalol).'
      ),
    ],
  },
  {
    code: 'htn_08',
    bucketId: 'hypertension_renovascular',
    topic: 'Hypertension',
    syndromeTitle: 'Onco-Hypertension & Drug-Induced Secondary Hypertension — VEGF Signalling Pathway Inhibitors (Bevacizumab, Tivozanib, Lenvatinib — Endothelin/NO TMA), Calcineurin Inhibitors, EPO & Sympathomimetics/Cocaine',
    guidelineIds: ['esc_bp_2024', 'esh_2023_htn', 'kdigo_bp_2021'],
    pathophysiology:
      'VEGF inhibitors (anti-VEGF mAb bevacizumab, VEGF-trap aflibercept, oral VEGFR TKIs sunitinib/axitinib/lenvatinib/cabozantinib) develop new/worsening hypertension in 30–80% WITHIN DAYS via loss of endothelial eNOS nitric oxide/prostacyclin, microvascular capillary rarefaction, endothelin-1 surge, AND glomerular endothelial swelling/podocyte slit-diaphragm TMA!',
    kdigoRec:
      'Do NOT prematurely permanently discontinue life-prolonging oncology VEGF therapy for manageable hypertension (which actually serves as an on-target pharmacodynamic biomarker of tumour survival response!): treat aggressively with FIRST-LINE dihydropyridine CCBs (amlodipine/felodipine — NEVER CYP3A4-inhibiting diltiazem/verapamil with oral TKIs!) + ACEi/ARB!',
    euroUsRec:
      'ESC Cardio-Oncology & ESH 2023 rules: hold VEGF therapy temporarily if BP ≥180/110 mmHg, nephrotic proteinuria >2–3 g/day, or biopsy/systemic Thrombotic Microangiopathy develops; in acute COCAINE/amphetamine hypertensive crisis, use benzodiazepines + phentolamine/nitrates/CCBs (strictly avoiding isolated beta-blockers!).',
    trialEvidence:
      'Eremina et al. (NEJM) proved podocyte-derived VEGF is indispensable to maintain fenestrated glomerular endothelium—anti-VEGF therapy produces renal-limited glomerular endotheliosis / TMA identical to pre-eclampsia!',
    facets: [
      f4(
        'diag',
        'VEGF-Inhibitor Hypertension + Proteinuria / Renal-Limited TMA (Eremina NEJM) & Diltiazem/Verapamil CYP3A4 Trap',
        '61-year-old with metastatic renal cell carcinoma starts oral lenvatinib (or sunitinib/axitinib) and within 10 days home BP jumps from 124/76 to 172/104 mmHg with new uPCR 185 mg/mmol; a junior doctor suggests starting diltiazem 240 mg daily.',
        [
          ['Mechanism of VEGF-TKI HTN', 'Endothelial eNOS nitric-oxide suppression + Endothelin-1 surge + capillary rarefaction ("on-target" efficacy biomarker!)', 'Manage medically; keep TKI going if <180/110 & no TMA!', 'High'],
          ['CYP3A4 drug interaction trap', 'Non-dihydropyridine CCBs (diltiazem & verapamil) inhibit CYP3A4, dangerously spiking oral TKI plasma toxicity!', 'Use Amlodipine + ACEi/ARB!', 'Critical'],
        ],
        'Which antihypertensive combination is first-line for oral VEGFR-TKI hypertension, why must diltiazem/verapamil be avoided, and when MUST the VEGF agent be stopped?',
        'Start dihydropyridine CCB (amlodipine/nifedipine) PLUS ACE inhibitor or ARB (lowering both BP and intraglomerular proteinuria!) while strictly avoiding CYP3A4-inhibiting diltiazem/verapamil; permanently discontinue VEGF blockade if Thrombotic Microangiopathy (TMA), PRES, or refractory nephrotic syndrome develops!',
        'Remember Eremina NEJM: anti-VEGF kidney biopsy shows bloodless swollen "glomerular endotheliosis" + GBM double-contour TMA identical to pre-eclampsia (where placental sFlt-1 is an endogenous soluble VEGF trap!).',
        'htn_diag',
        'Treat VEGFR-TKI hypertension with amlodipine + ACEi/ARB (NEVER CYP3A4-inhibiting diltiazem/verapamil!), continuing cancer therapy unless BP ≥180/110, nephrotic proteinuria >3 g/d, PRES, or Thrombotic Microangiopathy develops.'
      ),
      f4(
        'mech',
        'Intravitreal Anti-VEGF Injections (Ranibizumab / Aflibercept / Bevacizumab) Systemic Absorption Triggering Relapse or TMA in Diabetic/Transplant Kidneys',
        'with diabetic CKD G4 (or kidney allograft) receiving monthly bilateral INTRAVITREAL bevacizumab/aflibercept injections for macular oedema develops abrupt worsening hypertension (178/102 mmHg), doubling of proteinuria (to 6 g/d), and biopsy-proven glomerular TMA.',
        [
          ['Systemic absorption of intravitreal anti-VEGF', 'Demonstrable systemic plasma VEGF suppression lasting 2–4 weeks post-ocular injection (highest with bevacizumab & aflibercept, lowest with Fab ranibizumab)!', 'Under-recognised culprit!', 'High'],
        ],
        'Can "local" intravitreal anti-VEGF eye injections cause systemic hypertension and glomerular thrombotic microangiopathy?',
        'YES — intravitreal bevacizumab and aflibercept cross the blood-retinal barrier via FcRn receptors, suppressing systemic plasma free VEGF for weeks and precipitating severe worsening hypertension, proteinuria surge, MCD/MN relapse, or allograft/native TMA in vulnerable CKD patients (coordinate with ophthalmology for dexamethasone implants, laser, or shorter-half-life Fc-free options!)',
        'High-yield modern nephrology consultation pearl (Hanna et al., JASN/KI).',
        'htn_mech',
        'Intravitreal anti-VEGF injections (especially Fc-containing bevacizumab and aflibercept) enter systemic circulation via FcRn, suppressing plasma VEGF and triggering severe hypertension, heavy proteinuria, or glomerular TMA in CKD/transplant patients.'
      ),
      f4(
        'guide',
        'Abiraterone Acetate Without Prednisolone — CYP17A1 Blockade Mineralocorticoid Hypertension + Severe Hypokalaemia',
        '73-year-old with metastatic castration-resistant prostate cancer taking oral abiraterone stops his co-prescribed low-dose prednisolone 5 mg BD because he fears "steroid side effects", and presents 3 weeks later with peripheral oedema, BP 188/106 mmHg, serum K+ 2.3 mmol/L, HCO3- 34 mmol/L, suppressed renin, and suppressed aldosterone.',
        [
          ['Steroidogenic block of Abiraterone', 'Irreversibly inhibits CYP17A1 (17-alpha-hydroxylase & 17,20-lyase) → cortisol & androgens drop → pituitary ACTH skyrockets → drives massive upstream 11-DEOXYCORTICOSTERONE (DOC) & corticosterone!', 'Potent mineralocorticoids!', 'Critical'],
        ],
        'Why MUST low-dose prednisolone (or eplerenone, NOT spironolactone!) accompany abiraterone, and why is spironolactone paradoxically harmful in prostate cancer?',
        'Without exogenous prednisolone feedback to suppress pituitary ACTH, CYP17A1 blockade shunts adrenal precursors into massive mineralocorticoid 11-deoxycorticosterone (DOC); reinstate prednisolone 5 mg + KCl, and if an MRA is needed use selective EPLERENONE (NEVER spironolactone in prostate cancer, because spironolactone promiscuously acts as an AGONIST at mutant prostate-cancer androgen receptors driving PSA progression!)',
        'Brilliant onco-nephrology gem: Eplerenone (selective MR) is safe in abiraterone prostate cancer, whereas Spironolactone stimulates mutant androgen receptors!',
        'htn_guide',
        'Abiraterone (CYP17A1 inhibitor) given without co-prescribed prednisolone unleashes ACTH-driven 11-deoxycorticosterone (DOC) mineralocorticoid hypertension + severe hypokalaemia; reinstate prednisolone and use selective eplerenone (NEVER spironolactone, which agonises prostate androgen receptors!).'
      ),
      f4(
        'comp',
        'Acute Cocaine / Amphetamine Sympathomimetic Hypertensive Crisis — Benzodiazepines + Phentolamine/Nitrates vs Unopposed Alpha Error',
        '28-year-old presents agitated, diaphoretic, dilated pupils, chest tightness, HR 132 bpm, and BP 226/130 mmHg 45 minutes after intranasal cocaine.',
        [
          ['First-line acute drug class', 'Intravenous Benzodiazepines (lorazepam/diazepam blunt central sympathetic outflow!) + IV GTN/phentolamine/nicardipine', 'Avoid pure beta-blockers!', 'Critical'],
        ],
        'What is the first-line emergency therapy for cocaine-induced hypertensive crisis and coronary vasospasm, and which class is avoided?',
        'Administer intravenous BENZODIAZEPINES first-line (reducing central sympathomimetic drive, tachycardia, hypertension, and seizure risk simultaneously) plus sublingual/IV nitrates, phentolamine, or dihydropyridine CCBs for refractory hypertension/coronary spasm — strictly avoiding pure beta-blockers (propranolol/metoprolol), which worsen alpha-1 coronary vasospasm and hypertension',
        'Benzodiazepines + nitrates/CCBs/phentolamine safely reverse both CNS agitation and coronary alpha-1 vasoconstriction.',
        'htn_comp',
        'Treat acute cocaine/amphetamine hypertensive crisis first-line with IV benzodiazepines + nitrates/CCBs/phentolamine, strictly avoiding pure beta-blockers (unopposed alpha-1 coronary spasm).'
      ),
    ],
  },
  {
    code: 'htn_09',
    bucketId: 'hypertension_renovascular',
    topic: 'Hypertension',
    syndromeTitle: 'Scleroderma Renal Crisis (SRC — Anti-RNA Polymerase III) — Prophylactic Steroid Danger, Mandatory Full-Dose Captopril/ACEi Continuation DESPITE Rising Creatinine & Dialysis Recovery Potential',
    guidelineIds: ['kdigo_bp_2021', 'esc_bp_2024'],
    pathophysiology:
      'Diffuse cutaneous systemic sclerosis with anti-RNA polymerase III antibodies (and recent high-dose prednisolone >15 mg/day!) triggers arcuate/interlobular arterial concentric intimal mucoid oedema ("onion-skin" myointimal proliferation), hyperreninaemic vasospasm, MAHA TMA, and oliguric AKI.',
    kdigoRec:
      'NEVER withhold or stop ACE inhibitors when serum creatinine rises during acute Scleroderma Renal Crisis! Before ACE inhibitors (captopril), 1-year SRC mortality exceeded 85%; immediate rapid upward titration of short-acting oral CAPTOPRIL (or enalapril) cut 1-year mortality below 15–20%!',
    euroUsRec:
      'TWO CRITICAL SRC RULES: (1) Avoid >15 mg/day prednisolone in early diffuse systemic sclerosis (triples SRC risk!), AND do NOT use prophylactic ACE inhibitors before SRC occurs (prophylactic ACEi is associated with worse/masked normotensive SRC outcomes!); (2) Delay permanent kidney transplant listing for 18–24 months after SRC dialysis start because ~25–40% of ACEi-treated SRC patients RECOVER native renal function off dialysis up to 18–24 months later!',
    trialEvidence:
      'Steen & Penn cohort series established anti-RNA polymerase III positivity, tendon friction rubs, rapid diffuse skin thickening, and prednisolone >15 mg/d as cardinal SRC predictors, and documented late 18-month native renal recovery on continued ACE inhibition.',
    facets: [
      f4(
        'diag',
        'Acute Scleroderma Renal Crisis Precipitated by High-Dose Prednisolone in Anti-RNA Polymerase III Diffuse SSc',
        '44-year-old woman with early rapidly progressive diffuse cutaneous systemic sclerosis, palpable tendon friction rubs, and positive anti-RNA polymerase III antibodies was started 2 weeks ago on prednisolone 40 mg daily for arthralgia; she now presents with headache, blurred vision, BP 196/118 mmHg (baseline 105/65!), platelets 82 ×10⁹/L, schistocytes, bland/mildly proteinuric urine, and creatinine jumping from 68 to 310 µmol/L.',
        [
          ['Serological & iatrogenic triggers', 'Anti-RNA Polymerase III antibody + High-dose Glucocorticoids (>15 mg/day prednisolone)!', 'Onion-skin mucoid intimal hyperplasia', 'Critical'],
        ],
        'What is the immediate life-saving first-line drug, and what MUST you do if serum creatinine rises further from 310 to 460 µmol/L over the next 48 hours?',
        'Initiate immediate oral short-acting ACE INHIBITOR (captopril titrated every 6–8 hours to normalise BP to baseline ~120/70 within 24–72h, adding amlodipine if needed) AND CONTINUE the ACE inhibitor at full BP-controlling dose EVEN IF creatinine continues to rise or dialysis becomes necessary! (Stopping the ACEi in SRC is fatal!)',
        'The #1 exam exception in all of nephrology where an ACE inhibitor is STARTED and CONTINUED straight through acute oligo-anuric AKI and dialysis!',
        'htn_diag',
        'Scleroderma Renal Crisis (anti-RNA polymerase III + prednisolone >15 mg/d trigger): start immediate rapidly titrated CAPTOPRIL/ACEi and NEVER stop the ACEi even if creatinine rises or dialysis starts!'
      ),
      f4(
        'mech',
        'Normotensive Scleroderma Renal Crisis (~10% Subset) & Why Prophylactic Pre-Crisis ACE Inhibitors Are Harmfully Contraindicated',
        'with early diffuse anti-RNA polymerase III systemic sclerosis and chronic baseline BP 94/58 mmHg presents with new BP 132/84 mmHg ("normal" on paper, but +38/+26 mmHg above baseline!), MAHA schistocytes, thrombocytopenia, pericardial effusion, and AKI (Cr 275 µmol/L); separately, a rheumatologist asks whether all newly diagnosed anti-RNA-pol-III patients should receive prophylactic ramipril while normotensive to prevent SRC.',
        [
          ['Normotensive SRC (~10%)', 'Relative BP rise from 90/55 → 132/84 mmHg + TMA + AKI (often post-steroids/myocarditis — carries WORSE prognosis due to delayed recognition!)', 'Still requires cautious low-dose captopril!', 'Critical'],
          ['Prophylactic ACEi before SRC', 'CONTRAINDICATED! Observational registries (Hudson/Penn) show prophylactic pre-SRC ACEi does NOT prevent SRC and increases dialysis/mortality by masking initial hypertension ("normotensive SRC")!', 'Monitor home BP daily instead!', 'Critical'],
        ],
        'What are the correct answers regarding "normotensive SRC" AND prophylactic ACEi use before SRC?',
        '(1) ~10% of SRC is clinically "normotensive" (<140/90 mmHg, representing a sharp relative rise over low baseline BP or concurrent scleroderma myocarditis) and still requires cautious captopril titration; (2) NEVER prescribe prophylactic ACE inhibitors solely to prevent SRC in normotensive systemic sclerosis (it fails to prevent SRC and masks early hypertensive warning signs — instruct patients in daily home BP self-monitoring instead!)',
        'Crucial modern rheumatology-nephrology consensus: NO prophylactic ACEi before SRC; YES mandatory lifelong ACEi the instant SRC begins!',
        'htn_mech',
        'Never prescribe prophylactic ACEi to prevent Scleroderma Renal Crisis (masks warning BP rise without preventing SRC; use daily home BP monitoring instead), and recognise ~10% "normotensive" relative-BP-surge SRC.'
      ),
      f4(
        'guide',
        'Late Native Renal Recovery on Dialysis After Scleroderma Renal Crisis — Deferring Kidney Transplant Listing for 18–24 Months',
        'requires maintenance haemodialysis after severe Scleroderma Renal Crisis while continuing low-dose oral ramipril/captopril for BP control; at Month 4 on HD, the patient asks to proceed immediately with living-related kidney donation from a sibling.',
        [
          ['Native renal recovery window on ACEi + HD', '30–40% of SRC dialysis patients recover independent native kidney function, occurring up to 18–24 months after SRC onset!', 'Defer living transplant!', 'High'],
        ],
        'Why do transplant guidelines recommend waiting ~12–24 months on dialysis (while continuing an ACE inhibitor!) before performing kidney transplantation after Scleroderma Renal Crisis?',
        'Unlike ANCA or diabetic ESKD, intense vasospastic/mucoid intimal SRC lesions slowly remodel on continued ACE inhibition, allowing ~30–40% of dialysis-dependent SRC patients to come OFF dialysis up to 18–24 months post-crisis — premature living-donor transplantation sacrifices a donor organ unnecessarily!',
        'Continue ACE inhibition right through maintenance dialysis after SRC to maximise late native renal recovery.',
        'htn_guide',
        'Continue ACEi while on dialysis after Scleroderma Renal Crisis and defer kidney transplantation for ~18–24 months, as 30–40% achieve late native renal recovery off dialysis.'
      ),
      f4(
        'comp',
        'Distinguishing ANCA-Associated Crescentic GN in Systemic Sclerosis from True Scleroderma Renal Crisis',
        '58-year-old with long-standing (>8 years) LIMITED cutaneous systemic sclerosis (anti-centromere positive, no tendon rubs, no steroids) presents with subacute AKI (creatinine 340 µmol/L), NORMAL blood pressure (118/72 mmHg), normal platelets, NO schistocytes, active telescopic urinary sediment with dysmorphic RBC CASTS, uPCR 280 mg/mmol, and high-titre MPO-ANCA (>100 IU/mL)!',
        [
          ['Key anti-SRC features', 'Late limited SSc + normotension + NO MAHA/TMA + active dysmorphic RBC casts + high MPO-ANCA!', 'Pauci-immune crescentic GN!', 'Critical'],
        ],
        'Why would avoiding corticosteroids ("for fear of SRC") and giving captopril alone be a disaster in this patient?',
        'This is overlap MPO-ANCA Pauci-Immune Crescentic Glomerulonephritis (characterised by late limited SSc, normotension, dysmorphic RBC casts, absent MAHA, and positive MPO-ANCA — NOT Scleroderma Renal Crisis!) — perform urgent kidney biopsy and treat with standard ANCA induction (rituximab/cyclophosphamide + avacopan/steroid-minimised regimen)!',
        'Giving high-dose steroids to true SRC is disastrous, whereas withholding immunosuppression from MPO-ANCA overlap GN in limited scleroderma causes irreversible ESKD!',
        'htn_comp',
        'Normotensive AKI in long-standing limited SSc with dysmorphic RBC casts, absent schistocytes, and positive MPO-ANCA is overlap ANCA Crescentic GN (treat with rituximab/avacopan)—NOT Scleroderma Renal Crisis!'
      ),
    ],
  },
  {
    code: 'htn_10',
    bucketId: 'hypertension_renovascular',
    topic: 'Hypertension',
    syndromeTitle: 'Aortic Coarctation, Obstructive Sleep Apnoea, Thyroid/Acromegaly/Hyperparathyroidism Endocrine Hypertension & Monogenic Low-Renin Syndromes (11β-OH / 17α-OH Congenital Adrenal Hyperplasia)',
    guidelineIds: ['esh_2023_htn', 'esc_bp_2024'],
    pathophysiology:
      'Always palpate simultaneous radial-femoral pulses and measure 4-limb BP in young hypertensives (Coarctation of the Aorta); screen congenital adrenal hyperplasia enzyme blocks causing hypertension (11-beta-hydroxylase CYP11B1 = virilised + HTN + low K+; 17-alpha-hydroxylase CYP17A1 = sexual infantilism/primary amenorrhoea + HTN + low K+!).',
    kdigoRec:
      'Perform systematic secondary hypertension phenotyping in onset <30–40 years, Grade 3 hypertension, resistant hypertension, or endocrine/syndromic stigmata.',
    euroUsRec:
      'ESH 2023 notes CPAP therapy in Obstructive Sleep Apnoea reduces 24-hour ambulatory BP by a modest ~2–4 mmHg overall (larger ~5–7 mmHg nocturnal drop in severe sleepy resistant-HTN OSA!), so antihypertensive pharmacotherapy (especially spironolactone, which reduces parapharyngeal airway fluid oedema!) must ALWAYS continue alongside CPAP.',
    trialEvidence:
      'Turnerian bicuspid aortic valve + coarctation cohorts demonstrate persistent adult hypertension occurs in ~30–50% EVEN AFTER successful childhood surgical coarctation repair due to baroreceptor/aortic stiffness—requiring lifelong ABPM surveillance!',
    facets: [
      f4(
        'diag',
        'Coarctation of the Aorta — Radio-Femoral Delay, Rib Notching & catastrophic AKI on ACEi/ARB Before Repair!',
        '21-year-old athlete presents with headaches, cold legs/claudication on running, right-arm BP 178/102 mmHg, ankle systolic BP 98 mmHg, radio-femoral pulse delay, interscapular continuous collateral murmur, inferior rib notching (ribs 3–8) on CXR, and bicuspid aortic valve; starting an ACE inhibitor acutely drops urine output and doubles serum creatinine!',
        [
          ['Renal haemodynamic mimic', 'Juxtaductal aortic coarctation creates BILATERAL Goldblatt underperfusion of BOTH kidneys distal to the stenosis!', 'ACEi collapses bilateral efferent tone!', 'Critical'],
        ],
        'Why does an ACE inhibitor precipitate acute oliguric renal failure in unrepaired aortic coarctation, and what is definitive therapy?',
        'Both kidneys sit downstream of the thoracic aortic stenosis (physiologically identical to severe bilateral renal artery stenosis dependent on angiotensin II efferent tone!); avoid ACEi/ARB pre-repair (use beta-blocker/CCB bridge) and proceed to endovascular covered stenting (preferred in adults!) or surgical repair, continuing lifelong ABPM afterward for late recoarctation or berry aneurysms',
        'Never forget: Thoracic Coarctation = Bilateral Renovascular Physiology!',
        'htn_diag',
        'Arm >> leg BP + radio-femoral delay + inferior rib notching (ribs 3–8) = Aortic Coarctation: avoid pre-repair ACEi/ARB (triggers bilateral Goldblatt AKI!) and treat adults with endovascular covered stenting + Circle of Willis aneurysm check.'
      ),
      f4(
        'mech',
        'Hypertensive Congenital Adrenal Hyperplasia — 17-Alpha-Hydroxylase (CYP17A1) vs 11-Beta-Hydroxylase (CYP11B1)',
        '18-year-old phenotypic female presents for failed puberty (absent breasts, primary amenorrhoea, absent axillary/pubic hair; karyotype 46,XY or 46,XX!), BP 174/106 mmHg, serum K+ 2.5 mmol/L, metabolic alkalosis, suppressed renin, suppressed aldosterone, low cortisol/sex steroids, high ACTH, and sky-high 11-deoxycorticosterone (DOC).',
        [
          ['17-alpha-hydroxylase (CYP17A1)', 'Blocks BOTH cortisol AND all sex-steroid synthesis → Primary amenorrhoea / absent secondary sexual hair / 46,XY undervirilisation + DOC Hypertension + Hypokalaemia!', 'Compare 11-beta-OH = VIRILISED + HTN!', 'Critical'],
        ],
        'How do the two hypertensive forms of Congenital Adrenal Hyperplasia (17-alpha-hydroxylase vs 11-beta-hydroxylase) contrast with classic salt-wasting 21-hydroxylase deficiency?',
        'Classic 21-hydroxylase (CYP21A2, 90% of CAH) causes HYPOTENSION + HYPERKALAEMIA + virilisation; 11-beta-hydroxylase (CYP11B1) causes DOC HYPERTENSION + HYPOKALAEMIA + VIRILISATION; 17-alpha-hydroxylase (CYP17A1) causes DOC HYPERTENSION + HYPOKALAEMIA + ABSENT PUBERTY / SEXUAL INFANTILISM — treat CYP17A1/CYP11B1 with physiological glucocorticoid (suppressing ACTH-driven DOC) + eplerenone/spironolactone + appropriate sex-hormone replacement',
        'Notice that hereditary CYP17A1 deficiency is the exact congenital genetic twin of drug-induced Abiraterone mineralocorticoid toxicity!',
        'htn_mech',
        'Hypertensive hypokalaemic CAH subtypes: 11-beta-hydroxylase (CYP11B1) = virilisation + HTN + low K+; 17-alpha-hydroxylase (CYP17A1) = sexual infantilism / primary amenorrhoea + HTN + low K+ (both driven by ACTH-stimulated DOC).'
      ),
      f4(
        'guide',
        'Obstructive Sleep Apnoea (OSA) & Resistant Hypertension — CPAP Effect Size & Spironolactone Airway Oedema Synergy',
        '56-year-old man with BMI 36 kg/m², collar size 45 cm, loud snoring/apnoeas (AHI 42/h), nocturnal reverse dipping, and resistant hypertension (156/96 mmHg on 3 drugs) starts nocturnal CPAP.',
        [
          ['Expected CPAP 24h SBP reduction', 'Modest ~2–4 mmHg overall (~5–6 mmHg in adherent resistant HTN), NOT 20 mmHg!', 'Must combine with MRA!', 'Normal'],
        ],
        'What realistic blood-pressure drop does CPAP provide alone, and why is spironolactone doubly beneficial in OSA-associated resistant hypertension?',
        'Meta-analyses show nocturnal CPAP reduces 24-hour ambulatory BP by a modest ~2–5 mmHg (essential for sleepiness/nocturnal surges/AF, but insufficient alone to normalise severe hypertension!); adding spironolactone lowers resistant BP by ~9–12 mmHg AND reduces nocturnal rostral fluid shift into parapharyngeal neck tissues, directly cutting the Apnoea-Hypopnoea Index by ~30–50%!',
        'Rostral movement of leg oedema into the neck upon lying flat overnight narrows the upper airway in hyperaldosteronism/CKD—spironolactone treats both OSA severity and resistant BP!',
        'htn_guide',
        'CPAP alone lowers 24h BP modestly (~2–5 mmHg); combining CPAP with spironolactone treats resistant hypertension AND reduces nocturnal rostral parapharyngeal oedema, lowering OSA apnoea-hypopnoea severity.'
      ),
      f4(
        'comp',
        'Gordon Syndrome vs Geller Syndrome (Activating Mineralocorticoid Receptor S810L — Progesterone-Driven Severe Pregnancy Hypertension!)',
        '23-year-old primigravida with early-onset familial low-renin/low-aldosterone hypertension suffers catastrophic exacerbation of hypertension (210/124 mmHg) and hypokalaemia (K+ 2.2 mmol/L) at 16 weeks gestation (far too early for pre-eclampsia!) AND previously worsened severely whenever given spironolactone!',
        [
          ['Pathognomonic mutation', 'Geller syndrome (NR3C2 S810L gain-of-function mineralocorticoid receptor mutation)', 'Activated by PROGESTERONE & SPIRONOLACTONE as agonists!', 'Critical'],
        ],
        'What unique receptor mutation causes spironolactone AND 100-fold rising gestational progesterone to act as potent mineralocorticoid AGONISTS?',
        'Geller syndrome (activating S810L point mutation in the mineralocorticoid receptor ligand-binding pocket), converting physiological progesterone AND normally antagonistic spironolactone into full MR agonists! Spironolactone is strictly CONTRAINDICATED — treat with the downstream ENaC blocker AMILORIDE (safe in pregnancy Category B!) +/- delivery if refractory',
        'Memorable molecular nephrology pearl: the ONLY condition in medicine where spironolactone WORSENS hypertension and hypokalaemia via direct MR agonism!',
        'htn_comp',
        'Geller syndrome (NR3C2 S810L gain-of-function MR mutation) turns both gestational progesterone and spironolactone into potent MR AGONISTS, causing severe 2nd-trimester hypokalaemic hypertension treated specifically with amiloride!'
      ),
    ],
  },
  {
    code: 'htn_11',
    bucketId: 'hypertension_renovascular',
    topic: 'Hypertension',
    syndromeTitle: 'Diastolic vs Isolated Systolic Hypertension, Arterial Stiffness (Pulse Wave Velocity), Orthostatic Hypotension in Older CKD & J-Curve Diastolic Coronary Perfusion Caveat',
    guidelineIds: ['erbp_era_older_ckd_hdf_2024', 'esc_bp_2024', 'esh_2023_htn', 'kdigo_bp_2021'],
    pathophysiology:
      'Medial elastocalcinosis in advanced CKD stiffens the central aorta, accelerating carotid-femoral Pulse Wave Velocity (PWV >10 m/s) so reflected pressure waves return early during SYSTOLE rather than diastole—augmenting central systolic BP (LV afterload) while dropping diastolic BP (<60 mmHg, starving subendocardial coronary perfusion during diastole!).',
    kdigoRec:
      'Check STANDING blood pressure (at 1 and 3 minutes) before starting or intensifying antihypertensives in all older adults, diabetics, and CKD G4–G5 patients to detect orthostatic hypotension (≥20 mmHg systolic or ≥10 mmHg diastolic drop).',
    euroUsRec:
      'ESH 2023 & ERA/ERBP 2024 caution against driving office diastolic BP way below 60–70 mmHg in older patients with wide pulse pressure (>70–80 mmHg) and obstructive coronary artery disease ("coronary diastolic J-curve"), while noting SPRINT still showed net benefit down to baseline low DBP in non-revascularised/revascularised cohorts when asymptomatic.',
    trialEvidence:
      'HYVET (age ≥80y, targeting <150/80 mmHg with indapamide +/- perindopril) cut fatal stroke by 39%, heart failure by 64%, and all-cause mortality by 21% in robust octogenarians, whereas frail nursing-home polypharmacy cohorts (OPTIMISE) support cautious deprescribing when SBP <110–120 causes falls.',
    facets: [
      f4(
        'diag',
        'Arterial Stiffness Pulse-Wave Reflection Mechanics in Advanced CKD — Wide Pulse Pressure & Low Coronary Diastolic Perfusion',
        '76-year-old with CKD G4, medial aortic calcification, and three-vessel coronary disease has standardised seated BP 156/54 mmHg (pulse pressure 102 mmHg) and carotid-femoral pulse wave velocity 13.8 m/s.',
        [
          ['Pulse pressure', '102 mmHg (isolated systolic hypertension + low diastolic BP 54 mmHg)', '40–50 normal', 'High'],
          ['Wave reflection shift', 'Rapid PWV (>10 m/s) returns reflected wave in LATE SYSTOLE instead of diastole!', 'Raises LV afterload & drops coronary diastolic filling!', 'High'],
        ],
        'How does accelerated aortic pulse wave velocity simultaneously cause left ventricular hypertrophy AND angina even without new coronary plaque rupture?',
        'In a compliant young aorta, the reflected pressure wave returns during diastole (boosting coronary ostial perfusion); in stiff calcified CKD arteries, rapid PWV returns the reflected wave early in late systole — amplifying central systolic peak pressure (LV hypertrophy/O2 demand) while depleting diastolic aortic root pressure (<60 mmHg, impairing diastolic subendocardial O2 supply!)',
        'Prefer long-acting dihydropyridine CCBs and thiazide-like diuretics (+ RAASi if proteinuric/CAD) for isolated systolic hypertension, titrating carefully while monitoring angina and standing BP.',
        'htn_diag',
        'Calcific CKD arterial stiffness increases Pulse Wave Velocity (>10 m/s), shifting wave reflection from diastole into late systole—raising central systolic LV load while lowering coronary diastolic perfusion.'
      ),
      f4(
        'mech',
        'Neurogenic Autonomic Orthostatic Hypotension + Supine Nocturnal Hypertension ("Supine-Standing Paradox" in Diabetic/Amyloid/PD Autonomic Failure)',
        '72-year-old with diabetic autonomic neuropathy (or AL amyloidosis / Parkinson disease) and CKD G3b has supine bedtime BP 186/102 mmHg, yet 2 minutes after standing morning BP plunges to 84/52 mmHg WITHOUT compensatory heart-rate acceleration (HR 68 → 71 bpm; ΔHR/ΔSBP <0.5 bpm/mmHg = neurogenic baroreflex failure!).',
        [
          ['Neurogenic clue', 'Blunted ΔHR / ΔSBP ratio <0.5 bpm/mmHg upon ≥20/10 mmHg standing drop (vs >0.5 tachycardia in simple hypovolaemia!)', 'Autonomic failure', 'Critical'],
        ],
        'How do you treat severe nocturnal SUPINE hypertension alongside daytime ORTHOSTATIC syncope without worsening either pole?',
        'Stop alpha-1 blockers (doxazosin/tamsulosin!), elevate the head of the bed by 15–30° overnight (blunts nocturnal pressure-natriuresis so morning intravascular volume is preserved!), use daytime abdominal binders/compression stockings + water bolus/midodrine or droxidopa strictly upright before 16:00 (NEVER lie flat within 4h of midodrine!), and if nocturnal BP >180 mmHg requires drug treatment use a short-acting bedtime transdermal nitroglycerin patch (removed before getting out of bed at 06:00!) or bedtime losartan/nebivolol',
        'Head-of-bed tilt + removing a nocturnal GTN patch before standing solves one of clinical hypertension’s hardest bedside conundrums!',
        'htn_mech',
        'Neurogenic orthostatic hypotension (standing drop ≥20/10 mmHg with ΔHR/ΔSBP <0.5) + supine nocturnal hypertension: stop alpha-blockers, tilt head of bed up 15–30° (stops nocturnal pressure-natriuresis!), give daytime midodrine upright only, and use a removable overnight GTN patch or short-acting bedtime agent.'
      ),
      f4(
        'guide',
        'Permissive Acute Creatinine Rise (≤30%) After Starting ACEi/ARB or Reaching Intensive BP Targets — Continue vs Investigate!',
        'with diabetic CKD G3b (uACR 120 mg/mmol) starts ramipril + dapagliflozin and achieves standardised BP drop from 154/90 to 118/72 mmHg; 2 weeks later serum creatinine rises from 140 to 171 µmol/L (+22% rise) with serum K+ 4.8 mmol/L, remaining completely flat at 170 µmol/L at Week 6.',
        [
          ['Acute creatinine rise', '+22% (<30% KDIGO 2021/2024 physiological ceiling!)', '≤30% expected', 'Normal'],
        ],
        'What action do KDIGO 2021 Blood Pressure and KDIGO 2024 CKD guidelines mandate for a stable +22% creatinine rise?',
        'CONTINUE both ramipril and dapagliflozin unchanged! An acute non-progressive serum creatinine rise of up to 30% reflects desired haemodynamic decompression of intraglomerular hypertension and predicts SUPERIOR long-term kidney preservation (investigate volume depletion, NSAIDs, or bilateral RAS ONLY if serum creatinine rises >30% or K+ >5.5–6.0 mmol/L refractory to medical measures)',
        'Post-hoc SPRINT and ADVANCE analyses confirmed acute eGFR dips up to 20–30% during intensive BP lowering reflect reversible haemodynamic unloading without tubular injury biomarkers.',
        'htn_guide',
        'Do NOT stop ACEi/ARB or SGLT2i for an acute non-progressive serum creatinine rise ≤30% (reflects protective intraglomerular decompression); investigate hypovolaemia/NSAIDs/RAS only if Cr rises >30%.'
      ),
      f4(
        'comp',
        'Chronotherapy Timing of Antihypertensives — TIME Trial (Lancet 2022) Refuting Routine Bedtime Dosing Superiority',
        'asks whether shifting all four morning antihypertensive tablets to bedtime cuts heart attacks and strokes in half (as claimed by the controversial Hygia study) versus increasing nocturnal glaucoma/fall hazards.',
        [
          ['TIME randomised trial (Mackenzie Lancet 2022, n=21,104) & BedMed (JAMA 2024)', 'IDENTICAL major cardiovascular outcomes (HR 0.95, p=0.53) between evening and morning antihypertensive dosing!', 'Adherence convenience wins!', 'Normal'],
        ],
        'What is the current ESH 2023 / ESC 2024 evidence-based recommendation following the 21,104-patient TIME trial and BedMed trial?',
        'Evening/bedtime antihypertensive dosing provides ZERO cardiovascular outcome advantage over morning dosing (TIME & BedMed conclusively refuted Hygia!); recommend taking once-daily 24h-acting single-pill combinations in the MORNING (or whichever consistent daily time maximises patient adherence, avoiding bedtime diuretics/vasodilators in frail fall-prone or glaucoma patients)',
        'Note also that excessive nocturnal hypotension (<90/50 asleep) threatens anterior ischaemic optic neuropathy / normal-tension glaucoma progression!',
        'htn_comp',
        'The 21,104-patient TIME trial (Lancet 2022) and BedMed proved bedtime antihypertensive dosing offers NO cardiovascular advantage over morning dosing; prioritise consistent once-daily morning single-pill combinations for adherence.'
      ),
    ],
  },
  {
    code: 'htn_12',
    bucketId: 'hypertension_renovascular',
    topic: 'Hypertension',
    syndromeTitle: 'Antihypertensive Pharmacology Nuances in Nephrology — Dihydropyridine CCB Ankle Oedema (Pre-Capillary Vasodilation Solved by ACEi/ARB, Not Furosemide!), Minoxidil Pericardial Effusion, Hydralazine Lupus/ANCA & Beta-Blocker Dialysability',
    guidelineIds: ['kdigo_bp_2021', 'esh_2023_htn'],
    pathophysiology:
      'Dihydropyridine CCBs (amlodipine/nifedipine) selectively dilate PRE-capillary arterioles while sparing post-capillary venules, raising intracapillary hydrostatic pressure to cause non-sodium-retaining gravitational ankle oedema; direct vasodilator minoxidil opens vascular K-ATP channels causing intense reflex tachycardia, fluid retention, hypertrichosis, and exudative/serous PERICARDIAL EFFUSION!',
    kdigoRec:
      'Initiate dual single-pill combination therapy (ACEi or ARB + DHP-CCB or thiazide-like diuretic) for most patients with BP ≥140/90 mmHg (>20/10 above target); NEVER combine ACEi + ARB (ONTARGET / VA NEPHRON-D) or ACEi/ARB + direct renin inhibitor aliskiren (ALTITUDE)!',
    euroUsRec:
      'Prevent prescribing cascades: treat amlodipine ankle oedema by adding an ACEi/ARB (post-capillary venodilation!) or switching to lipophilic third-generation lercanidipine/manidipine rather than starting an unnecessary loop diuretic!',
    trialEvidence:
      'Hydralazine (>150–200 mg/day in slow N-acetylators) uniquely causes BOTH anti-histone drug-induced lupus AND high-titre MPO-ANCA + anti-PR3 DUAL-POSITIVE pauci-immune necrotising crescentic glomerulonephritis!',
    facets: [
      f4(
        'diag',
        'Amlodipine Pre-Capillary Hydrostatic Ankle Oedema — Venodilating ACEi/ARB Addition vs Lercanidipine Switch (Avoiding the Loop-Diuretic Cascade!)',
        '66-year-old with normal JVP, clear lungs, normal albumin (42 g/L), and zero sodium retention develops troublesome bilateral evening ankle swelling 3 weeks after increasing amlodipine from 5 mg to 10 mg; an intern proposes adding oral furosemide 40 mg daily.',
        [
          ['Mechanism of DHP-CCB oedema', 'Selective pre-capillary arteriolar dilation without venular dilation → high intracapillary Starling pressure (total-body Na+ is NORMAL!)', 'Diuretics cause prerenal AKI without fixing capillary gradient!', 'High'],
        ],
        'Why is furosemide the WRONG response to amlodipine oedema, and what two physiological fixes cut oedema by >50–70%?',
        'Amlodipine oedema is local intracapillary hydrostatic redistribution (NOT total-body salt/water overload, so furosemide causes volume depletion/electrolyte loss with minimal ankle improvement!); instead ADD an ACE inhibitor or ARB (dilates post-capillary venules to decompress capillary pressure!) OR switch amlodipine to a symmetric pre/post-capillary lipophilic CCB (lercanidipine or lacidipine)',
        'Classic geriatric/nephrology deprescribing pearl preventing the "amlodipine → furosemide → gout/hypokalaemia/incontinence" prescribing cascade!',
        'htn_diag',
        'Amlodipine ankle oedema reflects selective pre-capillary arteriolar dilation (not salt overload): resolve by adding a venodilating ACEi/ARB or switching to lercanidipipine—NOT by adding furosemide!'
      ),
      f4(
        'mech',
        'Oral Minoxidil Refractory Hypertension Trio — Compulsory Loop Diuretic + Beta-Blocker Co-Prescription & Serous Pericardial Effusion',
        'with refractory CKD G4 hypertension started on potent direct K-ATP-channel opener oral MINOXIDIL 10 mg daily WITHOUT adjusting companion medications presents 3 weeks later with sinus tachycardia (116 bpm), angina, 5 kg oedema, facial hypertrichosis, and muffled heart sounds with a large circumferential pericardial effusion on echo.',
        [
          ['Compulsory triple-regimen rule for oral minoxidil', 'Minoxidil MUST ALWAYS be co-prescribed with BOTH a potent LOOP DIURETIC (furosemide/torasemide — thiazides are insufficient!) AND a BETA-BLOCKER!', 'Plus watch for idiosyncratic pericardial effusion (~3%)!', 'Critical'],
        ],
        'Why can oral minoxidil NEVER be prescribed without both a loop diuretic and a beta-blocker, and what specific cardiac membrane complication requires stopping minoxidil?',
        'Direct K-ATP arteriolar vasodilation triggers ferocious baroreceptor sympathetic reflex tachycardia/increased myocardial O2 demand (requiring a beta-blocker) AND intense proximal/RAAS avid sodium retention causing anasarca/pulmonary oedema refractory to thiazides (requiring a LOOP diuretic), plus ~3% develop idiosyncratic non-uraemic exudative/serous PERICARDIAL EFFUSION & tamponade requiring minoxidil cessation!',
        'Distinguish minoxidil drug-induced pericardial effusion from uraemic pericarditis in CKD Stage 4–5!',
        'htn_mech',
        'Oral minoxidil MUST always be paired with BOTH a loop diuretic and a beta-blocker (intense Na+ retention + reflex tachycardia), and causes facial hypertrichosis plus ~3% idiosyncratic pericardial effusion/tamponade.'
      ),
      f4(
        'guide',
        'Hydralazine-Induced MPO-ANCA Crescentic Glomerulonephritis vs Simple Anti-Histone Drug-Induced Lupus',
        '72-year-old woman taking oral hydralazine 100 mg TDS for 18 months in CKD G4 presents with haemoptysis, arthralgia, creatinine surging from 180 to 490 µmol/L, dysmorphic RBC casts, VERY HIGH MPO-ANCA (>150 IU/mL), positive ANA, positive anti-histone antibodies, AND positive anti-dsDNA / hypocomplementaemia!',
        [
          ['Serological fingerprint of Hydralazine ANCA vasculitis', 'Ultra-high-titre MPO-ANCA (sometimes dual MPO + PR3!) + ANA + Anti-Histone + Anti-Elastase/Lactoferrin!', 'Unlike benign procainamide lupus which spares kidneys, hydralazine ANCA causes fulminant RPGN + alveolar haemorrhage!', 'Critical'],
        ],
        'How does hydralazine-associated ANCA glomerulonephritis differ clinically from benign drug-induced lupus, and how is it treated?',
        'While simple anti-histone drug-induced lupus causes rash/serositis sparing the kidneys, prolonged high-dose hydralazine (>150–200 mg/d) induces neutrophil NETosis/DNA hypomethylation causing severe necrotising/crescentic MPO-ANCA glomerulonephritis and pulmonary haemorrhage — STOP hydralazine permanently AND administer systemic corticosteroids + rituximab/cyclophosphamide for severe RPGN/alveolar haemorrhage!',
        'Also watch for identical dual MPO+PR3 ANCA + anti-histone RPGN with PROPYLTHIOURACIL and levamisole-adulterated cocaine!',
        'htn_guide',
        'Prolonged high-dose hydralazine (like propylthiouracil and levamisole-cocaine) causes ultra-high-titre MPO-ANCA + anti-histone necrotising crescentic RPGN and alveolar haemorrhage: stop hydralazine permanently and give steroids + rituximab/cyclophosphamide.'
      ),
      f4(
        'comp',
        'Absolute Prohibition of Dual RAAS Blockade — ONTARGET, VA NEPHRON-D & ALTITUDE Trials',
        'with hypertensive proteinuric CKD G3b (uACR 180 mg/mmol) still has uACR 110 mg/mmol on maximum ramipril 10 mg daily; a clinician proposes adding telmisartan 80 mg (or direct renin inhibitor aliskiren) to achieve "complete dual RAAS blockade".',
        [
          ['Landmark harm trials', 'ONTARGET (ramipril + telmisartan), VA NEPHRON-D (losartan + lisinopril in DKD), & ALTITUDE (aliskiren + ACEi/ARB)', 'Zero CV/ESKD benefit; significant excess AKI, hyperkalaemia, hypotension & cardiac arrest!', 'Critical'],
        ],
        'Why do ALL international guidelines (KDIGO, ESH, ESC, ACC/AHA) assign a Class III Harm contraindication to combining ACEi + ARB (or + aliskiren), and what modern non-dual-RAAS combination safely slashes residual albuminuria?',
        'ONTARGET, VA NEPHRON-D, and ALTITUDE proved dual ACEi + ARB / aliskiren blockade yields ZERO cardiovascular or ESKD reduction while multiplying severe hyperkalaemia, hypotension, and acute dialysis-requiring AKI; instead combine a SINGLE maximum-tolerated ACEi or ARB with an SGLT2 inhibitor + non-steroidal MRA finerenone (in T2D) / GLP-1RA!',
        'Note: combining single-agent ACEi/ARB with finerenone (FIDELIO/FIGARO) IS evidence-based in T2D CKD with K+ monitoring, whereas ACEi + ARB is strictly forbidden.',
        'htn_comp',
        'Strictly contraindicate dual ACEi + ARB or aliskiren combinations (ONTARGET, VA NEPHRON-D, ALTITUDE — excess AKI and hyperkalaemia with zero benefit); add an SGLT2i (+/- finerenone in DKD) onto single-agent max ACEi/ARB instead.'
      ),
    ],
  },
  {
    code: 'htn_13',
    bucketId: 'hypertension_renovascular',
    topic: 'Hypertension',
    syndromeTitle: 'Dietary Sodium Restriction, Potassium-Enriched Salt Substitutes (SSaSS Trial Warning in CKD!), African-Ancestry Hypertension Pharmacotherapy (CREOLE) & Renal Parenchymal Hypertension',
    guidelineIds: ['kdigo_bp_2021', 'kdigo_ckd_2024', 'esh_2023_htn'],
    pathophysiology:
      'Volume-expanded low-renin salt sensitivity intensifies linearly as nephron number falls; restricting dietary sodium (<2 g/day Na+ = <5 g/day NaCl, verified via 24h urine Na+ <85–90 mmol/day!) potentiates ACEi/ARB antiproteinuric AND antihypertensive effects identically to adding a thiazide diuretic!',
    kdigoRec:
      'Recommend dietary sodium intake <2 g sodium/day (<90 mmol/day, or <5 g NaCl/day) across hypertensive CKD, while WARNING CKD G3b–G5 and RAASi/MRA patients AGAINST potassium-chloride (KCl) salt substitutes!',
    euroUsRec:
      'While the landmark SSaSS trial (Neal NEJM 2021, 75% NaCl / 25% KCl salt substitute) reduced stroke and mortality in general rural populations WITHOUT known CKD, KDIGO 2021/2024 explicitly advises AGAINST K+-enriched salt substitutes in advanced CKD (G4–G5) or hyperkalaemia-prone RAASi/MRA users due to hidden lethal hyperkalaemia!',
    trialEvidence:
      'CREOLE (Ojji NEJM 2019, sub-Saharan African patients) proved amlodipine + perindopril and amlodipine + hydrochlorothiazide lowered 24h ABPM by ~3–5 mmHg MORE than perindopril + hydrochlorothiazide in Black adults without proteinuria (while proteinuric CKD always retains an ACEi/ARB!).',
    facets: [
      f4(
        'diag',
        'Checking 24-Hour Urinary Sodium (<90 mmol/day) When Albuminuria & BP Escape Maximum ACEi/ARB Therapy ( Vogt / Humalda Studies)',
        'on maximum irbesartan 300 mg daily has rising BP (152/92 mmHg) and persistent proteinuria (2.4 g/day); 24-hour urine collection reveals urinary sodium excretion of 245 mmol/day (~5.6 g Na+ = ~14.3 g salt/day!).',
        [
          ['24h Urine Na+ conversion', '87 mmol Na+/day ≈ 2.0 g elemental Na+ ≈ 5.0 g table salt (NaCl)! Here 245 mmol/d = nearly 3× ceiling!', '<90 mmol/day target', 'Critical'],
        ],
        'How does a 245 mmol/day dietary sodium load completely neutralise irbesartan’s antiproteinuric effect, and what reduces proteinuria more here—doubling irbesartan off-label or cutting Na+ to <90 mmol/d (or adding chlorthalidone)?',
        'High dietary Na+ suppresses endogenous RAAS completely, rendering glomeruli non-dependent on angiotensin II and abolishing >60% of ARB antiproteinuric and BP efficacy; restricting dietary Na+ <90 mmol/day (<2 g Na+/d) OR adding a thiazide/loop diuretic restores RAAS dependence and cuts proteinuria by an additional 35–50% (far outperforming supramaximal ARB doses!)',
        'Always measure 24-hour urinary Na+ before labelling proteinuric CKD "ARB-resistant"!',
        'htn_diag',
        'High dietary salt (24h urine Na+ >150–200 mmol/d vs target <90 mmol/d [<2 g Na+ / <5 g NaCl]) abolishes ACEi/ARB antiproteinuric efficacy; salt restriction or adding a diuretic restores a 35–50% proteinuria drop.'
      ),
      f4(
        'mech',
        'Potassium-Enriched Salt Substitutes (75% NaCl / 25% KCl — SSaSS Trial) — Life-Saving in General Public vs Lethal Trap in CKD G4–G5!',
        'with CKD G4 (eGFR 19 mL/min/1.73 m²) taking ramipril + finerenone proudly switches kitchen table salt to "heart-healthy low-sodium LoSalt" (containing 66% potassium chloride!) after reading news coverage of the NEJM SSaSS stroke-prevention trial, and presents with muscle weakness and serum K+ 7.1 mmol/L.',
        [
          ['Hidden KCl load in "low-sodium salt"', '1 teaspoon (5 g) of 66% KCl salt substitute delivers ~45 mmol of pure rapid-release oral POTASSIUM!', 'SSaSS explicitly EXCLUDED CKD & K+-sparing diuretics!', 'Critical'],
        ],
        'How do KDIGO 2021/2024 reconcile the positive public-health SSaSS trial with safety in CKD patients?',
        'SSaSS reduced stroke in non-CKD adults by boosting K+ intake, BUT explicitly excluded known kidney disease and MRA users; KDIGO warns patients with CKD G3b–G5 or those taking ACEi/ARB/MRA/trimethoprim to STRICTLY AVOID KCl-containing salt substitutes (use herb/spice/lemon sodium-free flavourings instead!)',
        'One of the commonest hidden outpatient dietary culprits in mysterious CKD clinic hyperkalaemia!',
        'htn_mech',
        'While KCl salt substitutes cut stroke in non-CKD populations (SSaSS), they are STRICTLY CONTRAINDICATED in CKD G4–G5 and RAASi/MRA patients due to massive hidden oral KCl loads.'
      ),
      f4(
        'guide',
        'AASK Landmark Trial (African American Study of Kidney Disease and Hypertension) — Ramipril Superiority Over Amlodipine/Metoprolol in Proteinuric Hypertensive Nephrosclerosis',
        '51-year-old man of African ancestry has hypertensive CKD G3b (eGFR 40 mL/min/1.73 m²) and proteinuria (uPCR 95 mg/mmol [~1.0 g/d], UP/Cr >0.22 g/g); a clinician suggests avoiding ramipril in favour of amlodipine monotherapy "because Black patients have low-renin hypertension".',
        [
          ['AASK drug-arm primary finding', 'Ramipril reduced clinical composite (≥50% GFR drop, ESKD, or death) by 22% vs metoprolol and 38% vs amlodipine monotherapy!', 'Proteinuria UP/Cr >0.22 g/g drove intense long-term progression benefit!', 'Normal'],
        ],
        'What did the landmark AASK trial prove regarding ACE inhibition vs CCB monotherapy AND intensive BP targets in Black patients with proteinuric CKD?',
        'Despite lower average plasma renin in Black essential hypertension (where CCB + ACEi or CCB + thiazide lead initial BP lowering per CREOLE), in PROTEINURIC CKD (UP/Cr >0.22 g/g / uPCR >25 mg/mmol) AASK proved ramipril significantly slowed GFR decline and ESKD over amlodipine monotherapy (combine ACEi/ARB + DHP-CCB/diuretic!), AND extended AASK cohort follow-up showed lower BP slowed progression ONLY in the proteinuric (>0.22 g/g) stratum!',
        'Never withhold an ACEi/ARB from a Black patient with proteinuric CKD—pair the ACEi/ARB with amlodipine or chlorthalidone to achieve both optimal BP and glomerular protection!',
        'htn_guide',
        'AASK proved ramipril reduced ESKD/GFR loss by 38% vs amlodipine monotherapy in Black patients with proteinuric hypertensive CKD (UP/Cr >0.22 g/g); combine ACEi/ARB + DHP-CCB/thiazide!'
      ),
      f4(
        'comp',
        'Calcineurin-Inhibitor Hypertension First-Line Vasodilator — Dihydropyridine CCB Reversal of Afferent Vasoconstriction (KDIGO 2021)',
        '3 months post-kidney transplant on tacrolimus (eGFR 54 mL/min/1.73 m², no proteinuria, uACR 6 mg/mmol) develops blood pressure 154/94 mmHg.',
        [
          ['KDIGO 2021 Grade 1C Transplant BP drugs', 'Dihydropyridine CCB (amlodipine/nifedipine) OR ARB first-line!', 'CCB directly dilates CNI-constricted afferent arteriole!', 'Normal'],
        ],
        'Which two antihypertensive classes carry a KDIGO 2021 Grade 1C first-line recommendation in adult kidney transplant recipients, and why is amlodipine uniquely suited in the early post-transplant months?',
        'KDIGO 2021 recommends either a dihydropyridine CCB or an ARB as first-line therapy in adult kidney transplant recipients (systematic reviews show DHP-CCBs reduce graft loss by ~25% and increase GFR by directly reversing CNI-mediated pre-glomerular afferent arteriolar vasoconstriction without causing early hyperkalaemia, anaemia, or acute Cr bumps that mimic rejection, whereas ARBs excel once proteinuria develops later!)',
        'Avoid non-dihydropyridine diltiazem/verapamil unless intentionally used under specialist TDM as CNI-sparing CYP3A4 inhibitors.',
        'htn_comp',
        'KDIGO 2021 recommends a dihydropyridine CCB (reverses CNI afferent vasoconstriction and reduces graft loss by ~25% without early Cr/K+ rises) or an ARB as first-line antihypertensive in kidney transplant recipients.'
      ),
    ],
  },
  {
    code: 'htn_14',
    bucketId: 'hypertension_renovascular',
    topic: 'Hypertension',
    syndromeTitle: 'Renovascular & Microvascular Mimics — Segmental Arterial Mediolysis (SAM), Polyarteritis Nodosa (PAN Microaneurysms — Biopsy Bleeding Hazard!), Neurofibromatosis Type 1 / Mid-Aortic Syndrome & Radiation Nephropathy',
    guidelineIds: ['esh_2023_htn', 'kdigo_gd_2021'],
    pathophysiology:
      'Medium-sized muscular arterial necrotising vasculitis (Classic Polyarteritis Nodosa: ANCA-NEGATIVE, HBV-associated, sparing glomeruli/capillaries!) forms multiple 2–5 mm intrarenal arcuate/interlobar saccular MICROANEURYSMS creating extreme percutaneous kidney biopsy haemorrhage risk!',
    kdigoRec:
      'Suspect classic Polyarteritis Nodosa when severe renin-mediated hypertension, constitutional fever/weight loss, mononeuritis multiplex, testicular pain, livedo reticularis, and subcapsular/perinephric haematoma occur with ANCA NEGATIVITY and WITHOUT glomerular RBC casts—diagnose via CT/catheter renal/mesenteric ANGIOGRAPHY rather than blind percutaneous kidney biopsy!',
    euroUsRec:
      'Differentiate classic PAN from non-inflammatory Segmental Arterial Mediolysis (SAM — acute abdominal/retroperitoneal haemorrhage from dissecting visceral/renal aneurysms with normal CRP/ESR in older adults, where immunosuppression is harmful!) and Total-Body-Irradiation Radiation Nephropathy ("BMT nephropathy" chronic TMA).',
    trialEvidence:
      'Guillevin FFS cohorts establish glucocorticoids (+ cyclophosphamide if Five-Factor Score ≥1 renal/GI/cardiac involvement, or antiviral entecavir + short steroid/PLEX in HBV-PAN) for classic PAN.',
    facets: [
      f4(
        'diag',
        'Classic Polyarteritis Nodosa (PAN) — ANCA-Negative Medium-Vessel Intrarenal Microaneurysms & Why Percutaneous Kidney Biopsy Risks Fatal Rupture!',
        '49-year-old man (HBsAg positive or idiopathic, MPO/PR3-ANCA NEGATIVE!) presents with fever, 9 kg weight loss, right foot-drop (mononeuritis multiplex), testicular pain, new severe hypertension (192/114 mmHg), abdominal angina, creatinine 215 µmol/L with BLAND non-nephritic urine (trace protein, zero RBC casts!), and ESR 96 mm/h.',
        [
          ['Vessels affected vs spared in Classic PAN', 'Medium muscular interlobar/arcuate arteries (causing wedge cortical infarcts & renin HTN) — strictly SPARING glomerular capillaries (NO glomerulonephritis, NO pulmonary capillaritis, ANCA negative)!', 'Multiple 2–5 mm intrarenal saccular microaneurysms!', 'Critical'],
        ],
        'What is the preferred diagnostic test for renal involvement here, and why should blind percutaneous core kidney biopsy be AVOIDED?',
        'Perform visceral/renal CT angiography or catheter angiography (demonstrating multiple diagnostic 2–5 mm intrarenal and mesenteric arterial microaneurysms + cortical infarcts, or biopsy affected sural nerve/skin), AVOIDING percutaneous kidney biopsy because puncturing high-pressure intrarenal PAN microaneurysms triggers life-threatening retroperitoneal/subcapsular haemorrhage!',
        'Spontaneous perinephric haematoma (Wunderlich syndrome) in a febrile hypertensive patient with foot drop = ruptured PAN intrarenal microaneurysm (or angiomyolipoma/RCC)!',
        'htn_diag',
        'Classic Polyarteritis Nodosa (ANCA-negative, HBV-linked, mononeuritis multiplex + severe renin HTN + bland urine without glomerulonephritis): diagnose via renal/mesenteric angiography showing 2–5 mm microaneurysms—AVOID percutaneous kidney biopsy (rupture hazard!).'
      ),
      f4(
        'mech',
        'Segmental Arterial Mediolysis (SAM) — Acute Visceral/Renal Dissecting Aneurysm Mimicking PAN with Normal Inflammatory Markers',
        '62-year-old afebrile patient with normal ESR (6 mm/h), normal CRP (2 mg/L), negative ANCA/ANA/HBV, and zero neuropathy/skin lesions presents with sudden retroperitoneal flank pain and hypertension; CTA shows focal dissecting aneurysms and "string-of-gaps" lysis limited to the celiac, superior mesenteric, and right renal arteries.',
        [
          ['Pathology of SAM', 'Non-inflammatory, non-atherosclerotic vacuolar lysis of the outer arterial Smooth-Muscle Media creating medial "arterial gaps" and dissecting aneurysms!', 'Immunosuppression causes harm!', 'High'],
        ],
        'Why must Segmental Arterial Mediolysis NOT be treated with cyclophosphamide and high-dose corticosteroids?',
        'SAM is a non-inflammatory degenerative mediolysis (normal CRP/ESR, no constitutional vasculitic signs) where steroids/cyclophosphamide impair arterial wall healing and promote aneurysm rupture — manage with strict anti-impulse blood-pressure control (labetalol/beta-blocker) and endovascular coil embolisation ONLY if active retroperitoneal bleeding occurs!',
        'Distinguishes non-inflammatory SAM (acute bleed/dissection, normal CRP/ESR) from PAN (fever, neuropathy, ESR >80) and FMD (young females, non-rupturing string-of-beads).',
        'htn_mech',
        'Segmental Arterial Mediolysis (SAM) causes acute dissecting splanchnic/renal aneurysms with NORMAL CRP/ESR and zero systemic vasculitis: manage with BP control + selective embolisation for bleeding (immunosuppression is harmful!).'
      ),
      f4(
        'guide',
        'Haematopoietic Stem-Cell Transplant / Total-Body Irradiation "Radiation Nephropathy" — Delayed Hypertension + Chronic Endothelial TMA Responds Uniquely to Captopril/ACEi',
        '9 months after myeloablative allogeneic bone marrow transplantation conditioned with unshielded Total-Body Irradiation (TBI >10–12 Gy) + cyclophosphamide (zero active GVHD, off ciclosporin for 3 months) develops new severe hypertension (172/106 mmHg), disproportionate normocytic anaemia (low EPO!), mild thrombocytopenia (105 ×10⁹/L), elevated LDH, schistocytes, uPCR 140 mg/mmol, and creeping creatinine (210 µmol/L); biopsy shows GBM double contours and mesangiolysis.',
        [
          ['Classic latent period post-TBI', '6 to 12 months post-irradiation ("BMT Radiation Nephropathy" chronic glomerular endothelial TMA)!', 'Prevented/attenuated by renal shielding + ACEi/ARB!', 'High'],
        ],
        'What is the diagnosis and specific disease-modifying medical therapy validated in clinical/experimental radiation nephropathy?',
        'Chronic Radiation / Bone-Marrow-Transplant Nephropathy (delayed 6–12-month radiation glomerular endothelial injury causing chronic TMA + severe hypertension + disproportionate EPO-deficient anaemia) — ACE inhibitors (captopril/enalapril) or ARBs uniquely attenuate radiation-induced angiotensin II intrarenal fibrogenesis, hypertension, proteinuria, and GFR loss (Cohen RCTs)!',
        'Notice how Radiation Nephropathy consistently presents 6–12 months AFTER TBI with disproportionately severe anaemia + hypertension + chronic TMA.',
        'htn_guide',
        'BMT / Radiation Nephropathy presents 6–12 months after Total-Body Irradiation (>10 Gy) with new hypertension, disproportionate EPO-deficient anaemia, and chronic glomerular TMA; treat specifically with ACE inhibitors or ARBs.'
      ),
      f4(
        'comp',
        'Paediatric / Young-Adult Mid-Aortic Syndrome — Congenital Abdominal Aortic Narrowing + Bilateral Renal Ostial Stenosis (NF1, Williams Syndrome, Alagille)',
        '15-year-old with multiple café-au-lait macules and axillary freckling (Neurofibromatosis Type 1; or Williams 7q11.23 elastin deletion / Alagille JAG1!) presents with severe upper-limb hypertension (186/114 mmHg), loud mid-epigastric bruit, weak femoral pulses, and CTA showing segmental narrowing of the suprarenal/inter-renal ABDOMINAL aorta involving both renal artery ostia and the superior mesenteric artery.',
        [
          ['Anatomic entity', 'Mid-Aortic Syndrome (segmental narrowing of distal thoracic/abdominal aorta + ≥70% bilateral renal ostial & splanchnic involvement!)', 'Associated with NF1, Williams (ELN), Alagille, Takayasu', 'Critical'],
        ],
        'Which genetic syndromes classically underlie non-inflammatory Mid-Aortic Syndrome, and why must ACEi/ARB monotherapy be used with extreme caution?',
        'Neurofibromatosis Type 1 (NF1 neurofibromin vasculopathy — ALSO remember NF1 carries phaeochromocytoma risk!), Williams-Beuren syndrome (ELN elastin microdeletion + supravalvular aortic stenosis + infantile hypercalcaemia!), and Alagille syndrome (JAG1); bilateral renal ostial + suprarenal aortic stenosis creates severe bilateral Goldblatt physiology where aggressive ACEi/ARB drops post-stenotic renal perfusion into acute ischaemic AKI until multidisciplinary endovascular/aortorenal bypass reconstruction is performed!',
        'Note the double NF1 hypertension rule: renal artery stenosis / mid-aortic syndrome (#1 cause in young NF1) AND phaeochromocytoma (#2 in adult NF1 — check plasma metanephrines too!).',
        'htn_comp',
        'Mid-Aortic Syndrome (abdominal aortic + bilateral renal ostial stenosis) links with NF1 (also screen phaeo!), Williams elastin deletion, Alagille, and Takayasu; beware ACEi-induced bilateral Goldblatt AKI.'
      ),
    ],
  },
  {
    code: 'htn_15',
    bucketId: 'hypertension_renovascular',
    topic: 'Hypertension',
    syndromeTitle: 'Atheroembolic vs Contrast vs Thromboembolic Renovascular Triads, Page Kidney Sports Trauma & Cuff/Calcific Pseudohypertension (Osler Manoeuvre)',
    guidelineIds: ['kdigo_bp_2021', 'esh_2023_htn'],
    pathophysiology:
      'Severe medial Mönckeberg calcification in elderly/ESKD patients renders the brachial artery incompressible by pneumatic sphygmomanometer cuffs, producing cuff systolic readings 30–60 mmHg HIGHER than true intra-arterial pressure ("Pseudohypertension") so antihypertensives trigger unexplained orthostatic syncope despite "high cuff BP"!',
    kdigoRec:
      'Suspect calcific pseudohypertension when severe cuff hypertension lacks ANY target-organ damage (normal LV mass on echo, normal fundi) AND modest medication triggers repeated postural dizziness/syncope.',
    euroUsRec:
      'In unilateral blunt flank sports/trauma haematoma developing delayed new-onset renin-dependent hypertension weeks-to-months later ("Chronic Page Kidney"), ACEi or ARB normalises blood pressure medically without nephrectomy!',
    trialEvidence:
      'Intra-arterial radial catheter transducer measurement (or finger photoplethysmography / plain forearm X-ray showing "pipe-stem" brachial artery calcification) definitively confirms calcific pseudohypertension.',
    facets: [
      f4(
        'diag',
        'Calcific "Pipe-Stem" Brachial Artery Pseudohypertension — Syncope on Drugs Despite Cuff BP 195/105 mmHg & Zero LVH',
        '79-year-old long-vintage dialysis/diabetic CKD patient has upper-arm cuff BP persistently reading 198/106 mmHg despite acompletely normal echocardiogram (zero LVH!), normal retina, plain arm X-ray showing tram-track medial Mönckeberg brachial calcification, palpable rigid radial artery even when cuff is inflated >220 mmHg, and severe dizziness/syncope every time amlodipine 5 mg is given; invasive radial arterial line reads 124/66 mmHg!',
        [
          ['Cuff BP vs Invasive Intra-Arterial BP', '198/106 mmHg vs 124/66 mmHg (+74 mmHg cuff incompressibility artefact!)', 'Pseudohypertension!', 'Critical'],
        ],
        'What diagnosis explains syncope on low-dose antihypertensives despite cuff BP 198/106 mmHg without LVH, and how is it confirmed?',
        'Calcific Pseudohypertension (incompressible Mönckeberg-calcified brachial artery requiring massive cuff pressure to collapse, overestimating true intra-arterial BP by 30–70 mmHg) — confirm directly via invasive radial arterial pressure transduction (as clinical Osler manoeuvre alone has limited specificity) and deprescribe syncope-inducing antihypertensives!',
        'Prevents catastrophic iatrogenic cerebral/coronary/graft hypoperfusion in heavily calcified ESKD patients.',
        'htn_diag',
        'Severe cuff "hypertension" with ZERO LVH/retinopathy + syncope on low-dose drugs + pipe-stem vascular calcification = Calcific Pseudohypertension; confirm via direct intra-arterial radial pressure measurement.'
      ),
      f4(
        'mech',
        'Chronic Post-Traumatic Page Kidney — Fibrotic Perinephric Pseudocapsule Renin Hypertension Treated First-Line with ACEi/ARB',
        '24-year-old rugby player who suffered blunt left flank trauma 5 months ago (managed conservatively) presents with newly discovered hypertension (168/104 mmHg, K+ 3.4 mmol/L, high plasma renin, normal eGFR 96 mL/min/1.73 m²) and renal ultrasound/CT showing an organised chronic calcified subcapsular fibrous peel compressing the left kidney alongside a completely normal right kidney.',
        [
          ['Physiological model', 'Unilateral parenchymal compression = 1-kidney compressed + 1-normal contralateral kidney (exact microvascular equivalent of 2-kidney-1-clip Goldblatt high-renin hypertension!)', 'Responds dramatically to ACEi/ARB!', 'High'],
        ],
        'How does management of CHRONIC native Page Kidney (with a healthy contralateral kidney) differ from ACUTE solitary-allograft Page Kidney?',
        'Whereas acute Page Kidney in a solitary transplant causes anuric tamponade requiring urgent surgical capsulotomy, CHRONIC unilateral native Page Kidney with a healthy contralateral kidney causes pure renin-angiotensin hypertension that is controlled Safely and First-Line MEDICALLY with an ACE inhibitor or ARB (avoiding unnecessary nephrectomy/decortication unless refractory!)',
        'Contrasts acute transplant Page Kidney (surgical emergency!) vs chronic native unilateral Page Kidney (medical ACEi/ARB first-line!).',
        'htn_mech',
        'Chronic post-traumatic unilateral native Page Kidney causes renin-mediated hypertension treated first-line medically with an ACE inhibitor or ARB (whereas acute transplant Page Kidney requires urgent surgical decompression).'
      ),
      f4(
        'guide',
        'Cuff-Size Mismatch Measurement Error — Miscuffing Small Cuff on Large Arm vs Conical Obesity Forearm/Wrist Validation',
        'obese patient (mid-upper-arm circumference 44 cm) has clinic BP measured using a standard adult cuff (designed for 27–34 cm arms), recording 164/98 mmHg.',
        [
          ['Undercuffing error (cuff too small for arm)', 'Systematically OVERESTIMATES systolic BP by +10 to +20 mmHg (most common single BP measurement error in clinical practice — Tammy Brady JAMA Int Med 2023 RCT!)', 'Use extra-large cuff (42–50 cm)!', 'High'],
        ],
        'By how much does using a standard cuff on a large arm distort blood pressure in randomised crossover trials (JAMA Int Med 2023), and what is required when upper-arm conicity >50 cm precludes cylindrical cuffs?',
        'Undercuffing (bladder width <40% or length <80% of mid-arm circumference) falsely inflates systolic BP by ~5–20 mmHg (leading to massive overdiagnosis); always match cuff size to measured mid-arm circumference, or use a validated oscillometric wrist/tronco-conical cuff held strictly at right-atrial heart level when extreme upper-arm circumference (>50 cm) prevents upper-arm cuff fit',
        'Note holding a wrist cuff carelessly on the lap BELOW heart level adds +0.77 mmHg hydrostatic error per cm (+15 mmHg false elevation)!',
        'htn_guide',
        'Using a standard adult cuff on a large/obese arm ("undercuffing") falsely elevates systolic BP by 10–20 mmHg (Brady JAMA Int Med 2023); always size bladder ≥80% length / ≥40% width of mid-arm circumference.'
      ),
    ],
  },
];

export const U14_BLUEPRINTS = compileOntologyUnits(U14_UNITS);
