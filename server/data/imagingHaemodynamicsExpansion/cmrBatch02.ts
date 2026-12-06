/**
 * Phase 7D — Cardiac MRI (CMR) Expansion Batch 02 (Items 16–30 of 45)
 * Exact Blueprint Gaps:
 * - Ischaemic heart disease and viability:      +4 of 7 (items 16–19)
 * - Myocarditis and inflammatory disease:       +8 of 8 (items 20–27)
 * - Cardiomyopathies and infiltrative disease:  +3 of 8 (items 28–30)
 */

import type { CmrPilotQuestionRecord } from '../../../src/types/cmr.ts';
import { buildCmrExpansionQuestion } from './helpers.ts';

export const CMR_EXPANSION_BATCH_02: CmrPilotQuestionRecord[] = [
  buildCmrExpansionQuestion({
    num: 16,
    cmrCurriculumCategory: 'Ischaemic heart disease and viability',
    subcategory: 'Acute vs Chronic Myocardial Infarction Differentiation',
    difficulty: 'Foundation',
    questionType: 'Infarct age characterisation',
    diagnosticTitle: 'Distinguishing Acute from Chronic Myocardial Infarction Using T2 Mapping / T2w-STIR and LGE',
    clinicalVignette:
      'A 67-year-old man with a history of prior inferior MI 4 years ago presents with new troponin elevation and two-vessel CAD (subtotally occluded LCx and chronically occluded RCA). On CMR, both the inferior wall and the lateral wall exhibit 60% subendocardial-to-transmural LGE. Which CMR finding definitively identifies which territory is the ACUTE culprit infarction?',
    options: [
      'Elevated myocardial T2 relaxation time (>55–60 ms at 1.5 T) / hyperintense T2w-STIR myocardial oedema and preserved/thickened diastolic wall thickness in the lateral wall (versus normal T2 and thinned scarred inferior wall)',
      'Presence of LGE alone, because chronic myocardial scars lose gadolinium enhancement after 6 months',
      'Subendocardial LGE pattern occurs only in chronic infarcts, whereas acute infarcts are strictly mid-wall',
      'Low native T1 (<850 ms) in the acute infarct territory',
      'Pericardial calcification overlying the acute infarct',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Both acute necrotic infarcts (ruptured myocyte membranes) and chronic healed infarcts (expanded collagenous extracellular matrix) show subendocardial-to-transmural LGE. T2-weighted imaging / quantitative T2 mapping specifically detects acute myocardial water/oedema (resolving over ~4–8 weeks), and acute infarcts maintain normal/oedematous wall thickness (often with MVO), whereas chronic scars show normal T2, thinned wall (<5.5 mm), and sometimes lipomatous metaplasia.',
    incorrectOptionExplanations: {
      '0': 'Correct — elevated T2 oedema (+ normal/swollen wall thickness / MVO) identifies the acute infarct, whereas normal T2 + thinned wall identifies chronic scar.',
      '1': 'Chronic fibrotic infarcts retain bright LGE permanently due to expanded collagen extracellular space.',
      '2': 'Both acute and chronic ischaemic infarcts follow the subendocardial-to-transmural wavefront pattern.',
      '3': 'Acute myocardial oedema PROLONGS (raises) both native T1 and T2, never lowers native T1 <850 ms.',
      '4': 'Pericardial calcification reflects chronic constrictive pericarditis, not acute MI.',
    },
    clinicalReasoningPathway:
      'Two ischaemic LGE territories -> Check T2 map / T2w oedema + wall thickness -> High T2 + thick/MVO = Acute culprit; Normal T2 + thinned = Chronic old scar.',
    clinicalPearl:
      'LGE shows scar/necrosis regardless of age; T2 mapping tells you whether the injury is ACUTE (oedema)!',
    examinationTrap:
      'Assuming LGE distinguishes acute from chronic myocardial infarction without reviewing T2-weighted or T2 mapping images.',
    guidelineReferenceIds: ['scmr-2020-standardized-protocols', 'scmr-eacvi-2017-mapping-consensus'],
  }),

  buildCmrExpansionQuestion({
    num: 17,
    cmrCurriculumCategory: 'Ischaemic heart disease and viability',
    subcategory: 'True vs False (Pseudoaneurysm) LV Aneurysm',
    difficulty: 'Advanced',
    questionType: 'Post-MI mechanical complication diagnosis',
    diagnosticTitle: 'Differentiating LV Pseudoaneurysm from True LV Aneurysm on CMR',
    clinicalVignette:
      'Six weeks after an inferior myocardial infarction, a 69-year-old man develops progressive dyspnoea. CMR demonstrates a large outpouching arising from the basal inferior LV wall with a narrow orifice (neck-to-maximum-diameter ratio 0.28), abrupt interruption of the myocardial muscle layer at the neck, and intense LGE enhancement of the overlying pericardium lining the outer sac. What is the diagnosis and clinical urgency?',
    options: [
      'Left ventricular pseudoaneurysm (contained free-wall rupture lined only by pericardium/thrombus) — high risk of fatal rupture requiring urgent surgical repair',
      'True apical LV aneurysm — manage conservatively with aspirin alone',
      'Congenital left ventricular diverticulum — benign muscular pouch contracting synchronously in systole',
      'Pericardial cyst compressing the inferior wall — aspirate percutaneously',
      'Takotsubo apical ballooning — repeat CMR in 3 months',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'An LV pseudoaneurysm is a contained myocardial free-wall rupture bounded solely by adherent pericardium and thrombus (no myocardium in its wall). Hallmark CMR features are: (1) inferior/posterior-lateral location (twice as common as anterior), (2) narrow neck (neck/maximal sac diameter ratio <0.5), (3) abrupt myocardial cutoff at the orifice on cine/LGE, and (4) intense pericardial LGE (reflecting inflammatory pericardial containment). Because spontaneous rupture risk is ~30–45%, urgent surgical repair is indicated.',
    incorrectOptionExplanations: {
      '0': 'Correct — inferior location + narrow neck (<0.5 ratio) + abrupt myocardial cutoff + intense pericardial LGE = LV pseudoaneurysm -> urgent surgical repair.',
      '1': 'True aneurysms are typically apical/anterior, have a WIDE neck (>0.5), show smooth gradual thinning of continuous scarred myocardium, and lack intense pericardial LGE.',
      '2': 'Congenital LV diverticulum has a full three-layer muscular wall that contracts synchronously during systole without post-MI scar.',
      '3': 'Pericardial cysts are fluid-filled thin-walled non-communicating sacs (bright T2, no blood flow communication with the LV cavity).',
      '4': 'Takotsubo shows circumferential apical dyskinesis with zero myocardial LGE or pericardial sac.',
    },
    clinicalReasoningPathway:
      'Post-inferior MI outpouching -> Neck/max-diameter <0.5 + abrupt muscle edge + bright pericardial LGE -> Pseudoaneurysm -> Urgent surgery.',
    clinicalPearl:
      'True aneurysm = Anterior/Apical, WIDE neck (>0.5), continuous thin wall. Pseudoaneurysm = Inferior/Lateral, NARROW neck (<0.5), abrupt cutoff, BRIGHT PERICARDIAL LGE -> Surgical emergency!',
    examinationTrap:
      'Treating a post-inferior MI narrow-necked outpouching with bright pericardial LGE as a benign chronic true aneurysm.',
    guidelineReferenceIds: ['scmr-2020-standardized-protocols'],
  }),

  buildCmrExpansionQuestion({
    num: 18,
    cmrCurriculumCategory: 'Ischaemic heart disease and viability',
    subcategory: 'Ischaemic vs Non-Ischaemic LGE Patterns',
    difficulty: 'Foundation',
    questionType: 'Wavefront phenomenon & LGE localisation',
    diagnosticTitle: 'Subendocardial Wavefront Involvement as the Hallmark of Ischaemic LGE',
    clinicalVignette:
      'A 57-year-old man presents with newly diagnosed HFrEF (LVEF 36%) and undergoes CMR to evaluate underlying aetiology. Which late gadolinium enhancement distribution strictly indicates ischaemic heart disease (coronary artery territory infarction) rather than a non-ischaemic cardiomyopathy?',
    options: [
      'Enhancement that ALWAYS involves the subendocardium (ranging from partial subendocardial to full transmural) and conforms anatomically to a coronary arterial perfusion territory',
      'Linear mid-wall septal stripe sparing the subendocardium and subepicardium',
      'Patchy subepicardial enhancement strictly confined to the basal inferolateral wall with intact subendocardium',
      'Circumferential diffuse subendocardial enhancement crossing all three coronary territories with inability to null myocardium and dark blood pool',
      'Isolated triangular enhancement strictly at the anterior and inferior RV–LV septal hinge points',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Because myocardial perfusion runs epicardium-to-endocardium and wall tension is highest in the subendocardium, ischaemic necrosis ALWAYS begins in the subendocardium and progresses outward as a transmural wavefront strictly conforming to an epicardial coronary distribution (LAD, LCx, or RCA). Mid-wall, subepicardial, and isolated hinge-point LGE spare the subendocardium and indicate non-ischaemic processes; global non-territorial circumferential subendocardial LGE with abnormal nulling points to cardiac amyloidosis.',
    incorrectOptionExplanations: {
      '0': 'Correct — ischaemic LGE always includes the subendocardium and respects coronary artery territories.',
      '1': 'Linear mid-wall septal fibrosis is the classic pattern of non-ischaemic dilated cardiomyopathy (DCM).',
      '2': 'Subepicardial inferolateral LGE sparing the subendocardium is classic for viral myocarditis (or Anderson–Fabry / sarcoidosis).',
      '3': 'Global circumferential subendocardial LGE ignoring coronary territories with abnormal TI kinetics is pathognomonic for cardiac amyloidosis (not epicardial CAD).',
      '4': 'Isolated RV insertion-point LGE occurs in pulmonary hypertension, HCM, and endurance athletes, not coronary infarction.',
    },
    clinicalReasoningPathway:
      'Check subendocardium + coronary territory -> Involved & territorial = Ischaemic; Spared (mid-wall/subepicardial) = Non-ischaemic; Global non-territorial subendocardial + dark blood pool = Amyloidosis.',
    clinicalPearl:
      'Ischaemic LGE NEVER spares the subendocardium (Reimer–Jennings wavefront phenomenon)!',
    examinationTrap:
      'Misdiagnosing global non-territorial circumferential subendocardial LGE in cardiac amyloidosis as triple-vessel subendocardial ischaemia.',
    guidelineReferenceIds: ['scmr-2020-standardized-protocols', 'esc-2023-cardiomyopathies'],
  }),

  buildCmrExpansionQuestion({
    num: 19,
    cmrCurriculumCategory: 'Ischaemic heart disease and viability',
    subcategory: 'Low-Dose Dobutamine CMR for Intermediate Transmurality',
    difficulty: 'Advanced',
    questionType: 'Contractile reserve in 25–50% LGE segments',
    diagnosticTitle: 'Role of Low-Dose Dobutamine CMR (5–10 mcg/kg/min) in Intermediate (25–50%) Transmurality Segments',
    clinicalVignette:
      'A 65-year-old man with ischaemic cardiomyopathy (LVEF 32%) and severe proximal LAD stenosis has 4 hypokinetic anterior segments demonstrating intermediate 35–45% subendocardial LGE transmurality. Which additional CMR technique provides the highest specificity for predicting segmental functional recovery after surgical revascularisation in this 25–50% LGE grey zone?',
    options: [
      'Low-dose dobutamine cine CMR (5–10 mcg/kg/min) evaluating for ≥2 mm systolic wall thickening augmentation (contractile reserve)',
      'Adenosine vasodilator stress T1 mapping without dobutamine',
      'Non-contrast T2* iron quantification',
      'Resting phase-contrast mitral inflow E/A ratio',
      'Repeating LGE at 45 minutes post-contrast',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In segments with intermediate LGE transmurality (25–50%), where LGE alone predicts ~40–50% recovery, low-dose dobutamine cine CMR (5–10 mcg/kg/min) assesses beta-adrenergic contractile reserve of the remaining epicardial rim (≥2 mm increase in systolic wall thickening). Combining LGE (<50%) with positive low-dose dobutamine contractile reserve achieves the highest positive predictive value and specificity for post-revascularisation functional recovery.',
    incorrectOptionExplanations: {
      '0': 'Correct — low-dose dobutamine CMR (5–10 mcg/kg/min) resolves the 25–50% LGE grey zone with high specificity for contractile recovery.',
      '1': 'Adenosine tests perfusion reserve (ischaemia), not inotropic contractile reserve of hibernating myocardium.',
      '2': 'T2* measures myocardial iron deposition or haemorrhage, not viability.',
      '3': 'Mitral inflow assesses diastolic function, not regional systolic contractile reserve.',
      '4': 'Waiting 45 minutes post-contrast merely washes out gadolinium and degrades SNR without measuring contractile reserve.',
    },
    clinicalReasoningPathway:
      'Viability grey zone (25–50% LGE) -> Add low-dose dobutamine (5–10 mcg/kg/min) -> ≥2 mm systolic wall thickening = true contractile reserve (highest specificity).',
    clinicalPearl:
      'LGE <25% = high sensitivity for viability; Low-dose dobutamine CMR = high specificity (best tie-breaker in the 25–50% LGE grey zone).',
    examinationTrap:
      'Using high-dose dobutamine (40 mcg/kg/min) instead of low-dose (5–10 mcg/kg/min) when testing solely for contractile reserve in severe ischaemic HFrEF.',
    guidelineReferenceIds: ['scmr-2020-standardized-protocols'],
  }),

  buildCmrExpansionQuestion({
    num: 20,
    cmrCurriculumCategory: 'Myocarditis and inflammatory disease',
    subcategory: '2018 Updated Lake Louise Criteria',
    difficulty: 'Foundation',
    questionType: 'Diagnostic CMR criteria for acute myocarditis',
    diagnosticTitle: '2018 Updated Lake Louise Criteria (Dual T1 + T2 Parametric Mapping Approach)',
    clinicalVignette:
      'A 27-year-old man presents with acute pleuritic chest pain 5 days after a viral upper respiratory illness, hs-cTnI 2,400 ng/L, and normal coronary arteries. On 1.5 T CMR performed on day 3, he has regional elevated T2 relaxation time (64 ms; local cut-off >55 ms), elevated native T1 (1,120 ms; local cut-off >1,030 ms), elevated ECV (34%), and patchy subepicardial LGE in the basal-to-mid inferolateral wall. According to the 2018 Updated Lake Louise Criteria, what is required for a high-specificity CMR diagnosis of acute myocarditis?',
    options: [
      'Presence of at least ONE T2-based criterion (regional/global elevated T2 map OR T2-weighted oedema) AND at least ONE T1-based criterion (regional/global elevated native T1, elevated ECV, OR non-ischaemic LGE)',
      'Presence of pericardial effusion alone without any myocardial T1 or T2 abnormality',
      'Presence of strictly subendocardial territorial LGE with normal T2 mapping',
      'Global reduction in LVEF <35% is mandatory to meet Lake Louise Criteria',
      'Three out of three legacy criteria including early gadolinium enhancement ratio >4.0 are still strictly required',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The 2018 Updated Lake Louise Criteria (Ferreira et al., JACC; endorsed by ESC 2025 Myopericardial Guidelines) replaced the 2009 EGE-dependent criteria with a "2-out-of-2" tissue-marker framework: (1) T2-based marker of myocardial oedema (regional or global increase in T2 mapping time OR regional high T2w signal intensity) PLUS (2) T1-based marker of non-ischaemic myocardial injury (regional/global elevated native T1, elevated ECV, OR non-ischaemic subepicardial/mid-wall LGE). Pericardial effusion and LV systolic dysfunction are supportive criteria only—having both a T2 and a T1 criterion achieves ~88% sensitivity and ~96% specificity.',
    incorrectOptionExplanations: {
      '0': 'Correct — 2018 Updated Lake Louise Criteria require ≥1 T2 oedema criterion AND ≥1 T1 non-ischaemic injury criterion.',
      '1': 'Pericardial effusion and LV dysfunction are SUPPORTIVE criteria only and cannot establish myocarditis alone.',
      '2': 'Subendocardial territorial LGE with normal T2 indicates chronic ischaemic myocardial infarction, not acute myocarditis.',
      '3': 'Most uncomplicated acute myocarditis patients have preserved LVEF (>50%); LVEF drop is supportive, not required.',
      '4': 'Early gadolinium enhancement (EGE) was retired from the main 2018 criteria because quantitative T1/ECV/T2 mapping proved far more reproducible and sensitive.',
    },
    clinicalReasoningPathway:
      'Suspected acute myocarditis -> Check T2 criterion (T2 map ↑ or T2w ↑) + T1 criterion (Native T1 ↑, ECV ↑, or non-ischaemic LGE) -> Both present = Positive 2018 Updated Lake Louise Criteria.',
    clinicalPearl:
      '2018 Lake Louise = "1 T2 + 1 T1" (Oedema + Non-ischaemic injury). If only one is present, diagnosis is supportive/lower specificity; optimal timing is within 1–2 weeks of symptom onset!',
    examinationTrap:
      'Requiring EGE skeletal-muscle ratio >4.0 (from obsolete 2009 criteria) or ruling out myocarditis because LVEF is 58%.',
    guidelineReferenceIds: ['lake-louise-2018-myocarditis-cmr', 'esc-2025-myo-peri'],
  }),

  buildCmrExpansionQuestion({
    num: 21,
    cmrCurriculumCategory: 'Myocarditis and inflammatory disease',
    subcategory: 'Prognostic LGE Location in Myocarditis',
    difficulty: 'Advanced',
    questionType: 'Risk stratification in acute myocarditis',
    diagnosticTitle: 'Mid-Wall Anteroseptal LGE vs Subepicardial Inferolateral LGE Prognosis in Myocarditis',
    clinicalVignette:
      'Two 32-year-old men recover from uncomplicated viral myocarditis with preserved LVEF (56%) at 6 months. Patient A has persistent subepicardial LGE confined strictly to the basal inferolateral wall. Patient B has persistent linear mid-wall LGE involving the basal and mid anteroseptum. Based on the ITAMY registry and ESC 2025 Myopericardial Guidelines, which LGE pattern confers a significantly higher long-term risk of sudden cardiac death, ventricular arrhythmias, and progression to dilated cardiomyopathy?',
    options: [
      'Patient B — mid-wall anteroseptal LGE carries a markedly worse prognosis (higher cardiac death, ICD shocks, and heart failure hospitalisation) than isolated subepicardial inferolateral LGE',
      'Patient A — isolated inferolateral subepicardial LGE carries higher mortality than septal LGE',
      'Both patterns carry identical zero risk as long as LVEF is >50%',
      'Anteroseptal LGE in myocarditis always resolves completely by 4 weeks',
      'Persistent LGE without oedema after 6 months has no prognostic significance',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In the landmark ITAMY study (Aquaro et al.) and subsequent large multicentre myocarditis cohorts (reflected in ESC 2025 Myopericardial Guidelines), mid-wall ANTEROSEPTAL LGE—even with preserved LVEF—confers a significantly higher rate of cardiac death, resuscitated cardiac arrest, appropriate ICD shocks, and heart failure hospitalisation than isolated subepicardial inferolateral LGE (and frequently overlaps with genetic DSP/FLNC/LMNA cardiomyopathies presenting as "hot-phase" myocarditis!).',
    incorrectOptionExplanations: {
      '0': 'Correct — mid-wall anteroseptal LGE (and extensive/ring-like LGE) is the highest-risk LGE pattern in myocarditis.',
      '1': 'Isolated subepicardial inferolateral LGE with preserved LVEF has a comparatively favourable prognosis.',
      '2': 'Persistent LGE—especially septal or extensive—strongly predicts adverse arrhythmic outcomes even when LVEF is preserved.',
      '3': 'While acute T2 oedema resolves over weeks, replacement fibrosis (LGE) often persists at 6 months and indicates permanent scar.',
      '4': 'Persistent LGE at 6 months WITHOUT residual T2 oedema (definitive scar) actually predicts worse long-term outcomes than resolving acute oedema.',
    },
    clinicalReasoningPathway:
      'Myocarditis LGE location -> Inferolateral subepicardial (typical viral, lower risk) vs Anteroseptal mid-wall / ring-like (high arrhythmic risk + screen for genetic cardiomyopathy!).',
    clinicalPearl:
      'Septal or ring-like LGE in "myocarditis" = RED FLAG -> Higher SCD/VT risk AND trigger genetic testing (DSP, FLNC, LMNA, TTN) per ESC 2025!',
    examinationTrap:
      'Reassuring a patient with mid-wall anteroseptal LGE after myocarditis solely because LVEF is 56%.',
    guidelineReferenceIds: ['esc-2025-myo-peri', 'lake-louise-2018-myocarditis-cmr', 'esc-2023-cardiomyopathies'],
  }),

  buildCmrExpansionQuestion({
    num: 22,
    cmrCurriculumCategory: 'Myocarditis and inflammatory disease',
    subcategory: 'Cardiac Sarcoidosis on CMR',
    difficulty: 'Advanced',
    questionType: 'Infiltrative/granulomatous CMR features',
    diagnosticTitle: 'Typical CMR Phenotype and Multimodality Integration (CMR + FDG-PET) in Cardiac Sarcoidosis',
    clinicalVignette:
      'A 49-year-old man with pulmonary sarcoidosis presents with new Mobitz II second-degree AV block and non-sustained VT. CMR demonstrates multifocal, patchy mid-wall and subepicardial LGE involving the basal interventricular septum, RV septal insertion points extending continuously into the RV free wall ("hook sign"), and thinning of the basal septum with mildly elevated T2 (59 ms). How do CMR and ¹⁸F-FDG-PET complement each other in cardiac sarcoidosis?',
    options: [
      'CMR is the optimal initial test for detecting granulomatous scar/fibrosis (and stratifying SCD/arrhythmia risk via LGE extent), whereas dedicated myocardial-suppression ¹⁸F-FDG-PET specifically quantifies active myocardial inflammation to guide initiation and tapering of immunosuppressive therapy',
      'CMR can reliably exclude active sarcoid inflammation even without T2 mapping or FDG-PET',
      'Isolated absence of LGE on CMR guarantees zero need for further workup even with high-grade AV block and active systemic sarcoidosis',
      'Cardiac sarcoidosis LGE strictly respects a single epicardial coronary distribution and spares the basal septum',
      'Any LGE in cardiac sarcoidosis is a contraindication to ICD evaluation when LVEF is 42%',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Cardiac sarcoidosis classically produces patchy, multifocal, non-coronary LGE affecting the basal interventricular septum (explaining high-grade AV block), basal lateral wall, and RV free wall/septum ("hook sign") with basal septal thinning. CMR LGE is the most powerful predictor of sudden cardiac death and ventricular arrhythmias (even when LVEF >35%), whereas ¹⁸F-FDG-PET (with strict high-fat/low-carb + heparin myocardial glucose suppression) excels at quantifying active macrophage-rich granulomatous inflammation and tracking response to corticosteroids/methotrexate.',
    incorrectOptionExplanations: {
      '0': 'Correct — CMR excels at scar/fibrosis & arrhythmic risk stratification; FDG-PET excels at active inflammation quantification & immunosuppression monitoring.',
      '1': 'Standard LGE alone cannot reliably separate burned-out fibrotic scar from active inflammation without T2 mapping / FDG-PET.',
      '2': 'Although negative CMR carries a high negative predictive value, early purely inflammatory sarcoidosis without fibrosis can show FDG uptake before LGE develops.',
      '3': 'Cardiac sarcoidosis is characteristically patchy, multifocal, non-territorial, and classically involves the basal septum and RV.',
      '4': 'On the contrary, extensive LGE in cardiac sarcoidosis with LVEF >35% (or inducible VT/AV block) supports ICD consideration (HRS/ESC guidelines).',
    },
    clinicalReasoningPathway:
      'Basal septal thinning + patchy septal/RV "hook sign" LGE + AV block -> Cardiac sarcoidosis -> Pair CMR (scar/SCD risk) with FDG-PET (active inflammation/immunosuppression guide).',
    clinicalPearl:
      'Cardiac sarcoidosis "hook sign" = Basal anteroseptal LGE hooking continuously around the RV insertion into the RV free wall.',
    examinationTrap:
      'Treating burned-out LGE-only cardiac sarcoidosis with long-term high-dose steroids without verifying active inflammation on FDG-PET or T2 mapping.',
    guidelineReferenceIds: ['esc-2023-cardiomyopathies', 'esc-2025-myo-peri'],
  }),

  buildCmrExpansionQuestion({
    num: 23,
    cmrCurriculumCategory: 'Myocarditis and inflammatory disease',
    subcategory: 'Immune Checkpoint Inhibitor (ICI) Myocarditis',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Cardio-oncology CMR pitfalls',
    diagnosticTitle: 'Critical Limitation of LGE Sensitivity in Acute Immune Checkpoint Inhibitor (ICI) Myocarditis',
    clinicalVignette:
      'A 68-year-old man receiving nivolumab plus ipilimumab for metastatic melanoma presents 3 weeks into therapy with new complete RBBB, myositis (CK 3,200 U/L), myasthenic ptosis, and hs-cTnT 680 ng/L. Urgent CMR on day 2 shows LVEF 54%, globally elevated native T1 (1,115 ms at 1.5 T) and elevated T2 (62 ms), but COMPLETELY ABSENT late gadolinium enhancement (LGE). How should this CMR be interpreted?',
    options: [
      'A normal LVEF and ABSENCE of LGE do NOT exclude fulminant ICI myocarditis — >50% of early ICI myocarditis cases lack LGE, whereas abnormal native T1 and T2 mapping provide far higher sensitivity (initiate high-dose IV methylprednisolone immediately)',
      'Absence of LGE definitively rules out ICI myocarditis; continue nivolumab and ipilimumab safely',
      'ICI myocarditis requires LVEF <35% before holding immunotherapy or starting corticosteroids',
      'Elevated T1 and T2 without LGE are purely benign chemotherapy hydration effects',
      'Delay corticosteroids for 14 days to repeat CMR for LGE development',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In the international ICI Myocarditis Registry (Zhang et al., Eur Heart J), LGE was present in <50% of biopsy-proven or clinically definite ICI myocarditis cases—and ~50% had preserved LVEF! Quantitative T1 mapping (~78% sensitivity) and T2 mapping (~43% sensitivity) markedly outperform LGE alone in early diffuse T-cell-mediated myocarditis. Given the 25–50% fatality rate (especially in the triple-M overlap syndrome: Myocarditis + Myositis + Myasthenia gravis), NEVER let absent LGE or normal LVEF delay immediate ICI discontinuation and high-dose IV methylprednisolone (500–1,000 mg/day).',
    incorrectOptionExplanations: {
      '0': 'Correct — absent LGE and preserved LVEF are common in lethal ICI myocarditis; elevated T1/T2 mapping supports the diagnosis and immediate IV methylprednisolone is mandatory.',
      '1': 'Ruling out ICI myocarditis from negative LGE is a potentially fatal pitfall.',
      '2': 'Half of fatal ICI myocarditis cases present with preserved LVEF (dying from malignant heart block or ventricular arrhythmias).',
      '3': 'Concomitant troponin surge, new RBBB, myositis, ptosis, and elevated T1/T2 represent classic ICI triple-M syndrome.',
      '4': 'Delaying steroids in ICI myocarditis dramatically increases mortality.',
    },
    clinicalReasoningPathway:
      'ICI therapy + troponin + conduction disease + myositis/myasthenia -> CMR often LGE-negative early -> Rely on native T1/T2 mapping + clinical/biopsy diagnosis -> Immediate high-dose IV steroids & hold ICI.',
    clinicalPearl:
      'ICI Myocarditis ("Triple M": Myocarditis, Myositis, Myasthenia): ~50% have normal LVEF AND >50% lack LGE early -> T1 mapping is king, and NEVER delay IV methylprednisolone!',
    examinationTrap:
      'Using negative LGE on early CMR to clear a patient to continue immune checkpoint inhibitors.',
    guidelineReferenceIds: ['esc-2025-myo-peri', 'lake-louise-2018-myocarditis-cmr'],
  }),

  buildCmrExpansionQuestion({
    num: 24,
    cmrCurriculumCategory: 'Myocarditis and inflammatory disease',
    subcategory: 'Takotsubo Syndrome on CMR',
    difficulty: 'Foundation',
    questionType: 'MINOCA differential diagnosis',
    diagnosticTitle: 'Diagnostic CMR Signature of Takotsubo Syndrome in MINOCA',
    clinicalVignette:
      'A 66-year-old woman presents with acute chest pain, deep symmetrical anterior T-wave inversions, mild troponin elevation, and normal coronary arteries. CMR performed on day 3 reveals mid-to-apical circumferential akinesis extending across all three coronary territories, intense circumferential apical myocardial oedema on T2 mapping (68 ms at 1.5 T) and T2w-STIR, and COMPLETELY ABSENT late gadolinium enhancement (LGE). What is the diagnosis?',
    options: [
      'Takotsubo (stress) cardiomyopathy — circumferential non-coronary oedema and regional wall motion abnormality with ABSENCE of significant LGE',
      'Acute proximal LAD transmural myocardial infarction',
      'Chronic healed anterior myocardial scar',
      'Severe cardiac AL amyloidosis',
      'Endomyocardial fibrosis (Löffler endocarditis)',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The classic CMR triad of Takotsubo syndrome is: (1) typical circumferential regional wall motion abnormality (apical, mid-ventricular, or basal/inverted) crossing multiple coronary territories, (2) intense corresponding myocardial oedema on T2 mapping / T2w-STIR (reflecting acute catecholamine-mediated inflammation/stunning), and (3) ABSENCE of significant LGE (distinguishing it cleanly from both ischaemic MI [subendocardial/transmural LGE] and typical viral myocarditis [subepicardial/mid-wall LGE]).',
    incorrectOptionExplanations: {
      '0': 'Correct — circumferential non-territorial akinesis + intense apical T2 oedema + absent LGE is the classic CMR signature of Takotsubo syndrome.',
      '1': 'Transmural LAD infarction produces dense bright territorial subendocardial-to-transmural LGE.',
      '2': 'Chronic scar shows thinned myocardium with bright LGE and normal T2 (no oedema).',
      '3': 'Amyloidosis shows diffuse subendocardial/transmural LGE, markedly elevated native T1/ECV >40%, and concentric hypertrophy rather than acute apical T2 oedema without LGE.',
      '4': 'Endomyocardial fibrosis shows bright circumferential apical subendocardial LGE often overlaid by laminated apical thrombus ("double-V sign").',
    },
    clinicalReasoningPathway:
      'MINOCA CMR triad: Subendocardial LGE = MI; Subepicardial/mid-wall LGE + T2↑ = Myocarditis; Circumferential oedema + NO LGE = Takotsubo.',
    clinicalPearl:
      'Perform CMR early (within 1–2 weeks) in MINOCA before Takotsubo wall motion and T2 oedema normalise completely!',
    examinationTrap:
      'Scheduling CMR 6 weeks after a MINOCA presentation, by which time Takotsubo oedema and wall motion have completely normalised and the diagnosis is missed.',
    guidelineReferenceIds: ['scmr-2020-standardized-protocols', 'lake-louise-2018-myocarditis-cmr'],
  }),

  buildCmrExpansionQuestion({
    num: 25,
    cmrCurriculumCategory: 'Myocarditis and inflammatory disease',
    subcategory: 'Eosinophilic Myocarditis / Löffler Endocarditis',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Distinctive LGE phenotype',
    diagnosticTitle: 'CMR "Double-V Sign" of Endomyocardial Fibrosis / Eosinophilic Myocarditis',
    clinicalVignette:
      'A 52-year-old man with hypereosinophilic syndrome (peripheral eosinophils 4.8 × 10⁹/L) presents with progressive heart failure and preserved LVEF (55%). CMR reveals obliteration of both the LV and RV apices with bright, diffuse, non-coronary subendocardial LGE lining the apical endocardium, immediately bordered inward by a jet-black non-enhancing apical mural thrombus on long-TI EGE (creating three stacked layers at the apex: normal epicardium, bright subendocardial LGE, and black cavitary thrombus). What is this pathognomonic CMR sign?',
    options: [
      'The "Double-V sign" (three-layered apical appearance) characteristic of eosinophilic myocarditis / Löffler endomyocardial fibrosis',
      'Apical hypertrophic cardiomyopathy ("spade-like" cavity without subendocardial LGE or thrombus)',
      'Left ventricular non-compaction cardiomyopathy',
      'Isolated acute LAD infarction with microvascular obstruction',
      'Constrictive pericarditis with septal bounce',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Eosinophilic myocarditis / Löffler endocarditis (and tropical endomyocardial fibrosis) progresses through necrotic, thrombotic, and fibrotic stages, producing the pathognomonic apical "Double-V" three-layer sign on CMR: dark normal outer myocardium -> bright V-shaped subendocardial fibrotic LGE (not respecting coronary territories, often biventricular) -> jet-black V-shaped overlying apical thrombus on long-TI EGE.',
    incorrectOptionExplanations: {
      '0': 'Correct — bright non-territorial apical subendocardial LGE lined internally by dark apical thrombus ("Double-V sign") is classic for eosinophilic endomyocardial disease.',
      '1': 'Apical HCM causes massive apical muscular hypertrophy (>15 mm) with patchy mid-wall fibrosis, not bright circumferential endocardial fibrosis plus overlying thrombus.',
      '2': 'LVNC displays prominent deep hypertrabeculations (NC/C ratio >2.3) without biventricular subendocardial fibrotic obliteration.',
      '3': 'LAD MI respects the anterior/apical LV territory and does not produce symmetric biventricular non-territorial endomyocardial fibrosis.',
      '4': 'Constrictive pericarditis involves the outer pericardium, not inner subendocardial obliteration.',
    },
    clinicalReasoningPathway:
      'Hypereosinophilia + HFpEF + apical obliteration -> Bright non-territorial subendocardial LGE + dark internal thrombus ("Double-V") -> Eosinophilic/Löffler endomyocardial disease -> Corticosteroids + anticoagulation + treat eosinophilia.',
    clinicalPearl:
      'Non-coronary diffuse subendocardial LGE differential (only 3 big causes!): (1) Cardiac Amyloidosis, (2) Eosinophilic/Endomyocardial Fibrosis (apical Double-V + thrombus), (3) Systemic Sclerosis / Churg–Strauss vasculitis.',
    examinationTrap:
      'Mistaking apical obliteration from eosinophilic endomyocardial fibrosis on TTE for apical HCM—CMR immediately distinguishes muscular hypertrophy from bright subendocardial scar + black thrombus.',
    guidelineReferenceIds: ['esc-2025-myo-peri', 'esc-2023-cardiomyopathies'],
  }),

  buildCmrExpansionQuestion({
    num: 26,
    cmrCurriculumCategory: 'Myocarditis and inflammatory disease',
    subcategory: 'Hot-Phase Genetic Cardiomyopathy Mimicking Myocarditis',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Ring-like LGE and genetic red flags',
    diagnosticTitle: 'Circumferential "Ring-Like" Subepicardial LGE Suggesting Desmoplakin (DSP) / Filamin-C (FLNC) Cardiomyopathy',
    clinicalVignette:
      'A 24-year-old woman with curly hair and palmar keratoderma presents with her second episode of recurrent acute chest pain and troponin elevation ("recurrent myocarditis") despite normal coronary arteries. CMR demonstrates extensive circumferential ("ring-like") subepicardial-to-mid-wall LGE spanning >3 contiguous LV segments around the basal-to-mid circumference with mild LVEF reduction (46%) and frequent polymorphic PVCs. Which underlying condition should be strongly suspected and tested for?',
    options: [
      'Genetic arrhythmogenic left ventricular cardiomyopathy (non-dilated LV cardiomyopathy / ALVC) caused by a desmoplakin (DSP) or filamin-C (FLNC) variant presenting with recurrent "hot-phase" myocardial injury — mandate genetic testing, cascade family screening, and arrhythmic/ICD risk stratification',
      'Self-limited benign recurrent Coxsackie B viral myocarditis requiring no follow-up or genetic testing',
      'Classic X-linked Anderson–Fabry disease',
      'Isolated hypertensive heart disease',
      'Benign athletic cardiac adaptation',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Recurrent myocarditis-like episodes ("hot phases" of troponin release + chest pain), especially with extensive circumferential "ring-like" subepicardial/mid-wall LV LGE (≥3 contiguous segments in a short-axis slice) and ectodermal clues (curly/woolly hair, palmoplantar keratoderma — Carvajal/DSP phenotype), are hallmarks of desmoplakin (DSP) or filamin-C (FLNC) arrhythmogenic cardiomyopathy (classified under Non-Dilated Left Ventricular Cardiomyopathy [NDLVC] in ESC 2023 Cardiomyopathy Guidelines). These genotypes carry very high sudden cardiac death risk even with LVEF >35%!',
    incorrectOptionExplanations: {
      '0': 'Correct — recurrent "hot-phase" myocarditis + ring-like subepicardial LGE (+ cutaneous/hair signs) strongly indicates DSP/FLNC genetic cardiomyopathy requiring genetics & SCD risk assessment.',
      '1': 'Labeling ring-like LGE with recurrent myocarditis as benign viral myocarditis misses a lethal arrhythmogenic genetic cardiomyopathy.',
      '2': 'Fabry disease produces low native T1 and focal basal inferolateral mid-wall LGE with concentric LVH, not recurrent troponin flares with ring-like LGE and curly hair/keratoderma.',
      '3': 'Hypertension does not cause recurrent myocarditis flares with circumferential subepicardial ring-like LGE in a 24-year-old.',
      '4': 'Ring-like subepicardial LGE is strictly pathological and contraindicates competitive endurance sports.',
    },
    clinicalReasoningPathway:
      'Recurrent myocarditis + ring-like LGE (≥3 contiguous segments) + PVCs/curly hair -> Suspect DSP / FLNC NDLVC -> Perform genetic panel + family screening + ESC 2023 high-risk genotype ICD evaluation.',
    clinicalPearl:
      'Ring-like subepicardial LGE = Think DSP or FLNC cardiomyopathy (and check family history + genetics per ESC 2023 & ESC 2025)!',
    examinationTrap:
      'Waiting until LVEF drops below 35% to consider arrhythmic risk in a DSP/FLNC ring-like LGE carrier.',
    guidelineReferenceIds: ['esc-2023-cardiomyopathies', 'esc-2025-myo-peri'],
  }),

  buildCmrExpansionQuestion({
    num: 27,
    cmrCurriculumCategory: 'Myocarditis and inflammatory disease',
    subcategory: 'Timing of Follow-Up CMR & Return to Sport',
    difficulty: 'Advanced',
    questionType: 'Post-myocarditis surveillance (ESC 2025)',
    diagnosticTitle: 'Follow-Up CMR Role in Confirming Inflammation Resolution Before Return to Exercise After Myocarditis',
    clinicalVignette:
      'A 29-year-old competitive cyclist suffered acute biopsy/CMR-confirmed viral myocarditis (initial LVEF 50%, elevated T2 63 ms, small subepicardial inferolateral LGE). He is completely asymptomatic on low-dose beta-blocker and asks when he can safely return to intensive competitive endurance training. According to ESC 2025 Myopericardial Guidelines, what is the role of follow-up CMR?',
    options: [
      'Restrict moderate-to-high-intensity exercise during the acute inflammatory phase (typically 3–6 months, individualised), then perform follow-up CMR (plus Holter, troponin, and exercise ECG) to verify normalisation of LVEF, complete resolution of T2 myocardial oedema, and stability/absence of extensive high-risk LGE before clearing return to competitive sport',
      'Clear immediate return to maximal marathon racing at 2 weeks once troponin normalises without repeat CMR',
      'Repeat CMR is never useful because T2 oedema never resolves after myocarditis',
      'Permanently ban all physical activity for life if even a 2% subepicardial inferolateral LGE spot persists',
      'Use coronary CT angiography instead of CMR to confirm resolution of myocardial oedema',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'ESC 2025 Myopericardial Guidelines emphasise individualised exercise restriction during active myocardial inflammation followed by comprehensive reassessment (biomarkers, 24 h Holter, exercise stress ECG, and follow-up CMR at ~3–6 months). Resolution of T2 oedema and normalisation of LVEF confirm healing of active inflammation; persistent extensive or septal LGE warrants ongoing surveillance and careful shared decision-making regarding high-intensity competitive sports.',
    incorrectOptionExplanations: {
      '0': 'Correct — follow-up CMR verifies resolution of T2 oedema and recovery of LVEF alongside ambulatory ECG/exercise testing before resuming intensive competitive exercise.',
      '1': 'Resuming intense endurance sport during active myocardial inflammation accelerates viral replication, necrosis, and lethal arrhythmias.',
      '2': 'T2 myocardial oedema typically resolves completely within 1–6 months, making T2 mapping ideal to document inflammatory resolution.',
      '3': 'A small isolated inferolateral scar with normal LVEF, resolved T2 oedema, and zero arrhythmias on Holter/exercise testing does NOT automatically mandate lifelong ban from all exercise.',
      '4': 'CCTA evaluates coronary anatomy, not myocardial T2 oedema.',
    },
    clinicalReasoningPathway:
      'Acute myocarditis -> Abstain from intense exercise during active phase -> Follow-up CMR (check T2 normalisation + LVEF + LGE extent) + Holter + exercise ECG -> Individualised return-to-play clearance.',
    clinicalPearl:
      'Follow-up CMR after myocarditis: T2 oedema GONE + LVEF normal + no arrhythmias = safe healing; Persistent T2 oedema = ongoing active inflammation (continue restriction/evaluate chronic myocarditis).',
    examinationTrap:
      'Clearing an athlete back to competitive training at 2–4 weeks solely because symptoms and hs-cTn resolved while T2 myocardial oedema remains active.',
    guidelineReferenceIds: ['esc-2025-myo-peri', 'lake-louise-2018-myocarditis-cmr'],
  }),

  buildCmrExpansionQuestion({
    num: 28,
    cmrCurriculumCategory: 'Cardiomyopathies and infiltrative disease',
    subcategory: 'Hypertrophic Cardiomyopathy (HCM) SCD Risk',
    difficulty: 'Foundation',
    questionType: 'HCM LGE risk threshold (AHA/ACC 2024 & ESC 2023)',
    diagnosticTitle: 'Extensive LGE (≥15% LV Mass) and Apical Aneurysm as Major HCM Sudden Cardiac Death Risk Modifiers',
    clinicalVignette:
      'A 44-year-old man with non-obstructive hypertrophic cardiomyopathy (maximal septal wall thickness 22 mm, LVEF 62%, no prior syncope or family history of SCD) undergoes CMR. Quantitative LGE analysis reveals patchy mid-wall fibrosis comprising 21% of total LV myocardial mass, plus a previously unrecognised small thin-walled LV apical aneurysm. Based on the 2024 AHA/ACC HCM and 2023 ESC Cardiomyopathy Guidelines, how do these CMR findings impact primary-prevention ICD decision-making?',
    options: [
      'Both extensive LGE (≥15% of LV mass) and an LV apical aneurysm are major independent SCD risk modifiers that strongly favour primary-prevention ICD implantation after shared decision-making (AHA/ACC Class IIa)',
      'LGE extent has no value in HCM unless LVEF falls below 35%',
      'An LV apical aneurysm in HCM is a benign anatomical variant that reduces sudden death risk',
      'Extensive LGE ≥15% is a contraindication to ICD implantation because defibrillation fails',
      'Only septal thickness ≥35 mm warrants ICD consideration in HCM',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'CMR is Class I recommended in all HCM patients at baseline because it detects three high-risk markers frequently missed by echocardiography: (1) extensive replacement fibrosis LGE ≥15% of LV mass (Chan et al. — ~2-fold higher SCD risk even in low conventional-score patients), (2) LV apical aneurysm (high risk of both monomorphic VT/SCD AND apical thromboembolism -> also consider anticoagulation!), and (3) accurate maximal wall thickness (≥30 mm) or end-stage LVEF <50%. Under AHA/ACC 2024 HCM guidelines, apical aneurysm and extensive LGE ≥15% support Class IIa ICD consideration (and ESC 2023 uses them to resolve intermediate/borderline HCM Risk-SCD scores).',
    incorrectOptionExplanations: {
      '0': 'Correct — LGE ≥15% LV mass and LV apical aneurysm are major CMR SCD risk markers supporting primary-prevention ICD consideration (and anticoagulation evaluation for apical aneurysm).',
      '1': 'Most HCM sudden cardiac deaths occur with preserved LVEF (>50%); LGE ≥15% stratifies SCD risk specifically in preserved-EF HCM.',
      '2': 'HCM apical aneurysms (usually mid-ventricular obstruction phenotype) carry high rates of both malignant VT and thromboembolic stroke.',
      '3': 'Extensive fibrosis increases ventricular arrhythmia risk and is an indication for—not a contraindication to—ICD protection.',
      '4': 'The massive LVH threshold in HCM is ≥30 mm (not 35 mm), and LGE ≥15% + apical aneurysm independently elevate risk even when wall thickness is 22 mm.',
    },
    clinicalReasoningPathway:
      'HCM baseline CMR -> Quantify max wall thickness (≥30 mm), LVEF (<50%), LGE % (≥15% LV mass), and inspect apex for apical aneurysm/thrombus -> Guides ICD + anticoagulation.',
    clinicalPearl:
      'HCM CMR Big Four SCD flags: Max wall ≥30 mm | LVEF <50% | LGE ≥15% LV mass | LV apical aneurysm (also check apical aneurysm for thrombus -> anticoagulate!).',
    examinationTrap:
      'Relying solely on TTE in HCM and missing a small LV apical aneurysm or >15% replacement fibrosis.',
    guidelineReferenceIds: ['aha-acc-2024-hcm', 'esc-2023-cardiomyopathies'],
  }),

  buildCmrExpansionQuestion({
    num: 29,
    cmrCurriculumCategory: 'Cardiomyopathies and infiltrative disease',
    subcategory: 'Cardiac Amyloidosis CMR Hallmarks',
    difficulty: 'Foundation',
    questionType: 'Infiltrative cardiomyopathy tissue characterisation',
    diagnosticTitle: 'Abnormal Myocardial-Blood Nulling Kinetics, Global Subendocardial LGE, and Markedly Elevated ECV in Cardiac Amyloidosis',
    clinicalVignette:
      'A 73-year-old man with carpal tunnel syndrome, low-voltage ECG, and concentric LV wall thickening (16 mm) undergoes CMR. On the Look-Locker TI scout, the myocardium nulls BEFORE the LV blood pool (abnormal reversal of normal nulling order). LGE images show diffuse circumferential subendocardial-to-transmural enhancement with a characteristically dark blood pool, native T1 is markedly elevated (1,155 ms at 1.5 T), and ECV is 52%. What is the diagnosis and next mandatory step to distinguish AL from ATTR amyloidosis?',
    options: [
      'Cardiac amyloidosis — CMR cannot definitively distinguish AL from ATTR amyloidosis alone; immediately perform serum/urine immunofixation + serum free light chains (to exclude AL amyloidosis) paired with bone-avid nuclear scintigraphy (⁹⁹ᵐTc-DPD/PYP/HMDP)',
      'Definitive wild-type ATTR amyloidosis — start tafamidis immediately without checking serum free light chains',
      'Definitive AL amyloidosis — initiate chemotherapy without monoclonal protein testing or biopsy',
      'Anderson–Fabry disease — start migalastat immediately',
      'Hypertensive heart disease — uptitrate amlodipine alone',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Cardiac amyloidosis produces a virtually pathognomonic CMR triad: (1) abnormal TI scout nulling order (myocardium nulls BEFORE or simultaneously with blood pool due to massive rapid gadolinium uptake into amyloid interstitial fibrils and rapid blood washout), (2) diffuse non-territorial circumferential subendocardial or transmural LGE with dark blood pool (and atrial/RV LGE), and (3) severely elevated native T1 and ECV (typically >40%, often 45–60%). Crucially, although transmural LGE/higher LV mass tilt slightly toward ATTR and higher T2/native T1 toward AL, CMR CANNOT definitively separate AL from ATTR—monoclonal protein testing (sFLC + SPEP/UPEP with immunofixation) and DPD/PYP scintigraphy are MANDATORY!',
    incorrectOptionExplanations: {
      '0': 'Correct — pathognomonic amyloid CMR triad, followed immediately by monoclonal protein exclusion (AL) + DPD/PYP scintigraphy (ATTR) per ASNC/SCMR/ESC guidelines.',
      '1': 'Missing AL amyloidosis (a haematologic emergency) by skipping free light chains/immunofixation is fatal; moreover, ~20% of AL patients can show mild-to-moderate DPD/PYP uptake!',
      '2': 'CMR cannot prove AL vs ATTR without monoclonal protein testing and histology/scintigraphy.',
      '3': 'Anderson–Fabry disease exhibits LOW native T1 (sphingolipid storage) and normal ECV (~25%), the exact opposite of amyloidosis.',
      '4': 'Hypertensive LVH has normal/mildly elevated T1, ECV <30%, normal nulling kinetics, and absent diffuse subendocardial LGE.',
    },
    clinicalReasoningPathway:
      'Myocardium nulls before blood pool + diffuse circumferential LGE + ECV 52% -> Cardiac amyloidosis -> Immediately order sFLC + SPEP/UPEP IFE + Tc-DPD/PYP scan.',
    clinicalPearl:
      'In normal hearts, blood nulls FIRST, myocardium nulls SECOND. In cardiac amyloidosis, myocardium nulls BEFORE blood pool — and ECV >40% is the hallmark quantitative signature!',
    examinationTrap:
      'Using CMR (or bone scintigraphy alone without checking serum/urine free light chains and immunofixation) to diagnose ATTR amyloidosis.',
    guidelineReferenceIds: ['asnc-scmr-2019-amyloidosis-imaging', 'esc-2023-cardiomyopathies'],
  }),

  buildCmrExpansionQuestion({
    num: 30,
    cmrCurriculumCategory: 'Cardiomyopathies and infiltrative disease',
    subcategory: 'Anderson–Fabry Disease on CMR',
    difficulty: 'Advanced',
    questionType: 'Storage cardiomyopathy T1 mapping & LGE',
    diagnosticTitle: 'Low Native T1 and Basal Inferolateral Mid-Wall LGE ("Pseudo-Normalisation") in Anderson–Fabry Disease',
    clinicalVignette:
      'A 47-year-old man with unexplained concentric LV hypertrophy (15 mm), proteinuria, and acroparesthesia undergoes 1.5 T CMR. Global septal native T1 is markedly REDUCED at 875 ms (normal 950–1,030 ms), ECV is normal (25%), and LGE reveals a focal mid-wall stripe in the basal inferolateral wall—where regional native T1 is paradoxically "normal" at 995 ms with mildly elevated T2 (58 ms). What is the diagnosis and explanation for the normal T1 in the basal inferolateral wall?',
    options: [
      'Anderson–Fabry disease — intracellular glycosphingolipid (Gb3) lowers global myocardial native T1 while keeping ECV normal, whereas focal replacement fibrosis and inflammation in the basal inferolateral wall raise local T1 back into the normal range ("pseudo-normalisation")',
      'Cardiac ATTR amyloidosis with early focal lateral sparing',
      'Iron-overload cardiomyopathy (haemochromatosis) because iron is the only cause of low native T1',
      'Classic sarcomeric MYBPC3 hypertrophic cardiomyopathy',
      'Acute LCx myocardial infarction',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Anderson–Fabry disease (X-linked α-galactosidase A deficiency) is one of only TWO major cardiac causes of LOW native T1 (the other is myocardial iron overload, distinguished easily by T2* <20 ms!). Intracellular glycosphingolipid (Gb3) accumulates inside myocytes, lowering native T1 (often <900 ms at 1.5 T) while leaving extracellular volume (ECV) normal (~25%). As disease advances, focal inflammation and replacement fibrosis classically develop in the basal inferolateral mid-wall (producing LGE and elevated T2), which drives local T1 upward back into the normal range ("pseudo-normalisation").',
    incorrectOptionExplanations: {
      '0': 'Correct — low septal native T1 + normal ECV + basal inferolateral mid-wall LGE with local T1 pseudo-normalisation is the textbook CMR profile of Anderson–Fabry disease.',
      '1': 'Amyloidosis dramatically ELEVATES both native T1 and ECV (>40%), the exact opposite of Fabry.',
      '2': 'Both iron overload AND Fabry disease lower native T1; however, Fabry has normal T2* (>20 ms) and concentric LVH + basal inferolateral LGE.',
      '3': 'Sarcomeric HCM causes normal-to-elevated native T1, asymmetric septal LVH, and RV insertion-point / septal LGE.',
      '4': 'LCx MI produces subendocardial-to-transmural LGE and elevated (not low) native T1.',
    },
    clinicalReasoningPathway:
      'Concentric LVH + LOW native T1 (<900 ms at 1.5 T) + normal ECV + basal inferolateral mid-wall LGE -> Anderson–Fabry disease -> Confirm with α-Gal A enzyme activity (males) and GLA genetics (both sexes!).',
    clinicalPearl:
      'Only TWO big causes of LOW native T1 on CMR: (1) Anderson–Fabry disease (normal T2*, LVH, basal inferolateral LGE) and (2) Myocardial Iron Overload (low T2* <20 ms)!',
    examinationTrap:
      'Placing the native T1 ROI strictly inside the fibrotic basal inferolateral LGE zone in Fabry disease and missing the low T1 due to fibrosis "pseudo-normalisation" (always measure septal native T1!).',
    guidelineReferenceIds: ['scmr-eacvi-2017-mapping-consensus', 'esc-2023-cardiomyopathies'],
  }),
];
