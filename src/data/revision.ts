import { type FlashcardItem, type PathologyAtlasEntry } from '../types/nephrology';

export const INITIAL_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc_1',
    topic: 'AKI and acute kidney disease',
    subtopic: 'KDIGO AKI Staging',
    difficulty: 'Intermediate',
    front: 'What serum creatinine and urine output thresholds define KDIGO Stage 3 AKI?',
    back: 'SCr ≥3.0× baseline, SCr ≥353.6 µmol/L (4.0 mg/dL), initiation of KRT, or urine output <0.3 mL/kg/h for ≥24 h (or anuria ≥12 h).',
    detailedExplanation:
      'KDIGO 2012 AKI staging assigns the highest stage met by either creatinine or urine output. Stage 3 also includes eGFR <35 mL/min/1.73m² in patients under 18 years.',
    guidelineAnchor: 'KDIGO 2012 AKI Guideline',
    guidelineId: 'kdigo_aki_2012',
    evidenceVersion: '2012',
    sourceType: 'curated',
    verificationStatus: 'Verified & Approved',
    isAiGenerated: false,
  },
  {
    id: 'fc_2',
    topic: 'Chronic kidney disease',
    subtopic: 'SGLT2 Inhibitor Initiation & Continuation',
    difficulty: 'Intermediate',
    front: 'At what eGFR threshold does KDIGO 2024 recommend initiating an SGLT2 inhibitor in CKD, and when should it be stopped?',
    back: 'Initiate at eGFR ≥20 mL/min/1.73m² (T2DM+CKD, or non-diabetic CKD with uACR ≥200 mg/g or HF); continue even if eGFR falls <20 until dialysis or transplantation.',
    detailedExplanation:
      'Based on CREDENCE, DAPA-CKD, and EMPA-KIDNEY, an initial reversible haemodynamic eGFR dip (typically <30%) is expected and is not an indication to discontinue therapy.',
    guidelineAnchor: 'KDIGO 2024 CKD Guideline Rec 3.7.1',
    guidelineId: 'kdigo_ckd_2024',
    evidenceVersion: '2024',
    sourceType: 'curated',
    verificationStatus: 'Verified & Approved',
    isAiGenerated: false,
  },
  {
    id: 'fc_3',
    topic: 'Electrolyte disorders',
    subtopic: 'Hyponatraemia Correction Ceiling',
    difficulty: 'Intermediate',
    front: 'What is the ERBP/ESE maximum safe serum sodium rise in the first 24 hours when treating chronic hypotonic hyponatraemia?',
    back: 'Maximum ≤10 mmol/L in the first 24 hours and ≤8 mmol/L per 24 hours thereafter (target ≤6–8 mmol/L/24 h in high-ODS-risk patients).',
    detailedExplanation:
      'Patients with Na+ <105 mmol/L, alcohol misuse, malnutrition, hypokalaemia, or cirrhosis face extreme osmotic demyelination risk and require proactive desmopressin clamp or D5W re-lowering if overcorrection occurs.',
    guidelineAnchor: 'ERBP/ESE 2014 Hyponatraemia Guideline',
    guidelineId: 'erbp_ese_hyponatraemia_2014',
    evidenceVersion: '2014',
    sourceType: 'curated',
    verificationStatus: 'Verified & Approved',
    isAiGenerated: false,
  },
  {
    id: 'fc_4',
    topic: 'Peritoneal dialysis',
    subtopic: 'ISPD Peritonitis Diagnostic Criteria',
    difficulty: 'Intermediate',
    front: 'Which three criteria establish a diagnosis of PD-associated peritonitis under ISPD 2022 guidelines?',
    back: 'At least 2 of 3: (1) clinical features (abdominal pain/cloudy effluent), (2) effluent WBC >100/µL with >50% PMNs after ≥2 h dwell, (3) positive effluent culture.',
    detailedExplanation:
      'Empiric intraperitoneal antibiotics covering both Gram-positive (vancomycin or 1st-gen cephalosporin) and Gram-negative (3rd-gen cephalosporin or aminoglycoside) organisms must start immediately after sampling.',
    guidelineAnchor: 'ISPD 2022 Peritonitis Guidelines',
    guidelineId: 'ispd_peritonitis_2022',
    evidenceVersion: '2022',
    sourceType: 'curated',
    verificationStatus: 'Verified & Approved',
    isAiGenerated: false,
  },
  {
    id: 'fc_5',
    topic: 'Hypertension',
    subtopic: 'CKD Blood Pressure Targets',
    difficulty: 'Advanced',
    front: 'How do KDIGO 2021 and ESH 2023/ESC 2024 differ on target systolic blood pressure in non-dialysis CKD?',
    back: 'KDIGO 2021 suggests SBP <120 mmHg using standardised office measurement; ESH 2023 recommends <130/80 mmHg (avoiding <120/70) and ESC 2024 targets 120–129 mmHg if tolerated.',
    detailedExplanation:
      'KDIGO 2021 relies heavily on SPRINT standardised unattended/attended office measurements; routine casual clinic readings are often 10–15 mmHg higher and risk orthostasis if pushed below 120 mmHg.',
    guidelineAnchor: 'KDIGO 2021 BP in CKD vs ESH 2023 / ESC 2024',
    guidelineId: 'kdigo_bp_2021',
    evidenceVersion: '2021',
    sourceType: 'curated',
    verificationStatus: 'Verified & Approved',
    isAiGenerated: false,
  },
  {
    id: 'fc_6',
    topic: 'Diabetic kidney disease',
    subtopic: 'Four Pillars of DKD Management',
    difficulty: 'Intermediate',
    front: 'What are the four evidence-based cardiorenal drug pillars for type 2 diabetes with albuminuric CKD?',
    back: '1. Maximally tolerated RASi (ACEi/ARB); 2. SGLT2 inhibitor; 3. Non-steroidal MRA (finerenone); 4. GLP-1 receptor agonist (semaglutide, FLOW trial).',
    detailedExplanation:
      'Finerenone (FIDELIO-DKD/FIGARO-DKD) requires baseline K+ ≤4.8 mmol/L and eGFR ≥25 mL/min/1.73m²; FLOW confirmed a 24% relative reduction in major kidney events with semaglutide 1.0 mg weekly.',
    guidelineAnchor: 'KDIGO 2022 Diabetes in CKD & FLOW 2024',
    guidelineId: 'kdigo_dm_2022',
    evidenceVersion: '2022',
    sourceType: 'curated',
    verificationStatus: 'Verified & Approved',
    isAiGenerated: false,
  },
  {
    id: 'fc_7',
    topic: 'Haemodialysis',
    subtopic: 'High-Volume Online Haemodiafiltration',
    difficulty: 'Advanced',
    front: 'What convection volume threshold achieved all-cause mortality reduction in the CONVINCE trial of online haemodiafiltration?',
    back: '≥23 L per session of post-dilution online HDF reduced all-cause mortality by 23% (HR 0.77, 95% CI 0.65–0.93) compared with high-flux haemodialysis.',
    detailedExplanation:
      'CONVINCE (NEJM 2023) randomised 1,360 patients across Europe; survival benefit was most pronounced in non-diabetic patients without prior cardiovascular disease and requires adequate blood flow via AVF/graft.',
    guidelineAnchor: 'CONVINCE (NEJM 2023) & ERA/ERBP 2024',
    guidelineId: 'erbp_era_older_ckd_hdf_2024',
    evidenceVersion: '2024',
    sourceType: 'curated',
    verificationStatus: 'Verified & Approved',
    isAiGenerated: false,
  },
  {
    id: 'fc_8',
    topic: 'Kidney transplantation',
    subtopic: 'BK Polyomavirus Screening & Management',
    difficulty: 'Advanced',
    front: 'What is the cornerstone first-line management for sustained plasma BK polyomavirus DNAemia (>10,000 copies/mL) or biopsy-proven BKPyVAN?',
    back: 'Stepwise reduction of maintenance immunosuppression (typically reducing/stopping antiproliferative MMF/MPA and lowering tacrolimus trough targets).',
    detailedExplanation:
      'The 2024 Second International Consensus on BK Polyomavirus emphasises monthly plasma PCR screening in the first 9 months and confirms no antiviral (cidofovir, leflunomide, quinolones) replaces immunosuppression reduction.',
    guidelineAnchor: '2024 BK Polyomavirus International Consensus',
    guidelineId: 'erbp_descartes_transplant_2022',
    evidenceVersion: '2024',
    sourceType: 'curated',
    verificationStatus: 'Verified & Approved',
    isAiGenerated: false,
  },
  {
    id: 'fc_9',
    topic: 'Inherited kidney diseases',
    subtopic: 'ADPKD Tolvaptan Eligibility & Safety',
    difficulty: 'Advanced',
    front: 'Which ADPKD patients qualify for tolvaptan under KDIGO 2025, and what mandatory safety monitoring is required?',
    back: 'Adults at high risk of rapid progression (Mayo Imaging Classes 1C, 1D, 1E or rapid eGFR decline); monitor liver transaminases monthly for the first 18 months then every 3 months.',
    detailedExplanation:
      'Tolvaptan (TEMPO 3:4, REPRISE) blocks V2 receptors to slow cAMP-driven cyst growth and eGFR loss but carries a ~4.4% risk of idiosyncratic hepatotoxicity and causes marked aquaresis.',
    guidelineAnchor: 'KDIGO 2025 ADPKD Guideline',
    guidelineId: 'kdigo_adpkd_2025',
    evidenceVersion: '2025',
    sourceType: 'curated',
    verificationStatus: 'Verified & Approved',
    isAiGenerated: false,
  },
  {
    id: 'fc_10',
    topic: 'Critical care nephrology',
    subtopic: 'Regional Citrate Anticoagulation Toxicity',
    difficulty: 'Advanced',
    front: 'Which biochemical signature indicates citrate accumulation ("citrate lock") during CRRT with regional citrate anticoagulation?',
    back: 'Total-to-ionised serum calcium ratio >2.5, worsening high-anion-gap metabolic acidosis, and escalating calcium infusion requirements.',
    detailedExplanation:
      'Impaired hepatic/skeletal muscle citrate metabolism (e.g., severe liver failure or profound shock) prevents citrate conversion to bicarbonate, trapping calcium in citrate-calcium complexes.',
    guidelineAnchor: 'KDIGO 2012 AKI Guideline (CRRT Anticoagulation)',
    guidelineId: 'kdigo_aki_2012',
    evidenceVersion: '2012',
    sourceType: 'curated',
    verificationStatus: 'Verified & Approved',
    isAiGenerated: false,
  },
  // 5 Stage 1 Verified Question-Bank Seed Flashcards
  {
    id: 'fc_qbank_seed_1',
    topic: 'AKI and acute kidney disease',
    subtopic: 'HRS-AKI 2024 ADQI-ICA Criteria',
    difficulty: 'Advanced',
    front: 'Under the 2024 ADQI-ICA consensus, must clinicians wait a mandatory 48 hours of albumin volume expansion before starting terlipressin in suspected HRS-AKI?',
    back: 'No — start terlipressin plus albumin promptly (often within 24 h) once hypovolaemia is excluded/corrected and structural AKI is ruled out, without delaying for a rigid 48-hour albumin challenge.',
    detailedExplanation:
      'The 2024 ADQI-ICA consensus (J Hepatol 2024; PMID 38527522) removed the rigid 48-hour albumin delay to prevent volume overload/pulmonary oedema and enable earlier vasoconstrictor reversal of splanchnic vasodilation.',
    guidelineAnchor: '2024 ADQI-ICA HRS-AKI Consensus (PMID: 38527522)',
    guidelineId: 'kdigo_aki_2012',
    evidenceVersion: '2024',
    sourceType: 'question_bank',
    sourceId: 'q_aki_01',
    sourceLabel: 'Q-Bank Seed: HRS-AKI (q_aki_01)',
    learningObjectiveKey: 'q_aki_01',
    verificationStatus: 'Verified & Approved',
    isAiGenerated: false,
  },
  {
    id: 'fc_qbank_seed_2',
    topic: 'Chronic kidney disease',
    subtopic: 'KFRE Risk Thresholds & Cystatin C',
    difficulty: 'Intermediate',
    front: 'When does KDIGO 2024 recommend confirming eGFR with combined creatinine-cystatin C (eGFRcr-cys) and using the KFRE for nephrology/KRT planning?',
    back: 'Use eGFRcr-cys whenever creatinine is biased (extremes of muscle mass, frailty, cirrhosis); use KFRE 5-year risk ≥3–5% for nephrology referral and 2-year risk >40% for KRT preparation.',
    detailedExplanation:
      'KDIGO 2024 replaces purely fixed eGFR cut-offs with validated risk equations (Tangri KFRE) incorporating age, sex, eGFR, and uACR to prioritise specialist referral and vascular access planning.',
    guidelineAnchor: 'KDIGO 2024 CKD Guideline',
    guidelineId: 'kdigo_ckd_2024',
    evidenceVersion: '2024',
    sourceType: 'question_bank',
    sourceId: 'q_ckd_01',
    sourceLabel: 'Q-Bank Seed: CKD Staging & KFRE (q_ckd_01)',
    learningObjectiveKey: 'q_ckd_01',
    verificationStatus: 'Verified & Approved',
    isAiGenerated: false,
  },
  {
    id: 'fc_qbank_seed_3',
    topic: 'Lupus nephritis',
    subtopic: 'Active Class III/IV Triple Induction',
    difficulty: 'Advanced',
    front: 'What triple immunosuppressive induction options are recommended by KDIGO 2024 for active Class III/IV lupus nephritis with eGFR >45 mL/min/1.73m²?',
    back: 'Reduced-dose glucocorticoids + mycophenolic acid analogue (MPA) + either voclosporin (AURORA 1) or belimumab (BLISS-LN), alongside foundational hydroxychloroquine.',
    detailedExplanation:
      'KDIGO 2024 embeds steroid-sparing triple induction to achieve faster complete renal response and reduce flares; voclosporin requires eGFR >45 mL/min/1.73m² due to haemodynamic CNI vasoconstriction.',
    guidelineAnchor: 'KDIGO 2024 Lupus Nephritis Guideline',
    guidelineId: 'kdigo_ln_2024',
    evidenceVersion: '2024',
    sourceType: 'question_bank',
    sourceId: 'q_ln_01',
    sourceLabel: 'Q-Bank Seed: Lupus Nephritis (q_ln_01)',
    learningObjectiveKey: 'q_ln_01',
    verificationStatus: 'Verified & Approved',
    isAiGenerated: false,
  },
  {
    id: 'fc_qbank_seed_4',
    topic: 'ANCA-associated vasculitis',
    subtopic: 'Avacopan & Reduced-Dose Glucocorticoids',
    difficulty: 'Advanced',
    front: 'What role does avacopan (C5aR1 antagonist) play in KDIGO 2024 ANCA-associated vasculitis induction alongside rituximab or cyclophosphamide?',
    back: 'Avacopan (30 mg twice daily) is an evidence-based alternative to glucocorticoids (ADVOCATE trial), particularly advantageous in patients at high risk of steroid toxicity or with low baseline eGFR.',
    detailedExplanation:
      'In ADVOCATE (NEJM 2021), avacopan was non-inferior at 26 weeks and superior for sustained remission at 52 weeks with greater eGFR recovery and markedly lower glucocorticoid toxicity index scores.',
    guidelineAnchor: 'KDIGO 2024 AAV Guideline (PMID: 38388102)',
    guidelineId: 'kdigo_aav_2024',
    evidenceVersion: '2024',
    sourceType: 'question_bank',
    sourceId: 'q_aav_01',
    sourceLabel: 'Q-Bank Seed: ANCA Vasculitis (q_aav_01)',
    learningObjectiveKey: 'q_aav_01',
    verificationStatus: 'Verified & Approved',
    isAiGenerated: false,
  },
  {
    id: 'fc_qbank_seed_5',
    topic: 'Renal anaemia',
    subtopic: 'IV Iron Proactive Dosing & ESA Targets',
    difficulty: 'Intermediate',
    front: 'How did the PIVOTAL trial reshape IV iron management in maintenance haemodialysis patients compared with reactive KDIGO 2012 thresholds?',
    back: 'Proactive IV iron sucrose (400 mg/month, withheld if ferritin >700 µg/L or TSAT ≥40%) reduced all-cause death and major CV events (HR 0.85) and lowered ESA doses by ~19% without increasing infection.',
    detailedExplanation:
      'KDIGO 2012 suggested iron when ferritin ≤500 µg/L and TSAT ≤30%. UKKA 2024 and updated KDIGO 2026 anaemia guidance incorporate proactive PIVOTAL ceilings (ferritin 700 µg/L, TSAT 40%) in haemodialysis.',
    guidelineAnchor: 'KDIGO Anaemia in CKD Guideline & PIVOTAL (NEJM 2019)',
    guidelineId: 'kdigo_anaemia_2012',
    evidenceVersion: '2012',
    sourceType: 'question_bank',
    sourceId: 'q_anaemia_01',
    sourceLabel: 'Q-Bank Seed: Renal Anaemia (q_anaemia_01)',
    learningObjectiveKey: 'q_anaemia_01',
    verificationStatus: 'Verified & Approved',
    isAiGenerated: false,
  },
];

function buildDiagramSvgDataUri(title: string, subtitle: string, lines: string[]): string {
  const esc = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const textNodes = lines
    .map(
      (line, idx) =>
        `<text x="24" y="${94 + idx * 24}" fill="#334155" font-size="12" font-family="sans-serif">• ${esc(line)}</text>`
    )
    .join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 220"><rect width="560" height="220" rx="12" fill="#F8FAFC" stroke="#CBD5E1"/><rect x="0" y="0" width="560" height="54" rx="12" fill="#0B1F3A"/><text x="24" y="26" fill="#FFFFFF" font-size="15" font-weight="700" font-family="sans-serif">${esc(title)}</text><text x="24" y="44" fill="#5EEAD4" font-size="11" font-family="monospace">${esc(subtitle)}</text>${textNodes}</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const PATHOLOGY_ATLAS: PathologyAtlasEntry[] = [
  {
    id: 'pat_mn',
    title: 'Membranous Nephropathy (Stage II)',
    topic: 'Membranous nephropathy',
    imageUrl: buildDiagramSvgDataUri(
      'Membranous Nephropathy — Schematic Summary',
      'LM: Jones Silver Spikes · IF: Granular IgG4/PLA2R · EM: Subepithelial Deposits',
      [
        'Uniform capillary loop thickening without hypercellularity',
        'Granular capillary-loop IgG4 + C3 + PLA2R (negative C1q)',
        'Ehrenreich–Churg Stage I–IV subepithelial electron-dense deposits',
        'Diffuse podocyte foot-process effacement',
      ]
    ),
    lightMicroscopy: 'Diffuse, uniform GBM thickening with silver-positive subepithelial spikes and pinholes; absent endocapillary proliferation.',
    immunofluorescence: 'Diffuse finely granular capillary-loop IgG (IgG4-predominant) and C3 with glomerular PLA2R positivity.',
    electronMicroscopy: 'Subepithelial electron-dense deposits with intervening GBM matrix spikes and diffuse foot-process effacement.',
    clinicalCorrelation: 'Nephrotic syndrome with high VTE risk when serum albumin <25 g/L; anti-PLA2R titre tracks immunological response.',
    examClues: ['Silver spikes/pinholes', 'IgG4 + PLA2R', 'Subepithelial deposits', 'Albumin <25 g/L → VTE prophylaxis'],
  },
  {
    id: 'pat_ln4',
    title: 'Lupus Nephritis (ISN/RPS Class IV)',
    topic: 'Lupus nephritis',
    imageUrl: buildDiagramSvgDataUri(
      'Class IV Proliferative Lupus Nephritis — Schematic Summary',
      'LM: Wire Loops & Crescents · IF: Full-House + C1q · EM: Subendothelial + TRIs',
      [
        '≥50% glomeruli with endocapillary hypercellularity',
        'Rigid eosinophilic wire loops & hyaline thrombi',
        'Full-house IF: IgG, IgA, IgM, C3, and strong C1q',
        'Endothelial tubuloreticular inclusions ("interferon footprints")',
      ]
    ),
    lightMicroscopy: 'Diffuse endocapillary hypercellularity, wire-loop capillaries, hyaline thrombi, karyorrhexis, and cellular crescents.',
    immunofluorescence: 'Full-house staining (IgG, IgA, IgM, C3, C1q) along capillary loops, mesangium, and tubular basement membranes.',
    electronMicroscopy: 'Large confluent subendothelial and mesangial deposits with endothelial tubuloreticular inclusions.',
    clinicalCorrelation: 'Active nephritic sediment, low C3/C4, elevated anti-dsDNA; treat with KDIGO 2024 triple induction therapy.',
    examClues: ['Full-house IF', 'Wire loops', 'Tubuloreticular inclusions', 'Activity (0–24) / Chronicity (0–12)'],
  },
  {
    id: 'pat_igan',
    title: 'IgA Nephropathy (Oxford MEST-C)',
    topic: 'IgA nephropathy',
    imageUrl: buildDiagramSvgDataUri(
      'IgA Nephropathy — Schematic Summary',
      'LM: Mesangial Proliferation (MEST-C) · IF: Mesangial IgA + C3 · EM: Paramesangial',
      [
        'Mesangial hypercellularity (M1) & segmental sclerosis (S1)',
        'Dominant/codominant mesangial IgA + C3; absent/trace C1q',
        'Paramesangial electron-dense deposits without humps',
        'T1/T2 cortical IFTA strongest predictor of ESKD',
      ]
    ),
    lightMicroscopy: 'Variable mesangial hypercellularity, endocapillary proliferation, segmental sclerosis, IFTA (T0–T2), and crescents (C0–C2).',
    immunofluorescence: 'Dominant or codominant granular mesangial IgA with C3 and lambda light-chain bias; minimal/absent C1q.',
    electronMicroscopy: 'Mesangial and paramesangial electron-dense deposits; absence of subepithelial humps.',
    clinicalCorrelation: 'Synpharyngitic visible haematuria or persistent proteinuria; aim for proteinuria <0.5 g/day under KDIGO 2025.',
    examClues: ['Mesangial IgA dominance', 'Oxford MEST-C', 'Paramesangial EM deposits', 'Exclude IgA-dominant IRGN'],
  },
  {
    id: 'pat_aav',
    title: 'ANCA-Associated Pauci-Immune Crescentic GN',
    topic: 'ANCA-associated vasculitis',
    imageUrl: buildDiagramSvgDataUri(
      'Pauci-Immune Crescentic GN — Schematic Summary',
      'LM: Fibrinoid Necrosis & Crescents · IF: Pauci-Immune (≤1+) · EM: GBM Ruptures',
      [
        'Segmental fibrinoid necrosis with GBM breaks',
        'Cellular and fibrocellular crescents (Berden classes)',
        'Negative or trace (≤1+) immunoglobulin/complement on IF',
        'Absence of significant electron-dense deposits on EM',
      ]
    ),
    lightMicroscopy: 'Focal or diffuse segmental fibrinoid necrosis with cellular/fibrocellular crescents and periglomerular inflammation.',
    immunofluorescence: 'Pauci-immune (absent or ≤1+ immunoglobulin and complement); bright fibrinogen within crescentic Bowman space.',
    electronMicroscopy: 'Glomerular basement membrane ruptures with extravasated fibrin and rare/absent immune-type electron-dense deposits.',
    clinicalCorrelation: 'Rapidly progressive GN with PR3- or MPO-ANCA; treat with rituximab/cyclophosphamide plus PEXIVAS reduced steroids or avacopan.',
    examClues: ['Pauci-immune IF', 'Fibrinoid necrosis', 'Berden Focal/Crescentic/Mixed/Sclerotic', 'Avacopan (ADVOCATE)'],
  },
];

export interface AcidBaseExercise {
  id: string;
  title: string;
  vignette: string;
  ph: number;
  paco2MmHg: number;
  hco3: number;
  na: number;
  cl: number;
  measuredOsm?: number;
  urineNa?: number;
  urineK?: number;
  urineCl?: number;
  expectedAG: number;
  expectedCompensation: string;
  diagnosis: string;
  explanation: string;
}

export const ACID_BASE_EXERCISES: AcidBaseExercise[] = [
  {
    id: 'ab_ex_1',
    title: 'Suspected Toxic Alcohol Ingestion with Severe Acidaemia',
    vignette:
      'A 44-year-old man is brought to the ED obtunded with Kussmaul respiration, calcium oxalate monohydrate crystals on urine microscopy, glucose 5.4 mmol/L, urea 6.0 mmol/L, and albumin 40 g/L.',
    ph: 7.12,
    paco2MmHg: 21,
    hco3: 7,
    na: 140,
    cl: 102,
    measuredOsm: 326,
    expectedAG: 31,
    expectedCompensation: 'Winter formula: Expected PaCO2 = (1.5 × 7) + 8 ± 2 = 16.5–20.5 mmHg (appropriate respiratory compensation).',
    diagnosis: 'High-Anion-Gap Metabolic Acidosis + Elevated Osmolar Gap (Ethylene Glycol Poisoning)',
    explanation:
      'AG = 140 − (102 + 7) = 31 mmol/L. Calculated osmolarity = 2(140) + 5.4 + 6.0 = 291.4 mOsm/kg → Osmolar gap = +34.6 mOsm/kg. Start IV fomepizole immediately and initiate intermittent haemodialysis per EXTRIP criteria (severe acidaemia, AKI, or high glycolate/ethylene glycol burden).',
  },
  {
    id: 'ab_ex_2',
    title: 'Hyperchloraemic Acidosis with Nephrocalcinosis',
    vignette:
      'A 36-year-old woman with Sjögren syndrome presents with recurrent calcium phosphate stones, serum potassium 2.9 mmol/L, urine pH 6.8, and normal serum albumin.',
    ph: 7.28,
    paco2MmHg: 29,
    hco3: 14,
    na: 138,
    cl: 114,
    urineNa: 48,
    urineK: 26,
    urineCl: 52,
    expectedAG: 10,
    expectedCompensation: 'Winter formula: Expected PaCO2 = (1.5 × 14) + 8 ± 2 = 27–31 mmHg (appropriate compensation).',
    diagnosis: 'Normal-Anion-Gap Metabolic Acidosis with Positive Urine Anion Gap (Distal Type 1 RTA)',
    explanation:
      'AG = 138 − (114 + 14) = 10 mmol/L (normal). Urine AG = (48 + 26) − 52 = +22 mmol/L (positive → impaired renal NH4+ excretion). Combined with hypokalaemia, urine pH >5.5, and nephrocalcinosis/calcium phosphate stones, this is classic distal (Type 1) RTA.',
  },
  {
    id: 'ab_ex_3',
    title: 'Diabetic Ketoacidosis with Concurrent Vomiting',
    vignette:
      'A 28-year-old man with type 1 diabetes presents with 3 days of intractable vomiting, ketones 5.8 mmol/L, and albumin 40 g/L.',
    ph: 7.34,
    paco2MmHg: 35,
    hco3: 18,
    na: 136,
    cl: 88,
    expectedAG: 30,
    expectedCompensation: 'Delta-Delta: ΔAG = 30 − 12 = 18; ΔHCO3 = 24 − 18 = 6 → Ratio 3.0 (>2.0 indicates concurrent metabolic alkalosis).',
    diagnosis: 'Mixed High-Anion-Gap Metabolic Acidosis (DKA) + Metabolic Alkalosis (Vomiting)',
    explanation:
      'AG = 136 − (88 + 18) = 30 mmol/L. Because the fall in HCO3− (6 mmol/L) is far smaller than the rise in AG (18 mmol/L), a hidden concurrent metabolic alkalosis from gastric HCl loss is masking the severity of ketoacidosis.',
  },
];

export interface ComparisonTableData {
  title: string;
  headers: string[];
  rows: string[][];
}

export const DIFFERENTIAL_TABLES: ComparisonTableData[] = [
  {
    title: 'Inherited Hypokalaemic Tubulopathies & Monogenic Hypertension',
    headers: ['Syndrome', 'Gene / Transporter', 'Blood Pressure', 'Urine Calcium', 'Key Biochemical Signature'],
    rows: [
      ['Bartter (Types 1–5)', 'SLC12A1 / KCNJ1 / CLCNKB (TAL NKCC2)', 'Normal / Low', 'High / Normal', 'Hypokalaemic metabolic alkalosis, childhood presentation, nephrocalcinosis'],
      ['Gitelman', 'SLC12A3 (DCT NCC)', 'Normal / Low', 'Low (Hypocalciuria)', 'Hypokalaemic metabolic alkalosis + marked hypomagnesaemia (adult/adolescent)'],
      ['Liddle', 'SCNN1B / SCNN1G (ENaC gain-of-function)', 'High', 'Normal', 'Hypokalaemic alkalosis with suppressed renin AND suppressed aldosterone; amiloride-responsive'],
      ['AME (11β-HSD2)', 'HSD11B2 (cortisol → cortisone)', 'High', 'Normal', 'Suppressed renin & aldosterone; elevated urinary THF+aTHF/THE ratio; licorice mimics it'],
    ],
  },
  {
    title: 'Renal Tubular Acidosis (Types 1, 2, and 4)',
    headers: ['Type', 'Primary Defect', 'Serum K+', 'Urine pH (acidaemic)', 'Classic Complications / Causes'],
    rows: [
      ['Type 1 (Distal)', 'Impaired α-intercalated cell H+ secretion', 'Low', '>5.5', 'Nephrocalcinosis, calcium phosphate stones; Sjögren, SLE, amphotericin B, lithium'],
      ['Type 2 (Proximal)', 'Reduced proximal HCO3− reabsorption threshold', 'Low', '<5.5 once below Tm', 'Osteomalacia, Fanconi syndrome (glycosuria, phosphaturia, aminoaciduria); myeloma, tenofovir'],
      ['Type 4 (Hypoaldosteronism)', 'Aldosterone deficiency or resistance → ↓NH3', 'High', '<5.5', 'Diabetic hyporeninaemic hypoaldosteronism, CNI, TMP-SMX, RASi, obstructive uropathy'],
    ],
  },
];

export const DRUG_COMPARISON_TABLE: ComparisonTableData = {
  title: 'Core Disease-Modifying Cardiorenal Agents in CKD & DKD',
  headers: ['Drug Class', 'Initiation eGFR Threshold', 'Key Continuation / Safety Rule', 'Landmark Trials'],
  rows: [
    ['SGLT2 Inhibitors (Dapa/Empa/Cana)', 'eGFR ≥20 mL/min/1.73m² (KDIGO 2024)', 'Continue below eGFR 20 until dialysis/transplant; hold during acute illness/fasting (eDKA)', 'CREDENCE, DAPA-CKD, EMPA-KIDNEY'],
    ['Non-Steroidal MRA (Finerenone)', 'eGFR ≥25 mL/min/1.73m² & K+ ≤4.8 mmol/L', 'Check K+ at 4 weeks; hold if K+ >5.5 mmol/L; pairs with RASi + SGLT2i', 'FIDELIO-DKD, FIGARO-DKD'],
    ['GLP-1 RA (Semaglutide 1.0 mg)', 'No lower CKD eGFR cut-off for glycaemia/renal benefit', '24% reduction in major kidney events; GI tolerance titration', 'FLOW (NEJM 2024)'],
    ['Dual Endothelin-Angiotensin (Sparsentan)', 'IgAN with persistent proteinuria (eGFR ≥30)', 'Do not combine with ACEi/ARB; monthly LFT & pregnancy monitoring (teratogenic)', 'PROTECT (Lancet 2023)'],
  ],
};

export interface ClinicalAlgorithmData {
  id: string;
  title: string;
  steps: {
    stage: string;
    detail: string;
    decision: string;
  }[];
}

export const CLINICAL_ALGORITHMS: ClinicalAlgorithmData[] = [
  {
    id: 'alg_hyperk',
    title: 'Acute Hyperkalaemia Emergency Pathway (UKKA 2023)',
    steps: [
      {
        stage: 'Step 1 · Cardiac Membrane Stabilisation',
        detail: '12-lead ECG immediately; IV calcium gluconate 10% 30 mL (or calcium chloride 10% 10 mL) if ECG changes or K+ ≥6.5 mmol/L.',
        decision: 'Onset 1–3 min, lasts 30–60 min; does NOT lower serum K+. Repeat if ECG changes persist.',
      },
      {
        stage: 'Step 2 · Intracellular K+ Shift',
        detail: 'IV soluble insulin (10 units or 5 units in severe CKD/low body weight) in 25 g glucose + nebulised salbutamol 10–20 mg.',
        decision: 'Monitor capillary glucose closely for 6 hours to prevent delayed iatrogenic hypoglycaemia.',
      },
      {
        stage: 'Step 3 · Total Body K+ Elimination',
        detail: 'Sodium zirconium cyclosilicate (SZC 10 g TDS × 48 h) or patiromer; loop diuretic if euvolaemic/overloaded; urgent HD if refractory/anuric.',
        decision: 'Avoid sodium polystyrene sulfonate (colonic necrosis risk) and address offending drugs/acidosis.',
      },
    ],
  },
  {
    id: 'alg_hypona',
    title: 'Symptomatic Hypotonic Hyponatraemia Pathway (ERBP/ESE)',
    steps: [
      {
        stage: 'Step 1 · Severe Neurologic Symptoms',
        detail: 'Seizures, coma, cardiorespiratory distress, or vomiting → immediate IV 3% NaCl 150 mL over 20 min.',
        decision: 'Aim for rapid 4–6 mmol/L initial rise to relieve cerebral oedema; recheck Na+ after 20 min and repeat once if needed.',
      },
      {
        stage: 'Step 2 · Strict 24-Hour Correction Guardrails',
        detail: 'Cap total Na+ rise at ≤10 mmol/L in first 24 h (≤6–8 mmol/L if Na+ <105, alcoholism, cirrhosis, malnutrition, hypokalaemia).',
        decision: 'Monitor urine output hourly; sudden aquaresis (>100 mL/h dilute urine) signals impending overcorrection.',
      },
      {
        stage: 'Step 3 · Rescue Re-Lowering',
        detail: 'If Na+ rise exceeds ceiling, administer IV desmopressin (DDAVP 2 µg) plus 5% dextrose infusion to re-lower Na+ safely.',
        decision: 'Prevents catastrophic osmotic demyelination syndrome (ODS).',
      },
    ],
  },
];

export const HIGH_YIELD_FACTS: { category: string; facts: string[] }[] = [
  {
    category: 'Glomerular & Vasculitis Pearls',
    facts: [
      'Anti-PLA2R positivity with normal eGFR and no secondary red flags allows non-invasive membranous nephropathy diagnosis (KDIGO 2021).',
      'KDIGO 2025 IgAN targets proteinuria <0.5 g/day (ideally <0.3 g/day) using simultaneous nephron-protective and IgA-targeted therapies.',
      'PEXIVAS showed plasma exchange did not reduce composite death/ESKD overall; KDIGO 2024 restricts PLEX to SCr >300 µmol/L, dialysis dependence, or dual anti-GBM.',
      'Voclosporin in lupus nephritis requires baseline eGFR >45 mL/min/1.73m²; belimumab has no eGFR >45 restriction.',
    ],
  },
  {
    category: 'Dialysis & Transplantation Pearls',
    facts: [
      'STARRT-AKI proved accelerated ICU KRT initiation did not reduce 90-day mortality and increased dialysis dependence at 90 days.',
      'ISPD 2022 mandates immediate PD catheter removal for fungal peritonitis and refractory peritonitis (no clearing after 5 days of appropriate antibiotics).',
      'CONVINCE established a 23% all-cause mortality reduction with high-volume online HDF (convection volume ≥23 L/session) vs high-flux HD.',
      'BK polyomavirus nephropathy requires stepwise reduction of maintenance immunosuppression rather than routine antiviral therapy.',
    ],
  },
  {
    category: 'CKD, Electrolytes & Genetics Pearls',
    facts: [
      'SGLT2 inhibitors can be initiated down to eGFR 20 mL/min/1.73m² and continued below 20 until dialysis or transplantation.',
      'An acute 15–25% eGFR dip after starting RASi or SGLT2i reflects beneficial intraglomerular pressure reduction; stop only if >30% unexplained rise.',
      'Tolvaptan in Mayo 1C–1E ADPKD requires monthly liver function tests for 18 months then every 3 months due to idiosyncratic DILI.',
      'Group II macrocyclic gadolinium agents carry an exceedingly low (<0.07%) risk of nephrogenic systemic fibrosis even in CKD G4–G5.',
    ],
  },
];
