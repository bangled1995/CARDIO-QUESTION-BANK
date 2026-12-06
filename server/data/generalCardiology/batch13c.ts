/**
 * Phase 7A General Cardiology Question Bank — Batch 13C (GC-0626 to GC-0638)
 * Categories: Advanced cardiac imaging (2), Interventional cardiology (2),
 * Preventive cardiology and dyslipidaemia (3), Hypertension (1),
 * Pulmonary hypertension (1), Adult congenital heart disease (2),
 * Pericardial diseases and myocarditis (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_13C: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0626',
    batchId: 'phase-7a-batch-13',
    title: 'CT-FFR and CAD-RADS 2.0 management of intermediate (50–69%) coronary stenosis on CCTA',
    category: 'Advanced cardiac imaging',
    subcategory: 'Coronary CT angiography and CAD-RADS 2.0',
    learningObjective: 'Apply CAD-RADS 2.0 classification for moderate (50–69%) non-left-main coronary stenosis (CAD-RADS 3): use CT-FFR or non-invasive functional stress imaging to adjudicate lesion-specific ischaemia before proceeding to invasive coronary angiography.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 80,
    patientDemographics: '61-year-old man evaluated for exertional chest tightness with CAD-RADS 3/P2 on coronary CT angiography.',
    medicalHistory: 'Hypertension, hyperlipidaemia; atypical exertional chest discomfort for 3 months; normal resting ECG and LVEF 62%.',
    clinicalExamination: 'BP 134/78 mmHg, HR 68 bpm, normal cardiovascular examination.',
    clinicalVignette:
      'A 61-year-old man with stable exertional chest tightness undergoes coronary CT angiography (CCTA), which reveals a single 55% proximal LAD calcified/non-calcified plaque (CAD-RADS 3/P2, no high-risk plaque features) and normal left main, LCx, and RCA. He is started on high-intensity statin, aspirin, and beta-blocker therapy. Under the 2022 SCCT/ACC/AHA CAD-RADS 2.0 expert consensus, what is the most appropriate next diagnostic step to determine whether this intermediate stenosis is functionally significant?',
    investigations: [
      { label: 'CCTA Report', value: 'Proximal LAD 55% stenosis (CAD-RADS 3 / P2); LM, LCx, RCA <25% stenosis', abnormal: true },
      { label: 'Resting Echo', value: 'LVEF 62%, no regional wall motion abnormality', abnormal: false },
    ],
    options: [
      'Perform functional assessment with CT-FFR (if available) or non-invasive stress imaging (stress CMR, stress echo, PET/SPECT) to evaluate lesion-specific ischaemia rather than proceeding straight to routine invasive angiography',
      'Proceed immediately to ad hoc PCI of the proximal LAD without functional testing because any stenosis ≥50% on CCTA mandates stenting',
      'Repeat coronary CT angiography in 3 months to monitor plaque regression',
      'Order a coronary artery calcium (CAC) score to reclassify the LAD lesion',
      'Stop statin therapy because CAD-RADS 3 represents non-obstructive disease',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'CAD-RADS 3 denotes a moderate (50–69%) non-left-main coronary stenosis. Because anatomical stenosis severity on CCTA in the 50–69% range frequently overestimates physiological significance, CAD-RADS 2.0 (2022) and the 2021 AHA/ACC Chest Pain Guidelines recommend functional assessment—either CT-derived fractional flow reserve (CT-FFR; ischaemic if ≤0.80) or non-invasive functional stress imaging—alongside optimal preventive and anti-anginal medical therapy before considering invasive angiography.',
    incorrectOptionExplanations: {
      '1': 'Anatomical 55% stenosis on CCTA often has normal FFR (>0.80); proceeding directly to PCI without documenting ischaemia or refractory angina violates guideline-directed management.',
      '2': 'Short-interval repeat CCTA exposes the patient to unnecessary radiation and contrast without answering whether the lesion causes ischaemia.',
      '3': 'Once contrast CCTA has directly visualized luminal stenosis and plaque burden (P2), a standalone CAC score adds no incremental diagnostic value.',
      '4': 'Moderate plaque burden (P2) with documented coronary atherosclerosis requires intensified preventive therapy including statin therapy.',
    },
    pathophysiology:
      'Beam-hardening from calcified plaque can cause blooming artifacts on CCTA that overestimate luminal narrowing; computational fluid dynamics (CT-FFR) or stress perfusion distinguishes flow-limiting from non-flow-limiting lesions.',
    clinicalReasoning:
      'Stable angina + single 55% LAD stenosis (CAD-RADS 3) -> Functional adjudication (CT-FFR or stress imaging) + GDMT before invasive catheterisation.',
    clinicalManagementImplications:
      'CAD-RADS 2.0 integrates plaque burden modifiers (P1–P4) and ischaemia modifiers (I+, I-, I+/-) to standardize both preventive lipid targets and revascularisation gatekeeping.',
    examinationPearl:
      'CAD-RADS 3 (50–69% stenosis): Do NOT jump straight to cath — add CT-FFR or functional stress imaging! Direct invasive angiography is reserved for CAD-RADS 4B (left main ≥50% or 3-vessel ≥70%) or refractory/high-risk ischaemia.',
    commonExaminationTrap:
      'Referring every CAD-RADS 3 patient directly for invasive coronary angiography without CT-FFR or stress testing.',
    guidelineIds: [
      { id: 'scct-acc-aha-2022-cadrads2', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'aha-acc-2021-chest-pain', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct', 'angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0627',
    batchId: 'phase-7a-batch-13',
    title: 'Cardiac MRI extracellular volume (ECV) and native T1 mapping in transthyretin cardiac amyloidosis',
    category: 'Advanced cardiac imaging',
    subcategory: 'Parametric mapping and infiltrative cardiomyopathies',
    learningObjective: 'Interpret cardiac MRI parametric mapping in cardiac amyloidosis: markedly elevated native T1, profoundly expanded extracellular volume (ECV often >40%), abnormal gadolinium blood-pool kinetics with difficult myocardial nulling, and diffuse subendocardial-to-transmural LGE.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Cardiac MRI interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '76-year-old man with HFpEF, bilateral carpal tunnel release history, and concentric LV wall thickening (17 mm).',
    medicalHistory: 'Progressive exertional dyspnoea, lumbar spinal stenosis; serum/urine immunofixation and free light chains are normal.',
    clinicalExamination: 'BP 114/70 mmHg, HR 78 bpm, JVP elevated 5 cm, bilateral ankle oedema.',
    clinicalVignette:
      'A 76-year-old man with heart failure with preserved ejection fraction and 17 mm concentric LV wall thickening undergoes 1.5T cardiac MRI. The technologist notes difficulty achieving normal myocardial nulling on the TI scout, with myocardium nulling before the LV blood pool. Quantitative mapping shows native T1 of 1,145 ms (local normal 950–1,030 ms), T2 of 48 ms (normal), and an extracellular volume (ECV) fraction of 54% (normal 22–28%), with diffuse circumferential subendocardial-to-transmural late gadolinium enhancement. Which diagnosis and subsequent confirmatory step are most appropriate?',
    investigations: [
      { label: '1.5T CMR Mapping', value: 'Native T1 1,145 ms (markedly elevated), T2 48 ms (normal), ECV 54% (profoundly elevated)', abnormal: true },
      { label: 'LGE & TI Scout', value: 'Myocardium nulls BEFORE blood pool; diffuse circumferential subendocardial/transmural LGE', abnormal: true },
      { label: 'Monoclonal Screen', value: 'Serum/urine immunofixation and serum free light chain ratio completely normal', abnormal: false },
    ],
    options: [
      'Anderson-Fabry disease; measure alpha-galactosidase A enzyme activity',
      'Hypertrophic cardiomyopathy; refer directly for alcohol septal ablation',
      'Acute viral myocarditis; initiate high-dose intravenous methylprednisolone',
      'Cardiac iron overload; order T2* mapping and start deferiprone chelation',
      'Cardiac amyloidosis (likely ATTR given negative monoclonal screen); perform 99mTc-DPD/PYP/HMDP bone scintigraphy with SPECT to confirm ATTR and TTR genetic testing',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Markedly elevated native T1, profoundly expanded ECV (typically >40–50%), normal T2, inverted TI scout nulling (myocardium nulls BEFORE blood pool due to rapid gadolinium uptake into massively expanded amyloid interstitium), and diffuse subendocardial/transmural LGE are pathognomonic CMR hallmarks of cardiac amyloidosis. Because CMR cannot reliably distinguish AL from ATTR amyloidosis, a negative monoclonal protein screen (sFLC, SPIE, UPIE) followed by Grade 2–3 myocardial uptake on 99mTc-PYP/DPD/HMDP bone scintigraphy (with SPECT confirmation of myocardial vs blood-pool uptake) establishes non-biopsy ATTR diagnosis, followed by TTR gene sequencing to differentiate wild-type from hereditary ATTR.',
    incorrectOptionExplanations: {
      '0': 'Anderson-Fabry disease causes LOW (not high) native T1 due to intracellular glycosphingolipid accumulation, with normal ECV (outside basal inferolateral LGE).',
      '1': 'HCM typically demonstrates patchy mid-wall LGE at RV insertion points and hypertrophied segments with much lower ECV (<35%) and normal blood-pool nulling kinetics.',
      '2': 'Acute myocarditis features elevated T2 (oedema) and patchy subepicardial/mid-wall non-ischaemic LGE, not diffuse circumferential subendocardial LGE with ECV 54% and normal T2.',
      '3': 'Cardiac iron overload causes LOW native T1 and shortened T2* (<20 ms), the exact opposite of amyloidosis.',
    },
    pathophysiology:
      'Insoluble amyloid fibrils deposit extensively in the myocardial extracellular matrix, expanding the interstitial volume (ECV >40–50%), lengthening native T1, and avidly trapping gadolinium so myocardial T1 drops below blood-pool T1 on inversion recovery.',
    clinicalReasoning:
      'High native T1 + normal T2 + ECV 54% + inverted TI scout nulling -> Cardiac amyloidosis; negative AL screen -> 99mTc-PYP/DPD/HMDP scintigraphy (with SPECT) + TTR genotyping.',
    clinicalManagementImplications:
      'Always exclude monoclonal gammopathy (sFLC + serum AND urine immunofixation) before interpreting a positive bone scan as ATTR, because >20% of AL amyloidosis cases can show Grade 2–3 bone tracer uptake.',
    examinationPearl:
      'Native T1 in LVH mimics: HIGH T1 + VERY HIGH ECV (>40%) = Amyloidosis! LOW T1 + normal ECV = Fabry disease or Iron overload!',
    commonExaminationTrap:
      'Confusing Fabry disease (low native T1) with cardiac amyloidosis (markedly high native T1 and ECV >40%).',
    guidelineIds: [
      { id: 'asnc-scmr-2019-amyloidosis-imaging', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'scmr-eacvi-2017-mapping-consensus', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0628',
    batchId: 'phase-7a-batch-13',
    title: 'ARC-HBR criteria and abbreviated DAPT duration after complex PCI in high bleeding risk patients',
    category: 'Interventional cardiology',
    subcategory: 'Antiplatelet therapy and bleeding risk stratification',
    learningObjective: 'Apply Academic Research Consortium for High Bleeding Risk (ARC-HBR) major and minor criteria to identify HBR patients (≥1 major OR ≥2 minor criteria) and tailor post-PCI DAPT duration safely.',
    difficulty: 'Advanced',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '79-year-old woman undergoing elective DES implantation in the mid-RCA.',
    medicalHistory: 'Stage 3b CKD (eGFR 38 mL/min/1.73m²), haemoglobin 10.4 g/dL, no prior GI bleeding, not on oral anticoagulation.',
    clinicalExamination: 'BP 128/72 mmHg, HR 64 bpm, uncomplicated radial access.',
    clinicalVignette:
      'A 79-year-old woman undergoes uncomplicated drug-eluting stent implantation in the mid-RCA for stable chronic coronary syndrome. Her labs show haemoglobin 10.4 g/dL, platelets 210 × 10⁹/L, and eGFR 38 mL/min/1.73m². She has no history of prior bleeding, stroke, or anticoagulation use. Applying the 2019 ARC-HBR consensus definition, how should her bleeding risk and post-PCI DAPT duration be classified?',
    investigations: [
      { label: 'Age & Renal Function', value: 'Age 79 years (≥75 y); eGFR 38 mL/min/1.73m² (30–59 mL/min)', abnormal: true },
      { label: 'Haematology', value: 'Haemoglobin 10.4 g/dL (<11 g/dL); Platelets 210 × 10⁹/L', abnormal: true },
    ],
    options: [
      'High Bleeding Risk (HBR) — she meets 1 Major criterion (Hb <11 g/dL) AND 2 Minor criteria (age ≥75 years, eGFR 30–59 mL/min); shortened DAPT of 1–3 months followed by single antiplatelet therapy is appropriate in CCS',
      'Not High Bleeding Risk — HBR requires oral anticoagulation or active malignancy',
      'Not High Bleeding Risk — age ≥75 years alone is excluded from ARC-HBR scoring',
      'High Bleeding Risk solely because radial access was used; omit P2Y12 inhibitor completely after stenting',
      'Standard bleeding risk — mandate 12 months of aspirin plus prasugrel after elective CCS stenting',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Under the 2019 ARC-HBR Consensus, a patient is classified as High Bleeding Risk (≥4% 1-year BARC 3 or 5 bleeding or ≥1% ICH) if they meet AT LEAST 1 MAJOR criterion OR AT LEAST 2 MINOR criteria. This patient actually satisfies BOTH thresholds: 1 MAJOR criterion (haemoglobin <11 g/dL) and 2 MINOR criteria (age ≥75 years and moderate CKD eGFR 30–59 mL/min/1.73m²). In CCS patients with HBR undergoing DES PCI, ESC 2024 CCS guidelines recommend abbreviating DAPT to 1–3 months (Class I) followed by SAPT.',
    incorrectOptionExplanations: {
      '1': 'Long-term OAC and active malignancy are ARC-HBR Major criteria, but Hb <11 g/dL, severe CKD (<30), thrombocytopaenia (<100k), recent spontaneous bleeding, and ≥2 minor criteria also define HBR.',
      '2': 'Age ≥75 years is explicitly an ARC-HBR Minor criterion.',
      '3': 'Radial access reduces bleeding risk; completely omitting P2Y12 therapy immediately after DES risks catastrophic acute stent thrombosis.',
      '4': 'Prasugrel is not indicated in elective CCS PCI and 12-month potent DAPT in an ARC-HBR CCS patient causes unacceptable major haemorrhage.',
    },
    pathophysiology:
      'Anaemia, renal impairment (uraemic platelet dysfunction), and advanced age synergistically amplify mucosal and intracranial haemorrhage risk during dual antiplatelet blockade.',
    clinicalReasoning:
      'ARC-HBR rule: ≥1 Major OR ≥2 Minor criteria -> Hb 10.4 (<11 = Major) + Age 79 (≥75 = Minor) + eGFR 38 (30–59 = Minor) -> Definite HBR -> Shortened 1–3 month DAPT in CCS.',
    clinicalManagementImplications:
      'Add a proton pump inhibitor (PPI) to all HBR patients on DAPT and evaluate for reversible causes of anaemia (e.g., occult GI blood loss) prior to prolonged antiplatelet exposure.',
    examinationPearl:
      'ARC-HBR Cutoffs: MAJOR = OAC, eGFR <30, Hb <11, Plt <100k, recent bleed (<6 mo), active cancer, cirrhosis w/ portal HTN. MINOR = Age ≥75, eGFR 30–59, Hb 11–12.9 (men) / 11–11.9 (women), prior ischaemic stroke, chronic NSAIDs/steroids. ≥1 Major OR ≥2 Minor = HBR!',
    commonExaminationTrap:
      'Thinking haemoglobin 10.4 g/dL is only a minor criterion (Hb <11 g/dL is an ARC-HBR MAJOR criterion!).',
    guidelineIds: [
      { id: 'arc-hbr-2019-consensus', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0629',
    batchId: 'phase-7a-batch-13',
    title: 'EBC 18th consensus on left main bifurcation PCI: provisional stenting and POT-side-rePOT',
    category: 'Interventional cardiology',
    subcategory: 'Bifurcation PCI technique',
    learningObjective: 'Apply European Bifurcation Club (EBC) consensus principles for coronary bifurcation PCI: provisional one-stent strategy as default for most bifurcations, mandatory Proximal Optimisation Technique (POT) matched to the proximal main vessel reference diameter, and distal strut recrossing when side-branch intervention is required.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '66-year-old man undergoing IVUS-guided distal left main-to-LAD PCI with a small non-diseased LCx ostium.',
    medicalHistory: 'Stable angina, Medina 1,1,0 distal left main bifurcation; proximal LM reference 4.5 mm, proximal LAD reference 3.5 mm, LCx reference 2.6 mm with no ostial disease.',
    clinicalExamination: 'BP 122/74 mmHg, HR 66 bpm, undergoing radial PCI.',
    clinicalVignette:
      'A 66-year-old man with stable angina undergoes IVUS-guided PCI of a Medina 1,1,0 distal left main bifurcation (SYNTAX score 18). IVUS shows a proximal left main reference diameter of 4.5 mm, proximal LAD reference diameter of 3.5 mm, and a non-diseased LCx ostium (reference 2.6 mm). A 3.5 × 24 mm DES is deployed from the distal left main across the LCx ostium into the proximal LAD. Under the 18th European Bifurcation Club (EBC) consensus, what is the critical immediate step after main-vessel stent deployment to ensure full proximal stent apposition and facilitate side-branch access?',
    investigations: [
      { label: 'Bifurcation Anatomy', value: 'Medina 1,1,0 distal LM; LM ref 4.5 mm, LAD ref 3.5 mm, LCx ref 2.6 mm (no ostial plaque)', abnormal: true },
      { label: 'Stent Deployed', value: '3.5 × 24 mm DES sized to distal main vessel (LAD) deployed across LM into LAD', abnormal: false },
    ],
    options: [
      'Perform routine systematic two-stent DK-crush in all Medina 1,1,0 bifurcations regardless of LCx disease',
      'Perform Proximal Optimisation Technique (POT) using a short non-compliant balloon sized 1:1 to the proximal left main reference diameter (4.5 mm) positioned just proximal to the carina',
      'Upsize the initial stent directly to 4.5 mm across the 3.5 mm LAD to avoid needing post-dilatation',
      'Pull back the jailed LCx wire before any proximal post-dilatation and avoid IVUS reassessment',
      'Inflate a 3.5 mm balloon simultaneously in the LCx without performing POT first',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In bifurcation PCI, the main-vessel stent is always sized 1:1 to the DISTAL main vessel (3.5 mm LAD) to avoid carina shift and distal edge dissection. Consequently, the stent is underexpanded and malapposed in the larger proximal main vessel (4.5 mm left main). The 18th EBC consensus mandates immediate Proximal Optimisation Technique (POT) using a short non-compliant balloon sized 1:1 to the proximal main vessel (4.5 mm) with its distal marker aligned at the carina. POT achieves circular proximal apposition, opens the stent cells toward the side branch, and prevents abluminal wire recrossing if side-branch intervention becomes necessary.',
    incorrectOptionExplanations: {
      '0': 'Provisional single-stent strategy is default for Medina 1,1,0 (no side-branch disease); upfront two-stent strategies (e.g., DK-crush) are reserved for complex true bifurcations (Medina 1,1,1 / 0,1,1) with long (>10 mm) severely diseased large side branches.',
      '2': 'Oversizing the stent to the 4.5 mm LM across a 3.5 mm LAD risks severe distal edge dissection, perforation, and carina shift occluding the LCx.',
      '3': 'Removing a jailed protection wire before completing optimisation sacrifices bailout access and IVUS confirmation of LM MSA is Class IIa/I recommended.',
      '4': 'Performing side-branch ballooning or kissing inflation before POT risks crossing behind malapposed proximal struts and distorting stent geometry.',
    },
    pathophysiology:
      'Murray law dictates that the proximal main vessel diameter exceeds the distal main vessel diameter; sizing to the distal vessel necessitates proximal expansion (POT) to restore tubular apposition and fractal geometry.',
    clinicalReasoning:
      'Medina 1,1,0 LM bifurcation + 3.5 mm stent sized to LAD in 4.5 mm LM -> Mandatory POT with short 4.5 mm NC balloon just proximal to carina (provisional strategy).',
    clinicalManagementImplications:
      'If side-branch rewiring is needed after POT, cross through the DISTAL stent cell closest to the carina (confirmed by OCT/IVUS when available) to ensure optimal scaffolding of the LCx ostium, followed by kissing balloon inflation and final re-POT.',
    examinationPearl:
      'Bifurcation PCI Golden Rules (EBC 18th): Size stent 1:1 to DISTAL main vessel -> Always do POT (1:1 to PROXIMAL main vessel at the carina) -> If side branch needs ballooning, cross DISTAL strut -> Kissing balloon -> Final re-POT!',
    commonExaminationTrap:
      'Sizing the bifurcation stent to the proximal left main diameter (risking distal LAD dissection/perforation) or skipping POT.',
    guidelineIds: [
      { id: 'ebc-2024-bifurcation-18th', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'eapci-2018-intracoronary-imaging-p1', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0630',
    batchId: 'phase-7a-batch-13',
    title: 'Lipoprotein(a) measurement and cardiovascular risk reclassification in premature ASCVD',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Lipoprotein(a) and residual lipid risk',
    learningObjective: 'Apply ESC/EAS 2025 dyslipidaemia guidance on lipoprotein(a): measure Lp(a) at least once in every adult lifetime, recognize Lp(a) >50 mg/dL (>105 nmol/L) as a significant risk enhancer and >180 mg/dL (>430 nmol/L) as conferring lifetime ASCVD risk equivalent to heterozygous FH, and intensify LDL-C lowering since statins do not lower Lp(a).',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '46-year-old man with premature NSTEMI despite modest LDL-C and elevated lipoprotein(a).',
    medicalHistory: 'Father died of MI at age 49; non-smoker, normal HbA1c; LDL-C 2.9 mmol/L (112 mg/dL) on atorvastatin 20 mg; Lp(a) 215 nmol/L (~95 mg/dL).',
    clinicalExamination: 'BP 120/74 mmHg, HR 64 bpm, no tendon xanthomas.',
    clinicalVignette:
      'A 46-year-old non-smoking man presents 6 weeks after an uncomplicated NSTEMI treated with LAD stenting. His father died of myocardial infarction at age 49. On atorvastatin 20 mg daily, his LDL-C is 2.9 mmol/L (112 mg/dL), triglycerides 1.2 mmol/L, and lipoprotein(a) is 215 nmol/L (~95 mg/dL; elevated >105 nmol/L). Under the 2025 ESC/EAS dyslipidaemia guidelines, what is the most appropriate lipid management strategy?',
    investigations: [
      { label: 'Lipid Panel', value: 'LDL-C 2.9 mmol/L (112 mg/dL), HDL-C 1.3 mmol/L, TG 1.2 mmol/L', abnormal: true },
      { label: 'Lipoprotein(a)', value: '215 nmol/L (~95 mg/dL; high >105 nmol/L / >50 mg/dL)', abnormal: true },
    ],
    options: [
      'Start high-dose oral niacin 2 g/day because niacin reduces major adverse cardiovascular events in patients with elevated Lp(a)',
      'Stop statin therapy because statins modestly raise Lp(a) levels by 10–20%',
      'Maximise LDL-C lowering aggressively toward <1.4 mmol/L (<55 mg/dL) and ≥50% reduction (high-intensity statin + ezetimibe, adding a PCSK9 inhibitor if target not met, which also lowers Lp(a) ~20–30%) while strictly controlling all modifiable risk factors',
      'Repeat Lp(a) measurements monthly because dietary saturated fat drives rapid fluctuations in Lp(a)',
      'Reassure the patient that Lp(a) is a benign marker unless >500 nmol/L',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Lp(a) is >90% genetically determined by the LPA gene and acts as an independent causal driver of atherosclerosis, thrombosis, and calcific aortic valve stenosis. ESC/EAS guidelines recommend measuring Lp(a) at least once in every adult lifetime (Class IIa) to identify high-risk individuals (>50 mg/dL / >105 nmol/L; extreme risk equivalent to HeFH at >180 mg/dL / >430 nmol/L). Because no dedicated Lp(a)-lowering drug has yet completed cardiovascular outcome trials, the cornerstone of management is aggressive overall risk factor and LDL-C reduction (<1.4 mmol/L / <55 mg/dL and ≥50% reduction in established ASCVD) using high-intensity statin + ezetimibe ± PCSK9 mAb (which modestly lowers Lp(a) by ~20–25% alongside potent LDL-C reduction).',
    incorrectOptionExplanations: {
      '0': 'Despite lowering Lp(a) by ~20–30%, niacin failed to reduce CV events in AIM-HIGH and HPS2-THRIVE and increased serious adverse effects (myopathy, hyperglycaemia, infections, bleeding).',
      '1': 'Although statins can slightly raise measured Lp(a) by ~10%, their profound LDL-C reduction delivers large net cardiovascular mortality benefit and must never be stopped for elevated Lp(a).',
      '3': 'Lp(a) is largely genetically fixed and minimally influenced by diet or lifestyle; once-in-a-lifetime measurement suffices in most adults.',
      '4': 'Cardiovascular risk increases linearly above 30–50 mg/dL (~75–105 nmol/L); 215 nmol/L is a substantial causal risk enhancer.',
    },
    pathophysiology:
      'Lp(a) consists of an LDL-like apoB-100 particle covalently bound to apo(a), carrying oxidised phospholipids that drive vascular inflammation, endothelial dysfunction, foam cell formation, and antifibrinolytic homology with plasminogen.',
    clinicalReasoning:
      'Premature ASCVD + elevated Lp(a) 215 nmol/L + LDL-C 2.9 mmol/L on low-dose statin -> Escalate statin + ezetimibe (± PCSK9i) to hit LDL-C <1.4 mmol/L and ≥50% drop; never use niacin or stop statins.',
    clinicalManagementImplications:
      'Screen first-degree relatives for elevated Lp(a) and remain vigilant for premature calcific aortic stenosis on longitudinal follow-up.',
    examinationPearl:
      'Lp(a) Exam Pearls: Measure ONCE in every adult! >50 mg/dL (>105 nmol/L) = risk enhancer; >180 mg/dL (>430 nmol/L) = HeFH-equivalent lifetime ASCVD risk! Do NOT stop statins and do NOT give niacin — crush LDL-C aggressively (+ PCSK9i lowers Lp(a) ~25%)!',
    commonExaminationTrap:
      'Prescribing niacin for elevated Lp(a) or discontinuing statin therapy because statins can slightly increase Lp(a).',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'esc-eas-2019-dyslipidaemias', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0631',
    batchId: 'phase-7a-batch-13',
    title: 'Bempedoic acid mechanism of action, CLEAR Outcomes evidence, and gout/tendon safety profile',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Non-statin lipid-lowering pharmacotherapy',
    learningObjective: 'Describe bempedoic acid as a liver-activated ATP-citrate lyase (ACL) inhibitor that lowers LDL-C (~18–25% monotherapy, ~38% with ezetimibe) without skeletal muscle toxicity, reduced MACE in statin-intolerant patients (CLEAR Outcomes), and requires monitoring for hyperuricaemia/gout and cholelithiasis.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '64-year-old woman with coronary artery disease and documented complete statin intolerance across 3 statins.',
    medicalHistory: 'Prior NSTEMI 2 years ago, recurrent gout flare 6 months ago (uric acid 490 µmol/L / 8.2 mg/dL), currently taking ezetimibe 10 mg daily with LDL-C 2.7 mmol/L (104 mg/dL).',
    clinicalExamination: 'BP 126/74 mmHg, HR 68 bpm, mild first-MTP tophus without active synovitis.',
    clinicalVignette:
      'A 64-year-old woman with established coronary artery disease has documented complete statin intolerance (reproducible severe myalgias with CK elevation on atorvastatin, rosuvastatin, and pitavastatin). On ezetimibe 10 mg daily, her LDL-C remains 2.7 mmol/L (104 mg/dL). You discuss bempedoic acid versus a PCSK9 inhibitor. Her baseline serum uric acid is 490 µmol/L (8.2 mg/dL) and she had a gout flare 6 months ago. Which statement accurately describes bempedoic acid pharmacology, clinical trial efficacy, and key safety considerations in this patient?',
    investigations: [
      { label: 'Lipids on Ezetimibe', value: 'LDL-C 2.7 mmol/L (104 mg/dL); target <1.4 mmol/L (<55 mg/dL)', abnormal: true },
      { label: 'Serum Uric Acid', value: '490 µmol/L (8.2 mg/dL; elevated)', abnormal: true },
    ],
    options: [
      'Bempedoic acid inhibits HMG-CoA reductase directly in skeletal muscle, causing equivalent myopathy to high-intensity statins',
      'Bempedoic acid is a prodrug activated exclusively in the liver (via ACSVL1, absent in skeletal muscle) that inhibits ATP-citrate lyase upstream of HMG-CoA reductase, reduced 4-point MACE in CLEAR Outcomes, and increases serum uric acid/gout risk (via renal OAT2 inhibition) — making gout prophylaxis or preferring a PCSK9 inhibitor important here',
      'Bempedoic acid lowers LDL-C by >60% as monotherapy and lowers serum uric acid levels',
      'Bempedoic acid is strictly contraindicated in combination with ezetimibe due to hepatotoxicity',
      'Bempedoic acid increases hepatic PCSK9 secretion and has no proven cardiovascular event reduction',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Bempedoic acid is an oral prodrug converted to its active CoA thioester by very-long-chain acyl-CoA synthetase-1 (ACSVL1), an enzyme expressed in hepatocytes but NOT in skeletal muscle—explaining its minimal myopathy rate. It inhibits ATP-citrate lyase (ACL) upstream of HMG-CoA reductase, upregulating hepatic LDL receptors and lowering LDL-C by ~18–25% (~38% combined with ezetimibe). In CLEAR Outcomes (13,970 statin-intolerant patients), bempedoic acid reduced 4-point MACE by 13% (HR 0.87). However, its glucuronide metabolite inhibits renal OAT2, increasing serum uric acid, gout (3.1% vs 2.1%), and cholelithiasis—crucial in a patient with prior gout, where a PCSK9 inhibitor (50–60% LDL-C drop, no hyperuricaemia) or urate monitoring/control is warranted.',
    incorrectOptionExplanations: {
      '0': 'Bempedoic acid inhibits ATP-citrate lyase (upstream of HMG-CoA reductase) and is NOT activated in skeletal muscle because muscle lacks ACSVL1.',
      '2': 'Monotherapy LDL-C reduction is ~18–25% (not >60% — that is PCSK9 mAb territory), and bempedoic acid RAISES (not lowers) serum uric acid.',
      '3': 'Bempedoic acid + ezetimibe fixed-dose combination is well-tolerated and achieves ~38% LDL-C reduction.',
      '4': 'CLEAR Outcomes (NEJM 2023) demonstrated significant 13% relative reduction in 4-point MACE in statin-intolerant patients.',
    },
    pathophysiology:
      'Hepatic ACL inhibition depletes cytosolic acetyl-CoA for cholesterol synthesis, activating SREBP-2 and upregulating LDL receptors; renal OAT2 competition impairs tubular urate secretion.',
    clinicalReasoning:
      'Statin-intolerant ASCVD + prior gout -> Understand bempedoic acid (liver-specific ACSVL1 activation, ACL inhibitor, CLEAR Outcomes MACE benefit) AND its hyperuricaemia/gout (OAT2) adverse effect + tendon rupture caution with fluoroquinolones/steroids.',
    clinicalManagementImplications:
      'Given LDL-C 2.7 mmol/L (needing >48% additional reduction to reach <1.4 mmol/L) and active hyperuricaemia/gout, a PCSK9 inhibitor is particularly attractive here alongside ezetimibe.',
    examinationPearl:
      'Bempedoic acid: Prodrug activated ONLY in liver (ACSVL1 absent in muscle -> no myopathy!) -> Inhibits ATP-citrate lyase -> CLEAR Outcomes (HR 0.87 MACE) -> Side effects: HYPERURICAEMIA/GOUT (OAT2 inhibition), gallstones, rare tendon rupture!',
    commonExaminationTrap:
      'Forgetting that bempedoic acid elevates serum uric acid and triggers gout flares via renal OAT2 inhibition.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-2022-nonstatin-ecdp', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0632',
    batchId: 'phase-7a-batch-13',
    title: 'Icosapent ethyl (REDUCE-IT) vs mixed omega-3 fatty acids in hypertriglyceridaemia',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Hypertriglyceridaemia and residual cardiovascular risk',
    learningObjective: 'Distinguish high-dose purified icosapent ethyl (EPA 2 g twice daily, REDUCE-IT — 25% MACE reduction, modest AF and bleeding increase) from mixed EPA/DHA omega-3 preparations (STRENGTH — neutral) in statin-treated high-risk patients with persistent hypertriglyceridaemia.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '62-year-old man with type 2 diabetes, prior PCI, LDL-C at goal, and persistent hypertriglyceridaemia.',
    medicalHistory: 'Prior RCA PCI 3 years ago, T2DM on metformin + empagliflozin, atorvastatin 80 mg + ezetimibe 10 mg; no AF.',
    clinicalExamination: 'BP 124/72 mmHg, HR 68 bpm, regular rhythm, BMI 29 kg/m².',
    clinicalVignette:
      'A 62-year-old man with prior PCI and type 2 diabetes is taking atorvastatin 80 mg, ezetimibe 10 mg, aspirin, and empagliflozin. His fasting lipid panel shows LDL-C 1.2 mmol/L (46 mg/dL), HDL-C 0.95 mmol/L, and fasting triglycerides 3.1 mmol/L (274 mg/dL), with HbA1c 6.7%. He asks which triglyceride-lowering agent has proven cardiovascular event reduction on top of statin therapy. What should you recommend?',
    investigations: [
      { label: 'Fasting Lipids', value: 'LDL-C 1.2 mmol/L (46 mg/dL), TG 3.1 mmol/L (274 mg/dL), HDL-C 0.95 mmol/L', abnormal: true },
      { label: 'Glycaemic Control', value: 'HbA1c 6.7%', abnormal: false },
    ],
    options: [
      'Start over-the-counter fish oil capsules (mixed EPA + DHA 1 g daily) because all omega-3 formulations have identical CV outcome benefit',
      'Add fenofibrate 160 mg daily as first-line Class I therapy for cardiovascular mortality reduction',
      'Add gemfibrozil 600 mg twice daily alongside atorvastatin 80 mg',
      'Add purified icosapent ethyl 2 g twice daily (Class IIa) while counselling on the modest increased risk of atrial fibrillation and minor bleeding',
      'Discontinue ezetimibe and halve atorvastatin because triglycerides >2.5 mmol/L indicate statin resistance',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In high-risk or established ASCVD patients on statin therapy with controlled LDL-C and persistent fasting triglycerides 1.5–5.6 mmol/L (135–499 mg/dL), purified icosapent ethyl (ethyl ester of EPA) 2 g twice daily reduced 5-point MACE by 25% in REDUCE-IT (HR 0.75) and carries a Class IIa recommendation in ESC/EAS guidelines. In contrast, mixed EPA/DHA omega-3 carboxylic acids (STRENGTH trial) and low-dose fish oils (ASCEND, VITAL) showed NO MACE benefit, and fibrates (ACCORD-Lipid, PROMINENT with pemafibrate) failed to reduce MACE on top of statins. Clinicians must note the modest increase in hospitalisation for AF (3.1% vs 2.1%) and bleeding with icosapent ethyl.',
    incorrectOptionExplanations: {
      '0': 'Mixed EPA+DHA formulations (STRENGTH, OMEMI) and low-dose 1 g fish oils failed to reduce MACE; benefit is specific to high-dose purified icosapent ethyl (4 g/day).',
      '1': 'Fibrates (including pemafibrate in PROMINENT and fenofibrate in ACCORD) have not demonstrated overall MACE reduction when added to statins; fibrates are primarily used for pancreatitis prevention when TG >5.6–10 mmol/L.',
      '2': 'Gemfibrozil inhibits statin glucuronidation and carries a severe rhabdomyolysis risk (Class III contraindicated with statins).',
      '4': 'LDL-C is optimally controlled at 1.2 mmol/L; statin and ezetimibe must be continued.',
    },
    pathophysiology:
      'Beyond lowering triglycerides ~20%, high-dose EPA exerts membrane-stabilising, anti-inflammatory, antithrombotic, and plaque-stabilising effects independent of triglyceride reduction alone.',
    clinicalReasoning:
      'ASCVD + T2DM + statin-controlled LDL-C + fasting TG 3.1 mmol/L (274 mg/dL) -> Purified icosapent ethyl 2 g BID (REDUCE-IT), NOT mixed EPA/DHA, NOT fibrates, NEVER gemfibrozil + statin.',
    clinicalManagementImplications:
      'Reassess alcohol intake, refined carbohydrates, and secondary causes of hypertriglyceridaemia alongside icosapent ethyl, and monitor for incident atrial fibrillation.',
    examinationPearl:
      'Hypertriglyceridaemia Outcome Trials: REDUCE-IT (Icosapent ethyl 4 g/d = 25% MACE drop, +AF risk) vs STRENGTH (EPA+DHA = NEUTRAL) vs PROMINENT (Pemafibrate = NEUTRAL)! NEVER combine gemfibrozil with a statin!',
    commonExaminationTrap:
      'Substituting mixed EPA/DHA omega-3 supplements or fibrates for purified icosapent ethyl to reduce cardiovascular events.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-diabetes-cvd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0633',
    batchId: 'phase-7a-batch-13',
    title: 'Primary aldosteronism screening (ARR) and drug-washout pitfalls in resistant hypertension',
    category: 'Hypertension',
    subcategory: 'Secondary hypertension and endocrine screening',
    learningObjective: 'Screen patients with resistant hypertension, hypokalaemia, or adrenal incidentaloma for primary aldosteronism using the plasma aldosterone-to-renin ratio (ARR), recognizing how common antihypertensives affect renin/aldosterone and which agents (verapamil SR, hydralazine, doxazosin/prazosin) are minimally interfering.',
    difficulty: 'Advanced',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '49-year-old man with resistant hypertension on four agents and mild spontaneous hypokalaemia.',
    medicalHistory: 'BP 158/96 mmHg on amlodipine 10 mg, perindopril 8 mg, indapamide 2.5 mg, and spironolactone 25 mg; serum K+ 3.3 mmol/L prior to spironolactone.',
    clinicalExamination: 'BP 156/94 mmHg, HR 72 bpm, no abdominal bruit, no Cushingoid features.',
    clinicalVignette:
      'A 49-year-old man with resistant hypertension (BP 158/96 mmHg) and prior spontaneous hypokalaemia (K+ 3.3 mmol/L) is being evaluated for primary aldosteronism. He currently takes amlodipine 10 mg, perindopril 8 mg, indapamide 2.5 mg, and spironolactone 25 mg daily. You plan to measure a morning seated plasma aldosterone-to-renin ratio (ARR). Which medication change is MOST critical before measuring ARR to avoid a false-negative result?',
    investigations: [
      { label: 'Blood Pressure', value: '158/96 mmHg despite 4 antihypertensive agents', abnormal: true },
      { label: 'Baseline Potassium', value: '3.3 mmol/L (prior to MRA)', abnormal: true },
    ],
    options: [
      'Stop spironolactone for at least 4–6 weeks (replacing with minimally interfering agents such as verapamil SR, doxazosin, or hydralazine if needed) and correct hypokalaemia to normal serum K+ before sampling',
      'Stop amlodipine for 4 weeks while continuing spironolactone 25 mg because CCBs are the strongest cause of false-negative ARR',
      'Induce mild hypokalaemia (<3.2 mmol/L) prior to testing to maximize aldosterone secretion',
      'Switch all therapy to propranolol monotherapy because beta-blockers have zero effect on plasma renin',
      'Skip biochemical ARR screening and proceed directly to unilateral adrenalectomy if CT shows a 1.2 cm left adrenal nodule',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Mineralocorticoid receptor antagonists (spironolactone, eplerenone) block aldosterone receptors, causing natriuresis and a marked reactive RISE in plasma renin—producing a classic FALSE-NEGATIVE ARR! MRAs must be withdrawn for at least 4–6 weeks before ARR measurement, while maintaining BP control with minimally interfering agents (non-DHP CCB verapamil SR, alpha-1 blockers doxazosin/prazosin, hydralazine). In addition, hypokalaemia suppresses aldosterone secretion and must be corrected to normal serum K+ prior to sampling to prevent false-negative results.',
    incorrectOptionExplanations: {
      '1': 'MRAs (spironolactone) are the single most potent cause of false-negative ARR via renin elevation and must be stopped 4–6 weeks prior.',
      '2': 'Hypokalaemia inhibits zona glomerulosa aldosterone synthesis and causes FALSE-NEGATIVE ARR; potassium must be repleted to ≥4.0 mmol/L before testing.',
      '3': 'Beta-blockers suppress renin secretion dramatically, causing FALSE-POSITIVE ARR results.',
      '4': 'Biochemical confirmation of autonomous aldosterone excess is mandatory before imaging, and adrenal venous sampling (AVS) is generally required in patients ≥35 years before surgery because non-functioning adrenal incidentalomas are common.',
    },
    pathophysiology:
      'Spironolactone unmasks volume contraction and relieves feedback suppression of juxtaglomerular renin release, normalizing the aldosterone/renin ratio even in true aldosterone-producing adenomas.',
    clinicalReasoning:
      'Resistant HTN + hypokalaemia -> Suspect primary aldosteronism -> Withdraw MRA (spironolactone) for 4–6 weeks + correct K+ + substitute verapamil/doxazosin/hydralazine before ARR.',
    clinicalManagementImplications:
      'Remember the practical shortcut: if a patient taking an ACEi/ARB or diuretic STILL has suppressed renin and elevated aldosterone, primary aldosteronism is strongly supported even without washout — whereas MRA therapy must be stopped before ruling out disease.',
    examinationPearl:
      'ARR Interference Cheat Sheet: FALSE-POSITIVE = Beta-blockers (suppress renin!), NSAIDs, clonidine. FALSE-NEGATIVE = MRAs (spironolactone — stop 4–6 wk!), ACEi/ARB, diuretics, HYPOKALAEMIA! Safe bridge drugs: Verapamil SR, Doxazosin, Hydralazine!',
    commonExaminationTrap:
      'Testing ARR while the patient is still taking spironolactone or while hypokalaemic, leading to a missed diagnosis of primary aldosteronism.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0634',
    batchId: 'phase-7a-batch-13',
    title: 'Initial upfront combination therapy vs monotherapy in PAH according to cardiopulmonary comorbidities',
    category: 'Pulmonary hypertension',
    subcategory: 'Group 1 PAH pharmacotherapy and risk stratification',
    learningObjective: 'Apply the 2022 ESC/ERS Pulmonary Hypertension Guidelines treatment algorithm for non-vasoreactive Group 1 PAH without cardiopulmonary comorbidities: low/intermediate risk starts upfront dual oral combination therapy (ERA + PDE5i), whereas high risk starts upfront triple therapy including parenteral prostacyclin.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '38-year-old woman with newly diagnosed idiopathic PAH (non-vasoreactive, no cardiopulmonary comorbidities) at intermediate risk.',
    medicalHistory: 'WHO Functional Class III dyspnoea, 6-minute walk distance 340 m, NT-proBNP 890 ng/L, no left heart or parenchymal lung disease.',
    clinicalExamination: 'BP 112/68 mmHg, HR 86 bpm, loud P2, mild TR murmur, clear lungs, no peripheral oedema.',
    clinicalVignette:
      'A 38-year-old woman without cardiopulmonary comorbidities is newly diagnosed with idiopathic pulmonary arterial hypertension (mPAP 48 mmHg, PAWP 8 mmHg, PVR 9.4 WU, cardiac index 2.4 L/min/m²). Acute inhaled nitric oxide vasoreactivity testing is negative. She is in WHO Functional Class III with a 6-minute walk distance of 340 m and NT-proBNP of 890 ng/L (intermediate-risk stratum). Under the 2022 ESC/ERS Pulmonary Hypertension Guidelines, what is the recommended initial targeted PAH therapy?',
    investigations: [
      { label: 'Right Heart Cath', value: 'mPAP 48 mmHg, PAWP 8 mmHg, PVR 9.4 WU, CI 2.4 L/min/m², vasoreactivity negative', abnormal: true },
      { label: 'Risk Assessment', value: 'WHO FC III, 6MWD 340 m, NT-proBNP 890 ng/L (Intermediate risk)', abnormal: true },
    ],
    options: [
      'Start high-dose oral nifedipine 120 mg daily because all idiopathic PAH patients respond to calcium channel blockers',
      'Start initial oral monotherapy with sildenafil alone and reassess in 12 months',
      'Start upfront dual oral combination therapy with an endothelin receptor antagonist (e.g., ambrisentan or macitentan) plus a PDE5 inhibitor (e.g., tadalafil or sildenafil), with structured 3–6 month 4-strata risk reassessment',
      'Combine riociguat with tadalafil for synergistic nitric oxide pathway stimulation',
      'Withhold PAH-targeted therapy until right ventricular failure develops',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Under the 2022 ESC/ERS Pulmonary Hypertension Guidelines (Class I, Level B, supported by AMBITION), non-vasoreactive Group 1 PAH patients WITHOUT cardiopulmonary comorbidities at low or intermediate risk should receive upfront initial DUAL ORAL COMBINATION therapy with an endothelin receptor antagonist (ERA: ambrisentan or macitentan) plus a PDE5 inhibitor (tadalafil or sildenafil). Follow-up reassessment uses the 4-strata risk model (low, intermediate-low, intermediate-high, high) at 3–6 months, escalating to prostacyclin pathway therapy (or sotatercept/parenteral prostacyclin) if low-risk status is not achieved.',
    incorrectOptionExplanations: {
      '0': 'High-dose CCBs are strictly restricted to the ~5–10% of IPAH/HPAH/DPAH patients with a POSITIVE acute vasoreactivity test (mPAP fall ≥10 mmHg to ≤40 mmHg with unchanged/increased CO); giving CCBs to non-responders risks fatal hypotension and RV collapse.',
      '1': 'Initial monotherapy (ERA or PDE5i) is reserved for PAH patients WITH cardiopulmonary comorbidities (e.g., obesity, HTN, diabetes, CAD, parenchymal lung disease); younger non-comorbid patients receive upfront dual oral combination therapy.',
      '3': 'Co-administration of riociguat (sGC stimulator) with any PDE5 inhibitor (sildenafil/tadalafil) is strictly CONTRAINDICATED (Class III) due to severe systemic hypotension (PATENT PLUS).',
      '4': 'Early upfront combination therapy significantly delays clinical worsening and improves survival compared to delayed sequential therapy.',
    },
    pathophysiology:
      'Simultaneous blockade of endothelin-1 vasoconstriction/proliferation (ERA) and augmentation of nitric oxide–cGMP vasodilation (PDE5i) produces superior PVR reduction and RV reverse remodelling compared with monotherapy.',
    clinicalReasoning:
      'Non-vasoreactive IPAH + NO cardiopulmonary comorbidities + Intermediate risk -> Upfront dual oral therapy (ERA + PDE5i) + 3–6 month 4-strata follow-up.',
    clinicalManagementImplications:
      'If this patient had been HIGH risk at baseline (WHO FC IV, CI <2.0, 6MWD <165 m, severe RV failure), upfront TRIPLE combination therapy including IV/SC epoprostenol or treprostinil would be recommended.',
    examinationPearl:
      '2022 ESC/ERS PAH Initial Therapy: Vasoreactive -> High-dose CCB. Non-vasoreactive, NO comorbidities: Low/Intermediate risk = Upfront DUAL ORAL (ERA + PDE5i); High risk = Upfront TRIPLE incl. IV/SC prostacyclin! Comorbidities present = Initial MONOTHERAPY! NEVER combine PDE5i + Riociguat (Class III)!',
    commonExaminationTrap:
      'Combining riociguat with a PDE5 inhibitor, or giving high-dose CCBs to a vasoreactivity-negative PAH patient.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0635',
    batchId: 'phase-7a-batch-13',
    title: 'Repaired tetralogy of Fallot: CMR-guided pulmonary valve replacement thresholds in severe PR',
    category: 'Adult congenital heart disease',
    subcategory: 'Tetralogy of Fallot long-term surveillance',
    learningObjective: 'Apply the 2020 ESC ACHD thresholds for pulmonary valve replacement (PVR) in asymptomatic repaired tetralogy of Fallot with severe pulmonary regurgitation: progressive RV dilatation with RVEDVi ≥160 mL/m² OR RVESVi ≥80 mL/m², progressive TR, progressive RV systolic dysfunction, or progressive reduction in objective exercise capacity.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '29-year-old man with childhood transannular-patch repair of tetralogy of Fallot presenting for surveillance CMR.',
    medicalHistory: 'Asymptomatic (NYHA I), normal exercise tolerance 2 years ago, QRS duration 152 ms (RBBB).',
    clinicalExamination: 'BP 118/72 mmHg, HR 64 bpm, soft early diastolic decrescendo murmur at upper left sternal border, clear lungs.',
    clinicalVignette:
      'A 29-year-old asymptomatic man who underwent transannular-patch repair of tetralogy of Fallot at age 1 presents for routine surveillance cardiac MRI. Compared with 3 years ago, his free pulmonary regurgitation (regurgitant fraction 48%) has caused progressive right ventricular enlargement: RVEDVi increased from 142 to 168 mL/m², RVESVi increased from 68 to 86 mL/m², RVEF fell from 52% to 47%, and LVEF is 58%. He has mild-to-moderate tricuspid regurgitation and a stable QRS duration of 152 ms without documented arrhythmias. Under the 2020 ESC ACHD guidelines, what is the most appropriate management?',
    investigations: [
      { label: 'Surveillance CMR', value: 'PR fraction 48%; RVEDVi 168 mL/m² (≥160), RVESVi 86 mL/m² (≥80), RVEF 47%, LVEF 58%', abnormal: true },
      { label: '12-Lead ECG', value: 'Sinus rhythm, RBBB, QRS duration 152 ms', abnormal: true },
    ],
    options: [
      'Defer pulmonary valve replacement indefinitely until NYHA class III–IV right heart failure develops',
      'Consider timely pulmonary valve replacement (transcatheter if anatomically suitable, otherwise surgical) because he has crossed the ESC asymptomatic CMR remodelling thresholds (RVEDVi ≥160 mL/m² and RVESVi ≥80 mL/m²)',
      'Implant a primary-prevention subcutaneous ICD immediately solely because QRS is 152 ms',
      'Start sildenafil 20 mg three times daily to reduce pulmonary regurgitation volume',
      'Perform surgical tricuspid valve replacement alone while leaving the pulmonary valve regurgitant',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In repaired tetralogy of Fallot (rTOF), symptomatic severe pulmonary regurgitation is a Class I indication for PVR. In ASYMPTOMATIC patients with severe PR (and/or at least moderate RVOT obstruction), the 2020 ESC ACHD Guidelines give a Class IIa recommendation for PVR when progressive RV dilatation reaches RVEDVi ≥160 mL/m² OR RVESVi ≥80 mL/m², or when there is progressive RV systolic dysfunction, progressive tricuspid regurgitation (≥moderate), RVOT obstruction with RVSP >80 mmHg, or progressive decline in objective exercise capacity. Intervening before RVESVi exceeds ~80–90 mL/m² preserves the likelihood of postoperative RV volume normalisation.',
    incorrectOptionExplanations: {
      '0': 'Waiting until severe symptoms or irreversible RV dysfunction (RVESVi >>90 mL/m²) dramatically reduces postoperative RV reverse remodelling and increases late mortality.',
      '2': 'A QRS ≥180 ms (not 152 ms) is one of the high-risk markers for VT/SCD in rTOF; ICD implantation requires sustained VT, resuscitated arrest, or multiple risk factors + inducible VT.',
      '3': 'Pulmonary vasodilators do not correct anatomical transannular-patch pulmonary regurgitation and have no indication in isolated PR without elevated PVR.',
      '4': 'Tricuspid regurgitation is secondary to RV dilatation driven by severe PR; treating the pulmonary valve is primary.',
    },
    pathophysiology:
      'Chronic severe diastolic volume overload from absent pulmonary valve competence causes progressive RV dilatation, eccentric hypertrophy, dyssynchrony, tricuspid annular stretching, and late ventricular arrhythmias.',
    clinicalReasoning:
      'Asymptomatic rTOF + severe PR (48%) + progressive RV dilatation crossing RVEDVi ≥160 mL/m² (168) AND RVESVi ≥80 mL/m² (86) -> Class IIa indication for PVR (transcatheter if feasible, else surgical).',
    clinicalManagementImplications:
      'Before PVR, evaluate coronary artery anatomy relative to the RVOT (for transcatheter valve compression risk) and assess whether concomitant VT substrate mapping/ablation is indicated if sustained arrhythmia or high-risk features exist.',
    examinationPearl:
      'Asymptomatic rTOF PVR Cutoffs (2020 ESC ACHD): RVEDVi ≥160 mL/m² OR RVESVi ≥80 mL/m² (remember "160 / 80" — exact 2:1 ratio!) -> Class IIa PVR before RV remodelling becomes irreversible! Also watch QRS ≥180 ms as a classic VT/SCD risk marker!',
    commonExaminationTrap:
      'Waiting for NYHA III symptoms in severe rTOF pulmonary regurgitation after RVESVi has already crossed 80 mL/m².',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0636',
    batchId: 'phase-7a-batch-13',
    title: 'Eisenmenger syndrome: strict contraindication to shunt closure and supportive management',
    category: 'Adult congenital heart disease',
    subcategory: 'Shunt lesions and pulmonary vascular disease',
    learningObjective: 'Recognize Eisenmenger syndrome (severe irreversible pulmonary vascular disease with PVR ≥5 WU and reversed/bidirectional shunting causing central cyanosis), strictly avoid shunt closure (Class III), avoid routine phlebotomy for secondary erythrocytosis, and initiate targeted PAH vasodilator therapy (ERA/PDE5i).',
    difficulty: 'Foundation',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '36-year-old woman with unrepaired large ventricular septal defect, central cyanosis, and clubbing.',
    medicalHistory: 'Progressive dyspnoea on exertion (WHO FC III), SpO2 83% on room air, haemoglobin 19.6 g/dL, MCV 86 fL, ferritin 62 µg/L, no hyperviscosity symptoms.',
    clinicalExamination: 'BP 110/66 mmHg, HR 82 bpm, digital clubbing, central cyanosis, loud single P2, no VSD holosystolic murmur.',
    clinicalVignette:
      'A 36-year-old woman with an unrepaired large perimembranous VSD presents with WHO Functional Class III exertional dyspnoea, central cyanosis (SpO2 83%), and digital clubbing. Echocardiography and cardiac catheterisation confirm right-to-left predominant shunting across the VSD with systemic pulmonary artery pressures (mPAP 72 mmHg, PVR 16 WU). Her haemoglobin is 19.6 g/dL, haematocrit 59%, and ferritin is 62 µg/L; she has no headaches, visual disturbance, or hyperviscosity symptoms. Which intervention is STRICTLY CONTRAINDICATED and what is the correct management?',
    investigations: [
      { label: 'Catheterisation', value: 'mPAP 72 mmHg, PVR 16 WU, predominant right-to-left VSD shunt, SpO2 83%', abnormal: true },
      { label: 'Haematology', value: 'Hb 19.6 g/dL, Hct 59%, ferritin 62 µg/L (no hyperviscosity symptoms)', abnormal: true },
    ],
    options: [
      'Surgical VSD patch closure is strictly contraindicated (Class III) because the VSD acts as a vital pop-off valve for the RV; initiate targeted PAH therapy (starting with an ERA such as bosentan/macitentan ± PDE5i) and AVOID routine phlebotomy in the absence of hyperviscosity symptoms',
      'Perform urgent surgical VSD closure to normalize arterial oxygen saturation',
      'Perform weekly therapeutic venesection to lower haematocrit below 45% to prevent stroke',
      'Start high-dose oral sildenafil plus immediate percutaneous VSD occluder device implantation',
      'Withhold iron replacement even if iron deficiency develops so haemoglobin stays low',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Eisenmenger syndrome represents the extreme end of PAH-CHD with severe irreversible pulmonary vascular disease (PVR ≥5–16 WU) and reversed/bidirectional shunting. Shunt closure is STRICTLY CONTRAINDICATED (Class III) because closing the right-to-left "pop-off" shunt causes immediate suprasystemic RV failure, low systemic cardiac output, and death. Secondary erythrocytosis is a physiological compensatory adaptation to chronic hypoxaemia; routine phlebotomy is harmful (induces iron deficiency, microcytosis, impaired oxygen delivery, and paradoxically INCREASES stroke risk!) and is reserved ONLY for moderate-to-severe hyperviscosity symptoms after excluding dehydration and iron deficiency (with isovolumic fluid replacement). Targeted PAH therapy (starting with ERA per BREATHE-5, escalating to PDE5i/prostacyclin) improves exercise capacity and survival.',
    incorrectOptionExplanations: {
      '1': 'Closing a VSD in Eisenmenger syndrome (PVR 16 WU) is Class III and carries catastrophic perioperative mortality from acute RV decompensation.',
      '2': 'Routine phlebotomy depletes iron stores, produces rigid microcytic red cells, reduces tissue oxygen transport, and increases cerebrovascular thrombosis risk.',
      '3': 'Device closure is equally contraindicated in Eisenmenger syndrome with PVR 16 WU.',
      '4': 'Iron deficiency in cyanotic CHD is harmful and must be treated cautiously with iron supplementation to avoid microcytic hyperviscosity and impaired exercise capacity.',
    },
    pathophysiology:
      'Decades of high-pressure left-to-right shunting cause plexiform pulmonary arteriopathy until PVR exceeds SVR; the shunt reverses to maintain systemic left-sided preload at the cost of systemic desaturation.',
    clinicalReasoning:
      'Unrepaired VSD + PVR 16 WU + cyanosis (SpO2 83%) = Eisenmenger syndrome -> NEVER close shunt (Class III) + NEVER perform routine phlebotomy + Start ERA (e.g. bosentan/macitentan) + use air filters on all IV lines.',
    clinicalManagementImplications:
      'Always use inline air filters on peripheral/central IV lines (to prevent paradoxical air embolism), avoid systemic vasodilators/dehydration, advise strongly against pregnancy (very high maternal mortality), and avoid routine anticoagulation unless AF/thrombosis exists.',
    examinationPearl:
      'Eisenmenger Syndrome 4 Golden Rules: (1) NEVER close the shunt (Class III)! (2) NEVER do routine phlebotomy (only for true hyperviscosity symptoms if iron-replete & hydrated)! (3) Start ERA first (BREATHE-5)! (4) Air filters on ALL IV lines & pregnancy strictly contraindicated (mWHO IV)!',
    commonExaminationTrap:
      'Ordering routine therapeutic phlebotomy for haematocrit 59% in an asymptomatic cyanotic Eisenmenger patient.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class III', levelOfEvidence: 'Level C' },
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0637',
    batchId: 'phase-7a-batch-13',
    title: 'Colchicine-resistant corticosteroid-dependent recurrent pericarditis: IL-1 inhibition (anakinra/rilonacept)',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Recurrent pericarditis and autoinflammatory therapy',
    learningObjective: 'Manage corticosteroid-dependent, colchicine-resistant recurrent pericarditis with elevated inflammatory markers (CRP) using anti-IL-1 agents (anakinra or rilonacept — AIRTRIP, RHAPsODY) as steroid-sparing therapy under the 2025 ESC Myo-Pericardial Disease guidelines.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '44-year-old man with 4th recurrence of idiopathic pericarditis whenever prednisone is tapered below 15 mg/day.',
    medicalHistory: 'Previously treated with high-dose ibuprofen + colchicine 0.5 mg BID; developed recurrences with CRP 74 mg/L and avid pericardial LGE on CMR; TB and malignancy excluded.',
    clinicalExamination: 'BP 126/78 mmHg, HR 92 bpm, pleuritic positional chest pain relieved leaning forward, audible pericardial rub.',
    clinicalVignette:
      'A 44-year-old man experiences his fourth recurrence of idiopathic pericarditis with sharp pleuritic chest pain relieved by leaning forward, a pericardial friction rub, CRP of 74 mg/L, and diffuse pericardial oedema and late gadolinium enhancement on cardiac MRI. Each recurrence has occurred while tapering prednisone below 15 mg/day despite uninterrupted weight-adjusted colchicine (0.5 mg twice daily) and full-dose NSAIDs. Tuberculosis, autoimmune disease, and malignancy have been excluded. Under the 2025 ESC Guidelines on Myocarditis and Pericarditis, what is the most effective targeted third-line therapy to induce remission and enable corticosteroid discontinuation?',
    investigations: [
      { label: 'Inflammatory Markers', value: 'CRP 74 mg/L, ESR 58 mm/h; Quantiferon-TB negative', abnormal: true },
      { label: 'Cardiac MRI', value: 'Thickened pericardium with bright T2-STIR oedema and intense circumferential pericardial LGE', abnormal: true },
    ],
    options: [
      'Refer immediately for radical surgical pericardiectomy without trying biologic therapy',
      'Escalate prednisone to 1.5 mg/kg/day indefinitely because high-dose steroids reduce future recurrence rates',
      'Stop colchicine because it has failed and treat with aspirin monotherapy',
      'Initiate an interleukin-1 (IL-1) blocker (anakinra or rilonacept) while gradually tapering off corticosteroids',
      'Start empirical quadruple anti-tuberculous therapy despite negative TB evaluation',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Patients with recurrent pericarditis characterized by an inflammatory phenotype (elevated CRP, fever, pericardial effusion, or CMR pericardial oedema/LGE) who are colchicine-resistant and corticosteroid-dependent have an NLRP3 inflammasome–IL-1-driven autoinflammatory condition. Supported by the AIRTRIP (anakinra) and RHAPsODY (rilonacept) randomized trials, the 2025 ESC Myo-Pericardial Guidelines recommend IL-1 blockers (anakinra or rilonacept) as preferred steroid-sparing third-line therapy, achieving rapid symptom/CRP resolution and >90% reduction in recurrence risk.',
    incorrectOptionExplanations: {
      '0': 'Radical pericardiectomy is reserved as a last resort for truly refractory disease failing medical/IL-1 therapy or for chronic non-inflammatory calcific constriction.',
      '1': 'High-dose corticosteroids (1.0–1.5 mg/kg) are paradoxically associated with HIGHER recurrence rates and severe Cushingoid toxicity compared with low-to-moderate doses (0.2–0.5 mg/kg) or IL-1 blockade.',
      '2': 'Aspirin monotherapy is inferior to combination therapy and fails in steroid-dependent recurrent pericarditis.',
      '4': 'Empirical TB therapy is reserved for endemic regions or suspected/proven tuberculous pericarditis, not TB-negative idiopathic autoinflammatory pericarditis.',
    },
    pathophysiology:
      'Pericardial tissue injury activates the NLRP3 inflammasome, releasing IL-1alpha and IL-1beta that amplify recurrent neutrophil-mediated serosal inflammation; blocking IL-1 interrupts the autoinflammatory cycle directly.',
    clinicalReasoning:
      'Recurrent pericarditis (4th flare) + colchicine-resistant + steroid-dependent + inflammatory phenotype (CRP 74, CMR pericardial oedema/LGE) -> IL-1 inhibitor (anakinra or rilonacept)!',
    clinicalManagementImplications:
      'Screen for latent tuberculosis and hepatitis B before starting IL-1 antagonists, and restrict strenuous physical activity until symptoms, CRP, ECG, and imaging completely normalize.',
    examinationPearl:
      'Recurrent Pericarditis Ladder (2025 ESC): 1st line = NSAID/ASA + Colchicine (≥6 mo) -> 2nd line = LOW-dose prednisone (0.2–0.5 mg/kg/d, NEVER high-dose!) + Colchicine -> 3rd line (Inflammatory/CRP+ phenotype) = IL-1 Blocker (Anakinra [AIRTRIP] / Rilonacept [RHAPsODY])!',
    commonExaminationTrap:
      'Using high-dose corticosteroids (1 mg/kg/day) or jumping straight to pericardiectomy in active inflammatory pericarditis with intense CMR oedema/LGE.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['cmr', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0638',
    batchId: 'phase-7a-batch-13',
    title: 'Giant cell myocarditis: clinical red flags, urgent endomyocardial biopsy, and immunosuppression',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Fulminant myocarditis and endomyocardial biopsy indications',
    learningObjective: 'Identify giant cell myocarditis (rapidly progressive biventricular failure, refractory ventricular arrhythmias, and high-grade AV block in a young/middle-aged adult) as a Class I urgent indication for endomyocardial biopsy and immediate multi-agent T-cell-directed immunosuppression + mechanical circulatory support readiness.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '41-year-old woman presenting with fulminant heart failure, complete AV block, and incessant polymorphic VT.',
    medicalHistory: 'Ulcerative colitis in remission; 10-day history of rapidly worsening dyspnoea and presyncope; urgent coronary angiography shows completely normal coronary arteries.',
    clinicalExamination: 'BP 86/54 mmHg on norepinephrine, HR 118 bpm (intermittent CHB with VT storms), elevated JVP, bibasal crackles, cool extremities.',
    clinicalVignette:
      'A 41-year-old woman with a history of ulcerative colitis presents with a 10-day history of rapidly deteriorating dyspnoea, progressing within 24 hours to cardiogenic shock (LVEF 22%, severe biventricular dysfunction), intermittent complete heart block, and recurrent drug-refractory ventricular tachycardia. Urgent coronary angiography shows normal epicardial coronary arteries. Which diagnostic step is MANDATORY and URGENT to guide life-saving targeted therapy?',
    investigations: [
      { label: 'Coronary Angiogram', value: 'Completely normal epicardial coronary arteries', abnormal: false },
      { label: 'Echocardiogram & Telemetry', value: 'LVEF 22%, biventricular failure, intermittent complete AV block, incessant VT', abnormal: true },
    ],
    options: [
      'Defer all invasive testing and wait 2 weeks for an outpatient cardiac MRI before considering immunosuppression',
      'Perform urgent endomyocardial biopsy (Class I) to diagnose giant cell myocarditis (or eosinophilic/sarcoid myocarditis) and initiate prompt multi-agent T-cell immunosuppression alongside mechanical circulatory support readiness',
      'Treat purely with supportive beta-blocker and ACE inhibitor therapy because viral myocarditis never responds to immunosuppression',
      'Administer intravenous thrombolysis for presumed microvascular coronary thrombosis',
      'Implant a permanent dual-chamber pacemaker and discharge on amiodarone',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Rapidly progressive (<2 weeks) fulminant heart failure with haemodynamic compromise (cardiogenic shock), high-grade AV block, and/or refractory ventricular arrhythmias—especially in a patient with autoimmune history (e.g., inflammatory bowel disease, thymoma, thyroiditis)—is the classic triad of GIANT CELL MYOCARDITIS (GCM). Endomyocardial biopsy (EMB) is a Class I URGENT indication (sensitivity ~80–85% in GCM!) because unlike routine uncomplicated viral myocarditis, GCM is rapidly fatal without aggressive multi-agent T-cell-directed immunosuppression (high-dose IV corticosteroids + cyclosporine/tacrolimus ± mycophenolate/antithymocyte globulin) and early mechanical circulatory support / transplant evaluation.',
    incorrectOptionExplanations: {
      '0': 'CMR cannot distinguish giant cell myocarditis from necrotizing eosinophilic or lymphocytic myocarditis and is unsafe/impractical in haemodynamically unstable VT-storm shock; delaying EMB and immunosuppression in GCM is fatal.',
      '2': 'While lymphocytic viral myocarditis is usually managed supportively, giant cell myocarditis and eosinophilic myocarditis require immediate aggressive immunosuppression.',
      '3': 'Thrombolysis is contraindicated and ineffective with normal coronary arteries and acute myocarditis.',
      '4': 'Discharging an unstable patient with fulminant myocarditis, shock, and VT storm without tissue diagnosis and immunosuppression is life-threatening.',
    },
    pathophysiology:
      'CD4+ T-lymphocyte-mediated myocardial necrosis forms multinucleated giant cells with extensive myocyte destruction, conduction system necrosis (CHB), and arrhythmogenic re-entry.',
    clinicalReasoning:
      'Fulminant shock + CHB + incessant VT + normal coronaries (+ autoimmune history) -> Suspect Giant Cell Myocarditis -> URGENT Endomyocardial Biopsy (Class I) -> Multi-agent T-cell immunosuppression + MCS/transplant hub!',
    clinicalManagementImplications:
      'Do NOT delay empirical pulse corticosteroids if GCM or necrotizing eosinophilic myocarditis is strongly suspected and biopsy cannot be completed within hours, while arranging urgent transfer to a mechanical circulatory support / heart transplant centre.',
    examinationPearl:
      'Giant Cell Myocarditis Red-Flag Triad: Fulminant HF/Shock (<2 wk) + High-Grade AV Block + Refractory VT (+ autoimmune disease in ~20%) -> URGENT Endomyocardial Biopsy (Class I) -> Cyclosporine + Steroids (± ATG/MMF) + Early MCS/Transplant listing!',
    commonExaminationTrap:
      'Waiting for cardiac MRI instead of performing urgent endomyocardial biopsy in fulminant myocarditis complicated by shock, AV block, and VT storm.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2021-hf', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['haemodynamics', 'ecg'],
  }),
];
