/**
 * Phase 7D — Invasive Haemodynamics Expansion Batch 02 (Items 11–20 of 20)
 * Exact Blueprint Gaps:
 * - Valvular haemodynamics:                             +1 of 2 (item 11)
 * - Intracardiac shunts and oximetry:                   +2 of 2 (items 12–13)
 * - Constrictive pericarditis, restriction & tamponade: +2 of 2 (items 14–15)
 * - Cardiogenic shock and mechanical circulatory supp.: +3 of 3 (items 16–18)
 * - Exercise haemodynamics and HFpEF:                   +2 of 2 (items 19–20)
 */

import type { HaemodynamicPilotQuestion } from '../../../src/types/haemodynamics.ts';
import { buildHaemoExpansionQuestion } from './helpers.ts';

export const HAEMO_EXPANSION_BATCH_02: HaemodynamicPilotQuestion[] = [
  buildHaemoExpansionQuestion({
    num: 11,
    haemodynamicsCurriculumCategory: 'Valvular haemodynamics',
    category: 'Valvular heart disease',
    subcategory: 'Acute vs Chronic Severe Aortic Regurgitation & Mitral Stenosis PAWP Pitfall',
    difficulty: 'Advanced',
    questionType: 'Simultaneous LV–Ao and PAWP–LV waveform interpretation',
    diagnosticTitle: 'Diastasis Equilibration in Acute Severe AR and PAWP Phase-Delay Correction in Mitral Stenosis',
    clinicalVignette:
      'A 54-year-old man with native aortic valve infective endocarditis develops abrupt cardiogenic shock and pulmonary oedema. Simultaneous LV and ascending aortic pressure tracings show: aortic pressure 98/48 mmHg (narrowing pulse pressure relative to chronic AR), LV end-diastolic pressure skyrocketing to 46 mmHg (nearly equalling aortic diastolic pressure of 48 mmHg with complete loss of the aortic dicrotic notch), and premature mitral valve closure (LV diastolic pressure crossing above LA pressure in mid-diastole). What does this tracing demonstrate?',
    options: [
      'Acute severe aortic regurgitation into a small, non-compliant left ventricle causing rapid LV–Ao diastolic pressure equilibration ("diastasis"), premature mitral valve closure, and urgent surgical emergency (avoid IABP, which is strictly contraindicated!)',
      'Chronic compensated severe aortic regurgitation with normal LVEDP (10 mmHg) and wide pulse pressure (160/40 mmHg)',
      'Constrictive pericarditis with classic dip-and-plateau square-root sign',
      'Severe rheumatic mitral stenosis with elevated LA–LV end-diastolic gradient',
      'Optimal indication for immediate intra-aortic balloon pump (IABP) counterpulsation',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In **acute severe aortic regurgitation** (endocarditis, Type A aortic dissection, prosthetic failure), a small, unprepared, non-compliant LV cannot accommodate massive regurgitant volume: LVEDP rockets upward to 40–50 mmHg, rapidly equilibrating with aortic diastolic pressure ("LV–Ao diastolic equilibration"), closing the mitral valve prematurely in mid-diastole (preventing forward LA emptying and causing flash pulmonary oedema), and abolishing the aortic dicrotic notch—often WITHOUT the classic wide peripheral pulse pressure of chronic AR! An **IABP is ABSOLUTELY CONTRAINDICATED** because diastolic balloon inflation forces even more blood backwards across the incompetent aortic valve into the failing LV.',
    incorrectOptionExplanations: {
      '0': 'Correct — acute severe AR into an unadapted stiff LV causes steep LVEDP surge -> LV–Ao diastolic equilibration + premature MV closure -> urgent surgery & strict IABP avoidance.',
      '1': 'Chronic compensated AR dilates eccentrically over years, maintaining normal/low LVEDP and wide pulse pressure (e.g., 160/40 mmHg), not 98/48 with LVEDP 46 mmHg.',
      '2': 'Constriction equilibrates RV and LV diastolic pressures (typically 15–25 mmHg), NOT LV and AORTIC diastolic pressures at 46–48 mmHg.',
      '3': 'Mitral stenosis creates an LA > LV diastolic gradient, whereas acute severe AR drives LVEDP ABOVE LA pressure (premature mitral closure!).',
      '4': 'IABP diastolic augmentation dramatically worsens aortic regurgitation and is strictly contraindicated (Class III Harm).',
    },
    pathophysiology:
      'Because acute AR operates on the steep portion of a normal-sized LV diastolic pressure-volume curve, LVEDP surpasses LA pressure mid-diastole (closing the mitral valve early) and matches aortic diastolic pressure by end-diastole.',
    clinicalReasoningPathway:
      'Endocarditis + shock + LVEDP 46 ≈ Ao DBP 48 mmHg + premature MV closure -> Acute severe AR -> Urgent AVR surgery (NEVER place an IABP; use gentle nitroprusside/dobutamine + higher HR to shorten diastole as bridge!).',
    managementImplications:
      'Also remember for invasive mitral stenosis: when using PAWP instead of direct transseptal LA pressure to measure the transmitral gradient, PAWP exhibits a ~50–80 ms transmission phase delay that artificially OVERESTIMATES the mean gradient unless shifted leftward to align the v-wave peak with the LV descending pressure curve!',
    clinicalPearl:
      'Acute severe AR = LVEDP matches Ao diastolic pressure (46 ≈ 48 mmHg) + Premature MV closure + IABP strictly CONTRAINDICATED + Tachycardia is compensatory (do NOT aggressively beta-block!).',
    examinationTrap:
      'Ordering an IABP or beta-blocker in cardiogenic shock due to acute severe aortic regurgitation.',
    guidelineReferenceIds: ['esc-eacts-2025-vhd', 'aha-2017-cardiogenic-shock-statement'],
  }),

  buildHaemoExpansionQuestion({
    num: 12,
    haemodynamicsCurriculumCategory: 'Intracardiac shunts and oximetry',
    category: 'Adult Congenital Heart Disease',
    subcategory: 'Oximetry Run & Step-Up Thresholds',
    difficulty: 'Foundation',
    questionType: 'Shunt localisation & Qp/Qs calculation',
    diagnosticTitle: 'Flamm Formula for Mixed Venous Saturation, Significant Oximetric Step-Up Thresholds, and Qp/Qs Calculation',
    clinicalVignette:
      'During diagnostic RHC oximetry run in a 46-year-old woman with unexplained RV enlargement (breathing room air, SaO₂ = 97%, assumed pulmonary venous SpvO₂ = 97%), measured saturations are: SVC = 68%, IVC = 76%, mid-RA = 83%, RV = 83%, and main PA = 83%. Using the Flamm mixed venous formula (MvO₂ = [3 × SVC + IVC] / 4), what are the mixed venous saturation, shunt location, and calculated Qp/Qs ratio?',
    options: [
      'Mixed venous O₂ = 70%; significant ≥7% step-up at the right atrium (70% -> 83% = +13%) indicating an atrial septal defect (or PAPVR); Qp/Qs = (97 − 70) / (97 − 83) = 27 / 14 ≈ 1.93:1 (haemodynamically significant, ≥1.5:1)',
      'Mixed venous O₂ = 72%; step-up at the RV indicating a VSD; Qp/Qs = 1.2:1',
      'Mixed venous O₂ = 70%; Qp/Qs = (97 − 83) / (97 − 70) = 0.52:1 (right-to-left shunt)',
      'A +13% saturation jump from SVC/MvO₂ to RA is normal physiological mixing from renal venous blood',
      'Mixed venous O₂ = 83%; no intracardiac shunt exists',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Step 1 — **Flamm formula** for mixed venous saturation (when an atrial-level shunt contaminates RA/PA blood): MvO₂ = (3 × SVC + 1 × IVC) / 4 = (3 × 68 + 76) / 4 = 280 / 4 = **70%**. Step 2 — **Significant step-up thresholds**: ≥7% from SVC/MvO₂ to RA (atrial level: ASD, PAPVR, coronary sinus unroofing), ≥5% from RA to RV (ventricular level: VSD), ≥5% from RV to PA (great-vessel level: PDA, AP window). Here 70% -> 83% (+13% step-up at RA) localises an atrial-level left-to-right shunt! Step 3 — **Qp/Qs = (SaO₂ − MvO₂) / (SpvO₂ − SpaO₂)** = (97 − 70) / (97 − 83) = 27 / 14 = **1.93:1** (≥1.5:1 with RV volume overload = indication for closure provided PVR permits!).',
    incorrectOptionExplanations: {
      '0': 'Correct — Flamm MvO₂ = 70%, +13% step-up at RA = ASD/PAPVR, and Qp/Qs = 27/14 = 1.93:1 (significant L-to-R shunt).',
      '1': 'Flamm weights SVC × 3 and IVC × 1 (not 1:1 average of 72%), and the step-up happens at the RA (83% already in RA, flat across RV/PA).',
      '2': 'Inverts the Qp/Qs formula — systemic arteriovenous difference (SaO₂ − MvO₂) belongs in the NUMERATOR and pulmonary (SpvO₂ − SpaO₂) in the DENOMINATOR!',
      '3': 'While IVC saturation is normally higher than SVC (renal venous blood), the Flamm formula accounts for IVC contribution and a ≥7% jump above Flamm MvO₂ is definitely pathological.',
      '4': 'PA saturation of 83% is markedly elevated above normal (~70–75%), proving a large left-to-right shunt.',
    },
    pathophysiology:
      'Oxygenated left atrial blood (~97% saturated) shunts across an ASD into the RA, elevating RA, RV, and PA saturations identically above mixed venous baseline (70%) and doubling pulmonary blood flow (Qp ≈ 1.93 × Qs).',
    clinicalReasoningPathway:
      'Flamm MvO₂ = (3×68 + 76)/4 = 70% -> Jump +13% at RA (≥7% threshold -> ASD/PAPVR) -> Qp/Qs = (97−70)/(97−83) = 27/14 = 1.93:1.',
    managementImplications:
      'Before closing an ASD with Qp/Qs ≥1.5:1, ALWAYS verify PVR (ESC 2020 ACHD: safe to close if PVR <3 WU; borderline 3–5 WU consider with caution; NEVER close if PVR ≥5 WU despite targeted PAH therapy or Eisenmenger physiology!) and confirm PAWP does not spike during balloon test occlusion in older stiff-LV patients!',
    clinicalPearl:
      'Step-up rules: ≥7% at RA (ASD/PAPVR), ≥5% at RV (VSD), ≥5% at PA (PDA). Flamm MvO₂ = (3×SVC + IVC)/4. Qp/Qs = (SaO₂ − MvO₂)/(SpvO₂ − SpaO₂)!',
    examinationTrap:
      'Inverting numerator and denominator of Qp/Qs (getting 0.52 instead of 1.93) or averaging SVC and IVC equally instead of weighting SVC 3:1.',
    guidelineReferenceIds: ['esc-2020-achd', 'aha-acc-2018-achd'],
  }),

  buildHaemoExpansionQuestion({
    num: 13,
    haemodynamicsCurriculumCategory: 'Intracardiac shunts and oximetry',
    category: 'Adult Congenital Heart Disease',
    subcategory: 'Operability & Eisenmenger Closure Contraindications',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Shunt closure haemodynamic safety gates (ESC 2020 ACHD)',
    diagnosticTitle: 'PVR Cut-Offs Contraindicating ASD Closure in Pulmonary Arterial Hypertension (ESC 2020 ACHD)',
    clinicalVignette:
      'A 52-year-old woman with a large secundum ASD (28 mm) and progressive exertional cyanosis (resting SpO₂ 87%, dropping to 78% on minimal walking) undergoes RHC: mPAP 58 mmHg, PAWP 9 mmHg, Qp/Qs 0.92:1 (net right-to-left shunting), and PVR = 9.4 Wood units. After 6 months of dual PAH-targeted therapy, repeat RHC shows PVR remains 7.6 Wood units with persistent right-to-left shunting. According to ESC 2020 ACHD and ESC/ERS 2022 PH guidelines, what is the recommendation regarding ASD closure?',
    options: [
      'ASD closure is STRICTLY CONTRAINDICATED (Class III Harm) because PVR remains ≥5 Wood units and Eisenmenger/right-to-left shunting is present — closing the atrial "pop-off" decompressing valve precipitates fatal acute right ventricular failure and low cardiac output',
      'Proceed immediately to percutaneous Amplatzer ASD device closure to eliminate cyanosis',
      'Perform surgical patch closure of the ASD with concomitant mechanical tricuspid valve replacement',
      'ASD closure is Class I recommended whenever PVR is <12 Wood units',
      'Repeat balloon test occlusion and close the ASD permanently even if systemic BP drops by 35 mmHg',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Per ESC 2020 ACHD and ESC/ERS 2022 PH guidelines, ASD closure thresholds are crystal clear: (1) PVR <3 WU with RV volume overload -> Close (Class I); (2) PVR 3–5 WU with significant net L-to-R shunt (Qp/Qs >1.5) -> Consider closure (Class IIa); (3) PVR ≥5 WU -> Initiate PAH therapy and re-evaluate; if PVR drops <5 WU with Qp/Qs >1.5, fenestrated closure may be considered (Class IIb); (4) **PVR persistently ≥5 WU (or Eisenmenger physiology / exercise desaturation / net R-to-L shunt)** -> **Closure is STRICTLY CONTRAINDICATED (Class III Harm)!** The ASD functions as an essential safety "pop-off" decompressing valve preserving LV preload and cardiac output against fixed high pulmonary resistance.',
    incorrectOptionExplanations: {
      '0': 'Correct — persistent PVR ≥5 WU and Eisenmenger R-to-L shunting = Class III Harm contraindication to ASD closure.',
      '1': 'Closing an Eisenmenger ASD triggers acute catastrophic RV failure and death.',
      '2': 'Surgical closure carries even higher immediate perioperative mortality than device closure in Eisenmenger syndrome.',
      '3': 'The absolute contraindication threshold for ASD closure is persistent PVR ≥5 WU (NOT 12 WU).',
      '4': 'A 35 mmHg systemic BP drop during balloon occlusion proves dependence on right-to-left decompression and forbids closure.',
    },
    pathophysiology:
      'When severe irreversible pulmonary vascular obliteration fixes PVR ≥5–9 WU, right-to-left atrial shunting maintains left ventricular filling and systemic cardiac output at the price of mild cyanosis; obliterating the defect traps the RV against an insurmountable wall.',
    clinicalReasoningPathway:
      'ASD + resting/exercise desaturation + PVR persistently ≥5 WU (7.6 WU) -> Eisenmenger physiology -> Class III Harm to close -> Manage medically with PAH-targeted therapies (ERA/PDE5i) at an expert ACHD-PH centre!',
    managementImplications:
      'Remember also the opposite ASD closure pitfall in ELDERLY patients with HFpEF/diastolic dysfunction: always perform transient balloon test occlusion of the ASD and check LA/PAWP — if LA pressure spikes >20–25 mmHg (or rises >10 mmHg), pre-condition with diuretics/HF therapy or use a fenestrated device to avoid flash pulmonary oedema!',
    clinicalPearl:
      'ESC 2020 ACHD ASD PVR Ladder: <3 WU = Close (Class I) | 3–5 WU + Qp/Qs >1.5 = Consider (IIa) | ≥5 WU persistent or Eisenmenger = NEVER CLOSE (Class III Harm)!',
    examinationTrap:
      'Attempting to "fix cyanosis" in Eisenmenger syndrome by closing the atrial septal defect.',
    guidelineReferenceIds: ['esc-2020-achd', 'esc-ers-2022-ph', 'aha-acc-2018-achd'],
  }),

  buildHaemoExpansionQuestion({
    num: 14,
    haemodynamicsCurriculumCategory: 'Constrictive pericarditis, restriction and tamponade',
    category: 'Pericardial Disease',
    subcategory: 'Ventricular Interdependence & Systolic Area Index',
    difficulty: 'Advanced',
    questionType: 'Constriction vs restriction gold-standard catheterisation',
    diagnosticTitle: 'Discordant Inspiratory RV/LV Systolic Pressure Curves and Systolic Area Index (>1.1) in Constrictive Pericarditis',
    clinicalVignette:
      'A 62-year-old man with prior mediastinal radiotherapy undergoes simultaneous high-fidelity RV and LV catheterisation to distinguish constrictive pericarditis from restrictive cardiomyopathy. Both ventricles show an early diastolic "dip-and-plateau" (square-root) sign and equalised diastolic pressures (RVEDP 21 mmHg, LVEDP 22 mmHg). Which SINGLE invasive finding has the highest sensitivity and specificity (~97% / 100%, Talreja et al.) for definitively proving constrictive pericarditis over restrictive cardiomyopathy?',
    options: [
      'Dynamic respiratory DISCORDANCE between RV and LV peak systolic pressures (during inspiration, RV systolic pressure RISES while LV systolic pressure FALLS) with a Systolic Area Index (ratio of RV/LV systolic area in inspiration vs expiration) >1.1',
      'Presence of a "dip-and-plateau" square-root sign on the RV pressure curve alone',
      'Concordant inspiratory decline of BOTH RV and LV peak systolic pressures together',
      'RVEDP / RVSP ratio >0.33 alone with PASP 68 mmHg',
      'Absence of Kussmaul’s sign on right atrial pressure tracing',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Traditional static criteria (dip-and-plateau square-root sign, LVEDP − RVEDP ≤5 mmHg, RVEDP/RVSP >1/3) overlap substantially between constrictive pericarditis and restrictive cardiomyopathy (~50–70% specificity). The **definitive gold-standard invasive differentiator** (Hurrell / Talreja et al., JACC; ESC 2025 Myopericardial Guidelines) is **dynamic respiratory ventricular interdependence**: inside a rigid non-compliant pericardial shell, inspiratory fall in intrathoracic pressure fails to transmit to the LV (shrinking the pulmonary-vein-to-LA gradient and underfilling the LV), shifting the septum leftward so RV volume/pressure **INCREASES** while LV volume/pressure **DECREASES** (respiratory **DISCORDANCE**; Systolic Area Index **>1.1**, 97% sensitivity / 100% specificity!). In restrictive cardiomyopathy, both RV and LV systolic pressures fall **CONCORDANTLY** during inspiration!',
    incorrectOptionExplanations: {
      '0': 'Correct — inspiratory RV/LV systolic DISCORDANCE and Systolic Area Index >1.1 (Talreja) are the definitive 97%/100% gold-standard invasive hallmarks of constrictive pericarditis.',
      '1': 'The dip-and-plateau (square-root) sign occurs in BOTH constrictive pericarditis AND restrictive cardiomyopathy (and severe RV failure), so it cannot separate them reliably.',
      '2': 'Respiratory CONCORDANCE (RV and LV peak systolic pressures moving in the SAME direction during inspiration) indicates restrictive cardiomyopathy (or normal physiology), NOT constriction!',
      '3': 'Marked pulmonary hypertension (PASP >55–68 mmHg) actually favours RESTRICTIVE cardiomyopathy over pure constrictive pericarditis (where PASP is typically <50–55 mmHg).',
      '4': 'Kussmaul’s sign (failure of RAP to fall or paradoxical rise on inspiration) is classically PRESENT in constriction (though also seen in severe RCM/RVMI).',
    },
    pathophysiology:
      'Two synergistic mechanisms produce constriction discordance: (1) dissociation of intrathoracic and intracardiac pressures (reducing LV filling during inspiration), and (2) fixed total intrapericardial volume forcing direct biventricular septal interdependence.',
    clinicalReasoningPathway:
      'Simultaneous RV + LV cath (on 50 mm/s or 25 mm/s sweep with respirometer) -> Inspiration: RV goes UP, LV goes DOWN (DISCORDANCE, SAI >1.1) = Constriction! Both go DOWN together (CONCORDANCE, SAI ≤1.1) = Restriction!',
    managementImplications:
      'Always record simultaneous RV + LV pressures at slow sweep speed (25 mm/s) across several deep respiratory cycles—and remember that hypovolaemic "occult constriction" may require a 500–1,000 mL saline bolus to unmask ventricular interdependence!',
    clinicalPearl:
      'Constriction vs Restriction cath gold standard: Constriction = DISCORDANCE (RV ↑, LV ↓ on inspiration, SAI >1.1); Restriction = CONCORDANCE (both ↓ on inspiration, PASP often >55 mmHg, LVEDP > RVEDP by >5 mmHg)!',
    examinationTrap:
      'Diagnosing constrictive pericarditis solely from a dip-and-plateau square-root sign without recording simultaneous respiratory RV/LV pressure discordance.',
    guidelineReferenceIds: ['esc-2025-myo-peri'],
  }),

  buildHaemoExpansionQuestion({
    num: 15,
    haemodynamicsCurriculumCategory: 'Constrictive pericarditis, restriction and tamponade',
    category: 'Pericardial Disease',
    subcategory: 'Effusive-Constrictive Pericarditis Haemodynamics',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Post-pericardiocentesis haemodynamic diagnosis',
    diagnosticTitle: 'Haemodynamic Definition of Effusive-Constrictive Pericarditis After Pericardiocentesis',
    clinicalVignette:
      'A 55-year-old man with tuberculous pericardial effusion presents in cardiac tamponade (intrapericardial pressure 18 mmHg, mean RA pressure 19 mmHg with dominant x descent and absent y descent). Under simultaneous pericardial and right atrial pressure monitoring, 850 mL of pericardial fluid is aspirated, dropping intrapericardial pressure to 0 mmHg. However, his mean RA pressure remains elevated at 15 mmHg (falling by <50%) and its morphology abruptly transforms to a prominent steep y descent ("W" pattern) with inspiratory Kussmaul’s sign. What is the diagnosis?',
    options: [
      'Effusive-constrictive pericarditis — failure of mean RA pressure to fall by ≥50% OR to <10 mmHg once intrapericardial pressure is reduced to ~0 mmHg, revealing underlying visceral pericardial constriction',
      'Incomplete pericardiocentesis with persistent pure tamponade',
      'Acute catheter-induced right ventricular perforation',
      'Normal post-pericardiocentesis haemodynamic recovery',
      'Isolated severe pulmonary arterial hypertension',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'By classic Sagristà-Sauleda / Hancock / ESC 2025 haemodynamic criteria, **effusive-constrictive pericarditis** is definitively diagnosed when successful pericardiocentesis reduces intrapericardial pressure to normal (~0 mmHg), YET mean right atrial pressure **fails to decline by ≥50% OR fails to fall below 10 mmHg**, accompanied by an abrupt waveform switch from tamponade (dominant x, absent y) to constriction (prominent steep x and deep y descent + Kussmaul’s sign)—unmasking a rigid, inflamed/fibrotic VISCERAL (epicardial) pericardial layer!',
    incorrectOptionExplanations: {
      '0': 'Correct — intrapericardial pressure normalised to 0 mmHg while RAP failed to fall ≥50% or <10 mmHg and switched from lost-y (tamponade) to steep-y (constriction) = effusive-constrictive pericarditis!',
      '1': 'Intrapericardial pressure dropped completely to 0 mmHg, ruling out residual tamponade fluid compression.',
      '2': 'RV perforation would cause immediate re-accumulation of blood and rapid return of high intrapericardial pressure (not 0 mmHg).',
      '3': 'In pure uncomplicated tamponade, RA pressure normalises promptly (<10 mmHg / ≥50% drop) the instant intrapericardial pressure falls to 0 mmHg.',
      '4': 'Sudden conversion from absent y descent to deep y descent right after fluid removal reflects visceral pericardial constriction, not isolated PAH.',
    },
    pathophysiology:
      'Both tense pericardial fluid AND a thickened visceral epicardial peel simultaneously compress the heart; draining the fluid removes tamponade and immediately unmasks visceral constriction.',
    clinicalReasoningPathway:
      'Drain tamponade -> Intrapericardial pressure hits 0 mmHg -> Does RAP drop ≥50% AND <10 mmHg? NO (stays 15 mmHg + deep y descent appears!) -> Effusive-constrictive pericarditis -> Treat inflammation/TB medically first (visceral pericardiectomy only if chronic refractory!).',
    managementImplications:
      'Many idiopathic/post-inflammatory effusive-constrictive cases are transient and resolve with targeted anti-inflammatory therapy (NSAID + colchicine ± steroids / anti-TB drugs if tuberculous); if surgical pericardiectomy is eventually required, VISCERAL (epicardial) stripping—not just parietal removal—is essential.',
    clinicalPearl:
      'Effusive-constrictive pericarditis criterion: Pericardial pressure drops to 0 mmHg after drainage, YET RAP stays ≥10 mmHg (or <50% drop) AND deep y descent suddenly appears!',
    examinationTrap:
      'Assuming persistent elevated JVP/RAP after complete pericardiocentesis means residual fluid remains when intrapericardial pressure is already 0 mmHg.',
    guidelineReferenceIds: ['esc-2025-myo-peri'],
  }),

  buildHaemoExpansionQuestion({
    num: 16,
    haemodynamicsCurriculumCategory: 'Cardiogenic shock and mechanical circulatory support',
    category: 'Cardiogenic Shock & MCS',
    subcategory: 'SCAI Shock Staging Classification (A–E)',
    difficulty: 'Foundation',
    questionType: 'Standardised cardiogenic shock staging (SCAI 2022)',
    diagnosticTitle: 'Differentiating SCAI Shock Stages B, C, D, and E (2022 SCAI Expert Consensus Update)',
    clinicalVignette:
      'A 66-year-old woman admitted with acute anterior STEMI has a blood pressure of 86/54 mmHg (MAP 64 mmHg), heart rate 108 bpm, warm extremities, clear mentation, urine output 45 mL/h, and normal serial arterial lactate (1.1 mmol/L) without vasopressors or inotropes. Two hours later, her extremities turn cold and mottled, urine output drops to 10 mL/h, lactate rises to 3.6 mmol/L, cardiac index falls to 1.7 L/min/m², and norepinephrine + dobutamine are initiated. Which SCAI Shock Stage transition just occurred?',
    options: [
      'Stage B ("Beginning" shock — hypotension/tachycardia WITHOUT biochemical or clinical hypoperfusion) -> Stage C ("Classic" cardiogenic shock — hypoperfusion requiring initial pharmacological/MCS intervention beyond volume resuscitation)',
      'Stage A ("At risk") -> Stage E ("Extremis")',
      'Stage C ("Classic") -> Stage D ("Deteriorating")',
      'Stage B -> Stage A',
      'Stage D -> Stage E',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Under the 2022 SCAI Shock Classification Update: **Stage A (At Risk)** = normotensive, normal perfusion (e.g., large AMI/ADHF); **Stage B (Beginning)** = hypotension OR tachycardia WITHOUT hypoperfusion (normal lactate <2 mmol/L, warm, intact UOP); **Stage C (Classic)** = overt hypoperfusion (lactate ≥2 mmol/L, cold/oliguria/AMS, CI <2.2) requiring initial inotrope/vasopressor/MCS intervention beyond volume; **Stage D (Deteriorating/Doom)** = failing to respond to initial Stage C interventions and requiring escalating pressors/MCS over time; **Stage E (Extremis)** = circulatory collapse, refractory cardiac arrest/ongoing CPR, pH ≤7.2 / lactate ≥8–10 mmol/L, or multiple high-dose pressors + ECMO (with modifier **A** appended for cardiac arrest with suspected anoxic risk).',
    incorrectOptionExplanations: {
      '0': 'Correct — initially hypotension/tachycardia with lactate 1.1 & preserved perfusion = Stage B; onset of cold/oliguria/lactate 3.6/CI 1.7 requiring initial pressor+inotrope = Stage C.',
      '1': 'Stage A has normal BP and HR (she was already hypotensive/tachycardic = Stage B), and Stage E denotes refractory collapse/CPR/severe acidaemia.',
      '2': 'Stage D requires FAILURE to stabilise after initial Stage C interventions with escalating doses/devices over time.',
      '3': 'Her haemodynamics worsened rather than improving to Stage A.',
      '4': 'She was initially Stage B (no hypoperfusion) and progressed to Stage C (classic hypoperfusion), not D -> E.',
    },
    pathophysiology:
      'The defining clinical watershed between SCAI Stage B and Stage C is tissue HYPOPERFUSION (lactate ≥2 mmol/L, oliguria, cold mottled skin, metabolic acidosis, CI <2.2 L/min/m²)—which sharply multiplies mortality.',
    clinicalReasoningPathway:
      'SCAI Ladder: A (At risk, stable) -> B (BP↓ or HR↑, NO hypoperfusion) -> C (Hypoperfusion! Needs initial Rx) -> D (Failing initial Rx / escalating) -> E (Extremis / refractory arrest / pH ≤7.2).',
    managementImplications:
      'Rapid recognition of Stage B->C transition triggers early Shock Team activation, complete RHC haemodynamic profiling (LV vs RV vs biventricular shock), and timely culprit revascularisation before irreversible Stage D/E multiorgan failure sets in.',
    clinicalPearl:
      'SCAI B vs C divider = HYPOPERFUSION (lactate ≥2 mmol/L, cold skin, oliguria)! SCAI C vs D divider = FAILURE to stabilise / escalating therapy!',
    examinationTrap:
      'Diagnosing SCAI Stage C solely from isolated hypotension (BP 86/54) when lactate is 1.1 mmol/L and perfusion is completely normal (that is Stage B!).',
    guidelineReferenceIds: ['scai-2022-shock-classification', 'aha-2017-cardiogenic-shock-statement'],
  }),

  buildHaemoExpansionQuestion({
    num: 17,
    haemodynamicsCurriculumCategory: 'Cardiogenic shock and mechanical circulatory support',
    category: 'Cardiogenic Shock & MCS',
    subcategory: 'Pressure-Volume (PV) Loop Effects of MCS Devices',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Ventricular energetics & MCS haemodynamics (ISHLT 2023)',
    diagnosticTitle: 'Contrasting LV Pressure-Volume Loop Effects of VA-ECMO vs Transvalvular Microaxial Pump (Impella)',
    clinicalVignette:
      'A 58-year-old man in SCAI Stage D cardiogenic shock (LVEF 15%) is placed on peripheral veno-arterial ECMO (VA-ECMO) via femoral cannulation. Two hours later, arterial pulse pressure narrows to 4 mmHg ("non-pulsatile flatline"), PAWP climbs from 22 to 34 mmHg, pulmonary oedema worsens rapidly, and echocardiography reveals a closed aortic valve with swirling LV blood stasis ("smoke"). Why did VA-ECMO worsen LV distension and pulmonary oedema, and how does adding an LV vent (e.g., Impella — "ECPELLA") transform the LV pressure-volume (PV) loop?',
    options: [
      'Retrograde femoral VA-ECMO flow markedly INCREASES LV afterload (shifting the PV loop upward/rightward, raising LVEDP, wall stress, and myocardial O₂ demand, preventing aortic valve opening), whereas an Impella directly aspirates blood from the LV into the aorta—shifting the PV loop DOWNWARD and LEFTWARD, slashing LVEDP/PAWP, abolishing isovolumic contraction, and lowering pressure-volume area (myocardial O₂ demand)',
      'VA-ECMO directly unloads the left ventricle and lowers PAWP by 20 mmHg on its own',
      'Impella markedly increases LV end-diastolic pressure and prevents aortic valve unloading',
      'Increasing VA-ECMO flow from 3.5 L/min to 6.0 L/min lowers LV afterload and opens the aortic valve',
      'VA-ECMO shifts the PV loop leftward into a triangular low-pressure shape with zero wall stress',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Peripheral VA-ECMO provides robust systemic oxygenation and end-organ perfusion, BUT retrograde high-pressure femoral arterial outflow markedly **INCREASES LV afterload**—shifting the LV pressure-volume loop **UPWARD and RIGHTWARD** (elevated LVEDV, sky-high LVEDP/PAWP, increased myocardial O₂ demand, closed aortic valve, pulmonary oedema, and risk of catastrophic LV/aortic-root thrombosis!). By contrast, a transvalvular microaxial pump (Impella) continuously drains blood directly from the LV cavity into the ascending aorta—converting the rectangular PV loop into a smaller **TRIANGULAR** loop shifted **DOWNWARD and LEFTWARD** (slashing LVEDP, PAWP, LV wall tension, and total pressure-volume area/MVO₂). Combining VA-ECMO with Impella ("ECPELLA/ECMELLA"), IABP, or atrial septostomy vents the distended LV!',
    incorrectOptionExplanations: {
      '0': 'Correct — VA-ECMO raises LV afterload (PV loop UP/RIGHT -> high PAWP & closed AV); Impella vents/unloads LV (PV loop DOWN/LEFT triangular -> low PAWP & low MVO₂).',
      '1': 'Peripheral VA-ECMO INCREASES LV afterload and frequently worsens PAWP/LV distension rather than unloading the LV.',
      '2': 'Impella directly unloads LVEDV and LVEDP (the exact opposite of raising LVEDP).',
      '3': 'Cranking VA-ECMO flow higher increases retrograde aortic pressure/afterload even further, clamping the aortic valve tighter shut!',
      '4': 'The triangular leftward/downward unloaded PV loop is the hallmark of continuous LV-to-Ao transvalvular unloading (Impella), NOT peripheral VA-ECMO.',
    },
    pathophysiology:
      'Without forward ejection across a closed aortic valve, persistent bronchial/Thebesian/mitral venous return progressively distends the failing LV on VA-ECMO until pulmonary oedema and LV thrombus occur ("Harlequin/North-South syndrome" is a separate upper-body hypoxia risk when native lungs fail!).',
    clinicalReasoningPathway:
      'Peripheral VA-ECMO + rising PAWP (34) + closed AV + flat pulse pressure (<10 mmHg) -> Severe LV distension from retrograde afterload -> Reduce ECMO flow if feasible, add mild inotrope, and insert LV vent (Impella / IABP / transseptal vent)!',
    managementImplications:
      'Monitor right radial arterial saturation (detecting North-South/Harlequin differential hypoxia), pulse pressure (target ≥10–15 mmHg / intermittent AV opening), and PAWP/echo daily on peripheral VA-ECMO.',
    clinicalPearl:
      'PV-Loop MCS Master Key: VA-ECMO = ↑ Afterload, PV loop UP/RIGHT (needs LV vent if PAWP ↑ / AV closed); Impella = Direct LV unload, PV loop DOWN/LEFT triangular (↓ PAWP, ↓ MVO₂); IABP = ↓ Afterload (systolic) + ↑ Coronary perfusion (diastolic), modest CO boost (~0.5 L/min)!',
    examinationTrap:
      'Turning UP peripheral VA-ECMO flow to treat worsening pulmonary oedema and LV distension (which actually raises LV afterload and worsens LV stasis!).',
    guidelineReferenceIds: ['ishlt-2023-mcs-guidelines', 'aha-2017-cardiogenic-shock-statement', 'scai-2022-shock-classification'],
  }),

  buildHaemoExpansionQuestion({
    num: 18,
    haemodynamicsCurriculumCategory: 'Cardiogenic shock and mechanical circulatory support',
    category: 'Cardiogenic Shock & MCS',
    subcategory: 'Differentiating LV, RV, Biventricular, and Mixed Vasodilatory Shock via RHC',
    difficulty: 'Advanced',
    questionType: 'RHC phenotyping of shock states',
    diagnosticTitle: 'Haemodynamic Phenotyping of Mixed Cardiogenic-Vasodilatory Shock vs Pure LV or RV Cardiogenic Shock',
    clinicalVignette:
      'A 69-year-old man 24 hours after cardiac arrest and anterior MI remains hypotensive (MAP 56 mmHg) despite fluid boluses. Complete RHC yields: RAP 16 mmHg, PAWP 26 mmHg, cardiac index 1.8 L/min/m² (CO 3.4 L/min), and calculated Systemic Vascular Resistance (SVR = 80 × [MAP − RAP] / CO) = 941 dyn·s·cm⁻⁵ (normal 800–1,200; classic pure cardiogenic shock >1,500–2,000). What haemodynamic shock phenotype is present and why is RHC essential here?',
    options: [
      'Mixed cardiogenic-vasodilatory shock (low CI 1.8 + high PAWP 26 with inappropriately LOW/normal SVR 941 due to post-arrest systemic inflammatory vasoplegia) — requires tailored vasopressor (norepinephrine) PLUS inotropy/decongestion rather than pure vasodilators or unchecked fluid boluses',
      'Pure hypovolaemic shock requiring 4 litres of rapid intravenous crystalloids',
      'Pure hyperdynamic septic shock with normal cardiac function (CI >4.0 L/min/m²)',
      'Isolated pure right ventricular infarction shock (PAWP <10 mmHg, RAP/PAWP >1.0)',
      'Classic cold-dry cardiogenic shock with extreme vasoconstriction (SVR >2,200 dyn·s·cm⁻⁵)',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In pure "classic" cardiogenic shock, reflex baroreceptor vasoconstriction drives SVR high (>1,500–2,000 dyn·s·cm⁻⁵). However, ~20–25% of AMI/post-arrest cardiogenic shock patients develop **mixed cardiogenic-vasodilatory shock** (inflammatory cytokine/iNOS vasoplegia or superimposed sepsis): cardiac index is critically low (1.8 L/min/m²) and left-sided filling pressure is severely elevated (PAWP 26 mmHg), YET SVR is inappropriately normal or low (941 dyn·s·cm⁻⁵)! Without RHC, bedside examination ("warm extremities") can falsely mislabel this as pure septic shock and trigger harmful massive fluid boluses into a PAWP of 26 mmHg.',
    incorrectOptionExplanations: {
      '0': 'Correct — CI 1.8 + PAWP 26 + inappropriately low/normal SVR 941 = mixed cardiogenic-vasodilatory shock.',
      '1': 'PAWP 26 mmHg and RAP 16 mmHg prove severe biventricular volume overload; giving 4 L crystalloids causes fatal pulmonary oedema.',
      '2': 'Pure hyperdynamic septic shock exhibits high cardiac index (>3.5–4.0 L/min/m²) and low/normal PAWP, NOT CI 1.8 and PAWP 26.',
      '3': 'Isolated RV shock has high RAP with LOW/normal PAWP (RAP/PAWP >0.86), whereas here PAWP (26) greatly exceeds RAP (16).',
      '4': 'SVR is 941 dyn·s·cm⁻⁵ (inappropriately low/normal for shock, not >2,200) and PAWP 26 is wet (not dry).',
    },
    pathophysiology:
      'Ischaemia-reperfusion injury after cardiac arrest or large MI releases IL-6/TNF-α and nitric oxide, blunting compensatory arteriolar vasoconstriction while failing myocardium elevates PAWP.',
    clinicalReasoningPathway:
      'CI 1.8 (↓) + PAWP 26 (↑↑) + SVR 941 (inappropriately low/normal for shock!) -> Mixed cardiogenic-vasodilatory shock -> Norepinephrine (preferred first-line vasopressor, SOAP II) + inotrope/MCS + diuresis (NO blind fluid boluses!).',
    managementImplications:
      'Remember SOAP II: norepinephrine is preferred over dopamine in cardiogenic shock (fewer arrhythmias and lower 28-day mortality in cardiogenic shock subgroup).',
    clinicalPearl:
      'SVR formula = 80 × (MAP − RAP) / CO (normal 800–1,200 dyn·s·cm⁻⁵). Low CI + High PAWP + Normal/Low SVR = Mixed cardiogenic-vasodilatory shock (post-arrest / SIRS / sepsis)!',
    examinationTrap:
      'Giving repeated 30 mL/kg sepsis fluid boluses to a "warm" post-arrest shock patient whose PAWP is already 26 mmHg.',
    guidelineReferenceIds: ['aha-2017-cardiogenic-shock-statement', 'scai-2022-shock-classification'],
  }),

  buildHaemoExpansionQuestion({
    num: 19,
    haemodynamicsCurriculumCategory: 'Exercise haemodynamics and HFpEF',
    category: 'Heart Failure & Exercise Haemodynamics',
    subcategory: 'Gold-Standard Invasive Exercise RHC Criteria for HFpEF',
    difficulty: 'Foundation',
    questionType: 'Exercise RHC diagnosis of HFpEF (HFA-ESC 2019)',
    diagnosticTitle: 'Invasive Rest vs Supine Exercise PAWP and PAWP/CO Slope Thresholds Diagnosing HFpEF',
    clinicalVignette:
      'A 67-year-old woman with obesity, hypertension, preserved LVEF (60%), normal natriuretic peptides (NT-proBNP 95 pg/mL), and unexplained exertional dyspnoea (intermediate HFA-PEFF score 3) undergoes invasive supine bicycle exercise right heart catheterisation. Resting haemodynamics are completely normal: PAWP = 10 mmHg, mPAP = 17 mmHg, CO = 4.8 L/min. At peak supine exercise (60 W, CO increases to 9.8 L/min), PAWP rockets to 29 mmHg and mPAP rises to 42 mmHg (ΔPAWP/ΔCO = [29 − 10] / [9.8 − 4.8] = 3.8 mmHg/L/min). What is the definitive diagnosis?',
    options: [
      'Definitive Heart Failure with Preserved Ejection Fraction (HFpEF) — meets BOTH gold-standard invasive exercise diagnostic criteria: peak exercise PAWP ≥25 mmHg AND ΔPAWP/ΔCO slope >2.0 mmHg/L/min (explaining why resting PAWP and NT-proBNP can be completely normal in early obese HFpEF!)',
      'Normal physiological exercise response because PAWP routinely reaches 30 mmHg in healthy 67-year-olds',
      'HFpEF is definitively ruled out because resting PAWP was 10 mmHg and NT-proBNP was 95 pg/mL',
      'Pure pre-capillary Exercise Pulmonary Hypertension (normal exercise PAWP with ΔmPAP/ΔCO >3.0 mmHg/L/min)',
      'High-output heart failure requiring evaluation for thyrotoxicosis',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Up to 30–40% of true HFpEF patients (especially obese patients, where adipose natriuretic peptide clearance and lower wall stress suppress NT-proBNP!) have completely NORMAL resting PAWP (<15 mmHg) and normal NT-proBNP. Per the **HFA–ESC 2019 HFpEF Consensus** and **ERS 2017 / ESC-ERS 2022** guidelines, supine exercise RHC is the definitive diagnostic gold standard: **Resting PAWP ≥15 mmHg** OR **Peak supine exercise PAWP ≥25 mmHg** (and/or flow-adjusted **ΔPAWP/ΔCO slope >2.0 mmHg/L/min**, which is even more robust across submaximal effort and age!) definitively establishes HFpEF!',
    incorrectOptionExplanations: {
      '0': 'Correct — peak supine exercise PAWP 29 mmHg (≥25) and ΔPAWP/ΔCO slope 3.8 (>2.0 mmHg/L/min) definitively establish HFpEF despite normal resting PAWP and low NT-proBNP in obesity.',
      '1': 'In healthy adults during supine exercise, PAWP typically stays <20–25 mmHg with ΔPAWP/ΔCO slope <2.0 mmHg/L/min.',
      '2': 'Normal resting PAWP and low/normal NT-proBNP are notoriously common in obese HFpEF and NEVER exclude HFpEF without exercise haemodynamics!',
      '3': 'Here the rise in mPAP (17 -> 42 mmHg, Δ25) is driven predominantly by the massive jump in left atrial/wedge pressure (10 -> 29 mmHg, Δ19), indicating post-capillary HFpEF (exercise TPG stayed low at 13 mmHg, ΔTPG/ΔCO = 1.2).',
      '4': 'Resting CO is completely normal (4.8 L/min), excluding high-output heart failure (>8 L/min).',
    },
    pathophysiology:
      'Impaired LV active relaxation, increased passive myocardial stiffness, and left atrial myopathy cause dramatic LA/pulmonary venous pressure spikes during exercise venous return, producing exertional dyspnoea and secondary post-capillary PH.',
    clinicalReasoningPathway:
      'Intermediate HFA-PEFF / obese dyspnoea + normal rest PAWP (10) & NT-proBNP (95) -> Supine exercise RHC -> Peak PAWP 29 (≥25) & ΔPAWP/ΔCO 3.8 (>2.0) -> Definitive HFpEF!',
    managementImplications:
      'Confirmed HFpEF warrants evidence-based therapy: SGLT2 inhibitor (Class I — EMPEROR-Preserved / DELIVER), diuretics for congestion, GLP-1/GIP agonist (STEP-HFpEF / SUMMIT) in obesity, non-steroidal MRA (finerenone — FINEARTS-HF), and blood pressure/AF optimisation.',
    clinicalPearl:
      'Invasive HFpEF Gold Standard: Rest PAWP ≥15 mmHg OR Supine Exercise PAWP ≥25 mmHg OR ΔPAWP/ΔCO slope >2.0 mmHg/L/min! Remember obesity suppresses NT-proBNP!',
    examinationTrap:
      'Ruling out HFpEF in an obese patient solely because resting NT-proBNP is 95 pg/mL and resting PAWP is 10 mmHg.',
    guidelineReferenceIds: ['hfa-esc-2019-hfpef-consensus', 'ers-2017-exercise-haemodynamics', 'esc-ers-2022-ph'],
  }),

  buildHaemoExpansionQuestion({
    num: 20,
    haemodynamicsCurriculumCategory: 'Exercise haemodynamics and HFpEF',
    category: 'Heart Failure & Exercise Haemodynamics',
    subcategory: 'Exercise Pulmonary Hypertension & Pre- vs Post-Capillary Slopes',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Flow-adjusted exercise slope interpretation (ESC/ERS 2022 & WSPH 2024)',
    diagnosticTitle: 'Using ΔmPAP/ΔCO (>3.0) and ΔPAWP/ΔCO (>2.0) Slopes to Distinguish Pre-Capillary Exercise PH from HFpEF',
    clinicalVignette:
      'A 54-year-old woman with limited cutaneous systemic sclerosis and normal resting haemodynamics (mPAP 18 mmHg, PAWP 8 mmHg, CO 5.0 L/min) undergoes supine exercise RHC for unexplained exertional dyspnoea. At peak exercise (CO increases from 5.0 to 10.0 L/min, ΔCO = 5.0 L/min), her mPAP rises to 39 mmHg while her PAWP rises modestly to 15 mmHg. Calculate her ΔmPAP/ΔCO and ΔPAWP/ΔCO slopes and classify her exercise haemodynamics per ESC/ERS 2022 & WSPH 2024 guidelines.',
    options: [
      'ΔmPAP/ΔCO = (39 − 18) / 5.0 = 4.2 mmHg/L/min (>3.0 -> Exercise PH PRESENT!) and ΔPAWP/ΔCO = (15 − 8) / 5.0 = 1.4 mmHg/L/min (≤2.0 -> rules out post-capillary HFpEF) — indicates early PRE-CAPILLARY exercise pulmonary vascular disease',
      'ΔmPAP/ΔCO = 4.2 mmHg/L/min and ΔPAWP/ΔCO = 1.4 mmHg/L/min — indicates pure post-capillary HFpEF',
      'Normal exercise response because resting mPAP was 18 mmHg (≤20 mmHg)',
      'Exercise PH requires a single absolute peak mPAP >50 mmHg regardless of cardiac output',
      'ΔPAWP/ΔCO = 4.2 mmHg/L/min indicating severe occult mitral stenosis',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Because absolute peak exercise mPAP depends heavily on cardiac output (a fit endurance athlete doubling CO to 20 L/min can reach mPAP 35 mmHg normally!), the 2022 ESC/ERS PH Guidelines and 7th WSPH (2024) officially defined **Exercise Pulmonary Hypertension** strictly by the **flow-adjusted multipoint slope**: **ΔmPAP/ΔCO >3.0 mmHg/L/min** between rest and exercise! Pairing it with the **ΔPAWP/ΔCO slope** separates the cause cleanly: **ΔPAWP/ΔCO >2.0 mmHg/L/min** identifies post-capillary left heart disease (HFpEF), whereas **ΔmPAP/ΔCO >3.0 WITH ΔPAWP/ΔCO ≤2.0** (here 4.2 and 1.4, giving a steep ΔTPG/ΔCO = 2.8 mmHg/L/min!) identifies early **pre-capillary pulmonary vascular disease** (such as early SSc-PAH or chronic thromboembolic pulmonary disease [CTEPD])!',
    incorrectOptionExplanations: {
      '0': 'Correct — ΔmPAP/ΔCO = 21/5 = 4.2 (>3.0 = Exercise PH) with ΔPAWP/ΔCO = 7/5 = 1.4 (≤2.0 = normal left-heart filling) -> early pre-capillary pulmonary vascular disease!',
      '1': 'Post-capillary HFpEF requires ΔPAWP/ΔCO >2.0 mmHg/L/min (and/or exercise PAWP ≥25 mmHg), whereas here ΔPAWP/ΔCO is 1.4 and peak PAWP is only 15 mmHg.',
      '2': 'Exercise PH specifically diagnoses impaired pulmonary vascular reserve in symptomatic high-risk patients (e.g., SSc) BEFORE resting mPAP exceeds 20 mmHg.',
      '3': 'Fixed absolute mPAP cut-offs (such as >30 or >50 mmHg) were retired because high-output athletes cross 30 mmHg normally while deconditioned patients stop early; the flow-adjusted slope (>3.0 mmHg/L/min) solves this!',
      '4': 'ΔPAWP/ΔCO is (15 − 8) / (10 − 5) = 1.4 mmHg/L/min, NOT 4.2.',
    },
    pathophysiology:
      'Normally, pulmonary capillary recruitment and distension accommodate rising exercise cardiac output with minimal pressure gain (ΔmPAP/ΔCO ~1–2 mmHg/L/min); loss of >50% of cross-sectional vascular compliance steepens the slope >3.0 mmHg/L/min.',
    clinicalReasoningPathway:
      'ΔmPAP/ΔCO = (39−18)/(10−5) = 4.2 (>3.0 -> Exercise PH!) | ΔPAWP/ΔCO = (15−8)/(10−5) = 1.4 (≤2.0 -> NOT HFpEF!) -> Pre-capillary exercise PH (early SSc pulmonary vasculopathy or CTEPD).',
    managementImplications:
      'In a systemic sclerosis patient with pre-capillary exercise PH, exclude CTEPD (V/Q scan) and interstitial lung disease (HRCT/DLCO), and establish close serial expert PH centre follow-up (high risk of progressing to resting PAH).',
    clinicalPearl:
      'Exercise RHC Slopes (ESC/ERS 2022 & WSPH 2024): ΔmPAP/ΔCO >3.0 mmHg/L/min = Exercise PH | ΔPAWP/ΔCO >2.0 mmHg/L/min = Post-capillary (HFpEF) | ΔmPAP/ΔCO >3.0 + ΔPAWP/ΔCO ≤2.0 = Pre-capillary vascular disease!',
    examinationTrap:
      'Using an outdated absolute peak exercise mPAP >30 mmHg cut-off without normalising for ΔCO (cardiac output).',
    guidelineReferenceIds: ['esc-ers-2022-ph', 'wsph-2024-ph-definition-classification', 'ers-2017-exercise-haemodynamics'],
  }),
];
