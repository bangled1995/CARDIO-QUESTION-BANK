/**
 * Phase 7A General Cardiology Question Bank — Batch 12B (GC-0564 to GC-0575)
 * Categories: Arrhythmias (4), Electrophysiology and cardiac devices (3),
 * Valvular heart disease (3), Echocardiography principles (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_12B: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0564',
    batchId: 'phase-7a-batch-12',
    title: 'Early rhythm control in newly diagnosed atrial fibrillation with cardiovascular comorbidities (EAST-AFNET 4)',
    category: 'Arrhythmias',
    subcategory: 'Early rhythm control versus rate control in atrial fibrillation',
    learningObjective: 'Apply the EAST-AFNET 4 trial and 2024 ESC / 2023 ACC/AHA AF guidelines demonstrating that early rhythm control (within 12 months of AF diagnosis) reduces cardiovascular death and stroke in patients with cardiovascular risk factors, while NEVER stopping oral anticoagulation after sinus restoration.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '71-year-old man diagnosed 3 months ago with mildly symptomatic paroxysmal atrial fibrillation.',
    medicalHistory: 'Hypertension, type 2 diabetes, stable coronary artery disease (CHA2DS2-VA = 3); well rate-controlled on bisoprolol and apixaban 5 mg BD.',
    clinicalExamination: 'BP 126/74 mmHg, HR 70 bpm, NYHA class I.',
    clinicalVignette:
      'A 71-year-old man with hypertension, diabetes, and stable CAD (CHA2DS2-VA = 3) was diagnosed with atrial fibrillation 3 months ago. He has only mild intermittent palpitations and is adequately rate-controlled on bisoprolol plus apixaban 5 mg twice daily. Based on the EAST-AFNET 4 trial and the 2024 ESC / 2023 ACC/AHA AF guidelines, what is the clinical rationale for pursuing early rhythm control (antiarrhythmic drugs or catheter ablation) even though his symptoms are mild, and what must happen to his apixaban if sinus rhythm is maintained?',
    investigations: [
      { label: 'AF Duration & Risk', value: 'Diagnosed 3 months ago (<12 months); CHA2DS2-VA = 3; LVEF 55%; LA diameter 41 mm', abnormal: true },
    ],
    options: [
      'Early rhythm control (within 12 months of AF diagnosis) significantly reduced the composite of cardiovascular death, stroke, and hospitalization for heart failure or ACS by ~21% compared with usual care (EAST-AFNET 4) regardless of baseline symptom status, AND oral anticoagulation (apixaban) MUST BE CONTINUED INDEFINITELY based on his CHA2DS2-VA score of 3 regardless of apparent sinus rhythm maintenance',
      'Rhythm control is strictly reserved for severely symptomatic patients because AFFIRM proved early rhythm control increases stroke',
      'If sinus rhythm is restored with catheter ablation or antiarrhythmic therapy, apixaban should be stopped permanently at 3 months to eliminate bleeding',
      'Flecainide 100 mg twice daily is the first-line antiarrhythmic drug of choice in this patient with coronary artery disease',
      'Early rhythm control eliminates the need for blood pressure and glycaemic control',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In the landmark EAST-AFNET 4 trial (2,789 patients with recently diagnosed AF ≤12 months and CV comorbidities, mean CHA2DS2-VASc 3.4), systematic early rhythm control (antiarrhythmic drugs or catheter ablation on top of uninterrupted anticoagulation and rate/risk-factor therapy) significantly reduced the primary composite of CV death, stroke, and HF/ACS hospitalization by 21% (HR 0.79, p=0.005)—including in asymptomatic/mildly symptomatic patients! Crucially, unlike the older AFFIRM trial where stopping warfarin caused excess strokes, EAST-AFNET 4 strictly maintained continuous oral anticoagulation based on stroke risk score regardless of sinus rhythm restoration. Note also: Class IC agents (flecainide/propafenone) are strictly Class III contraindicated in this patient because he has coronary artery disease (CAST trial)!',
    incorrectOptionExplanations: {
      '1': 'EAST-AFNET 4 overturned the old AFFIRM paradigm by using modern safer AAD selection, catheter ablation, and uninterrupted DOAC anticoagulation early (<12 months) before atrial remodelling becomes irreversible.',
      '2': 'Stopping OAC after rhythm control or ablation in a patient with CHA2DS2-VA ≥2 is Class III (high risk of silent AF recurrence and stroke).',
      '3': 'Flecainide is strictly Class III contraindicated in structural heart disease / coronary artery disease (CAST trial increased mortality).',
      '4': 'Comprehensive comorbidity/risk-factor modification (AF-CARE pathway) remains Class I alongside rhythm control.',
    },
    pathophysiology:
      'Early restoration of sinus rhythm prevents progressive electrical and structural atrial fibrosis ("AF begets AF"), reducing adverse atrial remodelling, heart failure progression, and cardioembolic events.',
    clinicalReasoning:
      'AF diagnosed 3 months ago (<12 mo) + CV comorbidities (CHA2DS2-VA 3) + CAD -> EAST-AFNET 4 supports early rhythm control (ablation or CAD-safe AAD like sotalol/dronedarone/amiodarone — NEVER flecainide!) + CONTINUE apixaban indefinitely!',
    clinicalManagementImplications:
      'If using an AAD in stable CAD with preserved LVEF (55%), consider dronedarone, sotalol, or amiodarone (never Class IC flecainide/propafenone), or discuss first-line catheter ablation.',
    examinationPearl:
      'EAST-AFNET 4 Paradigm Shift: Early Rhythm Control (<12 months from AF diagnosis) + CV comorbidities -> ↓21% CV death/stroke/HF-ACS hospitalization (even if mildly symptomatic/asymptomatic)! Mandatory Rule: NEVER stop OAC based on rhythm control success; NEVER use Flecainide/Propafenone in CAD!',
    commonExaminationTrap:
      'Recommending flecainide in a patient with CAD or stopping apixaban after successful sinus rhythm restoration.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2023-af', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0565',
    batchId: 'phase-7a-batch-12',
    title: 'Long QT syndrome (LQTS) genotype-specific triggers and nadolol/propranolol beta-blocker preference',
    category: 'Arrhythmias',
    subcategory: 'Inherited channelopathies — Long QT syndrome (LQT1, LQT2, LQT3)',
    learningObjective: 'Match congenital LQTS genotypes to their classic triggers (LQT1 swimming/exercise; LQT2 sudden auditory alarms/postpartum; LQT3 sleep/rest), select non-selective beta-blockers (nadolol or propranolol over metoprolol/atenolol), and recognize mexiletine in LQT3.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '24-year-old woman presenting after syncope triggered by her morning alarm clock ringing 4 weeks postpartum.',
    medicalHistory: 'Genetic testing identifies a pathogenic KCNH2 (hERG / IKr) loss-of-function variant (LQT2); baseline QTc 505 ms.',
    clinicalExamination: 'BP 112/68 mmHg, HR 68 bpm, normal physical exam.',
    clinicalVignette:
      'A 24-year-old woman experiences an unheralded syncopal episode immediately after her alarm clock rings 4 weeks after childbirth. Her 12-lead ECG shows sinus rhythm with low-amplitude bifid/notched T waves in the precordial leads and a corrected QT interval (QTc) of 505 ms. Genetic testing confirms congenital Long QT syndrome type 2 (LQT2 — pathogenic KCNH2 variant). Under the 2022 ESC VA/SCD guidelines, what is the preferred first-line pharmacological therapy?',
    investigations: [
      { label: 'ECG & Genetics', value: 'QTc 505 ms, notched/bifid T waves; pathogenic KCNH2 variant (LQT2)', abnormal: true },
    ],
    options: [
      'Atenolol 25 mg once daily because cardioselective beta-1 blockers have superior efficacy in LQT2',
      'Non-selective beta-blocker therapy—specifically nadolol (preferred) or propranolol—which demonstrates significantly greater protection against breakthrough arrhythmic events in LQT1/LQT2 than metoprolol, alongside strict avoidance of QT-prolonging drugs (crediblemeds.org), potassium/magnesium repletion, and acoustic trigger avoidance (especially high-risk postpartum period)',
      'Sotalol 80 mg twice daily to stabilize ventricular repolarization',
      'Amiodarone 200 mg daily as first-line preventive therapy',
      'Reassurance without pharmacotherapy because syncope was auditory-triggered rather than exertional',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'LQT2 (KCNH2 / IKr potassium channel loss-of-function) classically presents with notched/bifid T waves and torsades de pointes triggered by sudden auditory stimuli (alarm clocks, doorbells) and during the POSTPARTUM period (first 9 months postpartum is peak LQT2 risk!). Under the 2022 ESC VA/SCD Guidelines, non-selective beta-blockers—specifically NADOLOL (or propranolol)—are Class I, Level B recommended as first-line therapy in LQTS because cohort studies proved nadolol/propranolol provide markedly superior arrhythmic protection compared with metoprolol (which carries significantly higher breakthrough syncope/cardiac arrest rates in LQT1/LQT2!). Strict avoidance of QT-prolonging drugs (crediblemeds.org) and maintaining K+ >4.0 mmol/L are universal Class I measures.',
    incorrectOptionExplanations: {
      '0': 'Cardioselective beta-blockers (especially metoprolol, and atenolol) are less effective than non-selective nadolol/propranolol in congenital LQTS.',
      '2': 'Sotalol is a Class III potassium-channel (IKr) blocker that further prolongs QTc and provokes lethal torsades de pointes—strictly contraindicated in LQTS!',
      '3': 'Amiodarone prolongs QT and is contraindicated in congenital LQTS.',
      '4': 'Auditory-triggered syncope in LQT2 with QTc 505 ms is a high-risk arrhythmic syncope (torsades de pointes), NOT benign vasovagal syncope.',
    },
    pathophysiology:
      'Loss of IKr repolarizing current prolongs action potential duration and predisposes to early afterdepolarizations (EADs) triggered by sudden catecholamine surges (auditory startle) or postpartum hormonal shifts; nadolol’s long half-life and non-selective β1/β2 + late-INa-modulating effects suppress EADs.',
    clinicalReasoning:
      'Postpartum + alarm clock syncope + notched T waves + QTc 505 ms + KCNH2 -> LQT2 -> Non-selective beta-blocker NADOLOL (or propranolol) [2022 ESC Class I] + avoid QT drugs + keep K+ replete (add LCSD/ICD if breakthrough syncope on beta-blocker).',
    clinicalManagementImplications:
      'Note genotype-specific drugs: Mexiletine (blocks late INa) is Class I in LQT3 (SCN5A gain-of-function, nocturnal/sleep events); left cardiac sympathetic denervation (LCSD) and/or ICD are added if recurrent syncope/TdP occurs despite full-dose nadolol.',
    examinationPearl:
      'Congenital LQTS Genotype Triad: LQT1 (KCNQ1, broad T) = Swimming/Exercise; LQT2 (KCNH2, notched T) = Alarm clock / Postpartum; LQT3 (SCN5A, long ST) = Sleep/Rest (+ Mexiletine Class I)! Best Beta-Blocker in LQTS = NADOLOL (or Propranolol) — avoid Metoprolol & NEVER give Sotalol!',
    commonExaminationTrap:
      'Prescribing metoprolol or sotalol for congenital LQTS, or overlooking the extreme postpartum risk window in LQT2.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0566',
    batchId: 'phase-7a-batch-12',
    title: 'Wide-complex tachycardia differentiation: Brugada and Vereckei aVR algorithms favouring ventricular tachycardia',
    category: 'Arrhythmias',
    subcategory: 'Wide-complex tachycardia ECG differential diagnosis',
    learningObjective: 'Apply classic ECG criteria (AV dissociation, capture/fusion beats, precordial concordance, initial dominant R wave in aVR, RS interval >100 ms) to diagnose ventricular tachycardia in patients with structural heart disease.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 70,
    patientDemographics: '68-year-old man with prior inferior MI presenting with palpitations and regular wide-complex tachycardia at 168 bpm.',
    medicalHistory: 'Prior inferior myocardial infarction 6 years ago (LVEF 38%).',
    clinicalExamination: 'BP 110/70 mmHg, HR 168 bpm regular, alert and oriented, intermittent cannon a-waves visible in the neck veins.',
    clinicalVignette:
      'A 68-year-old man with a history of inferior myocardial infarction (LVEF 38%) presents with palpitations (BP 110/70 mmHg). His 12-lead ECG reveals a regular monomorphic wide-complex tachycardia at 168 bpm with QRS width 176 ms, negative precordial concordance across V1–V6 (all QS complexes), a dominant initial monophasic R wave in lead aVR, northwest ("no-man’s-land") frontal axis (-130°), and occasional narrow beats with normal sinus morphology interrupting the tachycardia (capture beats). What is the diagnosis and key immediate pharmacologic trap to avoid?',
    investigations: [
      { label: '12-Lead ECG', value: 'Regular WCT 168 bpm, QRS 176 ms, negative concordance V1–V6, initial R in aVR, axis -130°, capture beats', abnormal: true },
    ],
    options: [
      'Supraventricular tachycardia with left bundle branch block aberrancy; treat immediately with IV verapamil',
      'Sinus tachycardia with hyperkalaemia; administer oral potassium supplements',
      'Monomorphic ventricular tachycardia (confirmed by prior MI, capture beats/AV dissociation, negative precordial concordance, northwest axis, and initial R wave in aVR); treat with IV procainamide or amiodarone (or synchronized cardioversion) and STRICTLY AVOID IV verapamil/diltiazem, which can precipitate refractory shock and ventricular fibrillation',
      'Atrial flutter with 2:1 conduction and RBBB; administer IV adenosine 18 mg repeatedly',
      'Benign idiopathic fascicular tachycardia originating from the left posterior fascicle',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In a patient with prior myocardial infarction, a regular wide-complex tachycardia is ventricular tachycardia >90–95% of the time BEFORE even inspecting the ECG! This ECG contains FIVE textbook diagnostic hallmarks of VT: (1) Capture beats / AV dissociation (100% specific for VT; clinically corroborated by cannon a-waves), (2) Negative precordial concordance across V1–V6 (Brugada step 1), (3) Initial dominant R wave in lead aVR (Vereckei step 1), (4) Extreme northwest axis (-90° to ±180°), and (5) Very broad QRS (>160 ms with LBBB-like or >140 ms with RBBB-like pattern). In haemodynamically stable monomorphic VT, IV procainamide (PROCAMIO trial superior to amiodarone, ESC Class IIa) or IV amiodarone—or synchronized DC cardioversion—is indicated; IV verapamil/diltiazem is strictly Class III (precipitates lethal hypotension/VF in structural VT)!',
    incorrectOptionExplanations: {
      '0': 'No form of aberrant SVT produces AV dissociation/capture beats, negative concordance V1–V6, or an initial monophasic R wave in aVR; IV verapamil in structural VT causes haemodynamic collapse and VF.',
      '1': 'Capture beats and regular 168 bpm tachycardia with normal-appearing sinus beats diagnose scar-related VT, not hyperkalaemia.',
      '3': 'Atrial flutter with 2:1 conduction typically yields a ventricular rate near 150 bpm without AV dissociation/capture beats or negative concordance.',
      '4': 'Idiopathic left posterior fascicular VT (verapamil-sensitive) occurs in structurally NORMAL young hearts and shows a narrow-ish RBBB + left axis pattern, NEVER negative concordance in a prior-MI patient.',
    },
    pathophysiology:
      'Scar-related monomorphic VT propagates slowly through surviving myocardial channels bordering an old infarct from apex toward base (producing negative concordance across V1–V6 and positive vector toward aVR) independently of atrial activation (AV dissociation).',
    clinicalReasoning:
      'Prior MI + regular WCT + capture beats + negative concordance V1–V6 + initial R in aVR + northwest axis -> 100% Ventricular Tachycardia -> IV procainamide / amiodarone / cardioversion; NEVER IV verapamil!',
    clinicalManagementImplications:
      'Evaluate ischaemia/electrolytes, optimize HFrEF therapy, and refer for secondary prevention ICD and consideration of VT catheter ablation.',
    examinationPearl:
      'Wide-Complex Tachycardia VT Slam-Dunks: (1) Prior MI (>90% VT!), (2) AV dissociation / Capture or Fusion beats (100% specific), (3) Precordial Concordance (all + or all − V1–V6), (4) Initial dominant R in aVR (Vereckei step 1), (5) Northwest axis (-90° to ±180°)! NEVER give IV Verapamil to an uncertain WCT!',
    commonExaminationTrap:
      'Misdiagnosing stable monomorphic VT as "SVT with aberrancy" because the patient is normotensive (BP 110/70 mmHg) and administering IV verapamil.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0567',
    batchId: 'phase-7a-batch-12',
    title: 'Catheter ablation of atrial fibrillation in HFrEF (CASTLE-AF and CASTLE-HTx): Class I prognostic upgrade in 2024 ESC AF',
    category: 'Arrhythmias',
    subcategory: 'AF catheter ablation in heart failure with reduced ejection fraction',
    learningObjective: 'Apply the 2024 ESC AF Class I recommendation for catheter ablation in HFrEF patients with high probability of tachycardia-induced cardiomyopathy and Class IIa/I (CASTLE-AF / CASTLE-HTx) evidence for reducing mortality and HF hospitalizations in selected HFrEF patients.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '61-year-old man with symptomatic persistent atrial fibrillation and HFrEF (LVEF 30%, NYHA class III).',
    medicalHistory: 'Optimal quadruple GDMT for 6 months; AF persists despite amiodarone trial, with resting ventricular rate 95–105 bpm and mild LA dilatation (44 mm).',
    clinicalExamination: 'BP 114/70 mmHg, HR 98 bpm irregularly irregular, mild exertional dyspnoea.',
    clinicalVignette:
      'A 61-year-old man with non-ischaemic HFrEF (LVEF 30%, NYHA class III, LA diameter 44 mm) has persistent atrial fibrillation for 8 months that failed amiodarone therapy despite optimal quadruple GDMT. Based on the CASTLE-AF and CASTLE-HTx trials and the 2024 ESC / 2023 ACC/AHA Atrial Fibrillation guidelines, what is the clinical benefit and guideline status of AF catheter ablation (pulmonary vein isolation) in this patient?',
    investigations: [
      { label: 'Echo & Rhythm', value: 'LVEF 30%, LA diameter 44 mm, persistent AF (8 months) despite GDMT and amiodarone', abnormal: true },
    ],
    options: [
      'Catheter ablation is strictly contraindicated when LVEF is below 40% due to excessive procedural mortality',
      'Catheter ablation offers only minor cosmetic ECG changes with zero impact on LVEF or HF hospitalization',
      'Switch from amiodarone to dronedarone 400 mg twice daily because dronedarone reduces mortality in NYHA class III HFrEF',
      'AF catheter ablation is recommended (2023 ACC/AHA Class I, Level A; 2024 ESC Class I for suspected tachycardia-induced cardiomyopathy and Class IIa for selected HFrEF patients) to improve LVEF, reduce heart failure hospitalizations, and reduce all-cause mortality (CASTLE-AF and CASTLE-HTx), while continuing lifelong oral anticoagulation and quadruple GDMT',
      'Perform immediate AV node ablation and single-chamber VVI RV apical pacemaker implantation as first-line over PVI',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In CASTLE-AF (363 patients with symptomatic AF and HFrEF LVEF ≤35%), catheter ablation significantly reduced the composite of all-cause mortality or heart failure hospitalization by 38% (HR 0.62, p=0.007) and improved LVEF by ~8%, and CASTLE-HTx subsequently demonstrated major reductions in death, LVAD, or transplant even in end-stage HFrEF! Accordingly, the 2023 ACC/AHA AF Guidelines upgraded AF catheter ablation in appropriate HFrEF patients on GDMT to Class I, Level A, and the 2024 ESC AF Guidelines recommend AF catheter ablation as Class I in HFrEF with high probability of tachycardia-induced cardiomyopathy and Class IIa in selected HFrEF patients to reduce HF hospitalization and prolong survival. Note that dronedarone is strictly Class III contraindicated in symptomatic/decompensated HFrEF (ANDROMEDA trial doubled mortality!).',
    incorrectOptionExplanations: {
      '0': 'In experienced centres, AF catheter ablation in HFrEF has high safety and proven survival/LVEF benefit (CASTLE-AF, CASTLE-HTx).',
      '1': 'Both CASTLE-AF and CASTLE-HTx demonstrated hard reductions in mortality and HF hospitalizations alongside significant LVEF recovery.',
      '2': 'Dronedarone is strictly Class III contraindicated in HFrEF/NYHA III–IV (ANDROMEDA trial showed doubled mortality) and in permanent AF (PALLAS trial).',
      '4': 'Pace-and-ablate (with CRT, NOT VVI RV apical pacing!) is reserved for refractory rate control when rhythm control/PVI is unsuitable or has failed.',
    },
    pathophysiology:
      'Loss of atrial kick, beat-to-beat RR irregularity, and chronically elevated ventricular rates depress LV systolic contractility; durable sinus rhythm restoration via PVI reverses adverse remodelling and boosts cardiac output.',
    clinicalReasoning:
      'Persistent AF + HFrEF (LVEF 30%, NYHA III) + modest LA (44 mm) -> CASTLE-AF / CASTLE-HTx -> AF Catheter Ablation (ACC/AHA Class I; ESC Class I TIC / Class IIa HFrEF) + continue OAC & GDMT; NEVER dronedarone in HFrEF!',
    clinicalManagementImplications:
      'Maintain uninterrupted DOAC therapy for ≥3 weeks before and ≥2 months after ablation (and lifelong given CHA2DS2-VA), plus quadruple HFrEF GDMT.',
    examinationPearl:
      'AF + HFrEF Ablation Update (CASTLE-AF & CASTLE-HTx): Catheter ablation improves LVEF and cuts HF hospitalization & mortality (2023 ACC/AHA Class I; 2024 ESC Class I for TIC / IIa for HFrEF)! NEVER give Dronedarone (ANDROMEDA) or Class IC (CAST) in HFrEF!',
    commonExaminationTrap:
      'Prescribing dronedarone in a patient with HFrEF (Class III harm in ANDROMEDA) or withholding AF ablation referral because LVEF is 30%.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2023-af', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'ehra-hrs-2024-af-ablation', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['ecg', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0568',
    batchId: 'phase-7a-batch-12',
    title: 'Conduction system pacing (LBBAP / His-bundle pacing) to prevent pacing-induced cardiomyopathy (2023 HRS)',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Physiologic conduction system pacing (LBBAP and His-bundle pacing)',
    learningObjective: 'Identify indications for physiologic pacing (CRT or left bundle branch area pacing / His-bundle pacing) in patients with mildly-to-moderately reduced LVEF (36–50%) who require substantial (>20–40%) ventricular pacing for high-degree AV block (BLOCK-HF / 2023 HRS Physiologic Pacing guidelines).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 85,
    patientDemographics: '70-year-old man with symptomatic persistent 2:1 Mobitz type II AV block and mildly reduced LVEF (42%).',
    medicalHistory: 'Hypertension and mild non-ischaemic cardiomyopathy (LVEF 42%, intrinsic QRS 104 ms); expected ventricular pacing burden >90%.',
    clinicalExamination: 'BP 128/74 mmHg, HR 42 bpm, mild fatigue and dyspnoea.',
    clinicalVignette:
      'A 70-year-old man with mildly reduced LV systolic function (LVEF 42%, intrinsic narrow QRS 104 ms) presents with symptomatic Mobitz type II second-degree AV block requiring permanent pacing with an anticipated ventricular pacing burden >90%. Under the 2023 HRS/APHRS/LAHRS Cardiac Physiologic Pacing guidelines and 2021 ESC Pacing guidelines, what pacing strategy is preferred over conventional right ventricular apical pacing?',
    investigations: [
      { label: 'ECG & Echo', value: 'Symptomatic Mobitz II AV block (expected >90% V-pacing), LVEF 42%, intrinsic QRS 104 ms', abnormal: true },
    ],
    options: [
      'Conventional single-chamber VVI right ventricular apical pacemaker',
      'Dual-chamber DDD pacemaker with standard right ventricular apical lead and no physiologic pacing',
      'Subcutaneous ICD without pacing capability',
      'Leadless atrial-only (AAI) pacemaker',
      'Cardiac physiologic pacing—either biventricular CRT (Class I/IIa per BLOCK-HF & 2023 HRS/2021 ESC for LVEF ≤40–50% with substantial anticipated RV pacing) or conduction system pacing (left bundle branch area pacing [LBBAP] or His-bundle pacing, Class IIa in 2023 HRS)—to preserve physiological biventricular activation and prevent pacing-induced cardiomyopathy',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Chronic right ventricular apical pacing (>20–40% burden) induces an iatrogenic LBBB-like dyssynchronous activation pattern that precipitates pacing-induced cardiomyopathy (PICM) and heart failure in ~15–20% of patients—and even faster when baseline LVEF is already reduced (36–50%)! In BLOCK-HF, biventricular pacing significantly outperformed RV pacing in patients with AV block and LVEF ≤50%. Building on this, the 2023 HRS Cardiac Physiologic Pacing Guidelines assign Class IIa (Level B) to cardiac physiologic pacing—encompassing BOTH biventricular CRT and conduction system pacing (Left Bundle Branch Area Pacing [LBBAP], which offers lower stable thresholds and better sensing than His-bundle pacing)—for patients with LVEF 36–50% anticipated to require substantial ventricular pacing (>20–40%).',
    incorrectOptionExplanations: {
      '0': 'VVI RV apical pacing loses AV synchrony AND causes severe ventricular dyssynchrony in an LVEF 42% patient.',
      '1': 'Standard DDD RV apical pacing at >90% burden in a patient with LVEF 42% causes high rates of heart failure progression (BLOCK-HF).',
      '2': 'An S-ICD cannot provide chronic bradycardia pacing for Mobitz II AV block.',
      '3': 'AAI pacing is strictly contraindicated in Mobitz II AV block because atrial impulses fail to conduct through the diseased His–Purkinje system.',
    },
    pathophysiology:
      'Direct capture of the left bundle branch area (LBBAP) or His bundle recruits the native rapid Purkinje network, maintaining narrow synchronized ventricular depolarization without RV-apical-pacing-induced dyssynchrony.',
    clinicalReasoning:
      'Mobitz II AV block (>90% expected V-pacing) + LVEF 42% (36–50%) -> AVOID standard RV apical pacing -> Cardiac Physiologic Pacing (BiV CRT or LBBAP/HBP per BLOCK-HF & 2023 HRS Class IIa).',
    clinicalManagementImplications:
      'Note that LBBAP is increasingly favoured over His-bundle pacing for infranodal AV block because LBBAP captures distal to the His block site with superior long-term R-wave sensing and stable low capture thresholds.',
    examinationPearl:
      'High-Burden Pacing (>20–40%) + LVEF 36–50% (BLOCK-HF / 2023 HRS): Use Cardiac Physiologic Pacing (BiV CRT or Conduction System Pacing [LBBAP / HBP]) instead of RV apical pacing! Remember: AAI pacing is CONTRAINDICATED in AV block!',
    commonExaminationTrap:
      'Implanting a conventional RV apical DDD pacemaker in a patient with LVEF 42% and >90% expected ventricular pacing.',
    guidelineIds: [
      { id: 'hrs-2023-physiologic-pacing', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0569',
    batchId: 'phase-7a-batch-12',
    title: 'MRI safety in patients with cardiac implantable electronic devices (2017 HRS CIED-MRI Consensus)',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'MRI scanning protocols for MR-conditional and legacy non-conditional CIEDs',
    learningObjective: 'Distinguish MR-conditional from legacy non-conditional CIED systems under the 2017 HRS consensus, recognizing that non-conditional intact CIEDs CAN safely undergo 1.5 T MRI under an institutional protocol (whereas abandoned/fractured/epicardial leads remain high-risk), and apply asynchronous (DOO/VOO) vs sensing (ODO/OVO) programming and ICD tachycardia-therapy suspension.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 85,
    patientDemographics: '74-year-old pacemaker-dependent man with a legacy (non-MR-conditional) intact dual-chamber pacemaker implanted 8 years ago needing a brain MRI for suspected stroke/tumour.',
    medicalHistory: 'No abandoned leads, no epicardial leads, stable lead impedances and thresholds on interrogation; underlying rhythm is complete heart block with no escape rhythm.',
    clinicalExamination: 'BP 128/74 mmHg, HR 60 bpm paced, clinically stable.',
    clinicalVignette:
      'A 74-year-old pacemaker-dependent man (complete heart block, no intrinsic escape rhythm) with an intact legacy non-MR-conditional dual-chamber transvenous pacemaker (implanted 8 years ago, normal lead impedances, NO abandoned or epicardial leads) requires an urgent 1.5 T brain MRI to evaluate a suspected brainstem mass. Under the 2017 HRS Expert Consensus Statement on MRI in Patients with CIEDs, what is the correct management?',
    investigations: [
      { label: 'CIED Interrogation', value: 'Legacy non-MR-conditional DDD pacemaker (intact, no abandoned/epicardial leads), pacemaker-dependent', abnormal: true },
    ],
    options: [
      '1.5 T MRI is absolutely forbidden in all legacy non-MR-conditional pacemakers regardless of clinical need',
      'Perform the 1.5 T MRI under an institutional standardized CIED-MRI protocol (Class IIa): reprogram the pacemaker to an ASYNCHRONOUS pacing mode (DOO or VOO) during the scan (to prevent electromagnetic oversensing causing lethal asystole in a pacemaker-dependent patient), monitor continuous ECG/pulse oximetry with ACLS readiness, and restore original programming immediately afterwards',
      'Program the pacemaker to ODO (pacing OFF) during the MRI scan to prevent lead heating',
      'Tape a clinical donut magnet over the chest inside the MRI bore to control pacing mode',
      'Extract all chronic transvenous leads and replace them before performing the brain MRI',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Based on the MagnaSafe Registry and large prospective cohorts, the 2017 HRS CIED-MRI Consensus gives a Class IIa recommendation for performing 1.5 T MRI in patients with intact legacy NON-MR-conditional CIEDs (provided there are NO fractured, epicardial, or abandoned leads—and using a standardized institutional protocol with pre/post interrogation and continuous ECG/SpO2 monitoring). Crucially, programming depends on pacing dependence: a PACEMAKER-DEPENDENT patient must be programmed to an ASYNCHRONOUS mode (DOO or VOO) so MRI RF/gradient noise cannot be oversensed as intrinsic QRS complexes and inhibit pacing (which would cause fatal asystole!). In an ICD patient, tachyarrhythmia detection/therapies MUST also be disabled during the scan.',
    incorrectOptionExplanations: {
      '0': 'Outdated misconception: intact legacy non-MR-conditional CIEDs (without abandoned/fractured/epicardial leads) safely undergo 1.5 T MRI under protocol (Class IIa, MagnaSafe).',
      '2': 'Turning pacing OFF (ODO/OVO) in a pacemaker-dependent patient with no escape rhythm causes immediate asystolic cardiac arrest! (ODO/OVO is for NON-dependent patients).',
      '3': 'NEVER bring a ferromagnetic clinical magnet into the MRI room—it becomes a lethal projectile inside the 1.5 T magnetic field!',
      '4': 'Extracting well-functioning 8-year-old leads carries significant procedural mortality and is completely unnecessary.',
    },
    pathophysiology:
      'Time-varying MRI radiofrequency and gradient fields can induce current oversensing in CIED leads; asynchronous (DOO/VOO) programming ignores sensing channels during scanning to guarantee uninterrupted ventricular capture in dependent patients.',
    clinicalReasoning:
      'Legacy non-MR-conditional intact DDD (no abandoned/epicardial leads) + pacemaker-dependent -> 1.5 T MRI safe under 2017 HRS protocol (Class IIa) -> reprogram to ASYNCHRONOUS mode (DOO/VOO) + continuous ECG/SpO2 monitoring -> restore settings post-scan!',
    clinicalManagementImplications:
      'Remember that in non-dependent patients, ODO/OVO or inhibited mode prevents competitive pacing on T-waves, whereas dependent patients MUST be asynchronous (DOO/VOO); always disable ICD shocks during MRI.',
    examinationPearl:
      '2017 HRS CIED-MRI Rules: (1) Intact legacy non-MR-conditional CIEDs (NO abandoned/fractured/epicardial leads) CAN safely have 1.5 T MRI under protocol (Class IIa)! (2) Pacemaker-DEPENDENT -> Program ASYNCHRONOUS (DOO/VOO)! (3) Non-dependent -> ODO/OVO! (4) ICDs -> Disable tachy therapies! (5) NEVER bring a magnet into the MRI suite!',
    commonExaminationTrap:
      'Refusing a clinically essential 1.5 T MRI solely because a pacemaker is legacy non-MR-conditional, or programming ODO (pacing off) in a pacemaker-dependent patient.',
    guidelineIds: [
      { id: 'hrs-2017-cied-mri-consensus', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0570',
    batchId: 'phase-7a-batch-12',
    title: 'Pacemaker-mediated tachycardia (PMT): endless-loop mechanism and acute magnet/PVARP termination',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Pacemaker troubleshooting and device arrhythmias',
    learningObjective: 'Recognize pacemaker-mediated (endless-loop) tachycardia (regular atrial-sensed, ventricular-paced rhythm at the upper tracking rate triggered by a PVC with retrograde VA conduction) and terminate/prevent it acutely with magnet application and chronically by extending PVARP.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '75-year-old woman with a dual-chamber (DDD) pacemaker presenting with sudden regular palpitations at 130 bpm.',
    medicalHistory: 'DDD pacemaker implanted for sinus node dysfunction; upper tracking rate programmed to 130 bpm.',
    clinicalExamination: 'BP 116/72 mmHg, HR 130 bpm regular, mild dyspnoea.',
    clinicalVignette:
      'A 75-year-old woman with a dual-chamber (DDD) pacemaker programmed to an upper tracking rate of 130 bpm develops sudden regular palpitations immediately following a premature ventricular contraction (PVC). Her 12-lead ECG reveals a regular, 100% ventricular-paced wide-complex rhythm at exactly 130 bpm, with each paced QRS preceded by a sensed retrograde P wave (no atrial pacing spikes). Placing a clinical magnet over the generator immediately converts the rhythm to DOO pacing at 85 bpm and terminates the tachycardia upon magnet removal. What is the mechanism and definitive programming fix?',
    investigations: [
      { label: 'ECG & Magnet Response', value: 'Regular V-paced rhythm at exact UTR (130 bpm) initiated by PVC; terminated immediately by magnet', abnormal: true },
    ],
    options: [
      'Pacemaker-mediated (endless-loop) tachycardia (PMT): a PVC conducts retrogradely via the AV node to the atrium after PVARP ends, is sensed by the atrial lead, and triggers a paced ventricular beat that again conducts retrogradely—definitively prevented by PROLONGING the post-ventricular atrial refractory period (PVARP) and enabling PMT intervention algorithms',
      'Atrial lead dislodgement into the right ventricle; definitively treated by lowering the upper tracking rate to 60 bpm',
      'Pacemaker runaway syndrome requiring emergency generator explantation tonight',
      'Atrial fibrillation with rapid ventricular tracking; definitively prevented by SHORTENING PVARP to 100 ms',
      'Ventricular lead fracture causing oversensing of pectoral myopotentials',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Pacemaker-mediated tachycardia (PMT, "endless-loop tachycardia") is a macro-re-entrant circuit in DDD/VDD pacemakers where the native AV node/His–Purkinje system forms the RETROGRADE limb and the pacemaker forms the ANTEGRADE limb! Typically initiated by a PVC (or loss of atrial capture), retrograde VA conduction activates the atrium AFTER the post-ventricular atrial refractory period (PVARP) expires; the atrial lead senses this retrograde P wave and triggers ventricular pacing at the upper tracking rate (130 bpm), perpetuating the loop! Applying a clinical magnet suspends atrial sensing (DOO mode), breaking the circuit immediately; definitive programming prevention is PROLONGING PVARP (typically >VA conduction time + 50 ms, e.g., extending PVARP post-PVC) and enabling automated PMT termination algorithms.',
    incorrectOptionExplanations: {
      '1': 'Lowering UTR does not eliminate the underlying retrograde atrial sensing loop; prolonging PVARP hides the retrograde P wave in the atrial refractory window.',
      '2': 'Runaway pacemaker (rare historic battery failure) fires erratically above programmed UTR and does not terminate cleanly with magnet-induced DOO conversion.',
      '3': 'SHORTENING PVARP exposes MORE retrograde P waves to sensing and WORSENS PMT (also AF triggers mode switching to DDI/VDI, not PVC-initiated endless-loop PMT).',
      '4': 'Lead fracture causes high impedance and failure to capture or oversensing/inhibition (pauses), not regular pacing at the upper tracking rate.',
    },
    pathophysiology:
      'Retrograde ventriculoatrial conduction occurring outside PVARP tricks the DDD pacemaker into interpreting the retrograde P wave as normal sinus activity, sustaining endless ventricular tracking at the upper tracking rate.',
    clinicalReasoning:
      'DDD pacemaker + PVC-triggered regular V-paced tachycardia at exact UTR (130 bpm) + magnet breaks it immediately -> Pacemaker-Mediated Tachycardia (PMT) -> Definitive fix = PROLONG PVARP (+ post-PVC PVARP extension)!',
    clinicalManagementImplications:
      'Verify atrial capture margins (loss of atrial capture can also initiate PMT) and confirm PVARP extension does not excessively restrict the 2:1 block point during exercise.',
    examinationPearl:
      'Pacemaker-Mediated Tachycardia (PMT): DDD pacemaker + PVC -> Retrograde P wave sensed OUTSIDE PVARP -> V-paced tachycardia at exact Upper Tracking Rate! Acute break = Magnet (DOO suspends sensing)! Chronic fix = PROLONG PVARP (and turn on post-PVC PVARP extension)!',
    commonExaminationTrap:
      'Choosing to SHORTEN PVARP instead of PROLONGING PVARP to prevent pacemaker-mediated tachycardia.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-hrs-2018-bradycardia', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0571',
    batchId: 'phase-7a-batch-12',
    title: 'Severe mitral stenosis: Wilkins score, percutaneous mitral commissurotomy (PMC), and strict DOAC contraindication (INVICTUS)',
    category: 'Valvular heart disease',
    subcategory: 'Rheumatic mitral stenosis intervention and anticoagulation',
    learningObjective: 'Manage symptomatic severe rheumatic mitral stenosis (MVA ≤1.5 cm²) with favourable valve morphology (Wilkins score ≤8, no LA thrombus, ≤mild MR) via percutaneous mitral commissurotomy (PMC, Class I), and strictly prescribe VKA (warfarin)—NOT DOACs—for concurrent atrial fibrillation (INVICTUS trial).',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '46-year-old woman with rheumatic mitral stenosis and newly diagnosed atrial fibrillation.',
    medicalHistory: 'Progressive NYHA class III dyspnoea; no prior valve surgery.',
    clinicalExamination: 'BP 116/72 mmHg, HR 96 bpm irregularly irregular, loud S1, opening snap, mid-diastolic rumbling murmur at the apex.',
    clinicalVignette:
      'A 46-year-old woman with rheumatic mitral stenosis (NYHA class III) develops atrial fibrillation. Echocardiography (TTE and TOE) demonstrates a planimetered mitral valve area of 1.1 cm² (mean gradient 12 mmHg at HR 72 bpm), pliable non-calcified leaflets with minimal subvalvular thickening (Wilkins score 6), trivial mitral regurgitation, and NO left atrial appendage thrombus. Under the ESC/EACTS and ACC/AHA VHD guidelines (and the INVICTUS trial), what is the optimal combined procedural and anticoagulation strategy?',
    investigations: [
      { label: 'TTE & TOE', value: 'MVA 1.1 cm² (≤1.5 cm²), mean gradient 12 mmHg, Wilkins score 6, trivial MR, NO LAA thrombus', abnormal: true },
    ],
    options: [
      'Direct oral anticoagulant (rivaroxaban 20 mg daily) plus surgical mechanical mitral valve replacement as first-line over PMC',
      'Percutaneous mitral commissurotomy (PMC / balloon mitral valvuloplasty — Class I for symptomatic severe MS with favourable Wilkins score ≤8, no LA thrombus, and no >mild MR) PLUS vitamin K antagonist (warfarin, target INR 2.0–3.0) for her atrial fibrillation, because DOACs are inferior/contraindicated in rheumatic AF with moderate-to-severe mitral stenosis (INVICTUS trial)',
      'Transcatheter edge-to-edge mitral repair (M-TEER) plus apixaban 5 mg twice daily',
      'Aspirin 75 mg daily plus lifelong beta-blocker without valve intervention until MVA falls below 0.6 cm²',
      'Immediate open surgical repair with a bioprosthesis and no anticoagulation needed',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'For symptomatic severe rheumatic mitral stenosis (MVA ≤1.5 cm²) with favourable valve anatomy (Wilkins score ≤8, pliable non-calcified commissures), NO left atrial thrombus on TOE, and NO more than mild mitral regurgitation, percutaneous mitral commissurotomy (PMC / Inoue balloon valvuloplasty) is the Class I, Level B treatment of choice! For atrial fibrillation in moderate-to-severe rheumatic mitral stenosis, VITAMIN K ANTAGONIST (warfarin, INR 2.0–3.0) is mandatory (Class I): the landmark INVICTUS trial (4,531 patients with rheumatic AF) proved VKA significantly outperformed rivaroxaban for reducing the composite of stroke, systemic embolism, MI, or vascular/unknown death AND lowered all-cause mortality!',
    incorrectOptionExplanations: {
      '0': 'Rivaroxaban was significantly INFERIOR to VKA in rheumatic AF (INVICTUS trial), and PMC is Class I preferred over open surgery when Wilkins score is favourable (≤8).',
      '2': 'M-TEER (MitraClip) narrows the mitral orifice further and treats mitral REGURGITATION, NEVER mitral stenosis!',
      '3': 'Symptomatic MS with MVA 1.1 cm² (≤1.5 cm²) already meets Class I indication for PMC, and aspirin does not prevent cardioembolic stroke in rheumatic AF.',
      '4': 'Rheumatic MS with AF mandates therapeutic VKA anticoagulation, and PMC avoids sternotomy/prosthetic valve risks when Wilkins score is 6.',
    },
    pathophysiology:
      'Rheumatic commissural fusion creates fixed inflow obstruction that splits cleanly along fused commissures during balloon inflation when leaflets remain mobile without heavy calcification; LA blood stasis in rheumatic MS + AF requires VKA anticoagulation.',
    clinicalReasoning:
      'Symptomatic severe rheumatic MS (MVA 1.1 ≤1.5 cm²) + Wilkins 6 (≤8) + trivial MR + no LA thrombus + AF -> Class I PMC + Warfarin (VKA, NOT DOAC — INVICTUS trial)!',
    clinicalManagementImplications:
      'Control heart rate with beta-blockers/digoxin to lengthen diastolic filling time, perform TOE immediately prior to PMC to exclude LAA thrombus, and maintain therapeutic INR 2.0–3.0 on VKA.',
    examinationPearl:
      'Rheumatic Mitral Stenosis High-Yield: Symptomatic MVA ≤1.5 cm² + Wilkins ≤8 + ≤Mild MR + No LA Thrombus = Class I PMC! AF + Moderate/Severe MS = WARFARIN (VKA) ONLY (INVICTUS proved VKA beats DOACs for stroke AND mortality)!',
    commonExaminationTrap:
      'Prescribing a DOAC (apixaban/rivaroxaban) in moderate-to-severe rheumatic mitral stenosis with AF, or choosing surgery over PMC when Wilkins score is ≤8.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0572',
    batchId: 'phase-7a-batch-12',
    title: 'Severe secondary mitral regurgitation in HFrEF: COAPT / RESHAPE-HF2 criteria for M-TEER vs MITRA-FR',
    category: 'Valvular heart disease',
    subcategory: 'Secondary (functional) mitral regurgitation and M-TEER selection',
    learningObjective: 'Apply COAPT / RESHAPE-HF2 and 2025 ESC/EACTS VHD selection criteria for transcatheter mitral edge-to-edge repair (M-TEER) in symptomatic severe secondary MR refractory to maximally tolerated GDMT and CRT (disproportionate MR with LVEF 20–50%, LVESD ≤70 mm, no severe RV failure/PH).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '69-year-old man with ischaemic HFrEF (LVEF 34%) and persistent NYHA class III dyspnoea despite 6 months of optimal quadruple GDMT and CRT-D.',
    medicalHistory: 'Previous inferior-lateral MI; taking target-dose sacubitril/valsartan, carvedilol, eplerenone, empagliflozin, and furosemide; CRT pacing >98%; no coronary lesions needing revascularisation.',
    clinicalExamination: 'BP 112/68 mmHg, HR 66 bpm, loud holosystolic apical murmur, recent HF hospitalization 2 months ago.',
    clinicalVignette:
      'A 69-year-old man with ischaemic HFrEF remains NYHA class III with a recent heart failure hospitalization despite 6 months of maximally tolerated quadruple GDMT and effective CRT-D pacing (>98%). Transthoracic and transoesophageal echocardiography demonstrate severe ventricular secondary mitral regurgitation (EROA 0.42 cm², regurgitant volume 64 mL) with LVEF 34%, LVESD 56 mm (≤70 mm), LVEDD 63 mm, preserved RV function, PASP 48 mmHg (<70 mmHg), and suitable central A2–P2 leaflet coaptation anatomy. Under the 2025 ESC/EACTS VHD guidelines (COAPT and RESHAPE-HF2), what is the optimal next intervention?',
    investigations: [
      { label: 'Echo Profile (COAPT Criteria)', value: 'Severe secondary MR (EROA 0.42 cm², RVol 64 mL), LVEF 34%, LVESD 56 mm (≤70 mm), PASP 48 mmHg, suitable A2–P2 anatomy', abnormal: true },
    ],
    options: [
      'Transcatheter mitral edge-to-edge repair (M-TEER) — upgraded to Class I (ESC 2025 / AHA-ACC Class IIa) for symptomatic severe ventricular secondary MR meeting COAPT criteria after maximally tolerated GDMT/CRT, proven to reduce HF hospitalizations and all-cause mortality',
      'Isolated open surgical mitral valve replacement as first-line over M-TEER in non-CABG HFrEF',
      'Defer all valve intervention because MITRA-FR proved M-TEER never improves survival in secondary MR',
      'Implant a percutaneous transcatheter aortic valve into the mitral annulus',
      'Discontinue sacubitril/valsartan and beta-blocker to reduce LV afterload',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In patients with symptomatic severe ventricular secondary mitral regurgitation who remain symptomatic despite maximally tolerated quadruple GDMT (and CRT/revascularisation where indicated), fulfilling COAPT-like eligibility criteria—LVEF 20–50%, LVESD ≤70 mm (not end-stage extreme LV dilatation as in MITRA-FR), severe MR (EROA ≥0.30–0.40 cm²), PASP <70 mmHg, no severe RV dysfunction/TR, and suitable leaflet anatomy—M-TEER dramatically reduced HF hospitalizations (47% RRR) AND 2-year/5-year all-cause mortality in COAPT, corroborated by RESHAPE-HF2 (which also showed HF hospitalization/CV death reduction in moderate-to-severe functional MR). Accordingly, the 2025 ESC/EACTS VHD guidelines assign M-TEER a strong Class I recommendation in COAPT-eligible symptomatic HFrEF patients!',
    incorrectOptionExplanations: {
      '1': 'Isolated mitral valve surgery without concomitant CABG carries high perioperative risk and has never demonstrated survival benefit over GDMT in HFrEF secondary MR.',
      '2': 'MITRA-FR enrolled patients with much larger severely dilated LVs (disproportionately worse cardiomyopathy, smaller MR EROA ~0.31 cm²) and suboptimal GDMT titration, explaining why COAPT/RESHAPE-HF2 succeeded where MITRA-FR was neutral.',
      '3': 'Transcatheter mitral valve replacement is investigational/reserved for specific MAC/valve-in-valve cases, not standard A2–P2 secondary MR.',
      '4': 'Maximally tolerated quadruple GDMT MUST be continued before and after M-TEER.',
    },
    pathophysiology:
      'When severe secondary MR is disproportionate to modest LV dilatation (LVESD ≤70 mm), unloading the regurgitant volume via leaflet approximation (M-TEER) reduces LA pressure, pulmonary congestion, and forward stroke volume steal.',
    clinicalReasoning:
      'Symptomatic severe secondary MR (EROA 0.42) refractory to target GDMT + CRT + LVEF 34% (20–50%) + LVESD 56 mm (≤70 mm) + PASP 48 (<70 mmHg) -> exact COAPT profile -> M-TEER (2025 ESC Class I / ACC-AHA Class IIa)!',
    clinicalManagementImplications:
      'Always optimize quadruple GDMT and CRT FIRST before judging secondary MR refractory (up to 30–40% of severe secondary MR improves to ≤moderate on ARNI/SGLT2i/CRT alone!).',
    examinationPearl:
      'Secondary MR M-TEER (COAPT / RESHAPE-HF2) Checklist: (1) Maximally tolerated Quadruple GDMT + CRT FIRST! (2) LVEF 20–50%; (3) LVESD ≤70 mm (not extreme end-stage dilatation like MITRA-FR); (4) PASP <70 mmHg & preserved RV; (5) Suitable leaflet anatomy -> M-TEER reduces HF hospitalization AND mortality!',
    commonExaminationTrap:
      'Referring directly for M-TEER before optimizing quadruple GDMT and CRT, or citing MITRA-FR to deny M-TEER to a textbook COAPT-eligible patient.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0573',
    batchId: 'phase-7a-batch-12',
    title: 'Asymptomatic severe aortic stenosis: EARLY TAVR trial, age-based TAVI vs SAVR threshold (70–75 years), and risk markers',
    category: 'Valvular heart disease',
    subcategory: 'Asymptomatic severe aortic stenosis and TAVI versus SAVR selection',
    learningObjective: 'Apply ESC/EACTS (age ≥70–75 y favouring TAVI, <70–75 y favouring SAVR) and ACC/AHA (age <65 SAVR, 65–80 shared, >80 TAVI) frameworks plus triggers for early intervention in asymptomatic severe AS (LVEF <50%/55%, positive exercise test, Vmax >5.0 m/s, rapid progression ≥0.3 m/s/yr, BNP >3× normal, and EARLY TAVR evidence).',
    difficulty: 'Advanced',
    questionType: 'ESC versus ACC/AHA recommendation comparison',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '77-year-old active woman with asymptomatic severe calcific tricuspid aortic stenosis and favourable transfemoral anatomy.',
    medicalHistory: 'No coronary artery disease on pre-work-up CT; low surgical risk (STS 2.1%); no other cardiac surgery needed.',
    clinicalExamination: 'BP 132/76 mmHg, HR 68 bpm, loud harsh ejection systolic murmur with soft A2.',
    clinicalVignette:
      'A 77-year-old active woman with severe calcific tricuspid aortic stenosis (AVA 0.72 cm², mean gradient 54 mmHg, Vmax 4.8 m/s, LVEF 62%) reports no spontaneous symptoms, so she undergoes a supervised treadmill exercise test. At 4 minutes, she develops exertional presyncope and a 22 mmHg drop in systolic blood pressure. Pre-procedural CT confirms ideal transfemoral access and tricuspid anatomy with no significant coronary artery disease (STS score 2.1%). Under the 2025 ESC/EACTS VHD guidelines, what is the most appropriate intervention and modality?',
    investigations: [
      { label: 'Echo & Exercise Test', value: 'AVA 0.72 cm², MG 54 mmHg, Vmax 4.8 m/s, LVEF 62%; exercise test positive (presyncope + 22 mmHg SBP fall)', abnormal: true },
    ],
    options: [
      'Continue watchful waiting with 6-month echocardiography because she had no symptoms during daily life',
      'Perform surgical aortic valve replacement (SAVR) strictly because her STS score is <4%',
      'Initiate amlodipine 10 mg daily and repeat the exercise test in 12 months',
      'Proceed with transfemoral TAVI (Class I intervention for unmasking of symptoms/sustained BP drop >20 mmHg on exercise testing, with TAVI preferred over SAVR by ESC/EACTS in patients aged ≥70–75 years with suitable transfemoral tricuspid anatomy regardless of low surgical risk)',
      'Perform balloon aortic valvuloplasty as definitive lifelong therapy',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Supervised exercise testing in "asymptomatic" severe AS (strictly contraindicated in ALREADY symptomatic AS!) unmasks occult symptoms in ~30–40% of patients; developing exertional symptoms (Class I) or a sustained systolic BP drop >20 mmHg (Class IIa) mandates prompt aortic valve replacement! Regarding TAVI versus SAVR selection, under ESC/EACTS VHD guidelines (2021 ≥75 y -> 2025 ≥70 y for tricuspid AS with suitable transfemoral access, supported by PARTNER 3, Evolut Low Risk, NOTION, DEDICATE, and EARLY TAVR), transfemoral TAVI is Class I, Level A recommended for a 77-year-old with suitable transfemoral tricuspid anatomy irrespective of low surgical risk (STS 2.1%)! (ACC/AHA uses <65 y SAVR, 65–80 y shared TAVI/SAVR, >80 y TAVI).',
    incorrectOptionExplanations: {
      '0': 'Exertional presyncope and a >20 mmHg BP drop on exercise testing unmask symptomatic severe AS with high risk of sudden death and HF—watchful waiting is unsafe.',
      '1': 'Low surgical risk alone no longer mandates SAVR in patients ≥70–75 years; TAVI is Class I preferred in ESC/EACTS for older patients with favourable transfemoral tricuspid anatomy.',
      '2': 'Vasodilators do not relieve fixed severe AS, and repeating an already positive exercise test is dangerous.',
      '4': 'Balloon aortic valvuloplasty has >80% restenosis within 6–12 months and is only a palliative or temporary bridge procedure.',
    },
    pathophysiology:
      'Fixed severe aortic orifice obstruction prevents cardiac output augmentation during exercise-induced peripheral skeletal muscle vasodilation, causing exertional hypotension and cerebral hypoperfusion (presyncope).',
    clinicalReasoning:
      '77F + severe tricuspid AS + positive exercise test (presyncope + 22 mmHg SBP fall) + suitable transfemoral access -> Class I AVR -> Age ≥70–75 y favours Transfemoral TAVI (Class I, Level A in ESC/EACTS)!',
    clinicalManagementImplications:
      'Remember that in genuinely asymptomatic severe AS with negative exercise test, the EARLY TAVR trial (2024) also showed early TAVI substantially lowered the composite of death, stroke, or unplanned cardiovascular hospitalization compared with clinical surveillance (predominantly driven by rapid progression to unplanned hospitalization).',
    examinationPearl:
      'TAVI vs SAVR Age Benchmarks: ESC/EACTS = ≥70–75 y -> TAVI (Class I, tricuspid transfemoral); <70–75 y -> SAVR (low risk)! ACC/AHA = <65 y SAVR, 65–80 y shared TAVI/SAVR, >80 y TAVI! Exercise test in AS: ONLY in ASYMPTOMATIC severe AS (strictly contraindicated if symptomatic)!',
    commonExaminationTrap:
      'Choosing SAVR in a 77-year-old solely because STS risk is low (<4%), or performing an exercise test in a patient who already has exertional syncope/angina.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['echo', 'ct'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0574',
    batchId: 'phase-7a-batch-12',
    title: 'Continuity equation aortic valve area calculation and LVOT diameter squaring error amplification',
    category: 'Echocardiography principles',
    subcategory: 'Aortic stenosis quantification via the continuity equation',
    learningObjective: 'Calculate aortic valve area using the Doppler continuity equation [AVA = (π × (LVOT_d / 2)² × VTI_LVOT) / VTI_AV] and understand why small errors in LVOT diameter are SQUARED, making Dimensionless Index (DVI = VTI_LVOT / VTI_AV <0.25) a critical cross-check.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '73-year-old woman undergoing TTE quantification of calcific aortic stenosis.',
    medicalHistory: 'Exertional breathlessness; normal LVEF 60%.',
    clinicalExamination: 'BP 130/76 mmHg, HR 70 bpm, harsh systolic ejection murmur.',
    clinicalVignette:
      'During transthoracic echocardiography for calcific aortic stenosis, the sonographer measures an LVOT diameter of 2.0 cm (radius 1.0 cm, so LVOT cross-sectional area = π × 1.0² = 3.14 cm²), pulsed-wave Doppler VTI_LVOT = 20 cm, and continuous-wave Doppler VTI_AV = 100 cm across the aortic valve (mean gradient 46 mmHg). What are her continuity-equation aortic valve area (AVA) and Dimensionless Velocity Index (DVI), and which single measurement introduces the largest potential error if mismeasured by 2 mm?',
    investigations: [
      { label: 'Doppler Measurements', value: 'LVOT diameter 2.0 cm (CSA 3.14 cm²), VTI_LVOT 20 cm, VTI_AV 100 cm, mean gradient 46 mmHg', abnormal: true },
    ],
    options: [
      'AVA = 1.57 cm² (mild AS), DVI = 0.50; VTI_AV is the largest squared source of error',
      'AVA = 0.94 cm² (severe AS), DVI = 0.35; heart rate is the largest squared source of error',
      'AVA = 0.63 cm² (severe AS, <1.0 cm²) and DVI = 0.20 (severe AS, <0.25); LVOT diameter is the single greatest source of error because it is SQUARED in the area calculation (a 10% diameter error produces ~20% AVA error)',
      'AVA = 1.25 cm² (moderate AS) and DVI = 0.20; VTI_LVOT is squared in the continuity equation',
      'AVA = 0.31 cm² (critical AS) and DVI = 0.10; aortic valve peak velocity is cubed in the continuity equation',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Applying the continuity equation (conservation of flow: CSA_LVOT × VTI_LVOT = AVA × VTI_AV): CSA_LVOT = 0.785 × (2.0)² = 3.14 cm²; Stroke volume = 3.14 × 20 = 62.8 mL; AVA = 62.8 / 100 = 0.628 ≈ 0.63 cm² (severe AS <1.0 cm²). The Dimensionless Velocity Index (DVI = VTI_LVOT / VTI_AV) = 20 / 100 = 0.20 (severe AS <0.25). Because LVOT diameter is SQUARED (0.785 × D²), even a tiny 2 mm measurement error on a 20 mm LVOT (10%) causes a ~21% error in calculated AVA! That is why DVI (which eliminates LVOT diameter completely) is a mandatory cross-check under the 2017 EACVI/ASE Aortic Stenosis guidelines.',
    incorrectOptionExplanations: {
      '0': '3.14 × 20 / 100 = 0.63 cm², not 1.57 cm², and DVI is 20/100 = 0.20.',
      '1': 'DVI is 20 / 100 = 0.20 (<0.25 severe), not 0.35.',
      '3': 'Neither VTI_LVOT nor VTI_AV is squared; only LVOT diameter is squared.',
      '4': '0.31 cm² divides by 200 instead of 100, and peak velocity is never cubed.',
    },
    pathophysiology:
      'By conservation of mass, volumetric blood flow entering the narrow aortic orifice equals flow exiting the LVOT; velocity increases inversely with cross-sectional area, making the VTI ratio (DVI) a diameter-independent stenosis gauge.',
    clinicalReasoning:
      'CSA = 0.785 × 2² = 3.14 cm² -> AVA = (3.14 × 20) / 100 = 0.63 cm² (<1.0 severe); DVI = 20 / 100 = 0.20 (<0.25 severe); LVOT diameter is SQUARED -> greatest error source!',
    clinicalManagementImplications:
      'Always zoom the parasternal long-axis mid-systolic view to measure LVOT diameter inner-edge to inner-edge at the aortic annulus/hinge points, verify laminar PW Doppler profile without spectral broadening, and cross-check DVI (<0.25 = severe).',
    examinationPearl:
      'Continuity Equation: AVA = (0.785 × LVOT_d² × VTI_LVOT) / VTI_AV! LVOT_d is SQUARED -> #1 source of echo error (2 mm error = ~20% AVA error)! Always cross-check Dimensionless Index: DVI = VTI_LVOT / VTI_AV (<0.25 = Severe AS)!',
    commonExaminationTrap:
      'Underestimating LVOT diameter by 2 mm (e.g., 1.8 vs 2.0 cm), falsely reducing calculated AVA from moderate (~1.1 cm²) into apparent "severe" AS (~0.88 cm²) despite a normal DVI >0.25.',
    guidelineIds: [
      { id: 'ase-eacvi-2017-aortic-stenosis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ase-eacvi-2015-chamber-quantification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0575',
    batchId: 'phase-7a-batch-12',
    title: 'Mitral valve pressure half-time (PHT) pitfalls: aortic regurgitation and low LV compliance shortening PHT',
    category: 'Echocardiography principles',
    subcategory: 'Mitral stenosis Doppler pitfalls (PHT = 220 / MVA)',
    learningObjective: 'Calculate mitral valve area via pressure half-time (MVA = 220 / PHT) and identify conditions that invalidate PHT by artificially SHORTENING it (severe aortic regurgitation, stiff/non-compliant LV, or immediately post-PMC) and thus OVERESTIMATING MVA (underestimating stenosis severity).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '57-year-old woman with combined rheumatic mitral stenosis and severe aortic regurgitation.',
    medicalHistory: 'Progressive dyspnoea; direct 3D planimetry shows severe mitral stenosis (MVA 1.05 cm²), yet Doppler PHT suggests only mild-to-moderate MS.',
    clinicalExamination: 'BP 144/54 mmHg, HR 72 bpm, both an early diastolic decrescendo murmur and an apical mid-diastolic rumble.',
    clinicalVignette:
      'A 57-year-old woman with mixed rheumatic valve disease has direct 3D TOE planimetry confirming severe mitral stenosis with a mitral valve area of 1.05 cm² (mean transmitral gradient 11 mmHg). However, continuous-wave Doppler across the mitral valve measures a pressure half-time (PHT) of only 125 ms, giving a PHT-derived MVA of 220 / 125 = 1.76 cm² (falsely suggesting mild-to-moderate MS). She also has concomitant severe aortic regurgitation. Why did the PHT equation overestimate her mitral valve area?',
    investigations: [
      { label: 'Discordant MS Metrics', value: '3D planimetry MVA 1.05 cm² (severe), mean gradient 11 mmHg, PHT 125 ms -> PHT-MVA 1.76 cm²; severe AR present', abnormal: true },
    ],
    options: [
      'Severe aortic regurgitation prolongs PHT, making the mitral valve look more stenotic than it truly is',
      'The constant in the Hatle PHT equation is 440 rather than 220',
      '3D planimetry is always inaccurate in mitral stenosis and PHT is the sole gold standard in mixed valve disease',
      'Concomitant severe aortic regurgitation rapidly fills the left ventricle from the aorta during diastole, raising LV diastolic pressure rapidly, equilibrating the LA–LV gradient prematurely, SHORTENING the mitral PHT, and therefore OVERESTIMATING the calculated MVA (underestimating MS severity) — making direct 2D/3D planimetry the reference method',
      'Mitral pressure half-time is completely independent of left ventricular compliance and aortic regurgitation',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Mitral pressure half-time (PHT, time for peak transmitral pressure gradient to fall by half; MVA = 220 / PHT) assumes that LV diastolic filling occurs ONLY across the mitral valve into a normally compliant chamber. When CONCOMITANT SIGNIFICANT AORTIC REGURGITATION is present (or when LV compliance is severely reduced, e.g., severe LVH/hypertension/AS, or immediately after PMC before LA/LV compliance stabilizes), rapid diastolic LV pressure rise accelerates LA–LV pressure equilibration, ARTIFICIALLY SHORTENING PHT! Because PHT is in the DENOMINATOR (220 / PHT), a shorter PHT yields a FALSELY LARGE MVA—underestimating true mitral stenosis severity! In these settings, direct 2D/3D planimetry (or PISA/continuity equation without AR/MR) is the gold standard.',
    incorrectOptionExplanations: {
      '0': 'Severe AR SHORTENS (never prolongs) mitral PHT, making MS look LESS severe than it truly is.',
      '1': 'The validated Hatle empirical constant is 220 (MVA = 220 / PHT in ms).',
      '2': 'Direct 2D/3D planimetry at the leaflet tips in mid-diastole is the anatomical reference standard for MS, especially in mixed AR/MS or immediately post-PMC.',
      '4': 'PHT depends heavily on net atrioventricular compliance (Cn) and competing diastolic LV filling from aortic regurgitation.',
    },
    pathophysiology:
      'Regurgitant aortic inflow rapidly raises LV diastolic pressure simultaneously with transmitral inflow, collapsing the LA–LV pressure gradient early and shortening deceleration/pressure half-time.',
    clinicalReasoning:
      'Mixed rheumatic MS (3D planimetry 1.05 cm²) + Severe AR + PHT 125 ms (220/125 = 1.76 cm²) -> AR fills LV rapidly -> accelerates LA-LV equilibration -> SHORTENS PHT -> OVERESTIMATES MVA (underestimates MS) -> trust 3D planimetry!',
    clinicalManagementImplications:
      'Remember that PHT is ALSO unreliable immediately (<48–72 hours) after percutaneous mitral commissurotomy due to acute LA/LV compliance shifts—use direct planimetry instead!',
    examinationPearl:
      'Mitral PHT Pitfall (MVA = 220 / PHT): Severe AR, Stiff LV (LVH/AS), and Immediate Post-PMC all SHORTEN PHT -> OVERESTIMATE MVA (UNDERESTIMATE MS severity)! Conversely, Large ASD (decompresses LA) can PROLONG PHT! Trust 2D/3D Planimetry in mixed disease!',
    commonExaminationTrap:
      'Getting the direction backwards and thinking severe AR makes PHT-derived MVA look smaller rather than larger.',
    guidelineIds: [
      { id: 'eae-ase-2009-valve-stenosis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),
];
