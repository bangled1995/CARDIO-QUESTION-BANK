/**
 * Phase 7D — Cardiac CT Expansion Batch 03 (Items 31–45 of 45)
 * Exact Blueprint Gaps:
 * - Coronary plaque characterisation and HRP:               +5 of 8 (items 31–35)
 * - CT-FFR and functional CAD correlation:                  +5 of 5 (items 36–40)
 * - TAVI, aortic root and structural heart CT:              +1 of 1 (item 41)
 * - Radiation dose, contrast safety and clinical pathways:  +4 of 4 (items 42–45)
 */

import type { CtPilotQuestionRecord } from '../../../src/types/ct.ts';
import { buildCtExpansionQuestion } from './helpers.ts';

export const CT_EXPANSION_BATCH_03: CtPilotQuestionRecord[] = [
  buildCtExpansionQuestion({
    num: 31,
    ctCurriculumCategory: 'Coronary plaque characterisation and HRP',
    subcategory: 'Pericoronary Fat Attenuation Index (FAI)',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Vascular inflammation imaging biomarker',
    diagnosticTitle: 'Pericoronary Adipose Tissue (PCAT) / Fat Attenuation Index (FAI) as a Marker of Coronary Inflammation',
    clinicalVignette:
      'Research and emerging clinical AI-assisted CCTA analysis evaluates the pericoronary adipose tissue (PCAT) surrounding the proximal RCA (10–50 mm from the ostium, radial distance equal to vessel diameter). Normally, healthy lipid-rich perivascular fat has low attenuation (~−90 HU). In a patient with active coronary vascular inflammation, how does the Fat Attenuation Index (FAI) change, and why?',
    options: [
      'FAI shifts LESS NEGATIVE (closer to water, e.g., ≥−70.1 HU) because inflammatory cytokines released by the inflamed coronary wall inhibit pre-adipocyte lipid accumulation and increase local aqueous oedema inside perivascular fat',
      'FAI shifts MORE NEGATIVE (down to −180 HU) due to intense adipocyte lipid hypertrophy',
      'FAI rises above +400 HU due to acute fat ossification',
      'Pericoronary fat attenuation is completely unaffected by coronary inflammation or statin therapy',
      'FAI requires intravenous ¹⁸F-FDG radiotracer injection prior to CCTA',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In the CRISP-CT and ORFAN studies (Antoniades et al.), pro-inflammatory paracrine cytokines (TNF-α, IL-6, IFN-γ) released from an inflamed coronary artery diffuse outward into adjacent pericoronary adipose tissue (PCAT), suppressing adipocyte differentiation/lipid storage and increasing tissue water content. On standard CCTA (no extra scan or radiotracer!), this shifts PCAT attenuation from deeply negative lipid values (~−90 to −100 HU) toward LESS NEGATIVE water-like values (classic high-risk threshold ≥−70.1 HU around the proximal RCA), independently predicting cardiac mortality even in non-obstructive CAD.',
    incorrectOptionExplanations: {
      '0': 'Correct — vascular inflammation inhibits lipid droplets and increases water in PCAT, shifting FAI LESS negative (≥−70.1 HU = high inflammatory risk).',
      '1': 'More negative attenuation (−120 to −180 HU) reflects larger, quiescent lipid-filled adipocytes (lower inflammation), the opposite of inflamed PCAT.',
      '2': '+400 HU is dense calcification, not adipose tissue (fat window is −190 to −30 HU).',
      '3': 'Statins and anti-inflammatory therapies measurably lower (make more negative) elevated pericoronary FAI over time.',
      '4': 'FAI is computed directly from standard routine CCTA datasets without any nuclear PET radiotracer.',
    },
    clinicalReasoningPathway:
      'Inflamed coronary wall -> Paracrine cytokines -> Adjacent PCAT loses lipid & gains water -> CT attenuation shifts upward (less negative, ≥−70.1 HU) -> Higher cardiac mortality risk.',
    clinicalPearl:
      'Inflamed perivascular fat turns LESS negative (closer to water, ≥−70.1 HU in CRISP-CT) — remember fat is −100 HU and water is 0 HU!',
    examinationTrap:
      'Thinking higher inflammation makes pericoronary fat MORE negative (darker) instead of LESS negative (brighter/more water-like).',
    guidelineReferenceIds: ['scct-2021-plaque-cac-consensus'],
  }),

  buildCtExpansionQuestion({
    num: 32,
    ctCurriculumCategory: 'Coronary plaque characterisation and HRP',
    subcategory: 'Positive Remodelling Index Calculation',
    difficulty: 'Foundation',
    questionType: 'Glagov remodelling on CCTA',
    diagnosticTitle: 'Calculating the Coronary Remodelling Index and Glagov Phenomenon on CCTA',
    clinicalVignette:
      'On cross-sectional CCTA of a non-calcified eccentric mid-LAD plaque, the outer vessel cross-sectional diameter at the site of maximal plaque measures 4.6 mm, while the average outer vessel diameter of the normal proximal and distal reference segments measures 3.8 mm. What is the remodelling index (RI) and what does it indicate?',
    options: [
      'RI = 4.6 / 3.8 = 1.21 (≥1.10) — POSITIVE outward remodelling, one of the four validated CCTA High-Risk Plaque features linked to larger necrotic core and plaque rupture',
      'RI = 3.8 / 4.6 = 0.83 — negative inward constrictive remodelling',
      'RI = 1.21 — normal benign remodelling because positive remodelling requires RI ≥2.0',
      'Positive remodelling is diagnosed using luminal diameter rather than outer vessel (EEL) diameter',
      'Positive remodelling prevents plaque rupture by thickening the fibrous cap',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The CT remodelling index (RI) is the ratio of the outer vessel diameter (or area) at the plaque site to the mean outer vessel diameter of normal proximal and distal reference segments: RI = 4.6 / 3.8 = 1.21. An RI ≥1.10 defines POSITIVE (outward Glagov) remodelling—allowing large lipid-rich vulnerable plaques to expand outward while preserving the lumen (concealing them from invasive luminography!) and strongly correlating with macrophage infiltration, thin-cap fibroatheroma, and future ACS.',
    incorrectOptionExplanations: {
      '0': 'Correct — RI = outer plaque diameter / outer reference diameter = 4.6 / 3.8 = 1.21 (≥1.10 = positive remodelling HRP criterion).',
      '1': 'The ratio places lesion outer diameter in the numerator and reference outer diameter in the denominator (4.6 / 3.8 = 1.21, not 0.83).',
      '2': 'The validated SCCT/CAD-RADS 2.0 cut-off for positive remodelling is RI ≥1.10 (NOT ≥2.0).',
      '3': 'Remodelling index strictly uses OUTER vessel (adventitial/EEL) dimensions, never luminal diameter.',
      '4': 'Positive remodelling correlates strongly with thin fibrous caps, larger lipid cores, and HIGHER plaque rupture/ACS risk.',
    },
    clinicalReasoningPathway:
      'Outer vessel diameter at plaque (4.6 mm) ÷ reference outer vessel diameter (3.8 mm) = 1.21 -> Exceeds ≥1.10 threshold -> Positive remodelling (HRP criterion #1).',
    clinicalPearl:
      'Positive remodelling cut-off on CCTA = Outer lesion diameter / Outer reference diameter ≥ 1.10 (outer-to-outer, NEVER lumen-to-lumen!).',
    examinationTrap:
      'Measuring luminal diameter instead of outer vessel wall diameter when assessing remodelling index.',
    guidelineReferenceIds: ['scct-2021-plaque-cac-consensus', 'scct-acc-aha-2022-cadrads2'],
  }),

  buildCtExpansionQuestion({
    num: 33,
    ctCurriculumCategory: 'Coronary plaque characterisation and HRP',
    subcategory: 'Spotty Calcification vs Dense 1K Macrocalcification',
    difficulty: 'Advanced',
    questionType: 'Plaque stability spectrum',
    diagnosticTitle: 'Differentiating Vulnerable Spotty Calcification (<3 mm) from Protective Dense "1K" Plaque (>1,000 HU)',
    clinicalVignette:
      'A 65-year-old man has two plaques on CCTA: Plaque A in the proximal LAD is a positively remodelled soft plaque containing two tiny 1.8 mm punctate calcific flecks (<3 mm diameter, <90° arc); Plaque B in the mid-RCA is a concentric, smooth, heavily calcified sheet with peak attenuation of 1,150 HU ("1K plaque") and zero low-attenuation soft component. How do Plaque A and Plaque B differ in ACS rupture risk?',
    options: [
      'Plaque A (spotty calcification <3 mm inside soft plaque) creates focal mechanical stress concentrations at the lipid-calcium interface and signifies an active VULNERABLE plaque, whereas Plaque B (dense >1,000 HU macrocalcification) reflects mature healed STABLE plaque associated with lower spontaneous ACS risk',
      'Plaque B (>1,000 HU) has 10-fold higher spontaneous rupture risk than Plaque A',
      'Both spotty calcification and dense 1K plaque are equally unstable thin-cap fibroatheromas',
      'Spotty calcification is defined as any calcified plaque longer than 10 mm',
      'Dense 1K plaque always melts away after 3 months of aspirin monotherapy',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In biomechanical and clinical CCTA studies (ICONIC trial / van Rosendael et al., JAMA Cardiology), small punctate spotty calcifications (<3 mm length, <90° circumferential arc) embedded within soft lipid-rich plaque create severe local stress concentration mismatches that tear the overlying fibrous cap—qualifying as an HRP vulnerability criterion. Conversely, dense homogeneous sheet-like macrocalcification (>1,000 HU, "1K plaque") mechanically reinforces the plaque wall and is associated with LOWER per-lesion risk of spontaneous ACS!',
    incorrectOptionExplanations: {
      '0': 'Correct — spotty microcalcification (<3 mm) destabilises soft plaque (HRP feature), whereas dense homogeneous >1,000 HU sheet calcification ("1K plaque") reflects healed stable plaque.',
      '1': 'ICONIC demonstrated that dense >1,000 HU plaque is inversely associated with acute coronary syndrome culprit lesions.',
      '2': 'Spotty calcium and dense 1K calcium sit at opposite ends of the atherosclerotic plaque stability spectrum.',
      '3': 'Spotty calcification is strictly small (<3 mm in maximal diameter/length and <90° arc), not >10 mm.',
      '4': 'Dense calcified plaque is permanently mineralised and never dissolves with aspirin.',
    },
    clinicalReasoningPathway:
      'Tiny calcium (<3 mm) inside soft plaque = Spotty calcium (stress concentrator -> HRP vulnerable!) vs Smooth dense >1,000 HU calcified sheet = Mature healed "1K" plaque (lower per-lesion ACS risk).',
    clinicalPearl:
      'Not all calcium is equal: Tiny spotty flecks (<3 mm) in soft plaque = UNSTABLE (HRP); Broad dense >1,000 HU sheets = STABLE healed scar (ICONIC study)!',
    examinationTrap:
      'Assuming the brightest (>1,000 HU) calcified plaque on CCTA is the most likely culprit to rupture spontaneously.',
    guidelineReferenceIds: ['scct-2021-plaque-cac-consensus'],
  }),

  buildCtExpansionQuestion({
    num: 34,
    ctCurriculumCategory: 'Coronary plaque characterisation and HRP',
    subcategory: 'Serial CCTA Plaque Regression on Lipid-Lowering Therapy',
    difficulty: 'Advanced',
    questionType: 'Pharmacological plaque modification (PARADIGM)',
    diagnosticTitle: 'Longitudinal Plaque Composition Changes Under Statin Therapy on Serial CCTA (PARADIGM Registry)',
    clinicalVignette:
      'In the multinational PARADIGM serial CCTA study (comparing statin-treated versus statin-naive patients over ≥2 years), how did statin therapy systematically remodel coronary atherosclerotic plaque composition?',
    options: [
      'Slowed overall atheroma volume progression, significantly REDUCED non-calcified/low-attenuation plaque progression and new high-risk plaque (HRP) development, and accelerated conversion to dense calcified plaque',
      'Accelerated rapid growth of low-attenuation lipid cores while dissolving all calcified plaque',
      'Had zero measurable effect on non-calcified plaque volume or HRP development',
      'Caused spontaneous aneurysmal positive remodelling across all vessels',
      'Justifies routine annual repeat CCTA every 12 months in all asymptomatic statin-treated patients',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'PARADIGM (Lee et al., JACC 2018) demonstrated that statin therapy slows overall percent atheroma volume progression, slashes incident high-risk plaque (HRP) formation by ~35%, reduces non-calcified necrotic/fibrofatty plaque volume, and accelerates phenotypic conversion into dense stable calcified plaque. Despite these biological insights, SCCT 2021 guidelines note that routine serial repeat CCTA in asymptomatic stable patients purely to monitor plaque regression is NOT currently recommended outside research/selected high-risk scenarios.',
    incorrectOptionExplanations: {
      '0': 'Correct — PARADIGM proved statins curb overall plaque progression, cut new HRP development, reduce soft lipid core, and promote dense stabilising calcification.',
      '1': 'Statins do the exact opposite: shrink soft lipid plaque and increase stabilising calcification.',
      '2': 'PARADIGM showed marked, statistically significant plaque stabilisation on statins.',
      '3': 'Statins reduce positive remodelling and stabilise vessel architecture rather than inducing aneurysms.',
      '4': 'Routine annual serial CCTA in asymptomatic patients on statins is NOT guideline-endorsed (unnecessary radiation and contrast).',
    },
    clinicalReasoningPathway:
      'PARADIGM serial CCTA: Statin therapy -> ↓ Non-calcified/LAP volume + ↓ new HRP + ↑ Dense calcified plaque -> Biological proof of plaque stabilisation.',
    clinicalPearl:
      'PARADIGM serial CCTA pearl: Statins transform dangerous low-attenuation/HRP plaques into stable dense calcified plaques (also explaining why Agatston score rises on statins!).',
    examinationTrap:
      'Ordering routine annual repeat CCTA scans in asymptomatic patients purely to track statin-induced plaque regression.',
    guidelineReferenceIds: ['scct-2021-plaque-cac-consensus'],
  }),

  buildCtExpansionQuestion({
    num: 35,
    ctCurriculumCategory: 'Coronary plaque characterisation and HRP',
    subcategory: 'CCTA Differentiation of Coronary Thrombus vs Non-Calcified Plaque & SCAD',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Acute coronary pathology on CCTA',
    diagnosticTitle: 'CT Features of Intramural Haematoma (SCAD) vs Atherosclerotic Plaque in Young Acute Chest Pain',
    clinicalVignette:
      'A 44-year-old woman with mild troponin rise and low clinical probability undergoes CCTA. The mid-to-distal LAD shows an abrupt transition to a long (35 mm), smooth, concentric "sleeve-like" wall thickening (~45–60 HU) compressing a slit-like central lumen with subtle adjacent perivascular fat stranding, ZERO coronary calcium anywhere (CAC = 0), and completely normal proximal LAD/LCx/RCA. What is the key CCTA diagnostic consideration and limitation in suspected SCAD?',
    options: [
      'CCTA findings strongly suggest Type 2 spontaneous coronary artery dissection (intramural haematoma), though normal CCTA CANNOT completely exclude distal small-vessel (<1.5–2.0 mm) SCAD due to spatial resolution limits — correlate clinically and avoid reflex atherosclerotic PCI if stable',
      'CCTA has 100% sensitivity for distal branch SCAD and completely replaces invasive angiography in acute STEMI',
      'Zero coronary calcium rules out spontaneous coronary artery dissection',
      'Long smooth intramural haematoma is identical to a calcified nodule',
      'Intramural haematoma always enhances brightly above 400 HU during first-pass CCTA',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'On CCTA, SCAD can appear as an intimal dissection flap (Type 1) or more commonly a long smooth tapered sleeve-like intramural haematoma (soft-tissue attenuation ~40–70 HU, often accompanied by perivascular fat stranding/epicardial oedema) in a calcium-free vessel. Crucially, while CCTA is excellent for non-invasive FOLLOW-UP of proximal/mid-vessel SCAD healing (avoiding iatrogenic catheter dissection!), standard CCTA has limited spatial resolution for distal small (<1.5–2.0 mm) vessels—so a "normal" CCTA does NOT completely rule out distal SCAD in a classic high-suspicion clinical presentation!',
    incorrectOptionExplanations: {
      '0': 'Correct — recognises sleeve-like intramural haematoma + fat stranding + CAC 0 as SCAD while respecting CCTA’s spatial resolution limitation in small distal branches.',
      '1': 'CCTA misses distal small-vessel SCAD and is never used in place of primary PCI in acute STEMI.',
      '2': 'Most SCAD patients are young women WITH CAC = 0; absent calcium supports (rather than excludes) SCAD.',
      '3': 'Calcified nodules are bright focal (>400 HU) calcific protrusions, not long soft-tissue haematomas.',
      '4': 'Intramural haematoma is clotted blood inside the media (~40–70 HU), NOT bright >400 HU contrast lumen.',
    },
    clinicalReasoningPathway:
      'Young woman + CAC 0 + long smooth mid-LAD wall thickening + perivascular stranding -> Suspect SCAD -> Great for non-invasive healing follow-up of proximal/mid SCAD, but remember limited sensitivity in distal <1.5–2 mm branches.',
    clinicalPearl:
      'CCTA is the ideal non-invasive tool to document HEALING of proximal/mid SCAD at 3–6 months (avoiding risky repeat coronary catheterisation!), but a negative CCTA does NOT rule out distal small-branch SCAD!',
    examinationTrap:
      'Ruling out distal SCAD solely from a normal CCTA or performing repeat invasive angiography purely to check if proximal SCAD has healed.',
    guidelineReferenceIds: ['scct-acc-aha-2022-cadrads2', 'esc-2023-acs'],
  }),

  buildCtExpansionQuestion({
    num: 36,
    ctCurriculumCategory: 'CT-FFR and functional CAD correlation',
    subcategory: 'Where to Measure CT-FFR (Lesion-Specific vs Distal Vessel Tip)',
    difficulty: 'Advanced',
    questionType: 'CT-FFR clinical interpretation (CAD-RADS 2.0)',
    diagnosticTitle: 'Lesion-Specific CT-FFR (1–2 cm Distal to Stenosis) vs Distal Vessel-Tip CT-FFR',
    clinicalVignette:
      'A 63-year-old man with stable angina has a focal 55% mid-LAD stenosis on CCTA (CAD-RADS 3). Computed CT-FFR values along the LAD show: proximal to lesion = 0.96, 1–2 cm immediately distal to the mid-LAD lesion = 0.84, and at the very distal apical tip (2 mm vessel diameter, 8 cm further downstream with mild diffuse tapering) = 0.72. According to SCCT/CAD-RADS 2.0 CT-FFR interpretation standards, how should this lesion be classified?',
    options: [
      'Lesion-specific ischaemia NEGATIVE (I−, CT-FFR 0.84 at 1–2 cm distal to the focal stenosis) — CT-FFR MUST be sampled 1–2 cm distal to the stenosis rather than at the far distal apical tip, where diffuse vessel taper artificially lowers CT-FFR and causes unnecessary catheterisation',
      'Lesion-specific ischaemia POSITIVE (I+) because the distal apical tip value (0.72) always dictates focal stenting',
      'Borderline I± because the average of 0.84 and 0.72 is 0.78',
      'CT-FFR requires intravenous adenosine infusion during the CT scan',
      'Focal mid-LAD stenting will automatically raise the distal apical tip CT-FFR from 0.72 to 1.00',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'A cardinal rule of CT-FFR (Nørgaard / ADVANCE registry / CAD-RADS 2.0): ALWAYS measure lesion-specific CT-FFR **1–2 cm distal to the lower border of the focal stenosis** (NOT at the far apical vessel tip!). Because of progressive lumen tapering and diffuse non-obstructive atherosclerosis along a long LAD, distal vessel-tip CT-FFR frequently drifts below 0.80 without any focal pressure drop (ΔCT-FFR <0.10–0.12) and does NOT respond to focal stenting. Here, lesion-specific CT-FFR 1–2 cm distal to the stenosis is 0.84 (>0.80 = I−), safely deferring invasive angiography!',
    incorrectOptionExplanations: {
      '0': 'Correct — sample lesion-specific CT-FFR 1–2 cm distal to the stenosis (0.84 = I−, negative); distal tip drift reflects diffuse tapering, not a focal stentable lesion.',
      '1': 'Using the far apical tip CT-FFR value is the #1 cause of false-positive CT-FFR referrals to the cath lab.',
      '2': 'Never average lesion-specific and distal-tip CT-FFR values.',
      '3': 'CT-FFR uses computational fluid dynamics (CFD) derived from standard RESTING CCTA images—NO adenosine or extra radiation is needed!',
      '4': 'A gradual diffuse pressure gradient downstream of the lesion will NOT disappear after stenting a non-flow-limiting mid-LAD plaque.',
    },
    clinicalReasoningPathway:
      'Read CT-FFR 1–2 cm distal to focal stenosis (0.84 -> >0.80 = I−) + inspect ΔCT-FFR across lesion (0.96 -> 0.84 = 0.12 but distal still >0.80) -> Do NOT use far apical tip (0.72) to trigger focal stenting!',
    clinicalPearl:
      'CT-FFR CAD-RADS 2.0 zones (sampled 1–2 cm distal to stenosis!): >0.80 = I− (Defer ICA) | 0.76–0.80 = I± (Borderline/grey zone — integrate symptoms & anatomy) | ≤0.75 = I+ (Ischaemia positive)!',
    examinationTrap:
      'Referring a patient to invasive angiography based on a distal apical tip CT-FFR of 0.72 when the value 1–2 cm distal to the focal stenosis is 0.84.',
    guidelineReferenceIds: ['scct-acc-aha-2022-cadrads2', 'esc-2024-ccs'],
  }),

  buildCtExpansionQuestion({
    num: 37,
    ctCurriculumCategory: 'CT-FFR and functional CAD correlation',
    subcategory: 'CT-FFR Eligibility & Contraindications',
    difficulty: 'Advanced',
    questionType: 'Appropriate clinical use of CT-FFR',
    diagnosticTitle: 'Clinical Scenarios Where CT-FFR Is Validated vs Contraindicated / Unreliable',
    clinicalVignette:
      'Which patient is the MOST appropriate validated candidate for adding computational CT-FFR to CCTA to improve specificity and reduce unnecessary invasive coronary angiography?',
    options: [
      'A haemodynamically stable patient with chronic chest pain and a diagnostic, motion-free CCTA showing an intermediate 50–69% (CAD-RADS 3) or focal 70–89% (CAD-RADS 4A) native proximal LAD stenosis',
      'A patient with acute ST-elevation myocardial infarction presenting 2 hours after chest pain onset',
      'A patient with a severely motion-blurred non-diagnostic CCTA (CAD-RADS N) where the LAD lumen cannot be segmented',
      'A patient with prior metallic stents spanning the target lesion plus prior coronary artery bypass grafts and prosthetic metallic aortic valve',
      'A patient with CAD-RADS 0 completely normal coronary arteries',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'CT-FFR (validated in NXT, PLATFORM, ADVANCE, FORECAST, and TARGET trials) has its greatest clinical utility in STABLE patients with diagnostic-quality CCTA showing intermediate-to-moderate obstructive native coronary stenoses (CAD-RADS 3 [50–69%] and selected 4A [70–90%]), where it raises specificity markedly and cancels ~60% of unnecessary diagnostic invasive angiograms safely. CT-FFR is NOT validated or is unreliable in: (1) acute MI / unstable ACS (<30 days), (2) non-diagnostic / motion-blurred CCTA (garbage in, garbage out for 3D luminal segmentation), (3) heavily stented segments, CABG grafts, or complex congenital anomalies, and (4) completely normal CAD-RADS 0 vessels.',
    incorrectOptionExplanations: {
      '0': 'Correct — stable CAD-RADS 3 (50–69%) and selected 4A native stenoses on high-quality motion-free CCTA are the prime validated CT-FFR indications.',
      '1': 'Acute MI disrupts microvascular hyperaemia and demands urgent invasive care, not offline CT-FFR modelling.',
      '2': 'CT-FFR depends completely on accurate 3D coronary lumen segmentation; motion/blooming artefacts render CT-FFR non-computable or inaccurate.',
      '3': 'Target lesions inside metallic stents and bypass grafts are standard exclusions for routine commercial CT-FFR modelling.',
      '4': 'CAD-RADS 0 already rules out CAD with >99% NPV; adding CT-FFR adds zero clinical value.',
    },
    clinicalReasoningPathway:
      'CT-FFR sweet spot: Stable chest pain + high-quality motion-free CCTA + native CAD-RADS 3 (50–69%) or selected 4A -> Avoid in ACS, stented target lesions, CABG, and non-diagnostic scans.',
    clinicalPearl:
      'CT-FFR requires a clean, motion-free CCTA (good beta-blocker + SL nitroglycerin!) — it CANNOT rescue a blurry CAD-RADS N scan!',
    examinationTrap:
      'Ordering CT-FFR hoping it will salvage a motion-degraded or severely blooming CAD-RADS N scan.',
    guidelineReferenceIds: ['scct-acc-aha-2022-cadrads2', 'scct-2021-ccta-performance'],
  }),

  buildCtExpansionQuestion({
    num: 38,
    ctCurriculumCategory: 'CT-FFR and functional CAD correlation',
    subcategory: 'CT Myocardial Perfusion (CTP) vs CT-FFR',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Functional CT modality comparison',
    diagnosticTitle: 'Static vs Dynamic Stress CT Myocardial Perfusion (CTP) vs CT-FFR in Heavily Calcified / Stented Vessels',
    clinicalVignette:
      'A 72-year-old man with recurrent stable angina, two prior drug-eluting stents in the proximal LAD and RCA, and heavy coronary calcification (Agatston 1,350) undergoes CCTA, which shows indeterminate moderate-to-severe in-stent narrowing. Compared with computational CT-FFR, what is the unique practical advantage—and main trade-off—of vasodilator stress CT myocardial perfusion (CTP)?',
    options: [
      'Stress CTP directly images downstream myocardial contrast hypoperfusion during adenosine/regadenoson vasodilatation—remaining diagnostic even in stented or heavily calcified vessels where CT-FFR is excluded—at the trade-off of requiring a vasodilator stress agent, a second iodinated contrast bolus, and additional radiation dose',
      'Stress CTP requires zero vasodilator, zero extra contrast, and zero extra radiation compared with resting CCTA',
      'CT-FFR directly measures microvascular myocardial blood flow (mL/min/g) across prior bypass grafts and stents',
      'Stress CTP cannot detect subendocardial perfusion defects in the presence of coronary stents',
      'Dynamic stress CTP uses gadolinium contrast instead of iodinated contrast',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Both CT-FFR and stress CT myocardial perfusion (CTP) qualify for the CAD-RADS 2.0 ischaemia modifier (I+/I−). While CT-FFR needs NO extra scan, contrast, radiation, or vasodilator, it fails when dense stents, extreme calcium blooming, or CABG preclude accurate luminal segmentation. Stress CTP (static single-phase or dynamic time-attenuation quantitative MBF during adenosine/regadenoson) directly evaluates myocardial tissue perfusion downstream—bypassing stent/calcium blooming artefacts—at the cost of a vasodilator stress drug, extra iodinated contrast, and extra radiation dose.',
    incorrectOptionExplanations: {
      '0': 'Correct — stress CTP evaluates myocardial perfusion directly across stented/heavily calcified beds, trading off vasodilator stress, extra contrast, and extra radiation.',
      '1': 'Those advantages belong to CT-FFR (which uses resting CCTA alone), NOT stress CTP.',
      '2': 'CT-FFR models epicardial pressure drop mathematically (does not directly measure microvascular perfusion) and is limited in stented lesions/grafts.',
      '3': 'Evaluating ischaemia downstream of stents and dense calcium is precisely stress CTP’s chief clinical niche!',
      '4': 'CT myocardial perfusion uses standard iodinated CT contrast media, never gadolinium.',
    },
    clinicalReasoningPathway:
      'Stents / extreme calcium blooming blocking CT-FFR -> Stress CTP (or stress CMR/PET/echo) directly interrogates downstream myocardial perfusion -> Weigh extra contrast/radiation vs non-ionising stress CMR.',
    clinicalPearl:
      'CT-FFR = Zero extra scan/stress/contrast, best for native CAD-RADS 3; Stress CTP = Works even with stents & heavy calcium, but adds vasodilator + contrast + radiation!',
    examinationTrap:
      'Confusing CT-FFR (resting computational fluid dynamics, no vasodilator) with stress CTP (pharmacological vasodilator + second CT acquisition).',
    guidelineReferenceIds: ['scct-acc-aha-2022-cadrads2', 'scct-2021-ccta-performance'],
  }),

  buildCtExpansionQuestion({
    num: 39,
    ctCurriculumCategory: 'CT-FFR and functional CAD correlation',
    subcategory: 'Clinical Outcomes & Safe Deferral (ADVANCE / PLATFORM / TARGET)',
    difficulty: 'Advanced',
    questionType: 'Landmark CT-FFR trial evidence',
    diagnosticTitle: 'Clinical Safety of Deferring Invasive Angiography When CT-FFR >0.80 (ADVANCE Registry & TARGET Trial)',
    clinicalVignette:
      'A 60-year-old woman with stable exertional chest pain has a 55% proximal LCx stenosis on CCTA with a lesion-specific CT-FFR of 0.87 (CAD-RADS 3 / P2 / I−). Based on the ADVANCE registry (5,083 patients) and TARGET randomised trial, what is the expected 1-year clinical outcome if invasive coronary angiography is deferred in favour of optimal medical therapy?',
    options: [
      'Extremely low 1-year risk of cardiovascular death or myocardial infarction (<0.5%–1%) with safe avoidance of invasive angiography and markedly lower rates of non-obstructive ("normal") cath-lab referrals',
      'High 1-year risk (>15%) of sudden cardiac death unless confirmatory invasive FFR is performed immediately',
      'CT-FFR >0.80 has lower negative predictive value than standard exercise ECG treadmill testing',
      'ADVANCE showed CT-FFR changed clinical management in fewer than 5% of patients',
      'Deferral based on CT-FFR >0.80 is only safe when Agatston CAC = 0',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In the prospective multinational ADVANCE registry (>5,000 patients), adding CT-FFR reclassified core management plans in ~67% of patients, dramatically slashed rates of non-obstructive invasive angiography, and patients deferred to medical therapy with CT-FFR >0.80 experienced exceptionally low 1-year CV death/MI (~0.2–0.6%!). Likewise, the randomised TARGET trial (Circulation 2023) proved on-site CT-FFR significantly reduced unnecessary invasive coronary angiography showing non-obstructive CAD without increasing 1-year MACE.',
    incorrectOptionExplanations: {
      '0': 'Correct — ADVANCE and TARGET proved deferral with CT-FFR >0.80 is highly safe (<1% 1-year CV death/MI) and dramatically cuts unnecessary invasive angiograms.',
      '1': 'CT-FFR >0.80 carries an exceptionally favourable prognosis on OMT without routine confirmatory invasive FFR.',
      '2': 'CT-FFR has vastly higher diagnostic accuracy and NPV than exercise treadmill ECG.',
      '3': 'CT-FFR changed clinical management plans in roughly two-thirds (~67%) of patients in ADVANCE.',
      '4': 'CT-FFR is specifically applied to patients WITH coronary plaque/stenosis (where CAC is commonly >0).',
    },
    clinicalReasoningPathway:
      'Stable CAD-RADS 3 (55% LCx) + CT-FFR 0.87 (I−) -> ADVANCE / TARGET evidence -> Safely defer invasive angiography & treat with OMT.',
    clinicalPearl:
      'ADVANCE & TARGET trials: CT-FFR >0.80 safely defers ICA (<1% 1-yr CV death/MI) and slashes the "normal cath" rate!',
    examinationTrap:
      'Sending a stable CAD-RADS 3 patient with CT-FFR 0.87 directly to invasive angiography "just to double-check".',
    guidelineReferenceIds: ['scct-acc-aha-2022-cadrads2', 'esc-2024-ccs'],
  }),

  buildCtExpansionQuestion({
    num: 40,
    ctCurriculumCategory: 'CT-FFR and functional CAD correlation',
    subcategory: 'Interpreting the CT-FFR Borderline Grey Zone (0.76–0.80)',
    difficulty: 'Advanced',
    questionType: 'Clinical decision-making in CAD-RADS I±',
    diagnosticTitle: 'Managing the Borderline CT-FFR Zone (0.76–0.80, CAD-RADS Modifier I±)',
    clinicalVignette:
      'A 59-year-old man with mild exertional chest pain on minimal medical therapy has a focal 55% mid-RCA stenosis on CCTA (CAD-RADS 3 / P2) with a lesion-specific CT-FFR of 0.78 (1.5 cm distal to the stenosis). According to CAD-RADS 2.0, how is CT-FFR 0.78 coded and managed?',
    options: [
      'Coded as CAD-RADS 3 / P2 / I± (indeterminate/borderline ischaemia zone 0.76–0.80) — do NOT reflexively proceed to PCI; integrate symptom burden, anatomical location (proximal LAD/LMCA vs mid-RCA), trans-lesional ΔCT-FFR, and trial guideline-directed antianginal/preventive medical therapy first (with invasive FFR/stress testing if refractory symptoms persist)',
      'Coded as CAD-RADS 3 / P2 / I+ mandating emergency PCI within 24 hours',
      'Coded as CAD-RADS 3 / P2 / I− definitively ruling out ischaemia with 100% accuracy',
      'Borderline CT-FFR 0.78 automatically upgrades the stenosis score from CAD-RADS 3 to CAD-RADS 4B',
      'Immediately repeat CCTA the next day with double-dose beta-blocker',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Because the diagnostic agreement between non-invasive CT-FFR and invasive wire FFR dips specifically in the narrow 0.76–0.80 transition band (~50–65% invasive concordance), CAD-RADS 2.0 explicitly designates 0.76–0.80 as modifier **I±** (borderline/indeterminate ischaemia), reserving **I+** for ≤0.75 and **I−** for >0.80. In a stable patient with a mid-RCA lesion and mild symptoms not yet on full OMT, optimising medical therapy first (reserving invasive angiography + wire FFR for refractory angina or high-risk proximal LAD/LMCA territory) avoids unnecessary procedures.',
    incorrectOptionExplanations: {
      '0': 'Correct — CT-FFR 0.76–0.80 = CAD-RADS modifier I± -> integrate clinical symptoms, vessel importance, and OMT first rather than reflex stenting.',
      '1': 'CAD-RADS 2.0 reserves I+ for CT-FFR ≤0.75 (and never mandates emergency PCI for stable mild mid-RCA angina).',
      '2': 'I− requires CT-FFR >0.80; 0.78 sits squarely inside the I± borderline zone.',
      '3': 'CT-FFR modifies the I-category, never changing the anatomical CAD-RADS 3 stenosis category to 4B.',
      '4': 'Repeating CCTA does not change a borderline 0.78 computational flow estimate.',
    },
    clinicalReasoningPathway:
      'CT-FFR 0.78 -> Falls in 0.76–0.80 -> CAD-RADS modifier I± -> Mid-RCA + mild symptoms -> Trial OMT & clinical correlation rather than reflex ICA.',
    clinicalPearl:
      'CAD-RADS 2.0 CT-FFR bands: >0.80 = I− | 0.76–0.80 = I± (borderline!) | ≤0.75 = I+.',
    examinationTrap:
      'Treating CT-FFR 0.79 as an absolute automatic mandate for invasive PCI just like invasive FFR 0.70.',
    guidelineReferenceIds: ['scct-acc-aha-2022-cadrads2', 'esc-2024-ccs'],
  }),

  buildCtExpansionQuestion({
    num: 41,
    ctCurriculumCategory: 'TAVI, aortic root and structural heart CT',
    subcategory: 'Left Atrial Appendage (LAA) Thrombus vs Circulatory Stasis (Delayed-Phase CT)',
    difficulty: 'Advanced',
    questionType: 'Structural heart CT protocol (EACVI/SCCT 2020)',
    diagnosticTitle: 'Two-Phase (Arterial + 60-Second Delayed) Cardiac CT to Exclude Left Atrial Appendage Thrombus',
    clinicalVignette:
      'A 68-year-old man with persistent atrial fibrillation is scheduled for catheter ablation and undergoes pre-procedural cardiac CT. On the initial arterial-phase angiogram, the distal tip of the left atrial appendage (LAA) shows a triangular low-attenuation filling defect (65 HU). On a repeat targeted delayed-phase acquisition performed 60–90 seconds later (without extra contrast), the LAA fills completely and homogeneously with contrast (210 HU), with zero residual filling defect. What is the diagnosis?',
    options: [
      'Benign LAA circulatory stasis / slow contrast mixing ("pseudothrombus") — LAA thrombus is EXCLUDED with ~99% negative predictive value and ~98–100% specificity using the 60–90 second delayed-phase scan',
      'Definitive organised LAA thrombus — cancel ablation immediately because the arterial phase showed a filling defect',
      'Left atrial myxoma arising from the LAA tip',
      'Pericardial recess fluid mimicking the LAA',
      'Mandatory transoesophageal echocardiography is still required in every patient even after complete homogeneous delayed-phase LAA filling',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'On single arterial-phase cardiac CT, sluggish blood flow in a fibrillating LAA frequently fails to mix completely with early contrast, creating a triangular low-attenuation "pseudothrombus" (low specificity ~70–80%). Adding a single low-dose **delayed-phase acquisition at 60–90 seconds** (or dual-energy iodine mapping) allows slow-flowing blood to opacify completely (eliminating stasis pseudothrombus while true avascular thrombus persists as a sharp dark defect!), raising Cardiac CT sensitivity and specificity for LAA thrombus to **~98–100%** (matching TEE per EACVI/SCCT 2020 Structural CT Consensus and ESC 2024 AF Guidelines!).',
    incorrectOptionExplanations: {
      '0': 'Correct — complete homogeneous LAA opacification on the 60–90 s delayed scan definitively proves arterial-phase circulatory stasis ("pseudothrombus") and excludes LAA thrombus (~99% NPV).',
      '1': 'True avascular thrombus NEVER fills with contrast on delayed-phase imaging; arterial-phase filling defects alone are frequently stasis artefacts.',
      '2': 'Myxomas typically attach to the fossa ovalis of the interatrial septum and persist as a filling defect on delayed imaging.',
      '3': 'Pericardial recesses sit outside the left atrium and do not fill with intravenous contrast at 60 seconds.',
      '4': 'A diagnostic two-phase (arterial + delayed) cardiac CT showing complete LAA opacification is an established guideline alternative to TEE for excluding LAA thrombus.',
    },
    clinicalReasoningPathway:
      'Arterial-phase LAA filling defect -> Check 60–90 s delayed phase -> Completely fills homogeneously = Slow-flow stasis (NO thrombus!); Persists sharply dark = True LAA thrombus!',
    clinicalPearl:
      'Never diagnose LAA thrombus from an arterial-phase CT alone! Always add a 60–90 s delayed-phase acquisition: fills in = Stasis; stays dark = True Thrombus (~99% NPV vs TEE)!',
    examinationTrap:
      'Cancelling AF ablation or LAA occlusion based solely on an arterial-phase LAA filling defect without a 60-second delayed scan.',
    guidelineReferenceIds: ['eacvi-scct-2020-structural-ct', 'esc-2024-af'],
  }),

  buildCtExpansionQuestion({
    num: 42,
    ctCurriculumCategory: 'Radiation dose, contrast safety and clinical pathways',
    subcategory: 'Effective Radiation Dose Calculation (DLP × k-Factor)',
    difficulty: 'Foundation',
    questionType: 'Quantitative cardiac CT radiation dosimetry',
    diagnosticTitle: 'Estimating Effective Radiation Dose (mSv) from Dose-Length Product (DLP) in Adult Cardiac CT',
    clinicalVignette:
      'Following a prospective ECG-triggered coronary CT angiogram, the scanner dose report lists a CTDIvol of 7.5 mGy and a Dose-Length Product (DLP) of 100 mGy·cm. Using the standard European/SCCT adult chest conversion factor (k = 0.014 mSv/[mGy·cm], noting newer cardiac-specific tissue weighting estimates up to ~0.026), what is the estimated effective radiation dose using the standard 0.014 chest k-factor?',
    options: [
      '1.4 mSv (100 mGy·cm × 0.014 = 1.4 mSv — well within modern SCCT benchmark <3–5 mSv)',
      '14.0 mSv (100 × 0.14)',
      '0.14 mSv (100 × 0.0014)',
      '75.0 mSv (CTDIvol × 10)',
      '100 mSv (DLP equals effective dose 1:1)',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Effective radiation dose (E, in millisieverts [mSv]) is estimated from Dose-Length Product (DLP, in mGy·cm) multiplied by the anatomical conversion k-factor: E = DLP × k. Using the conventional adult chest conversion factor k = 0.014 mSv/(mGy·cm), DLP 100 mGy·cm × 0.014 = 1.4 mSv (note: updated ICRP-103 cardiac-specific k-factors of ~0.026 would yield ~2.6 mSv—still very low compared with historical 12–15 mSv nuclear SPECT or retrospective helical CT). SCCT 2018 Radiation Optimization benchmarks target median CCTA DLP ≤200–400 mGy·cm.',
    incorrectOptionExplanations: {
      '0': 'Correct — 100 mGy·cm × 0.014 mSv/(mGy·cm) = 1.4 mSv.',
      '1': 'Off by a factor of 10 (k is 0.014, not 0.14).',
      '2': 'Off by a factor of 10 too low (k is 0.014, not 0.0014).',
      '3': 'Effective dose is derived from DLP (which incorporates scan length), NOT CTDIvol × 10.',
      '4': 'DLP (mGy·cm) and effective dose (mSv) differ by the anatomical k-factor (~0.014–0.026).',
    },
    clinicalReasoningPathway:
      'Effective dose (mSv) = DLP (mGy·cm) × k-factor -> 100 × 0.014 = 1.4 mSv (low-dose modern prospective CCTA).',
    clinicalPearl:
      'Effective Dose = DLP × 0.014 (standard adult chest k-factor; ICRP-103 cardiac-specific ~0.026) — keeping z-axis scan length tight (carina to cardiac base) directly slashes DLP!',
    examinationTrap:
      'Confusing CTDIvol (mGy, dose per slice) with DLP (mGy·cm, dose × scan length) or misplacing the decimal point in 0.014.',
    guidelineReferenceIds: ['scct-2018-radiation-optimization'],
  }),

  buildCtExpansionQuestion({
    num: 43,
    ctCurriculumCategory: 'Radiation dose, contrast safety and clinical pathways',
    subcategory: 'Contrast Media Safety, Metformin & Allergy Premedication (ACR 2024)',
    difficulty: 'Foundation',
    questionType: 'Iodinated contrast safety (ACR 2024)',
    diagnosticTitle: 'Metformin Management and Shellfish Allergy Myth Before Iodinated Cardiac CT (ACR 2024 Manual)',
    clinicalVignette:
      'A 61-year-old man with type 2 diabetes taking metformin 1,000 mg twice daily (stable eGFR 58 mL/min/1.73 m², no AKI) is referred for outpatient CCTA. He mentions he developed hives after eating shrimp 10 years ago, but has never reacted to iodinated CT contrast. According to the ACR 2024 Manual on Contrast Media, which preparation is appropriate?',
    options: [
      'Do NOT withhold metformin (eGFR ≥30 mL/min/1.73 m² with no AKI) and do NOT administer routine corticosteroid premedication for isolated shellfish allergy (shellfish allergy is mediated by tropomyosin, NOT iodine, and does not predict iodinated contrast anaphylaxis)',
      'Stop metformin for 48 hours before AND 48 hours after CCTA in every diabetic patient regardless of eGFR',
      'Shellfish allergy is an absolute contraindication to iodinated CT contrast',
      'Administer 3 days of high-dose oral prednisolone solely because of his shrimp allergy',
      'Perform urgent haemodialysis immediately after CCTA to clear metformin',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Under the ACR 2024 Manual on Contrast Media: (1) For intravenous iodinated contrast, patients with NO AKI and eGFR ≥30 mL/min/1.73 m² do NOT need to discontinue metformin either before or after the scan (only withhold metformin at the time of contrast and recheck renal function at 48 hours if eGFR <30 mL/min/1.73 m², AKI is present, or undergoing intra-arterial catheterisation with renal embolisation risk!). (2) Shellfish/seafood allergy is caused by muscle protein tropomyosin—NOT elemental iodine—and is NOT a specific risk factor for iodinated contrast reactions, so routine steroid premedication is NOT indicated (premedication is reserved for prior moderate/severe allergic-like reactions to iodinated contrast itself, plus switching to a different low-osmolar agent).',
    incorrectOptionExplanations: {
      '0': 'Correct — ACR 2024 confirms no metformin hold needed for IV contrast when eGFR ≥30 without AKI, and no steroid premedication for shellfish allergy.',
      '1': 'Blanket 48-hour metformin holds in patients with eGFR ≥30 are outdated and cause unnecessary hyperglycaemia.',
      '2': 'Shellfish allergy is NOT a contraindication to iodinated contrast media.',
      '3': 'Routine steroid premedication for shellfish allergy is unnecessary, delays care, and causes steroid-induced hyperglycaemia/infections.',
      '4': 'Haemodialysis is never indicated for routine CCTA in a patient with eGFR 58.',
    },
    clinicalReasoningPathway:
      'ACR 2024 Contrast Safety: IV contrast + eGFR ≥30 + no AKI -> Continue metformin! Shellfish allergy -> Tropomyosin protein (not iodine) -> No routine steroid premedication!',
    clinicalPearl:
      'ACR 2024 Contrast Rules: IV contrast + eGFR ≥30 (no AKI) = Keep metformin; eGFR <30 or AKI = Hold metformin 48 h & recheck Cr. Shellfish allergy ≠ Iodine contrast allergy!',
    examinationTrap:
      'Cancelling or delaying an outpatient CCTA for 13-hour steroid premedication solely due to a shellfish allergy or holding metformin unnecessarily at eGFR 58.',
    guidelineReferenceIds: ['acr-2024-contrast-media-safety', 'scct-2021-ccta-performance'],
  }),

  buildCtExpansionQuestion({
    num: 44,
    ctCurriculumCategory: 'Radiation dose, contrast safety and clinical pathways',
    subcategory: 'ESC 2024 CCS Pre-Test Likelihood & CCTA vs Functional Testing',
    difficulty: 'Advanced',
    questionType: 'Diagnostic pathway selection (ESC 2024 CCS)',
    diagnosticTitle: 'Risk-Factor-Weighted Clinical Likelihood (RF-CL) and Selecting CCTA vs Functional Stress Imaging (ESC 2024 CCS)',
    clinicalVignette:
      'A 54-year-old woman with dyslipidaemia and atypical exertional chest pain has a calculated Risk-Factor-Weighted Clinical Likelihood (RF-CL) of obstructive CAD of 18% (low-to-moderate likelihood, >5%–50%). She has a normal resting ECG, regular sinus rhythm at 62 bpm, normal renal function, and no prior coronary stents or CABG. According to the 2024 ESC Chronic Coronary Syndromes Guidelines, what is the preferred Class I first-line diagnostic test?',
    options: [
      'Coronary CT angiography (CCTA) is Class I recommended as the preferred first-line test in patients with low-to-moderate (>5%–50%) clinical likelihood of obstructive CAD to rule out obstructive CAD and detect non-obstructive atherosclerosis',
      'Direct invasive coronary angiography without prior non-invasive testing is Class I recommended at 18% clinical likelihood',
      'Routine exercise ECG treadmill testing alone is Class I preferred over CCTA for ruling out CAD',
      'No diagnostic testing is permitted unless clinical likelihood exceeds 85%',
      'Non-contrast Agatston calcium score alone rules out obstructive CAD in symptomatic patients at 18% likelihood',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The 2024 ESC CCS Guidelines introduced the Risk-Factor-Weighted Clinical Likelihood (RF-CL) model (age, sex, symptom score, + number of CV risk factors, optionally adjusted by CACS): ≤5% very low (consider deferring testing); >5%–15% low and >15%–50% moderate -> **CCTA is Class I (LOE A)** preferred (especially to exclude obstructive CAD and guide preventive therapy); >15%–85% moderate-to-high -> functional stress imaging (stress CMR, PET, stress echo, SPECT) is Class I (and preferred in patients with known prior CAD/stents/heavy calcium/high likelihood >50%–85%); >85% very high likelihood with severe refractory symptoms -> direct invasive angiography (Class I).',
    incorrectOptionExplanations: {
      '0': 'Correct — ESC 2024 CCS designates CCTA Class I (LOE A) as the preferred rule-out and plaque-detection test across low-to-moderate (>5%–50%) clinical likelihood.',
      '1': 'Direct ICA is reserved for very high (>85%) clinical likelihood with severe/refractory symptoms or high-risk instability, NOT 18% likelihood.',
      '2': 'ESC 2024 CCS downgraded exercise ECG for diagnostic rule-out because of poor sensitivity/specificity compared with CCTA and stress imaging.',
      '3': 'Testing is explicitly indicated once clinical likelihood exceeds >5% (especially >15%).',
      '4': 'In symptomatic patients, CAC alone can miss obstructive non-calcified soft plaque (though ESC 2024 allows CACS to refine very-low/low RF-CL downwards when appropriate; diagnostic CCTA rules out CAD definitively).',
    },
    clinicalReasoningPathway:
      'ESC 2024 CCS RF-CL: ≤5% defer | >5%–50% -> CCTA preferred (Class I) | >15%–85% (or known CAD/stents/high Ca) -> Functional stress imaging (Class I) | >85% refractory -> Direct ICA.',
    clinicalPearl:
      'ESC 2024 CCS Diagnostic Split: Low-Moderate likelihood (>5%–50%) without prior CAD = CCTA (rule-out + plaque); Moderate-High (>50%–85%) or known CAD/stents = Functional stress imaging (CMR/PET/echo)!',
    examinationTrap:
      'Using CCTA first-line in a patient with 4 prior stents and 80% likelihood instead of functional stress imaging—or ordering direct ICA at 18% likelihood.',
    guidelineReferenceIds: ['esc-2024-ccs', 'scct-2021-ccta-performance'],
  }),

  buildCtExpansionQuestion({
    num: 45,
    ctCurriculumCategory: 'Radiation dose, contrast safety and clinical pathways',
    subcategory: 'Contrast-Associated AKI Risk & Prophylaxis in Cardiac CT (ACR 2024)',
    difficulty: 'Advanced',
    questionType: 'Renal safety thresholds for IV CT contrast',
    diagnosticTitle: 'Actual Risk of Intravenous Post-Contrast AKI Across CKD Stages and Prophylaxis Threshold (ACR 2024)',
    clinicalVignette:
      'A 70-year-old man with stable chronic kidney disease stage 3a (eGFR 48 mL/min/1.73 m², no acute kidney injury) requires a pre-TAVI cardiac and aorto-iliofemoral CT angiogram. Based on the ACR–NKF 2020/2024 Consensus on Intravenous Iodinated Contrast Media in Kidney Disease, what is his risk of contrast-induced AKI and what renal prophylaxis is recommended?',
    options: [
      'Intravenous contrast-induced AKI risk at stable eGFR ≥45 mL/min/1.73 m² is near zero — routine IV saline prophylaxis is NOT required (prophylactic isotonic saline hydration is targeted strictly to patients with AKI or severe CKD eGFR <30 mL/min/1.73 m², and consider individually at eGFR 30–44 with multiple risk factors)',
      'IV contrast carries a 35% risk of permanent dialysis at eGFR 48 — TAVI CT is strictly contraindicated',
      'Mandatory 24-hour inpatient IV sodium bicarbonate + oral N-acetylcysteine before TAVI CT',
      'Perform non-contrast MRI instead because TAVI annular sizing never requires CT in CKD stage 3a',
      'Administer 250 mL of high-osmolar contrast to maximise aorto-iliac opacification',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Large propensity-matched studies incorporated into the ACR–NKF Consensus and ACR 2024 Manual on Contrast Media clarified that true INTRAVENOUS contrast-induced AKI has been historically overestimated: at stable eGFR ≥45 mL/min/1.73 m², the risk of IV contrast-induced AKI is virtually zero (~0%), and even at eGFR 30–44 mL/min/1.73 m² it is very low (~0–2%). Therefore, routine IV volume expansion is indicated ONLY for patients with AKI or severe CKD (eGFR <30 mL/min/1.73 m²) (or selected eGFR 30–44 with high risk)—and low-contrast-volume low-kVp TAVI CT protocols (using as little as 40–60 mL iso-/low-osmolar contrast) safely deliver full annular and iliofemoral sizing!',
    incorrectOptionExplanations: {
      '0': 'Correct — IV contrast-induced AKI risk is near zero at stable eGFR ≥45; routine IV saline prophylaxis is reserved for eGFR <30 / AKI (while using low-kVp contrast-sparing TAVI protocols).',
      '1': 'Withholding essential TAVI planning CT at eGFR 48 due to exaggerated "contrast nephropathy fear" causes severe patient harm.',
      '2': 'PRESERVE and AMACING disproved sodium bicarbonate and NAC, and routine IV hydration is unnecessary at eGFR 48.',
      '3': 'ECG-gated low-volume CT angiography remains the Class I gold standard for TAVI annular/coronary-height/calcium/iliofemoral planning at eGFR 48.',
      '4': 'High-osmolar contrast is obsolete and nephrotoxic; low-kVp protocols minimise low-/iso-osmolar contrast to ~50–70 mL.',
    },
    clinicalReasoningPathway:
      'ACR-NKF IV Contrast CKD ladder: eGFR ≥45 = ~0% risk (no IV prophylaxis needed) | eGFR 30–44 = very low risk (individualise if multiple risks) | eGFR <30 or AKI = Isotonic saline + minimise low-kVp contrast volume.',
    clinicalPearl:
      'ACR-NKF IV Contrast cut-off for routine IV saline prophylaxis = eGFR <30 mL/min/1.73 m² (or AKI), NOT eGFR <60! Always optimise low-kVp protocols to cut contrast volume.',
    examinationTrap:
      'Cancelling a vital pre-TAVI CT or admitting a patient with stable eGFR 48 for overnight sodium bicarbonate + N-acetylcysteine.',
    guidelineReferenceIds: ['acr-2024-contrast-media-safety', 'scct-2019-tavi-ct-consensus'],
  }),
];
