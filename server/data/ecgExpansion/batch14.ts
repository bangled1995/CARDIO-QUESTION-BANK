import { buildExpansionEcgQuestion } from './ecgExpansionHelpers.ts';
import type { CardiologyEcgQuestionRecord } from '../../../src/types/ecg.ts';

/**
 * Phase 7B ECG Masterclass Expansion — Batch 14 (15 questions: ECG-EXP-196 to ECG-EXP-210)
 * Cases covered: ECG_017 (9 questions -> 12/12) & ECG_018 (6 questions)
 * Difficulty balance: 2 Foundation, 7 Advanced, 6 Specialist
 */
export const ECG_EXPANSION_BATCH_14: CardiologyEcgQuestionRecord[] = [
  buildExpansionEcgQuestion({
    id: 'ECG-EXP-196',
    caseKey: 'ECG_017',
    ecgDomain: 'diagnosis',
    title: 'Scar-Related Monomorphic VT in Prior Multiterritory MI — 12-Lead Exit-Site Localisation (RBBB-like vs LBBB-like Morphology)',
    scenarioBody:
      'A 68-year-old man with prior multiterritory anterior and inferior MI (LVEF 29%, linked ECG_017) presents with haemodynamically tolerated **sustained monomorphic ventricular tachycardia at 166 bpm** (QRS 176 ms, AV dissociation confirmed). The VT 12-lead ECG shows a **dominant tall monophasic R wave in lead V1 (RBBB-like morphology)**, **negative QRS (QS) across leads II, III, and aVF (superior axis −100°)**, and **negative concordance in V4–V6**. Where in the heart is the VT exit site located?',
    patientDemographics: '68-year-old male with prior MI and sustained monomorphic VT (RBBB-like V1, superior axis, negative V4–V6)',
    medicalHistory: 'Prior anterior + inferior MI, LVEF 29%, ICD in situ (VT below therapy zone).',
    clinicalExamination: 'BP 108/68 mmHg, HR 166 bpm regular, mild dyspnoea, alert.',
    investigations: [
      { parameter: '12-lead VT morphology', siValue: 'RBBB-like (tall R in V1), superior axis (negative II/III/aVF), negative V4–V6', flag: 'Critical' },
    ],
    options: [
      'Right ventricular outflow tract (RVOT) free wall',
      'High anterobasal left ventricle near the mitral annulus',
      'Right ventricular apex',
      '**Inferior-apical left ventricular wall** — an **RBBB-like V1** places the exit in the **LEFT ventricle** (activation spreading left-to-right toward V1), a **superior axis (negative II/III/aVF)** places it on the **INFERIOR wall** (activation moving inferior-to-superior), and **negative V4–V6** places it **APICALLY** (moving away from the apex toward the base)!',
      'Left ventricular outflow tract (LVOT) aortomitral continuity',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Every cardiology fellow must master 3-axis **12-lead VT exit-site localisation** (Josephson/Miller principles): (1) **V1 polarity**: **RBBB-like (positive V1)** = **Left Ventricle** (wavefront travels away from LV toward right-sided V1); **LBBB-like (negative V1)** = **Right Ventricle or LV septum**! (2) **Inferior leads (II, III, aVF)**: **Negative (superior axis)** = **Inferior wall**; **Positive (inferior axis)** = **Superior/anterior/outflow tract**! (3) **Precordial transition V4–V6**: **Negative V4–V6** = **Apical exit** (wavefront moves apex-to-base away from V5–V6); **Positive V4–V6 (positive concordance)** = **Basal exit**! Combining all three -> **Inferior-apical LV scar exit**!',
    incorrectOptionExplanations: {
      '0': 'RVOT VT exhibits LBBB-like V1 (negative V1) + strong INFERIOR axis (tall positive II, III, aVF).',
      '1': 'Anterobasal LV VT exhibits positive concordance across V1–V6 and an inferior axis (positive II, III, aVF).',
      '2': 'RV apical VT exhibits LBBB-like (negative) V1 + superior axis.',
      '3': 'Correct: RBBB-like V1 (LV) + superior axis (inferior wall) + negative V4–V6 (apical) -> Inferior-apical LV exit site!',
      '4': 'LVOT VT exhibits an inferior axis (tall positive R waves in II, III, aVF) and early precordial positivity (V2/V3 transition).',
    },
    pathophysiology:
      'Macro-re-entrant circuit around fibrotic post-MI scar exits at the inferior-apical LV border zone, directing depolarisation rightward (positive V1), superiorly (negative II/III/aVF), and basally (negative V4–V6).',
    clinicalManagementImplications:
      'Always capture a **12-lead ECG of clinical VT** before cardioversion whenever haemodynamically stable — it serves as the roadmap for subsequent substrate/activation catheter ablation!',
    examinationPearl:
      '3-Step VT Exit Localisation: **V1 Positive = LV** (V1 Negative = RV/Septum); **II/III/aVF Negative = Inferior Wall** (Positive = Superior/OT); **V4–V6 Negative = Apex** (Positive = Base)!',
    commonExaminationTrap:
      'Assuming "RBBB-like VT in V1 originates in the right ventricle" — the EXACT opposite is true (RBBB-like V1 = LEFT ventricle; LBBB-like V1 = RIGHT ventricle/septum)!',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2022-va-scd', section: '12-lead ECG localisation and catheter ablation of scar-related VT' },
    ],
    structuredOverrides: {
      qrsMorphology: 'Sustained monomorphic VT: RBBB-like V1 + superior axis + negative V4–V6 -> inferior-apical LV exit site.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-197',
    caseKey: 'ECG_017',
    ecgDomain: 'management',
    title: 'Recurrent ICD Shocks for Scar-Related Monomorphic VT — Catheter Ablation Superior to Escalating Antiarrhythmic Drugs (VANISH & VANISH2)',
    scenarioBody:
      'A 70-year-old man with chronic ischaemic cardiomyopathy (prior multiterritory MI, LVEF 30%, linked ECG_017) and a primary prevention ICD has received **three appropriate ICD shocks** for scar-related monomorphic VT over the past 2 months despite maximally tolerated carvedilol and **amiodarone** (normal electrolytes, no acute ischaemia on coronary angiography). Per the **2022 ESC VA-SCD Guidelines** and the **VANISH / VANISH2** trials, what is the Class I definitive rhythm-control intervention?',
    patientDemographics: '70-year-old male with ischaemic cardiomyopathy, ICD, and recurrent monomorphic VT shocks on amiodarone',
    medicalHistory: 'Prior multiterritory MI, LVEF 30%, ICD; 3 appropriate shocks for monomorphic VT despite beta-blocker + amiodarone.',
    clinicalExamination: 'BP 114/70 mmHg, HR 60 bpm, euvolaemic, anxious following ICD shocks.',
    investigations: [
      { parameter: 'ICD interrogation', siValue: '3 episodes monomorphic VT (cycle length 340 ms) terminated by 36 J shock; no acute coronary stenosis', flag: 'Critical' },
    ],
    options: [
      'Add oral flecainide 100 mg twice daily on top of amiodarone',
      'Switch from amiodarone to dronedarone 400 mg twice daily',
      'Turn off all ICD shock therapies permanently',
      'Increase amiodarone loading dose to 1,200 mg/day indefinitely with no electrophysiology referral',
      '**Urgent catheter ablation of the ischaemic VT scar substrate** (Class I ESC 2022 VA-SCD!) — proven in **VANISH** (superior to escalating antiarrhythmic therapy in reducing composite death, VT storm, and appropriate ICD shocks) and further supported as first-line over sotalol/amiodarone in **VANISH2**!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'In patients with **coronary artery disease (post-MI scar)** and **recurrent symptomatic sustained monomorphic VT or ICD shocks despite chronic amiodarone**, **catheter ablation is a Class I (Level A/B) recommendation** in the **2022 ESC VA-SCD Guidelines**! In the landmark **VANISH trial**, VT catheter ablation significantly outperformed escalating antiarrhythmic drug therapy (higher-dose amiodarone or adding mexiletine) for the primary composite of death, VT storm, or appropriate ICD shocks — and **VANISH2** (NEJM 2024) further demonstrated first-line VT ablation superiority over AADs! Meanwhile, **flecainide (CAST trial)** and **dronedarone (ANDROMEDA trial)** are **Class III (lethal!)** in ischaemic cardiomyopathy / HFrEF!',
    incorrectOptionExplanations: {
      '0': 'Flecainide is Class III (Lethal — CAST trial!) in post-MI structural heart disease due to proarrhythmic mortality!',
      '1': 'Dronedarone is Class III (Contraindicated — ANDROMEDA trial!) in decompensated/severe HFrEF due to doubled mortality!',
      '2': 'Disabling ICD therapies without eliminating VT exposes the patient to unrescued sudden cardiac death.',
      '3': 'Escalating amiodarone to 1,200 mg/day indefinitely causes severe pulmonary/thyroid/hepatic toxicity and was inferior to catheter ablation in VANISH.',
      '4': 'Correct: Catheter ablation of post-MI scar-related VT is Class I (ESC 2022 VA-SCD; VANISH & VANISH2) over escalating AADs!',
    },
    pathophysiology:
      'Radiofrequency ablation homogenises surviving slow-conducting myocyte channels (late/local abnormal ventricular activities) within the post-MI scar border zone, eliminating the macro-re-entrant VT circuit.',
    clinicalManagementImplications:
      'Also optimise ICD programming (long detection intervals + high rate cutoffs + antitachycardia pacing [ATP] per MADIT-RIT) alongside catheter ablation to minimise painful shocks.',
    examinationPearl:
      'Post-MI Recurrent VT Shocks on Amiodarone -> **Catheter Ablation (Class I — VANISH / VANISH2)**! Never forget **Class III Drugs in Post-MI HFrEF**: **Flecainide/Propafenone (CAST)** and **Dronedarone (ANDROMEDA)**!',
    commonExaminationTrap:
      'Adding flecainide or escalating chronic toxic doses of amiodarone instead of referring for Class I VT substrate catheter ablation.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2022-va-scd', section: 'Catheter ablation of scar-related VT in CAD (Class I)' },
      { id: 'aha-acc-hrs-2017-va-scd', section: 'Catheter ablation for recurrent VT in ischaemic cardiomyopathy' },
    ],
    trialReferenceIds: ['vanish', 'cast', 'madit-rit'],
    structuredOverrides: {
      nextManagementStep: 'Class I VT substrate catheter ablation (VANISH) + optimised ICD ATP/long-detection programming (MADIT-RIT).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-198',
    caseKey: 'ECG_017',
    ecgDomain: 'management',
    title: 'Electrical Storm (VT Storm >=3 Episodes in 24 Hours) — Non-Selective Beta-Blockade (Propranolol), Deep Sedation & Stellate Ganglion Block',
    scenarioBody:
      'A 71-year-old man with chronic multiterritory post-MI cardiomyopathy (LVEF 25%; linked ECG_017) is admitted to CCU after receiving **7 appropriate ICD shocks within 4 hours** for recurrent monomorphic VT despite IV amiodarone bolus and IV metoprolol (normal K+ 4.5 mmol/L, Mg2+ 1.0 mmol/L, no acute coronary occlusion). He is terrified, tachycardic, and shivering in sympathetic overdrive. Beyond checking electrolytes/ischaemia and preparing for urgent VT ablation, what targeted **anti-sympathetic pharmacological + autonomic rescue strategy** is most effective for acute VT storm?',
    patientDemographics: '71-year-old male in refractory ischaemic VT electrical storm (7 ICD shocks in 4 hours)',
    medicalHistory: 'Multiterritory post-MI HFrEF (LVEF 25%), ICD; acute VT storm refractory to IV amiodarone + metoprolol.',
    clinicalExamination: 'BP 102/66 mmHg, anxious, diaphoretic, repeated VT runs on telemetry.',
    investigations: [
      { parameter: 'Telemetry & Labs', siValue: '7 monomorphic VT episodes / 4h; K+ 4.5 mmol/L, Mg2+ 1.0 mmol/L; normal troponin trend', flag: 'Critical' },
    ],
    options: [
      'Administer IV adenosine 12 mg rapid bolus',
      'Switch beta-blocker to IV diltiazem infusion',
      'Start IV isoproterenol infusion to overdrive suppress scar-related monomorphic VT',
      '**Switch from beta-1 selective metoprolol to a NON-SELECTIVE beta-blocker (oral/IV propranolol — proven superior to metoprolol in VT storm by blocking upregulated cardiac beta-2 receptors!)**, administer **deep sedation/anxiolysis (e.g. propofol/intubation if refractory)**, consider **bedside left stellate ganglion block (autonomic modulation)**, and arrange **urgent catheter ablation** (with temporary magnet/reprogramming to ATP only if conscious shocks are escalating sympathetic drive)!',
      'Give IV magnesium sulphate alone and discharge once 2 hours VT-free',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      '**Electrical storm** is defined as **>=3 distinct sustained VT/VF episodes (or ICD interventions) within 24 hours**, separated by >=5 minutes. A key fellowship pharmacology pearl (Chatzidou et al. JACC 2018; **2022 ESC VA-SCD Guidelines**): in chronic failing post-MI hearts, myocardial **beta-1 receptors are downregulated while beta-2 receptors remain preserved/upregulated** -> therefore **NON-SELECTIVE beta-blockade (PROPRANOLOL)** is **significantly superior to beta-1 selective metoprolol** in terminating VT storm! Pair this with **deep sedation** (breaking the lethal shock -> terror -> adrenaline -> VT vicious cycle!), **IV amiodarone (or lidocaine/procainamide)**, **left stellate ganglion block** for refractory storm, and **urgent VT catheter ablation**!',
    incorrectOptionExplanations: {
      '0': 'Adenosine terminates cAMP-mediated idiopathic outflow tract VT or AVNRT/AVRT, NOT post-MI scar-re-entrant VT.',
      '1': 'IV diltiazem is Class III (harmful) in HFrEF (LVEF 25%) and ineffective for scar-mediated VT.',
      '2': 'Isoproterenol is for bradycardia-dependent Torsades de Pointes or Brugada VF storm — in ischaemic scar monomorphic VT it pours gasoline on the fire!',
      '3': 'Correct: Non-selective propranolol (superior to metoprolol in VT storm!) + deep sedation + left stellate ganglion block + urgent catheter ablation!',
      '4': 'Magnesium treats Torsades de Pointes, NOT scar-related monomorphic VT storm.',
    },
    pathophysiology:
      'Recurrent ICD shocks provoke massive sympathetic surge activating upregulated myocardial beta-2 receptors and scar border-zone automaticity/re-entry in a self-amplifying electrical storm.',
    clinicalManagementImplications:
      'In acute VT storm: (1) check K+/Mg2+/ischaemia, (2) give **propranolol** + IV amiodarone, (3) **deeply sedate** to break sympathetic storm, (4) consider **stellate ganglion block**, (5) **urgent catheter ablation**!',
    examinationPearl:
      'VT Electrical Storm (**>=3 episodes/24h**) Game-Changer: **PROPRANOLOL (non-selective beta-1 + beta-2 blocker)** beats metoprolol in failing hearts (Chatzidou JACC 2018) + **Deep Sedation** + **Left Stellate Ganglion Block** + **Urgent Ablation**!',
    commonExaminationTrap:
      'Assuming metoprolol and propranolol are interchangeable in HFrEF VT storm, or giving isoproterenol (which is ONLY for pause-dependent TdP / Brugada storm, NEVER ischaemic VT!).',
    difficulty: 'Specialist',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2022-va-scd', section: 'Electrical storm management — non-selective beta-blockers, sedation, autonomic modulation' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Break sympathetic VT storm with non-selective propranolol + IV amiodarone + deep sedation + stellate ganglion block + urgent ablation.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-199',
    caseKey: 'ECG_017',
    ecgDomain: 'management',
    title: 'MADIT-RIT ICD Programming — High-Rate Cutoff & Prolonged Detection Delay to Prevent Inappropriate & Unnecessary Shocks',
    scenarioBody:
      'A 64-year-old man with chronic post-MI cardiomyopathy (LVEF 28%, multiterritory Q waves; linked ECG_017) receives a single-chamber primary prevention ICD. During device programming prior to discharge, the electrophysiology fellow compares "conventional" programming (VF zone >=170 bpm with short 1–2.5 second detection) versus **MADIT-RIT evidence-based programming**. What is the proven clinical impact of **high-rate cutoff (>=200 bpm) and/or prolonged detection delay (e.g. 30/40 intervals or 6–12 seconds)**?',
    patientDemographics: '64-year-old male post-primary prevention ICD implantation for ischaemic HFrEF (LVEF 28%)',
    medicalHistory: 'Chronic multiterritory MI, LVEF 28%, NYHA II; no prior sustained VT.',
    clinicalExamination: 'Well-healed left pectoral ICD pocket; BP 118/72 mmHg, HR 62 bpm.',
    investigations: [
      { parameter: 'Device programming decision', siValue: 'Conventional fast detection (>=170 bpm, 2.5s) vs High-rate (>=200 bpm) / Delayed detection', flag: 'Normal' },
    ],
    options: [
      'Increases syncope and all-cause mortality due to delayed shock delivery',
      'Reduces battery longevity because prolonged sensing consumes extra energy',
      'Only applies to secondary prevention ICDs and is contraindicated in primary prevention',
      'Has no effect on inappropriate therapy or mortality',
      '**Dramatically reduces BOTH inappropriate ICD therapies (~75–79% reduction) AND all-cause mortality (~55% reduction in MADIT-RIT!)** — by allowing self-terminating non-sustained VT and fast SVT/AF to resolve spontaneously without unnecessary shocks and by deploying painless **antitachycardia pacing (ATP)** first!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'The landmark **MADIT-RIT trial** (NEJM 2012) revolutionised ICD programming (now **Class I** in **2022 ESC VA-SCD Guidelines**): programming a **high-rate therapy threshold (>=200 bpm)** or **prolonged detection delay** (allowing transient non-sustained VT and supraventricular tachycardias to self-terminate!) reduced first inappropriate therapy by **76–79%** AND cut **all-cause mortality by 55%** without increasing syncope! Furthermore, shocks themselves cause myocardial injury, neurohormonal stress, and PTSD — so **painless ATP** + **high-rate / prolonged detection** is mandatory standard-of-care!',
    incorrectOptionExplanations: {
      '0': 'MADIT-RIT showed NO excess syncope and a striking 55% REDUCTION in all-cause mortality!',
      '1': 'Avoiding unnecessary high-voltage capacitor charges dramatically EXTENDS ICD battery life.',
      '2': 'MADIT-RIT specifically enrolled PRIMARY prevention ICD patients (and prolonged detection also benefits secondary prevention patients per ADVANCE III).',
      '3': 'It is one of the largest relative mortality reductions ever shown in device programming trials!',
      '4': 'Correct: High-rate (>=200 bpm) and/or prolonged-detection ICD programming (MADIT-RIT) reduces BOTH inappropriate shocks AND all-cause mortality!',
    },
    pathophysiology:
      'Many fast ventricular arrhythmias in primary prevention patients are self-terminating; avoiding premature high-voltage shocks prevents shock-induced myocardial stunning, catecholamine surge, and proarrhythmia.',
    clinicalManagementImplications:
      'Verify every primary prevention ICD has Class I MADIT-RIT/ADVANCE III high-rate (>=200 bpm) and prolonged-detection (e.g. 30/40 beats) programming with ATP enabled.',
    examinationPearl:
      '**MADIT-RIT** = **High-Rate (>=200 bpm) + Prolonged Detection + Painless ATP** -> Cuts inappropriate shocks by ~79% AND cuts **all-cause mortality by 55%** (Class I ESC 2022 VA-SCD)!',
    commonExaminationTrap:
      'Assuming "faster shock detection = safer" — premature shocks actually INCREASE mortality and inappropriate therapy!',
    difficulty: 'Advanced',
    questionType: 'Clinical trial evidence',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2022-va-scd', section: 'Optimal ICD programming — high-rate and delayed detection (Class I)' },
    ],
    trialReferenceIds: ['madit-rit'],
    structuredOverrides: {
      nextManagementStep: 'Program primary prevention ICD with MADIT-RIT high-rate (>=200 bpm) / prolonged detection + ATP.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-200',
    caseKey: 'ECG_017',
    ecgDomain: 'diagnosis',
    title: 'LV Apical Mural Thrombus Complicating Large Prior Anterior-Apical MI — Diagnostic Modality & Anticoagulation Duration',
    scenarioBody:
      'A 67-year-old man with a large prior **anterior-apical + inferior MI** (deep QS waves V1–V5 and II/III/aVF, persistent mild ST elevation in V2–V4; linked ECG_017) and LVEF 29% undergoes a routine non-contrast transthoracic echocardiogram whose apical window is suboptimal. Because apical akinesis/aneurysm carries high risk of **LV mural thrombus**, which imaging test has the **highest sensitivity (gold standard)** to detect LV thrombus, and what is the guideline-recommended treatment if a mobile/protruding LV thrombus is found?',
    patientDemographics: '67-year-old male with anterior-apical aneurysm (LVEF 29%) and suboptimal non-contrast TTE apex',
    medicalHistory: 'Prior large anterior-apical MI, persistent anterior ST elevation, LVEF 29%.',
    clinicalExamination: 'BP 118/74 mmHg, HR 66 bpm, normal neurological examination.',
    investigations: [
      { parameter: 'Non-contrast TTE', siValue: 'Apical akinesis/aneurysm, LVEF 29%; apex foreshortened and poorly visualised', flag: 'High' },
    ],
    options: [
      'Non-contrast TTE alone is >95% sensitive so no further imaging is required',
      'Dual antiplatelet therapy (aspirin + clopidogrel) alone dissolves established LV mural thrombus equally to anticoagulation',
      'Routine lifelong low-molecular-weight heparin injections',
      '**Late Gadolinium Enhancement Cardiac MRI (LGE-CMR — early/long-TI post-contrast imaging)** is the **gold standard** (followed by **ultrasound-enhancing-agent [contrast] TTE** when CMR is unavailable); if LV thrombus is confirmed, treat with **oral anticoagulation (VKA target INR 2.0–3.0 or DOAC per 2023 ESC ACS / 2022 AHA Scientific Statement) for 3–6 months** followed by **repeat imaging** to confirm thrombus resolution before considering cessation!',
      'Immediate open-heart surgical thrombectomy for every asymptomatic LV thrombus',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Non-contrast TTE misses up to **50–65% of LV mural thrombi**! **Contrast-enhanced TTE** doubles sensitivity, while **Cardiac MRI with long-inversion-time (long-TI ~600 ms) LGE** is the **gold standard** (~90–99% sensitivity, showing a jet-black avascular non-enhancing mass adjacent to bright transmural LGE scar!). Per **2023 ESC ACS Guidelines** (Class IIa) and the **2022 AHA LV Thrombus Scientific Statement**, treat confirmed LV thrombus with **oral anticoagulation for 3–6 months** (traditionally **warfarin INR 2.0–3.0**, with **DOACs** now widely accepted as a reasonable alternative supported by meta-analyses/RCT data) and **re-image at 3–6 months** to guide discontinuation!',
    incorrectOptionExplanations: {
      '0': 'Non-contrast TTE has poor sensitivity (~30–40%) for mural apical thrombus due to near-field clutter and apical foreshortening.',
      '1': 'DAPT alone is completely inadequate to treat an established LV mural thrombus (high stroke/systemic embolism risk).',
      '2': 'Oral anticoagulation (VKA or DOAC), not lifelong daily LMWH injections, is standard therapy.',
      '3': 'Correct: Long-TI LGE-CMR is the gold standard (or contrast TTE); treat confirmed LV thrombus with OAC (VKA or DOAC) for 3–6 months and repeat imaging!',
      '4': 'Surgical thrombectomy is reserved for rare refractory/massive free-floating thrombi failing OAC or patients already undergoing cardiac surgery.',
    },
    pathophysiology:
      'Virchow triad in post-MI LV aneurysm — apical stasis/akinesis, endocardial endothelial injury, and post-infarction hypercoagulability — promotes mural thrombus formation.',
    clinicalManagementImplications:
      'Never clear a large anterior-apical MI with poor apical windows on non-contrast TTE — add ultrasound contrast or perform LGE-CMR, and treat confirmed thrombus with OAC for 3–6 months + repeat scan.',
    examinationPearl:
      'LV Thrombus Gold Standard = **Long-TI (~600 ms) LGE-CMR** (black avascular clot hugging bright white infarct scar!). Rx = **OAC (VKA INR 2–3 or DOAC) for 3–6 months + repeat imaging**!',
    commonExaminationTrap:
      'Relying on a suboptimal non-contrast TTE to exclude LV apical thrombus or stopping anticoagulation at 3 months without repeat imaging.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate diagnostic test',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'LV thrombus diagnosis (CMR/contrast echo) and 3–6 month anticoagulation' },
      { id: 'acc-aha-2025-acs', section: 'Management of left ventricular thrombus post-MI' },
    ],
    structuredOverrides: {
      clinicalSignificance: 'Persistent anterior STE + deep QS waves signals apical aneurysm at high risk for LV mural thrombus — evaluate with contrast TTE or long-TI LGE-CMR.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-201',
    caseKey: 'ECG_017',
    ecgDomain: 'diagnosis',
    title: 'Selvester QRS Score — ECG Quantification of Myocardial Infarct Scar Size & Prognostic Value',
    scenarioBody:
      'During a clinical electrophysiology conference reviewing a patient with **multiterritory prior MI** (Q waves in V1–V4, II, III, aVF, and reduced R/Q ratios in V5–V6; linked ECG_017), the attending calculates a **Selvester QRS score of 11 points** from the 12-lead ECG alone. What does each point on the **54-criteria / 32-point Selvester QRS scoring system** estimate, and what does a high score (>10 points) predict?',
    patientDemographics: '69-year-old male with multiterritory prior MI and Selvester QRS score of 11 points',
    medicalHistory: 'Multiterritory anterior + inferior MI, LVEF 29%, narrow QRS 112 ms.',
    clinicalExamination: 'Stable chronic HFrEF NYHA II.',
    investigations: [
      { parameter: '12-lead ECG Selvester QRS score', siValue: '11 points (deep/wide Q waves + reduced R amplitudes across anterior & inferior leads)', flag: 'High' },
    ],
    options: [
      'Each point equals 1% probability of acute pulmonary embolism',
      'Each point equals 10 ms of QT prolongation',
      'It only measures atrial fibrillation stroke risk',
      'It requires an invasive coronary angiogram to calculate',
      '**Each Selvester point approximates ~3% of total LV myocardial mass infarcted** (11 points ≈ **~33% LV myocardial scar**), validated against autopsy and LGE-CMR — high scar burden independently predicts **lower LVEF, poorer CRT reverse-remodelling response, and increased ventricular arrhythmia/mortality risk**!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'The **Selvester QRS score** (32 points max in narrow QRS; modified versions also exist for LBBB/RBBB/LAFB/LVH) quantifies **Q-wave duration, R-wave duration, and R/Q or R/S amplitude ratios** across 10 ECG leads (excluding III and aVR). **Each 1 point ≈ 3% of total LV mass scarred** (thus 11 points ≈ 33% transmural LV scar — correlating closely with LGE-CMR scar mass!). High Selvester scar burden predicts **blunted CRT response** (too much dead scar, especially posterolaterally) and **higher SCD/VT risk**!',
    incorrectOptionExplanations: {
      '0': 'Selvester QRS score quantifies LV myocardial scar size, unrelated to PE probability.',
      '1': 'QT interval is not part of the Selvester QRS scar score.',
      '2': 'AF stroke risk uses CHA2DS2-VA/CHA2DS2-VASc, not Selvester QRS scoring.',
      '3': 'It is derived purely non-invasively from the standard 12-lead surface ECG.',
      '4': 'Correct: Each Selvester QRS point ≈ 3% LV myocardial mass infarcted (validated vs LGE-CMR), predicting scar burden, VT risk, and reduced CRT response!',
    },
    pathophysiology:
      'Loss of electrically active myocardium across multiple LV segments reduces regional R-wave amplitude and widens Q waves proportionally to transmural infarct volume.',
    clinicalManagementImplications:
      'Extensive multiterritory ECG Q-wave scar signals high fibrotic burden (~30%+ LV mass), prompting LGE-CMR viability/scar assessment before complex revascularisation or CRT lead placement.',
    examinationPearl:
      '**Selvester QRS Score**: **1 point ≈ 3% LV mass scarred** (32 points max ≈ 96% LV) — high ECG scar burden correlates with LGE-CMR scar and predicts **VT risk + poorer CRT response**!',
    commonExaminationTrap:
      'Thinking surface 12-lead ECG Q waves are purely binary ("MI yes/no") rather than quantitatively reflecting transmural scar volume.',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    guidelineIds: [
      { id: 'esc-2023-hf-update', section: 'Myocardial scar assessment and prognosis in ischaemic HFrEF' },
    ],
    structuredOverrides: {
      qrsMorphology: 'Extensive multiterritory pathological Q waves yield a high Selvester QRS score (~3% LV scar per point).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-202',
    caseKey: 'ECG_017',
    ecgDomain: 'management',
    title: 'STICH / STICHES vs REVIVED-BCIS2 — CABG vs PCI in Severe Ischaemic Cardiomyopathy (LVEF <=35%)',
    scenarioBody:
      'A 64-year-old man with chronic multiterritory prior MI (pathological Q waves in anterior and inferior territories; linked ECG_017), **LVEF 28%**, NYHA Class II dyspnoea, **NO angina**, and **severe triple-vessel coronary artery disease** (proximal LAD, proximal LCx, mid-RCA) is evaluated by the Heart Team on optimal quadruple GDMT. Comparing **STICHES (10-year CABG)** versus **REVIVED-BCIS2 (PCI in ischaemic HFrEF)**, which revascularisation evidence statement is accurate?',
    patientDemographics: '64-year-old male with ischaemic HFrEF (LVEF 28%), multivessel CAD, no angina',
    medicalHistory: 'Multiterritory prior MI, LVEF 28%, NYHA II, no angina; 3-vessel CAD suitable for CABG or PCI.',
    clinicalExamination: 'BP 114/68 mmHg, HR 62 bpm, euvolaemic.',
    investigations: [
      { parameter: 'Coronary angiography & CMR', siValue: '3-vessel CAD (proximal LAD/LCx/RCA); LVEF 28%; partial viability on CMR', flag: 'High' },
    ],
    options: [
      'REVIVED-BCIS2 proved PCI dramatically lowers all-cause mortality and improves LVEF compared with GDMT alone',
      'Both CABG and PCI are Class III contraindicated whenever LVEF <35%',
      'Myocardial viability testing on CMR proved mandatory to select responders in both STICH and REVIVED-BCIS2',
      '**CABG + GDMT significantly reduced 10-year all-cause and cardiovascular mortality (STICHES — Class I ESC 2024 CCS in surgically eligible multivessel ischaemic HFrEF LVEF <=35%)**, whereas **PCI + GDMT in REVIVED-BCIS2 showed NO reduction in all-cause death or HF hospitalisation and NO incremental LVEF improvement over GDMT alone** (so PCI is reserved mainly for refractory angina or high-risk anatomy/surgical ineligibility after Heart Team review)!',
      'CABG reduced 30-day early mortality immediately without any upfront surgical hazard',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'One of the highest-yield contemporary cardiology trial contrasts (2024 ESC Chronic Coronary Syndromes Guidelines): (1) **STICH / STICHES (10-year follow-up)**: In ischaemic HFrEF (**LVEF <=35%**) with surgically amenable multivessel CAD, **CABG + GDMT** incurred an upfront 30-day perioperative hazard, BUT crossed over by 2–5 years to yield a **significant 7% absolute reduction in 10-year all-cause mortality** (**Class I** recommendation in surgically eligible patients!). (2) **REVIVED-BCIS2 (NEJM 2022)**: In severe ischaemic LV dysfunction (LVEF <=35%, extensive CAD, demonstrable viability!), **PCI + GDMT did NOT reduce all-cause death or HF hospitalisation** (HR 0.99) and did NOT improve LVEF compared with GDMT alone! Strikingly, viability testing failed to predict survival interaction in BOTH STICH and REVIVED-BCIS2!',
    incorrectOptionExplanations: {
      '0': 'Exact opposite! REVIVED-BCIS2 was completely NEUTRAL (HR 0.99) for death/HF hospitalisation and LVEF improvement with PCI + GDMT vs GDMT alone!',
      '1': 'CABG is Class I in surgically eligible multivessel ischaemic HFrEF (LVEF <=35%) based on STICHES 10-year survival gain.',
      '2': 'Surprisingly, viability testing did NOT show a statistically significant treatment-interaction for mortality in either STICH or REVIVED-BCIS2!',
      '3': 'Correct: STICHES supports CABG (Class I) for 10-year mortality benefit in surgically eligible multivessel ischaemic HFrEF, while REVIVED-BCIS2 was neutral for PCI + GDMT vs GDMT alone!',
      '4': 'CABG in STICH had HIGHER 30-day early perioperative mortality (~3× medical therapy), with survival curves crossing at ~2 years and diverging strongly by 10 years.',
    },
    pathophysiology:
      'Surgical conduits bypass entire proximal atherosclerotic segments (providing collateral protection against future plaque ruptures across multiple territories), whereas focal PCI leaves non-flow-limiting vulnerable plaques untreated.',
    clinicalManagementImplications:
      'Present every surgically eligible multivessel ischaemic HFrEF patient (LVEF <=35%) to the Heart Team favouring **CABG + quadruple GDMT** rather than routine PCI in the absence of limiting angina.',
    examinationPearl:
      'Ischaemic HFrEF (LVEF <=35%) Trial Showdown: **STICHES = CABG wins 10-year mortality (Class I)** vs **REVIVED-BCIS2 = PCI neutral (HR 0.99) on death/HF/LVEF vs GDMT alone**!',
    commonExaminationTrap:
      'Extrapolating STICHES CABG survival benefit directly to PCI in asymptomatic ischaemic HFrEF despite the neutral REVIVED-BCIS2 trial.',
    difficulty: 'Advanced',
    questionType: 'Clinical trial evidence',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2024-ccs', section: 'Revascularisation in HFrEF LVEF <=35% — STICHES (CABG) vs REVIVED-BCIS2 (PCI)' },
      { id: 'aha-acc-2023-ccd', section: 'CABG vs PCI in severe ischaemic LV dysfunction' },
    ],
    trialReferenceIds: ['stiches', 'revived-bcis2'],
    structuredOverrides: {
      nextManagementStep: 'Heart Team discussion favouring CABG + quadruple GDMT (STICHES Class I) over routine PCI without angina (REVIVED-BCIS2).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-203',
    caseKey: 'ECG_017',
    ecgDomain: 'diagnosis',
    title: 'Post-MI True LV Aneurysm vs LV Pseudoaneurysm (Contained Free-Wall Rupture) — Surgical Emergency Differentiation',
    scenarioBody:
      'Six weeks after an inferior-posterior myocardial infarction (Q waves II, III, aVF; linked ECG_017), a 72-year-old man presents with vague chest discomfort and mild dyspnoea. Echocardiography and cardiac CT reveal a large **inferoposterior outpouching** with a **narrow neck (neck-to-maximal-diameter ratio = 0.28)** showing bidirectional to-and-fro colour Doppler flow across the neck, completely **lacking myocardium in its wall** (bounded only by adherent pericardium and thrombus!). What is the diagnosis and why is its management completely opposite to a true LV aneurysm?',
    patientDemographics: '72-year-old male 6 weeks post-inferior MI with narrow-neck (ratio 0.28) inferoposterior LV outpouching',
    medicalHistory: 'Inferior-posterior MI 6 weeks ago; new mild chest discomfort.',
    clinicalExamination: 'BP 112/70 mmHg, HR 82 bpm, soft to-and-fro systolic/diastolic murmur.',
    investigations: [
      { parameter: 'TTE & Cardiac CT', siValue: 'Inferoposterior outpouching, narrow neck-to-body ratio 0.28 (<0.5), wall lacks myocardium (pericardium + clot only)', flag: 'Critical' },
    ],
    options: [
      'Benign true LV aneurysm — manage conservatively with ACE inhibitor and annual echo',
      'Normal congenital LV diverticulum requiring no follow-up',
      'Isolated pericardial cyst unrelated to prior MI',
      'Right ventricular apical pouch',
      '**Left Ventricular Pseudoaneurysm (False Aneurysm = Contained Free-Wall Rupture)** — characteristically **inferoposterior** with a **narrow neck (<0.5 neck-to-diameter ratio)** and wall composed ONLY of pericardium/thrombus (NO myocardium!); unlike true LV aneurysms (wide neck >0.5, anterior/apical, low rupture risk -> medical management), **LV pseudoaneurysm carries a ~30–45% risk of sudden fatal rupture** and demands **URGENT SURGICAL REPAIR** even when asymptomatic!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Classic board distinction — **True LV Aneurysm vs LV Pseudoaneurysm**:\n• **True LV Aneurysm**: Usually **ANTERIOR/APICAL**, **WIDE neck** (neck/diameter >0.5), wall contains thinned scarred **MYOCARDIUM**, **VERY LOW rupture risk** -> manage medically (GDMT, anticoagulate if thrombus; surgery only if refractory HF/VT/emboli).\n• **LV Pseudoaneurysm**: Usually **INFERIOR/POSTERIOR**, **NARROW neck** (neck/diameter <0.5, often <0.4) with to-and-fro Doppler flow, wall contains **NO MYOCARDIUM** (only pericardium/thrombus = contained rupture!), **~30–45% risk of fatal spontaneous rupture** -> **URGENT SURGICAL REPAIR** (or percutaneous closure only if prohibitive surgical risk)!',
    incorrectOptionExplanations: {
      '0': 'Mistaking a narrow-neck inferoposterior pseudoaneurysm for a benign true aneurysm risks sudden lethal free-wall rupture!',
      '1': 'Congenital LV diverticulum has a muscular contracting wall and is not a post-MI pericardial contained rupture.',
      '2': 'Pericardial cysts are fluid-filled lesions at the right cardiophrenic angle with no communication to the LV cavity.',
      '3': 'The lesion communicates with the inferoposterior LV cavity after inferior MI.',
      '4': 'Correct: LV Pseudoaneurysm (inferoposterior, narrow neck <0.5, no myocardium in wall) = contained rupture with ~30–45% fatal rupture risk -> URGENT surgical repair!',
    },
    pathophysiology:
      'Subacute LV free-wall rupture sealed locally by pericardial adhesions leaves blood pulsing through a narrow myocardial breach into a thin fibrous pericardial sac prone to catastrophic rupture.',
    clinicalManagementImplications:
      'Immediately consult cardiothoracic surgery upon identifying any narrow-neck (<0.5) inferoposterior LV outpouching post-MI — do not discharge for outpatient follow-up!',
    examinationPearl:
      '**True Aneurysm** = Anterior/Apical + **Wide neck (>0.5)** + Myocardium + Low rupture risk (Medical Rx). **Pseudoaneurysm** = Inferoposterior + **Narrow neck (<0.5)** + Pericardium only + **30–45% rupture risk -> URGENT SURGERY**!',
    commonExaminationTrap:
      'Treating an asymptomatic inferoposterior narrow-neck LV pseudoaneurysm conservatively like a true apical aneurysm.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'LV pseudoaneurysm (contained rupture) urgent surgical repair' },
    ],
    structuredOverrides: {
      clinicalSignificance: 'Inferoposterior MI complicated by narrow-neck LV pseudoaneurysm (contained rupture) requires urgent surgical repair.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-204',
    caseKey: 'ECG_017',
    ecgDomain: 'management',
    title: 'Post-MI HFrEF (LVEF 28%, Narrow QRS 104 ms) — Why CRT Is Contraindicated (EchoCRT Harm!) & When Single-Chamber ICD Suffices',
    scenarioBody:
      'A 66-year-old man 4 months after a multiterritory MI (LVEF 28%, NYHA Class II–III on maximally tolerated quadruple GDMT; linked ECG_017) has a resting 12-lead ECG in sinus rhythm showing **narrow QRS duration of 104 ms** (PR 164 ms, no AV block, no bradycardia). An echocardiogram notes "mechanical dyssynchrony on speckle-tracking strain." Should he receive a **CRT-D** or a **single-chamber ICD**?',
    patientDemographics: '66-year-old male 4 months post-MI with LVEF 28%, NYHA II–III, and narrow QRS 104 ms',
    medicalHistory: 'Multiterritory prior MI, persistent LVEF 28% on quadruple GDMT, narrow QRS 104 ms, no pacing indication.',
    clinicalExamination: 'BP 112/70 mmHg, HR 62 bpm, euvolaemic.',
    investigations: [
      { parameter: '12-lead ECG & TTE', siValue: 'Sinus rhythm, QRS 104 ms (<130 ms), LVEF 28%; strain shows mild mechanical dyssynchrony', flag: 'High' },
    ],
    options: [
      'CRT-D — speckle-tracking mechanical dyssynchrony overrides narrow QRS duration',
      'Dual-chamber ICD to provide continuous RV apical pacing',
      'No device at all because QRS is <130 ms',
      '**Single-chamber ICD (Class I primary prevention)** — **CRT is strictly CONTRAINDICATED (Class III HARM!) when QRS <130 ms** without a high-grade AV block pacing indication! The landmark **EchoCRT trial** (NEJM 2013) was **halted early because CRT in narrow QRS (<130 ms) with echocardiographic dyssynchrony significantly INCREASED all-cause mortality (+81% relative hazard!)**!',
      'Leadless ventricular pacemaker alone',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'The landmark **EchoCRT trial** (NEJM 2013) permanently established one of the strongest Class III rules in modern electrophysiology (**2021 ESC Pacing & CRT Guidelines**): **CRT is CONTRAINDICATED (Class III — HARM!) in HFrEF patients with QRS <130 ms** who do NOT have an indication for ventricular pacing, EVEN IF echocardiographic mechanical dyssynchrony is present! In EchoCRT, biventricular pacing in narrow QRS caused **iatrogenic electrical dyssynchrony** and **increased all-cause death by 81% (HR 1.81)**! Therefore, this patient gets a **single-chamber primary prevention ICD** (NOT CRT-D, and NOT unnecessary dual-chamber ICD)!',
    incorrectOptionExplanations: {
      '0': 'EchoCRT specifically tested CRT in narrow QRS (<130 ms) WITH echocardiographic dyssynchrony and was stopped early for EXCESS MORTALITY!',
      '1': 'Unnecessary RV apical pacing worsens HFrEF, and dual-chamber ICD without a bradycardia pacing indication increases lead complications with zero survival gain.',
      '2': 'With persistent LVEF 28% (>=40 days post-MI) and NYHA II–III on GDMT, primary prevention ICD is Class I!',
      '3': 'Correct: Single-chamber primary prevention ICD (Class I); CRT is Class III HARM when QRS <130 ms (EchoCRT)!',
      '4': 'A leadless pacemaker provides bradycardia pacing only — zero defibrillation protection!',
    },
    pathophysiology:
      'Pacing a heart with an intact rapid His-Purkinje system (QRS <130 ms) replaces fast native endocardial activation with slower epicardial-to-endocardial biventricular wavefronts, worsening dyssynchrony and mortality.',
    clinicalManagementImplications:
      'Never order echocardiographic dyssynchrony studies to justify CRT when surface QRS is <130 ms — rely strictly on 12-lead ECG QRS duration (>=130 ms, strongest Class I at LBBB >=150 ms) and morphology!',
    examinationPearl:
      '**EchoCRT Rule**: **QRS <130 ms (without AV block pacing need) -> CRT is Class III HARM (+81% mortality!)** regardless of echocardiographic dyssynchrony! Give **Single-Chamber ICD**!',
    commonExaminationTrap:
      'Implanting CRT-D in a narrow-QRS (104 ms) post-MI HFrEF patient because a strain echo reported "mechanical dyssynchrony".',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'CRT Class III contraindication when QRS <130 ms (EchoCRT)' },
      { id: 'esc-2023-hf-update', section: 'ICD vs CRT selection in HFrEF' },
    ],
    trialReferenceIds: ['echocrt', 'madit-ii'],
    structuredOverrides: {
      qrsDuration: 'Narrow QRS 104 ms (<130 ms) -> CRT is Class III HARM (EchoCRT); primary prevention single-chamber ICD is Class I.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-205',
    caseKey: 'ECG_018',
    ecgDomain: 'diagnosis',
    title: 'ESC 0h/1h High-Sensitivity Cardiac Troponin Algorithm + Non-Specific ST-T Changes in NSTE-ACS',
    scenarioBody:
      'A 60-year-old woman presents 3.5 hours after onset of intermittent exertional chest pressure (currently pain-free). Her 12-lead ECG shows mild **non-specific ST-T flattening in lateral leads V5–V6** without ST elevation or dynamic deep ST depression (compare linked ECG_018). Using a validated high-sensitivity cardiac troponin T assay (Roche Elecsys hs-cTnT: URL 14 ng/L), her **0-hour hs-cTnT is 16 ng/L** and her **1-hour hs-cTnT rises to 29 ng/L** (absolute 1-hour delta = +13 ng/L). Per the **2023 ESC ACS Guidelines 0h/1h algorithm**, how is she triaged?',
    patientDemographics: '60-year-old female with intermittent chest pressure, mild non-specific ST-T changes, and rising 0h/1h hs-cTnT (16->29 ng/L)',
    medicalHistory: 'Hypertension, type 2 diabetes; chest pressure started 3.5 hours ago.',
    clinicalExamination: 'BP 138/84 mmHg, HR 78 bpm, pain-free at rest, clear lungs.',
    investigations: [
      { parameter: '0h / 1h hs-cTnT (Elecsys)', siValue: '0h: 16 ng/L -> 1h: 29 ng/L (delta +13 ng/L; Elecsys rule-in delta >=5 ng/L)', flag: 'Critical' },
    ],
    options: [
      'Immediate Rule-Out — discharge home safely because ECG shows no ST elevation',
      'Observe zone — repeat hs-cTnT at 24 hours before diagnosing ACS',
      'Stable chronic myocardial injury — treat as outpatient chronic coronary syndrome',
      '**Immediate Rule-In for NSTEMI (Type 1 MI likely)** — a 1-hour absolute delta of **+13 ng/L** far exceeds the Elecsys **0h/1h rule-in threshold (delta >=5 ng/L or 0h >=52 ng/L)**, placing her in the **Rule-In zone** requiring **inpatient monitored admission, NSTE-ACS antithrombotic therapy, GRACE risk stratification, and early invasive coronary angiography (<24 hours)**!',
      'Proceed directly to intravenous tenecteplase thrombolysis',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Per the **2023 ESC ACS Guidelines**, the **0h/1h hs-cTn algorithm** is the **Class I** rapid diagnostic triage tool (with assay-specific cutoffs!). For **hs-cTnT (Elecsys)**:\n• **Rule-Out**: 0h <5 ng/L (if onset >3h) OR [0h <12 ng/L AND 1h delta <3 ng/L]\n• **Rule-In**: 0h >=52 ng/L OR **1h delta >=5 ng/L**!\nHere, her 1-hour delta of **+13 ng/L** (16 -> 29 ng/L) decisively confirms **acute myocardial injury -> Rule-In NSTEMI** despite subtle/non-specific ECG ST-T changes! Remember: **fibrinolysis is strictly Class III (harmful) in NSTE-ACS**, and with NSTEMI confirmed, **early invasive angiography within 24 hours** (Class I/IIa depending on GRACE >140/dynamic ECG/established NSTEMI) is indicated!',
    incorrectOptionExplanations: {
      '0': 'Non-specific ECG changes NEVER exclude NSTEMI — a rising 1h delta of +13 ng/L is an unequivocal Rule-In NSTEMI!',
      '1': 'She is already in the Rule-In zone (delta >=5 ng/L), NOT the Observe zone (delta 3–4 ng/L); waiting 24h delays NSTEMI care.',
      '2': 'Chronic myocardial injury is defined by stable/flat troponin (<20% change), whereas +13 ng/L over 1 hour (+81% rise!) is acute evolving myocardial necrosis.',
      '3': 'Correct: 1-hour hs-cTnT delta +13 ng/L (>=5 ng/L Elecsys rule-in cutoff) = Rule-In NSTEMI -> monitored admission, NSTE-ACS medical therapy, and early invasive angiography (<24h)!',
      '4': 'Thrombolysis is strictly Class III (contraindicated/harmful) in NSTE-ACS!',
    },
    pathophysiology:
      'Subendocardial ischaemic myonecrosis from non-occlusive plaque rupture/erosion releases cardiac troponin T rapidly into plasma even when surface 12-lead ECG shows only non-specific ST-T flattening.',
    clinicalManagementImplications:
      'Use assay-specific 0h/1h hs-cTn absolute deltas rather than waiting for 6-hour troponins or overt ECG ST shifts; withhold routine P2Y12 pre-treatment before angiography in NSTE-ACS when early (<24h) invasive strategy is planned (ESC 2023 Class III!).',
    examinationPearl:
      'ESC 2023 **0h/1h hs-cTnT (Elecsys)** Cutoffs: **Rule-Out** = 0h <5 (if >3h) OR [0h <12 + delta <3]; **Rule-In** = 0h >=52 OR **1h delta >=5 ng/L**! Bonus ESC 2023 NSTE-ACS Rule: **NO routine P2Y12 pre-treatment** before cath if early (<24h) invasive strategy planned (Class III)!',
    commonExaminationTrap:
      'Dismissing a modest absolute troponin value (29 ng/L) as "mild/non-specific" while ignoring a massive +13 ng/L 1-hour rising delta!',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: '0h/1h hs-cTn algorithm and early invasive timing in NSTE-ACS' },
      { id: 'acc-aha-2025-acs', section: 'High-sensitivity troponin rapid triage in NSTE-ACS' },
    ],
    structuredOverrides: {
      stSegmentAbnormalities: 'Subtle non-specific lateral ST-T flattening + 0h/1h hs-cTnT delta +13 ng/L -> Rule-In NSTEMI.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-206',
    caseKey: 'ECG_018',
    ecgDomain: 'management',
    title: 'NSTE-ACS Invasive Timing Stratification — Immediate (<2h) vs Early (<24h) Criteria & P2Y12 Pre-Treatment Prohibition',
    scenarioBody:
      'A 67-year-old man admitted with **NSTEMI** (initial non-specific ST-T flattening on ECG_018; troponin rising) suddenly develops **recurrent refractory ischaemic chest pain at rest despite IV nitroglycerin, new dynamic 2.5 mm ST-segment depressions across V3–V6, and transient hypotension (88/54 mmHg) with new basal crackles**. Under the **2023 ESC ACS Guidelines**, what is his **exact risk category** and **mandatory time-to-angiography**, and should he receive **routine ticagrelor/prasugrel pre-treatment** in the ED prior to knowing coronary anatomy?',
    patientDemographics: '67-year-old male with NSTEMI developing refractory angina, dynamic ST depression, and haemodynamic instability',
    medicalHistory: 'Admitted 3 hours ago with NSTEMI; refractory chest pain + dynamic ST depression + hypotension.',
    clinicalExamination: 'BP 88/54 mmHg, HR 108 bpm, diaphoretic, new bibasal crackles.',
    investigations: [
      { parameter: 'Repeat 12-lead ECG during pain', siValue: 'New dynamic 2.5 mm horizontal ST depression V3–V6 + transient hypotension', flag: 'Critical' },
    ],
    options: [
      'High-risk NSTE-ACS — angiography within 24 hours; give oral prasugrel 60 mg loading dose immediately in ED',
      'Intermediate-risk NSTE-ACS — angiography within 72 hours; give clopidogrel 600 mg now',
      'Conservative ischemia-guided strategy — stress echo in 2 weeks',
      'Immediate IV fibrinolysis with alteplase',
      '**Very-High-Risk NSTE-ACS -> IMMEDIATE invasive coronary angiography (<2 hours, Class I!)** (triggered by haemodynamic instability, refractory angina, or acute HF/life-threatening arrhythmias/mechanical complications) — and **DO NOT give routine P2Y12 inhibitor pre-treatment (Class III ESC 2023!)** before knowing coronary anatomy (especially **prasugrel** — ACCOAST trial showed increased major bleeding with zero ischaemic benefit, and urgent CABG may be needed for left main/3-vessel disease)!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'The **2023 ESC ACS Guidelines** define **Very-High-Risk NSTE-ACS -> Immediate Invasive (<2 hours, Class I)** by ANY ONE of:\n1. Haemodynamic instability / cardiogenic shock\n2. Recurrent or refractory chest pain despite medical treatment\n3. Life-threatening arrhythmias\n4. Mechanical complications of MI\n5. Acute heart failure clearly related to NSTE-ACS\n6. Recurrent dynamic ST-T changes (especially intermittent ST elevation)!\nMeanwhile, **Early Invasive (<24 hours, Class IIa in ESC 2023)** applies to established NSTEMI, GRACE >140, dynamic ST-T shifts, or transient ST elevation! And crucially, **routine P2Y12 pre-treatment before angiography in NSTE-ACS with planned early (<24h) cath is Class III (NOT recommended — ACCOAST & ISAR-REACT 5)**; give **aspirin + parenteral anticoagulation (UFH)** now and load **prasugrel** (preferred over ticagrelor in NSTE-ACS undergoing PCI per ISAR-REACT 5!) **on the cath table** once surgical anatomy is excluded!',
    incorrectOptionExplanations: {
      '0': 'Refractory chest pain + haemodynamic instability is VERY-HIGH-RISK (<2h), NOT <24h, AND prasugrel pre-treatment before angiography is strictly Class III (ACCOAST)!',
      '1': 'Delaying 72 hours in haemodynamically unstable refractory NSTEMI is catastrophic.',
      '2': 'Non-invasive stress testing is contraindicated in unstable ongoing acute myocardial ischaemia.',
      '3': 'Fibrinolysis is strictly Class III in NSTE-ACS.',
      '4': 'Correct: Very-High-Risk NSTE-ACS -> Immediate invasive (<2 hours, Class I) + aspirin/UFH WITHOUT routine P2Y12 pre-treatment before angiography (Class III ESC 2023 / ACCOAST)!',
    },
    pathophysiology:
      'Refractory angina with dynamic ST depression and hypotension signifies subtotal critical occlusion (often left main or proximal 3-vessel disease) threatening imminent transmural infarction and shock.',
    clinicalManagementImplications:
      'Activate the catheterisation laboratory immediately (<2h) with aspirin + IV UFH, withholding P2Y12 loading until coronary anatomy confirms PCI rather than emergent CABG.',
    examinationPearl:
      'ESC 2023 NSTE-ACS Invasive Timing + P2Y12: **Very-High-Risk** (shock, refractory pain, acute HF, VT/VF, mechanical complication, dynamic STE) = **<2 hours (Class I)**! **Routine P2Y12 pre-treatment before cath = Class III (ACCOAST)**! Once PCI chosen, **Prasugrel > Ticagrelor (Class IIa — ISAR-REACT 5)**!',
    commonExaminationTrap:
      'Loading prasugrel or ticagrelor in the ED for NSTE-ACS before angiography, delaying emergent CABG if left main/3-vessel disease is discovered.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Very-high-risk NSTE-ACS (<2h) and Class III P2Y12 pre-treatment' },
      { id: 'acc-aha-2025-acs', section: 'Timing of invasive strategy and P2Y12 selection in NSTE-ACS' },
    ],
    trialReferenceIds: ['accoast', 'isar-react-5'],
    structuredOverrides: {
      stSegmentAbnormalities: 'Evolution from non-specific ST-T changes to dynamic 2.5 mm V3–V6 ST depression with hypotension -> Very-High-Risk NSTE-ACS (<2h cath).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-207',
    caseKey: 'ECG_018',
    ecgDomain: 'diagnosis',
    title: 'Circumferential Subendocardial Ischaemia (Left Main / 3-Vessel Pattern) — Diffuse ST Depression >=6 Leads + ST Elevation in aVR',
    scenarioBody:
      'A 72-year-old diabetic man presents with severe ongoing resting angina, diaphoresis, and hypotension (86/52 mmHg). His ECG evolves rapidly from subtle baseline ST-T changes (compare linked ECG_018) to **horizontal/downsloping ST-segment depression >=2.0 mm across 8 leads (I, II, aVF, V2–V6)** accompanied by **ST-segment elevation of +2.0 mm in lead aVR** (and +1.0 mm in V1, with **ST-aVR > ST-V1**). What is the anatomical significance of this ominous ECG pattern and its immediate cath-lab implication?',
    patientDemographics: '72-year-old diabetic male with diffuse 8-lead ST depression + ST elevation in aVR (+2.0 mm > V1)',
    medicalHistory: 'Diabetes mellitus, hypertension, prior smoking; severe resting angina + hypotension.',
    clinicalExamination: 'BP 86/52 mmHg, HR 110 bpm, cold extremities, bibasal pulmonary crackles.',
    investigations: [
      { parameter: '12-lead ECG', siValue: 'ST depression >=2.0 mm in I, II, aVF, V2–V6 (8 leads) + ST elevation aVR (+2.0 mm) > V1 (+1.0 mm)', flag: 'Critical' },
    ],
    options: [
      'Benign digoxin effect with no need for urgent catheterisation',
      'Isolated distal right coronary artery branch occlusion',
      'Typical benign vasospastic angina responsive to discharge on diltiazem alone',
      '**Diffuse circumferential subendocardial ischaemia — high-specificity marker of severe Left Main stem stenosis, proximal LAD, or severe 3-vessel CAD (or severe global demand ischaemia)**! With ongoing angina + hypotension, this is **Very-High-Risk NSTE-ACS** requiring **IMMEDIATE (<2h) coronary angiography** — and **STRICTLY WITHHOLD P2Y12 pre-treatment** because emergent **CABG** is frequently required!',
      'Isolated acute pericarditis',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Diffuse **ST-segment depression >=1 mm in >=6–8 leads** coupled with **reciprocal ST-segment elevation in lead aVR** (and often V1, with **ST-aVR > ST-V1** favouring Left Main over proximal LAD!) is the classic **ESC 2023 ACS "circumferential subendocardial ischaemia" pattern**! Crucially, note two modern nuances: (1) Only ~10% have total thrombotic occlusion (so do NOT reflexively give thrombolytics, and check for global supply–demand triggers like severe anaemia/tachycardia/aortic stenosis!), YET (2) In an acute ischaemic presentation with ongoing pain/hypotension, it predicts **severe Left Main / 3-vessel CAD** demanding **immediate (<2h) angiography** WITHOUT P2Y12 pre-treatment so urgent **CABG** is not delayed by bleeding!',
    incorrectOptionExplanations: {
      '0': 'Digoxin produces scooped ("Salvador Dalí") ST depression with short QT and normal haemodynamics — NEVER acute 2 mm horizontal ST depression + aVR +2 mm STE with cardiogenic shock.',
      '1': 'Distal RCA occlusion produces focal inferior ST elevation (II, III, aVF), not 8-lead ST depression + aVR elevation.',
      '2': 'Discharging a hypotensive patient with diffuse 8-lead ST depression and +2 mm aVR elevation is fatal.',
      '3': 'Correct: Diffuse >=6–8 lead ST depression + ST-aVR > ST-V1 = circumferential subendocardial ischaemia (Left Main / 3-vessel CAD) -> Immediate (<2h) angiography WITHOUT P2Y12 pre-treatment!',
      '4': 'Pericarditis causes diffuse ST ELEVATION with ST DEPRESSION in aVR — the exact mirror image!',
    },
    pathophysiology:
      'Global subendocardial ischaemia across the entire LV circumference directs the aggregate injury vector toward the LV cavity and base — straight toward lead aVR (which looks directly into the LV cavity from the right shoulder).',
    clinicalManagementImplications:
      'Verify haemoglobin/oxygenation/BP, activate immediate (<2h) angiography, hold P2Y12 inhibitors (anticipating possible surgical Left Main/3-vessel CAD), and alert cardiothoracic surgery early!',
    examinationPearl:
      '**Diffuse ST Depression (>=6–8 leads) + STE in aVR (aVR > V1)** = **Left Main / Severe 3-Vessel Circumferential Subendocardial Ischaemia**! **DO NOT pre-load P2Y12** (urgent CABG likely!) and go for **Immediate (<2h) Angiography**!',
    commonExaminationTrap:
      'Pre-loading clopidogrel or ticagrelor in the ED for a classic Left Main aVR pattern, forcing a 3–5 day delay in urgent CABG or causing catastrophic sternotomy bleeding.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'ST depression >=6 leads + ST elevation in aVR (Left Main / multivessel pattern)' },
      { id: 'acc-aha-2025-acs', section: 'High-risk ECG patterns in NSTE-ACS' },
    ],
    structuredOverrides: {
      stSegmentAbnormalities: 'Diffuse >=2 mm ST depression across 8 leads + ST elevation aVR (+2 mm) > V1 -> Left Main / 3-vessel circumferential subendocardial ischaemia.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-208',
    caseKey: 'ECG_018',
    ecgDomain: 'diagnosis',
    title: 'MINOCA (Myocardial Infarction with Non-Obstructive Coronary Arteries) — Diagnostic Workup Algorithm (Early CMR + OCT/IVUS)',
    scenarioBody:
      'A 52-year-old woman presents with acute chest pain, rising hs-cTnI (12 -> 340 ng/L), and **non-specific lateral ST-T changes** (compare linked ECG_018). Urgent coronary angiography reveals **non-obstructive coronary arteries (all epicardial stenoses <50%)** with normal ventriculography. What is her **working diagnosis**, and what is the **Class I diagnostic test** recommended by the **2023 ESC ACS Guidelines** to uncover the underlying cause (true MI vs myocarditis vs Takotsubo)?',
    patientDemographics: '52-year-old female with NSTEMI presentation, troponin rise, non-specific ST-T changes, and <50% CAD on angiography',
    medicalHistory: 'Hypertension; acute chest pain, hs-cTnI 12 -> 340 ng/L; angiography shows <50% epicardial stenoses.',
    clinicalExamination: 'BP 126/78 mmHg, HR 76 bpm, normal cardiac exam.',
    investigations: [
      { parameter: 'Coronary angiography', siValue: 'Smooth/mildly irregular coronary arteries (<50% stenosis); hs-cTnI 340 ng/L', flag: 'High' },
    ],
    options: [
      'Reassure her that it was a false-positive troponin and stop all cardiac follow-up',
      'Diagnose chronic stable angina and initiate lifelong prasugrel + rivaroxaban',
      'Perform routine exercise stress ECG tomorrow without cardiac imaging',
      'Perform immediate endomyocardial biopsy in every unobstructed angiography patient',
      '**Working diagnosis of MINOCA** (acute MI criteria + <50% epicardial stenosis + no overt non-cardiac cause) — perform **early Cardiac MRI (CMR) within 1–2 weeks (Class I ESC 2023!)** to distinguish **true ischaemic MINOCA (subendocardial/transmural LGE)** from **MINOCA mimics (acute myocarditis = subepicardial/mid-wall LGE; Takotsubo = apical/mid-LV oedema with NO LGE)**, supplemented by **intracoronary imaging (OCT/IVUS)** for plaque erosion/SCAD and **acetylcholine spasm testing** when indicated!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      '**MINOCA** (~6–8% of all MIs, predominantly younger women!) is a **WORKING DIAGNOSIS — NEVER a final diagnosis**! Up to **70–85% of MINOCA cases receive a definitive specific diagnosis on early Cardiac MRI (within 1–2 weeks)** — making **CMR a Class I recommendation in the 2023 ESC ACS Guidelines**! CMR separates: (1) **True Ischaemic MINOCA** (subendocardial/transmural LGE from plaque disruption/erosion, coronary embolism, spasm, SCAD -> consider OCT/IVUS & vasoreactivity testing), (2) **Myocarditis** (non-ischaemic subepicardial/mid-wall LGE — NOT true MINOCA once diagnosed!), and (3) **Takotsubo syndrome** (regional T2 oedema + ballooning with NO LGE)!',
    incorrectOptionExplanations: {
      '0': 'MINOCA carries a ~3–5% 1-year mortality — NEVER dismiss rising troponin + chest pain with <50% CAD as "normal coronaries / non-cardiac"!',
      '1': 'Empiric DAPT/anticoagulation without knowing whether the cause is myocarditis, Takotsubo, SCAD, or spasm is inappropriate and potentially harmful.',
      '2': 'Exercise ECG cannot differentiate myocarditis, Takotsubo, SCAD, plaque erosion, or microvascular infarction.',
      '3': 'EMB is reserved for fulminant/giant-cell/eosinophilic myocarditis — non-invasive CMR is Class I first-line.',
      '4': 'Correct: Working diagnosis of MINOCA -> Class I early Cardiac MRI (within 1–2 weeks) to separate true ischaemic MINOCA vs myocarditis vs Takotsubo, plus OCT/IVUS or spasm testing as indicated!',
    },
    pathophysiology:
      'Non-obstructive (<50%) coronary angiography in an ACS presentation encompasses plaque erosion/rupture with spontaneous lysis, coronary spasm, SCAD, thromboembolism, and non-ischaemic mimics (myocarditis, Takotsubo).',
    clinicalManagementImplications:
      'Always treat MINOCA as an active diagnostic puzzle: obtain **early CMR (Class I)** within 7–14 days (before T2 myocardial oedema resolves!) and tailor therapy to the exact aetiology.',
    examinationPearl:
      '**MINOCA** = Working Diagnosis, NOT Final Diagnosis! **Early CMR (within 1–2 weeks) = Class I (ESC 2023 ACS)** -> Subendocardial LGE = True MI; Subepicardial/Mid-wall LGE = Myocarditis; T2 oedema with NO LGE = Takotsubo!',
    commonExaminationTrap:
      'Discharging a woman with troponin-positive chest pain and "<50% CAD" as "non-cardiac chest pain" without ordering Class I Cardiac MRI.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate diagnostic test',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'MINOCA diagnostic algorithm — Class I early Cardiac MRI' },
      { id: 'acc-aha-2025-acs', section: 'Evaluation of MINOCA' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Treat as working diagnosis of MINOCA -> perform Class I early Cardiac MRI (within 1–2 weeks) + targeted intracoronary/vasospasm testing.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-209',
    caseKey: 'ECG_018',
    ecgDomain: 'management',
    title: 'Spontaneous Coronary Artery Dissection (SCAD) — Conservative First-Line Strategy & Why PCI Is Avoided Unless Unstable',
    scenarioBody:
      'A 43-year-old woman with **no traditional atherosclerotic risk factors** (history of migraines and fibromuscular dysplasia) presents with acute NSTEMI (non-specific ST-T inversions on ECG_018; hs-cTnI 680 ng/L). Coronary angiography demonstrates a **long, smooth, diffuse tapering stenosis of the mid-to-distal LAD (Type 2 SCAD)** with **preserved TIMI-3 distal flow**, and her chest pain has now completely resolved (haemodynamically stable, LVEF 55%). What is the **guideline-recommended primary management** of stable Type 2 SCAD?',
    patientDemographics: '43-year-old female with Type 2 mid-distal LAD SCAD, TIMI-3 flow, pain-free, haemodynamically stable',
    medicalHistory: 'Migraines, no smoking/diabetes/hyperlipidaemia; acute NSTEMI.',
    clinicalExamination: 'BP 118/72 mmHg, HR 68 bpm, pain-free, normal exam.',
    investigations: [
      { parameter: 'Coronary angiography', siValue: 'Long smooth diffuse mid-distal LAD narrowing (Type 2 SCAD) with normal TIMI-3 flow; other vessels smooth', flag: 'High' },
    ],
    options: [
      'Immediate multi-stent PCI covering the entire mid-to-distal LAD despite TIMI-3 flow',
      'Intravenous thrombolysis to dissolve the intramural haematoma',
      'Emergency CABG for stable single-vessel distal LAD SCAD',
      '**Conservative medical management (inpatient monitoring 3–5 days, beta-blocker therapy, blood pressure control, and avoidance of unnecessary PCI)** — because **70–97% of SCAD lesions heal spontaneously within 1–3 months**, whereas PCI in fragile dissected arteries has a **high technical failure rate (~30–50%)** due to iatrogenic false-lumen wiring and **intramural haematoma propagation**! Also perform **brain-to-pelvis CTA/MRA screening for fibromuscular dysplasia (FMD)**!',
      'High-intensity lifelong triple antithrombotic therapy (warfarin + aspirin + ticagrelor)',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      '**Spontaneous Coronary Artery Dissection (SCAD)** accounts for up to **25–35% of ACS in women <50 years** (and is the #1 cause of pregnancy-associated MI!). **Type 2 SCAD** (long smooth diffuse narrowing from intramural haematoma, often mid-to-distal LAD) is the most common angiographic form! Per **ESC/AHA SCAD Consensus & 2023 ESC ACS Guidelines**:\n• **Conservative management is FIRST-LINE** whenever the patient is clinically stable without left main/proximal ongoing ischaemia or TIMI 0–1 occlusion — **70–97% heal spontaneously!**\n• **PCI** risks hydraulic propagation of the intramural haematoma, false-lumen stenting, and late stent malapposition once the haematoma resorbs — reserve PCI/CABG strictly for **left main involvement, ongoing ischaemia/pain, haemodynamic instability, or VT/VF**!\n• **Beta-blockers** (and strict BP control) reduce SCAD recurrence (Saw observational cohort); **thrombolysis and aggressive anticoagulation are AVOIDED** (can expand intramural haematoma!); screen head-to-pelvis for **fibromuscular dysplasia (FMD)** (present in ~50–60% of SCAD patients)!',
    incorrectOptionExplanations: {
      '0': 'Routine PCI in stable TIMI-3 SCAD carries a ~30–50% complication/failure rate from intramural haematoma propagation!',
      '1': 'Thrombolysis is CONTRAINDICATED in SCAD — it worsens intramural bleeding and causes vessel rupture/extension!',
      '2': 'CABG is reserved for unstable left main or multivessel proximal SCAD failing PCI — moreover, grafts often occlude early once the native SCAD artery heals!',
      '3': 'Correct: Conservative first-line management + inpatient monitoring (3–5 days) + beta-blocker/BP control + head-to-pelvis FMD screening!',
      '4': 'Anticoagulation and triple therapy risk expanding the intramural haematoma — stop heparin once SCAD is confirmed without intraluminal thrombus!',
    },
    pathophysiology:
      'Spontaneous intimal tear or vasa vasorum haemorrhage creates an intramural haematoma compressing the true lumen; mechanical instrumentation frequently extends the dissection plane.',
    clinicalManagementImplications:
      'In young women with ACS and diffuse smooth distal tapering (Type 2 SCAD) + TIMI-3 flow, **STOP heparin, AVOID PCI, observe inpatient 3–5 days, start beta-blocker, and screen head-to-pelvis for FMD**!',
    examinationPearl:
      '**SCAD Golden Rules**: **Type 2 (long smooth tapering)** is most common; **Conservative First-Line** (spontaneous healing 70–97%!) unless LM/unstable/ongoing ischaemia; **NO thrombolysis**; **Beta-blocker** reduces recurrence; **Screen head-to-pelvis for FMD (~50–60%)**!',
    commonExaminationTrap:
      'Reflexively stenting a stable TIMI-3 Type 2 SCAD lesion and causing catastrophic retrograde haematoma propagation into the left main stem.',
    difficulty: 'Specialist',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Spontaneous coronary artery dissection (SCAD) conservative management' },
      { id: 'esc-2025-pregnancy', section: 'SCAD in young and peripartum women' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Conservative management for stable TIMI-3 Type 2 SCAD (beta-blocker, stop heparin, observe 3–5 days, screen for FMD).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-210',
    caseKey: 'ECG_018',
    ecgDomain: 'management',
    title: 'Epicardial Coronary Vasospasm (Prinzmetal / Vasospastic Angina) — Calcium Channel Blockers & Avoidance of Non-Selective Beta-Blockers',
    scenarioBody:
      'A 49-year-old male active smoker with recurrent **resting chest pain exclusively between 03:00 and 05:00 AM** has a resting clinic ECG showing only mild non-specific ST-T flattening (compare linked ECG_018), yet ambulatory Holter monitoring during a 04:00 AM attack captures **transient 3.5 mm inferior ST-segment elevation lasting 6 minutes** that resolves completely after sublingual nitroglycerin. Coronary angiography shows **no obstructive CAD (<20% plaque)**, and intracoronary **acetylcholine provocation** reproduces >=90% focal RCA spasm with chest pain and inferior ST elevation. Which pharmacological regimen is first-line, and which common cardiac drug class must be **AVOIDED**?',
    patientDemographics: '49-year-old male smoker with nocturnal angina, transient Holter ST elevation, and acetylcholine-proven vasospastic angina',
    medicalHistory: 'Active smoker (25 pack-years); early-morning resting angina relieved rapidly by NTG; <20% CAD.',
    clinicalExamination: 'BP 126/78 mmHg, HR 72 bpm, normal cardiac exam.',
    investigations: [
      { parameter: 'Intracoronary acetylcholine testing', siValue: '>90% focal RCA spasm + angina + transient inferior ST elevation, fully reversed by IC NTG', flag: 'Critical' },
    ],
    options: [
      'First-line high-dose non-selective propranolol; avoid calcium channel blockers',
      'First-line high-dose aspirin (325 mg daily) + propranolol; avoid nitrates',
      'Immediate drug-eluting stent implantation across the non-obstructive RCA spasm segment',
      '**Smoking cessation + first-line Calcium Channel Blockers (e.g. diltiazem, verapamil, or amlodipine — often high-dose or dual DHP + non-DHP CCB!) plus long-acting nitrates (or nicorandil)** — and **STRICTLY AVOID non-selective beta-blockers (e.g. propranolol)** (which leave coronary alpha-1 vasoconstriction unopposed and **WORSEN vasospasm!**) as well as high-dose aspirin (inhibits prostacyclin) and sumatriptan/cocaine!',
      'Permanent pacemaker implantation as primary anti-spasm therapy',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      '**Vasospastic (Prinzmetal) angina** (diagnosed by COVADIS criteria: nitrate-responsive nocturnal/resting angina + transient ischaemic ECG ST shifts + >90% spasm on acetylcholine/ergonovine provocation!) is driven by vascular smooth muscle hyper-reactivity (Rho-kinase activation) and endothelial dysfunction (strongly linked to **smoking**!). Per **2024 ESC Chronic Coronary Syndromes Guidelines**:\n• **Class I First-Line**: **Smoking cessation** + **Calcium Channel Blockers (CCBs)** (non-DHP diltiazem/verapamil and/or DHP amlodipine/nifedipine — often combined for refractory spasm!) + **long-acting nitrates** (or **nicorandil**).\n• **AVOID (Class III)**: **Non-selective beta-blockers (propranolol!)** — blocking vasodilatory coronary **beta-2 receptors** leaves **alpha-1 adrenergic vasoconstriction unopposed**, actively **precipitating and prolonging coronary vasospasm**! Also avoid sumatriptan, ergots, cocaine, and unnecessary stenting (spasm simply migrates proximal/distal to the stent!).',
    incorrectOptionExplanations: {
      '0': 'Non-selective propranolol WORSENS coronary vasospasm by blocking beta-2 vasodilation and leaving alpha-1 constriction unopposed!',
      '1': 'High-dose aspirin inhibits endogenous vasodilatory prostacyclin (PGI2) and propranolol aggravates spasm; nitrates are beneficial, not avoided!',
      '2': 'Stenting non-obstructive vasospasm is ineffective and harmful because spasm recurs at stent edges and risks stent thrombosis.',
      '3': 'Correct: Smoking cessation + Calcium Channel Blockers (+/- long-acting nitrates/nicorandil); strictly AVOID non-selective beta-blockers (propranolol)!',
      '4': 'Pacing does not prevent epicardial coronary vasospasm (though rarely needed if refractory spasm causes symptomatic AV block).',
    },
    pathophysiology:
      'Endothelial nitric oxide deficiency and smooth-muscle Rho-kinase hypercontractility (amplified by circadian early-morning vagal/alpha-adrenergic shifts and smoking) induce transient occlusive epicardial spasm.',
    clinicalManagementImplications:
      'Prescribe bedtime/evening-timed CCB dosing (matching the 03:00–06:00 AM circadian peak!), counsel aggressively on complete smoking cessation, and remove non-selective beta-blockers.',
    examinationPearl:
      '**Vasospastic (Prinzmetal) Angina**: Nocturnal 03:00–05:00 AM angina + smoker + transient STE -> **Smoking Cessation + CCB (Class I) + Long-Acting Nitrates**! **AVOID Non-Selective Beta-Blockers (Propranolol)** (unopposed alpha-1 vasoconstriction)!',
    commonExaminationTrap:
      'Prescribing propranolol for "angina" in a patient with nocturnal coronary vasospasm, triggering refractory life-threatening spasm and ventricular arrhythmias.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2024-ccs', section: 'Vasospastic angina (ANOCA/INOCA) — CCB Class I and non-selective beta-blocker avoidance' },
      { id: 'aha-acc-2023-ccd', section: 'Pharmacotherapy of coronary vasospasm' },
    ],
    structuredOverrides: {
      stSegmentAbnormalities: 'Baseline mild non-specific ST-T changes alternating with transient nocturnal 3.5 mm ST elevation -> epicardial vasospastic angina.',
    },
  }),
];
