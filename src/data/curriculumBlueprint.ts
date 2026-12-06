import { type ESENephTopic } from '../types/nephrology';

export interface CurriculumPathologyRef {
  id: string;
  label: string;
  atlasDiseaseId?: 'membranous' | 'lupus' | 'iga';
}

export interface CurriculumSubtopicDefinition {
  id: string;
  title: string;
  description: string;
  keywords: string[];
  caseIds: string[];
  guidelineIds: string[];
  pathologyKeywords: string[];
  isCustomAdminAdded?: boolean;
}

export interface CurriculumDomainDefinition {
  id: string;
  number: number;
  title: string;
  summary: string;
  relatedESENephTopics: ESENephTopic[];
  caseIds: string[];
  guidelineIds: string[];
  pathologyRefs: CurriculumPathologyRef[];
  subtopics: CurriculumSubtopicDefinition[];
}

export const CURRICULUM_BLUEPRINT_METADATA = {
  frameworkTitle: 'European Specialty Examination in Nephrology (ESENeph) 20-Domain Curriculum Map',
  verificationStatus: 'Structured Educational Blueprint — Mapped to Published ERA / UEMS Syllabus Themes',
  authoritativeReference: 'ERA / UEMS Section of Nephrology & MRCP(UK) ESENeph Syllabus',
  officialBlueprintPublicationDate: '2024–2026 Curriculum Alignment',
  referencePortalUrl: 'https://www.thefederation.uk/examinations/specialty-certificate-examinations/specialties/nephrology',
  disclaimer:
    'This 20-domain curriculum tracker organises study coverage across core European postgraduate nephrology domains. It is an educational revision map and does not reproduce confidential examination blueprints or predict official exam pass marks.',
} as const;

export const CURRICULUM_DOMAINS: CurriculumDomainDefinition[] = [
  {
    id: 'dom_01_phys_anat',
    number: 1,
    title: 'Renal Physiology, Anatomy & Haemodynamics',
    summary:
      'Glomerular filtration mechanics, tubuloglomerular feedback, segmental solute transport, and renal concentrating mechanisms.',
    relatedESENephTopics: [],
    caseIds: [],
    guidelineIds: ['kdigo_ckd_2024'],
    pathologyRefs: [],
    subtopics: [
      {
        id: 'sub_phys_gfr',
        title: 'Glomerular Haemodynamics & Autoregulation',
        description: 'Afferent/efferent arteriolar tone, myogenic response, and macula densa TGF.',
        keywords: ['autoregulation', 'macula densa', 'filtration fraction', 'afferent', 'efferent'],
        caseIds: [],
        guidelineIds: ['kdigo_ckd_2024'],
        pathologyKeywords: [],
      },
      {
        id: 'sub_phys_tubular',
        title: 'Segmental Tubular Transport & Countercurrent Mechanism',
        description: 'Proximal SGLT2/NHE3, TAL NKCC2, DCT NCC, collecting duct ENaC/AQP2.',
        keywords: ['nkcc2', 'ncc', 'slc12a3', 'aquaporin', 'countercurrent', 'tubular transport'],
        caseIds: [],
        guidelineIds: ['kdigo_ckd_2024'],
        pathologyKeywords: [],
      },
    ],
  },
  {
    id: 'dom_02_aki',
    number: 2,
    title: 'Acute Kidney Injury & Acute Kidney Disease',
    summary:
      'KDIGO AKI staging, hepatorenal and cardiorenal syndromes, nephrotoxic injury, rhabdomyolysis, and post-AKI recovery.',
    relatedESENephTopics: ['AKI and acute kidney disease'],
    caseIds: [],
    guidelineIds: ['kdigo_aki_2012'],
    pathologyRefs: [],
    subtopics: [
      {
        id: 'sub_aki_hrs',
        title: 'Hepatorenal Syndrome-AKI & Cardiorenal Syndrome',
        description: '2024 ADQI-ICA HRS-AKI diagnostic criteria, terlipressin/albumin, and venous congestion.',
        keywords: ['hepatorenal', 'hrs', 'terlipressin', 'albumin', 'cardiorenal', 'cirrhosis'],
        caseIds: [],
        guidelineIds: ['kdigo_aki_2012'],
        pathologyKeywords: [],
      },
      {
        id: 'sub_aki_intrinsic',
        title: 'Intrinsic ATN, Rhabdomyolysis & Nephrotoxins',
        description: 'Ischaemic/nephrotoxic ATN, pigment nephropathy, contrast-associated AKI, and TLS.',
        keywords: ['atn', 'rhabdomyolysis', 'contrast', 'tumour lysis', 'cisplatin', 'vancomycin'],
        caseIds: [],
        guidelineIds: ['kdigo_aki_2012'],
        pathologyKeywords: [],
      },
    ],
  },
  {
    id: 'dom_03_ckd',
    number: 3,
    title: 'Chronic Kidney Disease, Anaemia & CKD-MBD',
    summary:
      'CGA classification, KFRE risk prediction, SGLT2i/RASi, renal anaemia (IV iron, ESAs, HIF-PHIs), and mineral-bone disorder.',
    relatedESENephTopics: ['Chronic kidney disease', 'Renal anaemia', 'CKD-MBD'],
    caseIds: [],
    guidelineIds: ['kdigo_ckd_2024', 'kdigo_ckd_2012_superseded', 'kdigo_anaemia_2012', 'ukka_anaemia_2024', 'kdigo_mbd_2017'],
    pathologyRefs: [],
    subtopics: [
      {
        id: 'sub_ckd_prog',
        title: 'CKD Staging, KFRE & Disease-Modifying Therapy',
        description: 'Cystatin C eGFR, SGLT2 inhibitors, RAS blockade, and cardiovascular risk reduction.',
        keywords: ['kfre', 'cystatin', 'sglt2', 'dapagliflozin', 'empagliflozin', 'albuminuria'],
        caseIds: [],
        guidelineIds: ['kdigo_ckd_2024', 'kdoqi_ckd_commentary_2024'],
        pathologyKeywords: [],
      },
      {
        id: 'sub_ckd_anaemia',
        title: 'Renal Anaemia, IV Iron & HIF-PHIs',
        description: 'PIVOTAL proactive IV iron, ferritin/TSAT ceilings, ESA targets, and HIF-PHIs.',
        keywords: ['anaemia', 'anemia', 'ferritin', 'tsat', 'pivotal', 'hif-phi', 'esa', 'iron'],
        caseIds: [],
        guidelineIds: ['kdigo_anaemia_2012', 'ukka_anaemia_2024'],
        pathologyKeywords: [],
      },
      {
        id: 'sub_ckd_mbd',
        title: 'CKD-MBD, Secondary Hyperparathyroidism & Calciphylaxis',
        description: 'PTH trends, phosphate binders, calcimimetics, renal osteodystrophy, and calciphylaxis.',
        keywords: ['mbd', 'pth', 'calciphylaxis', 'phosphate', 'cinacalcet', 'fgf-23', 'adynamic'],
        caseIds: [],
        guidelineIds: ['kdigo_mbd_2017'],
        pathologyKeywords: [],
      },
    ],
  },
  {
    id: 'dom_04_glom',
    number: 4,
    title: 'Primary & Secondary Glomerular Diseases',
    summary:
      'IgA nephropathy, membranous nephropathy, MCD/FSGS, C3G, anti-GBM disease, MGRS, and amyloidosis.',
    relatedESENephTopics: ['Glomerular diseases', 'IgA nephropathy', 'Membranous nephropathy'],
    caseIds: ['case_mn_pla2r'],
    guidelineIds: ['kdigo_gd_2021', 'kdigo_igan_2025'],
    pathologyRefs: [
      { id: 'pref_mn', label: 'Membranous Nephropathy Atlas (LM / IF / EM)', atlasDiseaseId: 'membranous' },
      { id: 'pref_iga', label: 'IgA Nephropathy Atlas & Oxford MEST-C', atlasDiseaseId: 'iga' },
    ],
    subtopics: [
      {
        id: 'sub_glom_mn',
        title: 'Membranous Nephropathy & Anti-PLA2R Pathways',
        description: 'Non-invasive diagnosis, risk stratification, thrombosis prophylaxis, and rituximab/cyclophosphamide.',
        keywords: ['membranous', 'pla2r', 'thsd7a', 'mentor', 'starmen', 'anticoagulation'],
        caseIds: ['case_mn_pla2r'],
        guidelineIds: ['kdigo_gd_2021'],
        pathologyKeywords: ['membranous'],
      },
      {
        id: 'sub_glom_igan',
        title: 'IgA Nephropathy & IgA Vasculitis',
        description: 'MEST-C, dual RASi/SGLT2i/sparsentan, and targeted-release budesonide (KDIGO 2025).',
        keywords: ['iga', 'mest-c', 'budesonide', 'nefigard', 'sparsentan', 'protect', 'testing'],
        caseIds: [],
        guidelineIds: ['kdigo_igan_2025'],
        pathologyKeywords: ['iga'],
      },
      {
        id: 'sub_glom_other',
        title: 'MCD, FSGS, C3G, Anti-GBM & MGRS',
        description: 'Podocytopathies, complement-mediated MPGN, Goodpasture syndrome, and paraprotein kidney disease.',
        keywords: ['fsgs', 'minimal change', 'c3g', 'anti-gbm', 'mgrs', 'amyloid', 'cryoglobulin'],
        caseIds: [],
        guidelineIds: ['kdigo_gd_2021'],
        pathologyKeywords: [],
      },
    ],
  },
  {
    id: 'dom_05_tin',
    number: 5,
    title: 'Tubulointerstitial Diseases & Tubulopathies',
    summary:
      'Drug- and ICI-induced AIN, IgG4-RKD, sarcoidosis, Fanconi syndrome, and inherited renal tubular transport disorders.',
    relatedESENephTopics: ['Tubular disorders'],
    caseIds: [],
    guidelineIds: ['kdigo_ckd_2024'],
    pathologyRefs: [],
    subtopics: [
      {
        id: 'sub_tin_ain',
        title: 'Acute & Chronic Interstitial Nephritis',
        description: 'PPI, beta-lactam, and checkpoint inhibitor AIN; IgG4-related kidney disease; sarcoidosis.',
        keywords: ['interstitial', 'ain', 'igg4', 'sarcoid', 'checkpoint', 'ppi', 'aristolochic'],
        caseIds: [],
        guidelineIds: ['kdigo_ckd_2024'],
        pathologyKeywords: [],
      },
      {
        id: 'sub_tin_tubulopathies',
        title: 'Inherited & Acquired Tubulopathies',
        description: 'Fanconi syndrome, Gitelman, Bartter, Liddle, and renal tubular acidosis.',
        keywords: ['fanconi', 'gitelman', 'bartter', 'liddle', 'rta', 'tubulopathy'],
        caseIds: [],
        guidelineIds: ['kdigo_ckd_2024'],
        pathologyKeywords: [],
      },
    ],
  },
  {
    id: 'dom_06_elec',
    number: 6,
    title: 'Electrolyte & Water Homeostasis',
    summary:
      'Hyponatraemia, hypernatraemia, hyperkalaemia, hypokalaemia, and calcium/magnesium/phosphate regulation.',
    relatedESENephTopics: ['Electrolyte disorders'],
    caseIds: [],
    guidelineIds: ['erbp_ese_hyponatraemia_2014', 'ukka_hyperkalaemia_2023'],
    pathologyRefs: [],
    subtopics: [
      {
        id: 'sub_elec_na',
        title: 'Sodium & Water Disorders (SIADH, ODS, AVP Disorders)',
        description: 'Hypertonic 3% saline boluses, ODS prevention ceilings, and AVP deficiency/resistance.',
        keywords: ['hyponatraemia', 'siadh', 'ods', 'desmopressin', 'hypernatraemia', 'avp', 'sodium'],
        caseIds: [],
        guidelineIds: ['erbp_ese_hyponatraemia_2014'],
        pathologyKeywords: [],
      },
      {
        id: 'sub_elec_k',
        title: 'Potassium, Calcium, Magnesium & Phosphate Disorders',
        description: 'UKKA acute hyperkalaemia pathway, SZC/patiromer, and severe hypokalaemia/hypomagnesaemia.',
        keywords: ['hyperkalaemia', 'potassium', 'patiromer', 'szc', 'calcium', 'magnesium', 'phosphate'],
        caseIds: [],
        guidelineIds: ['ukka_hyperkalaemia_2023'],
        pathologyKeywords: [],
      },
    ],
  },
  {
    id: 'dom_07_acid',
    number: 7,
    title: 'Acid-Base Physiology & Metabolic Disorders',
    summary:
      'High- and normal-anion-gap metabolic acidosis, osmolar gap toxicities, RTA, and mixed acid-base analysis.',
    relatedESENephTopics: ['Acid-base disorders'],
    caseIds: [],
    guidelineIds: ['kdigo_ckd_2024'],
    pathologyRefs: [],
    subtopics: [
      {
        id: 'sub_acid_hagma',
        title: 'HAGMA, Toxic Alcohols & Mixed Acid-Base Analysis',
        description: 'Anion gap, delta-delta, osmolar gap, fomepizole, and EXTRIP dialysis thresholds.',
        keywords: ['anion gap', 'ethylene glycol', 'methanol', 'osmolar gap', 'fomepizole', 'extrip', 'lactic'],
        caseIds: [],
        guidelineIds: ['kdigo_ckd_2024'],
        pathologyKeywords: [],
      },
      {
        id: 'sub_acid_nagma',
        title: 'NAGMA, Urine Anion Gap & Renal Tubular Acidosis',
        description: 'Differentiating GI bicarbonate loss from distal, proximal, and hyperkalaemic Type 4 RTA.',
        keywords: ['nagma', 'urine anion gap', 'rta', 'bicarbonate', 'alkalosis'],
        caseIds: [],
        guidelineIds: ['kdigo_ckd_2024'],
        pathologyKeywords: [],
      },
    ],
  },
  {
    id: 'dom_08_htn',
    number: 8,
    title: 'Hypertension & Renovascular Disease',
    summary:
      'Standardised BP targets (KDIGO vs ESH/ESC), resistant hypertension, primary aldosteronism, ARAS, and FMD.',
    relatedESENephTopics: ['Hypertension'],
    caseIds: [],
    guidelineIds: ['kdigo_bp_2021', 'esh_2023_htn', 'esc_bp_2024', 'acc_aha_bp_ckd'],
    pathologyRefs: [],
    subtopics: [
      {
        id: 'sub_htn_targets',
        title: 'BP Targets in CKD & Resistant Hypertension',
        description: 'KDIGO <120 mmHg standardised SBP vs ESH/ESC targets and PATHWAY-2 spironolactone.',
        keywords: ['blood pressure', 'sprint', 'resistant', 'spironolactone', 'aldosteronism'],
        caseIds: [],
        guidelineIds: ['kdigo_bp_2021', 'esh_2023_htn', 'esc_bp_2024'],
        pathologyKeywords: [],
      },
      {
        id: 'sub_htn_renovascular',
        title: 'Renovascular Disease & Hypertensive Emergencies',
        description: 'Atherosclerotic renal artery stenosis (ASTRAL/CORAL) vs fibromuscular dysplasia angioplasty.',
        keywords: ['fibromuscular', 'fmd', 'renovascular', 'stenosis', 'coral', 'emergency', 'tma'],
        caseIds: [],
        guidelineIds: ['kdigo_bp_2021', 'esh_2023_htn'],
        pathologyKeywords: [],
      },
    ],
  },
  {
    id: 'dom_09_dkd',
    number: 9,
    title: 'Diabetic Kidney Disease',
    summary:
      'Four-pillar DKD pharmacotherapy (RASi, SGLT2i, finerenone, GLP-1 RA), glycaemic monitoring, and atypical DKD biopsy indications.',
    relatedESENephTopics: ['Diabetic kidney disease'],
    caseIds: [],
    guidelineIds: ['kdigo_dm_2022', 'kdigo_ckd_2024'],
    pathologyRefs: [],
    subtopics: [
      {
        id: 'sub_dkd_pillars',
        title: 'Four-Pillar DKD Therapy & Landmark Trials',
        description: 'CREDENCE, DAPA-CKD, EMPA-KIDNEY, FIDELIO/FIGARO-DKD, and FLOW semaglutide.',
        keywords: ['finerenone', 'semaglutide', 'flow', 'fidelio', 'figaro', 'credence', 'sglt2'],
        caseIds: [],
        guidelineIds: ['kdigo_dm_2022'],
        pathologyKeywords: [],
      },
      {
        id: 'sub_dkd_biopsy',
        title: 'Glycaemic Monitoring & Non-Diabetic Kidney Disease Triage',
        description: 'CGM/GMI vs HbA1c pitfalls, euglycaemic DKA, and biopsy triggers in diabetes.',
        keywords: ['biopsy', 'hba1c', 'ketoacidosis', 'retinopathy', 'nodular'],
        caseIds: [],
        guidelineIds: ['kdigo_dm_2022'],
        pathologyKeywords: [],
      },
    ],
  },
  {
    id: 'dom_10_hd',
    number: 10,
    title: 'Haemodialysis & Extracorporeal Therapies',
    summary:
      'Vascular access, dialysis adequacy, online haemodiafiltration (CONVINCE), intradialytic hypotension, and water treatment.',
    relatedESENephTopics: ['Haemodialysis'],
    caseIds: [],
    guidelineIds: ['kdoqi_vascular_access_2019', 'erbp_era_older_ckd_hdf_2024'],
    pathologyRefs: [],
    subtopics: [
      {
        id: 'sub_hd_access',
        title: 'Vascular Access & Catheter Complications',
        description: 'AVF maturation, steal syndrome, central venous stenosis, and catheter-related bacteraemia.',
        keywords: ['fistula', 'avf', 'steal', 'catheter', 'graft', 'vascular access'],
        caseIds: [],
        guidelineIds: ['kdoqi_vascular_access_2019'],
        pathologyKeywords: [],
      },
      {
        id: 'sub_hd_prescribing',
        title: 'Adequacy, Online HDF & Intradialytic Complications',
        description: 'spKt/V, CONVINCE high-volume HDF, MyTEMP dialysate temperature, and disequilibrium.',
        keywords: ['hdf', 'convince', 'mytemp', 'hypotension', 'kt/v', 'hemo', 'disequilibrium'],
        caseIds: [],
        guidelineIds: ['erbp_era_older_ckd_hdf_2024'],
        pathologyKeywords: [],
      },
    ],
  },
  {
    id: 'dom_11_pd',
    number: 11,
    title: 'Peritoneal Dialysis',
    summary:
      'Membrane transport (PET), ultrafiltration failure, ISPD 2022 peritonitis protocols, APD/CAPD prescribing, and EPS.',
    relatedESENephTopics: ['Peritoneal dialysis'],
    caseIds: [],
    guidelineIds: ['ispd_peritonitis_2022', 'ispd_pd_prescribing_2020'],
    pathologyRefs: [],
    subtopics: [
      {
        id: 'sub_pd_peritonitis',
        title: 'ISPD Peritonitis & Exit-Site Infections',
        description: 'Diagnostic WBC thresholds, empiric IP antibiotics, refractory/fungal/relapsing catheter removal.',
        keywords: ['peritonitis', 'ispd', 'catheter removal', 'fungal', 'pseudomonas', 'exit-site'],
        caseIds: [],
        guidelineIds: ['ispd_peritonitis_2022'],
        pathologyKeywords: [],
      },
      {
        id: 'sub_pd_transport',
        title: 'Membrane Physiology, PET & Mechanical Complications',
        description: 'Fast transporter UF failure, icodextrin, hydrothorax, and encapsulating peritoneal sclerosis.',
        keywords: ['pet', 'icodextrin', 'ultrafiltration', 'hydrothorax', 'eps', 'apd', 'capd'],
        caseIds: [],
        guidelineIds: ['ispd_pd_prescribing_2020'],
        pathologyKeywords: [],
      },
    ],
  },
  {
    id: 'dom_12_tx',
    number: 12,
    title: 'Kidney Transplantation',
    summary:
      'Immunology, induction/maintenance immunosuppression, Banff rejection, BK/CMV infections, and recurrent allograft disease.',
    relatedESENephTopics: ['Kidney transplantation'],
    caseIds: ['case_tx_bkv_abmr'],
    guidelineIds: ['kdigo_tx_2009', 'erbp_descartes_transplant_2022'],
    pathologyRefs: [],
    subtopics: [
      {
        id: 'sub_tx_rejection',
        title: 'Immunology, Immunosuppression & Banff Rejection',
        description: 'HLA/DSA, ELITE-Symphony, BENEFIT belatacept, and TCMR vs ABMR biopsy phenotypes.',
        keywords: ['rejection', 'banff', 'dsa', 'tacrolimus', 'belatacept', 'abmr', 'tcmr'],
        caseIds: ['case_tx_bkv_abmr'],
        guidelineIds: ['kdigo_tx_2009', 'erbp_descartes_transplant_2022'],
        pathologyKeywords: [],
      },
      {
        id: 'sub_tx_infections',
        title: 'Post-Transplant Infections, Malignancy & Recurrence',
        description: 'BK polyomavirus 2024 consensus, CMV prophylaxis, PTLD, and recurrent FSGS/IgAN.',
        keywords: ['bk', 'polyomavirus', 'cmv', 'ptld', 'recurrent', 'pcp', 'infection'],
        caseIds: ['case_tx_bkv_abmr'],
        guidelineIds: ['kdigo_tx_2009', 'erbp_descartes_transplant_2022'],
        pathologyKeywords: [],
      },
    ],
  },
  {
    id: 'dom_13_path',
    number: 13,
    title: 'Renal Pathology & Biopsy Interpretation',
    summary:
      'Systematic LM, IF, and EM integration across glomerular, vascular, tubulointerstitial, and allograft pathology.',
    relatedESENephTopics: ['Renal pathology'],
    caseIds: ['rp_case_mn_biopsy_01'],
    guidelineIds: ['kdigo_gd_2021', 'kdigo_ln_2024', 'kdigo_igan_2025'],
    pathologyRefs: [
      { id: 'pref_path_mn', label: 'Membranous Nephropathy Histopathology Plates', atlasDiseaseId: 'membranous' },
      { id: 'pref_path_ln', label: 'Lupus Nephritis Histopathology Plates', atlasDiseaseId: 'lupus' },
      { id: 'pref_path_iga', label: 'IgA Nephropathy Histopathology Plates', atlasDiseaseId: 'iga' },
    ],
    subtopics: [
      {
        id: 'sub_path_mn',
        title: 'Membranous Nephropathy Biopsy Patterns',
        description: 'Jones silver spikes, granular capillary-loop IgG/PLA2R, and Ehrenreich-Churg EM stages.',
        keywords: ['membranous', 'spikes', 'subepithelial', 'ehrenreich', 'pla2r'],
        caseIds: ['rp_case_mn_biopsy_01'],
        guidelineIds: ['kdigo_gd_2021'],
        pathologyKeywords: ['membranous'],
      },
      {
        id: 'sub_path_ln',
        title: 'Lupus Nephritis Biopsy & ISN/RPS Classes',
        description: 'Wire loops, full-house IF, tubuloreticular inclusions, and NIH activity/chronicity.',
        keywords: ['lupus', 'wire loop', 'full-house', 'tubuloreticular', 'isn/rps'],
        caseIds: [],
        guidelineIds: ['kdigo_ln_2024'],
        pathologyKeywords: ['lupus'],
      },
      {
        id: 'sub_path_iga',
        title: 'IgA Nephropathy Biopsy & Oxford MEST-C',
        description: 'Mesangial IgA dominance, MEST-C scoring, and differentiating IgA-dominant IRGN.',
        keywords: ['iga', 'mest-c', 'mesangial', 'paramesangial'],
        caseIds: [],
        guidelineIds: ['kdigo_igan_2025'],
        pathologyKeywords: ['iga'],
      },
    ],
  },
  {
    id: 'dom_14_hered',
    number: 14,
    title: 'Inherited & Cystic Kidney Diseases',
    summary:
      'ADPKD (KDIGO 2025), Alport syndrome, Fabry nephropathy, ADTKD, and inherited cystic/collagen disorders.',
    relatedESENephTopics: ['Inherited kidney diseases'],
    caseIds: [],
    guidelineIds: ['kdigo_adpkd_2025'],
    pathologyRefs: [],
    subtopics: [
      {
        id: 'sub_hered_adpkd',
        title: 'ADPKD Risk Stratification & Tolvaptan',
        description: 'Mayo Imaging Classification, PKD1 vs PKD2, tolvaptan hepatic monitoring, and intracranial aneurysms.',
        keywords: ['adpkd', 'tolvaptan', 'mayo', 'pkd1', 'pkd2', 'aneurysm', 'htTKV'],
        caseIds: [],
        guidelineIds: ['kdigo_adpkd_2025'],
        pathologyKeywords: [],
      },
      {
        id: 'sub_hered_col4',
        title: 'Alport Syndrome, Fabry & ADTKD',
        description: 'COL4A3/4/5 basement membrane lamination, zebra bodies, and UMOD/MUC1/HNF1B phenotypes.',
        keywords: ['alport', 'col4', 'fabry', 'adtkd', 'umod', 'hnf1b', 'muc1'],
        caseIds: [],
        guidelineIds: ['kdigo_adpkd_2025'],
        pathologyKeywords: [],
      },
    ],
  },
  {
    id: 'dom_15_stones',
    number: 15,
    title: 'Nephrolithiasis & Obstructive Uropathy',
    summary:
      'Metabolic stone evaluation, calcium oxalate/uric acid/cystine/struvite stones, and post-obstructive diuresis.',
    relatedESENephTopics: [],
    caseIds: [],
    guidelineIds: ['kdigo_ckd_2024'],
    pathologyRefs: [],
    subtopics: [
      {
        id: 'sub_stones_metabolic',
        title: 'Metabolic Nephrolithiasis & Hyperoxaluria',
        description: '24-hour urine supersaturation, enteric/primary hyperoxaluria, potassium citrate, and cystinuria.',
        keywords: ['stone', 'nephrolithiasis', 'oxalate', 'citrate', 'cystinuria', 'uric acid'],
        caseIds: [],
        guidelineIds: ['kdigo_ckd_2024'],
        pathologyKeywords: [],
      },
      {
        id: 'sub_stones_obstruction',
        title: 'Obstructive Uropathy & Retroperitoneal Fibrosis',
        description: 'Acute decompression, post-obstructive diuresis monitoring, and IgG4-related RPF.',
        keywords: ['obstruction', 'hydronephrosis', 'post-obstructive', 'retroperitoneal fibrosis'],
        caseIds: [],
        guidelineIds: ['kdigo_ckd_2024'],
        pathologyKeywords: [],
      },
    ],
  },
  {
    id: 'dom_16_preg',
    number: 16,
    title: 'Pregnancy & Kidney Disease',
    summary:
      'Physiological renal adaptations, teratogen switching, pre-eclampsia vs lupus flare vs TMA, and pregnancy dialysis.',
    relatedESENephTopics: ['Pregnancy and kidney disease'],
    caseIds: [],
    guidelineIds: ['kdigo_ln_2024', 'kdigo_bp_2021'],
    pathologyRefs: [],
    subtopics: [
      {
        id: 'sub_preg_ckd',
        title: 'Pre-Conception Counselling & Safe Immunosuppression',
        description: 'Stopping RASi/MMF/cyclophosphamide; safe use of tacrolimus, azathioprine, HCQ, and aspirin.',
        keywords: ['pregnancy', 'pre-eclampsia', 'labetalol', 'nifedipine', 'teratogenic', 'hellp', 'sflt'],
        caseIds: [],
        guidelineIds: ['kdigo_ln_2024', 'kdigo_bp_2021'],
        pathologyKeywords: [],
      },
    ],
  },
  {
    id: 'dom_17_sys',
    number: 17,
    title: 'Systemic Autoimmune & Vasculitic Kidney Disease',
    summary:
      'Lupus nephritis (KDIGO 2024), ANCA-associated vasculitis (KDIGO 2024), TMA/aHUS, and scleroderma renal crisis.',
    relatedESENephTopics: ['Lupus nephritis', 'ANCA-associated vasculitis'],
    caseIds: ['case_aav_pulm_renal'],
    guidelineIds: ['kdigo_ln_2024', 'kdigo_aav_2024'],
    pathologyRefs: [
      { id: 'pref_sys_ln', label: 'Lupus Nephritis Atlas (ISN/RPS & Full-House IF)', atlasDiseaseId: 'lupus' },
    ],
    subtopics: [
      {
        id: 'sub_sys_ln',
        title: 'Lupus Nephritis Induction & Maintenance',
        description: 'Triple therapy (GC + MPA + voclosporin/belimumab), obinutuzumab (REGENCY), and flares.',
        keywords: ['lupus', 'voclosporin', 'belimumab', 'aurora', 'bliss-ln', 'regency', 'obinutuzumab'],
        caseIds: [],
        guidelineIds: ['kdigo_ln_2024'],
        pathologyKeywords: ['lupus'],
      },
      {
        id: 'sub_sys_aav',
        title: 'ANCA-Associated Vasculitis & Systemic TMA',
        description: 'PEXIVAS steroid taper, avacopan (ADVOCATE), rituximab maintenance, and scleroderma renal crisis.',
        keywords: ['anca', 'vasculitis', 'avacopan', 'pexivas', 'advocate', 'scleroderma', 'ahus'],
        caseIds: ['case_aav_pulm_renal'],
        guidelineIds: ['kdigo_aav_2024'],
        pathologyKeywords: [],
      },
    ],
  },
  {
    id: 'dom_18_pharm',
    number: 18,
    title: 'Renal Pharmacology & Onconephrology',
    summary:
      'Renal drug clearance, DOACs/antimicrobials in CKD/KRT, checkpoint inhibitor nephrotoxicity, and myeloma cast nephropathy.',
    relatedESENephTopics: ['Renal pharmacology'],
    caseIds: [],
    guidelineIds: ['kdigo_ckd_2024'],
    pathologyRefs: [],
    subtopics: [
      {
        id: 'sub_pharm_dosing',
        title: 'Drug Dosing in CKD, KRT & Onconephrology',
        description: 'Vancomycin/aminoglycoside/DOAC dosing, lithium NDI, VEGF-TMA, and ICI-AIN.',
        keywords: ['dosing', 'doac', 'apixaban', 'lithium', 'onconephrology', 'checkpoint', 'vegf', 'myeloma'],
        caseIds: [],
        guidelineIds: ['kdigo_ckd_2024'],
        pathologyKeywords: [],
      },
    ],
  },
  {
    id: 'dom_19_ccn',
    number: 19,
    title: 'Critical Care Nephrology & CRRT',
    summary:
      'ICU KRT initiation timing (STARRT-AKI), CRRT modalities, regional citrate anticoagulation, and extracorporeal clearance.',
    relatedESENephTopics: ['Critical care nephrology'],
    caseIds: [],
    guidelineIds: ['kdigo_aki_2012'],
    pathologyRefs: [],
    subtopics: [
      {
        id: 'sub_ccn_crrt',
        title: 'CRRT Prescribing, Citrate Anticoagulation & Timing',
        description: 'Effluent dose 20–25 mL/kg/h, citrate accumulation ratio, and STARRT-AKI conservative timing.',
        keywords: ['crrt', 'citrate', 'starrt-aki', 'effluent', 'icu', 'cvvhdf'],
        caseIds: [],
        guidelineIds: ['kdigo_aki_2012'],
        pathologyKeywords: [],
      },
    ],
  },
  {
    id: 'dom_20_paed',
    number: 20,
    title: 'Paediatric & Transition Nephrology',
    summary:
      'Childhood nephrotic syndrome, STEC-HUS vs aHUS (ECULISHU), CAKUT, and adolescent transition to adult care.',
    relatedESENephTopics: ['Paediatric nephrology'],
    caseIds: [],
    guidelineIds: ['kdigo_gd_2021'],
    pathologyRefs: [],
    subtopics: [
      {
        id: 'sub_paed_hus',
        title: 'Childhood Nephrotic Syndrome, HUS & CAKUT',
        description: 'STEC-HUS supportive care (ECULISHU), complement-mediated aHUS, and steroid-resistant NS genetics.',
        keywords: ['paediatric', 'pediatric', 'stec-hus', 'eculishu', 'cakut', 'childhood'],
        caseIds: [],
        guidelineIds: ['kdigo_gd_2021'],
        pathologyKeywords: [],
      },
    ],
  },
];
