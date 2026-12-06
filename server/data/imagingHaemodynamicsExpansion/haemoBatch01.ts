/**
 * Phase 7D — Invasive Haemodynamics Expansion Batch 01 (Items 1–10 of 20)
 * Exact Blueprint Gaps:
 * - Pressure waveforms and catheterisation fundamentals: +3 of 3 (items 1–3)
 * - Right heart catheterisation and cardiac output:      +3 of 3 (items 4–6)
 * - Pulmonary hypertension:                              +3 of 3 (items 7–9)
 * - Valvular haemodynamics:                              +1 of 2 (item 10)
 */

import type { HaemodynamicPilotQuestion } from '../../../src/types/haemodynamics.ts';
import { buildHaemoExpansionQuestion } from './helpers.ts';

export const HAEMO_EXPANSION_BATCH_01: HaemodynamicPilotQuestion[] = [
  buildHaemoExpansionQuestion({
    num: 1,
    haemodynamicsCurriculumCategory: 'Pressure waveforms and catheterisation fundamentals',
    category: 'Invasive Haemodynamics',
    subcategory: 'Transducer Zeroing & Phlebostatic Axis',
    difficulty: 'Foundation',
    questionType: 'Catheterisation pressure physics',
    diagnosticTitle: 'Hydrostatic Error from Incorrect Transducer Levelling Relative to the Phlebostatic Axis',
    clinicalVignette:
      'During right heart catheterisation in a supine patient, the pressure transducer is inadvertently mounted 13.6 cm BELOW the phlebostatic axis (mid-thoracic level of the left atrium). The monitor displays a mean pulmonary artery wedge pressure (PAWP) of 22 mmHg and mean right atrial pressure of 16 mmHg. What is the true PAWP once this 13.6 cm hydrostatic error is corrected?',
    options: [
      '12 mmHg (every 1.36 cm below the phlebostatic axis adds +1 mmHg of false hydrostatic pressure; 13.6 cm below falsely adds +10 mmHg)',
      '32 mmHg (transducer below the heart falsely subtracts 10 mmHg)',
      '22 mmHg (transducer vertical height does not affect fluid-filled pressure lines)',
      '18 mmHg (13.6 cm corresponds to +4 mmHg)',
      '8 mmHg (13.6 cm corresponds to +14 mmHg)',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Because mercury is 13.6 times denser than water/saline, every 1.36 cm (≈1.4 cm) vertical displacement of the pressure transducer alters measured pressure by 1.0 mmHg (13.6 cm H₂O = 10 mmHg). Positioning the transducer TOO LOW (below the phlebostatic axis / mid-thoracic plane) adds hydrostatic weight of the fluid column above it, FALSELY ELEVATING every pressure by +10 mmHg — here making a normal PAWP of 12 mmHg falsely read 22 mmHg and misdiagnosing pulmonary venous congestion/PH!',
    incorrectOptionExplanations: {
      '0': 'Correct — transducer 13.6 cm too LOW falsely ADDS +10 mmHg -> true PAWP = 22 − 10 = 12 mmHg.',
      '1': 'Too LOW falsely RAISES pressure (not lowers); too HIGH falsely lowers pressure.',
      '2': 'Fluid-filled catheter systems are critically sensitive to vertical transducer levelling (1 mmHg per 1.36 cm).',
      '3': '13.6 cm ÷ 1.36 cm/mmHg = 10 mmHg, not 4 mmHg.',
      '4': '13.6 cm corresponds precisely to 10 mmHg (density ratio of Hg to H₂O = 13.6).',
    },
    pathophysiology:
      'Hydrostatic pressure P = ρ·g·h in a continuous fluid-filled tubing column adds positive pressure whenever the sensor lies below the reference left atrial mid-thoracic level.',
    clinicalReasoningPathway:
      'Transducer 13.6 cm TOO LOW -> Adds +13.6 cm H₂O = +10 mmHg false pressure -> True PAWP = 22 − 10 = 12 mmHg.',
    managementImplications:
      'Per ESC/ERS 2022 PH and WSPH 2024 standards, always laser-level the transducer to the mid-thoracic line (halfway between anterior sternum and bed surface at the 4th intercostal space, representing the left atrium) before zeroing to atmosphere.',
    clinicalPearl:
      'Low transducer = High reading (+1 mmHg per 1.36 cm; ~7.4 mmHg per 10 cm); High transducer = Low reading!',
    examinationTrap:
      'Reversing the sign of hydrostatic error (thinking a low transducer gives a low reading).',
    guidelineReferenceIds: ['esc-ers-2022-ph', 'wsph-2024-ph-definition-classification'],
  }),

  buildHaemoExpansionQuestion({
    num: 2,
    haemodynamicsCurriculumCategory: 'Pressure waveforms and catheterisation fundamentals',
    category: 'Invasive Haemodynamics',
    subcategory: 'Underdamping vs Overdamping & Square-Wave Test',
    difficulty: 'Advanced',
    questionType: 'Dynamic waveform quality control',
    diagnosticTitle: 'Square-Wave (Fast-Flush) Test Differentiation of Underdamped vs Overdamped Catheter Systems',
    clinicalVignette:
      'During arterial pressure monitoring, the systolic waveform displays tall, sharp, ringing systolic overshoot spikes ("whip artefact") giving an arterial BP of 168/62 mmHg (MAP 92 mmHg), whereas a simultaneously checked brachial cuff reads 134/70 mmHg (MAP 91 mmHg). A fast-flush square-wave test shows FIVE prolonged ringing oscillations before returning to baseline. What is the dynamic error and how does it affect systolic, diastolic, and mean arterial pressures?',
    options: [
      'Underdamped system (excessive resonance, >2–3 oscillations on fast-flush) — falsely OVERESTIMATES systolic pressure and slightly underestimates diastolic pressure while preserving accurate Mean Arterial Pressure (MAP)',
      'Overdamped system (air bubble / clot) — falsely overestimates systolic pressure and produces 5 oscillations',
      'Optimally damped system — requires no tubing adjustment',
      'Underdamped system — falsely UNDERESTIMATES systolic pressure by 30 mmHg',
      'Overdamped system — dramatically alters Mean Arterial Pressure (MAP) by >20 mmHg',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'On a fast-flush square-wave test: (1) Optimal damping shows 1–2 quick oscillations before settling; (2) UNDERDAMPING (>2–3 prolonged ringing oscillations — caused by overly long/stiff tubing, extra stopcocks, or high resonant frequency mismatch) produces exaggerated systolic overshoot spikes ("catheter whip") that OVERESTIMATE systolic pressure and slightly underestimate diastolic pressure; (3) OVERDAMPING (0 oscillations, sluggish slurred return — caused by air bubbles, kinks, or clot) blunts the dicrotic notch and UNDERESTIMATES systolic while overestimating diastolic pressure. Crucially, in BOTH underdamping and overdamping, the integrated MEAN ARTERIAL PRESSURE (MAP) stays remarkably accurate!',
    incorrectOptionExplanations: {
      '0': 'Correct — ≥5 ringing oscillations = underdamped system -> overestimates SBP, slightly underestimates DBP, preserves MAP.',
      '1': 'Overdamped systems show ZERO oscillations (sluggish curved decay) and UNDERESTIMATE systolic pressure.',
      '2': 'Optimal damping exhibits only 1–2 rapid oscillations.',
      '3': 'Underdamping OVERESTIMATES (never underestimates) systolic pressure via resonant overshoot.',
      '4': 'Mean arterial pressure (area under the waveform curve) remains largely accurate despite moderate damping errors.',
    },
    pathophysiology:
      'When a fluid-filled tubing system’s natural resonant frequency approaches the harmonics of the arterial pulse wave with low damping coefficient, constructive wave amplification exaggerates systolic peaks.',
    clinicalReasoningPathway:
      'Fast-flush >3 ringing waves + falsely high SBP + accurate MAP -> Underdamped catheter line -> Shorten tubing, remove extra stopcocks, or add a damping device.',
    managementImplications:
      'Never escalate vasodilators or diagnose severe aortic stenosis gradient from an underdamped ringing waveform; shorten high-pressure tubing and verify with a square-wave test.',
    clinicalPearl:
      'Underdamped = Ringing (>2 waves) = Overestimates SBP! Overdamped = Sluggish (0 waves, air bubble/clot) = Underestimates SBP! MAP stays accurate in BOTH!',
    examinationTrap:
      'Confusing underdamping (too many waves -> SBP too high) with overdamping (air bubble, 0 waves -> SBP too low).',
    guidelineReferenceIds: ['esc-ers-2022-ph', 'scai-2022-shock-classification'],
  }),

  buildHaemoExpansionQuestion({
    num: 3,
    haemodynamicsCurriculumCategory: 'Pressure waveforms and catheterisation fundamentals',
    category: 'Invasive Haemodynamics',
    subcategory: 'Right Atrial & JVP Waveform Physiology',
    difficulty: 'Foundation',
    questionType: 'Atrial pressure waveform interpretation',
    diagnosticTitle: 'Cannon A Waves vs Giant V Waves ("Ventricularisation") on the Right Atrial Pressure Tracing',
    clinicalVignette:
      'During right heart catheterisation in a 73-year-old woman with severe dyspnoea, the right atrial pressure tracing shows complete loss of the normal x descent, replaced by a single broad, tall systolic wave (peaking at 28 mmHg) starting immediately after the QRS complex and fusing with the c wave, followed by a steep rapid y descent ("ventricularised" right atrial tracing). Which pathology produces this exact waveform?',
    options: [
      'Severe tricuspid regurgitation (c-v wave fusion obliterating the x descent with steep y descent)',
      'Complete atrioventricular dissociation / third-degree heart block (intermittent cannon a waves)',
      'Cardiac tamponade (preserved sharp x descent with blunted/absent y descent)',
      'Pure tricuspid stenosis in sinus rhythm (giant a wave with very slow blunted y descent)',
      'Isolated mild pulmonic stenosis with intact tricuspid valve',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In severe tricuspid regurgitation, systolic regurgitant flow directly from the RV into the RA immediately after tricuspid valve closure obliterates the normal systolic x descent, creating a large fused c-v wave ("ventricularisation" of the RA tracing) followed by a brisk, steep y descent during early diastolic emptying. Compare with: complete AV block/VT -> intermittent cannon a waves (atrial contraction against closed TV); cardiac tamponade -> dominant x descent + absent y descent; tricuspid stenosis -> giant a wave + blunted slow y descent.',
    incorrectOptionExplanations: {
      '0': 'Correct — severe TR obliterates the x descent to form a massive fused systolic c-v wave ("ventricularisation") with rapid y descent.',
      '1': 'AV dissociation produces irregular intermittent cannon a waves (P wave falling during ventricular systole), NOT continuous systolic c-v fusion with loss of x descent on every beat.',
      '2': 'Cardiac tamponade impairs diastolic ventricular filling (blunted/absent y descent) while preserving the systolic x descent.',
      '3': 'Tricuspid stenosis creates a tall presystolic a wave and a slow, blunted y descent due to obstructed diastolic RA emptying.',
      '4': 'Pulmonic stenosis causes RV hypertrophy and prominent a waves (reduced RV compliance) without systolic c-v fusion unless severe secondary TR develops.',
    },
    pathophysiology:
      'Free systolic communication between RV and RA converts the low-pressure venous atrium into an extension of the RV systolic pressure chamber.',
    clinicalReasoningPathway:
      'RA tracing: Absent x descent + huge systolic c-v wave + steep y descent -> Severe TR ("ventricularisation").',
    managementImplications:
      'Recognise that severe TR also invalidates standard bolus thermodilution cardiac output (causing recirculation underestimation)—use direct/indirect Fick cardiac output instead!',
    clinicalPearl:
      'RA waveform quick keys: Giant a = TS / RVH / PH; Irregular cannon a = AV dissociation / VT; Giant c-v (lost x) = Severe TR; Sharp x + lost y = Tamponade; Steep x & y ("M/W") = Constriction!',
    examinationTrap:
      'Confusing tall systolic c-v waves (severe TR) with giant presystolic a waves (tricuspid stenosis/PH) or intermittent cannon a waves (AV dissociation).',
    guidelineReferenceIds: ['esc-eacts-2025-vhd', 'esc-ers-2022-ph'],
  }),

  buildHaemoExpansionQuestion({
    num: 4,
    haemodynamicsCurriculumCategory: 'Right heart catheterisation and cardiac output',
    category: 'Invasive Haemodynamics',
    subcategory: 'Thermodilution vs Fick Cardiac Output Pitfalls',
    difficulty: 'Advanced',
    questionType: 'Cardiac output methodology selection',
    diagnosticTitle: 'When Bolus Thermodilution Is Unreliable vs Direct/Indirect Fick Cardiac Output',
    clinicalVignette:
      'A 68-year-old man with severe functional tricuspid regurgitation and severe low-output heart failure (cardiac index 1.6 L/min/m²) undergoes right heart catheterisation. Bolus thermodilution reports a cardiac output of 2.1 L/min, whereas Fick cardiac output using measured oxygen consumption (VO₂) yields 3.1 L/min. Why is thermodilution systematically inaccurate in severe tricuspid regurgitation and intracardiac left-to-right shunts?',
    options: [
      'In severe TR, regurgitant back-and-forth sloshing of the cold saline indicator prolongs and widens the temperature-time curve (recirculation), typically UNDERESTIMATING true forward cardiac output (and in intracardiac shunts, early recirculation distorts the curve)—making direct Fick the preferred reference method',
      'Severe TR makes thermodilution the single most accurate gold-standard method over direct Fick',
      'In very low cardiac output states, cold indicator warming in the heart wall causes thermodilution to UNDERESTIMATE CO',
      'Indirect Fick using assumed VO₂ (125 mL/min/m²) is always more accurate than thermodilution in normal-valve patients without shunts',
      'Thermodilution directly measures systemic arterial oxygen saturation',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Per ESC/ERS 2022 PH and WSPH 2024 guidelines, bolus thermodilution (averaging ≥3 measurements within 10%) is the standard routine RHC method in patients WITHOUT intracardiac shunts or severe TR—outperforming estimated/indirect Fick (which relies on crude LaFarge/Dehmer VO₂ assumptions that frequently err by ±20–30% in obesity, sepsis, or elderly patients!). However, in **severe tricuspid regurgitation** (prolonged indicator sloshing/washout -> enlarged area under curve -> underestimated forward CO) and **intracardiac shunts** (shunt recirculation corrupts the downslope), thermodilution fails and **direct Fick** (with measured VO₂) is the true gold standard!',
    incorrectOptionExplanations: {
      '0': 'Correct — severe TR and intracardiac shunts invalidate bolus thermodilution via indicator recirculation; direct Fick (measured VO₂) is preferred.',
      '1': 'Severe TR is a classic contraindication/pitfall for bolus thermodilution CO.',
      '2': 'In very low cardiac output states WITHOUT severe TR, conductive warming of the cold injectate by surrounding myocardium shrinks the temperature curve area, causing thermodilution to OVERESTIMATE (not underestimate!) true CO.',
      '3': 'In patients without shunts or severe TR, ESC/ERS 2022 PH guidelines explicitly prefer thermodilution over INDIRECT (assumed VO₂) Fick because assumed VO₂ formulas have huge errors.',
      '4': 'Thermodilution measures pulmonary artery blood temperature change via the Stewart–Hamilton equation, not oxygen saturation.',
    },
    pathophysiology:
      'Stewart–Hamilton equation: CO = k / ∫ΔT(t)dt. Anything that expands the integrated temperature curve area (TR sloshing) lowers calculated CO; anything that shrinks the area (myocardial warming in very low output or insufficient injectate volume) falsely raises calculated CO.',
    clinicalReasoningPathway:
      'Routine RHC (no shunt, no severe TR) -> Thermodilution preferred over indirect Fick | Severe TR or intracardiac shunt -> Thermodilution invalid -> Use Direct Fick!',
    managementImplications:
      'Always note severe TR on echocardiography before RHC so erroneous thermodilution CO does not artificially inflate calculated PVR (PVR = [mPAP − PAWP] / CO) and misclassify pre-capillary PH!',
    clinicalPearl:
      'Thermodilution rules: Preferred over indirect Fick routinely (ESC/ERS 2022), EXCEPT invalid in Severe TR and Shunts (use Direct Fick!). Also remember: myocardial warming in very low CO -> thermodilution OVERESTIMATES CO!',
    examinationTrap:
      'Assuming indirect Fick (estimated VO₂ = 125 × BSA) is superior to thermodilution in routine RHC without shunts or severe TR.',
    guidelineReferenceIds: ['esc-ers-2022-ph', 'wsph-2024-ph-definition-classification'],
  }),

  buildHaemoExpansionQuestion({
    num: 5,
    haemodynamicsCurriculumCategory: 'Right heart catheterisation and cardiac output',
    category: 'Invasive Haemodynamics',
    subcategory: 'PAWP Verification & End-Expiration Measurement',
    difficulty: 'Foundation',
    questionType: 'Accurate wedge pressure measurement (WSPH 2024)',
    diagnosticTitle: 'Measuring PAWP at End-Expiration and Confirming True Wedge Position by Oximetry',
    clinicalVignette:
      'During right heart catheterisation in a 70-year-old obese man with severe COPD and large respiratory pressure swings (PAWP fluctuates from 6 mmHg during deep inspiration to 20 mmHg at end-expiration), the operator struggles to verify whether the balloon-tipped catheter is truly wedged in West Zone 3 or "over-wedged". What is the definitive gold-standard verification of a true PAWP, and how should PAWP be read in patients with massive intrathoracic pressure swings?',
    options: [
      'Confirm true PAWP by distinct atrial a/v waveforms, mean PAWP < mPAP, and wedged blood saturation ≥90–95% (matching arterial SaO₂); measure PAWP at END-EXPIRATION (functional residual capacity) routinely, OR use the respiratory-cycle average across 3–4 cycles specifically in patients with severe COPD/obesity generating huge positive end-expiratory intrathoracic pressures',
      'Always read the lowest nadir value during deep inspiration regardless of breathing mechanics',
      'Read PAWP strictly from the machine’s automated digital mean during breath-holding Valsalva',
      'Confirm true wedge position by inflating the balloon to 3.0 mL until the tracing climbs steadily upward off the screen',
      'Measure PAWP exclusively in West Zone 1 (lung apex) where alveolar pressure exceeds venous pressure',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Per ESC/ERS 2022 PH and WSPH 2024 consensus: true PAWP confirmation requires (1) atrial waveform morphology (a/v waves) lower than mPAP, (2) fluoroscopic catheter stillness in a distal lower-lobe West Zone 3 vessel (where arterial and venous pressures exceed alveolar pressure), and (3) wedged capillary oxygen saturation matching systemic arterial SaO₂ (≥90–95%, ruling out damped "hybrid" PA pressure). While **end-expiration** (at end-diastole / pre-c wave) is the universal standard during quiet spontaneous breathing (when pleural pressure ≈ 0), WSPH 2024 and ESC/ERS 2022 specifically note that in severe COPD or morbid obesity with forced expiratory abdominal contraction (high positive intrathoracic pressure at end-expiration), averaging PAWP across several respiratory cycles (or measuring LVEDP directly) avoids falsely diagnosing post-capillary PH!',
    incorrectOptionExplanations: {
      '0': 'Correct — confirms true wedge via waveform + wedged SaO₂ ≥90–95% in West Zone 3, using end-expiration routinely and respiratory averaging/LVEDP in severe COPD/obesity swings.',
      '1': 'Reading deep inspiratory nadir (strongly negative pleural pressure) dramatically underestimates true transmural filling pressure.',
      '2': 'Breath-holding/Valsalva artificially spikes intrathoracic pressure and invalidates PAWP.',
      '3': 'Over-inflating the balloon causes "over-wedging" (catheter tip impinging on vessel wall, pressure drifting steadily upward) and risks fatal pulmonary artery rupture!',
      '4': 'In West Zone 1/2, alveolar pressure compresses pulmonary capillaries so PAWP reflects alveolar pressure (PEEP) rather than left atrial pressure; the catheter MUST lie in West Zone 3!',
    },
    pathophysiology:
      'Only in West Zone 3 (pulmonary arterial > pulmonary venous > alveolar pressure) does a continuous uninterrupted fluid column connect the wedged catheter tip to the left atrium.',
    clinicalReasoningPathway:
      'Verify true PAWP (West Zone 3 + atrial waveform + wedged SaO₂ ≈ arterial SaO₂) -> Read at end-expiration (quiet breathing) or average across respiratory cycles / verify LVEDP if severe COPD/obesity.',
    managementImplications:
      'Whenever PAWP remains ambiguous (>15 mmHg vs ≤15 mmHg) in a patient being evaluated for costly PAH vasodilators, directly cross the aortic valve and measure left ventricular end-diastolic pressure (LVEDP)!',
    clinicalPearl:
      'Unsure if PAWP is truly wedged or "hybrid" PA? Draw a wedged blood gas — true pulmonary capillary wedge blood has arterial-level saturation (≥90–95%)! When in doubt, measure LVEDP directly.',
    examinationTrap:
      'Reading end-expiratory PAWP blindly during forced expiratory wheezing in severe COPD or accepting a damped PA tracing (SvO₂ 72%) as a high PAWP of 22 mmHg.',
    guidelineReferenceIds: ['esc-ers-2022-ph', 'wsph-2024-ph-definition-classification'],
  }),

  buildHaemoExpansionQuestion({
    num: 6,
    haemodynamicsCurriculumCategory: 'Right heart catheterisation and cardiac output',
    category: 'Invasive Haemodynamics',
    subcategory: 'Pulmonary Artery Pulsatility Index (PAPi) & CPO',
    difficulty: 'Advanced',
    questionType: 'RV failure & shock haemodynamic indices',
    diagnosticTitle: 'Calculating and Interpreting Pulmonary Artery Pulsatility Index (PAPi) in Right Ventricular Failure',
    clinicalVignette:
      'A 64-year-old man with acute inferior STEMI and hypotension undergoes RHC. Measured haemodynamics: PA pressure 32/20 mmHg (mPAP 24 mmHg), RA pressure 18 mmHg, PAWP 15 mmHg, arterial BP 84/56 mmHg (MAP 65 mmHg), and cardiac output 3.2 L/min. What are his Pulmonary Artery Pulsatility Index (PAPi) and Cardiac Power Output (CPO), and what do they indicate?',
    options: [
      'PAPi = (32 − 20) / 18 = 0.67 (<0.9–1.0 -> severe RV systolic failure!) and CPO = (65 × 3.2) / 451 = 0.46 W (<0.60 W -> severe cardiogenic shock with high mortality)',
      'PAPi = 24 / 18 = 1.33 (normal RV function) and CPO = 1.20 W (normal)',
      'PAPi = (32 − 15) / 18 = 0.94 (normal) and CPO = 0.85 W',
      'PAPi = 18 / (32 − 20) = 1.50 and CPO = 0.46 W',
      'PAPi = (84 − 56) / 18 = 1.56 and CPO = 0.90 W',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Two cornerstone invasive shock indices (SCAI 2022 / ISHLT 2023): (1) **PAPi = (PASP − PADP) / RAP** = (32 − 20) / 18 = 12 / 18 = **0.67**. A PAPi <0.9–1.0 in acute inferior MI (and <1.85 post-LVAD) strongly predicts severe right ventricular failure requiring targeted RV support (avoiding excessive fluid overload, using pulmonary vasodilators/inotropes, or RV mechanical support). (2) **CPO = (MAP × CO) / 451** = (65 × 3.2) / 451 = **0.46 Watts**. A CPO <0.60 W is the single strongest haemodynamic correlate of in-hospital mortality in cardiogenic shock!',
    incorrectOptionExplanations: {
      '0': 'Correct — PAPi = (PASP − PADP)/RAP = 12/18 = 0.67 (severe RV failure) and CPO = (MAP × CO)/451 = 0.46 W (<0.60 W severe shock).',
      '1': 'PAPi uses PA PULSE pressure (PASP − PADP = 12), NOT mean PAP (24).',
      '2': 'The numerator of PAPi is (PASP − PADP), NOT (PASP − PAWP).',
      '3': 'Inverts the PAPi formula (RAP goes in the denominator, not numerator).',
      '4': 'Uses systemic arterial pulse pressure instead of pulmonary artery pulse pressure.',
    },
    pathophysiology:
      'PAPi captures the ratio of RV forward pulsatile work (PA pulse pressure) to RV filling pressure (RAP): a failing RV cannot generate PA pulse pressure despite sky-high RA preload, driving PAPi <0.9–1.0.',
    clinicalReasoningPathway:
      'PAPi = (PASP − PADP) / RAP = (32 − 20)/18 = 0.67 (<0.9 = severe RV failure) | CPO = (MAP × CO)/451 = (65 × 3.2)/451 = 0.46 W (<0.60 W = severe cardiogenic shock).',
    managementImplications:
      'Notice his RAP/PAWP ratio is 18/15 = 1.2 (>0.86) and PAPi is 0.67 — confirming predominant RV shock where indiscriminate IV fluids will worsen septal shift and LV collapse; prioritise culprit RCA PCI, inotropy/vasopressors, and early RV MCS evaluation if refractory!',
    clinicalPearl:
      'Shock invasive formulas: CPO = (MAP × CO) / 451 (<0.6 W = critical shock!) | PAPi = (PASP − PADP) / RAP (<0.9–1.0 in AMI = severe RV failure; <1.85 pre-LVAD = high post-LVAD RVF risk!).',
    examinationTrap:
      'Using mean PAP instead of PA pulse pressure (PASP − PADP) in the numerator of PAPi.',
    guidelineReferenceIds: ['scai-2022-shock-classification', 'aha-2017-cardiogenic-shock-statement', 'ishlt-2023-mcs-guidelines'],
  }),

  buildHaemoExpansionQuestion({
    num: 7,
    haemodynamicsCurriculumCategory: 'Pulmonary hypertension',
    category: 'Pulmonary Hypertension',
    subcategory: 'WSPH 2024 / ESC-ERS 2022 Updated Haemodynamic Definitions',
    difficulty: 'Foundation',
    questionType: 'Modern PH haemodynamic classification',
    diagnosticTitle: 'Updated Haemodynamic Thresholds for Pre-Capillary, Isolated Post-Capillary, and Combined PH (ESC/ERS 2022 & WSPH 2024)',
    clinicalVignette:
      'A 59-year-old woman with systemic sclerosis and dyspnoea undergoes resting right heart catheterisation: mPAP = 23 mmHg, PAWP = 11 mmHg, cardiac output = 4.6 L/min (calculated PVR = [23 − 11] / 4.6 = 2.6 Wood units). According to the 2022 ESC/ERS Pulmonary Hypertension Guidelines and the 7th World Symposium on PH (WSPH 2024), how is she classified?',
    options: [
      'Pre-capillary pulmonary hypertension (meets ALL three updated criteria: mPAP >20 mmHg, PAWP ≤15 mmHg, AND PVR >2.0 Wood units)',
      'Normal pulmonary haemodynamics because PH still requires mPAP ≥25 mmHg and PVR >3.0 Wood units',
      'Isolated post-capillary pulmonary hypertension (IpcPH)',
      'Combined post- and pre-capillary pulmonary hypertension (CpcPH)',
      'Unclassified high-flow PH because PVR must exceed 4.0 WU',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Both the 2022 ESC/ERS PH Guidelines and the 7th WSPH (2024) lowered the haemodynamic thresholds to: (1) **Pulmonary Hypertension**: mPAP >20 mmHg (down from ≥25); (2) **Pre-capillary PH**: mPAP >20 mmHg, PAWP ≤15 mmHg, AND **PVR >2.0 Wood units** (down from >3.0 WU!); (3) **Isolated post-capillary PH (IpcPH)**: mPAP >20, PAWP >15, PVR ≤2.0 WU; (4) **Combined post- and pre-capillary PH (CpcPH)**: mPAP >20, PAWP >15, PVR >2.0 WU; and (5) **Exercise PH**: mPAP/CO slope >3.0 mmHg/L/min between rest and exercise!',
    incorrectOptionExplanations: {
      '0': 'Correct — mPAP 23 (>20), PAWP 11 (≤15), and PVR 2.6 (>2.0 WU) strictly fulfill updated 2022 ESC/ERS & 2024 WSPH Pre-Capillary PH criteria!',
      '1': 'The legacy ≥25 mmHg and >3.0 WU thresholds were officially superseded in 2022 (ESC/ERS) and reaffirmed in 2024 (7th WSPH).',
      '2': 'IpcPH requires PAWP >15 mmHg and PVR ≤2.0 WU (here PAWP is 11 and PVR is 2.6).',
      '3': 'CpcPH requires PAWP >15 mmHg and PVR >2.0 WU (here PAWP is ≤15 mmHg).',
      '4': 'Unclassified PH occurs when mPAP >20 mmHg, PAWP ≤15 mmHg, AND PVR ≤2.0 WU (e.g., hyperdynamic high-output states like liver cirrhosis/anaemia/AV fistula).',
    },
    pathophysiology:
      'Normal resting mPAP is 14±3 mmHg (upper limit of normal = 20 mmHg) and normal PVR is ~1–2 WU; lowering thresholds captures early pulmonary vascular disease (e.g., early SSc-PAH) where survival is already impaired.',
    clinicalReasoningPathway:
      'mPAP 23 (>20) + PAWP 11 (≤15) + PVR 2.6 (>2.0 WU) -> Pre-capillary PH (ESC/ERS 2022 & WSPH 2024). Note: evidence for specific PAH drugs in the mPAP 21–24 / PVR 2–3 zone requires individualised expert-centre evaluation!',
    managementImplications:
      'Crucial board nuance from WSPH 2024: although mPAP >20 and PVR >2.0 define pre-capillary PH, most pivotal PAH vasodilator RCTs enrolled patients with mPAP ≥25 and PVR ≥3 WU, so early-zone SSc-PAH warrants expert PH centre referral and close surveillance/individualised management.',
    clinicalPearl:
      '2022 ESC/ERS & 2024 WSPH Magic Numbers: PH = mPAP >20 | Pre-capillary = PAWP ≤15 & PVR >2 WU | IpcPH = PAWP >15 & PVR ≤2 WU | CpcPH = PAWP >15 & PVR >2 WU | Exercise PH = ΔmPAP/ΔCO >3 mmHg/L/min!',
    examinationTrap:
      'Using obsolete pre-2022 cut-offs (mPAP ≥25 mmHg and PVR >3.0 WU) and declaring mPAP 23 / PVR 2.6 normal.',
    guidelineReferenceIds: ['esc-ers-2022-ph', 'wsph-2024-ph-definition-classification'],
  }),

  buildHaemoExpansionQuestion({
    num: 8,
    haemodynamicsCurriculumCategory: 'Pulmonary hypertension',
    category: 'Pulmonary Hypertension',
    subcategory: 'Acute Vasoreactivity Testing (AVT) in PAH',
    difficulty: 'Advanced',
    questionType: 'Sitbon criteria & calcium channel blocker eligibility',
    diagnosticTitle: 'Indications and Sitbon Positive Criteria for Acute Vasoreactivity Testing in PAH',
    clinicalVignette:
      'A 37-year-old woman with newly diagnosed idiopathic pulmonary arterial hypertension (IPAH; baseline mPAP 54 mmHg, PAWP 8 mmHg, CO 4.2 L/min) undergoes acute vasoreactivity testing (AVT) with inhaled nitric oxide (20 ppm) during right heart catheterisation. Which exact haemodynamic response fulfills a POSITIVE acute vasoreactivity test (Sitbon criteria) qualifying her for high-dose calcium channel blocker therapy, and in which PH groups is AVT indicated?',
    options: [
      'Decrease in mPAP by ≥10 mmHg to reach an absolute mPAP ≤40 mmHg WITH an unchanged or increased cardiac output — indicated ONLY in idiopathic, heritable, or drug-/toxin-associated PAH (NOT in CTD-PAH, Group 2, Group 3, or CTEPH)',
      'Any 5 mmHg reduction in PASP regardless of final mPAP or cardiac output — indicated in all Group 1–5 PH patients',
      'Decrease in mPAP by ≥20 mmHg even if cardiac output falls by 40% due to systemic hypotension',
      'Testing should be performed routinely with intravenous verapamil or oral nifedipine inside the cath lab',
      'Positive AVT is common (>50%) in systemic sclerosis-associated PAH and mandates amlodipine monotherapy',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Per ESC/ERS 2022 PH and WSPH 2024 guidelines, acute vasoreactivity testing (AVT) is indicated STRICTLY in **idiopathic (IPAH), heritable (HPAH), and drug-/toxin-associated PAH (DPAH)** using short-acting inhaled nitric oxide (10–20 ppm, preferred), inhaled iloprost, or IV epoprostenol (NEVER oral/IV calcium channel blockers, which can cause fatal refractory shock!). A POSITIVE test (Sitbon criteria, ~10% of IPAH) strictly requires ALL THREE: (1) mPAP fall ≥10 mmHg, (2) absolute mPAP reaching ≤40 mmHg, AND (3) increased or unchanged cardiac output. True acute responders receive high-dose CCB (nifedipine, diltiazem, or amlodipine) with mandatory 3–4 month repeat RHC to confirm sustained long-term response!',
    incorrectOptionExplanations: {
      '0': 'Correct — Sitbon triad (ΔmPAP ≥10 mmHg + final mPAP ≤40 mmHg + CO unchanged/increased) indicated exclusively in IPAH, HPAH, and DPAH.',
      '1': 'AVT is NOT recommended in CTD-PAH, congenital heart disease, Group 2, Group 3, or CTEPH because long-term CCB response is exceedingly rare and dangerous.',
      '2': 'A drop in mPAP caused by a drop in cardiac output (RV failure/hypotension) is a FALSE-POSITIVE failure, NOT true pulmonary vasodilation.',
      '3': 'Never perform AVT with calcium channel blockers (especially verapamil, whose negative inotropy is contraindicated in PAH!)—use short-acting inhaled NO, iloprost, or IV epoprostenol.',
      '4': 'Systemic sclerosis-associated PAH virtually never responds to CCBs; empiric CCBs without positive AVT in IPAH/HPAH/DPAH are contraindicated.',
    },
    pathophysiology:
      'A small ~5–10% subset of IPAH exhibits reversible pulmonary arteriolar smooth muscle vasoconstriction rather than fixed plexiform obliterative remodelling, conferring dramatic long-term survival on high-dose CCBs.',
    clinicalReasoningPathway:
      'IPAH/HPAH/DPAH ONLY -> Inhaled NO -> Check Sitbon triad: ↓mPAP ≥10 mmHg + Final mPAP ≤40 mmHg + CO ≥ baseline -> If positive, start high-dose CCB & repeat RHC at 3–4 months!',
    managementImplications:
      'If a patient is NOT a true Sitbon responder (or fails to sustain mPAP <30 mmHg / PVR <4 WU at 3–4 month follow-up), NEVER treat with CCBs for PAH — initiate guideline-directed PAH combination therapy (ERA + PDE5i ± prostacyclin pathway / sotatercept)!',
    clinicalPearl:
      'Sitbon Positive AVT = "Drop ≥10, Reach ≤40, CO stable/up" — test ONLY in IPAH, HPAH, DPAH with inhaled NO (NEVER verapamil!).',
    examinationTrap:
      'Calling an mPAP drop from 65 to 48 mmHg "positive" (failed to reach ≤40 mmHg!) or performing AVT in Group 2 HFpEF-PH or scleroderma PAH.',
    guidelineReferenceIds: ['esc-ers-2022-ph', 'wsph-2024-ph-definition-classification'],
  }),

  buildHaemoExpansionQuestion({
    num: 9,
    haemodynamicsCurriculumCategory: 'Pulmonary hypertension',
    category: 'Pulmonary Hypertension',
    subcategory: 'Fluid Challenge for Occult HFpEF-PH',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Provocative RHC unmasking Group 2 PH',
    diagnosticTitle: 'Rapid Intravenous Saline Fluid Challenge (500 mL) to Unmask Occult Post-Capillary PH (HFpEF)',
    clinicalVignette:
      'A 71-year-old obese hypertensive woman with atrial fibrillation and diuretic-treated dyspnoea undergoes RHC after morning oral furosemide: resting mPAP = 28 mmHg, PAWP = 13 mmHg, PVR = 3.2 WU. Because she has strong HFpEF risk factors and borderline resting PAWP (12–15 mmHg), the operator administers a rapid intravenous 500 mL normal saline bolus over 5–10 minutes. Immediately post-bolus, PAWP spikes from 13 mmHg to 22 mmHg. What is the diagnostic threshold and clinical implication?',
    options: [
      'Positive fluid challenge (post-bolus PAWP >18 mmHg) — unmasks occult post-capillary left heart disease (HFpEF / Group 2 PH) masked by pre-procedural diuresis, preventing inappropriate and harmful PAH-specific vasodilator therapy',
      'Negative fluid challenge because normal PAWP routinely rises to 24 mmHg after 500 mL of saline',
      'Confirms pure Group 1 idiopathic PAH requiring immediate intravenous epoprostenol',
      'Fluid challenge is indicated in patients whose resting PAWP is already 22 mmHg',
      'A rise in PAWP to 22 mmHg proves chronic thromboembolic pulmonary hypertension (CTEPH)',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Patients with HFpEF who arrive fasted and heavily diuresed frequently display a deceptively "normal" resting PAWP of 12–15 mmHg, masquerading as pre-capillary PAH! Per ESC/ERS 2022 PH and WSPH 2024 guidelines, administering a standardised rapid fluid bolus of **500 mL (or 7 mL/kg) 0.9% NaCl over 5–10 minutes** unmasks stiff-LV HFpEF physiology: in healthy subjects PAWP rises only minimally (<15–18 mmHg), whereas **post-bolus PAWP >18 mmHg** is diagnostic of occult Group 2 post-capillary PH (HFpEF)—avoiding dangerous pulmonary vasodilators that precipitate flash pulmonary oedema!',
    incorrectOptionExplanations: {
      '0': 'Correct — PAWP >18 mmHg after 500 mL saline over 5–10 min unmasks occult Group 2 HFpEF-PH previously hidden by diuresis.',
      '1': 'Healthy ventricles accommodate 500 mL of saline along the flat portion of the Frank–Starling compliance curve without PAWP exceeding 18 mmHg.',
      '2': 'Administering PAH vasodilators (especially prostacyclins/ERAs) in occult HFpEF increases pulmonary blood flow into a stiff LA/LV and triggers pulmonary oedema (Class III Harm).',
      '3': 'NEVER perform a fluid challenge when resting PAWP is already >15 mmHg (risks acute pulmonary oedema without adding diagnostic information).',
      '4': 'CTEPH is pre-capillary (PAWP stays ≤15–18 mmHg) and diagnosed via V/Q scanning + CTPA/pulmonary angiography.',
    },
    pathophysiology:
      'In stiff-LV HFpEF, shifting slightly rightward along a steep diastolic pressure-volume curve via a 500 mL preload challenge causes an abrupt disproportionate jump in left atrial/wedge pressure (>18 mmHg).',
    clinicalReasoningPathway:
      'HFpEF phenotype + borderline resting PAWP (12–15 mmHg) -> 500 mL NS over 5–10 min -> Post-fluid PAWP >18 mmHg -> Occult Group 2 HFpEF-PH (avoid Group 1 PAH vasodilators!).',
    managementImplications:
      'Treat underlying HFpEF (SGLT2 inhibitor, diuretics, BP/AF/weight management); exercise RHC (PAWP >25 mmHg or PAWP/CO slope >2 mmHg/L/min) is an even more sensitive alternative where available.',
    clinicalPearl:
      'RHC Fluid Challenge (500 mL NS in 5–10 min): Positive = PAWP >18 mmHg -> Occult HFpEF (only test when resting PAWP is 12–15 mmHg, NEVER when PAWP is already >15!).',
    examinationTrap:
      'Prescribing PAH vasodilators to an elderly obese diabetic AF patient solely because fasting diuresed resting PAWP was 14 mmHg without provocative fluid/exercise testing.',
    guidelineReferenceIds: ['esc-ers-2022-ph', 'wsph-2024-ph-definition-classification', 'hfa-esc-2019-hfpef-consensus'],
  }),

  buildHaemoExpansionQuestion({
    num: 10,
    haemodynamicsCurriculumCategory: 'Valvular haemodynamics',
    category: 'Valvular heart disease',
    subcategory: 'Carabello Sign & Gorlin Valve Area',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Invasive aortic stenosis haemodynamics',
    diagnosticTitle: 'The Carabello Sign During Retrograde Left Ventricular Catheterisation in Critical Aortic Stenosis',
    clinicalVignette:
      'During invasive haemodynamic evaluation of severe calcific aortic stenosis, a 6 Fr pigtail catheter is passed retrogradely across the stenotic aortic valve into the left ventricle alongside a second femoral arterial pressure line. While the catheter remains across the valve, aortic systolic pressure is 96/58 mmHg (LV systolic 176 mmHg). Immediately upon pulling the pigtail catheter back out of the aortic valve into the ascending aorta, the peripheral aortic systolic pressure abruptly JUMPS UP by 15 mmHg to 111/62 mmHg. What is this phenomenon called and what does it indicate?',
    options: [
      'Carabello sign — the catheter itself physically obstructed a critically small aortic valve orifice (typically AVA ≤0.6–0.7 cm²), confirming severe/critical aortic stenosis',
      'Brockenbrough–Braunwald–Morrow sign — indicating dynamic muscular LVOT obstruction',
      'Pressure recovery phenomenon — proving mild benign aortic stenosis',
      'Catheter whip underdamping artefact',
      'Acute iatrogenic aortic regurgitation caused by leaflet perforation',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The **Carabello sign** is an abrupt rise in peripheral arterial systolic pressure (≥5–10 mmHg) immediately upon withdrawing a catheter out of the left ventricle across a critically stenotic aortic valve. Because the catheter cross-sectional area physically occupies a meaningful fraction of a tiny pinhole valve orifice, removing the catheter relieves partial mechanical obstruction and boosts aortic pressure—a classic invasive hallmark of critical aortic stenosis (AVA typically ≤0.6–0.7 cm²)!',
    incorrectOptionExplanations: {
      '0': 'Correct — Carabello sign = ≥5–10 mmHg jump in aortic systolic pressure on catheter withdrawal from the LV -> confirms critical fixed valvular AS (AVA ≤0.6–0.7 cm²).',
      '1': 'Brockenbrough–Braunwald–Morrow sign is post-PVC narrowing of aortic pulse pressure in dynamic LVOT obstruction (HCM/post-TAVR).',
      '2': 'Pressure recovery occurs in small ascending aortas (<30 mm) downstream of the vena contracta, where invasive catheter gradient is slightly LOWER than Doppler gradient—not a jump on catheter removal.',
      '3': 'A sustained 15 mmHg baseline jump on pulling back across the valve is true haemodynamic relief of catheter obstruction, not ringing whip.',
      '4': 'Acute aortic regurgitation lowers diastolic aortic pressure and widens pulse pressure with LV–Ao diastolic equilibration, rather than raising systolic pressure on withdrawal.',
    },
    pathophysiology:
      'In a critical 0.5–0.6 cm² orifice, even a 6–7 Fr catheter occupies ~10% of effective orifice area, measurably depressing transvalvular stroke volume until withdrawn.',
    clinicalReasoningPathway:
      'Severe AS + catheter across valve -> Pullback out of LV into Ao -> Peripheral Ao SBP jumps UP ≥5–10 mmHg -> Carabello sign = Critical valvular AS (AVA ≤0.6–0.7 cm²)!',
    managementImplications:
      'Remember also that because invasive catheters measure mean gradient directly downstream in the ascending aorta (including pressure recovery) while CW Doppler measures maximal vena contracta velocity (simplified Bernoulli), catheter gradient is normally slightly LOWER than Doppler gradient in small aortas (<30 mm)—and never confuse peak-to-peak catheter gradient (non-simultaneous) with true simultaneous mean gradient!',
    clinicalPearl:
      'Carabello sign: Pulling the pigtail OUT of the LV makes peripheral BP JUMP UP (≥5–10 mmHg) -> Critical AS (AVA ≤0.6–0.7 cm²)!',
    examinationTrap:
      'Confusing the Carabello sign (critical fixed AS) with the Brockenbrough–Braunwald–Morrow sign (dynamic obstructive HCM).',
    guidelineReferenceIds: ['esc-eacts-2025-vhd'],
  }),
];
