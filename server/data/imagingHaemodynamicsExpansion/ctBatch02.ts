/**
 * Phase 7D — Cardiac CT Expansion Batch 02 (Items 16–30 of 45)
 * Exact Blueprint Gaps:
 * - Coronary artery calcium (Agatston) scoring:          +4 of 7 (items 16–19)
 * - CAD-RADS 2.0 classification and plaque burden:       +8 of 8 (items 20–27)
 * - Coronary plaque characterisation and HRP:            +3 of 8 (items 28–30)
 */

import type { CtPilotQuestionRecord } from '../../../src/types/ct.ts';
import { buildCtExpansionQuestion } from './helpers.ts';

export const CT_EXPANSION_BATCH_02: CtPilotQuestionRecord[] = [
  buildCtExpansionQuestion({
    num: 16,
    ctCurriculumCategory: 'Coronary artery calcium (Agatston) scoring',
    subcategory: 'CAC-DRS & Non-Gated Chest CT Reporting',
    difficulty: 'Foundation',
    questionType: 'Incidental CAC reporting (SCCT 2021)',
    diagnosticTitle: 'Reporting Incidental Coronary Artery Calcium on Non-ECG-Gated Chest CT (CAC-DRS / Visual Ordinal Scoring)',
    clinicalVignette:
      'A 63-year-old asymptomatic smoker undergoes a non-contrast, non-ECG-gated low-dose lung cancer screening chest CT. Prominent diffuse calcification is clearly visible along the proximal-to-mid LAD, LCx, and RCA. According to the SCCT 2021 CAC Consensus and CAC-DRS, how should this incidental finding be handled?',
    options: [
      'Report coronary artery calcification routinely on ALL non-contrast chest CTs using visual ordinal severity grading (none, mild, moderate, severe) or CAC-DRS (e.g., V3 — severe) because incidental CAC strongly predicts future cardiovascular events and should trigger preventive lipid/risk-factor management',
      'Omit coronary calcification completely from chest CT reports because the scan was not ECG-gated',
      'Always order a separate ECG-gated Agatston scan even when severe diffuse 3-vessel calcification is already obvious on the chest CT',
      'Refer the asymptomatic patient immediately for invasive coronary angiography',
      'Assign an exact Agatston numerical score from a 5 mm non-gated chest CT without noting it is non-standard',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'SCCT/STR guidelines and CAC-DRS assign a Class I recommendation to reporting incidental CAC on EVERY non-contrast non-gated chest CT (such as lung cancer screening CTs) using a simple visual ordinal scale (None = V0, Mild = V1, Moderate = V2, Severe = V3) plus vessel count (N1–N4). Visual ordinal CAC on non-gated chest CT correlates strongly with gated Agatston categories and independently predicts MI and mortality, prompting primary preventive statin/lifestyle intervention without needing a redundant gated CAC scan when moderate-to-severe CAC is already unequivocal.',
    incorrectOptionExplanations: {
      '0': 'Correct — visual ordinal CAC grading (none/mild/moderate/severe or CAC-DRS V0–V3) should be routinely reported on all non-contrast chest CTs to guide preventive cardiology care.',
      '1': 'Ignoring visible coronary calcium on chest CT misses a major zero-cost opportunity for primary ASCVD prevention.',
      '2': 'When moderate-to-severe 3-vessel CAC is already clearly visible on chest CT, statin therapy is already indicated without extra radiation from a repeat gated CAC scan.',
      '3': 'Asymptomatic coronary calcification—even severe—is NEVER an indication for routine invasive coronary angiography or prophylactic PCI.',
      '4': 'Standard Agatston scores require gated 3.0 mm 120 kVp acquisition; on non-gated CTs, visual ordinal (V0–V3) or clearly labelled non-gated ordinal estimation is preferred.',
    },
    clinicalReasoningPathway:
      'Incidental CAC on non-gated chest CT -> Report visually (None/Mild/Moderate/Severe, CAC-DRS V0–V3) -> Trigger preventive risk factor & statin discussion -> Do NOT refer asymptomatic patient for ICA.',
    clinicalPearl:
      'CAC-DRS codes: Agatston A0 (0), A1 (1–99), A2 (100–299), A3 (≥300) OR Visual V0–V3 + Vessel modifier N1–N4 (including LMCA!).',
    examinationTrap:
      'Referring an asymptomatic patient with severe incidental CAC on lung screening CT directly to invasive coronary angiography instead of preventive statin therapy.',
    guidelineReferenceIds: ['scct-2021-plaque-cac-consensus'],
  }),

  buildCtExpansionQuestion({
    num: 17,
    ctCurriculumCategory: 'Coronary artery calcium (Agatston) scoring',
    subcategory: 'Very High CAC (≥1,000 AU) & Left Main CAC',
    difficulty: 'Advanced',
    questionType: 'Extreme CAC risk stratification',
    diagnosticTitle: 'Secondary-Prevention-Equivalent Risk of Extreme CAC (≥1,000 AU) and Left Main Calcification',
    clinicalVignette:
      'A 64-year-old asymptomatic man with hyperlipidaemia and hypertension has an Agatston CAC score of 1,180 AU, including 220 AU localised in the left main coronary artery (LMCA). He has no exertional chest pain or dyspnoea and exercises vigorously 45 minutes daily. What is his cardiovascular risk tier and optimal management?',
    options: [
      'Event risk equivalent to established secondary-prevention ASCVD (annualised MACE ~2.5–3%/year) — initiate intensive LDL-C lowering (high-intensity statin ± ezetimibe targeting LDL-C <1.4–1.8 mmol/L), low-dose aspirin (if low bleeding risk), and aggressive risk-factor control, WITHOUT routine invasive angiography or revascularisation while completely asymptomatic with high exercise capacity',
      'Low risk because he exercises vigorously without symptoms — defer statin therapy',
      'Mandatory immediate invasive coronary angiography and prophylactic left main stenting despite zero symptoms',
      'Left main calcium has the same prognostic weight as distal RCA calcium',
      'Start dual antiplatelet therapy with aspirin + ticagrelor lifelong for asymptomatic CAC',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In the CAC Consortium and MESA studies, an Agatston CAC ≥1,000 AU (and particularly ≥25% calcium burden in the left main coronary artery) confers a 10-year cardiovascular event rate comparable to stable secondary-prevention patients (FOURIER placebo arm equivalent!). Per SCCT 2021 CAC Consensus, management focuses on intensive preventive pharmacotherapy (high-intensity statin ± ezetimibe targeting aggressive LDL-C goals, low-dose aspirin if low bleeding risk, BP <130/80 mmHg, lifestyle), while AVOIDING routine asymptomatic invasive coronary angiography or revascularisation (which has zero mortality benefit in asymptomatic patients without proven high-risk ischaemia).',
    incorrectOptionExplanations: {
      '0': 'Correct — CAC ≥1,000 AU = secondary-prevention-equivalent risk -> intensive statin ± ezetimibe + aspirin (if low bleeding risk) + strict risk control, NOT routine asymptomatic ICA.',
      '1': 'High exercise tolerance does not negate the severe atherosclerotic plaque burden of CAC 1,180 AU.',
      '2': 'CAC measures calcified plaque burden, NOT luminal stenosis severity, and routine asymptomatic PCI is not supported.',
      '3': 'Left main calcification independently predicts higher cardiovascular and all-cause mortality than equivalent calcium confined to non-LMCA vessels.',
      '4': 'DAPT (aspirin + ticagrelor) is reserved for ACS or post-PCI, not asymptomatic primary-prevention CAC.',
    },
    clinicalReasoningPathway:
      'Asymptomatic CAC ≥1,000 AU (+ LMCA calcium) -> Secondary-prevention-equivalent event rate -> High-intensity statin (± ezetimibe) + aspirin (if low bleed risk) -> Avoid unnecessary asymptomatic cath.',
    clinicalPearl:
      'CAC ≥1,000 AU = "Secondary prevention without a prior MI" -> Treat LDL-C aggressively like secondary prevention, consider aspirin, but do NOT cath an asymptomatic patient purely for high CAC!',
    examinationTrap:
      'Ordering invasive coronary angiography immediately in an asymptomatic high-fitness adult solely because their Agatston score exceeded 1,000.',
    guidelineReferenceIds: ['scct-2021-plaque-cac-consensus', 'esc-2024-ccs'],
  }),

  buildCtExpansionQuestion({
    num: 18,
    ctCurriculumCategory: 'Coronary artery calcium (Agatston) scoring',
    subcategory: 'CAC Score vs Age/Sex Percentiles in Younger Adults',
    difficulty: 'Advanced',
    questionType: 'MESA percentile risk interpretation',
    diagnosticTitle: 'Clinical Significance of Any Non-Zero CAC (e.g., CAC 18 AU) in a Young Adult (<45 Years)',
    clinicalVignette:
      'A 41-year-old man with a paternal history of premature MI at age 48 undergoes CAC scoring and obtains an absolute Agatston score of 18 AU (placing him at the 96th MESA percentile for his age and sex). How should an absolute CAC of 18 AU be interpreted in a 41-year-old compared with a 74-year-old?',
    options: [
      'In a 41-year-old, ANY detectable coronary calcium (CAC >0, especially >75th–90th MESA percentile) signifies premature accelerated atherosclerosis with substantially elevated lifetime ASCVD risk and strongly supports early statin therapy and intensive preventive intervention',
      'Because absolute CAC is <100 AU, his cardiovascular risk is negligible and statins should be deferred until age 60',
      'Absolute CAC thresholds (0 / 1–99 / ≥100) carry identical relative risk across ages 40 to 85 regardless of percentiles',
      'CAC 18 AU at age 41 is a normal physiological finding present in >75% of healthy 40-year-old men',
      'A non-zero CAC at age 41 mandates immediate CCTA and stress testing even when completely asymptomatic',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In adults aged <45–50 years, >85–90% have CAC = 0; therefore, even a modest absolute CAC of 10–30 AU puts a 41-year-old above the 90th–95th percentile and carries a 3–5-fold higher hazard of premature CHD events (CARDIA / CAC Consortium). That is precisely why ACC/AHA and SCCT 2021 guidelines use BOTH absolute CAC (≥100) AND age/sex/race percentile (≥75th percentile) as statin-initiation triggers—especially crucial in younger adults and women!',
    incorrectOptionExplanations: {
      '0': 'Correct — CAC >0 (>75th–90th percentile) in a 41-year-old reflects premature accelerated atherosclerosis warranting early statin therapy.',
      '1': 'Waiting for CAC to hit 100 AU in a 41-year-old ignores >95th percentile premature atherosclerosis and misses decades of preventive benefit.',
      '2': 'Absolute score predicts short-term (10-year) risk best, whereas age/sex percentile captures accelerated lifetime trajectory in younger adults (<50 years).',
      '3': 'The vast majority (~85–90%) of healthy 40-year-old men have CAC = 0.',
      '4': 'Asymptomatic premature CAC calls for preventive statin and lifestyle therapy, not routine stress testing or CCTA.',
    },
    clinicalReasoningPathway:
      'Young adult (41 y) + CAC 18 AU -> 96th MESA percentile (≥75th percentile trigger!) -> Premature subclinical ASCVD -> Initiate preventive statin + intensive risk modification.',
    clinicalPearl:
      'Statin trigger on CAC = Absolute CAC ≥100 OR MESA ≥75th percentile (the ≥75th percentile rule specifically catches premature atherosclerosis in younger adults & women!).',
    examinationTrap:
      'Reassuring a 41-year-old with CAC 18 AU (96th percentile) simply because the absolute number is below 100.',
    guidelineReferenceIds: ['scct-2021-plaque-cac-consensus'],
  }),

  buildCtExpansionQuestion({
    num: 19,
    ctCurriculumCategory: 'Coronary artery calcium (Agatston) scoring',
    subcategory: 'Aortic Valve Calcium Scoring (CT-AVC) for Low-Flow Low-Gradient AS',
    difficulty: 'Advanced',
    questionType: 'Non-coronary structural calcium scoring',
    diagnosticTitle: 'Sex-Specific Non-Contrast CT Aortic Valve Calcium (CT-AVC) Thresholds for Severe Aortic Stenosis',
    clinicalVignette:
      'A 78-year-old woman with paradoxical low-flow, low-gradient aortic stenosis (AVA 0.85 cm², mean gradient 28 mmHg, LVEF 60%, stroke volume index 31 mL/m²) undergoes non-contrast ECG-gated CT aortic valve calcium scoring (120 kVp, 3.0 mm) to adjudicate true-severe versus moderate stenosis. Her CT-AVC score is 1,480 Agatston units (AU). According to ESC/EACTS 2025 VHD and EACVI/SCCT guidelines, how is this CT-AVC score interpreted?',
    options: [
      'Severe aortic stenosis is LIKELY (women severe threshold ≥1,200 AU [very likely ≥1,600 AU]; men severe threshold ≥2,000 AU [very likely ≥3,000 AU]) — women require significantly less calcium mass than men for the same haemodynamic stenosis severity',
      'Severe aortic stenosis is EXCLUDED because the threshold is universally ≥2,000 AU for both men and women',
      'Aortic valve calcium scoring is performed on contrast-enhanced CCTA using a 400 HU threshold',
      'Men have a LOWER calcium threshold (≥1,200 AU) than women (≥2,000 AU)',
      'CT-AVC scoring cannot be used in preserved-LVEF paradoxical low-flow low-gradient AS',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Because women have smaller aortic annuli and develop more leaflet fibrosis relative to calcification than men, CT-AVC severe aortic stenosis thresholds are strictly SEX-SPECIFIC (ESC/EACTS VHD & EACVI/SCCT 2020): Severe AS likely: ≥1,200 AU in WOMEN (≥1,600 AU very likely; <800 AU unlikely) vs ≥2,000 AU in MEN (≥3,000 AU very likely; <1,600 AU unlikely). Always exclude mitral annular, LVOT, aortic wall, and coronary ostial calcium when tracing strictly within the aortic valve leaflets!',
    incorrectOptionExplanations: {
      '0': 'Correct — 1,480 AU in a woman exceeds the ≥1,200 AU sex-specific threshold confirming severe AS is likely.',
      '1': 'Applying the male ≥2,000 AU threshold to a woman systematically misses true severe AS.',
      '2': 'Standard CT-AVC uses the exact same NON-CONTRAST 120 kVp, 3.0 mm, ≥130 HU Agatston protocol as coronary calcium scoring.',
      '3': 'The sex thresholds are reversed here: women ≥1,200 AU, men ≥2,000 AU.',
      '4': 'Paradoxical (normal-EF) low-flow low-gradient AS is one of the primary Class I/IIa indications for CT-AVC!',
    },
    clinicalReasoningPathway:
      'Discordant low-gradient AS (AVA <1.0, MG <40) -> Non-contrast CT-AVC (120 kVp, 3 mm) -> Check sex-specific cut-offs: Women ≥1,200 AU (1,480 = Severe likely!), Men ≥2,000 AU.',
    clinicalPearl:
      'CT-AVC Severe AS cut-offs: Women ≥1,200 AU (very likely ≥1,600) | Men ≥2,000 AU (very likely ≥3,000) — exclude LVOT, coronary ostia, and mitral annulus!',
    examinationTrap:
      'Using the 2,000 AU male cut-off in a woman with 1,480 AU and falsely downgrading her true-severe AS to moderate.',
    guidelineReferenceIds: ['eacvi-scct-2020-structural-ct', 'esc-eacts-2025-vhd'],
  }),

  buildCtExpansionQuestion({
    num: 20,
    ctCurriculumCategory: 'CAD-RADS 2.0 classification and plaque burden',
    subcategory: 'CAD-RADS 2.0 Stenosis Grading Scale (0 to 5)',
    difficulty: 'Foundation',
    questionType: 'Structured CAD-RADS 2.0 categorisation',
    diagnosticTitle: 'Distinguishing CAD-RADS 4A vs CAD-RADS 4B (High-Risk Anatomy Rules)',
    clinicalVignette:
      'A 64-year-old man with stable exertional angina undergoes CCTA. Findings: 55% stenosis of the distal left main coronary artery (LMCA), 45% stenosis of the mid-LAD, 30% stenosis of the proximal LCx, and 40% stenosis of the mid-RCA, with moderate overall plaque burden (P2). What is the exact CAD-RADS 2.0 category?',
    options: [
      'CAD-RADS 4B / P2 — because ANY ≥50% left main coronary artery stenosis automatically triggers 4B (just like ≥70% 3-vessel obstructive disease)',
      'CAD-RADS 3 / P2 — because maximal stenosis is 50–69% across all vessels',
      'CAD-RADS 4A / P2 — because only a single vessel exceeds 50%',
      'CAD-RADS 5 / P2 — because left main disease is always coded as total occlusion',
      'CAD-RADS 2 / P2 — because distal LMCA requires ≥70% stenosis to reach CAD-RADS 4B',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In CAD-RADS 2.0 (2022 SCCT/ACC/AHA/ACR consensus), the maximal stenosis categories are: 0 = 0%; 1 = 1–24%; 2 = 25–49%; 3 = 50–69%; 4A = 70–99% in 1 or 2 vessels; 4B = LEFT MAIN ≥50% OR 3-vessel obstructive disease (≥70% in all 3 major territories); 5 = 100% total occlusion (or subtotal occlusion). Therefore, a 55% LMCA stenosis jumps immediately past CAD-RADS 3 and 4A straight into CAD-RADS 4B, prompting invasive coronary angiography and Heart Team consideration!',
    incorrectOptionExplanations: {
      '0': 'Correct — LMCA ≥50% (or 3-vessel ≥70%) is the exact definition of CAD-RADS 4B.',
      '1': '50–69% is CAD-RADS 3 in non-LMCA vessels ONLY; ≥50% in the left main is strictly CAD-RADS 4B.',
      '2': 'CAD-RADS 4A is 70–99% stenosis in 1–2 non-LMCA vessels.',
      '3': 'CAD-RADS 5 is strictly reserved for 100% total occlusion (or subtotal occlusion).',
      '4': 'Left main uses a ≥50% threshold (NOT ≥70%) for CAD-RADS 4B.',
    },
    clinicalReasoningPathway:
      'Check LMCA first -> LMCA ≥50%? YES (55%) -> Immediately assign CAD-RADS 4B + Plaque burden modifier (P2) -> Recommend ICA / Heart Team evaluation.',
    clinicalPearl:
      'CAD-RADS 4B triggers = ONLY two things: (1) Left Main ≥50% OR (2) Three-vessel disease ≥70%!',
    examinationTrap:
      'Grading a 55% left main stenosis as CAD-RADS 3 ("moderate 50–69% stenosis") instead of high-risk CAD-RADS 4B.',
    guidelineReferenceIds: ['scct-acc-aha-2022-cadrads2'],
  }),

  buildCtExpansionQuestion({
    num: 21,
    ctCurriculumCategory: 'CAD-RADS 2.0 classification and plaque burden',
    subcategory: 'CAD-RADS 2.0 Plaque Burden Modifiers (P1–P4)',
    difficulty: 'Foundation',
    questionType: 'CAD-RADS 2.0 new P-modifiers',
    diagnosticTitle: 'Mapping CAC Score and Segment Involvement Score (SIS) to CAD-RADS 2.0 Plaque Burden Modifiers (P1–P4)',
    clinicalVignette:
      'A 60-year-old woman with atypical chest pain undergoes CAC + CCTA. Her maximal luminal stenosis is 35% in the proximal LAD (no obstructive disease), her Agatston CAC score is 420 AU, and 9 coronary segments contain atherosclerotic plaque (SIS = 9). What is her complete CAD-RADS 2.0 classification and key preventive implication?',
    options: [
      'CAD-RADS 2 / P4 — extensive plaque burden (CAC >300 or SIS ≥8) despite non-obstructive (<50%) stenosis, mandating aggressive preventive pharmacotherapy (high-intensity statin ± aspirin/risk control)',
      'CAD-RADS 2 / P1 — mild plaque burden because maximal stenosis is only 35%',
      'CAD-RADS 0 / P4 — plaque burden overrides zero stenosis',
      'CAD-RADS 4A / P4 — SIS ≥8 upgrades non-obstructive 35% stenosis to 4A',
      'Plaque burden P-modifiers are omitted whenever maximal stenosis is <50%',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'A major advance of CAD-RADS 2.0 (2022) is mandatory separate grading of total atherosclerotic plaque burden (P1–P4) whenever plaque is present (CAD-RADS 1–5): P1 (Mild: CAC 1–100 or SIS ≤2), P2 (Moderate: CAC 101–300 or SIS 3–4), P3 (Severe: CAC 301–999 or SIS 5–7), and P4 (Extensive: CAC >1,000 or SIS ≥8 — taking the HIGHEST category when CAC and SIS disagree!). Here maximal stenosis 35% = CAD-RADS 2, CAC 420 = P3, and SIS 9 (≥8) = P4 -> highest burden is P4 -> CAD-RADS 2 / P4, highlighting why non-obstructive extensive atherosclerosis requires aggressive statin/preventive therapy (SCOT-HEART principle)!',
    incorrectOptionExplanations: {
      '0': 'Correct — maximal stenosis 25–49% = CAD-RADS 2; SIS 9 (≥8) triggers P4 (taking the higher of CAC P3 and SIS P4), mandating intensive preventive therapy.',
      '1': 'P1 is mild (CAC 1–100 / SIS ≤2); plaque burden is graded independently of maximal luminal stenosis.',
      '2': 'CAD-RADS 0 means zero plaque and zero stenosis (no P-modifier is ever added to CAD-RADS 0).',
      '3': 'High plaque burden raises the P-modifier to P4 without altering the maximal stenosis number (which remains 2 for 25–49%).',
      '4': 'P-modifiers are MOST valuable precisely in non-obstructive CAD (CAD-RADS 1–2) to prevent undertreatment of extensive diffuse atherosclerosis!',
    },
    clinicalReasoningPathway:
      'Max stenosis 35% -> CAD-RADS 2 | CAC 420 -> P3 | SIS 9 (≥8) -> P4 | Take highest P -> CAD-RADS 2 / P4 -> Intensive statin/preventive care.',
    clinicalPearl:
      'CAD-RADS 2.0 P-scale: P1 (CAC 1–100 / SIS ≤2) | P2 (101–300 / SIS 3–4) | P3 (301–999 / SIS 5–7) | P4 (>1,000 / SIS ≥8). Always pick the HIGHER category if CAC and SIS differ!',
    examinationTrap:
      'Dismissing "CAD-RADS 2 (non-obstructive)" as benign without reporting P4 extensive plaque burden.',
    guidelineReferenceIds: ['scct-acc-aha-2022-cadrads2', 'scct-2021-plaque-cac-consensus'],
  }),

  buildCtExpansionQuestion({
    num: 22,
    ctCurriculumCategory: 'CAD-RADS 2.0 classification and plaque burden',
    subcategory: 'CAD-RADS 2.0 Modifiers (HRP, I, S, G, E, N)',
    difficulty: 'Advanced',
    questionType: 'CAD-RADS 2.0 modifier syntax & ordering',
    diagnosticTitle: 'Applying CAD-RADS 2.0 Modifiers: High-Risk Plaque (HRP), Ischaemia (I+/I−/I±), Stent (S), Graft (G), and Exceptions (E)',
    clinicalVignette:
      'A 67-year-old man with a prior proximal RCA drug-eluting stent (patent, 15% neointimal thickening) undergoes CCTA + CT-FFR for recurrent stable chest pain. The mid-LAD has a 60% stenosis displaying positive remodelling and low-attenuation plaque (24 HU), with a distal lesion-specific CT-FFR of 0.74 and moderate overall plaque burden (P2). How is this report coded in strict CAD-RADS 2.0 notation?',
    options: [
      'CAD-RADS 3 / P2 / S / HRP / I+',
      'CAD-RADS 2 / P2 / V / G',
      'CAD-RADS 4A / P2 / I−',
      'CAD-RADS 3 / P2 / E / N',
      'CAD-RADS 5 / P2 / S / I±',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In CAD-RADS 2.0: maximal stenosis 60% = CAD-RADS 3; plaque burden = P2; presence of a coronary stent = modifier S; presence of ≥2 high-risk plaque features (positive remodelling + low-attenuation plaque <30 HU) = modifier HRP (note CAD-RADS 2.0 replaced legacy "V" with "HRP"!); and positive lesion-specific ischaemia on CT-FFR (≤0.75) or CT perfusion = new CAD-RADS 2.0 modifier I+ (negative >0.80 = I−; borderline 0.76–0.80 = I±). Combining them yields CAD-RADS 3 / P2 / S / HRP / I+.',
    incorrectOptionExplanations: {
      '0': 'Correct — 60% = 3, moderate plaque = P2, stent = S, ≥2 HRP features = HRP, positive CT-FFR (0.74) = I+.',
      '1': 'CAD-RADS 2.0 retired the old "V" (vulnerable) modifier in favour of "HRP", and "G" applies only to bypass grafts (not stents).',
      '2': '60% stenosis is CAD-RADS 3 (50–69%), not 4A (70–99%), and CT-FFR 0.74 is ischaemia-positive (I+), not I−.',
      '3': 'E denotes non-atherosclerotic exceptions (e.g., dissection, anomalous origin, fistula, vasculitis, thrombus) and N denotes non-diagnostic.',
      '4': 'CAD-RADS 5 is total occlusion (100%) and CT-FFR 0.74 is definitively positive (I+, ≤0.75), not borderline (I±, 0.76–0.80).',
    },
    clinicalReasoningPathway:
      '60% stenosis -> 3 | Plaque burden -> P2 | Stent -> S | ≥2 high-risk plaque features -> HRP (replaced "V"!) | CT-FFR 0.74 (≤0.75) -> I+ => CAD-RADS 3 / P2 / S / HRP / I+.',
    clinicalPearl:
      'CAD-RADS 2.0 updates vs 1.0: Added P1–P4 plaque burden, added I+/I−/I± ischaemia modifier, renamed "V" -> "HRP", and added "E" for non-atherosclerotic exceptions (SCAD, anomaly, aneurysm, fistula)!',
    examinationTrap:
      'Still using legacy CAD-RADS 1.0 modifier "V" instead of "HRP", or omitting the I+ ischaemia modifier when CT-FFR is ≤0.75.',
    guidelineReferenceIds: ['scct-acc-aha-2022-cadrads2'],
  }),

  buildCtExpansionQuestion({
    num: 23,
    ctCurriculumCategory: 'CAD-RADS 2.0 classification and plaque burden',
    subcategory: 'Non-Diagnostic Segment Rule (CAD-RADS N vs Modifier N)',
    difficulty: 'Advanced',
    questionType: 'CAD-RADS 2.0 non-diagnostic segment coding',
    diagnosticTitle: 'When to Assign Standalone "CAD-RADS N" vs Adding "/ N" as a Secondary Modifier',
    clinicalVignette:
      'Two patients undergo CCTA. Patient 1 has severe motion blur rendering the mid-RCA completely non-diagnostic, while the evaluable LAD and LCx show only 20% mild non-obstructive plaque. Patient 2 has the exact same non-diagnostic mid-RCA motion blur, BUT has a clearly evaluable 80% stenosis in the proximal LAD (P2). How are Patient 1 and Patient 2 coded in CAD-RADS 2.0?',
    options: [
      'Patient 1 = CAD-RADS N (non-diagnostic cannot rule out obstructive CAD when evaluable segments are <50%); Patient 2 = CAD-RADS 4A / P2 / N (when another evaluable vessel ALREADY has ≥50% stenosis, grade by the worst evaluable stenosis and append N as a modifier)',
      'Both Patient 1 and Patient 2 must be coded strictly as CAD-RADS N',
      'Patient 1 = CAD-RADS 1 / N; Patient 2 = CAD-RADS N',
      'Ignore non-diagnostic segments in both patients and code Patient 1 as CAD-RADS 1',
      'Both patients are coded as CAD-RADS 0 / N',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'CAD-RADS 2.0 specifies a crystal-clear rule for non-diagnostic coronary segments (>1.5 mm): if NO evaluable segment shows obstructive (≥50%) stenosis, obstructive CAD cannot be excluded, so the primary category MUST be "CAD-RADS N" (never CAD-RADS 0, 1, or 2 — and note N replaces the number!). However, if ANOTHER evaluable segment ALREADY shows ≥50% stenosis (CAD-RADS 3, 4A, 4B, or 5), assign that highest evaluable CAD-RADS category AND append "/ N" as a modifier (e.g., CAD-RADS 4A / P2 / N) so clinicians know severe obstructive CAD is already proven!',
    incorrectOptionExplanations: {
      '0': 'Correct — <50% evaluable + non-diagnostic segment = CAD-RADS N; ≥50% evaluable + non-diagnostic segment = CAD-RADS 3–5 / N.',
      '1': 'Coding Patient 2 merely as "CAD-RADS N" hides a proven 80% proximal LAD stenosis.',
      '2': 'Coding Patient 1 as "CAD-RADS 1 / N" violates CAD-RADS 2.0 rules because obstructive disease in the unreadable mid-RCA has NOT been ruled out.',
      '3': 'Never ignore a non-diagnostic major coronary segment ≥1.5 mm.',
      '4': 'CAD-RADS 0 requires ALL segments ≥1.5 mm to be diagnostically interpretable and plaque-free.',
    },
    clinicalReasoningPathway:
      'Non-diagnostic major segment (≥1.5 mm) present -> Is any OTHER evaluable vessel ≥50% stenosed? NO -> CAD-RADS N | YES -> CAD-RADS 3/4/5 + modifier / N.',
    clinicalPearl:
      'CAD-RADS N rule: You can NEVER combine N with 0, 1, or 2 (use standalone CAD-RADS N); you CAN append /N to 3, 4A, 4B, or 5!',
    examinationTrap:
      'Reporting "CAD-RADS 0 / N" or "CAD-RADS 1 / N" when a major vessel was non-diagnostic.',
    guidelineReferenceIds: ['scct-acc-aha-2022-cadrads2'],
  }),

  buildCtExpansionQuestion({
    num: 24,
    ctCurriculumCategory: 'CAD-RADS 2.0 classification and plaque burden',
    subcategory: 'CAD-RADS 2.0 Modifier G (Post-CABG Rules)',
    difficulty: 'Advanced',
    questionType: 'Post-CABG CAD-RADS grading',
    diagnosticTitle: 'How Bypassed Native Coronary Segments Are Excluded Under CAD-RADS 2.0 Modifier G',
    clinicalVignette:
      'A 70-year-old man with prior CABG (patent LIMA to mid-LAD; patent SVG to OM1; patent SVG to PDA) undergoes CCTA for chest discomfort. His native proximal LAD (upstream of the patent LIMA touchdown) is 100% chronically occluded, while all three bypass grafts and all distal native runoff vessels beyond the anastomoses have <20% mild plaque and are widely patent (P3). What is his correct CAD-RADS 2.0 category?',
    options: [
      'CAD-RADS 1 / P3 / G — because bypassed native coronary segments PROXIMAL to a patent graft anastomosis are EXCLUDED from the CAD-RADS stenosis category; only the grafts, distal native runoff beyond anastomoses, and non-bypassed vessels are graded',
      'CAD-RADS 5 / P3 / G — because the bypassed native proximal LAD is 100% occluded',
      'CAD-RADS 4B / P3 / G — because prior CABG automatically requires 4B',
      'CAD-RADS 0 / G — because all three grafts are patent despite 15% runoff plaque',
      'CAD-RADS 2.0 cannot be applied to patients with prior bypass grafts',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Under CAD-RADS 2.0 Modifier G (Grafts), native coronary artery segments that are BYPASSED by a patent graft (upstream of the graft anastomosis) are NOT counted toward the CAD-RADS stenosis score—because their occlusion is expected and functionally bypassed! Only stenoses within the bypass grafts themselves, the native distal runoff vessels beyond the graft anastomoses, or any un-bypassed native coronary vessels determine the CAD-RADS score (here <20% = CAD-RADS 1 / P3 / G).',
    incorrectOptionExplanations: {
      '0': 'Correct — bypassed proximal native occlusions are excluded when the graft is patent; <20% stenosis in grafts/runoff = CAD-RADS 1 / P3 / G.',
      '1': 'Counting a bypassed proximal native occlusion as CAD-RADS 5 falsely triggers urgent invasive evaluation in a patient with completely patent grafts.',
      '2': 'Prior CABG uses modifier G without forcing 4B when grafts and runoff are widely patent.',
      '3': 'Mild <20% plaque in runoff vessels corresponds to CAD-RADS 1 (not 0), and P3 is retained.',
      '4': 'CAD-RADS 2.0 explicitly includes modifier G to standardise post-CABG CCTA reporting.',
    },
    clinicalReasoningPathway:
      'Post-CABG CCTA -> Append /G -> Ignore stenoses/occlusions in native segments upstream of a PATENT graft -> Grade worst stenosis in (1) grafts, (2) distal runoff, (3) non-bypassed territories -> 15% = CAD-RADS 1 / P3 / G.',
    clinicalPearl:
      'CAD-RADS Modifier G rule: Patent graft = IGNORE upstream native occlusion! Occluded graft = Grade as CAD-RADS 5 / G (unless chronic/collateralised context noted).',
    examinationTrap:
      'Coding a patient with three widely patent bypass grafts as "CAD-RADS 5 / G" solely because the bypassed native proximal LAD is chronically occluded.',
    guidelineReferenceIds: ['scct-acc-aha-2022-cadrads2'],
  }),

  buildCtExpansionQuestion({
    num: 25,
    ctCurriculumCategory: 'CAD-RADS 2.0 classification and plaque burden',
    subcategory: 'CAD-RADS 2.0 Acute Chest Pain Pathway',
    difficulty: 'Foundation',
    questionType: 'Emergency department CCTA disposition',
    diagnosticTitle: 'Clinical Management of CAD-RADS 0 vs CAD-RADS 3 in Low-to-Intermediate Risk Acute Chest Pain',
    clinicalVignette:
      'A 51-year-old woman presents to the emergency department with acute chest pain, normal serial hs-cTnI (0 h and 2 h), and non-ischaemic ECG. Early CCTA demonstrates CAD-RADS 0 (zero coronary plaque, completely normal coronary arteries, no PE, no aortic dissection). What is the CAD-RADS 2.0 / ACC-AHA / ESC recommended disposition?',
    options: [
      'ACS is reliably excluded (NPV >99%) — safe for early ED discharge with no further cardiac ischaemia testing and evaluation of non-cardiac causes of chest pain',
      'Admit to CCU for 48 hours of therapeutic heparin and serial troponins',
      'Proceed to outpatient stress SPECT within 72 hours to confirm absence of CAD',
      'Initiate high-intensity statin + dual antiplatelet therapy lifelong',
      'Proceed directly to invasive coronary angiography because CCTA has low negative predictive value',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Across ROMICAT-II, ACRIN-PA, CT-STAT, and RAPID-CTCA, diagnostic CCTA showing CAD-RADS 0 in low-to-intermediate-risk acute chest pain with negative serial hs-troponin carries a >99% negative predictive value for ACS and <0.1% 30-day MACE—enabling immediate safe ED discharge without downstream cardiac testing and focusing workup on non-cardiac chest pain causes. Conversely, CAD-RADS 3 (50–69%) in acute chest pain warrants cardiology consultation, anti-ischaemic/preventive therapy, and functional assessment (CT-FFR or stress imaging) or ICA if high-risk features/HRP/persistent symptoms are present.',
    incorrectOptionExplanations: {
      '0': 'Correct — CAD-RADS 0 with normal hs-troponin and non-ischaemic ECG allows immediate safe ED discharge with zero further ischaemic cardiac testing.',
      '1': 'Unnecessary admission and anticoagulation expose the patient to bleeding and healthcare cost with zero benefit.',
      '2': 'Layering stress SPECT onto a diagnostic CAD-RADS 0 CCTA adds radiation and false positives without clinical value.',
      '3': 'DAPT and high-intensity statin are not indicated solely for CAD-RADS 0 normal coronaries.',
      '4': 'CCTA’s hallmark strength is its ~98–99% negative predictive value.',
    },
    clinicalReasoningPathway:
      'Acute chest pain + negative hs-cTn + non-ischaemic ECG + diagnostic CAD-RADS 0 CCTA -> NPV >99% -> Safe early discharge & evaluate non-cardiac causes.',
    clinicalPearl:
      'CAD-RADS 0 in acute chest pain = >99% NPV for ACS -> Safe ED discharge, zero extra cardiac tests!',
    examinationTrap:
      'Ordering a follow-up stress test after a clean diagnostic CAD-RADS 0 coronary CT angiogram.',
    guidelineReferenceIds: ['scct-acc-aha-2022-cadrads2', 'esc-2023-acs'],
  }),

  buildCtExpansionQuestion({
    num: 26,
    ctCurriculumCategory: 'CAD-RADS 2.0 classification and plaque burden',
    subcategory: 'CAD-RADS 2.0 Modifier E (Non-Atherosclerotic Exceptions)',
    difficulty: 'Advanced',
    questionType: 'Non-atherosclerotic coronary exceptions',
    diagnosticTitle: 'Clinical Entities Coded Under CAD-RADS 2.0 Modifier "E" (Exceptions)',
    clinicalVignette:
      'A 40-year-old woman with negative atherosclerotic plaque undergoes CCTA for chest pain, which reveals a spontaneous coronary artery dissection (SCAD) causing 65% smooth narrowing of the mid-LAD without any calcified or lipid atherosclerotic plaque elsewhere. Which CAD-RADS 2.0 modifier was newly introduced in 2022 specifically to flag non-atherosclerotic causes of coronary narrowing or abnormalities?',
    options: [
      'Modifier "E" (Exceptions — used for non-atherosclerotic coronary abnormalities such as SCAD, anomalous origin, coronary aneurysm/pseudoaneurysm, vasculitis, coronary embolism/thrombus, or extrinsic compression)',
      'Modifier "HRP" (High-Risk Plaque)',
      'Modifier "P4" (Extensive Plaque Burden)',
      'Modifier "S" (Stent)',
      'Modifier "G" (Graft)',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'CAD-RADS 2.0 (2022) introduced Modifier "E" (Exceptions) specifically to alert clinicians that the coronary abnormality is NON-ATHEROSCLEROTIC (including SCAD, coronary artery anomaly, aneurysm/ectasia, coronary fistula, vasculitis/Kawasaki, coronary embolism, extrinsic compression by tumour/abscess, or severe myocardial bridging causing ischaemia)—preventing clinicians from mistakenly treating SCAD or anomalies with standard atherosclerotic PCI/statin pathways.',
    incorrectOptionExplanations: {
      '0': 'Correct — Modifier E designates non-atherosclerotic coronary exceptions such as SCAD, anomalies, aneurysms, vasculitis, or fistula.',
      '1': 'HRP applies specifically to vulnerable atherosclerotic plaque features (PR, LAP, napkin-ring, spotty calcium).',
      '2': 'P4 quantifies extensive atherosclerotic plaque burden, which is absent here.',
      '3': 'S designates an existing intracoronary stent.',
      '4': 'G designates a coronary bypass graft.',
    },
    clinicalReasoningPathway:
      'Non-atherosclerotic coronary narrowing/abnormality (SCAD, anomaly, aneurysm, fistula, vasculitis) -> Append CAD-RADS 2.0 Modifier "E"!',
    clinicalPearl:
      'CAD-RADS 2.0 Modifier E = "Exceptions" (non-atherosclerotic CAD: SCAD, anomalies, aneurysms, fistulae, vasculitis, extrinsic compression).',
    examinationTrap:
      'Applying atherosclerotic HRP or P-modifiers to a clean non-atherosclerotic SCAD vessel instead of Modifier E.',
    guidelineReferenceIds: ['scct-acc-aha-2022-cadrads2'],
  }),

  buildCtExpansionQuestion({
    num: 27,
    ctCurriculumCategory: 'CAD-RADS 2.0 classification and plaque burden',
    subcategory: 'Landmark CCTA Clinical Trials (SCOT-HEART & PROMISE)',
    difficulty: 'Foundation',
    questionType: 'Evidence-based clinical impact of CCTA',
    diagnosticTitle: 'Why CCTA Reduced 5-Year CHD Death or Non-Fatal MI in SCOT-HEART Without Increasing Overall Revascularisation',
    clinicalVignette:
      'In the landmark SCOT-HEART 5-year randomised trial (4,146 patients with stable suspected angina), adding CCTA to standard care significantly reduced the 5-year composite of coronary heart disease death or non-fatal myocardial infarction (2.3% vs 3.9%, HR 0.59, p=0.004), yet 5-year overall rates of invasive angiography and coronary revascularisation were virtually identical between groups! What mechanism best explains this 41% reduction in CHD death/MI?',
    options: [
      'Direct visualisation of both obstructive AND non-obstructive coronary atherosclerosis on CCTA prompted markedly higher initiation and adherence to preventive therapies (statins and antiplatelet agents) and more accurately targeted invasive procedures to patients with true obstructive CAD',
      'CCTA doubled the rate of prophylactic multivessel PCI of mild 25% plaques',
      'CCTA eliminated all myocardial infarctions solely through radiation-induced plaque regression',
      'Patients in the CCTA arm were banned from receiving statin therapy',
      'The benefit occurred exclusively in patients with CAD-RADS 0 normal coronary arteries',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'SCOT-HEART 5-year (NEJM 2018) and 10-year (Lancet 2025) outcomes proved that seeing subclinical and non-obstructive coronary plaque directly on CCTA changes preventive medicine: patients randomised to CCTA were far more likely to be started on and remain adherent to statin and antiplatelet preventive therapy (whereas functional stress testing misses non-obstructive atherosclerosis completely!), while invasive angiography was redirected away from normal vessels toward true high-risk obstructive CAD. Similarly, PROMISE confirmed CCTA improved preventive prescribing and had fewer normal invasive angiograms than functional testing.',
    incorrectOptionExplanations: {
      '0': 'Correct — visualising subclinical/non-obstructive plaque drove preventive statin/antiplatelet initiation and targeted cath-lab use, slashing 5-year CHD death/MI by 41%.',
      '1': 'Overall 5-year revascularisation rates were NOT higher in the CCTA arm (13.5% vs 12.9%, p=NS).',
      '2': 'Diagnostic X-rays do not regress atherosclerotic plaque.',
      '3': 'Statin initiation was significantly HIGHER—not banned—in the CCTA arm.',
      '4': 'Preventive statin benefit occurred primarily in patients diagnosed with non-obstructive or obstructive plaque (CAD-RADS 1–4).',
    },
    clinicalReasoningPathway:
      'SCOT-HEART mechanism: CCTA detects non-obstructive plaque missed by stress tests -> Higher preventive statin/aspirin prescribing & adherence + better cath targeting -> 41% lower 5-yr CHD death/MI!',
    clinicalPearl:
      'SCOT-HEART take-home: CCTA wins over stress testing not because it triggers more stents, but because it reveals non-obstructive plaque and drives preventive statin/lifestyle therapy!',
    examinationTrap:
      'Claiming SCOT-HEART reduced MI because CCTA led to more coronary stenting.',
    guidelineReferenceIds: ['esc-2024-ccs', 'scct-acc-aha-2022-cadrads2'],
    studyReferenceIds: ['study-scot-heart-5yr', 'study-promise-2015'],
  }),

  buildCtExpansionQuestion({
    num: 28,
    ctCurriculumCategory: 'Coronary plaque characterisation and HRP',
    subcategory: 'Four High-Risk Plaque (HRP) Criteria',
    difficulty: 'Foundation',
    questionType: 'Vulnerable plaque CT criteria',
    diagnosticTitle: 'The Four Validated High-Risk Plaque (HRP) Features on Coronary CT Angiography',
    clinicalVignette:
      'According to CAD-RADS 2.0 and SCCT 2021 Plaque Consensus, the "HRP" modifier is assigned when a coronary plaque exhibits AT LEAST TWO of four validated vulnerable plaque characteristics. Which list states ALL FOUR validated CCTA high-risk plaque features accurately?',
    options: [
      'Positive remodelling (remodelling index ≥1.1), low-attenuation plaque (<30 HU), spotty calcification (<3 mm), and the napkin-ring sign',
      'Negative inward remodelling (<0.9), dense sheet calcification (>1,000 HU), myocardial bridging, and Agatston score >400',
      'Positive remodelling, dense diffuse calcification (>800 HU), concentric fibrous thickening (>150 HU), and ectasia',
      'Low-attenuation plaque (<150 HU), stair-step artefact, calcium blooming, and luminal diameter >4 mm',
      'Only napkin-ring sign and dense calcified nodule >10 mm',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The four validated CCTA High-Risk Plaque (HRP) features (Motoyama / SCOT-HEART / PROMISE / CAD-RADS 2.0) are: (1) Positive (outward) remodelling (vessel diameter at plaque / reference vessel diameter ≥1.1), (2) Low-attenuation plaque (<30 HU, reflecting lipid-rich necrotic core), (3) Spotty calcification (small focal calcifications <3 mm in diameter within non-calcified plaque), and (4) Napkin-ring sign (low-attenuation central necrotic core surrounded by a thin higher-attenuation outer rim <130 HU). Presence of ≥2 of these 4 features triggers the CAD-RADS 2.0 "HRP" modifier!',
    incorrectOptionExplanations: {
      '0': 'Correct — Positive remodelling (≥1.1), Low-attenuation plaque (<30 HU), Spotty calcification (<3 mm), and Napkin-ring sign.',
      '1': 'Dense sheet calcification (>1,000 HU) is a STABLE healed plaque marker (protective!), not a high-risk vulnerable feature.',
      '2': 'Dense >800 HU calcification and fibrous >150 HU plaque reflect stable plaque, not vulnerable TCFA.',
      '3': 'The low-attenuation necrotic core cut-off is <30 HU (not <150 HU), and artefacts are not plaque features.',
      '4': 'Dense macrocalcification >10 mm is stable calcified plaque; spotty microcalcification is <3 mm.',
    },
    clinicalReasoningPathway:
      'Memorise the 4 HRP criteria (need ≥2 for CAD-RADS HRP modifier): PR ≥1.1 | LAP <30 HU | Spotty Ca <3 mm | Napkin-ring sign.',
    clinicalPearl:
      'Mnemonic "PLaSN" for CCTA High-Risk Plaque (need ≥2): Positive remodelling (≥1.1), Low-attenuation (<30 HU), Spotty calcium (<3 mm), Napkin-ring sign!',
    examinationTrap:
      'Classifying dense >1,000 HU macrocalcification as a high-risk vulnerable plaque feature (dense >1,000 HU "1K plaque" is actually associated with LOWER ACS risk!).',
    guidelineReferenceIds: ['scct-acc-aha-2022-cadrads2', 'scct-2021-plaque-cac-consensus'],
  }),

  buildCtExpansionQuestion({
    num: 29,
    ctCurriculumCategory: 'Coronary plaque characterisation and HRP',
    subcategory: 'Low-Attenuation Plaque Burden (SCOT-HEART Substudy)',
    difficulty: 'Advanced',
    questionType: 'Quantitative plaque prognosis',
    diagnosticTitle: 'Low-Attenuation Non-Calcified Plaque Burden (>4%) as the Strongest Predictor of Future MI (SCOT-HEART)',
    clinicalVignette:
      'In the SCOT-HEART quantitative plaque substudy (Williams et al., Circulation 2020), a 58-year-old man has a 45% non-obstructive proximal LAD plaque with a total low-attenuation plaque (<30 HU) burden of 6.2%. How did low-attenuation plaque burden (>4%) compare with cardiovascular risk scores, Agatston CAC score, and coronary stenosis severity for predicting 5-year fatal or non-fatal myocardial infarction?',
    options: [
      'Low-attenuation plaque burden >4% was the SINGLE STRONGEST independent predictor of 5-year fatal or non-fatal MI (~5-fold higher risk), outperforming clinical risk scores, Agatston calcium score, and luminal diameter stenosis severity',
      'Low-attenuation plaque burden had zero predictive value once diameter stenosis was <50%',
      'Agatston calcium score completely superseded low-attenuation plaque burden in multivariable models',
      'Low-attenuation plaque burden >4% indicates immediate need for prophylactic LAD stenting in asymptomatic patients',
      'Low-attenuation plaque (<30 HU) corresponds histologically to dense benign fibrotic scar',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In Williams et al. (SCOT-HEART substudy, Circulation 2020), quantitative low-attenuation plaque (<30 HU, necrotic lipid core) burden >4% was the single strongest predictor of subsequent 5-year fatal or non-fatal MI (HR ~4.65), remaining independently predictive even after adjusting for cardiovascular risk score, CAC score, and obstructive stenosis severity—explaining why many MIs arise from <50% non-obstructive lipid-rich plaques and motivating intensive LDL-C lowering (statin/ezetimibe/PCSK9i) to delipidate necrotic cores!',
    incorrectOptionExplanations: {
      '0': 'Correct — LAP burden >4% independently increased 5-year MI risk ~5-fold beyond clinical risk score, CAC, and diameter stenosis.',
      '1': 'Most spontaneous MIs arise from lipid-rich non-obstructive plaques; LAP >4% strongly predicts MI even with <50% stenosis.',
      '2': 'In multivariable analysis, LAP burden outperformed CAC score for predicting spontaneous MI.',
      '3': 'Systemic intensive preventive medical therapy (high-intensity statin ± PCSK9i/colchicine/lifestyle)—NOT prophylactic stenting of stable 45% plaques—is the guideline standard.',
      '4': '<30 HU represents lipid-rich necrotic core (fibrous plaque is ~30–130/150 HU; calcified plaque is >130–350 HU).',
    },
    clinicalReasoningPathway:
      'LAP (<30 HU) = lipid-rich necrotic core -> Burden >4% = ~5× higher 5-yr MI risk (SCOT-HEART) -> Trigger intensive systemic LDL-C lowering & plaque-stabilising medical therapy.',
    clinicalPearl:
      'CCTA HU tissue bands: Lipid/necrotic core <30 HU | Fibrofatty ~30–130 HU | Dense fibrous ~130–350 HU | Calcified >350 HU (and >1,000 HU = ultra-stable "1K" plaque).',
    examinationTrap:
      'Assuming a 45% non-obstructive stenosis with high low-attenuation plaque burden (6%) is low risk and requires no statin intensification.',
    guidelineReferenceIds: ['scct-2021-plaque-cac-consensus', 'scct-acc-aha-2022-cadrads2'],
    studyReferenceIds: ['study-scot-heart-5yr'],
  }),

  buildCtExpansionQuestion({
    num: 30,
    ctCurriculumCategory: 'Coronary plaque characterisation and HRP',
    subcategory: 'Napkin-Ring Sign Histology & Recognition',
    difficulty: 'Advanced',
    questionType: 'Cross-sectional plaque morphology',
    diagnosticTitle: 'Histological Correlate and Cross-Sectional CT Appearance of the Napkin-Ring Sign',
    clinicalVignette:
      'On an orthogonal cross-sectional MPR view of a non-calcified eccentric proximal LCx plaque, you identify a dark, low-attenuation central core (~18 HU) directly adjacent to the contrast-filled lumen, encircled externally by a thin semicircular rim of higher attenuation (~85 HU, clearly <130 HU, NOT calcified). What is this sign and its histopathological correlate?',
    options: [
      'The napkin-ring sign — corresponding histopathologically to a large lipid-rich necrotic core surrounded by outer fibrous tissue / vasa vasorum neovascularisation, conferring high specificity for thin-cap fibroatheroma (TCFA) and future ACS',
      'Spotty calcification — representing a >400 HU calcific spicule',
      'Normal epicardial perivascular fat surrounding a healthy vessel wall',
      'Intimal hyperplasia inside a metallic stent',
      'An intraluminal air bubble artefact',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The napkin-ring sign (Maurovich-Horvat / Otsuka) is defined on cross-sectional CCTA as a ring-like plaque attenuation pattern: a central low-attenuation area (<30 HU, necrotic core) in contact with the lumen surrounded by a higher-attenuation outer rim (<130 HU, excluding calcium, representing outer fibrous tissue/vasa vasorum/micro-haemorrhage). Although less common than positive remodelling, the napkin-ring sign has the HIGHEST specificity among all 4 HRP features for histologically proven advanced thin-cap fibroatheroma (TCFA) and future ACS events.',
    incorrectOptionExplanations: {
      '0': 'Correct — low-attenuation core (<30 HU) encircled by a non-calcified higher-attenuation rim (<130 HU) = napkin-ring sign (high specificity for TCFA).',
      '1': 'Spotty calcification is a bright small (<3 mm) calcified focus >130 HU, NOT a soft-tissue rim <130 HU.',
      '2': 'Perivascular fat sits OUTSIDE the vessel wall at negative HU (−190 to −30 HU), not inside a plaque rim.',
      '3': 'There is no metallic stent in this native vessel.',
      '4': 'Air has extreme negative attenuation (−1,000 HU), not +18 HU.',
    },
    clinicalReasoningPathway:
      'Cross-sectional plaque -> Dark inner core (<30 HU) touching lumen + brighter non-calcified outer rim (<130 HU) -> Napkin-ring sign -> Highest specificity HRP feature for TCFA!',
    clinicalPearl:
      'Napkin-ring sign rim MUST be <130 HU (non-calcified!) surrounding a dark <30 HU inner core — highest specificity HRP marker for TCFA.',
    examinationTrap:
      'Confusing a dense calcified (>400 HU) outer ring with a true napkin-ring sign (which is strictly non-calcified <130 HU).',
    guidelineReferenceIds: ['scct-2021-plaque-cac-consensus', 'scct-acc-aha-2022-cadrads2'],
  }),
];
