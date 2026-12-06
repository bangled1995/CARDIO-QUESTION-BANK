import { type ESENephTopic } from '../types/nephrology';

export type AtlasDiseaseId = 'membranous' | 'lupus' | 'iga';

export type MicroscopyTechnique =
  | 'Light Microscopy'
  | 'Immunofluorescence'
  | 'Electron Microscopy';

export interface AtlasLearningPoint {
  id: string;
  subtopic: string;
  front: string;
  conciseAnswer: string;
  detailedExplanation: string;
  guidelineAnchor: string;
}

export interface PathologyAnnotation {
  id: string;
  label: string;
  region: string;
  description: string;
}

export interface VerifiedPathologyImage {
  id: string;
  diseaseId: AtlasDiseaseId;
  technique: MicroscopyTechnique;
  imageUrl: string | null;
  verifiedProvenance: boolean;
  caption: string;
  stainingMethod: string;
  diseaseAssociation: string;
  sourceAttribution: string | null;
  licenseInfo: string | null;
  annotations: PathologyAnnotation[];
  keyMorphologicalFindings: string[];
}

export interface AtlasDiseaseSection {
  heading: string;
  summary: string;
  bullets: string[];
}

export interface AtlasDiseaseEntry {
  id: AtlasDiseaseId;
  title: string;
  subtitle: string;
  qbankTopic: ESENephTopic;
  classificationSystem: string;
  stageVariabilityNote: string;
  verificationNote: string;
  guidelineIds: string[];
  specimenPlates: VerifiedPathologyImage[];
  sections: {
    lightMicroscopy: AtlasDiseaseSection;
    immunofluorescence: AtlasDiseaseSection;
    electronMicroscopy: AtlasDiseaseSection;
    keyDiagnosticFeatures: string[];
    differentialDiagnoses: {
      entity: string;
      distinguishingFeatures: string;
    }[];
    clinicopathologicalCorrelation: {
      summary: string;
      bullets: string[];
    };
  };
  flashcardLearningPoints: AtlasLearningPoint[];
}

export interface AtlasSideBySideComparison {
  id: string;
  title: string;
  subtitle: string;
  leftLabel: string;
  rightLabel: string;
  leftPlateId: string | null;
  rightPlateId: string | null;
  rows: {
    domain: string;
    leftFinding: string;
    rightFinding: string;
  }[];
  clinicalTakeaway: string;
}

export interface IdentifyPathologyCase {
  id: string;
  title: string;
  difficulty: 'Intermediate' | 'Advanced' | 'Expert / Consultant';
  technique: MicroscopyTechnique;
  linkedPlateId: string;
  clinicalStem: string;
  histopathologyDescription: string;
  questions: {
    morphologicalFindingPrompt: string;
    mostLikelyDiagnosisPrompt: string;
    additionalWorkupPrompt: string;
  };
  reviewedAnswer: {
    reviewStatus: string;
    guidelineReference: string;
    keyMorphologicalFinding: string;
    mostLikelyDiagnosis: string;
    additionalStainingOrInvestigation: string;
    pathophysiologyAndPearl: string;
    caveat: string;
  };
}

export const ATLAS_DISEASES: AtlasDiseaseEntry[] = [
  {
    id: 'membranous',
    title: 'Membranous Nephropathy',
    subtitle: 'Subepithelial immune complexes, GBM spikes/pinholes, and PLA2R/THSD7A antigen profiling',
    qbankTopic: 'Membranous nephropathy',
    classificationSystem: 'Ehrenreich–Churg EM Staging (I–IV) + Antigen Classification (PLA2R / THSD7A / NELL-1)',
    stageVariabilityNote:
      'Stage I membranous nephropathy can appear completely normal on light microscopy, mimicking minimal change disease until IF/EM reveal fine granular IgG and early subepithelial deposits.',
    verificationNote:
      'Curated renal pathology teaching text aligned with KDIGO 2021 Glomerular Diseases Guideline; micrograph slots hold verified-provenance gating.',
    guidelineIds: ['kdigo_gd_2021'],
    specimenPlates: [
      {
        id: 'plate_mn_lm',
        diseaseId: 'membranous',
        technique: 'Light Microscopy',
        imageUrl: null,
        verifiedProvenance: false,
        caption: 'Glomerular capillary loops showing uniform GBM thickening and silver-positive subepithelial spikes.',
        stainingMethod: 'Jones Methenamine Silver (JMS) & PAS',
        diseaseAssociation: 'Primary (PLA2R-associated) or Secondary Membranous Nephropathy',
        sourceAttribution: null,
        licenseInfo: null,
        annotations: [
          {
            id: 'ann_mn_lm_1',
            label: 'GBM Spikes',
            region: 'Subepithelial capillary wall',
            description: 'Argynophilic projections of newly formed basement membrane matrix extending between unstained immune deposits.',
          },
          {
            id: 'ann_mn_lm_2',
            label: 'Capillary Loop Pinholes',
            region: 'Tangential GBM cut',
            description: 'Moth-eaten lucencies representing immune complexes surrounded by silver-positive GBM matrix.',
          },
        ],
        keyMorphologicalFindings: [
          'Diffuse, global, uniform thickening of glomerular basement membranes without endocapillary hypercellularity.',
          'Jones methenamine silver reveals subepithelial spikes (Stage II) and tangential pinholes.',
          'Absence of mesangial proliferation or crescents favours primary MN over secondary/lupus Class V.',
        ],
      },
      {
        id: 'plate_mn_if',
        diseaseId: 'membranous',
        technique: 'Immunofluorescence',
        imageUrl: null,
        verifiedProvenance: false,
        caption: 'Diffuse global finely granular capillary-loop IgG (IgG4-predominant) and C3 deposition.',
        stainingMethod: 'Direct Immunofluorescence (IgG, IgG1–4, C3, PLA2R)',
        diseaseAssociation: 'PLA2R-Positive Primary Membranous Nephropathy',
        sourceAttribution: null,
        licenseInfo: null,
        annotations: [
          {
            id: 'ann_mn_if_1',
            label: 'Granular Capillary-Loop IgG',
            region: 'Glomerular capillary periphery',
            description: 'Diffuse finely granular ("beaded") peripheral capillary loop staining, distinct from linear anti-GBM staining.',
          },
          {
            id: 'ann_mn_if_2',
            label: 'Tissue PLA2R Colocalisation',
            region: 'Subepithelial immune deposits',
            description: 'Co-staining of PLA2R antigen with IgG4 supports primary MN even if serum anti-PLA2R is temporarily negative.',
          },
        ],
        keyMorphologicalFindings: [
          'Diffuse granular capillary-loop IgG (typically 3+) and C3 staining.',
          'IgG4 predominance strongly supports primary PLA2R-associated MN; IgG1/IgG2/IgG3 with C1q suggests secondary or Class V lupus.',
          'Negative IgA, IgM, and C1q distinguishes primary MN from full-house membranous lupus nephritis.',
        ],
      },
      {
        id: 'plate_mn_em',
        diseaseId: 'membranous',
        technique: 'Electron Microscopy',
        imageUrl: null,
        verifiedProvenance: false,
        caption: 'Subepithelial electron-dense deposits with intervening GBM matrix projections and diffuse podocyte foot-process effacement.',
        stainingMethod: 'Transmission Electron Microscopy (Uranyl Acetate / Lead Citrate)',
        diseaseAssociation: 'Ehrenreich–Churg Stage II–III Membranous Nephropathy',
        sourceAttribution: null,
        licenseInfo: null,
        annotations: [
          {
            id: 'ann_mn_em_1',
            label: 'Subepithelial Electron-Dense Deposits',
            region: 'Outer aspect of GBM beneath podocyte foot processes',
            description: 'Discrete immune-complex deposits seated on the epithelial side of the lamina densa.',
          },
          {
            id: 'ann_mn_em_2',
            label: 'Diffuse Foot-Process Effacement',
            region: 'Visceral epithelial cell (podocyte)',
            description: 'Extensive loss of interdigitating slit diaphragms accounting for heavy nephrotic proteinuria.',
          },
        ],
        keyMorphologicalFindings: [
          'Stage I: small subepithelial deposits without GBM reaction; Stage II: intervening GBM spikes.',
          'Stage III: deposits incorporated within thickened GBM; Stage IV: lucent resorbed deposits.',
          'Absence of subendothelial deposits, mesangial deposits, or tubuloreticular inclusions favours primary MN.',
        ],
      },
    ],
    sections: {
      lightMicroscopy: {
        heading: 'A. Light Microscopy',
        summary:
          'Characterised by uniform, rigid glomerular capillary wall thickening without significant endocapillary hypercellularity or necrosis.',
        bullets: [
          'Stage I may look indistinguishable from normal glomeruli / minimal change disease on H&E and PAS.',
          'Jones methenamine silver highlights subepithelial "spikes" and tangential "pinholes" in Stage II–III.',
          'Masson trichrome reveals small subepithelial fuchsinophilic (red) deposits along the outer capillary loop.',
        ],
      },
      immunofluorescence: {
        heading: 'B. Immunofluorescence',
        summary:
          'Diffuse, global, finely granular peripheral capillary-loop IgG and C3 deposition; IgG subclass and antigen staining refine aetiology.',
        bullets: [
          'Primary MN typically exhibits IgG4 dominance and positive glomerular PLA2R (70–80%) or THSD7A (2–5%) staining.',
          'NELL-1 positivity warrants age-appropriate malignancy and lipoic acid/mercury exposure screening.',
          'C1q, IgA, and IgM co-deposition ("full-house") strongly points toward Class V lupus nephritis.',
        ],
      },
      electronMicroscopy: {
        heading: 'C. Electron Microscopy',
        summary:
          'Confirms strictly subepithelial electron-dense deposits with Ehrenreich–Churg evolutionary staging and diffuse podocyte effacement.',
        bullets: [
          'Subendothelial or mesangial deposits plus endothelial tubuloreticular inclusions point to secondary / lupus MN.',
          'Ehrenreich–Churg stage reflects chronicity of deposit incorporation rather than independent treatment mandate.',
        ],
      },
      keyDiagnosticFeatures: [
        'Diffuse granular capillary-loop IgG + C3 on IF with subepithelial electron-dense deposits on EM.',
        'Jones silver spikes and pinholes without endocapillary hypercellularity.',
        'IgG4 predominance and PLA2R tissue positivity confirm primary MN.',
      ],
      differentialDiagnoses: [
        {
          entity: 'Class V Membranous Lupus Nephritis',
          distinguishingFeatures:
            'Full-house IF (IgG, IgA, IgM, C3, C1q), mesangial/subendothelial deposits, and endothelial tubuloreticular inclusions.',
        },
        {
          entity: 'Minimal Change Disease (vs Stage I MN)',
          distinguishingFeatures:
            'MCD has negative IF and no electron-dense deposits on EM despite normal LM and diffuse foot-process effacement.',
        },
        {
          entity: 'Diabetic Nephropathy',
          distinguishingFeatures:
            'Uniform GBM thickening on EM without discrete electron-dense deposits; linear non-specific IgG/albumin staining on IF.',
        },
      ],
      clinicopathologicalCorrelation: {
        summary:
          'KDIGO 2021 permits non-invasive diagnosis in anti-PLA2R-positive patients with normal eGFR and no atypical features, reserving biopsy for declining eGFR, seronegativity, or suspected secondary causes.',
        bullets: [
          'Immunological remission (falling anti-PLA2R titre) precedes clinical proteinuria remission by 3–6 months.',
          'Severe hypoalbuminaemia (<25 g/L) confers high renal vein thrombosis and VTE risk requiring anticoagulation assessment.',
        ],
      },
    },
    flashcardLearningPoints: [
      {
        id: 'atlas_fc_mn_1',
        subtopic: 'Primary vs Secondary MN Pathology',
        front: 'Which biopsy features distinguish Class V membranous lupus nephritis from primary PLA2R-associated membranous nephropathy?',
        conciseAnswer:
          'Full-house IF (IgG, IgA, IgM, C3, C1q), IgG1–3 predominance, mesangial/subendothelial deposits, and endothelial tubuloreticular inclusions.',
        detailedExplanation:
          'Primary MN typically shows capillary-loop IgG4 and C3 with PLA2R positivity and strictly subepithelial deposits. Lupus Class V exhibits full-house IF including C1q, extra-subepithelial deposits, and tubuloreticular inclusions.',
        guidelineAnchor: 'KDIGO 2021 Glomerular Diseases Guideline',
      },
      {
        id: 'atlas_fc_mn_2',
        subtopic: 'Stage I MN vs Minimal Change Disease',
        front: 'Why can Stage I membranous nephropathy be mistaken for minimal change disease on light microscopy?',
        conciseAnswer:
          'Stage I MN lacks silver-positive GBM spikes on light microscopy; IF (granular IgG) and EM (early subepithelial deposits) are required to distinguish them.',
        detailedExplanation:
          'In Ehrenreich–Churg Stage I MN, small subepithelial complexes have not yet elicited new GBM matrix projections, so LM appears normal. Direct IF and EM immediately separate Stage I MN from MCD.',
        guidelineAnchor: 'KDIGO 2021 Glomerular Diseases Guideline',
      },
    ],
  },
  {
    id: 'lupus',
    title: 'Lupus Nephritis',
    subtitle: 'ISN/RPS Classes I–VI, NIH Activity & Chronicity indices, wire loops, and full-house IF',
    qbankTopic: 'Lupus nephritis',
    classificationSystem: '2018 Revised ISN/RPS Classification + Modified NIH Activity (0–24) & Chronicity (0–12) Indices',
    stageVariabilityNote:
      'Lupus nephritis frequently transitions between classes (e.g., Class III/IV with superimposed Class V) and biopsy class can differ from clinical severity, making repeat biopsy essential for unexplained flares.',
    verificationNote:
      'Curated renal pathology teaching text aligned with KDIGO 2024 Lupus Nephritis Guideline and 2018 ISN/RPS revision.',
    guidelineIds: ['kdigo_ln_2024'],
    specimenPlates: [
      {
        id: 'plate_ln_lm',
        diseaseId: 'lupus',
        technique: 'Light Microscopy',
        imageUrl: null,
        verifiedProvenance: false,
        caption: 'Diffuse proliferative Class IV lupus nephritis showing endocapillary hypercellularity, wire-loop lesions, and cellular crescents.',
        stainingMethod: 'H&E, PAS, and Masson Trichrome',
        diseaseAssociation: 'ISN/RPS Class IV Active Lupus Nephritis',
        sourceAttribution: null,
        licenseInfo: null,
        annotations: [
          {
            id: 'ann_ln_lm_1',
            label: 'Wire-Loop Lesions',
            region: 'Thickened rigid capillary loops',
            description: 'Massive subendothelial immune-complex deposits imparting a rigid eosinophilic contour to capillary walls.',
          },
          {
            id: 'ann_ln_lm_2',
            label: 'Cellular Crescent & Fibrinoid Necrosis',
            region: 'Bowman space',
            description: 'Extracapillary proliferation weighted 2× in the modified NIH Activity Index (max 6 points each).',
          },
        ],
        keyMorphologicalFindings: [
          'Endocapillary hypercellularity affecting ≥50% of glomeruli defines Class IV (<50% defines Class III).',
          'Subendothelial wire loops and intraluminal hyaline thrombi indicate high immunological activity.',
          'Modified NIH Activity (0–24) and Chronicity (0–12) scores replace the older A, A/C, and C suffixes.',
        ],
      },
      {
        id: 'plate_ln_if',
        diseaseId: 'lupus',
        technique: 'Immunofluorescence',
        imageUrl: null,
        verifiedProvenance: false,
        caption: 'Intense "full-house" glomerular capillary-loop and mesangial staining for IgG, IgA, IgM, C3, and C1q.',
        stainingMethod: 'Direct Immunofluorescence (IgG, IgA, IgM, C3, C1q, κ, λ)',
        diseaseAssociation: 'Lupus Nephritis (All Immune-Complex Classes)',
        sourceAttribution: null,
        licenseInfo: null,
        annotations: [
          {
            id: 'ann_ln_if_1',
            label: 'Full-House Immunoreactants',
            region: 'Mesangium and capillary walls',
            description: 'Co-deposition of IgG (dominant), IgA, IgM, C3, and strong C1q reflecting classical complement pathway activation.',
          },
          {
            id: 'ann_ln_if_2',
            label: 'Tubular Basement Membrane Deposits',
            region: 'Tubulointerstitium',
            description: 'Extraglomerular immune deposits along TBMs and peritubular capillaries further support SLE.',
          },
        ],
        keyMorphologicalFindings: [
          'Full-house positivity (IgG + IgA + IgM + C3 + C1q) with IgG predominance is the hallmark IF signature.',
          'Extraglomerular TBM and vascular wall staining reinforces systemic lupus aetiology.',
          'Tissue ANA nuclear staining may also be observed on direct IgG IF.',
        ],
      },
      {
        id: 'plate_ln_em',
        diseaseId: 'lupus',
        technique: 'Electron Microscopy',
        imageUrl: null,
        verifiedProvenance: false,
        caption: 'Large subendothelial and mesangial electron-dense deposits with endothelial tubuloreticular inclusions.',
        stainingMethod: 'Transmission Electron Microscopy',
        diseaseAssociation: 'Proliferative Lupus Nephritis (Class III/IV ± V)',
        sourceAttribution: null,
        licenseInfo: null,
        annotations: [
          {
            id: 'ann_ln_em_1',
            label: 'Subendothelial Deposits',
            region: 'Inner aspect of GBM',
            description: 'Large confluent subendothelial deposits correlating with light microscopic wire-loop lesions.',
          },
          {
            id: 'ann_ln_em_2',
            label: 'Tubuloreticular Inclusions (TRIs)',
            region: 'Glomerular endothelial cytoplasm',
            description: 'Interferon-alpha footprints within endothelial ER cisternae; classic in SLE and HIVAN.',
          },
        ],
        keyMorphologicalFindings: [
          'Deposits across multiple compartments (mesangial, subendothelial, and subepithelial) strongly favour SLE.',
          'Endothelial tubuloreticular inclusions ("interferon footprints") support active lupus.',
          'Occasional fingerprint substructure may be seen in organised lupus deposits.',
        ],
      },
    ],
    sections: {
      lightMicroscopy: {
        heading: 'A. Light Microscopy',
        summary:
          'Spans minimal mesangial (Class I), mesangial proliferative (Class II), focal (<50%, Class III) and diffuse (≥50%, Class IV) proliferative, membranous (Class V), and advanced sclerosing (Class VI).',
        bullets: [
          'Wire-loop capillaries and hyaline thrombi mark severe subendothelial immune-complex deposition.',
          '2018 ISN/RPS revision reports NIH Activity (0–24) and Chronicity (0–12) indices rather than S/G subdivisions.',
          'Fibrinoid necrosis and cellular/fibrocellular crescents carry double weighting in the NIH Activity Index.',
        ],
      },
      immunofluorescence: {
        heading: 'B. Immunofluorescence',
        summary:
          'Classic "full-house" pattern (IgG, IgA, IgM, C3, C1q) in mesangial and capillary-loop compartments.',
        bullets: [
          'Strong C1q positivity distinguishes lupus nephritis from IgA nephropathy and post-infectious GN.',
          'Extraglomerular TBM deposits are common in active proliferative LN.',
        ],
      },
      electronMicroscopy: {
        heading: 'C. Electron Microscopy',
        summary:
          'Multi-compartment electron-dense deposits (mesangial, subendothelial, and/or subepithelial) plus endothelial tubuloreticular inclusions.',
        bullets: [
          'TRIs reflect high type I interferon signalling (seen in SLE, HIVAN, and exogenous interferon).',
          'Podocyte foot-process effacement without significant immune deposits defines lupus podocytopathy.',
        ],
      },
      keyDiagnosticFeatures: [
        'Full-house IF (IgG, IgA, IgM, C3, C1q) with IgG predominance.',
        'Subendothelial wire loops and endocapillary proliferation in Class III/IV.',
        'Endothelial tubuloreticular inclusions and multi-compartment deposits on EM.',
      ],
      differentialDiagnoses: [
        {
          entity: 'Infection-Related / Endocarditis-Associated GN',
          distinguishingFeatures:
            'Can mimic full-house IF ("pseudo-lupus"); subepithelial humps, C3 predominance, and positive blood cultures/clinical infection differentiate it.',
        },
        {
          entity: 'Cryoglobulinaemic Glomerulonephritis',
          distinguishingFeatures:
            'Intraluminal PAS-positive pseudothrombi with IgM/IgG kappa restriction and microtubular substructures on EM.',
        },
      ],
      clinicopathologicalCorrelation: {
        summary:
          'KDIGO 2024 bases induction immunosuppression on biopsy class and NIH Activity vs Chronicity balance, prioritising reduced-dose glucocorticoids plus MPA and early belimumab or voclosporin.',
        bullets: [
          'High chronicity index with >90% globally sclerosed glomeruli (Class VI) directs conservative CKD care rather than toxic immunosuppression.',
          'Persistent proteinuria after induction may reflect active disease, chronic scarring, or lupus podocytopathy—often requiring repeat biopsy.',
        ],
      },
    },
    flashcardLearningPoints: [
      {
        id: 'atlas_fc_ln_1',
        subtopic: 'ISN/RPS Activity Index Weighting',
        front: 'Which two histological lesions are double-weighted (scored 0–6 each) in the modified NIH Lupus Nephritis Activity Index?',
        conciseAnswer:
          'Cellular/fibrocellular crescents and fibrinoid necrosis (each scored 0–3 then multiplied by 2).',
        detailedExplanation:
          'The 2018 ISN/RPS modified NIH Activity Index (max 24) includes endocapillary hypercellularity, neutrophils/karyorrhexis, fibrinoid necrosis (×2), hyaline deposits, cellular/fibrocellular crescents (×2), and interstitial inflammation.',
        guidelineAnchor: 'KDIGO 2024 Lupus Nephritis Guideline',
      },
    ],
  },
  {
    id: 'iga',
    title: 'IgA Nephropathy',
    subtitle: 'Mesangial IgA-dominant deposits, Oxford MEST-C prognostic scoring, and paramesangial EM densities',
    qbankTopic: 'IgA nephropathy',
    classificationSystem: 'Oxford MEST-C Classification (M, E, S, T, C)',
    stageVariabilityNote:
      'Light microscopy in IgA nephropathy ranges from near-normal glomeruli to focal segmental sclerosis or fulminant crescentic RPGN; diagnosis strictly requires immunofluorescence demonstrating dominant or codominant IgA.',
    verificationNote:
      'Curated renal pathology teaching text aligned with KDIGO 2025 IgAN/IgAV Guideline and Oxford MEST-C working group criteria.',
    guidelineIds: ['kdigo_igan_2025', 'kdigo_gd_2021'],
    specimenPlates: [
      {
        id: 'plate_iga_lm',
        diseaseId: 'iga',
        technique: 'Light Microscopy',
        imageUrl: null,
        verifiedProvenance: false,
        caption: 'Mesangial hypercellularity (>4 mesangial cells/mesangial area) with segmental sclerosis and tubular atrophy.',
        stainingMethod: 'PAS & Jones Methenamine Silver',
        diseaseAssociation: 'IgA Nephropathy (Oxford MEST-C Scoring)',
        sourceAttribution: null,
        licenseInfo: null,
        annotations: [
          {
            id: 'ann_iga_lm_1',
            label: 'Mesangial Hypercellularity (M1)',
            region: 'Glomerular mesangial stalk',
            description: 'Score >0.5 of glomeruli exhibiting ≥4 mesangial cells per mesangial area away from the vascular pole.',
          },
          {
            id: 'ann_iga_lm_2',
            label: 'Interstitial Fibrosis / Tubular Atrophy (T1/T2)',
            region: 'Tubulointerstitium',
            description: 'T1 (26–50%) and T2 (>50%) are the strongest histological predictors of kidney failure progression.',
          },
        ],
        keyMorphologicalFindings: [
          'M1: mesangial hypercellularity score >0.5; E1: any endocapillary hypercellularity.',
          'S1: any segmental glomerulosclerosis or adhesion; T1/T2: 26–50% or >50% cortical IFTA.',
          'C1: cellular/fibrocellular crescents in <25% of glomeruli; C2: crescents in ≥25% of glomeruli.',
        ],
      },
      {
        id: 'plate_iga_if',
        diseaseId: 'iga',
        technique: 'Immunofluorescence',
        imageUrl: null,
        verifiedProvenance: false,
        caption: 'Dominant or codominant granular mesangial IgA staining with accompanying C3 and lambda light-chain bias.',
        stainingMethod: 'Direct Immunofluorescence (IgA, IgG, IgM, C3, C1q, κ, λ)',
        diseaseAssociation: 'Primary IgA Nephropathy / IgA Vasculitis',
        sourceAttribution: null,
        licenseInfo: null,
        annotations: [
          {
            id: 'ann_iga_if_1',
            label: 'Mesangial IgA Dominance',
            region: 'Glomerular mesangium',
            description: 'Granular mesangial IgA staining equal to or exceeding all other immunoglobulins is mandatory for diagnosis.',
          },
          {
            id: 'ann_iga_if_2',
            label: 'Lambda Light-Chain Predominance',
            region: 'Mesangial deposits',
            description: 'Polyclonal IgA with characteristic λ > κ staining helps differentiate primary IgAN from monoclonal IgA-κ PGNMID.',
          },
        ],
        keyMorphologicalFindings: [
          'Dominant or codominant mesangial IgA (often 2–3+) with C3 (>90% of cases).',
          'Absence or only trace C1q differentiates IgAN from lupus nephritis.',
          'Peripheral capillary-loop IgA extension correlates with more severe proliferative injury.',
        ],
      },
      {
        id: 'plate_iga_em',
        diseaseId: 'iga',
        technique: 'Electron Microscopy',
        imageUrl: null,
        verifiedProvenance: false,
        caption: 'Discrete mesangial and paramesangial electron-dense immune deposits beneath the paramesangial reflection of the GBM.',
        stainingMethod: 'Transmission Electron Microscopy',
        diseaseAssociation: 'IgA Nephropathy',
        sourceAttribution: null,
        licenseInfo: null,
        annotations: [
          {
            id: 'ann_iga_em_1',
            label: 'Paramesangial Deposits',
            region: 'Mesangial-GBM reflection angle',
            description: 'Classic ultrastructural locus of polymeric galactose-deficient IgA1 immune complexes.',
          },
        ],
        keyMorphologicalFindings: [
          'Electron-dense deposits predominantly in mesangial and paramesangial regions.',
          'Absence of large subepithelial "humps" distinguishes primary IgAN from IgA-dominant staphylococcal IRGN.',
          'Variable focal GBM thinning may coexist; widespread uniform thinning warrants COL4A3/4/5 consideration.',
        ],
      },
    ],
    sections: {
      lightMicroscopy: {
        heading: 'A. Light Microscopy',
        summary:
          'Requires systematic Oxford MEST-C scoring (minimum 8 glomeruli) alongside exclusion of secondary causes such as cirrhosis or IgA-dominant infection.',
        bullets: [
          'T score (tubular atrophy/interstitial fibrosis) is the most robust single histological predictor of progression.',
          'E1 and C1/C2 lesions reflect active glomerular inflammation but do NOT automatically dictate immunosuppression outside clinical risk.',
        ],
      },
      immunofluorescence: {
        heading: 'B. Immunofluorescence',
        summary:
          'Diagnostic gold standard: dominant or codominant granular mesangial IgA with C3 and absent/trace C1q.',
        bullets: [
          'IgA vasculitis (Henoch–Schönlein purpura) is histologically indistinguishable from IgAN on biopsy.',
          'IgA-dominant infection-related GN (often Staphylococcus in older diabetic adults) shows exudative neutrophils, strong C3 ≥ IgA, and EM subepithelial humps.',
        ],
      },
      electronMicroscopy: {
        heading: 'C. Electron Microscopy',
        summary:
          'Demonstrates mesangial and paramesangial electron-dense deposits while excluding subepithelial humps or thin basement membrane / Alport collagen defects.',
        bullets: [
          'Subendothelial deposits may appear in severe E1/C2 proliferative cases.',
        ],
      },
      keyDiagnosticFeatures: [
        'Dominant or codominant mesangial IgA on IF with C3 and absent/minimal C1q.',
        'Oxford MEST-C classification integrated into the International IgAN Prediction Tool.',
        'Mesangial and paramesangial electron-dense deposits on EM without subepithelial humps.',
      ],
      differentialDiagnoses: [
        {
          entity: 'IgA-Dominant Infection-Related GN (Staphylococcal)',
          distinguishingFeatures:
            'Older/diabetic host, acute exudative neutrophilic infiltrate, C3 ≥ IgA, low serum C3, and subepithelial humps on EM; immunosuppression is harmful.',
        },
        {
          entity: 'Lupus Nephritis (Class II/III)',
          distinguishingFeatures:
            'Full-house IF with strong C1q and IgG dominance plus endothelial tubuloreticular inclusions.',
        },
      ],
      clinicopathologicalCorrelation: {
        summary:
          'KDIGO 2025 emphasises that MEST-C informs prognosis via the International IgAN Prediction Tool but should not be used in isolation to start systemic steroids; simultaneous nephron-protective and IgA-directed therapy targets proteinuria <0.5 g/day.',
        bullets: [
          'Only rapidly progressive crescentic IgAN (>50% crescents with rapid eGFR loss) mirrors AAV cyclophosphamide/glucocorticoid urgency.',
        ],
      },
    },
    flashcardLearningPoints: [
      {
        id: 'atlas_fc_iga_1',
        subtopic: 'Oxford MEST-C & IgA-Dominant IRGN',
        front: 'What biopsy features distinguish IgA-dominant staphylococcal infection-related GN from primary IgA nephropathy?',
        conciseAnswer:
          'Exudative endocapillary neutrophils, C3 staining equal to or stronger than IgA, hypocomplementaemia (low C3), and subepithelial humps on EM.',
        detailedExplanation:
          'Recognising IgA-dominant IRGN prevents catastrophic immunosuppression in an infected (often older diabetic) patient. Treatment is eradication of the underlying staphylococcal infection.',
        guidelineAnchor: 'KDIGO 2025 IgAN/IgAV Guideline',
      },
    ],
  },
];

export const ATLAS_SIDE_BY_SIDE_COMPARISONS: AtlasSideBySideComparison[] = [
  {
    id: 'cmp_mn_vs_ln5',
    title: 'Primary Membranous Nephropathy vs Class V Lupus Nephritis',
    subtitle: 'Distinguishing PLA2R-positive primary MN from secondary membranous lupus on IF and EM',
    leftLabel: 'Primary Membranous Nephropathy',
    rightLabel: 'Class V Membranous Lupus Nephritis',
    leftPlateId: 'plate_mn_if',
    rightPlateId: 'plate_ln_if',
    rows: [
      {
        domain: 'Light Microscopy',
        leftFinding: 'Uniform GBM thickening, silver spikes/pinholes, no mesangial or endocapillary proliferation.',
        rightFinding: 'GBM thickening with spikes, frequently accompanied by mesangial expansion or overlapping Class III/IV proliferation.',
      },
      {
        domain: 'Immunofluorescence',
        leftFinding: 'Granular capillary-loop IgG (IgG4-predominant) + C3; negative IgA, IgM, and C1q; PLA2R positive.',
        rightFinding: 'Full-house IF (IgG, IgA, IgM, C3, strong C1q); IgG1–3 predominance; tissue PLA2R negative; TBM deposits common.',
      },
      {
        domain: 'Electron Microscopy',
        leftFinding: 'Strictly subepithelial deposits; no mesangial/subendothelial deposits; no tubuloreticular inclusions.',
        rightFinding: 'Subepithelial plus mesangial and/or subendothelial deposits; endothelial tubuloreticular inclusions present.',
      },
    ],
    clinicalTakeaway:
      'Strong C1q staining, extraglomerular TBM deposits, mesangial/subendothelial deposits, and tubuloreticular inclusions point decisively to Class V lupus nephritis rather than primary MN.',
  },
  {
    id: 'cmp_iga_vs_irgn',
    title: 'Primary IgA Nephropathy vs IgA-Dominant Infection-Related GN',
    subtitle: 'Avoiding fatal immunosuppression in staphylococcal IgA-dominant IRGN',
    leftLabel: 'Primary IgA Nephropathy',
    rightLabel: 'IgA-Dominant IRGN (Staphylococcal)',
    leftPlateId: 'plate_iga_if',
    rightPlateId: 'plate_iga_em',
    rows: [
      {
        domain: 'Clinical Context',
        leftFinding: 'Younger adults, synpharyngitic visible haematuria or persistent microscopic haematuria/proteinuria; normal serum C3.',
        rightFinding: 'Older or diabetic patients with active/recent Staphylococcus infection (cellulitis, osteomyelitis, endocarditis); often low serum C3.',
      },
      {
        domain: 'Light Microscopy',
        leftFinding: 'Mesangial hypercellularity (M1), segmental sclerosis (S1); neutrophils usually sparse.',
        rightFinding: 'Diffuse exudative endocapillary proliferation with prominent neutrophils.',
      },
      {
        domain: 'IF & Electron Microscopy',
        leftFinding: 'Mesangial IgA ≥ C3, λ > κ bias; paramesangial deposits without subepithelial humps.',
        rightFinding: 'Strong C3 ≥ IgA ("starry sky" or garland pattern), κ ≥ λ; large subepithelial humps on EM.',
      },
    ],
    clinicalTakeaway:
      'Subepithelial humps + exudative neutrophils + hypocomplementaemia in an older diabetic patient with IgA-dominant IF indicate staphylococcal IRGN requiring antibiotics, not steroids.',
  },
  {
    id: 'cmp_ln_vs_iga',
    title: 'Class IV Proliferative Lupus Nephritis vs Crescentic IgA Nephropathy',
    subtitle: 'Differentiating active immune-complex RPGN syndromes on biopsy',
    leftLabel: 'Class IV Lupus Nephritis',
    rightLabel: 'Crescentic IgA Nephropathy (C2)',
    leftPlateId: 'plate_ln_lm',
    rightPlateId: 'plate_iga_lm',
    rows: [
      {
        domain: 'Light Microscopy',
        leftFinding: 'Wire-loop capillaries, hyaline thrombi, karyorrhexis, cellular crescents, fibrinoid necrosis.',
        rightFinding: 'Mesangial/endocapillary proliferation with cellular crescents (≥25% = C2) without wire loops.',
      },
      {
        domain: 'Immunofluorescence',
        leftFinding: 'Full-house (IgG > IgA/IgM, strong C1q + C3) in capillary walls and mesangium.',
        rightFinding: 'Dominant/codominant mesangial IgA + C3 with absent/trace C1q.',
      },
      {
        domain: 'Electron Microscopy',
        leftFinding: 'Massive subendothelial deposits and endothelial tubuloreticular inclusions.',
        rightFinding: 'Mesangial and paramesangial deposits without endothelial TRIs.',
      },
    ],
    clinicalTakeaway:
      'Both can present as acute nephritic RPGN, but full-house C1q-rich IF and endothelial TRIs separate Class IV lupus nephritis from crescentic IgAN.',
  },
];

export const IDENTIFY_PATHOLOGY_CASES: IdentifyPathologyCase[] = [
  {
    id: 'identify_mn_stage2',
    title: 'Challenge 1: Nephrotic Syndrome & Silver-Positive Capillary Wall Projections',
    difficulty: 'Intermediate',
    technique: 'Light Microscopy',
    linkedPlateId: 'plate_mn_lm',
    clinicalStem:
      'A 56-year-old man presents with progressive ankle oedema, serum albumin 23 g/L, uPCR 640 mg/mmol, normal C3/C4, and serum creatinine 94 µmol/L.',
    histopathologyDescription:
      'Light microscopy shows 18 glomeruli with diffuse, uniform, rigid thickening of all glomerular capillary loops without mesangial or endocapillary hypercellularity. Jones methenamine silver reveals fine perpendicular spikes projecting outward from the GBM and pinhole lucencies on tangential cuts.',
    questions: {
      morphologicalFindingPrompt: '1. Identify the hallmark light-microscopic finding on Jones silver stain:',
      mostLikelyDiagnosisPrompt: '2. State the most likely diagnosis and Ehrenreich–Churg stage:',
      additionalWorkupPrompt: '3. Specify confirmatory IF/EM and serological investigations:',
    },
    reviewedAnswer: {
      reviewStatus: 'Medically Reviewed Teaching Key',
      guidelineReference: 'KDIGO 2021 Glomerular Diseases Guideline',
      keyMorphologicalFinding:
        'Uniform capillary-loop GBM thickening with argyrophilic subepithelial spikes and tangential pinholes without hypercellularity.',
      mostLikelyDiagnosis:
        'Membranous nephropathy (Ehrenreich–Churg Stage II based on mature intervening GBM spikes).',
      additionalStainingOrInvestigation:
        'Direct IF for granular IgG (IgG1–4 subclasses), C3, C1q, and tissue PLA2R/THSD7A/NELL-1 staining; EM for strictly subepithelial deposits; serum anti-PLA2R titre, HBV/HCV/HIV, ANA, and age-appropriate malignancy screening if PLA2R-negative.',
      pathophysiologyAndPearl:
        'In-situ binding of circulating IgG4 autoantibodies to podocyte PLA2R activates local complement and triggers podocyte foot-process effacement and GBM matrix spike remodelling.',
      caveat:
        'Stage I MN lacks silver spikes on LM; conversely, absence of spikes does not exclude early MN without IF and EM.',
    },
  },
  {
    id: 'identify_ln_class4',
    title: 'Challenge 2: Active Nephritic Sediment, Wire Loops & Full-House IF',
    difficulty: 'Advanced',
    technique: 'Immunofluorescence',
    linkedPlateId: 'plate_ln_if',
    clinicalStem:
      'A 27-year-old woman with malar rash and arthralgia develops serum creatinine 168 µmol/L, uPCR 420 mg/mmol, red cell casts, low C3/C4, and high anti-dsDNA.',
    histopathologyDescription:
      'Over 70% of glomeruli show global endocapillary hypercellularity, rigid eosinophilic wire-loop capillary thickening, and cellular crescents in 20% of glomeruli. Direct immunofluorescence demonstrates 3+ IgG, 2+ IgA, 2+ IgM, 3+ C3, and 3+ C1q in mesangial and capillary wall distributions.',
    questions: {
      morphologicalFindingPrompt: '1. Describe the key LM and IF signatures:',
      mostLikelyDiagnosisPrompt: '2. Assign the 2018 ISN/RPS class and key scoring indices:',
      additionalWorkupPrompt: '3. What EM findings and clinical therapies align with KDIGO 2024?',
    },
    reviewedAnswer: {
      reviewStatus: 'Medically Reviewed Teaching Key',
      guidelineReference: 'KDIGO 2024 Lupus Nephritis Guideline & 2018 ISN/RPS Revision',
      keyMorphologicalFinding:
        'Diffuse endocapillary hypercellularity (≥50% glomeruli), subendothelial wire loops, cellular crescents, and full-house IF (IgG, IgA, IgM, C3, C1q).',
      mostLikelyDiagnosis:
        'ISN/RPS Class IV Diffuse Lupus Nephritis reported with modified NIH Activity (0–24) and Chronicity (0–12) indices.',
      additionalStainingOrInvestigation:
        'EM confirms massive subendothelial/mesangial deposits and endothelial tubuloreticular inclusions. KDIGO 2024 recommends hydroxychloroquine plus reduced-dose glucocorticoids and MPA with early belimumab or voclosporin (if eGFR >45 mL/min/1.73m²).',
      pathophysiologyAndPearl:
        'Subendothelial immune complexes directly face the capillary lumen, recruiting neutrophils and activating classical complement (low C3/C4, strong C1q).',
      caveat:
        'Always verify whether superimposed subepithelial deposits exist (mixed Class IV + V) and evaluate chronicity before escalating immunosuppression.',
    },
  },
  {
    id: 'identify_iga_mestc',
    title: 'Challenge 3: Synpharyngitic Haematuria & Mesangial IgA Dominance',
    difficulty: 'Advanced',
    technique: 'Electron Microscopy',
    linkedPlateId: 'plate_iga_em',
    clinicalStem:
      'A 31-year-old man presents with persistent proteinuria (uPCR 145 mg/mmol), microscopic haematuria, eGFR 68 mL/min/1.73m², and normal C3/C4 two years after an episode of dark urine during tonsillitis.',
    histopathologyDescription:
      'Light microscopy shows mesangial hypercellularity in 70% of glomeruli, segmental sclerosis in 2 of 14 glomeruli, 30% cortical tubular atrophy/interstitial fibrosis, and no crescents. Direct IF shows 3+ mesangial IgA, 2+ C3, negative C1q. EM confirms electron-dense deposits confined to the mesangium and paramesangial reflection without subepithelial humps.',
    questions: {
      morphologicalFindingPrompt: '1. Derive the Oxford MEST-C score from the biopsy report:',
      mostLikelyDiagnosisPrompt: '2. State the diagnosis and strongest histological prognostic factor:',
      additionalWorkupPrompt: '3. Outline risk stratification and KDIGO 2025 therapeutic principles:',
    },
    reviewedAnswer: {
      reviewStatus: 'Medically Reviewed Teaching Key',
      guidelineReference: 'KDIGO 2025 IgAN/IgAV Guideline',
      keyMorphologicalFinding:
        'Oxford score M1 E0 S1 T1 C0 with dominant mesangial IgA + C3 (C1q-negative) and paramesangial EM deposits.',
      mostLikelyDiagnosis:
        'Primary IgA nephropathy; T1 (26–50% IFTA) is the strongest independent histological predictor of progression to kidney failure.',
      additionalStainingOrInvestigation:
        'Exclude secondary IgA deposition (cirrhosis, coeliac, IBD, HIV). Enter clinical + MEST-C variables into the International IgAN Prediction Tool; initiate simultaneous nephron-protective therapy (optimised RASi, SGLT2i or sparsentan) and consider targeted-release budesonide aiming for proteinuria <0.5 g/day.',
      pathophysiologyAndPearl:
        'Four-hit pathogenesis: galactose-deficient IgA1 (Gd-IgA1), anti-Gd-IgA1 autoantibodies, circulating immune complexes, and mesangial deposition activating alternative/lectin complement.',
      caveat:
        'MEST-C refines prognosis but is never a standalone trigger for systemic glucocorticoids without persistent high-risk proteinuria.',
    },
  },
];

export function findPlateById(plateId: string | null | undefined): VerifiedPathologyImage | null {
  if (!plateId) return null;
  for (const disease of ATLAS_DISEASES) {
    const found = disease.specimenPlates.find((p) => p.id === plateId);
    if (found) return found;
  }
  return null;
}

export function isVerifiedPathologyImageAvailable(
  plate: VerifiedPathologyImage | null | undefined
): boolean {
  return Boolean(
    plate &&
      plate.verifiedProvenance &&
      plate.imageUrl &&
      plate.imageUrl.trim().length > 0 &&
      plate.sourceAttribution &&
      plate.licenseInfo
  );
}
