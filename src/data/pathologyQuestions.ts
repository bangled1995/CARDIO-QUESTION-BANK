import { type Question } from '../types/nephrology.ts';

export type PathologyDiseaseCategory =
  | 'Membranous Nephropathy'
  | 'Lupus Nephritis'
  | 'IgA Nephropathy';

export type PathologyTechniqueCategory =
  | 'Light Microscopy'
  | 'Immunofluorescence'
  | 'Electron Microscopy'
  | 'Differential Diagnosis'
  | 'Classification & Prognosis';

export interface PathologyQuestion extends Question {
  pathologyDisease: PathologyDiseaseCategory;
  pathologyTechnique: PathologyTechniqueCategory;
  linkedAtlasPlateId: string;
  stainingTechnique: string;
  histopathologyDescription: string;
  histopathologyLearningPoints: string[];
  clinicalCorrelation: string;
  classificationVsTreatmentNote: string;
}

const makeRef = (citation: string, year: string, doiOrPmid: string, url: string) => ({
  citation,
  year,
  doiOrPmid,
  url,
});

const KDIGO_GD_REF = makeRef(
  'KDIGO 2021 Clinical Practice Guideline for the Management of Glomerular Diseases. Kidney Int. 2021.',
  '2021',
  'PMID: 34556256',
  'https://pubmed.ncbi.nlm.nih.gov/34556256/'
);
const KDIGO_LN_REF = makeRef(
  'KDIGO 2024 Clinical Practice Guideline for the Management of Lupus Nephritis. Kidney Int. 2024.',
  '2024',
  'PMID: 38182286',
  'https://pubmed.ncbi.nlm.nih.gov/38182286/'
);
const KDIGO_IGAN_REF = makeRef(
  'KDIGO 2025 Clinical Practice Guideline for the Management of IgA Nephropathy and IgA Vasculitis. Kidney Int. 2025.',
  '2025',
  'PMID: 40975564',
  'https://pubmed.ncbi.nlm.nih.gov/40975564/'
);

export const PATHOLOGY_QUESTIONS: PathologyQuestion[] = [
  // 1-5: Membranous Nephropathy
  {
    id: 'path_q_mn_01',
    topic: 'Membranous nephropathy',
    subtopic: 'Jones Methenamine Silver Spikes & Pinholes',
    difficulty: 'Intermediate',
    pathologyDisease: 'Membranous Nephropathy',
    pathologyTechnique: 'Light Microscopy',
    linkedAtlasPlateId: 'plate_mn_lm',
    stainingTechnique: 'Jones Methenamine Silver (JMS)',
    histopathologyDescription:
      'Glomeruli display uniformly thickened, rigid peripheral capillary loops without endocapillary or mesangial hypercellularity. Jones silver staining shows fine perpendicular black projections along the outer aspect of the GBM and mottled lucencies on tangential sections.',
    histopathologyLearningPoints: [
      'Jones silver stains newly laid basement membrane matrix (spikes) black while leaving subepithelial immune complexes unstained (pinholes).',
      'Absence of cellular proliferation distinguishes uncomplicated primary MN from MPGN or proliferative lupus.',
    ],
    clinicalCorrelation:
      'Correlates with adult nephrotic syndrome; severe hypoalbuminaemia (<25 g/L) warrants thromboembolic risk stratification.',
    classificationVsTreatmentNote:
      'Light microscopy spikes indicate Ehrenreich–Churg Stage II remodelling, whereas immunosuppressive treatment decisions depend on KDIGO risk stratification (proteinuria, eGFR trajectory, anti-PLA2R titre), not EM/LM stage.',
    stem: 'A 54-year-old man undergoes kidney biopsy for nephrotic-range proteinuria (uPCR 710 mg/mmol) and albumin 22 g/L. Which pathological mechanism directly produces the silver-positive "spikes" visible on Jones methenamine silver staining?',
    options: [
      'Direct silver uptake by subepithelial IgG4 immune complexes',
      'Outward projection of newly synthesised glomerular basement membrane matrix between unstained immune deposits',
      'Mesangial cell interposition splitting the basement membrane into tram tracks',
      'Deposition of fibrillar amyloid protein within the mesangium and arterioles',
      'Endothelial swelling with subendothelial fibrinoid necrosis',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'Immune deposits themselves are argyrophobic (do not take up silver stain). The black "spikes" represent new GBM matrix elaborated by injured podocytes projecting outward between adjacent subepithelial deposits.',
      optionBreakdowns: [
        'Option A is incorrect: Immune complexes do not stain black on Jones silver; they appear as clear spaces/pinholes.',
        'Option B is correct: Podocyte-derived GBM matrix grows between subepithelial deposits to create argyrophilic spikes.',
        'Option C is incorrect: Mesangial interposition creates double contours ("tram tracks") characteristic of MPGN, not MN spikes.',
        'Option D is incorrect: Amyloid shows weakly PAS-positive/silver-negative amorphous mesangial material and apple-green birefringence on Congo red.',
        'Option E is incorrect: Subendothelial fibrinoid necrosis occurs in TMA or crescentic GN, not uncomplicated MN.',
      ],
      pathophysiology: 'In-situ subepithelial immune complex formation activates C5b-9 on podocytes, triggering aberrant type IV collagen/laminin synthesis.',
      clinicalReasoning: 'Link stain chemistry (silver binds basement membrane carbohydrate/collagen) to ultrastructural topography.',
      kdigoRecommendation: 'KDIGO 2021 integrates biopsy findings with anti-PLA2R serology and clinical risk strata.',
      europeanAndAmericanGuidelines: 'ERA and KDOQI commentaries concur on antigen-based MN workup.',
      supportingTrials: 'MENTOR (NEJM 2019) and STARMEN (Kidney Int 2021) guide high-risk MN induction.',
      examPearls: ['Immune complexes are silver-negative; GBM matrix spikes are silver-positive.'],
      takeHomeMessage: 'Jones silver spikes in MN are GBM matrix projections flanking unstained subepithelial immune deposits.',
      references: [KDIGO_GD_REF],
    },
    guidelineReferences: ['KDIGO 2021 Glomerular Diseases Guideline'],
    clinicalTrialReferences: ['MENTOR (NEJM 2019)'],
    lastReviewedDate: '2026-11-16',
    verificationStatus: 'Pending Medical Verification',
    published: true,
    isAiGenerated: false,
  },
  {
    id: 'path_q_mn_02',
    topic: 'Membranous nephropathy',
    subtopic: 'IgG Subclass & Antigen Immunofluorescence',
    difficulty: 'Advanced',
    pathologyDisease: 'Membranous Nephropathy',
    pathologyTechnique: 'Immunofluorescence',
    linkedAtlasPlateId: 'plate_mn_if',
    stainingTechnique: 'Direct Immunofluorescence (IgG1–4, PLA2R, C1q)',
    histopathologyDescription:
      'Direct immunofluorescence demonstrates 3+ diffuse finely granular capillary-loop IgG and 2+ C3 with absent IgA, IgM, and C1q. Subclass staining shows strong IgG4 dominance with positive glomerular PLA2R colocalisation.',
    histopathologyLearningPoints: [
      'IgG4 dominance + tissue PLA2R positivity strongly confirm primary membranous nephropathy.',
      'Serum anti-PLA2R can occasionally be negative early ("kidney as a sink") while glomerular tissue PLA2R is positive.',
    ],
    clinicalCorrelation:
      'Tissue PLA2R positivity confirms primary MN even if baseline serum ELISA is temporarily negative, avoiding unnecessary exhaustive malignancy searches unless clinically indicated.',
    classificationVsTreatmentNote:
      'Antigen typing classifies aetiology (primary vs secondary) while proteinuria persistence and eGFR dictate immunosuppression.',
    stem: 'A 48-year-old woman with nephrotic syndrome has negative serum anti-PLA2R ELISA but biopsy IF reveals 3+ granular capillary-loop IgG4, positive glomerular PLA2R staining, and negative C1q. Which explanation best accounts for this finding?',
    options: [
      'False-positive PLA2R staining caused by Class V lupus nephritis',
      'Early-stage primary PLA2R-associated MN in which circulating antibodies are initially absorbed by podocytes ("kidney-as-a-sink")',
      'Malignancy-associated THSD7A membranous nephropathy',
      'Anti-GBM disease presenting with atypical nephrotic proteinuria',
      'Minimal change disease with non-specific tubular reabsorption droplets',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'Early in PLA2R-associated MN, circulating anti-PLA2R antibodies may be completely bound by glomerular podocyte PLA2R receptors ("sink" phenomenon), yielding positive tissue PLA2R despite negative serum ELISA.',
      optionBreakdowns: [
        'Option A is incorrect: Class V lupus shows full-house IF (IgG1–3, C1q, IgA, IgM) and is typically PLA2R-negative.',
        'Option B is correct: Glomerular PLA2R staining is more sensitive than single-point serum ELISA in early disease.',
        'Option C is incorrect: THSD7A-associated MN stains for THSD7A rather than PLA2R.',
        'Option D is incorrect: Anti-GBM disease shows linear IgG staining with crescents.',
        'Option E is incorrect: MCD has negative glomerular IgG immunofluorescence.',
      ],
      pathophysiology: 'Podocyte PLA2R binds circulating autoantibodies with high affinity until glomerular binding sites saturate.',
      clinicalReasoning: 'Always pair serum ELISA with biopsy tissue PLA2R staining when biopsy is performed.',
      kdigoRecommendation: 'KDIGO 2021 recommends staining biopsy tissue for PLA2R in seronegative MN.',
      europeanAndAmericanGuidelines: 'Consensus pathology working groups endorse antigen-driven MN subtyping.',
      supportingTrials: 'Supported by longitudinal PLA2R serology cohorts integrated into KDIGO 2021.',
      examPearls: ['Negative serum anti-PLA2R + positive tissue PLA2R = early primary MN ("sink") or immunological remission.'],
      takeHomeMessage: 'Glomerular PLA2R staining detects primary MN even during early seronegative ("sink") phases.',
      references: [KDIGO_GD_REF],
    },
    guidelineReferences: ['KDIGO 2021 Glomerular Diseases Guideline'],
    clinicalTrialReferences: ['MENTOR (NEJM 2019)'],
    lastReviewedDate: '2026-11-16',
    verificationStatus: 'Pending Medical Verification',
    published: true,
    isAiGenerated: false,
  },
  {
    id: 'path_q_mn_03',
    topic: 'Membranous nephropathy',
    subtopic: 'Stage I MN vs Minimal Change Disease on EM',
    difficulty: 'Advanced',
    pathologyDisease: 'Membranous Nephropathy',
    pathologyTechnique: 'Electron Microscopy',
    linkedAtlasPlateId: 'plate_mn_em',
    stainingTechnique: 'Transmission Electron Microscopy',
    histopathologyDescription:
      'Light microscopy shows normal-appearing glomeruli without spikes or sclerosis. Electron microscopy reveals small, discrete electron-dense deposits scattered along the outer subepithelial aspect of a normal-thickness GBM with diffuse podocyte foot-process effacement.',
    histopathologyLearningPoints: [
      'Ehrenreich–Churg Stage I MN shows early subepithelial deposits without intervening GBM spike formation.',
      'EM and IF are mandatory to distinguish Stage I MN from Minimal Change Disease.',
    ],
    clinicalCorrelation:
      'Both Stage I MN and MCD present with heavy nephrotic syndrome and normal LM, yet respond very differently to glucocorticoid monotherapy.',
    classificationVsTreatmentNote:
      'EM Stage I establishes MN diagnosis (requiring KDIGO MN risk-based pathway rather than high-dose steroid monotherapy used in MCD).',
    stem: 'A 42-year-old man presents with abrupt nephrotic syndrome (uPCR 900 mg/mmol, albumin 19 g/L). Light microscopy is completely normal, but EM reveals scattered small subepithelial electron-dense deposits without GBM projections alongside diffuse foot-process effacement. What is the correct diagnosis?',
    options: [
      'Minimal change disease with incidental protein resorption droplets',
      'Ehrenreich–Churg Stage I membranous nephropathy',
      'Tip-variant focal segmental glomerulosclerosis',
      'Post-streptococcal glomerulonephritis',
      'Dense deposit disease (C3 glomerulopathy)',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'Small subepithelial electron-dense deposits without GBM spike reaction define Ehrenreich–Churg Stage I membranous nephropathy, which frequently looks normal on light microscopy.',
      optionBreakdowns: [
        'Option A is incorrect: MCD has no electron-dense immune deposits on EM.',
        'Option B is correct: Stage I MN displays discrete subepithelial deposits prior to basement membrane spike formation.',
        'Option C is incorrect: FSGS shows segmental capillary collapse/sclerosis without subepithelial immune complexes.',
        'Option D is incorrect: Post-infectious GN shows exudative endocapillary proliferation on LM and large dome-shaped humps.',
        'Option E is incorrect: Dense deposit disease shows ribbon-like intramembranous osmiophilic transformation of the lamina densa.',
      ],
      pathophysiology: 'Early podocyte antigen-antibody deposition precedes structural basement membrane remodelling.',
      clinicalReasoning: 'Never diagnose MCD on light microscopy alone; IF and EM are essential.',
      kdigoRecommendation: 'KDIGO 2021 requires IF and EM correlation for adult nephrotic biopsies.',
      europeanAndAmericanGuidelines: 'Standard nephropathology guidelines mandate LM + IF + EM.',
      supportingTrials: 'Glucocorticoid monotherapy is ineffective in primary MN (KDIGO 2021).',
      examPearls: ['Normal LM + granular IgG + small subepithelial EM deposits = Stage I MN, NOT MCD.'],
      takeHomeMessage: 'Stage I membranous nephropathy mimics MCD on LM and is diagnosed via IF and EM.',
      references: [KDIGO_GD_REF],
    },
    guidelineReferences: ['KDIGO 2021 Glomerular Diseases Guideline'],
    clinicalTrialReferences: ['MENTOR (NEJM 2019)'],
    lastReviewedDate: '2026-11-16',
    verificationStatus: 'Pending Medical Verification',
    published: true,
    isAiGenerated: false,
  },
  {
    id: 'path_q_mn_04',
    topic: 'Membranous nephropathy',
    subtopic: 'Distinguishing Primary MN from Secondary / Class V Lupus MN',
    difficulty: 'Advanced',
    pathologyDisease: 'Membranous Nephropathy',
    pathologyTechnique: 'Differential Diagnosis',
    linkedAtlasPlateId: 'plate_mn_em',
    stainingTechnique: 'IF & Transmission Electron Microscopy',
    histopathologyDescription:
      'In addition to diffuse subepithelial deposits and GBM spikes, IF shows 3+ IgG, 2+ IgA, 2+ IgM, 2+ C3, and 3+ C1q with negative PLA2R. EM demonstrates concomitant mesangial and small subendothelial deposits plus endothelial tubuloreticular inclusions.',
    histopathologyLearningPoints: [
      'Full-house IF + C1q + mesangial/subendothelial deposits + TRIs strongly indicate Class V lupus nephritis.',
      'Primary MN rarely exhibits C1q, extraglomerular TBM deposits, or endothelial TRIs.',
    ],
    clinicalCorrelation:
      'Membranous lupus nephritis can predate overt extrarenal SLE criteria by months or years ("renal-limited lupus-like MN").',
    classificationVsTreatmentNote:
      'Identifying Class V lupus shifts therapy toward SLE protocols (hydroxychloroquine + MPA/CNI) rather than primary MN observation alone.',
    stem: 'A 34-year-old woman with nephrotic syndrome and negative anti-PLA2R undergoes biopsy showing GBM spikes, full-house IF (including 3+ C1q), mesangial electron-dense deposits, and endothelial tubuloreticular inclusions. Which diagnosis is most likely?',
    options: [
      'Primary PLA2R-associated membranous nephropathy',
      'ISN/RPS Class V membranous lupus nephritis',
      'NELL-1 malignancy-associated membranous nephropathy',
      'Diabetic glomerulosclerosis',
      'Alport syndrome',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'The combination of full-house IF (notably strong C1q), mesangial/subendothelial deposits alongside subepithelial spikes, and endothelial tubuloreticular inclusions is classic for ISN/RPS Class V membranous lupus nephritis.',
      optionBreakdowns: [
        'Option A is incorrect: Primary PLA2R MN lacks C1q, mesangial deposits, and TRIs.',
        'Option B is correct: These four biopsy clues strongly point to Class V lupus nephritis.',
        'Option C is incorrect: NELL-1 MN typically shows segmental/incomplete IgG1 capillary-loop deposits without full-house C1q or TRIs.',
        'Option D is incorrect: Diabetic nephropathy lacks immune-complex electron-dense deposits.',
        'Option E is incorrect: Alport shows lamellated basket-weave GBM without immune deposits.',
      ],
      pathophysiology: 'Type I interferon activity in SLE induces endothelial ER tubuloreticular inclusions while classical complement drives C1q deposition.',
      clinicalReasoning: 'Always check for the "lupus clues" on every PLA2R-negative membranous biopsy.',
      kdigoRecommendation: 'KDIGO 2024 Lupus Nephritis covers isolated and mixed Class V LN management.',
      europeanAndAmericanGuidelines: 'EULAR/ERA and ACR guidelines recommend hydroxychloroquine and SLE serology follow-up.',
      supportingTrials: 'AURORA 1 and BLISS-LN included mixed Class III/IV + V cohorts.',
      examPearls: ['C1q + mesangial deposits + TBM deposits + endothelial TRIs = lupus MN until proven otherwise.'],
      takeHomeMessage: 'Full-house IF with C1q and endothelial TRIs differentiate Class V lupus MN from primary MN.',
      references: [KDIGO_GD_REF, KDIGO_LN_REF],
    },
    guidelineReferences: ['KDIGO 2021 Glomerular Diseases Guideline', 'KDIGO 2024 Lupus Nephritis Guideline'],
    clinicalTrialReferences: ['AURORA 1 (Lancet 2021)'],
    lastReviewedDate: '2026-11-16',
    verificationStatus: 'Pending Medical Verification',
    published: true,
    isAiGenerated: false,
  },
  {
    id: 'path_q_mn_05',
    topic: 'Membranous nephropathy',
    subtopic: 'Ehrenreich–Churg Staging vs Clinical Risk Stratification',
    difficulty: 'Expert / Consultant',
    pathologyDisease: 'Membranous Nephropathy',
    pathologyTechnique: 'Classification & Prognosis',
    linkedAtlasPlateId: 'plate_mn_em',
    stainingTechnique: 'Electron Microscopy & Light Microscopy',
    histopathologyDescription:
      'EM shows subepithelial deposits completely encircled by thickened basement membrane matrix (Ehrenreich–Churg Stage III), with 10% cortical IFTA and minimal glomerulosclerosis.',
    histopathologyLearningPoints: [
      'Ehrenreich–Churg Stages I–IV track deposit incorporation/resorption over time.',
      'Cortical IFTA and clinical variables (eGFR, proteinuria, anti-PLA2R), NOT EM stage, govern KDIGO 2021 treatment.',
    ],
    clinicalCorrelation:
      'Stage III deposits can still be accompanied by spontaneous remission if anti-PLA2R is low and proteinuria is declining.',
    classificationVsTreatmentNote:
      'Do not escalate immunosuppression solely because EM shows Stage III; rely on KDIGO 2021 clinical/serological risk categories.',
    stem: 'A 60-year-old man with primary MN has eGFR 82 mL/min/1.73m², uPCR 280 mg/mmol (2.8 g/day), serum albumin 34 g/L, and low anti-PLA2R (28 RU/mL). Biopsy shows Ehrenreich–Churg Stage III deposits with 5% IFTA. How should EM Stage III influence immediate immunosuppressive therapy?',
    options: [
      'Stage III mandates immediate cyclical cyclophosphamide regardless of proteinuria',
      'Stage III indicates irreversible kidney failure where RASi should be withdrawn',
      'Ehrenreich–Churg stage reflects deposit chronology rather than treatment mandate; low-risk patients are managed conservatively with RASi and monitoring',
      'Stage III proves secondary malignancy and mandates PET-CT before supportive care',
      'Stage III confirms immunological remission and precludes relapse',
    ],
    correctIndex: 2,
    explanation: {
      correctRationale:
        'Under KDIGO 2021, Ehrenreich–Churg EM stage reflects evolutionary incorporation of deposits over time rather than an independent indication for immunosuppression. With normal eGFR, proteinuria <3.5 g/day, and albumin >30 g/L, this patient is Low Risk and receives conservative therapy.',
      optionBreakdowns: [
        'Option A is incorrect: Low-risk MN does not require cytotoxic immunosuppression.',
        'Option B is incorrect: 5% IFTA and eGFR 82 indicate well-preserved parenchyma; continue RASi.',
        'Option C is correct: Clinical/serological risk stratification—not Ehrenreich–Churg stage—drives therapy.',
        'Option D is incorrect: EM staging does not distinguish primary from malignancy-associated MN.',
        'Option E is incorrect: Stage III can occur with either active or resolving antibody production.',
      ],
      pathophysiology: 'Basement membrane matrix gradually encloses persistent subepithelial deposits (Stage III) before lucent resorption (Stage IV).',
      clinicalReasoning: 'Separate histological chronicity/evolution from active clinical risk stratification.',
      kdigoRecommendation: 'KDIGO 2021 recommends conservative supportive care for Low-Risk MN.',
      europeanAndAmericanGuidelines: 'ERA/KDOQI commentaries reinforce reserving immunosuppression for Moderate/High/Very High Risk MN.',
      supportingTrials: 'MENTOR and STARMEN enrolled patients with persistent nephrotic proteinuria despite 3–6 months of RAS blockade.',
      examPearls: ['Low-Risk MN (normal eGFR, proteinuria <3.5 g/d, albumin >30 g/L) → conservative care regardless of Stage III EM.'],
      takeHomeMessage: 'KDIGO 2021 MN treatment is driven by eGFR, proteinuria, and anti-PLA2R risk strata, not Ehrenreich–Churg EM stage.',
      references: [KDIGO_GD_REF],
    },
    guidelineReferences: ['KDIGO 2021 Glomerular Diseases Guideline'],
    clinicalTrialReferences: ['STARMEN (Kidney Int 2021)'],
    lastReviewedDate: '2026-11-16',
    verificationStatus: 'Pending Medical Verification',
    published: true,
    isAiGenerated: false,
  },
  // 6-8: Lupus Nephritis (first 3 of 5)
  {
    id: 'path_q_ln_01',
    topic: 'Lupus nephritis',
    subtopic: 'Wire-Loop Lesions & Class IV Endocapillary Proliferation',
    difficulty: 'Intermediate',
    pathologyDisease: 'Lupus Nephritis',
    pathologyTechnique: 'Light Microscopy',
    linkedAtlasPlateId: 'plate_ln_lm',
    stainingTechnique: 'H&E and PAS',
    histopathologyDescription:
      'Seventy-five percent of glomeruli show global endocapillary hypercellularity with neutrophil infiltration, rigid brightly eosinophilic thickened capillary loops ("wire loops"), and intraluminal PAS-positive hyaline thrombi.',
    histopathologyLearningPoints: [
      'Wire loops reflect massive confluent subendothelial immune-complex deposits.',
      '≥50% glomerular involvement defines ISN/RPS Class IV (diffuse) vs <50% for Class III (focal).',
    ],
    clinicalCorrelation:
      'Strongly associated with active nephritic sediment, hypocomplementaemia, and elevated anti-dsDNA requiring prompt induction.',
    classificationVsTreatmentNote:
      'Both Class III and Class IV active LN share the same KDIGO 2024 immunosuppressive induction algorithm.',
    stem: 'A 26-year-old woman with SLE develops AKI and red cell casts. Light microscopy shows rigid eosinophilic "wire-loop" capillary thickening in 75% of glomeruli. Which ultrastructural lesion directly produces a wire-loop appearance?',
    options: [
      'Subepithelial basement membrane spikes',
      'Massive confluent subendothelial immune-complex deposits',
      'Linear anti-GBM antibody binding within the lamina densa',
      'Nodular mesangial diabetic sclerosis (Kimmelstiel–Wilson nodules)',
      'Intramembranous ribbon-like dense deposits',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'Wire-loop lesions are thick, rigid, eosinophilic capillary walls caused by massive confluent subendothelial immune-complex deposition characteristic of active proliferative (Class III/IV) lupus nephritis.',
      optionBreakdowns: [
        'Option A is incorrect: Subepithelial spikes occur in membranous nephropathy (Class V).',
        'Option B is correct: Large subendothelial deposits stiffen the capillary loop to create wire loops.',
        'Option C is incorrect: Anti-GBM causes linear IF and crescents without wire loops.',
        'Option D is incorrect: Kimmelstiel–Wilson nodules are acellular PAS-positive mesangial nodules in DKD.',
        'Option E is incorrect: Ribbon-like intramembranous deposits define dense deposit disease.',
      ],
      pathophysiology: 'Circulating dsDNA-anti-dsDNA immune complexes lodge in the subendothelial space with direct access to circulating complement and leukocytes.',
      clinicalReasoning: 'Wire loops are a key component of the NIH Activity Index ("hyaline deposits").',
      kdigoRecommendation: 'KDIGO 2024 recommends prompt induction immunosuppression for active Class III/IV LN.',
      europeanAndAmericanGuidelines: 'EULAR/ERA 2023 and ACR 2024 align on early triple induction.',
      supportingTrials: 'BLISS-LN (NEJM 2020) and AURORA 1 (Lancet 2021).',
      examPearls: ['Wire loops = massive subendothelial deposits; hyaline thrombi = intraluminal immune-complex plugs.'],
      takeHomeMessage: 'Wire-loop capillaries in Class IV lupus nephritis represent large confluent subendothelial immune deposits.',
      references: [KDIGO_LN_REF],
    },
    guidelineReferences: ['KDIGO 2024 Lupus Nephritis Guideline'],
    clinicalTrialReferences: ['BLISS-LN (NEJM 2020)', 'AURORA 1 (Lancet 2021)'],
    lastReviewedDate: '2026-11-16',
    verificationStatus: 'Pending Medical Verification',
    published: true,
    isAiGenerated: false,
  },
  {
    id: 'path_q_ln_02',
    topic: 'Lupus nephritis',
    subtopic: 'Full-House Immunofluorescence & Extraglomerular Staining',
    difficulty: 'Intermediate',
    pathologyDisease: 'Lupus Nephritis',
    pathologyTechnique: 'Immunofluorescence',
    linkedAtlasPlateId: 'plate_ln_if',
    stainingTechnique: 'Direct Immunofluorescence (IgG, IgA, IgM, C3, C1q)',
    histopathologyDescription:
      'Glomeruli stain intensely for IgG (3+), IgA (2+), IgM (2+), C3 (3+), and C1q (3+) in both mesangial and capillary wall distributions, accompanied by granular IgG and C1q along tubular basement membranes.',
    histopathologyLearningPoints: [
      'Full-house IF with IgG dominance and strong C1q reflects classical complement activation in SLE.',
      'Extraglomerular TBM deposits increase specificity for lupus nephritis.',
    ],
    clinicalCorrelation:
      'Correlates with depressed serum C3 and C4 due to classical pathway consumption.',
    classificationVsTreatmentNote:
      'Full-house IF supports lupus aetiology but LM class and Activity/Chronicity scores determine treatment intensity.',
    stem: 'Which complement component on direct immunofluorescence most strongly differentiates lupus nephritis from primary IgA nephropathy and C3 glomerulopathy?',
    options: [
      'Isolated trace C3 deposition',
      'Strong glomerular and tubular basement membrane C1q positivity as part of a full-house pattern',
      'Isolated fibrinogen within Bowman space',
      'Linear kappa light-chain restriction along TBMs',
      'Negative complement staining with IgG4 restriction',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'Strong C1q staining within a full-house immunoglobulin panel (IgG, IgA, IgM, C3, C1q) reflects classical complement pathway activation and strongly distinguishes lupus nephritis from IgAN and C3G.',
      optionBreakdowns: [
        'Option A is incorrect: Trace C3 is non-specific and typical of pauci-immune GN.',
        'Option B is correct: Strong C1q + full-house IF (often with TBM deposits) is the classic lupus signature.',
        'Option C is incorrect: Bowman space fibrinogen occurs in any crescentic GN.',
        'Option D is incorrect: Linear monoclonal kappa along TBMs indicates light-chain deposition disease (MIDD).',
        'Option E is incorrect: Complement-negative IgG4 is characteristic of primary MN.',
      ],
      pathophysiology: 'IgG1 and IgG3 immune complexes in SLE bind C1q, triggering C4 and C3 cleavage.',
      clinicalReasoning: 'Check C1q intensity whenever evaluating immune-complex proliferative GN.',
      kdigoRecommendation: 'KDIGO 2024 emphasises complete LM/IF/EM biopsy workup to confirm lupus nephritis.',
      europeanAndAmericanGuidelines: '2018 ISN/RPS consensus requires full IF panel reporting.',
      supportingTrials: 'Supported by ISN/RPS consensus pathology criteria.',
      examPearls: ['Full-house IF = IgG + IgA + IgM + C3 + C1q.'],
      takeHomeMessage: 'Strong C1q within full-house IF is a diagnostic hallmark of lupus nephritis.',
      references: [KDIGO_LN_REF],
    },
    guidelineReferences: ['KDIGO 2024 Lupus Nephritis Guideline'],
    clinicalTrialReferences: ['BLISS-LN (NEJM 2020)'],
    lastReviewedDate: '2026-11-16',
    verificationStatus: 'Pending Medical Verification',
    published: true,
    isAiGenerated: false,
  },
  {
    id: 'path_q_ln_03',
    topic: 'Lupus nephritis',
    subtopic: 'Endothelial Tubuloreticular Inclusions on EM',
    difficulty: 'Advanced',
    pathologyDisease: 'Lupus Nephritis',
    pathologyTechnique: 'Electron Microscopy',
    linkedAtlasPlateId: 'plate_ln_em',
    stainingTechnique: 'Transmission Electron Microscopy',
    histopathologyDescription:
      'Electron microscopy reveals large subendothelial and mesangial electron-dense deposits alongside anastomosing reticular tubular aggregates within dilated endoplasmic reticulum cisternae of glomerular endothelial cells.',
    histopathologyLearningPoints: [
      'Tubuloreticular inclusions (TRIs) are "interferon footprints" driven by high systemic type I interferon.',
      'Seen primarily in lupus nephritis, HIV-associated nephropathy, and exogenous interferon therapy.',
    ],
    clinicalCorrelation:
      'In an HIV-negative patient, abundant endothelial TRIs with immune-complex deposits strongly support SLE.',
    classificationVsTreatmentNote:
      'TRIs assist diagnostic attribution to SLE/interferonopathy rather than altering ISN/RPS class.',
    stem: 'Electron microscopy of a kidney biopsy from an HIV-negative 24-year-old woman with nephritic syndrome reveals anastomosing tubular aggregates within glomerular endothelial endoplasmic reticulum. What drives formation of these structures?',
    options: [
      'Excessive systemic type I interferon (IFN-α) signalling',
      'Defective α-galactosidase A lysosomal lipid degradation',
      'COL4A5 collagen chain truncation',
      'Polymerisation of galactose-deficient IgA1 monomers',
      'Calcineurin-inhibitor-induced afferent arteriolar hyalinosis',
    ],
    correctIndex: 0,
    explanation: {
      correctRationale:
        'Endothelial tubuloreticular inclusions ("interferon footprints") are induced by elevated systemic type I interferon (IFN-α) signalling, classically observed in SLE, HIVAN, and exogenous interferon exposure.',
      optionBreakdowns: [
        'Option A is correct: Type I interferon signalling induces endothelial ER tubuloreticular inclusions.',
        'Option B is incorrect: α-Galactosidase A deficiency produces multilamellated "zebra bodies" in podocytes (Fabry disease).',
        'Option C is incorrect: COL4A5 variants produce GBM lamellation and thinning (Alport syndrome).',
        'Option D is incorrect: Gd-IgA1 forms paramesangial electron-dense deposits without TRIs.',
        'Option E is incorrect: CNI toxicity causes nodular arteriolar hyalinosis and isometric tubular vacuolisation.',
      ],
      pathophysiology: 'Plasmacytoid dendritic cell type I IFN release is central to SLE pathogenesis and reshapes endothelial ER membranes.',
      clinicalReasoning: 'Always link TRIs to the triad: SLE, HIV, and exogenous interferon.',
      kdigoRecommendation: 'KDIGO 2024 notes EM helps confirm lupus features and detect concurrent lupus podocytopathy.',
      europeanAndAmericanGuidelines: 'ISN/RPS working group includes EM assessment in comprehensive LN pathology.',
      supportingTrials: 'Supported by translational SLE interferon signature studies.',
      examPearls: ['Endothelial TRIs = "interferon footprints" (SLE, HIV, exogenous IFN).'],
      takeHomeMessage: 'Glomerular endothelial tubuloreticular inclusions reflect high type I interferon signalling in SLE.',
      references: [KDIGO_LN_REF],
    },
    guidelineReferences: ['KDIGO 2024 Lupus Nephritis Guideline'],
    clinicalTrialReferences: ['BLISS-LN (NEJM 2020)'],
    lastReviewedDate: '2026-11-16',
    verificationStatus: 'Pending Medical Verification',
    published: true,
    isAiGenerated: false,
  },
  {
    id: 'path_q_ln_04',
    topic: 'Lupus nephritis',
    subtopic: 'Lupus Podocytopathy vs Class IV Proliferative Flare',
    difficulty: 'Expert / Consultant',
    pathologyDisease: 'Lupus Nephritis',
    pathologyTechnique: 'Differential Diagnosis',
    linkedAtlasPlateId: 'plate_ln_em',
    stainingTechnique: 'LM, IF & Electron Microscopy',
    histopathologyDescription:
      'Glomeruli appear normal or show mild mesangial expansion (Class I/II) on LM without wire loops or crescents. IF shows only mesangial IgG/C3 without capillary-loop deposits. EM demonstrates >85% diffuse podocyte foot-process effacement with no subepithelial or subendothelial deposits.',
    histopathologyLearningPoints: [
      'Lupus podocytopathy presents with abrupt nephrotic syndrome in SLE with diffuse foot-process effacement (>70%) and absence of peripheral capillary-loop deposits.',
      'Responds rapidly to glucocorticoids like MCD, distinct from Class III/IV/V LN.',
    ],
    clinicalCorrelation:
      'Occurs in 1–2% of SLE nephrotic presentations; biopsy prevents overtreatment with cyclophosphamide.',
    classificationVsTreatmentNote:
      'KDIGO 2024 specifically addresses lupus podocytopathy as a glucocorticoid-responsive entity separate from Class III/IV.',
    stem: 'A 30-year-old woman with SLE develops sudden nephrotic syndrome (uPCR 850 mg/mmol, albumin 18 g/L, normal eGFR). Biopsy shows mild mesangial expansion, strictly mesangial IF deposits, absent subepithelial/subendothelial deposits, and 90% podocyte foot-process effacement. What is the diagnosis?',
    options: [
      'ISN/RPS Class V membranous lupus nephritis',
      'ISN/RPS Class IV diffuse proliferative lupus nephritis',
      'Lupus podocytopathy',
      'Antiphospholipid-associated thrombotic microangiopathy',
      'Secondary AA amyloidosis',
    ],
    correctIndex: 2,
    explanation: {
      correctRationale:
        'Abrupt nephrotic syndrome in SLE with normal/mesangial LM, no capillary-loop deposits, and diffuse (>70%) foot-process effacement defines lupus podocytopathy.',
      optionBreakdowns: [
        'Option A is incorrect: Class V requires peripheral subepithelial immune deposits.',
        'Option B is incorrect: Class IV requires endocapillary hypercellularity and subendothelial deposits in ≥50% of glomeruli.',
        'Option C is correct: Lupus podocytopathy mimics MCD/FSGS on EM without capillary-wall immune complexes.',
        'Option D is incorrect: TMA displays fibrin thrombi, mesangiolysis, and endothelial swelling.',
        'Option E is incorrect: Amyloid shows Congo-red-positive fibrils (8–12 nm) on EM.',
      ],
      pathophysiology: 'T-cell/cytokine-mediated podocyte cytoskeleton injury without peripheral immune-complex deposition.',
      clinicalReasoning: 'Biopsy is indispensable when an SLE patient develops abrupt nephrotic syndrome with bland sediment.',
      kdigoRecommendation: 'KDIGO 2024 recommends treating lupus podocytopathy similarly to minimal change disease (glucocorticoids + steroid-sparing agent for relapses).',
      europeanAndAmericanGuidelines: 'EULAR/ERA and KDIGO 2024 recognise lupus podocytopathy as a distinct clinicopathological entity.',
      supportingTrials: 'Supported by KDIGO 2024 consensus cohort analyses.',
      examPearls: ['SLE + abrupt nephrotic syndrome + >70% foot-process effacement + NO capillary-loop deposits = lupus podocytopathy.'],
      takeHomeMessage: 'Lupus podocytopathy presents with diffuse foot-process effacement without peripheral capillary deposits and responds to glucocorticoids.',
      references: [KDIGO_LN_REF],
    },
    guidelineReferences: ['KDIGO 2024 Lupus Nephritis Guideline'],
    clinicalTrialReferences: ['BLISS-LN (NEJM 2020)'],
    lastReviewedDate: '2026-11-16',
    verificationStatus: 'Pending Medical Verification',
    published: true,
    isAiGenerated: false,
  },
  {
    id: 'path_q_ln_05',
    topic: 'Lupus nephritis',
    subtopic: '2018 ISN/RPS Revised NIH Activity & Chronicity Indices',
    difficulty: 'Advanced',
    pathologyDisease: 'Lupus Nephritis',
    pathologyTechnique: 'Classification & Prognosis',
    linkedAtlasPlateId: 'plate_ln_lm',
    stainingTechnique: 'H&E, PAS, Jones Silver & Trichrome',
    histopathologyDescription:
      'Biopsy reveals Class IV lupus nephritis with cellular crescents in 35% of glomeruli, segmental fibrinoid necrosis in 20%, moderate endocapillary hypercellularity, and only 10% global glomerulosclerosis with mild tubular atrophy.',
    histopathologyLearningPoints: [
      'The 2018 ISN/RPS revision replaced Class IV-S/G and A/C suffixes with the modified NIH Activity (0–24) and Chronicity (0–12) indices.',
      'Cellular/fibrocellular crescents and fibrinoid necrosis are each double-weighted (max 6 points each) in the Activity Index.',
    ],
    clinicalCorrelation:
      'High Activity with low Chronicity predicts substantial potential for renal recovery with timely immunosuppression.',
    classificationVsTreatmentNote:
      'Elevated Activity favours aggressive induction; high Chronicity (>6–8/12) warns against futile toxic escalation.',
    stem: 'In the 2018 ISN/RPS revision of lupus nephritis classification, which two histological lesions receive double weighting (scored 0–3 then multiplied by 2) in the modified NIH Activity Index?',
    options: [
      'Global glomerulosclerosis and fibrous crescents',
      'Cellular/fibrocellular crescents and fibrinoid necrosis',
      'Tubular atrophy and interstitial fibrosis',
      'Mesangial hypercellularity and hyaline arteriolosclerosis',
      'Subepithelial spikes and basement membrane lamination',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'Within the modified NIH Activity Index (maximum score 24), fibrinoid necrosis and cellular/fibrocellular crescents are each weighted ×2 (up to 6 points each), reflecting their high impact on acute nephron loss.',
      optionBreakdowns: [
        'Option A is incorrect: Global glomerulosclerosis and fibrous crescents belong to the Chronicity Index (0–12).',
        'Option B is correct: Both fibrinoid necrosis and cellular/fibrocellular crescents are double-weighted in the Activity Index.',
        'Option C is incorrect: Tubular atrophy and interstitial fibrosis are Chronicity Index parameters.',
        'Option D is incorrect: Neither is double-weighted in the NIH Activity Index.',
        'Option E is incorrect: Subepithelial spikes belong to membranous lesions, not NIH Activity scoring.',
      ],
      pathophysiology: 'Fibrinoid necrosis and cellular crescents signify acute glomerular capillary rupture and necrotising inflammation.',
      clinicalReasoning: 'Always compare Activity vs Chronicity index before deciding on escalation or repeat induction.',
      kdigoRecommendation: 'KDIGO 2024 endorses reporting 2018 ISN/RPS class with modified NIH Activity and Chronicity scores.',
      europeanAndAmericanGuidelines: 'International Renal Pathology Society and EULAR/ERA adopt the 2018 revision.',
      supportingTrials: 'Validated in longitudinal lupus nephritis prognostic cohorts.',
      examPearls: ['Activity Index max = 24 (crescents & necrosis ×2); Chronicity Index max = 12 (all four items ×1).'],
      takeHomeMessage: 'Cellular/fibrocellular crescents and fibrinoid necrosis are double-weighted in the 2018 ISN/RPS NIH Activity Index.',
      references: [KDIGO_LN_REF],
    },
    guidelineReferences: ['KDIGO 2024 Lupus Nephritis Guideline'],
    clinicalTrialReferences: ['AURORA 1 (Lancet 2021)'],
    lastReviewedDate: '2026-11-16',
    verificationStatus: 'Pending Medical Verification',
    published: true,
    isAiGenerated: false,
  },
  // 11-15: IgA Nephropathy
  {
    id: 'path_q_iga_01',
    topic: 'IgA nephropathy',
    subtopic: 'Oxford MEST-C Mesangial & Interstitial Fibrosis Definitions',
    difficulty: 'Intermediate',
    pathologyDisease: 'IgA Nephropathy',
    pathologyTechnique: 'Light Microscopy',
    linkedAtlasPlateId: 'plate_iga_lm',
    stainingTechnique: 'PAS & Masson Trichrome',
    histopathologyDescription:
      'Of 16 sampled glomeruli, 11 show ≥4 mesangial cells per mesangial area, 0 show endocapillary proliferation, 3 exhibit segmental sclerosis, 1 contains a cellular crescent, and 35% of the cortex demonstrates tubular atrophy and interstitial fibrosis.',
    histopathologyLearningPoints: [
      'M1 = >50% of glomeruli with ≥4 mesangial cells/mesangial area; T1 = 26–50% cortical IFTA; C1 = crescents in 1–24% of glomeruli.',
      'Requires at least 8 glomeruli for valid Oxford MEST-C scoring.',
    ],
    clinicalCorrelation:
      'Directly feeds into the International IgAN Prediction Tool to quantify 5-year risk of 50% eGFR decline or ESKD.',
    classificationVsTreatmentNote:
      'MEST-C refines prognosis but is not an isolated standalone indication for systemic corticosteroids.',
    stem: 'A biopsy of 16 glomeruli confirms IgA nephropathy: 11 glomeruli show mesangial hypercellularity (≥4 cells/area), none show endocapillary hypercellularity, 3 show segmental sclerosis, 1 shows a cellular crescent (6%), and cortical IFTA is 35%. What is the exact Oxford MEST-C score?',
    options: [
      'M0 E0 S1 T1 C0',
      'M1 E0 S1 T1 C1',
      'M1 E1 S1 T2 C2',
      'M1 E0 S0 T1 C1',
      'M0 E1 S1 T2 C1',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        '11/16 (>0.5) = M1; no endocapillary hypercellularity = E0; 3 glomeruli with segmental sclerosis = S1; 35% IFTA (26–50%) = T1; 1/16 (6%, <25%) with cellular crescent = C1 → M1 E0 S1 T1 C1.',
      optionBreakdowns: [
        'Option A is incorrect: 11/16 > 50% scores M1, and 1 crescent scores C1.',
        'Option B is correct: Accurately reflects M1, E0, S1, T1 (26–50% IFTA), and C1 (<25% crescents).',
        'Option C is incorrect: E0 (none), T1 (not >50%), and C1 (not ≥25%).',
        'Option D is incorrect: 3 glomeruli with segmental sclerosis scores S1.',
        'Option E is incorrect: Mesangial score >0.5 is M1 and IFTA 35% is T1.',
      ],
      pathophysiology: 'Galactose-deficient IgA1 immune complexes stimulate mesangial proliferation and downstream profibrotic tubular injury.',
      clinicalReasoning: 'Memorise exact MEST-C cut-offs: M >0.5, E any, S any, T1 26–50% / T2 >50%, C1 <25% / C2 ≥25%.',
      kdigoRecommendation: 'KDIGO 2025 recommends Oxford MEST-C scoring on all diagnostic IgAN biopsies.',
      europeanAndAmericanGuidelines: 'ERA and KDOQI endorse the International IgAN Prediction Tool incorporating MEST-C.',
      supportingTrials: 'NefIgArd (Lancet 2023) and PROTECT (Lancet 2023).',
      examPearls: ['C1 = ≥1 crescent in <25% of glomeruli; C2 = crescents in ≥25% of glomeruli.'],
      takeHomeMessage: 'Accurate Oxford MEST-C scoring integrates M (>0.5), E (any), S (any), T (26–50% / >50%), and C (<25% / ≥25%).',
      references: [KDIGO_IGAN_REF],
    },
    guidelineReferences: ['KDIGO 2025 IgAN/IgAV Guideline'],
    clinicalTrialReferences: ['NefIgArd (Lancet 2023)', 'PROTECT (Lancet 2023)'],
    lastReviewedDate: '2026-11-16',
    verificationStatus: 'Pending Medical Verification',
    published: true,
    isAiGenerated: false,
  },
  {
    id: 'path_q_iga_02',
    topic: 'IgA nephropathy',
    subtopic: 'Immunofluorescence Diagnostic Criteria & Lambda Bias',
    difficulty: 'Intermediate',
    pathologyDisease: 'IgA Nephropathy',
    pathologyTechnique: 'Immunofluorescence',
    linkedAtlasPlateId: 'plate_iga_if',
    stainingTechnique: 'Direct Immunofluorescence',
    histopathologyDescription:
      'Direct IF reveals 3+ granular mesangial IgA, 2+ C3, 1+ IgM, absent C1q, and polyclonal light chains with lambda staining slightly brighter than kappa.',
    histopathologyLearningPoints: [
      'Diagnosis of IgAN requires dominant or codominant mesangial IgA on immunofluorescence.',
      'Polyclonal IgA with mild lambda > kappa predominance is typical; strict monotypic kappa/lambda restriction warrants PGNMID/MGRS workup.',
    ],
    clinicalCorrelation:
      'Without IF, light microscopy of IgAN is completely non-specific and can mimic MCD, FSGS, or mesangial lupus.',
    classificationVsTreatmentNote:
      'IF confirms IgAN diagnosis while clinical proteinuria and eGFR trajectory guide KDIGO 2025 dual-pathway treatment.',
    stem: 'Which immunofluorescence finding is mandatory to establish a histopathological diagnosis of primary IgA nephropathy?',
    options: [
      'Linear IgG staining along the glomerular basement membrane',
      'Dominant or codominant granular mesangial IgA deposition',
      'Strong full-house C1q and IgG staining exceeding IgA',
      'Complete absence of all immunoglobulins and complement',
      'Isolated C3 staining ≥2 orders of magnitude greater than any immunoglobulin',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'By definition, IgA nephropathy is an immunofluorescence diagnosis requiring dominant or codominant mesangial IgA staining (typically accompanied by C3 and absent/trace C1q).',
      optionBreakdowns: [
        'Option A is incorrect: Linear IgG defines anti-GBM disease.',
        'Option B is correct: Dominant or codominant mesangial IgA is mandatory for IgAN diagnosis.',
        'Option C is incorrect: Full-house with dominant IgG and strong C1q points to lupus nephritis.',
        'Option D is incorrect: Pauci-immune IF defines ANCA-associated vasculitis.',
        'Option E is incorrect: C3 dominance ≥2 orders of magnitude over Ig defines C3 glomerulopathy.',
      ],
      pathophysiology: 'Polymeric galactose-deficient IgA1 binds mesangial transferrin receptors (CD71), activating alternative and lectin complement.',
      clinicalReasoning: 'Always confirm IgA dominance/codominance and check C1q and light-chain clonality.',
      kdigoRecommendation: 'KDIGO 2025 affirms kidney biopsy with IF remains the sole definitive diagnostic test for IgAN.',
      europeanAndAmericanGuidelines: 'Universal international nephropathology criterion.',
      supportingTrials: 'All IgAN RCTs (STOP-IgAN, TESTING, NefIgArd, PROTECT) require biopsy-proven IgAN.',
      examPearls: ['IgAN typically shows λ > κ light-chain bias; monoclonal κ-restricted IgA suggests PGNMID/MGRS.'],
      takeHomeMessage: 'Dominant or codominant mesangial IgA on immunofluorescence is required to diagnose IgA nephropathy.',
      references: [KDIGO_IGAN_REF],
    },
    guidelineReferences: ['KDIGO 2025 IgAN/IgAV Guideline'],
    clinicalTrialReferences: ['TESTING (JAMA 2022)'],
    lastReviewedDate: '2026-11-16',
    verificationStatus: 'Pending Medical Verification',
    published: true,
    isAiGenerated: false,
  },
  {
    id: 'path_q_iga_03',
    topic: 'IgA nephropathy',
    subtopic: 'Paramesangial Electron-Dense Deposits on EM',
    difficulty: 'Intermediate',
    pathologyDisease: 'IgA Nephropathy',
    pathologyTechnique: 'Electron Microscopy',
    linkedAtlasPlateId: 'plate_iga_em',
    stainingTechnique: 'Transmission Electron Microscopy',
    histopathologyDescription:
      'Transmission electron microscopy shows discrete electron-dense deposits seated specifically in the mesangial matrix and at the paramesangial reflection of the GBM, with normal GBM trilaminar architecture and no subepithelial humps.',
    histopathologyLearningPoints: [
      'Paramesangial electron-dense deposits are the ultrastructural hallmark of IgAN.',
      'EM also screens for coexistent thin basement membrane / Alport collagenopathy or post-infectious humps.',
    ],
    clinicalCorrelation:
      'Excludes IgA-dominant staphylococcal IRGN (humps) and inherited COL4A3/4/5 nephropathy.',
    classificationVsTreatmentNote:
      'EM refines differential diagnosis rather than changing Oxford MEST-C scores.',
    stem: 'Where are electron-dense immune deposits most characteristically localised on electron microscopy in uncomplicated primary IgA nephropathy?',
    options: [
      'Strictly along the subepithelial outer GBM surface with spikes',
      'Within the mesangial matrix and paramesangial reflection of the GBM',
      'As a continuous osmiophilic ribbon replacing the lamina densa',
      'As massive subepithelial dome-shaped "humps" overlying capillary loops',
      'Exclusively within podocyte lysosomes as lamellated zebra bodies',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'Uncomplicated primary IgA nephropathy classically demonstrates discrete electron-dense deposits within the mesangium and paramesangial reflection of the GBM.',
      optionBreakdowns: [
        'Option A is incorrect: Subepithelial deposits with spikes characterise membranous nephropathy.',
        'Option B is correct: Mesangial and paramesangial deposits are the ultrastructural hallmark of IgAN.',
        'Option C is incorrect: Intramembranous ribbon-like deposits define dense deposit disease.',
        'Option D is incorrect: Subepithelial humps characterise post-infectious or IgA-dominant staphylococcal IRGN.',
        'Option E is incorrect: Podocyte zebra bodies occur in Fabry disease (or cationic amphiphilic drug toxicity).',
      ],
      pathophysiology: 'Circulating polymeric IgA1 complexes preferentially deposit in the fenestrated mesangial/paramesangial zone.',
      clinicalReasoning: 'Use EM location to cross-check IF findings and rule out infection-related mimics.',
      kdigoRecommendation: 'KDIGO 2025 stresses ruling out secondary/infection-related IgA mimics on biopsy.',
      europeanAndAmericanGuidelines: 'Standard nephropathology consensus.',
      supportingTrials: 'Supported by diagnostic pathology guidelines.',
      examPearls: ['Paramesangial deposits = classic IgAN; subepithelial humps = infection-related GN.'],
      takeHomeMessage: 'Mesangial and paramesangial electron-dense deposits characterise primary IgA nephropathy on EM.',
      references: [KDIGO_IGAN_REF],
    },
    guidelineReferences: ['KDIGO 2025 IgAN/IgAV Guideline'],
    clinicalTrialReferences: ['NefIgArd (Lancet 2023)'],
    lastReviewedDate: '2026-11-16',
    verificationStatus: 'Pending Medical Verification',
    published: true,
    isAiGenerated: false,
  },
  {
    id: 'path_q_iga_04',
    topic: 'IgA nephropathy',
    subtopic: 'Differentiating IgA-Dominant Staphylococcal IRGN from Primary IgAN',
    difficulty: 'Expert / Consultant',
    pathologyDisease: 'IgA Nephropathy',
    pathologyTechnique: 'Differential Diagnosis',
    linkedAtlasPlateId: 'plate_iga_em',
    stainingTechnique: 'LM, IF & Electron Microscopy',
    histopathologyDescription:
      'Biopsy from a 68-year-old diabetic man with recent MRSA foot ulcer shows diffuse exudative endocapillary proliferation with abundant neutrophils, 3+ C3 and 2+ IgA ("starry sky" pattern), low serum C3, and large subepithelial electron-dense humps on EM.',
    histopathologyLearningPoints: [
      'Older/diabetic host + exudative neutrophils + C3 ≥ IgA + low serum C3 + subepithelial humps = IgA-dominant infection-related GN.',
      'Immunosuppression worsens infection and increases mortality; antibiotic eradication is mandatory.',
    ],
    clinicalCorrelation:
      'One of the highest-stakes traps in postgraduate nephrology exams and clinical practice.',
    classificationVsTreatmentNote:
      'Misclassifying IgA-dominant IRGN as primary IgAN and giving steroids can trigger fatal sepsis.',
    stem: 'A 68-year-old man with type 2 diabetes and recent Staphylococcus aureus osteomyelitis develops AKI (SCr 290 µmol/L), hypocomplementaemia (low C3), and haematuria. Biopsy shows exudative neutrophilic endocapillary proliferation, C3 (3+) ≥ IgA (2+) on IF, and large subepithelial humps on EM. What is the single most critical management principle?',
    options: [
      'Start high-dose IV methylprednisolone and oral cyclophosphamide for crescentic IgAN',
      'Treat the underlying staphylococcal infection with targeted antibiotics and supportive care while avoiding immunosuppression',
      'Initiate targeted-release budesonide 16 mg daily immediately',
      'Start sparsentan and mycophenolate mofetil combination therapy',
      'Perform urgent plasma exchange for anti-GBM overlap',
    ],
    correctIndex: 1,
    explanation: {
      correctRationale:
        'This presentation is classic IgA-dominant infection-related glomerulonephritis (Staphylococcus-associated). Exudative neutrophils, low serum C3, C3 ≥ IgA, and EM subepithelial humps distinguish it from primary IgAN; treatment is eradication of infection and supportive care, avoiding immunosuppression.',
      optionBreakdowns: [
        'Option A is incorrect: Immunosuppression in active staphylococcal IRGN causes severe sepsis and mortality.',
        'Option B is correct: Eradicating the underlying staphylococcal infection is the cornerstone of management.',
        'Option C is incorrect: Budesonide is for primary IgAN, not bacterial IRGN.',
        'Option D is incorrect: Immunosuppressive/IgAN regimens are contraindicated in active infection.',
        'Option E is incorrect: There is no linear IgG or anti-GBM disease.',
      ],
      pathophysiology: 'Staphylococcal superantigens stimulate polyclonal IgA production and complement-activating subepithelial immune complexes.',
      clinicalReasoning: 'Always check serum C3, neutrophil burden, and EM humps before labelling an older diabetic patient as primary IgAN.',
      kdigoRecommendation: 'KDIGO Glomerular Diseases & KDIGO 2025 IgAN emphasise excluding infection-related IgA-dominant GN before immunosuppression.',
      europeanAndAmericanGuidelines: 'ERA and KDOQI highlight staphylococcal IgA-dominant IRGN as a critical diagnostic pitfall.',
      supportingTrials: 'Supported by multicentre clinicopathological cohorts (Nasr et al.).',
      examPearls: ['Older diabetic + Staph + low C3 + C3 ≥ IgA + EM humps = IgA-dominant IRGN → antibiotics, NOT steroids.'],
      takeHomeMessage: 'IgA-dominant staphylococcal IRGN mimics IgAN on IF but requires antibiotic eradication rather than immunosuppression.',
      references: [KDIGO_GD_REF, KDIGO_IGAN_REF],
    },
    guidelineReferences: ['KDIGO 2021 Glomerular Diseases Guideline', 'KDIGO 2025 IgAN/IgAV Guideline'],
    clinicalTrialReferences: ['TESTING (JAMA 2022)'],
    lastReviewedDate: '2026-11-16',
    verificationStatus: 'Pending Medical Verification',
    published: true,
    isAiGenerated: false,
  },
  {
    id: 'path_q_iga_05',
    topic: 'IgA nephropathy',
    subtopic: 'Prognostic Value of Oxford T Score vs C1 Lesions',
    difficulty: 'Advanced',
    pathologyDisease: 'IgA Nephropathy',
    pathologyTechnique: 'Classification & Prognosis',
    linkedAtlasPlateId: 'plate_iga_lm',
    stainingTechnique: 'PAS & Masson Trichrome',
    histopathologyDescription:
      'Biopsy confirms primary IgAN scored M1 E0 S1 T2 C0 with 60% cortical tubular atrophy and interstitial fibrosis.',
    histopathologyLearningPoints: [
      'The T score (tubular atrophy/interstitial fibrosis: T1 26–50%, T2 >50%) is the strongest single histological predictor of progression to kidney failure.',
      'KDIGO 2025 warns that isolated C1 (<25% crescents) without rapid eGFR decline is NOT an automatic trigger for cytotoxic/steroid therapy.',
    ],
    clinicalCorrelation:
      'Severe chronic scarring (T2) reduces the likelihood of benefit from systemic glucocorticoids while magnifying infection toxicity.',
    classificationVsTreatmentNote:
      'High T2 chronicity shifts focus toward intensive nephron-protective therapy (RASi, SGLT2i/sparsentan, BP control) and careful risk-benefit appraisal.',
    stem: 'Among the five parameters of the Oxford MEST-C classification in IgA nephropathy, which single histological variable consistently demonstrates the strongest independent prognostic association with progression to kidney failure?',
    options: [
      'M1 (mesangial hypercellularity)',
      'E1 (endocapillary hypercellularity)',
      'S1 (segmental glomerulosclerosis)',
      'T1/T2 (tubular atrophy and interstitial fibrosis)',
      'C1 (crescents in <25% of glomeruli)',
    ],
    correctIndex: 3,
    explanation: {
      correctRationale:
        'Across the original Oxford validation studies and international prediction cohorts, tubular atrophy and interstitial fibrosis (T1: 26–50%, T2: >50%) is the single strongest and most reproducible histological predictor of ESKD progression.',
      optionBreakdowns: [
        'Option A is incorrect: M1 adds prognostic value but is less potent than tubulointerstitial scarring.',
        'Option B is incorrect: E1 predicts response to immunosuppression in some cohorts rather than being the strongest ESKD predictor.',
        'Option C is incorrect: S1 independently predicts progression but has a smaller hazard ratio than T1/T2.',
        'Option D is correct: T1/T2 (cortical IFTA) is the strongest single histological predictor of kidney failure.',
        'Option E is incorrect: C2 (≥25% crescents) predicts poor outcome even with immunosuppression, whereas T1/T2 is the strongest overall predictor across IgAN.',
      ],
      pathophysiology: 'Irreversible nephron dropout and cortical fibrosis directly dictate remaining functional renal reserve.',
      clinicalReasoning: 'Always inspect the T score alongside eGFR and proteinuria when weighing immunosuppression toxicity.',
      kdigoRecommendation: 'KDIGO 2025 integrates MEST-C into the International IgAN Prediction Tool and discourages using MEST-C alone to mandate steroids.',
      europeanAndAmericanGuidelines: 'ERA and KDIGO 2025 align on risk-based therapy targeting proteinuria <0.5 g/day.',
      supportingTrials: 'International IgAN Prediction Tool (JAMA Intern Med 2019) & KDIGO 2025.',
      examPearls: ['T score (IFTA) is the strongest single MEST-C predictor of kidney failure.'],
      takeHomeMessage: 'Cortical tubular atrophy and interstitial fibrosis (T1/T2) is the strongest histological predictor of ESKD in IgAN.',
      references: [KDIGO_IGAN_REF],
    },
    guidelineReferences: ['KDIGO 2025 IgAN/IgAV Guideline'],
    clinicalTrialReferences: ['PROTECT (Lancet 2023)'],
    lastReviewedDate: '2026-11-16',
    verificationStatus: 'Pending Medical Verification',
    published: true,
    isAiGenerated: false,
  },
];
