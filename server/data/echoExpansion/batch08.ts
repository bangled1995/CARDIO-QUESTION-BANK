import type { CardiologyEchoQuestionRecord } from '../../../src/types/echoQuestions.ts';
import { buildEchoExpansionQuestion } from './echoExpansionHelpers.ts';

/**
 * Phase 7C Echocardiography Masterclass Expansion — Batch 08 (14 questions: ECHO-EXP-099 to ECHO-EXP-112)
 * Categories: Cardiomyopathies and strain (2 -> 11/11 = 20/20!) & Pericardial disease (12/14)
 */
export const ECHO_EXPANSION_BATCH_08: CardiologyEchoQuestionRecord[] = [
  buildEchoExpansionQuestion({
    num: 99,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Cardiomyopathies and strain',
    title: 'Left Ventricular Non-Compaction / Hypertrabeculation — Jenni Echo Criteria (End-Systolic NC/C >2.0) & ESC 2023 Paradigm Shift',
    category: 'Cardiomyopathies',
    subcategory: 'LV hypertrabeculation (LVNC)',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '26-year-old healthy asymptomatic Afro-Caribbean marathon runner with prominent apical LV trabeculations noted on screening TTE',
    medicalHistory: 'Asymptomatic competitive runner; no family history of cardiomyopathy or SCD; normal 12-lead ECG and normal exercise tolerance.',
    clinicalExamination: 'BP 116/70 mmHg, HR 48 bpm, normal cardiovascular examination.',
    investigations: [{ parameter: 'Contrast-Enhanced PSAX & Apical TTE', siValue: 'Normal LVEF = 61%, Normal GLS = −20.4%, Normal LV wall thickness and diastolic function; Prominent apical trabeculations with end-systolic NC/C ratio = 1.8 in PSAX; CMR confirms normal LVEF, zero LGE, and normal compacted myocardium' }],
    clinicalVignette:
      'A 26-year-old healthy asymptomatic Afro-Caribbean marathon runner has prominent apical LV trabeculations (end-systolic NC/C ratio 1.8) with **completely normal LVEF (61%), normal GLS (−20.4%), normal ECG, no family history, and zero CMR LGE**. What are the **Jenni echocardiographic criteria** for LV non-compaction (timing in cardiac cycle & cut-off), and how did the **ESC 2023 Cardiomyopathies Guidelines** fundamentally reframe **"hypertrabeculation"**?',
    options: [
      'Jenni echo criteria measure NC/C >2.3 in end-diastole; any prominent trabeculations mandate immediate ICD implantation and lifelong anticoagulation',
      'All athletes with prominent apical trabeculations must be permanently disqualified from competitive sport',
      '**JENNI ECHO CRITERIA require an END-SYSTOLIC Non-Compacted to Compacted (NC/C) ratio >2.0 in PSAX** (whereas **Petersen CMR criteria** use **END-DIASTOLIC NC/C >2.3!**), PLUS colour Doppler flow deep inside intertrabecular recesses communicating with the LV cavity, and absence of coexisting structural heart disease! Critically, the **ESC 2023 Cardiomyopathies Guidelines RETIRED "LVNC" as a standalone cardiomyopathy diagnosis — renaming it "LV HYPERTRABECULATION" (a morphological trait that can be completely benign/physiological in athletes, pregnancy, sickle cell disease, and healthy Afro-Caribbean individuals!)** Prognosis and treatment are governed by **UNDERLYING LV DYSFUNCTION (LVEF <50%), ARRHYTHMIA, LGE FIBROSIS, OR FAMILY/GENETIC PHENOTYPE** — NOT isolated trabeculations in a normal heart!',
      'Petersen CMR criteria measure NC/C >2.0 in end-systole',
      'Physiological pregnancy never induces transient reversible LV hypertrabeculation',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: You swapped Echo vs CMR! **Jenni Echo = END-SYSTOLE >2.0**; **Petersen CMR = END-DIASTOLE >2.3**! And asymptomatic isolated hypertrabeculation with normal LVEF/ECG/CMR needs NEITHER anticoagulation NOR an ICD!',
      'Incorrect: Physiological adaptive hypertrabeculation in a healthy athlete with normal LVEF, normal GLS, normal ECG, and zero LGE is **benign** — disqualifying them is a serious error!',
      'Correct: **Jenni Echo = END-SYSTOLIC NC/C >2.0** (PSAX) vs **Petersen CMR = END-DIASTOLIC NC/C >2.3**! **ESC 2023 Cardiomyopathies** reframed LVNC as **"LV hypertrabeculation"** — benign when isolated in athletes/pregnancy with normal EF/GLS/ECG/CMR; manage based on **LVEF, LGE, arrhythmia, and genetic DCM/HCM phenotype**!',
      'Incorrect: **Petersen CMR** uses **END-DIASTOLE >2.3** (while **Jenni Echo** uses **END-SYSTOLE >2.0**)!',
      'Incorrect: Up to **25% of healthy pregnant women** develop completely reversible physiological LV hypertrabeculation in response to increased preload!',
    ],
    correctAnswerExplanation:
      'Understanding **Echo vs CMR criteria** and the **ESC 2023 Cardiomyopathies paradigm shift** avoids devastating overdiagnosis:\n1. **Measurement Timing Contrast (Classic Board Question!)**:\n   - **Jenni Echocardiographic Criteria**: **END-SYSTOLE** in PSAX -> **`NC / C ratio > 2.0`** + deep perfused intertrabecular recesses on colour Doppler (lower Nyquist limit!) + bilaminar wall.\n   - **Petersen CMR Criteria**: **END-DIASTOLE** in long-axis -> **`NC / C ratio > 2.3`**.\n2. **ESC 2023 Cardiomyopathies Reframing**: **"LVNC" is NO LONGER classified as a distinct standalone cardiomyopathy** — it is now termed **"LV Hypertrabeculation"**, a morphological trait that occurs **physiologically** in endurance athletes, pregnancy, Afro-Caribbean ethnicity, and chronic high-preload states (anaemia/CKD), OR **pathologically** alongside DCM, HCM, or neuromuscular/genetic disease. **Prognosis depends on LVEF, GLS, CMR LGE, arrhythmias, and family history** — NOT trabeculation depth alone! Anticoagulation is reserved for **LVEF <40%, AF, prior embolism, or visualised intertrabecular thrombus** (use UEA contrast to exclude hidden apical thrombus!).',
    pathophysiology:
      'Increased preload or altered embryologic myocardial compaction produces deep apical trabeculations; in physiological adaptation (athletes/pregnancy), compacted myocardium remains completely healthy with preserved strain and zero fibrosis.',
    diagnosticReasoningPathway:
      'Spot prominent apical trabeculations -> check UEA contrast (exclude apical thrombus & measure true compacted wall) + colour Doppler at low Nyquist + LVEF/GLS + ECG + family history -> if completely normal in athlete/pregnancy, reassure; if LVEF reduced, abnormal ECG, or positive family history -> order CMR (LGE) & genetics.',
    clinicalManagementImplications:
      'Prevents unnecessary athletic disqualification, inappropriate lifelong anticoagulation, and anxiety in healthy individuals with benign physiological hypertrabeculation.',
    examinationPearl:
      '**LV Hypertrabeculation Cut-Offs**: **Jenni Echo = END-SYSTOLIC NC/C >2.0** vs **Petersen CMR = END-DIASTOLIC NC/C >2.3**! **ESC 2023**: Hypertrabeculation is a **TRAIT**, NOT a standalone disease — benign in athletes/pregnancy if **EF, GLS, ECG & CMR LGE are normal**!',
    commonExaminationTrap:
      'Confusing end-systolic (Jenni Echo >2.0) with end-diastolic (Petersen CMR >2.3) timing, or disqualifying a healthy marathon runner purely for isolated hypertrabeculation.',
    guidelineComparisonNotes:
      'ESC 2023 Cardiomyopathies Guidelines formally replaced the term "LVNC" with "LV hypertrabeculation" and emphasised phenotype-driven risk assessment.',
    limitationsOfSingleViewOrData:
      'Unenhanced TTE frequently over-calls normal false tendons/trabeculations or misses small intertrabecular thrombi; UEA contrast echo and CMR provide definitive compacted wall measurement and tissue characterisation.',
    guidelineIds: ['esc-2023-cardiomyopathies', 'ase-eacvi-2015-chamber-quantification'],
  }),

  buildEchoExpansionQuestion({
    num: 100,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Cardiomyopathies and strain',
    title: 'Cardio-Oncology Echocardiographic Surveillance (ESC 2022) — Mild vs Moderate vs Severe CTRCD Definitions & Relative GLS Drop >15%',
    category: 'Cardio-oncology',
    subcategory: 'Cancer therapy-related cardiac dysfunction (CTRCD)',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '53-year-old female receiving anthracycline + trastuzumab for HER2-positive breast cancer attending 3-month surveillance TTE',
    medicalHistory: 'Completed epirubicin/cyclophosphamide followed by trastuzumab; completely asymptomatic (NYHA I); baseline 3D LVEF 62% and GLS −21.0%.',
    clinicalExamination: 'BP 124/76 mmHg, HR 72 bpm, no signs of heart failure.',
    investigations: [{ parameter: '3-Month Cardio-Oncology Surveillance TTE', siValue: '3D LVEF = 56% (still >=50%, Δ −6%); HOWEVER, 2D GLS worsened from −21.0% -> −17.2% (Relative GLS decline = 18.1% [>15%!]); hs-TnI mildly elevated above 99th percentile' }],
    clinicalVignette:
      'Three months into anthracycline + trastuzumab therapy for HER2+ breast cancer, an asymptomatic 53-year-old woman still has **preserved 3D LVEF (56%, down from 62%)**, yet her **2D GLS worsened from −21.0% to −17.2% (18.1% relative decline)** with a mild rise in hs-TnI. Under the **ESC 2022 Cardio-Oncology Guidelines**, what **grade of CTRCD** is this, and what is the **recommended clinical action regarding BOTH cardioprotective therapy AND trastuzumab continuation**?',
    options: [
      'No CTRCD because LVEF remains >50% — repeat echo in 12 months with no medication changes',
      'Severe CTRCD — permanently discontinue all HER2-targeted cancer therapy immediately',
      '**MILD ASYMPTOMATIC CTRCD (LVEF >=50% WITH a NEW RELATIVE DECLINE IN GLS >15% from baseline and/or new rise in cardiac biomarkers [cTn / NP])!** Under **ESC 2022 Cardio-Oncology Guidelines**: **(1) DO NOT interrupt potentially life-saving trastuzumab for mild asymptomatic CTRCD**, **(2) INITIATE cardioprotective therapy (ACEi/ARB and/or beta-blocker — Class IIa)**, AND **(3) Continue close serial 3D LVEF/GLS monitoring**! (Note: **MODERATE asymptomatic CTRCD** = new LVEF drop >=10 percentage points to **40–49%**, or <10% drop to 40–49% with >15% GLS drop/biomarker rise; **SEVERE asymptomatic CTRCD** = **LVEF <40%** -> hold cancer therapy & start full HFrEF GDMT!)',
      'Moderate asymptomatic CTRCD requires LVEF <30%',
      'Always compare GLS across different vendor ultrasound machines freely without noting vendor consistency',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Ignoring an **>15% relative GLS drop** (`−21.0% -> −17.2% = 18.1% relative fall`) misses **Mild Asymptomatic CTRCD** — the exact early window where ACEi/beta-blocker cardioprotection prevents overt LVEF collapse!',
      'Incorrect: Permanently halting curative HER2-targeted trastuzumab at LVEF 56% worsens breast cancer mortality unnecessarily — **continue trastuzumab under close cardioprotective monitoring**!',
      'Correct: **ESC 2022 Mild Asymptomatic CTRCD** = **LVEF >=50% + >15% relative GLS drop (and/or troponin/NP rise)** -> **CONTINUE trastuzumab + START cardioprotective ACEi/ARB/beta-blocker + close echo surveillance**!',
      'Incorrect: **Moderate asymptomatic CTRCD** = **LVEF 40–49%**; **Severe asymptomatic CTRCD** = **LVEF <40%**!',
      'Incorrect: Because speckle-tracking algorithms differ across ultrasound vendors, **ESC 2022 & EACVI** mandate using the **SAME ultrasound vendor/software platform** for serial cardio-oncology GLS comparisons!',
    ],
    correctAnswerExplanation:
      'The **ESC 2022 Cardio-Oncology Guidelines** unified **Asymptomatic CTRCD** into three crystal-clear echocardiographic tiers (using **3D LVEF** [preferred] + **same-vendor 2D GLS** + biomarkers):\n- **Mild Asymptomatic CTRCD**: **LVEF >=50%** AND **new relative decline in GLS >15% from baseline** (e.g. `|−21.0 − (−17.2)| / 21.0 = 18.1%`) AND/OR new rise in cTn/NT-proBNP -> **Continue cancer therapy (e.g. trastuzumab)** + **consider ACEi/ARB &/or beta-blocker** + closer monitoring.\n- **Moderate Asymptomatic CTRCD**: New LVEF reduction by **>=10 percentage points to LVEF 40–49%** (OR <10-point drop into 40–49% plus >15% GLS drop or biomarker rise) -> **Start HF GDMT**; for **trastuzumab**, multidisciplinary cardio-oncology decision (may continue under tight surveillance in selected patients or briefly hold; for anthracyclines, generally interrupt).\n- **Severe Asymptomatic CTRCD**: **New LVEF <40%** -> **Interrupt cardiotoxic therapy** + **full HFrEF GDMT** + cardio-oncology MDT review!\n**Technical Golden Rule**: **3D LVEF** has the lowest test-retest variability (~4–5% vs ~10% for 2D Simpson!), and **serial GLS MUST use the same vendor software**!',
    pathophysiology:
      'Anthracycline-induced topoisomerase-2β oxidative injury and trastuzumab-mediated ErbB2/HER2 survival-pathway blockade impair subendocardial longitudinal fibres first, causing >15% relative GLS loss weeks-to-months before global LVEF falls below 50%.',
    diagnosticReasoningPathway:
      'Compare current 3D LVEF & same-vendor 2D GLS to pre-chemotherapy baseline -> calculate relative % drop in GLS (`[baseline − current] / baseline × 100`) -> classify Mild/Moderate/Severe CTRCD -> co-manage with oncology to protect the heart WITHOUT unnecessarily interrupting curative cancer therapy.',
    clinicalManagementImplications:
      'Balances cancer cure against heart failure prevention via early subclinical detection and targeted cardioprotection.',
    examinationPearl:
      '**ESC 2022 Asymptomatic CTRCD**: **Mild** = `LVEF >=50%` + **`>15%` relative GLS drop** (or cTn/NP rise -> **KEEP trastuzumab + start ACEi/BB**!); **Moderate** = `LVEF 40–49%`; **Severe** = **`LVEF <40%`**! Always use **3D LVEF + SAME-VENDOR GLS**!',
    commonExaminationTrap:
      'Computing an ABSOLUTE 15-point GLS drop (e.g. waiting for −21% to drop to −6%!) instead of a RELATIVE >15% decline (`15% of 21 = 3.15` -> below `−17.8%` is ALREADY abnormal!)!',
    guidelineComparisonNotes:
      'ESC 2022 Cardio-Oncology Guidelines established the IC-OS unified Mild/Moderate/Severe CTRCD definitions adopted worldwide.',
    limitationsOfSingleViewOrData:
      'Tachycardia, acute dehydration, or hypertension during chemotherapy can transiently alter GLS — always measure BP/HR at every echo visit and confirm significant drops.',
    guidelineIds: ['esc-2022-cardio-oncology', 'eacvi-ase-2015-strain-standardization'],
  }),

  buildEchoExpansionQuestion({
    num: 101,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Pericardial disease',
    title: 'Cardiac Tamponade Physiology — Chamber Collapse Timing (RA Systolic vs RV Diastolic), Sensitivity vs Specificity & Respiratory Inflow Variations',
    category: 'Pericardial disease',
    subcategory: 'Cardiac tamponade echocardiographic signs',
    difficulty: 'Foundation',
    questionType: 'Emergency and acute management',
    guidelineFramework: 'ESC',
    patientDemographics: '62-year-old female with metastatic lung adenocarcinoma presenting with tachycardia, dyspnoea, BP 88/62 mmHg, and pulsus paradoxus 18 mmHg',
    medicalHistory: 'Malignant pericardial effusion; progressive orthopnoea, sinus tachycardia (HR 118 bpm), elevated JVP.',
    clinicalExamination: 'BP 88/62 mmHg, HR 118 bpm, muffled heart sounds, JVP +12 cm with absent y-descent, pulsus paradoxus 18 mmHg.',
    investigations: [{ parameter: 'Emergency Bedside TTE', siValue: 'Large circumferential pericardial effusion (2.8 cm); Right atrial (RA) free-wall inversion lasting >1/3 of the cardiac cycle in LATE DIASTOLE / EARLY SYSTOLE; Right ventricular (RV) free-wall invagination in EARLY DIASTOLE (confirmed by M-mode vs ECG); Plethoric IVC 25 mm (<10% collapse); PW Doppler respiratory inflow variation: Mitral E drops 34% on inspiration (>25%) & Tricuspid E surges 52% on inspiration (>40%)' }],
    clinicalVignette:
      'A 62-year-old woman with a large malignant pericardial effusion has BP 88/62 mmHg, HR 118 bpm, and pulsus paradoxus 18 mmHg. Bedside TTE shows **RA collapse lasting >1/3 of the cardiac cycle**, **RV free-wall diastolic collapse**, **plethoric IVC (25 mm)**, and **respiratory inflow variation (34% mitral E drop, 52% tricuspid E surge)**. Which echocardiographic sign is **MOST SENSITIVE** vs **MOST SPECIFIC** for cardiac tamponade, and **WHEN in the cardiac cycle** does **RV collapse** occur?',
    options: [
      'RV systolic collapse is the earliest and most sensitive sign of cardiac tamponade',
      'Mitral inflow E-wave velocity INCREASES by >25% on inspiration during tamponade',
      'Absence of IVC plethora never helps exclude cardiac tamponade',
      '**IVC PLETHORA (>21 mm, <50% collapse) is the MOST SENSITIVE (~95–97%) sign (normal collapsible IVC virtually EXCLUDES tamponade unless extreme hypovolaemia!), RA COLLAPSE lasting >1/3 of the cardiac cycle (occurring in LATE DIASTOLE / EARLY SYSTOLE when RA pressure is lowest!) is very sensitive (~90%), and RV FREE-WALL COLLAPSE occurring in EARLY DIASTOLE (when RV pressure is lowest!) is the MOST SPECIFIC (~85–90%) structural sign!** On PW Doppler, **inspiration causes >25–30% DECREASE in mitral E velocity** and **>40–50% INCREASE in tricuspid E velocity** (exaggerated ventricular interdependence inside a taut pericardial sac -> drives pulsus paradoxus)! Urgent **echo-guided pericardiocentesis** is life-saving!',
      'LA collapse is more common than RA collapse because LA pressure is lower than RA pressure',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: RV collapse occurs in **EARLY DIASTOLE** (NEVER systole — during systole RV pressure exceeds pericardial pressure and pushes the wall outward!) and is the most **SPECIFIC**, NOT the earliest!',
      'Incorrect: Exact opposite! On inspiration, increased RV filling bows the septum leftward into the fixed pericardial space, **DECREASING mitral E velocity (>25–30%)** while **INCREASING tricuspid E velocity (>40%)**!',
      'Incorrect: A completely normal small, >50% collapsing IVC has a **>95% negative predictive value** against tamponade (the rare exception being "low-pressure tamponade" in severely volume-depleted/bleeding patients)!',
      'Correct: **IVC plethora = most SENSITIVE (~96%)**; **RA collapse (>1/3 cycle, late diastole/early systole) = earliest/highly sensitive**; **RV EARLY-DIASTOLIC collapse = most SPECIFIC**; **Mitral E >25% DROP & Tricuspid E >40% RISE on inspiration**!',
      'Incorrect: **RA collapse** is far more common (lowest chamber pressure!), whereas **LA collapse** is rare (~25%) yet **~98% SPECIFIC** when seen!',
    ],
    correctAnswerExplanation:
      '**Cardiac Tamponade Echocardiographic Hierarchy (ESC 2025 Myo-Peri / ASE Pericardial Guidelines)**:\n1. **Chamber Collapse Timing (ALWAYS verify against the ECG tracing using M-mode!)**:\n   - **RA Collapse**: Occurs in **LATE DIASTOLE / EARLY SYSTOLE** (when RA is empty and at its lowest pressure). **Duration >1/3 of the cardiac cycle** raises specificity to >90%!\n   - **RV Free-Wall Collapse**: Occurs in **EARLY DIASTOLE** (immediately after tricuspid opening when RV pressure is lowest) -> **highly SPECIFIC (~85–90%)**! *(Caution: Severe PAH / RVH prevents RV collapse even in severe tamponade!)*\n   - **LA Collapse**: Rare but **~98% specific**.\n2. **IVC Plethora (`>21 mm`, `<50%` collapse)**: **Most SENSITIVE (~95–97%)** — normal collapsible IVC virtually rules out tamponade (except severe hypovolaemic low-pressure tamponade).\n3. **Doppler Respiratory Variation (Exaggerated Ventricular Interdependence — with respirometer!)**:\n   - **Mitral E velocity**: **>25–30% DECREASE on inspiration** (first beat of inspiration)\n   - **Tricuspid E velocity**: **>40–50% INCREASE on inspiration**\n   - **Hepatic Vein**: **Expiratory diastolic flow reversal** (vs inspiratory in constriction? Remember BOTH tamponade and constriction show **EXPIRATORY** hepatic diastolic reversal; tamponade specifically loses the systolic/diastolic forward D-wave or shows **blunted/absent diastolic y-descent**!).\n4. **Remember**: **Tamponade is a CLINICAL + HAEMODYNAMIC diagnosis — speed of accumulation matters MORE than absolute effusion size** (200 mL acute haemopericardium kills instantly; 1,500 mL chronic effusion may be compensated)!',
    pathophysiology:
      'When intrapericardial pressure exceeds intracavitary chamber diastolic pressures, cardiac chambers collapse sequentially (RA first -> RV early diastole -> LA) and total cardiac volume becomes fixed, causing reciprocal inspiratory RV expansion at the expense of LV filling (pulsus paradoxus).',
    diagnosticReasoningPathway:
      'Effusion + hypotension/tachycardia -> assess IVC plethora + RA collapse (>1/3 cycle) + RV early-diastolic collapse (M-mode + ECG) + mitral (>25%) & tricuspid (>40%) respiratory E variation -> urgent echo-guided pericardiocentesis!',
    clinicalManagementImplications:
      'Immediate echo-guided pericardiocentesis (avoid positive-pressure intubation prior to drainage if possible, as PEEP crashes venous return and causes immediate cardiac arrest!).',
    examinationPearl:
      '**Tamponade Echo Triad**: **IVC Plethora** (most SENSITIVE), **RA collapse >1/3 cycle** (late diastole/early systole), **RV EARLY-DIASTOLIC collapse** (most SPECIFIC!), **Mitral E >25% DROP & Tricuspid E >40% RISE on inspiration**! **AVOID intubation/PEEP before tapping if possible!**',
    commonExaminationTrap:
      'Waiting for RV collapse in a patient with severe pulmonary hypertension (sPAP 85 mmHg, thick RV wall) — high RV diastolic pressure resists collapse even during lethal tamponade (look for LA/LV collapse and Doppler interdependence instead)!',
    guidelineComparisonNotes:
      'ESC 2025 Myo-Peri Guidelines reiterate that tamponade is a haemodynamic continuum driven by rate of accumulation, with echo guiding immediate drainage timing and needle trajectory.',
    limitationsOfSingleViewOrData:
      'Severe pulmonary hypertension, severe LVH, or severe aortic regurgitation can mask classic chamber collapse and pulsus paradoxus despite true life-threatening tamponade.',
    guidelineIds: ['esc-2025-myo-peri'],
  }),

  buildEchoExpansionQuestion({
    num: 102,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Pericardial disease',
    title: 'Post-Cardiac Surgery Regional (Loculated) Tamponade — Why Routine TTE Misses It & Urgent Bedside TOE Indication',
    category: 'Pericardial disease',
    subcategory: 'Post-operative regional tamponade',
    difficulty: 'Specialist',
    questionType: 'Emergency and acute management',
    guidelineFramework: 'ESC',
    patientDemographics: '70-year-old male 36 hours post-SAVR + CABG in cardiac ICU with worsening oliguria, escalating noradrenaline, and rising lactate despite "no significant effusion" on bedside TTE',
    medicalHistory: 'Mediastinal chest tubes suddenly stopped draining 4 hours ago; falling cardiac index and high CVP (18 mmHg).',
    clinicalExamination: 'BP 84/56 mmHg on high-dose noradrenaline, HR 114 bpm, CVP 18 mmHg, urine output 10 mL/h, NO pulsus paradoxus.',
    investigations: [{ parameter: 'Urgent ICU Bedside TOE', siValue: 'Bedside TTE windows severely limited by sternotomy dressing/PEEP and showed NO circumferential fluid; Urgent TOE reveals a dense 4.5 × 5.0 cm LOCULATED POSTERIOR RETRO-ATRIAL HAEMATOMA compressing and near-obliterating the RIGHT ATRIUM AND LEFT ATRIUM!' }],
    clinicalVignette:
      'Thirty-six hours after SAVR + CABG, a patient’s mediastinal drains abruptly stop draining and he spirals into low-output shock (CVP 18 mmHg, escalating noradrenaline, **NO pulsus paradoxus**). Bedside TTE shows **"no circumferential pericardial effusion"**. Why does **post-operative regional/loculated tamponade** routinely **fool bedside TTE and lack classic pulsus paradoxus**, and what is the **mandatory next diagnostic step**?',
    options: [
      'A negative bedside TTE completely rules out cardiac tamponade after cardiac surgery',
      'Absence of pulsus paradoxus excludes post-operative tamponade',
      '**POST-OPERATIVE TAMPONADE IS FREQUENTLY LOCULATED (clotted haematoma tucked posteriorly behind the RA, LA, or RV free wall — NOT free circumferential fluid!), often LACKS classic pulsus paradoxus & Doppler respiratory variation (especially on positive-pressure ventilation!), AND routine post-sternotomy TTE misses up to 40–60% of cases due to bandages, air, drains, and posterior shadow!** Therefore, in ANY post-cardiac surgery patient with **unexplained low-output shock, high CVP, and sudden cessation of drain output**, **IMMEDIATE BEDSIDE TOE (or emergency surgical re-exploration)** is MANDATORY! Note: **Loculated clot CANNOT be drained safely by blind percutaneous pericardiocentesis — it requires SURGICAL RE-EXPLORATION & CLOT EVACUATION!**',
      'Perform blind subxiphoid needle pericardiocentesis immediately without TOE',
      'Give aggressive diuretics to lower the CVP of 18 mmHg',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Post-sternotomy TTE misses **~50% of loculated retro-atrial/posterior clots** — a "negative" TTE NEVER excludes post-op tamponade!',
      'Incorrect: Regional compression of a single chamber (RA or LA) + mechanical ventilation routinely **abolishes classic pulsus paradoxus and mitral/tricuspid respiratory Doppler variation**!',
      'Correct: **Post-op loculated tamponade** = **often missed by TTE + often NO pulsus paradoxus + clotted retro-atrial/posterior haematoma** -> **IMMEDIATE TOE + SURGICAL RE-EXPLORATION** (percutaneous needle cannot aspirate organised clot)!',
      'Incorrect: Percutaneous needle aspiration fails in organised solid haematoma and risks lacerating fresh bypass grafts or myocardium — **surgical re-sternotomy/evacuation** is required!',
      'Incorrect: Diuretics drop preload across a compressed atrium, causing immediate cardiac arrest!',
    ],
    correctAnswerExplanation:
      '**Post-Cardiac Surgery Loculated (Regional) Tamponade** is one of the highest-stakes traps in cardiac critical care (**ESC 2025 Myo-Peri / ASE Perioperative Guidelines**):\n- **Classic Trigger**: Sudden cessation of chest-tube drainage + rising CVP + falling cardiac output/urine output + escalating pressors within 24–72 h (or delayed weeks later!).\n- **Why Classic Tamponade Signs Fail**:\n  1. Blood clots into a **solid localised haematoma** behind the **RA, LA, or RV** (often completely invisible on limited post-sternotomy TTE windows — sensitivity only ~40–60%!).\n  2. Selective single-chamber compression + positive-pressure ventilation frequently **eliminates pulsus paradoxus and classic Doppler respiratory variation**!\n- **Gold-Standard Action**: **IMMEDIATE BEDSIDE TOE** (visualises posterior LA/RA/IVC haematomas with >95% sensitivity!) -> **URGENT SURGICAL RE-EXPLORATION & EVACUATION** (organised clot cannot be tapped percutaneously)!',
    pathophysiology:
      'Postoperative adhesions compartmentalise the mediastinum so blood pools and clots selectively behind a single atrium or ventricle, compressing inflow locally without equilibrating pressures around all four chambers.',
    diagnosticReasoningPathway:
      'Post-op low-output shock + high CVP + stopped drains + non-diagnostic TTE -> perform IMMEDIATE bedside TOE -> identify focal retro-atrial/posterior haematoma compressing RA/LA/RV -> immediate surgical re-opening!',
    clinicalManagementImplications:
      'Rapid TOE diagnosis and surgical clot evacuation immediately restores normal haemodynamics and prevents fatal multiorgan failure.',
    examinationPearl:
      '**Post-Op Loculated Tamponade**: **Negative TTE NEVER excludes it** & **pulsus paradoxus is often ABSENT**! High CVP + stopped drains + shock -> **IMMEDIATE TOE -> SURGICAL EVACUATION** (cannot needle-aspirate clotted blood)!',
    commonExaminationTrap:
      'Accepting a limited ICU TTE report stating "no pericardial effusion" in a deteriorating post-CABG patient instead of performing an immediate TOE.',
    guidelineComparisonNotes:
      'ESC 2025 Myo-Peri and SCA/ASE Perioperative Echo Guidelines strongly endorse immediate TOE for unexplained post-cardiac surgery haemodynamic instability.',
    limitationsOfSingleViewOrData:
      'Even TOE can occasionally struggle with purely anterior retrosternal clots — correlate with clinical trajectory, PA catheter/CVP trends, and low threshold for surgical re-exploration.',
    guidelineIds: ['esc-2025-myo-peri'],
  }),

  buildEchoExpansionQuestion({
    num: 103,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Pericardial disease',
    title: 'Low-Pressure Cardiac Tamponade — Pathophysiology in Volume-Depleted / Haemodialysis / Bleeding Patients & Echo Diagnostic Clue',
    category: 'Pericardial disease',
    subcategory: 'Low-pressure cardiac tamponade',
    difficulty: 'Specialist',
    questionType: 'Pathophysiology and mechanism',
    guidelineFramework: 'ESC',
    patientDemographics: '58-year-old male with ESRD on haemodialysis and uraemic pericardial effusion developing hypotension (BP 86/56 mmHg) during ultrafiltration with NORMAL JVP',
    medicalHistory: 'Moderate pericardial effusion (1.5 cm) known for 1 week; aggressive 3.5-L fluid removal during dialysis precipitated hypotension.',
    clinicalExamination: 'BP 86/56 mmHg, HR 108 bpm, flat/normal JVP, NO pulsus paradoxus.',
    investigations: [{ parameter: 'Bedside TTE During Dialysis Hypotension', siValue: 'Moderate circumferential pericardial effusion (1.5 cm); Prominent RA systolic collapse (>50% of cycle) and clear RV early-diastolic collapse; IVC is SMALL (14 mm) and collapsible (>50%) due to intravascular volume depletion!' }],
    clinicalVignette:
      'During aggressive ultrafiltration on haemodialysis, a 58-year-old man with a moderate uraemic pericardial effusion (1.5 cm) becomes hypotensive (86/56 mmHg, HR 108 bpm) with **FLAT neck veins and NO pulsus paradoxus**. Bedside TTE shows **prominent RA collapse and RV early-diastolic collapse**, yet a **SMALL collapsible IVC (14 mm)**. What is this syndrome, why did **collapse occur despite a normal/small IVC**, and what is the **immediate bedside test/management**?',
    options: [
      'A small collapsible IVC completely rules out any form of tamponade in severely volume-depleted patients',
      '**LOW-PRESSURE CARDIAC TAMPONADE!** Because chamber collapse occurs whenever **intrapericardial pressure exceeds intracardiac diastolic pressure (even at LOW absolute pressures of 6–10 mmHg!)**, severe **intravascular volume depletion (haemodialysis ultrafiltration, aggressive diuretics, GI bleeding, dehydration)** drops RA/RV diastolic pressure below a modestly elevated pericardial pressure — triggering **true haemodynamic tamponade with RA/RV collapse WITHOUT elevated JVP, WITHOUT pulsus paradoxus, and WITH a small/normal IVC!** Immediate management: **stop ultrafiltration + gentle IV saline volume expansion** (which restores preload AND unmasks classic elevated filling pressures if tamponade persists) + **echo-guided pericardiocentesis** if haemodynamic compromise persists!',
      'Administer aggressive diuretics to shrink the pericardial effusion',
      'Start high-dose beta-blockers to slow the compensatory tachycardia of 108 bpm',
      'Low-pressure tamponade only ever occurs with massive >4 cm malignant effusions',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: **Low-pressure tamponade** is the **ONE classic exception** where severe hypovolaemia/dialysis produces true tamponade with a **normal/small IVC and flat JVP**!',
      'Correct: In **low-pressure tamponade** (hypovolaemia/dialysis/diuresis/bleeding), even modest intrapericardial pressure (`6–12 mmHg`) exceeds depleted intracavitary diastolic pressures -> **RA/RV collapse with flat JVP & small IVC**! **Stop ultrafiltration + IV volume challenge -> pericardiocentesis if persistent**!',
      'Incorrect: Further diuresis worsens hypovolaemia and triggers immediate cardiovascular collapse!',
      'Incorrect: Sinus tachycardia is the sole mechanism maintaining cardiac output during tamponade — **beta-blockers are contraindicated**!',
      'Incorrect: Even a **small-to-moderate effusion (1.0–1.5 cm)** can trigger low-pressure tamponade when intravascular volume drops abruptly!',
    ],
    correctAnswerExplanation:
      '**Low-Pressure Cardiac Tamponade** (first characterised by Antman & Sagristà-Sauleda; highlighted in **ESC 2025 Myo-Peri**) accounts for up to 15–20% of tamponade cases in oncology, diuretic, bleeding, and **haemodialysis** populations:\n- **Mechanism**: Tamponade is governed by **TRANSMURAL pressure (`Chamber diastolic pressure − Pericardial pressure`)**, NOT absolute pressure! When **hypovolaemia** lowers RA/RV pressure to 3–5 mmHg, a modest pericardial pressure of only 8–10 mmHg causes **full RA/RV collapse and shock** — WITHOUT distended JVP, WITHOUT IVC plethora, and often WITHOUT pulsus paradoxus!\n- **Echo Diagnostic Clues**: **Prominent RA & RV early-diastolic collapse** + **mitral/tricuspid respiratory Doppler variation** in a hypovolaemic patient with a small/moderate effusion.\n- **Management**: Stop fluid removal/diuretics + administer **cautious IV saline bolus (250–500 mL)** (improves cardiac output transiently; if tamponade physiology persists after euvolaemia -> **echo-guided pericardiocentesis** + intensified heparin-free dialysis for uraemic pericarditis)!',
    pathophysiology:
      'Severe preload depletion drops intracavitary diastolic pressure below a mildly elevated intrapericardial pressure, inverting the transmural filling gradient and collapsing the right heart despite normal central venous pressure.',
    diagnosticReasoningPathway:
      'Effusion + hypotension during dialysis/diuresis/bleeding -> spot RA/RV diastolic collapse despite flat JVP/small IVC -> recognise low-pressure tamponade -> stop ultrafiltration + IV saline + reassess for pericardiocentesis.',
    clinicalManagementImplications:
      'Prevents missed tamponade during dialysis or aggressive heart failure diuresis and avoids fatal further fluid removal.',
    examinationPearl:
      '**Low-Pressure Tamponade**: **Hypovolaemia / Dialysis / Diuresis** -> modest effusion collapses low-pressure RA/RV **WITHOUT high JVP or plethoric IVC**! Manage with **IV fluid resuscitation + pericardiocentesis if persistent**!',
    commonExaminationTrap:
      'Ruling out cardiac tamponade in a bleeding or haemodialysis patient solely because the JVP is flat and the IVC collapses >50%.',
    guidelineComparisonNotes:
      'ESC 2025 Myo-Peri Guidelines specifically highlight low-pressure tamponade as a critical pitfall where IVC plethora and elevated JVP are absent.',
    limitationsOfSingleViewOrData:
      'After modest fluid resuscitation restores normal preload, repeat echo confirms whether true pericardial constraint persists requiring pericardiocentesis.',
    guidelineIds: ['esc-2025-myo-peri'],
  }),

  buildEchoExpansionQuestion({
    num: 104,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Pericardial disease',
    title: 'Effusive-Constrictive Pericarditis — Post-Pericardiocentesis Haemodynamic Signature & Echo Diagnosis',
    category: 'Pericardial disease',
    subcategory: 'Effusive-constrictive pericarditis',
    difficulty: 'Specialist',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '54-year-old male with tuberculous pericardial effusion presenting with tamponade who underwent complete echo-guided drainage of 900 mL fluid',
    medicalHistory: 'Subacute pericardial tamponade; 900 mL exudative fluid completely evacuated to dryness on TTE.',
    clinicalExamination: 'BP improved mildly from 88/60 to 108/70 mmHg, YET JVP remains markedly elevated (+12 cm) with prominent x AND y descents and Kussmaul sign!',
    investigations: [{ parameter: 'Post-Pericardiocentesis TTE', siValue: 'Zero residual pericardial fluid (pericardial pressure dropped to 0 mmHg); HOWEVER, IVC remains plethoric (24 mm, <10% collapse), NEW striking septal bounce, mitral E respiratory variation 32%, septal e′ = 13 cm/s > lateral e′ = 8 cm/s (annulus reversus!), and expiratory hepatic vein diastolic flow reversal!' }],
    clinicalVignette:
      'After complete drainage of 900 mL of pericardial fluid (pericardial space now completely dry), a 54-year-old man’s **JVP stays elevated (+12 cm)** with Kussmaul sign, and post-drainage TTE shows **persistent IVC plethora (24 mm)**, **septal bounce**, **annulus reversus (septal e′ 13 > lateral e′ 8 cm/s)**, and **expiratory hepatic vein diastolic reversal**. What is the diagnosis, what anatomic layer causes the persistent constriction, and what is the **first-line treatment**?',
    options: [
      'Incomplete pericardiocentesis — re-insert needle immediately despite zero fluid on echo',
      'Restrictive cardiomyopathy because septal e′ is higher than lateral e′',
      '**EFFUSIVE-CONSTRICTIVE PERICARDITIS (ECP)!** Defined haemodynamically by **failure of right atrial pressure (or IVC plethora) to fall by >=50% (or below 10 mmHg) AFTER intrapericardial pressure is reduced to ~0 mmHg by complete pericardiocentesis**, unmasking underlying **VISCERAL (epicardial) constrictive pericarditis** (septal bounce, annulus reversus, expiratory hepatic diastolic reversal, persistent IVC plethora)! Because early ECP is frequently **INFLAMMATORY AND REVERSIBLE** (idiopathic, viral, tuberculous, post-cardiac injury), **FIRST-LINE therapy is TARGETED ANTI-INFLAMMATORY / AETIOLOGIC THERAPY (NSAIDs + Colchicine +/- Corticosteroids, or anti-TB therapy for tuberculous ECP!)** for 2–3 months (guided by CRP & CMR pericardial LGE!) — reserving **radical pericardiectomy** (requiring visceral epicardiectomy!) ONLY for chronic irreversible non-inflammatory constriction!',
      'Immediate emergency pericardiectomy is mandatory on day 1 for all patients with effusive-constrictive pericarditis',
      'Annulus reversus (septal e′ > lateral e′) rules out constrictive pericarditis',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: The pericardial space is completely dry — re-inserting a needle into an empty sac risks lethal myocardial laceration!',
      'Incorrect: **Annulus reversus (`septal e′ > lateral e′`)** is a classic hallmark of **CONSTRICTIVE PERICARDITIS** (in restrictive cardiomyopathy, BOTH septal and lateral e′ are severely reduced <6–7 cm/s with lateral > septal)!',
      'Correct: **Effusive-Constrictive Pericarditis** = **tamponade + underlying VISCERAL epicardial constriction unmasked after drainage** (persistent high RAP/plethoric IVC + septal bounce + annulus reversus + expiratory hepatic reversal) -> **treat underlying inflammation/aetiology FIRST (NSAIDs + colchicine +/- steroids, or anti-TB)** before considering pericardiectomy!',
      'Incorrect: Up to **50–70% of inflammatory effusive-constrictive pericarditis resolves completely with medical anti-inflammatory therapy** — rushing to surgery during active inflammation is unnecessary and risky!',
      'Incorrect: **Annulus reversus (`medial/septal e′ >= lateral e′`)** is one of the 3 core **Mayo Clinic criteria FOR constrictive pericarditis**!',
    ],
    correctAnswerExplanation:
      '**Effusive-Constrictive Pericarditis (ECP)** bridges cardiac tamponade and constrictive pericarditis (**ESC 2025 Myo-Peri Guidelines**):\n1. **Classic Definition (Sagristà-Sauleda)**: After pericardiocentesis lowers intrapericardial pressure to near 0 mmHg, **RAP fails to drop by >=50% (or stays >=10 mmHg)** — diagnosed non-invasively by **post-drainage TTE** showing **persistent IVC plethora** + **new/persistent septal bounce** + **annulus reversus (septal e′ > lateral e′)** + **respiratory mitral/hepatic Doppler variation**!\n2. **Anatomic Culprit**: The tight, inflamed **VISCERAL (epicardial) pericardium** (NOT just the parietal sac!).\n3. **Management**: Most subacute ECP is **transient/inflammatory** (idiopathic, post-pericardiotomy, TB) -> check **CRP** and **CMR pericardial oedema/LGE** -> treat medically FIRST with **high-dose NSAID + Colchicine** (plus **steroids / IL-1 blockers [anakinra/rilonacept]** if refractory, or **anti-TB therapy** if TB!) -> reserve **surgical pericardiectomy (including epicardiectomy!)** ONLY if chronic burnt-out constriction persists after 3–6 months!',
    pathophysiology:
      'Inflammatory thickening and fibrosis of the visceral epicardium encase the heart beneath a tense pericardial effusion; evacuating the fluid relieves tamponade but immediately unmasks rigid visceral constriction.',
    diagnosticReasoningPathway:
      'Perform routine post-pericardiocentesis TTE (check IVC, septal bounce, septal vs lateral e′, hepatic vein Doppler!) -> if constrictive physiology persists despite dry pericardial space -> diagnose ECP -> perform CRP + CMR LGE -> start anti-inflammatory/aetiologic therapy!',
    clinicalManagementImplications:
      'Avoids futile repeat tapping AND avoids premature high-risk pericardiectomy in reversible inflammatory effusive-constrictive disease.',
    examinationPearl:
      '**Effusive-Constrictive Pericarditis**: Dry pericardium post-tap YET **persistent plethoric IVC + septal bounce + annulus reversus** (visceral epicardium!) -> **Check CRP & CMR LGE -> Treat medically FIRST (NSAID + Colchicine +/- Steroids / IL-1 blocker / anti-TB)**!',
    commonExaminationTrap:
      'Discharging a patient after "successful" pericardiocentesis without a post-drainage echo check of the IVC, septal motion, and TDI e′ — missing underlying effusive-constrictive pericarditis.',
    guidelineComparisonNotes:
      'ESC 2025 Myo-Peri Guidelines emphasise post-pericardiocentesis echo screening for ECP and trial of anti-inflammatory therapy (including IL-1 antagonists in refractory inflammatory disease) before surgery.',
    limitationsOfSingleViewOrData:
      'CMR T2-STIR oedema and pericardial LGE are indispensable to distinguish reversible active inflammatory constriction from chronic calcified/burnt-out surgical constriction.',
    guidelineIds: ['esc-2025-myo-peri', 'ase-2025-diastolic-function'],
  }),

  buildEchoExpansionQuestion({
    num: 105,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Pericardial disease',
    title: 'Transient Inflammatory Constrictive Pericarditis vs Chronic Burnt-Out Constriction — Echo + CMR Triage for Anti-Inflammatory Therapy vs Pericardiectomy',
    category: 'Pericardial disease',
    subcategory: 'Transient vs chronic constrictive pericarditis',
    difficulty: 'Specialist',
    questionType: 'Management and clinical decision-making',
    guidelineFramework: 'ESC',
    patientDemographics: '49-year-old male 6 weeks after an episode of acute idiopathic pericarditis now presenting with ankle oedema, elevated JVP, and constrictive echo physiology',
    medicalHistory: 'Acute viral/idiopathic pericarditis 6 weeks ago treated with only 7 days of ibuprofen (no colchicine); CRP = 58 mg/L (markedly elevated).',
    clinicalExamination: 'BP 118/74 mmHg, HR 82 bpm, Kussmaul sign, pericardial knock, bilateral pitting oedema.',
    investigations: [{ parameter: 'TTE & Cardiac MRI', siValue: 'TTE: Septal bounce, septal e′ = 14 cm/s > lateral e′ = 9 cm/s, expiratory hepatic vein diastolic flow reversal, plethoric IVC; Cardiac MRI: Thickened (5 mm) pericardium with INTENSE T2-STIR OEDEMA AND CIRCUMFERENTIAL PERICARDIAL LATE GADOLINIUM ENHANCEMENT (LGE), NO pericardial calcification on CT' }],
    clinicalVignette:
      'Six weeks after undertreated acute pericarditis, a 49-year-old man has classic constrictive physiology on TTE (septal bounce, annulus reversus, expiratory hepatic reversal) with **CRP 58 mg/L**, **intense pericardial T2 oedema + circumferential pericardial LGE on CMR**, and **no calcification on CT**. What is the **correct management strategy** under the **ESC 2025 Myo-Peri Guidelines**?',
    options: [
      'Immediate radical surgical pericardiectomy because constrictive physiology is always irreversible once present on echo',
      'Diuretics alone without anti-inflammatory therapy',
      'Perform pericardiocentesis despite absence of effusion',
      '**EMPIRIC INTENSIVE ANTI-INFLAMMATORY THERAPY FOR 2–3 MONTHS (High-dose NSAID + Colchicine, escalating to Corticosteroids or anti-IL-1 agents [anakinra/rilonacept] if refractory/intolerant) + diuretics for congestion — DEFER SURGERY!** This is **TRANSIENT INFLAMMATORY CONSTRICTIVE PERICARDITIS** (subacute <3 months, **elevated CRP**, **intense pericardial T2 oedema & LGE on CMR**, **no heavy calcification**)! Up to **70–85% resolve COMPLETELY** with medical anti-inflammatory therapy (mean resolution ~8–12 weeks)! **Radical pericardiectomy** is strictly reserved for **CHRONIC (>3–6 months) NON-INFLAMMATORY / CALCIFIED ("burnt-out") constriction** (normal CRP, absent CMR LGE, heavy CT calcification) or failure of optimal medical therapy!',
      'Pericardial late gadolinium enhancement (LGE) on CMR proves irreversible calcified scar that never responds to medical therapy',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: Operating immediately on active transient inflammatory constriction exposes the patient to a 5–10% surgical mortality when **medical therapy cures ~75–85% completely**!',
      'Incorrect: Diuretics relieve oedema temporarily but do NOT resolve the underlying active pericardial inflammation driving constriction!',
      'Incorrect: There is no pericardial fluid to drain — this is inflammatory constrictive pericarditis.',
      'Correct: **Subacute (<3 months) + High CRP + Intense CMR T2 Oedema & Pericardial LGE + No Calcification** = **TRANSIENT INFLAMMATORY CONSTRICTION** -> **2–3 months of NSAID + Colchicine (+/- steroids / IL-1 blockers)** first-line -> repeat TTE/CMR to confirm resolution!',
      'Incorrect: Exact opposite! **Pericardial LGE + T2 oedema on CMR** indicates **ACTIVE VASCULARISED INFLAMMATION (neovascularisation)** — the #1 predictor of **COMPLETE REVERSIBILITY with anti-inflammatory therapy** (whereas **absent LGE + heavy CT calcium** = burnt-out fibrotic scar needing pericardiectomy)!',
    ],
    correctAnswerExplanation:
      'Echo confirms **constrictive physiology** (Mayo criteria: ventricular septal shift + preserved/elevated septal e′ >=9 cm/s + expiratory hepatic vein diastolic flow reversal!), while **CRP + CMR + CT** separate **medical** vs **surgical** constriction (**ESC 2025 Myo-Peri Guidelines**):\n- **Transient Inflammatory Constriction (TREAT MEDICALLY!)**: Duration `<3 months`, **elevated CRP/ESR**, **pericardial T2-STIR oedema & strong pericardial LGE on CMR**, minimal/no calcification -> **2–3 months NSAID + Colchicine** (add **corticosteroids** or **anti-IL-1 [anakinra/rilonacept]** if refractory) -> resolves completely in **~75–85%**!\n- **Chronic Irreversible ("Burnt-Out") Constriction (PERICARDIECTOMY!)**: Duration `>3–6 months`, normal CRP, **absent CMR pericardial LGE**, heavy pericardial calcification on CT -> definitive **radical surgical pericardiectomy** (phrenic-to-phrenic)!',
    pathophysiology:
      'Active pericardial inflammation causes acute fibrin deposition, vascular oedema, and transient stiffening that reverses cleanly once inflammatory cytokines (especially IL-1) are suppressed before mature collagen cross-linking and calcification occur.',
    diagnosticReasoningPathway:
      'Echo confirms constrictive physiology -> check symptom duration, CRP, and CMR pericardial LGE/T2 oedema (+ CT calcium) -> if active inflammation -> 2–3 months intensive anti-inflammatory therapy -> repeat TTE to verify resolution; if chronic/non-inflammatory -> surgical pericardiectomy.',
    clinicalManagementImplications:
      'Saves the majority of subacute constrictive pericarditis patients from unnecessary high-risk open-heart pericardiectomy.',
    examinationPearl:
      '**Transient Inflammatory Constriction**: Echo confirms constriction + **High CRP + CMR Pericardial LGE/Oedema** (LGE = **REVERSIBLE inflammation**, NOT dead scar!) -> **2–3 months NSAID + Colchicine (+/- Steroids / IL-1 blocker)** BEFORE ever considering surgery!',
    commonExaminationTrap:
      'Misinterpreting intense pericardial LGE on CMR as "irreversible fibrosis" (confusing it with myocardial infarct LGE!) and sending a patient with reversible inflammatory constriction straight to pericardiectomy.',
    guidelineComparisonNotes:
      'ESC 2025 Myo-Peri Guidelines strongly endorse CMR-guided triage (pericardial LGE/oedema) and recognise anti-IL-1 agents (anakinra/rilonacept) for refractory inflammatory constrictive pericarditis.',
    limitationsOfSingleViewOrData:
      'Echo alone cannot reliably measure pericardial thickness or distinguish active inflammation from burnt-out fibrosis — always pair echo with CRP and CMR/CT!',
    guidelineIds: ['esc-2025-myo-peri', 'ase-2025-diastolic-function'],
  }),

  buildEchoExpansionQuestion({
    num: 106,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Pericardial disease',
    title: 'Pericardial Effusion vs Left Pleural Effusion vs Epicardial Fat Pad — Classic PLAX Anatomical Landmarks',
    category: 'Pericardial disease',
    subcategory: 'Pericardial vs pleural effusion and fat pad',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ASE/EACVI',
    patientDemographics: '66-year-old obese female with heart failure undergoing bedside TTE showing a large echo-free posterior space and a smaller anterior echo-lucent rim',
    medicalHistory: 'Decompensated HFrEF with bilateral pleural effusions and obesity (BMI 35 kg/m²).',
    clinicalExamination: 'BP 132/78 mmHg, HR 82 bpm, dullness at left lung base, no pulsus paradoxus.',
    investigations: [{ parameter: 'PLAX Anatomical Landmarks', siValue: 'Large posterior echo-free space tracks POSTERIOR AND LATERAL to the descending thoracic aorta; A second smaller, mildly speckled echo-lucent layer lies ONLY ANTERIOR to the RV free wall, moves in tandem with the myocardium, and is completely absent posteriorly!' }],
    clinicalVignette:
      'On a parasternal long-axis (PLAX) echocardiogram of an obese 66-year-old woman with heart failure, a large posterior echo-free fluid collection tracks **POSTERIOR to the descending thoracic aorta**, while a separate mildly speckled echo-lucent rim sits **ONLY ANTERIOR to the RV free wall** and moves in unison with the heart. What are these **TWO structures**, and how do you avoid mistaking them for a large pericardial effusion?',
    options: [
      'Both collections are large loculated pericardial effusions requiring immediate pericardiocentesis',
      'Pericardial effusions always track posterior to the descending thoracic aorta in PLAX',
      'Epicardial fat pads are exclusively located posterior to the left atrium',
      '**1) Fluid tracking POSTERIOR to the descending thoracic aorta in PLAX is a LEFT PLEURAL EFFUSION** (whereas a **PERICARDIAL EFFUSION tracks ANTERIOR to the descending thoracic aorta**, tucking neatly into the oblique sinus between the LA and descending aorta!). **2) A mildly speckled echo-lucent layer located ONLY ANTERIOR to the RV free wall (absent posteriorly!) that moves with the myocardium in obese/elderly patients is an EPICARDIAL FAT PAD** (NOT an anterior pericardial effusion — free pericardial fluid gravitates posteriorly first when supine and is completely jet-black/anechoic)!',
      'Descending thoracic aorta landmark is visible only in the apical 4-chamber view',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: Attempting pericardiocentesis on an **epicardial fat pad** or **left pleural effusion** causes catastrophic **RV laceration or pneumothorax**!',
      'Incorrect: Exact opposite! The pericardial reflection attaches **ANTERIOR** to the descending aorta — so **PERICARDIAL effusion = ANTERIOR** to the descending aorta; **LEFT PLEURAL effusion = POSTERIOR** to the descending aorta!',
      'Incorrect: **Epicardial fat pads** classically sit **ANTERIOR** to the RV free wall (and AV groove), NOT purely behind the LA!',
      'Correct: **PLAX Descending Aorta Rule**: **ANTERIOR** to descending aorta = **Pericardial effusion**; **POSTERIOR** to descending aorta = **Left Pleural effusion**! **Anterior-only mildly speckled layer moving with RV** = **Epicardial Fat Pad**!',
      'Incorrect: The **descending thoracic aorta** (circular cross-section posterior to the LA/AV groove) is the signature landmark of the **PLAX view**!',
    ],
    correctAnswerExplanation:
      'Mastering the **PLAX Descending Aorta Landmark** prevents one of the most dangerous iatrogenic errors in bedside echocardiography:\n1. **Pericardial Effusion vs Left Pleural Effusion (PLAX)**:\n   - **Pericardial Effusion**: Tracks **ANTERIOR** to the descending thoracic aorta (sliding between the posterior LA/AV groove and the aorta).\n   - **Left Pleural Effusion**: Tracks **POSTERIOR** (and lateral) to the descending thoracic aorta (and never crosses anteriorly in front of the RV!).\n2. **Epicardial Fat Pad vs Anterior Pericardial Effusion**:\n   - **Epicardial Fat**: Located **ANTERIOR only** (over RV free wall, absent posteriorly!), has **faint low-level internal echoes/speckling**, **moves synchronously with the epicardium**, and is common in obesity/steroid use.\n   - **True Free Pericardial Effusion**: **Jet-black/anechoic**, appears **posteriorly first** in supine patients (gravity!) before spreading anteriorly (small `<10 mm`, moderate `10–20 mm`, large `>20 mm` measured in end-diastole!).',
    pathophysiology:
      'Anatomically, the posterior pericardial sac terminates anterior to the descending thoracic aorta (oblique sinus), creating an inviolable fascial boundary separating pericardial fluid from the left pleural cavity.',
    diagnosticReasoningPathway:
      'Identify circular descending thoracic aorta in PLAX -> trace fluid plane anterior (pericardial) vs posterior (pleural) -> inspect anterior RV layer for low-level speckling + absence of posterior fluid (epicardial fat pad) -> confirm in subcostal view.',
    clinicalManagementImplications:
      'Prevents catastrophic needle puncture of the RV myocardium (epicardial fat mimic) or unnecessary emergency pericardiocentesis for a benign heart-failure pleural effusion.',
    examinationPearl:
      '**PLAX Descending Aorta Rule**: **ANTERIOR** = **Pericardial effusion**; **POSTERIOR** = **Left Pleural effusion**! **Anterior-only mildly speckled rim moving with RV** = **Epicardial Fat Pad** (NEVER tap it!)!',
    commonExaminationTrap:
      'Mistaking a 1.5-cm anterior epicardial fat pad in an obese patient for an anterior pericardial effusion and attempting pericardiocentesis!',
    guidelineComparisonNotes:
      'ASE Pericardial Disease Guidelines and ESC 2025 Myo-Peri Guidelines emphasise end-diastolic sizing (<10 mm small, 10–20 mm moderate, >20 mm large) and descending-aorta landmark verification.',
    limitationsOfSingleViewOrData:
      'Rarely, loculated postoperative anterior effusions can sit anteriorly without posterior fluid — confirm across subcostal/apical views or CT/TOE if clinical suspicion is high.',
    guidelineIds: ['esc-2025-myo-peri'],
  }),

  buildEchoExpansionQuestion({
    num: 107,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Pericardial disease',
    title: 'Pericardial Cyst vs Congenital Absence of the Pericardium — Echo Differentiation & Management',
    category: 'Pericardial disease',
    subcategory: 'Pericardial cyst and congenital absence',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '42-year-old asymptomatic female with an incidental smooth rounded mass at the right cardiophrenic angle on chest X-ray',
    medicalHistory: 'Routine pre-employment chest radiograph showed a right cardiophrenic silhouette; completely asymptomatic.',
    clinicalExamination: 'BP 118/72 mmHg, HR 66 bpm, normal heart sounds.',
    investigations: [{ parameter: 'TTE & Cardiac CT/CMR', siValue: 'Thin-walled, unilocular, completely anechoic (echo-free) 4.2 cm oval fluid-filled structure adjacent to the RIGHT ATRIUM (right cardiophrenic angle) with NO internal Doppler flow, NO communication with cardiac chambers, and NO compression of RA/SVC; CT attenuation = 8 HU (simple water density)' }],
    clinicalVignette:
      'An asymptomatic 42-year-old woman has an incidental **4.2-cm thin-walled, unilocular, echo-free fluid-filled structure at the RIGHT cardiophrenic angle** adjacent to the right atrium with **no Doppler flow** and simple fluid density (8 HU) on CT. What is the diagnosis and appropriate management, AND what classic **echocardiographic triad** distinguishes **complete congenital absence of the left pericardium** (which mimics RV volume overload)?',
    options: [
      'Right atrial myxoma requiring urgent surgical excision',
      'Right coronary artery giant aneurysm requiring immediate stenting',
      '**BENIGN PERICARDIAL CYST (70% arise at the RIGHT cardiophrenic angle, 22% left, 8% superior/posterior mediastinum)!** Asymptomatic uncomplicated cysts require **CONSERVATIVE MANAGEMENT / PERIODIC OBSERVATION ONLY** (intervention — percutaneous aspiration or thoracoscopic resection — is reserved ONLY for compressive symptoms, rapid enlargement, or diagnostic uncertainty)! **Complete Congenital Absence of the Left Pericardium** classically mimics **RV volume overload (ASD)** on TTE with a striking **ECHO TRIAD**: **(1) Extreme leftward/posterior cardiac displacement ("teardrop" heart — PLAX shows unusually large anterior RV + apex shifted far laterally to mid-axillary line!), (2) Paradoxical anterior systolic septal motion (pseudoseptal dyssynchrony), AND (3) Hypermobile bulbous posterior LV free wall ("pendulum/swinging motion") — WITH completely normal Qp:Qs and NO ASD!**',
      'Complete congenital absence of the left pericardium causes high risk of lethal cardiac herniation requiring emergency surgery',
      'Partial left pericardial absence is always completely benign and never causes strangulation of the LAA or coronary arteries',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Myxomas are solid intracavitary masses (75% in LA attached to fossa ovalis), NOT extra-cardiac anechoic right cardiophrenic cysts!',
      'Incorrect: Coronary aneurysms show vigorous internal colour Doppler flow — pericardial cysts have **ZERO internal Doppler flow**!',
      'Correct: **Pericardial cyst** = benign unilocular anechoic water-density structure at **RIGHT cardiophrenic angle (70%)** -> **observe if asymptomatic**! **Complete absence of left pericardium** = extreme leftward shift + apparent RV enlargement + paradoxical septal motion + hypermobile LV wall (mimics ASD)!',
      'Incorrect: Classic board reversal! **COMPLETE absence of the left pericardium** is generally **BENIGN** (conservative management!), whereas **PARTIAL left pericardial defects** carry high risk of **lethal herniation/strangulation of the LAA, LV, or coronary arteries** -> **SURGICAL CLOSURE/PERICARDIOPLASTY**!',
      'Incorrect: Exact opposite — **PARTIAL** left pericardial absence carries the lethal herniation/strangulation risk (not complete absence)!',
    ],
    correctAnswerExplanation:
      'Two classic congenital pericardial anomalies frequently tested in postgraduate echocardiography (**ESC 2025 Myo-Peri**):\n1. **Pericardial Cyst**: Benign developmental coelomic cyst (**70% right cardiophrenic angle**), thin-walled, unilocular, completely echo-free, **zero colour Doppler flow**, water attenuation (0–20 HU) on CT -> **reassure & observe** if asymptomatic (drain/resect only if compressive symptoms).\n2. **Congenital Absence of the Pericardium (CAP)**:\n   - **Echo Clues (classic ASD mimic!)**: Unusual acoustic windows (apex shifted posteriorly to mid-axillary line!), **apparent RV enlargement in PLAX**, **paradoxical septal motion**, and **exaggerated hypermobile LV posterior wall** — confirmed on **CT/CMR** (lung tissue interposed between aorta and main PA + extreme levoposition!).\n   - **Crucial Surgical Rule**: **COMPLETE absence** = usually **benign** (no surgery!); **PARTIAL left-sided defect** = risk of **herniation/strangulation of LAA or LV** -> **surgical pericardioplasty / defect enlargement**!',
    pathophysiology:
      'Pericardial cysts arise from failed fusion of embryonic mesenchymal lacunae; pericardial absence stems from premature atrophy of the left common cardinal vein (duct of Cuvier), removing lateral constraint on the heart.',
    diagnosticReasoningPathway:
      'Right cardiophrenic anechoic avascular mass -> confirm simple water density on CT/CMR -> observe if asymptomatic! Extreme levoposition + paradoxical septum + apparent RV enlargement with NO shunt -> order CT/CMR to distinguish complete vs partial pericardial absence!',
    clinicalManagementImplications:
      'Prevents unnecessary thoracotomy for benign asymptomatic pericardial cysts and identifies high-risk partial pericardial defects before catastrophic herniation.',
    examinationPearl:
      '**Pericardial Cyst**: **70% Right cardiophrenic angle**, anechoic, **no Doppler flow** -> **Observe if asymptomatic**! **Absence of Pericardium**: Mimics ASD on TTE! **COMPLETE = Benign**; **PARTIAL = Herniation risk -> Surgery**!',
    commonExaminationTrap:
      'Confusing complete vs partial congenital pericardial absence — thinking complete absence is more dangerous when PARTIAL defects are the ones that strangulate the LAA/LV!',
    guidelineComparisonNotes:
      'ESC 2025 Myo-Peri Guidelines outline CT/CMR confirmation and conservative vs surgical management for both pericardial cysts and partial/complete pericardial absence.',
    limitationsOfSingleViewOrData:
      'TTE cannot directly visualise thin pericardial defects reliably; cardiac CT or CMR (showing lung tissue wedged between aorta and pulmonary artery) is the diagnostic gold standard.',
    guidelineIds: ['esc-2025-myo-peri'],
  }),

  buildEchoExpansionQuestion({
    num: 108,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Pericardial disease',
    title: 'Echo-Guided Pericardiocentesis — Optimal Entry Site Selection, Agitated Saline Verification & Pericardial Decompression Syndrome Prevention',
    category: 'Pericardial disease',
    subcategory: 'Echo-guided pericardiocentesis safety',
    difficulty: 'Advanced',
    questionType: 'Emergency and acute management',
    guidelineFramework: 'ESC',
    patientDemographics: '68-year-old female with a massive 3.4-cm chronic idiopathic pericardial effusion and early tamponade undergoing echo-guided pericardiocentesis',
    medicalHistory: 'Slowly accumulating huge pericardial effusion (estimated >1,500 mL); bedside TTE shows the largest fluid pocket closest to the skin (depth 2.2 cm, fluid pocket 3.4 cm) at the left apical intercostal window.',
    clinicalExamination: 'BP 98/68 mmHg, HR 106 bpm, JVP +10 cm, pulsus paradoxus 16 mmHg.',
    investigations: [{ parameter: 'Procedural Echo Guidance', siValue: 'Largest superficial fluid pocket = Left APICAL window (3.4 cm pocket, clear of lung/liver); Subxiphoid window has 1.2 cm pocket behind left hepatic lobe; After needle puncture, 5 mL agitated saline injected through sheath opacifies ONLY the pericardial space (NOT RV/LV cavities!)' }],
    clinicalVignette:
      'During echo-guided pericardiocentesis of a massive 3.4-cm chronic effusion, the **largest, most superficial fluid pocket** is at the **left apical window (3.4 cm)** compared with only 1.2 cm subxiphoid behind the liver. After needle access, **agitated saline** injected confirms microbubbles exclusively inside the pericardial space. What are the **TWO key procedural safety rules** of modern **echo-guided pericardiocentesis** regarding **(1) entry site selection** and **(2) maximum acute drainage volume** to prevent **Pericardial Decompression Syndrome (PDS)**?',
    options: [
      'Always use the blind subxiphoid approach regardless of echo fluid distribution, and drain all 1,800 mL rapidly in 5 minutes',
      '**1) ENTRY SITE = THE SITE WHERE THE FLUID POCKET IS LARGEST AND CLOSEST TO THE SKIN WITH NO INTERVENING VITAL STRUCTURES (most often APICAL [~65–70%] or parasternal on modern echo guidance — NOT blindly subxiphoid!)**, avoiding the internal mammary artery (3–5 cm lateral to sternum) and neurovascular bundle (go over the SUPERIOR rib border!), AND confirm position with **agitated saline bubbles** strictly inside the pericardial sac before dilating! **2) PREVENT PERICARDIAL DECOMPRESSION SYNDROME (PDS — acute paradoxical fatal biventricular failure/pulmonary oedema after rapid emptying of huge chronic effusions!) by DRAINING SLOWLY IN STAGES: remove <=500–1,000 mL initially (just enough to relieve tamponade), clamp the pigtail drain, and remove remaining fluid gradually over 24–48 hours until <25–30 mL/24h!**',
      'Agitated saline bubbles appearing inside the right ventricle confirm safe pericardial catheter placement',
      'Pericardial decompression syndrome is caused by myocardial puncture and never occurs after uncomplicated drainage',
      'Always remove the pericardial catheter immediately after single-shot aspiration in malignant effusions',
    ],
    correctIndex: 1,
    optionExplanations: [
      'Incorrect: Blind subxiphoid tapping has far higher liver/RV perforation rates, and rapidly dumping 1,800 mL in 5 minutes triggers lethal **Pericardial Decompression Syndrome (PDS)**!',
      'Correct: **Echo-guided pericardiocentesis** chooses the **largest, closest, unobstructed fluid window** (often **apical**!), verifies **agitated saline bubbles inside the pericardium**, and **limits acute drainage to <=500–1,000 mL** (staged drainage via indwelling pigtail catheter) to prevent **Pericardial Decompression Syndrome**!',
      'Incorrect: Agitated saline bubbles appearing inside the **RV or LV** prove **INADVERTENT CARDIAC CHAMBER PUNCTURE** — immediately STOP (do NOT dilate with a large sheath!) and withdraw under careful surgical standby!',
      'Incorrect: **Pericardial Decompression Syndrome (PDS)** is a haemodynamic/autonomic phenomenon (sudden abrupt RV/LV preload surge + loss of sympathetic tone + transient ischaemic/Takotsubo-like myocardial stunning) occurring after **overly rapid complete drainage of huge chronic effusions**!',
      'Incorrect: Leaving an **indwelling pigtail drain** until output drops **<25–30 mL/24h** dramatically reduces recurrence rates (especially in malignant effusions)!',
    ],
    correctAnswerExplanation:
      '**Modern Echo-Guided Pericardiocentesis Safety Protocol (Mayo Clinic / ESC 2025 Myo-Peri Guidelines)**:\n1. **Optimal Entry Site**: Use TTE to pick the window where the **effusion is LARGEST and CLOSEST to the chest wall** without intervening lung, liver, or internal mammary artery (typically **apical ~68%** > **subcostal ~20%** > **parasternal ~12%** — **>97% success, <1–2% major complications** vs >10–20% with blind subxiphoid!). Always track needle over the **superior border of the rib**.\n2. **Agitated Saline Confirmation**: Before advancing a large dilator/pigtail catheter, inject **5 mL agitated saline** through the needle/introducer -> dense microbubbles filling **ONLY the pericardial sac** (zero bubbles inside RV/LV!) confirms safe intrapericardial placement!\n3. **Preventing Pericardial Decompression Syndrome (PDS)**: Never rapidly empty >1 L from a huge chronic effusion! Drain **<=500–1,000 mL acutely** (until tamponade physiology/BP normalise), then drain the rest **intermittently over 24–48 hours** via indwelling pigtail until output `<25–30 mL/day`!',
    pathophysiology:
      'Abruptly decompressing a massive chronic effusion floods the right ventricle with sudden massive venous return while simultaneously removing compensatory sympathetic tone, precipitating acute biventricular overload, LV stunning, and flash pulmonary oedema (PDS).',
    diagnosticReasoningPathway:
      'Map all windows by TTE -> select largest closest clear pocket -> puncture superior rib border -> confirm pericardial agitated saline bubbles -> insert pigtail -> limit initial drainage <=500–1,000 mL -> stage remaining drainage over 24–48 h.',
    clinicalManagementImplications:
      'Eliminates blind-puncture catastrophes and prevents potentially fatal Pericardial Decompression Syndrome.',
    examinationPearl:
      '**Echo-Guided Pericardiocentesis**: Pick **LARGEST & CLOSEST window** (often **apical**!), verify with **agitated saline bubbles** BEFORE dilating, and **cap initial drainage <=500–1,000 mL** (staged drainage!) to prevent **Pericardial Decompression Syndrome**!',
    commonExaminationTrap:
      'Advancing a 7-Fr dilator over the wire without verifying agitated saline bubbles inside the pericardium — turning a survivable 18G RV needle stick into a fatal 7-Fr ventricular tear!',
    guidelineComparisonNotes:
      'ESC 2025 Myo-Peri Guidelines and EACVI Pericardial Consensus strongly mandate echo-guided site selection, agitated saline confirmation, and staged drainage (<1 L initial limit).',
    limitationsOfSingleViewOrData:
      'Remember that **Type A aortic dissection** and **post-MI free-wall rupture** with haemopericardium are **CONTRAINDICATIONS to full pericardiocentesis** (raising BP accelerates fatal rupture!) -> emergency cardiac surgery (only tiny 10–30 mL bridge tap if literally arresting en route to OR)!',
    guidelineIds: ['esc-2025-myo-peri'],
  }),

  buildEchoExpansionQuestion({
    num: 109,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Pericardial disease',
    title: 'Haemopericardium in Type A Aortic Dissection & Post-MI Free-Wall Rupture — Why Pericardiocentesis Is Contraindicated!',
    category: 'Aortic disease',
    subcategory: 'Contraindications to pericardiocentesis',
    difficulty: 'Advanced',
    questionType: 'Emergency and acute management',
    guidelineFramework: 'ESC',
    patientDemographics: '64-year-old hypertensive male presenting with sudden tearing interscapular pain, BP 84/56 mmHg, and a moderate echogenic pericardial effusion on emergency TTE',
    medicalHistory: 'Long-standing poorly controlled hypertension; acute severe tearing chest pain radiating to the back; troponin mildly raised.',
    clinicalExamination: 'BP 84/56 mmHg, HR 112 bpm, unequal radial pulses, diastolic murmur, raised JVP.',
    investigations: [{ parameter: 'Emergency Bedside TTE (PLAX & SSN)', siValue: 'Dilated ascending aorta (54 mm) with a mobile undulating INTIMAL DISSECTION FLAP in the proximal ascending aorta, moderate acute AR, AND a 1.8-cm echogenic (partially clotted) haemopericardium with RV diastolic collapse' }],
    clinicalVignette:
      'A 64-year-old man with tearing back pain and unequal pulses has BP 84/56 mmHg. Emergency bedside TTE shows a **54-mm ascending aorta with an intimal dissection flap (Type A dissection)** and a **1.8-cm echogenic haemopericardium with RV diastolic collapse**. Why is **standard full-volume pericardiocentesis STRICTLY CONTRAINDICATED** here, and what is the **ONLY life-saving treatment**?',
    options: [
      'Perform immediate full-volume pericardiocentesis (draining 500 mL) to raise BP to 160/90 mmHg before calling surgery',
      'Administer intravenous tenecteplase thrombolysis for suspected STEMI',
      '**EMERGENCY CARDIAC SURGERY (immediate transfer to operating theatre for Type A aortic repair) — FULL PERICARDIOCENTESIS IS CONTRAINDICATED (ESC Class III)!** In **Type A aortic dissection** (and **post-MI LV free-wall rupture**), pericardial haematoma pressure provides a partial **protective tamponading plug**; abruptly draining the pericardium spikes arterial blood pressure and shear stress (`dP/dt`), **blowing off the fragile clot and causing INSTANT FATAL EXSANGUINATING AORTIC RUPTURE!** (Only if the patient suffers imminent cardiac arrest/PEA en route to the OR and surgery is delayed may a **tiny, controlled 10–30 mL "bridge" aspiration** targeting bare survival SBP ~80–90 mmHg be considered!)',
      'Start high-dose intravenous heparin infusion immediately',
      'Manage conservatively with oral beta-blockers and repeat CT in 48 hours',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Raising BP to 160/90 mmHg by full pericardial drainage in Type A dissection **blows open the aortic rupture** — mortality approaches 90–100%!',
      'Incorrect: Thrombolysis in Type A aortic dissection is **universally lethal**!',
      'Correct: **Haemopericardium from Type A aortic dissection or post-MI LV free-wall rupture** = **CONTRAINDICATION to standard pericardiocentesis** -> **EMERGENCY DIRECT TRANSFER TO CARDIAC SURGERY** (strict BP/HR control; at most tiny controlled 10–30 mL bridge aspiration ONLY if actively arresting en route to OR)!',
      'Incorrect: Anticoagulation is strictly contraindicated in aortic dissection with haemopericardium!',
      'Incorrect: Type A aortic dissection with haemopericardium kills ~1–2% per hour (and even faster with tamponade) — **immediate emergency open surgery** is the ONLY curative option!',
    ],
    correctAnswerExplanation:
      'Always ask **"WHY is there blood/fluid in the pericardium?"** BEFORE reaching for a pericardiocentesis needle (**ESC 2025 Myo-Peri / ESC Aortic Guidelines**):\n- **TWO ABSOLUTE CONTRAINDICATIONS TO STANDARD PERICARDIOCENTESIS**:\n  1. **Acute Type A Aortic Dissection with Haemopericardium** (look for dilated ascending aorta, intimal flap, acute AR, echogenic clotted blood!)\n  2. **Post-MI LV Free-Wall Rupture (Subacute/Contained Rupture)** (recent MI + echogenic layered clot in pericardium + focal myocardial thinning/defect!)\n- **Why**: Draining fluid abruptly elevates arterial BP and LV `dP/dt`, dislodging the fragile fibrin plug and causing **catastrophic fatal rupture**! Transfer **STRAIGHT TO EMERGENCY CARDIAC SURGERY** (if literally arresting with unobtainable BP before OR, perform only a **minimal 10–30 mL controlled bridge aspiration** to restore bare perfusion SBP ~80–90 mmHg)!',
    pathophysiology:
      'Retrograde intrapericardial bleeding from a dissected ascending aorta or ruptured infarcted myocardium is partially self-tamponaded; abrupt decompression spikes systemic pressure and wall tension, rupturing the tear wide open.',
    diagnosticReasoningPathway:
      'Shock + echogenic pericardial effusion -> ALWAYS inspect ascending aorta (PLAX + high right parasternal + SSN) and LV wall motion -> spot Type A dissection flap or post-MI rupture -> STOP needle -> activate immediate emergency cardiothoracic surgery!',
    clinicalManagementImplications:
      'Direct emergency surgical transfer saves lives whereas reflexive aggressive pericardiocentesis precipitates fatal on-table exsanguination.',
    examinationPearl:
      '**Two Contraindications to Standard Pericardiocentesis**: **(1) Type A Aortic Dissection** & **(2) Post-MI Free-Wall Rupture** -> **STRAIGHT TO EMERGENCY SURGERY** (full drainage spikes BP and causes fatal rupture)!',
    commonExaminationTrap:
      'Performing rapid full pericardiocentesis for tamponade in an ER patient with tearing chest pain without inspecting the ascending aorta in PLAX for a Type A dissection flap!',
    guidelineComparisonNotes:
      'ESC 2025 Myo-Peri and ACC/AHA 2022 Aortic Guidelines both classify routine pericardiocentesis in Type A dissection tamponade as harmful/contraindicated except minimal bridge salvage in extremis.',
    limitationsOfSingleViewOrData:
      'TTE sensitivity for Type A dissection is ~75–85%; if unstable/suspicious, confirm immediately by CT aortogram (if stable enough) or intraoperative TOE in the OR!',
    guidelineIds: ['esc-2025-myo-peri', 'esc-2023-acs'],
  }),

  buildEchoExpansionQuestion({
    num: 110,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Pericardial disease',
    title: 'Post-Cardiac Injury Syndrome (Dressler / Post-Pericardiotomy Syndrome) — Echo Monitoring, Diagnostic Criteria & Colchicine Prophylaxis',
    category: 'Pericardial disease',
    subcategory: 'Post-cardiac injury syndrome (PCIS)',
    difficulty: 'Foundation',
    questionType: 'Management and clinical decision-making',
    guidelineFramework: 'ESC',
    patientDemographics: '63-year-old male 3 weeks after surgical AVR presenting with pleuritic chest pain, low-grade fever (38.0°C), raised CRP (112 mg/L), and moderate pericardial effusion',
    medicalHistory: 'Uncomplicated SAVR 21 days ago; now has positional chest pain relieved by leaning forward, left pleural effusion, and WBC 12.8 × 10⁹/L.',
    clinicalExamination: 'BP 126/76 mmHg, HR 88 bpm, triphasic pericardial friction rub, dull left lung base, no tamponade signs.',
    investigations: [{ parameter: 'TTE & Inflammatory Labs', siValue: 'Moderate circumferential pericardial effusion (1.4 cm) with fine fibrin strands, NO RA/RV collapse, normal collapsible IVC, normal prosthetic AV function; Left pleural effusion on chest X-ray; CRP = 112 mg/L; Blood cultures negative × 3' }],
    clinicalVignette:
      'Three weeks after surgical AVR, a 63-year-old man develops pleuritic positional chest pain, fever 38.0°C, **CRP 112 mg/L**, left pleural effusion, and a **moderate 1.4-cm pericardial effusion with NO tamponade** (negative blood cultures, normal valve prosthesis). What is the diagnosis, what are the **ESC 2025 Myo-Peri diagnostic criteria (>=2 of 5)**, and what is the **first-line treatment**?',
    options: [
      'Early prosthetic valve endocarditis — start 6 weeks of IV vancomycin and gentamicin despite negative blood cultures and normal valve',
      'High-dose systemic corticosteroids alone as first-line therapy without NSAIDs or colchicine',
      'Immediate surgical re-exploration to drain the 1.4-cm non-tamponading effusion',
      '**POST-CARDIAC INJURY SYNDROME (PCIS — encompassing post-pericardiotomy, Dressler post-MI, and post-traumatic/post-ablation pericarditis)!** Diagnosed when **>=2 of 5 criteria** occur weeks after myocardial/pericardial injury (after excluding infection/haemorrhage!): **(1) Fever without alternative cause, (2) Pericarditic/pleuritic chest pain, (3) Pericardial or pleural rub, (4) Pericardial effusion, (5) Pleural effusion with elevated CRP!** **FIRST-LINE therapy (ESC 2025 Class I)** is **HIGH-DOSE NSAID (aspirin preferred post-MI / ibuprofen post-surgery) + WEIGHT-ADJUSTED COLCHICINE (0.5 mg OD if <70 kg, 0.5 mg BD if >=70 kg) FOR 3 MONTHS** (NOT steroids first-line — steroids increase recurrence rates and are reserved for NSAID intolerance/failure!) + serial TTE to monitor for late tamponade or constriction!',
      'Asymptomatic small post-operative pericardial effusions without inflammation also require 3 months of high-dose NSAIDs and steroids',
    ],
    correctIndex: 3,
    optionExplanations: [
      'Incorrect: Always exclude infection first, but with 3 negative blood cultures, normal prosthetic valve, classic pleuritic pain, left pleural effusion, and pericardial rub at week 3, this is textbook **immune-mediated PCIS**!',
      'Incorrect: **Corticosteroids are SECOND-LINE** (after NSAID + colchicine failure/contraindication) because early steroid use promotes **chronic recurrent pericarditis**!',
      'Incorrect: A 1.4-cm effusion WITHOUT haemodynamic compromise responds to **medical anti-inflammatory therapy** — surgical drainage is NOT indicated!',
      'Correct: **PCIS (>=2/5 criteria: fever, pleuritic pain, rub, pericardial effusion, pleural effusion + high CRP)** -> **Class I FIRST-LINE = High-dose NSAID (aspirin post-MI!) + Colchicine (3 months)** + echo surveillance for late tamponade/constriction!',
      'Incorrect: **Asymptomatic** small post-operative effusions without elevated CRP or symptoms resolve spontaneously and **do NOT require NSAIDs/steroids** (which worsen bleeding/GI/renal risk)!',
    ],
    correctAnswerExplanation:
      '**Post-Cardiac Injury Syndrome (PCIS)** includes post-pericardiotomy syndrome (10–30% post-surgery), Dressler syndrome (post-MI), and post-ablation/CIED/PCI pericarditis (**ESC 2025 Myo-Peri Guidelines**):\n- **Diagnosis**: Latency of days-to-weeks post-injury + **>=2 of 5 criteria** (fever without infection, pericarditic/pleuritic pain, rub, pericardial effusion, pleural effusion + elevated CRP).\n- **Role of Echocardiography**: Quantify effusion size, **exclude tamponade** (or loculated clot!), verify intact prosthetic valve/LV wall, and perform **follow-up TTE** (PCIS carries a ~2–3% risk of evolving into **constrictive pericarditis**!).\n- **Treatment (Class I)**: **NSAID (aspirin preferred post-MI; ibuprofen/aspirin post-surgery) + Colchicine (3 months; halved if <70 kg)** + exercise restriction until CRP/symptoms normalise. **Prophylaxis**: Perioperative **colchicine** (COPPS/COPPS-2 trials) halves post-pericardiotomy syndrome incidence!',
    pathophysiology:
      'Exposure of damaged pericardial/myocardial neo-antigens triggers an autoinflammatory immune-complex/IL-1 response against pleuro-pericardial serosa 1–6 weeks after cardiac injury.',
    diagnosticReasoningPathway:
      'Post-op/post-MI pleuritic pain + fever + high CRP -> exclude infection/PE/haemorrhage -> TTE assesses effusion size, tamponade, and prosthesis -> start NSAID + 3 months colchicine -> follow CRP & repeat TTE.',
    clinicalManagementImplications:
      'Adding colchicine cuts recurrence risk by >50% and prevents progression to constrictive pericarditis.',
    examinationPearl:
      '**PCIS (Dressler / Post-Pericardiotomy)**: **>=2 of 5** (fever, pleuritic pain, rub, pericardial effusion, pleural effusion + high CRP) -> **Class I = High-dose NSAID (aspirin post-MI!) + Colchicine (3 months)**! Avoid steroids first-line!',
    commonExaminationTrap:
      'Prescribing prednisolone first-line for uncomplicated PCIS instead of NSAID + colchicine — dramatically increasing risk of refractory recurrent pericarditis.',
    guidelineComparisonNotes:
      'ESC 2025 Myo-Peri Guidelines reinforce NSAID + colchicine as Class I first-line therapy and IL-1 blockers (anakinra/rilonacept) for colchicine-resistant steroid-dependent recurrent pericarditis.',
    limitationsOfSingleViewOrData:
      'In post-cardiac surgery patients, always consider TOE if prosthetic valve endocarditis or posterior loculated clot cannot be excluded by TTE.',
    guidelineIds: ['esc-2025-myo-peri'],
  }),

  buildEchoExpansionQuestion({
    num: 111,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Pericardial disease',
    title: 'Swinging Heart Sign & Electrical Alternans in Massive Chronic Pericardial Effusion — Haemodynamic Significance & Risk Stratification',
    category: 'Pericardial disease',
    subcategory: 'Massive pericardial effusion and swinging heart',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '71-year-old female with hypothyroidism and a massive 4.2-cm circumferential pericardial effusion displaying dramatic anterior-posterior cardiac swinging on TTE',
    medicalHistory: 'Severe untreated hypothyroidism (TSH 92 mIU/L); slow progressive fatigue over 6 months; BP 118/74 mmHg, HR 64 bpm, no acute shock.',
    clinicalExamination: 'BP 118/74 mmHg, HR 64 bpm, distant heart sounds, mild facial myxoedema, ECG shows beat-to-beat alternating QRS amplitude (electrical alternans).',
    investigations: [{ parameter: 'TTE Massive Effusion', siValue: 'Huge circumferential anechoic pericardial effusion (4.2 cm end-diastolic space!) with dramatic pendular anterior-posterior "SWINGING HEART" motion inside the fluid sac; Mild transient RA indentation without sustained collapse; Normal IVC respiratory collapse' }],
    clinicalVignette:
      'A 71-year-old woman with severe hypothyroidism (TSH 92 mIU/L) has a **4.2-cm massive circumferential pericardial effusion** with a dramatic **"swinging heart" sign** on TTE and **total electrical alternans** on 12-lead ECG, yet she is normotensive (118/74 mmHg, HR 64 bpm) without overt tamponade. What causes **electrical alternans** mechanically, why can **massive chronic effusions (>2 cm)** stay normotensive, and what is the **long-term risk of untreated chronic large idiopathic effusions**?',
    options: [
      'Electrical alternans is caused by alternating left and right bundle branch block every other beat',
      'A 4.2-cm pericardial effusion with a swinging heart is ALWAYS immediately fatal without emergency surgery regardless of aetiology',
      '**THE "SWINGING HEART" PENDULAR MOTION (occurring at half the heart rate — 1 complete swing per 2 cardiac cycles!) physically shifts the heart’s electrical axis toward and away from the chest electrodes on alternate beats, producing TOTAL ELECTRICAL ALTERNANS (P, QRS, and T)!** Because slow accumulation over months stretches the pericardium along its compliant curve, **massive chronic effusions (especially hypothyroid/myxoedema!) can remain haemodynamically compensated without tamponade** — and **hypothyroid effusions resolve completely with LEVOTHYROXINE replacement (NO drainage needed unless true tamponade!)**! Conversely, **large (>2 cm) chronic (>3 months) IDIOPATHIC effusions** carry a **~30–35% risk of unexpected progression to tamponade** (warranting careful surveillance or elective drainage if progressive/symptomatic)!',
      'Hypothyroid pericardial effusions never resolve with thyroid hormone replacement and always require a pericardial window',
      'Pericardial effusion size is measured at end-systole rather than end-diastole',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Electrical alternans in massive pericardial effusion is purely **mechanical pendular swinging** of the entire heart (altering P, QRS, and T amplitude!), NOT alternating bundle branch block!',
      'Incorrect: **Rate of accumulation** — NOT absolute size — determines acute tamponade! Slowly stretching myxoedema effusions of 4 cm are often remarkably well tolerated and resolve with levothyroxine!',
      'Correct: **Swinging heart** (1:2 oscillation) -> **total electrical alternans**! **Slow chronic stretch** explains preserved BP in **hypothyroid effusions** (treat with **levothyroxine**, tap ONLY if true tamponade!); **chronic >3-month large (>2 cm) IDIOPATHIC effusions** carry ~30% tamponade risk!',
      'Incorrect: **Hypothyroid (myxoedema) pericardial effusions** classically **resolve completely** over weeks-to-months of **levothyroxine therapy** without invasive drainage unless tamponade occurs!',
      'Incorrect: Per **ASE & ESC 2025**, pericardial effusion width is ALWAYS measured in **END-DIASTOLE** (`<10 mm` small, `10–20 mm` moderate, `>20 mm` large)!',
    ],
    correctAnswerExplanation:
      '**Massive Chronic Pericardial Effusions & the Swinging Heart Sign (ESC 2025 Myo-Peri Guidelines)**:\n- **Swinging Heart -> Electrical Alternans**: When the heart floats freely inside a massive fluid sac, it swings in a 2:1 harmonic pendulum motion — rotating toward and away from chest leads every alternate beat to generate **total electrical alternans** (P-QRS-T).\n- **Sizing Standard**: Measured strictly in **END-DIASTOLE**: `<10 mm` = Small, `10–20 mm` = Moderate, `>20 mm` = Large.\n- **Aetiology-Driven Triage**:\n  - **Hypothyroidism (myxoedema)**, **uraemia**, **heart failure**, **autoimmune**: Treat the underlying disease (e.g. **levothyroxine**!) — avoid unnecessary tapping unless true tamponade!\n  - **High-risk flags for malignant/bacterial/TB aetiology**: Tamponade without inflammatory signs (malignancy!), fever >38°C, subacute onset, failure of NSAIDs -> diagnostic/therapeutic drainage!\n  - **Chronic (>3 mo) large (>20 mm) idiopathic effusion**: ~30% eventual risk of unexpected tamponade -> close echo follow-up or elective pericardiocentesis if symptomatic/enlarging.',
    pathophysiology:
      'Slow chronic pericardial fluid accumulation allows gradual fibrous pericardial stretching (high compliance), accommodating >1–2 L at near-normal intrapericardial pressure until the steep vertical knee of the pressure-volume curve is reached.',
    diagnosticReasoningPathway:
      'Large effusion (>20 mm end-diastole) -> rule out tamponade clinically & by echo -> check TSH, CRP, renal function, autoantibodies, malignancy clues -> treat reversible systemic cause (levothyroxine!) vs tap if tamponade or suspected bacterial/malignant/TB aetiology.',
    clinicalManagementImplications:
      'Prevents unnecessary invasive pericardiocentesis (and PDS risk!) in stable hypothyroid myxoedema effusions while ensuring high-risk chronic effusions are safely monitored.',
    examinationPearl:
      '**Swinging Heart**: 2:1 pendular motion -> **Total Electrical Alternans**! Measure effusion in **END-DIASTOLE** (`<10 / 10–20 / >20 mm`)! **Hypothyroid huge effusion WITHOUT tamponade -> Levothyroxine (do NOT tap unnecessarily!)**!',
    commonExaminationTrap:
      'Rushing to emergent pericardiocentesis in a normotensive, bradycardic hypothyroid patient purely because the effusion looks huge (4 cm) on echo without any tamponade physiology.',
    guidelineComparisonNotes:
      'ESC 2025 Myo-Peri Guidelines provide a dedicated triage algorithm for pericardial effusions based on tamponade, inflammatory signs (CRP), known medical disease (TSH/CKD), and size >20 mm.',
    limitationsOfSingleViewOrData:
      'Notice that **pseudo-mitral valve prolapse** and **pseudo-SAM** frequently appear on M-mode/2D when the entire heart swings violently inside a massive effusion — do not misdiagnose true MVP or HCM!',
    guidelineIds: ['esc-2025-myo-peri'],
  }),

  buildEchoExpansionQuestion({
    num: 112,
    echoDomain: 'guideline_clinical_reasoning',
    echoCurriculumCategory: 'Pericardial disease',
    title: 'Pericardial Thickening & Calcification vs Constrictive Physiology — Why Up to 20% of Constriction Has Normal Pericardial Thickness!',
    category: 'Pericardial disease',
    subcategory: 'Normal-thickness constrictive pericarditis',
    difficulty: 'Specialist',
    questionType: 'Pathophysiology and mechanism',
    guidelineFramework: 'ESC',
    patientDemographics: '61-year-old male 4 years after prior CABG presenting with refractory ascites, leg oedema, Kussmaul sign, and normal pericardial thickness (1.5 mm) on chest CT',
    medicalHistory: 'Prior CABG 4 years ago; referred to hepatology for "cryptogenic cirrhosis" before cardiology review; chest CT reported "normal pericardial thickness (<2 mm), no calcification — constrictive pericarditis excluded."',
    clinicalExamination: 'BP 112/72 mmHg, HR 78 bpm, JVP +14 cm rising on inspiration (Kussmaul sign), ascites, normal liver synthetic function.',
    investigations: [{ parameter: 'Comprehensive Diastolic & Constrictive TTE', siValue: 'Normal LVEF = 60%, Normal LA size; Striking respirophasic septal bounce; Mitral E drops 31% on inspiration; Septal e′ = 13.5 cm/s > Lateral e′ = 8.2 cm/s (annulus reversus!); Prominent expiratory hepatic vein diastolic flow reversal (diastolic reversal/forward ratio = 1.1); Plethoric IVC (26 mm)' }],
    clinicalVignette:
      'Four years after CABG, a 61-year-old man with refractory ascites and Kussmaul sign had a chest CT reporting **"normal pericardial thickness (<2 mm) and no calcification — constrictive pericarditis excluded"**. Yet his TTE satisfies all three Mayo Clinic constrictive criteria (**septal bounce**, **annulus reversus [septal e′ 13.5 > lateral e′ 8.2 cm/s]**, and **expiratory hepatic vein diastolic flow reversal**). What critical physiological truth resolves this apparent contradiction?',
    options: [
      'A normal pericardial thickness (<2 mm) on CT completely rules out constrictive pericarditis — diagnose liver cirrhosis',
      'Pericardial calcification on CT or chest X-ray automatically proves active constrictive haemodynamics',
      '**UP TO 18–20% OF SURGICALLY PROVEN CONSTRICTIVE PERICARDITIS CASES HAVE COMPLETELY NORMAL PERICARDIAL THICKNESS (<2 mm) AND ZERO CALCIFICATION ON CT/CMR (especially post-cardiac surgery and post-radiation constriction!)** Conversely, a **thickened or calcified pericardium on CT does NOT prove constriction** unless haemodynamic physiology is present! **CONSTRICTIVE PERICARDITIS IS A HAEMODYNAMIC / PHYSIOLOGICAL DIAGNOSIS (made by Echo Mayo criteria or simultaneous LV/RV catheterisation showing ventricular interdependence!) — NEVER excluded by normal CT pericardial thickness!** Furthermore, **2D TTE is UNRELIABLE for measuring pericardial thickness** (gain-dependent specular artefact) — rely on **PHYSIOLOGY**!',
      '2D TTE is the gold standard for measuring exact pericardial thickness in millimetres',
      'Post-cardiac surgery constrictive pericarditis always shows heavy circumferential pericardial calcification',
    ],
    correctIndex: 2,
    optionExplanations: [
      'Incorrect: Classic board & real-world catastrophe — **~18–20% of biopsy/surgery-proven constrictive pericarditis has NORMAL pericardial thickness (<2 mm)** on CT (Mayo Clinic landmark series: Talreja et al.)!',
      'Incorrect: **Pericardial calcification is an ANATOMIC finding**, NOT a haemodynamic diagnosis — many patients with heavy pericardial calcium have completely normal filling haemodynamics!',
      'Correct: **Constriction is a PHYSIOLOGICAL diagnosis (Echo Mayo criteria / simultaneous LV-RV cath interdependence)** — **~20% have normal pericardial thickness (<2 mm) on CT**, and **heavy CT calcium alone does NOT prove constriction**!',
      'Incorrect: Standard TTE grossly misestimates pericardial thickness due to beam width, acoustic gain, and reverberations (CT/CMR measures thickness, while **TTE measures PHYSIOLOGY**)!',
      'Incorrect: Post-surgical and post-radiation constriction frequently present with thin, tightly adherent, **non-calcified** visceral/parietal pericardial scarring!',
    ],
    correctAnswerExplanation:
      'This landmark principle (**Talreja/Mayo Clinic & ESC 2025 Myo-Peri Guidelines**) saves patients from years of misdiagnosis as "cryptogenic cirrhosis":\n1. **Normal Thickness Does NOT Rule Out Constriction**: **~18–20% of surgically confirmed constrictive pericarditis** (especially post-cardiac surgery!) has **normal pericardial thickness (<=2 mm)** and **no calcification** on CT/CMR!\n2. **Thickening/Calcium Does NOT Rule In Constriction**: Thickened/calcified pericardium is purely anatomic — constriction exists ONLY when **constrictive haemodynamics** (dissociation of intrathoracic/intracardiac pressures + exaggerated ventricular interdependence) are proven!\n3. **The 3 Mayo Clinic Echo Criteria** (Sensitivity 87%, Specificity 91%):\n   - **Respiration-related ventricular septal shift (septal bounce)** + EITHER:\n   - **Medial/septal e′ >=9 cm/s** (often **annulus reversus**: `septal e′ > lateral e′`), OR\n   - **Hepatic vein expiratory diastolic flow reversal ratio >=0.79** (when BOTH septal shift + hepatic reversal + medial e′ >=9 are present -> **specificity ~97%**)!',
    pathophysiology:
      'Even a thin (<2 mm) fibrotic, non-distensible epicardial/pericardial shell loses elastic compliance, uncoupling intrathoracic pressure swings from intracardiac chambers and creating fixed-volume ventricular interdependence.',
    diagnosticReasoningPathway:
      'Unexplained right heart failure / ascites (especially post-CABG or post-radiation) -> ALWAYS perform full constrictive echo protocol (respirometer septal shift + septal vs lateral e′ + hepatic vein Doppler) regardless of normal CT thickness -> confirm with simultaneous LV/RV cath if equivocal -> pericardiectomy!',
    clinicalManagementImplications:
      'Prevents years of delayed diagnosis ("cryptogenic cirrhosis") and delivers curative surgical pericardiectomy for normal-thickness constriction.',
    examinationPearl:
      '**Constrictive Pericarditis Golden Rule**: **~20% have NORMAL pericardial thickness (<2 mm) on CT!** Constriction is a **PHYSIOLOGICAL diagnosis** (**Mayo Echo Triad**: Septal bounce + Septal e′ >=9 / Annulus reversus + Expiratory hepatic diastolic reversal) — **NEVER exclude it from a normal CT!**',
    commonExaminationTrap:
      'Abandoning the diagnosis of constrictive pericarditis in a post-CABG patient with ascites and Kussmaul sign because a radiologist reported "normal pericardial thickness on CT."',
    guidelineComparisonNotes:
      'ESC 2025 Myo-Peri and ASE 2025 Diastolic Function Guidelines both prominently warn that normal pericardial thickness on CT/CMR never excludes constrictive pericarditis.',
    limitationsOfSingleViewOrData:
      'In atrial fibrillation (variable R-R intervals), mitral inflow respiratory variation is hard to interpret — rely on **septal bounce**, **annulus reversus (septal e′ >=9 > lateral e′)**, and **hepatic vein expiratory diastolic flow reversal** (or invasive simultaneous LV-RV pressure tracings)!',
    guidelineIds: ['esc-2025-myo-peri', 'ase-2025-diastolic-function'],
  }),
];
