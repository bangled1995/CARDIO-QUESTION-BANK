import { buildExpansionEcgQuestion } from './ecgExpansionHelpers.ts';
import type { CardiologyEcgQuestionRecord } from '../../../src/types/ecg.ts';

/**
 * Phase 7B ECG Masterclass Expansion — Batch 07 (15 questions: ECG-EXP-091 to ECG-EXP-105)
 * Cases covered: ECG_008 (6 questions -> 12/12) & ECG_009 (9 questions)
 * Difficulty balance: 2 Foundation, 8 Advanced, 5 Specialist
 */
export const ECG_EXPANSION_BATCH_07: CardiologyEcgQuestionRecord[] = [
  buildExpansionEcgQuestion({
    id: 'ECG-EXP-091',
    caseKey: 'ECG_008',
    ecgDomain: 'diagnosis',
    title: 'Idiopathic Left Posterior Fascicular VT (Belhassen VT) — RBBB + Left Axis + Verapamil Sensitivity',
    scenarioBody:
      'A 26-year-old man with a structurally normal heart presents with recurrent paroxysmal regular wide-complex tachycardia at 168 bpm (QRS 132 ms — relatively narrow for VT; compare linked PVC/ventricular ectopy case). His 12-lead ECG during tachycardia shows a classic RIGHT bundle branch block (RBBB) pattern in V1, LEFT axis deviation (−65°), and AV dissociation. Intravenous adenosine fails completely, whereas slow IV verapamil terminates the tachycardia promptly into normal sinus rhythm. What specific VT syndrome is this?',
    patientDemographics: '26-year-old male with structurally normal heart and verapamil-sensitive VT',
    medicalHistory: 'Recurrent exercise-related palpitations since age 20; completely normal echocardiogram and CMR.',
    clinicalExamination: 'BP 118/74 mmHg, HR 168 bpm regular, well perfused.',
    investigations: [
      { parameter: 'VT 12-lead morphology', siValue: 'QRS 132 ms, RBBB in V1 + Left Axis Deviation (−65°), AV dissociation', flag: 'High' },
    ],
    options: [
      'Scar-related ischaemic monomorphic VT from an inferior aneurysm',
      'Right ventricular outflow tract (RVOT) VT (LBBB + inferior axis)',
      'Idiopathic left posterior fascicular (verapamil-sensitive / Belhassen) VT — re-entry involving the slow Purkinje network of the left posterior fascicle',
      'Catecholaminergic polymorphic ventricular tachycardia (CPVT)',
      'Brugada syndrome polymorphic VT',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Idiopathic left posterior fascicular VT (Belhassen VT, ~90% of fascicular VTs) occurs in young patients with structurally normal hearts and classically displays: (1) Relatively narrow VT QRS (120–140 ms) because it uses the Purkinje system, (2) RBBB morphology in V1 + LEFT/SUPERIOR axis deviation (exit near the left posterior fascicle), (3) AV dissociation, and (4) Unique sensitivity to IV VERAPAMIL (which blocks slow calcium-dependent Purkinje re-entry!). Catheter ablation is Class I first-line definitive therapy (ESC 2022 VA/SCD).',
    incorrectOptionExplanations: {
      '0': 'Normal echo/CMR in a 26-year-old excludes ischaemic scar VT (where verapamil is lethal!).',
      '1': 'RVOT VT exhibits LBBB morphology (negative V1) and INFERIOR axis (positive II, III, aVF) and is adenosine-sensitive, not verapamil-sensitive.',
      '2': 'Correct: RBBB + LAD + narrowish VT QRS (132 ms) + normal heart + verapamil sensitivity = idiopathic left posterior fascicular (Belhassen) VT.',
      '3': 'CPVT presents with adrenergic polymorphic/bidirectional VT, not sustained monomorphic RBBB+LAD VT.',
      '4': 'Brugada syndrome causes nocturnal polymorphic VT/VF, not monomorphic verapamil-sensitive fascicular VT.',
    },
    pathophysiology:
      'Macro-re-entry between abnormal verapamil-sensitive slow Purkinje fibres and the normal left posterior fascicle activates the LV rapidly from inferior-posterior to superior-anterior (RBBB + LAD).',
    clinicalManagementImplications:
      'Acute termination with IV verapamil ONLY when confirmed structurally normal heart + classic RBBB/LAD fascicular VT (otherwise treat WCT as standard VT); refer for Class I catheter ablation (>90% cure).',
    examinationPearl:
      'Belhassen (Left Posterior Fascicular) VT: Young normal heart + RBBB + Left Axis Deviation + Narrowish VT (120–140 ms) + Verapamil-sensitive -> Class I Catheter Ablation! (The ONLY VT where verapamil works — NEVER give verapamil to structural/scar VT!)',
    commonExaminationTrap:
      'Misdiagnosing fascicular VT as "SVT with RBBB + LAFB aberrancy" because the QRS is only 132 ms and terminates with verapamil — missing the AV dissociation!',
    difficulty: 'Specialist',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2022-va-scd', section: 'Idiopathic left fascicular VT (Belhassen VT)' }],
    structuredOverrides: {
      rhythm: 'Monomorphic VT with RBBB + LAD + AV dissociation + verapamil sensitivity = left posterior fascicular VT.',
      nextManagementStep: 'Refer for Class I catheter ablation of the left posterior fascicular Purkinje network.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-092',
    caseKey: 'ECG_008',
    ecgDomain: 'measurement',
    title: 'LVOT / Aortic Cusp vs RVOT Outflow Tract PVCs — Measuring the V2 Transition Ratio',
    scenarioBody:
      'A 43-year-old man with symptomatic outflow tract PVCs (18% burden, linked PVC case) has LBBB morphology in V1 and tall positive R waves in II, III, and aVF. Comparing his PVC against his normal sinus beat in lead V2: during sinus rhythm, R = 4 mm and S = 12 mm [R/(R+S)_SR = 0.25]; during the PVC, R = 9 mm and S = 9 mm [R/(R+S)_PVC = 0.50], yielding a V2 transition ratio of 0.50 / 0.25 = 2.0 (with precordial R > S transition already by V2–V3). What anatomical origin does a V2 transition ratio >=0.60 strongly predict?',
    patientDemographics: '43-year-old male scheduled for outflow tract PVC ablation',
    medicalHistory: '18% symptomatic monomorphic outflow tract PVCs, normal LVEF 58%.',
    clinicalExamination: 'Normal physical examination.',
    investigations: [
      { parameter: 'V2 Transition Ratio [(R/(R+S))_PVC / (R/(R+S))_SR]', siValue: '2.0 (threshold >=0.60)', flag: 'High' },
    ],
    options: [
      'Right ventricular free wall near the tricuspid annulus',
      'Right ventricular apex',
      'Right ventricular outflow tract (RVOT) free wall exclusively',
      'Left ventricular outflow tract (LVOT) / aortic sinus of Valsalva (left/right coronary cusp), requiring arterial retrograde aortic access and careful coronary ostial distance verification during ablation',
      'Interatrial septum near the fossa ovalis',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Both RVOT and LVOT/aortic cusp PVCs produce LBBB (negative V1) + inferior axis (+II, +III, +aVF). Because the LVOT / aortic root sits POSTERIOR and slightly leftward relative to the anterior RVOT, LVOT PVCs direct depolarisation MORE ANTERIORLY toward V1–V2, causing an EARLY precordial transition (<=V3) and a V2 transition ratio >=0.60 (sensitivity ~95%, specificity ~100% for LVOT/aortic cusp origin!).',
    incorrectOptionExplanations: {
      '0': 'RV tricuspid annular PVCs have late precordial transition (>=V4–V5) and often horizontal/leftward axis.',
      '1': 'RV apical PVCs have a deeply negative superior axis in II, III, aVF and negative V1–V6 concordance.',
      '2': 'RVOT PVCs sit anteriorly and transition LATE (at V4 or later, V2 transition ratio <0.60).',
      '3': 'Correct: early transition (<=V3) and V2 transition ratio >=0.60 strongly localise to the LVOT / aortic cusps.',
      '4': 'Atrial septal foci cause narrow supraventricular PACs, not wide ventricular PVCs.',
    },
    pathophysiology:
      'The posterior anatomical position of the aortic sinuses of Valsalva (LCC/RCC) relative to the anterior RVOT projects larger early anterior R waves into leads V1 and V2.',
    clinicalManagementImplications:
      'Pre-procedural ECG localisation prepares the EP team for retrograde arterial aortic access, systemic heparinisation, intracardiac echo/coronary angiography to ensure >=5 mm safe margin from the left main / RCA ostia before RF delivery.',
    examinationPearl:
      'Outflow Tract PVC Transition Rule: Transition >=V4 (V2 transition ratio <0.6) = RVOT (venous access); Transition <=V2–V3 (V2 transition ratio >=0.6) = LVOT / Aortic Cusp (retrograde aortic access + check coronary ostia!).',
    commonExaminationTrap:
      'Assuming ALL LBBB + inferior-axis PVCs arise from the RVOT and failing to anticipate LVOT/aortic cusp mapping when lead V2 already shows a tall R wave.',
    difficulty: 'Specialist',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2022-va-scd', section: 'Catheter ablation of RVOT vs LVOT/aortic cusp PVCs' }],
    structuredOverrides: {
      rWaveProgression: 'Early PVC precordial transition (V2 transition ratio 2.0 >= 0.60) localises to LVOT/aortic cusp.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-093',
    caseKey: 'ECG_008',
    ecgDomain: 'diagnosis',
    title: 'Accelerated Idioventricular Rhythm (AIVR) After Primary PCI — Benign Reperfusion Marker',
    scenarioBody:
      'A 58-year-old man undergoes successful primary PCI of a totally occluded proximal RCA for inferior STEMI with restoration of TIMI 3 flow and prompt pain resolution. Ten minutes later on CCU telemetry, his rhythm smoothly shifts into a regular WIDE-complex rhythm at 82 bpm (QRS 144 ms, AV dissociation, fusion beats at onset and offset; compare linked PVC recording) lasting 90 seconds before sinus rhythm at 78 bpm resumes. His blood pressure remains 122/74 mmHg and he is completely comfortable. What is the diagnosis and correct action?',
    patientDemographics: '58-year-old male 10 min post-successful RCA primary PCI with 82 bpm wide rhythm',
    medicalHistory: 'Inferior STEMI treated with primary PCI (TIMI 3 flow achieved).',
    clinicalExamination: 'BP 122/74 mmHg, HR 82 bpm regular, pain-free, warm and well-perfused.',
    investigations: [
      { parameter: 'Telemetry rhythm', siValue: 'Regular wide QRS (144 ms) at 82 bpm with fusion beats and AV dissociation', flag: 'Normal' },
    ],
    options: [
      'Immediate unsynchronised 200 J defibrillation',
      'Intravenous lidocaine bolus followed by continuous amiodarone infusion for 48 hours',
      'Emergency return to the catheterisation lab for acute stent thrombosis',
      'Accelerated idioventricular rhythm (AIVR — rate 50–110 bpm, classic benign self-limiting reperfusion arrhythmia); observe without antiarrhythmic therapy or electrical shock',
      'Immediate insertion of a transvenous pacemaker',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Accelerated idioventricular rhythm (AIVR, sometimes called "slow VT") is a benign, self-limiting automatic ventricular rhythm at 50–110 bpm (faster than intrinsic ventricular escape 20–40 bpm, slower than VT >100–120 bpm) that emerges smoothly via fusion beats whenever ventricular automaticity transiently exceeds the sinus rate — classically as a hallmark of successful coronary REPERFUSION post-PCI/thrombolysis! Suppressing AIVR with lidocaine or amiodarone is unnecessary and potentially harmful (can precipitate asystole if sinus node is suppressed).',
    incorrectOptionExplanations: {
      '0': 'Defibrillation is strictly contraindicated in stable AIVR (82 bpm, BP 122/74 mmHg).',
      '1': 'Antiarrhythmic suppression of benign AIVR is NOT indicated and risks abolishing a backup ventricular pacemaker.',
      '2': 'AIVR is a marker of REPERFUSION (open artery), not stent thrombosis (which presents with recurrent chest pain and re-elevation of ST segments).',
      '3': 'Correct: benign self-limiting reperfusion AIVR (50–110 bpm) — reassure and observe only.',
      '4': 'Pacing is never needed for stable AIVR (if rare loss of AV synchrony causes hypotension, simple atropine speeds the sinus node above 82 bpm to recapture rhythm!).',
    },
    pathophysiology:
      'Washout of ischaemic metabolites and reperfusion-induced Ca2+ oscillations transiently enhance abnormal automaticity in subendocardial Purkinje fibres to 60–100 bpm, temporarily outpacing the SA node.',
    clinicalManagementImplications:
      'Reassure CCU staff, verify haemodynamic stability and ST resolution, and AVOID lidocaine/amiodarone/cardioversion (if rare hypotension from loss of atrial kick occurs, gentle atropine restores faster sinus override).',
    examinationPearl:
      'Post-PCI STEMI + Regular Wide QRS at 50–110 bpm + Fusion beats + Stable BP = Accelerated Idioventricular Rhythm (AIVR = Benign Reperfusion Arrhythmia -> DO NOT shock or give lidocaine/amiodarone!)',
    commonExaminationTrap:
      'Treating post-PCI AIVR at 82 bpm with IV amiodarone or synchronised cardioversion as if it were sustained VT.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Reperfusion arrhythmias (AIVR) after primary PCI' },
      { id: 'esc-2022-va-scd', section: 'Accelerated idioventricular rhythm post-MI' },
    ],
    structuredOverrides: {
      rhythm: 'Regular wide-complex rhythm at 82 bpm with fusion beats post-PCI = benign reperfusion AIVR.',
      nextManagementStep: 'Observe without antiarrhythmics or cardioversion.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-094',
    caseKey: 'ECG_008',
    ecgDomain: 'management',
    title: 'ESC 2022 First-Line Therapy for Symptomatic Idiopathic RVOT vs Non-RVOT PVCs',
    scenarioBody:
      'A 41-year-old woman with a structurally normal heart (normal echo and CMR, LVEF 62%) has highly symptomatic monomorphic RVOT PVCs (14% burden, linked PVC case) causing disabling thumping sensations despite lifestyle modification (caffeine/alcohol reduction). According to the 2022 ESC VA/SCD Guidelines, how do catheter ablation and beta-blockers/flecainide compare as first-line therapy specifically for symptomatic idiopathic RVOT or fascicular PVCs?',
    patientDemographics: '41-year-old female with 14% symptomatic idiopathic RVOT PVCs',
    medicalHistory: 'Disabling palpitations, normal LVEF 62%, normal CMR without LGE.',
    clinicalExamination: 'BP 118/72 mmHg, frequent ectopic beats.',
    investigations: [
      { parameter: '24-hour PVC burden', siValue: '14% monomorphic RVOT', flag: 'High' },
      { parameter: 'Cardiac MRI', siValue: 'Structurally normal, 0% LGE', flag: 'Normal' },
    ],
    options: [
      'Oral amiodarone is Class I first-line therapy for idiopathic RVOT PVCs in young women',
      'Catheter ablation is strictly Class III until 5 years of failed amiodarone therapy',
      'Implantable cardioverter-defibrillator (ICD) is Class I indicated whenever PVC burden exceeds 10%',
      'Both catheter ablation (Class I, preferred over drugs specifically for RVOT/fascicular origin due to >85–90% cure rate) AND beta-blockers/non-DHP CCBs or flecainide (when heart is structurally normal) are evidence-based options; for symptomatic idiopathic RVOT/fascicular PVCs, ESC 2022 recommends catheter ablation as Class I first-line therapy',
      'Oral digoxin is Class I first-line therapy for idiopathic RVOT ectopy',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'A notable upgrade in the 2022 ESC VA/SCD Guidelines is assigning **Class I** first-line recommendation to catheter ablation specifically for symptomatic idiopathic **RVOT or left fascicular** PVCs/VT (because of very high efficacy >85–90% and low procedural risk), whereas for symptomatic idiopathic PVCs from OTHER (non-RVOT/non-fascicular, e.g. papillary muscle/epicardial) sites, beta-blockers, non-DHP CCBs, or flecainide are Class I first-line and ablation is Class IIa. Amiodarone is explicitly NOT recommended (Class III) as first-line for benign idiopathic PVCs!',
    incorrectOptionExplanations: {
      '0': 'Amiodarone is Class III (NOT recommended) as first-line therapy for benign idiopathic PVCs due to severe systemic toxicity.',
      '1': 'Catheter ablation is Class I first-line for RVOT/fascicular PVCs in ESC 2022.',
      '2': 'Idiopathic RVOT PVCs in a structurally normal heart have a benign prognosis and NEVER warrant an ICD.',
      '3': 'Correct: ESC 2022 gives Class I first-line to catheter ablation for symptomatic idiopathic RVOT/fascicular PVCs (with beta-blockers/CCBs/flecainide as safe medical alternatives in a normal heart).',
      '4': 'Digoxin is ineffective and potentially proarrhythmic for ventricular ectopy.',
    },
    pathophysiology:
      'Focal RVOT cAMP-mediated triggered activity sits in an anatomically accessible endocardial site, enabling permanent cure with minimal radiofrequency energy.',
    clinicalManagementImplications:
      'Offer shared decision-making between Class I curative catheter ablation vs beta-blocker/flecainide (confirmed normal CMR/no CAD), and strictly avoid amiodarone.',
    examinationPearl:
      'ESC 2022 Idiopathic PVC/VT First-Line Rule: RVOT or Left Fascicular = Catheter Ablation is Class I FIRST-LINE! Other sites (papillary muscle/summit) = Beta-blocker/CCB/Flecainide Class I first-line (ablation IIa)! Amiodarone = Class III!',
    commonExaminationTrap:
      'Prescribing amiodarone for benign idiopathic PVCs in a 41-year-old with a structurally normal heart.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2022-va-scd', section: 'First-line catheter ablation for idiopathic RVOT/fascicular PVCs' }],
    structuredOverrides: {
      nextManagementStep: 'Offer Class I catheter ablation (or beta-blocker/flecainide in normal heart); avoid amiodarone.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-095',
    caseKey: 'ECG_008',
    ecgDomain: 'diagnosis',
    title: 'Short-Coupled Idiopathic Ventricular Fibrillation (Purkinje-Triggered R-on-T PVCs) — Quinidine Therapy',
    scenarioBody:
      'A 36-year-old man survives an out-of-hospital ventricular fibrillation arrest. Coronary angiography, echocardiography, cardiac MRI, ajmaline challenge, and exercise stress testing are ALL completely normal (normal QTc 402 ms). In the ICU, he develops recurrent electrical storm (VF episodes) triggered repeatedly by monomorphic PVCs (compare linked PVC recording) landing right on the peak of the T wave with an ultra-short coupling interval of 265 ms (R-on-T). According to the 2022 ESC VA/SCD Guidelines, what unique drug and intervention are specifically effective for short-coupled idiopathic VF?',
    patientDemographics: '36-year-old male survivor of idiopathic VF storm triggered by 265 ms R-on-T PVCs',
    medicalHistory: 'Aborted VF arrest; normal coronaries, echo, CMR, QTc, ajmaline, and exercise test.',
    clinicalExamination: 'Post-resuscitation ICU care, recurrent VF triggered by identical 265 ms R-on-T PVCs.',
    investigations: [
      { parameter: 'Triggering PVC coupling interval', siValue: '265 ms (ultra-short <300 ms, R-on-T)', flag: 'Critical' },
    ],
    options: [
      'Oral digoxin and permanent dual-chamber pacing at 50 bpm',
      'Oral flecainide monotherapy without an ICD',
      'Intravenous verapamil acutely (and oral QUINIDINE for chronic suppression of Ito/Purkinje triggers), paired with secondary-prevention ICD and catheter ablation of the monomorphic Purkinje triggering PVC',
      'Subcutaneous epinephrine infusion',
      'High-dose oral sotalol alone without ICD implantation',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Short-coupled idiopathic VF (SCVF, coupling interval <300–350 ms, typically triggered by distal Purkinje fibres landing on the T-wave vulnerable period) is notoriously refractory to standard beta-blockers and amiodarone. Per the 2022 ESC VA/SCD Guidelines, secondary-prevention ICD is Class I; oral QUINIDINE (blocking transient outward K+ current Ito, Class IIa) and acute IV verapamil/isoprenaline (for storm) uniquely suppress SCVF, AND catheter ablation targeting the monomorphic Purkinje triggering PVC is Class IIa/I in recurrent storm!',
    incorrectOptionExplanations: {
      '0': 'Slow pacing (50 bpm) worsens pause-dependent ectopy and digoxin has no role.',
      '1': 'Aborted idiopathic VF mandates secondary-prevention ICD (Class I); flecainide is ineffective for SCVF.',
      '2': 'Correct: quinidine (Ito blockade) + acute IV verapamil + secondary-prevention ICD + Purkinje-trigger PVC ablation are the ESC 2022 cornerstones of short-coupled idiopathic VF.',
      '3': 'Epinephrine worsens adrenergic VF storm.',
      '4': 'Sotalol prolongs QT and cannot replace a Class I secondary-prevention ICD.',
    },
    pathophysiology:
      'Hyperactive distal Purkinje network triggered activity fires during the vulnerable T-wave peak (<300 ms coupling), initiating functional spiral-wave re-entry (VF); quinidine suppresses phase-1 Ito dispersion and Purkinje ectopy.',
    clinicalManagementImplications:
      'Implant secondary-prevention ICD (Class I), initiate quinidine (Class IIa) for recurrent shocks/storm, and perform Purkinje-trigger catheter ablation while the monomorphic triggering PVC is actively firing.',
    examinationPearl:
      'Short-coupled (<300 ms) R-on-T Idiopathic VF (normal echo/CMR/QT/ajmaline) = Secondary-Prevention ICD (Class I) + QUINIDINE (Class IIa) + Ablate the Purkinje Triggering PVC!',
    commonExaminationTrap:
      'Overlooking quinidine and Purkinje-trigger ablation when short-coupled idiopathic VF storm fails standard IV amiodarone and beta-blockers.',
    difficulty: 'Specialist',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2022-va-scd', section: 'Idiopathic VF, quinidine, and Purkinje-trigger PVC ablation' }],
    structuredOverrides: {
      rhythm: 'Ultra-short-coupled (<300 ms) monomorphic R-on-T Purkinje PVCs triggering idiopathic VF storm.',
      nextManagementStep: 'Secondary-prevention ICD + quinidine + Purkinje-trigger PVC catheter ablation.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-096',
    caseKey: 'ECG_008',
    ecgDomain: 'measurement',
    title: 'Differentiating Aberrantly Conducted PACs from PVCs — Preceding P Wave & Pause Analysis',
    scenarioBody:
      'A 60-year-old man has frequent wide premature beats (QRS 134 ms, triphasic rSR′ in V1) interspersed in sinus rhythm (compare linked PVC recording). Before each wide beat, careful inspection of the preceding T wave in lead V1 and lead II reveals a premature peaked deflection distorting the T-wave downslope (a hidden early P′ wave), and the interval between the sinus beat before and after the ectopic beat measures 1,420 ms when the baseline sinus RR interval is 840 ms (2 x RR = 1,680 ms). What do these measurements confirm?',
    patientDemographics: '60-year-old male with premature wide beats on 12-lead ECG',
    medicalHistory: 'Hypertension, palpitations, normal LVEF 60%.',
    clinicalExamination: 'Normal cardiovascular exam.',
    investigations: [
      { parameter: 'Baseline sinus RR / Bridging R1–R3 interval', siValue: 'RR 840 ms; R1–R3 1,420 ms (< 2 x RR = 1,680 ms = incomplete pause)', flag: 'Normal' },
    ],
    options: [
      'A ventricular escape beat from the right ventricular apex',
      'Ventricular parasystole with variable coupling',
      'Third-degree AV block with junctional escape',
      'An aberrantly conducted premature atrial contraction (PAC with functional RBBB aberrancy), confirmed by the preceding premature P′ wave distorting the T wave, triphasic rSR′ morphology in V1, and an INCOMPLETE (non-compensatory) pause because the PAC reset the SA node',
      'Classic fusion beat of sustained ventricular tachycardia',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Three classic ECG features distinguish an aberrantly conducted PAC from a true PVC: (1) A premature P′ wave preceding the wide beat (often hiding as a notch/peaking on the preceding T wave — compare the T wave before the wide beat with adjacent normal T waves!), (2) Triphasic RBBB morphology (rSR′ in V1, qRs in V6) with an identical initial QRS vector to sinus beats, and (3) An INCOMPLETE (non-compensatory) pause (R1–R3 = 1,420 ms < 2 x 840 = 1,680 ms) because the PAC depolarised and RESET the SA node!',
    incorrectOptionExplanations: {
      '0': 'Escape beats occur LATE (after a pause), not prematurely.',
      '1': 'Parasystole shows variable coupling intervals, fusion beats, and a constant inter-ectopic interval.',
      '2': 'Complete AV block does not produce premature wide beats preceded by early P′ waves.',
      '3': 'Correct: hidden premature P′ on the preceding T wave + triphasic rSR′ in V1 + incomplete pause (<2 x RR) confirms aberrantly conducted PAC.',
      '4': 'Fusion beats have hybrid morphology between sinus and ventricular beats without a premature P′ wave resetting the SA node.',
    },
    pathophysiology:
      'An early atrial impulse resets the sinoatrial node (yielding an incomplete pause <2 x RR) and arrives at the His-Purkinje system while the right bundle branch is still refractory, conducting with triphasic RBBB aberrancy.',
    clinicalManagementImplications:
      'Correctly identifying aberrantly conducted PACs avoids mislabelling benign atrial ectopy as high-burden ventricular ectopy and spares the patient unnecessary PVC ablation or structural cardiomyopathy workups.',
    examinationPearl:
      'PAC with aberrancy vs PVC: Look at the T wave BEFORE the wide beat! If the T wave is taller/notched (hidden P′) + Triphasic rSR′ in V1 + Incomplete pause (<2 x RR) = Aberrant PAC!',
    commonExaminationTrap:
      'Counting aberrantly conducted PACs as "PVCs" on a rhythm strip or Holter summary without inspecting the preceding T wave for hidden P′ waves.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    guidelineIds: [{ id: 'esc-2019-svt', section: 'Premature atrial complexes with functional aberrancy' }],
    structuredOverrides: {
      rhythm: 'Premature P′ wave on preceding T wave + incomplete pause (1,420 < 1,680 ms) = aberrantly conducted PAC.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-097',
    caseKey: 'ECG_009',
    ecgDomain: 'diagnosis',
    title: 'Arrhythmogenic Right Ventricular Cardiomyopathy (ARVC) — Epsilon Waves, Terminal Activation Delay & V1–V3 TWI',
    scenarioBody:
      'A 27-year-old male recreational marathon runner presents with exertional presyncope and frequent LBBB-morphology PVCs superimposed on baseline right precordial conduction delay (compare linked ECG_009: ventricular ectopy with incomplete RBBB/conduction delay). His resting sinus 12-lead ECG reveals deep T-wave inversions across leads V1, V2, V3, and V4 (in the absence of complete RBBB), prolonged terminal activation duration (S-wave nadir to end of QRS >=55 ms in V1–V3), and a reproducible low-amplitude notch right at the end of the QRS in V1–V2 (epsilon wave). What is the diagnosis and urgent sports recommendation?',
    patientDemographics: '27-year-old male marathon runner with exertional presyncope',
    medicalHistory: 'Exertional lightheadedness; no hypertension or CAD.',
    clinicalExamination: 'Normal physical exam at rest.',
    investigations: [
      { parameter: 'V1–V4 repolarisation', siValue: 'T-wave inversions V1–V4 (no complete RBBB)', flag: 'Critical' },
      { parameter: 'V1–V2 terminal QRS', siValue: 'Terminal activation duration (TAD) 65 ms + epsilon wave', flag: 'Critical' },
    ],
    options: [
      'Normal physiological endurance athlete ECG adaptation — clear immediately for marathon racing',
      'Isolated benign incomplete RBBB requiring no imaging',
      'Arrhythmogenic right ventricular cardiomyopathy (ARVC / ACM) — strictly disqualify from competitive and high-intensity endurance sports (Class III: Harm, as endurance exercise accelerates fibrofatty RV progression and SCD) and perform CMR + genetic testing + arrhythmic risk stratification',
      'Acute inferior STEMI requiring primary PCI',
      'Brugada syndrome Type 3 requiring ajmaline only',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'T-wave inversions in V1–V3 (beyond age 14 in the absence of complete RBBB — major Task Force / Padua criterion!), prolonged terminal activation duration (TAD >=55 ms from S nadir to QRS end in V1–V3), epsilon waves (post-excitation potentials in fibrofatty RV myocardium), and LBBB-morphology ventricular ectopy are textbook hallmarks of Arrhythmogenic Right Ventricular Cardiomyopathy (ARVC). Crucially, high-intensity/endurance exercise DIRECTLY ACCELERATES structural RV deterioration and lethal VT/VF in ARVC — Class III (Harm) in BOTH 2020 ESC Sports Cardiology and 2023 ESC Cardiomyopathy Guidelines!',
    incorrectOptionExplanations: {
      '0': 'Anterior T-wave inversion extending to V3–V4 in an adult non-Black athlete + epsilon wave + TAD >=55 ms is NEVER a benign athletic variant!',
      '1': 'True benign iRBBB lacks V1–V4 deep TWI, epsilon waves, and exertional presyncope with LBBB PVCs.',
      '2': 'Correct: ARVC (major V1–V3+ TWI, TAD >=55 ms, epsilon wave, LBBB PVCs) -> immediate restriction from high-intensity/endurance exercise, CMR, PKP2/desmosomal genetic testing, and SCD risk calculation.',
      '3': 'Chronic fibrofatty RV depolarisation/repolarisation markers without ST elevation are ARVC, not inferior STEMI.',
      '4': 'Epsilon waves and V1–V4 TWI without coved ST elevation point to ARVC, not Brugada.',
    },
    pathophysiology:
      'Desmosomal gene variants (most commonly PKP2, DSP, DSG2) impair intercellular mechanical adhesion; repetitive RV wall shear stress during endurance exercise accelerates cardiomyocyte apoptosis, fibrofatty replacement, delayed RV epicardial depolarisation (TAD >=55 ms / epsilon wave), and re-entrant VT.',
    clinicalManagementImplications:
      'Restrict immediately from competitive/high-intensity endurance exercise (Class I restriction / Class III Harm), perform dedicated CMR (RV volume/RVEF/LGE), desmosomal genetics, beta-blocker initiation, and assess ICD indication using the ARVC risk calculator.',
    examinationPearl:
      'ARVC ECG Major/Minor Signatures: (1) TWI in V1–V3+ (age >14, no CRBBB), (2) Terminal Activation Duration (S nadir to QRS end) >=55 ms in V1–V3, (3) Epsilon wave in V1–V2, (4) LBBB-morphology VT/PVCs! Endurance sport is POISON in ARVC (Class III Harm)!',
    commonExaminationTrap:
      'Waiting to see an epsilon wave before suspecting ARVC (epsilon waves occur in only ~10–30% of advanced cases; V1–V3 TWI and TAD >=55 ms are far earlier and more sensitive!).',
    difficulty: 'Advanced',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', section: 'ARVC diagnostic ECG criteria and exercise restriction' },
      { id: 'esc-2020-sports-cardiology', section: 'Contraindication to high-intensity exercise in ARVC' },
    ],
    structuredOverrides: {
      qrsMorphology: 'Prolonged V1–V3 terminal activation duration (65 ms) + epsilon wave + V1–V4 TWI = classic ARVC.',
      nextManagementStep: 'Strict restriction from endurance/competitive sport, cardiac MRI, desmosomal genetics, and ARVC SCD risk assessment.',
    },
    categoryOverride: 'Cardiomyopathies',
    subcategoryOverride: 'Arrhythmogenic Cardiomyopathy (ARVC) ECG Diagnosis',
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-098',
    caseKey: 'ECG_009',
    ecgDomain: 'diagnosis',
    title: 'Cardiac Sarcoidosis ECG Signature — Conduction Disease + Ventricular Ectopy in a Young Adult',
    scenarioBody:
      'A 44-year-old man with no history of coronary artery disease presents with exertional palpitations and near-syncope. His 12-lead ECG reveals new-onset right bundle branch block, first-degree AV block (PR 232 ms), and frequent multifocal PVCs / non-sustained VT (compare linked ECG_009: ventricular ectopy superimposed on baseline RBBB/conduction delay). Chest CT demonstrates subtle bilateral hilar lymphadenopathy. Which systemic infiltrative condition MUST be excluded urgently via cardiac MRI and FDG-PET?',
    patientDemographics: '44-year-old male with RBBB, PR 232 ms, multifocal PVCs/NSVT, and hilar adenopathy',
    medicalHistory: 'Previously healthy 44-year-old; 3 months of palpitations and presyncope.',
    clinicalExamination: 'BP 122/76 mmHg, HR 64 bpm with frequent ectopy.',
    investigations: [
      { parameter: 'ECG conduction & ectopy', siValue: 'RBBB + PR 232 ms + multifocal PVCs/NSVT', flag: 'Critical' },
      { parameter: 'Chest CT', siValue: 'Bilateral hilar lymphadenopathy', flag: 'High' },
    ],
    options: [
      'Benign age-related Lenègre-Lev conduction sclerosis',
      'Idiopathic RVOT ectopy requiring reassurance alone',
      'Isolated Lyme carditis requiring amoxicillin alone without imaging',
      'Cardiac sarcoidosis — basal interventricular septal granulomatous inflammation classically presenting in adults <60 years with unexplained AV block/bundle branch block plus ventricular arrhythmias',
      'Acute viral pericarditis without myocardial involvement',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Unexplained high-grade AV block or bifascicular/bundle branch block PLUS frequent multifocal ventricular ectopy/VT in an adult aged <60 years — especially with bilateral hilar adenopathy — is the classic textbook presentation of CARDIAC SARCOIDOSIS (predilection for the basal interventricular septum affecting the His-Purkinje system and generating scar/inflammatory re-entrant VT). Cardiac MRI (LGE in basal septum/subepicardial) + cardiac 18F-FDG PET (active inflammation) are the cornerstone diagnostic tests.',
    incorrectOptionExplanations: {
      '0': 'Degenerative Lenègre-Lev sclerosis occurs in older adults (>65–70 years), NOT a 44-year-old with NSVT and hilar adenopathy.',
      '1': 'RBBB + PR 232 ms + multifocal NSVT + hilar adenopathy is NEVER benign idiopathic RVOT ectopy.',
      '2': 'Bilateral hilar adenopathy + basal septal conduction/VT strongly points to sarcoidosis (though Lyme/giant-cell myocarditis/LMNA cardiomyopathy are also on the young-AV-block differential).',
      '3': 'Correct: cardiac sarcoidosis classically targets the basal septum in adults <60, causing AV/BBB conduction disease + ventricular arrhythmias.',
      '4': 'Uncomplicated pericarditis does not cause RBBB + AV block + multifocal NSVT.',
    },
    pathophysiology:
      'Non-caseating epithelioid granulomas preferentially infiltrate the basal interventricular septum and LV epicardium, simultaneously disrupting the AV node/His-Purkinje branches and creating re-entrant ventricular arrhythmia circuits.',
    clinicalManagementImplications:
      'Perform cardiac MRI (LGE) and 18F-FDG PET (after high-fat/low-carb dietary myocardial suppression), confirm histopathology (e.g. EBUS of hilar nodes), treat active inflammation with corticosteroids/immunosuppression, and note that if permanent pacing is required for AV block in cardiac sarcoidosis, an **ICD (or CRT-D)** is Class I/IIa recommended over a simple pacemaker due to high SCD risk!',
    examinationPearl:
      'Adult <60 years with unexplained AV block / RBBB + Ventricular Arrhythmias = Think Cardiac Sarcoidosis (or Giant Cell Myocarditis / LMNA cardiomyopathy / Lyme)! If a sarcoidosis patient needs a pacemaker -> IMPLANT AN ICD (Class I/IIa)!',
    commonExaminationTrap:
      'Implanting a standard dual-chamber pacemaker without an ICD in a 44-year-old with cardiac sarcoidosis and AV block + LGE/NSVT.',
    difficulty: 'Advanced',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2022-va-scd', section: 'Cardiac sarcoidosis SCD risk stratification and ICD indications' },
      { id: 'esc-2023-cardiomyopathies', section: 'Infiltrative and inflammatory cardiomyopathies' },
    ],
    structuredOverrides: {
      clinicalSignificance: 'Combined conduction delay (RBBB + 1st-degree AV block) + multifocal ventricular ectopy in a 44-year-old strongly suggests cardiac sarcoidosis.',
      nextManagementStep: 'Perform CMR + FDG-PET + hilar node biopsy; consider immunosuppression and ICD if pacing or significant LGE is present.',
    },
    categoryOverride: 'Cardiomyopathies',
    subcategoryOverride: 'Cardiac Sarcoidosis — Conduction & Ventricular Arrhythmia Syndrome',
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-099',
    caseKey: 'ECG_009',
    ecgDomain: 'measurement',
    title: 'Incomplete vs Complete Right Bundle Branch Block — Exact QRS Duration Threshold & Precordial Criteria',
    scenarioBody:
      'A 55-year-old man has a baseline 12-lead ECG showing ventricular ectopy superimposed on baseline incomplete right bundle branch block (linked ECG_009). According to AHA/ACC/HRS ECG standardisation criteria, which exact combination of QRS duration and lead morphology distinguishes INCOMPLETE RBBB from COMPLETE RBBB?',
    patientDemographics: '55-year-old male undergoing systematic conduction analysis',
    medicalHistory: 'Routine cardiovascular evaluation.',
    clinicalExamination: 'Normal cardiovascular examination.',
    investigations: [
      { parameter: 'Lead V1 / V6 QRS features', siValue: 'rsr′ in V1, narrow terminal S in I and V6', flag: 'Normal' },
    ],
    options: [
      'Incomplete RBBB requires QRS >=130 ms with deep broad S wave in V6',
      'Complete RBBB requires QRS <100 ms with positive T wave in V1',
      'Incomplete RBBB is defined by QRS duration 110–119 ms (or <120 ms) with rsr′/rsR′/rSR′ pattern in V1–V2 and small terminal S in I/V6, whereas COMPLETE RBBB requires QRS >=120 ms, rsr′/rsR′/rSR′ (or notched broad R) in V1–V2, and a slurred terminal S wave >40 ms (or deeper than R) in leads I and V6',
      'Complete RBBB is defined strictly by left axis deviation <−45° regardless of QRS width',
      'Incomplete RBBB requires ST elevation >=2 mm in V1–V2 with negative T wave',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'AHA/ACC/HRS criteria define COMPLETE RBBB by: (1) QRS duration >=120 ms in adults, (2) rsr′, rsR′, or rSR′ (or broad notched R) in V1 or V2 with R′ usually wider than the initial r, and (3) Wide, slurred terminal S wave (>40 ms duration or greater than R duration) in leads I and V6. INCOMPLETE RBBB displays the exact same right precordial rsr′ morphology with QRS duration between 110 and 119 ms (below the 120 ms complete block cutoff).',
    incorrectOptionExplanations: {
      '0': 'QRS >=120 ms (including >=130 ms) with broad slurred S in I/V6 is COMPLETE RBBB, not incomplete.',
      '1': 'Complete RBBB requires QRS >=120 ms (and normally shows discordant T-wave inversion in V1–V2).',
      '2': 'Correct: incomplete RBBB = 110–119 ms (<120 ms) with rsr′ in V1–V2; complete RBBB = >=120 ms + rsr′/rsR′ in V1–V2 + slurred terminal S (>40 ms) in I and V6.',
      '3': 'Left axis deviation <−45° defines LAFB, not RBBB (isolated RBBB does not shift the frontal QRS axis!).',
      '4': 'Coved ST elevation >=2 mm in V1–V2 with negative T wave is Type 1 Brugada pattern, NOT incomplete RBBB!',
    },
    pathophysiology:
      'Slowed (incomplete) vs blocked (complete) conduction down the right bundle branch delays RV depolarisation until after LV activation finishes, creating a late rightward terminal force (r′ in V1 and terminal S in I/V6).',
    clinicalManagementImplications:
      'Always differentiate benign isolated incomplete RBBB from Type 1/2 Brugada pattern (check beta-angle/base of triangle in V1–V2!), ARVC (check V1–V3 TWI/TAD), and ostium secundum ASD (check fixed split S2 + right axis).',
    examinationPearl:
      'RBBB Rules: Complete >=120 ms, Incomplete 110–119 ms! Isolated RBBB does NOT shift the frontal QRS axis — if you see RBBB + LAD (<−45°), that’s Bifascicular Block (RBBB + LAFB)!',
    commonExaminationTrap:
      'Assuming isolated complete RBBB causes right axis deviation (it does NOT — RBBB + RAD >+90°/120° means RBBB + Left Posterior Fascicular Block or RVH!).',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ACC/AHA',
    guidelineIds: [{ id: 'acc-aha-hrs-2018-bradycardia', section: 'AHA/ACC/HRS criteria for complete and incomplete RBBB' }],
    structuredOverrides: {
      qrsDuration: 'Incomplete RBBB: 110–119 ms; Complete RBBB: >=120 ms with slurred S >40 ms in leads I and V6.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-100',
    caseKey: 'ECG_009',
    ecgDomain: 'diagnosis',
    title: 'Distinguishing Benign rSr′ (Incomplete RBBB) from Type 2 Saddleback Brugada Pattern — Beta Angle',
    scenarioBody:
      'A 33-year-old asymptomatic man has an r′ wave in lead V1–V2 (compare linked ECG_009 incomplete RBBB pattern) referred for "suspected Type 2 Brugada pattern". On close inspection of lead V2, the r′ wave is narrow, sharp, and steep, with a narrow beta angle (<35°) between the upslope of the S wave and downslope of the r′ wave, and a triangle base width measured 5 mm below the r′ peak of only 2.0 mm (well below 4 mm). How should this pattern be classified?',
    patientDemographics: '33-year-old asymptomatic male with rSr′ in V1–V2',
    medicalHistory: 'No syncope, no nocturnal agonal breathing, no family history of SCD.',
    clinicalExamination: 'Normal physical examination.',
    investigations: [
      { parameter: 'Lead V2 r′ beta angle / base at 5 mm', siValue: 'Beta angle 28° (<58°); base width 2.0 mm (<4 mm)', flag: 'Normal' },
    ],
    options: [
      'Diagnostic spontaneous Type 1 Brugada syndrome mandating immediate ICD implantation',
      'High-risk Type 2 Brugada pattern requiring emergency ajmaline infusion even without symptoms or family history',
      'Classic benign incomplete right bundle branch block / pectus / athlete rSr′ variant (narrow sharp r′, base <4 mm at 5 mm below peak, beta angle <58°) — NOT Type 2 Brugada (which exhibits a broad, blunted r′ with base >=4 mm / beta angle >=58°)',
      'Acute anteroseptal STEMI requiring primary PCI',
      'Arrhythmogenic right ventricular cardiomyopathy epsilon wave',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Distinguishing benign rSr′ (incomplete RBBB, athlete, pectus excavatum, high V1–V2 misplacement) from Type 2 ("saddleback") Brugada pattern is a high-yield clinical skill. The Chevallier beta-angle (>=58°) and Base-of-Triangle criterion (width of the r′ triangle measured 5 mm below the peak >=4 mm in V1–V2) reliably identify true Type 2 Brugada (broad, rounded, slow downsloping r′), whereas benign iRBBB has a sharp, narrow r′ (base <4 mm, beta angle <58°). Furthermore, an asymptomatic patient with no family history and a benign rSr′ requires NO ajmaline test!',
    incorrectOptionExplanations: {
      '0': 'Type 1 Brugada requires >=2 mm COVED ST elevation transitioning into a negative T wave — never a narrow benign rSr′.',
      '1': 'Indiscriminate ajmaline provocation in asymptomatic patients with benign rSr′ and no family history risks false positives and is NOT recommended (ESC 2022).',
      '2': 'Correct: sharp narrow r′ (base <4 mm, beta angle <58°) = benign iRBBB/variant, distinguishing it from broad Type 2 Brugada.',
      '3': 'No ischaemic ST elevation or acute coronary symptoms exist.',
      '4': 'Epsilon waves are tiny post-QRS notches separated from the QRS end, not a standard narrow rSr′ complex.',
    },
    pathophysiology:
      'True Type 2 Brugada reflects delayed RVOT epicardial phase-2 dome/conduction slowing producing a broad blunted r′ downslope, whereas benign iRBBB produces rapid sharp terminal septal/RV depolarisation.',
    clinicalManagementImplications:
      'Verify correct 4th-ICS V1–V2 electrode placement, apply the 4 mm base-of-triangle / 58° beta-angle rule, and reassure asymptomatic individuals with benign iRBBB without unnecessary ajmaline provocation.',
    examinationPearl:
      'Benign iRBBB vs Type 2 Brugada in V1–V2: Measure the r′ triangle width 5 mm below the peak! Narrow (<4 mm, beta angle <58°) = Benign iRBBB! Broad (>=4 mm, beta angle >=58°) = Type 2 Brugada!',
    commonExaminationTrap:
      'Referring every young adult with benign incomplete RBBB (rSr′ in V1) for ajmaline testing, causing anxiety and false-positive drug-induced Brugada labels.',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2022-va-scd', section: 'Brugada ECG pattern differentiation and avoiding indiscriminate ajmaline testing' },
      { id: 'esc-2020-sports-cardiology', section: 'Benign incomplete RBBB vs Brugada pattern in athletes' },
    ],
    structuredOverrides: {
      qrsMorphology: 'Narrow sharp r′ in V2 (base <4 mm, beta angle <58°) confirms benign iRBBB rather than Type 2 Brugada.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-101',
    caseKey: 'ECG_009',
    ecgDomain: 'management',
    title: 'Primary Prevention ICD in Non-Ischaemic Cardiomyopathy with Frequent Ventricular Ectopy & Conduction Delay — LMNA Genetics',
    scenarioBody:
      'A 46-year-old man with mild non-ischaemic LV systolic dysfunction (LVEF 44%), baseline PR prolongation (224 ms) with intraventricular conduction delay, and frequent PVCs / non-sustained VT on Holter (linked ECG_009 concept) undergoes cardiomyopathy genetic testing because his father died suddenly at age 51. A pathogenic **LMNA (Lamin A/C)** missense variant is identified. According to the 2022 ESC VA/SCD and 2023 ESC Cardiomyopathy Guidelines, why does standard "LVEF <=35%" primary-prevention ICD gating NOT apply here?',
    patientDemographics: '46-year-old male with LMNA cardiomyopathy, LVEF 44%, AV/conduction delay, and NSVT',
    medicalHistory: 'Paternal SCD at age 51; pathogenic LMNA variant; LVEF 44%; PR 224 ms + NSVT.',
    clinicalExamination: 'BP 118/72 mmHg, HR 64 bpm with frequent PVCs.',
    investigations: [
      { parameter: 'LVEF / Genetics', siValue: '44% / Pathogenic LMNA variant', flag: 'Critical' },
      { parameter: 'Conduction & Holter', siValue: 'PR 224 ms + NSVT runs (12 beats at 170 bpm)', flag: 'Critical' },
    ],
    options: [
      'Wait until LVEF drops below 30% on 12 months of GDMT before considering any device',
      'Implant a simple dual-chamber pacemaker only (without defibrillator capability) for PR 224 ms',
      'LMNA (as well as FLNC, PLN, RBM20, DSP, TMEM43) is a high-risk arrhythmogenic genotype in which lethal VT/VF frequently occurs at LVEF >35%; primary-prevention ICD is Class IIa recommended using the validated LMNA 5-year risk score (>=10% risk) PLUS a manifest cardiac phenotype (e.g. NSVT, LVEF <50%, or AV conduction delay)',
      'Initiate oral flecainide to suppress NSVT and eliminate SCD risk',
      'Recommend high-intensity competitive marathon training to improve LVEF',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'A landmark paradigm shift in the 2022 ESC VA/SCD and 2023 ESC Cardiomyopathy Guidelines is genotype-specific SCD risk stratification in dilated/non-dilated LV cardiomyopathy (DCM/NDLVC). High-risk malignant genes — especially **LMNA** (plus FLNC, RBM20, PLN, DSP, TMEM43) — cause progressive AV conduction block AND lethal ventricular arrhythmias well BEFORE LVEF reaches <=35%! In LMNA carriers, primary-prevention ICD is Class IIa recommended when the 5-year estimated risk of life-threatening VA is >=10% AND there is a manifest clinical marker (NSVT, LVEF <50%, or AV conduction delay — this patient has ALL THREE!).',
    incorrectOptionExplanations: {
      '0': 'Waiting for LVEF <=35% in LMNA cardiomyopathy leaves patients at unacceptable high risk of sudden arrhythmic death.',
      '1': 'In LMNA carriers needing pacing, an ICD (not a simple pacemaker) is mandatory because pacing does NOT prevent malignant VT/VF!',
      '2': 'Correct: LMNA is a malignant genotype warranting early primary-prevention ICD at LVEF 44% given NSVT + AV delay + risk score >=10%.',
      '3': 'Class IC drugs (flecainide) are strictly contraindicated in structural/LMNA cardiomyopathy.',
      '4': 'High-intensity competitive exercise accelerates progression and arrhythmias in LMNA cardiomyopathy (Class III Harm in ESC 2020 Sports Cardiology!).',
    },
    pathophysiology:
      'Nuclear envelope Lamin A/C defects cause progressive septal fibrosis (AV block/conduction disease) and patchy mid-wall myocardial scar generating malignant VT/VF even with mildly reduced LVEF (40–50%).',
    clinicalManagementImplications:
      'Always order genetic testing in young DCM/conduction-disease patients (Class I ESC 2023), calculate the validated LMNA 5-year VA risk score, implant a primary-prevention ICD (Class IIa) when >=10% + clinical risk marker, restrict competitive sport, and perform cascade family screening.',
    examinationPearl:
      'Malignant DCM Genotypes needing EARLY ICD (LVEF >35%!): LMNA, FLNC, PLN, RBM20, DSP, TMEM43! LMNA hallmark = Early AV block/AF + NSVT + Mild LV dysfunction -> Use LMNA 5-year risk calculator (>=10% + NSVT/LVEF<50%/AV block = Class IIa ICD) & Ban competitive sports!',
    commonExaminationTrap:
      'Applying the generic DANISH/LVEF <=35% cutoff to a pathogenic LMNA carrier with LVEF 44%, AV block, and NSVT.',
    difficulty: 'Specialist',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2022-va-scd', section: 'LMNA and high-risk genetic DCM primary-prevention ICD' },
      { id: 'esc-2023-cardiomyopathies', section: 'Genotype-guided SCD risk stratification in DCM/NDLVC' },
    ],
    trialReferenceIds: ['trial-danish'],
    structuredOverrides: {
      nextManagementStep: 'Calculate LMNA 5-year VA risk score (>=10% with LVEF 44%, NSVT, AV delay -> Class IIa primary-prevention ICD) and restrict high-intensity sport.',
    },
    categoryOverride: 'Cardiomyopathies',
    subcategoryOverride: 'Genotype-Guided SCD Risk Stratification (LMNA)',
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-102',
    caseKey: 'ECG_009',
    ecgDomain: 'measurement',
    title: 'Wide-Complex Tachycardia Differentiation — Brugada & Vereckei (Lead aVR) Criteria',
    scenarioBody:
      'A 66-year-old man with baseline incomplete RBBB and frequent PVCs (linked ECG_009) presents with a regular wide-complex tachycardia at 164 bpm (QRS 152 ms). You apply the Vereckei single-lead aVR algorithm to lead aVR alone. Lead aVR shows a prominent initial POSITIVE R wave (pure R or Rs complex), and the voltage travelled in the initial 40 ms (Vi) is smaller than the voltage travelled in the terminal 40 ms (Vt) [Vi / Vt = 0.6 < 1.0]. What do BOTH of these lead aVR criteria independently indicate?',
    patientDemographics: '66-year-old male with regular wide-complex tachycardia at 164 bpm',
    medicalHistory: 'Prior ischaemic heart disease, baseline iRBBB and ventricular ectopy.',
    clinicalExamination: 'BP 108/68 mmHg, HR 164 bpm regular.',
    investigations: [
      { parameter: 'Lead aVR morphology & Vi/Vt', siValue: 'Initial dominant R wave in aVR; Vi/Vt ratio = 0.6 (<1.0)', flag: 'Critical' },
    ],
    options: [
      'Benign supraventricular tachycardia with right bundle branch block aberrancy',
      'Sinus tachycardia with left anterior fascicular block',
      'Atrial flutter with 2:1 conduction and incomplete RBBB',
      'Ventricular tachycardia — because a dominant initial R wave in aVR (step 1) AND Vi/Vt <=1 (step 4: slow initial myocardial cell-to-cell spread followed by faster terminal activation) are both high-specificity Vereckei criteria for VT',
      'Artifactual limb-lead electrode reversal',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'The 4-step Vereckei lead aVR algorithm is one of the highest-yield board tools for regular WCT (>90% accuracy): (1) Presence of an initial R wave in aVR -> **VT!** (Normal His-Purkinje activation moves downward/leftward AWAY from aVR, so SVT with aberrancy almost never starts with a tall R wave in aVR); (2) Width of initial r or q wave >40 ms -> **VT**; (3) Notching on the initial downstroke of a predominantly negative QRS -> **VT**; (4) Vi/Vt <=1 (slower initial 40 ms ventricular conduction via working myocardium than terminal 40 ms) -> **VT**!',
    incorrectOptionExplanations: {
      '0': 'SVT with RBBB aberrancy activates the ventricles rapidly via the left His-Purkinje system AWAY from aVR (giving deep negative QS/rS with fast initial Vi/Vt >1 in aVR).',
      '1': 'Sinus tachycardia with LAFB does not produce a 152 ms WCT with an initial dominant R wave in aVR and Vi/Vt <1.',
      '2': '2:1 atrial flutter with baseline iRBBB has QRS <120 ms and negative initial forces in aVR.',
      '3': 'Correct: initial dominant R wave in aVR AND Vi/Vt <=1 both independently diagnose VT on the Vereckei algorithm.',
      '4': 'Lead reversal does not produce a new 164 bpm wide-complex tachycardia with slow Vi/Vt.',
    },
    pathophysiology:
      'Ventricular tachycardia originates in ventricular myocardium outside the rapid Purkinje network, causing slow initial cell-to-cell activation (Vi/Vt <=1) and often an apical-to-basal vector pointing directly toward lead aVR (initial dominant R wave in aVR).',
    clinicalManagementImplications:
      'Treat promptly as sustained monomorphic VT (synchronised cardioversion or IV procainamide/amiodarone if stable) and NEVER administer IV verapamil/diltiazem.',
    examinationPearl:
      'Vereckei Lead aVR 4 Steps for VT: (1) Initial R wave in aVR, (2) Initial r or q >40 ms, (3) Notch on downstroke of negative QRS, (4) Vi/Vt <=1 ("Slow Start = VT!"). ANY ONE positive = VT!',
    commonExaminationTrap:
      'Reversing the Vi/Vt ratio (remember: VT starts SLOW in working myocardium -> small Vi -> Vi/Vt <=1; SVT starts FAST down the His-Purkinje system -> big Vi -> Vi/Vt >1!).',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2022-va-scd', section: 'ECG diagnostic algorithms for wide-complex tachycardia (Vereckei/Brugada)' }],
    structuredOverrides: {
      qrsMorphology: 'Initial dominant R wave in aVR + Vi/Vt = 0.6 (<=1) confirm sustained monomorphic VT.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-103',
    caseKey: 'ECG_009',
    ecgDomain: 'diagnosis',
    title: 'Capture Beats & Fusion Beats During Wide-Complex Tachycardia — Pathognomonic Evidence of VT',
    scenarioBody:
      'A 69-year-old man with ischaemic cardiomyopathy and prior PVCs (linked ECG_009 concept) develops a sustained regular wide-complex tachycardia at 156 bpm (QRS 160 ms). Suddenly, on beat 7 of the rhythm strip, a single EARLIER, completely NARROW QRS complex (92 ms) identical to his baseline sinus beat interrupts the wide tachycardia; on beat 14, an intermediate-width hybrid QRS complex (122 ms) appears. What are beats 7 and 14 called, and what is their diagnostic specificity?',
    patientDemographics: '69-year-old male with sustained 156 bpm WCT showing narrow and hybrid beats',
    medicalHistory: 'Prior anterior MI, LVEF 35%.',
    clinicalExamination: 'BP 102/64 mmHg, HR 156 bpm.',
    investigations: [
      { parameter: 'Beat 7 / Beat 14 morphology', siValue: 'Beat 7: early narrow sinus QRS (92 ms); Beat 14: hybrid QRS (122 ms)', flag: 'Critical' },
    ],
    options: [
      'Beat 7 is a junctional escape beat and beat 14 is an Ashman beat — diagnostic of atrial fibrillation',
      'Beat 7 is a CAPTURE BEAT (supraventricular impulse transiently captures the ventricles via the normal His-Purkinje system) and beat 14 is a FUSION BEAT (simultaneous collision of a sinus wavefront and the VT wavefront) — BOTH are ~100% specific for ventricular tachycardia',
      'Both represent intermittent pacemaker magnet response',
      'Beat 7 confirms orthodromic AVRT and beat 14 confirms antidromic AVRT',
      'Both are non-specific artefacts caused by lead motion',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Capture beats (a timely supraventricular impulse slipping through the AV node during a brief non-refractory window to depolarise the entire ventricle normally -> early narrow QRS identical to sinus!) and Fusion beats (partial simultaneous activation of the ventricles by BOTH the descending sinus beat and the ascending VT beat -> intermediate hybrid QRS!) are direct proof of independent atrial and ventricular rhythms (AV dissociation) and carry virtually **100% specificity** for VENTRICULAR TACHYCARDIA!',
    incorrectOptionExplanations: {
      '0': 'Capture beats occur slightly EARLY (not late like escape beats) during a regular WCT, proving VT rather than AF.',
      '1': 'Correct: beat 7 = Capture beat, beat 14 = Fusion beat — virtually 100% specific for VT!',
      '2': 'No pacing spikes are present; these are intrinsic physiological capture and fusion complexes.',
      '3': 'Neither AVRT variant produces narrow capture beats or fusion beats inside a regular WCT with AV dissociation.',
      '4': 'Reproducible physiological narrow capture and hybrid fusion beats are real electrophysiological events, not artefact.',
    },
    pathophysiology:
      'Because the atria beat independently (AV dissociation) during VT, an occasional sinus P wave falls after the AV node recovers, capturing part (fusion beat) or all (capture beat) of the ventricular myocardium.',
    clinicalManagementImplications:
      'Confirm VT immediately and treat per ACLS/ESC VA guidelines (synchronised DC cardioversion or IV procainamide/amiodarone if stable; secondary-prevention ICD after reversible ischaemia is excluded).',
    examinationPearl:
      'The 3 virtually 100%-specific surface ECG signs of VT: (1) AV Dissociation, (2) Capture Beats (early narrow normal QRS), (3) Fusion Beats (intermediate hybrid QRS)! Low sensitivity (~20–30%), ~100% specificity!',
    commonExaminationTrap:
      'Ruling out VT because capture or fusion beats are NOT visible (they are absent in ~75% of true VTs, especially faster VTs >170 bpm!).',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    guidelineIds: [{ id: 'esc-2022-va-scd', section: 'ECG hallmarks of sustained monomorphic VT' }],
    structuredOverrides: {
      rhythm: 'Wide-complex tachycardia interrupted by narrow capture beat and hybrid fusion beat = 100% specific for VT.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-104',
    caseKey: 'ECG_009',
    ecgDomain: 'management',
    title: 'Acute Pharmacological Choice in Haemodynamically Stable Sustained Monomorphic VT — PROCAMIO Trial (Procainamide vs Amiodarone)',
    scenarioBody:
      'A 64-year-old man with chronic ischaemic heart disease (LVEF 42%, no acute decompensated heart failure and no active ongoing STEMI) presents fully awake and haemodynamically stable (BP 126/78 mmHg) with sustained monomorphic VT at 158 bpm (QRS 156 ms; compare linked ECG_009). According to the 2022 ESC VA/SCD Guidelines and the landmark PROCAMIO randomised trial, which intravenous antiarrhythmic drug is preferred as Class IIa FIRST-LINE pharmacological therapy ahead of IV amiodarone in stable sustained monomorphic VT without severe HF or acute MI?',
    patientDemographics: '64-year-old male with haemodynamically stable sustained monomorphic VT (BP 126/78)',
    medicalHistory: 'Prior remote MI, LVEF 42%, euvolaemic, no active chest pain/STEMI.',
    clinicalExamination: 'BP 126/78 mmHg, HR 158 bpm regular, alert, warm, no pulmonary oedema.',
    investigations: [
      { parameter: 'ECG rhythm', siValue: 'Sustained monomorphic VT at 158 bpm (stable)', flag: 'Critical' },
    ],
    options: [
      'Intravenous verapamil 5 mg slow push',
      'Intravenous digoxin 500 µg loading',
      'Intravenous adenosine 18 mg rapid bolus',
      'Intravenous procainamide (Class IIa in ESC 2022 — superior VT termination rate [67% vs 38%] and fewer major cardiac adverse events [9% vs 41%] than IV amiodarone in the PROCAMIO trial!), whereas IV amiodarone is reserved as Class IIb (or preferred when severe HF/acute ischaemia is present); synchronised DC cardioversion remains Class I whenever unstable or as first-line if sedation risk is low',
      'Intravenous magnesium sulfate monotherapy',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'A headline change in the 2022 ESC VA/SCD Guidelines (driven directly by the PROCAMIO randomised trial) is upgrading **IV procainamide to Class IIa** (ahead of **IV amiodarone at Class IIb**!) for haemodynamically tolerated sustained monomorphic VT in patients WITHOUT severe heart failure or acute MI! In PROCAMIO, IV procainamide terminated VT in 67% vs 38% with amiodarone and caused significantly fewer major adverse events (9% vs 41% severe hypotension). Synchronised DC cardioversion remains Class I first-line if unstable or as preferred quick termination when sedation is safe.',
    incorrectOptionExplanations: {
      '0': 'IV verapamil is Class III Harm in ischaemic scar VT.',
      '1': 'Digoxin has no role in terminating monomorphic VT.',
      '2': 'Adenosine only terminates cAMP-mediated RVOT VT in normal hearts, not post-MI scar VT.',
      '3': 'Correct: PROCAMIO / ESC 2022 -> IV procainamide (Class IIa) beats IV amiodarone (Class IIb) in stable sustained monomorphic VT without severe HF/acute MI; DC shock is always Class I!',
      '4': 'IV magnesium is first-line for polymorphic VT / torsades de pointes, not scar-related monomorphic VT.',
    },
    pathophysiology:
      'Procainamide (Class IA) rapidly prolongs ventricular refractory period and slows conduction in the re-entrant scar isthmus with faster onset and less vasodilatory hypotension than polysorbate-80-solubilised IV amiodarone.',
    clinicalManagementImplications:
      'If sedation risk is low, synchronised DC cardioversion is Class I; if choosing pharmacological conversion in stable monomorphic VT without severe HF/acute MI, choose IV procainamide (Class IIa) over IV amiodarone (Class IIb)!',
    examinationPearl:
      'ESC 2022 Stable Monomorphic VT Hierarchy: (1) Synchronised DC shock (Class I if low anaesthetic risk / mandatory if unstable), (2) IV Procainamide (Class IIa — PROCAMIO winner: 67% vs 38%!), (3) IV Amiodarone (Class IIb — preferred if severe HF/shock/acute MI).',
    commonExaminationTrap:
      'Defaulting blindly to IV amiodarone as the #1 drug for stable monomorphic VT and forgetting the 2022 ESC upgrade of IV procainamide (PROCAMIO trial).',
    difficulty: 'Specialist',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2022-va-scd', section: 'Acute management of sustained monomorphic VT (PROCAMIO — procainamide IIa vs amiodarone IIb)' },
      { id: 'aha-acc-hrs-2017-va-scd', section: 'Pharmacological termination of stable monomorphic VT' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Synchronised DC shock (Class I) or IV procainamide (Class IIa per PROCAMIO / ESC 2022) in stable monomorphic VT without severe HF.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-105',
    caseKey: 'ECG_009',
    ecgDomain: 'diagnosis',
    title: 'Brugada vs RBBB + Ventricular Ectopy — Differentiating RBBB-Like VT Morphology Clues in V1 and V6',
    scenarioBody:
      'A 62-year-old man presents with a regular wide-complex tachycardia at 166 bpm exhibiting an RBBB-like pattern (predominantly positive QRS in lead V1; compare linked ECG_009). When applying the classic Brugada Step 4 morphological criteria specifically for an RBBB-like WCT, which specific morphology pair in leads V1 and V6 strongly favours **VENTRICULAR TACHYCARDIA** over SVT with RBBB aberrancy?',
    patientDemographics: '62-year-old male with RBBB-like wide-complex tachycardia',
    medicalHistory: 'Hypertension and remote inferior MI.',
    clinicalExamination: 'BP 114/70 mmHg, HR 166 bpm regular.',
    investigations: [
      { parameter: 'V1 & V6 QRS shapes', siValue: 'Comparing monophasic R / "taller left rabbit ear" in V1 and R/S <1 in V6', flag: 'High' },
    ],
    options: [
      'Triphasic rSR′ ("taller right rabbit ear") in V1 + R/S ratio >1 in V6',
      'Narrow QRS <100 ms in V1 + upright T wave in V6',
      'Pure monophasic R wave, qR complex, or biphasic "taller LEFT rabbit ear" (Rsr′) in lead V1, paired with a deep S wave (R/S ratio <1 or QS) in lead V6',
      'Small r wave with deep S wave in V1 + tall monophasic R wave in V6',
      'Isoelectric flat QRS in V1 with sawtooth flutter waves in V6',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In typical RBBB aberrancy (SVT), septal activation is normal (small initial r in V1 -> triphasic rSR′ where the RIGHT rabbit ear R′ is taller than r) and LV forces remain strong in V6 (R/S >1 in V6). By contrast, in RBBB-morphology **VT**, activation starts in the left ventricle moving continuously rightward toward V1 and away from V6, producing: (1) Monophasic R, qR, or **"taller LEFT rabbit ear" (R > r′)** in V1, AND (2) **R/S ratio <1 (deep S or QS)** in V6!',
    incorrectOptionExplanations: {
      '0': 'Triphasic rSR′ ("taller RIGHT rabbit ear") in V1 + R/S >1 in V6 is the classic signature of SVT with RBBB aberrancy, NOT VT!',
      '1': 'QRS <100 ms is a narrow-complex SVT, not a wide-complex tachycardia.',
      '2': 'Correct: monophasic R, qR, or "taller LEFT rabbit ear" in V1 + R/S <1 (or QS) in V6 strongly confirms VT!',
      '3': 'Deep S in V1 + tall monophasic R in V6 is LBBB morphology, not RBBB morphology.',
      '4': 'Flat V1 with flutter waves does not describe RBBB-like VT.',
    },
    pathophysiology:
      'Left ventricular origin fires rightward from the start of systole (tall initial left peak in V1, absent initial septal r) and progresses away from V6 (producing R/S <1 or QS in V6).',
    clinicalManagementImplications:
      'Combine Brugada Step 4 morphology ("taller left rabbit ear" in V1 + R/S <1 in V6) with clinical history (prior MI) and lead aVR (Vereckei) for rapid bedside VT diagnosis.',
    examinationPearl:
      'Rabbit Ear Rule in V1 (RBBB-like WCT): Taller LEFT ear (Rsr′) or monophasic R/qR in V1 + R/S <1 in V6 = VT! Taller RIGHT ear (rSR′) in V1 + R/S >1 in V6 = favours RBBB aberrancy (though never 100% excludes VT in prior MI!).',
    commonExaminationTrap:
      'Reversing the rabbit ear rule (remember: "Left ear taller = Lethal [VT]"; "Right ear taller = RBBB aberrancy").',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    guidelineIds: [{ id: 'esc-2022-va-scd', section: 'Brugada morphological criteria for RBBB-like WCT' }],
    structuredOverrides: {
      qrsMorphology: 'Monophasic R / taller left rabbit ear in V1 + R/S <1 in V6 = Brugada Step 4 criteria for VT.',
    },
  }),
];
