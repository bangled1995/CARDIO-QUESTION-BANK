import { compileOntologyUnits, f4, type OntologyDiseaseUnit } from './ontologyCompiler';

const U08A_UNITS: OntologyDiseaseUnit[] = [
  {
    code: 'ckd_25',
    bucketId: 'chronic_kidney_disease',
    topic: 'Chronic kidney disease',
    syndromeTitle: 'Symptom Burden & Uraemic Pruritus in Advanced CKD — Difelikefalin (KALM-1/2), Gabapentinoids & Symptom-Directed Care',
    guidelineIds: ['kdigo_ckd_2024', 'erbp_era_older_ckd_hdf_2024'],
    pathophysiology:
      'Chronic kidney disease-associated pruritus (CKD-aP) stems from peripheral mu/kappa-opioid receptor imbalance, cutaneous mast-cell/cytokine neurosensitisation, xerosis, and uraemic toxin accumulation rather than isolated hyperphosphataemia or histamine release.',
    kdigoRec:
      'KDIGO 2024 recommends structured symptom screening (e.g. IPOS-Renal) in CKD G4–G5, emollients for xerosis, low-dose gabapentinoids titrated strictly to eGFR, or selective peripheral kappa-opioid receptor agonists (difelikefalin) where refractory.',
    euroUsRec:
      'ERA/ERBP 2024 emphasises avoiding sedating first-generation H1-antihistamines in older adults due to anticholinergic delirium and fall risk without efficacy against non-histaminergic uraemic itch.',
    trialEvidence:
      'KALM-1 and KALM-2 demonstrated significant WI-NRS itch reduction and quality-of-life improvement with intravenous difelikefalin without central opioid dysphoria or respiratory depression.',
    facets: [
      f4(
        'diag',
        'Differentiating Uraemic Pruritus from Histaminergic Dermatoses',
        'with CKD G4 (eGFR 19 mL/min/1.73 m²) reports 4 months of symmetrical nocturnal back and forearm pruritus with excoriations and xerosis, completely unresponsive to oral cetirizine and hydroxyzine.',
        [
          ['eGFR (CKD-EPI)', '19 mL/min/1.73 m²', '>90', 'Low'],
          ['Phosphate', '1.42 mmol/L', '0.80–1.50', 'Normal'],
          ['Corrected calcium', '2.31 mmol/L', '2.20–2.60', 'Normal'],
          ['Eosinophils', '0.18 ×10⁹/L', '0.04–0.40', 'Normal'],
        ],
        'Which clinical inference best accounts for the failure of oral antihistamines in this presentation?',
        'CKD-associated pruritus is mediated predominantly via non-histaminergic C-fibre neuropathic and peripheral kappa-opioid pathways rather than mast-cell histamine release',
        'Antihistamines fail in CKD-aP because itch transmission proceeds via non-histaminergic C-fibres and mu/kappa-opioid imbalance; sedating H1-blockers only cause daytime somnolence and falls.',
        'ckd_diag',
        'Normal calcium-phosphate levels do not exclude CKD-aP, and antihistamine non-response is characteristic of non-histaminergic uraemic itch.'
      ),
      f4(
        'mech',
        'Peripheral Kappa-Opioid Receptor Agonism (Difelikefalin)',
        'with severe dialysis-related pruritus is considered for targeted antipruritic pharmacotherapy that avoids central nervous system sedation or abuse liability.',
        [
          ['Worst Itching NRS', '8 / 10', '0–3', 'High'],
          ['Pre-dialysis urea', '23.4 mmol/L', '2.5–7.8', 'High'],
        ],
        'What molecular property enables difelikefalin to suppress uraemic itch without causing central opioid euphoria or respiratory depression?',
        'Hydrophilic D-amino acid peptide structure restricting activity to peripheral sensory neuron and immune-cell kappa-opioid receptors without crossing the blood-brain barrier',
        'Difelikefalin is an all-D-amino acid tetrapeptide selective for peripheral kappa-opioid receptors; minimal blood-brain barrier penetration prevents central dysphoria, hallucinations, or addiction.',
        'ckd_mech',
        'Selective peripheral kappa-opioid agonism restores endogenous antipruritic signalling without central opioid toxicity.'
      ),
      f4(
        'guide',
        'Safe Gabapentinoid Dose Ceiling in Non-Dialysis CKD G4–G5',
        'with CKD G5 non-dialysis (eGFR 13 mL/min/1.73 m²) has severe insomnia-inducing uraemic pruritus despite emollients; oral gabapentin is selected.',
        [
          ['eGFR', '13 mL/min/1.73 m²', '>90', 'Critical'],
          ['Serum creatinine', '378 µmol/L', '60–110', 'High'],
        ],
        'Which initial prescribing strategy aligns with KDIGO 2024 renal stewardship guidance?',
        'Initiate ultra-low-dose gabapentin (e.g. 100 mg every second night or nocturnal low dose) with close review for ataxia, myoclonus, and encephalopathy',
        'Gabapentin is 100% renally excreted unchanged; standard neuropathic starting doses (300 mg TDS) rapidly accumulate in G5 CKD causing asterixis, myoclonus, falls, and obtundation.',
        'ckd_guide',
        'Never start standard-dose gabapentinoids in CKD G4–G5; initiate at 100 mg alternate nights or post-dialysis.'
      ),
      f4(
        'comp',
        'Structured Symptom Assessment & Patient-Reported Outcomes (KDIGO 2024)',
        'attends the multidisciplinary low-clearance clinic with fatigue, restless legs, anorexia, and pruritus despite stable biochemistry.',
        [
          ['eGFR', '16 mL/min/1.73 m²', '>90', 'Low'],
          ['Bicarbonate', '21 mmol/L', '22–29', 'Low'],
        ],
        'How should patient-reported symptom assessment be integrated into routine advanced CKD care?',
        'Deploy validated renal PROM instruments (such as IPOS-Renal or KDQOL) longitudinally alongside biochemical monitoring to guide holistic symptom management',
        'Clinicians systematically under-recognise uraemic symptom burden when relying solely on laboratory panels; KDIGO 2024 recommends routine validated PROM capture.',
        'ckd_comp',
        'Routine validated PROM screening uncovers treatable symptom burden missed by biochemical surveillance alone.'
      ),
    ],
  },
  {
    code: 'ckd_26',
    bucketId: 'chronic_kidney_disease',
    topic: 'Chronic kidney disease',
    syndromeTitle: 'Hyperuricaemia, Gout Flares & Cardiovascular Risk in CKD — CKD-FIX, BADBUGS, Febuxostat CARES/FAST & Allopurinol',
    guidelineIds: ['kdigo_ckd_2024', 'kdoqi_ckd_commentary_2024'],
    pathophysiology:
      'Reduced tubular urate secretion increases serum urate in CKD, causing monosodium urate crystal synovitis; however, Mendelian randomisation and RCTs refute causal CKD progression benefit from treating asymptomatic hyperuricaemia.',
    kdigoRec:
      'KDIGO 2024 recommends against urate-lowering therapy solely to delay CKD progression in asymptomatic hyperuricaemia, while recommending xanthine oxidase inhibition and low-dose colchicine/glucocorticoid (not NSAIDs) for symptomatic gout.',
    euroUsRec:
      'ACR/EULAR and KDOQI support starting low-dose allopurinol (50–100 mg/day in G4) with gradual upward titration to target urate <360 µmol/L, screening HLA-B*58:01 in high-risk ancestries.',
    trialEvidence:
      'CKD-FIX and PERL showed neutral GFR slope outcomes with allopurinol in asymptomatic CKD/DKD; CARES raised cardiovascular signal concerns with febuxostat versus allopurinol, partially tempered by European FAST.',
    facets: [
      f4(
        'diag',
        'Acute Monoarthritis & Colchicine Toxicity Trap in CKD G4',
        'with CKD G4 (eGFR 21 mL/min/1.73 m²) and ciclosporin therapy for prior membranous nephropathy develops acute first-metatarsophalangeal podagra.',
        [
          ['eGFR', '21 mL/min/1.73 m²', '>90', 'Low'],
          ['Serum urate', '590 µmol/L', '200–430', 'High'],
          ['Ciclosporin trough', '118 µg/L', '80–150', 'Normal'],
        ],
        'Which acute flare regimen avoids severe drug-interaction and nephrotoxic morbidity in this patient?',
        'Short-course oral prednisolone (or intra-articular corticosteroid), avoiding both NSAIDs and colchicine co-prescribed with strong P-gp/CYP3A4 inhibitor ciclosporin',
        'Ciclosporin potently inhibits P-glycoprotein and CYP3A4; combined with eGFR 21 mL/min/1.73 m², colchicine precipitates fatal pancytopenia and neuromyopathy, while NSAIDs cause acute-on-chronic AKI.',
        'ckd_diag',
        'Colchicine plus ciclosporin (or clarithromycin) in advanced CKD causes life-threatening pancytopenia and rhabdomyolysis; use corticosteroids.'
      ),
      f4(
        'mech',
        'HLA-B*58:01 Pharmacogenomics & Allopurinol Hypersensitivity Syndrome',
        'of Han Chinese ancestry with CKD G3b (eGFR 34 mL/min/1.73 m²) and recurrent tophaceous gout is evaluated prior to initiating urate-lowering therapy.',
        [
          ['eGFR', '34 mL/min/1.73 m²', '>90', 'Low'],
          ['Serum urate', '615 µmol/L', '200–430', 'High'],
        ],
        'What is the mechanistic rationale for pre-treatment HLA-B*58:01 genotyping and low starting allopurinol doses in CKD?',
        'Renal accumulation of oxypurinol promotes non-covalent presentation on HLA-B*58:01 molecules to cytotoxic CD8+ T cells, triggering SCAR/DRESS/SJS-TEN',
        'Oxypurinol (active metabolite of allopurinol) is renally cleared; high initial plasma oxypurinol concentrations bind HLA-B*58:01 and activate severe cutaneous adverse reactions.',
        'ckd_mech',
        'Screen high-prevalence populations (Han Chinese, Thai, Korean, African descent) for HLA-B*58:01 and start low-dose allopurinol in CKD.'
      ),
      f4(
        'guide',
        'Asymptomatic Hyperuricaemia & CKD Progression (KDIGO 2024)',
        'with hypertensive CKD G3b (eGFR 38 mL/min/1.73 m², uACR 18 mg/mmol) and no history of gout or nephrolithiasis has persistent serum urate 530 µmol/L.',
        [
          ['eGFR', '38 mL/min/1.73 m²', '>90', 'Low'],
          ['Serum urate', '530 µmol/L', '200–430', 'High'],
        ],
        'What management of asymptomatic hyperuricaemia is recommended by KDIGO 2024?',
        'Do not prescribe allopurinol or febuxostat solely to slow CKD progression in patients with asymptomatic hyperuricaemia',
        'KDIGO 2024 explicitly advises against urate-lowering agents to delay CKD progression following neutral RCTs (CKD-FIX, PERL) and potential hypersensitivity risks.',
        'ckd_guide',
        'Asymptomatic hyperuricaemia in CKD is not an indication for xanthine oxidase inhibition.'
      ),
      f4(
        'comp',
        'Interpreting CKD-FIX, PERL & CARES/FAST Trial Evidence',
        'asks whether lowering serum urate from 510 to <300 µmol/L preserves kidney function or reduces cardiovascular mortality in gout-free diabetic CKD.',
        [
          ['eGFR', '42 mL/min/1.73 m²', '>90', 'Low'],
          ['HbA1c', '56 mmol/mol', '<48', 'High'],
        ],
        'Which trial interpretation accurately reflects high-grade randomised nephrology evidence?',
        'Both CKD-FIX and PERL demonstrated no attenuation of eGFR decline with allopurinol versus placebo despite sustained urate lowering',
        'CKD-FIX (stage 3–4 CKD) and PERL (type 1 DKD) conclusively showed identical eGFR slopes between allopurinol and placebo arms over 2–3 years.',
        'ckd_comp',
        'CKD-FIX and PERL proved that urate lowering does not slow eGFR loss in CKD.'
      ),
    ],
  },
  {
    code: 'hd_13',
    bucketId: 'haemodialysis_krt',
    topic: 'Haemodialysis',
    syndromeTitle: 'Incremental Haemodialysis & Preservation of Residual Kidney Function (RKF) — Urea Clearance (Kru), Middle Molecules & Survival',
    guidelineIds: ['kdoqi_vascular_access_2019', 'erbp_era_older_ckd_hdf_2024', 'kdigo_ckd_2024'],
    trialIds: ['trial_ideal', 'trial_hemo'],
    pathophysiology:
      'Residual native kidney function provides continuous tubular secretion of protein-bound uraemic toxins (indoxyl sulfate, p-cresyl sulfate), beta-2-microglobulin catabolism, and volume homeostasis unattainable by intermittent diffusive clearance alone.',
    kdigoRec:
      'Preserve residual kidney function in incident HD patients by avoiding intradialytic hypotension, nephrotoxins (NSAIDs, aminoglycosides), and excessive ultrafiltration, utilizing high-dose loop diuretics between sessions.',
    euroUsRec:
      'KDOQI and European dialysis guidance permit twice-weekly incremental HD ONLY when residual renal urea clearance (Kru) is ≥3.0 mL/min/1.73 m² and rigorously monitored via timed interdialytic urine collections every 1–3 months.',
    trialEvidence:
      'Observational cohorts and pilot RCTs (Vilar et al., TwoPlus rationale) link preserved RKF to lower mortality, reduced erythropoietin requirements, and superior middle-molecule control.',
    facets: [
      f4(
        'diag',
        'Eligibility & Mandatory Surveillance for Twice-Weekly Incremental HD',
        'initiates maintenance haemodialysis with 1.4 L/day urine output and measured residual renal urea clearance (Kru) of 4.1 mL/min/1.73 m²; twice-weekly HD is proposed.',
        [
          ['Residual Kru', '4.1 mL/min/1.73 m²', '≥3.0 for 2×/wk HD', 'Normal'],
          ['24h urine volume', '1,400 mL/24h', '>500', 'Normal'],
          ['Interdialytic weight gain', '1.3 kg', '<4% dry weight', 'Normal'],
        ],
        'What mandatory safety requirement governs safe continuation of a twice-weekly incremental HD prescription?',
        'Serial timed 24–48h interdialytic urine collections every 1–3 months with prompt transition to thrice-weekly HD if Kru falls below 2.0–3.0 mL/min or volume/potassium control deteriorates',
        'Unmonitored loss of Kru on twice-weekly HD causes silent, life-threatening under-dialysis; serial Kru measurement is non-negotiable.',
        'hd_diag',
        'Twice-weekly incremental HD requires Kru ≥3 mL/min plus regular timed urine clearance surveillance.'
      ),
      f4(
        'mech',
        'Clearance of Protein-Bound Uraemic Toxins by Residual Tubular Secretion',
        'on thrice-weekly high-flux HD who recently became anuric develops worsening uraemic anorexia and cognitive slowing despite unchanged spKt/V of 1.45.',
        [
          ['spKt/V', '1.45', '≥1.20', 'Normal'],
          ['24h urine output', '<50 mL', 'Anuric', 'Critical'],
        ],
        'Why does loss of native residual kidney function worsen uraemic toxicity despite an unchanged dialytic spKt/V?',
        'High-albumin-bound toxins (indoxyl sulfate, p-cresyl sulfate) are poorly cleared across dialyser membranes because only the tiny unbound fraction diffuses, whereas native proximal tubules actively secrete them via OAT1/OAT3',
        'Over 90% of indoxyl sulfate and p-cresyl sulfate are albumin-bound; native organic anion transporters strip them from albumin in peritubular capillaries, a process high-flux membranes cannot replicate.',
        'hd_mech',
        'spKt/V tracks small unbound water-soluble urea, missing protein-bound toxins cleared by residual OAT1/OAT3 secretion.'
      ),
      f4(
        'guide',
        'Loop Diuretic Continuation After Starting Haemodialysis',
        'transitions from low-clearance clinic to thrice-weekly HD while passing 1,100 mL urine daily on oral furosemide 160 mg daily.',
        [
          ['Pre-dialysis potassium', '4.8 mmol/L', '3.5–5.5', 'Normal'],
          ['Interdialytic weight gain', '1.4 kg', '<2.5 kg', 'Normal'],
        ],
        'How should oral loop diuretic therapy be managed upon starting maintenance haemodialysis in patients with residual diuresis?',
        'Continue high-dose oral loop diuretics on non-dialysis days to sustain natriuresis, kaliuresis, lower interdialytic weight gain, and lower ultrafiltration rates',
        'Abruptly stopping loop diuretics at HD initiation doubles interdialytic fluid accumulation, forcing high ultrafiltration rates (>10–13 mL/kg/h) that accelerate RKF loss via ischaemic stunning.',
        'hd_guide',
        'Continue loop diuretics in incident HD patients with urine output to limit ultrafiltration-induced renal ischaemia.'
      ),
      f4(
        'comp',
        'Calculating Combined Standard Kt/V (stdKt/V) Across Variable Weekly Schedules',
        'switches from thrice-weekly 4h HD to 4-times-weekly 3.5h home HD while retaining Kru of 2.2 mL/min.',
        [
          ['Schedule', '4 sessions/week × 3.5h', 'Variable', 'Normal'],
          ['Residual Kru', '2.2 mL/min', '0', 'Normal'],
        ],
        'Which adequacy metric permits valid comparison across twice-, thrice-, and four-times-weekly HD schedules alongside residual clearance?',
        'Weekly standard Kt/V (stdKt/V, target ≥2.1–2.3/week minimum ≥2.0), which normalises intermittent peaks into continuous-equivalent weekly urea clearance',
        'Single-pool Kt/V cannot simply be summed across different weekly frequencies because urea removal diminishes exponentially per session; Gotch stdKt/V converts intermittent schedules to continuous weekly equivalence.',
        'hd_comp',
        'Use weekly stdKt/V (target ≥2.1, minimum ≥2.0) rather than raw spKt/V sums when frequency differs from 3×/week.'
      ),
    ],
  },
  {
    code: 'hd_14',
    bucketId: 'haemodialysis_krt',
    topic: 'Haemodialysis',
    syndromeTitle: 'Dialysis-Induced Ischaemic Steal Syndrome (DASS) & Monomelic Neuropathy — DRIL, Banding, RUDI & Limb Salvage',
    guidelineIds: ['kdoqi_vascular_access_2019'],
    pathophysiology:
      'Low-resistance proximal brachial AV fistulae/grafts divert antegrade arterial flow and draw retrograde palmar arch perfusion in patients with diabetic/calcific distal ulnar-radial arteriopathy, causing digital ischaemia or acute vasa nervorum infarction.',
    kdigoRec:
      'Urgent vascular surgical evaluation is mandatory for pale, cold, painful digits or acute sensorimotor hand deficits post-access creation to prevent digital gangrene or irreversible claw-hand.',
    euroUsRec:
      'KDOQI 2019 distinguishes chronic Stage I–IV steal (managed by banding, RUDI, PAI, or DRIL depending on inflow volume) from ischaemic monomelic neuropathy (IMN), which demands immediate emergent access ligation.',
    trialEvidence:
      'Vascular access surgical series confirm DRIL (distal revascularisation and interval ligation) preserves ~80–90% access patency while relieving severe normal-to-moderate-flow brachial steal.',
    facets: [
      f4(
        'diag',
        'Ischaemic Monomelic Neuropathy (IMN) — Surgical Emergency Post-Brachial AVF',
        'with long-standing type 2 diabetes and peripheral neuropathy develops excruciating burning hand pain, intrinsic hand weakness, wrist drop, and global median/ulnar/radial sensory loss 3 hours after left brachiocephalic AVF creation despite a warm hand and palpable radial pulse.',
        [
          ['Post-op timing', '3 hours post-brachial AVF', 'Immediate', 'Critical'],
          ['Radial pulse', 'Palpable / warm skin', 'Present', 'Normal'],
          ['Motor exam', 'Intrinsic hand & wrist weakness', 'Intact', 'Critical'],
        ],
        'What is the diagnosis and immediate limb-saving intervention?',
        'Ischaemic monomelic neuropathy (acute vasa nervorum watershed infarction of median, ulnar, and radial nerves) — emergent surgical ligation of the AVF',
        'IMN presents within hours of brachial access surgery in diabetics with severe neuropathic pain and pan-nerve motor palsy despite preserved distal skin warmth; delaying AVF ligation causes permanent paralysis.',
        'hd_diag',
        'Acute sensorimotor paralysis hours after brachial AVF with a warm hand is IMN — ligate the access immediately.'
      ),
      f4(
        'mech',
        'Haemodynamics of DRIL vs Precision Banding in Brachial Steal',
        'with a mature brachiocephalic AVF develops rest pain and a necrotic fingertip ulcer (Stage IV DASS); duplex shows access flow (Qa) 1,050 mL/min and retrograde distal brachial flow.',
        [
          ['Access flow (Qa)', '1,050 mL/min', '600–1,500', 'Normal'],
          ['Digital brachial index', '0.32 (augments to 0.85 with AVF compression)', '>0.60', 'Critical'],
        ],
        'Why is Distal Revascularisation and Interval Ligation (DRIL) preferred over tight inflow banding when Qa is normal (1,050 mL/min)?',
        'Interval ligation of the native artery just distal to the anastomosis abolishes retrograde steal while the bypass conduit restores high-pressure antegrade forearm perfusion without throttling AVF flow into thrombosis',
        'Banding a normal-flow (1,000 mL/min) fistula reduces Qa into the thrombotic range (<500 mL/min); banding or RUDI is reserved for high-flow steal (Qa >1,800–2,000 mL/min).',
        'hd_mech',
        'Use DRIL for severe steal with normal Qa (~800–1,200 mL/min) and flow-reduction (banding/RUDI) when Qa is excessive (>1.8–2.0 L/min).'
      ),
      f4(
        'guide',
        'Staging Dialysis Access-Associated Steal Syndrome (KDOQI 2019)',
        'reports mild hand coolness and tingling exclusively during the final hour of haemodialysis without rest pain, motor weakness, or trophic skin changes; digital pressures are mildly reduced.',
        [
          ['Access flow (Qa)', '920 mL/min', '600–1,500', 'Normal'],
          ['Clinical stage', 'Stage I–IIa mild intradialytic coolness', 'Stage I–IV', 'Low'],
        ],
        'What management is recommended by KDOQI 2019 for Stage I mild steal without rest pain or tissue loss?',
        'Conservative management with a warm glove during dialysis, blood pressure/ultrafiltration optimisation, and close clinical surveillance for progression',
        'Stage I mild coolness/paraesthesia without rest pain or ulceration frequently improves as collateral forearm arteries remodel; premature surgery risks unnecessary access loss.',
        'hd_guide',
        'Stage I mild steal requires conservative warmth and close monitoring; Stages III (rest pain) and IV (tissue loss) require urgent surgical revascularisation.'
      ),
      f4(
        'comp',
        'High-Flow Megafistula & Proximalisation of Arterial Inflow (PAI)',
        'with a giant aneurysmal brachiocephalic AVF presents with hand ischaemia AND exertional dyspnoea; duplex reveals Qa 2,900 mL/min and cardiopulmonary recirculation ratio (Qa/CO) of 38%.',
        [
          ['Access flow (Qa)', '2,900 mL/min', '600–1,500', 'Critical'],
          ['Qa / Cardiac Output', '38%', '<20–30%', 'Critical'],
          ['NT-proBNP', '14,800 ng/L', '<400', 'High'],
        ],
        'Which surgical strategy addresses BOTH distal steal and high-output cardiac overload while preserving autogenous access?',
        'Revision Using Distal Inflow (RUDI) or precision Miller banding to step down inflow from the brachial artery to a smaller radial/proximal forearm inflow, reducing Qa toward 800–1,000 mL/min',
        'When Qa >2.0–2.5 L/min and Qa/CO >30%, DRIL leaves the massive cardiac shunt untouched; RUDI or calibrated banding reduces Qa, relieving both cardiac volume overload and steal.',
        'hd_comp',
        'Qa >2 L/min or Qa/CO >30% causes high-output heart failure and high-flow steal — treat with RUDI or calibrated inflow reduction.'
      ),
    ],
  },
  {
    code: 'hd_15',
    bucketId: 'haemodialysis_krt',
    topic: 'Haemodialysis',
    syndromeTitle: 'Dialysis-Related Amyloidosis (Beta-2-Microglobulin), Acquired Cystic Kidney Disease (ACKD) & Sclerosing Complications',
    guidelineIds: ['erbp_era_older_ckd_hdf_2024', 'kdigo_ckd_2024'],
    trialIds: ['trial_hemo', 'trial_convince'],
    pathophysiology:
      'After >7–10 years of KRT without native clearance, retained 11.8-kDa beta-2-microglobulin undergoes AGE modification and deposits in osteoarticular synovium, transverse carpal ligaments, and cervical spine discs.',
    kdigoRec:
      'Prevent and slow beta-2-microglobulin amyloidosis using biocompatible high-flux synthetic membranes, ultrapure dialysate (<0.03 EU/mL endotoxin), high-volume online HDF, or kidney transplantation.',
    euroUsRec:
      'ERA/ERBP highlights destructive spondyloarthropathy and subchondral bone cysts on long-vintage HD and recommends targeted cross-sectional imaging when long-term dialysis patients develop unexplained gross haematuria (ACKD-associated RCC).',
    trialEvidence:
      'HEMO secondary analyses showed serum beta-2-microglobulin strongly predicted mortality, while CONVINCE confirmed survival benefit with high-volume post-dilution HDF (≥23 L/session) enhancing middle-molecule convection.',
    facets: [
      f4(
        'diag',
        'Destructive Spondyloarthropathy & Scapulohumeral Periarthritis on Long-Vintage HD',
        'on maintenance haemodialysis for 14 years presents with bilateral nocturnal median nerve paraesthesiae, shoulder pad thickening, and neck pain; cervical MRI shows C5–C6 intervertebral disc narrowing with adjacent vertebral erosion lacking paravertebral abscess or fever.',
        [
          ['Dialysis vintage', '14 years (anuric)', 'Long-term', 'High'],
          ['CRP', '6 mg/L', '<5', 'Normal'],
          ['Pre-dialysis beta-2-microglobulin', '39 mg/L', '1.0–2.4', 'High'],
        ],
        'What is the most likely unifying diagnosis?',
        'Beta-2-microglobulin dialysis-related amyloidosis causing carpal tunnel syndrome and destructive cervical spondyloarthropathy',
        'Classic triad of long-vintage DRA: bilateral carpal tunnel syndrome, bilateral shoulder periarthritis/subchondral femoral neck cysts, and destructive cervical spondyloarthropathy mimicking discitis.',
        'hd_diag',
        'Cervical destructive spondyloarthropathy + carpal tunnel + shoulder cysts after >10 years on HD = beta-2-microglobulin amyloidosis.'
      ),
      f4(
        'mech',
        'Molecular Weight & Ultrapure Dialysate Role in Beta-2-Microglobulin Pathogenesis',
        'is transitioned from standard low-flux cellulosic membranes (historical transfer) to synthetic high-flux polysulfone online HDF with ultrapure water.',
        [
          ['Beta-2-microglobulin MW', '11,800 Da', 'Middle molecule', 'High'],
          ['Dialysate endotoxin', '<0.01 EU/mL', '<0.03 ultrapure', 'Normal'],
        ],
        'How do ultrapure dialysate and convective high-volume HDF synergistically attenuate dialysis-related amyloidosis?',
        'Convective filtration removes 11.8-kDa beta-2-microglobulin across high-sieving pores while ultrapure dialysate prevents bacterial endotoxin-driven monocyte IL-1/TNF stimulation of beta-2-microglobulin synthesis and tissue deposition',
        'Low-flux membranes cannot pass 11.8-kDa proteins, and contaminated dialysate back-filtrates endotoxin fragments that activate monocytes to upregulate beta-2-microglobulin and amyloid fibrillogenesis.',
        'hd_mech',
        'DRA prevention requires both convective middle-molecule removal (high-flux/HDF) and ultrapure dialysate to suppress monocyte inflammation.'
      ),
      f4(
        'guide',
        'Acquired Cystic Kidney Disease (ACKD) & Renal Cell Carcinoma Surveillance',
        'on haemodialysis for 9 years due to hypertensive nephrosclerosis presents with painless visible haematuria and an unexpected rise in haemoglobin from 106 to 144 g/L despite stopping darbepoetin.',
        [
          ['Haemoglobin', '144 g/L (off ESA)', '100–120', 'High'],
          ['Dialysis vintage', '9 years', 'Long-term', 'High'],
        ],
        'What pathology must be urgently excluded by contrast-enhanced CT of the native kidneys?',
        'Renal cell carcinoma arising within acquired cystic kidney disease (ACKD), producing paraneoplastic erythropoietin',
        'Up to 50–80% of patients on dialysis >5–10 years develop ACKD in shrunken native kidneys, carrying a 4–7× increased risk of papillary/clear-cell RCC that can secrete autonomous EPO.',
        'hd_guide',
        'Haematuria, flank pain, or unexplained spontaneous polycythaemia on long-vintage HD mandates CT exclusion of ACKD-associated RCC.'
      ),
      f4(
        'comp',
        'Definitive Disease Modification After Kidney Transplantation',
        'with disabling beta-2-microglobulin arthropathy and bilateral carpal tunnel syndrome receives a deceased-donor kidney transplant achieving eGFR 58 mL/min/1.73 m².',
        [
          ['Post-transplant eGFR', '58 mL/min/1.73 m²', '>60', 'Normal'],
          ['Serum beta-2-microglobulin', '2.8 mg/L', '1.0–2.4', 'High'],
        ],
        'What is the expected clinical and radiological trajectory of dialysis-related amyloidosis after successful transplantation?',
        'Rapid symptomatic relief of joint pain and stiffness within weeks (aided by normalisation of beta-2-microglobulin and immunosuppression), though pre-existing subchondral bone cysts rarely regress completely',
        'Kidney transplantation restores continuous glomerular filtration and proximal tubular catabolism of beta-2-microglobulin, halting new fibril deposition and rapidly alleviating synovitis.',
        'hd_comp',
        'Transplantation halts DRA progression and rapidly relieves arthralgia, although established bone cysts persist radiographically.'
      ),
    ],
  },
  {
    code: 'hd_16',
    bucketId: 'haemodialysis_krt',
    topic: 'Haemodialysis',
    syndromeTitle: 'Extracorporeal Toxicology — Toxic Alcohols (Methanol, Ethylene Glycol), Lithium, Salicylate & Metformin/Dabigatran Clearance',
    guidelineIds: ['kdigo_aki_2012', 'kdigo_ckd_2024'],
    pathophysiology:
      'A poison is efficiently dialysable only when it combines low molecular weight (<500–2,000 Da), low plasma protein binding (<80%), small volume of distribution (<1.0 L/kg), and low endogenous systemic clearance.',
    kdigoRec:
      'EXTRIP and KDIGO recommend intermittent high-flux haemodialysis OVER CRRT in acute life-threatening dialysable poisonings because IHD achieves 4–6× faster solute clearance per hour.',
    euroUsRec:
      'Monitor for post-dialysis rebound (especially lithium and dabigatran) as intracellular or tissue-compartment stores redistribute back into plasma over 6–12 hours post-HD.',
    trialEvidence:
      'EXTRIP consortium guidelines establish precise serum concentration and metabolic thresholds for lithium, salicylates, methanol, ethylene glycol, metformin-associated lactic acidosis (MALA), and dabigatran.',
    facets: [
      f4(
        'diag',
        'Toxic Alcohol Ingestion — Osmolal Gap to High-Anion-Gap Acidosis Transition',
        'is brought to the emergency department obtunded with Kussmaul breathing, papilloedema ("snowfield" visual loss), and envelope-shaped absent urinary crystals; measured serum osmolality is 342 mOsm/kg.',
        [
          ['Arterial pH', '7.04', '7.35–7.45', 'Critical'],
          ['Bicarbonate', '6 mmol/L', '22–26', 'Critical'],
          ['Anion gap', '31 mmol/L', '8–12', 'Critical'],
          ['Calculated osmolal gap', '38 mOsm/kg', '<10', 'Critical'],
        ],
        'What combination of immediate antidotal and extracorporeal therapy is indicated?',
        'Immediate alcohol dehydrogenase blockade with intravenous fomepizole (dose-increased during HD), intravenous folinic acid, and urgent high-efficiency intermittent haemodialysis',
        'Visual disturbance/optic disc hyperaemia plus severe HAGMA and high osmolal gap indicates methanol poisoning (formic acid retinal toxicity); fomepizole is itself dialysed and requires q4h dosing on IHD.',
        'hd_diag',
        'Methanol poisoning causes formic acid optic neuropathy: treat immediately with fomepizole (q4h during HD), folinic acid, and intermittent HD.'
      ),
      f4(
        'mech',
        'Pharmacokinetic Determinants of Dialysability & Post-HD Lithium Rebound',
        'with chronic bipolar disorder develops coarse tremor, ataxia, dysarthria, and AKI (creatinine 265 µmol/L) with serum lithium 3.4 mmol/L; a 4-hour IHD session lowers lithium to 0.7 mmol/L, but 8 hours later confusion recurs and lithium is 1.9 mmol/L.',
        [
          ['Initial lithium', '3.4 mmol/L', '0.6–1.0', 'Critical'],
          ['Immediate post-HD lithium', '0.7 mmol/L', '0.6–1.0', 'Normal'],
          ['8h post-HD lithium', '1.9 mmol/L', '0.6–1.0', 'High'],
        ],
        'What pharmacokinetic mechanism explains this 8-hour post-dialysis lithium rebound?',
        'Rapid extracellular lithium clearance by IHD outpaces slow efflux of lithium across neuronal and intracellular sodium channels, causing post-HD equilibration rebound from intracellular compartments',
        'Lithium (7 Da, 0% protein bound) clears rapidly from plasma during IHD, but slow transcellular equilibration from brain and muscle produces classic 6–12h rebound requiring extended HD or follow-up CRRT/repeat IHD.',
        'hd_mech',
        'Always recheck serum lithium 6–12h after stopping IHD to detect intracellular-to-plasma rebound.'
      ),
      f4(
        'guide',
        'Modality Choice in Acute Life-Threatening Poisoning (EXTRIP)',
        'presents with severe acute salicylate poisoning (serum salicylate 6.8 mmol/L [94 mg/dL], tinnitus, hyperpnoea, pH 7.26, early pulmonary oedema) and blood pressure 105/65 mmHg.',
        [
          ['Serum salicylate', '6.8 mmol/L', '<2.2 therapeutic', 'Critical'],
          ['Arterial pH', '7.26 (acidaemia accelerates CNS salicylate entry)', '7.35–7.45', 'Critical'],
        ],
        'Which extracorporeal modality and adjunctive metabolic measure are recommended by EXTRIP?',
        'Urgent intermittent haemodialysis (providing rapid salicylate removal and acidaemia correction) alongside intravenous sodium bicarbonate systemic/urinary alkalinisation to prevent non-ionised CNS salicylate trapping',
        'Acidaemia shifts salicylate to its lipid-soluble non-ionised form, driving fatal cerebral oedema; IHD removes salicylate 4–5× faster than CRRT while correcting acidaemia.',
        'hd_guide',
        'Prefer intermittent HD over CRRT whenever haemodynamically feasible in acute salicylate, methanol, ethylene glycol, or lithium toxicity.'
      ),
      f4(
        'comp',
        'Metformin-Associated Lactic Acidosis (MALA) & Non-Dialysable Overdoses',
        'with gastroenteritis-induced AKI while taking metformin 1 g BD presents shocked (pH 6.89, lactate 19.4 mmol/L, creatinine 610 µmol/L) alongside another ICU patient with tricyclic antidepressant (amitriptyline) coma.',
        [
          ['MALA arterial pH', '6.89', '7.35–7.45', 'Critical'],
          ['Lactate', '19.4 mmol/L', '0.5–2.0', 'Critical'],
        ],
        'Why does extracorporeal KRT rescue metformin-associated lactic acidosis yet provide zero benefit in tricyclic antidepressant overdose?',
        'Metformin is small (165 Da) and 0% protein-bound (allowing HD/CRRT to clear metformin and correct lethal acidaemia), whereas tricyclics have huge volumes of distribution (15–40 L/kg) and >90% alpha-1-acid glycoprotein binding',
        'EXTRIP recommends ECTR in severe MALA (lactate >20 mmol/L or pH ≤7.0) to clear accumulated metformin and buffer pH, whereas lipophilic, highly tissue-bound TCAs, digoxin, and calcium-channel blockers are non-dialysable.',
        'hd_comp',
        'Metformin is unbound and dialysable in severe MALA (pH ≤7.0 / lactate >20); TCAs, digoxin, and beta-/calcium-blockers (except atenolol/sotalol) have large Vd/high binding and are non-dialysable.'
      ),
    ],
  },
  {
    code: 'hd_17',
    bucketId: 'haemodialysis_krt',
    topic: 'Haemodialysis',
    syndromeTitle: 'Volume Assessment on Haemodialysis — Lung Ultrasound B-Lines (LUST), Bioimpedance Spectroscopy & Dry-Weight Probing (DRIP)',
    guidelineIds: ['kdigo_bp_2021', 'erbp_era_older_ckd_hdf_2024'],
    pathophysiology:
      'Auscultation and pedal oedema correlate poorly with extravascular lung water and central blood volume in ESKD; subclinical volume overload drives left ventricular hypertrophy, whereas over-aggressive dry-weight probing causes access thrombosis and RKF loss.',
    kdigoRec:
      'Combine clinical history, post-dialysis orthostatic blood pressure, dietary sodium restriction (<2 g/day sodium), and objective volume adjuncts when probing target dry weight.',
    euroUsRec:
      'ERA/ERBP reviews bedside lung ultrasound (B-line comet-tail quantification) and multifrequency bioimpedance spectroscopy (BCM overhydration index) as superior markers of interstitial congestion over physical examination alone.',
    trialEvidence:
      'DRIP showed dry-weight reduction lowered ambulatory BP by ~7/3 mmHg but increased intradialytic cramps/access events; LUST demonstrated lung ultrasound safely reduces recurrent decompensated heart failure/hypotension episodes despite neutral primary composite.',
    facets: [
      f4(
        'diag',
        'Discordance Between Pedal Oedema, Auscultation & Lung Ultrasound B-Lines',
        'on thrice-weekly HD has persistent interdialytic hypertension (ambulatory BP 166/94 mmHg) with completely clear lung auscultation and zero ankle oedema, yet 28-zone pre-dialysis lung ultrasound reveals 34 bilateral B-lines.',
        [
          ['44h Ambulatory BP', '166/94 mmHg', '<130/80', 'High'],
          ['Lung ultrasound B-lines', '34 (severe congestion >30)', '<5', 'Critical'],
          ['Pedal oedema / crackles', 'Absent', 'Absent', 'Normal'],
        ],
        'What does this LUST-cohort clinicopathological discordance demonstrate?',
        'Crackles and pedal oedema are insensitive for moderate-to-severe pulmonary interstitial congestion on HD; gradual downward dry-weight probing and sodium restriction are indicated',
        'In the LUST study, >50% of HD patients with severe ultrasound lung congestion (>30 B-lines) had completely normal lung auscultation and no peripheral oedema.',
        'hd_diag',
        'Normal auscultation and absent ankle oedema do not exclude severe pulmonary congestion on HD; lung ultrasound B-lines detect subclinical interstitial fluid.'
      ),
      f4(
        'mech',
        'Plasma Refill Rate vs Ultrafiltration Rate & Relative Blood Volume Monitoring',
        'gains 4.4 kg over the 68-hour long interdialytic weekend (dry weight 68 kg) and develops nadir BP 78/46 mmHg with yawning and abdominal cramps at hour 3 of a 4-hour HD session.',
        [
          ['Calculated UF rate', '16.2 mL/kg/h', '<10–13 mL/kg/h', 'Critical'],
          ['Intradialytic nadir BP', '78/46 mmHg', '≥90 systolic', 'Critical'],
        ],
        'What physiological mismatch triggers this intradialytic collapse?',
        'Intravascular ultrafiltration rate (16.2 mL/kg/h) exceeds transcapillary interstitial-to-plasma Starling refill capacity, causing central hypovolaemia and Bezold-Jarisch splanchnic/myocardial stunning despite residual tissue oedema',
        'Even when total body water is expanded, plasma volume is only ~3 L; removing >13 mL/kg/h outstrips interstitial capillary refill (~5–8 mL/kg/h), causing intravascular collapse.',
        'hd_mech',
        'Keep ultrafiltration rate <10–13 mL/kg/h; extend session time or add an extra ultrafiltration session rather than exceeding capillary refill.'
      ),
      f4(
        'guide',
        'Distinguishing Volume-Mediated Hypertension from Intradialytic Hypertension',
        'consistently starts HD with BP 142/82 mmHg and finishes HD with BP 178/98 mmHg despite 2.2 L ultrafiltration, while taking atenolol and lisinopril pre-dialysis.',
        [
          ['Pre-HD BP', '142/82 mmHg', '<140/90', 'High'],
          ['Post-HD BP', '178/98 mmHg (>10 mmHg systolic rise)', '<130/80', 'Critical'],
        ],
        'Which pathophysiological mechanisms and therapeutic adjustments address paradoxical intradialytic hypertension?',
        'Probe for covert chronic volume overload, switch highly dialysable antihypertensives (atenolol/lisinopril) to non-dialysable carvedilol or ARB, and avoid high dialysate-to-serum sodium gradients that stimulate endothelin-1 surge',
        'Intradialytic BP rise >10 mmHg predicts mortality and results from covert extracellular volume excess, endothelial endothelin-1 release, positive sodium balance, and dialytic removal of water-soluble antihypertensives.',
        'hd_guide',
        'Treat paradoxical intradialytic hypertension by probing dry weight, lowering dialysate sodium, and switching from dialysable atenolol/lisinopril to carvedilol/ARB.'
      ),
      f4(
        'comp',
        'Hazards of Over-Aggressive Dry-Weight Probing (DRIP & HEMO Insights)',
        'undergoes rapid 2.5 kg target weight reduction over 2 weeks to normalise BP without changing antihypertensives; post-HD fatigue worsens and arteriovenous graft thrill disappears overnight.',
        [
          ['Post-HD standing BP', '88/54 mmHg', '>110/70', 'Critical'],
          ['Residual urine output', 'Dropped from 700 to 100 mL/d', 'Preserved', 'Critical'],
        ],
        'Which dual complications are classic consequences of probing below true physiological euvolaemia?',
        'Vascular access thrombosis (especially PTFE grafts and borderline AVFs) and accelerated permanent loss of residual kidney function',
        'The DRIP trial and observational registries show rapid excessive dry-weight reduction increases intradialytic hypotension, vascular access thrombosis, cerebral/mesenteric hypoperfusion, and abrupt loss of RKF.',
        'hd_comp',
        'Adjust dry weight incrementally (0.2–0.5 kg per session) to avoid access thrombosis and ischaemic loss of residual diuresis.'
      ),
    ],
  },
  {
    code: 'hd_18',
    bucketId: 'haemodialysis_krt',
    topic: 'Haemodialysis',
    syndromeTitle: 'Infection Control & Blood-Borne Viruses on Haemodialysis — HBV Dedicated Isolation vs HCV Standard Precautions, VRE & Endotoxin Pyrogenic Reactions',
    guidelineIds: ['kdigo_ckd_2024', 'erbp_era_older_ckd_hdf_2024'],
    pathophysiology:
      'Hepatitis B virus persists stably on environmental surfaces for >7 days at massive viral titres (10⁸–10⁹ virions/mL) even without visible blood, whereas Hepatitis C and HIV are far less environmentally stable and have lower titres.',
    kdigoRec:
      'KDIGO HCV and Dialysis Infection Guidelines mandate strict dedicated room AND dedicated dialysis machine isolation for HBsAg-positive patients, whereas HCV-positive and HIV-positive patients do NOT require dedicated isolation rooms when strict universal blood-borne precautions are enforced.',
    euroUsRec:
      'UKKA and CDC require routine monthly-to-quarterly HBsAg/ALT/anti-HCV surveillance, anti-HBs titre maintenance ≥10 IU/L with booster doses, andpan-genotypic DAA cure (glecaprevir/pibrentasvir or sofosbuvir/velpatasvir) for HCV.',
    trialEvidence:
      'EXPEDITION-4 proved 98% SVR12 cure with 12-week glecaprevir/pibrentasvir in CKD G4–G5D without ribavirin or renal dose adjustment.',
    facets: [
      f4(
        'diag',
        'Facility Isolation Policy — HBsAg-Positive vs Anti-HCV/HCV-RNA-Positive Patients',
        'transfers into a satellite haemodialysis unit with chronic Hepatitis C (HCV RNA 1.2 × 10⁶ IU/mL, HBsAg negative, HIV negative), while a second transfer patient is HBsAg-positive.',
        [
          ['Patient 1', 'HCV RNA positive / HBsAg negative', 'Negative', 'High'],
          ['Patient 2', 'HBsAg positive', 'Negative', 'Critical'],
        ],
        'Which machine and room allocation policy accords with KDIGO and CDC/UKKA haemodialysis infection-control standards?',
        'Isolate the HBsAg-positive patient in a separate room with a dedicated HD machine and dedicated staff during that shift; dialyse the HCV-positive patient in the main bay using strict universal precautions and external surface disinfection (no dedicated room required)',
        'HBV environmental stability requires physical room and machine segregation; isolating HCV patients without HBV co-infection is unnecessary and risks cross-infecting HCV patients with different HCV genotypes if precautions lapse.',
        'hd_diag',
        'HBsAg+ requires a dedicated isolation room + dedicated machine; HCV+ and HIV+ require universal precautions on standard machines, NOT isolation rooms.'
      ),
      f4(
        'mech',
        'Distinguishing Intradialytic Endotoxin Pyrogenic Reaction from CRBSI',
        'dialysing via a mature native radiocephalic AVF (no central venous catheter) is afebrile pre-HD, develops rigors and temperature 38.9°C 45 minutes into high-flux HD along with two neighbouring patients on the same water loop, and defervesces spontaneously 2 hours post-HD with negative blood cultures.',
        [
          ['Access type', 'Mature native AVF (non-inflamed)', 'AVF', 'Normal'],
          ['Cluster pattern', '3 patients on same RO distribution loop', '0', 'Critical'],
          ['Blood cultures', 'Sterile at 48 hours', 'Negative', 'Normal'],
        ],
        'What is the most likely cause of this cluster of self-limiting intradialytic febrile reactions?',
        'Dialysate endotoxin back-filtration across high-flux membranes from biofilm contamination of the reverse-osmosis water loop or bicarbonate concentrate system',
        'Afebrile pre-HD onset of rigors during high-flux HD across multiple stations with sterile blood cultures indicates transmembrane pyrogen/endotoxin passage; halt use of the loop and sample water for CFU (<100 CFU/mL; <0.1 CFU/mL ultrapure) and LAL endotoxin (<0.25 EU/mL; <0.03 EU/mL ultrapure).',
        'hd_mech',
        'Clustered intradialytic rigors in AVF patients with negative blood cultures = water/bicarbonate loop endotoxin pyrogenic reaction until proven otherwise.'
      ),
      f4(
        'guide',
        'Hepatitis B Vaccination Schedule & Booster Threshold on Haemodialysis',
        'on maintenance HD completed a 4-dose high-strength (40 µg or adjuvanted) Hepatitis B vaccine series 12 months ago; annual surveillance shows anti-HBs titre has declined from 85 IU/L to 7 IU/L.',
        [
          ['Anti-HBs antibody', '7 IU/L', '≥10 IU/L protective', 'Low'],
          ['HBsAg & anti-HBc', 'Negative', 'Negative', 'Normal'],
        ],
        'What action is indicated for this decline in anti-HBs concentration?',
        'Administer a single booster dose of high-dose/adjuvanted Hepatitis B vaccine to restore seroprotective anti-HBs ≥10 IU/L',
        'Unlike immunocompetent hosts who retain anamnestic protection below 10 IU/L, uraemic immune dysfunction impairs memory B/T responses; HD patients require annual anti-HBs checks and a booster whenever anti-HBs drops <10 IU/L.',
        'hd_guide',
        'Check anti-HBs annually on HD and administer a booster dose whenever titres fall below 10 IU/L.'
      ),
      f4(
        'comp',
        'Direct-Acting Antiviral Cure of Hepatitis C on Maintenance Haemodialysis',
        'on thrice-weekly HD has chronic genotype 3 Hepatitis C with compensated F2 fibrosis (ALT 54 U/L, HCV RNA 8.4 × 10⁵ IU/mL) and is being worked up for kidney transplantation.',
        [
          ['HCV Genotype', 'Genotype 3 (compensated F2)', 'Negative', 'High'],
          ['eGFR', 'Dialysis-dependent', 'ESKD', 'Critical'],
        ],
        'Which ribavirin-free pan-genotypic DAA regimen is approved and recommended on maintenance haemodialysis?',
        'Oral glecaprevir/pibrentasvir (hepatobiliary clearance, 8–12 weeks) without dose reduction or ribavirin',
        'Glecaprevir/pibrentasvir undergoes <1% renal excretion (EXPEDITION-4) and achieves >97% SVR12 across genotypes 1–6 in ESKD without haemolytic ribavirin anaemia; sofosbuvir/velpatasvir is also now licensed in ESKD.',
        'hd_comp',
        'Pan-genotypic glecaprevir/pibrentasvir requires no renal dose adjustment on HD and avoids ribavirin-induced severe haemolysis.'
      ),
    ],
  },
];

export const U08A_BLUEPRINTS = compileOntologyUnits(U08A_UNITS);
