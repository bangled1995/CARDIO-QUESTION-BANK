/**
 * Phase 7D — Cardiac MRI (CMR) Expansion Batch 03 (Items 31–45 of 45)
 * Exact Blueprint Gaps:
 * - Cardiomyopathies and infiltrative disease:     +5 of 8 (items 31–35)
 * - T1, T2, T2* mapping and ECV:                   +6 of 6 (items 36–41)
 * - Pericardial, congenital and valvular disease:  +1 of 1 (item 42)
 * - Stress perfusion and clinical indications:     +3 of 3 (items 43–45)
 */

import type { CmrPilotQuestionRecord } from '../../../src/types/cmr.ts';
import { buildCmrExpansionQuestion } from './helpers.ts';

export const CMR_EXPANSION_BATCH_03: CmrPilotQuestionRecord[] = [
  buildCmrExpansionQuestion({
    num: 31,
    cmrCurriculumCategory: 'Cardiomyopathies and infiltrative disease',
    subcategory: 'Dilated Cardiomyopathy Mid-Wall Septal LGE',
    difficulty: 'Foundation',
    questionType: 'Arrhythmic risk stratification in DCM',
    diagnosticTitle: 'Prognostic Impact of Linear Mid-Wall Septal LGE in Non-Ischaemic Dilated Cardiomyopathy',
    clinicalVignette:
      'A 54-year-old man with non-ischaemic dilated cardiomyopathy (LVEF 38%, NYHA class II on full quadruple GDMT, normal coronary angiogram) undergoes CMR. LGE demonstrates a prominent linear mid-wall stripe of replacement fibrosis spanning the basal and mid interventricular septum (6% LV mass). Based on Gulati et al., Halliday et al., and ESC 2023 Cardiomyopathy Guidelines, what is the primary clinical implication of mid-wall septal LGE?',
    options: [
      'Mid-wall septal LGE independently predicts a markedly increased risk of sudden cardiac death, malignant ventricular arrhythmias, and all-cause mortality across all LVEF strata (including LVEF >35%) and lowers response to CRT if located at the LV lead pacing site',
      'Mid-wall septal LGE is a completely benign artefact of slow septal perfusion with zero arrhythmic risk',
      'Presence of mid-wall LGE proves occult proximal LAD transmural myocardial infarction',
      'Mid-wall LGE predicts superior LVEF normalisation compared with LGE-negative DCM',
      'Mid-wall LGE contraindicates beta-blocker and ARNI therapy',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Linear mid-wall septal LGE occurs in ~30% of non-ischaemic DCM patients and is one of the strongest independent predictors of sudden cardiac death, appropriate ICD shocks, cardiovascular death, and reduced reverse-remodelling probability—even when LVEF is >35% (ESC 2023 Cardiomyopathy Guidelines specifically incorporate myocardial LGE alongside high-risk genotypes LMNA/FLNC/RBM20/DSP/PLN/TMEM43 when evaluating primary-prevention ICD in DCM with LVEF 35–50%).',
    incorrectOptionExplanations: {
      '0': 'Correct — mid-wall septal LGE powerfully increases SCD/VT risk independent of LVEF and predicts lower reverse remodelling.',
      '1': 'Mid-wall septal LGE represents true collagenous replacement fibrosis serving as a re-entrant ventricular tachycardia substrate.',
      '2': 'Ischaemic LAD infarction always involves the subendocardium; strict mid-wall septal fibrosis sparing the subendocardium is non-ischaemic.',
      '3': 'Absence of LGE (not presence of LGE) predicts higher likelihood of LVEF recovery/reverse remodelling on GDMT.',
      '4': 'Full quadruple GDMT remains Class I mandatory in DCM regardless of LGE.',
    },
    clinicalReasoningPathway:
      'Non-ischaemic DCM + linear mid-wall septal LGE -> High SCD/VT risk even if LVEF 35–50% -> Combine with genetic panel + NSVT/syncope per ESC 2023 ICD guidance.',
    clinicalPearl:
      'In DCM, LGE presence (especially septal or ring-like) stratifies SCD risk far better than LVEF alone; absent LGE predicts better reverse remodelling!',
    examinationTrap:
      'Assuming LVEF >35% automatically guarantees low sudden death risk in a DCM patient with prominent mid-wall septal LGE.',
    guidelineReferenceIds: ['esc-2023-cardiomyopathies', 'scmr-2020-standardized-protocols'],
  }),

  buildCmrExpansionQuestion({
    num: 32,
    cmrCurriculumCategory: 'Cardiomyopathies and infiltrative disease',
    subcategory: 'Left Ventricular Hypertrabeculation (LVNC)',
    difficulty: 'Advanced',
    questionType: 'CMR Petersen & Jacquier diagnostic criteria',
    diagnosticTitle: 'Avoiding Overdiagnosis of Left Ventricular Hypertrabeculation on CMR (Petersen Criteria & ESC 2023)',
    clinicalVignette:
      'A 31-year-old asymptomatic woman with a completely normal ECG, normal LVEF (62%), normal LV volumes, normal native T1, and absent LGE undergoes CMR for an incidental echocardiographic finding of prominent apical trabeculations. On end-diastolic long-axis cine, the ratio of non-compacted to compacted myocardium (NC/C ratio) measures 2.4 in a single apical segment, while non-compacted mass is 16% of total LV mass. According to ESC 2023 Cardiomyopathy Guidelines and Petersen/Jacquier CMR criteria, how should this be classified?',
    options: [
      'Isolated physiological/morphological LV hypertrabeculation (NOT a standalone cardiomyopathy diagnosis in the absence of LV dysfunction, dilatation, LGE, arrhythmias, or pathogenic genotype — avoid unnecessary anticoagulation or ICD)',
      'Definitive lethal LV non-compaction cardiomyopathy mandating immediate lifelong warfarin and primary-prevention ICD',
      'Acute eosinophilic endomyocardial fibrosis',
      'Apical hypertrophic cardiomyopathy requiring septal myectomy',
      'Arrhythmogenic right ventricular cardiomyopathy',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'While Petersen et al. proposed an end-diastolic NC/C ratio >2.3 in any long-axis view (and Jacquier >20% trabeculated LV mass), large population studies (MESA / UK Biobank) revealed that >15–40% of healthy individuals, athletes, and pregnant women exceed NC/C >2.3 with zero adverse prognosis! Accordingly, the 2023 ESC Cardiomyopathy Guidelines retired "LVNC" as a distinct standalone cardiomyopathy—reclassifying it as a morphological trait ("LV hypertrabeculation") that carries clinical risk ONLY when accompanied by systolic dysfunction/dilatation (DCM/NDLVC), LGE, arrhythmias, or a pathogenic genetic variant.',
    incorrectOptionExplanations: {
      '0': 'Correct — ESC 2023 classifies hypertrabeculation as a morphological trait; when isolated with normal LVEF, normal volumes, and no LGE/arrhythmias/mutation, prognosis is benign.',
      '1': 'Empiric anticoagulation or ICD in an asymptomatic patient with normal LVEF (62%) and isolated hypertrabeculation causes net harm.',
      '2': 'Eosinophilic EMF causes apical obliteration with bright subendocardial LGE and apical thrombus, not healthy hypertrabeculation without LGE.',
      '3': 'Apical HCM features thick compacted apical wall (>15 mm), not thin compacted wall with prominent trabeculations.',
      '4': 'ARVC affects the RV/subepicardial LV, not benign isolated apical LV trabeculation with normal volumes.',
    },
    clinicalReasoningPathway:
      'Prominent LV trabeculations (NC/C >2.3) -> Check LVEF, LV size, LGE, ECG/Holter, family history -> All normal = benign physiological hypertrabeculation trait (ESC 2023).',
    clinicalPearl:
      'ESC 2023 update: "LVNC" is no longer a standalone cardiomyopathy — report as "LV hypertrabeculation" and let LVEF, LGE, arrhythmia, and genetics govern prognosis!',
    examinationTrap:
      'Anticoagulating or restricting exercise in a healthy young adult solely because a single apical segment had an NC/C ratio of 2.4.',
    guidelineReferenceIds: ['esc-2023-cardiomyopathies', 'scmr-2020-standardized-postprocessing'],
  }),

  buildCmrExpansionQuestion({
    num: 33,
    cmrCurriculumCategory: 'Cardiomyopathies and infiltrative disease',
    subcategory: 'HCM Phenocopies — Danon & PRKAG2 vs Sarcomeric HCM',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Phenocopy differentiation on CMR',
    diagnosticTitle: 'CMR Features Suggesting Glycogen Storage Phenocopies (Danon Disease / LAMP2) vs Classic Sarcomeric HCM',
    clinicalVignette:
      'A 19-year-old male presents with massive concentric LV hypertrophy (wall thickness 32 mm), ventricular pre-excitation (short PR interval with delta waves), elevated serum CK/transaminases, and mild skeletal myopathy. CMR demonstrates extreme concentric LVH with extensive, confluent subendocardial-to-transmural mid-wall LGE sparing the mid-interventricular septum while heavily involving the entire LV free wall and apex. Which HCM phenocopy is most strongly suggested?',
    options: [
      'Danon disease (X-linked LAMP2 deficiency) — carries rapid progression to end-stage heart failure and malignant arrhythmias requiring early transplant/ICD evaluation',
      'Wild-type transthyretin (ATTRwt) cardiac amyloidosis',
      'Physiological adolescent athlete’s heart',
      'Isolated hypertensive remodelling',
      'Chronic inferior myocardial infarction',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Danon disease (X-linked LAMP2 lysosomal-associated membrane protein-2 deficiency) presents in adolescent/young adult males with massive concentric LVH (often >30 mm), WPW pre-excitation, skeletal myopathy/elevated CK/AST/ALT, and characteristically extensive, confluent LV free-wall/apical LGE that frequently SPARES the mid-interventricular septum. Unlike typical sarcomeric HCM, males with Danon disease rapidly deteriorate to refractory heart failure or lethal arrhythmias (often refractory to standard ICD shocks) by their 20s, requiring early advanced HF/heart transplant referral.',
    incorrectOptionExplanations: {
      '0': 'Correct — young male + massive concentric LVH + WPW pre-excitation + elevated CK + massive free-wall LGE sparing mid-septum = Danon (LAMP2) disease.',
      '1': 'Wild-type ATTR amyloidosis affects elderly adults (>65–70 years), never 19-year-olds with WPW and elevated CK.',
      '2': 'Athlete’s heart never produces 32 mm LVH or extensive confluent LV LGE.',
      '3': 'Essential hypertension does not cause 32 mm hypertrophy, WPW, elevated CK, and massive free-wall LGE at age 19.',
      '4': 'Chronic inferior MI is territorial and causes wall thinning, not 32 mm concentric hypertrophy.',
    },
    clinicalReasoningPathway:
      'Young male + massive LVH + WPW + skeletal myopathy/high CK -> Suspect LAMP2 (Danon) or PRKAG2 glycogen storage phenocopy -> Rapid genetic confirmation + early advanced HF/transplant pathway.',
    clinicalPearl:
      'LVH + Pre-excitation (WPW) = Think storage phenocopies: Danon (LAMP2, young male, massive LGE, high CK, lethal HF) or PRKAG2 (conduction block, mild/late LGE) or Pompe/mitochondrial.',
    examinationTrap:
      'Calculating a standard HCM Risk-SCD score in Danon disease or Fabry disease—the HCM Risk-SCD calculator is strictly INVALID in metabolic/infiltrative HCM phenocopies!',
    guidelineReferenceIds: ['esc-2023-cardiomyopathies', 'aha-acc-2024-hcm'],
  }),

  buildCmrExpansionQuestion({
    num: 34,
    cmrCurriculumCategory: 'Cardiomyopathies and infiltrative disease',
    subcategory: 'HCM Structural Mitral & Pre-Myectomy Planning',
    difficulty: 'Advanced',
    questionType: 'Anatomical surgical planning in obstructive HCM',
    diagnosticTitle: 'CMR Identification of Anomalous Papillary Muscles and Elongated Mitral Leaflets Before Septal Reduction Therapy',
    clinicalVignette:
      'A 51-year-old woman with obstructive HCM (resting LVOT gradient 68 mmHg, NYHA class III despite maximally tolerated metoprolol and mavacamten intolerance) is referred for septal reduction therapy. CMR shows maximal basal septal thickness of only 16 mm, markedly elongated anterior mitral valve leaflet (34 mm), and anomalous direct insertion of the anterolateral papillary muscle head directly into the body of the anterior mitral leaflet without intervening chordae. How does this CMR finding guide procedural selection?',
    options: [
      'Favours surgical septal myectomy WITH concomitant papillary muscle realignment / mitral leaflet intervention rather than alcohol septal ablation (which cannot correct anomalous papillary muscle insertion or severe leaflet elongation)',
      'Mandates alcohol septal ablation because septal thickness is only 16 mm',
      'Proves the obstruction is purely due to severe calcific aortic valve stenosis',
      'Indicates transcatheter edge-to-edge mitral repair alone without addressing the septum',
      'Contraindicates any surgical intervention permanently',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'CMR provides unmatched 3D visualisation of the mitral subvalvular apparatus in HCM—identifying elongated anterior mitral leaflets (>30 mm), apically displaced/bifid papillary muscles, and direct anomalous papillary muscle insertion into the anterior mitral leaflet. Alcohol septal ablation only induces a basal septal scar and FAILS to abolish mid-cavity/LVOT obstruction driven by anomalous papillary muscle insertion or severe intrinsic mitral abnormalities (and risks complete heart block/VSD when septal thickness is modest at 15–16 mm). Per AHA/ACC 2024 HCM guidelines, surgical myectomy plus papillary muscle release/mitral repair at an experienced centre is clearly preferred.',
    incorrectOptionExplanations: {
      '0': 'Correct — anomalous papillary muscle insertion into the AML + modest 16 mm septum strongly favours surgical myectomy + papillary muscle surgery over alcohol septal ablation.',
      '1': 'Modest septal thickness (~15–16 mm) and anomalous papillary muscle insertion are classic contraindications/poor-response predictors for alcohol septal ablation.',
      '2': 'Direct papillary-to-AML insertion causes dynamic subvalvular/LVOT obstruction, not valvular aortic stenosis.',
      '3': 'Dedicated surgical correction of both the septum and anomalous papillary muscle is the Class I gold standard in low-surgical-risk patients.',
      '4': 'Surgery is specifically indicated and highly effective for this anatomy.',
    },
    clinicalReasoningPathway:
      'Obstructive HCM pre-SRT CMR -> Evaluate basal septum thickness + papillary muscle insertion + AML length -> Anomalous papillary muscle insertion = Surgery (myectomy + subvalvular repair), NOT alcohol ablation!',
    clinicalPearl:
      'CMR before septal reduction therapy catches anomalous papillary muscles directly inserting into the anterior mitral leaflet—a surgical anatomy that alcohol septal ablation CANNOT fix!',
    examinationTrap:
      'Referring a patient with a 16 mm septum and direct papillary muscle-to-AML insertion for alcohol septal ablation.',
    guidelineReferenceIds: ['aha-acc-2024-hcm', 'esc-2023-cardiomyopathies'],
  }),

  buildCmrExpansionQuestion({
    num: 35,
    cmrCurriculumCategory: 'Cardiomyopathies and infiltrative disease',
    subcategory: 'Iron Overload Cardiomyopathy (T2*)',
    difficulty: 'Foundation',
    questionType: 'Quantitative T2* iron stratification',
    diagnosticTitle: 'Myocardial T2* Thresholds Guiding Intensive Iron Chelation in Thalassaemia Major',
    clinicalVignette:
      'A 26-year-old man with transfusion-dependent beta-thalassaemia major (asymptomatic, normal LVEF 58% on echocardiography) undergoes routine surveillance 1.5 T CMR with multi-echo gradient-echo T2* mapping of the mid-ventricular septum. His myocardial T2* measures 8.2 ms. What is the severity of myocardial iron loading and its immediate clinical implication?',
    options: [
      'Severe myocardial iron overload (T2* <10 ms) — carries a ~47% 1-year risk of acute heart failure/arrhythmia despite currently normal LVEF; immediately escalate to intensive combined/continuous iron chelation therapy',
      'Normal myocardial iron content (normal T2* is <10 ms) — continue routine annual monitoring only',
      'Mild borderline iron loading — defer chelation adjustment until LVEF falls below 45%',
      'Measurement artefact because severe iron overload always increases T2* above 40 ms',
      'Iron status cannot be assessed unless gadolinium contrast is administered',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'At 1.5 T, normal myocardial T2* is >20 ms; T2* 10–20 ms indicates mild-to-moderate myocardial iron overload; and T2* <10 ms defines SEVERE myocardial iron overload, which carries a dramatically elevated 1-year risk of acute decompensated heart failure (~47%) and malignant arrhythmias—even while resting LVEF still appears preserved! Prompt intensification of iron chelation (e.g., IV/SC deferoxamine + oral deferiprone combination) dramatically reduces thalassaemia cardiac mortality (Anderson/Kirk/Pennell studies; SCMR 2017/2020 consensus).',
    incorrectOptionExplanations: {
      '0': 'Correct — T2* <10 ms is severe myocardial iron overload demanding immediate intensive chelation escalation before LVEF collapses.',
      '1': 'Paramagnetic iron SHORTENS T2*; normal myocardial T2* is >20 ms (typically ~30–40 ms at 1.5 T).',
      '2': 'Waiting for LVEF to fall in thalassaemia major is dangerously late—LVEF decline is a late pre-terminal manifestation of iron toxicity.',
      '3': 'Iron induces local magnetic field inhomogeneity that accelerates T2* dephasing (lowering, never raising, T2*).',
      '4': 'T2* iron quantification is strictly a NON-CONTRAST multi-echo GRE sequence (gadolinium shortens T2* and would corrupt the measurement).',
    },
    clinicalReasoningPathway:
      '1.5 T Septal T2* thresholds: >20 ms = Normal; 10–20 ms = Mild-Moderate iron; <10 ms = SEVERE iron overload -> Immediate intensive chelation escalation even if LVEF normal!',
    clinicalPearl:
      'Measure T2* strictly in the INTERVENTRICULAR SEPTUM (free of cardiac vein/lung susceptibility artefacts) at 1.5 T without contrast: >20 normal, 10–20 moderate, <10 SEVERE!',
    examinationTrap:
      'Waiting until LVEF drops below 50% to intensify iron chelation when septal T2* is already <10 ms.',
    guidelineReferenceIds: ['scmr-eacvi-2017-mapping-consensus', 'scmr-2020-standardized-protocols'],
  }),

  buildCmrExpansionQuestion({
    num: 36,
    cmrCurriculumCategory: 'T1, T2, T2* mapping and ECV',
    subcategory: 'Native T1 Field-Strength & Sequence Dependence',
    difficulty: 'Foundation',
    questionType: 'Parametric mapping standardisation (SCMR-EACVI 2017)',
    diagnosticTitle: 'Why Local Site-Specific Reference Ranges Are Mandatory for Native T1 Mapping',
    clinicalVignette:
      'A 55-year-old man undergoes baseline CMR at Hospital A (1.5 T scanner, MOLLI 5(3)3 sequence: native T1 = 995 ms) and follow-up CMR 6 months later at Hospital B (3.0 T scanner, ShMOLLI sequence: native T1 = 1,210 ms). The referring physician asks whether the 215 ms increase proves severe new diffuse myocardial fibrosis or cardiac amyloidosis. What is the correct explanation?',
    options: [
      'Native T1 values increase substantially with higher magnetic field strength (3.0 T values are ~200–250 ms longer than 1.5 T) and vary by sequence (MOLLI vs ShMOLLI vs SASHA) and vendor; native T1 must ALWAYS be interpreted against local scanner/sequence-specific normative ranges (whereas ECV is far more normalised across field strengths)',
      'A 215 ms increase definitively proves new cardiac amyloidosis because normal native T1 is universally 1,000 ms at both 1.5 T and 3.0 T',
      'Higher magnetic field strength (3.0 T) markedly SHORTENS myocardial native T1 compared with 1.5 T',
      'Native T1 depends strictly on haematocrit and is independent of scanner field strength',
      'Post-contrast T1 alone is completely independent of contrast dose, renal clearance, and timing',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Per the SCMR–EACVI 2017 Clinical Recommendations for T1/T2/ECV Mapping, myocardial native T1 is strongly dependent on field strength (~950–1,050 ms at 1.5 T vs ~1,150–1,280 ms at 3.0 T on MOLLI), pulse sequence (SASHA yields higher true T1 than MOLLI/ShMOLLI, which underestimate T1 slightly due to magnetisation transfer/T2 sensitivity), and vendor hardware. Therefore, every CMR lab must establish local site-specific reference ranges—and direct cross-scanner raw native T1 comparisons between 1.5 T and 3.0 T are invalid! By contrast, Extracellular Volume (ECV, normally ~25±3%) cancels out contrast timing, dose, renal clearance, and most field-strength offset.',
    incorrectOptionExplanations: {
      '0': 'Correct — 3.0 T native T1 is ~200–250 ms higher than 1.5 T normally; local scanner/sequence reference ranges are mandatory, while ECV normalises across platforms.',
      '1': '1,210 ms is completely normal at 3.0 T (and 995 ms is completely normal at 1.5 T); no new fibrosis occurred.',
      '2': 'Higher field strength (3.0 T) LENGTHENS T1 relaxation times (slowing spin-lattice energy exchange at higher Larmor frequency), never shortens T1.',
      '3': 'Haematocrit affects blood T1 and ECV calculation, whereas myocardial native T1 is predominantly driven by field strength, sequence, and tissue water/collagen/lipid/iron content.',
      '4': 'Post-contrast T1 varies wildly with GBCA dose, timing post-injection, and renal clearance—which is precisely why ECV normalises myocardial ΔR1 to blood ΔR1.',
    },
    clinicalReasoningPathway:
      '1.5 T native T1 (~995 ms) vs 3.0 T native T1 (~1,210 ms) -> Both normal for their respective field strengths -> Never compare raw native T1 across different field strengths/sequences; use local z-scores or ECV!',
    clinicalPearl:
      'Typical MOLLI normal myocardial native T1: 1.5 T ≈ 950–1,030 ms | 3.0 T ≈ 1,150–1,270 ms | Normal ECV ≈ 25% (±3%) at BOTH 1.5 T and 3.0 T!',
    examinationTrap:
      'Diagnosing diffuse fibrosis or amyloidosis because a 3.0 T native T1 of 1,210 ms exceeds a 1.5 T reference range.',
    guidelineReferenceIds: ['scmr-eacvi-2017-mapping-consensus'],
  }),

  buildCmrExpansionQuestion({
    num: 37,
    cmrCurriculumCategory: 'T1, T2, T2* mapping and ECV',
    subcategory: 'Extracellular Volume (ECV) Formula & Synthetic ECV',
    difficulty: 'Advanced',
    questionType: 'Quantitative ECV derivation & pitfalls',
    diagnosticTitle: 'Role of Haematocrit in ECV Calculation and Limitations of Synthetic ECV',
    clinicalVignette:
      'You calculate myocardial extracellular volume (ECV) using pre- and 15-minute post-contrast T1 maps (ECV = (1 − Hct) × [ΔR1_myocardium / ΔR1_blood]). A patient with iron-deficiency anaemia (actual venous haematocrit 26%) has their ECV computed using a "synthetic haematocrit" estimated from native blood pool T1, which inaccurately predicts Hct 40% due to low serum iron/ferritin affecting blood T1. How does substituting an erroneously high haematocrit (40% vs true 26%) bias the calculated ECV?',
    options: [
      'It systematically UNDERESTIMATES true ECV because (1 − 0.40) = 0.60 is markedly smaller than the true plasma volume fraction (1 − 0.26) = 0.74 — measuring a same-day venous haematocrit remains the SCMR gold standard',
      'It systematically OVERESTIMATES true ECV by >25%',
      'Haematocrit has zero mathematical influence on ECV because gadolinium enters red blood cells freely',
      'Post-contrast T1 should be acquired at 60 seconds post-bolus to reach gadolinium equilibrium',
      'ECV is independent of blood pool T1 changes',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Because gadolinium is strictly an EXTRACELLULAR agent excluded from red blood cells, ECV scales directly with plasma volume fraction (1 − Hct): ECV = (1 − Hct) × [(1/T1_myo_post − 1/T1_myo_pre) / (1/T1_blood_post − 1/T1_blood_pre)]. Plugging in an erroneously high Hct (0.40 instead of true 0.26) shrinks (1 − Hct) from 0.74 to 0.60, artificially UNDERESTIMATING true ECV by ~19%! Because iron deficiency, paraproteinaemia, and extreme anaemia distort synthetic blood-T1-derived Hct, SCMR–EACVI 2017 consensus recommends obtaining an actual blood haematocrit (ideally within 24 hours of CMR) whenever clinical decisions hinge on ECV.',
    incorrectOptionExplanations: {
      '0': 'Correct — higher erroneous Hct shrinks (1 − Hct) and systematically underestimates ECV; measured same-day Hct is the SCMR standard.',
      '1': 'Overestimating Hct reduces (1 − Hct), which LOWERS (underestimates) rather than overestimates ECV.',
      '2': 'Gadolinium does NOT enter intact red blood cells—it distributes exclusively in plasma and myocardial interstitium, making (1 − Hct) mathematically essential.',
      '3': 'Dynamic equilibrium for bolus ECV requires waiting at least 10–15 minutes (SCMR recommends ≥10–15 min, typically ~15 min) post-contrast, NOT 60 seconds.',
      '4': 'Blood pool ΔR1 forms the exact denominator of the partition coefficient λ.',
    },
    clinicalReasoningPathway:
      'ECV = (1 − Hct) × λ -> True Hct 0.26 (1−Hct = 0.74) vs Erroneous Hct 0.40 (1−Hct = 0.60) -> ECV artificially drops by 0.60/0.74 = −19% -> Always measure real venous Hct in anaemia/amyloidosis!',
    clinicalPearl:
      'Never forget (1 − Hct) in ECV! High Hct error -> artificially LOW ECV; Low Hct error -> artificially HIGH ECV. Wait ≥10–15 min post-GBCA for dynamic equilibrium.',
    examinationTrap:
      'Using synthetic ECV blindly in severe anaemia, polycythaemia, or AL amyloidosis with paraproteins.',
    guidelineReferenceIds: ['scmr-eacvi-2017-mapping-consensus', 'scmr-2020-standardized-postprocessing'],
  }),

  buildCmrExpansionQuestion({
    num: 38,
    cmrCurriculumCategory: 'T1, T2, T2* mapping and ECV',
    subcategory: 'Parametric Mapping Differential Matrix',
    difficulty: 'Advanced',
    questionType: 'Integrated T1 / T2 / ECV pattern recognition',
    diagnosticTitle: 'Differentiating Diffuse Fibrosis, Acute Oedema, Amyloidosis, Fabry, and Iron Overload by T1/T2/ECV',
    clinicalVignette:
      'Match the myocardial parametric mapping profile (at 1.5 T, normal native T1 ~990 ms, T2 ~48 ms, ECV ~25%, T2* >20 ms) to the most likely pathology: Native T1 = 1,095 ms (moderately ↑), Native T2 = 49 ms (normal), ECV = 33% (moderately ↑), T2* = 32 ms (normal), with absent focal LGE in a patient with severe aortic stenosis.',
    options: [
      'Diffuse interstitial myocardial fibrosis (reactive extracellular matrix expansion without acute myocardial oedema or amyloid-level infiltration)',
      'Acute viral myocarditis with active myocardial oedema',
      'Advanced cardiac ATTR amyloidosis',
      'Anderson–Fabry disease',
      'Severe transfusion-related iron overload cardiomyopathy',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Moderate elevation of native T1 (1,095 ms) and ECV (33%) WITH COMPLETELY NORMAL native T2 (49 ms) and normal T2* (32 ms) in severe aortic stenosis represents diffuse reactive interstitial myocardial fibrosis (collagen expansion without acute water oedema). By comparison: acute myocarditis elevates T2 (>55 ms) alongside T1/ECV; cardiac amyloidosis elevates native T1 markedly and drives ECV >40%; Anderson–Fabry LOWERS native T1 with normal ECV; and iron overload LOWERS both native T1 and T2* (<20 ms).',
    incorrectOptionExplanations: {
      '0': 'Correct — moderately ↑ native T1 + moderately ↑ ECV (30–36%) + NORMAL T2 = diffuse reactive interstitial fibrosis (classic in pressure-overload aortic stenosis).',
      '1': 'Acute myocarditis/oedema elevates native T2 (>55 ms at 1.5 T), whereas T2 here is strictly normal (49 ms).',
      '2': 'Cardiac amyloidosis typically produces extreme ECV expansion (>40%, often 45–60%) and characteristic global subendocardial LGE.',
      '3': 'Anderson–Fabry disease LOWERS native T1 (<900 ms at 1.5 T) with normal ECV (~25%).',
      '4': 'Iron overload LOWERS native T1 and reduces T2* below 20 ms.',
    },
    clinicalReasoningPathway:
      'Read the 4-parameter mapping matrix: ↑T1 + ↑ECV (33%) + Normal T2 (49 ms) + Normal T2* (32 ms) = Diffuse interstitial fibrosis (no acute oedema, no lipid/iron, not amyloid >40%).',
    clinicalPearl:
      'Mapping Cheat Matrix: ↑T1 + ↑ECV (30–36%) + Normal T2 = Diffuse fibrosis | ↑T1 + ↑ECV + ↑T2 = Acute oedema/myocarditis | ↑↑T1 + ↑↑ECV (>40%) = Amyloid | ↓T1 + Normal T2* = Fabry | ↓T1 + ↓T2* (<20 ms) = Iron.',
    examinationTrap:
      'Diagnosing active inflammation/oedema from elevated native T1 alone when native T2 is completely normal.',
    guidelineReferenceIds: ['scmr-eacvi-2017-mapping-consensus'],
  }),

  buildCmrExpansionQuestion({
    num: 39,
    cmrCurriculumCategory: 'T1, T2, T2* mapping and ECV',
    subcategory: 'T2 Mapping vs T2w-STIR Advantages',
    difficulty: 'Advanced',
    questionType: 'Myocardial oedema imaging physics',
    diagnosticTitle: 'Why Quantitative T2 Mapping Outperforms Qualitative T2w-STIR in Diffuse Myocardial Oedema',
    clinicalVignette:
      'A 41-year-old woman presents with suspected diffuse autoimmune myocarditis (systemic lupus erythematosus flare). Conventional dark-blood T2-weighted STIR images appear visually homogeneous with a myocardium-to-skeletal-muscle signal ratio of 1.6 (below the 2.0 cut-off), yet quantitative T2 mapping shows globally elevated myocardial T2 of 63 ms across all 16 segments (local upper limit 54 ms). Why did T2w-STIR miss the diffuse oedema?',
    options: [
      'T2w-STIR relies on visual contrast against "normal" remote myocardium or skeletal muscle (which is ALSO inflamed in systemic myositis/autoimmune disease) and suffers from surface-coil sensitivity drop-off and slow-flow subendocardial bright artefacts—whereas quantitative T2 mapping measures absolute pixel-wise T2 relaxation time independent of reference tissue',
      'T2w-STIR only detects chronic collagen fibrosis and cannot detect acute water oedema',
      'Quantitative T2 mapping requires double-dose gadolinium contrast to highlight oedema',
      'Skeletal muscle T2 is never affected by systemic inflammatory diseases like SLE or ICI myositis',
      'T2 relaxation time decreases during acute myocardial oedema',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Qualitative T2w-STIR has three notorious failure modes: (1) in diffuse global myocarditis, there is no normal reference myocardium for visual contrast; (2) systemic autoimmune diseases, viral myalgia, or ICI myositis also inflame skeletal muscle, falsely lowering the myocardium-to-skeletal-muscle T2 ratio (<2.0); and (3) stagnant subendocardial blood in hypokinetic ventricles fails to null ("slow-flow bright artefact") while posterior wall surface-coil drop-off creates uneven brightness. Quantitative T2 mapping directly measures absolute millisecond T2 relaxation times per pixel, solving all three problems!',
    incorrectOptionExplanations: {
      '0': 'Correct — quantitative T2 mapping eliminates reference-tissue bias (inflamed skeletal muscle/diffuse involvement), coil sensitivity drop-off, and slow-flow STIR artefacts.',
      '1': 'T2w-STIR detects acute water oedema (not chronic fibrosis), but is severely limited by qualitative scaling and artefacts.',
      '2': 'Native T2 mapping is a strictly non-contrast sequence acquired BEFORE gadolinium administration.',
      '3': 'Systemic diseases (SLE, sarcoidosis, ICI toxicity, dermatomyositis, viral syndromes) frequently inflame skeletal muscle and ruin T2w-STIR ratios.',
      '4': 'Free water increases T2 relaxation time (prolonging T2 above ~55 ms at 1.5 T), never decreasing it.',
    },
    clinicalReasoningPathway:
      'Diffuse autoimmune/ICI myocarditis -> Inflamed skeletal muscle + uniform LV oedema -> T2w-STIR ratio falsely negative -> Pixel-wise quantitative T2 mapping (63 ms) confirms true global myocardial oedema.',
    clinicalPearl:
      'Always acquire T2 mapping BEFORE gadolinium contrast — gadolinium shortens T2 slightly and invalidates native T2 reference ranges!',
    examinationTrap:
      'Ruling out diffuse myocarditis from a normal-looking T2w-STIR myocardium-to-skeletal-muscle ratio in SLE or ICI myositis.',
    guidelineReferenceIds: ['scmr-eacvi-2017-mapping-consensus', 'lake-louise-2018-myocarditis-cmr'],
  }),

  buildCmrExpansionQuestion({
    num: 40,
    cmrCurriculumCategory: 'T1, T2, T2* mapping and ECV',
    subcategory: 'ROI Placement & Partial-Volume Avoidance in Mapping',
    difficulty: 'Advanced',
    questionType: 'Mapping quality control & measurement technique',
    diagnosticTitle: 'Preventing Blood-Pool Partial Volume Contamination When Drawing T1/T2 Mapping ROIs',
    clinicalVignette:
      'A trainee draws a wide septal ROI spanning the entire endocardial-to-epicardial thickness on a mid-ventricular native T1 map (1.5 T) in a patient with thin-walled dilated cardiomyopathy (wall thickness 6 mm) and reports a markedly elevated native T1 of 1,140 ms. On closer review, the inner margin of the ROI overlaps 1–2 pixels of the bright LV blood pool (blood native T1 ~1,600 ms). What is the proper SCMR ROI drawing standard?',
    options: [
      'Draw a conservative mid-myocardial ROI strictly inside the compact mid-septum with generous endocardial and epicardial margins (eroding ≥10–20% from both borders), verify motion-correction alignment on source images, and avoid blood-pool/epicardial fat partial-volume pixels',
      'Always extend the ROI 2 pixels into the LV blood pool to average endocardial perfusion',
      'Draw the ROI strictly in the thin lateral free wall near the lung interface rather than the septum',
      'Measure native T1 strictly inside areas of dense focal LGE when assessing global diffuse myocardial disease',
      'Ignore respiratory motion misregistration across the T1 source images',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Because LV blood has a very high native T1 (~1,550–1,650 ms at 1.5 T) and epicardial fat has a very low T1 (~250–350 ms), including even a single boundary pixel of blood pool dramatically inflates measured myocardial T1 (falsely diagnosing fibrosis/amyloidosis!), while fat lowers T1. SCMR–EACVI 2017 consensus mandates conservative mid-myocardial ROIs placed in the mid-ventricular septum (away from lung susceptibility artefacts on the lateral wall) with ≥10–20% border erosion, excluding focal LGE scar when assessing diffuse remote myocardium, and checking raw source images + R² error maps for motion/off-resonance artefacts.',
    incorrectOptionExplanations: {
      '0': 'Correct — conservative mid-septal ROI with generous endocardial/epicardial border erosion + raw source motion verification prevents partial-volume contamination.',
      '1': 'Blood-pool inclusion massively overestimates myocardial native T1 and ECV.',
      '2': 'The lateral free wall suffers from lung-interface susceptibility artefacts and thin-wall motion; the mid-septum is the standard site for global diffuse T1/ECV sampling.',
      '3': 'Focal replacement LGE scar should be excluded when quantifying remote diffuse interstitial fibrosis (and reported separately if needed).',
      '4': 'Motion misregistration across inversion times corrupts pixel-wise T1 curve fitting and invalidates the map.',
    },
    clinicalReasoningPathway:
      'Suspiciously high T1 in thin wall -> Inspect ROI edges on raw source images -> Blood pool (T1 ~1,600 ms) included -> Redraw conservative mid-septal ROI away from borders.',
    clinicalPearl:
      'Blood T1 ≈ 1,600 ms (pulls T1 UP); Epicardial fat T1 ≈ 300 ms (pulls T1 DOWN) -> Always stay strictly mid-myocardial in the septum!',
    examinationTrap:
      'Misdiagnosing diffuse myocardial fibrosis or amyloidosis in a thin-walled DCM ventricle due to accidental blood-pool pixel contamination inside the T1 ROI.',
    guidelineReferenceIds: ['scmr-eacvi-2017-mapping-consensus', 'scmr-2020-standardized-postprocessing'],
  }),

  buildCmrExpansionQuestion({
    num: 41,
    cmrCurriculumCategory: 'T1, T2, T2* mapping and ECV',
    subcategory: 'Tracking Therapy Response in Cardiac Amyloidosis via ECV',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Longitudinal ECV monitoring',
    diagnosticTitle: 'Serial CMR ECV Mapping to Monitor Amyloid Regression During Chemotherapy / TTR Stabiliser Therapy',
    clinicalVignette:
      'A 64-year-old man with AL cardiac amyloidosis achieves a complete haematologic response after daratumumab-CyBorD chemotherapy. At 12-month follow-up CMR, his LVEF is unchanged (54%), yet his myocardial ECV has decreased substantially from 54% to 44% (absolute −10% drop) alongside a 15% reduction in indexed total amyloid extracellular mass. What does a significant reduction in serial CMR ECV indicate?',
    options: [
      'True myocardial amyloid fibril regression, which independently predicts improved long-term survival beyond haematologic response and traditional biomarkers',
      'Worsening myocardial oedema and disease progression',
      'Technical scanner drift because myocardial amyloid burden can never regress on CMR',
      'Development of severe myocardial iron overload',
      'Loss of gadolinium contrast sensitivity due to chemotherapy',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Landmark serial CMR studies (Martinez-Naharro et al., JACC/Eur Heart J) established that serial ECV mapping directly quantifies changes in myocardial amyloid burden: a ≥5% absolute decrease in ECV tracks true amyloid regression after effective AL chemotherapy (or disease stabilisation/regression with ATTR silencers/stabilisers) and independently predicts markedly superior long-term survival, whereas a ≥5% ECV increase predicts progression and high mortality—even when LVEF remains unchanged.',
    incorrectOptionExplanations: {
      '0': 'Correct — serial ECV reduction ≥5% reflects genuine myocardial amyloid clearance/regression and independently predicts improved survival.',
      '1': 'Worsening oedema or amyloid progression INCREASES ECV rather than decreasing it.',
      '2': 'Serial CMR ECV studies have definitively proven myocardial amyloid regression after deep haematologic responses in AL amyloidosis.',
      '3': 'ECV measures extracellular volume fraction, not intracellular iron (T2*).',
      '4': 'Chemotherapy does not abolish gadolinium relaxivity.',
    },
    clinicalReasoningPathway:
      'AL amyloidosis post-chemotherapy -> Deep haematologic response -> Serial ECV falls 54% -> 44% (−10%) -> Objective myocardial amyloid regression & favourable survival prognosis.',
    clinicalPearl:
      'Serial CMR ECV change of ≥5% in cardiac amyloidosis tracks true amyloid regression (decrease) or progression (increase) independently of LVEF!',
    examinationTrap:
      'Assuming stable LVEF on echocardiography means zero myocardial response to AL chemotherapy when serial CMR ECV documents major amyloid clearance.',
    guidelineReferenceIds: ['asnc-scmr-2019-amyloidosis-imaging', 'scmr-eacvi-2017-mapping-consensus'],
  }),

  buildCmrExpansionQuestion({
    num: 42,
    cmrCurriculumCategory: 'Pericardial, congenital and valvular disease',
    subcategory: 'Pericardial Inflammation & Transient Constriction',
    difficulty: 'Advanced',
    questionType: 'CMR-guided therapy of constrictive pericarditis',
    diagnosticTitle: 'Differentiating Transient Inflammatory Constriction from Chronic Fibrotic Constriction on CMR',
    clinicalVignette:
      'A 56-year-old man develops signs of constrictive physiology 6 weeks after idiopathic acute pericarditis. Real-time free-breathing short-axis cine CMR confirms marked inspiratory flattening/inversion of the interventricular septum ("ventricular interdependence"). The pericardium measures 5 mm thick, is brightly hyperintense on T2-weighted STIR imaging, and exhibits intense circumferential pericardial late gadolinium enhancement (LGE). What is the optimal initial management?',
    options: [
      'A 3-month trial of intensive anti-inflammatory therapy (NSAID/aspirin + colchicine, plus corticosteroids or IL-1 blocker anakinra/rilonacept if refractory) because bright pericardial T2 oedema + intense pericardial LGE indicate active reversible inflammatory ("transient") constriction that frequently resolves without pericardiectomy',
      'Immediate emergent surgical pericardiectomy without trying anti-inflammatory therapy',
      'Long-term loop diuretic monotherapy alone because pericardial LGE indicates irreversible calcific scar',
      'High-dose systemic anticoagulation to dissolve the thickened pericardium',
      'Pericardial window creation via subxiphoid incision',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'CMR is uniquely transformative in constrictive pericarditis (ESC 2025 Myopericardial Guidelines): real-time free-breathing cine proves constrictive haemodynamics (inspiratory septal bounce/interdependence), while pericardial T2-STIR oedema and intense pericardial LGE distinguish ACTIVE INFLAMMATORY ("transient") constriction from burned-out chronic fibrotic/calcific constriction (dark on T2, minimal/absent LGE, calcified on CT). Patients with intense pericardial LGE + T2 oedema have a high probability of complete haemodynamic resolution with 3 months of intensive anti-inflammatory therapy (NSAID + colchicine ± steroid/IL-1 inhibitor), avoiding high-risk pericardiectomy!',
    incorrectOptionExplanations: {
      '0': 'Correct — bright pericardial T2 + intense pericardial LGE signals active reversible inflammatory constriction -> trial intensive anti-inflammatory therapy first!',
      '1': 'Immediate pericardiectomy carries substantial operative mortality (5–10%) and is reserved for chronic non-inflammatory fibrotic/calcific constriction or failure of medical anti-inflammatory therapy.',
      '2': 'Intense pericardial LGE reflects active neovascularisation and acute/subacute inflammation (NOT inert calcified scar, which is dark on MRI).',
      '3': 'Anticoagulation does not resolve inflammatory pericarditis and risks haemopericardium.',
      '4': 'A simple pericardial window drains fluid effusion but does NOT relieve rigid constrictive visceral/parietal pericardial encasement.',
    },
    clinicalReasoningPathway:
      'Real-time free-breathing cine (inspiratory septal bounce = constriction) -> Check pericardial T2 & LGE -> Bright T2 + bright LGE = Active inflammatory transient constriction -> Anti-inflammatory trial first (avoid premature pericardiectomy!).',
    clinicalPearl:
      'Constrictive pericarditis on CMR: Real-time free-breathing cine proves physiology (septal bounce); Bright pericardial LGE + T2 = Transient inflammatory (treat medically first!); Dark non-enhancing calcified pericardium = Chronic burned-out (needs pericardiectomy).',
    examinationTrap:
      'Sending a patient with bright pericardial T2 oedema and intense pericardial LGE directly to surgical pericardiectomy without an anti-inflammatory trial.',
    guidelineReferenceIds: ['esc-2025-myo-peri', 'scmr-2020-standardized-protocols'],
  }),

  buildCmrExpansionQuestion({
    num: 43,
    cmrCurriculumCategory: 'Stress perfusion and clinical indications',
    subcategory: 'Splenic Switch-Off Sign & Caffeine Interference',
    difficulty: 'Foundation',
    questionType: 'Adenosine stress CMR quality control',
    diagnosticTitle: 'Interpreting Absence of the "Splenic Switch-Off" Sign During Adenosine Stress Perfusion CMR',
    clinicalVignette:
      'A 61-year-old man with typical exertional angina undergoes adenosine vasodilator stress perfusion CMR (140 mcg/kg/min for 3 minutes). His heart rate rises by only 2 bpm, systolic blood pressure is unchanged, and he reports zero flushing or dyspnoea. On visual inspection of the stress first-pass perfusion images, there is NO myocardial perfusion defect, yet the SPLEEN remains brightly enhancing during stress (identical brightness to the rest perfusion scan—absence of "splenic switch-off"). What is the most likely explanation and clinical action?',
    options: [
      'Failed/inadequate adenosine hyperaemia (most commonly due to recent caffeine/xanthine ingestion antagonising A2A receptors) — the negative stress study may be a FALSE NEGATIVE and cannot safely exclude significant obstructive CAD',
      'Definitive normal stress perfusion scan excluding triple-vessel CAD with 99% certainty',
      'Splenic infarction caused by gadolinium contrast',
      'Classic sign of regadenoson-induced hyperaemia',
      'Normal expected splenic appearance during maximal adenosine vasodilation',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'During adequate intravenous adenosine (or dipyridamole) infusion, A1/A2B receptor activation triggers pronounced splenic vasoconstriction, causing the spleen to turn visibly DARK on stress first-pass perfusion relative to bright rest perfusion ("splenic switch-off" sign, present in ~90% of true adenosine hyperaemia). Absence of splenic switch-off—especially paired with zero haemodynamic/symptom response—is a major red flag for inadequate hyperaemia (classically recent undisclosed caffeine/coffee/chocolate/theophylline ingestion), risking a FALSE-NEGATIVE stress CMR! Note: regadenoson is a selective A2A agonist and does NOT reliably cause splenic switch-off.',
    incorrectOptionExplanations: {
      '0': 'Correct — failed splenic switch-off + absent haemodynamic/symptom response during adenosine indicates inadequate hyperaemia (usually caffeine) -> potential false-negative scan!',
      '1': 'Reporting a normal stress scan without adequate hyperaemia misses severe obstructive CAD.',
      '2': 'Bright splenic enhancement proves the spleen is well perfused, not infarcted.',
      '3': 'Regadenoson does NOT reliably produce splenic switch-off (because it is A2A-selective), whereas this patient received adenosine.',
      '4': 'Maximal adenosine hyperaemia normally makes the spleen DARK (switches off), not bright.',
    },
    clinicalReasoningPathway:
      'Adenosine stress CMR negative -> Check splenic switch-off (dark spleen on stress vs bright at rest) -> Spleen stayed bright + no HR/symptom change -> Suspect caffeine/failed stress -> Do NOT issue false-negative clearance!',
    clinicalPearl:
      'Splenic switch-off works for ADENOSINE (and dipyridamole), NOT regadenoson! Always enforce ≥12–24 h caffeine abstinence before adenosine stress CMR.',
    examinationTrap:
      'Expecting splenic switch-off during regadenoson stress CMR, or issuing a reassuring negative adenosine report when the spleen never switched off.',
    guidelineReferenceIds: ['scmr-2020-standardized-protocols'],
  }),

  buildCmrExpansionQuestion({
    num: 44,
    cmrCurriculumCategory: 'Stress perfusion and clinical indications',
    subcategory: 'Dark-Rim Artefact vs True Subendocardial Ischaemia',
    difficulty: 'Advanced',
    questionType: 'First-pass perfusion artefact differentiation',
    diagnosticTitle: 'Differentiating Gibbs / Dark-Rim Artefact from True Subendocardial Ischaemia on Stress Perfusion CMR',
    clinicalVignette:
      'During first-pass adenosine stress perfusion CMR, a thin (1-pixel wide) black line appears along the septal subendocardial border precisely as the contrast bolus arrives in the LV cavity. It disappears completely within 3 heartbeats (before peak myocardial enhancement), appears IDENTICALLY on both stress and rest perfusion images, does not match a clear coronary territory, and shows zero corresponding LGE. What does this represent?',
    options: [
      'A classic dark-rim (Gibbs ringing / susceptibility / motion) artefact — NOT true inducible myocardial ischaemia',
      'Severe flow-limiting proximal LAD subendocardial ischaemia',
      'Transmural anteroseptal chronic myocardial infarction',
      'Severe diffuse microvascular dysfunction requiring coronary angiography',
      'Left ventricular septal mural thrombus',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Dark-rim artefact (DRA) is the #1 false-positive trap in stress perfusion CMR, caused by Gibbs truncation ringing at the sharp bright-blood/dark-myocardium interface, magnetic susceptibility during peak bolus arrival, and cardiac motion. Key rules separating DRA from true ischaemia: (1) DRA is very thin (~1–2 pixels along phase-encoding direction) and transient (fades quickly within 2–5 beats as cavity contrast dilutes, BEFORE/AT peak myocardial enhancement), (2) DRA typically appears at BOTH stress AND rest identically, and (3) true ischaemia is thicker (>1–2 pixels), persists for ≥5–6 heartbeats AFTER peak myocardial enhancement, conforms to a coronary territory (or circumferential in MVD/3VD), and appears at stress only (absent at rest and without matched LGE).',
    incorrectOptionExplanations: {
      '0': 'Correct — 1-pixel width, transient (<3 beats fading before peak myocardial enhancement), and identical on stress + rest = textbook dark-rim artefact.',
      '1': 'True LAD ischaemia persists ≥5–6 beats past peak myocardial enhancement, is wider (>25% wall thickness), and resolves at rest.',
      '2': 'Chronic infarction shows matched LGE and persists throughout stress and rest past peak enhancement.',
      '3': 'Microvascular dysfunction produces prolonged (>5–6 beats) circumferential subendocardial hypoperfusion strictly during stress (resolving at rest), not a 3-beat stress+rest 1-pixel rim.',
      '4': 'Thrombus sits inside the LV cavity on cine/long-TI EGE rather than fleeting transiently for 3 beats during bolus arrival.',
    },
    clinicalReasoningPathway:
      'First-pass dark subendocardial band -> Check duration (≤3 beats vs ≥5–6 beats), width (1 px vs >2 px), and rest scan (present at rest = DRA; stress-only = ischaemia) -> Dark-rim artefact.',
    clinicalPearl:
      'True ischaemia = Stress ONLY (not rest), >1–2 pixels wide, persists ≥5–6 beats PAST peak myocardial enhancement, follows coronary territory (or circumferential in CMD/LMCA/3VD).',
    examinationTrap:
      'Sending a patient with a transient 3-beat stress-and-rest dark-rim artefact for unnecessary invasive coronary angiography.',
    guidelineReferenceIds: ['scmr-2020-standardized-protocols'],
  }),

  buildCmrExpansionQuestion({
    num: 45,
    cmrCurriculumCategory: 'Stress perfusion and clinical indications',
    subcategory: 'Landmark Stress CMR Trials (MR-INFORM & CE-MARC)',
    difficulty: 'Advanced',
    questionType: 'Evidence-based clinical utility of stress CMR',
    diagnosticTitle: 'MR-INFORM and CE-MARC Evidence Supporting Stress Perfusion CMR vs Invasive FFR and SPECT',
    clinicalVignette:
      'A 64-year-old man with stable typical angina and intermediate-to-high pre-test likelihood of CAD asks how stress perfusion CMR compares with nuclear SPECT and direct invasive angiography with FFR for guiding revascularisation. Which statement accurately reflects the CE-MARC, CE-MARC 2, and MR-INFORM randomised trials?',
    options: [
      'Stress CMR demonstrated superior diagnostic accuracy over SPECT without ionising radiation (CE-MARC), reduced unnecessary invasive angiography (CE-MARC 2), and in MR-INFORM was non-inferior to direct invasive FFR for 1-year MACE while significantly lowering index coronary revascularisation rates',
      'MR-INFORM proved stress CMR caused significantly higher 1-year mortality than direct invasive FFR',
      'CE-MARC showed SPECT had superior spatial resolution and sensitivity compared with stress CMR',
      'Stress CMR cannot detect balanced three-vessel ischaemia because it lacks absolute perfusion capability',
      'Stress CMR delivers a higher effective ionising radiation dose than Tc-99m SPECT',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Three landmark trials anchor stress perfusion CMR as a Class I non-invasive ischaemia modality in ESC 2024 CCS and ACC/AHA chest pain guidelines: (1) CE-MARC proved significantly higher sensitivity and diagnostic accuracy of multiparametric stress CMR vs SPECT (without ionising radiation); (2) CE-MARC 2 proved CMR-guided care markedly reduced unnecessary invasive coronary angiography compared with NICE guideline-directed care; and (3) MR-INFORM (NEJM) proved a stress-CMR-first strategy was non-inferior to direct invasive angiography + FFR for 1-year MACE (3.6% vs 3.7%) while reducing index revascularisation (35.7% vs 45.0%)!',
    incorrectOptionExplanations: {
      '0': 'Correct — synthesises CE-MARC (higher accuracy vs SPECT), CE-MARC 2 (fewer unnecessary caths), and MR-INFORM (non-inferior MACE vs invasive FFR with fewer revascularisations).',
      '1': 'MR-INFORM showed virtually identical 1-year MACE (3.6% CMR vs 3.7% FFR, non-inferiority met).',
      '2': 'Stress CMR has vastly higher spatial resolution (~1.5–2 mm vs ~10 mm for SPECT) and outperformed SPECT in CE-MARC.',
      '3': 'Because of high subendocardial spatial resolution (and quantitative myocardial blood flow / MPR mapping), stress CMR detects balanced 3-vessel CAD and microvascular dysfunction far better than relative-perfusion SPECT.',
      '4': 'CMR uses ZERO ionising radiation.',
    },
    clinicalReasoningPathway:
      'Stress CMR evidence triad: CE-MARC (beats SPECT, 0 radiation) -> CE-MARC 2 (cuts unnecessary ICA) -> MR-INFORM (non-inferior to invasive FFR for MACE with lower revascularisation).',
    clinicalPearl:
      'MR-INFORM (NEJM): Stress CMR-first = Non-inferior to direct invasive FFR for 1-year MACE, with fewer unnecessary angiograms and revascularisations and ZERO radiation!',
    examinationTrap:
      'Assuming balanced three-vessel CAD causes a completely normal stress perfusion CMR as frequently as SPECT (high-resolution subendocardial stress CMR shows circumferential subendocardial hypoperfusion!).',
    guidelineReferenceIds: ['scmr-2020-standardized-protocols', 'esc-2024-ccs'],
  }),
];
