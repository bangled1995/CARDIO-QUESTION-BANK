/**
 * Phase 7A General Cardiology Question Bank — Batch 15B (GC-0714 to GC-0725)
 * Categories: Electrophysiology and cardiac devices (2), Valvular heart disease (3),
 * Echocardiography principles (3), Advanced cardiac imaging (2), Interventional cardiology (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_15B: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0714',
    batchId: 'phase-7a-batch-15',
    title: 'Pacemaker-mediated tachycardia (PMT / endless-loop tachycardia) vs tracking atrial flutter: diagnosis and magnet/PVARP response',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Pacemaker troubleshooting and timing cycles',
    learningObjective: 'Recognize Pacemaker-Mediated Tachycardia (PMT / endless-loop tachycardia: ventricular-paced tachycardia locked at the Upper Tracking Rate triggered by a PVC with retrograde VA conduction), terminate acutely by magnet application (switching to DOO asynchronous) or extending PVARP, and prevent recurrence by lengthening PVARP or enabling PMT termination algorithms.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '74-year-old man with a dual-chamber DDD pacemaker presenting with sudden palpitations and a regular paced tachycardia at 130 bpm.',
    medicalHistory: 'DDD pacemaker implanted for complete heart block (programmed Upper Tracking Rate 130 bpm, PVARP 250 ms); telemetry shows a single PVC followed immediately by a regular AS–VP paced rhythm locked precisely at 130 bpm.',
    clinicalExamination: 'BP 114/70 mmHg, HR 130 bpm (regular), mild lightheadedness.',
    clinicalVignette:
      'A 74-year-old man with a dual-chamber DDD pacemaker (programmed Upper Tracking Rate 130 bpm, Post-Ventricular Atrial Refractory Period [PVARP] 250 ms) presents with sudden palpitations. Telemetry shows sinus rhythm interrupted by a single premature ventricular contraction (PVC), immediately followed by a regular atrial-sensed, ventricular-paced (AS–VP) wide-complex tachycardia locked precisely at 130 bpm. Placing a clinical magnet over the generator immediately slows the ventricular rate to 85 bpm (DOO), and when the magnet is removed, normal sinus rhythm at 68 bpm resumes. What is the mechanism and definitive programming fix?',
    investigations: [
      { label: 'Telemetry & Magnet Test', value: 'Initiated by PVC -> Regular AS–VP rhythm locked at UTR 130 bpm -> Magnet breaks tachycardia permanently into sinus rhythm 68 bpm', abnormal: true },
    ],
    options: [
      'Pacemaker-mediated tachycardia (PMT / endless-loop tachycardia) caused by retrograde VA conduction of a PVC falling OUTSIDE the 250 ms PVARP and triggering endless ventricular pacing at the UTR; definitively prevented by LENGTHENING the PVARP beyond the retrograde VA conduction time (and enabling PVARP extension after PVC / PMT intervention algorithms)',
      'Atrial flutter with 2:1 ventricular tracking; definitively treated by shortening the PVARP to 150 ms',
      'Lead dislodgement of the RV lead into the coronary sinus requiring emergency lead extraction',
      'Ventricular tachycardia oversensed as atrial activity; treat by lowering atrial sensitivity',
      'Normal sensor-driven rate response requiring deactivation of the ventricular lead',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Pacemaker-Mediated Tachycardia (PMT, or "endless-loop tachycardia") is a classic DDD/VDD tracking arrhythmia:\n1. Initiation: A PVC (or loss of atrial capture / premature atrial beat) conducts RETROGRADELY up the AV node/His bundle to depolarize the atria AFTER the Post-Ventricular Atrial Refractory Period (PVARP, here 250 ms) expires.\n2. Perpetuation: The atrial lead senses this retrograde P wave (AS), triggers a ventricular paced beat (VP) after the programmed AV delay -> which again conducts retrogradely to the atrium -> creating an endless re-entrant loop locked right at the Upper Tracking Rate (130 bpm)!\n3. Classic Magnet Diagnostic Proof: Applying a magnet disables atrial sensing (asynchronous DOO mode), immediately breaking the loop — and upon magnet removal, normal sinus rhythm persists (unlike tracking atrial flutter/AT, which immediately resumes racing at 130 bpm as soon as the magnet is lifted!).\n4. Definitive Fix: LENGTHEN PVARP beyond the measured retrograde VA conduction time (or turn on automatic "PVARP extension after PVC" and PMT termination algorithms) so retrograde P waves fall inside the refractory window and cannot be tracked!',
    incorrectOptionExplanations: {
      '1': 'Tracking atrial flutter would immediately resume racing upon removing the magnet (magnet only pauses tracking temporarily), and shortening PVARP would WORSEN PMT!',
      '2': 'The pacemaker is sensing and pacing normally; this is a classic timing-cycle macro-reentrant circuit, not lead dislodgement.',
      '3': 'PMT is an atrial-sensed, ventricular-paced (AS–VP) macro-reentrant loop using retrograde VA conduction, not VT.',
      '4': 'Sensor-driven tachycardia (AP–VP) shows atrial pacing spikes rather than atrial sensing (AS–VP) and is not terminated permanently by brief magnet placement.',
    },
    pathophysiology:
      'The DDD pacemaker serves as the anterograde limb (AS -> AV delay -> VP) and intact retrograde VA nodal conduction serves as the retrograde limb of an artificial macro-reentrant tachycardia circuit.',
    clinicalReasoning:
      'PVC -> Regular AS–VP locked at Upper Tracking Rate (130 bpm) -> Magnet breaks it permanently -> Pacemaker-Mediated Tachycardia (PMT) -> Fix by LENGTHENING PVARP (> retrograde VA time) + enable post-PVC PVARP extension!',
    clinicalManagementImplications:
      'Also remember the opposite programming pitfall: making PVARP TOO LONG shortens the Total Atrial Refractory Period (TARP = AV delay + PVARP), causing early 2:1 pacemaker Wenckebach/block at high sinus rates during exercise!',
    examinationPearl:
      'PMT (Endless-Loop Tachycardia) Signature: Triggered by PVC -> AS–VP locked at Upper Tracking Rate -> MAGNET BREAKS IT PERMANENTLY (unlike AT/Flutter which returns immediately when magnet removed)! Definitive Fix = LENGTHEN PVARP (> retrograde VA time) + Post-PVC PVARP Extension!',
    commonExaminationTrap:
      'Shortening PVARP (which worsens PMT!) or misdiagnosing PMT as atrial flutter tracking despite permanent termination after brief magnet removal.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-hrs-2018-bradycardia', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0715',
    batchId: 'phase-7a-batch-15',
    title: 'Syncope evaluation (2018 ESC Syncope Guidelines): high-risk features mandating admission and ILR indications',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Syncope risk stratification and implantable loop recorders (ILR)',
    learningObjective: 'Distinguish high-risk cardiac syncope features mandating immediate inpatient monitoring/workup (syncope during exertion or supine, palpitations immediately prior, structural heart disease/CAD/HF, bifascicular block/QTc >460 ms/Brugada/family history of SCD) from classical low-risk vasovagal syncope, and apply Class I indications for Implantable Loop Recorder (ILR) in recurrent unexplained syncope.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '68-year-old woman with three recurrent unexplained abrupt syncopal episodes over 8 months despite normal echo, normal Holter, and normal coronary angiography.',
    medicalHistory: 'Hypertension; three abrupt syncopal falls without prodrome (one causing wrist fracture); LVEF 60%, normal coronary angiogram, resting ECG shows normal sinus rhythm with narrow QRS (92 ms), 72-hour Holter completely unremarkable.',
    clinicalExamination: 'BP 132/78 mmHg (no orthostatic drop), HR 70 bpm, normal cardiac and neurological examination.',
    clinicalVignette:
      'A 68-year-old woman presents after her third abrupt syncopal episode without prodrome over 8 months, resulting in a wrist fracture. Her resting 12-lead ECG (normal sinus rhythm, narrow QRS 92 ms, normal QTc), transthoracic echocardiogram (LVEF 60%, no valve disease), orthostatic blood pressures, carotid sinus massage, coronary angiogram, and 72-hour Holter monitor are all completely normal. Under the 2018 ESC Syncope Guidelines, what is the Class I, Level A next diagnostic test with the highest diagnostic yield?',
    investigations: [
      { label: 'Completed Workup', value: 'Normal ECG (narrow QRS 92 ms), normal echo (LVEF 60%), normal coronaries, negative orthostatics/CSM, normal 72-h Holter', abnormal: false },
    ],
    options: [
      'Repeat a 24-hour Holter monitor monthly for 1 year',
      'Order routine brain MRI, EEG, and carotid duplex ultrasonography',
      'Implant an Implantable Loop Recorder (ILR — Class I, Level A in 2018 ESC Syncope Guidelines) for prolonged continuous multi-year rhythm-symptom correlation in recurrent unexplained syncope with injury/high risk of recurrence',
      'Implant an empirical dual-chamber permanent pacemaker immediately without documented bradyarrhythmia',
      'Perform routine diagnostic invasive electrophysiology study (EPS) despite normal heart and narrow QRS',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Because syncopal episodes occur sporadically (3 times in 8 months), short-term 24–72 h Holter monitoring has <5% diagnostic yield, whereas an IMPLANTABLE LOOP RECORDER (ILR, lasting 3–4 years) achieves a 40–75% symptom-rhythm diagnostic yield! Under the 2018 ESC Syncope Guidelines (Class I, Level A), early ILR implantation is strongly recommended in patients with recurrent unexplained syncope (especially with trauma/absence of prodrome) who do not have a clear immediate ICD/pacemaker indication! Importantly, invasive EPS is NOT indicated (low yield, Class III!) in patients with a structurally normal heart, normal resting ECG (no bifascicular block, no prior MI scar), and no palpitations, and empirical permanent pacing without documented bradycardia or bifascicular block is NOT indicated!',
    incorrectOptionExplanations: {
      '0': '24-hour Holter monitoring is useful ONLY when episodes occur almost daily; for episodes every 2–3 months, Holter yield is <2–5%.',
      '1': 'Brain MRI, EEG, and carotid ultrasound have negligible yield (<1%) in true transient syncope without focal neurological deficits or seizure features (Class III routine ordering).',
      '3': 'Empirical pacing without documented asystole/AV block or bifascicular block + unexplained syncope is inappropriate and fails to treat tachyarrhythmic or hypotensive syncope.',
      '4': 'Invasive EPS has high diagnostic yield mainly in prior MI scar, bifascicular block, or suspected SVT/VT — NOT in structurally normal hearts with completely normal narrow-QRS ECGs.',
    },
    pathophysiology:
      'Intermittent paroxysmal AV block, sinus pauses, or paroxysmal tachyarrhythmias occur unpredictably weeks to months apart, requiring multi-year continuous subcutaneous ECG capture to establish symptom-rhythm correlation.',
    clinicalReasoning:
      'Recurrent abrupt injurious unexplained syncope (3× in 8 mo) + Normal heart/coronaries/narrow ECG + Normal 72-h Holter -> Implantable Loop Recorder (ILR, Class I Level A in 2018 ESC Syncope Guidelines)!',
    clinicalManagementImplications:
      'Contrast this with unexplained syncope + BIFASCICULAR BLOCK (RBBB + LAFB/LPFB or LBBB): in bifascicular block, invasive EPS (to measure HV interval ≥70 ms -> Class I pacemaker!) OR ILR (if EPS negative) is the guideline pathway (and empirical pacing is Class IIb in frail elderly)!',
    examinationPearl:
      '2018 ESC Syncope Yield Rules: Sporadic unexplained syncope + Normal heart/ECG -> IMPLANTABLE LOOP RECORDER (ILR, Class I Level A)! Avoid low-yield routine Brain CT/MRI, EEG, and Carotid Doppler! Reserve EPS for Prior MI scar or Bifascicular Block (HV ≥70 ms -> Class I Pacemaker)!',
    commonExaminationTrap:
      'Ordering carotid duplex ultrasound / brain MRI or empirical permanent pacing instead of an Implantable Loop Recorder in recurrent unexplained syncope with a normal heart and narrow QRS.',
    guidelineIds: [
      { id: 'esc-2018-syncope', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-hrs-2017-syncope', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0716',
    batchId: 'phase-7a-batch-15',
    title: 'Asymptomatic severe aortic stenosis: EARLY TAVR / AVATAR / RECOVERY evidence and high-risk surgical/TAVI triggers',
    category: 'Valvular heart disease',
    subcategory: 'Asymptomatic severe aortic stenosis timing of intervention',
    learningObjective: 'Apply the 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines for asymptomatic severe aortic stenosis: Class I intervention for LVEF <50% or symptoms unmasked on exercise testing; Class IIa for LVEF <55%, very severe AS (Vmax >5.0 m/s or mean gradient ≥60 mmHg), rapid progression (Vmax ≥0.3 m/s/yr with severe calcification), markedly elevated BNP (>3× ULN), or drop in BP ≥20 mmHg on exercise testing (plus evolving EARLY TAVR trial data).',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '64-year-old asymptomatic man with very severe calcific aortic stenosis (Vmax 5.3 m/s, mean gradient 68 mmHg) and LVEF 62%.',
    medicalHistory: 'Active, denies exertional dyspnoea, angina, or syncope; low surgical risk (STS 1.1%); normal coronary arteries; calcific trileaflet AV with Vmax 5.3 m/s, mean gradient 68 mmHg, AVA 0.65 cm², LVEF 62%, BNP 380 ng/L (>3.5× ULN).',
    clinicalExamination: 'BP 134/78 mmHg, HR 68 bpm, late-peaking harsh systolic murmur, absent A2, slow-rising pulse.',
    clinicalVignette:
      'A 64-year-old active man with low surgical risk (STS 1.1%) denies any dyspnoea, chest pain, or presyncope. Echocardiography reveals very severe calcific aortic stenosis with peak velocity (Vmax) 5.3 m/s, mean transvalvular gradient 68 mmHg, AVA 0.65 cm², and LVEF 62%. His serum BNP is 380 ng/L (>3.5× upper limit of normal). Under the 2025 ESC/EACTS and 2020 ACC/AHA Valvular Heart Disease Guidelines (supported by RECOVERY and AVATAR trials), what is the most appropriate management?',
    investigations: [
      { label: 'Echocardiogram & BNP', value: 'Vmax 5.3 m/s (>5.0 m/s), Mean gradient 68 mmHg (≥60), AVA 0.65 cm², LVEF 62%, BNP 380 ng/L (>3× ULN)', abnormal: true },
    ],
    options: [
      'Watchful waiting with annual echocardiograms because asymptomatic severe AS NEVER warrants intervention while LVEF exceeds 50%',
      'Start high-dose atorvastatin 80 mg to regress aortic valve calcification and defer AVR indefinitely',
      'Perform high-intensity maximal Bruce-protocol treadmill testing to confirm whether he can reach Stage 5',
      'Refer for EARLY aortic valve intervention (SAVR preferred at age 64, low surgical risk) because he meets multiple Class IIa/early-intervention criteria for asymptomatic severe AS: VERY SEVERE AS (Vmax >5.0 m/s, mean gradient ≥60 mmHg) AND markedly elevated BNP (>3× ULN) — supported by RECOVERY and AVATAR mortality/event reductions',
      'Start high-dose ACE inhibitor and nitroglycerin to lower the transvalvular gradient',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In ASYMPTOMATIC severe aortic stenosis (Vmax ≥4.0 m/s, MG ≥40 mmHg, AVA ≤1.0 cm²), watchful waiting is NO LONGER appropriate once high-risk prognostic triggers emerge! Under the 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines (reinforced by RECOVERY [Vmax ≥4.5 m/s -> 67% mortality drop with early SAVR!], AVATAR, and EARLY TAVR):\n- CLASS I: LVEF <50% OR symptoms unmasked on exercise testing.\n- CLASS IIa (low procedural risk): (1) VERY SEVERE AS (Vmax >5.0 m/s or mean gradient ≥60 mmHg — MET HERE: Vmax 5.3, MG 68!), (2) Markedly elevated BNP/NT-proBNP (>3× age/sex-corrected ULN — MET HERE!), (3) LVEF <55%, (4) Rapid progression (Vmax increase ≥0.3 m/s/year with severe calcification), or (5) Sustained ≥20 mmHg systolic BP drop on exercise testing!\nBecause this man is 64 years old with low surgical risk, early SAVR is preferred!',
    incorrectOptionExplanations: {
      '0': 'Very severe AS (Vmax >5.0 m/s) with BNP >3× ULN carries a >50–80% 2-year event rate and elevated sudden death risk; RECOVERY and AVATAR proved major survival benefit with early AVR!',
      '1': 'SEAS, SALTIRE, and ASTRONOMER proved statins do NOT slow progression of calcific aortic stenosis (use statins only for general ASCVD risk, not to halt AS).',
      '2': 'Exercise testing is used to unmask symptoms in standard asymptomatic severe AS (Vmax 4.0–4.9 m/s) — he ALREADY meets two independent Class IIa criteria for early AVR (Vmax 5.3 m/s & BNP >3× ULN), and note exercise testing is strictly Class III CONTRAINDICATED in SYMPTOMATIC severe AS!',
      '4': 'Vasodilators do not reverse fixed mechanical calcific valve obstruction and nitroglycerin risks profound syncope/hypotension in critical AS.',
    },
    pathophysiology:
      'Critical afterload (Vmax >5.0 m/s) drives maladaptive myocyte apoptosis, subendocardial ischaemia, and irreversible replacement myocardial fibrosis (elevating BNP >3× ULN) well before overt symptoms or LVEF <50% appear.',
    clinicalReasoning:
      'Asymptomatic low-risk 64-year-old + Very Severe AS (Vmax 5.3 > 5.0 m/s, MG 68 ≥ 60) + BNP >3× ULN -> Early SAVR (Class IIa; RECOVERY/AVATAR)! Remember statins do NOT halt AS progression!',
    clinicalManagementImplications:
      'Note the landmark EARLY TAVR trial (NEJM 2024): in asymptomatic severe AS aged ≥65 years, upfront TAVI significantly reduced the composite of death, stroke, or unplanned cardiovascular hospitalisation vs clinical surveillance (largely driven by rapid unplanned symptomatic progression requiring AVR within 1–2 years).',
    examinationPearl:
      'Asymptomatic Severe AS Intervention Triggers: CLASS I = LVEF <50% OR Exercise-unmasked symptoms! CLASS IIa = Very severe AS (Vmax >5.0 m/s / MG ≥60), LVEF <55%, BNP >3× ULN, Rapid progression (≥0.3 m/s/yr), Exercise SBP drop ≥20 mmHg! Statins do NOT slow AS (SEAS/SALTIRE)!',
    commonExaminationTrap:
      'Deferring AVR in a low-risk patient with Vmax 5.3 m/s and BNP >3× ULN solely because LVEF is 62% and he reports no symptoms.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0717',
    batchId: 'phase-7a-batch-15',
    title: 'Asymptomatic severe chronic aortic regurgitation: updated LVESD (50 mm / >25 mm/m²) and LVEF (≤50–55%) surgical cutoffs',
    category: 'Valvular heart disease',
    subcategory: 'Chronic aortic regurgitation surgical thresholds',
    learningObjective: 'Apply the 2025 ESC/EACTS & 2020 ACC/AHA VHD surgical thresholds in asymptomatic chronic severe aortic regurgitation: Class I for LVEF ≤50% (ESC) / ≤55% (ACC/AHA) OR LVESD >50 mm (OR indexed LVESDi >25 mm/m² — crucial in smaller-stature patients!), and Class IIa for LVESDi >20–22 mm/m² or LVEF ≤55% with low surgical risk.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '52-year-old small-framed woman (BSA 1.50 m²) with asymptomatic chronic severe aortic regurgitation, LVEF 56%, and LVESD 42 mm.',
    medicalHistory: 'Bicuspid aortic valve with chronic severe AR (vena contracta 7 mm, holodiastolic flow reversal in descending aorta); completely asymptomatic (NYHA I), ascending aorta 38 mm; BSA 1.50 m², LVESD 42 mm (LVESDi = 28.0 mm/m²!), LVEF 56%.',
    clinicalExamination: 'BP 142/52 mmHg, HR 68 bpm, early diastolic decrescendo murmur, bounding pulses.',
    clinicalVignette:
      'A 52-year-old small-framed woman (height 152 cm, weight 53 kg, BSA 1.50 m²) has asymptomatic chronic severe aortic regurgitation (vena contracta 7 mm, holodiastolic flow reversal in the descending thoracic aorta). Her resting echocardiogram shows LVEF 56%, LVEDD 60 mm, and LVESD 42 mm (indexed LVESDi = 42 / 1.50 = 28.0 mm/m²). Her ascending aorta is 38 mm. Under the 2025 ESC/EACTS and 2020 ACC/AHA Valvular Heart Disease Guidelines, what is the most appropriate management?',
    investigations: [
      { label: 'Indexed LV Dimensions', value: 'Severe chronic AR, LVEF 56%, absolute LVESD 42 mm (<50 mm), BSA 1.50 m² -> Indexed LVESDi = 28.0 mm/m² (>25 mm/m²!)', abnormal: true },
    ],
    options: [
      'Continue annual observation because absolute LVESD (42 mm) is well below 50 mm and LVEF is 56%',
      'Refer for surgical aortic valve intervention (repair if feasible, or replacement — Class I!) because indexing LVESD to body surface area yields LVESDi 28.0 mm/m², exceeding the mandatory >25 mm/m² threshold (preventing missed severe LV remodelling in small-stature women!)',
      'Start high-dose beta-blockers to slow heart rate to 45 bpm and reduce regurgitant volume',
      'Perform transcatheter aortic valve implantation (TAVI) as first-line Class I therapy for pure native bicuspid AR at age 52',
      'Refer for prophylactic ascending aortic replacement now because the ascending aorta is 38 mm',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'A classic high-yield cardiology board trap is failing to INDEX LV end-systolic diameter (LVESD) to body surface area (BSA) in small-framed patients (especially women)! In a patient with BSA 1.50 m², an absolute LVESD of 42 mm looks reassuringly below 50 mm — YET her indexed LVESDi is 42 / 1.50 = 28.0 mm/m², far surpassing BOTH the Class I (>25 mm/m²) AND emerging Class IIa (>20–22 mm/m²) surgical thresholds in the 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines! Waiting for an absolute LVESD >50 mm in a 1.50 m² woman would mean waiting until LVESDi reaches a catastrophic 33.3 mm/m² with irreversible myocardial fibrosis and postoperative heart failure!',
    incorrectOptionExplanations: {
      '0': 'Relying on unindexed LVESD <50 mm misses severe eccentric LV remodelling in small-BSA patients (LVESDi 28.0 mm/m² >25 mm/m² = Class I surgery!).',
      '2': 'Slowing heart rate to 45 bpm with beta-blockers LENGTHENS diastole and INCREASES aortic regurgitant volume per beat, worsening LV volume overload (avoid unnecessary bradycardic beta-blockade in pure severe AR unless Marfan/aortopathy or HFrEF!).',
      '3': 'Standard TAVI prostheses lack annular calcification to anchor in pure native non-calcific bicuspid AR (high embolisation/PVL risk); surgery is Class I at age 52.',
      '4': 'Ascending aorta 38 mm is well below BAV surgical replacement cutoffs (50–55 mm, or ≥45 mm if already undergoing concomitant AVR for severe AR/AS!).',
    },
    pathophysiology:
      'Chronic severe AR imposes combined LV volume and pressure overload; normalizing end-systolic diameter to BSA accurately reflects true systolic wall stress and impending irreversible contractile failure in smaller individuals.',
    clinicalReasoning:
      'Small woman (BSA 1.50 m²) + Asymptomatic severe AR + LVESD 42 mm -> ALWAYS INDEX! LVESDi = 42/1.50 = 28.0 mm/m² (>25 mm/m²) -> Class I surgical AVR/repair NOW!',
    clinicalManagementImplications:
      'Remember the two subtle ESC vs ACC/AHA LVEF cutoffs in asymptomatic chronic severe AR: ACC/AHA 2020 lowered Class I LVEF to ≤55% (from 50%), while ESC uses ≤50% Class I and ≤55% (or LVESDi >20–22 mm/m²) Class IIa/IIb at low surgical risk!',
    examinationPearl:
      'Asymptomatic Chronic Severe AR Surgical Cutoffs: ALWAYS INDEX LVESD FOR BSA! Class I = LVEF ≤50% (ESC) / ≤55% (ACC/AHA) OR LVESD >50 mm OR LVESDi >25 mm/m²! (Class IIa at low risk if LVESDi >20–22 mm/m² or LVEF ≤55%!) Avoid bradycardic beta-blockers in pure AR (longer diastole = MORE AR)!',
    commonExaminationTrap:
      'Failing to divide LVESD (42 mm) by BSA (1.50 m²) and missing a Class I LVESDi >25 mm/m² indication in a small-stature woman.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0718',
    batchId: 'phase-7a-batch-15',
    title: 'Bioprosthetic valve thrombosis (HALT / clinical BPVT) vs pannus: CT diagnosis and oral VKA anticoagulation reversal',
    category: 'Valvular heart disease',
    subcategory: 'Prosthetic valve dysfunction and thrombosis',
    learningObjective: 'Distinguish clinical bioprosthetic valve thrombosis (BPVT: subacute rise in mean gradient >10 mmHg within 1–24 months post-SAVR/TAVI, thickened hypomobile cusps, low-attenuation HALT <145 HU on 4D cardiac CT) from fibrotic pannus (>200 HU, chronic late onset), and treat haemodynamically stable BPVT FIRST-LINE with oral vitamin K antagonist (warfarin, INR 2–3) anticoagulation (Class I/IIa) rather than immediate redo surgery.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '76-year-old woman 8 months after transfemoral TAVI presenting with worsening dyspnoea and a newly elevated aortic valve mean gradient (38 mmHg vs 9 mmHg post-TAVI).',
    medicalHistory: 'Transfemoral TAVI 8 months ago (discharge mean gradient 9 mmHg); taking aspirin 75 mg alone; now NYHA II–III; afebrile, sterile blood cultures; 4D gated cardiac CT shows hypo-attenuated leaflet thickening (HALT, 75 Hounsfield units) with reduced leaflet motion (RLM) on 2 of 3 cusps.',
    clinicalExamination: 'BP 126/74 mmHg, HR 76 bpm, haemodynamically stable, new grade 3/6 systolic ejection murmur.',
    clinicalVignette:
      'A 76-year-old woman presents 8 months after transfemoral TAVI (baseline post-TAVI mean gradient 9 mmHg) with new NYHA II–III dyspnoea. She is afebrile with sterile blood cultures and normal inflammatory markers. Echocardiography reveals a markedly increased transprosthetic mean gradient of 38 mmHg, DVI 0.21, and thickened restricted cusps. Gated 4D cardiac CT demonstrates hypo-attenuated leaflet thickening (HALT, attenuation 75 Hounsfield units) with reduced leaflet motion (RLM) involving two bioprosthetic cusps. She is haemodynamically stable. Under the 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines, what is the FIRST-LINE treatment?',
    investigations: [
      { label: 'Echo & 4D Cardiac CT', value: 'Mean gradient jumped 9 -> 38 mmHg, DVI 0.21; 4D CT shows HALT (75 HU) + reduced leaflet motion on 2/3 cusps', abnormal: true },
    ],
    options: [
      'Initiate therapeutic oral anticoagulation — vitamin K antagonist (warfarin targeting INR 2.0–3.0; or DOAC as alternative) — which resolves clinical bioprosthetic valve thrombosis and normalizes gradients in >80% of haemodynamically stable patients within 1–3 months (Class I/IIa), avoiding high-risk redo surgery',
      'Perform immediate emergency open surgical explantation of the TAVI prosthesis',
      'Switch aspirin to ticagrelor monotherapy because bioprosthetic thrombosis is strictly platelet-mediated',
      'Administer immediate high-dose intravenous alteplase 100 mg despite haemodynamic stability',
      'Observe without changing aspirin 75 mg because HALT with a 38 mmHg gradient is a benign incidental finding',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'A steep rise in transprosthetic mean gradient (9 -> 38 mmHg) within months to a few years after TAVI or surgical bioprosthetic AVR, paired with thickened restricted leaflets and low-attenuation (<145 HU) hypo-attenuated leaflet thickening (HALT) + reduced leaflet motion (RLM) on 4D cardiac CT, is diagnostic of CLINICAL BIOPROSTHETIC VALVE THROMBOSIS (BPVT)! (By contrast, fibrotic pannus occurs years later, sits subvalvularly, and has high CT attenuation >145–200 HU.) Crucially, unlike structural valve degeneration or pannus (which require re-intervention), clinical BPVT is REVERSIBLE WITH ORAL ANTICOAGULATION! Both 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines recommend initial therapeutic oral anticoagulation with a VKA (warfarin INR 2–3 — or UFH bridge/DOAC) for 3–6 months (Class I/IIa), which restores normal leaflet mobility and baseline gradients in >80–85% of haemodynamically stable patients! (Note: SUBCLINICAL incidental HALT with NORMAL gradient and NO symptoms is NOT routinely anticoagulated — GALILEO showed routine rivaroxaban post-TAVI increased mortality/bleeding!)',
    incorrectOptionExplanations: {
      '1': 'Redo surgery/valve-in-valve TAVI is reserved for haemodynamic instability, structural valve degeneration, pannus, or failure to respond to anticoagulation.',
      '2': 'Bioprosthetic leaflet thrombosis is fibrin/coagulation-driven; antiplatelet agents alone (aspirin/clopidogrel/ticagrelor) fail to dissolve BPVT.',
      '3': 'Systemic fibrinolysis carries ~10–15% stroke/haemorrhage risk and is reserved for obstructive mechanical/bioprosthetic thrombosis with shock/NYHA IV where surgery is prohibitive, NOT stable BPVT.',
      '4': 'While incidental asymptomatic subclinical HALT with NORMAL gradients is observed without routine OAC, CLINICAL BPVT (symptomatic + gradient surge to 38 mmHg!) mandates therapeutic anticoagulation!',
    },
    pathophysiology:
      'Stagnant flow vortices inside the neo-sinuses behind bioprosthetic/TAVI leaflets trigger fibrin-rich leaflet thrombosis (HALT <145 HU), restricting leaflet excursion until endogenous fibrinolysis clears the clot under therapeutic VKA/anticoagulation.',
    clinicalReasoning:
      '8 mo post-TAVI + dyspnoea + gradient jumped 9 -> 38 mmHg + 4D CT HALT (75 HU <145) + RLM + stable = Clinical Bioprosthetic Valve Thrombosis -> First-line Oral Anticoagulation (Warfarin INR 2–3 / DOAC) + repeat echo/CT in 1–3 mo!',
    clinicalManagementImplications:
      'Remember the crucial GALILEO / ATLANTIS exam contrast: routine prophylactic OAC in TAVI patients WITHOUT an AF/OAC indication is Class III (harmful — use single antiplatelet aspirin/clopidogrel alone!), whereas established CLINICAL BPVT (high gradient + HALT + symptoms) IS treated with OAC!',
    examinationPearl:
      'Bioprosthetic Valve Thrombosis (BPVT) vs Pannus vs Subclinical HALT: Clinical BPVT = Subacute ΔP jump (>10 mmHg) + HALT (<145 HU) + Symptoms -> Treat with ORAL ANTICOAGULATION (VKA INR 2–3 -> >80% cure)! Pannus = Late years + Subvalvular + High CT density (>200 HU) -> Re-intervention! Routine OAC post-TAVI without AF/BPVT = Class III (GALILEO)!',
    commonExaminationTrap:
      'Sending stable clinical bioprosthetic valve thrombosis straight to redo surgery, or conversely prescribing routine rivaroxaban to all post-TAVI patients without clinical BPVT or AF.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'eacvi-scct-2020-structural-ct', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['ct', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0719',
    batchId: 'phase-7a-batch-15',
    title: 'Global longitudinal strain (GLS) apical-sparing "cherry-on-top" bullseye pattern in cardiac amyloidosis',
    category: 'Echocardiography principles',
    subcategory: 'Speckle-tracking myocardial strain (GLS) patterns',
    learningObjective: 'Recognize the relative apical-sparing ("cherry-on-top") bullseye plot on 2D speckle-tracking global longitudinal strain (GLS) — severely reduced basal and mid-ventricular longitudinal strain with preserved apical strain (Relative Apical Longitudinal Strain [RALS] ratio >1.0) — as a high-specificity echocardiographic hallmark of cardiac amyloidosis over HCM, Fabry, and hypertensive LVH.',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 75,
    patientDemographics: '75-year-old man with concentric LV wall thickening (16 mm), LVEF 56%, and reduced GLS (−10.5%) showing a striking "cherry-on-top" bullseye map.',
    medicalHistory: 'HFpEF, bilateral carpal tunnel syndrome; ECG shows low QRS voltage despite 16 mm LV wall thickness; speckle-tracking polar map shows basal average strain −5%, mid-ventricular average −8%, apical average −19%.',
    clinicalExamination: 'BP 114/68 mmHg, HR 78 bpm, mild bilateral ankle oedema.',
    clinicalVignette:
      'A 75-year-old man with HFpEF and concentric LV wall thickening (16 mm) undergoes 2D speckle-tracking echocardiography. His LVEF is preserved at 56%, but global longitudinal strain (GLS) is severely impaired at −10.5%. The 17-segment bullseye polar map displays bright red preserved strain at the apex (mean apical LS = −19%) surrounded by pale pink/blue severely impaired mid-ventricular (−8%) and basal (−5%) segments — a classic "cherry-on-top" pattern (Relative Apical Longitudinal Strain = 19 / [5 + 8] = 1.46). Which diagnosis does this strain signature strongly favour?',
    investigations: [
      { label: '2D Speckle-Tracking GLS', value: 'GLS −10.5%; Basal LS −5%, Mid LS −8%, Apical LS −19% (RALS ratio 1.46 >1.0; "cherry-on-top" pattern)', abnormal: true },
      { label: 'ECG & Wall Thickness', value: 'Low QRS voltage in limb leads despite 16 mm concentric LV wall thickening (voltage-mass mismatch)', abnormal: true },
    ],
    options: [
      'Apical hypertrophic cardiomyopathy (Yamaguchi syndrome)',
      'Cardiac amyloidosis (infiltrative pseudohypertrophy causing severe basal-to-mid longitudinal dysfunction with relative apical sparing, RALS >1.0) — prompting immediate monoclonal protein screen (sFLC, SPIE, UPIE) and 99mTc-PYP/DPD/HMDP scintigraphy',
      'Anterior STEMI from proximal LAD occlusion',
      'Athlete heart physiological concentric remodelling',
      'Anderson-Fabry disease isolated to the cardiac apex',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Because amyloid fibrils preferentially infiltrate the basal and mid-ventricular subendocardial longitudinal fibres while sparing the LV apex until late stages, 2D speckle-tracking GLS reveals early severe impairment of global longitudinal strain (even while LVEF remains normal at 56%!) with the signature APICAL-SPARING ("CHERRY-ON-TOP") bullseye pattern! Quantitatively, a Relative Apical Longitudinal Strain ratio (RALS = average apical LS / [average basal LS + average mid LS]) >1.0 (here 19 / 13 = 1.46!) carries ~90% sensitivity and >80% specificity for cardiac amyloidosis vs HCM, hypertensive heart disease, or aortic stenosis. Combined with ECG voltage-to-LV-mass discordance and carpal tunnel history, this triggers the standardized amyloidosis workup (sFLC + serum/urine immunofixation + 99mTc-PYP/DPD/HMDP scintigraphy)!',
    incorrectOptionExplanations: {
      '0': 'Apical HCM (Yamaguchi) shows the EXACT OPPOSITE bullseye pattern: severely reduced APICAL strain ("blue apex") with preserved basal strain!',
      '2': 'Proximal LAD anterior MI severely impairs APICAL and anterior wall strain (not apical sparing!).',
      '3': 'Athlete heart demonstrates normal GLS (−18% to −22%), normal wall thickness (<13–15 mm), and normal diastolic velocities.',
      '4': 'Fabry disease typically exhibits early selective strain impairment in the BASAL INFEROLATERAL segment (matching LGE), not diffuse circumferential basal-to-mid sparing of the apex.',
    },
    pathophysiology:
      'Greater basal-to-mid amyloid fibril deposition and higher local basal wall stress disproportionately obliterate longitudinal subendocardial fibre shortening near the base while sparing apical mechanics.',
    clinicalReasoning:
      'Concentric LVH (16 mm) + low ECG voltage + preserved LVEF (56%) + impaired GLS (−10.5%) with "cherry-on-top" apical sparing (RALS 1.46 >1.0) = Cardiac Amyloidosis!',
    clinicalManagementImplications:
      'Remember that GLS is reported as a NEGATIVE percentage (normal more negative than −18% to −20%; closer to zero = worse systolic function!), and note that severe aortic stenosis + ATTR amyloidosis coexist in ~12–15% of older TAVI patients!',
    examinationPearl:
      'GLS Bullseye Signatures: "Cherry-on-Top" (Red Apex, Pale Base; RALS >1.0) = CARDIAC AMYLOIDOSIS! Blue/Pale Apex (Inverted) = Apical HCM or LAD MI! Isolated Pale Basal Inferolateral = Fabry Disease! Normal GLS is more negative than −18%!',
    commonExaminationTrap:
      'Confusing apical-sparing amyloidosis ("red apex") with apical HCM ("pale/blue apex"), or misreading −10.5% as better than −20%.',
    guidelineIds: [
      { id: 'eacvi-ase-2015-strain-standardization', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'asnc-scmr-2019-amyloidosis-imaging', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['echo', 'cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0720',
    batchId: 'phase-7a-batch-15',
    title: 'Dobutamine stress echocardiography (DSE) in low-flow, low-gradient severe AS with reduced LVEF: true-severe vs pseudo-severe vs no contractile reserve',
    category: 'Echocardiography principles',
    subcategory: 'Low-flow low-gradient aortic stenosis and stress echo',
    learningObjective: 'Interpret low-dose dobutamine stress echocardiography (up to 20 mcg/kg/min) in classical LFLG AS (LVEF <50%, AVA ≤1.0 cm², MG <40 mmHg): flow reserve = ≥20% stroke volume rise; True-severe AS = MG rises ≥40 mmHg (Vmax ≥4.0 m/s) while AVA stays ≤1.0 cm² (Class I AVR!); Pseudo-severe AS = AVA opens >1.0 cm² with MG <40 mmHg (medical HF therapy!); No flow reserve (<20% SV rise) = use CT aortic valve calcium score (≥2,000 AU men / ≥1,200 AU women)!',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '74-year-old man with HFrEF (LVEF 32%), rest AVA 0.80 cm², mean gradient 26 mmHg undergoing low-dose dobutamine stress echocardiography.',
    medicalHistory: 'NYHA III dyspnoea, stroke volume index 28 mL/m²; rest AVA 0.80 cm², Vmax 3.2 m/s, mean gradient 26 mmHg; infused dobutamine 5 -> 10 -> 20 mcg/kg/min.',
    clinicalExamination: 'BP 110/68 mmHg, HR 72 bpm, soft grade 2/6 systolic murmur, bibasal crackles.',
    clinicalVignette:
      'A 74-year-old man with HFrEF (LVEF 32%) and NYHA III dyspnoea has classical low-flow, low-gradient aortic stenosis on resting echo: AVA 0.80 cm², peak velocity 3.2 m/s, mean gradient 26 mmHg, and stroke volume index 28 mL/m². He undergoes low-dose dobutamine stress echocardiography (up to 20 mcg/kg/min). At peak low-dose infusion, his stroke volume rises by +34% (from 54 to 72 mL), LVEF improves to 42%, AVA opens from 0.80 to 1.28 cm², peak velocity increases only to 3.4 m/s, and mean gradient increases only to 29 mmHg. How should this DSE be classified and managed?',
    investigations: [
      { label: 'Rest Echo', value: 'LVEF 32%, SV 54 mL (SVi 28 mL/m²), AVA 0.80 cm², Vmax 3.2 m/s, Mean gradient 26 mmHg', abnormal: true },
      { label: 'Peak Low-Dose DSE (20 mcg/kg/min)', value: 'SV 72 mL (+34% -> flow reserve PRESENT), AVA opens to 1.28 cm² (>1.0 cm²), Vmax 3.4 m/s, Mean gradient 29 mmHg (<40)', abnormal: false },
    ],
    options: [
      'True-severe aortic stenosis with contractile reserve; proceed immediately to Class I SAVR/TAVI',
      'Pseudo-severe aortic stenosis (preserved contractile/flow reserve [SV +34% ≥20%], valve area opens readily to 1.28 cm² [>1.0 cm²] while mean gradient stays <40 mmHg [29 mmHg]) — meaning primary cardiomyopathy is the dominant pathology; optimize quadruple HFrEF GDMT (and CRT if indicated) rather than immediate aortic valve replacement!',
      'Indeterminate study lacking contractile reserve; proceed to high-dose dobutamine 40 mcg/kg/min + atropine',
      'Paradoxical low-flow, low-gradient severe AS requiring emergency balloon valvuloplasty',
      'Severe dynamic LVOT obstruction masquerading as aortic stenosis',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Low-dose dobutamine stress echocardiography (5 -> 10 -> 15 -> MAX 20 mcg/kg/min; NEVER high-dose 40 mcg/kg/min with atropine in severe AS!) cleanly separates the THREE phenotypes of classical LFLG AS (LVEF <50%, AVA ≤1.0 cm², MG <40 mmHg):\n1. TRUE-SEVERE AS (with flow reserve, SV ↑≥20%): Mean gradient jumps to ≥40 mmHg (Vmax ≥4.0 m/s) while AVA STAYS ≤1.0 cm² -> Class I AVR (TAVI/SAVR)!\n2. PSEUDO-SEVERE AS (THIS PATIENT!): Flow reserve is PRESENT (SV ↑+34% ≥20%), and the boosted forward stroke volume pushes the moderately diseased cusps wide open — AVA increases to 1.28 cm² (>1.0 cm²) while mean gradient remains <40 mmHg (29 mmHg)! The primary problem is myocardial failure (moderate AS), NOT critical valve obstruction -> Treat aggressively with quadruple HFrEF GDMT (and monitor AS progression serially) rather than immediate AVR!\n3. ABSENT FLOW RESERVE (SV ↑<20%): DSE is indeterminate -> Order non-contrast CT AORTIC VALVE CALCIUM (AVC) SCORE (severe AS likely if Men ≥2,000 AU, Women ≥1,200 AU) to confirm true-severe AS (AVR still beneficial even without flow reserve — Class IIa)!',
    incorrectOptionExplanations: {
      '0': 'True-severe AS on DSE requires mean gradient rising ≥40 mmHg (Vmax ≥4.0 m/s) with AVA remaining ≤1.0 cm²; here AVA opened to 1.28 cm² and mean gradient remained 29 mmHg.',
      '2': 'Stroke volume rose by +34% (well above the 20% flow-reserve cutoff), and high-dose 40 mcg/kg/min + atropine is unsafe in suspected severe AS (max dose is 20 mcg/kg/min!).',
      '3': 'Paradoxical LFLG AS occurs with PRESERVED LVEF (≥50%), not reduced LVEF 32%.',
      '4': 'Dynamic LVOT obstruction shows a late-peaking dagger-shaped Doppler jet that worsens dramatically (not stays 29 mmHg) on dobutamine.',
    },
    pathophysiology:
      'In pseudo-severe AS, weak LV systolic force cannot fully open moderately sclerotic leaflets at rest, creating a falsely small resting continuity AVA (0.80 cm²) that expands above 1.0 cm² once normal transvalvular flow is restored.',
    clinicalReasoning:
      'Classical LFLG AS (LVEF 32%, AVA 0.80, MG 26) + Low-dose DSE -> SV ↑34% (flow reserve+) + AVA opens to 1.28 (>1.0) + MG stays 29 (<40) = PSEUDO-SEVERE AS -> Optimize HFrEF GDMT, NOT immediate AVR!',
    clinicalManagementImplications:
      'Remember the projected AVA at normal flow rate (250 mL/s) if flow rises modestly (15–20%), and remember CT aortic valve calcium cutoffs (Men ≥2,000 AU, Women ≥1,200 AU) whenever flow reserve is absent or in paradoxical LFLG AS (preserved LVEF)!',
    examinationPearl:
      'Low-Dose DSE (Max 20 mcg/kg/min!) in Classical LFLG AS: Flow reserve = SV ↑≥20%! (1) True-Severe = MG ≥40 + AVA ≤1.0 -> Class I AVR! (2) Pseudo-Severe = AVA >1.0 + MG <40 -> HFrEF GDMT (NO AVR)! (3) No Flow Reserve (SV <20%) -> CT AVC Score (Men ≥2,000 / Women ≥1,200 AU)!',
    commonExaminationTrap:
      'Referring pseudo-severe AS (where AVA opens to 1.28 cm² on DSE) for immediate AVR, or using high-dose 40 mcg/kg/min dobutamine.',
    guidelineIds: [
      { id: 'ase-2020-stress-echo', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'ase-eacvi-2017-aortic-stenosis', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'ct'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0721',
    batchId: 'phase-7a-batch-15',
    title: 'ASE 2025 Right Heart & Pulmonary Hypertension echo: RV-PA coupling (TAPSE/PASP) and RV free-wall strain',
    category: 'Echocardiography principles',
    subcategory: 'Right ventricular systolic function and RV-PA coupling (ASE 2025)',
    learningObjective: 'Apply the 2025 ASE Right Heart & Pulmonary Hypertension Guidelines: assess RV systolic function multidimensionally (TAPSE <17 mm, S\' <9.5 cm/s, FAC <35%, RV free-wall longitudinal strain worse than −20%), evaluate RV-PA coupling via TAPSE/PASP ratio (<0.55 mm/mmHg impaired; <0.32–0.36 severe uncoupling / high mortality in PH & TR), and estimate RA pressure from IVC size/collapsibility (3, 8, or 15 mmHg).',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 80,
    patientDemographics: '62-year-old woman with systemic sclerosis–associated pulmonary arterial hypertension undergoing follow-up TTE.',
    medicalHistory: 'Limited cutaneous systemic sclerosis with PAH; echo shows peak TR velocity 4.0 m/s, dilated IVC 2.4 cm with <50% inspiratory collapse, TAPSE 14 mm, and RV free-wall strain −13%.',
    clinicalExamination: 'BP 108/66 mmHg, HR 90 bpm, JVP 14 cm, loud P2, mild pedal oedema.',
    clinicalVignette:
      'A 62-year-old woman with systemic sclerosis–associated PAH undergoes follow-up transthoracic echocardiography. Peak tricuspid regurgitation velocity (TR Vmax) is 4.0 m/s, the inferior vena cava measures 2.4 cm with <50% inspiratory collapse (estimated RAP = 15 mmHg), TAPSE is 14 mm, and RV free-wall longitudinal strain is −13%. Calculate her estimated pulmonary artery systolic pressure (PASP = 4 × Vmax² + RAP) and her TAPSE/PASP RV–PA coupling ratio under the 2025 ASE Right Heart Guidelines.',
    investigations: [
      { label: 'RV & Doppler Echo', value: 'TR Vmax 4.0 m/s, IVC 2.4 cm with <50% collapse (RAP 15 mmHg), TAPSE 14 mm, RV FWLS −13%', abnormal: true },
    ],
    options: [
      'PASP = 64 mmHg, TAPSE/PASP = 0.22 mm/mmHg (normal RV–PA coupling)',
      'PASP = 79 mmHg (4 × 4.0² + 15), TAPSE/PASP = 0.18 mm/mmHg (14 / 79; severely impaired RV–PA uncoupling, far below the 0.32 mm/mmHg high-risk threshold in ESC/ERS PH guidelines!) alongside impaired TAPSE (<17 mm) and RV free-wall strain (−13%, worse than −20%) — indicating high-risk RV maladaptation requiring treatment escalation',
      'PASP = 55 mmHg, TAPSE/PASP = 0.72 mm/mmHg (preserved coupling)',
      'PASP = 31 mmHg (4 × 4.0 + 15), TAPSE/PASP = 0.45 mm/mmHg',
      'PASP = 95 mmHg, TAPSE/PASP = 0.15 mm/mmHg',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Step-by-step calculation under the 2025 ASE Right Heart & PH Guidelines:\n1. Modified Bernoulli TR gradient = 4 × (TR Vmax)² = 4 × (4.0)² = 4 × 16 = 64 mmHg.\n2. Estimated Right Atrial Pressure (RAP) from IVC: IVC >2.1 cm (2.4 cm) AND collapses <50% -> RAP = 15 mmHg! (Normal IVC ≤2.1 cm & collapses >50% = 3 mmHg; discordant = 8 mmHg.)\n3. Estimated PASP (= RVSP in absence of pulmonic stenosis) = 64 + 15 = 79 mmHg!\n4. Non-invasive RV–PA coupling ratio = TAPSE / PASP = 14 mm / 79 mmHg = 0.18 mm/mmHg!\nUnder BOTH the 2025 ASE Right Heart Guidelines and the 2022 ESC/ERS PH Risk Table, normal TAPSE/PASP is >0.55 mm/mmHg, intermediate risk is 0.19–0.32, and <0.19 mm/mmHg (or <0.32 mm/mmHg) signifies SEVERE RV–PA UNCOUPLING and high 1-year mortality, concordant with impaired TAPSE (<17 mm) and RV free-wall strain (−13%, normal more negative than −20%)!',
    incorrectOptionExplanations: {
      '0': '64 mmHg omits adding RAP (15 mmHg), and 0.22 mm/mmHg is severely abnormal (not normal — normal is >0.55!).',
      '2': 'PASP is 64 + 15 = 79 mmHg (not 55) and TAPSE/PASP is 0.18 (severely uncoupled).',
      '3': '4 × 4.0 forgets to SQUARE velocity (4V², not 4V!).',
      '4': '64 + 15 = 79 mmHg, not 95 mmHg.',
    },
    pathophysiology:
      'TAPSE reflects longitudinal RV contractility while PASP reflects RV afterload; their ratio (TAPSE/PASP) non-invasively approximates the gold-standard invasive Ees/Ea elastance ratio of RV–arterial coupling.',
    clinicalReasoning:
      'PASP = 4(4.0)² + 15 (IVC 2.4 cm, <50% collapse) = 64 + 15 = 79 mmHg! TAPSE/PASP = 14 / 79 = 0.18 mm/mmHg (<0.19 = severe RV–PA uncoupling / high-risk PH)!',
    clinicalManagementImplications:
      'Remember two vital caveats: (1) In severe "free-flowing" torrential tricuspid regurgitation (triangular early-peaking TR jet), the simplified Bernoulli equation UNDERESTIMATES PASP due to rapid RA–RV pressure equalisation! (2) Always exclude pulmonary valve stenosis or RVOT obstruction before equating RVSP to PASP!',
    examinationPearl:
      '2025 ASE Right Heart Benchmarks: Abnormal RV = TAPSE <17 mm, S\' <9.5 cm/s, FAC <35%, RV Free-Wall Strain worse than −20%! IVC RAP = 3 / 8 / 15 mmHg (cutoff 2.1 cm & 50% collapse)! RV–PA Coupling (TAPSE/PASP): Normal >0.55; High-Risk PH <0.19–0.32 mm/mmHg!',
    commonExaminationTrap:
      'Forgetting to add RAP (15 mmHg) to 4V² (64 mmHg) or failing to square TR velocity.',
    guidelineIds: [
      { id: 'ase-2025-right-heart-ph', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0722',
    batchId: 'phase-7a-batch-15',
    title: 'CT radiation dose optimisation in CCTA: prospective ECG triggering, low kVp (80–100 kVp), and heart rate control (<60 bpm)',
    category: 'Advanced cardiac imaging',
    subcategory: 'Coronary CT angiography acquisition physics and dose reduction',
    learningObjective: 'Apply the 2018 SCCT Radiation Optimisation & 2021 SCCT CCTA Performance Guidelines: dramatically lower ionizing radiation dose (<1–3 mSv) using heart rate control (<60 bpm with beta-blockers), PROSPECTIVE ECG-triggered axial (step-and-shoot / high-pitch flash) acquisition rather than retrospective helical gating, lowering tube potential (80–100 kVp in non-obese adults, since dose scales with kVp²!), and minimizing z-axis scan length.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 80,
    patientDemographics: '47-year-old lean woman (BMI 22 kg/m²) referred for coronary CT angiography to exclude anomalous coronary artery and obstructive CAD.',
    medicalHistory: 'Atypical exertional chest pain, regular sinus rhythm (resting HR 82 bpm), BMI 22 kg/m², no asthma or AV block.',
    clinicalExamination: 'BP 118/72 mmHg, HR 82 bpm (regular), BMI 22 kg/m².',
    clinicalVignette:
      'A 47-year-old lean woman (BMI 22 kg/m², regular sinus rhythm at 82 bpm) is referred for coronary CT angiography (CCTA) to exclude an anomalous coronary artery and obstructive CAD. She is concerned about breast and thoracic ionizing radiation exposure. Under the 2018 SCCT Radiation Optimisation and 2021 SCCT CCTA Performance Guidelines, which acquisition protocol achieves the HIGHEST diagnostic image quality at the LOWEST radiation dose (often <1–2 mSv)?',
    investigations: [
      { label: 'Patient Parameters', value: 'Age 47, lean female (BMI 22 kg/m²), regular sinus rhythm HR 82 bpm; no asthma/AV block', abnormal: false },
    ],
    options: [
      'Retrospective ECG-gated helical scanning at 140 kVp across the entire chest from lung apices to diaphragm without heart rate lowering',
      'Administer oral/IV beta-blocker (e.g., metoprolol) to lower regular sinus heart rate to <60 bpm (+ sublingual nitroglycerin to dilate coronaries), use PROSPECTIVE ECG-triggered acquisition (step-and-shoot or high-pitch spiral in mid-diastole) with tight z-axis coverage (carina to cardiac apex), and reduce tube potential to 80–100 kVp (since radiation dose varies roughly with the SQUARE of kVp, while also boosting iodine contrast attenuation!)',
      'Skip sublingual nitroglycerin and beta-blockers and scan at 120 kVp with continuous full-cycle tube current',
      'Perform non-ECG-gated standard pulmonary embolism CTPA instead of gated CCTA to assess coronary arteries',
      'Increase tube potential from 100 to 140 kVp so the scan completes in half the radiation dose',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Modern CCTA radiation reduction (SCCT 2018 & 2021 guidelines) routinely lowers effective dose from historical 15–20 mSv down to 0.5–3 mSv through FOUR multiplicative physics principles:\n1. Heart Rate Control (<60 bpm, regular sinus rhythm via oral/IV metoprolol or ivabradine): Widens the motion-free mid-diastolic diastasis window, enabling PROSPECTIVE ECG triggering (beam ON only during a narrow ~70–80% R–R window — cutting dose by 70–80% vs full-cycle retrospective gating!).\n2. Low Tube Potential (80–100 kVp in lean/non-obese patients BMI <25–30): Radiation dose scales approximately with the SQUARE of tube voltage (kVp²) — dropping from 120 to 100 kVp cuts dose ~30–40%, and dropping to 80 kVp cuts dose >60% while simultaneously moving closer to the 33 keV K-edge of iodine, INCREASING intraluminal coronary contrast brightness!\n3. Sublingual Nitroglycerin (0.4–0.8 mg, Class I unless PDE5i/severe AS/hypotension): Dilates epicardial coronaries ~15–20%, maximizing evaluability.\n4. Tight z-axis scan length (just below carina to 1–2 cm below cardiac apex, avoiding unnecessary lung/breast irradiation)!',
    incorrectOptionExplanations: {
      '0': 'Retrospective gating at 140 kVp across the whole chest delivers an excessive >15–25 mSv dose to radiosensitive breast tissue with motion artifact at HR 82 bpm.',
      '2': 'Omitting nitroglycerin and beta-blockade degrades distal coronary evaluability and forces wide systolic/diastolic padding.',
      '3': 'Non-ECG-gated CTPA suffers severe coronary motion blur and cannot reliably diagnose coronary stenosis.',
      '4': 'Radiation dose is proportional to kVp² — INCREASING kVp from 100 to 140 roughly DOUBLES radiation dose (not halves it)!',
    },
    pathophysiology:
      'Lowering X-ray beam energy toward the 33 keV K-edge of iodine enhances photoelectric absorption (higher coronary HU contrast) while dramatically reducing absorbed patient dose (∝ kVp²), and prospective mid-diastolic triggering keeps the X-ray tube off during >80% of the cardiac cycle.',
    clinicalReasoning:
      'Lean female (BMI 22) needing CCTA -> Beta-blocker to HR <60 bpm + Sublingual NTG + PROSPECTIVE ECG triggering (mid-diastole) + Low kVp (80–100 kVp) + Tight carina-to-apex z-axis -> <1–2 mSv ultra-low dose!',
    clinicalManagementImplications:
      'Remember when RETROSPECTIVE ECG gating IS required: rapid/irregular arrhythmias (uncontrolled AF/frequent ectopy), dynamic 4D valve leaflet motion assessment (e.g., TAVI HALT/RLM!), or functional cine LV/RV volumes when CMR/echo is unavailable.',
    examinationPearl:
      'CCTA Radiation Physics (SCCT 2018/2021): Dose ∝ kVp² (Lower kVp to 80–100 in BMI <30 = massive dose drop + BRIGHTER iodine near 33 keV K-edge)! HR <60 bpm enables PROSPECTIVE triggering (70–80% dose cut vs retrospective)! Always give Sublingual NTG (unless PDE5i / severe AS)!',
    commonExaminationTrap:
      'Choosing retrospective gating at 120–140 kVp for a lean regular-sinus-rhythm patient, or thinking higher kVp lowers radiation dose.',
    guidelineIds: [
      { id: 'scct-2018-radiation-optimization', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'scct-2021-ccta-performance', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['ct'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0723',
    batchId: 'phase-7a-batch-15',
    title: 'Anomalous aortic origin of a coronary artery (AAOCA): malignant interarterial/intramural anomalous LCA vs anomalous RCA',
    category: 'Advanced cardiac imaging',
    subcategory: 'Congenital coronary artery anomalies on CCTA',
    learningObjective: 'Distinguish malignant anomalous aortic origin of the LEFT coronary artery (AAOLCA) arising from the right sinus of Valsalva with an interarterial (between aorta and PA) / slit-like / intramural course (Class I surgical repair EVEN IF ASYMPTOMATIC in 2020 ESC ACHD / 2018 AHA/ACC ACHD!) from benign retroaortic/prepulmonic courses and lower-risk anomalous RCA (operated primarily if ischaemic/symptomatic).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '21-year-old collegiate basketball player with an incidental anomalous left main coronary artery arising from the right sinus of Valsalva with an interarterial intramural course.',
    medicalHistory: 'Mild exertional chest tightness during sprints; CCTA reveals anomalous origin of the left main coronary artery from the right sinus of Valsalva with an acute take-off angle (<45°), slit-like ostium, 8 mm intramural segment within the aortic wall, and interarterial course between the ascending aorta and pulmonary artery.',
    clinicalExamination: 'BP 118/70 mmHg, HR 58 bpm, normal cardiovascular examination.',
    clinicalVignette:
      'A 21-year-old collegiate basketball player with mild exertional chest tightness undergoes coronary CT angiography. It demonstrates an anomalous left main coronary artery originating from the right sinus of Valsalva (AAOLCA) with high-risk anatomical features: an acute take-off angle (<45°), a slit-like proximal ostium, an 8 mm intramural segment travelling inside the anterior aortic wall, and an interarterial course between the ascending aorta and main pulmonary artery. Under the 2020 ESC ACHD and 2018 AHA/ACC ACHD Guidelines, what is the recommended management?',
    investigations: [
      { label: 'Coronary CT Angiography', value: 'Anomalous LMCA from right sinus of Valsalva: slit-like ostium, acute angle <45°, 8 mm intramural + interarterial course between Ao & PA', abnormal: true },
    ],
    options: [
      'Reassure and clear him immediately for competitive basketball because the coronary lumen is free of atherosclerosis',
      'Refer for SURGICAL REPAIR (Class I — typically surgical unroofing of the intramural segment, neo-ostium creation, or translocation) AND restrict competitive/vigorous sports until successful repair and postoperative stress evaluation, because interarterial/intramural AAOLCA carries a substantial risk of exercise-induced sudden cardiac death EVEN WITH NEGATIVE STRESS TESTING',
      'Perform percutaneous drug-eluting stenting of the interarterial intramural left main segment as Class I first-line therapy',
      'Start high-dose atorvastatin and aspirin and repeat CCTA in 5 years',
      'Treat identically to a benign retroaortic anomalous LCx arising from the right sinus',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Anomalous aortic origin of the LEFT coronary artery (AAOLCA) arising from the right sinus of Valsalva with an interarterial/intramural course is one of the top structural causes of sudden cardiac death in young athletes! During vigorous exercise, systolic aortic expansion stretches and laterally compresses the slit-like ostium and intramural coronary tunnel inside the aortic wall, precipitating abrupt massive left main myocardial ischaemia and VF (even when resting or submaximal stress tests are falsely negative!). Therefore, BOTH the 2020 ESC ACHD and 2018 AHA/ACC ACHD Guidelines assign CLASS I / strong surgical indication (surgical unroofing of the intramural tunnel, ostioplasty, or reimplantation — NOT PCI stenting, which fractures under aortic compression!) for AAOLCA with ischaemia/symptoms OR high-risk anatomy (slit-like ostium, intramural course, interarterial path) EVEN IN ASYMPTOMATIC YOUNG PATIENTS! Contrast this with: (a) Anomalous RCA from left sinus (AAORCA — much lower SCD risk -> surgery Class I if ischaemia/symptoms; conservative observation often reasonable if asymptomatic + negative stress imaging!), and (b) Retroaortic anomalous LCx from right sinus (benign variant!).',
    incorrectOptionExplanations: {
      '0': 'Interarterial/intramural AAOLCA is a leading cause of exercise-triggered sudden death in young athletes and requires surgical correction + pre-repair sport restriction.',
      '2': 'Stenting an intramural interarterial left main segment in a 21-year-old carries extreme risks of stent compression, fracture, and fatal thrombosis — surgical unroofing is definitive therapy.',
      '3': 'The ischaemia is mechanical/anatomical dynamic compression, not atherosclerotic plaque.',
      '4': 'A retroaortic anomalous LCx from the right sinus (the most common benign anomaly!) does NOT compress during exercise and does not cause sudden death, unlike interarterial/intramural AAOLCA!',
    },
    pathophysiology:
      'During exercise-induced tachycardia and elevated aortic pulse pressure, aortic root wall distension pinches the obliquely oriented intramural coronary tunnel and slit-like ostium shut, triggering abrupt left main ischaemia and VF.',
    clinicalReasoning:
      'Young athlete + AAOLCA from right sinus + slit-like ostium + intramural + interarterial course -> High SCD risk -> Surgical unroofing (Class I) + restrict competitive sport until repaired & cleared!',
    clinicalManagementImplications:
      'Note that CABG with a LIMA graft WITHOUT ligating the native anomalous vessel frequently fails due to competitive native flow at rest — which is why anatomical SURGICAL UNROOFING (removing the shared aortic-coronary roof) is the preferred surgical technique when an intramural segment exists!',
    examinationPearl:
      'AAOCA Hierarchy on CCTA: (1) Interarterial/Intramural Anomalous LEFT Coronary (AAOLCA) = HIGHEST SCD risk -> SURGICAL UNROOFING (Class I/IIa even if asymptomatic)! (2) Anomalous RCA (AAORCA) = Lower SCD risk -> Surgery if symptomatic/ischaemic; monitor if asymptomatic & negative stress test! (3) Retroaortic LCx = BENIGN!',
    commonExaminationTrap:
      'Clearing an athlete with interarterial/intramural AAOLCA based on a negative stress test, or confusing benign retroaortic LCx with malignant interarterial AAOLCA.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'scct-2014-coronary-reporting', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['ct'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0724',
    batchId: 'phase-7a-batch-15',
    title: 'Invasive coronary physiology: FFR (≤0.80) vs iFR/RFR (≤0.89) and pitfalls of tandem lesions or severe aortic stenosis',
    category: 'Interventional cardiology',
    subcategory: 'Invasive coronary physiology (FFR and non-hyperaemic pressure ratios)',
    learningObjective: 'Apply invasive coronary physiology cutoffs (hyperaemic FFR ≤0.80 vs resting non-hyperaemic iFR/RFR/dPR ≤0.89), recognize that hyperaemic FFR suffers from crosstalk in tandem serial lesions (whereas resting iFR pullback accurately maps individual lesion step-ups!), and recognize that severe AS blunts adenosine hyperaemia (potentially causing false-negative FFR).',
    difficulty: 'Advanced',
    questionType: 'Coronary angiography interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '69-year-old man with stable angina and two serial (tandem) intermediate stenoses in the proximal and mid-LAD.',
    medicalHistory: 'Hypertension, hyperlipidaemia; angiography shows a 60% proximal LAD stenosis and a 65% mid-LAD stenosis separated by 20 mm; distal LAD resting iFR is 0.81 and hyperaemic FFR is 0.72.',
    clinicalExamination: 'BP 128/74 mmHg, HR 66 bpm, undergoing radial angiography.',
    clinicalVignette:
      'A 69-year-old man with stable angina has two tandem (serial) intermediate stenoses in the same vessel: a 60% proximal LAD lesion and a 65% mid-LAD lesion. With a pressure wire positioned in the distal LAD, resting iFR is 0.81 (≤0.89) and adenosine hyperaemic FFR is 0.72 (≤0.80). Why does resting iFR pullback offer a specific physiological advantage over adenosine hyperaemic FFR pullback when deciding whether to stent ONE or BOTH serial lesions?',
    investigations: [
      { label: 'Distal LAD Physiology', value: 'Tandem proximal (60%) + mid-LAD (65%) lesions; Distal iFR 0.81 (≤0.89), Distal FFR 0.72 (≤0.80)', abnormal: true },
    ],
    options: [
      'Hyperaemic FFR pullback completely eliminates hemodynamic interaction between tandem lesions',
      'Under maximal adenosine hyperaemia, flow through BOTH serial lesions drops due to mutual hydraulic crosstalk (each stenosis masks the true hyperaemic gradient of the other until one is stented!), whereas at REST coronary autoregulation maintains constant baseline flow across non-critical stenoses — allowing a resting iFR pullback to accurately map and predict the individual pressure step-up (ΔiFR) of EACH serial lesion before stenting!',
      'Resting iFR requires double-dose intracoronary adenosine infusion to isolate serial lesions',
      'The ischaemic threshold for iFR is ≤0.70 and for FFR is ≤0.90',
      'Whenever two serial lesions exist, FFR and iFR are invalid and both lesions must always be stented empirically',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'First know the exact invasive physiology thresholds (2024 ESC CCS & 2021 ACC/AHA/SCAI Revascularisation Guidelines — Class I, Level A for guiding PCI in intermediate 40–90% non-left-main stenoses without prior ischaemia proof!):\n- Hyperaemic FFR (adenosine/papaverine/regadenoson): Ischaemic ≤0.80 (DEFER/FAME/FAME 2).\n- Non-hyperaemic pressure ratios (iFR, RFR, dPR — NO adenosine needed!): Ischaemic ≤0.89 (DEFINE-FLAIR, iFR-SWEDEHEART).\nNow the classic interventional physiology pearl on SERIAL / TANDEM LESIONS: During maximal hyperaemia (FFR), the downstream stenosis reduces maximal hyperaemic flow across the upstream stenosis (and vice versa) — creating severe HYDRAULIC CROSSTALK that UNDERESTIMATES the true isolated gradient of each lesion until one is stented and FFR is re-measured! In contrast, at REST (iFR), myocardial autoregulation keeps resting coronary flow constant across mild-to-severe serial lesions, minimizing crosstalk so an iFR pullback directly quantifies each individual focal lesion\'s ΔiFR contribution and predicts post-PCI iFR before deploying a single stent!',
    incorrectOptionExplanations: {
      '0': 'Maximal hyperaemia MAXIMIZES serial lesion crosstalk because maximal flow across each stenosis is blunted by the other stenosis!',
      '2': 'iFR (instantaneous wave-free ratio) is a NON-hyperaemic resting index requiring ZERO adenosine (a major practical benefit in asthma/COPD/AV block!).',
      '3': 'Exact thresholds are FFR ≤0.80 and iFR/RFR ≤0.89 (never 0.70 and 0.90!).',
      '4': 'Pullback physiology specifically prevents unnecessary double-vessel/long stenting ("full metal jacket") when one dominant focal lesion accounts for virtually the entire gradient!',
    },
    pathophysiology:
      'Resting coronary autoregulation dilates distal arterioles to keep resting blood flow constant across serial lesions (minimizing crosstalk), whereas adenosine abolishes autoregulation so flow becomes pressure-dependent and serial resistances mutually blunt each other\'s pressure drop.',
    clinicalReasoning:
      'Tandem proximal + mid-LAD lesions (iFR 0.81 ≤0.89, FFR 0.72 ≤0.80) -> Hyperaemic FFR has serial lesion crosstalk; Resting iFR pullback has minimal crosstalk (constant autoregulated resting flow) and maps each lesion\'s focal ΔiFR!',
    clinicalManagementImplications:
      'Always also remember the 3 classic FFR false-negative traps (FFR artificially HIGH / >0.80 despite true stenosis): (1) Inadequate hyperaemia (caffeine <12–24 h, insufficient adenosine), (2) Severe aortic stenosis / acute STEMI culprit microvascular dysfunction, and (3) Severe tandem downstream stenosis or catheter damping!',
    examinationPearl:
      'Invasive Physiology Cutoffs: FFR ≤0.80 | iFR / RFR / dPR ≤0.89! Tandem Serial Lesions: Resting iFR pullback has MINIMAL crosstalk (autoregulation keeps resting flow constant) vs Hyperaemic FFR (high crosstalk — must re-measure after stenting first lesion)!',
    commonExaminationTrap:
      'Swapping the FFR (≤0.80) and iFR (≤0.89) cutoffs, or believing hyperaemic FFR pullback is free of serial lesion crosstalk.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angio', 'haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0725',
    batchId: 'phase-7a-batch-15',
    title: 'Coronary no-reflow phenomenon during primary PCI: microvascular obstruction pathophysiology and intracoronary vasodilator management',
    category: 'Interventional cardiology',
    subcategory: 'Primary PCI complications (coronary no-reflow)',
    learningObjective: 'Recognize coronary no-reflow during primary PCI (abrupt drop to TIMI 0–1 flow immediately after ballooning/stenting despite a patent epicardial stent with no dissection/thrombus), distinguish from epicardial dissection/spasm, and treat immediately via distal microcatheter delivery of intracoronary vasodilators (adenosine, nicardipine/verapamil, nitroprusside, or epinephrine) while avoiding further high-pressure post-dilatation.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '67-year-old man undergoing primary PCI of a heavy-thrombus proximal RCA (or degenerated saphenous vein graft) who abruptly develops TIMI 0–1 slow-flow immediately after stent deployment.',
    medicalHistory: 'Late-presenting inferior STEMI (7 hours from onset); heavy thrombus burden in proximal RCA; immediately after deploying a 4.0 × 28 mm DES, antegrade flow plunges to TIMI 1 with severe chest pain and worsening ST elevation.',
    clinicalExamination: 'BP 96/60 mmHg, HR 86 bpm, recurrent chest pain, 4 mm inferior ST elevation re-appearing.',
    clinicalVignette:
      'A 67-year-old man presenting 7 hours after onset of inferior STEMI undergoes primary PCI of a thrombus-laden proximal RCA. Immediately after deploying a 4.0 × 28 mm DES, angiography confirms a fully expanded patent stent with NO edge dissection and NO proximal thrombus, yet distal contrast clearance stalls abruptly at TIMI 1 flow ("no-reflow"), accompanied by severe chest pain and worsening ST-segment elevation. What is the underlying mechanism and the MOST EFFECTIVE immediate intracoronary intervention?',
    investigations: [
      { label: 'Coronary Angiogram', value: 'Patent expanded proximal RCA stent, NO edge dissection/epicardial spasm, abrupt distal TIMI 1 flow (no-reflow)', abnormal: true },
    ],
    options: [
      'Perform aggressive 24-atm high-pressure post-dilatation across the stent to crush residual plaque',
      'Microvascular obstruction (distal atherothrombotic microembolisation, microvascular spasm, endothelial swelling, and reperfusion injury); advance a microcatheter or dual-lumen catheter into the DISTAL vessel to deliver targeted intracoronary arteriolar vasodilators (adenosine, nitroprusside, nicardipine/verapamil, or low-dose IC epinephrine if hypotensive) alongside GP IIb/IIIa bailout if heavy thrombus persists — AVOIDING unnecessary extra high-pressure post-dilatations!',
      'Administer intracoronary nitroglycerin alone through the guide catheter because nitroglycerin is the most potent microvascular arteriolar dilator',
      'Immediately deploy a second overlapping stent distally into the normal vessel',
      'Administer intravenous protamine immediately to reverse procedural heparin',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Coronary NO-REFLOW (TIMI 0–1 flow or myocardial blush grade 0–1 despite a widely patent epicardial artery free of dissection or spasm) occurs in ~5–15% of primary PCIs (especially late presenters, heavy thrombus, and degenerated saphenous vein grafts!) due to MICROVASCULAR OBSTRUCTION (distal microembolisation of thrombus/lipid debris, intense arteriolar vasospasm, neutrophil plugging, and interstitial oedema). Crucial interventional management points:\n1. First exclude epicardial mimics (edge dissection, intramural haematoma, proximal thrombus, air embolism) using careful angiography/IVUS.\n2. Deliver ARTERIOLAR vasodilators DIRECTLY INTO THE DISTAL CORONARY BED via a microcatheter (ClearWay/Finecross/dual-lumen catheter) — NOT just from the ostial guide catheter where stagnant TIMI 0–1 flow prevents the drug from ever reaching the distal microcirculation!\n3. Effective microvascular vasodilators: Intracoronary ADENOSINE (60–200 µg), NITROPRUSSIDE (50–200 µg — watch BP!), NICARDIPINE/VERAPAMIL (100–200 µg — watch AV block/BP!), or low-dose IC EPINEPHRINE (50–200 µg — particularly valuable in hypotensive no-reflow per COAR trial!).\n4. CRITICAL PHARMACOLOGY PEARL: Intracoronary NITROGLYCERIN dilates EPICARDIAL conduit arteries (>200 µm) but has ALMOST ZERO effect on distal resistance arterioles (<100 µm), so NTG alone does NOT resolve true microvascular no-reflow!',
    incorrectOptionExplanations: {
      '0': 'Aggressive unnecessary high-pressure post-dilatation squeezes more necrotic lipid/thrombus debris downstream ("cheese-grater effect") and severely worsens no-reflow!',
      '2': 'Nitroglycerin dilates large epicardial vessels (treating epicardial spasm) but lacks the enzymes needed in distal <100 µm resistance arterioles to treat microvascular no-reflow — and injecting via the proximal guide during TIMI 0–1 flow fails to reach the distal bed!',
      '3': 'Stenting a normal distal artery does nothing for distal capillary/arteriolar obstruction.',
      '4': 'Reversing heparin with protamine inside a freshly stented thrombus-laden STEMI artery causes instant catastrophic stent thrombosis!',
    },
    pathophysiology:
      'Distal embolisation of friable thrombus and lipid-core debris combined with endothelin/thromboxane microvascular spasm and ischaemia-reperfusion endothelial swelling obstructs <100 µm coronary resistance arterioles.',
    clinicalReasoning:
      'Late STEMI + patent stent + NO dissection + abrupt TIMI 1 flow = Microvascular No-Reflow -> Distal microcatheter delivery of IC arteriolar vasodilators (adenosine, nitroprusside, nicardipine/verapamil, or IC epinephrine if hypotensive)! Remember: NTG does NOT dilate microvessels!',
    clinicalManagementImplications:
      'In degenerated saphenous vein graft (SVG) PCI, distal embolic protection devices (filters) plus direct stenting without aggressive predilatation and prophylactic IC nicardipine/adenosine dramatically reduce no-reflow.',
    examinationPearl:
      'Coronary No-Reflow PCI Pearls: Patent stent + TIMI 0–1 -> Deliver IC ARTERIOLAR vasodilator via DISTAL MICROCATHETER (Adenosine, Nitroprusside, Nicardipine/Verapamil, or IC Epinephrine if hypotensive)! Classic Pharmacology Trap: NITROGLYCERIN only dilates EPICARDIAL vessels — it does NOT dilate distal resistance arterioles (<100 µm)!',
    commonExaminationTrap:
      'Relying on guide-catheter intracoronary nitroglycerin alone or performing aggressive post-dilatation during microvascular no-reflow.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['angio'],
  }),
];
