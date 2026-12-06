import { type ESENephTopic } from '../types/nephrology';

export interface CurriculumBlueprintItem {
  number: number;
  topic: ESENephTopic;
  blueprintWeight: string;
  coreCompetencies: string[];
  keyGuidelines: string[];
}

export const ESENEPH_CURRICULUM: CurriculumBlueprintItem[] = [
  {
    number: 1,
    topic: 'AKI and acute kidney disease',
    blueprintWeight: '6%',
    coreCompetencies: [
      'KDIGO AKI staging, oliguria criteria, and AKD trajectory',
      'Pre-renal, intrinsic ATN, HRS-AKI (ADQI-ICA 2024), cardiorenal, and hepatorenal physiology',
      'Nephrotoxin stewardship, rhabdomyolysis, and tumour lysis syndrome',
    ],
    keyGuidelines: ['KDIGO AKI 2012', 'ADQI-ICA HRS-AKI 2024'],
  },
  {
    number: 2,
    topic: 'Chronic kidney disease',
    blueprintWeight: '7%',
    coreCompetencies: [
      'CGA classification, cystatin C eGFR confirmation, and KFRE 2- and 5-year risk prediction',
      'SGLT2 inhibitors, RAS blockade, statins, and BP/acidosis/potassium optimisation',
      'Conservative kidney care and timely nephrology/KRT preparation',
    ],
    keyGuidelines: ['KDIGO CKD 2024', 'KDOQI CKD Commentary 2024'],
  },
  {
    number: 3,
    topic: 'Glomerular diseases',
    blueprintWeight: '5%',
    coreCompetencies: [
      'Nephritic vs nephrotic clinicopathological syndromes and complement pathways',
      'C3 glomerulopathy, anti-GBM disease, cryoglobulinaemia, and MGRS/amyloidosis',
      'Infection-related GN and secondary glomerular injury workup',
    ],
    keyGuidelines: ['KDIGO Glomerular Diseases 2021'],
  },
  {
    number: 4,
    topic: 'Lupus nephritis',
    blueprintWeight: '4%',
    coreCompetencies: [
      'ISN/RPS classification with NIH Activity and Chronicity indices',
      'Reduced-dose glucocorticoid + MPA + belimumab or voclosporin triple induction',
      'Hydroxychloroquine adherence, flare differentiation, and pregnancy planning',
    ],
    keyGuidelines: ['KDIGO Lupus Nephritis 2024'],
  },
  {
    number: 5,
    topic: 'ANCA-associated vasculitis',
    blueprintWeight: '4%',
    coreCompetencies: [
      'PR3- vs MPO-ANCA phenotypes and pauci-immune crescentic GN',
      'PEXIVAS reduced-dose steroid taper, rituximab vs cyclophosphamide, and avacopan (ADVOCATE)',
      'Maintenance rituximab scheduling and plasma exchange thresholds (Cr >300 µmol/L)',
    ],
    keyGuidelines: ['KDIGO ANCA-Associated Vasculitis 2024'],
  },
  {
    number: 6,
    topic: 'IgA nephropathy',
    blueprintWeight: '4%',
    coreCompetencies: [
      'Oxford MEST-C scoring and International IgAN Prediction Tool',
      'Simultaneous nephron-protective (RASi, SGLT2i, sparsentan) and targeted-release budesonide therapy',
      'Proteinuria target <0.5 g/day and distinguishing rapidly progressive crescentic IgAN',
    ],
    keyGuidelines: ['KDIGO IgAN/IgAV 2025'],
  },
  {
    number: 7,
    topic: 'Membranous nephropathy',
    blueprintWeight: '3%',
    coreCompetencies: [
      'Anti-PLA2R non-invasive diagnosis, THSD7A/NELL-1 secondary malignancy screening',
      'Risk stratification (low, moderate, high, very high) and prophylactic anticoagulation',
      'Rituximab vs cyclophosphamide/glucocorticoid induction and immunological remission monitoring',
    ],
    keyGuidelines: ['KDIGO Glomerular Diseases 2021'],
  },
  {
    number: 8,
    topic: 'Nephrotic and nephritic syndromes',
    blueprintWeight: '3%',
    coreCompetencies: [
      'Minimal change disease vs primary, genetic, and adaptive FSGS differentiation',
      'Oedema, hyperlipidaemia, infection prophylaxis, and venous thromboembolism risk',
      'Rapidly progressive glomerulonephritis urgent serological and biopsy triage',
    ],
    keyGuidelines: ['KDIGO Glomerular Diseases 2021'],
  },
  {
    number: 9,
    topic: 'Haemodialysis',
    blueprintWeight: '7%',
    coreCompetencies: [
      'Vascular access (KDOQI ESKD Life-Plan), maturation, steal syndrome, and CVC-BSI',
      'Dialysis adequacy (spKt/V, URR), incremental HD, and high-volume online HDF (CONVINCE)',
      'Intradialytic hypotension, dialysis disequilibrium, and water/dialysate composition',
    ],
    keyGuidelines: ['KDOQI Vascular Access 2019', 'ERA/ERBP Older CKD & HDF 2024'],
  },
  {
    number: 10,
    topic: 'Peritoneal dialysis',
    blueprintWeight: '5%',
    coreCompetencies: [
      'Peritoneal Equilibration Test (PET), ultrafiltration failure, and icodextrin',
      'ISPD 2022 peritonitis diagnostic thresholds, empiric IP antibiotics, and catheter removal',
      'Goal-directed high-quality PD prescribing, exit-site care, and encapsulating peritoneal sclerosis',
    ],
    keyGuidelines: ['ISPD Peritonitis 2022', 'ISPD High-Quality PD Prescribing 2020'],
  },
  {
    number: 11,
    topic: 'Kidney transplantation',
    blueprintWeight: '7%',
    coreCompetencies: [
      'HLA typing, donor-specific antibodies, virtual crossmatch, and induction protocols',
      'Maintenance immunosuppression (tacrolimus, MPA, belatacept, mTORi) and CNI nephrotoxicity',
      'Banff TCMR vs ABMR, BK polyomavirus nephropathy (2024 Consensus), CMV, and recurrent GN',
    ],
    keyGuidelines: ['KDIGO Transplant Recipient 2009', 'ERBP/DESCARTES Transplant 2022'],
  },
  {
    number: 12,
    topic: 'Electrolyte disorders',
    blueprintWeight: '5%',
    coreCompetencies: [
      'Hypotonic hyponatraemia, SIADH, hypertonic saline, and ODS correction ceilings',
      'Hypernatraemia, AVP deficiency/resistance, and free water deficit calculation',
      'Acute hyperkalaemia stabilisation, potassium binders (UKKA 2023), and Ca/Mg/PO4 disorders',
    ],
    keyGuidelines: ['ERBP/ESE Hyponatraemia 2014', 'UKKA Hyperkalaemia 2023'],
  },
  {
    number: 13,
    topic: 'Acid-base disorders',
    blueprintWeight: '4%',
    coreCompetencies: [
      'Anion gap, albumin correction, delta-delta ratio, and osmolar gap (EXTRIP toxic alcohols)',
      'Normal-anion-gap metabolic acidosis, urine anion gap, and RTA Types 1, 2, and 4',
      'Winter formula and mixed acid-base interpretation',
    ],
    keyGuidelines: ['KDIGO CKD 2024', 'EXTRIP Toxic Alcohol Consensus'],
  },
  {
    number: 14,
    topic: 'Hypertension',
    blueprintWeight: '5%',
    coreCompetencies: [
      'Standardised office BP measurement and KDIGO (<120 mmHg) vs ESH/ESC targets',
      'Resistant hypertension workup, primary aldosteronism, and spironolactone/finerenone',
      'Atherosclerotic renovascular disease vs fibromuscular dysplasia and hypertensive TMA',
    ],
    keyGuidelines: ['KDIGO BP in CKD 2021', 'ESH 2023 Hypertension', 'ESC 2024 BP'],
  },
  {
    number: 15,
    topic: 'Diabetic kidney disease',
    blueprintWeight: '5%',
    coreCompetencies: [
      'Four-pillar DKD therapy: RASi, SGLT2i, finerenone, and GLP-1 receptor agonist (FLOW)',
      'Glycaemic monitoring pitfalls in advanced CKD and euglycaemic ketoacidosis prevention',
      'Clinical red flags prompting kidney biopsy for non-diabetic kidney disease',
    ],
    keyGuidelines: ['KDIGO Diabetes in CKD 2022', 'KDIGO CKD 2024'],
  },
  {
    number: 16,
    topic: 'CKD-MBD',
    blueprintWeight: '3%',
    coreCompetencies: [
      'Secondary hyperparathyroidism pathophysiology (FGF-23, Klotho, calcitriol, phosphate)',
      'Phosphate binders, calcimimetics (EVOLVE), vitamin D analogues, and parathyroidectomy',
      'Adynamic bone disease, renal osteodystrophy, and calciphylaxis management',
    ],
    keyGuidelines: ['KDIGO CKD-MBD 2017'],
  },
  {
    number: 17,
    topic: 'Renal anaemia',
    blueprintWeight: '3%',
    coreCompetencies: [
      'Proactive high-dose IV iron (PIVOTAL), ferritin/TSAT ceilings, and ESA Hb targets',
      'HIF-PHIs (ASCEND-ND) safety profile and KDIGO 2026 anaemia updates',
      'ESA hyporesponsiveness workup and pure red cell aplasia',
    ],
    keyGuidelines: ['KDIGO Anaemia 2012', 'UKKA Anaemia 2024'],
  },
  {
    number: 18,
    topic: 'Tubular disorders',
    blueprintWeight: '3%',
    coreCompetencies: [
      'Drug-induced and ICI-associated acute interstitial nephritis, IgG4-RKD, and sarcoidosis',
      'Inherited tubulopathies: Fanconi, Bartter, Gitelman, Liddle, and distal/proximal RTA',
      'Metabolic nephrolithiasis, hyperoxaluria, and obstructive uropathy',
    ],
    keyGuidelines: ['KDIGO CKD 2024'],
  },
  {
    number: 19,
    topic: 'Inherited kidney diseases',
    blueprintWeight: '3%',
    coreCompetencies: [
      'ADPKD diagnosis, Mayo Imaging Classification (1C–1E), and tolvaptan safety monitoring',
      'Alport syndrome (COL4A3/4/5) genetic spectrum and Fabry nephropathy',
      'ADTKD (UMOD, MUC1, HNF1B), tuberous sclerosis, and nephronophthisis',
    ],
    keyGuidelines: ['KDIGO ADPKD 2025'],
  },
  {
    number: 20,
    topic: 'Renal pathology',
    blueprintWeight: '3%',
    coreCompetencies: [
      'Light microscopy stains (H&E, PAS, Jones silver, Masson trichrome, Congo red)',
      'Immunofluorescence patterns (linear, granular, full-house, IgA-dominant, pauci-immune)',
      'Electron microscopy deposit localisation and podocyte effacement interpretation',
    ],
    keyGuidelines: ['KDIGO Glomerular Diseases 2021', 'ISN/RPS Lupus Nephritis'],
  },
  {
    number: 21,
    topic: 'Renal pharmacology',
    blueprintWeight: '3%',
    coreCompetencies: [
      'Antimicrobial, anticoagulant (DOACs), analgesic, and immunosuppressant renal dosing',
      'Extracorporeal drug clearance in HD/CRRT and toxic alcohol antidotes',
      'Onconephrology: checkpoint inhibitor AIN, VEGF-inhibitor TMA, and cisplatin nephrotoxicity',
    ],
    keyGuidelines: ['KDIGO CKD 2024'],
  },
  {
    number: 22,
    topic: 'Critical care nephrology',
    blueprintWeight: '3%',
    coreCompetencies: [
      'Timing of ICU KRT initiation (STARRT-AKI) and modality selection (CRRT vs IHD vs PIRRT)',
      'Regional citrate anticoagulation (citrate lock/toxicity) and effluent dose (20–25 mL/kg/h)',
      'Sepsis-associated AKI haemodynamics and extracorporeal toxin removal',
    ],
    keyGuidelines: ['KDIGO AKI 2012'],
  },
  {
    number: 23,
    topic: 'Renal imaging',
    blueprintWeight: '1%',
    coreCompetencies: [
      'Doppler ultrasound, renal artery stenosis criteria, and resistive index interpretation',
      'MRI/CT total kidney volume (htTKV) in ADPKD and Bosniak cyst classification',
      'Nephrogenic systemic fibrosis risk with Group II gadolinium agents',
    ],
    keyGuidelines: ['KDIGO ADPKD 2025', 'KDIGO CKD 2024'],
  },
  {
    number: 24,
    topic: 'Pregnancy and kidney disease',
    blueprintWeight: '2%',
    coreCompetencies: [
      'Pre-conception drug switching (stop RASi/MMF; switch to azathioprine/tacrolimus/nifedipine)',
      'Distinguishing pre-eclampsia, HELLP, lupus nephritis flare, and pregnancy-associated aHUS',
      'Intensive haemodialysis prescribing in pregnancy and aspirin prophylaxis',
    ],
    keyGuidelines: ['KDIGO Lupus Nephritis 2024', 'KDIGO BP in CKD 2021'],
  },
  {
    number: 25,
    topic: 'Paediatric nephrology',
    blueprintWeight: '1%',
    coreCompetencies: [
      'Steroid-sensitive vs steroid-resistant childhood nephrotic syndrome and genetic testing',
      'STEC-HUS vs complement-mediated aHUS (ECULISHU trial) and CAKUT transition to adult care',
      'Paediatric hypertension and inherited tubulopathies',
    ],
    keyGuidelines: ['KDIGO Glomerular Diseases 2021'],
  },
  {
    number: 26,
    topic: 'Epidemiology and evidence-based medicine',
    blueprintWeight: '1%',
    coreCompetencies: [
      'Surrogate kidney endpoints (eGFR slope, ≥40% eGFR decline, albuminuria change)',
      'HR, NNT, competing-risk analysis, lead-time bias, and adaptive trial designs',
      'Critical appraisal of landmark nephrology RCTs and meta-analyses',
    ],
    keyGuidelines: ['KDIGO CKD 2024'],
  },
];
