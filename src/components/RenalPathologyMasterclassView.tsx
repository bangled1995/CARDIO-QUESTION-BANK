import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  FileText,
  HelpCircle,
  Layers,
  Loader2,
  Lock,
  MessageSquare,
  Microscope,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { HistopathologyAtlasView } from './HistopathologyAtlasView';
import { RenalPathologyQuestionBankView } from './RenalPathologyQuestionBankView';
import {
  type CaseAttempt,
  type CaseExaminerEvaluation,
  type CaseStageTurn,
  type ESENephTopic,
  type LabValue,
  type PathologyExaminerAssessment,
  type PathologyExaminerScoreBreakdown,
} from '../types/nephrology';
import { sanitizeClinicalInputForAi } from '../utils/caseExaminer';

type PathologyTopicId = 'membranous' | 'lupus' | 'iga';

interface PathologySection {
  heading: string;
  content: string;
  keyPoints?: string[];
}

interface PathologyTopicCard {
  id: PathologyTopicId;
  title: string;
  classificationTag: string;
  summary: string;
  qbankTopic: ESENephTopic;
  guidelineAnchor: string;
  sections: [PathologySection, PathologySection, PathologySection, PathologySection];
}

interface BiopsyConceptRule {
  label: string;
  keywords: string[];
}

interface InteractiveBiopsyStage {
  stageNumber: 1 | 2 | 3 | 4 | 5;
  shortTitle: string;
  title: string;
  findingsTitle: string;
  narrative: string;
  findingsBullets: string[];
  labs?: LabValue[];
  prompt: string;
  conceptChecklist: BiopsyConceptRule[];
  prewrittenFeedbackSummary: string;
  consultantTakeaways: string[];
  guidelineAnchor: string;
}

const MN_CASE_ID = 'rp_case_mn_biopsy_01';
const MN_CASE_TITLE = 'CASE 1: MEMBRANOUS NEPHROPATHY';
const MN_PATIENT_SCENARIO =
  'A 62-year-old previously healthy woman is referred to the nephrology clinic with a 4-month history of progressive bilateral pitting ankle oedema, periorbital swelling on waking, frothy urine, and 5 kg weight gain. She takes no regular prescribed medications or NSAIDs and has no history of diabetes, rash, arthralgia, or recent infection.';

const MN_CASE_LEARNING_OBJECTIVES = [
  'Formulate a structured differential diagnosis and secondary workup for adult-onset nephrotic syndrome',
  'Interpret light microscopy (Jones silver GBM spikes), immunofluorescence (granular IgG4 + C3 + PLA2R), and electron microscopy (subepithelial deposits, Ehrenreich-Churg staging) in membranous nephropathy',
  'Apply KDIGO 2021 Glomerular Diseases risk stratification, anti-PLA2R serology monitoring, and VTE prophylaxis principles',
];

const MN_BIOPSY_STAGES: InteractiveBiopsyStage[] = [
  {
    stageNumber: 1,
    shortTitle: 'Clinical Presentation',
    title: 'STAGE 1: CLINICAL PRESENTATION',
    findingsTitle: 'Patient Vignette & Initial Laboratory Panel',
    narrative:
      'On examination, blood pressure is 138/84 mmHg, heart rate 76 bpm, JVP is not elevated, and there is symmetrical pitting oedema extending to the mid-shins. Chest auscultation is clear and there are no palpable lymph nodes or abdominal masses. Urinalysis shows 4+ protein and trace blood.',
    findingsBullets: [
      '4-month progressive nephrotic presentation with preserved excretory kidney function.',
      'Serum anti-PLA2R antibody, viral serology, autoimmune panel, and malignancy screening have been sent and are pending.',
    ],
    labs: [
      { parameter: 'Serum Creatinine', value: '74 µmol/L', referenceRange: '45–84 µmol/L', flag: 'Normal' },
      { parameter: 'eGFR (CKD-EPI)', value: '78 mL/min/1.73m²', referenceRange: '>60', flag: 'Normal' },
      { parameter: 'Serum Albumin', value: '21 g/L', referenceRange: '35–50 g/L', flag: 'Critical' },
      { parameter: 'Urine PCR', value: '840 mg/mmol (~8.4 g/day)', referenceRange: '<15 mg/mmol', flag: 'High' },
      { parameter: 'Total Cholesterol', value: '8.9 mmol/L', referenceRange: '<5.0 mmol/L', flag: 'High' },
      { parameter: 'Urine Microscopy', value: '2–3 RBC/HPF, oval fat bodies, no cellular casts', referenceRange: 'Normal', flag: 'Normal' },
    ],
    prompt:
      'What are your primary differential diagnoses for this presentation, and which targeted blood, urine, serological, and screening investigations should be performed?',
    conceptChecklist: [
      {
        label: 'Recognised nephrotic syndrome with severe hypoalbuminaemia',
        keywords: ['nephrotic', 'hypoalbuminaemia', 'hypoalbuminemia', 'proteinuria', 'oedema', 'edema'],
      },
      {
        label: 'Listed major adult primary podocytopathy/GN differentials (MN, FSGS, MCD, amyloidosis)',
        keywords: ['membranous', 'fsgs', 'minimal change', 'amyloid'],
      },
      {
        label: 'Included anti-PLA2R serology and secondary workup (HBV/HCV/HIV, SLE/ANA, malignancy)',
        keywords: ['pla2r', 'hepatitis', 'hbv', 'hiv', 'ana', 'lupus', 'malignancy', 'secondary', 'spep', 'light chain'],
      },
    ],
    prewrittenFeedbackSummary:
      'This patient presents with classic severe nephrotic syndrome (nephrotic-range proteinuria ~8.4 g/day, serum albumin 21 g/L, hypercholesterolaemia, and peripheral oedema) with preserved eGFR. In a non-diabetic 62-year-old adult, leading differentials include primary or secondary membranous nephropathy, minimal change disease, primary FSGS, and renal amyloidosis (AL/AA).',
    consultantTakeaways: [
      'Core serology & secondary screen: serum anti-PLA2R antibody (and THSD7A if negative), hepatitis B/C and HIV serology, ANA/anti-dsDNA/C3/C4, serum/urine protein electrophoresis with serum free light chains, and HbA1c.',
      'Age-appropriate malignancy evaluation (chest imaging, breast/colorectal/cervical screening as indicated) is essential in older adults presenting with suspected membranous nephropathy.',
      'Assess thromboembolic risk promptly: serum albumin <25 g/L (especially approaching 20 g/L) confers high VTE risk if membranous nephropathy is confirmed.',
    ],
    guidelineAnchor: 'KDIGO 2021 Glomerular Diseases Guideline · Chapter 3',
  },
  {
    stageNumber: 2,
    shortTitle: 'Light Microscopy',
    title: 'STAGE 2: LIGHT MICROSCOPY',
    findingsTitle: 'Kidney Biopsy — Light Microscopy Description',
    narrative:
      'A diagnostic ultrasound-guided percutaneous kidney biopsy yields 18 glomeruli (1 globally sclerosed). Glomerular capillary walls show diffuse, uniform thickening across all loops on H&E and PAS stains, without mesangial expansion, endocapillary hypercellularity, or crescents.',
    findingsBullets: [
      'Jones methenamine silver stain demonstrates subepithelial outward projections ("spikes") and focal intramembranous lucencies ("pinholes") along the outer aspect of the glomerular basement membrane (GBM).',
      'Masson trichrome stain shows tiny red-staining (fuchsinophilic) subepithelial deposits lining the capillary loops.',
      'Tubulointerstitium shows minimal chronic change (<10% interstitial fibrosis and tubular atrophy); Congo red stain is negative.',
    ],
    prompt:
      'Interpret these light microscopy findings. What key morphological features support membranous nephropathy over proliferative or infiltrative glomerulopathies?',
    conceptChecklist: [
      {
        label: 'Identified uniform/diffuse GBM capillary wall thickening without hypercellularity',
        keywords: ['thicken', 'normocellular', 'no proliferation', 'no hypercellularity', 'capillary wall'],
      },
      {
        label: 'Recognised Jones silver subepithelial spikes and/or pinholes',
        keywords: ['spike', 'silver', 'jones', 'pinhole', 'lucenc'],
      },
      {
        label: 'Noted absence of crescents, low chronicity (<10% IFTA), or negative Congo red',
        keywords: ['crescent', 'ifta', 'fibrosis', 'congo', 'amyloid', 'chronicity'],
      },
    ],
    prewrittenFeedbackSummary:
      'Diffuse uniform capillary wall thickening in a normocellular glomerulus combined with Jones silver epimembranous "spikes" and "pinholes" is the hallmark light-microscopic signature of membranous nephropathy.',
    consultantTakeaways: [
      'Why spikes form: silver stains basement membrane matrix black, whereas immune deposits do not take up silver—creating dark projections ("spikes") of new GBM matrix rising between clear subepithelial deposits.',
      'Normocellularity helps exclude membranoproliferative GN or diffuse proliferative lupus (Class IV), while negative Congo red excludes amyloidosis.',
      'Minimal IFTA (<10%) and absence of crescents indicate preserved parenchymal reserve and favourable potential for remission.',
    ],
    guidelineAnchor: 'IKMG / ESENeph Renal Pathology Standards',
  },
  {
    stageNumber: 3,
    shortTitle: 'Immunofluorescence',
    title: 'STAGE 3: IMMUNOFLUORESCENCE',
    findingsTitle: 'Kidney Biopsy — Immunofluorescence Staining Pattern',
    narrative:
      'Direct immunofluorescence on frozen cortical tissue demonstrates diffuse, global, fine granular ("beaded") capillary wall staining for IgG (3+) and C3 (2+) outlining every glomerular capillary loop.',
    findingsBullets: [
      'IgG subclass staining shows strong IgG4 predominance (3+), with trace IgG1 and absent IgG2/IgG3.',
      'Glomerular antigen immunohistochemistry/IF is strongly positive for PLA2R along the capillary walls.',
      'IgA, IgM, and C1q are negative (no "full-house" pattern); kappa and lambda light chains stain with equal intensity.',
    ],
    prompt:
      'Interpret this immunofluorescence pattern. What do IgG4 predominance, PLA2R staining, and the absence of C1q/IgA/IgM signify?',
    conceptChecklist: [
      {
        label: 'Identified granular/beaded capillary loop IgG and C3 immune complex staining',
        keywords: ['granular', 'beaded', 'igg', 'c3', 'capillary'],
      },
      {
        label: 'Linked IgG4 predominance and PLA2R positivity to primary membranous nephropathy',
        keywords: ['igg4', 'pla2r', 'primary'],
      },
      {
        label: 'Contrasted against "full-house" / C1q staining seen in secondary lupus Class V',
        keywords: ['full-house', 'full house', 'c1q', 'lupus', 'secondary', 'class v', 'linear'],
      },
    ],
    prewrittenFeedbackSummary:
      'Diffuse fine granular capillary-loop IgG and C3 with IgG4 subclass predominance and positive glomerular PLA2R staining strongly supports primary PLA2R-associated membranous nephropathy.',
    consultantTakeaways: [
      'Granular capillary-wall IgG/C3 reflects in-situ immune complex formation against podocyte antigens (distinguishing MN cleanly from the linear IgG staining of anti-GBM disease).',
      'IgG4 predominance + PLA2R positivity favours primary MN, whereas IgG1/IgG2/IgG3 predominance and C1q/IgA/IgM ("full-house") staining point toward lupus membranous nephritis (ISN/RPS Class V) or other secondary causes.',
      'Equal kappa and lambda staining excludes monoclonal immunoglobulin deposition disease (MIDD) or proliferative GN with monoclonal Ig deposits.',
    ],
    guidelineAnchor: 'KDIGO 2021 Glomerular Diseases Guideline · Chapter 3',
  },
  {
    stageNumber: 4,
    shortTitle: 'Electron Microscopy',
    title: 'STAGE 4: ELECTRON MICROSCOPY',
    findingsTitle: 'Kidney Biopsy — Ultrastructural Electron Microscopy Findings',
    narrative:
      'Electron microscopy reveals numerous discrete electron-dense immune complex deposits situated exclusively on the subepithelial (outer) aspect of the glomerular basement membrane beneath the podocyte foot processes.',
    findingsBullets: [
      'Projections of newly synthesised GBM matrix extend outwards between deposits (Stage II), with several deposits partially encircled by new basement membrane material (Stage III).',
      'Podocytes exhibit diffuse (>80%) foot process effacement with microvillous transformation.',
      'No subendothelial deposits, no mesangial electron-dense deposits, and no endothelial tubuloreticular inclusions are identified.',
    ],
    prompt:
      'What is the most likely pathological diagnosis and Ehrenreich–Churg ultrastructural stage, and why is the absence of subendothelial/mesangial deposits and tubuloreticular inclusions important?',
    conceptChecklist: [
      {
        label: 'Stated membranous nephropathy as the pathological diagnosis',
        keywords: ['membranous'],
      },
      {
        label: 'Identified subepithelial deposits, Ehrenreich-Churg Stage II–III, and podocyte foot process effacement',
        keywords: ['subepithelial', 'ehrenreich', 'stage ii', 'stage iii', 'stage 2', 'stage 3', 'effacement', 'podocyte'],
      },
      {
        label: 'Noted absence of subendothelial/mesangial deposits and tubuloreticular inclusions argues against lupus Class V',
        keywords: ['subendothelial', 'mesangial', 'tubuloreticular', 'lupus', 'secondary'],
      },
    ],
    prewrittenFeedbackSummary:
      'The ultrastructural findings confirm Primary Membranous Nephropathy at Ehrenreich–Churg Stage II–III, characterised by subepithelial electron-dense deposits, intervening basement membrane spikes/encirclement, and diffuse podocyte foot process effacement.',
    consultantTakeaways: [
      'Ehrenreich–Churg stages track deposit evolution over time: Stage I (early small subepithelial deposits), Stage II (GBM spikes between deposits), Stage III (deposits incorporated into GBM), Stage IV (resorbed electron-lucent deposits / thickened remodelled GBM).',
      'Pure subepithelial localisation with no mesangial/subendothelial deposits and no tubuloreticular inclusions makes secondary SLE Class V lupus nephritis unlikely.',
    ],
    guidelineAnchor: 'Ehrenreich–Churg Ultrastructural Classification · Renal Pathology',
  },
  {
    stageNumber: 5,
    shortTitle: 'Diagnosis & Correlation',
    title: 'STAGE 5: DIAGNOSIS AND CLINICAL CORRELATION',
    findingsTitle: 'Integrated Serology & Complete Clinical-Pathological Synthesis',
    narrative:
      'Returned serology shows elevated serum anti-PLA2R IgG antibody at 148 RU/mL (reference <14 RU/mL). Hepatitis B surface antigen, hepatitis C antibody, HIV, ANA, and age-appropriate malignancy screening are all negative. Blood pressure remains 138/84 mmHg and eGFR is stable at 78 mL/min/1.73m² after starting supportive therapy.',
    findingsBullets: [
      'Final Integrated Diagnosis: Primary PLA2R-Associated Membranous Nephropathy (Ehrenreich–Churg Stage II–III, low chronicity <10% IFTA).',
      'Pending 6-month supportive care response versus high-risk features (proteinuria ~8.4 g/day, albumin 21 g/L, anti-PLA2R 148 RU/mL -> High Risk profile).',
    ],
    prompt:
      'Synthesise the clinical risk stratification, KDIGO 2021 management recommendations (immunosuppression vs supportive therapy), venous thromboembolism prophylaxis, and how anti-PLA2R antibodies guide monitoring.',
    conceptChecklist: [
      {
        label: 'Applied KDIGO risk stratification (Moderate–High risk: proteinuria >3.5–8 g/d, anti-PLA2R >50 RU/mL, albumin 21 g/L)',
        keywords: ['risk', 'high', 'moderate', 'kdigo', 'proteinuria'],
      },
      {
        label: 'Included supportive therapy (RASi ACEi/ARB, BP/oedema/lipid control) and immunosuppressive choices (rituximab, CNI, or cyclophosphamide)',
        keywords: ['rasi', 'acei', 'arb', 'ramipril', 'rituximab', 'tacrolimus', 'ciclosporin', 'cyclophosphamide', 'sglt2'],
      },
      {
        label: 'Addressed VTE/anticoagulation assessment (albumin <25 g/L) and serial anti-PLA2R immunological monitoring',
        keywords: ['anticoagul', 'thrombosis', 'vte', 'warfarin', 'lmwh', 'albumin', 'monitor', 'serial', 'titre', 'titer', 'remission'],
      },
    ],
    prewrittenFeedbackSummary:
      'This integrates into Primary Anti-PLA2R-Positive Membranous Nephropathy (High-Risk tier by KDIGO 2021 criteria given proteinuria >8 g/day, serum albumin 21 g/L, and anti-PLA2R >50 RU/mL). Serial anti-PLA2R titres, optimised supportive care, and careful VTE prophylaxis evaluation underpin consultant management.',
    consultantTakeaways: [
      'Anti-PLA2R antibodies: ~70–80% of primary MN cases are anti-PLA2R positive. KDIGO 2021 notes kidney biopsy may not be strictly required in anti-PLA2R+ patients with normal, stable eGFR and no secondary red flags, though biopsy remains mandatory when eGFR declines or features are atypical.',
      'Primary vs Secondary associations: Primary MN is driven by podocyte autoantigens (PLA2R, THSD7A) with IgG4 predominance. Secondary MN (~20–30%) is linked to malignancy (notably NELL-1 in older adults), chronic infections (HBV, HCV, syphilis), autoimmune disease (SLE Class V with "full-house" IF), and drugs (NSAIDs, gold, penicillamine).',
      'KDIGO 2021 Risk Stratification: Low risk (normal eGFR, proteinuria <3.5 g/d, albumin >30 g/L) -> supportive care alone; Moderate risk (normal eGFR, proteinuria >3.5 g/d without ≥50% reduction at 6 mo) -> wait-and-see 6 mo or rituximab/CNI; High risk (eGFR <60 or proteinuria >8 g/d for >6 mo or anti-PLA2R >50 RU/mL) -> rituximab, cyclophosphamide + glucocorticoids, or CNI + rituximab; Very High risk (life-threatening nephrotic syndrome or rapid eGFR decline) -> cyclical cyclophosphamide + glucocorticoids.',
      'Monitoring & Management Principles: Initiate maximally tolerated RAS blockade (ACEi/ARB), sodium restriction (<2 g/d), loop diuretics, lipid-lowering therapy, and assess prophylactic anticoagulation (warfarin or LMWH) whenever serum albumin is <20–25 g/L after weighing bleeding risk. Track serial anti-PLA2R titres every 3–6 months because immunological remission precedes clinical proteinuria remission by weeks to months.',
    ],
    guidelineAnchor: 'KDIGO 2021 Glomerular Diseases Guideline · Chapter 3 (PMID: 34556256)',
  },
];

const PATHOLOGY_TOPICS: PathologyTopicCard[] = [
  {
    id: 'membranous',
    title: 'Membranous Nephropathy',
    classificationTag: 'Subepithelial Immune Deposits · Ehrenreich–Churg I–IV',
    summary:
      'Diffuse glomerular basement membrane thickening without hypercellularity, driven by podocyte-antigen immune complex formation.',
    qbankTopic: 'Membranous nephropathy',
    guidelineAnchor: 'KDIGO 2021 Glomerular Diseases Guideline',
    sections: [
      {
        heading: 'Light Microscopy',
        content:
          'Glomeruli show diffuse, uniform thickening of capillary walls without mesangial or endocapillary proliferation. Jones methenamine silver stain demonstrates outward basement membrane projections ("spikes") and intramembranous lucencies ("pinholes") formed as new matrix surrounds subepithelial deposits.',
        keyPoints: [
          'Normocellular glomerular tuft in primary disease (marked proliferation raises suspicion for lupus Class V or secondary MN).',
          'PAS stain highlights thickened capillary loops; Masson trichrome may show tiny subepithelial fuchsinophilic deposits.',
        ],
      },
      {
        heading: 'Immunofluorescence',
        content:
          'Diffuse, fine granular ("beaded") capillary wall staining for IgG and C3. Primary membranous nephropathy classically shows IgG4 predominance alongside positive glomerular PLA2R (or THSD7A) antigen staining.',
        keyPoints: [
          'IgG4 predominance favours primary anti-PLA2R+ disease; IgG1/IgG2/IgG3 or C1q co-staining ("full-house") suggests secondary lupus Class V.',
          'NELL-1 positivity warrants targeted evaluation for occult malignancy or thiol-containing medications.',
        ],
      },
      {
        heading: 'Electron Microscopy',
        content:
          'Confirms electron-dense immune complex deposits strictly along the subepithelial surface of the glomerular basement membrane with diffuse podocyte foot process effacement. Ehrenreich–Churg staging (I–IV) tracks deposit incorporation into the GBM.',
        keyPoints: [
          'Stage I: Small subepithelial deposits with minimal GBM reaction.',
          'Stage II: Basement membrane spikes projecting between deposits.',
          'Stage III–IV: Deposits encircled by new GBM matrix, gradually becoming electron-lucent.',
        ],
      },
      {
        heading: 'Clinical Correlation',
        content:
          'Presents characteristically with adult nephrotic syndrome and high venous thromboembolism risk, particularly when serum albumin falls below 25 g/L. In anti-PLA2R-positive patients with normal, stable eGFR and no atypical features, KDIGO 2021 notes that diagnostic biopsy may be deferred.',
        keyPoints: [
          'Screen secondary triggers (hepatitis B/C, SLE, NSAIDs, age-appropriate malignancy) especially if PLA2R-negative.',
          'Risk-stratify by proteinuria, eGFR trajectory, and anti-PLA2R titre before starting rituximab, calcineurin inhibitors, or cyclical cyclophosphamide.',
        ],
      },
    ],
  },
  {
    id: 'lupus',
    title: 'Lupus Nephritis',
    classificationTag: 'ISN/RPS Classes I–VI · Activity & Chronicity Indices',
    summary:
      'Immune-complex glomerulonephritis in SLE requiring histological classification and NIH activity/chronicity scoring to guide immunosuppression.',
    qbankTopic: 'Lupus nephritis',
    guidelineAnchor: 'KDIGO 2024 Lupus Nephritis Guideline · ISN/RPS 2018 Revision',
    sections: [
      {
        heading: 'ISN/RPS Classification',
        content:
          'Kidney biopsy assigns Classes I to VI by light microscopy and immunofluorescence distribution: Class I (minimal mesangial), Class II (mesangial proliferative), Class III (focal proliferative, <50% glomeruli), Class IV (diffuse proliferative, ≥50% glomeruli), Class V (membranous, may coexist with III/IV), and Class VI (advanced sclerosing, ≥90% globally sclerosed glomeruli).',
        keyPoints: [
          'Classes III and IV represent active proliferative disease requiring prompt induction immunosuppression.',
          'Mixed Class III+V or IV+V lesions follow proliferative Class III/IV treatment intensity.',
        ],
      },
      {
        heading: 'Activity and Chronicity Indices',
        content:
          'The modified NIH scoring system separates reversible inflammatory activity (score /24) from irreversible parenchymal scarring (score /12) in Class III and IV biopsies.',
        keyPoints: [
          'Activity Index (/24): Endocapillary hypercellularity, neutrophils/karyorrhexis, fibrinoid necrosis (×2), hyaline deposits, cellular/fibrocellular crescents (×2), and interstitial inflammation.',
          'Chronicity Index (/12): Total glomerulosclerosis, fibrous crescents, tubular atrophy, and interstitial fibrosis.',
        ],
      },
      {
        heading: 'Histopathological Features',
        content:
          'Light microscopy in active Class III/IV shows endocapillary hypercellularity, leukocyte infiltration, karyorrhexis, cellular crescents, and thick eosinophilic "wire-loop" capillary walls produced by bulky subendothelial deposits. Immunofluorescence demonstrates a classic "full-house" pattern (IgG, IgA, IgM, C3, and C1q).',
        keyPoints: [
          'Electron microscopy shows subendothelial, mesangial, and/or subepithelial electron-dense deposits.',
          'Endothelial tubuloreticular inclusions ("myxovirus-like particles") reflect heightened type I interferon activity.',
        ],
      },
      {
        heading: 'Clinical Correlation',
        content:
          'Active proliferative flares typically present with haematuria, cellular casts, proteinuria, declining eGFR, hypocomplementaemia (low C3 and low C4), and elevated anti-dsDNA titres, whereas pure Class V often presents with nephrotic proteinuria and relatively bland sediment.',
        keyPoints: [
          'Hydroxychloroquine is recommended for all lupus nephritis patients unless contraindicated.',
          'Repeat biopsy is valuable for refractory proteinuria, unexplained relapse, or distinguishing active inflammation from chronic damage before escalating therapy.',
        ],
      },
    ],
  },
  {
    id: 'iga',
    title: 'IgA Nephropathy',
    classificationTag: 'Oxford MEST-C Classification · Granular Mesangial IgA',
    summary:
      'Most common primary glomerulonephritis worldwide, diagnosed by dominant or codominant mesangial IgA immunofluorescence and scored by Oxford MEST-C criteria.',
    qbankTopic: 'IgA nephropathy',
    guidelineAnchor: 'KDIGO 2025 IgAN & IgAV Guideline · Oxford MEST-C Working Group',
    sections: [
      {
        heading: 'Oxford MEST-C Classification',
        content:
          'Biopsies with adequate glomerular sampling are scored across five independent histological variables: M (mesangial hypercellularity: M0 ≤50%, M1 >50% of glomeruli with ≥4 mesangial cells/area), E (endocapillary hypercellularity: E0/E1), S (segmental glomerulosclerosis: S0/S1), T (tubular atrophy/interstitial fibrosis: T0 0–25%, T1 26–50%, T2 >50%), and C (crescents: C0 none, C1 <25%, C2 ≥25% of glomeruli).',
        keyPoints: [
          'All five MEST-C components should be reported alongside clinical risk variables rather than used in isolation.',
          'M1, E1, and C1/C2 reflect potentially modifiable active lesions; S1 and T1/T2 indicate chronic scarring.',
        ],
      },
      {
        heading: 'Histopathological Features',
        content:
          'Light microscopy shows mesangial matrix expansion and hypercellularity, sometimes accompanied by focal segmental sclerosis, endocapillary proliferation, or crescents. Diagnosis relies on immunofluorescence demonstrating dominant or codominant granular mesangial IgA deposition, frequently with C3 and variable IgG or IgM.',
        keyPoints: [
          'Electron microscopy reveals electron-dense immune deposits confined primarily to the mesangial and paramesangial matrix.',
          'Serum C3 and C4 remain normal, helping distinguish IgAN from lupus or infection-related glomerulonephritis.',
        ],
      },
      {
        heading: 'Prognostic Interpretation',
        content:
          'Among Oxford MEST-C components, tubular atrophy and interstitial fibrosis (T1/T2) is the strongest independent histological predictor of progression to kidney failure, whereas C2 crescents signify heightened risk of rapid functional decline.',
        keyPoints: [
          'Combine MEST-C scores with baseline eGFR, blood pressure, and proteinuria in the International IgAN Prediction Tool at biopsy.',
          'Histological lesions alone do not mandate immunosuppression when proteinuria is controlled on optimal supportive care.',
        ],
      },
      {
        heading: 'Clinical Correlation',
        content:
          'Classically presents with synpharyngitic macroscopic haematuria (coinciding within 1–3 days of mucosal infection) or asymptomatic persistent microscopic haematuria with proteinuria. Optimised supportive care (maximally tolerated RAS blockade, strict BP control, and SGLT2 inhibition when indicated) forms the universal foundation.',
        keyPoints: [
          'Always exclude secondary IgA deposition (chronic liver disease, inflammatory bowel disease, coeliac disease, IgA vasculitis).',
          'Persistent proteinuria ≥0.75–1.0 g/day despite ≥90 days of optimised supportive care identifies high-risk disease warranting targeted therapy consideration.',
        ],
      },
    ],
  },
];

function evaluateStageDeterministically(
  stage: InteractiveBiopsyStage,
  responseText: string
): {
  matchedConcepts: string[];
  missedConcepts: string[];
  evaluation: CaseExaminerEvaluation;
} {
  const normalized = responseText.toLowerCase();
  const matchedConcepts: string[] = [];
  const missedConcepts: string[] = [];

  for (const rule of stage.conceptChecklist) {
    const hit = rule.keywords.some((kw) => normalized.includes(kw));
    if (hit) {
      matchedConcepts.push(rule.label);
    } else {
      missedConcepts.push(rule.label);
    }
  }

  const coverageRatio =
    stage.conceptChecklist.length > 0
      ? matchedConcepts.length / stage.conceptChecklist.length
      : 1;
  const baseScore = Math.round(55 + coverageRatio * 40);

  const evaluation: CaseExaminerEvaluation = {
    clinicalAssessment: stage.prewrittenFeedbackSummary,
    strengths: matchedConcepts,
    incorrectPoints: [],
    missingConsiderations: missedConcepts,
    acceptedAlternatives: [],
    suggestedImprovements: stage.consultantTakeaways,
    followUpQuestion: null,
    followUpRationale: '',
    stageMastered: true,
    rubric: {
      diagnosticReasoning: baseScore,
      investigationSelection: baseScore,
      managementDecisions: baseScore,
      guidelineKnowledge: baseScore,
      patientSafetyMonitoring: baseScore,
      weightedTotal: baseScore,
    },
    guidelineAlignment: stage.guidelineAnchor,
    verifiedCitations: [],
    unverifiedOrUnavailableEvidence: [],
    takeHomePearl: stage.consultantTakeaways[0] || stage.prewrittenFeedbackSummary,
    aiDisclaimer: 'Deterministic educational feedback — Renal Pathology Masterclass.',
  };

  return { matchedConcepts, missedConcepts, evaluation };
}

function validatePathologyExaminerEvaluation(
  data: unknown,
  expectedMode: 'initial' | 'follow_up'
): CaseExaminerEvaluation | null {
  if (!data || typeof data !== 'object') return null;
  const ev = data as Partial<CaseExaminerEvaluation>;
  const pe = ev.pathologyExaminer as Partial<PathologyExaminerAssessment> | undefined;
  if (!pe || typeof pe !== 'object') return null;

  if (
    !Array.isArray(pe.correctObservations) ||
    !Array.isArray(pe.missingFindings) ||
    !Array.isArray(pe.incorrectInterpretations) ||
    !Array.isArray(pe.differentialDiagnoses) ||
    typeof pe.clinicalPathologicalReasoning !== 'string' ||
    pe.clinicalPathologicalReasoning.trim().length < 15 ||
    typeof pe.educationalExplanation !== 'string' ||
    pe.educationalExplanation.trim().length < 15
  ) {
    return null;
  }

  let sanitizedScoreBreakdown: PathologyExaminerScoreBreakdown | null = null;
  let sanitizedScoringAvailable = false;
  let scoringUnavailableReason = pe.scoringUnavailableReason;

  if (expectedMode === 'initial' && pe.scoringAvailable === true && pe.scoreBreakdown) {
    const sb = pe.scoreBreakdown;
    const isIntInRange = (val: unknown, min: number, max: number): val is number =>
      typeof val === 'number' && Number.isInteger(val) && val >= min && val <= max;

    if (
      isIntInRange(sb.findingsIdentified, 0, 4) &&
      isIntInRange(sb.interpretationAndDifferential, 0, 3) &&
      isIntInRange(sb.clinicalCorrelation, 0, 2) &&
      isIntInRange(sb.clarityAndPrioritisation, 0, 1)
    ) {
      const sum =
        sb.findingsIdentified +
        sb.interpretationAndDifferential +
        sb.clinicalCorrelation +
        sb.clarityAndPrioritisation;
      if (sum === sb.totalScoreOutOf10 && sum >= 0 && sum <= 10) {
        sanitizedScoringAvailable = true;
        sanitizedScoreBreakdown = {
          findingsIdentified: sb.findingsIdentified,
          interpretationAndDifferential: sb.interpretationAndDifferential,
          clinicalCorrelation: sb.clinicalCorrelation,
          clarityAndPrioritisation: sb.clarityAndPrioritisation,
          totalScoreOutOf10: sum,
          scoringRationale: String(sb.scoringRationale || '').trim(),
        };
      }
    }
    if (!sanitizedScoringAvailable && !scoringUnavailableReason) {
      scoringUnavailableReason = 'AI scoring validation failed; score marked unavailable.';
    }
  } else if (expectedMode === 'initial' && !scoringUnavailableReason) {
    scoringUnavailableReason = 'Scoring unavailable for this AI response.';
  }

  const followUpQ =
    expectedMode === 'initial' &&
    typeof pe.followUpQuestion === 'string' &&
    pe.followUpQuestion.trim().length > 5
      ? pe.followUpQuestion.trim()
      : null;

  return {
    clinicalAssessment: String(ev.clinicalAssessment || pe.clinicalPathologicalReasoning).trim(),
    strengths: pe.correctObservations.map(String).filter(Boolean),
    incorrectPoints: pe.incorrectInterpretations.map(String).filter(Boolean),
    missingConsiderations: pe.missingFindings.map(String).filter(Boolean),
    acceptedAlternatives: pe.differentialDiagnoses.map(String).filter(Boolean),
    suggestedImprovements: Array.isArray(ev.suggestedImprovements)
      ? ev.suggestedImprovements.map(String).filter(Boolean)
      : [pe.educationalExplanation.trim()],
    followUpQuestion: followUpQ,
    followUpRationale: String(ev.followUpRationale || '').trim(),
    stageMastered: expectedMode === 'follow_up' || !followUpQ,
    rubric: ev.rubric || {
      diagnosticReasoning: 0,
      investigationSelection: 0,
      managementDecisions: 0,
      guidelineKnowledge: 0,
      patientSafetyMonitoring: 0,
      weightedTotal: 0,
    },
    guidelineAlignment: String(ev.guidelineAlignment || '').trim(),
    verifiedCitations: Array.isArray(ev.verifiedCitations) ? ev.verifiedCitations : [],
    unverifiedOrUnavailableEvidence: Array.isArray(ev.unverifiedOrUnavailableEvidence)
      ? ev.unverifiedOrUnavailableEvidence.map(String).filter(Boolean)
      : [],
    takeHomePearl: String(ev.takeHomePearl || '').trim(),
    aiDisclaimer: String(ev.aiDisclaimer || '').trim(),
    pathologyExaminer: {
      mode: expectedMode,
      correctObservations: pe.correctObservations.map(String).filter(Boolean),
      missingFindings: pe.missingFindings.map(String).filter(Boolean),
      incorrectInterpretations: pe.incorrectInterpretations.map(String).filter(Boolean),
      differentialDiagnoses: pe.differentialDiagnoses.map(String).filter(Boolean),
      clinicalPathologicalReasoning: pe.clinicalPathologicalReasoning.trim(),
      followUpQuestion: followUpQ,
      educationalExplanation: pe.educationalExplanation.trim(),
      scoringAvailable: sanitizedScoringAvailable,
      scoreBreakdown: sanitizedScoreBreakdown,
      ...(scoringUnavailableReason ? { scoringUnavailableReason } : {}),
      formativeLabel:
        pe.formativeLabel ||
        'Formative educational feedback only — not validated ESENeph examination marks.',
    },
  };
}

function buildRevealedPathologyContext(upToStage: number): string {
  const stagesText = MN_BIOPSY_STAGES.filter((s) => s.stageNumber <= upToStage)
    .map((s) => {
      const labsStr = s.labs?.length
        ? `\nLabs: ${s.labs.map((l) => `${l.parameter}: ${l.value} (${l.flag || 'Normal'})`).join('; ')}`
        : '';
      return `${s.title}\n${s.narrative}\nFindings:\n${s.findingsBullets.map((b) => `- ${b}`).join('\n')}${labsStr}`;
    })
    .join('\n\n');
  return sanitizeClinicalInputForAi(`${MN_PATIENT_SCENARIO}\n\n${stagesText}`);
}

export function RenalPathologyMasterclassView() {
  const {
    user,
    setActiveModule,
    launchQBankWithFilter,
    guidelines,
    trials,
    uploadedDocuments,
    caseAttempts,
    saveCaseAttempt,
    resetCaseAttempt,
  } = useStudy();

  const [masterclassTab, setMasterclassTab] = useState<'guides_case' | 'atlas' | 'qbank'>('guides_case');
  const [selectedTopicId, setSelectedTopicId] = useState<PathologyTopicId | null>(null);
  const [inInteractiveCase, setInInteractiveCase] = useState(false);

  const savedAttempt: CaseAttempt | undefined = caseAttempts[MN_CASE_ID];

  const [activeStage, setActiveStage] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [unlockedStage, setUnlockedStage] = useState<number>(1);
  const [completedStages, setCompletedStages] = useState<number[]>([]);
  const [stageResponses, setStageResponses] = useState<Record<string, string>>({});
  const [followUpDrafts, setFollowUpDrafts] = useState<Record<string, string>>({});
  const [localStageThreads, setLocalStageThreads] = useState<Record<string, CaseStageTurn[]>>({});
  const [stageFeedbackVisible, setStageFeedbackVisible] = useState<Record<string, boolean>>({});
  const [aiExaminerMode, setAiExaminerMode] = useState<boolean>(false);
  const [evaluatingStage, setEvaluatingStage] = useState<number | null>(null);
  const [evaluatingFollowUpStage, setEvaluatingFollowUpStage] = useState<number | null>(null);
  const [aiErrorByStage, setAiErrorByStage] = useState<
    Record<number, { message: string; phase: 'initial' | 'follow_up'; retryable: boolean }>
  >({});
  const [validationNotice, setValidationNotice] = useState<string | null>(null);
  const [savingProgress, setSavingProgress] = useState(false);

  const hasHydratedRef = useRef(false);
  const hydratedModeRef = useRef(false);
  const inFlightAiRef = useRef(false);

  // Hydrate interactive case state from saved CaseAttempt (Firestore or guest localStorage)
  useEffect(() => {
    if (!savedAttempt) {
      if (hasHydratedRef.current) {
        hasHydratedRef.current = false;
        hydratedModeRef.current = false;
        setUnlockedStage(1);
        setCompletedStages([]);
        setStageResponses({});
        setFollowUpDrafts({});
        setLocalStageThreads({});
        setStageFeedbackVisible({});
        setActiveStage(1);
        setAiErrorByStage({});
      }
      return;
    }

    hasHydratedRef.current = true;
    const nextUnlocked = Math.max(1, Math.min(5, savedAttempt.unlockedStage || 1));
    setUnlockedStage(nextUnlocked);
    setCompletedStages(savedAttempt.completedStages || []);
    setLocalStageThreads((prev) =>
      Object.keys(prev).length > 0 ? prev : savedAttempt.stageThreads || {}
    );

    let detectedAiTurn = false;
    const hydratedResponses: Record<string, string> = {};
    const hydratedFollowUps: Record<string, string> = {};
    const hydratedFeedback: Record<string, boolean> = {};
    for (const st of MN_BIOPSY_STAGES) {
      const k = String(st.stageNumber);
      const threadTurns = savedAttempt.stageThreads?.[k];
      const turn1 = Array.isArray(threadTurns) && threadTurns.length > 0 ? threadTurns[0] : undefined;
      const turn2 = Array.isArray(threadTurns) && threadTurns.length > 1 ? threadTurns[1] : undefined;
      if (turn1?.evaluation?.pathologyExaminer) {
        detectedAiTurn = true;
      }
      hydratedResponses[k] = savedAttempt.stageDrafts?.[k] || turn1?.learnerResponse || '';
      if (turn2?.learnerResponse) {
        hydratedFollowUps[k] = turn2.learnerResponse;
      }
      if (
        (savedAttempt.completedStages || []).includes(st.stageNumber) ||
        (Array.isArray(threadTurns) && threadTurns.length > 0)
      ) {
        hydratedFeedback[k] = true;
      }
    }
    if (detectedAiTurn && !hydratedModeRef.current) {
      hydratedModeRef.current = true;
      setAiExaminerMode(true);
    }
    setStageResponses((prev) => ({ ...hydratedResponses, ...prev }));
    setFollowUpDrafts((prev) => ({ ...hydratedFollowUps, ...prev }));
    setStageFeedbackVisible((prev) => ({ ...hydratedFeedback, ...prev }));
  }, [savedAttempt]);

  const selectedTopic = PATHOLOGY_TOPICS.find((t) => t.id === selectedTopicId) ?? null;
  const currentStageDef =
    MN_BIOPSY_STAGES.find((s) => s.stageNumber === activeStage) ?? MN_BIOPSY_STAGES[0];
  const currentStageKey = String(currentStageDef.stageNumber);
  const currentDraft = stageResponses[currentStageKey] ?? '';
  const currentFollowUpDraft = followUpDrafts[currentStageKey] ?? '';
  const currentStageTurns = localStageThreads[currentStageKey] || savedAttempt?.stageThreads?.[currentStageKey] || [];
  const currentTurn1 = currentStageTurns[0];
  const currentTurn2 = currentStageTurns[1];
  const currentAiAssessment = currentTurn1?.evaluation?.pathologyExaminer ?? null;
  const currentFollowUpAssessment = currentTurn2?.evaluation?.pathologyExaminer ?? null;
  const currentStageError = aiErrorByStage[currentStageDef.stageNumber];
  const isCurrentStageSubmitted = Boolean(stageFeedbackVisible[currentStageKey]);
  const isCaseCompleted =
    savedAttempt?.status === 'completed' || completedStages.includes(5);

  const deterministicFeedback = useMemo(() => {
    if (!isCurrentStageSubmitted || currentAiAssessment) return null;
    const textToEval = currentDraft || currentTurn1?.learnerResponse || '';
    return evaluateStageDeterministically(currentStageDef, textToEval);
  }, [currentAiAssessment, currentDraft, currentStageDef, currentTurn1, isCurrentStageSubmitted]);

  const caseScoreSummary = useMemo(() => {
    let totalOutOf50 = 0;
    let scoredStageCount = 0;
    let aiEvaluatedStageCount = 0;
    const perStage: Record<number, { available: boolean; score: number | null }> = {};

    for (const st of MN_BIOPSY_STAGES) {
      const k = String(st.stageNumber);
      const turns = localStageThreads[k] || savedAttempt?.stageThreads?.[k] || [];
      const pe = turns[0]?.evaluation?.pathologyExaminer;
      if (pe) {
        aiEvaluatedStageCount++;
        if (pe.scoringAvailable && pe.scoreBreakdown) {
          scoredStageCount++;
          totalOutOf50 += pe.scoreBreakdown.totalScoreOutOf10;
          perStage[st.stageNumber] = {
            available: true,
            score: pe.scoreBreakdown.totalScoreOutOf10,
          };
        } else {
          perStage[st.stageNumber] = { available: false, score: null };
        }
      }
    }

    return { totalOutOf50, scoredStageCount, aiEvaluatedStageCount, perStage };
  }, [localStageThreads, savedAttempt]);

  const persistAttempt = useCallback(
    async (params: {
      nextUnlockedStage: number;
      nextCompletedStages: number[];
      nextResponses: Record<string, string>;
      nextStageThreads: Record<string, CaseStageTurn[]>;
    }) => {
      setSavingProgress(true);
      try {
        const allDone = params.nextCompletedStages.includes(5);
        await saveCaseAttempt({
          caseId: MN_CASE_ID,
          caseTitle: MN_CASE_TITLE,
          topic: 'Membranous nephropathy',
          difficulty: 'Intermediate',
          unlockedStage: Math.max(1, Math.min(5, params.nextUnlockedStage)),
          completedStages: params.nextCompletedStages,
          revealedStages: Array.from(
            { length: Math.max(1, Math.min(5, params.nextUnlockedStage)) },
            (_, idx) => idx + 1
          ),
          stageThreads: params.nextStageThreads,
          stageDrafts: params.nextResponses,
          rubricScores: {
            diagnosticReasoning: 0,
            investigationSelection: 0,
            managementDecisions: 0,
            guidelineKnowledge: 0,
            patientSafetyMonitoring: 0,
            weightedTotal: 0,
          },
          overallScore: 0,
          learningObjectives: MN_CASE_LEARNING_OBJECTIVES,
          status: allDone ? 'completed' : 'in_progress',
        });
      } finally {
        setSavingProgress(false);
      }
    },
    [saveCaseAttempt]
  );

  const handleOpenInteractiveCase = () => {
    setSelectedTopicId('membranous');
    setInInteractiveCase(true);
    setValidationNotice(null);
    if (savedAttempt) {
      const targetStage = Math.max(1, Math.min(5, savedAttempt.unlockedStage || 1)) as
        | 1
        | 2
        | 3
        | 4
        | 5;
      setActiveStage(targetStage);
    } else {
      setActiveStage(1);
    }
  };

  const applyDeterministicStageSubmission = async (
    stageDef: InteractiveBiopsyStage,
    submittedText: string
  ) => {
    const stageKey = String(stageDef.stageNumber);
    const { evaluation } = evaluateStageDeterministically(stageDef, submittedText);
    const nextCompleted = Array.from(
      new Set([...completedStages, stageDef.stageNumber])
    ).sort((a, b) => a - b);

    const existingThreads = { ...(savedAttempt?.stageThreads || {}), ...localStageThreads };
    const turn: CaseStageTurn = {
      turnNumber: 1,
      learnerResponse: submittedText,
      evaluation,
      submittedAtMs: Date.now(),
    };
    const nextThreads = {
      ...existingThreads,
      [stageKey]: [turn],
    };

    const nextResponses = { ...stageResponses, [stageKey]: submittedText };
    setLocalStageThreads(nextThreads);
    setStageResponses(nextResponses);
    setCompletedStages(nextCompleted);
    setStageFeedbackVisible((prev) => ({ ...prev, [stageKey]: true }));
    setAiErrorByStage((prev) => {
      const next = { ...prev };
      delete next[stageDef.stageNumber];
      return next;
    });

    await persistAttempt({
      nextUnlockedStage: unlockedStage,
      nextCompletedStages: nextCompleted,
      nextResponses,
      nextStageThreads: nextThreads,
    });
  };

  const handleSubmitInterpretation = async (forceDeterministic = false) => {
    const trimmed = currentDraft.trim();
    if (!trimmed) {
      setValidationNotice('Please enter your clinical or pathology interpretation before submitting.');
      return;
    }

    const useAi = aiExaminerMode && !forceDeterministic;
    if (!useAi) {
      setValidationNotice(null);
      await applyDeterministicStageSubmission(currentStageDef, trimmed);
      return;
    }

    const sanitizedText = sanitizeClinicalInputForAi(trimmed);
    if (sanitizedText.length < 5) {
      setValidationNotice(
        'Please enter at least 5 characters of clinical or pathology interpretation for AI Examiner assessment.'
      );
      return;
    }

    if (inFlightAiRef.current || evaluatingStage !== null || evaluatingFollowUpStage !== null) {
      return;
    }

    const stageNum = currentStageDef.stageNumber;
    if (!user || !user.emailVerified) {
      setValidationNotice(null);
      setAiErrorByStage((prev) => ({
        ...prev,
        [stageNum]: {
          message:
            'Please sign in with your Google account (top right) to use AI Examiner assessment. Your interpretation is preserved—you can sign in or switch to Prewritten Educational Feedback.',
          phase: 'initial',
          retryable: false,
        },
      }));
      return;
    }

    setValidationNotice(null);
    inFlightAiRef.current = true;
    const stageKey = String(stageNum);
    setEvaluatingStage(stageNum);
    setAiErrorByStage((prev) => {
      const next = { ...prev };
      delete next[stageNum];
      return next;
    });

    const requestKey = `rp_examiner_${MN_CASE_ID}_s${stageNum}_t1_${Date.now()}_${Math.random()
      .toString(36)
      .slice(2, 7)}`;

    try {
      const idToken = await user.getIdToken();
      const res = await fetch('/api/cases/discuss', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          caseId: MN_CASE_ID,
          caseTitle: MN_CASE_TITLE,
          topic: 'Membranous nephropathy',
          stageNumber: stageNum,
          stageTitle: currentStageDef.title,
          stagePrompt: currentStageDef.prompt,
          clinicalContext: buildRevealedPathologyContext(stageNum),
          traineeResponse: sanitizedText,
          priorTurns: [],
          expectedConcepts: currentStageDef.conceptChecklist.map((c) => c.label),
          guidelineReference: currentStageDef.guidelineAnchor,
          customGuidelines: guidelines.filter((g) => g.isCustom),
          customTrials: trials.filter((t) => t.isCustom),
          uploadedDocs: uploadedDocuments,
          requestKey,
          examinerMode: 'renal_pathology_10pt',
          stagePhase: 'initial',
          verifiedReference: {
            summary: currentStageDef.prewrittenFeedbackSummary,
            takeaways: currentStageDef.consultantTakeaways,
            guidelineAnchor: currentStageDef.guidelineAnchor,
          },
        }),
      });

      const payload = (await res.json().catch(() => ({}))) as unknown & {
        error?: string;
        retryable?: boolean;
      };

      if (!res.ok) {
        setAiErrorByStage((prev) => ({
          ...prev,
          [stageNum]: {
            message:
              payload?.error ||
              `AI Examiner unavailable (HTTP ${res.status}). Your interpretation is preserved—retry or use Prewritten Educational Feedback.`,
            phase: 'initial',
            retryable: Boolean(payload?.retryable ?? (res.status === 503 || res.status === 429)),
          },
        }));
        return;
      }

      const validatedEval = validatePathologyExaminerEvaluation(payload, 'initial');
      if (!validatedEval) {
        setAiErrorByStage((prev) => ({
          ...prev,
          [stageNum]: {
            message:
              'AI Examiner returned an incomplete or unvalidated response structure. Your interpretation is preserved—no fake feedback or score was generated. Please retry or switch to Prewritten Educational Feedback.',
            phase: 'initial',
            retryable: true,
          },
        }));
        return;
      }

      const nextCompleted = Array.from(new Set([...completedStages, stageNum])).sort(
        (a, b) => a - b
      );
      const existingThreads = { ...(savedAttempt?.stageThreads || {}), ...localStageThreads };
      const turn1: CaseStageTurn = {
        turnNumber: 1,
        learnerResponse: sanitizedText,
        evaluation: validatedEval,
        submittedAtMs: Date.now(),
      };
      const nextThreads = {
        ...existingThreads,
        [stageKey]: [turn1],
      };

      const nextResponses = { ...stageResponses, [stageKey]: trimmed };
      setLocalStageThreads(nextThreads);
      setStageResponses(nextResponses);
      setFollowUpDrafts((prev) => ({ ...prev, [stageKey]: '' }));
      setCompletedStages(nextCompleted);
      setStageFeedbackVisible((prev) => ({ ...prev, [stageKey]: true }));

      await persistAttempt({
        nextUnlockedStage: unlockedStage,
        nextCompletedStages: nextCompleted,
        nextResponses,
        nextStageThreads: nextThreads,
      });
    } catch {
      setAiErrorByStage((prev) => ({
        ...prev,
        [stageNum]: {
          message:
            'Network connection interrupted while contacting the AI Examiner. Your written interpretation is preserved—retry shortly or switch to Prewritten Educational Feedback.',
          phase: 'initial',
          retryable: true,
        },
      }));
    } finally {
      inFlightAiRef.current = false;
      setEvaluatingStage(null);
    }
  };

  const handleSubmitFollowUp = async () => {
    if (!currentTurn1 || !currentAiAssessment?.followUpQuestion || currentTurn2) return;
    if (inFlightAiRef.current || evaluatingStage !== null || evaluatingFollowUpStage !== null) {
      return;
    }

    const rawFollowUp = currentFollowUpDraft.trim();
    const sanitizedFollowUp = sanitizeClinicalInputForAi(rawFollowUp);
    if (sanitizedFollowUp.length < 5) {
      setValidationNotice('Please enter at least 5 characters for your follow-up response.');
      return;
    }

    const stageNum = currentStageDef.stageNumber;
    if (!user || !user.emailVerified) {
      setValidationNotice(null);
      setAiErrorByStage((prev) => ({
        ...prev,
        [stageNum]: {
          message:
            'Please sign in with your Google account (top right) to submit a follow-up to the AI Examiner. Your response is preserved.',
          phase: 'follow_up',
          retryable: false,
        },
      }));
      return;
    }

    setValidationNotice(null);
    inFlightAiRef.current = true;
    const stageKey = String(stageNum);
    setEvaluatingFollowUpStage(stageNum);
    setAiErrorByStage((prev) => {
      const next = { ...prev };
      delete next[stageNum];
      return next;
    });

    const requestKey = `rp_examiner_${MN_CASE_ID}_s${stageNum}_t2_${Date.now()}_${Math.random()
      .toString(36)
      .slice(2, 7)}`;

    try {
      const idToken = await user.getIdToken();
      const res = await fetch('/api/cases/discuss', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          caseId: MN_CASE_ID,
          caseTitle: MN_CASE_TITLE,
          topic: 'Membranous nephropathy',
          stageNumber: stageNum,
          stageTitle: currentStageDef.title,
          stagePrompt: currentStageDef.prompt,
          clinicalContext: buildRevealedPathologyContext(stageNum),
          traineeResponse: sanitizedFollowUp,
          priorTurns: [
            {
              turnNumber: 1,
              learnerResponse: currentTurn1.learnerResponse,
              examinerFollowUpPrompt: currentAiAssessment.followUpQuestion,
            },
          ],
          expectedConcepts: currentStageDef.conceptChecklist.map((c) => c.label),
          guidelineReference: currentStageDef.guidelineAnchor,
          customGuidelines: guidelines.filter((g) => g.isCustom),
          customTrials: trials.filter((t) => t.isCustom),
          uploadedDocs: uploadedDocuments,
          requestKey,
          examinerMode: 'renal_pathology_10pt',
          stagePhase: 'follow_up',
          verifiedReference: {
            summary: currentStageDef.prewrittenFeedbackSummary,
            takeaways: currentStageDef.consultantTakeaways,
            guidelineAnchor: currentStageDef.guidelineAnchor,
          },
        }),
      });

      const payload = (await res.json().catch(() => ({}))) as unknown & {
        error?: string;
        retryable?: boolean;
      };

      if (!res.ok) {
        setAiErrorByStage((prev) => ({
          ...prev,
          [stageNum]: {
            message:
              payload?.error ||
              `AI Examiner follow-up failed (HTTP ${res.status}). Your follow-up text is preserved—you may retry or continue to the next stage.`,
            phase: 'follow_up',
            retryable: Boolean(payload?.retryable ?? (res.status === 503 || res.status === 429)),
          },
        }));
        return;
      }

      const validatedFollowUp = validatePathologyExaminerEvaluation(payload, 'follow_up');
      if (!validatedFollowUp) {
        setAiErrorByStage((prev) => ({
          ...prev,
          [stageNum]: {
            message:
              'AI Examiner returned an incomplete follow-up assessment. Your answer is preserved—retry or continue to the next stage.',
            phase: 'follow_up',
            retryable: true,
          },
        }));
        return;
      }

      // Preserve Turn 1's stage rubric so StudyContext.aggregateCaseRubric reflects Turn 1's stage mark
      const turn2Eval: CaseExaminerEvaluation = {
        ...validatedFollowUp,
        rubric: currentTurn1.evaluation.rubric,
      };

      const turn2: CaseStageTurn = {
        turnNumber: 2,
        learnerResponse: sanitizedFollowUp,
        examinerFollowUpPrompt: currentAiAssessment.followUpQuestion,
        evaluation: turn2Eval,
        submittedAtMs: Date.now(),
      };

      const existingThreads = { ...(savedAttempt?.stageThreads || {}), ...localStageThreads };
      const nextThreads = {
        ...existingThreads,
        [stageKey]: [currentTurn1, turn2],
      };

      setLocalStageThreads(nextThreads);
      setFollowUpDrafts((prev) => ({ ...prev, [stageKey]: rawFollowUp }));

      await persistAttempt({
        nextUnlockedStage: unlockedStage,
        nextCompletedStages: completedStages,
        nextResponses: stageResponses,
        nextStageThreads: nextThreads,
      });
    } catch {
      setAiErrorByStage((prev) => ({
        ...prev,
        [stageNum]: {
          message:
            'Network connection interrupted during follow-up review. Your follow-up response is preserved—retry or proceed to the next stage.',
          phase: 'follow_up',
          retryable: true,
        },
      }));
    } finally {
      inFlightAiRef.current = false;
      setEvaluatingFollowUpStage(null);
    }
  };

  const handleRevealNextStage = async () => {
    if (currentStageDef.stageNumber >= 5) return;
    const nextStageNum = (currentStageDef.stageNumber + 1) as 1 | 2 | 3 | 4 | 5;
    const nextUnlocked = Math.max(unlockedStage, nextStageNum);

    setUnlockedStage(nextUnlocked);
    setActiveStage(nextStageNum);
    setValidationNotice(null);

    await persistAttempt({
      nextUnlockedStage: nextUnlocked,
      nextCompletedStages: completedStages,
      nextResponses: stageResponses,
      nextStageThreads:
        Object.keys(localStageThreads).length > 0
          ? localStageThreads
          : savedAttempt?.stageThreads || {},
    });
  };

  const handleResetInteractiveCase = async () => {
    setActiveStage(1);
    setUnlockedStage(1);
    setCompletedStages([]);
    setStageResponses({});
    setFollowUpDrafts({});
    setLocalStageThreads({});
    setStageFeedbackVisible({});
    setAiErrorByStage({});
    setValidationNotice(null);
    await resetCaseAttempt(MN_CASE_ID);
  };

  const persistenceBadge =
    user && user.emailVerified
      ? 'Authenticated Firestore Sync Active (Saved Across Sessions)'
      : 'Local Browser Storage Active (Sign in to sync across devices)';

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-teal-700">
            Histopathology Module · ESENeph Curriculum
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#0B1F3A]">
            Renal Pathology Masterclass
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Interactive Kidney Biopsy Interpretation for ESENeph Preparation
          </p>
        </div>

        {masterclassTab === 'atlas' || masterclassTab === 'qbank' ? (
          <button
            type="button"
            onClick={() => setActiveModule('dashboard')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Dashboard
          </button>
        ) : inInteractiveCase ? (
          <button
            type="button"
            onClick={() => setInInteractiveCase(false)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Membranous Nephropathy
          </button>
        ) : selectedTopic ? (
          <button
            type="button"
            onClick={() => setSelectedTopicId(null)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Pathology Topics
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setActiveModule('dashboard')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Dashboard
          </button>
        )}
      </div>

      {/* Primary Section Navigation inside Renal Pathology Masterclass */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
        <button
          type="button"
          onClick={() => setMasterclassTab('guides_case')}
          className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border transition-colors ${
            masterclassTab === 'guides_case'
              ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
              : 'bg-white text-[#0B1F3A] border-slate-300 hover:bg-slate-50'
          }`}
        >
          <Microscope className="w-3.5 h-3.5" />
          Pathology Guides &amp; Biopsy Case
        </button>
        <button
          type="button"
          onClick={() => setMasterclassTab('atlas')}
          className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border transition-colors ${
            masterclassTab === 'atlas'
              ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
              : 'bg-white text-[#0B1F3A] border-slate-300 hover:bg-slate-50'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          HISTOPATHOLOGY ATLAS
        </button>
        <button
          type="button"
          onClick={() => setMasterclassTab('qbank')}
          className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border transition-colors ${
            masterclassTab === 'qbank'
              ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
              : 'bg-white text-[#0B1F3A] border-slate-300 hover:bg-slate-50'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          RENAL PATHOLOGY QUESTION BANK
        </button>
      </div>

      {masterclassTab === 'atlas' ? (
        <HistopathologyAtlasView />
      ) : masterclassTab === 'qbank' ? (
        <RenalPathologyQuestionBankView />
      ) : inInteractiveCase ? (
        <div className="space-y-5">
          {/* Case Header, Examiner Toggle & Formative Scoreboard */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded bg-[#0B1F3A] text-white text-[11px] font-semibold tracking-wide">
                  INTERACTIVE BIOPSY CASE
                </span>
                <span className="text-xs font-mono text-teal-800 font-semibold">
                  {completedStages.length} / {MN_BIOPSY_STAGES.length} Stages Completed
                </span>
                {isCaseCompleted && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold">
                    <CheckCircle2 className="w-3 h-3" />
                    Case Completed
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    hydratedModeRef.current = true;
                    setAiExaminerMode((prev) => !prev);
                    setValidationNotice(null);
                  }}
                  aria-pressed={aiExaminerMode}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                    aiExaminerMode
                      ? 'bg-[#0B1F3A] text-white border-[#0B1F3A] hover:bg-[#14335c]'
                      : 'bg-white text-[#0B1F3A] border-teal-600 hover:bg-teal-50'
                  }`}
                >
                  <Sparkles className={`w-3.5 h-3.5 ${aiExaminerMode ? 'text-teal-300' : 'text-teal-700'}`} />
                  {aiExaminerMode ? 'AI EXAMINER MODE: ON (Switch to Prewritten)' : 'ENABLE AI EXAMINER MODE'}
                </button>

                <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-600">
                  <ShieldCheck className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                  {savingProgress ? 'Saving progress...' : persistenceBadge}
                </span>
                <button
                  type="button"
                  onClick={handleResetInteractiveCase}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset Case
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <h2 className="text-lg font-bold text-[#0B1F3A]">{MN_CASE_TITLE}</h2>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {MN_PATIENT_SCENARIO}
              </p>
            </div>

            {(aiExaminerMode || caseScoreSummary.aiEvaluatedStageCount > 0) && (
              <div className="bg-white border border-teal-200 rounded-lg p-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-[#0B1F3A] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-teal-700" />
                    AI Renal Pathology Examiner — Formative Case Score
                  </p>
                  <p className="text-[11px] text-slate-600">
                    Formative educational feedback only — not validated ESENeph examination marks.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-sm font-mono font-bold text-[#0B1F3A]">
                      {caseScoreSummary.scoredStageCount > 0
                        ? `${caseScoreSummary.totalOutOf50} / 50`
                        : caseScoreSummary.aiEvaluatedStageCount > 0
                        ? 'Scoring unavailable'
                        : '0 / 50'}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {caseScoreSummary.scoredStageCount} of 5 stages AI-scored
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Stage Progress Indicator */}
          <nav
            aria-label="Case stages"
            className="grid grid-cols-1 sm:grid-cols-5 gap-2"
          >
            {MN_BIOPSY_STAGES.map((st) => {
              const isUnlocked = st.stageNumber <= unlockedStage;
              const isCompleted = completedStages.includes(st.stageNumber);
              const isCurrent = st.stageNumber === activeStage;
              const stScore = caseScoreSummary.perStage[st.stageNumber];

              return (
                <button
                  key={st.stageNumber}
                  type="button"
                  disabled={!isUnlocked}
                  onClick={() => {
                    if (isUnlocked) {
                      setActiveStage(st.stageNumber);
                      setValidationNotice(null);
                    }
                  }}
                  className={`text-left p-3 rounded-xl border transition-colors flex flex-col gap-1 ${
                    isCurrent
                      ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                      : isCompleted
                      ? 'bg-teal-50/70 text-[#0B1F3A] border-teal-300 hover:bg-teal-50'
                      : isUnlocked
                      ? 'bg-white text-[#0B1F3A] border-slate-300 hover:bg-slate-50'
                      : 'bg-slate-50 text-slate-400 border-slate-200 cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 text-[11px] font-mono font-semibold">
                    <span>STAGE {st.stageNumber}</span>
                    <div className="flex items-center gap-1">
                      {stScore && (
                        <span
                          className={`text-[10px] font-mono ${
                            isCurrent ? 'text-teal-200' : 'text-teal-800'
                          }`}
                        >
                          {stScore.available && stScore.score !== null ? `${stScore.score}/10` : 'N/A'}
                        </span>
                      )}
                      {isCompleted ? (
                        <CheckCircle2
                          className={`w-3.5 h-3.5 ${isCurrent ? 'text-teal-300' : 'text-teal-700'}`}
                        />
                      ) : !isUnlocked ? (
                        <Lock className="w-3 h-3 text-slate-400" />
                      ) : null}
                    </div>
                  </div>
                  <span className="text-xs font-semibold leading-snug">{st.shortTitle}</span>
                </button>
              );
            })}
          </nav>

          {/* Clinical / Pathology Findings Panel */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-teal-700 shrink-0" />
                <h3 className="text-sm sm:text-base font-bold text-[#0B1F3A]">
                  {currentStageDef.title}
                </h3>
              </div>
              <span className="text-xs text-slate-500">{currentStageDef.findingsTitle}</span>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">{currentStageDef.narrative}</p>

            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-4">
              {currentStageDef.findingsBullets.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            {currentStageDef.labs && currentStageDef.labs.length > 0 && (
              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <tr>
                      <th className="px-3.5 py-2 font-semibold">Investigation</th>
                      <th className="px-3.5 py-2 font-semibold">Result</th>
                      <th className="px-3.5 py-2 font-semibold">Reference</th>
                      <th className="px-3.5 py-2 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {currentStageDef.labs.map((lab) => (
                      <tr key={lab.parameter}>
                        <td className="px-3.5 py-2 font-medium text-[#0B1F3A]">
                          {lab.parameter}
                        </td>
                        <td className="px-3.5 py-2 font-mono font-semibold text-[#0B1F3A]">
                          {lab.value}
                        </td>
                        <td className="px-3.5 py-2 font-mono text-slate-500">
                          {lab.referenceRange}
                        </td>
                        <td className="px-3.5 py-2">
                          <span
                            className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                              lab.flag === 'Critical' || lab.flag === 'High'
                                ? 'bg-amber-50 text-amber-800 border border-amber-200'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {lab.flag || 'Normal'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Learner Response Box */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-teal-700 uppercase tracking-wide">
                Your Interpretation
              </p>
              <p className="text-sm font-medium text-[#0B1F3A]">{currentStageDef.prompt}</p>
            </div>

            <textarea
              rows={4}
              value={currentDraft}
              onChange={(e) => {
                const nextVal = e.target.value;
                setStageResponses((prev) => ({ ...prev, [currentStageKey]: nextVal }));
                if (validationNotice) setValidationNotice(null);
              }}
              placeholder="Write your clinical or histopathological reasoning here..."
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-700"
            />

            {validationNotice && (
              <p className="text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                {validationNotice}
              </p>
            )}

            {currentStageError && currentStageError.phase === 'initial' && (
              <div className="bg-rose-50 border border-rose-200 rounded-lg p-4 space-y-3">
                <div className="flex items-start gap-2 text-xs text-rose-900">
                  <AlertCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                  <p className="leading-relaxed font-medium">{currentStageError.message}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={evaluatingStage !== null}
                    onClick={() => void handleSubmitInterpretation(false)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] disabled:opacity-60 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Retry AI Examiner
                  </button>
                  <button
                    type="button"
                    disabled={evaluatingStage !== null}
                    onClick={() => void handleSubmitInterpretation(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    Use Prewritten Educational Feedback
                  </button>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {currentStageDef.stageNumber > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveStage((currentStageDef.stageNumber - 1) as 1 | 2 | 3 | 4 | 5);
                      setValidationNotice(null);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Previous Stage
                  </button>
                )}

                <button
                  type="button"
                  disabled={evaluatingStage !== null || evaluatingFollowUpStage !== null}
                  onClick={() => void handleSubmitInterpretation(false)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] disabled:opacity-60 transition-colors"
                >
                  {evaluatingStage === currentStageDef.stageNumber ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Evaluating with AI Examiner...
                    </>
                  ) : (
                    <>
                      {aiExaminerMode ? (
                        <Sparkles className="w-3.5 h-3.5 text-teal-300" />
                      ) : (
                        <Send className="w-3.5 h-3.5" />
                      )}
                      {aiExaminerMode ? 'Submit to AI Examiner' : 'Submit Interpretation'}
                    </>
                  )}
                </button>
              </div>

              {isCurrentStageSubmitted && currentStageDef.stageNumber < 5 && (
                <button
                  type="button"
                  onClick={handleRevealNextStage}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors"
                >
                  Reveal Next Stage
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </section>

          {/* AI Renal Pathology Examiner Panel */}
          {isCurrentStageSubmitted && currentAiAssessment && currentTurn1 && (
            <section className="bg-slate-50 border border-teal-300 rounded-xl p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-teal-700 shrink-0" />
                  <h3 className="text-sm sm:text-base font-bold text-[#0B1F3A]">
                    AI Examiner Assessment — Stage {currentStageDef.stageNumber}
                  </h3>
                </div>
                <span className="text-[11px] font-medium text-teal-800">
                  {currentTurn1.evaluation.guidelineAlignment || currentStageDef.guidelineAnchor}
                </span>
              </div>

              {/* Stage Score (/10) + 4 Sub-scores */}
              <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-[#0B1F3A] uppercase tracking-wide">
                      Stage {currentStageDef.stageNumber} Formative Score
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {currentAiAssessment.formativeLabel}
                    </p>
                  </div>
                  {currentAiAssessment.scoringAvailable && currentAiAssessment.scoreBreakdown ? (
                    <span className="px-3 py-1 rounded-lg bg-[#0B1F3A] text-white font-mono text-sm font-bold">
                      {currentAiAssessment.scoreBreakdown.totalScoreOutOf10} / 10
                    </span>
                  ) : (
                    <span className="px-3 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
                      Scoring unavailable
                    </span>
                  )}
                </div>

                {currentAiAssessment.scoringAvailable && currentAiAssessment.scoreBreakdown ? (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 pt-1">
                      <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5">
                        <p className="text-[11px] text-slate-600">Relevant Findings</p>
                        <p className="text-sm font-mono font-bold text-[#0B1F3A]">
                          {currentAiAssessment.scoreBreakdown.findingsIdentified} / 4
                        </p>
                      </div>
                      <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5">
                        <p className="text-[11px] text-slate-600">Interpretation &amp; DDx</p>
                        <p className="text-sm font-mono font-bold text-[#0B1F3A]">
                          {currentAiAssessment.scoreBreakdown.interpretationAndDifferential} / 3
                        </p>
                      </div>
                      <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5">
                        <p className="text-[11px] text-slate-600">Clinical Correlation</p>
                        <p className="text-sm font-mono font-bold text-[#0B1F3A]">
                          {currentAiAssessment.scoreBreakdown.clinicalCorrelation} / 2
                        </p>
                      </div>
                      <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5">
                        <p className="text-[11px] text-slate-600">Clarity &amp; Prioritisation</p>
                        <p className="text-sm font-mono font-bold text-[#0B1F3A]">
                          {currentAiAssessment.scoreBreakdown.clarityAndPrioritisation} / 1
                        </p>
                      </div>
                    </div>
                    {currentAiAssessment.scoreBreakdown.scoringRationale && (
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {currentAiAssessment.scoreBreakdown.scoringRationale}
                      </p>
                    )}
                  </>
                ) : (
                  <p className="text-xs text-amber-800">
                    {currentAiAssessment.scoringUnavailableReason ||
                      'AI scoring was unavailable or incomplete for this response.'}
                  </p>
                )}
              </div>

              {/* Sections 1–3: Correct Observations, Missing Findings, Incorrect Interpretations */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-2">
                  <p className="text-xs font-bold text-emerald-800 uppercase tracking-wide">
                    1. Correct Observations
                  </p>
                  {currentAiAssessment.correctObservations.length > 0 ? (
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {currentAiAssessment.correctObservations.map((obs) => (
                        <li key={obs} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                          <span>{obs}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-slate-500">
                      No verified core observations identified yet in this submission.
                    </p>
                  )}
                </div>

                <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-2">
                  <p className="text-xs font-bold text-amber-800 uppercase tracking-wide">
                    2. Missing Important Findings
                  </p>
                  {currentAiAssessment.missingFindings.length > 0 ? (
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {currentAiAssessment.missingFindings.map((miss) => (
                        <li key={miss} className="flex items-start gap-2">
                          <ChevronRight className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                          <span>{miss}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-emerald-800 font-medium">
                      No major omissions flagged for this stage.
                    </p>
                  )}
                </div>

                <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-2">
                  <p className="text-xs font-bold text-rose-800 uppercase tracking-wide">
                    3. Incorrect Interpretations
                  </p>
                  {currentAiAssessment.incorrectInterpretations.length > 0 ? (
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {currentAiAssessment.incorrectInterpretations.map((err) => (
                        <li key={err} className="flex items-start gap-2">
                          <XCircle className="w-3.5 h-3.5 text-rose-700 shrink-0 mt-0.5" />
                          <span>{err}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-slate-600">
                      No factual or clinical inaccuracies identified.
                    </p>
                  )}
                </div>
              </div>

              {/* Section 4 & 5: Differential Diagnoses & Clinical-Pathological Reasoning */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-2">
                  <p className="text-xs font-bold text-[#0B1F3A] uppercase tracking-wide">
                    4. Differential Diagnoses
                  </p>
                  {currentAiAssessment.differentialDiagnoses.length > 0 ? (
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {currentAiAssessment.differentialDiagnoses.map((ddx) => (
                        <li key={ddx} className="flex items-start gap-2">
                          <ChevronRight className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                          <span>{ddx}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-slate-500">See clinical-pathological reasoning.</p>
                  )}
                </div>

                <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-2">
                  <p className="text-xs font-bold text-[#0B1F3A] uppercase tracking-wide">
                    5. Clinical-Pathological Reasoning
                  </p>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {currentAiAssessment.clinicalPathologicalReasoning}
                  </p>
                </div>
              </div>

              {/* Section 6: Single Targeted Follow-Up Question & Bounded 1-Turn Response */}
              {currentAiAssessment.followUpQuestion && (
                <div className="bg-white border border-teal-300 rounded-lg p-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-teal-700 shrink-0" />
                    <p className="text-xs font-bold text-teal-900 uppercase tracking-wide">
                      6. Targeted Follow-Up Question
                    </p>
                  </div>
                  <p className="text-sm font-medium text-[#0B1F3A] leading-relaxed">
                    {currentAiAssessment.followUpQuestion}
                  </p>

                  {!currentTurn2 ? (
                    <div className="space-y-3 pt-1">
                      <textarea
                        rows={3}
                        value={currentFollowUpDraft}
                        onChange={(e) => {
                          const nextVal = e.target.value;
                          setFollowUpDrafts((prev) => ({ ...prev, [currentStageKey]: nextVal }));
                          if (validationNotice) setValidationNotice(null);
                        }}
                        placeholder="Answer the examiner's follow-up question..."
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-700"
                      />

                      {currentStageError && currentStageError.phase === 'follow_up' && (
                        <div className="bg-rose-50 border border-rose-200 rounded-lg p-3 space-y-2">
                          <div className="flex items-start gap-2 text-xs text-rose-900">
                            <AlertCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                            <span>{currentStageError.message}</span>
                          </div>
                          <button
                            type="button"
                            disabled={evaluatingFollowUpStage !== null}
                            onClick={() => void handleSubmitFollowUp()}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] disabled:opacity-60"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            Retry Follow-Up Review
                          </button>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          disabled={evaluatingFollowUpStage !== null || evaluatingStage !== null}
                          onClick={() => void handleSubmitFollowUp()}
                          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 disabled:opacity-60 transition-colors"
                        >
                          {evaluatingFollowUpStage === currentStageDef.stageNumber ? (
                            <>
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              Evaluating Follow-Up...
                            </>
                          ) : (
                            <>
                              <MessageSquare className="w-3.5 h-3.5" />
                              Submit Follow-Up Response
                            </>
                          )}
                        </button>
                        <span className="text-[11px] text-slate-500">
                          One follow-up turn per stage (optional before continuing).
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3 pt-2 border-t border-slate-100">
                      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-1">
                        <p className="text-[11px] font-bold text-slate-600 uppercase tracking-wide">
                          Your Follow-Up Response
                        </p>
                        <p className="text-xs sm:text-sm text-[#0B1F3A]">
                          {currentTurn2.learnerResponse}
                        </p>
                      </div>

                      {currentFollowUpAssessment && (
                        <div className="bg-teal-50/50 border border-teal-200 rounded-lg p-3.5 space-y-2.5">
                          <p className="text-xs font-bold text-teal-900 uppercase tracking-wide">
                            Examiner Follow-Up Feedback
                          </p>
                          <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                            {currentFollowUpAssessment.clinicalPathologicalReasoning}
                          </p>
                          {currentFollowUpAssessment.correctObservations.length > 0 && (
                            <ul className="space-y-1 text-xs text-emerald-900">
                              {currentFollowUpAssessment.correctObservations.map((pt) => (
                                <li key={pt} className="flex items-start gap-1.5">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                          {currentFollowUpAssessment.missingFindings.length > 0 && (
                            <ul className="space-y-1 text-xs text-amber-900">
                              {currentFollowUpAssessment.missingFindings.map((pt) => (
                                <li key={pt} className="flex items-start gap-1.5">
                                  <ChevronRight className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                          <p className="text-xs text-slate-700 leading-relaxed border-t border-teal-200/70 pt-2">
                            {currentFollowUpAssessment.educationalExplanation}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Section 7: Educational Explanation & Verified Evidence Citations */}
              <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3">
                <p className="text-xs font-bold text-[#0B1F3A] uppercase tracking-wide">
                  7. Educational Explanation
                </p>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {currentAiAssessment.educationalExplanation}
                </p>

                {currentTurn1.evaluation.verifiedCitations.length > 0 && (
                  <div className="pt-2 border-t border-slate-100 space-y-1.5">
                    <p className="text-[11px] font-bold text-teal-800 uppercase tracking-wide">
                      Verified Evidence Library Citations
                    </p>
                    <ul className="space-y-1 text-xs text-slate-600">
                      {currentTurn1.evaluation.verifiedCitations.map((cit) => (
                        <li key={cit.sourceId} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                          <span>
                            {cit.title} ({cit.publisher}, {cit.year}) — {cit.doiOrPmid}
                            {cit.url && (
                              <>
                                {' '}
                                <a
                                  href={cit.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-0.5 text-teal-700 hover:underline font-medium"
                                >
                                  Source <ExternalLink className="w-3 h-3" />
                                </a>
                              </>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {currentTurn1.evaluation.unverifiedOrUnavailableEvidence.length > 0 && (
                  <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-2.5 text-[11px] text-amber-900 space-y-1">
                    <p className="font-semibold">Evidence Coverage Notes:</p>
                    {currentTurn1.evaluation.unverifiedOrUnavailableEvidence.map((note) => (
                      <p key={note}>{note}</p>
                    ))}
                  </div>
                )}
              </div>

              {/* Approved Unmodified Case Reference (Never Overwritten by AI) */}
              <details className="bg-white border border-slate-200 rounded-lg p-4">
                <summary className="text-xs font-bold text-[#0B1F3A] cursor-pointer select-none">
                  View Verified Case Reference Answer (Unmodified Curated Standard)
                </summary>
                <div className="mt-3 space-y-2 pt-2 border-t border-slate-100">
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                    {currentStageDef.prewrittenFeedbackSummary}
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {currentStageDef.consultantTakeaways.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </details>

              {currentStageDef.stageNumber < 5 ? (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleRevealNextStage}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors"
                  >
                    Continue to Next Biopsy Stage
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setInInteractiveCase(false)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0B1F3A] bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back to Membranous Nephropathy
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      launchQBankWithFilter({ topic: 'Membranous nephropathy', status: 'all' })
                    }
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Practise Membranous Nephropathy Questions
                  </button>
                </div>
              )}
            </section>
          )}

          {/* Deterministic Educational Feedback Panel (Preserved) */}
          {isCurrentStageSubmitted && !currentAiAssessment && deterministicFeedback && (
            <section className="bg-teal-50/50 border border-teal-200 rounded-xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-teal-200/70">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0" />
                  <h3 className="text-sm font-bold text-[#0B1F3A]">
                    Educational Feedback — Stage {currentStageDef.stageNumber}
                  </h3>
                </div>
                <span className="text-[11px] font-medium text-teal-800">
                  {currentStageDef.guidelineAnchor}
                </span>
              </div>

              {aiExaminerMode && (
                <div className="bg-white border border-teal-200 rounded-lg px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#0B1F3A]">
                  <span>
                    This stage currently shows prewritten educational feedback. Click{' '}
                    <strong>Submit to AI Examiner</strong> above to evaluate this stage with the AI
                    Renal Pathology Examiner.
                  </span>
                </div>
              )}

              <p className="text-sm text-slate-800 leading-relaxed">
                {currentStageDef.prewrittenFeedbackSummary}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-2">
                  <p className="text-xs font-bold text-emerald-800 uppercase tracking-wide">
                    Key Concepts Identified in Your Answer (
                    {deterministicFeedback.matchedConcepts.length}/
                    {currentStageDef.conceptChecklist.length})
                  </p>
                  {deterministicFeedback.matchedConcepts.length > 0 ? (
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {deterministicFeedback.matchedConcepts.map((c) => (
                        <li key={c} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-slate-500">
                      Review the core points below and refine your interpretation anytime.
                    </p>
                  )}
                </div>

                <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-2">
                  <p className="text-xs font-bold text-amber-800 uppercase tracking-wide">
                    Additional Concepts to Consider
                  </p>
                  {deterministicFeedback.missedConcepts.length > 0 ? (
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {deterministicFeedback.missedConcepts.map((c) => (
                        <li key={c} className="flex items-start gap-2">
                          <ChevronRight className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-emerald-800 font-medium">
                      All core checklist concepts for this stage were addressed.
                    </p>
                  )}
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-2">
                <p className="text-xs font-bold text-[#0B1F3A] uppercase tracking-wide">
                  Consultant Pathology &amp; Clinical Takeaways
                </p>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                  {currentStageDef.consultantTakeaways.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-1" />
                      <span className="leading-relaxed">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {currentStageDef.stageNumber === 5 && (
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setInInteractiveCase(false)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0B1F3A] bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back to Membranous Nephropathy
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      launchQBankWithFilter({ topic: 'Membranous nephropathy', status: 'all' })
                    }
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Practise Membranous Nephropathy Questions
                  </button>
                </div>
              )}
            </section>
          )}
        </div>
      ) : !selectedTopic ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PATHOLOGY_TOPICS.map((topic) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => setSelectedTopicId(topic.id)}
              className="group text-left bg-white border border-slate-200 hover:border-teal-600/60 rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors cursor-pointer"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="p-2 rounded-lg bg-teal-50 border border-teal-200/70 text-teal-700">
                    <Microscope className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-medium text-slate-500">
                    {topic.id === 'membranous' ? '4 Sections + 1 Case' : '4 Core Sections'}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h2 className="text-base font-bold text-[#0B1F3A] group-hover:text-teal-800 transition-colors">
                    {topic.title}
                  </h2>
                  <p className="text-xs font-mono text-teal-800">{topic.classificationTag}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{topic.summary}</p>
                </div>

                <ul className="pt-2 border-t border-slate-100 space-y-1 text-xs text-slate-600">
                  {topic.sections.map((sec) => (
                    <li key={sec.heading} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                      <span>{sec.heading}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs font-semibold text-[#0B1F3A] group-hover:text-teal-700">
                <span>Open Pathology Guide</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </button>
          ))}
        </div>
      ) : (
        <article className="space-y-6">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono font-semibold text-teal-800">
                {selectedTopic.classificationTag}
              </span>
              <span className="text-xs text-slate-500">{selectedTopic.guidelineAnchor}</span>
            </div>
            <h2 className="text-xl font-bold text-[#0B1F3A]">{selectedTopic.title}</h2>
            <p className="text-sm text-slate-600 leading-relaxed">{selectedTopic.summary}</p>

            {selectedTopic.id === 'membranous' && (
              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80">
                <div className="space-y-0.5">
                  <p className="text-xs font-semibold text-[#0B1F3A]">
                    CASE 1: MEMBRANOUS NEPHROPATHY (5-Stage Biopsy Interpretation)
                  </p>
                  <p className="text-xs text-slate-600">
                    {savedAttempt
                      ? `${savedAttempt.completedStages.length}/5 stages completed (${
                          savedAttempt.status === 'completed' ? 'Completed' : 'In Progress'
                        })`
                      : 'Step-by-step clinical presentation, LM, IF, EM, and KDIGO correlation.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleOpenInteractiveCase}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap"
                >
                  <Microscope className="w-3.5 h-3.5" />
                  START INTERACTIVE BIOPSY CASE
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {selectedTopic.sections.map((section) => (
              <section
                key={section.heading}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
              >
                <h3 className="text-sm font-bold text-[#0B1F3A] border-b border-slate-100 pb-2">
                  {section.heading}
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {section.content}
                </p>
                {section.keyPoints && section.keyPoints.length > 0 && (
                  <ul className="space-y-1.5 pt-1 text-xs text-slate-600">
                    {section.keyPoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setSelectedTopicId(null)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to 3 Topic Cards
            </button>
            <button
              type="button"
              onClick={() =>
                launchQBankWithFilter({ topic: selectedTopic.qbankTopic, status: 'all' })
              }
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Practise {selectedTopic.title} Questions
            </button>
          </div>
        </article>
      )}
    </div>
  );
}
