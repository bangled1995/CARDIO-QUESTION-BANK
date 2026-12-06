import type { CardiologyEchoQuestionRecord } from '../../../src/types/echoQuestions.ts';
import { buildEchoExpansionQuestion } from './echoExpansionHelpers.ts';

/**
 * Phase 7C Echocardiography Masterclass Expansion — Batch 07 (14 questions: ECHO-EXP-085 to ECHO-EXP-098)
 * Categories: RV function and pulmonary hypertension (5 -> 11/11 = 20/20!) & Cardiomyopathies and strain (9/11)
 */
export const ECHO_EXPANSION_BATCH_07: CardiologyEchoQuestionRecord[] = [
  buildEchoExpansionQuestion({
    num: 85,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'RV function and pulmonary hypertension',
    title: 'RV Systolic Function Multiparametric Thresholds (ASE 2025) — TAPSE, S′, FAC, 3D RVEF & Post-Cardiac Surgery Pitfall',
    category: 'Heart failure',
    subcategory: 'RV systolic quantification',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '68-year-old male 6 months after uncomplicated surgical CABG with preserved exercise tolerance undergoing routine follow-up TTE',
    medicalHistory: 'Prior triple-vessel CABG with open pericardiotomy; completely asymptomatic, NYHA I, no oedema.',
    clinicalExamination: 'BP 126/74 mmHg, HR 66 bpm, JVP normal, clear chest, no peripheral oedema.',
    investigations: [{ parameter: 'Post-CABG RV Function Panel', siValue: 'TAPSE = 12 mm (<17 mm), RV lateral TDI S′ = 7.2 cm/s (<9.5 cm/s); HOWEVER, RV Fractional Area Change (FAC) = 44% (>=35%) and 3D RVEF = 52% (>=45%) with normal RV size and normal IVC' }],
    clinicalVignette:
      'Six months after uncomplicated surgical CABG, an asymptomatic 68-year-old man has **TAPSE 12 mm (<17 mm)** and **RV S′ 7.2 cm/s (<9.5 cm/s)**, yet **RV Fractional Area Change (FAC) is 44% (>=35%)** and **3D RVEF is 52% (>=45%)** with normal RV dimensions and normal JVP. What are the **ASE 2025 normal lower limits for RV systolic function**, and why are **TAPSE and S′ markedly reduced after cardiac surgery** despite completely preserved global RV ejection fraction?',
    options: [
      'TAPSE 12 mm proves severe irreversible RV infarction after CABG regardless of FAC and 3D RVEF',
      '**ASE 2025 Normal Lower Limits: TAPSE >=17 mm, RV TDI S′ >=9.5 cm/s, RV FAC >=35%, 3D RVEF >=45%, and RVFWLS <=−20%!** After **open-chest cardiac surgery (pericardiotomy)**, loss of pericardial constraint and anterior tethering markedly **REDUCE RV LONGITUDINAL EXCURSION (TAPSE & S′ drop by ~30–50% chronically!)** while **compensatory RADIAL/TRANSVERSE free-wall contraction preserves GLOBAL RV systolic function (normal FAC >=35% and 3D RVEF >=45%)!** Therefore, NEVER diagnose post-operative RV failure from isolated low TAPSE/S′ — evaluate **3D RVEF, RV FAC, and RV dimensions/clinical status**!',
      'Normal lower limit for RV Fractional Area Change (FAC) is >=55% and TAPSE is >=25 mm',
      'RV TDI S′ is unaffected by pericardiotomy because it measures radial contraction',
      '3D RVEF normal lower limit is >=60%, identical to LV ejection fraction',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Isolated drop in longitudinal TAPSE/S′ after open cardiac surgery is an expected mechanical consequence of pericardiotomy — NOT RV failure when FAC (44%) and 3D RVEF (52%) are completely normal!',
      'Correct: **ASE 2025 RV Cut-Offs**: **TAPSE >=17 mm**, **S′ >=9.5 cm/s**, **FAC >=35%**, **3D RVEF >=45%**, **RVFWLS <=−20%**! Pericardiotomy blunts longitudinal motion (TAPSE/S′) while preserving global radial/3D RV ejection (**FAC & 3D RVEF**)!',
      'Incorrect: RV FAC >=35% (not 55%) and TAPSE >=17 mm (not 25 mm) are the ASE lower limits of normal!',
      'Incorrect: Both **TAPSE** and **RV lateral TDI S′** measure **basal LONGITUDINAL shortening** — BOTH drop dramatically after surgical pericardiotomy!',
      'Incorrect: Normal **3D RVEF** lower limit is **>=45%** (unlike LVEF >=52–54%)!',
    ],
    correctAnswerExplanation:
      'Every echocardiographer must master the **ASE 2025 Right Ventricular Systolic Function Reference Values** and the **post-cardiac surgery pitfall**:\n- **TAPSE**: Normal `>=17 mm`\n- **RV Lateral Annular TDI S′**: Normal `>=9.5 cm/s`\n- **RV Fractional Area Change (FAC)**: Normal `>=35%`\n- **3D RVEF**: Normal `>=45%` (best echo correlate to CMR RVEF!)\n- **3-Segment RV Free-Wall Longitudinal Strain (RVFWLS)**: Normal `<=−20%` (i.e. magnitude >=20%)\n**Post-Pericardiotomy Pitfall**: Surgical opening of the anterior pericardium permanently alters RV geometry — **longitudinal shortening (TAPSE & S′) drops sharply** while **radial free-wall inward motion increases to preserve normal global 3D RVEF and FAC**! Always rely on **3D RVEF and RV FAC** (plus RV size, IVC, and clinical perfusion) after sternotomy!',
    pathophysiology:
      'Loss of anterior pericardial restraint and postoperative anterior adhesions change RV contraction geometry from predominantly longitudinal to predominantly transverse/radial, depressing TAPSE/S′ while preserving stroke volume and 3D RVEF.',
    diagnosticReasoningPathway:
      'Low TAPSE/S′ in a patient with prior sternotomy -> check RV FAC (>=35%), 3D RVEF (>=45%), RV basal size, septal curvature, and IVC -> avoid false diagnosis of RV failure if global RV metrics are normal!',
    clinicalManagementImplications:
      'Prevents inappropriate fluid loading, unnecessary inotropes, or misguided disqualification from non-cardiac surgery based on a misleading post-CABG TAPSE of 12 mm.',
    examinationPearl:
      '**ASE 2025 RV Lower Limits**: **TAPSE >=17 mm**, **S′ >=9.5 cm/s**, **FAC >=35%**, **3D RVEF >=45%**, **RVFWLS <=−20%**! **Post-Sternotomy Rule**: TAPSE & S′ drop routinely -> trust **FAC & 3D RVEF**!',
    commonExaminationTrap:
      'Diagnosing "severe right ventricular failure" in a healthy post-CABG or post-SAVR patient purely from TAPSE 12 mm and S′ 7.5 cm/s.',
    guidelineComparisonNotes:
      'ASE 2025 Right Heart Guidelines and ASE/EACVI 2015 Chamber Quantification Guidelines retain these core thresholds while elevating 3D RVEF and RVFWLS.',
    limitationsOfSingleViewOrData:
      'Tracing RV FAC accurately requires clear trabeculated endocardial border definition in an RV-focused A4C view excluding trabeculations from the wall.',
    guidelineIds: ['ase-2025-right-heart-ph', 'ase-eacvi-2015-chamber-quantification'],
  }),

  buildEchoExpansionQuestion({
    num: 86,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'RV function and pulmonary hypertension',
    title: 'LV Eccentricity Index (D-Shaped Septum) — Differentiating RV Pressure Overload vs RV Volume Overload in PSAX',
    category: 'Pulmonary hypertension',
    subcategory: 'Septal flattening and eccentricity index',
    difficulty: 'Foundation',
    questionType: 'Pathophysiology and mechanism',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '47-year-old female with an unrepaired secundum ASD (Qp:Qs 2.6:1, normal pulmonary artery pressures) vs a 55-year-old female with severe IPAH (sPAP 88 mmHg)',
    medicalHistory: 'Comparative PSAX echocardiograms demonstrating D-shaped interventricular septal flattening in two different phases of the cardiac cycle.',
    clinicalExamination: 'Patient A: Fixed split S2, normal P2. Patient B: Loud booming P2, RV heave.',
    investigations: [{ parameter: 'PSAX LV Eccentricity Index (EI = D2 / D1)', siValue: 'Patient A (Unrepaired ASD, normal PASP): Septum flattens predominantly in END-DIASTOLE (diastolic EI = 1.38) and re-rounds into a circle in SYSTOLE (systolic EI = 1.02)! Patient B (Severe IPAH): Septum flattens strongly in END-SYSTOLE (systolic EI = 1.54) and persists throughout diastole!' }],
    clinicalVignette:
      'In the mid-LV parasternal short-axis (PSAX) view, the **LV Eccentricity Index (EI = D2 / D1)** quantifies interventricular septal flattening (**abnormal >1.1**). Patient A (large secundum ASD, normal PASP) shows septal flattening **ONLY in diastole** with re-rounding in systole, whereas Patient B (severe IPAH) shows marked flattening **peaking in END-SYSTOLE** (often persisting into diastole). What classic haemodynamic rule explains this difference?',
    options: [
      'Diastolic-only septal flattening indicates pure RV pressure overload, whereas systolic flattening indicates pure volume overload',
      'Normal LV eccentricity index is >1.5 in both systole and diastole',
      '**DIASTOLIC-PREDOMINANT D-SHAPING (that RE-ROUNDS in systole!) indicates PURE RV VOLUME OVERLOAD (e.g. ASD, severe PR, severe TR with normal PASP)** because the overfilled RV pushes the septum leftward at end-diastole, but once systole begins the much higher LV systolic pressure (120 vs 25 mmHg) snaps the septum back into a circle! **SYSTOLIC-PREDOMINANT (or pan-cycle) D-SHAPING (systolic EI >1.1) indicates RV PRESSURE OVERLOAD (Pulmonary Hypertension / RVOT obstruction / PE)** because near-systemic RV systolic pressure pushes the septum leftward even at peak systole!',
      'Eccentricity index D1 is measured parallel to the interventricular septum and D2 perpendicular to it',
      'Systolic septal flattening has no prognostic value in pulmonary arterial hypertension',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Exact opposite! **Diastole only = VOLUME overload**; **Systole (or both) = PRESSURE overload**!',
      'Incorrect: Normal circular LV has **EI = 1.0** (`<=1.1`); **EI >1.1** is abnormal!',
      'Correct: **Diastole-only D-shape (re-rounds in systole) = RV VOLUME OVERLOAD (ASD, PR, TR)**; **Systolic D-shape (systolic EI >1.1) = RV PRESSURE OVERLOAD (PH, PS, PE)**!',
      'Incorrect: Exact opposite! **D2** is the diameter **PARALLEL** to the flattened septum and **D1** is the diameter **PERPENDICULAR** to the septum (`EI = D2 / D1 > 1.1` when flattened)!',
      'Incorrect: An elevated systolic/diastolic **LV Eccentricity Index (>1.1–1.2)** is a formal Category A PH echo marker (ESC/ERS 2022) and independently predicts adverse outcomes!',
    ],
    correctAnswerExplanation:
      'Inspecting the **TIMING of the PSAX "D-shaped LV"** instantaneously separates **RV Volume Overload** from **RV Pressure Overload** (**ASE 2025 / ESC-ERS 2022**):\n- **LV Eccentricity Index**: `EI = D2 (parallel to septum) / D1 (perpendicular to septum)` measured at the mid-LV papillary muscle PSAX level (**Normal = 1.0; Abnormal >1.1**).\n- **Pure RV Volume Overload** (ASD, anomalous pulmonary venous return, free PR, isolated severe TR with normal PASP): Septum flattens in **END-DIASTOLE** (`diastolic EI >1.1`) and **RE-ROUNDS into a circle during SYSTOLE** (`systolic EI ~1.0`) because LV systolic pressure far exceeds RV systolic pressure.\n- **RV Pressure Overload** (PAH, CTEPH, acute PE, severe PS): Septum flattens **prominently in END-SYSTOLE** (`systolic EI >1.1`) — and often remains flattened in diastole too once RV fails and RVEDP rises (combined pressure + volume overload)!',
    pathophysiology:
      'The interventricular septum behaves as a compliant pressure membrane moving down the trans-septal pressure gradient (`LV − RV`): elevated RVEDP/volume bows it leftward in diastole, whereas elevated RVSP bows it leftward in systole.',
    diagnosticReasoningPathway:
      'Spot D-shaped LV in PSAX -> step frame-by-frame through diastole vs end-systole -> diastole-only = look for ASD/TR/PR (volume overload); end-systolic flattening = RV pressure overload (check TRV, RVOT AT/notching, PV gradient)!',
    clinicalManagementImplications:
      'Immediately alerts the clinician to hunt for an occult left-to-right shunt (ASD / sinus venosus / PAPVR) when a dilated RV shows pure diastolic-only septal flattening.',
    examinationPearl:
      '**PSAX D-Shape Timing Rule**: **Diastole ONLY** (re-rounds in systole) = **RV VOLUME overload** (ASD, TR, PR)! **Systole** (systolic `EI = D2/D1 >1.1`) = **RV PRESSURE overload** (PH, PE, PS)!',
    commonExaminationTrap:
      'Seeing a dilated RV and diastolic D-shaped septum and immediately blaming pulmonary hypertension when PASP is normal and the patient has an undiagnosed sinus venosus ASD!',
    guidelineComparisonNotes:
      'ESC/ERS 2022 PH Guidelines list LV Eccentricity Index >1.1 in systole and/or diastole as a Category A echocardiographic sign of PH.',
    limitationsOfSingleViewOrData:
      'Oblique PSAX cuts can artificially distort LV circularity; always confirm true short-axis circular alignment at the mid-papillary level.',
    guidelineIds: ['ase-2025-right-heart-ph', 'esc-ers-2022-ph'],
  }),

  buildEchoExpansionQuestion({
    num: 87,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'RV function and pulmonary hypertension',
    title: 'Estimating Mean & Diastolic Pulmonary Artery Pressures from Pulmonary Regurgitation CW Doppler & Right Atrial Pressure from IVC (ASE 2025)',
    category: 'Pulmonary hypertension',
    subcategory: 'PR Doppler PA pressures and IVC RAP',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '63-year-old female with limited TR jet but a crisp complete pulmonary regurgitation (PR) CW Doppler envelope',
    medicalHistory: 'Systemic lupus erythematosus with dyspnoea; TR jet is incomplete, but PR CW Doppler and subcostal IVC views are crystal clear.',
    clinicalExamination: 'BP 118/72 mmHg, HR 78 bpm, loud P2, mildly elevated JVP.',
    investigations: [{ parameter: 'PR CW Doppler & Subcostal IVC', siValue: 'PR EARLY-diastolic peak velocity = 3.0 m/s; PR END-diastolic velocity = 2.0 m/s; Subcostal IVC = 23 mm with <20% collapse on sharp sniff (RAP estimated = 15 mmHg)' }],
    clinicalVignette:
      'In a 63-year-old woman with an incomplete TR jet, a crisp pulmonary regurgitation CW Doppler envelope shows **early-diastolic peak PR velocity = 3.0 m/s** and **end-diastolic PR velocity = 2.0 m/s**. Her subcostal **IVC measures 23 mm with <20% sniff collapse** (estimated **RAP = 15 mmHg**). Using **ASE 2025 Right Heart formulas**, what are her **estimated Mean Pulmonary Artery Pressure (mPAP)** and **Pulmonary Artery Diastolic Pressure (PADP)**?',
    options: [
      'mPAP = 25 mmHg and PADP = 18 mmHg',
      'mPAP = 36 mmHg and PADP = 16 mmHg (forgetting to add RAP)',
      'PR early-diastolic velocity estimates systolic PAP, and end-diastolic velocity estimates mPAP',
      '**mPAP = 51 mmHg (`4 × 3.0² + 15 = 36 + 15 = 51 mmHg`) AND PADP = 31 mmHg (`4 × 2.0² + 15 = 16 + 15 = 31 mmHg`)!** Per **ASE 2025 Right Heart Guidelines**: **(1) Early-diastolic peak PR velocity estimates mPAP (`4 × V_PR_early² + RAP`)** (remember early PR velocity `>2.2 m/s` is also an ESC/ERS 2022 Category B PH sign!); **(2) End-diastolic PR velocity estimates PADP (`4 × V_PR_end² + RAP`)**; and **(3) Standard ASE IVC RAP tiers** are **3 mmHg** (`<=2.1 cm` & `>50%` sniff collapse), **8 mmHg** (indeterminate), and **15 mmHg** (`>2.1 cm` & `<50%` sniff collapse)!',
      'In mechanically ventilated patients on positive-pressure PEEP, IVC dilatation >2.1 cm with <50% collapse reliably equals RAP 15 mmHg',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: Applying `4v² + RAP` gives `4(9) + 15 = 51 mmHg` for mPAP and `4(4) + 15 = 31 mmHg` for PADP!',
      'Incorrect: Classic exam error — you MUST **ADD RAP (15 mmHg)** to `4v²` for both mPAP (`36 + 15 = 51`) and PADP (`16 + 15 = 31`)!',
      'Incorrect: **Early-diastolic peak PR velocity** approximates **MEAN PAP (mPAP)**, and **end-diastolic PR velocity** approximates **DIASTOLIC PAP (PADP)**!',
      'Correct: **`mPAP = 4 × V_PR_early² + RAP = 36 + 15 = 51 mmHg`** and **`PADP = 4 × V_PR_end² + RAP = 16 + 15 = 31 mmHg`**! And standard ASE IVC RAP tiers are **3 / 8 / 15 mmHg**!',
      'Incorrect: **Positive-pressure mechanical ventilation (PEEP)** passively distends the IVC and abolishes normal inspiratory collapse — making standard IVC RAP criteria **UNRELIABLE** in ventilated patients (use hepatic vein Doppler / tricuspid E/e′ or direct CVP line instead)!',
    ],
    correctAnswerExplanation:
      'When TR CW Doppler is absent or suboptimal, **Pulmonary Regurgitation (PR) CW Doppler** directly estimates both **mPAP** and **PADP** (**ASE 2025 Right Heart Guidelines**):\n1. **Mean PAP (mPAP)**: `4 × (Early-Diastolic Peak PR Velocity)² + RAP` -> Here `4 × 3.0² + 15 = 51 mmHg`! (Note: `Early PR velocity >2.2 m/s` alone is a formal ESC/ERS 2022 Category B PH sign!)\n2. **Pulmonary Artery Diastolic Pressure (PADP)**: `4 × (End-Diastolic PR Velocity)² + RAP` -> Here `4 × 2.0² + 15 = 31 mmHg`! (Remember: in the absence of high PVR/pre-capillary PH, PADP approximates LA pressure/PCWP!)\n3. **ASE IVC RAP Estimation (spontaneously breathing patients)**:\n   - IVC `<=2.1 cm` & `>50%` sniff collapse -> **3 mmHg** (range 0–5)\n   - Indeterminate (one normal, one abnormal) -> **8 mmHg** (range 5–10; check secondary signs: hepatic vein S<D, tricuspid E/e′ >6, restrictive RV filling -> upgrade to 15!)\n   - IVC `>2.1 cm` & `<50%` sniff collapse -> **15 mmHg** (range 10–20; if completely non-collapsing with hepatic vein systolic reversal -> up to 20 mmHg).\n   - **Caveat**: Invalid in **mechanically ventilated patients (PEEP)** and **young endurance athletes** (athletes often have dilated IVC >2.1 cm with completely normal RAP)!',
    pathophysiology:
      'At the start of diastole, PA pressure closely approximates mean PA pressure while RV diastolic pressure nears RAP; by end-diastole, PA pressure reaches PADP against RVEDP (≈RAP).',
    diagnosticReasoningPathway:
      'Interrogate PR CW envelope in PSAX -> measure early-diastolic peak velocity (mPAP) and end-diastolic velocity (PADP) -> estimate RAP from subcostal IVC (if spontaneously breathing) -> compute `4v² + RAP`.',
    clinicalManagementImplications:
      'Provides quantitative mPAP and PADP even when TR Doppler is unmeasurable, guiding RHC referral and fluid/diuretic management.',
    examinationPearl:
      '**PR CW Doppler Pressures**: **mPAP = `4 × V_PR_early² + RAP`**; **PADP = `4 × V_PR_end² + RAP`**! **ASE IVC RAP**: **3 / 8 / 15 mmHg** (2.1 cm & 50% sniff rules — **UNRELIABLE in ventilated PEEP patients & young athletes**)!',
    commonExaminationTrap:
      'Forgetting to add RAP (+15 mmHg) to `4v²`, or applying spontaneous-breathing IVC sniff rules to an intubated ICU patient on PEEP 12 cmH2O.',
    guidelineComparisonNotes:
      'ASE 2025 Right Heart Guidelines refine IVC RAP grading (incorporating hepatic vein Doppler and tricuspid E/e′ in indeterminate cases) and uphold PR Doppler mPAP/PADP formulas.',
    limitationsOfSingleViewOrData:
      'Free/severe PR (e.g. post-ToF repair) invalidates PADP estimation due to rapid PA–RV equalisation, and off-axis alignment underestimates velocities.',
    guidelineIds: ['ase-2025-right-heart-ph', 'esc-ers-2022-ph'],
  }),

  buildEchoExpansionQuestion({
    num: 88,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'RV function and pulmonary hypertension',
    title: 'Acute Right Ventricular Myocardial Infarction (Inferior STEMI) — Echo Features, Hypotension Mechanics & Preload-Sensitive Management',
    category: 'Acute coronary syndromes',
    subcategory: 'Right ventricular myocardial infarction',
    difficulty: 'Advanced',
    questionType: 'Emergency and acute management',
    guidelineFramework: 'ESC',
    patientDemographics: '64-year-old male with acute inferior STEMI (ST elevation in II, III, aVF and V4R), hypotension (BP 82/52 mmHg), clear lungs, and raised JVP',
    medicalHistory: 'Acute proximal RCA occlusion prior to primary PCI; developed profound hypotension after a single sublingual GTN spray in the ambulance.',
    clinicalExamination: 'BP 82/52 mmHg, HR 58 bpm, JVP +10 cm with Kussmaul sign, completely clear lung fields.',
    investigations: [{ parameter: 'Emergency Bedside TTE', siValue: 'Dilated akinetic RV free wall with TAPSE 9 mm and RV FAC 22%; Inferior/inferoseptal LV hypokinesia (LVEF 48%); Dilated non-collapsing IVC (24 mm); Mild-moderate TR with low TR gradient (24 mmHg); Normal pericardium (no effusion); Agitated saline bubble study reveals intermittent right-to-left shunting across a PFO' }],
    clinicalVignette:
      'A 64-year-old man with acute inferior STEMI (V4R ST elevation) crashes to BP 82/52 mmHg after sublingual GTN with **clear lungs and elevated JVP (+10 cm)**. Bedside TTE shows a **dilated akinetic RV free wall (TAPSE 9 mm, FAC 22%)**, preserved LV systolic function (LVEF 48%), **dilated non-collapsing IVC**, **low TR gradient (24 mmHg)**, and no pericardial effusion. What **two acute echo complications** must you specifically screen for in RV infarction, and what is the **haemodynamic management**?',
    options: [
      'Administer intravenous frusemide and nitroglycerin infusion immediately to decompress the elevated JVP',
      '**ACUTE RIGHT VENTRICULAR INFARCTION (proximal RCA occlusion)!** Screen immediately on bedside echo for: **(1) Acute right-to-left shunting across a PFO/ASD** (elevated RAP > LAP causes **refractory hypoxaemia** unresponsive to oxygen — test with agitated saline bubbles!), and **(2) Coexistent mechanical complications** (acute VSD, posteromedial papillary muscle rupture, or free-wall rupture/tamponade)! Management: **STRICTLY AVOID vasodilators/nitrates and diuretics**, give **careful IV isotonic fluid boluses** (guided by echo/haemodynamics — avoid over-distension!), **early inotropes (dobutamine) if shock persists**, **maintain AV synchrony (pacing if bradycardia/CHB)**, and **IMMEDIATE PRIMARY PCI of the proximal RCA**!',
      'A low TR gradient (24 mmHg) proves the RV is functioning normally',
      'High-volume aggressive diuresis improves LV preload in RV infarction',
      'Right ventricular myocardium never recovers systolic function even after successful primary PCI',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: **Nitrates and diuretics are LETHAL in acute RV MI** — crashing RV preload empties the left ventricle and collapses cardiac output!',
      'Correct: In **acute RV MI**: check echo for **PFO right-to-left shunt (refractory hypoxia)** and **post-MI mechanical complications**; **AVOID nitrates/diuretics**, optimise **preload carefully (avoid excessive RV over-distension -> septal shift!)**, maintain **AV synchrony**, start **dobutamine** if needed, and perform **EMERGENT PRIMARY PCI**!',
      'Incorrect: A **low TR gradient (24 mmHg)** in acute RV MI reflects the **failing ischaemic RV’s inability to generate systolic pressure** — NOT normal RV function!',
      'Incorrect: Diuresis drains RV preload and worsens LV underfilling and shock!',
      'Incorrect: Unlike LV myocardium, the **RV is remarkably resilient to ischaemic stunning** and frequently achieves **dramatic functional recovery** within days-to-weeks after prompt RCA reperfusion!',
    ],
    correctAnswerExplanation:
      '**Acute RV Myocardial Infarction** complicates 30–50% of inferior STEMIs (proximal RCA occlusion proximal to RV marginal branches) (**ESC 2023 ACS / ACC-AHA 2025 ACS**):\n- **Classic Clinical Triad**: **Hypotension + Clear lungs + Elevated JVP (Kussmaul sign)** (precipitated catastrophically by GTN/morphine/diuretics!).\n- **Key Bedside Echo Findings**: Dilated hypokinetic/akinetic RV free wall, **low TAPSE (<14 mm) & low FAC (<30%)**, **dilated plethoric IVC**, **low TR gradient** (failing RV pump, NOT high PASP — differentiates from acute PE!), preserved/mildly reduced LV EF with inferior wall motion abnormality. Always **rule out tamponade, VSD, papillary muscle rupture**, and if **refractory hypoxaemia** is present, inject **agitated saline** to detect **acute right-to-left PFO shunting**!\n- **Management**: **Emergent Primary PCI** + **NO nitrates/diuretics** + **judicious fluid challenge** (stop if CVP >15 mmHg or septal shift worsens LV filling!) + **dobutamine/noradrenaline** + **AV sequential pacing** if heart block/bradycardia!',
    pathophysiology:
      'Loss of RV systolic pumping turns the RV into a passive conduit; LV filling depends entirely on high right-sided venous filling pressure and intact atrial kick (AV synchrony), while excessive RV dilation bows the septum leftward and compresses the LV.',
    diagnosticReasoningPathway:
      'Inferior STEMI + shock + clear lungs -> bedside TTE confirms RV dilation/akinesia + low TR gradient + rules out tamponade/VSD/MR -> check bubble study if hypoxic -> emergent RCA PCI + preload/AV-synchrony/inotrope support.',
    clinicalManagementImplications:
      'Rapid recognition prevents fatal nitrate/diuretic administration and restores RV perfusion rapidly via primary PCI.',
    examinationPearl:
      '**Acute RV MI**: **Hypotension + Clear lungs + High JVP** -> Echo shows **dilated akinetic RV + LOW TR gradient** (vs acute PE 60/60 sign!) -> **NO nitrates/diuretics**, **judicious fluid + AV synchrony + Primary PCI**! Refractory hypoxia -> **Bubble study for PFO R->L shunt**!',
    commonExaminationTrap:
      'Administering IV frusemide because the JVP is high and the IVC is 24 mm non-collapsing — precipitating immediate cardiac arrest in acute RV infarction!',
    guidelineComparisonNotes:
      'ESC 2023 ACS and ACC/AHA 2025 ACS Guidelines both highlight urgent reperfusion, avoidance of preload-reducing agents, and cautious volume loading in RV MI.',
    limitationsOfSingleViewOrData:
      'Remember that excessive fluid loading (>1–2 L) in RV MI can over-distend the RV inside the fixed pericardium, worsening leftward septal shift and paradoxically lowering cardiac output — reassess serially with bedside echo!',
    guidelineIds: ['esc-2023-acs', 'acc-aha-2025-acs', 'ase-2025-right-heart-ph'],
  }),

  buildEchoExpansionQuestion({
    num: 89,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'RV function and pulmonary hypertension',
    title: 'Differentiating Pre-Capillary PH vs Post-Capillary PH (HFpEF / Group 2) Using the Echocardiographic H2FPEF / Left-Heart Phenotype Score',
    category: 'Pulmonary hypertension',
    subcategory: 'Pre-capillary vs post-capillary PH echo clues',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '71-year-old obese hypertensive female with AF, dyspnoea, TRV 3.6 m/s, and LVEF 60% referred for suspected PAH',
    medicalHistory: 'BMI 34 kg/m², hypertension, paroxysmal AF, type 2 diabetes; referred to PH clinic for consideration of PAH vasodilator therapy.',
    clinicalExamination: 'BP 146/84 mmHg, HR 78 bpm, mild bilateral ankle oedema.',
    investigations: [{ parameter: 'TTE Left vs Right Heart Phenotype', siValue: 'LVEF = 60%, Concentric LVH (septum 13 mm), Severely dilated LA (LAVI = 48 mL/m²), Mitral E/e′ = 17, Smooth un-notched RVOT PW Doppler (AT = 112 ms), Normal-sized RV (RV/LV ratio 0.82), Peak TRV = 3.6 m/s (estimated sPAP = 60 mmHg)' }],
    clinicalVignette:
      'A 71-year-old obese hypertensive woman with AF is referred for "PAH" based on **TRV 3.6 m/s (sPAP 60 mmHg)** and normal LVEF (60%). However, TTE reveals **concentric LVH**, **LAVI 48 mL/m²**, **E/e′ 17**, **normal RV/LV ratio (0.82)**, and a **smooth, un-notched RVOT PW Doppler (AT 112 ms)**. Which PH haemodynamic phenotype does echo strongly favour, and why is starting **empiric Group 1 PAH vasodilators (e.g. endothelin receptor antagonists / PDE5i)** dangerous here?',
    options: [
      'Group 1 Idiopathic PAH — start ambrisentan + tadalafil immediately without RHC',
      '**GROUP 2 POST-CAPILLARY PULMONARY HYPERTENSION DUE TO HFpEF (Left Heart Disease)!** Echo features favouring **Post-Capillary (Group 2) PH** over Pre-Capillary (Group 1/4) PH are: **LA enlargement (LAVI >34–40 mL/m²)**, **elevated E/e′ (>14)**, **concentric LVH**, **LV > RV size (RV/LV <1.0)**, **absence of RVOT mid-systolic notching**, and **leftward bowing of the interatrial septum (LA > RA)**! Per **ESC/ERS 2022 PH Guidelines**, **Group 1 PAH vasodilators are NOT recommended (Class III — HARM!)** in Group 2 PH-LHD because dilating pulmonary arterioles floods an already stiff, high-pressure left atrium and precipitates **acute pulmonary oedema and fluid retention**! Treat the underlying **HFpEF (SGLT2i, diuretics, BP/AF/weight control)**!',
      'Chronic thromboembolic pulmonary hypertension (Group 4) because LAVI is 48 mL/m²',
      'Rightward bowing of the interatrial septum (RA -> LA) is typical of isolated HFpEF',
      'E/e′ >14 is a classic diagnostic hallmark of Group 1 idiopathic PAH',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Giving **PAH vasodilators (ERA/prostacyclin/PDE5i)** to Group 2 HFpEF-PH is **Class III (Harm)** — causing fluid retention, pulmonary oedema, and increased mortality!',
      'Correct: **Big LA (LAVI 48) + High E/e′ (17) + Concentric LVH + Small/Normal RV (RV/LV <1.0) + Un-notched RVOT** = classic **Group 2 Post-Capillary PH (HFpEF)**! Never give empiric PAH drugs -> treat **HFpEF** (and perform RHC only if severe/combined pre-and-post-capillary PH suspected)!',
      'Incorrect: Pure CTEPH/PAH causes **normal/small LA**, **normal E/e′ (<10)**, **RV > LV dilatation**, **RA > LA bowing**, and **RVOT mid-systolic notching**!',
      'Incorrect: In **Group 2 PH (high LAP)**, the interatrial septum bows **LEFT-TO-RIGHT (LA -> RA)**; in **Group 1/4 pre-capillary PH (high RAP)**, it bows **RIGHT-TO-LEFT (RA -> LA)**!',
      'Incorrect: Pure Group 1 PAH typically has **LOW/NORMAL E/e′ (<8–10)** and an **underfilled, compressed small LV**!',
    ],
    correctAnswerExplanation:
      'Because **Group 2 PH (Left Heart Disease — especially HFpEF)** accounts for >65% of all PH encountered in echo labs, distinguishing **Pre-Capillary (Group 1/4)** vs **Post-Capillary (Group 2)** PH on TTE prevents dangerous misprescribing (**ESC/ERS 2022 / ASE 2025**):\n- **Favours Group 2 Post-Capillary PH (HFpEF)**: Older, HTN/AF/obesity/DM + **LAVI >34–40 mL/m²** + **E/e′ >14** + **Concentric LVH** + **LV > RV (RV/LV <1.0)** + **LA -> RA septal bowing** + **Smooth un-notched RVOT PW Doppler**.\n- **Favours Pre-Capillary PH (PAH / CTEPH)**: **Normal/small LA**, **low/normal E/e′ (<10)**, **RV > LV (RV/LV >1.0)**, **systolic D-shaped LV**, **RA -> LA septal bowing**, and **RVOT mid-systolic notching + AT <105 ms**.\n- **ESC/ERS 2022 Class III Warning**: **PAH-specific drugs are NOT recommended in Group 2 PH-LHD** (risk of pulmonary oedema & excess mortality)!',
    pathophysiology:
      'Elevated LA pressure from stiff HFpEF passively transmits backward into the pulmonary veins (IpcPH); pharmacologically dilating precapillary arterioles increases pulmonary capillary hydrostatic pressure and precipitates flash pulmonary oedema.',
    diagnosticReasoningPathway:
      'High TRV -> evaluate LA volume, E/e′, LVH, RV/LV ratio, interatrial septal bowing, and RVOT notching -> identify Group 2 HFpEF phenotype -> treat HFpEF aggressively and avoid empiric PAH vasodilators!',
    clinicalManagementImplications:
      'Protects elderly HFpEF patients from harmful off-label PAH drugs while optimising SGLT2i, decongestion, AF management, and cardiometabolic therapy.',
    examinationPearl:
      '**Post-Capillary (HFpEF) vs Pre-Capillary (PAH) Echo**: **HFpEF** = **Big LA + E/e′ >14 + LVH + RV/LV <1.0 + Un-notched RVOT** -> **NO PAH drugs (Class III Harm!)**! **PAH/CTEPH** = **Small LA + E/e′ <10 + RV/LV >1.0 + Mid-systolic RVOT notch**!',
    commonExaminationTrap:
      'Prescribing sildenafil or macitentan for an elderly AF/HFpEF patient with sPAP 60 mmHg without recognising Group 2 post-capillary PH.',
    guidelineComparisonNotes:
      'ESC/ERS 2022 PH Guidelines and ASE 2025 Right Heart Guidelines both emphasise structured echo phenotyping to separate Group 2 PH from Group 1 PAH before considering RHC or vasodilators.',
    limitationsOfSingleViewOrData:
      'Patients with HFpEF can develop secondary pulmonary vascular remodelling (Combined Post- and Pre-Capillary PH [CpcPH]: mPAP >20, PAWP >15, PVR >2 WU), requiring RHC if RV dysfunction or RVOT notching appears disproportionate.',
    guidelineIds: ['esc-ers-2022-ph', 'ase-2025-right-heart-ph', 'ase-2025-diastolic-function'],
  }),

  buildEchoExpansionQuestion({
    num: 90,
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Cardiomyopathies and strain',
    linkedEchoCaseId: 'echo_case_pilot_007',
    title: 'Hypertrophic Cardiomyopathy (HCM) — Diagnostic Wall Thickness Thresholds, Family Screening & ESC 2023 / AHA-ACC 2024 SCD Echo Risk Factors',
    category: 'Cardiomyopathies',
    subcategory: 'HCM diagnosis and SCD echo risk',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '38-year-old male referred after abnormal athletic ECG showing deep precordial T-wave inversions (linked authentic case: echo_case_pilot_007)',
    medicalHistory: 'Asymptomatic; father died suddenly at age 44; normotensive (BP 118/72 mmHg).',
    clinicalExamination: 'BP 118/72 mmHg, HR 62 bpm, prominent forceful apical impulse, soft systolic murmur increasing on standing.',
    investigations: [{ parameter: 'PLAX & PSAX Maximal Wall Thickness', siValue: 'Asymmetric basal anteroseptal hypertrophy measuring 26 mm in end-diastole (`echo_case_pilot_007`) vs posterior wall 10 mm; LA diameter = 47 mm; Resting LVOT gradient = 22 mmHg (rises to 62 mmHg on Valsalva); LVEF = 68%' }],
    clinicalVignette:
      'On this authentic parasternal long-axis echocardiogram (`echo_case_pilot_007`) demonstrating asymmetric septal hypertrophy in a normotensive 38-year-old man whose father died suddenly, maximal end-diastolic wall thickness measures **26 mm** (posterior wall 10 mm), LA diameter is **47 mm**, and Valsalva LVOT gradient is **62 mmHg**. What are the **diagnostic LV wall thickness thresholds for HCM** (proband vs first-degree relative), and which **THREE core echocardiographic variables** enter the **ESC HCM Risk-SCD calculator**?',
    options: [
      'HCM diagnosis requires >=20 mm in all individuals; LV wall thickness is not part of SCD risk stratification',
      'Always measure septal thickness in end-systole including the right ventricular moderator band',
      '**DIAGNOSTIC THRESHOLDS (ESC 2023 Cardiomyopathies / AHA-ACC 2024 HCM): Unexplained maximal end-diastolic LV wall thickness >=15 mm in a proband (or >=13 mm in a first-degree relative of an HCM patient / pathogenic sarcomere mutation carrier)!** The **THREE core echocardiographic variables** in the **ESC HCM Risk-SCD 5-year calculator** are: **(1) Maximal LV wall thickness** (remember **>=30 mm** is a major massive-LVH SCD marker!), **(2) Left atrial diameter (PLAX AP diameter)**, and **(3) Maximal resting or Valsalva-provoked LVOT gradient** (plus AHA/ACC 2024 adds **LV apical aneurysm** and **LVEF <50% [end-stage HCM]** as major SCD risk markers)!',
      'LA diameter is excluded from the ESC HCM Risk-SCD calculator',
      'Resting LVOT gradient <30 mmHg excludes obstructive HCM without needing Valsalva or exercise provocation',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Diagnostic cut-off is **>=15 mm** in an unexplained adult proband and **>=13 mm** in a first-degree relative/gene carrier!',
      'Incorrect: Measure wall thickness strictly in **END-DIASTOLE** (orthogonal to the wall in PSAX/PLAX) and **EXCLUDE RV trabeculations, moderator band, and crista supraventricularis** (which falsely overestimate septal thickness)!',
      'Correct: **>=15 mm** (proband) / **>=13 mm** (1st-degree relative)! The **3 ESC HCM Risk-SCD echo variables** are **Maximal LV wall thickness**, **LA diameter**, and **Maximal LVOT gradient (rest or Valsalva)** — plus **apical aneurysm** and **LVEF <50%**!',
      'Incorrect: **LA anterior-posterior diameter (mm)** is one of the 7 mandatory inputs in the ESC HCM Risk-SCD calculator!',
      'Incorrect: Up to **35–40% of obstructive HCM patients** have resting gradients <30 mmHg and only manifest **latent obstruction (>=30–50 mmHg)** during **Valsalva, standing, or post-prandial/exercise stress echo**!',
    ],
    correctAnswerExplanation:
      '**Hypertrophic Cardiomyopathy (HCM) Echocardiographic Essentials (ESC 2023 / AHA-ACC 2024)**:\n- **Diagnostic Threshold**: Unexplained end-diastolic maximal LV wall thickness **`>=15 mm`** in any myocardial segment (**`>=13 mm`** in first-degree relatives or pathogenic variant carriers), measured perpendicular to the wall in PSAX/PLAX **excluding RV trabeculations / moderator band**!\n- **Mandatory Provocation**: If resting LVOT gradient `<50 mmHg`, ALWAYS perform **Valsalva, squat-to-stand, and (if symptomatic) exercise stress echo** (NEVER dobutamine — non-physiological false positives!). **Obstruction = >=30 mmHg**; **Invasive septal reduction / myosin-inhibitor treatment threshold = >=50 mmHg with symptoms**!\n- **Echo SCD Risk Markers**:\n  - **ESC HCM Risk-SCD (3 echo inputs)**: **Max LV wall thickness** (massive `>=30 mm`), **LA diameter**, **Max LVOT gradient**.\n  - **Additional Major Echo/CMR Risk Enhancers (AHA-ACC 2024 & ESC 2023)**: **LV apical aneurysm**, **LVEF <50% ("burned-out" end-stage HCM)**, and **extensive LGE >=15% on cardiac MRI**!',
    pathophysiology:
      'Sarcomeric gene mutations (MYH7, MYBPC3) induce asymmetric myocyte disarray, hypertrophy, interstitial fibrosis, microvascular ischaemia, and mitral apparatus elongation causing dynamic LVOT obstruction and arrhythmogenic substrate.',
    diagnosticReasoningPathway:
      'Measure maximal end-diastolic wall thickness across all segments (base to apex — watch for apical HCM!) -> check resting + Valsalva/exercise LVOT gradient -> measure LA diameter, LVEF, and hunt for apical aneurysm -> pair with CMR (LGE >=15%) & Holter for SCD risk stratification.',
    clinicalManagementImplications:
      'Guides primary prevention ICD implantation (ESC >=6% 5-year risk or AHA-ACC major risk factors), first-degree family screening, and symptomatic therapy (beta-blocker/verapamil -> mavacamten or septal reduction).',
    examinationPearl:
      '**HCM Echo Numbers**: Diagnosis **>=15 mm** (**>=13 mm** in 1st-degree relative)! **3 ESC Risk-SCD Echo Inputs**: **Max Wall Thickness (>=30 mm!)**, **LA Diameter**, **Max LVOT Gradient (rest/Valsalva)** — plus **Apical Aneurysm** & **LVEF <50%**!',
    commonExaminationTrap:
      'Including the right ventricular moderator band or right-sided septal trabeculations in PLAX/PSAX septal thickness measurements — falsely creating "massive hypertrophy >=30 mm"!',
    guidelineComparisonNotes:
      'ESC 2023 Cardiomyopathies and AHA/ACC 2024 HCM Guidelines both endorse >=15/13 mm cut-offs, mandatory physiological provocation (never dobutamine), apical aneurysm/LVEF <50% risk enhancers, and CMR LGE >=15%.',
    limitationsOfSingleViewOrData:
      'Standard unenhanced TTE misses up to 30–40% of apical HCM and small apical aneurysms — always administer ultrasound enhancing agent (contrast) and/or obtain CMR if apex is suboptimal!',
    guidelineIds: ['esc-2023-cardiomyopathies', 'aha-acc-2024-hcm'],
  }),

  buildEchoExpansionQuestion({
    num: 91,
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Cardiomyopathies and strain',
    linkedEchoCaseId: 'echo_case_pilot_008',
    title: 'Mid-Ventricular Obstructive HCM with LV Apical Aneurysm — Contrast Echo Detection, Paradoxical Diastolic Jet & Thromboembolic / SCD Risk',
    category: 'Cardiomyopathies',
    subcategory: 'HCM apical aneurysm and mid-ventricular obstruction',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'AHA/ACC',
    patientDemographics: '54-year-old male with HCM, monomorphic NSVT on Holter, and persistent ST elevation in V4–V6 despite normal coronary arteries (linked authentic case: echo_case_pilot_008)',
    medicalHistory: 'Known HCM with mid-ventricular obliteration; unenhanced TTE poorly visualised the apex, so ultrasound enhancing agent (UEA) was administered.',
    clinicalExamination: 'BP 124/76 mmHg, HR 68 bpm, sustained apical beat, soft mid-precordial systolic murmur.',
    investigations: [{ parameter: 'Contrast-Enhanced A2C & Mid-LV CW Doppler', siValue: 'Mid-ventricular hourglass muscular obliteration with a thin-walled, akinetic 2.4-cm LV APICAL ANEURYSM (`echo_case_pilot_008`) containing a small laminar mural thrombus; CW Doppler across mid-LV neck reveals a high-velocity systolic obstruction jet PLUS a PARADOXICAL EARLY-DIASTOLIC APEX-TO-BASE JET!' }],
    clinicalVignette:
      'On this authentic apical 2-chamber study (`echo_case_pilot_008`) showing mid-ventricular obstructive HCM with an **LV apical aneurysm**, ultrasound contrast unmasks a **2.4-cm thin-walled akinetic apical pouch with laminar thrombus**, and CW Doppler across the mid-LV neck shows a **paradoxical early-diastolic apex-to-base jet**. Why does that **paradoxical diastolic jet** occur, and what **TWO major clinical management imperatives** does an **HCM apical aneurysm** trigger under **AHA/ACC 2024 HCM & ESC 2023 Cardiomyopathies Guidelines**?',
    options: [
      'Apical aneurysms in HCM are benign congenital diverticula that require no anticoagulation or SCD assessment',
      'Beta-blockers are contraindicated in mid-ventricular HCM with apical aneurysm',
      'Unenhanced 2D TTE detects >95% of HCM apical aneurysms without needing contrast or CMR',
      '**PARADOXICAL EARLY-DIASTOLIC APEX-TO-BASE FLOW occurs because mid-ventricular systolic obliteration traps high-pressure blood inside the distal apical pouch during systole — when the muscular mid-LV neck finally relaxes in early diastole, sequestered high-pressure apical blood rockets backward toward the LV base!** An **HCM LV APICAL ANEURYSM** triggers TWO critical management actions: **(1) HIGH RISK OF SUDDEN CARDIAC DEATH / MONOMORPHIC VT -> MAJOR ICD INDICATION (AHA/ACC 2024 Class IIa primary prevention ICD; ESC 2023 major risk enhancer!)**, AND **(2) HIGH RISK OF APICAL THROMBUS & CARDIOEMBOLIC STROKE -> SYSTEMIC ANTICOAGULATION** (especially if thrombus visualised, or prophylactically considered in moderate/large dyskinetic aneurysms regardless of rhythm — remember **DOAC or VKA** when thrombus/AF present)!',
      'Surgical apical resection cures mid-ventricular HCM without addressing SCD risk',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: HCM apical aneurysm carries an annual **adverse event rate of ~5–10%/year** (SCD, sustained monomorphic VT from scarred aneurysmal rim, and cardioembolic stroke)!',
      'Incorrect: Beta-blockers (and disopyramide/verapamil) remain standard medical therapy to reduce mid-ventricular obstruction and ectopy!',
      'Incorrect: Standard **unenhanced TTE misses up to 40% of HCM apical aneurysms** due to apical near-field clutter/foreshortening — **UEA contrast echo or cardiac MRI** is mandatory whenever mid-ventricular hypertrophy or apical HCM is suspected!',
      'Correct: **Mid-LV systolic sequestration -> paradoxical early-diastolic apex-to-base jet**! **HCM Apical Aneurysm** = **(1) Major ICD consideration for SCD/VT** + **(2) Anticoagulation for thrombus/embolic stroke prevention**!',
      'Incorrect: Even after surgical/ablation procedures, scarred aneurysmal rims retain high arrhythmic risk requiring ICD evaluation.',
    ],
    correctAnswerExplanation:
      '**Mid-Ventricular Obstructive HCM with LV Apical Aneurysm** (authentic case `echo_case_pilot_008`) is one of the highest-yield specialist echo diagnoses (**AHA/ACC 2024 HCM / ESC 2023 Cardiomyopathies**):\n1. **Why Often Missed**: Apical near-field artefact hides small-to-medium pouches on unenhanced TTE (~40% miss rate!) -> ALWAYS use **UEA contrast** and confirm with **cardiac MRI** (which also maps dense circumferential transmural LGE around the aneurysm rim!).\n2. **Signature Doppler Clue**: Mid-LV hourglass narrowing -> systolic mid-cavity gradient + **PARADOXICAL EARLY-DIASTOLIC APEX-TO-BASE JET** (high-pressure blood trapped in the apex during systole escapes toward the base once the mid-LV neck relaxes!).\n3. **Dual High-Risk Management**:\n   - **SCD/VT Risk**: Dense fibrotic aneurysm rim generates re-entrant monomorphic VT -> **AHA/ACC 2024 Class IIa primary prevention ICD** (and major risk enhancer in **ESC 2023**!).\n   - **Thromboembolic Stroke Risk**: Akinetic pouch causes stasis/thrombus even in sinus rhythm -> **oral anticoagulation** (mandatory if thrombus seen; strongly considered prophylactically in larger aneurysms >=2 cm)!',
    pathophysiology:
      'Complete mid-ventricular systolic cavity obliteration creates an isolated high-pressure distal apical chamber; severe subendocardial microvascular ischaemia ("apical burn-out") thins and scars the apex into a dyskinetic aneurysm.',
    diagnosticReasoningPathway:
      'Mid-LV hypertrophy or apical ST elevation with normal coronaries -> administer UEA contrast in A4C/A2C/A3C -> interrogate mid-LV with CW Doppler (paradoxical diastolic jet) -> confirm with LGE-CMR -> evaluate for ICD and anticoagulation!',
    clinicalManagementImplications:
      'Transforms outcomes by preventing fatal monomorphic VT/SCD (ICD) and devastating embolic strokes (anticoagulation).',
    examinationPearl:
      '**HCM Apical Aneurysm**: Always use **UEA Contrast / CMR** (unenhanced TTE misses 40%!) + watch for **Paradoxical Early-Diastolic Apex-to-Base Jet**! Triggers **TWO big actions**: **(1) Primary prevention ICD evaluation** + **(2) Anticoagulation**!',
    commonExaminationTrap:
      'Clearing a patient with apical/mid-ventricular HCM as "low risk" on unenhanced TTE without contrast or CMR, missing an akinetic apical aneurysm and mural thrombus.',
    guidelineComparisonNotes:
      'AHA/ACC 2024 HCM lists LV apical aneurysm as a standalone Class IIa ICD indicator (irrespective of size, with larger >=2 cm carrying highest risk), while ESC 2023 integrates it alongside the HCM Risk-SCD score.',
    limitationsOfSingleViewOrData:
      'Cardiac MRI outperforms even contrast TTE for detecting small apical aneurysms (<1.5 cm), laminar apical thrombi, and quantifying scar burden (LGE >=15%).',
    guidelineIds: ['aha-acc-2024-hcm', 'esc-2023-cardiomyopathies'],
  }),

  buildEchoExpansionQuestion({
    num: 92,
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Cardiomyopathies and strain',
    linkedEchoCaseId: 'echo_case_pilot_009',
    title: 'Systolic Anterior Motion (SAM) in Obstructive HCM — Differentiating SAM-Mediated MR vs Intrinsic Primary Mitral Disease & CW Doppler Envelope Shape',
    category: 'Cardiomyopathies',
    subcategory: 'HCM SAM and mitral regurgitation jet direction',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'AHA/ACC',
    patientDemographics: '49-year-old female with obstructive HCM, loud systolic murmur, and severe mitral regurgitation referred for septal myectomy evaluation (linked authentic case: echo_case_pilot_009)',
    medicalHistory: 'NYHA III dyspnoea despite maximal metoprolol; resting LVOT gradient 74 mmHg with prominent SAM on PLAX (`echo_case_pilot_009`).',
    clinicalExamination: 'BP 122/74 mmHg, HR 60 bpm, harsh crescendo-decrescendo murmur at left sternal edge plus blowing apical systolic murmur.',
    investigations: [{ parameter: 'PLAX Colour & A5C CW Doppler', siValue: 'Prominent systolic anterior motion (SAM) of elongated anterior mitral leaflet contacting basal septum; Eccentric MR jet directed POSTERIORLY/LATERALLY along the posterior LA wall; A5C CW Doppler separates late-peaking "dagger-shaped" LVOT jet (peak 4.3 m/s, 74 mmHg) from holosystolic rounded higher-velocity MR jet (peak 5.8 m/s)' }],
    clinicalVignette:
      'On this authentic parasternal long-axis study (`echo_case_pilot_009`) showing **obstructive HCM with SAM**, the accompanying mitral regurgitation jet is directed **POSTERIORLY and LATERALLY** into the LA. What is the clinical significance of **MR jet direction** in obstructive HCM, and how do you avoid accidentally tracing the **MR CW Doppler jet** as the **LVOT gradient**?',
    options: [
      'A posteriorly directed MR jet in HCM indicates intrinsic anterior leaflet prolapse requiring routine mitral valve replacement during myectomy',
      'The LVOT jet starts earlier (during isovolumic contraction), peaks higher (>5.5 m/s), and has a rounded symmetrical bell shape compared with the MR jet',
      '**PURE SAM-MEDIATED MR IS CLASSICALLY DIRECTED POSTERIORLY AND LATERALLY** (because the elongated anterior mitral leaflet pulls forward toward the septum, opening a gap directed posteriorly behind the shorter posterior leaflet) — and **usually RESOLVES COMPLETELY after isolated septal myectomy or myosin inhibition (mavacamten) WITHOUT mitral valve replacement!** Conversely, an **ANTERIORLY or CENTRALLY directed MR jet** is a major red flag for **INTRINSIC PRIMARY MITRAL VALVE PATHOLOGY** (e.g. posterior leaflet prolapse/flail/chordal rupture) requiring concomitant mitral repair! On CW Doppler, the **LVOT jet** starts **AFTER IVCT**, has a **LATE-PEAKING CONCAVE "DAGGER" SHAPE**, and **lower peak velocity** than the **HOLOSYSTOLIC, SYMMETRICALLY ROUNDED, HIGHER-VELOCITY (>5–6 m/s) MR JET** (which begins right at mitral closure)!',
      'Tracing the MR jet instead of the LVOT jet underestimates the LVOT gradient',
      'SAM in HCM is caused solely by pure Venturi suction with no role for anterior flow drag or intrinsic mitral leaflet elongation',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Exact opposite! **POSTERIOR/LATERAL MR jet = pure SAM-mediated MR** (usually resolves with septal myectomy alone!); **ANTERIOR/CENTRAL MR jet = intrinsic primary MV pathology**!',
      'Incorrect: Exact opposite! The **MR jet** starts immediately at mitral closure (holosystolic, including IVCT/IVRT), is **rounded/bell-shaped**, and has a **HIGHER peak velocity** (`~5–6.5 m/s` reflecting `LVSP − LAP` where LVSP = `SBP + LVOT gradient`!)!',
      'Correct: **Posterior/lateral MR jet = SAM-mediated** (resolves with myectomy/mavacamten); **Anterior/central MR jet = intrinsic primary MV disease**! **LVOT jet = late-peaking "dagger"** vs **MR jet = holosystolic rounded higher-velocity**!',
      'Incorrect: Mistaking the **MR jet (e.g. 6.0 m/s -> 144 mmHg!)** for the LVOT jet **MASSIVELY OVERESTIMATES** the LVOT gradient (`LVSP − LAP` is far higher than `LVSP − Aortic pressure`!)!',
      'Incorrect: Modern 3D/4D fluid mechanics prove **FLOW DRAG** (systolic stream catching the posterior underside of elongated, anteriorly displaced mitral leaflets/papillary muscles!) is the **dominant hydrodynamic driver of SAM**, more than classic Venturi suction!',
    ],
    correctAnswerExplanation:
      'Evaluating **SAM and MR in Obstructive HCM** (authentic case `echo_case_pilot_009`) requires two crucial distinctions (**AHA/ACC 2024 / ESC 2023**):\n1. **MR Jet Direction Rule**:\n   - **Posterior / Posterolateral Jet**: Classic **SAM-mediated secondary MR** (anterior leaflet swept forward leaves a posterior coaptation funnel) -> usually resolves with **extended septal myectomy** (or **mavacamten**) alone — avoiding unnecessary MVR!\n   - **Anterior or Central Jet**: Red flag for **INTRINSIC PRIMARY MITRAL DISEASE** (e.g. P2 flail/prolapse, rheumatic, cleft) -> mandates pre-op TOE and concomitant surgical mitral valve repair!\n2. **CW Doppler Trap — Separating LVOT vs MR Jets**:\n   - **LVOT Jet**: Starts **after IVCT**, **concave upward, LATE-PEAKING "DAGGER" shape**, stops at aortic valve closure, peak velocity matches `LVOT gradient`.\n   - **MR Jet**: Starts **earlier (at MV closure)**, **longer duration (holosystolic)**, **symmetrical rounded bell contour**, and **MUCH HIGHER peak velocity** (often `5.5–6.5 m/s` because `LVSP = Brachial SBP + LVOT gradient`, so `120 + 74 − 15 = 179 mmHg` -> `~6.7 m/s`!). Use **PW Doppler step-up** to pinpoint the exact anatomical site of acceleration!',
    pathophysiology:
      'Anteriorly displaced papillary muscles and elongated mitral leaflets extend into the LVOT stream; systolic flow drag pushes the anterior leaflet against the septum, creating dynamic late-peaking outflow obstruction and posterior leaflet malcoaptation.',
    diagnosticReasoningPathway:
      'Confirm SAM in PLAX/A3C -> check MR jet direction (posterior = SAM vs anterior/central = intrinsic MV!) -> separate dagger LVOT jet from holosystolic higher-velocity MR jet on CW Doppler + confirm acceleration site with PW Doppler.',
    clinicalManagementImplications:
      'Prevents unnecessary prosthetic mitral valve replacement during septal myectomy and avoids catastrophic overestimation of LVOT gradients from MR jet contamination.',
    examinationPearl:
      '**HCM SAM Rules**: **Posterior MR jet** = pure **SAM** (resolves with myectomy!); **Anterior/Central MR jet** = **intrinsic MV disease**! **LVOT CW** = **late-peaking DAGGER**; **MR CW** = **longer, rounded, HIGHER velocity**!',
    commonExaminationTrap:
      'Measuring a 6.0 m/s holosystolic MR jet in A5C and reporting an "LVOT gradient of 144 mmHg" — sending a mildly obstructed patient for invasive septal reduction!',
    guidelineComparisonNotes:
      'AHA/ACC 2024 HCM and ESC 2023 Cardiomyopathies both highlight MR jet direction as essential pre-procedural planning before septal myectomy vs alcohol septal ablation.',
    limitationsOfSingleViewOrData:
      'When severe MR and LVOT jets overlap closely in A5C, rotate to A3C (apical long-axis) and use colour-guided CW/PW Doppler sweeps (or TOE) to separate the two signals cleanly.',
    guidelineIds: ['aha-acc-2024-hcm', 'esc-2023-cardiomyopathies'],
  }),

  buildEchoExpansionQuestion({
    num: 93,
    echoDomain: 'authentic_video_interpretation',
    echoCurriculumCategory: 'Cardiomyopathies and strain',
    linkedEchoCaseId: 'echo_case_pilot_010',
    title: 'Cardiac Myosin Inhibitor (Mavacamten) Echocardiographic Safety Protocol & Exercise Provocation of Latent Obstructive HCM',
    category: 'Cardiomyopathies',
    subcategory: 'Mavacamten echo monitoring and exercise provocation',
    difficulty: 'Specialist',
    questionType: 'Management and clinical decision-making',
    guidelineFramework: 'AHA/ACC',
    patientDemographics: '56-year-old female with symptomatic obstructive HCM initiated on mavacamten returning for scheduled week-12 surveillance TTE (linked authentic case: echo_case_pilot_010)',
    medicalHistory: 'Baseline exercise-provoked LVOT gradient 86 mmHg (`echo_case_pilot_010`), baseline LVEF 68%; started mavacamten 5 mg daily 12 weeks ago after beta-blocker intolerance.',
    clinicalExamination: 'BP 120/74 mmHg, HR 68 bpm, symptoms markedly improved (NYHA I), softer systolic murmur.',
    investigations: [{ parameter: 'Week-12 Mavacamten Surveillance TTE', siValue: 'Valsalva LVOT gradient improved from 86 -> 16 mmHg; HOWEVER, biplane Simpson LVEF dropped from 68% -> 47% (<50%)' }],
    clinicalVignette:
      'A 56-year-old woman with obstructive HCM (latent/exercise-provoked gradient 86 mmHg as illustrated in authentic case `echo_case_pilot_010`) started **mavacamten** 12 weeks ago. Her Valsalva gradient fell to 16 mmHg and she feels great, yet her **scheduled week-12 TTE shows biplane LVEF dropped from 68% to 47% (<50%)**. Per **AHA/ACC 2024 HCM & ESC 2023 Cardiomyopathies Guidelines (and REMS/SmPC mandatory echo monitoring)**, what is the **mandatory immediate action**?',
    options: [
      'Continue the same dose of mavacamten because her symptoms improved and LVEF is still >40%',
      'Increase mavacamten dose to drive the Valsalva gradient down to 0 mmHg',
      'Start dobutamine infusion to restore LVEF back above 55%',
      '**IMMEDIATELY INTERRUPT (HOLD) MAVACAMTEN FOR >=4 WEEKS UNTIL REPEAT TTE CONFIRMS LVEF RECOVERY >=50%!** Because **cardiac myosin inhibitors (mavacamten, aficamten)** directly reduce actin-myosin cross-bridge formation and systolic contractility, **mandatory periodic TTE monitoring of LVEF and Valsalva LVOT gradient** is required (initiation requires **LVEF >=55%**; **ANY drop in LVEF <50% mandates IMMEDIATE DRUG INTERRUPTION** for at least 4 weeks until repeat TTE confirms **LVEF >=50%**, then restart at a lower dose or permanently discontinue if LVEF <50% recurs at lowest dose)! Also remember: **Valsalva LVOT gradient <20 mmHg** on maintenance requires **dose reduction** (not escalation)!',
      'Exercise stress echocardiography should never be used to diagnose latent obstructive HCM',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: Continuing mavacamten when **LVEF <50%** risks progressive severe reversible/decompensated systolic heart failure — **LVEF <50% is an absolute mandatory HOLD trigger** regardless of how good the patient feels!',
      'Incorrect: **Valsalva LVOT gradient <20 mmHg** actually triggers **DOSE REDUCTION** (not increase!) to avoid overshooting into LVEF <50%!',
      'Incorrect: Dobutamine is contraindicated in HCM and unnecessary — simply **holding mavacamten** allows reversible LVEF recovery over ~4 weeks!',
      'Correct: **Mavacamten Echo Rules**: **Baseline LVEF >=55%** to initiate; **ANY LVEF <50% = MANDATORY IMMEDIATE HOLD** (re-check TTE in 4 weeks until LVEF >=50%); **Valsalva gradient <20 mmHg** -> step down dose! (And **exercise echo** is the gold standard to unmask latent obstruction >=50 mmHg in symptomatic HCM!)',
      'Incorrect: **Exercise stress echo** (`echo_case_pilot_010`) is **Class I recommended** in symptomatic HCM patients whose resting + Valsalva LVOT gradient is <50 mmHg!',
    ],
    correctAnswerExplanation:
      '**Cardiac Myosin Inhibitors (Mavacamten — EXPLORER-HCM / VALOR-HCM; ESC 2023 & AHA-ACC 2024 Class IIa/I second-line therapy in obstructive HCM)** rely directly on **serial echocardiography**:\n1. **Diagnostic Eligibility**: Resting, Valsalva, or **exercise stress echo** LVOT gradient **`>=50 mmHg`** (NEVER use dobutamine for provocation!) + symptomatic NYHA II–III + **baseline LVEF >=55%**.\n2. **Mandatory Echo Safety Rules (LVEF & Valsalva Gradient)**:\n   - **LVEF <50% AT ANY VISIT** -> **IMMEDIATE TEMPORARY INTERRUPTION** (hold >=4 weeks until repeat TTE confirms **LVEF >=50%**, then resume at next lower dose; discontinue permanently if LVEF <50% recurs on lowest dose!).\n   - **Valsalva LVOT Gradient <20 mmHg** (with LVEF >=50%) -> **Dose reduction** (avoid over-suppression!).\n   - **Regular echo surveillance**: Weeks 4, 8, 12 during initiation, then every 12 weeks during maintenance (plus after any dose change or intercurrent illness/CYP2C19/3A4 interacting drug)!',
    pathophysiology:
      'Mavacamten allosterically inhibits cardiac beta-myosin ATPase, reducing excessive actin-myosin cross-bridges (relieving hypercontractility and SAM/LVOT obstruction) — excess dosing depresses global LVEF reversibly.',
    diagnosticReasoningPathway:
      'Every mavacamten surveillance TTE -> measure biplane Simpson LVEF + Valsalva LVOT gradient -> if LVEF <50% -> HOLD drug immediately and schedule 4-week repeat TTE!',
    clinicalManagementImplications:
      'Prevents iatrogenic systolic heart failure while allowing safe non-invasive relief of symptomatic LVOT obstruction (avoiding septal reduction in >80% of VALOR-HCM patients).',
    examinationPearl:
      '**Mavacamten Echo Rules**: Start ONLY if **LVEF >=55%**; **ANY LVEF <50% = IMMEDIATE HOLD** (repeat TTE in 4 wks -> restart lower dose once >=50%)! **Valsalva gradient <20 mmHg** -> **step DOWN dose**!',
    commonExaminationTrap:
      'Leaving a patient on mavacamten at LVEF 47% because their LVOT gradient dropped beautifully from 86 to 16 mmHg and they feel asymptomatic.',
    guidelineComparisonNotes:
      'Both AHA/ACC 2024 HCM and ESC 2023 Cardiomyopathies Guidelines mandate strict echocardiographic LVEF monitoring (<50% hold rule) for cardiac myosin inhibitors.',
    limitationsOfSingleViewOrData:
      'Biplane Simpson (or 3D/contrast LVEF when endocardial borders are suboptimal) must be measured rigorously because small visual estimates around 50% determine drug continuation vs mandatory interruption.',
    guidelineIds: ['aha-acc-2024-hcm', 'esc-2023-cardiomyopathies'],
    trialReferenceIds: ['explorer-hcm-2020'],
  }),

  buildEchoExpansionQuestion({
    num: 94,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Cardiomyopathies and strain',
    title: 'Cardiac Amyloidosis — "Cherry-on-Top" Apical-Sparing Bull’s-Eye Strain Pattern, Relative Apical Longitudinal Strain (RELAPS >1.0) & Red-Flag Echo Triad',
    category: 'Cardiomyopathies',
    subcategory: 'Cardiac amyloidosis strain and echo red flags',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '73-year-old male with bilateral carpal tunnel release, lumbar spinal stenosis, low-voltage limb leads on ECG, and concentric LV wall thickness 16 mm',
    medicalHistory: 'Progressive HFpEF dyspnoea, orthostatic dizziness, prior bilateral carpal tunnel surgery and biceps tendon rupture.',
    clinicalExamination: 'BP 114/68 mmHg, HR 80 bpm, raised JVP, mild peripheral oedema.',
    investigations: [{ parameter: 'TTE & 2D Speckle-Tracking GLS Bull’s-Eye', siValue: 'Concentric biventricular wall thickening (IVS 16 mm, PW 15 mm, RV free wall 7 mm); Thickened interatrial septum & valves; Small pericardial effusion; LVEF = 54%, Grade III restrictive filling (E/A 2.6, e′ 4 cm/s); GLS = −10.8% with bright red apex (mean apical LS = −20%) and pale blue/pink base & mid segments (mean basal LS = −6%, mean mid LS = −9%) -> RELAPS = 20 / (6 + 9) = 1.33 (>1.0!)' }],
    clinicalVignette:
      'A 73-year-old man with bilateral carpal tunnel history and low-voltage ECG has **concentric biventricular thickening (16 mm, RV 7 mm)**, **Grade III restrictive filling (e′ 4 cm/s)**, preserved **LVEF 54%**, and a striking **"cherry-on-top" GLS bull’s-eye plot** (apical LS −20%, mid −9%, basal −6%, yielding **Relative Apical Longitudinal Strain [RELAPS] = 1.33**). What does **RELAPS >1.0** signify, what is the **EF-to-GLS ratio (`EFSR >4.1`)**, and what is the **MANDATORY FIRST diagnostic laboratory test** BEFORE ordering a **Tc-99m DPD/PYP bone scintigraphy scan**?',
    options: [
      'Apical-sparing strain confirms acute apical Takotsubo cardiomyopathy; order immediate Tc-99m PYP scan without blood tests',
      'Cardiac amyloidosis can be diagnosed definitively from speckled myocardial appearance on TTE alone without typing AL vs ATTR',
      '**APICAL-SPARING ("CHERRY-ON-TOP") STRAIN WITH RELAPS >1.0 (`mean apical LS / [mean basal LS + mean mid LS]`) AND ELEVATED EF-TO-GLS RATIO (`LVEF / |GLS| >4.1`, here `54 / 10.8 = 5.0`!) IS HIGHLY SPECIFIC (>85–90%) FOR CARDIAC AMYLOIDOSIS!** However, echo CANNOT distinguish lethal **AL (light-chain) amyloidosis** from **ATTR (transthyretin) amyloidosis**! Therefore, the **MANDATORY FIRST STEP BEFORE (or alongside) Tc-99m PYP/DPD/HMDP scintigraphy is MONOCLONAL PROTEIN SCREENING (Serum Free Light Chains [kappa/lambda ratio] + Serum AND Urine Immunofixation Electrophoresis [SPIE + UPIE]!)** — because up to **20–40% of AL amyloidosis patients have FALSE-POSITIVE Grade 2–3 bone scintigraphy uptake**, so misdiagnosing AL as ATTR without excluding monoclonal protein is a **FATAL ERROR**!',
      'Urine protein electrophoresis (UPEP) alone without immunofixation or serum free light chains reliably excludes AL amyloidosis',
      'Tafamidis is first-line treatment for AL light-chain cardiac amyloidosis',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: **Takotsubo** shows **APICAL BALLOONING / APICAL LOSS OF STRAIN** with **BASAL SPARING** (exact **INVERSE** of amyloidosis’s apical-sparing "cherry-on-top"!)!',
      'Incorrect: "Granular sparkling" myocardium is non-specific (seen in HCM, Fabry, ESRD, and harmonic imaging!) and echo NEVER separates AL from ATTR!',
      'Correct: **RELAPS >1.0** + **EFSR (`LVEF/|GLS|`) >4.1** + **concentric biventricular thickening + low e′ (<5 cm/s) + discordant low ECG voltage** = classic **Cardiac Amyloidosis**! **ALWAYS exclude AL amyloidosis FIRST with SFLC + Serum & Urine Immunofixation (SPIE/UPIE)** before interpreting Tc-99m PYP/DPD scintigraphy!',
      'Incorrect: Standard SPEP/UPEP misses up to 30% of AL cases! You MUST order all 3: **(1) Serum Free Light Chains (kappa/lambda)**, **(2) Serum Immunofixation (SPIE)**, AND **(3) Urine Immunofixation (UPIE)** (>99% sensitivity)!',
      'Incorrect: **Tafamidis / acoramidis / vutrisiran** treat **ATTR amyloidosis ONLY** — **AL amyloidosis** is a haematologic emergency requiring urgent **clone-directed chemotherapy (Dara-CyBorD)**!',
    ],
    correctAnswerExplanation:
      '**Cardiac Amyloidosis Echocardiography & Diagnostic Pathway (ASNC/SCMR 2019 / ESC 2023 Cardiomyopathies)**:\n- **Echo Red Flags**: Concentric LV thickening (`>=12 mm`) **discordant with low/normal ECG voltage**, **RV free-wall thickening (>5 mm)**, thickened interatrial septum & valves, biatrial enlargement, small pericardial effusion, **severely reduced TDI e′ (<5–6 cm/s)**, restrictive filling, and **Apical-Sparing ("Cherry-on-Top") 2D GLS**:\n  - **`RELAPS = Mean Apical LS / (Mean Basal LS + Mean Mid LS) > 1.0`**\n  - **`EFSR (EF-to-Strain Ratio) = LVEF / |GLS| > 4.1`**\n- **NON-NEGOTIABLE DIAGNOSTIC RULE**: Before declaring **non-invasive ATTR** via **Tc-99m PYP/DPD/HMDP scintigraphy (Perugini Grade 2–3)**, you **MUST EXCLUDE MONOCLONAL GAMMOPATHY / AL AMYLOIDOSIS** using ALL THREE tests: **Serum Free Light Chains (SFLC) + Serum Immunofixation (SPIE) + Urine Immunofixation (UPIE)**! If ALL 3 are negative AND Perugini Grade 2–3 uptake is present (confirmed on SPECT!) -> **non-biopsy diagnosis of ATTR** (then do **TTR gene sequencing** to separate **ATTRwt vs ATTRv**)! If ANY monoclonal protein is positive -> **haematology referral & tissue biopsy**!',
    pathophysiology:
      'Extracellular amyloid fibrils infiltrate predominantly the basal and mid LV myocardium (least at the apex), stiffening walls, destroying longitudinal basal shortening while preserving circumferential LVEF and apical strain until late disease.',
    diagnosticReasoningPathway:
      'Concentric thickening + low/normal ECG voltage + "cherry-on-top" RELAPS >1.0 + EFSR >4.1 -> order SFLC + SPIE + UPIE FIRST -> if negative + Grade 2–3 SPECT PYP/DPD -> ATTR confirmed (sequence TTR gene -> start tafamidis/acoramidis/vutrisiran)!',
    clinicalManagementImplications:
      'Prevents catastrophic misdiagnosis of rapidly fatal AL amyloidosis as indolent wild-type ATTR while enabling early disease-modifying ATTR therapy.',
    examinationPearl:
      '**Cardiac Amyloidosis Echo**: **"Cherry-on-Top" Apical Sparing** (`RELAPS >1.0`, `EF/GLS >4.1`, `e′ <5 cm/s`, RV >5 mm)! **MANDATORY FIRST STEP**: **SFLC + Serum & Urine Immunofixation** BEFORE calling PYP/DPD = ATTR (AL causes false-positive PYP)!',
    commonExaminationTrap:
      'Ordering a Tc-99m PYP scan directly, seeing Perugini Grade 2–3 uptake, and starting tafamidis WITHOUT checking SFLC/SPIE/UPIE — missing rapidly fatal AL amyloidosis!',
    guidelineComparisonNotes:
      'ESC 2023 Cardiomyopathies and ASNC/SCMR 2019 Amyloidosis Consensus strictly mandate SFLC + SPIE + UPIE to rule out AL before non-biopsy ATTR diagnosis.',
    limitationsOfSingleViewOrData:
      'Relative apical sparing can occasionally appear in severe aortic stenosis, ESRD, or hypertensive heart disease (lower specificity in isolation — always integrate clinical red flags, CMR T1/ECV, and laboratory/nuclear testing!).',
    guidelineIds: ['asnc-scmr-2019-amyloidosis-imaging', 'esc-2023-cardiomyopathies', 'eacvi-ase-2015-strain-standardization'],
    trialReferenceIds: ['attr-act-2018'],
  }),

  buildEchoExpansionQuestion({
    num: 95,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Cardiomyopathies and strain',
    title: 'Anderson-Fabry Disease Cardiomyopathy — Echo Phenocopy Clues (Papillary Muscle Hypertrophy, Inferolateral Strain Reduction) & CMR Native T1',
    category: 'Cardiomyopathies',
    subcategory: 'Fabry disease cardiomyopathy',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '44-year-old male with unexplained concentric LVH (16 mm), short PR interval (112 ms) on ECG, proteinuria, and neuropathic acroparesthesia',
    medicalHistory: 'Childhood burning foot pain, angiokeratomas, mild proteinuria, unexplained concentric LVH with normal BP.',
    clinicalExamination: 'BP 122/76 mmHg, HR 60 bpm, dark red punctate angiokeratomas in bathing-trunk distribution.',
    investigations: [{ parameter: 'TTE Strain & CMR T1', siValue: 'Concentric LVH (16 mm) with PROMINENT HYPERTROPHIED PAPILLARY MUSCLES; Preserved LVEF 62%; 2D GLS bull’s-eye shows FOCAL REDUCTION IN BASAL INFEROLATERAL STRAIN (−9% vs global −16%); CMR shows MARKEDLY LOW NATIVE T1 (860 ms at 1.5T) with mid-wall basal inferolateral LGE' }],
    clinicalVignette:
      'A 44-year-old normotensive man with unexplained concentric LVH (16 mm), short PR interval (112 ms), angiokeratomas, and proteinuria shows **prominently hypertrophied papillary muscles**, **focal basal inferolateral longitudinal strain loss (−9%)**, and **markedly LOW native T1 on CMR (860 ms)**. What is the diagnosis, what is the diagnostic confirmation test in **men vs women**, and why is **focal basal inferolateral strain loss / LGE** the classic regional signature?',
    options: [
      'Cardiac amyloidosis because native T1 is markedly low',
      'Hypertensive heart disease — no genetic or enzymatic testing is needed',
      'Athletes heart because papillary muscles are prominent',
      '**ANDERSON-FABRY DISEASE (X-linked alpha-galactosidase A [GLA] deficiency causing intracellular glycosphingolipid [Gb3] storage)!** Echo phenocopy red flags include **concentric LVH + disproportionate PAPILLARY MUSCLE HYPERTROPHY + preserved EF + FOCAL BASAL INFEROLATERAL STRAIN LOSS (matching classic basal inferolateral mid-wall fibrosis/LGE on CMR!)** + **low native T1 on CMR** (lipid/sphingolipid accumulation LOWERS T1 — opposite to amyloidosis, which markedly RAISES T1!)! Diagnostic confirmation: **Leukocyte/plasma alpha-Gal A enzyme activity + GLA gene sequencing in MEN**, whereas in **HETEROZYGOUS WOMEN enzyme activity is frequently NORMAL (random X-inactivation!) -> GLA GENETIC TESTING IS MANDATORY IN WOMEN!** Early diagnosis enables disease-modifying **Enzyme Replacement Therapy (agalsidase) or Migalastat**!',
      'Plasma alpha-galactosidase A enzyme activity alone reliably excludes Fabry disease in heterozygous females',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: **Amyloidosis** markedly **ELEVATES native T1 and ECV** (extracellular protein expansion!); **Fabry disease** markedly **LOWERS native T1** (intracellular lipid/Gb3 lowers T1!)!',
      'Incorrect: Normotensive concentric LVH + short PR + angiokeratomas + proteinuria + basal inferolateral strain loss + low native T1 = textbook **Fabry disease**, a **treatable HCM phenocopy**!',
      'Incorrect: Athlete’s heart never causes 16 mm concentric LVH, focal basal inferolateral strain loss/LGE, proteinuria, or low native T1!',
      'Correct: **Fabry disease** = **concentric LVH + prominent papillary muscles + basal inferolateral strain loss/LGE + LOW CMR native T1**! Confirm with **alpha-Gal A enzyme + GLA gene in men**, and **MANDATORY GLA GENE SEQUENCING in women** (enzyme levels are often normal in females)!',
      'Incorrect: Classic board trap — up to **40–60% of affected Fabry women have NORMAL alpha-Gal A enzyme levels** due to lyonisation (X-chromosome inactivation) -> **ALWAYS perform GLA gene testing in women**!',
    ],
    correctAnswerExplanation:
      '**Anderson-Fabry Disease** is the quintessential **treatable HCM phenocopy** (**ESC 2023 Cardiomyopathies Guidelines**):\n- **Red-Flag Clinical/ECG Clues**: X-linked inheritance (no male-to-male transmission!), childhood acroparesthesia, hypohidrosis, angiokeratomas, cornea verticillata, proteinuria/CKD, stroke, **short PR interval** (early) -> AV block/LVH.\n- **Echo & Strain Clues**: Concentric LVH, **disproportionate papillary muscle hypertrophy** (contributes to LV mass!), RV wall thickening, and **FOCAL BASAL INFEROLATERAL LONGITUDINAL STRAIN REDUCTION** (early sign of fibrotic progression — note the older "binary endocardial sign" has low sensitivity/specificity!).\n- **CMR Signature**: **MARKEDLY LOW NATIVE T1** (intracellular Gb3 lipid storage — opposite to amyloidosis’s high T1!) + **basal inferolateral mid-wall LGE**.\n- **Testing Rule**: **Men** -> alpha-Gal A enzyme activity (very low/absent) + confirmatory **GLA gene**; **Women** -> **GLA gene sequencing MANDATORY** (enzyme activity often falsely normal!). Treat with **ERT (agalsidase alfa/beta)** or **oral chaperone (migalastat)** for amenable mutations!',
    pathophysiology:
      'Deficient lysosomal alpha-galactosidase A causes progressive intracellular accumulation of globotriaosylceramide (Gb3) in cardiomyocytes, valves, and vascular endothelium, triggering concentric hypertrophy, papillary muscle thickening, and preferential basal inferolateral replacement fibrosis.',
    diagnosticReasoningPathway:
      'Unexplained concentric LVH + extracardiac/ECG red flags + prominent papillary muscles + basal inferolateral strain loss -> confirm low native T1 on CMR -> test alpha-Gal A (men) / GLA genetics (men & women) -> initiate ERT/migalastat and family cascade screening.',
    clinicalManagementImplications:
      'Early initiation of ERT or migalastat BEFORE extensive basal inferolateral fibrosis develops halts hypertrophy progression and improves renal/cardiac prognosis.',
    examinationPearl:
      '**Fabry Disease Imaging**: **Concentric LVH + Big Papillary Muscles + Basal Inferolateral Strain Loss/LGE + LOW CMR Native T1** (Amyloid = HIGH T1)! **Diagnosis in WOMEN requires GLA GENE TESTING** (enzyme activity often normal)!',
    commonExaminationTrap:
      'Ruling out Fabry disease in a 52-year-old woman with unexplained LVH and basal inferolateral fibrosis based on a normal blood alpha-Gal A enzyme level without GLA sequencing.',
    guidelineComparisonNotes:
      'ESC 2023 Cardiomyopathies Guidelines recommend systematic red-flag screening for Fabry disease in all adults >30 years with unexplained LVH >=15 mm.',
    limitationsOfSingleViewOrData:
      'Once extensive replacement fibrosis develops in the basal inferolateral wall, native T1 in that segment can "pseudonormalise" — always sample remote septal myocardium on CMR T1 mapping!',
    guidelineIds: ['esc-2023-cardiomyopathies', 'eacvi-ase-2015-strain-standardization'],
  }),

  buildEchoExpansionQuestion({
    num: 96,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Cardiomyopathies and strain',
    title: 'Arrhythmogenic Right Ventricular Cardiomyopathy (ARVC) — 2010 Task Force / 2020 Padua Echo Major Criteria (PLAX & PSAX RVOT Dimensions)',
    category: 'Cardiomyopathies',
    subcategory: 'ARVC echocardiographic criteria',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '29-year-old male recreational endurance runner presenting with exercise-induced LBBB-morphology sustained VT and T-wave inversions V1–V4',
    medicalHistory: 'Exertional palpitations and presyncope; resting 12-lead ECG shows T-wave inversions V1–V4 and epsilon wave in V1–V2.',
    clinicalExamination: 'BP 118/74 mmHg, HR 58 bpm, unremarkable auscultation.',
    investigations: [{ parameter: 'Focused RV Echo (PLAX / PSAX / A4C)', siValue: 'Regional RV subtricuspid & RVOT free-wall akinesia/dyskinesia with focal microaneurysm; End-diastolic PLAX RVOT diameter = 35 mm (indexed 19.6 mm/m²); End-diastolic PSAX RVOT diameter = 39 mm (indexed 21.8 mm/m²); RV FAC = 28%' }],
    clinicalVignette:
      'A 29-year-old man presents with LBBB-morphology sustained VT and T-wave inversions in V1–V4. TTE demonstrates **regional RV subtricuspid/RVOT akinesia with focal microaneurysm**, **PLAX RVOT = 35 mm (19.6 mm/m²)**, **PSAX RVOT = 39 mm (21.8 mm/m²)**, and **RV FAC = 28%**. Under the **2010 Revised Task Force & 2020 Padua / ESC 2023 ARVC Echo Criteria**, which combination meets a **MAJOR Echocardiographic Criterion** for ARVC?',
    options: [
      'Isolated mild global RV dilatation (PLAX RVOT 34 mm) with completely normal regional RV wall motion meets a Major Criterion for ARVC',
      '**REGIONAL RV AKINESIA, DYSKINESIA, OR ANEURYSM IS MANDATORY PLUS ONE OF THE FOLLOWING MAJOR THRESHOLDS: (1) PLAX RVOT >=32 mm (or >=19 mm/m²), OR (2) PSAX RVOT >=36 mm (or >=21 mm/m²), OR (3) RV FAC <=33%!** (All three are met here!) Importantly, **global RV dilatation WITHOUT regional RV wall-motion abnormality (common in endurance athletes!) NEVER satisfies the 2010 Task Force Echo Major Criterion** — differentiating physiological **athlete’s heart** (harmonic biventricular enlargement, normal regional motion & normal RVFWLS) from **ARVC** (disproportionate RVOT/subtricuspid dilatation, regional dyskinesia/aneurysm, fibrofatty scar on CMR)!',
      'PLAX RVOT >=25 mm or PSAX RVOT >=28 mm alone establishes ARVC',
      'Endurance competitive exercise is safe and encouraged once an ICD is implanted in ARVC',
      'Left ventricular involvement excludes the diagnosis of arrhythmogenic cardiomyopathy (ACM)',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: **Regional RV wall-motion abnormality (akinesia, dyskinesia, or aneurysm)** is REQUIRED alongside dilation/FAC reduction to meet Task Force Echo criteria — preventing false-positive ARVC diagnosis in healthy athletes with harmonically enlarged hearts!',
      'Correct: **ARVC Echo MAJOR Criterion** = **Regional RV akinesia/dyskinesia/aneurysm** PLUS **PLAX RVOT >=32 mm (`>=19 mm/m²`)**, **PSAX RVOT >=36 mm (`>=21 mm/m²`)**, OR **RV FAC <=33%**! (Minor = PLAX 29–31 / PSAX 32–35 / FAC 34–40% + regional WMA!)',
      'Incorrect: Those dimensions fall within normal range (PLAX normal <=30 mm; PSAX normal <=35 mm)!',
      'Incorrect: **Intense/competitive endurance exercise directly ACCELERATES desmosomal disease progression, myocardial fibrofatty replacement, and lethal arrhythmias in ARVC** — **Class I recommendation to RESTRICT high-intensity endurance sports** (ESC 2023)!',
      'Incorrect: The modern **2020 Padua / ESC 2023 Cardiomyopathies** framework explicitly recognises **biventricular and left-dominant ACM** (e.g. *DSP*, *FLNC*, *PLN* mutations with ring-like subepicardial LV LGE)!',
    ],
    correctAnswerExplanation:
      '**Arrhythmogenic Right Ventricular Cardiomyopathy (ARVC / ACM) Echocardiographic Criteria (2010 Task Force / 2020 Padua / ESC 2023)**:\n- **Mandatory Core Requirement**: **Regional RV akinesia, dyskinesia, or aneurysm** (classically in the subtricuspid free wall and RVOT — the "triangle of dysplasia"!).\n- **MAJOR Echo Cut-Offs** (with regional RV WMA):\n  - **PLAX RVOT >=32 mm** (or **>=19 mm/m²**)\n  - **PSAX RVOT >=36 mm** (or **>=21 mm/m²**)\n  - **RV FAC <=33%**\n- **MINOR Echo Cut-Offs** (with regional RV WMA): PLAX RVOT `29–31 mm` (`16–18 mm/m²`), PSAX RVOT `32–35 mm` (`18–20 mm/m²`), or RV FAC `34–40%`.\n- **Athlete’s Heart vs ARVC**: Endurance athletes exhibit balanced biventricular enlargement, **preserved regional RV motion**, **normal RVFWLS**, and **no fibrofatty LGE**; ARVC shows disproportionate RVOT/subtricuspid dilation, regional dyskinesia/bulging, abnormal RV strain/mechanical dispersion, and CMR LGE! **Mandatory Lifestyle Rule**: Restrict high-intensity endurance sports (**Class I**)!',
    pathophysiology:
      'Desmosomal gene variants (PKP2, DSG2, DSP, DSC2, JUP) weaken cardiomyocyte intercalated discs under mechanical wall stress (especially during endurance exercise), causing myocyte death, fibrofatty replacement, regional aneurysms, and re-entrant VT.',
    diagnosticReasoningPathway:
      'Young patient with LBBB VT or V1–V4 TWI -> perform focused RV echo measuring PLAX/PSAX RVOT (indexed to BSA), RV FAC, RVFWLS, and regional subtricuspid/RVOT wall motion -> confirm with CMR + genetics + family screening -> restrict endurance exercise and risk-stratify for ICD.',
    clinicalManagementImplications:
      'Prevents sudden athletic death via exercise restriction, beta-blockers, targeted ICD implantation, and family genetic cascade screening.',
    examinationPearl:
      '**ARVC Echo MAJOR Criteria**: **Regional RV akinesia/dyskinesia/aneurysm** PLUS **PLAX RVOT >=32 mm (`>=19/m²`)**, **PSAX RVOT >=36 mm (`>=21/m²`)**, OR **RV FAC <=33%**! **Restrict endurance sports (Class I)**!',
    commonExaminationTrap:
      'Diagnosing ARVC in a healthy marathon runner who has symmetric biventricular dilation (PLAX RVOT 33 mm) with completely normal regional RV motion and strain.',
    guidelineComparisonNotes:
      'ESC 2023 Cardiomyopathies integrates 2010 Task Force & 2020 Padua criteria, expanding recognition to biventricular and left-dominant arrhythmogenic cardiomyopathies (NDLVC/ACM).',
    limitationsOfSingleViewOrData:
      'TTE has limited sensitivity (~50–65%) for early subtle ARVC wall motion abnormalities and cannot detect fibrofatty myocardial tissue replacement — cardiac MRI is mandatory in all suspected cases.',
    guidelineIds: ['esc-2023-cardiomyopathies', 'esc-2022-va-scd', 'ase-2025-right-heart-ph'],
  }),

  buildEchoExpansionQuestion({
    num: 97,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Cardiomyopathies and strain',
    title: 'Takotsubo (Stress) Cardiomyopathy — Urgent Echo Screening for Dynamic LVOTO/SAM, Apical Thrombus & Why Catecholamines Are Dangerous',
    category: 'Cardiomyopathies',
    subcategory: 'Takotsubo cardiomyopathy acute echo triage',
    difficulty: 'Advanced',
    questionType: 'Emergency and acute management',
    guidelineFramework: 'ESC',
    patientDemographics: '71-year-old postmenopausal female 18 hours after acute emotional bereavement presenting with chest pain, deep giant TWI, normal coronaries, and hypotension (BP 82/50 mmHg)',
    medicalHistory: 'Emergency coronary angiography confirmed completely unobstructed epicardial coronaries; admitted to CCU where BP dropped to 82/50 mmHg and dobutamine was considered.',
    clinicalExamination: 'BP 82/50 mmHg, HR 116 bpm, new harsh grade 3/6 systolic murmur at left sternal edge.',
    investigations: [{ parameter: 'Urgent CCU Bedside TTE', siValue: 'Circumferential APICAL & MID-VENTRICULAR AKINESIA/BALLOONING extending beyond a single coronary territory (LVEF 32%) WITH HYPERKINETIC BASAL SEGMENTS; Prominent SAM of anterior mitral leaflet with dynamic LVOT peak gradient = 84 mmHg and moderate-severe posterior MR; No apical thrombus' }],
    clinicalVignette:
      'Eighteen hours after acute emotional stress and normal coronary angiography, a 71-year-old woman with **Takotsubo cardiomyopathy** develops hypotension (**BP 82/50 mmHg, HR 116 bpm**) and a new harsh systolic murmur. Urgent bedside TTE shows **circumferential apical/mid-LV ballooning** with **hyperdynamic basal segments**, **SAM**, and an **84 mmHg dynamic LVOT gradient** with moderate-severe posterior MR. Why is starting **dobutamine/adrenaline or IABP** catastrophically dangerous here, and what is the **correct echo-guided shock management**?',
    options: [
      'Start high-dose dobutamine and insert an intra-aortic balloon pump (IABP) immediately',
      'Give intravenous frusemide and nitroglycerin to reduce the apical ballooning',
      '**DYNAMIC LVOT OBSTRUCTION + SAM occurs in ~15–25% of acute Takotsubo patients due to hypercontractile basal segments compensating for apical ballooning!** Giving **inotropes (dobutamine, adrenaline, noradrenaline-beta stimulation), vasodilators, diuretics, or IABP** **WORSENS dynamic LVOTO and precipitates fatal cardiogenic shock!** Correct **echo-guided management** when LVOTO >=40 mmHg is present: **STOP catecholamines/diuretics/nitrates -> gentle IV FLUIDS (if no pulmonary oedema) + short-acting IV BETA-BLOCKER (esmolol) + pure alpha-agonist VASOPRESSOR (phenylephrine)** (escalating to **VA-ECMO** rather than catecholamines if refractory)! Also screen carefully for **LV apical thrombus** (use contrast if apex unclear) and repeat TTE in 4–8 weeks to confirm full LVEF recovery!',
      'Regional wall motion abnormalities in Takotsubo strictly respect the single LAD coronary territory',
      'Takotsubo cardiomyopathy never causes in-hospital mortality or ventricular arrhythmias',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: **Catecholamines (dobutamine/adrenaline)** both trigger Takotsubo pathophysiology AND explosively worsen basal hypercontractility/SAM/LVOTO — and **IABP lowers afterload, worsening LVOTO**!',
      'Incorrect: Diuretics and nitrates shrink LV cavity preload and reduce afterload — **worsening SAM and LVOT obstruction**!',
      'Correct: **Bedside TTE is MANDATORY before choosing pressors in Takotsubo shock!** If **LVOTO + SAM** is present -> **AVOID catecholamines/IABP/diuretics** -> treat with **gentle preload + IV esmolol + phenylephrine** (or **VA-ECMO** if refractory)!',
      'Incorrect: Classic hallmark of Takotsubo is **circumferential apical/mid-ventricular wall motion abnormality extending BEYOND a single coronary distribution** (and reversing fully on follow-up TTE/CMR)!',
      'Incorrect: Acute Takotsubo carries a **~4–5% in-hospital mortality** (comparable to ACS!) due to cardiogenic shock, LVOTO, Torsades de Pointes (long QT!), apical thrombus/stroke, and rare free-wall rupture!',
    ],
    correctAnswerExplanation:
      '**Immediate Bedside Echocardiography in Acute Takotsubo Cardiomyopathy** directly governs life-or-death shock therapy (**ESC Takotsubo / Heart Failure Consensus**):\n1. **Diagnosis**: Circumferential **apical (80%), mid-ventricular, or basal ("inverted") akinesia** extending **beyond a single coronary territory** with **hyperkinetic remote basal segments** (2D strain bull’s-eye shows **blue/pale apex + bright red base** — the exact inverse of amyloidosis!).\n2. **Critical Shock Branch Point (MUST check LVOT CW Doppler BEFORE giving inotropes!)**:\n   - **Shock WITH LVOTO/SAM (~20%)**: **NO catecholamines (dobutamine/adrenaline), NO diuretics/nitrates, NO IABP**! Treat with **gentle fluids + IV beta-blocker (esmolol) + phenylephrine** (or **VA-ECMO** if refractory)!\n   - **Shock WITHOUT LVOTO (pure pump failure)**: Avoid excessive catecholamines -> consider **levosimendan** (calcium sensitiser, non-catecholaminergic) or **temporary MCS (Impella / VA-ECMO)**!\n3. **Complications to Screen**: **LV apical thrombus** (use UEA contrast -> anticoagulate if present!), **RV involvement** (predicts worse shock), severe MR, and **follow-up TTE at 4–8 weeks** to confirm full recovery (plus CMR to exclude myocarditis/MI)!',
    pathophysiology:
      'Acute catecholamine surge induces apical myocardial stunning via beta-2 adrenergic signalling switching and microvascular spasm; vigorous compensatory basal contraction narrows the LVOT and drags the anterior mitral leaflet into SAM.',
    diagnosticReasoningPathway:
      'Hypotensive Takotsubo -> immediate bedside TTE -> rule IN/OUT dynamic LVOTO + SAM + severe MR + RV involvement + apical thrombus -> tailor shock therapy (esmolol/phenylephrine/fluids if LVOTO vs levosimendan/MCS if pump failure)!',
    clinicalManagementImplications:
      'Preventing reflexive dobutamine/IABP use in LVOTO-driven Takotsubo shock immediately saves lives.',
    examinationPearl:
      '**Takotsubo Shock Golden Rule**: **NEVER start dobutamine or IABP before checking bedside TTE for LVOTO/SAM!** If **LVOTO present** -> **Fluids + Esmolol + Phenylephrine** (or VA-ECMO)! Strain pattern = **dark apex / bright base** (inverse of amyloid)!',
    commonExaminationTrap:
      'Treating hypotension in acute Takotsubo with dobutamine infusion and IABP without checking LVOT CW Doppler, driving the dynamic LVOT gradient from 84 to 150 mmHg and causing cardiac arrest!',
    guidelineComparisonNotes:
      'ESC Heart Failure / Takotsubo Consensus Statements strongly mandate immediate bedside echo triage for LVOTO and avoidance of catecholamines/IABP when LVOTO is present.',
    limitationsOfSingleViewOrData:
      'TTE cannot definitively distinguish acute Takotsubo from acute myocarditis or recanalised LAD MI — early cardiac MRI (showing myocardial oedema WITHOUT subendocardial/transmural LGE) confirms the diagnosis!',
    guidelineIds: ['esc-2023-cardiomyopathies', 'esc-2023-hf-update'],
  }),

  buildEchoExpansionQuestion({
    num: 98,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Cardiomyopathies and strain',
    title: 'Cardiac Sarcoidosis — Pathognomonic Echo Sign (Basal Interventricular Septal Thinning), Non-Coronary WMA & Multimodality CMR/FDG-PET Pathway',
    category: 'Cardiomyopathies',
    subcategory: 'Cardiac sarcoidosis echocardiography',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '46-year-old male with biopsy-proven pulmonary sarcoidosis presenting with unexplained Mobitz II / complete heart block and presyncope',
    medicalHistory: 'Hilar lymphadenopathy on chest CT; no coronary risk factors; recent syncope with episodic complete AV block and NSVT.',
    clinicalExamination: 'BP 122/74 mmHg, HR 44 bpm, unremarkable precordium.',
    investigations: [{ parameter: 'PLAX & A4C TTE', siValue: 'Discrete focal THINNING (4.5 mm!) and AKINESIA/ANEURYSMAL BULGING strictly localised to the BASAL INTERVENTRICULAR SEPTUM with completely normal mid/apical septal thickness (11 mm) and unobstructed coronary arteries; Mildly reduced LVEF 47%, GLS −13.2%' }],
    clinicalVignette:
      'A 46-year-old man with pulmonary sarcoidosis presents with **unexplained complete AV block** and NSVT. TTE shows **striking focal thinning (4.5 mm) and akinesia strictly confined to the BASAL INTERVENTRICULAR SEPTUM** with preserved mid/apical septal thickness and normal coronary arteries. Why is **basal septal thinning** the classic echo hallmark of **cardiac sarcoidosis**, what is the **sensitivity of resting TTE** for early cardiac sarcoidosis, and which **two advanced imaging modalities** are required to diagnose scar vs active inflammation?',
    options: [
      'A normal resting TTE with LVEF 60% reliably excludes cardiac sarcoidosis in a patient with pulmonary sarcoidosis and AV block',
      '**FOCAL BASAL INTERVENTRICULAR SEPTAL THINNING (<7 mm or basal/mid ratio <0.6) WITH AKINESIA/ANEURYSM IN A NON-CORONARY DISTRIBUTION IS THE CLASSIC PATHOGNOMONIC ECHO SIGN OF CARDIAC SARCOIDOSIS** (explaining why **high-grade AV block in young/middle-aged adults <60 years** is its #1 presentation — granulomas destroy the His-Purkinje conduction axis in the basal septum!). However, **resting TTE has LOW sensitivity (~25–50%) for early subclinical disease** (GLS improves detection!) -> **CARDIAC MRI (LGE for patchy non-ischaemic scar + ICD risk stratification)** AND **18F-FDG PET/CT (after high-fat, zero-carbohydrate prolonged fasting to suppress physiological myocardial glucose uptake — detects ACTIVE granulomatous inflammation guiding immunosuppression!)** are the gold-standard complementary tests!',
      'Isolated basal septal thinning always indicates proximal LAD myocardial infarction',
      '18F-FDG PET/CT requires a high-carbohydrate glucose load immediately prior to scanning to highlight sarcoid inflammation',
      'Cardiac sarcoidosis patients presenting with complete AV block require only a dual-chamber pacemaker and never an ICD',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: **Normal resting TTE NEVER rules out cardiac sarcoidosis** (sensitivity only ~25–50%!) — any sarcoid patient with AV block, VT, syncope, or abnormal ECG MUST undergo **CMR and/or FDG-PET**!',
      'Correct: **Basal interventricular septal thinning/aneurysm** + **young adult (<60 yrs) unexplained AV block or VT** = classic **Cardiac Sarcoidosis**! Pair **LGE-CMR** (fibrosis/scar & SCD risk) with **18F-FDG PET/CT** (active inflammation after **high-fat/low-carb myocardial suppression diet** -> guides steroids/immunosuppression)!',
      'Incorrect: Proximal LAD infarction involves the **entire anterior wall, mid-to-apical septum, and apex** — focal isolated **basal septal thinning with spared mid/apical septum** is a non-coronary hallmark of **cardiac sarcoidosis**!',
      'Incorrect: Exact opposite! Normal myocardium avidly consumes glucose — **high-carb loading destroys diagnostic specificity!** Cardiac sarcoidosis FDG-PET strictly requires **prolonged fasting + high-fat, zero-carbohydrate diet (± IV heparin)** to suppress normal myocardial glucose uptake so ONLY active inflammatory macrophages light up!',
      'Incorrect: Per **ESC 2022 VA-SCD & HRS/AHA guidelines**, cardiac sarcoidosis patients with an **indication for permanent pacing (e.g. high-grade AV block)** should receive an **ICD (Class IIa)** rather than a pacemaker alone because of high subsequent risk of malignant VT/SCD!',
    ],
    correctAnswerExplanation:
      '**Cardiac Sarcoidosis Multimodality Imaging (ESC 2023 Cardiomyopathies / ESC 2022 VA-SCD / HRS Consensus)**:\n1. **Pathognomonic Echo Sign**: **Focal thinning (<7 mm) and akinesia/aneurysmal remodelling of the BASAL INTERVENTRICULAR SEPTUM** (or basal inferolateral wall) in a **non-coronary distribution** — directly linked to destruction of the AV node/His bundle causing **unexplained AV block in adults <60 years**! (In early disease, granulomatous oedema can transiently *thicken* the septum before scarring thins it!)\n2. **Low TTE Sensitivity (~25–50%)**: Always add **2D GLS** (more sensitive) and NEVER exclude cardiac sarcoidosis from a normal TTE!\n3. **Complementary CMR + 18F-FDG PET/CT**:\n   - **LGE-CMR**: Best for **fibrosis/scar detection** (patchy subepicardial/mid-wall basal septal/lateral LGE) and **SCD risk stratification**.\n   - **18F-FDG PET/CT** (after **high-fat, zero-carb suppression diet**): Best for **ACTIVE granulomatous inflammation** -> guides initiation and tapering of **corticosteroids / methotrexate**!\n4. **Device Rule**: High-grade AV block in cardiac sarcoidosis -> **ICD (not simple pacemaker)**!',
    pathophysiology:
      'Non-caseating epithelioid granulomas preferentially infiltrate the basal interventricular septum and LV free wall, initially causing inflammatory oedema and conduction block before healing into dense focal transmural thinning and arrhythmogenic scar.',
    diagnosticReasoningPathway:
      'Young/middle-aged adult with unexplained AV block or VT -> TTE (basal septal thinning + GLS) -> LGE-CMR (scar & SCD risk) + prepared 18F-FDG PET/CT (active inflammation) -> immunosuppression + ICD evaluation.',
    clinicalManagementImplications:
      'Early immunosuppression can reverse AV block and halt LV deterioration, while upgrading a pacing indication to an ICD prevents fatal ventricular arrhythmia.',
    examinationPearl:
      '**Cardiac Sarcoidosis Echo**: **Focal BASAL SEPTAL THINNING (<7 mm)** + **AV block in adult <60 yrs**! Normal TTE NEVER excludes it -> **CMR (scar)** + **18F-FDG PET (active inflammation after high-fat/zero-carb prep)**! Pacing indication -> **ICD**!',
    commonExaminationTrap:
      'Implanting a standard dual-chamber pacemaker and failing to investigate cardiac sarcoidosis in a 46-year-old presenting with unexplained complete heart block and a "near-normal" TTE.',
    guidelineComparisonNotes:
      'ESC 2022 VA-SCD, ESC 2023 Cardiomyopathies, and AHA/HRS Cardiac Sarcoidosis Statements align on CMR + FDG-PET multimodality diagnosis and Class IIa ICD upgrade when pacing is indicated.',
    limitationsOfSingleViewOrData:
      'Endomyocardial biopsy has low sensitivity (~20–30%) due to patchy granulomatous distribution unless guided by electroanatomic voltage mapping or PET/CMR; extracardiac lymph node biopsy + cardiac CMR/PET is the preferred diagnostic route.',
    guidelineIds: ['esc-2023-cardiomyopathies', 'esc-2022-va-scd'],
  }),
];
