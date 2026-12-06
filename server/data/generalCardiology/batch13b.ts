/**
 * Phase 7A General Cardiology Question Bank — Batch 13B (GC-0614 to GC-0625)
 * Categories: Arrhythmias (3), Electrophysiology and cardiac devices (3),
 * Valvular heart disease (3), Echocardiography principles (3).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_13B: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0614',
    batchId: 'phase-7a-batch-13',
    title: 'Typical cavotricuspid isthmus-dependent atrial flutter: first-line catheter ablation and identical AF anticoagulation rules',
    category: 'Arrhythmias',
    subcategory: 'Atrial flutter diagnosis, ablation, and thromboembolism prophylaxis',
    learningObjective: 'Recognize typical counter-clockwise cavotricuspid isthmus (CTI)-dependent atrial flutter (sawtooth negative F waves in II, III, aVF; positive in V1; ~300 bpm atrial / 150 bpm 2:1 ventricular rate), recommend first-line CTI catheter ablation (Class I, >95% cure), and apply identical CHA2DS2-VA anticoagulation rules as AF.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 70,
    patientDemographics: '64-year-old man with hypertension and diabetes presenting with persistent regular narrow-complex tachycardia at 150 bpm.',
    medicalHistory: 'Recurrent episodes over 4 months despite bisoprolol; CHA2DS2-VA = 2; no structural valve disease.',
    clinicalExamination: 'BP 126/74 mmHg, HR 150 bpm regular, mild exertional dyspnoea.',
    clinicalVignette:
      'A 64-year-old man with hypertension and type 2 diabetes (CHA2DS2-VA = 2) presents with recurrent symptomatic narrow-complex tachycardia at exactly 150 bpm. His 12-lead ECG reveals regular sawtooth flutter waves at 300 bpm that are negative in leads II, III, and aVF and positive in lead V1, conducting 2:1 to the ventricles. Under the 2019 ESC SVT and 2024 ESC AF guidelines, what is the definitive first-line rhythm treatment and required long-term anticoagulation strategy?',
    investigations: [
      { label: '12-Lead ECG', value: 'Sawtooth negative F waves in II, III, aVF; positive in V1 (atrial rate 300 bpm, 2:1 ventricular rate 150 bpm)', abnormal: true },
    ],
    options: [
      'Typical counter-clockwise cavotricuspid isthmus (CTI)-dependent atrial flutter; recommend first-line CTI radiofrequency catheter ablation (Class I/IIa, >95% curative for flutter) PLUS initiate oral anticoagulation (DOAC) strictly guided by his CHA2DS2-VA score of 2 (identical to AF — and monitor long-term because up to 30–50% of flutter patients subsequently develop atrial fibrillation!)',
      'Oral flecainide monotherapy without any AV nodal blocker because Class IC drugs slow AV conduction',
      'Atrial flutter carries zero thromboembolic risk, so anticoagulation is unnecessary regardless of CHA2DS2-VA score',
      'Permanent single-chamber VVI pacemaker implantation as first-line therapy',
      'Immediate intravenous adenosine 12 mg to permanently cure cavotricuspid isthmus re-entry',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Sawtooth flutter waves at ~300 bpm that are NEGATIVE in inferior leads II, III, and aVF and POSITIVE in lead V1 define TYPICAL COUNTER-CLOCKWISE CAVOTRICUSPID ISTHMUS (CTI)-DEPENDENT ATRIAL FLUTTER (a macro-re-entrant right atrial circuit passing through the narrow CTI between the inferior vena cava and tricuspid annulus). Because CTI catheter ablation has >95% long-term success and low complication risk (far superior to antiarrhythmic drugs, where rate control is notoriously difficult!), it is first-line definitive therapy (Class I after recurrent symptomatic episodes; Class IIa even after the first episode!). Critically: (1) Anticoagulation follows the EXACT SAME CHA2DS2-VA thresholds as atrial fibrillation (and ≥3 weeks anticoagulation or TOE before cardioversion if >48 h!), AND (2) NEVER give Class IC agents (flecainide/propafenone) alone in atrial flutter—they slow the atrial rate from 300 to 200 bpm, enabling lethal 1:1 AV nodal conduction at 200 bpm ("flecainide 1:1 flutter") unless co-prescribed with an AV nodal blocker!',
    incorrectOptionExplanations: {
      '1': 'Class IC monotherapy in atrial flutter slows flutter cycle length and triggers catastrophic 1:1 ventricular conduction (wide-complex tachycardia at 200+ bpm)!',
      '2': 'Atrial flutter carries substantial cardioembolic stroke risk and follows identical CHA2DS2-VA anticoagulation rules as AF (plus 30–50% later develop AF!).',
      '3': 'Pacing does not terminate or cure typical CTI atrial flutter.',
      '4': 'Adenosine causes only transient AV block that UNMASKS flutter waves diagnostically—it does NOT terminate macro-re-entrant atrial flutter.',
    },
    pathophysiology:
      'Macro-re-entry rotates counter-clockwise around the tricuspid annulus through the slow-conducting cavotricuspid isthmus; creating a bidirectional linear ablation line across the CTI permanently interrupts the circuit.',
    clinicalReasoning:
      'Negative sawtooth II/III/aVF + Positive V1 at 300 bpm (2:1 = 150 bpm) -> Typical CTI atrial flutter -> First-line CTI catheter ablation (>95% cure) + DOAC per CHA2DS2-VA = 2 (same as AF) + NEVER Class IC alone!',
    clinicalManagementImplications:
      'Continue anticoagulation long-term after successful CTI ablation in patients with CHA2DS2-VA ≥2 or watch closely for incident AF (30–50% develop AF within 3–5 years!).',
    examinationPearl:
      'Typical Counter-Clockwise Atrial Flutter: Negative sawtooth F waves II/III/aVF + Positive V1 (300 bpm -> 2:1 = 150 bpm)! First-Line Cure = CTI Catheter Ablation (>95% success)! Anticoagulation = IDENTICAL to AF! NEVER give Flecainide/Propafenone alone (triggers 1:1 flutter at 200 bpm)!',
    commonExaminationTrap:
      'Giving flecainide monotherapy without an AV nodal blocker in atrial flutter, or stopping anticoagulation assuming atrial flutter has no stroke risk.',
    guidelineIds: [
      { id: 'esc-2019-svt', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0615',
    batchId: 'phase-7a-batch-13',
    title: 'Torsades de pointes acute management: IV magnesium sulfate, potassium >4.5 mmol/L, and overdrive pacing/isoproterenol',
    category: 'Arrhythmias',
    subcategory: 'Acquired Long QT syndrome and torsades de pointes',
    learningObjective: 'Manage acute acquired drug-induced torsades de pointes (pause-dependent polymorphic VT with QTc >500 ms) immediately with IV magnesium sulfate 2 g (even if serum Mg²⁺ is normal!), withdrawal of QT-prolonging drugs, potassium repletion to 4.5–5.0 mmol/L, and temporary overdrive pacing (or IV isoproterenol if acquired/non-congenital) to abolish pauses—NEVER amiodarone or sotalol.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 70,
    patientDemographics: '74-year-old woman hospitalized for pneumonia treated with clarithromycin and haloperidol developing recurrent runs of polymorphic VT.',
    medicalHistory: 'Baseline bradycardia (HR 48 bpm), serum potassium 3.1 mmol/L, serum magnesium 0.85 mmol/L (normal range), QTc 565 ms.',
    clinicalExamination: 'BP 110/68 mmHg between episodes, recurrent 15-second self-terminating runs of undulating polymorphic VT twisting around the isoelectric line following post-PVC pauses.',
    clinicalVignette:
      'A 74-year-old woman receiving intravenous clarithromycin and haloperidol develops recurrent pause-dependent runs of torsades de pointes (polymorphic VT with twisting QRS axis) on telemetry. Between runs, her sinus rate is 48 bpm, QTc is 565 ms, serum potassium is 3.1 mmol/L, and serum magnesium is normal (0.85 mmol/L). Which immediate therapeutic bundle is Class I recommended?',
    investigations: [
      { label: 'ECG & Electrolytes', value: 'Sinus bradycardia 48 bpm, QTc 565 ms, pause-dependent TdP; K+ 3.1 mmol/L, Mg2+ 0.85 mmol/L (normal)', abnormal: true },
    ],
    options: [
      'Intravenous amiodarone 300 mg bolus followed by continuous infusion',
      'Intravenous sotalol 100 mg infusion to suppress ventricular ectopy',
      'Withhold magnesium sulfate because serum magnesium is normal, and administer oral metoprolol to slow heart rate further',
      'Administer intravenous procainamide 1,000 mg bolus',
      'Immediately STOP clarithromycin and haloperidol, administer INTRAVENOUS MAGNESIUM SULFATE 2 g bolus (Class I even with normal serum Mg²⁺!), aggressively replete serum potassium to 4.5–5.0 mmol/L, and accelerate heart rate to 90–110 bpm via temporary transvenous overdrive pacing (or IV isoproterenol in acquired LQTS without congenital LQTS/CAD) to shorten QT and eliminate pauses',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Acquired drug-induced torsades de pointes (TdP) is classically PAUSE-DEPENDENT ("short–long–short" sequence exacerbated by bradycardia, hypokalaemia, and QT-prolonging drugs like macrolides, antipsychotics, and Class IA/III AADs). Immediate Class I management (2022 ESC VA/SCD Guidelines): (1) Immediate cardioversion if sustained/haemodynamically unstable; (2) STOP ALL offending QT-prolonging drugs; (3) INTRAVENOUS MAGNESIUM SULFATE 2 g bolus (repeated if needed) — Class I REGARDLESS of baseline serum Mg²⁺ level because Mg²⁺ directly suppresses L-type calcium channel early afterdepolarizations (EADs) without necessarily shortening QT!; (4) Replete K+ to 4.5–5.0 mmol/L; and (5) INCREASE HEART RATE to 90–110 bpm via temporary overdrive pacing (or IV isoproterenol strictly in ACQUIRED TdP — NEVER isoproterenol in congenital LQTS!) to abolish pauses and shorten repolarization! NEVER give amiodarone, sotalol, or procainamide—they all further prolong QT and worsen TdP!',
    incorrectOptionExplanations: {
      '0': 'Amiodarone prolongs QT further and is avoided in acquired TdP.',
      '1': 'Sotalol blocks IKr and directly causes/worsens lethal torsades de pointes.',
      '2': 'IV magnesium is Class I EVEN WHEN serum Mg²⁺ is normal, and slowing heart rate further with metoprolol worsens pause-dependent acquired TdP!',
      '3': 'Procainamide (Class IA) prolongs QT (via NAPA metabolite) and worsens torsades de pointes.',
    },
    pathophysiology:
      'Bradycardia and IKr blockade prolong phase 2/3 action potential duration, enabling L-type Ca²⁺ channel reactivation (early afterdepolarizations) during long pauses; IV Mg²⁺ blocks L-type Ca²⁺ inflow while overdrive pacing shortens action potential duration.',
    clinicalReasoning:
      'Clarithromycin + haloperidol + K+ 3.1 + HR 48 + QTc 565 + pause-dependent TdP -> STOP drugs + IV MgSO4 2 g (even though Mg normal!) + K+ to 4.5–5.0 + Overdrive pacing (or IV isoproterenol in acquired TdP); NEVER amiodarone/sotalol/procainamide!',
    clinicalManagementImplications:
      'Always distinguish ACQUIRED pause-dependent TdP (treat by INCREASING HR with pacing/isoproterenol) from CONGENITAL LQTS (where catecholamines/isoproterenol are contraindicated and beta-blockers are Class I, though temporary pacing still helps bradycardia-dependent pauses)!',
    examinationPearl:
      'Acquired Torsades de Pointes Immediate Bundle (2022 ESC Class I): (1) STOP QT drugs, (2) IV MgSO4 2 g (EVEN IF serum Mg normal!), (3) K+ target 4.5–5.0 mmol/L, (4) Temporary Overdrive Pacing (90–110 bpm) or IV Isoproterenol (acquired ONLY, never congenital LQTS)! NEVER give Amiodarone, Sotalol, or Procainamide!',
    commonExaminationTrap:
      'Withholding IV magnesium because serum magnesium is normal, or giving IV amiodarone for polymorphic VT with QTc 565 ms.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0616',
    batchId: 'phase-7a-batch-13',
    title: 'PVC-induced cardiomyopathy: PVC burden >10–15% threshold and catheter ablation for reversible LV dysfunction',
    category: 'Arrhythmias',
    subcategory: 'Premature ventricular complex (PVC)-induced cardiomyopathy',
    learningObjective: 'Recognize PVC-induced cardiomyopathy (high monomorphic PVC burden >10–15% on Holter with otherwise unexplained LV systolic dysfunction) and recommend catheter ablation (Class I, Level B in 2022 ESC VA/SCD) to eliminate PVCs and normalize LVEF.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '54-year-old man with newly diagnosed LV systolic dysfunction (LVEF 36%) and very frequent monomorphic PVCs.',
    medicalHistory: 'Normal coronary angiography, cardiac MRI shows LVEF 36% with ZERO late gadolinium enhancement (no scar); 24-hour Holter shows 26% monomorphic PVC burden (single RVOT morphology: LBBB, inferior axis, V4 transition).',
    clinicalExamination: 'BP 120/74 mmHg, HR 72 bpm with frequent bigeminal ectopic pauses, NYHA class II.',
    clinicalVignette:
      'A 54-year-old man with NYHA class II dyspnoea has newly discovered LV systolic dysfunction (LVEF 36%). Coronary angiography is completely normal, and cardiac MRI shows zero myocardial scar (no LGE). A 48-hour Holter monitor reveals a 26% burden of uniform monomorphic PVCs originating from the right ventricular outflow tract (LBBB morphology, positive QRS in II, III, and aVF). Despite 3 months of bisoprolol and ramipril, his PVC burden remains 24% and LVEF remains 36%. Under the 2022 ESC VA/SCD guidelines, what is the Class I definitive intervention?',
    investigations: [
      { label: 'Holter & CMR', value: '26% monomorphic RVOT PVC burden (LBBB, inferior axis); LVEF 36%, NO coronary disease, NO LGE scar on CMR', abnormal: true },
    ],
    options: [
      'Implant a primary prevention ICD immediately without treating the PVCs',
      'Catheter ablation of the monomorphic RVOT PVC focus (Class I, Level B in 2022 ESC VA/SCD for suspected PVC-induced cardiomyopathy with high monomorphic burden >10–15%), which achieves >85–90% cure and typically restores LVEF completely toward normal within 3–6 months (avoiding unnecessary ICD implantation)',
      'Start high-dose oral flecainide monotherapy as Class I first choice in LVEF 36%',
      'Reassure that PVCs are always benign and never depress LV systolic function',
      'Perform immediate surgical cardiac transplantation listing',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'A sustained monomorphic PVC burden exceeding ~10–15% (and especially >20–24%, here 26%!) can directly induce a completely REVERSIBLE dilated cardiomyopathy ("PVC-induced cardiomyopathy") via chronic electromechanical dyssynchrony and calcium-handling remodelling! Absence of scar on CMR (no LGE) and a single monomorphic RVOT focus (LBBB + positive inferior axis II/III/aVF) predict near-complete LVEF normalization after successful suppression. Under the 2022 ESC VA/SCD Guidelines, CATHETER ABLATION is Class I, Level B recommended as first-line definitive therapy for cardiomyopathy suspected to be caused by frequent predominantly monomorphic PVCs (often curing both PVCs and LV dysfunction so an ICD is never needed!).',
    incorrectOptionExplanations: {
      '0': 'Treat the reversible cause (high PVC burden) first with catheter ablation + GDMT before judging permanent primary prevention ICD need.',
      '2': 'Class IC sodium-channel blockers (flecainide/propafenone) are generally avoided/contraindicated in significant LV dysfunction (LVEF 36%) and structural heart disease (amiodarone or ablation is preferred; ablation is Class I first-line!).',
      '3': 'Chronic PVC burdens >10–15% are a well-established reversible cause of dilated cardiomyopathy.',
      '4': 'PVC-induced cardiomyopathy without CMR scar carries an excellent prognosis with complete LVEF recovery after ablation.',
    },
    pathophysiology:
      'Frequent ventricular ectopy induces beat-to-beat mechanical dyssynchrony, post-extrasystolic calcium overload, and adverse eccentric LV remodelling that fully reverses once sinus synchrony is restored.',
    clinicalReasoning:
      'LVEF 36% + normal coronaries + NO CMR scar + 26% (>10–15%) monomorphic RVOT PVCs (LBBB, inferior axis) refractory to beta-blocker -> PVC-induced cardiomyopathy -> Catheter Ablation (2022 ESC Class I, Level B)!',
    clinicalManagementImplications:
      'Reassess LVEF and 24-hour Holter 3–6 months post-ablation while maintaining HFrEF GDMT.',
    examinationPearl:
      'PVC-Induced Cardiomyopathy (2022 ESC Class I, Level B): Think of it whenever PVC burden >10–15% (esp. >20%) with unexplained LVEF reduction & NO CMR scar! RVOT PVC ECG = LBBB + Inferior Axis (tall R in II, III, aVF)! First-line cure = Catheter Ablation (restores LVEF & avoids ICD)!',
    commonExaminationTrap:
      'Implanting an ICD immediately or dismissing a 26% PVC burden as a bystander rather than the reversible cause of LVEF 36%.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0617',
    batchId: 'phase-7a-batch-13',
    title: 'Primary prevention ICD timing post-myocardial infarction: mandatory 40-day (and 90-day post-revascularisation) waiting rule',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Primary prevention ICD timing after acute myocardial infarction',
    learningObjective: 'Enforce the mandatory 40-day waiting period post-MI (and 90 days post-PCI/CABG) before implanting a primary prevention ICD (DINAMIT / IRIS trials), while distinguishing SECONDARY prevention (sustained VT/VF occurring >48 hours post-MI without reversible cause -> immediate ICD without waiting).',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '61-year-old man 7 days after primary PCI for a large anterior STEMI with discharge LVEF 30%.',
    medicalHistory: 'No sustained ventricular tachycardia or VF beyond the first 48 hours of STEMI; starting quadruple GDMT prior to discharge.',
    clinicalExamination: 'BP 112/68 mmHg, HR 66 bpm, NYHA class II, clinically stable.',
    clinicalVignette:
      'Seven days after successful primary PCI for an anterior STEMI, a 61-year-old man has a pre-discharge echocardiogram showing LVEF 30%. He has had NO sustained VT or VF since day 1 (only brief asymptomatic NSVT on day 1). Quadruple HFrEF GDMT is being initiated. Under the 2022 ESC VA/SCD and AHA/ACC/HRS guidelines (DINAMIT and IRIS trials), when should a PRIMARY prevention ICD be evaluated/implanted?',
    investigations: [
      { label: 'Post-STEMI Day 7 Echo', value: 'LVEF 30%, no late (>48 h) sustained VT/VF; day 7 post-primary PCI', abnormal: true },
    ],
    options: [
      'Implant a permanent primary prevention ICD tomorrow (day 8) prior to hospital discharge',
      'Primary prevention ICD is NOT indicated early (<40 days post-MI) because DINAMIT and IRIS proved early post-MI ICD implantation yields ZERO reduction in all-cause mortality (arrhythmic death reduction is offset by higher non-arrhythmic death); optimize quadruple GDMT and REASSESS LVEF at ≥6 weeks (≥40 days post-MI / 90 days post-revascularisation per ACC/AHA) — implanting an ICD only if LVEF remains ≤35% with NYHA II–III (or ≤30% NYHA I)',
      'Never evaluate for an ICD because LVEF 30% on day 7 always normalizes to 60%',
      'Implant a CRT-D tomorrow regardless of QRS width',
      'Prescribe lifelong prophylactic flecainide 100 mg twice daily for the first 40 days',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In TWO landmark trials—DINAMIT and IRIS—implanting a primary prevention ICD within the first 40 days after acute myocardial infarction showed ZERO all-cause mortality benefit (lower sudden arrhythmic death was completely offset by increased non-arrhythmic cardiac death, plus substantial early stunning/LVEF recovery occurs on GDMT!). Therefore, both ESC (≥6 weeks / ≥40 days post-MI on optimal GDMT) and ACC/AHA (≥40 days post-MI AND ≥90 days post-PCI/CABG) classify routine early primary prevention ICD <40 days post-MI as Class III! Note the crucial contrast: if a patient develops sustained haemodynamically unstable VT/VF >48 HOURS after MI (outside the acute ischaemic phase and not due to re-infarction/electrolytes), that is a SECONDARY prevention Class I indication for ICD WITHOUT waiting 40 days!',
    incorrectOptionExplanations: {
      '0': 'Early primary prevention ICD <40 days post-MI is Class III (DINAMIT/IRIS showed no all-cause survival benefit).',
      '2': 'Many anterior STEMI patients retain LVEF ≤35% at 6–12 weeks and gain major survival benefit from primary prevention ICD (MADIT-II / SCD-HeFT).',
      '3': 'CRT is Class III if QRS <130 ms and is not implanted early post-MI without a pacing indication.',
      '4': 'Flecainide post-MI is strictly Class III (CAST trial doubled arrhythmic mortality!).',
    },
    pathophysiology:
      'Early post-MI myocardial stunning recovers substantially over 6–12 weeks with modern reperfusion and quadruple GDMT, whereas patients who die early despite an ICD predominantly succumb to mechanical pump failure or recurrent infarction.',
    clinicalReasoning:
      'Day 7 post-anterior STEMI + LVEF 30% + NO late (>48 h) VT/VF -> DINAMIT/IRIS -> Wait ≥40 days post-MI (and ≥90 days post-revasc per ACC/AHA) on optimal quadruple GDMT, then repeat echo -> ICD if LVEF remains ≤35%!',
    clinicalManagementImplications:
      'In selected very high-risk early post-MI patients (e.g., LVEF ≤35% with incomplete revascularisation or early risk), a wearable cardioverter-defibrillator (WCD) may be considered as a bridge (Class IIb in ESC, noting VEST trial neutral primary outcome on intention-to-treat).',
    examinationPearl:
      'Post-MI ICD Timing Rules: (1) Primary Prevention -> WAIT ≥40 days post-MI (ESC: ≥6 weeks; ACC/AHA: ≥40 d post-MI & ≥90 d post-revasc) on GDMT [DINAMIT/IRIS = early ICD Class III]! (2) Secondary Prevention (Sustained VT/VF >48 hours post-MI, non-reversible) -> Implant ICD NOW (Class I, do NOT wait 40 days)! (3) VT/VF <48 h of acute STEMI = acute ischaemic trigger (NOT automatic ICD)!',
    commonExaminationTrap:
      'Implanting a primary prevention ICD before hospital discharge on day 7 post-STEMI, or forgetting that VT/VF occurring >48 hours post-MI DOES warrant immediate secondary prevention ICD.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0618',
    batchId: 'phase-7a-batch-13',
    title: 'Bifascicular block and unexplained syncope: electrophysiology study HV interval ≥70 ms pacing indication',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Syncope evaluation and infranodal conduction disease',
    learningObjective: 'Evaluate unexplained syncope in a patient with bifascicular block (RBBB + LAFB/LPFB or LBBB) using an electrophysiology study (HV interval ≥70 ms or pacing-induced infra-Hisian block -> Class I permanent pacemaker) or implantable loop recorder (ILR).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '73-year-old man presenting with two unheralded episodes of syncope causing facial trauma.',
    medicalHistory: 'Preserved LVEF (58%), no coronary artery disease; baseline ECG shows RBBB + left anterior fascicular block (bifascicular block).',
    clinicalExamination: 'BP 132/76 mmHg, HR 64 bpm, no orthostatic drop, normal heart sounds.',
    clinicalVignette:
      'A 73-year-old man with preserved LVEF (58%) presents after two unheralded traumatic syncopal episodes. Resting 12-lead ECG reveals complete right bundle branch block with left anterior fascicular block (bifascicular block) and PR interval 200 ms. Telemetry for 48 hours shows no bradycardia or VT. He undergoes a diagnostic electrophysiology study (EPS): ventricular tachycardia is non-inducible, sinus node recovery time is normal, and the baseline His-to-ventricular (HV) interval measures 82 ms (normal 35–55 ms), with infra-Hisian block provoked by incremental atrial pacing at 130 bpm. Under the 2018 ESC Syncope and 2021 ESC Pacing guidelines, what is the definitive management?',
    investigations: [
      { label: 'ECG & EP Study', value: 'Bifascicular block (RBBB + LAFB); EPS shows baseline HV interval 82 ms (≥70 ms) + infra-Hisian block on atrial pacing', abnormal: true },
    ],
    options: [
      'Reassure without device therapy because 48-hour telemetry was normal and no spontaneous complete heart block was captured',
      'Implant an implantable loop recorder (ILR) first before considering pacing',
      'Start oral midodrine and compression stockings for presumed vasovagal syncope',
      'Implant a permanent dual-chamber pacemaker NOW (Class I, Level B), because in a patient with unexplained syncope and bifascicular block, an EPS demonstrating a baseline HV interval ≥70 ms OR second/third-degree His–Purkinje block during incremental atrial pacing/pharmacological challenge confirms high-risk paroxysmal infranodal AV block',
      'Implant a single-chamber atrial (AAI) pacemaker',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In patients with unexplained syncope and bifascicular block (RBBB + LAFB/LPFB or LBBB) with preserved LVEF (>35–40%), paroxysmal complete infranodal AV block is the prime suspect. Under the 2018 ESC Syncope and 2021 ESC Cardiac Pacing Guidelines, an EPS showing EITHER (1) baseline HV interval ≥70 ms (normal 35–55 ms; ≥100 ms even without syncope!), OR (2) second- or third-degree His–Purkinje (infra-Hisian) block during incremental atrial pacing or pharmacological challenge (ajmaline/procainamide) is a CLASS I, Level B indication for permanent dual-chamber pacemaker implantation! (If EPS is negative, then proceed to an implantable loop recorder [ILR] — Class I; in frail elderly patients with classic cardiac syncope and bifascicular block, empirical pacing is Class IIb).',
    incorrectOptionExplanations: {
      '0': 'A normal 48-hour telemetry strip never excludes paroxysmal infranodal AV block; an HV interval of 82 ms with infra-Hisian block carries high risk of sudden asystole.',
      '1': 'An ILR is indicated AFTER a NEGATIVE EPS (not after a definitively positive EPS with HV 82 ms and infra-Hisian block!).',
      '2': 'Traumatic unheralded syncope with bifascicular block and HV 82 ms is high-risk infranodal cardiac syncope, NOT benign vasovagal syncope.',
      '4': 'AAI pacing is strictly contraindicated in infranodal His–Purkinje conduction disease because atrial impulses will fail to conduct to the ventricles!',
    },
    pathophysiology:
      'Degenerative fibrosis (Lev–Lenègre disease) of the remaining conducting fascicle prolongs infra-Hisian conduction time (HV ≥70 ms) and predisposes to abrupt, unheralded complete heart block without a reliable junctional escape rhythm.',
    clinicalReasoning:
      'Unheralded syncope + bifascicular block + preserved LVEF + EPS showing HV 82 ms (≥70 ms) & infra-Hisian block -> 2021 ESC Pacing Class I permanent dual-chamber pacemaker!',
    clinicalManagementImplications:
      'Remember ALSO: Alternating bundle branch block (documented alternating LBBB and RBBB on consecutive ECGs) is a direct Class I permanent pacemaker indication EVEN WITHOUT syncope or an EPS!',
    examinationPearl:
      'Bifascicular Block + Unexplained Syncope (2018 ESC Syncope / 2021 ESC Pacing): EPS Positive = HV ≥70 ms OR infra-Hisian block on pacing/ajmaline -> Permanent Pacemaker (Class I)! EPS Negative -> Implantable Loop Recorder (Class I)! BONUS: Alternating LBBB/RBBB = Class I Pacemaker EVEN IF ASYMPTOMATIC!',
    commonExaminationTrap:
      'Choosing an ILR after an EPS has ALREADY proved HV ≥70 ms and infra-Hisian block.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2018-syncope', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0619',
    batchId: 'phase-7a-batch-13',
    title: 'ICD programming to minimize inappropriate shocks: high-rate detection (>185–200 bpm) and prolonged detection intervals (MADIT-RIT)',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Evidence-based ICD programming and inappropriate shock reduction',
    learningObjective: 'Apply MADIT-RIT and 2022 ESC VA/SCD programming principles—using prolonged detection duration (e.g., ≥6–12 seconds or 30/40 beats) and higher therapy cut-off rates (≥188–200 bpm) plus antitachycardia pacing (ATP)—to dramatically cut inappropriate/unnecessary shocks and LOWER all-cause mortality.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '62-year-old man receiving a primary prevention dual-chamber ICD for ischaemic cardiomyopathy (LVEF 29%).',
    medicalHistory: 'No prior sustained VT; paroxysmal atrial fibrillation on apixaban and bisoprolol.',
    clinicalExamination: 'BP 118/72 mmHg, HR 64 bpm, uncomplicated ICD implantation completed.',
    clinicalVignette:
      'A 62-year-old man with ischaemic cardiomyopathy (LVEF 29%) and paroxysmal atrial fibrillation has just undergone uncomplicated primary prevention ICD implantation (no prior history of sustained VT). Based on the MADIT-RIT randomized trial and the 2022 ESC VA/SCD guidelines, which ICD tachyarrhythmia detection programming strategy is Class I recommended to prevent unnecessary shocks and reduce mortality?',
    investigations: [
      { label: 'Device Programming Decision', value: 'Primary prevention ICD in LVEF 29% with paroxysmal AF (no prior sustained VT)', abnormal: false },
    ],
    options: [
      'Program a low shock-only zone starting at 150 bpm with rapid 1-second detection so every non-sustained VT or rapid AF run is shocked immediately',
      'Disable antitachycardia pacing (ATP) completely because ATP is less effective than immediate high-energy shocks',
      'Program a HIGH-RATE therapy threshold (≥188–200 bpm) and/or PROLONGED detection duration (e.g., 6–12 seconds or 30/40 intervals before therapy) alongside SVT discriminators and antitachycardia pacing (ATP) in VT zones — which in MADIT-RIT cut inappropriate/unnecessary therapies by >75% AND significantly reduced all-cause mortality by ~55%',
      'Program the lowest possible sensitivity threshold so T-waves are double-counted to guarantee early detection',
      'Disable ventricular fibrillation detection completely in patients with paroxysmal atrial fibrillation',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In the landmark MADIT-RIT trial (1,500 primary prevention ICD patients), conventional "aggressive" fast-detection programming (170 bpm, short 2.5 s delay) delivered far more inappropriate shocks (for rapid AF/SVT) and unnecessary shocks (for self-terminating NSVT!) AND increased mortality compared with EITHER High-Rate programming (≥200 bpm) OR Prolonged-Delay programming (60 s at 170–199 bpm, 12 s at 200–249 bpm), which slashed inappropriate therapies by 76–79% AND reduced all-cause mortality by 44–55%! Accordingly, 2022 ESC VA/SCD Guidelines mandate prolonged detection intervals and high-rate cut-offs (Class I, Level A) plus SVT discriminators and ATP (PainFREE Rx II) in primary prevention ICDs.',
    incorrectOptionExplanations: {
      '0': 'Aggressive low-rate (150 bpm) rapid 1-second shock programming maximizes inappropriate AF shocks and unnecessary shocks for self-terminating NSVT, worsening mortality (MADIT-RIT).',
      '1': 'ATP painlessly terminates ~75–85% of fast monomorphic VT episodes without a painful shock and is Class I recommended.',
      '3': 'T-wave oversensing doubles counted heart rate and is a classic cause of inappropriate ICD shocks—never desired!',
      '4': 'Disabling VF detection defeats the entire life-saving purpose of an ICD.',
    },
    pathophysiology:
      'Many brief runs of NSVT terminate spontaneously within seconds; high-voltage ICD shocks cause direct myocardial stunning/troponin release, sympathetic storm, and severe psychological trauma, explaining why avoiding unnecessary shocks improves survival.',
    clinicalReasoning:
      'Primary prevention ICD + paroxysmal AF -> MADIT-RIT -> Program HIGH-RATE threshold (≥188–200 bpm) + PROLONGED detection delay (6–12 s / 30 of 40 beats) + SVT discriminators + ATP (2022 ESC Class I, Level A)!',
    clinicalManagementImplications:
      'Remember that in SECONDARY prevention patients with documented slower clinical monomorphic VT (e.g., 160 bpm), program a dedicated VT zone 10–20 bpm below the documented VT rate with prolonged detection and multiple ATP bursts.',
    examinationPearl:
      'MADIT-RIT ICD Programming Revolution (2022 ESC Class I, Level A): High-Rate Cut-off (≥188–200 bpm) + Prolonged Detection Duration (30/40 beats or ≥6–12 s) + SVT Discriminators + ATP -> Cuts inappropriate shocks by ~75% AND cuts ALL-CAUSE MORTALITY by ~50%!',
    commonExaminationTrap:
      'Thinking faster/lower-rate ICD shock detection saves more lives—in reality MADIT-RIT proved the exact opposite!',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0620',
    batchId: 'phase-7a-batch-13',
    title: 'Primary severe mitral regurgitation: surgical mitral valve repair (Class I) over replacement and asymptomatic LV triggers',
    category: 'Valvular heart disease',
    subcategory: 'Chronic primary (degenerative) mitral regurgitation surgical timing',
    learningObjective: 'Apply 2025 ESC/EACTS and 2020 ACC/AHA surgical triggers for asymptomatic severe primary MR (LVEF ≤60% or LVESD ≥40 mm = Class I; durable repair >95% at low-risk Heart Valve Centre with AF, PASP >50 mmHg, or LAVI ≥60 mL/m² = Class IIa) and strongly prefer surgical REPAIR over replacement.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '56-year-old asymptomatic man with isolated P2 posterior mitral leaflet flail causing severe primary mitral regurgitation.',
    medicalHistory: 'Exercises daily without symptoms; sinus rhythm; low surgical risk (STS 0.7%).',
    clinicalExamination: 'BP 124/74 mmHg, HR 64 bpm, loud grade 4/6 holosystolic apical murmur radiating to the axilla.',
    clinicalVignette:
      'An asymptomatic 56-year-old man with isolated P2 posterior mitral leaflet flail and severe degenerative primary mitral regurgitation (EROA 0.52 cm², regurgitant volume 78 mL) undergoes surveillance echocardiography. Over 12 months, his LVEF has declined from 68% to 58% and his LV end-systolic diameter (LVESD) has increased from 36 mm to 42 mm (sinus rhythm, PASP 36 mmHg). He is evaluated at a high-volume Heart Valve Centre with >95% repair success for P2 flail. Under both ESC/EACTS and ACC/AHA VHD guidelines, what is the Class I recommendation?',
    investigations: [
      { label: 'Serial Echocardiography', value: 'Isolated P2 flail, severe MR (EROA 0.52 cm², RVol 78 mL), LVEF 58% (≤60%), LVESD 42 mm (≥40 mm)', abnormal: true },
    ],
    options: [
      'Continue conservative watchful waiting until LVEF drops below 50% or NYHA class III dyspnoea develops',
      'Perform transcatheter edge-to-edge repair (M-TEER) as Class I first choice in a low-risk 56-year-old with isolated P2 flail',
      'Perform surgical mechanical mitral valve replacement as first choice over repair because replacement is more durable',
      'Refer for SURGICAL MITRAL VALVE REPAIR NOW (Class I, Level B) — because BOTH LVEF ≤60% (58%) and LVESD ≥40 mm (42 mm) signify early occult LV systolic dysfunction in volume-unloaded primary MR, and surgical repair is strictly Class I preferred over replacement whenever durable repair is expected (especially isolated posterior P2 flail)',
      'Initiate high-dose enalapril to regress the flail posterior mitral leaflet',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Because severe mitral regurgitation offloads the LV into the low-pressure left atrium, a "normal-looking" LVEF of 58% ALREADY represents occult LV systolic dysfunction! Therefore, in ASYMPTOMATIC chronic severe primary MR, BOTH ESC/EACTS and ACC/AHA VHD guidelines set the Class I surgical triggers higher than for other valve lesions: LVEF ≤60% OR LVESD ≥40 mm! Here he crosses BOTH Class I triggers (LVEF 58% AND LVESD 42 mm). Furthermore, SURGICAL MITRAL VALVE REPAIR (preserving the subvalvular apparatus, avoiding lifelong anticoagulation, and yielding superior survival) is Class I preferred over valve replacement—especially for isolated P2 posterior leaflet flail where experienced Heart Valve Centres achieve >95% durable repair! M-TEER in primary MR is reserved for symptomatic patients at HIGH/PROHIBITIVE surgical risk (Class IIa/IIb), NOT low-risk 56-year-olds.',
    incorrectOptionExplanations: {
      '0': 'Waiting until LVEF <50% in severe primary MR causes irreversible postoperative LV failure and drastically worse long-term survival!',
      '1': 'In a low-risk 56-year-old with repairable P2 flail, surgical repair provides complete MR elimination and superior long-term durability; M-TEER in primary MR is for high/prohibitive surgical risk.',
      '2': 'Surgical mitral valve REPAIR is strictly Class I preferred over replacement whenever durable repair is feasible (lower operative mortality, better LV preservation, no prosthesis/anticoagulation risk).',
      '4': 'Vasodilators (ACEi/ARB) do NOT repair a torn chorda/flail P2 leaflet or delay surgery in normotensive primary MR.',
    },
    pathophysiology:
      'Low-impedance regurgitant unloading into the left atrium masks declining intrinsic myocardial contractility until LVEF falls ≤60% or LVESD expands ≥40 mm.',
    clinicalReasoning:
      'Asymptomatic severe primary MR (isolated P2 flail) + LVEF 58% (≤60%) + LVESD 42 mm (≥40 mm) + low surgical risk -> Class I SURGICAL MITRAL VALVE REPAIR NOW!',
    clinicalManagementImplications:
      'Note that even with LVEF >60% and LVESD <40 mm, asymptomatic severe primary MR with new AF, PASP >50 mmHg, or LAVI ≥60 mL/m² (or high-likelihood durable repair at a Heart Valve Centre) carries a Class IIa indication for early surgical repair.',
    examinationPearl:
      'Asymptomatic Severe Primary MR Class I Surgical Triggers (ESC & ACC/AHA): LVEF ≤60% OR LVESD ≥40 mm (higher LVEF cut-off than AS/AR because LA unloading masks LV dysfunction)! Surgical REPAIR beats Replacement (Class I)! M-TEER in Primary MR = High/Prohibitive surgical risk ONLY!',
    commonExaminationTrap:
      'Waiting for LVEF <50% (the AS/AR cut-off) instead of LVEF ≤60% / LVESD ≥40 mm in asymptomatic severe primary MR.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0621',
    batchId: 'phase-7a-batch-13',
    title: 'Mechanical prosthetic valve thrombosis: urgent surgery vs slow low-dose fibrinolysis and strict INR targets',
    category: 'Valvular heart disease',
    subcategory: 'Mechanical heart valve anticoagulation and obstructive valve thrombosis',
    learningObjective: 'Manage obstructive mechanical prosthetic valve thrombosis (emergency surgery Class I for critically ill patients without surgical contraindications vs slow low-dose fibrinolysis if surgery unavailable/high-risk) and apply mechanical valve INR targets (aortic low-risk On-X/bileaflet 2.5 [2.0–3.0]; mitral or high-risk 3.0 [2.5–3.5]).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '54-year-old woman with a mechanical bileaflet mitral valve who stopped warfarin for 10 days presenting with acute pulmonary oedema.',
    medicalHistory: 'Mechanical MVR 4 years ago; INR today is 1.1.',
    clinicalExamination: 'BP 86/56 mmHg, HR 124 bpm, SpO2 88% on oxygen, muffled prosthetic metallic clicks, bilateral alveolar crackles.',
    clinicalVignette:
      'A 54-year-old woman with a mechanical mitral valve who stopped taking warfarin 10 days ago presents with acute pulmonary oedema and hypotension (BP 86/56 mmHg, NYHA class IV, INR 1.1). Urgent TTE and cinefluoroscopy demonstrate an immobile stuck anterior prosthetic leaflet, mean transmitral gradient 26 mmHg, and a large mobile 14 mm obstructive thrombus on TOE. She has NO major contraindications to emergency cardiac surgery and is at a tertiary surgical centre. Under the 2025 ESC/EACTS VHD guidelines, what is the preferred Class I treatment?',
    investigations: [
      { label: 'TOE & Fluoroscopy', value: 'Stuck mechanical mitral leaflet, mean gradient 26 mmHg, large 14 mm mobile obstructive thrombus; INR 1.1; NYHA IV', abnormal: true },
    ],
    options: [
      'Restart oral warfarin 5 mg daily alone and discharge once INR reaches 2.5',
      'Switch from warfarin to apixaban 5 mg twice daily permanently',
      'Start intravenous unfractionated heparin immediately and proceed with EMERGENCY SURGICAL VALVE REPLACEMENT/THROMBECTOMY (Class I, Level C in ESC/EACTS for critically ill NYHA III–IV obstructive left-sided mechanical valve thrombosis with large thrombus ≥10 mm when surgery is immediately available and surgical risk is acceptable — reserving slow-infusion low-dose fibrinolysis for cases where surgery is unavailable, prohibitive risk, or smaller thrombus/ACC-AHA shared pathway)',
      'Perform transcatheter balloon valvuloplasty across the mechanical mitral valve',
      'Administer dual antiplatelet therapy (aspirin + ticagrelor) without anticoagulation',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Obstructive left-sided mechanical valve thrombosis (absent/muffled prosthetic clicks, spiked transvalvular gradient, immobile leaflet on cinefluoroscopy/CT/TOE, subtherapeutic INR) is a life-threatening emergency! Start IV unfractionated heparin immediately. Under ESC/EACTS VHD guidelines, EMERGENCY SURGERY is Class I, Level C recommended for critically ill patients (NYHA III–IV, large mobile thrombus >10 mm) without prohibitive surgical risk when immediately available (whereas slow-infusion, ultra-low-dose fibrinolysis [e.g., tPA 25 mg over 6–25 h, PROMETEE/TROIA protocols] is Class IIa when surgery is unavailable or surgical risk is very high—and ACC/AHA 2020 gives BOTH urgent surgery and slow low-dose fibrinolysis Class I depending on individualized risk/thrombus size/bleeding!). Never use DOACs for mechanical valves (RE-ALIGN / PROACT Xa)!',
    incorrectOptionExplanations: {
      '0': 'Oral warfarin alone takes days to become therapeutic and leaves a critically ill NYHA IV obstructed mitral valve patient to die of shock/embolism.',
      '1': 'DOACs are strictly Class III contraindicated in ALL mechanical prosthetic heart valves (RE-ALIGN & PROACT Xa trials failed with excess valve thrombosis/stroke)!',
      '3': 'Balloon inflation inside a rigid mechanical bileaflet valve fractures/dislodges the prosthetic discs catastrophically.',
      '4': 'Antiplatelets alone cannot lyse or treat obstructive mechanical valve thrombosis.',
    },
    pathophysiology:
      'Subtherapeutic anticoagulation enables fibrin–thrombin thrombus deposition around the mechanical hinge mechanism (higher stasis/thrombogenicity in mitral than aortic position), locking the leaflet closed and acutely obstructing inflow.',
    clinicalReasoning:
      'Stopped warfarin (INR 1.1) + muffled metallic clicks + NYHA IV shock + stuck leaflet + 14 mm large mobile thrombus + surgical centre -> IV UFH + EMERGENCY SURGERY (ESC Class I; slow low-dose tPA if surgery unavailable/high-risk)!',
    clinicalManagementImplications:
      'Once stabilized post-repair/replacement, maintain strict lifelong VKA anticoagulation targeting INR 3.0 (range 2.5–3.5) for a mechanical mitral valve (versus 2.5 [2.0–3.0] for a low-risk modern bileaflet mechanical aortic valve).',
    examinationPearl:
      'Mechanical Valve Thrombosis & Anticoagulation Rules: (1) Suspected stuck valve -> Urgent TTE + Cinefluoroscopy/CT + TOE + Immediate IV UFH! (2) Critically ill / Large thrombus ≥10 mm -> Emergency Surgery (ESC Class I) vs Slow Low-Dose tPA (if surgery unavailable/high-risk; ACC/AHA Class I option)! (3) INR Targets: Bileaflet Mechanical AVR (no RF) = 2.5 (2.0–3.0); Mechanical MVR or AVR + RF = 3.0 (2.5–3.5)! (4) DOACs in Mechanical Valves = STRICT CLASS III!',
    commonExaminationTrap:
      'Attempting balloon valvuloplasty on a mechanical valve, prescribing a DOAC, or using rapid full-dose bolus thrombolysis instead of emergency surgery / slow ultra-low-dose infusion.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'ct'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0622',
    batchId: 'phase-7a-batch-13',
    title: 'Post-TAVI antithrombotic therapy: single antiplatelet therapy (SAPT) vs OAC alone without routine antiplatelet (POPular TAVI)',
    category: 'Valvular heart disease',
    subcategory: 'Antithrombotic therapy after transcatheter aortic valve implantation (TAVI)',
    learningObjective: 'Apply POPular TAVI and GALILEO trial evidence (Class I in 2025 ESC/EACTS VHD): prescribe lifelong SINGLE antiplatelet therapy (SAPT — aspirin 75–100 mg) after TAVI when there is no OAC indication, and ORAL ANTICOAGULATION ALONE (without adding aspirin!) when an OAC indication such as AF exists—strictly avoiding routine DOAC without an OAC indication (GALILEO Class III).',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '79-year-old man with persistent atrial fibrillation (CHA2DS2-VA = 4) who has just undergone uncomplicated transfemoral TAVI.',
    medicalHistory: 'No recent coronary stenting (no PCI within the past 12 months); taking apixaban 5 mg twice daily pre-procedure.',
    clinicalExamination: 'BP 128/72 mmHg, HR 68 bpm, uncomplicated post-TAVI recovery.',
    clinicalVignette:
      'A 79-year-old man with persistent atrial fibrillation (CHA2DS2-VA = 4, taking apixaban 5 mg twice daily) undergoes uncomplicated transfemoral TAVI for severe calcific aortic stenosis. He has had NO recent coronary stenting. Based on the POPular TAVI (Cohort B) trial and the 2025 ESC/EACTS VHD guidelines, what is his optimal post-TAVI antithrombotic regimen?',
    investigations: [
      { label: 'Post-TAVI Profile', value: 'Uncomplicated TAVI + chronic AF (CHA2DS2-VA 4); NO recent coronary PCI', abnormal: false },
    ],
    options: [
      'Apixaban 5 mg twice daily PLUS aspirin 75 mg AND clopidogrel 75 mg (triple therapy) for 6 months',
      'Apixaban 5 mg twice daily PLUS clopidogrel 75 mg daily for 3 months',
      'Stop apixaban and switch to aspirin plus clopidogrel (DAPT) for 6 months',
      'Warfarin targeting INR 3.0–4.0 plus aspirin indefinitely',
      'Oral anticoagulation ALONE (continue apixaban 5 mg twice daily WITHOUT adding aspirin or clopidogrel — Class I, Level A per POPular TAVI Cohort B, which proved OAC alone cuts bleeding significantly without increasing stroke, MI, or CV death)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'The landmark POPular TAVI trial revolutionized post-TAVI antithrombotic guidelines (Class I, Level A in ESC/EACTS VHD): (1) Cohort A (NO baseline OAC indication, no recent PCI): SINGLE antiplatelet therapy (aspirin alone) significantly reduced bleeding compared with DAPT (aspirin + clopidogrel) with non-inferior/lower ischaemic events! (2) Cohort B (ESTABLISHED OAC indication such as AF, no recent PCI — THIS PATIENT!): OAC ALONE (without adding clopidogrel or aspirin!) slashed bleeding (21.7% vs 34.6%, RR 0.63) with zero increase in stroke or CV death! (3) Furthermore, in patients WITHOUT an OAC indication, routine empiric DOAC (rivaroxaban 10 mg + aspirin in GALILEO) INCREASED mortality, thromboembolism, and bleeding -> Class III contraindicated!',
    incorrectOptionExplanations: {
      '0': 'Triple therapy without recent PCI causes severe haemorrhagic complications with zero benefit.',
      '1': 'Adding clopidogrel to OAC post-TAVI significantly increased bleeding without ischaemic protection in POPular TAVI Cohort B.',
      '2': 'Stopping OAC in a patient with AF and CHA2DS2-VA = 4 exposes him to high cardioembolic stroke risk.',
      '3': 'TAVI uses a bioprosthetic valve (not mechanical), so warfarin INR 3.0–4.0 + aspirin causes unnecessary severe bleeding.',
    },
    pathophysiology:
      'Elderly TAVI patients have high baseline bleeding vulnerability (fragility, CKD, Heyde syndrome GI angiodysplasia); adding unnecessary antiplatelets on top of OAC (or DAPT over SAPT) compounds mucosal/vascular bleeding without lowering bioprosthetic valve thrombosis.',
    clinicalReasoning:
      'Post-TAVI + AF (OAC indication) + NO recent PCI -> POPular TAVI Cohort B -> OAC ALONE (apixaban 5 mg BD, NO aspirin/clopidogrel — Class I, Level A)!',
    clinicalManagementImplications:
      'Only if subclinical leaflet thrombosis (HALT/RELM) with elevated gradients (>10–20 mmHg rise) develops on follow-up TTE/4D-CT would therapeutic OAC be initiated in a non-AF TAVI patient.',
    examinationPearl:
      'Post-TAVI Antithrombotic Rules (POPular TAVI & GALILEO — ESC Class I): (1) NO OAC indication (& no recent PCI) = SAPT (Aspirin alone, NOT DAPT)! (2) OAC indication (e.g., AF, no recent PCI) = OAC ALONE (NO aspirin/clopidogrel)! (3) Routine DOAC without OAC indication = CLASS III (GALILEO ↑death & bleeding)!',
    commonExaminationTrap:
      'Adding clopidogrel or aspirin on top of apixaban after TAVI in an AF patient without recent coronary stenting.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0623',
    batchId: 'phase-7a-batch-13',
    title: 'Simplified Bernoulli equation (ΔP = 4v²) assumptions and when full Bernoulli [4(v2² − v1²)] is mandatory',
    category: 'Echocardiography principles',
    subcategory: 'Doppler physics and pressure gradient equations',
    learningObjective: 'Calculate transvalvular pressure gradients using the simplified Bernoulli equation (ΔP = 4v²) and recognize when proximal velocity v1 exceeds 1.5 m/s (requiring full equation ΔP = 4[v2² − v1²] to avoid overestimating aortic stenosis gradient in high-flow states or subaortic stenosis).',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '58-year-old man with severe anaemia (high cardiac output) and moderate calcific aortic stenosis undergoing TTE.',
    medicalHistory: 'Haemoglobin 7.8 g/dL causing elevated proximal LVOT flow velocity.',
    clinicalExamination: 'BP 132/68 mmHg, HR 92 bpm, hyperdynamic circulation, grade 3/6 systolic ejection murmur.',
    clinicalVignette:
      'During echocardiography in a 58-year-old man with hyperdynamic high-output circulation from severe anaemia, pulsed-wave Doppler records an elevated proximal LVOT velocity (v1) of 2.0 m/s, while continuous-wave Doppler across the aortic valve records a peak velocity (v2) of 4.0 m/s. If the sonographer applies the simplified Bernoulli equation (4v2²), they report a peak instantaneous gradient of 64 mmHg. What is the TRUE peak instantaneous transvalvular gradient when properly accounting for proximal velocity v1 using the modified Bernoulli equation ΔP = 4(v2² − v1²)?',
    investigations: [
      { label: 'Doppler Velocities', value: 'Proximal LVOT velocity v1 = 2.0 m/s (>1.5 m/s); Peak AV velocity v2 = 4.0 m/s', abnormal: true },
    ],
    options: [
      '48 mmHg [4 × (4.0² − 2.0²) = 4 × (16 − 4) = 4 × 12 = 48 mmHg], because whenever proximal velocity v1 exceeds 1.5 m/s, omitting v1² significantly OVERESTIMATES the true transvalvular pressure gradient',
      '64 mmHg, because proximal velocity v1 is always ignored regardless of its magnitude',
      '16 mmHg [4 × (4.0 − 2.0)²]',
      '80 mmHg [4 × (4.0² + 2.0²)]',
      '32 mmHg [4 × (4.0 × 2.0)]',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The simplified Bernoulli equation (ΔP = 4v2²) drops proximal velocity v1 ONLY when v1 is ≤1.0–1.5 m/s (since 1.0² is tiny compared with 4.0²). Whenever proximal LVOT velocity v1 EXCEEDS 1.5 m/s (high-output states like anaemia/thyrotoxicosis/AV fistula, significant concurrent aortic regurgitation, or subaortic/LVOT obstruction!), you MUST include v1²: ΔP = 4 × (v2² − v1²) = 4 × (4.0² − 2.0²) = 4 × (16 − 4) = 4 × 12 = 48 mmHg! Omitting v1² (giving 64 mmHg) overestimates the peak gradient by 16 mmHg (33%)! Remember also the common algebraic trap: it is (v2² − v1²), NEVER (v2 − v1)²!',
    incorrectOptionExplanations: {
      '1': 'Ignoring v1 = 2.0 m/s overestimates the gradient by 16 mmHg (64 vs 48 mmHg).',
      '2': 'Classic algebra trap! 4 × (v2 − v1)² = 4 × 2² = 16 mmHg is mathematically wrong; Bernoulli subtracts the SQUARES: 4 × (v2² − v1²) = 48 mmHg!',
      '3': 'Proximal kinetic energy is SUBTRACTED from distal kinetic energy, not added.',
      '4': '4 × (v2 × v1) is not the Bernoulli equation.',
    },
    pathophysiology:
      'By conservation of energy, the convective pressure drop across an orifice equals the net GAIN in fluid kinetic energy per unit volume: ½ρ(v2² − v1²) ≈ 4(v2² − v1²) mmHg.',
    clinicalReasoning:
      'v1 = 2.0 m/s (>1.5 m/s!) & v2 = 4.0 m/s -> Must use ΔP = 4(v2² − v1²) = 4(16 − 4) = 48 mmHg (avoiding simplified 4v2² = 64 mmHg overestimation AND avoiding wrong 4(v2−v1)² = 16 mmHg algebra trap)!',
    clinicalManagementImplications:
      'Also watch for the opposite Doppler pitfall: non-parallel ultrasound beam alignment (angle θ >20°) ALWAYS UNDERESTIMATES peak velocity (by cos θ) and gradient!',
    examinationPearl:
      'Bernoulli Doppler Traps: (1) If proximal v1 >1.5 m/s (high flow, AR, LVOT obstruction) -> MUST use ΔP = 4(v2² − v1²) [NOT 4(v2 − v1)²!]; (2) Non-parallel Doppler angle (>20°) -> UNDERESTIMATES velocity (always interrogate multiple windows including right parasternal!); (3) Pressure recovery in small ascending aorta (<30 mm) -> Doppler overestimates net cath gradient!',
    commonExaminationTrap:
      'Calculating 4(v2 − v1)² = 16 mmHg instead of 4(v2² − v1²) = 48 mmHg, or ignoring v1 when it exceeds 1.5 m/s.',
    guidelineIds: [
      { id: 'ase-eacvi-2017-aortic-stenosis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'eae-ase-2009-valve-stenosis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0624',
    batchId: 'phase-7a-batch-13',
    title: 'Aortic regurgitation severity quantification: pressure half-time <200 ms and holodiastolic descending aortic flow reversal',
    category: 'Echocardiography principles',
    subcategory: 'Chronic and acute aortic regurgitation Doppler assessment',
    learningObjective: 'Apply integrated 2017 ASE severe aortic regurgitation criteria (vena contracta >6 mm, jet width/LVOT ≥65%, EROA ≥0.30 cm², RVol ≥60 mL, PHT <200 ms, and HOLODIASTOLIC flow reversal in the descending thoracic/abdominal aorta with end-diastolic velocity >20 cm/s).',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 80,
    patientDemographics: '61-year-old man with an eccentric bicuspid aortic regurgitation jet undergoing quantitative TTE.',
    medicalHistory: 'Mild exertional fatigue; colour jet hugs the anterior mitral leaflet (making jet width/LVOT ratio difficult to judge).',
    clinicalExamination: 'BP 152/52 mmHg (pulse pressure 100 mmHg), HR 66 bpm, early diastolic decrescendo murmur, Corrigan bounding pulses.',
    clinicalVignette:
      'A 61-year-old man with a bicuspid aortic valve has an eccentric aortic regurgitation jet hugging the anterior mitral leaflet, making colour jet area unreliable. Continuous-wave Doppler of the AR jet demonstrates a dense signal with a steep slope and pressure half-time (PHT) of 165 ms. Pulsed-wave Doppler placed in the proximal descending thoracic aorta from the suprasternal notch demonstrates prominent HOLODIASTOLIC flow reversal with an end-diastolic velocity of 28 cm/s (and holodiastolic flow reversal extending into the abdominal aorta). Under the 2017 ASE Native Regurgitation guidelines, what do these findings confirm?',
    investigations: [
      { label: 'Doppler AR Markers', value: 'AR PHT 165 ms (<200 ms); Holodiastolic flow reversal in descending thoracic & abdominal aorta (EDV 28 cm/s >20 cm/s)', abnormal: true },
    ],
    options: [
      'Mild-to-moderate aortic regurgitation because PHT <200 ms excludes severe AR',
      'Severe aortic regurgitation — confirmed by BOTH a short AR pressure half-time (<200 ms, reflecting rapid diastolic equalization of aortic and LV pressures) AND prominent holodiastolic flow reversal in the descending thoracic/abdominal aorta (end-diastolic velocity >20 cm/s, one of the most specific signs of severe AR even in eccentric jets)',
      'Normal physiological early-diastolic aortic recoil seen in all healthy adults',
      'Severe mitral stenosis causing diastolic reverse flow in the descending aorta',
      'Severe coarctation of the aorta with systolic diastolic runoff',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'When an AR jet is eccentric (wall-hugging along the anterior mitral leaflet or septum, common in bicuspid valves!), colour jet area/width can severely underestimate severity. Two highly specific spectral Doppler markers resolve severity under the 2017 ASE Native Valvular Regurgitation Guidelines: (1) HOLODIASTOLIC FLOW REVERSAL in the descending thoracic aorta (end-diastolic velocity >20 cm/s) and especially in the ABDOMINAL aorta (sensitivity/specificity >90% for severe AR; note brief early-diastolic reversal is normal, whereas HOLODIASTOLIC reversal indicates severe runoff!), and (2) Short AR PRESSURE HALF-TIME <200 ms (severe AR = <200 ms; mild AR = >500 ms — steeper slope reflects rapid fall in aortic diastolic pressure and rapid rise in LV diastolic pressure)!',
    incorrectOptionExplanations: {
      '0': 'For AORTIC REGURGITATION, a SHORTER PHT (<200 ms) means MORE SEVERE AR (opposite of mitral stenosis where a LONGER PHT >220 ms means more severe MS!).',
      '2': 'Healthy individuals may show brief EARLY-diastolic aortic reversal (coronary runoff), NEVER holodiastolic reversal extending to the abdominal aorta with EDV 28 cm/s.',
      '3': 'Mitral stenosis does not cause descending aortic holodiastolic flow reversal.',
      '4': 'Coarctation produces forward continuous diastolic "sawtooth" tail flow across the descending stenosis, NOT retrograde holodiastolic flow reversal.',
    },
    pathophysiology:
      'Large diastolic regurgitant volume across an incompetent aortic valve drains systemic arterial volume backward throughout all of diastole (holodiastolic aortic flow reversal + wide pulse pressure) and rapidly equilibrates Ao–LV pressure (steep CW slope, PHT <200 ms).',
    clinicalReasoning:
      'Eccentric bicuspid AR + PHT 165 ms (<200 ms) + Holodiastolic descending & abdominal aortic flow reversal (EDV 28 cm/s >20 cm/s) + pulse pressure 100 mmHg -> Definite SEVERE Aortic Regurgitation (2017 ASE)!',
    clinicalManagementImplications:
      'Remember the two non-AR mimics of descending aortic holodiastolic flow reversal: a large patent ductus arteriosus (PDA) or a large upper-body arteriovenous fistula/aortopulmonary window; use CMR regurgitant fraction (>30–33% severe) if echo remains discordant.',
    examinationPearl:
      '2017 ASE Severe Aortic Regurgitation Cut-offs: VCW >6 mm, Jet/LVOT ≥65%, EROA ≥0.30 cm², RVol ≥60 mL, PHT <200 ms (remember: shorter PHT = WORSE AR; longer PHT = WORSE MS!), and HOLODIASTOLIC flow reversal in descending/abdominal aorta (EDV >20 cm/s)!',
    commonExaminationTrap:
      'Confusing PHT direction between MS (>220 ms severe) and AR (<200 ms severe), or mistaking brief early-diastolic aortic reversal for holodiastolic reversal.',
    guidelineIds: [
      { id: 'ase-2017-native-regurgitation', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0625',
    batchId: 'phase-7a-batch-13',
    title: 'Agitated saline ("bubble") echocardiography: immediate (<3 beats) intracardiac PFO/ASD vs delayed (>3–5 beats) pulmonary AVM',
    category: 'Echocardiography principles',
    subcategory: 'Contrast agitated saline bubble study interpretation',
    learningObjective: 'Differentiate intracardiac right-to-left shunting (PFO/ASD: bubbles appear in LA/LV within 1–3 cardiac cycles of RA opacification, accentuated by Valsalva release) from intrapulmonary arteriovenous shunting (pulmonary AVM / hepatopulmonary syndrome: delayed appearance after ≥4–5 cardiac cycles entering directly from pulmonary veins).',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 70,
    patientDemographics: '44-year-old woman with hereditary haemorrhagic telangiectasia (Osler–Weber–Rendu) and platypnoea–orthodeoxia.',
    medicalHistory: 'Recurrent epistaxis, mucocutaneous telangiectasias, resting SpO2 94% supine dropping to 87% upright.',
    clinicalExamination: 'BP 118/72 mmHg, HR 76 bpm, subtle lip telangiectasias, normal heart sounds.',
    clinicalVignette:
      'A 44-year-old woman with hereditary haemorrhagic telangiectasia (Osler–Weber–Rendu syndrome) and platypnoea–orthodeoxia (SpO2 94% supine -> 87% standing) undergoes an agitated saline contrast ("bubble") echocardiogram via a right antecubital vein. Following full opacification of the right atrium and right ventricle, NO microbubbles appear in the left heart during the first 3 cardiac cycles (even with Valsalva release). However, on the 6th cardiac cycle, dense showers of microbubbles pour steadily into the left atrium directly from the right lower pulmonary vein. What is the most likely anatomic site of the shunt?',
    investigations: [
      { label: 'Agitated Saline Bubble Echo', value: 'Zero bubbles in LA during beats 1–3; dense bubbles entering LA from right lower pulmonary vein on beat 6', abnormal: true },
    ],
    options: [
      'Patent foramen ovale (PFO) requiring immediate percutaneous PFO closure',
      'Secundum atrial septal defect with bidirectional shunting',
      'Intrapulmonary right-to-left shunt (pulmonary arteriovenous malformation [PAVM] — classic in hereditary haemorrhagic telangiectasia), characterized by DELAYED left-heart microbubble opacification (≥4–5 cardiac cycles after RA opacification) emerging directly from the pulmonary veins rather than across the interatrial septum',
      'Persistent left superior vena cava draining into the coronary sinus (would opacify the dilated coronary sinus BEFORE the right atrium when injected via the left arm)',
      'Normal study because agitated saline microbubbles routinely traverse healthy pulmonary capillaries',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Agitated saline microbubbles (~20–50 µm) are normally filtered and destroyed completely by healthy pulmonary capillaries (~8–10 µm), so ZERO bubbles normally reach the left heart! Timing and site of left-heart arrival pinpoint the shunt: (1) EARLY appearance (within 1–3 cardiac cycles of RA opacification, crossing the interatrial septum, classically provoked upon Valsalva RELEASE) = INTRACARDIAC shunt (PFO or ASD); (2) DELAYED appearance (after ≥4–5 cardiac cycles, streaming directly out of the PULMONARY VEINS) = INTRAPULMONARY shunt (Pulmonary Arteriovenous Malformation [PAVM] in HHT / Osler–Weber–Rendu, or Hepatopulmonary Syndrome in cirrhosis!). Next step here is chest CT pulmonary angiography and transcatheter coil/plug embolization of the PAVM (NOT PFO closure!) to prevent paradoxical stroke and brain abscess.',
    incorrectOptionExplanations: {
      '0': 'PFO/ASD bubbles cross the interatrial septum IMMEDIATELY within 1–3 beats of RA opacification, not beat 6 from a pulmonary vein.',
      '1': 'An ASD shunts immediately across the interatrial septum (beats 1–3).',
      '3': 'Persistent LSVC is diagnosed by LEFT arm injection opacifying a dilated coronary sinus FIRST before entering the right atrium.',
      '4': 'Normal healthy pulmonary capillaries completely trap agitated saline microbubbles (unlike transpulmonary ultrasound enhancing agents like SonoVue/Definity!).',
    },
    pathophysiology:
      'Abnormal direct pulmonary artery-to-pulmonary vein communications bypass the 8–10 µm capillary sieve, permitting delayed transit of microbubbles (and unoxygenated venous blood/septic emboli) into the pulmonary veins after 4–6 cardiac cycles.',
    clinicalReasoning:
      'HHT (Osler–Weber–Rendu) + platypnoea–orthodeoxia + bubble echo showing DELAYED (beat 6) bubbles pouring from right lower pulmonary vein -> Pulmonary AVM (intrapulmonary shunt) -> Chest CTA + transcatheter embolization!',
    clinicalManagementImplications:
      'Bonus board pearl: if a bubble study is injected via the LEFT antecubital vein and opacifies a dilated coronary sinus BEFORE the right atrium, that confirms a persistent left superior vena cava (PLSVC)!',
    examinationPearl:
      'Agitated Saline Bubble Echo Timing Rules: (1) Beats 1–3 across septum (accentuated by Valsalva RELEASE) = Intracardiac Shunt (PFO / ASD); (2) Beats ≥4–6 streaming from Pulmonary Veins = Intrapulmonary Shunt (Pulmonary AVM in HHT, or Hepatopulmonary Syndrome in cirrhosis); (3) Left-arm injection filling dilated Coronary Sinus FIRST = Persistent Left SVC!',
    commonExaminationTrap:
      'Confusing delayed intrapulmonary shunting (beat 6 from pulmonary veins) with a PFO and referring the patient for an unnecessary PFO closure device.',
    guidelineIds: [
      { id: 'ase-eacvi-2015-chamber-quantification', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo', 'ct'],
  }),
];
