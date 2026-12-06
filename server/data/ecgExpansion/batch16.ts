import { buildExpansionEcgQuestion } from './ecgExpansionHelpers.ts';
import type { CardiologyEcgQuestionRecord } from '../../../src/types/ecg.ts';

/**
 * Phase 7B ECG Masterclass Expansion — Batch 16 (15 questions: ECG-EXP-226 to ECG-EXP-240)
 * Cases covered: ECG_019 (3 questions -> 12/12) & ECG_020 (12 questions -> 12/12)
 * Difficulty balance: 2 Foundation, 7 Advanced, 6 Specialist
 */
export const ECG_EXPANSION_BATCH_16: CardiologyEcgQuestionRecord[] = [
  buildExpansionEcgQuestion({
    id: 'ECG-EXP-226',
    caseKey: 'ECG_019',
    ecgDomain: 'management',
    title: 'ECG-LVH Regression Under Antihypertensive Therapy (LIFE Trial) — Superiority of Losartan (ARB) Over Atenolol for LVH Regression & Stroke Prevention',
    scenarioBody:
      'A 66-year-old man with essential hypertension (BP 162/94 mmHg) and **confirmed ECG-LVH by Cornell Voltage and Sokolow-Lyon criteria** (compare linked ECG_019) has NO coronary artery disease, NO heart failure, and NO atrial fibrillation. Comparing antihypertensive drug classes for **ECG-LVH regression and cardiovascular event reduction** (incorporating the landmark **LIFE trial** and **2024 ESC Hypertension Guidelines**), which initial combination strategy is most strongly supported?',
    patientDemographics: '66-year-old male with hypertension (162/94 mmHg) and ECG-LVH without CAD/HF/AF',
    medicalHistory: 'Essential hypertension with ECG-LVH; no CAD, HF, or AF; normal renal function.',
    clinicalExamination: 'BP 162/94 mmHg, HR 68 bpm, sustained apical impulse.',
    investigations: [
      { parameter: 'Baseline ECG', siValue: 'Confirmed ECG-LVH (Cornell Voltage 31 mm, Sokolow-Lyon 39 mm) + lateral strain', flag: 'High' },
    ],
    options: [
      'Atenolol monotherapy as first-line drug of choice for maximum LVH regression',
      'Alpha-blocker (doxazosin) monotherapy as first-line agent',
      'Immediate triple beta-blocker + clonidine + hydralazine regimen',
      '**Single-pill dual combination of a RAS blocker (ACE inhibitor or ARB, e.g. losartan) + Calcium Channel Blocker (amlodipine) or Thiazide-like Diuretic (indapamide/chlorthalidone)** targeting **SBP 120–129 mmHg** (Class I ESC 2024 HTN!) — in the landmark **LIFE trial** (Hypertension + ECG-LVH), **losartan achieved significantly greater ECG-LVH regression and a 25% lower risk of stroke** than atenolol at **identical achieved blood pressures**, and regression of ECG-LVH itself independently predicts lower CV mortality!',
      'Lifestyle modification alone for 12 months before starting any medication',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In the landmark **LIFE trial** (Lancet 2002; >9,000 patients with hypertension + **ECG-LVH**!), despite identical blood pressure reductions, **losartan (ARB)** significantly outperformed **atenolol (beta-blocker)** for the primary composite of CV death/MI/stroke — driven by a **25% reduction in stroke**, superior **ECG-LVH regression**, and **25% less new-onset diabetes**! Under the **2024 ESC Hypertension Guidelines**, **beta-blockers are NOT first-line** for uncomplicated hypertension/LVH (reserved for compelling indications: CAD/angina, HFrEF, AF rate control, pregnancy); instead, start a **single-pill dual combination (RAS blocker + CCB or thiazide-like diuretic)** targeting **SBP 120–129 mmHg**!',
    incorrectOptionExplanations: {
      '0': 'Atenolol was directly defeated by losartan in LIFE for both ECG-LVH regression and stroke prevention — beta-blockers are NOT first-line for uncomplicated HTN!',
      '1': 'Doxazosin increased heart failure risk in ALLHAT and is never first-line for hypertensive LVH.',
      '2': 'Clonidine and hydralazine are fourth/fifth-line agents that do not match RASi + CCB/diuretic for LVH regression.',
      '3': 'Correct: Single-pill RAS blocker (ACEi/ARB) + CCB or thiazide-like diuretic targeting SBP 120–129 mmHg (LIFE trial: ARB > atenolol for LVH regression & stroke)!',
      '4': 'BP 162/94 mmHg WITH HMOD (ECG-LVH) requires immediate pharmacotherapy alongside lifestyle measures — never delay 12 months!',
    },
    pathophysiology:
      'Angiotensin II directly stimulates cardiomyocyte hypertrophy and myocardial collagen synthesis independently of blood pressure; RAS blockade + sustained afterload unloading promotes true anatomical and electrical LVH regression.',
    clinicalManagementImplications:
      'Re-check serial 12-lead ECGs annually during hypertension treatment — documented regression of Cornell/Sokolow-Lyon voltage and resolution of LV strain signals substantial cardiovascular risk reduction!',
    examinationPearl:
      '**LIFE Trial** (Hypertension + **ECG-LVH**): **Losartan > Atenolol** at EQUAL BP -> **Greater ECG-LVH Regression + 25% Less Stroke + 25% Less New Diabetes**! ESC 2024 HTN First-Line: **Single-pill RASi + CCB or Diuretic**, target **SBP 120–129 mmHg**!',
    commonExaminationTrap:
      'Selecting atenolol/beta-blocker monotherapy as first-line therapy for uncomplicated hypertensive LVH.',
    difficulty: 'Advanced',
    questionType: 'Clinical trial evidence',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2024-htn', section: 'First-line single-pill combination therapy and SBP target 120–129 mmHg in LVH' },
      { id: 'aha-acc-2025-htn', section: 'Pharmacotherapy of hypertension with LVH' },
    ],
    trialReferenceIds: ['life'],
    structuredOverrides: {
      nextManagementStep: 'Start single-pill RAS blocker + CCB or thiazide-like diuretic targeting SBP 120–129 mmHg to drive ECG-LVH regression (LIFE trial).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-227',
    caseKey: 'ECG_019',
    ecgDomain: 'diagnosis',
    title: 'Athlete’s Heart Physiological Isolated LVH Voltage vs Pathological ECG Findings (International Criteria for Athletes)',
    scenarioBody:
      'A 21-year-old asymptomatic male elite collegiate rower (VO2max 74 mL/kg/min) undergoes pre-participation 12-lead ECG screening. His tracing shows **sinus bradycardia at 44 bpm**, **Sokolow-Lyon LVH voltage of 39 mm** (S-V1 16 mm + R-V5 23 mm), **incomplete RBBB (QRS 108 ms)**, and **early repolarisation** — with **COMPLETELY NORMAL QRS axis (+65°), NO ST-segment depression, NO lateral/inferior T-wave inversions, NO pathological Q waves, and NO left atrial abnormality** (compare pathological hypertensive LVH + strain in linked ECG_019). Under the **International Criteria for ECG Interpretation in Athletes** and **2020 ESC Sports Cardiology Guidelines**, how should this ECG be classified?',
    patientDemographics: '21-year-old elite male rower with isolated Sokolow-Lyon 39 mm, HR 44 bpm, iRBBB, early repolarisation (no TWI/STD)',
    medicalHistory: 'Asymptomatic elite endurance athlete; negative family history of SCD or cardiomyopathy.',
    clinicalExamination: 'BP 112/68 mmHg, HR 44 bpm regular, physiological S3, soft grade 1/6 flow murmur.',
    investigations: [
      { parameter: 'Athletic screening 12-lead ECG', siValue: 'Sinus bradycardia 44 bpm, isolated Sokolow-Lyon 39 mm, iRBBB, early repolarisation; NO TWI, NO STD, NO Q waves, NO LAA', flag: 'Normal' },
    ],
    options: [
      'Pathological ECG requiring immediate permanent disqualification from competitive rowing',
      'Mandatory cardiac MRI and invasive electrophysiology study prior to any training',
      'Immediate pacemaker evaluation for sinus rate 44 bpm',
      'Pathognomonic for hypertrophic cardiomyopathy based on isolated Sokolow-Lyon 39 mm alone',
      '**Normal Training-Related ("Green") Athletic ECG** — under the **International Criteria (Sharma et al. / 2020 ESC Sports Cardiology)**, **isolated QRS voltage criteria for LVH or RVH**, **sinus bradycardia (>=30 bpm)**, **1st-degree/Mobitz I AV block**, **incomplete RBBB**, and **early repolarisation** are normal physiological adaptations in asymptomatic athletes requiring **NO further cardiac testing** (whereas **ST depression, pathological TWI, pathological Q waves, LBBB, or >=2 Borderline findings** mandate comprehensive workup)!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'The **International Criteria for ECG Interpretation in Athletes** (endorsed by **2020 ESC Sports Cardiology Guidelines**) sharply separate 3 zones:\n• **NORMAL (Training-Related — NO further testing!)**: Isolated LVH or RVH voltage criteria, sinus bradycardia (>=30 bpm), 1st-degree AV block, Mobitz I, incomplete RBBB, early repolarisation, and juvenile TWI V1–V3 (<16 yrs) or Black-athlete convex STE+TWI V1–V4!\n• **BORDERLINE (1 finding = normal; >=2 findings = investigate!)**: Left axis deviation, left atrial enlargement, right axis deviation, right atrial enlargement, complete RBBB!\n• **ABNORMAL (ALWAYS investigate!)**: Lateral/inferior/deep anterior T-wave inversions, ST-segment depression, pathological Q waves, complete LBBB, QRS >=140 ms, epsilon wave, pre-excitation (WPW), prolonged QTc (>=470 ms M / >=480 ms F), Brugada Type 1, >=2 PVCs/10s!',
    incorrectOptionExplanations: {
      '0': 'Disqualifying a healthy elite rower for normal training-related isolated LVH voltage violates International Criteria.',
      '1': 'Isolated voltage criteria for LVH WITHOUT TWI/ST depression/Q waves/borderline pairings require NO further cardiac testing in an asymptomatic athlete.',
      '2': 'Asymptomatic sinus bradycardia >=30 bpm (44 bpm here) is a classic normal endurance-athlete vagal adaptation.',
      '3': 'HCM almost never presents with purely isolated voltage criteria alone (~95% of HCM ECGs show TWI, ST depression, dagger Q waves, or LA abnormality!).',
      '4': 'Correct: Normal training-related athletic ECG (isolated LVH voltage + sinus bradycardia + iRBBB + early repolarisation) -> clear to compete with NO further testing!',
    },
    pathophysiology:
      'High-volume endurance training induces balanced physiological eccentric LV cavity dilation and mild symmetric wall thickening alongside high resting vagal tone, elevating precordial QRS voltages without fibrosis or repolarisation pathology.',
    clinicalManagementImplications:
      'Apply the 3-tier International Criteria systematically to avoid false-positive athlete disqualification while never missing pathological TWI, ST depression, Q waves, or >=2 borderline findings!',
    examinationPearl:
      '**International Athlete ECG Criteria**: **Isolated LVH/RVH voltage + Sinus Brady (>=30) + iRBBB + Early Repol = NORMAL (No workup!)**! **>=2 Borderline** (LAD, RAD, LAE, RAE, cRBBB) OR **ANY Abnormal** (TWI, STD, Q waves, LBBB, WPW, Long QTc, >=2 PVCs) -> **Mandatory Workup**!',
    commonExaminationTrap:
      'Subjecting an asymptomatic elite endurance athlete with purely isolated Sokolow-Lyon LVH voltage (and zero repolarisation abnormalities) to disqualification or invasive testing.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2020-sports-cardiology', section: 'International Criteria for ECG interpretation in athletes — normal vs abnormal LVH' },
    ],
    structuredOverrides: {
      finalInterpretation: 'Normal training-related athlete ECG (isolated Sokolow-Lyon LVH voltage + sinus bradycardia + iRBBB; zero repolarisation abnormalities).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-228',
    caseKey: 'ECG_019',
    ecgDomain: 'diagnosis',
    title: 'Athlete’s Heart "Grey Zone" (LV Wall Thickness 13–15 mm) — Differentiating Physiological Hypertrophy from Early HCM Using ECG, Echo & Detraining',
    scenarioBody:
      'A 23-year-old male competitive cyclist presents for evaluation of an abnormal screening ECG showing **LVH voltages PLUS deep lateral T-wave inversions in V4–V6, I, and aVL** (compare pathological LVH strain in linked ECG_019). His transthoracic echocardiogram falls in the classic **"athlete’s heart grey zone"** with a maximal septal wall thickness of **14 mm**. Which constellation of **echocardiographic, CMR, and CPET findings** decisively favours **pathological HCM** over physiological athlete’s heart?',
    patientDemographics: '23-year-old competitive cyclist in the 14 mm LV wall-thickness "grey zone" with lateral TWI',
    medicalHistory: 'Competitive cyclist; abnormal screening ECG (lateral TWI V4–V6); septal wall thickness 14 mm.',
    clinicalExamination: 'BP 116/72 mmHg, HR 50 bpm, normal exam.',
    investigations: [
      { parameter: 'Multimodal grey-zone evaluation', siValue: 'LVEDD 43 mm (small cavity!), E/e′ 14, lateral e′ 6 cm/s (impaired diastology!), patchy mid-wall LGE on CMR, persistent 14 mm wall after 3-month detraining', flag: 'Critical' },
    ],
    options: [
      'Large dilated LV cavity (LVEDD >56 mm), supranormal diastolic e′ (>14 cm/s), absent LGE, and wall regression after detraining',
      'VO2max >60 mL/kg/min with symmetrical wall regression after 3 months of detraining',
      'Isolated Sokolow-Lyon voltage with completely normal T waves and normal CMR',
      '**Small non-dilated LV cavity (LVEDD <45 mm), impaired diastolic relaxation (low tissue Doppler e′ <9 cm/s), asymmetric hypertrophy, patchy myocardial LGE on CMR, abnormal lateral TWI, and FAILURE of LV wall thickness to regress after 3 months of detraining** — all decisively favour **pathological HCM** over physiological athlete’s heart!',
      'Isolated physiological mitral inflow E/A ratio >2.0 with normal tissue Doppler e′',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Classic **Sports Cardiology "Grey Zone" (13–15 mm wall thickness)** table (**2020 ESC Sports Cardiology Guidelines**):\n• **Physiological Athlete’s Heart**: **LARGE dilated LV cavity (LVEDD >54–55 mm)**, **supranormal diastology (e′ >=12–14 cm/s)**, **symmetric** wall thickening, **NO LGE** on CMR, **high VO2max (>50 mL/kg/min or >120% predicted)**, **normal ECG** (no lateral TWI), and **wall thickness REGRESSES (>=2 mm) after 3 months of detraining**!\n• **Pathological HCM**: **SMALL non-dilated LV cavity (LVEDD <45 mm)**, **IMPAIRED diastology (e′ <9 cm/s)**, **asymmetric** wall thickening, **patchy LGE** on CMR, **pathological lateral TWI/Q waves**, **blunted BP response/low VO2max**, and **NO regression after 3 months of detraining**!',
    incorrectOptionExplanations: {
      '0': 'Large dilated LV cavity (>55 mm) + supranormal diastology (e′ >14 cm/s) + no LGE + detraining regression is textbook PHYSIOLOGICAL ATHLETE’S HEART!',
      '1': 'High VO2max + wall regression on detraining strongly favours benign athlete’s heart.',
      '2': 'Normal T waves + normal CMR favour athlete’s heart.',
      '3': 'Correct: Small cavity (<45 mm) + impaired diastology (e′ <9 cm/s) + LGE on CMR + lateral TWI + NO regression after detraining -> Pathological HCM!',
      '4': 'Supranormal E/A >2.0 with normal/high e′ reflects healthy compliant athletic diastolic suction, NOT HCM.',
    },
    pathophysiology:
      'Pathological sarcomeric HCM produces disarrayed stiff fibrotic myocardium (small cavity, impaired e′, LGE, lateral TWI that never regresses on detraining), whereas athletic remodelling produces compliant chamber dilation with preserved/supranormal diastology.',
    clinicalManagementImplications:
      'Always evaluate lateral TWI in athletes with TTE (cavity size + tissue Doppler e′), CMR (LGE + apical hypertrophy), CPET, and if still equivocal, a 3-month detraining trial + genetic testing!',
    examinationPearl:
      'Athlete’s Heart vs HCM ("Grey Zone" 13–15 mm): **Athlete = BIG cavity (>55 mm) + Supranormal e′ (>12) + NO LGE + Regresses on detraining**; **HCM = SMALL cavity (<45 mm) + Low e′ (<9) + Patchy LGE + Lateral TWI + NO regression**!',
    commonExaminationTrap:
      'Assuming a 14 mm septum in a competitive cyclist is benign athlete’s heart despite lateral TWI, a small 43 mm LV cavity, and low tissue Doppler e′ of 6 cm/s.',
    difficulty: 'Specialist',
    questionType: 'Diagnostic interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2020-sports-cardiology', section: 'Differentiating athlete’s heart grey zone (13–15 mm) from HCM' },
      { id: 'aha-acc-2024-hcm', section: 'Athlete’s heart vs HCM multimodal differentiation' },
    ],
    structuredOverrides: {
      differentialDiagnoses: 'Grey-zone 14 mm hypertrophy with lateral TWI, small cavity, low e′, and LGE -> pathological HCM rather than athlete’s heart.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-229',
    caseKey: 'ECG_020',
    ecgDomain: 'diagnosis',
    title: 'Classic ECG Diagnostic Criteria for Right Ventricular Hypertrophy (RVH) & Right Atrial Enlargement (P Pulmonale)',
    scenarioBody:
      'A 46-year-old woman with progressive exertional dyspnoea and presyncope undergoes a resting 12-lead ECG (compare linked ECG_020) revealing **right axis deviation (+115°)**, a **dominant tall monophasic R wave in lead V1 (R = 11 mm, R/S ratio = 2.8 in V1)**, **deep S waves in leads V5–V6 (S-V6 = 9 mm)**, **asymmetric T-wave inversions and ST depression across V1–V3 ("RV strain")**, and **tall peaked P waves measuring 3.0 mm in lead II ("P pulmonale")**. Which physiological/anatomical process explains why ECG RVH has **high specificity (~95%) but low sensitivity (~30–50%)** in adults?',
    patientDemographics: '46-year-old female with progressive dyspnoea, RAD +115°, tall R in V1 (R/S >1), RV strain V1–V3, and P pulmonale',
    medicalHistory: 'Progressive dyspnoea on mild exertion (WHO FC III) and exertional presyncope over 12 months.',
    clinicalExamination: 'Loud palpable P2, left parasternal heave, elevated JVP with prominent a-wave, holosystolic TR murmur louder on inspiration (Carvallo sign).',
    investigations: [
      { parameter: '12-lead ECG RVH/RAE criteria', siValue: 'RAD +115°, R-V1 11 mm (R/S 2.8), S-V6 9 mm, RV strain V1–V3, P wave 3.0 mm in II (P pulmonale)', flag: 'Critical' },
    ],
    options: [
      'The normal adult right ventricle has 3× greater muscle mass than the left ventricle',
      'Right ventricular electrical forces cancel out only in patients with left bundle branch block',
      'P pulmonale (>2.5 mm in lead II) indicates isolated left atrial enlargement',
      '**Because the normal adult LV wall mass is ~3× thicker than the RV wall, RV mass must hypertrophy dramatically (near-systemic RV pressures!) to overcome LV electrical dominance and flip V1 positive (R/S >1, R >=7 mm) and shift the axis rightward (>+90°–110°)** — therefore **ECG RVH + P pulmonale (P >=2.5 mm in II) + RV strain (V1–V3 TWI) is highly SPECIFIC (~95%) for severe RV pressure overload (e.g. PAH, CTEPH, severe pulmonary stenosis, Eisenmenger)**, whereas a **normal ECG NEVER excludes pulmonary hypertension (2022 ESC/ERS PH Guidelines)**!',
      'ECG RVH criteria are >95% sensitive so a normal ECG excludes pulmonary arterial hypertension',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In adults, the LV normally overwhelms the thin-walled RV electrically (~3:1 mass ratio). Thus, for **ECG RVH criteria** to appear — **Right Axis Deviation (>=+90° to +110°)**, **R/S >1 in V1** (or **R in V1 >=7 mm**, **qR in V1**), **deep S in V5–V6 (>=7 mm)**, **R-V1 + S-V5/V6 >=10.5–11 mm**, **RV strain (ST depression/TWI in V1–V3 + II/III/aVF)**, and **P pulmonale (P >=2.5 mm in II, >=1.5 mm positive in V1)** — the RV must already have severe, often near-systemic hypertrophy! Consequently, per the **2022 ESC/ERS Pulmonary Hypertension Guidelines**, ECG RVH has **very high specificity (~90–95%)** (and **qR in V1** + **RV strain** predict worse survival in PAH!), yet **low sensitivity (~30–50%)** — so a **normal ECG NEVER excludes PH**!',
    incorrectOptionExplanations: {
      '0': 'Exact opposite: the normal adult LEFT ventricle is ~3× more muscular than the right ventricle.',
      '1': 'LV dominance masks mild-to-moderate RVH in normal conduction, not only in LBBB.',
      '2': 'P pulmonale (>=2.5 mm peaked P in II) indicates RIGHT atrial enlargement (left atrial abnormality = broad notched P >=120 ms in II / deep negative terminal P in V1).',
      '3': 'Correct: Adult LV mass (~3× RV) masks mild RVH, so overt ECG RVH + P pulmonale + RV strain is highly specific (~95%) for severe RV pressure overload, yet a normal ECG never rules out PH!',
      '4': 'Fatal screening error: ECG sensitivity for PH is only ~30–50% — NEVER exclude PH based on a normal ECG!',
    },
    pathophysiology:
      'Sustained severe elevation in pulmonary vascular resistance causes concentric RV hypertrophy and right atrial enlargement, flipping net ventricular forces anteriorly (V1 tall R) and rightward (RAD >+90°).',
    clinicalManagementImplications:
      'Proceed immediately to **transthoracic echocardiography (peak TRV & indirect PH signs)** and systematic 5-group PH workup (including **V/Q scan** to rule out CTEPH and **right heart catheterisation** to confirm pre-capillary PH)!',
    examinationPearl:
      '**ECG RVH Criteria**: **RAD >=+90°–110° + R/S >1 in V1 (or R-V1 >=7 mm / qR in V1) + Deep S in V5–V6 + RV Strain (V1–V3 TWI) + P Pulmonale (P >=2.5 mm in II)**! High specificity (~95%), LOW sensitivity — **Normal ECG NEVER rules out PH**!',
    commonExaminationTrap:
      'Ruling out pulmonary arterial hypertension in a young dyspnoeic woman because her resting 12-lead ECG appears normal.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', section: 'ECG features of RVH/RAE and diagnostic sensitivity in pulmonary hypertension' },
    ],
    structuredOverrides: {
      cardiacAxis: 'Right axis deviation (+115°) + tall R in V1 (R/S 2.8) + RV strain V1–V3 + P pulmonale (3.0 mm in II) -> severe RVH & RAE.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-230',
    caseKey: 'ECG_020',
    ecgDomain: 'diagnosis',
    title: '2022 ESC/ERS Haemodynamic Definition of Pre-Capillary Pulmonary Hypertension & Mandatory V/Q Scan for CTEPH',
    scenarioBody:
      'The 46-year-old woman with **ECG RVH, RAE, and RV strain** (linked ECG_020) undergoes echocardiography showing peak TR velocity **3.9 m/s**, RV dilation, and D-shaped LV flattening, followed by right heart catheterisation showing **mean pulmonary arterial pressure (mPAP) = 42 mmHg**, **pulmonary arterial wedge pressure (PAWP) = 10 mmHg**, and **pulmonary vascular resistance (PVR) = 6.8 Wood Units**. Under the **2022 ESC/ERS Pulmonary Hypertension Guidelines**, what are the **updated numerical thresholds defining pre-capillary PH**, and what is the **Class I screening test of choice to exclude Chronic Thromboembolic Pulmonary Hypertension (CTEPH — Group 4)**?',
    patientDemographics: '46-year-old female with ECG RVH/RAE and RHC showing mPAP 42 mmHg, PAWP 10 mmHg, PVR 6.8 WU',
    medicalHistory: 'Progressive dyspnoea, ECG RVH + P pulmonale, peak TRV 3.9 m/s; pre-capillary PH confirmed on RHC.',
    clinicalExamination: 'BP 108/68 mmHg, HR 86 bpm, loud P2, RV heave, mild pedal oedema.',
    investigations: [
      { parameter: 'Right heart catheterisation', siValue: 'mPAP 42 mmHg, PAWP 10 mmHg, PVR 6.8 WU (pre-capillary PH)', flag: 'Critical' },
    ],
    options: [
      'mPAP >=25 mmHg, PAWP <=15 mmHg, PVR >3 WU; CT pulmonary angiography alone rules out CTEPH with 100% sensitivity',
      'mPAP >30 mmHg, PAWP >18 mmHg, PVR >5 WU; D-dimer alone rules out CTEPH',
      'mPAP >20 mmHg, PAWP >15 mmHg, PVR <=2 WU; exercise echo rules out CTEPH',
      '**Updated 2022 ESC/ERS Pre-Capillary PH Thresholds: mPAP >20 mmHg + PAWP <=15 mmHg + PVR >2 Wood Units** (lowered from old >=25 mmHg and >3 WU!) — and **Ventilation/Perfusion (V/Q) lung scintigraphy is the Class I screening test of choice to exclude CTEPH (Group 4)** (sensitivity ~96–97%, far superior to standard CTPA, which misses distal chronic webs/bands!), because **CTEPH is potentially CURABLE via pulmonary endarterectomy (PEA)**!',
      'mPAP >20 mmHg alone without measuring PAWP or PVR; start sildenafil immediately without V/Q scan',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Two landmark updates in the **2022 ESC/ERS Pulmonary Hypertension Guidelines** tested relentlessly on modern cardiology boards:\n1. **Updated Haemodynamic Definitions**:\n   • **Pulmonary Hypertension**: **mPAP >20 mmHg** (lowered from >=25 mmHg!)\n   • **Pre-capillary PH (Groups 1, 3, 4)**: **mPAP >20 mmHg + PAWP <=15 mmHg + PVR >2 Wood Units** (lowered from >3 WU!)\n   • **Isolated Post-capillary PH (IpcPH — Group 2)**: mPAP >20 + PAWP >15 + PVR <=2 WU\n   • **Combined Pre- & Post-capillary PH (CpcPH)**: mPAP >20 + PAWP >15 + PVR >2 WU!\n2. **Mandatory CTEPH Screening (Class I)**: **V/Q scan** (NOT standard CTPA!) is the gold-standard screening test to rule out **CTEPH (Group 4)** — a normal V/Q scan virtually excludes CTEPH (~97% sensitivity), whereas mismatched segmental perfusion defects trigger CTEPH MDT referral for potentially **CURATIVE pulmonary endarterectomy (PEA)** (or balloon pulmonary angioplasty / riociguat)!',
    incorrectOptionExplanations: {
      '0': 'mPAP >=25 mmHg and PVR >3 WU are the OUTDATED 2015 thresholds! Also, standard CTPA misses up to 20–30% of distal CTEPH compared with V/Q scan!',
      '1': 'PAWP >18 mmHg indicates post-capillary (Group 2 left-heart) PH, not pre-capillary PH; D-dimer does not exclude chronic CTEPH.',
      '2': 'PAWP >15 + PVR <=2 WU defines isolated post-capillary PH (Group 2), not pre-capillary PH.',
      '3': 'Correct: 2022 ESC/ERS Pre-Capillary PH = mPAP >20 mmHg + PAWP <=15 mmHg + PVR >2 WU; Class I CTEPH screen = V/Q scan (potentially curable with PEA)!',
      '4': 'Starting PAH vasodilators (sildenafil/ERA) without RHC confirmation (to exclude Group 2 left-heart PH!) and without V/Q scan (to exclude curable CTEPH!) violates Class I PH guidelines!',
    },
    pathophysiology:
      'Obliterative remodelling of distal pulmonary arterioles (Group 1 PAH) or organised fibrotic thromboemboli (Group 4 CTEPH) elevates PVR >2 WU and mPAP >20 mmHg upstream of normal left atrial filling pressure (PAWP <=15 mmHg).',
    clinicalManagementImplications:
      'ALWAYS perform **V/Q scan** in every unexplained pre-capillary PH workup — never rely on a "negative CTPA" to exclude surgically curable CTEPH!',
    examinationPearl:
      '**2022 ESC/ERS Pre-Capillary PH Cutoffs**: **mPAP >20 mmHg + PAWP <=15 mmHg + PVR >2 Wood Units**! **CTEPH Screening Gold Standard (Class I)** = **V/Q Scan** (NOT CTPA — normal V/Q excludes CTEPH; operable CTEPH -> **Curative Pulmonary Endarterectomy [PEA]**)!',
    commonExaminationTrap:
      'Quoting outdated 2015 PH cutoffs (mPAP >=25, PVR >3 WU) or accepting a normal CTPA as sufficient to exclude CTEPH.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate diagnostic test',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', section: 'Updated haemodynamic PH definitions (>20 mmHg, >2 WU) and Class I V/Q scan for CTEPH' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Confirm pre-capillary PH (mPAP >20, PAWP <=15, PVR >2 WU) and perform Class I V/Q scan to exclude curable CTEPH.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-231',
    caseKey: 'ECG_020',
    ecgDomain: 'management',
    title: 'Idiopathic PAH Vasoreactivity Testing & Initial Upfront Dual Oral Combination Therapy vs High-Dose CCB (AMBITION & 2022 ESC/ERS PH)',
    scenarioBody:
      'In the 46-year-old woman with **idiopathic PAH** (ECG RVH/RAE/strain in linked ECG_020; mPAP 42 mmHg, PAWP 10 mmHg, PVR 6.8 WU, WHO FC III, intermediate risk, no cardiopulmonary comorbidities, negative V/Q scan), acute **inhaled nitric oxide vasoreactivity testing** during RHC drops mPAP from 42 to 38 mmHg (delta −4 mmHg, cardiac output unchanged — **NEGATIVE vasoreactivity**). What defines a **POSITIVE vasoreactivity response** (qualifying for high-dose calcium channel blockers), and what is the **Class I initial drug strategy** for her negative-vasoreactivity idiopathic PAH?',
    patientDemographics: '46-year-old female with idiopathic PAH (WHO FC III, intermediate risk, NEGATIVE acute vasoreactivity test)',
    medicalHistory: 'Idiopathic PAH, no cardiopulmonary comorbidities, negative V/Q scan, negative vasoreactivity testing.',
    clinicalExamination: 'BP 108/68 mmHg, HR 86 bpm, 6-minute walk distance 340 m, NT-proBNP 1,100 ng/L.',
    investigations: [
      { parameter: 'Inhaled NO vasoreactivity test', siValue: 'mPAP 42 -> 38 mmHg (delta −4 mmHg; NEGATIVE — criteria require drop >=10 mmHg to <=40 mmHg with unchanged/increased CO)', flag: 'High' },
    ],
    options: [
      'Start high-dose oral nifedipine 180 mg/day anyway because all PAH patients respond to CCBs',
      'Start sildenafil monotherapy alone and wait 12 months before adding a second agent',
      'Start high-dose beta-blocker + ACE inhibitor for RV reverse remodelling',
      'Initiate upfront continuous IV epoprostenol only for low-risk WHO FC I patients',
      '**Positive vasoreactivity requires mPAP fall >=10 mmHg to an absolute mPAP <=40 mmHg with unchanged/increased cardiac output** (only ~5–10% of IPAH/HPAH/drug-PAH — ONLY those responders get high-dose CCBs!); because she is **vasoreactivity-NEGATIVE at intermediate risk without cardiopulmonary comorbidities**, **Class I initial therapy is UPFRONT DUAL ORAL COMBINATION THERAPY (ERA + PDE5i, e.g. ambrisentan + tadalafil per AMBITION, or macitentan + tadalafil!)**, with **triple therapy including parenteral prostacyclin (IV/SC epoprostenol/treprostinil)** reserved for **high-risk PAH** (and **sotatercept** [STELLAR] as emerging add-on for persistent risk)!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'High-yield **2022 ESC/ERS PAH Management** pearls:\n1. **Acute Vasoreactivity Testing** (performed ONLY in **IPAH, HPAH, and drug/toxin-induced PAH** using inhaled NO, iloprost, or IV epoprostenol): **POSITIVE** = **mPAP drop >=10 mmHg** to an **absolute mPAP <=40 mmHg** with **unchanged or increased CO**! ONLY acute responders receive **high-dose CCBs** (nifedipine/diltiazem/amlodipine — NEVER verapamil due to negative inotropy!). Giving high-dose CCBs to a vasoreactivity-NEGATIVE PAH patient causes fatal systemic hypotension and RV ischaemia!\n2. **Negative Vasoreactivity, Low/Intermediate Risk (no cardiopulmonary comorbidities)**: **Upfront Dual Oral Combination Therapy (ERA + PDE5i — Class I, AMBITION trial: ambrisentan + tadalafil reduced clinical failure by 50% vs monotherapy!)**.\n3. **High-Risk PAH**: **Upfront Triple Therapy including IV/SC prostacyclin (Class IIa/I)** + early lung transplant referral!\n4. **Beta-blockers & ACEi/ARBs are NOT recommended** in PAH unless required for another compelling indication (they blunt compensatory RV heart rate/contractility!).',
    incorrectOptionExplanations: {
      '0': 'DEADLY TRAP! High-dose CCBs in vasoreactivity-NEGATIVE PAH cause profound systemic vasodilation, RV coronary hypoperfusion, and cardiovascular collapse!',
      '1': 'Upfront dual oral combination (ERA + PDE5i) defeated initial monotherapy by 50% in the landmark AMBITION trial and is Class I in non-comorbid low/intermediate-risk PAH!',
      '2': 'Beta-blockers and ACE inhibitors have NO proven benefit and are potentially harmful in PAH (blunting RV inotropy/chronotropy and systemic BP).',
      '3': 'Upfront IV prostacyclin is reserved for HIGH-RISK PAH (WHO FC IV, cardiac index <2.0, RAP >14, severe RV failure), not low-risk FC I.',
      '4': 'Correct: Positive vasoreactivity = drop >=10 mmHg to <=40 mmHg with preserved/increased CO; vasoreactivity-negative intermediate-risk IPAH -> Class I upfront dual oral combination (ERA + PDE5i, AMBITION)!',
    },
    pathophysiology:
      'Dual targeting of endothelin-1 vasoconstriction/proliferation (ERA) and nitric oxide–cGMP deficiency (PDE5i) synergistically lowers PVR and unloads the hypertrophied right ventricle.',
    clinicalManagementImplications:
      'Re-assess 4-strata risk profile (WHO FC, 6MWD, NT-proBNP) at 3–6 months — if still intermediate-high or high risk on ERA + PDE5i, escalate rapidly (add selexipag/parenteral prostacyclin or sotatercept and evaluate for lung transplant)!',
    examinationPearl:
      '**PAH Vasoreactivity Rule**: Positive = **mPAP drop >=10 mmHg to <=40 mmHg + CO unchanged/up** (ONLY tested in IPAH/HPAH/drug-PAH -> high-dose CCB, NEVER verapamil!). **Vasoreactivity-Negative Low/Int Risk (no comorbidities)** -> **Upfront Dual Oral ERA + PDE5i (AMBITION — Class I)**!',
    commonExaminationTrap:
      'Prescribing empiric high-dose calcium channel blockers to a PAH patient who failed acute vasoreactivity testing.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', section: 'Vasoreactivity criteria and Class I upfront dual combination therapy in PAH' },
    ],
    trialReferenceIds: ['ambition'],
    structuredOverrides: {
      nextManagementStep: 'Vasoreactivity-negative intermediate-risk IPAH -> Class I upfront dual oral combination therapy (ERA + PDE5i).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-232',
    caseKey: 'ECG_020',
    ecgDomain: 'diagnosis',
    title: 'Acute Pulmonary Embolism ECG — Most Common Finding (Sinus Tachycardia) vs Highest-Specificity RV-Strain Patterns (Simultaneous V1–V4 + Inferior TWI & S1Q3T3)',
    scenarioBody:
      'A 58-year-old man 10 days after total knee arthroplasty develops sudden dyspnoea, pleuritic chest pain, syncope, BP 96/62 mmHg, and SpO2 89%. His 12-lead ECG (compare RV pressure overload in linked ECG_020) shows **sinus tachycardia at 118 bpm**, **new incomplete RBBB**, **S wave in lead I + Q wave in lead III + inverted T wave in lead III (S1Q3T3)**, and **simultaneous deep T-wave inversions across BOTH precordial leads V1–V4 AND inferior leads II, III, aVF**! Comparing acute PE ECG markers, which statement is most accurate?',
    patientDemographics: '58-year-old male 10 days post-knee arthroplasty with syncope, SpO2 89%, HR 118, S1Q3T3, and simultaneous V1–V4 + inferior TWI',
    medicalHistory: 'Total knee replacement 10 days ago; sudden dyspnoea + syncope; CTPA confirms saddle PE with RV/LV ratio 1.4.',
    clinicalExamination: 'BP 96/62 mmHg, HR 118 bpm, RR 28/min, SpO2 89%, distended neck veins.',
    investigations: [
      { parameter: '12-lead ECG in Acute PE', siValue: 'Sinus tachycardia 118 bpm + new iRBBB + S1Q3T3 + simultaneous TWI in V1–V4 AND II, III, aVF', flag: 'Critical' },
    ],
    options: [
      'S1Q3T3 is present in >85% of acute PE cases and its absence safely rules out PE',
      'Sinus bradycardia is the single most common ECG rhythm in acute PE',
      'Simultaneous T-wave inversions in V1–V4 AND lead III strongly favour acute LAD ACS over acute PE',
      '**Sinus tachycardia is the MOST COMMON ECG abnormality in acute PE**, **S1Q3T3 (McGinn-White sign) is actually INSENSITIVE (~15–25%) and merely reflects acute cor pulmonale**, whereas **SIMULTANEOUS T-wave inversions in BOTH anterior leads (V1–V4) AND inferior leads (especially lead III)** carry **~99% specificity for acute PE over ACS** and signify severe **RV strain / intermediate-high or high-risk PE** requiring immediate anticoagulation, RV risk stratification (echo/troponin/BNP), and PERT evaluation!',
      'Anterior T-wave inversions in V1–V4 exclude significant right ventricular dysfunction',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Three quintessential **Acute PE ECG Pearls** (**2019 ESC Acute PE Guidelines**):\n1. **Most common ECG finding**: **Sinus tachycardia** (~40–50%; ECG can also be completely normal in ~20%!).\n2. **S1Q3T3 (McGinn-White sign)**: Classic textbook favourite, YET present in only **~15–25%** of PE cases (insensitive and non-specific — occurs in ANY acute cor pulmonale/COPD/pneumothorax!).\n3. **Highest-Value Diagnostic & Prognostic Sign**: **SIMULTANEOUS T-wave inversions in precordial V1–V4 AND inferior leads (lead III/aVF)** (especially with maximal TWI in **V1–V2** rather than V3–V4!) achieves **~95–99% specificity for acute PE over Wellens/LAD ACS** (Kosuge et al. Am J Cardiol!), directly reflects **acute RV dilation/ischaemia**, and predicts **adverse outcomes / haemodynamic collapse**!',
    incorrectOptionExplanations: {
      '0': 'S1Q3T3 occurs in only ~15–25% of acute PEs — its absence NEVER excludes PE!',
      '1': 'Sinus TACHYCARDIA (not bradycardia) is the most common ECG finding in acute PE.',
      '2': 'Exact opposite! Simultaneous TWI in BOTH V1–V4 AND lead III (especially V1–V2 >= V3–V4) strongly favours ACUTE PE over LAD ACS!',
      '3': 'Correct: Sinus tachycardia is most common; S1Q3T3 is insensitive (~15–25%); simultaneous V1–V4 + inferior (III) TWI is highly specific for acute PE with RV strain!',
      '4': 'Anterior V1–V4 T-wave inversions in acute PE are the #1 ECG marker of SEVERE RV dilation and pressure-overload ischaemia!',
    },
    pathophysiology:
      'Sudden thromboembolic obstruction of the pulmonary vascular bed spikes RV afterload and wall stress, causing acute RV subendocardial ischaemia and rightward electrical rotation (simultaneous anterior V1–V4 + inferior TWI, S1Q3T3, new RBBB).',
    clinicalManagementImplications:
      'Start immediate parenteral anticoagulation (UFH/LMWH) while stratifying PE risk (haemodynamics -> high-risk gets systemic thrombolysis [Class I]; normotensive with RV dysfunction + positive troponin -> intermediate-high risk monitored closely for rescue reperfusion/PERT).',
    examinationPearl:
      '**Acute PE ECG**: Most common = **Sinus Tachycardia**; **S1Q3T3** = only ~15–25% (insensitive!); **Highest-Specificity Sign (~99% vs ACS)** = **Simultaneous TWI in BOTH V1–V4 AND Lead III** (RV strain)!',
    commonExaminationTrap:
      'Ruling out PE because S1Q3T3 is absent, or misreading simultaneous V1–V4 + lead III T-wave inversions as Wellens syndrome and rushing to coronary angiography instead of CTPA/anticoagulation.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2019-acute-pe', section: 'ECG signs of RV strain and acute PE risk stratification' },
    ],
    structuredOverrides: {
      tWaveAbnormalities: 'Simultaneous TWI in V1–V4 AND II/III/aVF + S1Q3T3 + sinus tachycardia -> acute PE with severe RV strain.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-233',
    caseKey: 'ECG_020',
    ecgDomain: 'diagnosis',
    title: 'Repaired Tetralogy of Fallot (rToF) — RBBB QRS Duration >=180 ms as Major Risk Marker for Sustained VT/SCD & Pulmonary Valve Replacement Timing',
    scenarioBody:
      'A 34-year-old man who underwent transannular-patch repair of **Tetralogy of Fallot (rToF)** at age 18 months presents for routine adult congenital heart disease (ACHD) follow-up. He is mildly symptomatic (NYHA II) with **severe free pulmonary regurgitation (PR fraction 48%)**. His resting 12-lead ECG (compare RVH/right-sided pathology in linked ECG_020) shows **complete RBBB whose QRS duration has progressively widened from 158 ms five years ago to 188 ms today**, and CMR shows **RV end-diastolic volume index (RVEDVi) = 168 mL/m²** and **RV end-systolic volume index (RVESVi) = 86 mL/m²**. What is the prognostic meaning of **QRS >=180 ms** in repaired ToF, and what are the **2020 ESC ACHD Guidelines** thresholds for **pulmonary valve replacement (PVR)**?',
    patientDemographics: '34-year-old male with repaired Tetralogy of Fallot, severe PR, progressive RBBB QRS 188 ms, RVEDVi 168 mL/m²',
    medicalHistory: 'Transannular-patch rToF repair in infancy; progressive QRS widening (158 -> 188 ms), severe PR, NYHA II.',
    clinicalExamination: 'BP 118/74 mmHg, HR 68 bpm, quiet low-pitched early diastolic decrescendo murmur of severe PR at LUSB, RV heave.',
    investigations: [
      { parameter: '12-lead ECG & CMR in rToF', siValue: 'RBBB QRS duration 188 ms (>=180 ms!); CMR: PR fraction 48%, RVEDVi 168 mL/m², RVESVi 86 mL/m²', flag: 'Critical' },
    ],
    options: [
      'QRS widening in rToF is benign scar maturation with zero link to sudden cardiac death',
      'Implant a CRT-D without addressing the severe pulmonary regurgitation',
      'Defer pulmonary valve replacement until RVEDVi exceeds 250 mL/m² and RVEF drops below 20%',
      'Start oral digoxin alone and re-image in 5 years',
      '**QRS duration >=180 ms (and rapid QRS rate of widening >3.5 ms/year!) in repaired ToF is a landmark independent predictor of severe RV dilation, sustained macro-re-entrant VT (around the VSD patch/RVOT anatomical isthmuses!), and sudden cardiac death** — his **symptomatic severe PR** is a **Class I** indication for **Pulmonary Valve Replacement (PVR)** (and even in *asymptomatic* severe PR, **2020 ESC ACHD** recommends PVR at **RVESVi >=80 mL/m² and/or RVEDVi >=160 mL/m²** before irreversible RV failure!), PLUS **pre-PVR electrophysiology mapping/ablation** of critical RVOT anatomical isthmuses (and ICD risk stratification if inducible/LVEF dysfunction/extensive LGE)!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Repaired **Tetralogy of Fallot (rToF)** is the #1 adult congenital heart disease board topic (**2020 ESC ACHD Guidelines** & **2022 ESC VA-SCD Guidelines**):\n1. **Gatzoulis Rule (QRS >=180 ms)**: Progressive RV volume overload from free pulmonary regurgitation stretches the RV and widens the RBBB QRS — **QRS >=180 ms** strongly correlates with severe RV enlargement and **sustained VT / SCD** (re-entry around surgical **RVOT / VSD-patch anatomical isthmuses**, especially Isthmus 3 between VSD patch & pulmonary annulus!).\n2. **PVR Timing (2020 ESC ACHD)**:\n   • **Symptomatic severe PR** -> **Class I PVR**!\n   • **Asymptomatic severe PR** -> **Class IIa PVR** when **RVESVi >=80 mL/m²** and/or **RVEDVi >=160 mL/m²** (or progressive TR >=moderate, declining RV/LV systolic function, or RVOTO >80 mmHg) — waiting longer causes irreversible RV dysfunction!\n3. **Pre-PVR EP Study / Catheter Ablation (Class IIa)**: Perform **EP mapping/ablation BEFORE surgical/transcatheter PVR** because a new prosthetic pulmonary valve can **mechanically jail/cover the critical RVOT VT isthmus**, making future endocardial ablation impossible!',
    incorrectOptionExplanations: {
      '0': 'QRS >=180 ms in rToF is one of the strongest classical ECG predictors of sustained VT and sudden cardiac death (Gatzoulis NEJM)!',
      '1': 'The root mechanical driver of RV dilation and QRS widening is severe free PR — PVR + pre-PVR VT isthmus assessment is mandatory!',
      '2': 'Waiting until RVEDVi >250 mL/m² causes irreversible RV failure — the ESC 2020 ACHD CMR cutoffs are RVEDVi >=160 mL/m² and RVESVi >=80 mL/m²!',
      '3': 'Digoxin does not correct severe mechanical pulmonary regurgitation.',
      '4': 'Correct: QRS >=180 ms predicts VT/SCD in rToF -> Class I PVR for symptomatic severe PR (asymptomatic cutoffs: RVEDVi >=160 / RVESVi >=80 mL/m²) + pre-PVR EP isthmus assessment!',
    },
    pathophysiology:
      'Chronic severe pulmonary regurgitation following transannular patch repair causes progressive RV volume overload, mechano-electrical QRS prolongation (>=180 ms), and slow-conducting fibrotic RVOT anatomical isthmuses supporting macro-re-entrant VT.',
    clinicalManagementImplications:
      'Track **serial 12-lead ECG QRS duration** and **CMR RV volumes (RVEDVi >=160 / RVESVi >=80 mL/m²)** at every rToF clinic visit, and always consider **pre-PVR EP study/ablation** before a prosthetic valve jails the RVOT isthmus!',
    examinationPearl:
      '**Repaired Tetralogy of Fallot (rToF)** Numbers to Memorise: **QRS >=180 ms** = VT/SCD Red Flag! **Asymptomatic PVR CMR Cutoffs (ESC 2020 ACHD)**: **RVEDVi >=160 mL/m²** or **RVESVi >=80 mL/m²**! Always do **EP ablation BEFORE PVR** (prosthetic valve jails the VT isthmus!)!',
    commonExaminationTrap:
      'Performing transcatheter or surgical PVR in an rToF patient with QRS 188 ms and NSVT WITHOUT prior EP mapping, permanently covering the RVOT VT isthmus beneath the prosthetic valve.',
    difficulty: 'Specialist',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2020-achd', section: 'Repaired Tetralogy of Fallot — QRS >=180 ms and PVR thresholds (RVEDVi >=160, RVESVi >=80)' },
      { id: 'esc-2022-va-scd', section: 'ACHD repaired ToF VT risk stratification and pre-PVR ablation' },
    ],
    structuredOverrides: {
      qrsDuration: 'RBBB QRS duration 188 ms (>=180 ms threshold in rToF) -> severe RV dilation & high VT/SCD risk; Class I PVR + pre-PVR EP assessment.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-234',
    caseKey: 'ECG_020',
    ecgDomain: 'diagnosis',
    title: 'Ostium Secundum vs Ostium Primum ASD — Incomplete RBBB + "Crochetage" R-Wave Notch in Inferior Leads + Axis Distinction (RAD vs LAD!)',
    scenarioBody:
      'Two 32-year-old women with **fixed splitting of S2** and right ventricular volume overload undergo 12-lead ECGs (compare right-sided ECG overload in linked ECG_020):\n• **Patient A**: Incomplete RBBB (rsR′ in V1), **RIGHT axis deviation (+105°)**, and a distinct **M-shaped notch near the apex of the R wave in leads II, III, and aVF ("crochetage" sign)**.\n• **Patient B**: Incomplete RBBB (rsR′ in V1), **marked LEFT axis deviation (−55°)**, and **first-degree AV block (PR 230 ms)**.\nWhich exact atrial septal defect anatomy corresponds to Patient A versus Patient B?',
    patientDemographics: 'Two 32-year-old females with fixed split S2 and iRBBB: Patient A (RAD +105° + crochetage) vs Patient B (LAD −55° + 1st-degree AVB)',
    medicalHistory: 'Both have fixed splitting of S2 and RV volume overload on TTE.',
    clinicalExamination: 'Patient A: fixed split S2 + pulmonary flow murmur. Patient B: fixed split S2 + apical pansystolic murmur of cleft anterior mitral leaflet MR.',
    investigations: [
      { parameter: 'ECG Axis & Morphology', siValue: 'Patient A: iRBBB + RAD (+105°) + inferior "crochetage" notch; Patient B: iRBBB + extreme LAD (−55°) + PR 230 ms', flag: 'High' },
    ],
    options: [
      'Patient A = Ostium Primum ASD; Patient B = Ostium Secundum ASD',
      'Patient A = Sinus Venosus ASD with left axis; Patient B = Coronary Sinus ASD',
      'Both patients have normal physiological athletic variants requiring no echocardiography',
      '**Patient A = Ostium Secundum ASD** (classic **iRBBB + Right Axis Deviation + inferior "Crochetage" R-wave notch**, which has >92% specificity when present in all 3 inferior leads II/III/aVF and correlates with larger shunt size!) — whereas **Patient B = Ostium Primum ASD (partial AV canal / endocardial cushion defect)** (classic **iRBBB + marked LEFT/superior axis deviation** due to congenital inferior displacement of the left bundle branch + **1st-degree AV block** + often a **cleft anterior mitral leaflet**)!',
      'Patient A = Ventricular septal defect; Patient B = Isolated coarctation of the aorta',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'One of the highest-yield congenital cardiology ECG contrasts:\n• **Ostium Secundum ASD** (~75% of ASDs, central fossa ovalis -> amenable to **percutaneous device closure** if adequate rims and PVR <5 WU!): **Incomplete RBBB + RIGHT Axis Deviation** + **"Crochetage" sign** (distinct notch near the R-wave peak in inferior leads II, III, aVF — present in ~70% of large ASDs, specificity **92–100%** when in all 3 inferior leads, and disappears after ASD closure!).\n• **Ostium Primum ASD** (partial AV septal defect / endocardial cushion defect -> requires **SURGICAL repair**, NEVER percutaneous device!): **Incomplete RBBB + Marked LEFT / Superior Axis Deviation** (from congenitally displaced posterior/inferior conduction system!) + **PR prolongation** + **cleft anterior mitral leaflet** (MR)!\n• **Sinus Venosus ASD** (associated with **PAPVR** — right upper pulmonary vein draining to SVC -> requires **SURGICAL repair**!): **Low atrial / ectopic pacemaker rhythm** (inverted P waves in II/III/aVF due to SA node distortion)!',
    incorrectOptionExplanations: {
      '0': 'Exact reversal! Remember: **Primum = Left Axis (and 1st-degree AVB + cleft MV)**; **Secundum = Right Axis (+ Crochetage notch)**!',
      '1': 'Sinus venosus ASD typically produces an ectopic low-atrial P-wave axis (inverted P in II/III/aVF) due to proximity to the SA node, not RAD with crochetage.',
      '2': 'Fixed splitting of S2 + crochetage/extreme LAD + RV volume overload is congenital ASD, NOT athletic variant.',
      '3': 'Correct: Patient A = Ostium Secundum ASD (iRBBB + RAD + inferior crochetage notch); Patient B = Ostium Primum ASD (iRBBB + marked LAD + 1st-degree AV block + cleft mitral leaflet)!',
      '4': 'Fixed split S2 + iRBBB + crochetage/LAD is classic ASD physiology, not VSD or coarctation.',
    },
    pathophysiology:
      'RV volume overload delays RV free-wall activation (iRBBB + crochetage), while in ostium primum AVSD the endocardial cushion defect displaces the His-Purkinje bifurcation inferiorly/posteriorly, creating superior/left axis deviation and PR delay.',
    clinicalManagementImplications:
      'Refer secundum ASD with RV volume overload and **PVR <5 WU** (and adequate rims) for **percutaneous device closure (Class I)**; refer primum or sinus venosus ASD for **surgical repair**; NEVER close ANY ASD once **Eisenmenger physiology / PVR >=5 WU** refractory to PAH therapy is established (**Class III HARM!**)!',
    examinationPearl:
      '**ASD ECG Triad**: **Secundum ASD** = iRBBB + **RAD** + **Crochetage notch** (II/III/aVF) -> Device Closure! **Primum ASD** = iRBBB + **LAD** + **1st-degree AVB** + Cleft MV -> Surgery! **Sinus Venosus ASD** = **Ectopic/Inverted P waves** + PAPVR -> Surgery!',
    commonExaminationTrap:
      'Swapping the frontal QRS axes of Ostium Secundum (RAD) and Ostium Primum (LAD) ASD on board exams!',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2020-achd', section: 'Atrial septal defect ECG distinctions and closure criteria (PVR <5 WU)' },
      { id: 'aha-acc-2018-achd', section: 'Evaluation and management of secundum vs primum ASD' },
    ],
    structuredOverrides: {
      cardiacAxis: 'Secundum ASD = RAD + iRBBB + inferior crochetage notch; Primum ASD = LAD + iRBBB + PR prolongation.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-235',
    caseKey: 'ECG_020',
    ecgDomain: 'management',
    title: 'Eisenmenger Syndrome (Irreversible Severe PAH + Right-to-Left Shunt) — Strict Class III Contraindication Against Shunt Closure & Routine Phlebotomy',
    scenarioBody:
      'A 38-year-old woman with an unrepaired large ventricular septal defect presents with central cyanosis (resting SpO2 **83%**), digital clubbing, **haemoglobin 208 g/L (haematocrit 64%)** without hyperviscosity symptoms, and an ECG showing **extreme RVH, RAD +130°, and P pulmonale** (compare severe RVH in linked ECG_020). Right heart catheterisation confirms **Eisenmenger syndrome** (systemic pulmonary artery pressure 108/62 mmHg, **PVR 18 Wood Units**, bidirectional/right-to-left shunt). A general physician proposes (1) surgical VSD closure and (2) weekly routine venesections to bring her haemoglobin down to 140 g/L. Under the **2020 ESC ACHD** & **2022 ESC/ERS PH Guidelines**, what is the exact verdict on BOTH proposals?',
    patientDemographics: '38-year-old cyanotic female with Eisenmenger VSD (SpO2 83%, Hb 208 g/L, PVR 18 WU, extreme ECG RVH)',
    medicalHistory: 'Unrepaired large VSD with established Eisenmenger physiology; asymptomatic regarding hyperviscosity.',
    clinicalExamination: 'Central cyanosis, digital clubbing, loud single S2, RV heave, SpO2 83% on room air.',
    investigations: [
      { parameter: 'RHC & Blood Count', siValue: 'PA 108/62 mmHg, PVR 18 WU (right-to-left shunt); Hb 208 g/L (compensatory secondary erythrocytosis), ferritin 28 mcg/L', flag: 'Critical' },
    ],
    options: [
      'Both surgical VSD closure and weekly routine venesections are Class I life-saving interventions',
      'Perform immediate surgical VSD closure today, but avoid phlebotomy',
      'Avoid VSD closure, but perform weekly routine phlebotomy to target Hb <140 g/L',
      'Advise immediate planned pregnancy because Eisenmenger patients tolerate pregnancy well',
      '**BOTH proposals are strictly CONTRAINDICATED (Class III HARM!)** — (1) **Closing a shunt in Eisenmenger syndrome (PVR >=5 WU / right-to-left shunt) eliminates the RV’s critical "pop-off" decompression valve**, causing **instant fatal RV failure and death**! (2) **Routine phlebotomy depletes iron stores**, producing **microcytic rigid RBCs that paradoxically INCREASE blood viscosity and STROKE risk** (perform **isovolumic phlebotomy ONLY for severe refractory hyperviscosity symptoms when Hct >65% AFTER correcting dehydration and iron deficiency**)! Treat instead with **targeted PAH therapy (bosentan/ERA first-line — BREATHE-5 trial, +/- PDE5i)**, **iron repletion if iron-deficient**, **air filters on IV lines**, and **strict contraception (pregnancy is WHO Class IV contraindicated — 30–50% maternal mortality!)**!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      '**Eisenmenger Syndrome** is packed with **Class III (NEVER DO!)** board traps (**2020 ESC ACHD** & **2022 ESC/ERS PH**):\n1. **Shunt closure = Class III LETHAL!** The shunt acts as a right-to-left relief valve preserving systemic cardiac output — closing it kills the RV immediately!\n2. **Routine phlebotomy = Class III HARM!** Secondary erythrocytosis is a **physiological oxygen-delivery adaptation** to chronic hypoxaemia (SpO2 83%). Unnecessary venesection causes **iron deficiency -> microcytic non-deformable RBCs -> WORSE hyperviscosity & STROKE**! Only perform limited **isovolumic** phlebotomy (with saline replacement) for severe symptomatic hyperviscosity at **Hct >65%** AFTER excluding dehydration and iron deficiency!\n3. **Pregnancy = mWHO Class IV CONTRAINDICATED** (~25–50% maternal mortality! Avoid oestrogen-containing pills due to thrombosis -> use progestin-only LARC/IUD!).\n4. **Targeted Medical Therapy**: **Endothelin receptor antagonist (Bosentan — BREATHE-5 RCT!)** is **Class I** first-line, with **PDE5i** added if needed; **air filters on all IV lines** to prevent paradoxical air embolism!',
    incorrectOptionExplanations: {
      '0': 'Both shunt closure AND routine phlebotomy are strictly Class III (harmful/lethal) in Eisenmenger syndrome!',
      '1': 'Closing an Eisenmenger VSD (PVR 18 WU) causes immediate fatal right ventricular collapse.',
      '2': 'Routine phlebotomy induces iron-deficiency microcytosis, increasing stroke risk and impairing tissue oxygen delivery.',
      '3': 'Pregnancy in Eisenmenger syndrome is mWHO Class IV (strictly contraindicated; 25–50% maternal mortality!).',
      '4': 'Correct: BOTH shunt closure AND routine phlebotomy are Class III HARM -> treat with ERA (bosentan — BREATHE-5) +/- PDE5i, correct iron deficiency, IV air filters, and strict mWHO-IV pregnancy avoidance!',
    },
    pathophysiology:
      'Longstanding large left-to-right shunt causes irreversible plexiform pulmonary arteriopathy (PVR >= systemic), reversing shunt flow right-to-left to maintain LV output at the cost of systemic hypoxaemia and compensatory erythrocytosis.',
    clinicalManagementImplications:
      'Refer to a specialist ACHD/PH centre, check iron/ferritin (treat iron deficiency!), start ERA (bosentan/macitentan), use IV air filters, counsel strictly against pregnancy, and NEVER close the shunt or routinely phlebotomise!',
    examinationPearl:
      '**Eisenmenger Syndrome Class III Bans**: **(1) NO Shunt Closure**, **(2) NO Routine Phlebotomy** (causes iron-deficiency microcytosis -> STROKE!), **(3) NO Pregnancy (mWHO IV)**! **Class I Rx**: **ERA (Bosentan — BREATHE-5)** + **Iron repletion** + **IV Air Filters**!',
    commonExaminationTrap:
      'Ordering routine venesection for an asymptomatic Hb of 208 g/L in Eisenmenger syndrome — paradoxically triggering iron-deficiency hyperviscosity stroke!',
    difficulty: 'Specialist',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2020-achd', section: 'Eisenmenger syndrome — Class III against shunt closure and routine phlebotomy' },
      { id: 'esc-ers-2022-ph', section: 'PAH associated with CHD (Eisenmenger) — ERA Class I (BREATHE-5)' },
      { id: 'esc-2025-pregnancy', section: 'mWHO Class IV pregnancy contraindication in PAH / Eisenmenger' },
    ],
    trialReferenceIds: ['breathe-5'],
    structuredOverrides: {
      clinicalSignificance: 'Extreme ECG RVH + P pulmonale in unrepaired VSD with cyanosis -> Eisenmenger syndrome (Class III against closure & routine phlebotomy).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-236',
    caseKey: 'ECG_020',
    ecgDomain: 'diagnosis',
    title: 'COPD / Emphysema ("Cor Pulmonale") ECG Pattern — Low Limb Voltages, S1S2S3 Pattern, Multifocal Atrial Tachycardia & Pseudo-Anterior Infarct (Poor R Progression)',
    scenarioBody:
      'A 71-year-old man with severe bullous emphysema (FEV1 28% predicted, chronic hypercapnia, home oxygen) presents with an acute exacerbation. His 12-lead ECG (contrast pure concentric PAH RVH in linked ECG_020) shows **low limb-lead QRS voltage (<5 mm)**, **vertical P-wave axis (+80°) with peaked P waves in II/III/aVF and negative P in aVL**, **clockwise precordial rotation with poor R-wave progression across V1–V5 (QS/rS complexes mimicking prior anterior MI!)**, **deep S waves in leads I, II, and III (S1S2S3 pattern)**, and an **irregular narrow-complex tachycardia at 128 bpm with >=3 distinct P-wave morphologies and varying PR/PP intervals**! What is this classic rhythm and what explains the "pseudo-anterior MI" V1–V4 pattern?',
    patientDemographics: '71-year-old male with severe emphysema, low limb voltage, S1S2S3, poor R progression V1–V5, and irregular tachycardia with >=3 P morphologies',
    medicalHistory: 'Severe GOLD Stage IV COPD/emphysema; acute exacerbation on nebulised salbutamol; normal LV anterior wall on TTE.',
    clinicalExamination: 'Barrel chest, pursed-lip breathing, hyperresonant lungs, distant heart sounds, HR 128 bpm irregular.',
    investigations: [
      { parameter: '12-lead ECG in severe COPD', siValue: 'HR 128 bpm irregular with >=3 distinct P morphologies (MAT); low limb voltage; S1S2S3; vertical P axis +80°; poor R progression V1–V5', flag: 'Critical' },
    ],
    options: [
      'Atrial fibrillation + acute anterior STEMI — rush immediately to primary PCI and give IV propranolol',
      'Typical cavotricuspid isthmus atrial flutter — give immediate DC cardioversion',
      'Normal sinus tachycardia + prior transmural anterior MI',
      '**Multifocal Atrial Tachycardia (MAT: HR >100 bpm + >=3 distinct P-wave morphologies + varying PR/PP/RR intervals)** + **Emphysema ECG Phenotype** (hyperinflated air-filled lungs insulate limb voltages and push the diaphragm/heart **vertically and inferiorly**, shifting the precordial electrodes relatively superiorly -> **clockwise rotation & "pseudo-anterior MI" poor R-wave progression** + **S1S2S3** + **vertical P axis >+60°**)! Manage MAT by **treating the underlying COPD exacerbation/hypoxia/hypokalaemia/hypomagnesaemia** (give **IV magnesium** + rate-control with **verapamil/diltiazem** or **cardioselective metoprolol** if needed — **NEVER DC cardiovert MAT** [it is automatic, not re-entrant!] and **AVOID non-selective beta-blockers**)!',
      'Accelerated junctional tachycardia + acute hyperkalaemia',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'A classic cardiorespiratory ECG vignette combining TWO high-yield board entities:\n1. **Severe COPD / Emphysema ECG Signature**: (a) **Low limb voltages** (air-filled hyperinflated lungs are poor electrical conductors), (b) **Vertical P-wave axis >+60°–80°** (flat/inverted P in aVL, peaked in II/III/aVF — >90% specific for emphysema!), (c) **Clockwise rotation / poor R-wave progression V1–V5** (diaphragmatic flattening pulls the heart downward relative to fixed chest leads -> **"pseudo-anterior MI"**, disappearing if precordial leads are placed one interspace lower!), and (d) **S1S2S3 pattern**!\n2. **Multifocal Atrial Tachycardia (MAT)**: Rate **>100 bpm**, **>=3 distinct P-wave morphologies** in the same lead, varying PR/PP/RR intervals (easily mistaken for AF!). **Mechanism**: triggered/enhanced automaticity from atrial stretch, hypoxia, and beta-agonists -> **DC cardioversion DOES NOT WORK (Class III!)**! Treat the **underlying lung disease + hypoxia + K+/Mg2+**, consider **IV magnesium** or **verapamil/diltiazem** (or cardioselective beta-1 blocker if needed), and avoid non-selective beta-blockers!',
    incorrectOptionExplanations: {
      '0': 'Distinct discrete P waves (>=3 shapes) rule out AF; poor R progression in severe emphysema is clockwise rotation (normal echo anterior wall); and non-selective propranolol causes severe bronchospasm!',
      '1': 'MAT is an AUTOMATIC rhythm — DC cardioversion fails completely in MAT!',
      '2': 'Three distinct P-wave morphologies with irregular RR intervals is MAT, not normal sinus tachycardia.',
      '3': 'Correct: Multifocal Atrial Tachycardia (MAT) + Emphysema clockwise-rotation pseudo-anterior-MI / vertical P-axis / S1S2S3 -> treat COPD/hypoxia/Mg2+/K+ + verapamil/diltiazem; NEVER cardiovert MAT!',
      '4': 'Visible varied P waves preceding every QRS at 128 bpm rule out junctional tachycardia.',
    },
    pathophysiology:
      'Pulmonary hyperinflation depresses the diaphragm vertically and insulates limb currents (low voltage, vertical P axis, clockwise rotation/poor R progression), while acute right atrial stretch, hypoxia, and beta-agonists trigger multifocal atrial automaticity (MAT).',
    clinicalManagementImplications:
      'Always check for >=3 distinct P waves before diagnosing "AF" in severe COPD (preventing futile DC cardioversion and unnecessary anticoagulation!), and treat the respiratory trigger + Mg2+/K+ first!',
    examinationPearl:
      '**COPD ECG** = **Vertical P Axis (>+60° / negative P in aVL)** + **Low Limb Voltage** + **S1S2S3** + **Clockwise Rotation ("Pseudo-Anterior MI")**! **MAT** (>=3 P shapes, HR >100) -> **NEVER DC Cardiovert!** Rx: **Treat Lung/Hypoxia + IV Mg2+ + Verapamil/Diltiazem**!',
    commonExaminationTrap:
      'Misdiagnosing MAT in a hypoxic COPD patient as atrial fibrillation and attempting futile DC cardioversion (or prescribing non-selective propranolol).',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2019-svt', section: 'Multifocal atrial tachycardia diagnosis and management' },
      { id: 'esc-ers-2022-ph', section: 'Group 3 lung disease PH and cor pulmonale ECG features' },
    ],
    structuredOverrides: {
      rhythm: 'Multifocal Atrial Tachycardia (HR 128 bpm, >=3 distinct P morphologies, irregular RR) + severe COPD vertical P-axis / S1S2S3 / clockwise rotation.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-237',
    caseKey: 'ECG_020',
    ecgDomain: 'diagnosis',
    title: 'Ebstein Anomaly — Giant "Himalayan" P Waves (>5 mm), Right Bundle Branch Block & Right-Sided WPW Accessory Pathways (Multiple Pathways!)',
    scenarioBody:
      'A 22-year-old woman whose mother took **lithium** during the first trimester presents with recurrent palpitations and mild cyanosis. Her 12-lead ECG (contrast standard P pulmonale in linked ECG_020) displays **enormous, towering peaked P waves reaching 6 mm tall in leads II and V1 ("Himalayan P waves")**, **low-amplitude fractionated/splintered RBBB (QRS 148 ms)**, and intermittent **short PR interval (104 ms) with a negative delta wave in V1**! Echocardiography shows **apical displacement of the septal tricuspid leaflet by 14 mm/m² (>=8 mm/m²!)** with "atrialisation" of the right ventricle. What is the diagnosis and why is **catheter ablation** uniquely challenging in this condition?',
    patientDemographics: '22-year-old female with maternal lithium exposure, giant 6 mm "Himalayan" P waves, fractionated RBBB, and right-sided WPW',
    medicalHistory: 'Maternal first-trimester lithium exposure; recurrent SVT/palpitations; apical septal TV displacement 14 mm/m².',
    clinicalExamination: 'Widely split S1 ("sail sound") and S2, soft holosystolic TR murmur, mild cyanosis (PFO/ASD).',
    investigations: [
      { parameter: '12-lead ECG & TTE', siValue: 'Giant 6 mm "Himalayan" P waves (II, V1) + splintered RBBB + right-sided WPW delta waves; TV septal displacement 14 mm/m²', flag: 'Critical' },
    ],
    options: [
      'Isolated mitral valve prolapse with benign PVCs',
      'Ostium primum ASD with left-sided accessory pathway',
      'Cardiac amyloidosis',
      'Repaired coarctation of the aorta',
      '**Ebstein Anomaly** (apical septal TV leaflet displacement **>=8 mm/m²**, classically associated with maternal **lithium**!) — produces pathognomonic **giant "Himalayan" P waves** (massive dilated RA + atrialised RV!), **splintered/fractionated low-voltage RBBB**, and a **high prevalence (~15–30%) of right-sided (frequently MULTIPLE!) accessory pathways / WPW** along the true distorted tricuspid annulus (plus Mahaim fibres!), making **catheter ablation technically demanding with lower single-procedure success and higher recurrence**, while **surgical Cone reconstruction** is the definitive TV repair when symptomatic/severe TR + progressive RV dysfunction!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      '**Ebstein Anomaly** is an unforgettable congenital ECG/Echo board classic:\n• **Echo diagnostic cutoff**: Apical displacement of the **septal tricuspid leaflet >=8 mm/m²** (creating an "atrialised" thin-walled RV segment + severe TR + frequent PFO/ASD right-to-left shunt).\n• **Classic ECG Triad**: (1) **Giant "Himalayan" P waves** (often >4–5 mm tall in II/V1 from massive RA dilation!), (2) **Broad, low-voltage splintered/fractionated RBBB** (delayed depolarisation of the atrialised RV!), and (3) **Right-sided WPW accessory pathways (~15–30%, up to 50% have MULTIPLE pathways!)** — note that **WPW can MASK the underlying RBBB** (so if an Ebstein patient has NO RBBB, suspect a hidden right-sided accessory pathway pre-exciting the RV!).\n• **Surgical Management (2020 ESC ACHD)**: **Cone reconstruction** (da Silva procedure) + pre-operative/intra-operative **EP mapping & ablation** of all accessory pathways!',
    incorrectOptionExplanations: {
      '0': 'Mitral valve prolapse does not cause giant 6 mm Himalayan P waves, splintered RBBB, or 14 mm/m² apical tricuspid leaflet displacement.',
      '1': 'Ostium primum ASD produces LAD + 1st-degree AVB + cleft mitral valve, not apical TV displacement or Himalayan P waves.',
      '2': 'Amyloidosis causes low voltage and concentric LV thickening in older adults.',
      '3': 'Coarctation causes LVH and upper-extremity hypertension, unrelated to Himalayan P waves or TV displacement.',
      '4': 'Correct: Ebstein Anomaly (septal TV displacement >=8 mm/m²) -> giant "Himalayan" P waves + splintered RBBB + frequent MULTIPLE right-sided WPW accessory pathways -> EP ablation + Cone repair!',
    },
    pathophysiology:
      'Failure of tricuspid valve leaflet delamination leaves the septal leaflet apically displaced (>=8 mm/m²), creating a massive right atrium (Himalayan P waves), thin atrialised RV (splintered RBBB), and interrupted fibrous AV annulus permitting multiple right-sided accessory pathways.',
    clinicalManagementImplications:
      'Always perform comprehensive EP mapping/ablation (anticipating multiple right-sided pathways along the true AV groove) BEFORE surgical Cone TV repair in Ebstein anomaly!',
    examinationPearl:
      '**Ebstein Anomaly** (Lithium, Septal TV >=8 mm/m²): **Giant "Himalayan" P Waves + Splintered RBBB + Multiple Right-Sided WPW Pathways (~20–30%)**! Pearl: **Absence of RBBB in Ebstein -> Suspect Right-Sided Pre-Excitation masking the RBBB!** Surgery: **Cone Repair**!',
    commonExaminationTrap:
      'Assuming a single catheter ablation lesion cures Ebstein WPW, or failing to suspect a right-sided accessory pathway when an Ebstein patient lacks RBBB.',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2020-achd', section: 'Ebstein anomaly — diagnostic criteria (>=8 mm/m²), arrhythmias/WPW, and Cone repair' },
    ],
    structuredOverrides: {
      pWaveMorphology: 'Giant 6 mm "Himalayan" P waves (II, V1) + splintered RBBB + right-sided WPW -> Ebstein anomaly.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-238',
    caseKey: 'ECG_020',
    ecgDomain: 'diagnosis',
    title: 'Arrhythmogenic Right Ventricular Cardiomyopathy (ARVC) — Epsilon Waves, TWI V1–V3 & Terminal Activation Duration >=55 ms (2020 Padua / 2010 Task Force Criteria)',
    scenarioBody:
      'A 29-year-old male marathon runner presents after exertional syncope and a run of **sustained LBBB-morphology VT with a superior axis (negative II, III, aVF)**. His resting sinus-rhythm 12-lead ECG (contrast pure pressure-overload RVH in linked ECG_020) shows **normal QRS axis**, **NO tall R wave in V1**, YET displays **deep T-wave inversions across leads V1, V2, V3, and V4 (in the absence of complete RBBB!)**, a **distinct reproducible low-amplitude notch ("blip") immediately at the end of the QRS complex in V1–V2**, and a **prolonged S-wave upstroke (terminal activation duration [TAD]) of 64 ms (>=55 ms!) in V1–V3**. What is this classic ECG finding, its genetic basis, and the **mandatory Class I lifestyle intervention**?',
    patientDemographics: '29-year-old male endurance athlete with exertional syncope, LBBB-VT, V1–V4 TWI, epsilon wave, and TAD 64 ms',
    medicalHistory: 'Marathon runner; exertional syncope + LBBB-morphology VT; CMR shows RV dyskinesis and RV fibrofatty LGE.',
    clinicalExamination: 'BP 118/74 mmHg, HR 58 bpm, normal auscultation.',
    investigations: [
      { parameter: '12-lead ECG (Sinus Rhythm)', siValue: 'TWI V1–V4 (no cRBBB) + reproducible post-QRS Epsilon wave in V1–V2 + prolonged TAD 64 ms (>=55 ms) in V1–V3', flag: 'Critical' },
    ],
    options: [
      'Normal physiological athlete’s heart — clear him to continue marathon running',
      'Classic severe pulmonary arterial hypertension RVH',
      'Brugada Type 1 syndrome (coved ST elevation >=2 mm in V1–V2)',
      '**Arrhythmogenic Right Ventricular Cardiomyopathy (ARVC — desmosomal mutations, most commonly PKP2 [plakophilin-2]!)** — displaying **Major ECG Criteria** (**TWI in V1–V3+ beyond age 14 without cRBBB**; **Epsilon wave** = delayed late activation of fibrofatty RV myocardium; and **TAD >=55 ms** in V1–V3)! Beyond **ICD risk stratification (ARVC Risk Calculator / secondary prevention ICD here for sustained VT!)** and beta-blocker therapy, **STRICT AVOIDANCE OF HIGH-INTENSITY / COMPETITIVE ENDURANCE EXERCISE is a Class I disease-modifying intervention** (exercise directly accelerates desmosomal mechanical tearing, RV failure, and SCD!)!',
      'Isolated benign RVOT idiopathic PVC cardiomyopathy',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      '**ARVC** (now within the spectrum of **Arrhythmogenic Cardiomyopathy [ACM]**, **2023 ESC Cardiomyopathies Guidelines**) is caused by **desmosomal gene mutations** (most commonly **PKP2**, also **DSP, DSG2, DSC2, JUP**). Key ECG hallmarks:\n• **T-wave inversions in V1–V3 (and beyond)** in individuals >14 years without complete RBBB (**MOST SENSITIVE ECG sign** — ~80–85%!)\n• **Epsilon Wave**: Small reproducible notch/wiggle at the very end of the QRS / start of ST segment in **V1–V3** (specific, though present in only ~15–30%; downgraded to Minor in 2020 Padua criteria due to interobserver variability, while **TAD >=55 ms** from S-wave nadir to end of QRS in V1–V3 is a highly reproducible depolarization criterion!).\n• **Class I Lifestyle Rule**: **Cessation of competitive / high-intensity endurance sports** is **Class I** — unlike any other cardiomyopathy, mechanical wall shear from endurance exercise **directly accelerates fibrofatty RV destruction and lethal VT/VF**! Also note **sustained VT = Class I Secondary Prevention ICD** (and **sotalol/amiodarone/flecainide+BB** or **epicardial+endocardial VT ablation** for recurrent VT)!',
    incorrectOptionExplanations: {
      '0': 'Allowing an ARVC patient to continue marathon running accelerates fatal fibrofatty RV destruction and sudden cardiac death!',
      '1': 'PAH RVH exhibits tall R in V1 + RAD + P pulmonale, NOT epsilon waves, TAD >=55 ms, and normal-pressure RV dyskinesis/LBBB-VT.',
      '2': 'Brugada Type 1 exhibits >=2 mm coved ST elevation in V1–V2, NOT epsilon waves + TAD >=55 ms + structural RV fibrofatty dyskinesis.',
      '3': 'Correct: ARVC (desmosomal PKP2!) -> V1–V4 TWI + Epsilon wave + TAD >=55 ms + LBBB-VT -> Class I exercise restriction + Secondary Prevention ICD!',
      '4': 'Idiopathic RVOT VT has a completely normal resting sinus ECG (NO epsilon waves, NO V1–V4 TWI, NO TAD >=55 ms) and normal CMR!',
    },
    pathophysiology:
      'Defective cardiac desmosomes detach under mechanical stress (especially high-intensity endurance exercise), triggering cardiomyocyte death and fibrofatty RV replacement that slows terminal RV activation (epsilon wave / TAD >=55 ms) and creates scar-re-entrant LBBB-VT.',
    clinicalManagementImplications:
      'Prescribe strict Class I restriction from high-intensity/competitive endurance sport, implant a secondary prevention ICD for sustained VT, initiate beta-blocker therapy, and perform genetic testing + cascade family screening (note: **DSP** mutations cause left-dominant/biventricular ACM with "hot-phase" myocarditis episodes!).',
    examinationPearl:
      '**ARVC ECG Signature**: **TWI V1–V3+ (most sensitive!) + Epsilon Wave (delayed RV blot at QRS end) + TAD >=55 ms** + **LBBB-VT**! #1 Gene: **PKP2** (desmosome). **Class I Disease-Modifying Rx**: **STOP High-Intensity / Competitive Endurance Exercise!**',
    commonExaminationTrap:
      'Dismissing an athlete’s V1–V4 T-wave inversions as benign "athlete’s heart" or failing to mandate strict Class I cessation of competitive endurance exercise in ARVC.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', section: 'ARVC ECG criteria (TWI V1–V3, epsilon wave, TAD >=55 ms) and exercise restriction' },
      { id: 'esc-2022-va-scd', section: 'ARVC VT/SCD risk stratification and ICD indications' },
    ],
    structuredOverrides: {
      qrsMorphology: 'Epsilon wave in V1–V2 + prolonged terminal activation duration (TAD 64 ms >=55 ms) + V1–V4 TWI -> ARVC.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-239',
    caseKey: 'ECG_020',
    ecgDomain: 'diagnosis',
    title: 'Left Posterior Fascicular Block (LPFB) vs RVH — Why LPFB Is Strictly a Diagnosis of Exclusion After Ruling Out RVH & Lateral MI',
    scenarioBody:
      'A 68-year-old man with no pulmonary disease and completely normal right ventricular pressure/size on echocardiography (TRV 2.1 m/s, normal RV wall thickness) has a resting 12-lead ECG (contrast true RVH in linked ECG_020) showing **marked Right Axis Deviation (+115°)**, **rS complexes in leads I and aVL**, **qR complexes in leads II, III, and aVF**, a **narrow QRS (106 ms)**, **NO tall R wave in V1 (normal rS in V1)**, **NO P pulmonale**, and **NO lateral MI scar on CMR**. What is the exact conduction diagnosis, and why is it **rarely seen in isolation**?',
    patientDemographics: '68-year-old male with RAD +115°, rS in I/aVL, qR in II/III/aVF, QRS 106 ms, normal RV and no lateral MI',
    medicalHistory: 'Normal RV size/pressure on echo, no COPD, no lateral MI scar on CMR; diffuse CAD.',
    clinicalExamination: 'BP 132/80 mmHg, HR 68 bpm, normal heart sounds.',
    investigations: [
      { parameter: '12-lead ECG & Echo', siValue: 'RAD +115°, rS in I/aVL, qR in II/III/aVF, QRS 106 ms, normal rS in V1, normal RV pressure & no lateral MI', flag: 'High' },
    ],
    options: [
      'Isolated right ventricular hypertrophy despite normal RV thickness and normal PA pressure',
      'Classic left anterior fascicular block',
      'Acute high-lateral STEMI',
      'Right-arm–left-arm limb lead reversal',
      '**Isolated Left Posterior Fascicular Block (LPFB)** — strictly a **DIAGNOSIS OF EXCLUSION** requiring **RAD (>=+90°–120°), rS in I/aVL, qR in II/III/aVF, QRS <120 ms** ONLY AFTER **excluding RVH, COPD/vertical heart, lateral MI (Q waves in I/aVL), and limb-lead swap**! Because the left posterior fascicle is **short, thick, broad, and enjoys a DUAL coronary blood supply (LAD + RCA/PDA)**, isolated LPFB is **very rare** and implies **extensive underlying CAD or diffuse His-Purkinje fibrosis** (and when paired with **CRBBB**, forms a **high-risk bifascicular block** with high progression to complete AV block)!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Comparing the two left fascicles is a favourite ECG physiology exam question:\n• **LAFB (Very common)**: Long, thin, single-supply (LAD) fascicle -> **Left Axis Deviation (<=−45°)**, qR in I/aVL, rS in II/III/aVF.\n• **LPFB (Very RARE in isolation!)**: **Short, thick, fan-like fascicle with DUAL blood supply (LAD + RCA/PDA)** sitting in the low-pressure LV inflow tract! Therefore, **LPFB** (**RAD >=+90°–120° + rS in I/aVL + qR in II/III/aVF + QRS <120 ms**) is **STRICTLY a diagnosis of exclusion** — you MUST first exclude **RVH** (tall R in V1, P pulmonale), **COPD/thin vertical build**, **lateral MI** (wide Q in I/aVL), and **RA–LA lead reversal** (negative P/QRS/T in I)! When true LPFB occurs alongside **CRBBB**, it carries a **markedly higher rate of progression to complete AV block** than CRBBB + LAFB!',
    incorrectOptionExplanations: {
      '0': 'Normal RV thickness, normal PA pressure (TRV 2.1 m/s), and normal rS in V1 rule out RVH!',
      '1': 'LAFB causes LEFT axis deviation (<=−45°), qR in I/aVL, and rS in II/III/aVF — the exact mirror image!',
      '2': 'Acute high-lateral STEMI shows ST elevation in I/aVL, not asymptomatic narrow-QRS RAD with rS in I/aVL.',
      '3': 'RA–LA swap inverts the P wave in lead I (and gives a tall positive P/R in aVR); here P wave in lead I is upright.',
      '4': 'Correct: Isolated Left Posterior Fascicular Block (LPFB) — strictly a diagnosis of exclusion (after ruling out RVH, COPD, lateral MI, lead swap), rare because the posterior fascicle is thick with dual blood supply!',
    },
    pathophysiology:
      'Blocking the broad dual-supplied left posterior fascicle forces initial depolarisation superiorly/leftward (r in I/aVL, q in II/III/aVF) followed by delayed inferior-rightward activation (S in I/aVL, tall R in II/III/aVF -> RAD).',
    clinicalManagementImplications:
      'Whenever you diagnose true LPFB (especially combined with CRBBB!), monitor closely for syncope or infranodal progression to complete AV block and evaluate for underlying extensive CAD/cardiomyopathy.',
    examinationPearl:
      '**LPFB** = **RAD (>=+90°–120°) + rS in I/aVL + qR in II/III/aVF + QRS <120 ms** — ALWAYS a **Diagnosis of Exclusion** (rule out **RVH, COPD, Lateral MI, Lead Swap** FIRST!). Thick + **Dual blood supply** -> rare in isolation, **HIGH AV-block risk** when paired with CRBBB!',
    commonExaminationTrap:
      'Diagnosing "LPFB" on every ECG with right axis deviation without first excluding the 10× more common causes: RVH, COPD, lateral MI, and RA–LA lead reversal!',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'Bifascicular block (CRBBB + LPFB) and infranodal progression risk' },
    ],
    structuredOverrides: {
      cardiacAxis: 'RAD (+115°), rS in I/aVL, qR in II/III/aVF, QRS 106 ms with normal RV & no lateral MI -> Left Posterior Fascicular Block (LPFB).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-240',
    caseKey: 'ECG_020',
    ecgDomain: 'management',
    title: 'Severe Secondary Tricuspid Regurgitation & Right Heart Failure — Differentiating Isolated Functional TR from Severe PH Before Transcatheter/Surgical Intervention (ESC 2025 VHD)',
    scenarioBody:
      'A 75-year-old woman with chronic atrial fibrillation, peripheral oedema, and ascites has **severe secondary (atrial functional) tricuspid regurgitation (TR)** with right atrial enlargement (compare RAE/right-heart remodelling in linked ECG_020), mild RV dilation (preserved RV systolic function, TAPSE 19 mm), and a **peak TR Doppler velocity of 2.6 m/s**. Before referring her to the Heart Team for **isolated tricuspid valve surgery or transcatheter edge-to-edge repair (T-TEER — TRILUMINATE / ESC 2025 VHD Guidelines)**, what single invasive haemodynamic assessment is **MANDATORY** so you do not miss occult severe pulmonary hypertension masked by "torrential" TR?',
    patientDemographics: '75-year-old female with chronic AF, severe secondary TR, preserved TAPSE 19 mm, and low TRV 2.6 m/s',
    medicalHistory: 'Permanent AF, severe atrial functional TR, refractory ankle oedema/ascites despite loop diuretics.',
    clinicalExamination: 'Elevated JVP with giant c-v wave, pulsatile liver, holosystolic TR murmur louder on inspiration, peripheral oedema.',
    investigations: [
      { parameter: 'TTE Doppler pitfall', siValue: 'Severe/torrential TR (wide coaptation gap) with deceptively low peak TRV 2.6 m/s (estimated sPAP 37 mmHg)', flag: 'High' },
    ],
    options: [
      'Echo peak TRV of 2.6 m/s guarantees normal pulmonary vascular resistance so invasive catheterisation is unnecessary',
      'Proceed straight to isolated surgical tricuspid valve replacement without measuring PA pressure or PVR',
      'High-dose sildenafil alone cures atrial functional tricuspid regurgitation',
      '**Right Heart Catheterisation (RHC) to directly measure mPAP, PAWP, and PVR!** In **severe/torrential TR**, rapid systolic pressure equalisation across a wide open tricuspid orifice causes the **modified Bernoulli equation (4v²) to SEVERELY UNDERESTIMATE true pulmonary artery systolic pressure**! Confirming **absence of severe pre-capillary PH (PVR <5 WU) and absence of severe irreversible RV failure** via RHC is mandatory prior to Heart Team consideration of **T-TEER (Class IIa in 2025 ESC/EACTS VHD for symptomatic severe secondary TR — TRILUMINATE)** or isolated TV surgery!',
      'Permanent pacemaker RV lead implantation across the tricuspid valve to reduce TR',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Two cutting-edge **2025 ESC/EACTS Valvular Heart Disease** & **Right Heart Haemodynamics** pearls:\n1. **The Torrential TR Doppler Pitfall**: When TR is massive/torrential (wide triangular/laminar jet with "V-wave cut-off sign"), rapid equalisation of RV and RA pressures breaks the assumptions of the simplified Bernoulli equation (**4v²**), causing **echocardiographic TRV to dramatically UNDERESTIMATE true sPAP**! Therefore, **Right Heart Catheterisation (RHC)** is **MANDATORY** before any isolated TV surgery or transcatheter intervention to measure true **mPAP, PAWP, and PVR**!\n2. **Intervention Selection (2025 ESC/EACTS VHD & TRILUMINATE)**:\n   • **Severe irreversible PH (e.g. PVR >=5 WU) or end-stage RV failure**: **Contraindication** to isolated TV closure/repair (just like Eisenmenger, eliminating the TR pop-off valve triggers acute RV failure!).\n   • **Symptomatic severe secondary TR WITHOUT severe PH/irreversible RV failure** (especially high surgical risk): **Transcatheter tricuspid repair (T-TEER — TRILUMINATE Pivotal!)** is now **Class IIa** in the **2025 ESC/EACTS VHD Guidelines** (improving TR severity and quality of life [KCCQ]), alongside optimal diuretics (loop + MRA + SGLT2i) and AF rhythm control where feasible!',
    incorrectOptionExplanations: {
      '0': 'In severe/torrential TR, the Bernoulli equation fails due to rapid RV–RA pressure equalisation — echo TRV severely UNDERESTIMATES true pulmonary artery pressure!',
      '1': 'Operating on isolated TR without RHC risks catastrophic postoperative RV failure if occult severe pre-capillary PH (high PVR) was missed!',
      '2': 'PDE5 inhibitors do not fix annular dilation in atrial functional TR and are harmful in Group 2 left-heart PH.',
      '3': 'Correct: Mandatory Right Heart Catheterisation to measure true mPAP/PAWP/PVR (since severe TR underestimates echo sPAP!) before Heart Team T-TEER (Class IIa ESC 2025 VHD) or TV surgery!',
      '4': 'Crossing the tricuspid valve with a transvenous RV pacing lead WORSENS tricuspid regurgitation (lead-induced TR)!',
    },
    pathophysiology:
      'Wide laminar regurgitant flow across a massively dilated tricuspid annulus equalises RV and RA pressures rapidly in systole (triangular V-wave cut-off Doppler), invalidating the simplified Bernoulli gradient.',
    clinicalManagementImplications:
      'Never clear a patient with severe/torrential TR for isolated TV surgery or T-TEER on echocardiographic TRV alone — ALWAYS perform **Right Heart Catheterisation** first to quantify true PVR and PAWP!',
    examinationPearl:
      '**Severe/Torrential TR Trap**: Rapid RV–RA pressure equalisation makes **Echo TRV (4v²) SEVERELY UNDERESTIMATE true sPAP** -> **RHC is MANDATORY** before isolated TV surgery or **T-TEER (TRILUMINATE / Class IIa ESC 2025 VHD)**!',
    commonExaminationTrap:
      'Accepting a low echo peak TRV of 2.6 m/s in torrential TR as proof of normal pulmonary artery pressures and omitting pre-procedural RHC.',
    difficulty: 'Specialist',
    questionType: 'Most appropriate diagnostic test',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', section: 'Severe secondary tricuspid regurgitation — mandatory RHC and Class IIa T-TEER' },
      { id: 'esc-ers-2022-ph', section: 'Limitations of echo TRV in severe/torrential TR and RHC confirmation' },
    ],
    trialReferenceIds: ['triluminate'],
    structuredOverrides: {
      nextManagementStep: 'Perform mandatory RHC to exclude occult severe PH (Bernoulli underestimates sPAP in severe TR) prior to Heart Team T-TEER/TV surgery.',
    },
  }),
];
