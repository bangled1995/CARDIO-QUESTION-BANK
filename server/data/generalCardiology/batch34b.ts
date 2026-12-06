import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const BATCH_34B_QUESTIONS: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1664',
    batchId: 'phase-7a-batch-34',
    title: 'Typical cavotricuspid isthmus-dependent atrial flutter: ablation efficacy and anticoagulation rules',
    category: 'Arrhythmias',
    subcategory: 'Atrial flutter management',
    learningObjective: 'Recognise typical counterclockwise atrial flutter on ECG, recommend high-efficacy CTI catheter ablation, and apply identical CHA2DS2-VA anticoagulation rules as for atrial fibrillation.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '66-year-old man',
    medicalHistory: 'Hypertension, type 2 diabetes mellitus, and three emergency department visits over 4 months for symptomatic palpitations and lightheadedness despite bisoprolol 10 mg daily.',
    clinicalExamination: 'Regular tachycardia 150 bpm, BP 118/74 mmHg, clear chest, no heart failure signs.',
    clinicalVignette: 'The 12-lead ECG reveals a regular narrow-complex tachycardia at exactly 150 bpm. Carotid sinus massage transiently reveals continuous "sawtooth" negative flutter waves at 300 bpm in leads II, III, and aVF with positive flutter waves in lead V1 and no isoelectric baseline. Echocardiography shows normal LVEF (60%) and mild left atrial enlargement.',
    investigations: [
      { label: '12-lead ECG', value: 'Regular narrow-complex tachycardia 150 bpm; sawtooth negative F waves in II, III, aVF and positive in V1 at 300 bpm (2:1 AV block)', abnormal: true },
      { label: 'CHA2DS2-VA score', value: '3 (age 65–74, hypertension, diabetes mellitus)', abnormal: true },
      { label: 'Echocardiography', value: 'LVEF 60%, mild LA dilatation, no valvular stenosis', abnormal: false }
    ],
    options: [
      'Start flecainide monotherapy without an AV nodal blocker because atrial flutter never conducts 1:1',
      'Perform cavotricuspid isthmus ablation and permanently discontinue oral anticoagulation 4 weeks later because ablation cures thromboembolic risk',
      'Withhold anticoagulation altogether because organised atrial flutter carries negligible stroke risk compared with atrial fibrillation',
      'Initiate lifelong oral anticoagulation according to CHA2DS2-VA risk (score 3) identical to atrial fibrillation, and offer cavotricuspid isthmus (CTI) catheter ablation as first-line curative rhythm therapy (>95% success)',
      'Implant a dual-chamber pacemaker followed by AV nodal ablation as first-line treatment'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Negative sawtooth flutter waves in inferior leads (II, III, aVF) and positive flutter waves in V1 at ~300 bpm define typical counterclockwise cavotricuspid isthmus (CTI)-dependent right atrial flutter. Radiofrequency catheter ablation creating bidirectional CTI conduction block is a Class I first-line curative therapy with >95% acute success and low procedural risk. Crucially, thromboembolic risk and anticoagulation rules mirror atrial fibrillation (ESC 2024 CHA2DS2-VA >=2 = Class I OAC), and anticoagulation MUST be continued long-term after successful CTI ablation in high-risk patients because 30–50% subsequently develop occult atrial fibrillation.',
    incorrectOptionExplanations: {
      '0': 'Class IC agents (flecainide/propafenone) without concurrent AV nodal blockade slow the atrial flutter cycle length (e.g. 300 -> 200 bpm) and can paradoxically facilitate life-threatening 1:1 AV conduction with wide aberrant QRS complexes ("flecainide flutter").',
      '1': 'Up to 50% of patients undergoing successful CTI flutter ablation later develop atrial fibrillation; long-term oral anticoagulation is governed by CHA2DS2-VA score (>=2), NOT apparent rhythm freedom.',
      '2': 'Typical atrial flutter carries a clinically significant ischaemic stroke risk and follows the exact same stroke-prevention anticoagulation indications as AF.',
      '4': 'Pace-and-ablate is a last-resort palliative strategy and completely inappropriate for curable CTI-dependent atrial flutter.'
    },
    pathophysiology: 'A single macro-reentrant circuit rotates counterclockwise around the tricuspid annulus, bounded anteriorly by the tricuspid valve and posteriorly by the crista terminalis/Eustachian ridge, passing through the narrow cavotricuspid isthmus.',
    clinicalReasoning: 'Regular narrow-complex tachycardia at 150 bpm + inferior sawtooth waves + positive V1 = typical CTI flutter -> Class I CTI ablation (>95% cure) + lifelong OAC guided by CHA2DS2-VA (score 3).',
    clinicalManagementImplications: 'Verify therapeutic anticoagulation for >=3 weeks (or perform pre-procedural TOE) before CTI ablation or cardioversion if flutter duration >=48 hours or uncertain.',
    examinationPearl: 'Regular narrow-complex tachycardia at ~150 bpm = atrial flutter with 2:1 block until proven otherwise; CTI ablation has >95% success, NEVER give flecainide without AV nodal blockade, and keep OAC lifelong if CHA2DS2-VA >=2.',
    commonExaminationTrap: 'Stopping oral anticoagulation after successful CTI flutter ablation in a patient with CHA2DS2-VA >=2, or prescribing Class IC monotherapy without an AV nodal blocker.',
    guidelineIds: [
      { id: 'esc-2019-svt', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['ecg', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1665',
    batchId: 'phase-7a-batch-34',
    title: 'Early rhythm-control therapy in recently diagnosed atrial fibrillation (EAST-AFNET 4)',
    category: 'Arrhythmias',
    subcategory: 'Atrial fibrillation rhythm-control strategy',
    learningObjective: 'Apply EAST-AFNET 4 trial findings supporting early rhythm-control therapy within 12 months of AF diagnosis to reduce cardiovascular mortality and stroke in patients with cardiovascular risk factors.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '71-year-old woman',
    medicalHistory: 'Hypertension, type 2 diabetes mellitus, and stage 3a CKD; diagnosed 3 months ago with paroxysmal atrial fibrillation (now mildly symptomatic EHRA Class IIa), already established on apixaban 5 mg BD and bisoprolol 5 mg daily.',
    clinicalExamination: 'BP 132/76 mmHg, HR 68 bpm (currently in AF), normal cardiac exam, LVEF 58%, left atrial volume index 34 mL/m2.',
    clinicalVignette: 'The patient asks whether she should simply continue rate control and anticoagulation (since her symptoms are modest), or pursue an early rhythm-control strategy (antiarrhythmic drug therapy or pulmonary vein isolation) alongside continued apixaban.',
    investigations: [
      { label: 'AF duration since diagnosis', value: '3 months (early AF <=12 months)', abnormal: true },
      { label: 'CHA2DS2-VA / risk profile', value: 'Score 3 (age >=65, hypertension, diabetes)', abnormal: true },
      { label: 'Echocardiography', value: 'LVEF 58%, mild LA dilatation (LAVI 34 mL/m2)', abnormal: false }
    ],
    options: [
      'Pursue rate control exclusively because the AFFIRM trial proved rhythm control can never reduce cardiovascular events in any AF population',
      'Start early rhythm control and discontinue apixaban once sinus rhythm is restored on a 12-lead ECG',
      'Defer rhythm control for at least 3 years until atrial fibrillation becomes longstanding persistent',
      'Avoid catheter ablation or antiarrhythmic drugs in any patient over 70 years of age',
      'Offer an early rhythm-control strategy (antiarrhythmic drug therapy or catheter ablation) while continuing uninterrupted oral anticoagulation and cardiovascular risk-factor control, as EAST-AFNET 4 demonstrated a 21% reduction in cardiovascular death, stroke, or HF/ACS hospitalisation'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'In the landmark EAST-AFNET 4 trial (n=2,789, AF diagnosed <=12 months with age >75 or prior stroke/TIA or >=2 cardiovascular risk factors), an early systematic rhythm-control strategy (antiarrhythmic drugs and/or catheter ablation) added on top of mandatory oral anticoagulation and comorbidity management significantly reduced the primary composite endpoint of cardiovascular death, stroke, or hospitalisation for worsening HF or ACS by 21% (HR 0.79, p=0.005) — including both cardiovascular death and ischaemic stroke — compared with usual care (rate control unless severe symptoms). This paradigm shift is incorporated into both ESC 2024 and ACC/AHA 2023 AF guidelines.',
    incorrectOptionExplanations: {
      '0': 'Unlike the older AFFIRM trial (2002), where anticoagulation was frequently stopped in the rhythm arm and catheter ablation was unavailable, EAST-AFNET 4 maintained universal anticoagulation and modern AAD/ablation safety protocols, proving clear prognostic benefit for early rhythm control.',
      '1': 'Maintaining uninterrupted anticoagulation according to stroke risk was a cornerstone of EAST-AFNET 4; stopping apixaban after restoring sinus rhythm causes avoidable strokes.',
      '2': 'Delaying rhythm control allows progressive electrical and structural atrial fibrotic remodelling ("AF begets AF"), diminishing long-term sinus-rhythm maintenance.',
      '3': 'Age >=70 was an explicit inclusion criterion in EAST-AFNET 4, and older high-risk patients derived clear cardiovascular event reduction.'
    },
    pathophysiology: 'Early restoration of sinus rhythm prevents progressive atrial electrical remodelling (calcium-handling abnormalities, shortened refractory period) and structural interstitial fibrosis, preserving atrial mechanical transport and reducing stasis-related stroke and HF progression.',
    clinicalReasoning: 'AF diagnosed 3 months ago (<=12 months) + age 71 + HTN + DM + mild LA remodelling = exact EAST-AFNET 4 profile benefiting from early rhythm control + uninterrupted apixaban.',
    clinicalManagementImplications: 'Combine early rhythm control with the ESC AF-CARE / ACC-AHA SOS lifestyle and comorbidity pillar (BP, weight, glycaemic, alcohol, and sleep apnoea control).',
    examinationPearl: 'EAST-AFNET 4 reversed two decades of AFFIRM dogma: early rhythm control (<=12 months from AF diagnosis) + UNINTERRUPTED OAC reduces CV death, stroke, and HF/ACS hospitalisations by 21%.',
    commonExaminationTrap: 'Citing the 2002 AFFIRM trial to deny early rhythm control in a recently diagnosed AF patient with cardiovascular comorbidities, or stopping OAC once sinus rhythm is achieved.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2023-af', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['trial-east-afnet-4'],
    relatedModuleLinks: ['trials', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1666',
    batchId: 'phase-7a-batch-34',
    title: 'Catheter ablation of atrial fibrillation in HFrEF with suspected tachycardia-induced cardiomyopathy',
    category: 'Arrhythmias',
    subcategory: 'Atrial fibrillation and heart failure',
    learningObjective: 'Recommend AF catheter ablation as Class I therapy in HFrEF patients with high likelihood of arrhythmia-induced cardiomyopathy or persistent AF despite GDMT to improve LVEF and survival.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '58-year-old man',
    medicalHistory: 'Persistent atrial fibrillation for 8 months with resting ventricular rates 115–130 bpm despite bisoprolol 10 mg and digoxin 125 ug; newly reduced LVEF of 32% with NYHA Class III symptoms.',
    clinicalExamination: 'Irregularly irregular pulse 118 bpm, BP 112/72 mmHg, mild ankle oedema, clear chest after oral furosemide.',
    clinicalVignette: 'Coronary angiography shows unobstructed coronary arteries, and cardiac MRI reveals mildly dilated LV, LVEF 32%, and ZERO late gadolinium enhancement (no myocardial scar). He has been started on quadruple HFrEF GDMT and therapeutic apixaban, but remains in symptomatic rapid persistent AF.',
    investigations: [
      { label: 'Cardiac MRI', value: 'LVEF 32%, mild LV dilatation, ZERO myocardial LGE (absence of scar)', abnormal: true },
      { label: 'Coronary angiography', value: 'Normal unobstructed epicardial coronary arteries', abnormal: false },
      { label: 'ECG / Holter', value: 'Persistent AF with mean 24-hour ventricular rate 118 bpm despite beta-blocker + digoxin', abnormal: true }
    ],
    options: [
      'Perform AF catheter ablation (pulmonary vein isolation) to restore sinus rhythm, which is a Class I recommendation to reverse suspected tachycardia-/AF-induced cardiomyopathy and reduce HF hospitalisation and mortality',
      'Prescribe dronedarone or flecainide as first-line rhythm control in NYHA Class III HFrEF with LVEF 32%',
      'Withhold catheter ablation because HFrEF patients with LVEF <35% derive no survival or LVEF benefit from AF ablation',
      'Implant a primary-prevention ICD immediately before attempting rhythm control or 3 months of GDMT',
      'Switch to verapamil 240 mg daily to slow ventricular rate in HFrEF'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Both ESC 2024 AF guidelines (Class I for suspected tachycardia-induced cardiomyopathy; Class IIa for selected HFrEF to reduce HF hospitalisation and prolong survival) and ACC/AHA 2023 AF guidelines (Class I, Level A in appropriate HFrEF patients on GDMT) strongly endorse AF catheter ablation based on CASTLE-AF, CAMERA-MRI, and CASTLE-HTx. Absence of ventricular LGE scar on CMR (CAMERA-MRI) predicts dramatic LVEF normalisation (often >15–20% recovery) after sinus rhythm restoration.',
    incorrectOptionExplanations: {
      '1': 'Both flecainide (Class IC — CAST trial) and dronedarone (ANDROMEDA trial) increase mortality and are strictly CONTRAINDICATED (Class III Harm) in HFrEF / NYHA III–IV heart failure.',
      '2': 'CASTLE-AF (HR 0.62 for death/HFH) and CASTLE-HTx demonstrated major reductions in all-cause mortality and HF hospitalisations alongside robust LVEF recovery.',
      '3': 'Immediate ICD implantation is premature because restoring sinus rhythm and optimising GDMT frequently normalises LVEF above 35% in scar-free tachycardia-induced cardiomyopathy.',
      '4': 'Non-dihydropyridine calcium-channel blockers (verapamil, diltiazem) are negative inotropes that worsen decompensation and are contraindicated (Class III Harm) in HFrEF.'
    },
    pathophysiology: 'Persistent rapid irregular ventricular activation depletes myocardial high-energy phosphates, impairs excitation-contraction coupling, and eliminates atrial kick; without irreversible replacement fibrosis (zero CMR LGE), restoring regular sinus rhythm reverses ventricular remodelling.',
    clinicalReasoning: 'Persistent rapid AF + HFrEF (LVEF 32%) + normal coronaries + ZERO CMR LGE = textbook AF/tachycardia-induced cardiomyopathy -> Class I AF catheter ablation (avoid flecainide, dronedarone, and verapamil!).',
    clinicalManagementImplications: 'Continue therapeutic anticoagulation uninterrupted peri-ablation and post-ablation per CHA2DS2-VA score, and re-evaluate LVEF 3–6 months after rhythm restoration before deciding on ICD therapy.',
    examinationPearl: 'HFrEF + AF + ZERO LGE on CMR (CAMERA-MRI) predicts dramatic LVEF recovery with AF catheter ablation (Class I); NEVER give flecainide, dronedarone, or verapamil/diltiazem in HFrEF!',
    commonExaminationTrap: 'Prescribing dronedarone, flecainide, or diltiazem/verapamil in HFrEF, or implanting an ICD before reversing tachycardia-induced cardiomyopathy.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2023-af', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    relatedModuleLinks: ['ecg', 'cmr', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1667',
    batchId: 'phase-7a-batch-34',
    title: 'Catecholaminergic polymorphic ventricular tachycardia (CPVT): exercise-induced bidirectional VT and nadolol plus flecainide therapy',
    category: 'Arrhythmias',
    subcategory: 'Inherited channelopathies',
    learningObjective: 'Diagnose CPVT from exercise-induced bidirectional VT with normal resting QTc and prescribe non-selective beta-blockade (nadolol) plus flecainide while understanding ICD shock hazards.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '16-year-old boy',
    medicalHistory: 'Two episodes of sudden syncope while sprinting during competitive football; paternal uncle drowned unexpectedly while swimming at age 22.',
    clinicalExamination: 'Completely normal cardiovascular examination; BP 112/68 mmHg, resting HR 64 bpm.',
    clinicalVignette: 'Resting 12-lead ECG is completely normal with a QTc of 412 ms, and transthoracic echocardiography and CMR show a structurally normal heart. During a supervised exercise stress test, isolated monomorphic PVCs appear at HR 125 bpm, progressing at HR 145 bpm to bigeminy, polymorphic couplets, and a 9-beat run of bidirectional ventricular tachycardia (180-degree alternating QRS axis beat-to-beat), which resolves immediately upon stopping exercise. Genetic testing identifies a pathogenic gain-of-function RYR2 variant.',
    investigations: [
      { label: 'Resting ECG / QTc', value: 'Normal sinus rhythm; QTc 412 ms (normal); no Brugada or epsilon waves', abnormal: false },
      { label: 'Exercise stress test', value: 'Reproducible adrenergic polymorphic PVCs progressing to bidirectional VT at HR 145 bpm', abnormal: true },
      { label: 'Genetic testing', value: 'Pathogenic heterozygous RYR2 (cardiac ryanodine receptor) variant', abnormal: true }
    ],
    options: [
      'Prescribe low-dose metoprolol tartrate and permit unrestricted competitive sprinting once resting ECG stays normal',
      'Initiate a non-selective beta-blocker without intrinsic sympathomimetic activity (preferably nadolol or propranolol) as Class I first-line therapy, restrict competitive/strenuous sports, and add flecainide (direct RyR2 open-state blocker) if exercise ectopy/arrhythmias persist, reserving left cardiac sympathetic denervation and cautiously programmed ICD for refractory/arrest cases',
      'Perform urgent catheter ablation of the right ventricular outflow tract as definitive cure for RYR2 CPVT',
      'Implant a primary-prevention ICD as monotherapy without beta-blockers so shocks can immediately abort every adrenergic episode',
      'Prescribe digoxin and isoproterenol to suppress diastolic calcium leak'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Catecholaminergic polymorphic ventricular tachycardia (CPVT — autosomal dominant RYR2 in ~60%, autosomal recessive CASQ2 in ~5%) presents with exercise- or emotion-triggered syncope/drowning, a normal resting ECG/QTc, normal cardiac structure, and reproducible exercise-induced bidirectional or polymorphic VT above HR ~110–130 bpm. ESC 2022 VA/SCD guidelines mandate Class I non-selective beta-blockade (nadolol preferred over beta-1 selective agents) + strict avoidance of competitive sports/stressful environments, adding flecainide (Class IIa — directly inhibits RyR2 diastolic Ca2+ release!) and left cardiac sympathetic denervation (LCSD) if arrhythmias persist. Crucially, ICD shocks in CPVT trigger catecholamine surges that can provoke fatal electrical storm, so ICDs must NEVER replace maximal medical therapy and require very long detection intervals and high VF-only zones when implanted.',
    incorrectOptionExplanations: {
      '0': 'Beta-1 selective agents (metoprolol/atenolol) have higher breakthrough event rates than nadolol/propranolol in CPVT, and competitive strenuous sports are strictly contraindicated.',
      '2': 'CPVT is a global cellular sarcoplasmic reticulum calcium-release channelopathy across the entire His-Purkinje and ventricular myocardium, not a focal ablatable RVOT focus.',
      '3': 'ICD monotherapy without beta-blockade in CPVT is notoriously dangerous because painful shocks trigger massive adrenaline release and intractable lethal VT/VF storm.',
      '4': 'Digoxin increases intracellular Ca2+ (worsening DADs — in fact digoxin toxicity is the other classic cause of bidirectional VT!), and isoproterenol precipitates lethal CPVT.'
    },
    pathophysiology: 'Gain-of-function RYR2 mutations cause spontaneous diastolic calcium leak from the sarcoplasmic reticulum during beta-adrenergic PKA/CaMKII phosphorylation, activating the electrogenic Na+/Ca2+ exchanger (NCX) to produce delayed afterdepolarisations (DADs) and triggered bidirectional VT.',
    clinicalReasoning: 'Exercise syncope + drowning family history + normal resting QTc + exercise bidirectional VT + RYR2 = CPVT -> nadolol first-line + flecainide add-on + sport restriction + LCSD if refractory (avoid ICD monotherapy!).',
    clinicalManagementImplications: 'Perform cascade genetic and exercise-test screening of all first-degree relatives, and verify medication adherence rigorously because missing even a single beta-blocker dose can be fatal.',
    examinationPearl: 'Bidirectional VT has two classic causes: CPVT (exercise/emotion, normal QTc, RYR2 -> nadolol + flecainide!) and digitalis toxicity. Beware ICD shocks triggering lethal adrenaline storms in CPVT!',
    commonExaminationTrap: 'Implanting an ICD without maximal nadolol/flecainide therapy or confusing CPVT with Long QT Syndrome despite a completely normal resting QTc of 412 ms.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['ecg', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1668',
    batchId: 'phase-7a-batch-34',
    title: 'Pacemaker-mediated (endless-loop) tachycardia: acute magnet termination and PVARP programming fix',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Pacemaker troubleshooting',
    learningObjective: 'Recognise dual-chamber pacemaker-mediated tachycardia at the upper tracking rate, terminate acutely with a magnet, and prevent recurrence by extending post-ventricular atrial refractory period (PVARP).',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '74-year-old man',
    medicalHistory: 'Dual-chamber DDD pacemaker implanted 2 months ago for symptomatic sinus node dysfunction with intact retrograde ventriculoatrial conduction; presents with abrupt regular palpitations and mild dyspnoea.',
    clinicalExamination: 'BP 112/70 mmHg, regular pulse 130 bpm, no pulmonary oedema.',
    clinicalVignette: 'Telemetry shows a regular wide-complex ventricular-paced tachycardia locked at exactly 130 bpm (the programmed upper tracking rate), initiated immediately after a single premature ventricular contraction (PVC). Each ventricular pacing spike is followed by an inverted retrograde P wave sensed by the atrial channel, which immediately triggers the next ventricular pacing stimulus at the programmed AV delay.',
    investigations: [
      { label: 'ECG / telemetry', value: 'Regular VP-AS-VP-AS paced tachycardia locked at 130 bpm (upper tracking rate), triggered by a PVC', abnormal: true },
      { label: 'Device settings', value: 'Mode DDD, upper tracking rate 130 bpm, PVARP 220 ms, VA conduction time 260 ms', abnormal: true }
    ],
    options: [
      'Deliver immediate 200 J synchronised DC cardioversion to terminate the pacemaker macro-reentrant circuit',
      'Shorten the PVARP from 220 ms to 150 ms so the atrial lead detects retrograde P waves faster',
      'Apply a clinical magnet over the pulse generator to force asynchronous DOO pacing (breaking the endless loop acutely), then reprogramme the device to lengthen PVARP beyond the retrograde VA conduction time (e.g. >300 ms) and enable automatic PVC-triggered PVARP extension',
      'Administer intravenous amiodarone 300 mg bolus and increase the upper tracking rate to 170 bpm',
      'Extract both pacing leads urgently for suspected atrial lead perforation'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Pacemaker-mediated tachycardia (PMT / endless-loop tachycardia) occurs in atrial-tracking modes (DDD/VDD) when a PVC (or loss of atrial capture) conducts retrogradely up the AV node to depolarise the atrium AFTER the post-ventricular atrial refractory period (PVARP) ends (here VA time 260 ms > PVARP 220 ms). The atrial channel senses the retrograde P wave as a sinus P wave and triggers a ventricular paced beat, sustaining an endless loop locked at the upper tracking rate (130 bpm). Placing a magnet over the generator switches the pacemaker to asynchronous DOO mode (ignoring atrial sensing), instantly terminating the loop; definitive device programming extends PVARP beyond the VA conduction time (e.g. >=300 ms) and activates PVC-triggered PVARP extension and PMT intervention algorithms.',
    incorrectOptionExplanations: {
      '0': 'DC cardioversion is unnecessary and does not correct the underlying device timing mechanism; a simple magnet breaks the loop painlessly within seconds.',
      '1': 'Shortening PVARP makes the atrial lead sense retrograde P waves even more readily, worsening PMT rather than preventing it.',
      '3': 'Raising the upper tracking rate simply makes the pacemaker-mediated tachycardia run faster at 170 bpm.',
      '4': 'PMT is a classic timing/programming phenomenon in intact pacing leads, not lead perforation.'
    },
    pathophysiology: 'The pacemaker forms the anterograde limb (AS -> VP) and the patient\'s own AV node forms the retrograde limb (VP -> retrograde P wave) of an artificial macro-reentrant loop sustained whenever VA conduction time exceeds PVARP.',
    clinicalReasoning: 'DDD pacemaker + PVC trigger + regular ventricular-paced tachycardia at exact upper tracking rate (130 bpm) + VA time 260 ms > PVARP 220 ms = PMT -> Magnet acutely (DOO), extend PVARP definitively.',
    clinicalManagementImplications: 'If PMT recurs despite PVARP extension or limits upper tracking rate, switching to a non-tracking mode (DDI/DDIR) in sinus node disease with intact AV conduction also completely eliminates PMT.',
    examinationPearl: 'Pacemaker-mediated tachycardia (VP at upper tracking rate after PVC): magnet acutely (DOO breaks sensing), lengthen PVARP (> VA conduction time) + enable post-PVC PVARP extension definitively.',
    commonExaminationTrap: 'Shocking a pacemaker-mediated tachycardia with DC cardioversion or shortening PVARP instead of lengthening it.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-hrs-2018-bradycardia', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['ecg', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1669',
    batchId: 'phase-7a-batch-34',
    title: 'Primary-prevention ICD in non-ischaemic dilated cardiomyopathy: DANISH trial and ESC vs ACC/AHA nuances',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Primary-prevention ICD risk stratification',
    learningObjective: 'Interpret the DANISH trial (SCD reduction vs neutral overall all-cause mortality and age <=70 interaction) and contrast ESC Class IIa versus ACC/AHA Class I recommendations in NIDCM.',
    difficulty: 'Advanced',
    questionType: 'ESC versus ACC/AHA recommendation comparison',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 100,
    patientDemographics: '76-year-old man',
    medicalHistory: 'Non-ischaemic dilated cardiomyopathy (LVEF 31%, NYHA Class II, narrow QRS 96 ms) on optimised quadruple GDMT for 6 months; moderate frailty, Stage 3b CKD (eGFR 36), and chronic COPD.',
    clinicalExamination: 'BP 114/68 mmHg, HR 62 bpm, euvolaemic, no oedema.',
    clinicalVignette: 'Cardiac MRI reveals non-ischaemic LV dilatation with LVEF 31% and NO mid-wall or subepicardial late gadolinium enhancement. Genetic testing is negative for high-risk arrhythmogenic genes (LMNA, FLNC, DSP, RBM20, PLN). The multidisciplinary team debates primary-prevention ICD implantation using DANISH trial evidence and contemporary guidelines.',
    investigations: [
      { label: 'LVEF / QRS duration', value: 'LVEF 31% on 6 months of full quadruple GDMT; QRS 96 ms (no CRT indication)', abnormal: true },
      { label: 'Cardiac MRI LGE', value: 'No focal or mid-wall late gadolinium enhancement', abnormal: false },
      { label: 'Genetic panel / comorbidities', value: 'Negative for high-risk genes; age 76, eGFR 36, COPD', abnormal: true }
    ],
    options: [
      'Both ESC 2022 and ACC/AHA guidelines universally prohibit primary-prevention ICD in all non-ischaemic cardiomyopathy patients regardless of age or scar',
      'DANISH demonstrated a 50% reduction in all-cause mortality specifically in patients aged >70 years with non-ischaemic cardiomyopathy',
      'Absence of CMR late gadolinium enhancement increases sudden cardiac death risk in NIDCM and mandates urgent ICD implantation',
      'In the DANISH trial, primary-prevention ICD halved sudden cardiac death but did NOT reduce overall all-cause mortality in NIDCM (with benefit concentrated in younger patients <=70 years); accordingly, ESC guidelines assign Class IIa (incorporating age, comorbidities, CMR LGE, and genetics) whereas ACC/AHA retains Class I, supporting shared decision-making against ICD in a 76-year-old comorbid LGE-negative patient',
      'Upgrade immediately to a CRT-D despite a narrow 96 ms QRS because CRT improves survival in narrow-QRS NIDCM'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'In the landmark DANISH trial (n=1,116 NIDCM patients with LVEF <=35% on modern GDMT/CRT), primary-prevention ICD significantly reduced sudden cardiac death by 50% (HR 0.50, p=0.005) but did NOT significantly reduce all-cause mortality (HR 0.87, p=0.28) because non-sudden competing deaths predominated — with a strong age interaction showing all-cause mortality benefit in younger patients (<=70 years) and no benefit in older comorbid patients (>70 years). Consequently, ESC 2022 VA/SCD and ESC 2023 HF/Cardiomyopathy guidelines downgrade NIDCM primary-prevention ICD to Class IIa (weighing age, comorbidities, CMR mid-wall LGE per Gulati et al., and genetics), whereas AHA/ACC/HFSA 2022 retains Class I (Level A) with mandatory shared decision-making.',
    incorrectOptionExplanations: {
      '0': 'Neither guideline prohibits primary-prevention ICD in NIDCM; younger patients, LGE-positive patients, and high-risk genotypes clearly benefit.',
      '1': 'The exact opposite age interaction was found in DANISH: younger patients (<=70 years) had lower all-cause mortality with ICD, whereas patients >70 years had high competing non-arrhythmic mortality and no survival benefit.',
      '2': 'Mid-wall LGE on CMR strongly PREDICTS sudden cardiac death (Gulati et al.); absence of LGE is associated with a much lower arrhythmic event rate.',
      '4': 'EchoCRT proved that CRT in patients with narrow QRS (<130 ms) is harmful (increases mortality, Class III Harm).'
    },
    pathophysiology: 'Contemporary quadruple GDMT lowers baseline sudden arrhythmic death rates in NIDCM; in older patients with CKD/COPD and zero myocardial replacement scar (LGE-negative), competing non-sudden cardiovascular and non-cardiovascular deaths outweigh preventable arrhythmic events.',
    clinicalReasoning: 'Age 76 + NIDCM + LVEF 31% + zero LGE + negative high-risk genetics + CKD/COPD -> DANISH age >70 + ESC Class IIa individualised appraisal favours shared decision-making against routine ICD implantation.',
    clinicalManagementImplications: 'Contrast ischaemic cardiomyopathy (MADIT-II/SCD-HeFT, Class I in both ESC & ACC/AHA) with NIDCM (ESC Class IIa vs ACC/AHA Class I, integrating DANISH age, CMR LGE, and genotype).',
    examinationPearl: 'DANISH trial: ICD halved SCD (HR 0.50) in NIDCM but neutral for all-cause death overall (HR 0.87), with benefit in age <=70 -> ESC gives NIDCM primary ICD Class IIa (vs ACC/AHA Class I).',
    commonExaminationTrap: 'Forgetting the ESC Class IIa vs ACC/AHA Class I divergence in NIDCM or reversing the DANISH age interaction.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' }
    ],
    trialIds: ['trial-danish', 'study-gulati-2013-dcm-lge'],
    relatedModuleLinks: ['trials', 'cmr', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1670',
    batchId: 'phase-7a-batch-34',
    title: 'Mandatory complete CIED system extraction for generator pocket erosion despite negative blood cultures',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Cardiac device infections and lead extraction',
    learningObjective: 'Recognise that generator pocket erosion represents definite CIED infection mandating complete removal of the generator AND all transvenous leads regardless of negative blood cultures.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '71-year-old woman',
    medicalHistory: 'Dual-chamber pacemaker implanted 7 years ago (generator changed 9 months ago) for intermittent complete heart block (not currently 100% pacing-dependent at rest, intrinsic escape 48 bpm).',
    clinicalExamination: 'Afebrile (36.7 C), haemodynamically stable; over the left infraclavicular pacemaker pocket, a 6 mm clean-edged skin dehiscence exposes the metallic corner of the pulse generator with scant serous oozing.',
    clinicalVignette: 'Three sets of peripheral blood cultures are completely negative, CRP is mildly elevated at 14 mg/L, and transoesophageal echocardiography shows no intracardiac lead vegetations or valvular lesions.',
    investigations: [
      { label: 'Pocket inspection', value: '6 mm skin erosion exposing the metallic pacemaker generator corner', abnormal: true },
      { label: 'Blood cultures (3 sets)', value: 'No bacterial growth at 5 days', abnormal: false },
      { label: 'Transoesophageal echocardiography', value: 'No visible lead vegetations or valve vegetations', abnormal: false }
    ],
    options: [
      'Swab the skin, prescribe 2 weeks of oral flucloxacillin, and suture the skin closed over the exposed generator',
      'Remove the pulse generator only, cap and abandon both 7-year-old transvenous leads inside the pocket, and implant a new generator contralaterally',
      'Apply topical antibiotic ointment and observe monthly because blood cultures and TOE are both negative',
      'Administer 6 weeks of intravenous vancomycin alone without any surgical procedure to avoid transvenous lead extraction risk',
      'Perform complete transvenous removal of the ENTIRE CIED system (pulse generator AND both leads) with targeted antimicrobial therapy, followed by delayed contralateral re-implantation only after infection clearance and reassessment of pacing indication'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Any skin erosion exposing a CIED generator or lead represents definite bacterial colonisation/biofilm contamination of the ENTIRE hardware system (even when afebrile with negative blood cultures and negative TOE). Per ESC 2023 Endocarditis and ESC 2021 Pacing guidelines, complete hardware removal (generator PLUS all transvenous leads) combined with targeted antibiotic therapy (Class I, Level B) is mandatory; antibiotics alone, pocket revision/resuturing, or leaving capped leads behind yield >70–90% relapse rates and significantly higher 1-year mortality.',
    incorrectOptionExplanations: {
      '0': 'Closing skin over a contaminated exposed generator traps bacterial biofilm (commonly Staphylococcus epidermidis/aureus) and guarantees recurrent pocket breakdown, bacteraemia, and lead endocarditis.',
      '1': 'Leaving infected/colonised capped leads in situ preserves intravascular biofilm along the lead insulation and leads to high relapse and septic complications.',
      '2': 'Negative blood cultures and absence of TOE vegetations are expected in localised pocket infection/erosion and NEVER exclude definite CIED infection.',
      '3': 'Systemic antibiotics cannot eradicate mature bacterial biofilm on titanium/silicone/polyurethane CIED hardware.'
    },
    pathophysiology: 'Skin flora (predominantly coagulase-negative staphylococci and S. aureus) rapidly establish an antibiotic-impermeable glycocalyx biofilm over the exposed generator that tracks along the polymer lead sheaths into the central veins.',
    clinicalReasoning: 'Exposed generator through skin = definite CIED infection regardless of afebrile status, negative blood cultures, or negative TOE -> Class I complete system extraction (generator + ALL leads) + antibiotics + delayed contralateral re-implant.',
    clinicalManagementImplications: 'Perform extraction at a centre with cardiothoracic surgical backup (bridge occlusion balloon ready for SVC tear risk), reassess whether pacing is still indicated (or consider a leadless pacemaker / epicardial option if high re-infection risk), and re-implant contralaterally after >=72 hours of negative cultures (longer if bacteraemia/vegetations).',
    examinationPearl: 'Exposed pacemaker/ICD corner through skin = definite CIED infection EVEN IF afebrile, blood cultures negative, and TOE negative -> Class I COMPLETE extraction of generator + ALL leads!',
    commonExaminationTrap: 'Being fooled by negative blood cultures and negative TOE into attempting pocket closure, antibiotics alone, or capping infected leads.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1671',
    batchId: 'phase-7a-batch-34',
    title: 'Early transcatheter aortic valve implantation versus clinical surveillance in asymptomatic severe aortic stenosis (EARLY TAVR)',
    category: 'Valvular heart disease',
    subcategory: 'Asymptomatic severe aortic stenosis',
    learningObjective: 'Interpret the EARLY TAVR trial showing superior composite outcomes with early TAVI versus watchful waiting in asymptomatic severe high-gradient aortic stenosis.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '76-year-old man',
    medicalHistory: 'Physically active retired teacher found incidentally to have a loud aortic systolic murmur; completely asymptomatic in daily life and passes a supervised Bruce protocol treadmill stress test without symptoms or hypotension.',
    clinicalExamination: 'BP 132/76 mmHg, HR 66 bpm, slow-rising pulse, grade 4/6 late-peaking systolic ejection murmur radiating to carotids, normal S1, diminished A2.',
    clinicalVignette: 'Transthoracic echocardiography confirms severe high-gradient calcific trileaflet aortic stenosis (Vmax 4.4 m/s, mean gradient 48 mmHg, AVA 0.78 cm2) with preserved LVEF of 62%. Pre-procedural CT shows favourable transfemoral anatomy and low surgical risk. The patient asks what recent randomised trial evidence (EARLY TAVR) shows regarding early TAVI now versus watchful clinical surveillance.',
    investigations: [
      { label: 'Echocardiography', value: 'Vmax 4.4 m/s, mean gradient 48 mmHg, AVA 0.78 cm2, LVEF 62%', abnormal: true },
      { label: 'Exercise treadmill test', value: 'Negative (no angina, dyspnoea, syncope, or BP drop)', abnormal: false },
      { label: 'TAVI CT', value: 'Favourable transfemoral access and trileaflet annulus anatomy', abnormal: false }
    ],
    options: [
      'Counsel that in the EARLY TAVR trial (n=901, asymptomatic severe AS, LVEF >=50%, transfemoral TAVI candidates), early TAVI significantly reduced the composite of death, stroke, or unplanned cardiovascular hospitalisation by 50% compared with clinical surveillance — largely driven by high early conversion to AVR (>70% within 2 years) and unplanned hospitalisations — supporting Heart Team consideration of early intervention',
      'Advise that EARLY TAVR proved clinical surveillance reduces stroke and unplanned hospitalisation compared with early TAVI',
      'Advise that asymptomatic severe high-gradient AS rarely progresses and <10% of patients require aortic valve replacement within 2 years',
      'Advise that TAVI is strictly contraindicated in patients with preserved LVEF >=50%',
      'Initiate high-dose vasodilator therapy with hydralazine to halt calcific valve progression indefinitely'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'In the landmark EARLY TAVR trial (n=901, age >=65, asymptomatic severe high-gradient AS with LVEF >=50% and negative stress test when performed), early transfemoral balloon-expandable TAVI significantly reduced the primary composite endpoint of all-cause death, stroke, or unplanned cardiovascular hospitalisation compared with guideline clinical surveillance (26.8% vs 45.3%, HR 0.50, p<0.001) over median 3.8 years — driven principally by a marked reduction in unplanned cardiovascular hospitalisations (often acute decompensation requiring urgent AVR) and numerically lower stroke, with 71% of the surveillance arm requiring AVR within 2 years and 87% by 5 years. Alongside RECOVERY and AVATAR (surgical AVR), this evidence informs ESC/EACTS 2025 consideration of early AVR in low-procedural-risk asymptomatic severe AS.',
    incorrectOptionExplanations: {
      '1': 'EARLY TAVR showed the exact opposite: early TAVI halved the primary composite endpoint (HR 0.50) with no excess procedural mortality or stroke compared with watchful waiting.',
      '2': 'Asymptomatic severe high-gradient AS progresses rapidly: in EARLY TAVR, 71% of surveillance patients converted to AVR within 2 years (many presenting acutely with advanced symptoms or hospitalisation).',
      '3': 'Preserved LVEF >=50% is the standard physiological state for TAVI and surgical AVR in severe AS.',
      '4': 'No pharmacotherapy (including vasodilators or statins) halts progression of calcific aortic stenosis.'
    },
    pathophysiology: 'Even before overt symptoms are recognised, severe chronic pressure overload (mean gradient 48 mmHg) drives progressive concentric LV hypertrophy, subendocardial microvascular ischaemia, diffuse interstitial fibrosis, and left atrial enlargement that may become partially irreversible if intervention is delayed.',
    clinicalReasoning: 'Age 76 + confirmed severe high-gradient AS (Vmax 4.4, MG 48, AVA 0.78) + favourable transfemoral anatomy + preserved LVEF 62% = direct EARLY TAVR trial population supporting Heart Team discussion of early TAVI vs close surveillance.',
    clinicalManagementImplications: 'Shared decision-making must incorporate patient lifetime valve management (valve durability, coronary access, pacemaker risk) alongside the high 2-year conversion rate and reduced acute decompensation demonstrated in EARLY TAVR.',
    examinationPearl: 'EARLY TAVR (asymptomatic severe AS, LVEF >=50%): early TAVI cut death/stroke/unplanned CV hospitalisation by 50% (HR 0.50); 71% of watchful-waiting patients needed AVR within 2 years.',
    commonExaminationTrap: 'Assuming asymptomatic severe AS progresses slowly over a decade or claiming EARLY TAVR showed higher stroke/mortality in the early TAVI arm.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['trial-early-tavr', 'trial-partner-3'],
    relatedModuleLinks: ['trials', 'echo', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1672',
    batchId: 'phase-7a-batch-34',
    title: 'COAPT eligibility criteria for mitral transcatheter edge-to-edge repair (M-TEER) in severe secondary mitral regurgitation',
    category: 'Valvular heart disease',
    subcategory: 'Secondary mitral regurgitation',
    learningObjective: 'Identify COAPT-eligible disproportionate severe ventricular secondary mitral regurgitation suitable for M-TEER after optimised quadruple GDMT and CRT.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '67-year-old man',
    medicalHistory: 'Ischaemic HFrEF (LVEF 34%, narrow QRS 104 ms) remaining in NYHA Class III despite 6 months of maximally tolerated sacubitril/valsartan, carvedilol, eplerenone, dapagliflozin, and loop diuretics.',
    clinicalExamination: 'BP 110/68 mmHg, HR 64 bpm, grade 3/6 apical pansystolic murmur, mild ankle oedema.',
    clinicalVignette: 'Transoesophageal echocardiography confirms severe ventricular secondary mitral regurgitation due to symmetric leaflet tethering with anatomically favourable central A2-P2 coaptation (EROA 0.42 cm2, regurgitant volume 58 mL). LV end-systolic diameter is 56 mm, estimated PASP is 44 mmHg, and RV systolic function is preserved (TAPSE 19 mm). He has no need for coronary revascularisation and is high surgical risk.',
    investigations: [
      { label: 'Secondary MR severity', value: 'Severe SMR: EROA 0.42 cm2, RVol 58 mL, central A2-P2 jet', abnormal: true },
      { label: 'LV / RV dimensions & PASP', value: 'LVEF 34%, LVESD 56 mm (<=70 mm), PASP 44 mmHg (<70 mmHg), TAPSE 19 mm', abnormal: true },
      { label: 'GDMT status', value: 'Maximally tolerated quadruple HFrEF GDMT for 6 months; narrow QRS (no CRT indication)', abnormal: false }
    ],
    options: [
      'Perform urgent isolated surgical mechanical mitral valve replacement as Class I first-line therapy over M-TEER',
      'Proceed with mitral transcatheter edge-to-edge repair (M-TEER) by the Heart Team, as the patient satisfies COAPT eligibility criteria (persistent severe SMR despite maximal GDMT, LVEF 20–50%, LVESD <=70 mm, PASP <70 mmHg, preserved RV function) for reducing HF hospitalisations and mortality',
      'Exclude M-TEER because the MITRA-FR trial proved transcatheter repair provides zero benefit in any patient with secondary MR',
      'Stop sacubitril/valsartan and carvedilol prior to M-TEER so leaflet tethering becomes more prominent',
      'Implant a CRT-D despite a narrow 104 ms QRS before considering mitral intervention'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'In the COAPT trial (n=614), mitral transcatheter edge-to-edge repair (M-TEER) added to maximally tolerated GDMT reduced 2-year heart failure hospitalisations by 47% (NNT 3.1) and all-cause mortality by 38% (NNT 5.9), with durable 5-year benefit. Unlike MITRA-FR (which enrolled patients with larger severely dilated LVs and smaller EROAs without mandatory pre-optimised GDMT), COAPT selected patients with disproportionate severe SMR (EROA >=0.30 cm2 / RVol >=45 mL), LVEF 20–50%, LVESD <=70 mm, PASP <70 mmHg, preserved RV function, and persistent NYHA II–IVa symptoms AFTER maximally tolerated GDMT/CRT — an indication receiving Class I/IIa endorsement in contemporary ESC/EACTS 2025 and ACC/AHA VHD guidelines.',
    incorrectOptionExplanations: {
      '0': 'Isolated mitral valve surgery for secondary MR in HFrEF without concomitant CABG carries high operative mortality and no proven survival advantage over M-TEER.',
      '2': 'MITRA-FR enrolled patients with disproportionately enlarged LVs (mean LVEDVi 135 vs 101 mL/m2) and less severe MR (mean EROA 0.31 vs 0.41 cm2); COAPT-like profiles derive substantial mortality and HF hospitalisation reductions.',
      '3': 'Optimised quadruple GDMT must be continued uninterrupted before and after M-TEER.',
      '4': 'CRT is contraindicated when QRS duration is <130 ms (EchoCRT harm).'
    },
    pathophysiology: 'In ventricular secondary MR, papillary muscle displacement and annular dilatation tether structurally normal mitral leaflets; when regurgitant volume is disproportionately severe relative to LV cavity enlargement (COAPT phenotype), eliminating the regurgitant load unloads the LA/LV and reverses heart failure progression.',
    clinicalReasoning: 'Maximal quadruple GDMT + narrow QRS + EROA 0.42 cm2 + LVEF 34% + LVESD 56 mm (<=70) + PASP 44 (<70) + normal RV = textbook COAPT-eligible M-TEER candidate.',
    clinicalManagementImplications: 'Always confirm GDMT optimisation (and CRT if LBBB >=130–150 ms) BEFORE M-TEER, because ~40% of secondary MR regresses to moderate or less with quadruple GDMT/CRT alone.',
    examinationPearl: 'COAPT sweet spot for M-TEER in severe SMR: maximal GDMT (+CRT if indicated) FIRST, then LVEF 20–50%, LVESD <=70 mm, PASP <70 mmHg, preserved RV, disproportionate severe MR (EROA >=0.30–0.40 cm2).',
    commonExaminationTrap: 'Jumping to M-TEER before optimising quadruple GDMT/CRT, or citing MITRA-FR to withhold M-TEER from a textbook COAPT-profile patient.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['trial-coapt'],
    relatedModuleLinks: ['echo', 'trials', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1673',
    batchId: 'phase-7a-batch-34',
    title: 'Surgical mitral valve repair thresholds in asymptomatic severe primary degenerative mitral regurgitation',
    category: 'Valvular heart disease',
    subcategory: 'Primary mitral regurgitation surgical timing',
    learningObjective: 'Identify Class I left ventricular systolic dysfunction/dilatation triggers (LVEF <=60% or LVESD >=40 mm) mandating surgical mitral valve repair even in completely asymptomatic severe primary MR.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '59-year-old man',
    medicalHistory: 'Completely asymptomatic severe degenerative mitral regurgitation (isolated P2 posterior leaflet flail with ruptured chordae) followed annually by echocardiography; exercises 5 km daily without dyspnoea.',
    clinicalExamination: 'Sinus rhythm 66 bpm, BP 124/74 mmHg, loud grade 4/6 apical holosystolic murmur radiating to axilla, displaced apex beat.',
    clinicalVignette: 'Compared with his echocardiogram 12 months ago (when LVEF was 68% and LVESD was 35 mm), today\'s scan shows severe primary MR (EROA 0.55 cm2, regurgitant volume 78 mL), a decline in LVEF from 68% to 58%, and an increase in LV end-systolic diameter from 35 mm to 42 mm. Estimated PASP is 38 mmHg and he remains in sinus rhythm.',
    investigations: [
      { label: 'Mitral valve anatomy & severity', value: 'Isolated P2 flail leaflet, EROA 0.55 cm2, RVol 78 mL (severe primary MR; >95% repairable)', abnormal: true },
      { label: 'LVEF trend', value: '58% (declined from 68% -> meets <=60% threshold)', abnormal: true },
      { label: 'LVESD trend', value: '42 mm (increased from 35 mm -> meets >=40 mm threshold)', abnormal: true }
    ],
    options: [
      'Continue watchful waiting with annual echocardiography until NYHA Class II dyspnoea develops because LVEF is still above 50%',
      'Initiate sacubitril/valsartan and carvedilol as definitive medical therapy to reverse chordal rupture',
      'Refer for surgical mitral valve repair (Class I indication), because both LVEF <=60% and LVESD >=40 mm signify overt LV systolic decompensation in severe primary MR even when the patient is asymptomatic',
      'Perform transcatheter mitral edge-to-edge repair (M-TEER) as first-line therapy over surgical repair in this low-risk 59-year-old',
      'Perform surgical mechanical mitral valve replacement rather than repair for isolated P2 flail'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Because severe mitral regurgitation offloads the left ventricle into the low-pressure left atrium during systole, a normal-looking LVEF of 58% actually masks significant underlying myocardial systolic dysfunction! Therefore, BOTH ESC/EACTS 2025 and ACC/AHA 2020 VHD guidelines establish a Class I indication for surgical mitral valve repair in ASYMPTOMATIC severe primary MR as soon as LVEF <=60% OR LVESD >=40 mm (this patient crosses BOTH thresholds). Furthermore, isolated posterior leaflet P2 flail has >95% durable repairability at Heart Valve Centres, making repair strictly superior to replacement.',
    incorrectOptionExplanations: {
      '0': 'Waiting until LVEF drops <50% or symptoms appear results in irreversible postoperative LV dysfunction and markedly reduced long-term survival.',
      '1': 'Vasodilators and HFrEF neurohormonal drugs do NOT delay surgical need or reverse mechanical chordal rupture in chronic primary MR.',
      '3': 'Surgical mitral valve repair is gold-standard Class I therapy in low/intermediate surgical risk primary MR; M-TEER is reserved for symptomatic high- or prohibitive-surgical-risk primary MR.',
      '4': 'Mitral valve repair preserves the subvalvular apparatus, yields superior perioperative survival, better long-term LV function, and avoids prosthetic anticoagulation compared with replacement, especially for classic P2 flail.'
    },
    pathophysiology: 'Low-impedance systolic ejection into the left atrium artificially elevates measured ejection fraction; once LVEF falls to <=60% or LVESD enlarges to >=40 mm, true intrinsic myocardial contractility is already impaired.',
    clinicalReasoning: 'Asymptomatic severe primary P2 flail MR + LVEF 58% (<=60%) + LVESD 42 mm (>=40 mm) = double Class I trigger for surgical mitral valve repair.',
    clinicalManagementImplications: 'Also note early repair (Class IIa) even BEFORE LVEF <=60%/LVESD >=40 mm at experienced repair centres (>95% repair probability, <1% mortality) if new-onset AF, PASP >50 mmHg, or marked LA dilatation develops.',
    examinationPearl: 'Asymptomatic severe primary MR Class I surgery triggers: LVEF <=60% OR LVESD >=40 mm (NOT 50%!). Always REPAIR over replace for isolated P2 flail in low-risk patients.',
    commonExaminationTrap: 'Using the 50% aortic stenosis LVEF cutoff instead of the 60% primary mitral regurgitation LVEF cutoff.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['echo', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1674',
    batchId: 'phase-7a-batch-34',
    title: 'Bioprosthetic TAVI valve thrombosis with hypoattenuated leaflet thickening (HALT) and reduced leaflet motion (RELM)',
    category: 'Valvular heart disease',
    subcategory: 'Prosthetic valve dysfunction and thrombosis',
    learningObjective: 'Diagnose symptomatic bioprosthetic valve thrombosis (HALT/RELM) on 4D cardiac CT after TAVI and initiate therapeutic oral anticoagulation to restore leaflet mobility and normalise transvalvular gradients.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '78-year-old woman',
    medicalHistory: 'Uncomplicated transfemoral balloon-expandable TAVI 5 months ago for severe calcific AS (discharge mean gradient 9 mmHg); discharged on single antiplatelet therapy (aspirin 75 mg daily) with no indication for anticoagulation.',
    clinicalExamination: 'New exertional dyspnoea (NYHA Class II), afebrile, BP 128/74 mmHg, new harsh grade 3/6 basal systolic ejection murmur.',
    clinicalVignette: 'Repeat transthoracic echocardiography demonstrates an acute jump in mean transvalvular aortic gradient from 9 mmHg to 28 mmHg (increase >10 mmHg, now >20 mmHg) with a reduced Doppler velocity index of 0.23 and thickened prosthetic leaflets. Blood cultures and inflammatory markers are negative. Retrospective ECG-gated 4D cardiac CT demonstrates crescentic hypoattenuated leaflet thickening (HALT) affecting two of three leaflets with >50% reduced leaflet motion (RELM) and no pannus or calcific degeneration.',
    investigations: [
      { label: 'Transprosthetic mean gradient', value: '28 mmHg (increased by +19 mmHg from 9 mmHg baseline; DVI 0.23)', abnormal: true },
      { label: '4D ECG-gated cardiac CT', value: 'Two-leaflet hypoattenuated leaflet thickening (HALT) with >50% reduced leaflet motion (RELM)', abnormal: true },
      { label: 'Infective workup', value: 'Afebrile, CRP 2 mg/L, 3/3 negative blood cultures', abnormal: false }
    ],
    options: [
      'Reassure the patient and continue aspirin 75 mg monotherapy because bioprosthetic HALT never responds to anticoagulation',
      'Perform immediate emergent redo open surgical explantation of the TAVI valve without attempting medical therapy',
      'Switch aspirin to clopidogrel plus ticagrelor dual antiplatelet therapy to lyse the prosthetic leaflet thrombus',
      'Initiate therapeutic oral anticoagulation (vitamin K antagonist or DOAC; VKA is traditionally first-line for clinically overt bioprosthetic valve thrombosis) and repeat echocardiography/CT at 1–3 months to verify resolution of HALT and gradient normalisation',
      'Perform balloon aortic valvuloplasty inside the thrombosed TAVI frame immediately to crack the thrombus'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Clinically overt bioprosthetic valve thrombosis (rising mean gradient >=10 mmHg from baseline to >=20 mmHg with symptoms and 4D-CT-confirmed HALT/RELM, after excluding infective endocarditis) occurs in ~1–3% of TAVI/SAVR bioprostheses, typically within the first year. Unlike calcific structural valve degeneration or fibrotic pannus, acute bioprosthetic valve thrombosis responds dramatically (>80–90% resolution) to therapeutic oral anticoagulation (VKA or DOAC, with VKA preferred by ESC/EACTS 2025 Class I for clinically overt thrombosis) over 1–3 months, restoring normal leaflet mobility and gradients.',
    incorrectOptionExplanations: {
      '0': 'Clinically overt HALT/RELM causing haemodynamic obstruction (MG 28 mmHg) and dyspnoea requires prompt anticoagulation to prevent complete leaflet immobilisation, heart failure, or thromboembolic stroke (whereas incidental asymptomatic HALT with normal gradients is generally observed rather than routinely anticoagulated).',
      '1': 'Surgical explantation is reserved for refractory/haemodynamically unstable thrombosis failing anticoagulation or obstructing fibrotic pannus/degeneration.',
      '2': 'Antiplatelet therapy (single or dual) does NOT resolve fibrin-rich bioprosthetic valve thrombosis; therapeutic anticoagulation is required.',
      '4': 'Balloon dilatation inside fresh prosthetic leaflet thrombus risks catastrophic cerebral thromboembolisation and stroke.'
    },
    pathophysiology: 'Low-shear blood stasis within the neo-sinuses between the native calcified leaflets and TAVI frame promotes local fibrin-rich thrombus deposition on the aortic surface of bioprosthetic leaflets (HALT), restricting systolic excursion (RELM) and raising transvalvular gradients.',
    clinicalReasoning: '5 months post-TAVI on aspirin + MG surge 9 -> 28 mmHg + afebrile/culture-negative + 4D CT showing HALT/RELM = clinically overt bioprosthetic valve thrombosis -> therapeutic OAC (VKA/DOAC) + follow-up echo/CT.',
    clinicalManagementImplications: 'Do NOT routinely prescribe DOACs for prophylaxis after TAVI in patients without another OAC indication (GALILEO showed harm with rivaroxaban), but DO treat confirmed clinically overt HALT/bioprosthetic thrombosis promptly with OAC.',
    examinationPearl: 'Post-TAVI rising gradient (+>=10 mmHg to >=20 mmHg) + 4D CT HALT/RELM (infection excluded) = bioprosthetic valve thrombosis -> therapeutic oral anticoagulation (VKA/DOAC) resolves >80% of cases!',
    commonExaminationTrap: 'Performing balloon valvuloplasty on fresh leaflet thrombus (stroke disaster!) or using DAPT instead of oral anticoagulation.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ase-2024-prosthetic-valves', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'scct-2019-tavi-ct-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['ct', 'echo', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1675',
    batchId: 'phase-7a-batch-34',
    title: 'Pre-procedural right heart catheterisation and selection criteria before isolated severe tricuspid regurgitation intervention',
    category: 'Valvular heart disease',
    subcategory: 'Tricuspid regurgitation and transcatheter therapy',
    learningObjective: 'Evaluate right ventricular function and invasive pulmonary vascular resistance before isolated tricuspid intervention, avoiding futile or harmful intervention in severe pre-capillary pulmonary hypertension.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '72-year-old woman',
    medicalHistory: 'Longstanding severe secondary tricuspid regurgitation with refractory peripheral oedema and exertional fatigue despite high-dose torsemide and spironolactone; normal left-sided valves and LVEF 60%.',
    clinicalExamination: 'Prominent jugular cv waves, pulsatile liver, severe lower-limb oedema, loud P2, grade 3/6 pansystolic murmur louder on inspiration.',
    clinicalVignette: 'The Heart Team evaluates her for isolated tricuspid transcatheter edge-to-edge repair (T-TEER) or isolated surgical tricuspid repair. Because severe torrential TR can cause echocardiographic underestimation of pulmonary artery systolic pressure (due to rapid RA-RV pressure equalisation / laminar V-wave cutoff), invasive right heart catheterisation is performed prior to decision-making.',
    investigations: [
      { label: 'Echocardiography', value: 'Torrential secondary TR (VC width 15 mm), dilated RV with TAPSE 11 mm, FAC 26%, LVEF 60%', abnormal: true },
      { label: 'Invasive right heart catheterisation', value: 'mPAP 52 mmHg, PAWP 12 mmHg, cardiac output 3.3 L/min, PVR 12.1 Wood units', abnormal: true },
      { label: 'Echocardiographic estimated PASP', value: '36 mmHg (falsely low due to laminar torrential TR pressure equalisation)', abnormal: true }
    ],
    options: [
      'Proceed directly to isolated surgical tricuspid valve replacement because echocardiographic PASP was only 36 mmHg',
      'Proceed directly to T-TEER because TRILUMINATE proved major survival benefit even in patients with PVR >10 Wood units',
      'Rely exclusively on echocardiographic TR jet velocity to exclude severe pulmonary hypertension in torrential TR',
      'Stop all diuretics and perform emergent tricuspid leaflet clipping without investigating the cause of pulmonary hypertension',
      'Defer/contraindicate isolated surgical or transcatheter tricuspid valve intervention because invasive RHC reveals severe pre-capillary pulmonary hypertension (PVR 12.1 WU) with advanced RV dysfunction; investigate and treat the underlying pulmonary vascular disease instead'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'In severe/torrential tricuspid regurgitation, echocardiographic PASP frequently underestimates true pulmonary artery pressure because a wide regurgitant orifice equalises RV and RA pressures (laminar V-wave cutoff sign invalidating the simplified Bernoulli equation). Therefore, ESC/EACTS 2025 VHD guidelines mandate invasive right heart catheterisation before isolated tricuspid intervention. Severe pre-capillary pulmonary hypertension (especially PVR >5 Wood units, here 12.1 WU) with advanced RV dysfunction is a key CONTRAINDICATION to isolated surgical or transcatheter TR closure: acutely eliminating the "pop-off" regurgitant valve abruptly exposes the failing RV to extreme pulmonary afterload, precipitating fatal acute RV failure. Instead, the underlying Group 1/3/4 PH must be classified and treated.',
    incorrectOptionExplanations: {
      '0': 'Echocardiographic PASP (36 mmHg) is falsely low in torrential laminar TR; operating against a true mPAP of 52 mmHg and PVR of 12.1 WU causes catastrophic postoperative RV failure.',
      '1': 'TRILUMINATE excluded patients with severe pre-capillary pulmonary hypertension (PASP >70 mmHg or PVR >5 WU) and demonstrated quality-of-life/KCCQ improvement (not mortality reduction) in carefully selected patients.',
      '2': 'Doppler TR velocity routinely underestimates PASP when severe/torrential TR produces a low-velocity laminar triangular jet.',
      '3': 'Ignoring a PVR of 12.1 WU (likely idiopathic PAH or CTEPH) and clipping the tricuspid valve can be fatal.'
    },
    pathophysiology: 'In severe pre-capillary PH, secondary tricuspid regurgitation acts as a partial pressure-relief escape route for a failing pressure-overloaded RV; abruptly restoring valve competence without lowering PVR skyrockets RV wall tension and collapses cardiac output.',
    clinicalReasoning: 'Torrential TR + falsely low echo PASP (36) vs invasive RHC showing severe pre-capillary PH (mPAP 52, PAWP 12, PVR 12.1 WU) + impaired RV (FAC 26%) -> DO NOT perform isolated tricuspid surgery/T-TEER; work up and treat underlying pre-capillary PH.',
    clinicalManagementImplications: 'Before any isolated tricuspid intervention, always perform RHC to measure true mPAP, PAWP, and PVR, alongside TRI-SCORE risk assessment and end-organ liver/renal staging.',
    examinationPearl: 'NEVER trust a low echocardiographic PASP in torrential TR (laminar equalisation underestimates PASP!) — ALWAYS do RHC before isolated TR intervention; severe pre-capillary PH (PVR >5 WU) is a contraindication.',
    commonExaminationTrap: 'Accepting an echocardiographic PASP of 36 mmHg in torrential TR or sending a patient with PVR 12.1 WU for T-TEER/surgery.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'ase-2025-right-heart-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['echo', 'haemodynamics', 'qbank']
  })
];
