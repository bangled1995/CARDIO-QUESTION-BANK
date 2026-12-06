import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const BATCH_39B_QUESTIONS: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1914',
    batchId: 'phase-7a-batch-39',
    title: 'First-line acute termination of haemodynamically stable narrow-complex SVT (AVNRT)',
    category: 'Arrhythmias',
    subcategory: 'Supraventricular tachycardia',
    learningObjective: 'Prioritise the postural modified Valsalva manoeuvre followed by rapid intravenous adenosine for acute termination of haemodynamically stable regular narrow-complex SVT.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '32-year-old woman',
    medicalHistory: 'Recurrent brief episodes of rapid regular palpitations since age 22. No asthma or structural heart disease.',
    clinicalExamination: 'Alert and anxious, pulse 188 bpm regular, BP 114/72 mmHg, SpO2 99% on room air, clear lungs, no chest pain.',
    clinicalVignette: 'A 32-year-old woman presents with 40 minutes of rapid palpitations. Her 12-lead ECG reveals a regular narrow-complex tachycardia (QRS 84 ms) at 188 bpm with a small terminal pseudo-r\' deflection in lead V1 and pseudo-S waves in leads II, III, and aVF, consistent with typical slow-fast AVNRT. She is haemodynamically stable (BP 114/72 mmHg). What is the most appropriate FIRST-LINE acute intervention?',
    investigations: [
      { label: '12-lead ECG', value: 'Regular narrow QRS (84 ms) tachycardia at 188 bpm, pseudo-r\' in V1, pseudo-S in II/III/aVF', abnormal: true },
      { label: 'Haemodynamic status', value: 'BP 114/72 mmHg, alert, no chest pain or pulmonary oedema', abnormal: false }
    ],
    options: [
      'Immediate unsynchronised 200 J defibrillation',
      'Intravenous amiodarone 300 mg infusion over 30 minutes',
      'Intravenous digoxin 500 mcg over 15 minutes',
      'Postural modified Valsalva manoeuvre (40 mmHg strain for 15 seconds semi-recumbent followed immediately by supine positioning with passive leg elevation to 45 degrees), escalating to rapid IV adenosine if unsuccessful',
      'Oral flecainide 300 mg loading dose and discharge home'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'In haemodynamically stable regular narrow-complex SVT (here typical slow-fast AVNRT with classic retrograde P waves creating pseudo-r\' in V1 and pseudo-S in inferior leads), ESC 2019 SVT guidelines assign a Class I Level B recommendation to vagal manoeuvres first — specifically the postural modified Valsalva manoeuvre (REVERT trial: blowing to 40 mmHg for 15 s semi-recumbent followed immediately by lying flat with 45-degree passive leg raise for 15 s, which achieved 43% sinus conversion vs 17% for standard Valsalva). If vagal manoeuvres fail, rapid IV adenosine (6 mg, then 12 mg, then 18 mg via a large proximal vein with saline flush) is Class I second-line therapy.',
    incorrectOptionExplanations: {
      '0': 'Unsynchronised shocks are reserved exclusively for ventricular fibrillation or pulseless polymorphic VT; delivering an unsynchronised shock in SVT can induce R-on-T ventricular fibrillation.',
      '1': 'Intravenous amiodarone is slow, toxic, and not indicated for acute AVNRT.',
      '2': 'Digoxin has a slow onset of action and is inferior to vagal manoeuvres and adenosine for acute SVT termination.',
      '4': 'Immediate acute termination should be performed under ECG monitoring with vagal manoeuvres/adenosine rather than discharging the patient in active SVT at 188 bpm.'
    },
    pathophysiology: 'Typical slow-fast AVNRT conducts anterogradely down the slow AV nodal pathway and retrogradely up the fast pathway; abruptly augmenting vagal tone (or activating A1 adenosine receptors) transiently blocks the slow pathway and breaks the re-entrant circuit.',
    clinicalReasoning: 'Stable regular narrow-complex SVT (typical AVNRT) -> Step 1: Modified Valsalva manoeuvre (REVERT) -> Step 2: Rapid IV adenosine (6 -> 12 -> 18 mg) -> Step 3: IV verapamil/diltiazem or IV beta-blocker -> Definitive cure: slow-pathway catheter ablation (>95% success, Class I).',
    clinicalManagementImplications: 'Record a continuous 12-lead rhythm strip during the manoeuvre and adenosine administration to unmask any underlying atrial flutter or atrial tachycardia, and offer elective catheter ablation for recurrent episodes.',
    examinationPearl: 'Stable regular narrow-complex SVT: Modified Valsalva FIRST (REVERT trial: 43% vs 17% conversion), then rapid IV adenosine (6 -> 12 -> 18 mg). Pseudo-r\' in V1 + pseudo-S in II/III/aVF = typical slow-fast AVNRT.',
    commonExaminationTrap: 'Skipping vagal manoeuvres or administering slow-onset IV amiodarone/digoxin instead of modified Valsalva followed by rapid IV adenosine.',
    guidelineIds: [
      { id: 'esc-2019-svt', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'acc-aha-hrs-2015-svt', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['ecg', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1915',
    batchId: 'phase-7a-batch-39',
    title: 'Early rhythm-control strategy in recently diagnosed atrial fibrillation (EAST-AFNET 4)',
    category: 'Arrhythmias',
    subcategory: 'Atrial fibrillation rhythm vs rate control',
    learningObjective: 'Apply EAST-AFNET 4 findings supporting systematic early rhythm control within 12 months of AF diagnosis in patients with cardiovascular risk factors while continuing oral anticoagulation.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '69-year-old man',
    medicalHistory: 'Hypertension, type 2 diabetes mellitus, and prior TIA. Diagnosed with paroxysmal atrial fibrillation 6 weeks ago (CHA2DS2-VA score 4). Taking apixaban 5 mg BD and bisoprolol 5 mg OD.',
    clinicalExamination: 'Pulse 76 bpm irregularly irregular, BP 130/78 mmHg, LVEF 58%, LA diameter 41 mm, mild exertional fatigue.',
    clinicalVignette: 'A 69-year-old man with hypertension, diabetes, and prior TIA was diagnosed with atrial fibrillation 6 weeks ago. He is anticoagulated with apixaban and rate-controlled on bisoprolol (HR 76 bpm) with only mild fatigue. Based on the EAST-AFNET 4 randomised trial and ESC 2024 AF guidelines, which strategy reduces cardiovascular death, stroke, and heart failure/ACS hospitalisation compared with usual rate-control care?',
    investigations: [
      { label: 'AF duration & Stroke risk', value: 'Diagnosed 6 weeks ago (<=12 months); CHA2DS2-VA score 4', abnormal: true },
      { label: 'Echocardiogram', value: 'LVEF 58%, mild LA enlargement (41 mm), no significant valve disease', abnormal: false }
    ],
    options: [
      'Rate control alone because AFFIRM proved rhythm control never improves hard clinical outcomes',
      'Early rhythm control followed by discontinuing apixaban once sinus rhythm is restored for 3 months',
      'Digoxin monotherapy as primary rhythm-control agent',
      'Watchful waiting for 3 years before considering any antiarrhythmic drug or ablation',
      'Systematic early rhythm control (antiarrhythmic drugs and/or catheter ablation) within 12 months of AF diagnosis while maintaining uninterrupted oral anticoagulation'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Unlike the older AFFIRM trial (2002) — in which many rhythm-control patients inappropriately stopped warfarin and modern ablation was unavailable — the landmark EAST-AFNET 4 randomised trial (2,789 patients diagnosed with AF within <=12 months plus CV comorbidities/risk factors) was stopped early for efficacy because systematic EARLY rhythm control (antiarrhythmic drugs and/or AF catheter ablation) significantly reduced the primary composite of cardiovascular death, stroke, or hospitalisation for worsening HF or ACS by 21% (HR 0.79, p = 0.005) compared with usual rate-control care, with consistent benefit even in minimally symptomatic or asymptomatic patients. Crucially, oral anticoagulation MUST be continued based on stroke risk score regardless of sinus rhythm restoration.',
    incorrectOptionExplanations: {
      '0': 'AFFIRM predated contemporary safe AAD selection, DOACs, and catheter ablation, and suffered from premature anticoagulation cessation; EAST-AFNET 4 established hard-outcome benefit for early rhythm control within 12 months.',
      '1': 'Stopping oral anticoagulation after apparent sinus rhythm restoration is dangerous because silent AF recurrences and atrial myopathy still cause embolic stroke (Class I to continue OAC per CHA2DS2-VA).',
      '2': 'Digoxin controls ventricular rate at rest but does NOT restore or maintain sinus rhythm.',
      '3': 'Delaying rhythm control allows progressive electrical and structural atrial remodelling/fibrosis, reducing ablation efficacy and losing the early EAST-AFNET 4 outcome benefit.'
    },
    pathophysiology: '"AF begets AF": early atrial fibrillation triggers rapid atrial electrical remodelling (L-type Ca2+ channel downregulation, shortened refractoriness) followed within months by irreversible atrial fibrosis and dilation; intervening within 12 months preserves sinus rhythm and prevents adverse remodelling.',
    clinicalReasoning: 'Recent AF diagnosis (<=12 months) + CV risk factors (age/HTN/DM/TIA) -> early rhythm control (AAD or PVI ablation per shared decision-making, EAST-AFNET 4 / ESC 2024 AF Class IIa) + NEVER stop OAC.',
    clinicalManagementImplications: 'Discuss choice of antiarrhythmic drug (e.g. flecainide/propafenone if no structural CAD/LVH, dronedarone, or amiodarone) versus first-line pulmonary vein isolation catheter ablation while maintaining uninterrupted apixaban.',
    examinationPearl: 'EAST-AFNET 4: Early rhythm control (within 12 months of AF diagnosis) + uninterrupted OAC reduces CV death, stroke, and HF/ACS hospitalisations by 21%, even in minimally symptomatic patients.',
    commonExaminationTrap: 'Quoting AFFIRM (2002) to argue rhythm control has no outcome benefit, or stopping anticoagulation after restoring sinus rhythm.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'IIa', levelOfEvidence: 'B' },
      { id: 'acc-aha-2023-af', recommendationClass: 'IIa', levelOfEvidence: 'B' }
    ],
    trialIds: ['trial-east-afnet-4'],
    relatedModuleLinks: ['qbank', 'trials', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1916',
    batchId: 'phase-7a-batch-39',
    title: 'Catheter ablation of atrial fibrillation in HFrEF (CASTLE-AF / CASTLE-HTx)',
    category: 'Arrhythmias',
    subcategory: 'Atrial fibrillation in heart failure',
    learningObjective: 'Select AF catheter ablation in symptomatic HFrEF patients to reverse tachycardia-induced cardiomyopathy, improve LVEF, and reduce mortality and heart failure hospitalisations.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '57-year-old man',
    medicalHistory: 'Persistent atrial fibrillation diagnosed 8 months ago with poorly controlled resting ventricular rate (112 bpm) despite bisoprolol 10 mg and digoxin 125 mcg. Newly reduced LVEF 31% with completely unobstructed coronary arteries and no LGE scar on CMR.',
    clinicalExamination: 'NYHA class II-III dyspnoea, pulse 112 bpm irregularly irregular, BP 114/72 mmHg, mild ankle oedema.',
    clinicalVignette: 'A 57-year-old man with persistent atrial fibrillation and an average ventricular rate of 112 bpm despite beta-blocker and digoxin develops newly reduced LVEF (31%) with normal coronary arteries and ZERO myocardial scar on cardiac MRI. He is on quadruple heart failure GDMT and apixaban. Which rhythm strategy carries a Class I guideline recommendation to reverse presumed tachycardia-induced cardiomyopathy and reduce mortality and heart failure hospitalisations?',
    investigations: [
      { label: 'Cardiac MRI', value: 'LVEF 31%, mild LV dilatation, ZERO late gadolinium enhancement (no scar)', abnormal: true },
      { label: 'Coronary angiography', value: 'Normal unobstructed epicardial coronary arteries', abnormal: false },
      { label: '24-hour Holter monitor', value: 'Persistent AF, mean ventricular rate 112 bpm despite bisoprolol + digoxin', abnormal: true }
    ],
    options: [
      'Catheter ablation (pulmonary vein isolation) to restore sinus rhythm, improve LVEF, and reduce HF hospitalisation and mortality (Class I in tachycardia-induced cardiomyopathy / HFrEF)',
      'Oral flecainide 100 mg twice daily plus verapamil 240 mg daily',
      'Oral dronedarone 400 mg twice daily as first-line rhythm control in NYHA class III HFrEF',
      'Stop apixaban and initiate dual antiplatelet therapy',
      'Accept permanent AF at 112 bpm without further intervention because LENIENT rate control (<110 bpm) applies identically to decompensated HFrEF'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Both ESC 2024 AF and ACC/AHA 2023 AF guidelines assign a Class I Level B recommendation for AF catheter ablation in patients with HFrEF when tachycardia-induced (arrhythmia-induced) cardiomyopathy is highly probable — classically signalled by persistent rapid AF, unobstructed coronaries, and absence of ventricular scar on CMR (CAMERA-MRI) — and Class I/IIa in selected symptomatic HFrEF patients overall based on CASTLE-AF (38% reduction in death or HF hospitalisation) and CASTLE-HTx (dramatic mortality reduction even in advanced HFrEF). Restoring sinus rhythm via ablation outperforms amiodarone and rate control for LVEF recovery and survival.',
    incorrectOptionExplanations: {
      '1': 'Class IC antiarrhythmics (flecainide, propafenone) and non-DHP calcium-channel blockers (verapamil, diltiazem) are strictly CONTRAINDICATED (Class III harm) in HFrEF (CAST trial / negative inotropy).',
      '2': 'Dronedarone is strictly contraindicated (Class III harm) in symptomatic decompensated HFrEF (NYHA III-IV or LVEF <=35% with recent decompensation, ANDROMEDA trial doubled mortality) and in permanent AF (PALLAS).',
      '3': 'Antiplatelet therapy does not prevent AF cardioembolism; apixaban must continue uninterrupted around and after ablation.',
      '4': 'Uncontrolled rapid AF at 112 bpm is actively driving tachycardia-induced cardiomyopathy and must be definitively reversed.'
    },
    pathophysiology: 'Sustained rapid irregular ventricular activation depletes myocardial ATP, impairs sarcoplasmic reticulum Ca2+ cycling, eliminates atrial transport, and induces reversible systolic dysfunction (arrhythmia-induced cardiomyopathy) that recovers markedly once sinus rhythm is restored, especially when CMR shows zero LGE scar.',
    clinicalReasoning: 'Persistent rapid AF + HFrEF (LVEF 31%) + unobstructed coronaries + zero CMR LGE = classic tachycardia-induced cardiomyopathy -> Class I catheter ablation (CAMERA-MRI / CASTLE-AF / CASTLE-HTx). Remember: NEVER flecainide, diltiazem/verapamil, or dronedarone in HFrEF!',
    clinicalManagementImplications: 'Maintain uninterrupted oral anticoagulation for >=3 weeks pre-ablation (or TOE exclusion) and at least 2 months post-ablation (and lifelong per CHA2DS2-VA), while continuing quadruple GDMT.',
    examinationPearl: 'AF + HFrEF with suspected arrhythmia-induced cardiomyopathy (especially zero LGE on CMR) -> Class I Catheter Ablation (CASTLE-AF, CAMERA-MRI, CASTLE-HTx). Class III HARMS in HFrEF: flecainide, verapamil/diltiazem, dronedarone (ANDROMEDA).',
    commonExaminationTrap: 'Prescribing flecainide, verapamil, or dronedarone for AF in a patient with LVEF 31%.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'acc-aha-2023-af', recommendationClass: 'I', levelOfEvidence: 'A' }
    ],
    relatedModuleLinks: ['cmr', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1917',
    batchId: 'phase-7a-batch-39',
    title: 'Diagnosis and therapy of catecholaminergic polymorphic ventricular tachycardia (CPVT)',
    category: 'Arrhythmias',
    subcategory: 'Inherited arrhythmia syndromes',
    learningObjective: 'Recognise exercise-induced bidirectional VT with normal resting ECG/QTc as CPVT (RYR2) and prioritise nadolol plus flecainide (and LCSD) while recognising the hazards of inappropriate ICD shocks.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '16-year-old boy',
    medicalHistory: 'Two episodes of syncope while sprinting during football matches. Resting 12-lead ECG and echocardiogram are completely normal.',
    clinicalExamination: 'Pulse 64 bpm regular, BP 108/66 mmHg, structurally normal cardiac exam.',
    clinicalVignette: 'A 16-year-old boy experiences two episodes of syncope while sprinting during football. His resting 12-lead ECG (QTc 410 ms) and cardiac MRI are completely normal. During an exercise treadmill stress test, once sinus heart rate exceeds 130 bpm he develops progressive polymorphic premature ventricular complexes culminating in non-sustained bidirectional ventricular tachycardia (180-degree alternating QRS axis beat-to-beat), which resolves immediately upon stopping exercise. Genetic testing identifies a pathogenic RYR2 variant. What is the cornerstone medical management?',
    investigations: [
      { label: 'Resting ECG & CMR', value: 'Normal sinus rhythm, QTc 410 ms; structurally normal heart on CMR', abnormal: false },
      { label: 'Exercise treadmill test', value: 'At HR >130 bpm: polymorphic PVCs -> bidirectional VT (alternating QRS axis), resolving at rest', abnormal: true },
      { label: 'Genetic testing', value: 'Heterozygous pathogenic RYR2 missense mutation (CPVT1)', abnormal: true }
    ],
    options: [
      'Immediate primary-prevention transvenous ICD implantation as standalone therapy without beta-blockers',
      'Maximally tolerated non-selective beta-blocker (nadolol or propranolol, Class I) plus strict avoidance of competitive/strenuous exercise, adding flecainide (Class IIa) — and left cardiac sympathetic denervation if breakthrough arrhythmias persist',
      'Oral digoxin plus metoprolol to suppress sarcoplasmic calcium release',
      'Oral quinidine monotherapy because bidirectional VT reflects Ito channelopathy',
      'Reassurance because his resting ECG and QTc interval are completely normal'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Exercise- or emotion-induced polymorphic/bidirectional VT appearing at a reproducible sinus heart rate threshold (~110-130 bpm) with a NORMAL resting ECG/QTc and structurally normal heart is pathognomonic for catecholaminergic polymorphic ventricular tachycardia (CPVT — most commonly autosomal dominant RYR2 gain-of-function mutations, or autosomal recessive CASQ2). ESC 2022 VA/SCD guidelines assign a Class I recommendation for maximally tolerated non-selective beta-blockers (specifically nadolol or propranolol — superior to beta-1 selective agents) plus restriction from strenuous/competitive exercise. If exertional PVCs/VT or syncope persist despite nadolol, adding FLECAINIDE (which directly inhibits RyR2-mediated diastolic Ca2+ release and INa) is Class IIa, and left cardiac sympathetic denervation (LCSD) is Class IIa. Crucially, ICDs in CPVT must NEVER be used as standalone therapy and are reserved cautiously (prior cardiac arrest or refractory syncope/VT despite nadolol + flecainide + LCSD) because painful ICD shocks trigger catecholamine surges that can provoke fatal electrical storm!',
    incorrectOptionExplanations: {
      '0': 'Standalone ICD without nadolol/flecainide in CPVT is dangerous because ICD shocks often fail to terminate bidirectional/polymorphic VT and induce adrenergic catecholamine storms causing death.',
      '2': 'Digoxin increases intracellular calcium overload and itself causes bidirectional VT — it is strictly contraindicated in CPVT, and metoprolol is inferior to nadolol.',
      '3': 'Quinidine is used for Brugada syndrome and short QT syndrome, not CPVT.',
      '4': 'A normal resting ECG and QTc is the classic feature of CPVT and never excludes this highly lethal channelopathy.'
    },
    pathophysiology: 'Gain-of-function RYR2 mutations cause leaky cardiac ryanodine receptor channels during beta-adrenergic stimulation, releasing spontaneous diastolic sarcoplasmic reticulum Ca2+ waves that generate delayed afterdepolarisations (DADs) and bidirectional/polymorphic VT.',
    clinicalReasoning: 'Exertional syncope + normal resting ECG/QTc + exercise-induced bidirectional VT + RYR2 mutation = CPVT -> Step 1: Nadolol/propranolol + exercise restriction (Class I) -> Step 2: Add Flecainide (direct RyR2 blocker, Class IIa) -> Step 3: LCSD -> Cautious ICD only if arrest/refractory (programmed with long detection/high VF-only zone).',
    clinicalManagementImplications: 'Perform serial exercise stress testing to titrate nadolol (and flecainide) until complex ectopy is suppressed, and screen all first-degree relatives with genetics and exercise ECG.',
    examinationPearl: 'CPVT (RYR2) = normal resting ECG/QTc + exercise-induced bidirectional VT. Rx ladder: Nadolol (Class I) -> + Flecainide (direct RyR2 inhibition, Class IIa) -> LCSD -> cautious ICD (shocks can trigger fatal catecholamine storm!).',
    commonExaminationTrap: 'Jumping straight to standalone ICD implantation or prescribing digoxin/metoprolol in CPVT.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'I', levelOfEvidence: 'C' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['ecg', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1918',
    batchId: 'phase-7a-batch-39',
    title: 'MRI safety governance in patients with legacy non-MR-conditional pacemakers and ICDs',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'CIED electromagnetic interference and MRI safety',
    learningObjective: 'Distinguish safe protocolised 1.5 T MRI scanning of intact non-MR-conditional transvenous CIEDs from high-risk abandoned, fractured, or epicardial leads.',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '68-year-old man',
    medicalHistory: 'Dual-chamber transvenous pacemaker implanted 9 years ago (legacy non-MR-conditional generator and intact active-fixation transvenous leads; NO abandoned, fractured, or epicardial leads). Presents with progressive thoracic myelopathy requiring urgent spinal MRI.',
    clinicalExamination: 'Pacing-independent (underlying sinus rhythm 56 bpm), normal battery longevity and lead impedances.',
    clinicalVignette: 'A 68-year-old man with an intact 9-year-old legacy (non-MR-conditional) dual-chamber transvenous pacemaker requires an urgent 1.5 T MRI of the thoracic spine to diagnose acute spinal cord compression. Device interrogation confirms normal battery voltage, stable thresholds, normal impedances, underlying sinus rhythm at 56 bpm, and NO abandoned, fractured, or epicardial leads. Which statement reflects current HRS 2017 and ESC 2021 CIED MRI consensus?',
    investigations: [
      { label: 'CIED hardware', value: 'Intact legacy non-MR-conditional dual-chamber transvenous system (no abandoned/epicardial/fractured leads)', abnormal: false },
      { label: 'Device interrogation', value: 'Normal battery longevity, normal thresholds/impedances, underlying sinus 56 bpm (non-dependent)', abnormal: false }
    ],
    options: [
      'MRI is absolutely contraindicated in ALL non-MR-conditional pacemakers under every clinical circumstance',
      'Perform the 1.5 T MRI immediately without device interrogation or reprogramming because he is not pacemaker-dependent',
      '1.5 T MRI can be performed safely (Class IIa) under an institutional CIED-MRI protocol with pre- and post-scan device interrogation, appropriate non-tracking/inhibited reprogramming (or asynchronous if dependent), continuous ECG/pulse oximetry monitoring, and resuscitation backup',
      'Surgically extract both intact 9-year-old transvenous leads and implant a new MR-conditional system before performing the spinal MRI',
      'Perform a 7.0 Tesla ultra-high-field MRI to minimise scan duration'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Large prospective registries (MagnaSafe and Johns Hopkins series, >3,000 scans) proved that 1.5 Tesla MRI in patients with intact legacy NON-MR-conditional transvenous pacemakers or ICDs carries an extremely low adverse event rate (<0.5%, zero deaths or generator failures) when performed under a standardised institutional protocol (HRS 2017 CIED-MRI Consensus & ESC 2021 Pacing Class IIa Level B). The protocol mandates: (1) confirming NO fractured, epicardial, or abandoned leads (unless specialised exception review), (2) pre-MRI interrogation and reprogramming (asynchronous DOO/VOO if pacemaker-dependent; inhibited/monitoring mode if non-dependent; ICD tachytherapies OFF), (3) continuous ECG + pulse oximetry monitoring with ACLS/external pacing backup, and (4) immediate post-MRI interrogation and restoration of baseline settings.',
    incorrectOptionExplanations: {
      '0': 'Non-MR-conditional intact transvenous CIEDs are NO LONGER an absolute contraindication to 1.5 T MRI when scanned under a validated institutional protocol (MagnaSafe).',
      '1': 'Scanning without pre/post interrogation and appropriate reprogramming risks inappropriate inhibition, rapid oversensing, or unrecognised threshold shifts.',
      '3': 'Transvenous lead extraction of a 9-year-old intact system carries a 1-2% major complication/mortality risk and is vastly more hazardous than a protocolised 1.5 T MRI.',
      '4': 'Safety evidence applies to 1.5 T (and selected 3 T MR-conditional systems), NEVER 7.0 T ultra-high-field scanners.'
    },
    pathophysiology: 'MRI radiofrequency energy and gradient magnetic fields can induce lead-tip heating or electromagnetic oversensing; modern protocolised 1.5 T scanning with controlled SAR and appropriate pacing/tachytherapy reprogramming mitigates these risks effectively in intact transvenous systems.',
    clinicalReasoning: 'Legacy non-MR-conditional intact transvenous CIED + no abandoned/fractured/epicardial leads + clear clinical MRI indication -> 1.5 T MRI safe under protocol (Class IIa: pre/post check, reprogram, monitor, restore).',
    clinicalManagementImplications: 'Coordinate with radiology and cardiac physiology to verify chest X-ray for any abandoned leads, programme appropriate MRI settings (ICD shocks OFF, asynchronous if dependent), monitor throughout scan, and restore settings immediately afterward.',
    examinationPearl: 'Legacy non-MR-conditional intact transvenous CIEDs CAN safely undergo 1.5 T MRI under an institutional protocol (MagnaSafe / HRS 2017 / ESC 2021 Class IIa): check for abandoned/epicardial/fractured leads, reprogram (ICD shocks OFF, DOO/VOO if dependent), monitor, re-interrogate post-scan.',
    commonExaminationTrap: 'Denying essential diagnostic MRI to a patient with an intact legacy pacemaker or recommending dangerous lead extraction solely to obtain an MRI.',
    guidelineIds: [
      { id: 'hrs-2017-cied-mri-consensus', recommendationClass: 'IIa', levelOfEvidence: 'B' },
      { id: 'esc-2021-pacing-crt', recommendationClass: 'IIa', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['cmr', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1919',
    batchId: 'phase-7a-batch-39',
    title: 'Recognition and termination of pacemaker-mediated (endless-loop) tachycardia',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Pacemaker troubleshooting and telemetry',
    learningObjective: 'Diagnose pacemaker-mediated tachycardia (PMT) on telemetry, terminate it acutely with magnet placement, and prevent recurrence by lengthening PVARP.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 90,
    patientDemographics: '75-year-old man',
    medicalHistory: 'Dual-chamber (DDD) pacemaker implanted 3 years ago for intermittent complete heart block. Upper tracking rate programmed to 130 bpm.',
    clinicalExamination: 'Palpitations and mild dizziness. Pulse 130 bpm regular, BP 108/68 mmHg.',
    clinicalVignette: 'A 75-year-old man with a dual-chamber (DDD) pacemaker presents with sudden palpitations. Telemetry shows a regular wide-complex ventricular-paced tachycardia locked at exactly 130 bpm (his programmed upper tracking rate) that was initiated immediately after a single premature ventricular contraction (PVC). Every paced QRS is followed at a fixed interval by an inverted retrograde P wave sensed by the atrial channel, triggering the next ventricular paced beat. What is the immediate bedside terminating manoeuvre and the definitive programming fix?',
    investigations: [
      { label: 'Telemetry strip', value: 'Initiated by PVC; regular V-paced rhythm locked at 130 bpm (UTR); fixed VA interval with retrograde P waves tracked by DDD mode', abnormal: true },
      { label: 'Programmed device settings', value: 'DDD 60-130 bpm, PVARP 220 ms (shorter than retrograde VA conduction time of 260 ms)', abnormal: true }
    ],
    options: [
      'Administer intravenous amiodarone and shorten the PVARP to 150 ms',
      'Perform urgent 200 J synchronised DC cardioversion and increase the upper tracking rate to 160 bpm',
      'Disable ventricular pacing completely (AAI mode) in a patient with complete heart block',
      'Apply a clinical magnet over the pacemaker generator to switch acutely to asynchronous DOO mode (breaking atrial sensing of retrograde P waves), then definitively lengthen the post-ventricular atrial refractory period (PVARP) beyond the VA conduction time',
      'Administer intravenous atropine 1 mg to accelerate retrograde VA conduction'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Pacemaker-mediated tachycardia (PMT, or endless-loop tachycardia) is a macro-re-entrant circuit in DDD/VDD pacemakers where the native AV node/His system forms the retrograde limb and the pacemaker forms the anterograde limb: a PVC (or loss of atrial capture) conducts retrogradely to the atrium, producing a retrograde P wave that falls AFTER the post-ventricular atrial refractory period (PVARP) ends, so the atrial lead senses it and triggers a paced ventricular beat, perpetuating a V-paced tachycardia locked at the upper tracking rate (130 bpm). Applying a clinical magnet immediately switches the pacemaker to asynchronous mode (DOO), eliminating atrial sensing and terminating PMT instantaneously. Definitively, programming PVARP longer than the retrograde VA conduction time (e.g. >300 ms, plus enabling PMT intervention algorithms and post-PVC PVARP extension) prevents sensing of retrograde P waves.',
    incorrectOptionExplanations: {
      '0': 'Shortening PVARP further widens the window for sensing retrograde P waves and makes PMT even easier to trigger and sustain.',
      '1': 'External cardioversion is unnecessary (a magnet breaks PMT painlessly in 1 second) and raising the upper tracking rate would simply make PMT faster.',
      '2': 'Programming AAI mode in a patient with complete heart block causes catastrophic ventricular asystole.',
      '4': 'Atropine enhances VA nodal conduction and worsens PMT rather than terminating it.'
    },
    pathophysiology: 'PMT requires intact retrograde ventriculoatrial (VA) conduction with a VA interval exceeding the programmed PVARP in an atrial-tracking (DDD/VDD) pacing mode, turning the pacemaker into an electronic accessory pathway.',
    clinicalReasoning: 'DDD pacemaker + PVC trigger + V-paced tachycardia locked at upper tracking rate (130 bpm) = PMT -> Acute fix: apply magnet (DOO breaks atrial tracking) -> Permanent fix: lengthen PVARP > VA conduction time (+ enable post-PVC PVARP extension).',
    clinicalManagementImplications: 'Also verify atrial lead capture threshold (since loss of atrial capture is another common trigger for PMT) and distinguish PMT from atrial flutter/fibrillation with rapid tracking (where magnet reveals underlying atrial arrhythmia without terminating it).',
    examinationPearl: 'Pacemaker-mediated tachycardia (PMT): PVC-triggered V-paced tachycardia locked at Upper Tracking Rate. Acute termination = MAGNET (DOO mode breaks atrial sensing). Permanent fix = LENGTHEN PVARP (> retrograde VA time).',
    commonExaminationTrap: 'Shortening PVARP instead of lengthening PVARP, or mistaking PMT for VT and administering unnecessary shocks or amiodarone.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'I', levelOfEvidence: 'C' },
      { id: 'acc-aha-hrs-2018-bradycardia', recommendationClass: 'I', levelOfEvidence: 'C' }
    ],
    relatedModuleLinks: ['ecg', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1920',
    batchId: 'phase-7a-batch-39',
    title: 'Genotype- and CMR-guided primary-prevention ICD in Lamin A/C (LMNA) dilated cardiomyopathy',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'SCD risk stratification in non-ischaemic cardiomyopathy',
    learningObjective: 'Recognise high-risk arrhythmogenic DCM genotypes (LMNA, FLNC, DSP, PLN, RBM20, TMEM43) that warrant primary-prevention ICD implantation even when LVEF exceeds 35%.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '44-year-old man',
    medicalHistory: 'Familial non-ischaemic dilated cardiomyopathy; father and older brother died suddenly in their 40s. Taking ramipril, bisoprolol, eplerenone, and dapagliflozin.',
    clinicalExamination: 'NYHA class I, pulse 58 bpm regular, BP 118/72 mmHg, normal physical examination.',
    clinicalVignette: 'A 44-year-old man with familial dilated cardiomyopathy carries a pathogenic truncating LMNA (Lamin A/C) variant. His LVEF on cardiac MRI is 44% with linear mid-wall septal late gadolinium enhancement. His resting ECG shows first-degree AV block (PR 240 ms) and left anterior fascicular block. A 48-hour Holter monitor documents two asymptomatic runs of non-sustained ventricular tachycardia (12 beats at 175 bpm). His estimated 5-year malignant ventricular arrhythmia risk on the LMNA-risk calculator is 26%. What is the most appropriate device recommendation under ESC 2022 VA/SCD and ESC 2023 Cardiomyopathy guidelines?',
    investigations: [
      { label: 'Genetic testing & CMR', value: 'Pathogenic truncating LMNA variant; LVEF 44% with mid-wall septal LGE', abnormal: true },
      { label: '12-lead ECG & Holter', value: 'PR interval 240 ms (1st-degree AV block), LAFB; NSVT 12 beats at 175 bpm', abnormal: true },
      { label: 'LMNA 5-year VA risk score', value: '26% (>=10% threshold with LVEF <50%, NSVT, and AV conduction delay)', abnormal: true }
    ],
    options: [
      'Withhold ICD implantation because LVEF is 44% and ICDs are only indicated when LVEF falls to <=35%',
      'Implant a subcutaneous ICD (S-ICD) because he has progressive AV conduction disease',
      'Implant a dual-chamber pacemaker alone without defibrillator capability to treat his first-degree AV block',
      'Defer all device therapy because the DANISH trial showed no ICD benefit in any non-ischaemic cardiomyopathy',
      'Implant a transvenous primary-prevention ICD (Class IIa) now because pathogenic LMNA cardiomyopathy with >=10% 5-year risk plus manifest conduction delay, NSVT, and LVEF <50% carries high SCD risk despite LVEF >35%'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'A pivotal paradigm shift in ESC 2022 VA/SCD and ESC 2023 Cardiomyopathy guidelines is moving beyond LVEF <=35% alone in non-ischaemic dilated cardiomyopathy. Pathogenic high-risk arrhythmogenic genotypes — specifically LMNA (Lamin A/C), FLNC, DSP, PLN, RBM20, and TMEM43 — confer extreme risk of malignant ventricular arrhythmias and progressive conduction block EVEN WHEN LVEF IS 36-50%. For LMNA cardiomyopathy, ESC guidelines assign a Class IIa recommendation for primary-prevention transvenous ICD when the validated LMNA 5-year risk of life-threatening VA is >=10% AND a manifest cardiac phenotype is present (NSVT, LVEF <50%, or AV conduction delay). Moreover, because LMNA causes progressive AV block and bradycardia, a TRANSVENOUS ICD (not a subcutaneous S-ICD, which cannot pace!) is required.',
    incorrectOptionExplanations: {
      '0': 'Waiting until LVEF <=35% in LMNA cardiomyopathy is a notorious fatal error because malignant VT/VF and complete heart block occur frequently at LVEF 40-50%.',
      '1': 'Subcutaneous ICDs (S-ICDs) lack chronic bradycardia pacing and anti-tachycardia pacing, making them unsuitable for LMNA patients who already manifest AV conduction disease (PR 240 ms, LAFB).',
      '2': 'A pacemaker alone treats bradycardia but offers zero protection against lethal ventricular tachycardia/fibrillation — any LMNA patient needing pacing should receive an ICD (or CRT-D).',
      '3': 'DANISH enrolled mostly older, ungenotyped non-ischaemic DCM patients with high competing non-arrhythmic mortality (and still showed SCD halving and survival benefit in patients <70 years); it does NOT negate proactive ICD therapy in young high-risk genetic DCM (LMNA/FLNC/LGE+).'
    },
    pathophysiology: 'LMNA encodes nuclear envelope proteins lamin A and C; truncating mutations cause nuclear fragility, early septal fibrosis (explaining mid-wall LGE and PR prolongation/AV block), and lethal scar-related re-entrant VT well before severe global LV systolic failure develops.',
    clinicalReasoning: 'LMNA mutation + PR 240 ms + NSVT + LVEF 44% + septal LGE + 5-yr risk 26% (>=10%) -> Class IIa TRANSVENOUS ICD (NOT S-ICD due to AV conduction disease; NEVER wait for LVEF <=35%).',
    clinicalManagementImplications: 'Also screen first-degree relatives for the familial LMNA variant, advise against intense competitive endurance exercise (which accelerates LMNA disease progression), and monitor for atrial fibrillation/thromboembolism.',
    examinationPearl: 'High-risk DCM genes (LMNA, FLNC, DSP, PLN, RBM20, TMEM43) + LGE scar warrant ICD consideration EVEN AT LVEF >35%! In LMNA (5-yr risk >=10% + NSVT/LVEF<50%/AV block) -> TRANSVENOUS ICD (never S-ICD because of progressive AV block).',
    commonExaminationTrap: 'Refusing primary-prevention ICD in LMNA cardiomyopathy because LVEF is 44% (>35%), or selecting an S-ICD despite manifest AV conduction block.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'IIa', levelOfEvidence: 'B' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'IIa', levelOfEvidence: 'B' }
    ],
    trialIds: ['trial-danish', 'study-gulati-2013-dcm-lge'],
    relatedModuleLinks: ['cmr', 'qbank', 'trials', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1921',
    batchId: 'phase-7a-batch-39',
    title: 'Early intervention vs clinical surveillance in asymptomatic severe aortic stenosis (EARLY TAVR)',
    category: 'Valvular heart disease',
    subcategory: 'Asymptomatic severe aortic stenosis',
    learningObjective: 'Synthesise EARLY TAVR, RECOVERY, and AVATAR trial evidence regarding proactive aortic valve intervention versus watchful waiting in asymptomatic severe aortic stenosis.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '76-year-old man',
    medicalHistory: 'Asymptomatic severe calcific tricuspid aortic stenosis confirmed on negative treadmill stress test. Preserved LVEF 62%. Suitable transfemoral anatomy.',
    clinicalExamination: 'Pulse 70 bpm regular, BP 132/76 mmHg, grade 4/6 harsh late-peaking systolic ejection murmur at right upper sternal border with absent A2.',
    clinicalVignette: 'A 76-year-old man with truly asymptomatic severe calcific tricuspid aortic stenosis (AVA 0.72 cm2, Vmax 4.6 m/s, mean gradient 50 mmHg, LVEF 62%, normal exercise treadmill test) has favourable transfemoral anatomy and asks about early TAVI versus watchful clinical surveillance. Based on the EARLY TAVR randomised trial (NEJM 2024) and ESC/EACTS 2025 VHD updates, what was the key clinical finding of early TAVI versus clinical surveillance?',
    investigations: [
      { label: 'Transthoracic echocardiogram', value: 'AVA 0.72 cm2, Vmax 4.6 m/s, mean gradient 50 mmHg, LVEF 62%', abnormal: true },
      { label: 'Exercise treadmill test', value: 'Normal blood pressure response, asymptomatic to target workload', abnormal: false }
    ],
    options: [
      'Early TAVI significantly reduced the primary composite of death, stroke, or unplanned cardiovascular hospitalisation (driven largely by rapid progression to symptomatic aortic stenosis requiring urgent intervention in the surveillance arm) without increasing procedural mortality or stroke',
      'Early TAVI doubled 30-day stroke and death compared with clinical surveillance, proving watchful waiting is always safer',
      'Watchful clinical surveillance allowed >90% of patients to avoid valve replacement for at least 5 years',
      'Early intervention in asymptomatic severe AS is beneficial ONLY when LVEF has already dropped below 40%',
      'Statin therapy at 80 mg daily halts progression of severe calcific aortic stenosis and avoids TAVI'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'In the landmark EARLY TAVR trial (901 patients aged >=65 years with truly asymptomatic severe AS confirmed by negative stress test, LVEF >=50%, suitable transfemoral anatomy), early balloon-expandable TAVI reduced the primary composite of all-cause death, stroke, or unplanned cardiovascular hospitalisation by 50% (26.8% vs 45.3%, HR 0.50, p < 0.001) over median 3.8 years — largely because >70% of patients in the surveillance arm progressed to symptomatic aortic stenosis requiring intervention within just 2 years, frequently presenting with acute heart failure or urgent hospitalisation, while early TAVI also showed numerically lower stroke and no excess procedural risk. Together with surgical RCTs RECOVERY and AVATAR, this reshaped ESC/EACTS 2025 VHD guidelines to support early aortic valve intervention in low-risk asymptomatic severe AS.',
    incorrectOptionExplanations: {
      '1': 'Early TAVI demonstrated very low periprocedural risk and did NOT increase stroke or mortality compared with clinical surveillance.',
      '2': 'Over 70% of patients assigned to clinical surveillance crossed over to TAVI within 2 years (and ~87% by median 3.8 years), showing how rapidly severe AS becomes symptomatic.',
      '3': 'Waiting until LVEF drops below 50% (let alone <40%) already represents established myocardial decompensation (Class I trigger); EARLY TAVR, RECOVERY, and AVATAR demonstrated benefit while LVEF is still preserved.',
      '4': 'SEAS, SALTIRE, and ASTRONOMER proved that statins do NOT slow haemodynamic progression of calcific aortic stenosis.'
    },
    pathophysiology: 'Severe aortic stenosis imposes relentless concentric pressure overload causing progressive diffuse interstitial fibrosis and myocyte apoptosis well before overt dyspnoea or syncope appears, leading to abrupt decompensation during watchful waiting.',
    clinicalReasoning: 'Asymptomatic severe AS + preserved LVEF + low procedural risk + suitable transfemoral anatomy -> Heart Team shared decision-making favouring early TAVI (EARLY TAVR, ESC/EACTS 2025 VHD) rather than waiting for acute decompensation; note statins do NOT halt AS progression.',
    clinicalManagementImplications: 'Discuss Heart Team options including lifetime valve management, coronary access, and pacemaker risk; never delay intervention once Vmax >=5.0 m/s, LVEF <50%, elevated BNP >3x normal, or symptoms emerge.',
    examinationPearl: 'EARLY TAVR (2024): Early TAVI in asymptomatic severe AS cut death/stroke/unplanned CV hospitalisation by 50% (HR 0.50); >70% of surveillance patients needed AVR within 2 years. Also remember: statins do NOT slow calcific AS progression!',
    commonExaminationTrap: 'Believing watchful waiting safely defers intervention for many years in asymptomatic severe AS, or prescribing statins specifically to regress aortic valve calcification.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'IIa', levelOfEvidence: 'A' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'IIa', levelOfEvidence: 'B' }
    ],
    trialIds: ['trial-early-tavr', 'trial-partner-3'],
    relatedModuleLinks: ['echo', 'trials', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1922',
    batchId: 'phase-7a-batch-39',
    title: 'Heart Team selection of SAVR vs TAVI in a younger patient with bicuspid severe AS and aortopathy',
    category: 'Valvular heart disease',
    subcategory: 'Aortic stenosis Heart Team decision-making',
    learningObjective: 'Integrate age, life expectancy, bicuspid valve anatomy, and concomitant ascending aortopathy (>=45 mm) to favour SAVR plus ascending aortic repair over TAVI.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '61-year-old man',
    medicalHistory: 'Congenital bicuspid aortic valve (Sievers type 1 with heavy raphe calcification) presenting with exertional dyspnoea and presyncope. Low surgical risk (EuroSCORE II 1.1%).',
    clinicalExamination: 'BP 126/74 mmHg, HR 68 bpm, grade 4/6 harsh systolic ejection murmur radiating to carotids.',
    clinicalVignette: 'A 61-year-old low-risk man (life expectancy >20 years) presents with symptomatic severe bicuspid aortic stenosis (AVA 0.70 cm2, mean gradient 54 mmHg). ECG-gated CT demonstrates a heavily calcified bicuspid raphe and an ascending thoracic aortic aneurysm measuring 47 mm. Coronary arteries are unobstructed. Which definitive intervention is recommended by both ESC/EACTS 2025 and ACC/AHA 2020 VHD guidelines?',
    investigations: [
      { label: 'Echocardiogram', value: 'Bicuspid severe AS (AVA 0.70 cm2, mean gradient 54 mmHg, LVEF 60%)', abnormal: true },
      { label: 'ECG-gated CT aortogram', value: 'Sievers type 1 heavily calcified bicuspid raphe; ascending aorta diameter 47 mm (>=45 mm)', abnormal: true },
      { label: 'Surgical risk', value: 'Age 61, EuroSCORE II 1.1% (low surgical risk)', abnormal: false }
    ],
    options: [
      'Transfemoral TAVI alone followed by surveillance of the 47 mm ascending aorta',
      'Surgical aortic valve replacement (SAVR) with concomitant ascending aortic replacement (indicated at >=45 mm during AVR)',
      'Balloon aortic valvuloplasty as definitive lifelong therapy',
      'Medical management with ramipril and atorvastatin to delay surgery until age 75',
      'Transapical TAVI combined with endovascular ascending aortic stent-grafting'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Three independent guideline factors all strongly favour surgical aortic valve replacement (SAVR) with concomitant ascending aortic replacement in this 61-year-old man: (1) young age (<65-70 years) with long life expectancy (>20 years) where surgical durability and mechanical-vs-bioprosthetic lifetime planning are paramount (ESC/EACTS 2025 & ACC/AHA 2020 Class I SAVR); (2) heavily calcified bicuspid anatomy (higher paravalvular leak, pacemaker, and annular rupture risk with TAVI, largely excluded from pivotal low-risk TAVI trials); and (3) concomitant ascending aortic dilatation of 47 mm — both VHD and aortic guidelines recommend concomitant ascending aortic repair when ascending diameter is >=45 mm at the time of AVR (Class IIa).',
    incorrectOptionExplanations: {
      '0': 'TAVI leaves the 47 mm ascending aneurysm untreated, carries suboptimal geometry/leak risks in heavily calcified bicuspid raphe, and lacks 20-year durability data in a 61-year-old.',
      '2': 'Balloon aortic valvuloplasty suffers nearly 100% restenosis within 6-12 months and is strictly a palliative bridge.',
      '3': 'Symptomatic severe aortic stenosis carries ~50% 2-year mortality without valve replacement; medical therapy cannot substitute for AVR.',
      '4': 'Transapical TAVI is inferior to both transfemoral TAVI and SAVR, and ascending TEVAR is not standard therapy for operable aortopathy.'
    },
    pathophysiology: 'Bicuspid aortic valves experience abnormal helical aortic wall shear stress combined with intrinsic medial degeneration, frequently causing concomitant ascending aortic aneurysm that requires simultaneous surgical repair once >=45 mm at the time of AVR.',
    clinicalReasoning: 'Age 61 (<65-70) + low surgical risk + heavily calcified bicuspid valve + ascending aorta 47 mm (>=45 mm concomitant surgery threshold) -> Class I SAVR + concomitant ascending aortic replacement.',
    clinicalManagementImplications: 'Conduct shared decision-making regarding mechanical vs bioprosthetic surgical prosthesis (balancing warfarin durability vs future valve-in-valve TAVI feasibility) and screen first-degree relatives for bicuspid aortic valve and aortopathy.',
    examinationPearl: 'SAVR strongly favoured over TAVI when: age <65-70 (long life expectancy), heavily calcified bicuspid valve, concomitant ascending aorta >=45 mm (repair simultaneously!), concomitant multivessel CAD/other valve surgery, or unsuitable transfemoral access.',
    commonExaminationTrap: 'Recommending TAVI for every low-risk severe AS patient without accounting for young age (<65), calcified bicuspid morphology, and concomitant 47 mm aortopathy.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'I', levelOfEvidence: 'A' },
      { id: 'esc-2024-paad', recommendationClass: 'IIa', levelOfEvidence: 'C' }
    ],
    trialIds: ['trial-partner-3'],
    relatedModuleLinks: ['echo', 'ct', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1923',
    batchId: 'phase-7a-batch-39',
    title: 'Surgical timing triggers in asymptomatic severe chronic aortic regurgitation',
    category: 'Valvular heart disease',
    subcategory: 'Chronic aortic regurgitation',
    learningObjective: 'Identify Class I LV systolic and end-systolic dimension thresholds triggering surgery in asymptomatic severe chronic aortic regurgitation.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '48-year-old man',
    medicalHistory: 'Known bicuspid aortic valve with chronic severe aortic regurgitation followed annually. Completely asymptomatic, swims 1 km daily.',
    clinicalExamination: 'BP 146/54 mmHg (wide pulse pressure), collapsing water-hammer pulse, grade 3/6 early diastolic decrescendo murmur along left sternal border, displaced hyperdynamic apex.',
    clinicalVignette: 'An asymptomatic 48-year-old man (BSA 2.0 m2) with chronic severe aortic regurgitation (holodiastolic flow reversal in descending aorta, vena contracta 7.5 mm, regurgitant volume 72 mL) attends annual follow-up. His aortic root measures 41 mm. Over the past year his LVEF fell from 58% to 49% and his LV end-systolic diameter increased from 47 mm to 53 mm (LVESDi 26.5 mm/m2). What is the most appropriate management?',
    investigations: [
      { label: 'AR severity', value: 'Severe chronic AR (VC 7.5 mm, RVol 72 mL, holodiastolic aortic reversal)', abnormal: true },
      { label: 'LV remodelling & LVEF', value: 'LVEF 49% (down from 58%), LVESD 53 mm (>50 mm), LVESDi 26.5 mm/m2 (>25 mm/m2)', abnormal: true },
      { label: 'Aortic root', value: '41 mm (normal)', abnormal: false }
    ],
    options: [
      'Start high-dose nifedipine to regress LV dimensions and defer surgery until dyspnoea develops',
      'Continue 6-monthly surveillance until LVEF drops below 40% or LVESD exceeds 60 mm',
      'Refer now for aortic valve surgery (Class I indication based on LVEF <=50% and LVESD >50 mm / LVESDi >25 mm/m2)',
      'Perform transfemoral TAVI with a standard balloon-expandable valve as first-line over surgery',
      'Restrict exercise and start beta-blocker therapy alone to prolong diastole'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'In asymptomatic chronic severe aortic regurgitation, waiting for symptoms after LV systolic dysfunction or excessive end-systolic dilatation develops leads to irreversible myocardial fibrosis and reduced postoperative survival. Both ESC/EACTS 2025 and ACC/AHA 2020 VHD guidelines mandate surgical aortic valve intervention (Class I) in asymptomatic severe AR once LVEF falls to <=50% (ACC/AHA uses <=55%) OR LVESD exceeds 50 mm (or indexed LVESDi >25 mm/m2, with ESC/EACTS considering even earlier intervention at LVESDi >20-22 mm/m2 / LVEF <=55% in low-risk patients). Here BOTH LVEF (49%) and LVESD (53 mm, LVESDi 26.5 mm/m2) have crossed Class I surgical thresholds.',
    incorrectOptionExplanations: {
      '0': 'Vasodilators (nifedipine/ACEi) do NOT delay the need for surgery in normotensive asymptomatic severe AR once LV dysfunction or LVESD >50 mm occurs.',
      '1': 'Deferring surgery until LVEF <40% or LVESD >60 mm results in severe irreversible postoperative heart failure and high mortality.',
      '3': 'Standard TAVI valves rely on annular calcification for anchoring; pure non-calcific aortic regurgitation carries high risk of valve embolisation and paravalvular leak, making open surgery the Class I standard in operable patients.',
      '4': 'Beta-blockers slow heart rate and lengthen diastole, potentially increasing regurgitant volume per beat, and do not substitute for Class I surgery.'
    },
    pathophysiology: 'Chronic severe AR imposes combined volume AND systolic pressure overload (elevated systolic BP from huge stroke volume), driving eccentric hypertrophy and eventual sarcomeric failure reflected by rising LVESD (>50 mm) and declining LVEF (<=50-55%).',
    clinicalReasoning: 'Asymptomatic severe chronic AR -> Class I surgical triggers: LVEF <=50% (<=55% ACC/AHA) OR LVESD >50 mm (LVESDi >25 mm/m2) -> refer for surgical AVR (or valve-sparing repair if anatomically feasible at expert centre).',
    clinicalManagementImplications: 'Refer to an experienced aortic valve surgical centre to evaluate valve repair vs replacement options before LVEF deteriorates further.',
    examinationPearl: 'Asymptomatic severe chronic AR Class I surgical rule of 50/50/25: LVEF <=50% (ACC/AHA <=55%) OR LVESD >50 mm OR LVESDi >25 mm/m2. Contrast with Primary MR rule of 60/40 (LVEF <=60% / LVESD >=40 mm).',
    commonExaminationTrap: 'Waiting for symptoms or using vasodilators/TAVI instead of timely surgical AVR once LVESD exceeds 50 mm and LVEF falls below 50%.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['echo', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1924',
    batchId: 'phase-7a-batch-39',
    title: 'Strict contraindication to DOACs and target INR for mechanical heart valve prostheses',
    category: 'Valvular heart disease',
    subcategory: 'Prosthetic valve antithrombotic therapy',
    learningObjective: 'Enforce lifelong vitamin K antagonist (warfarin) therapy with prosthesis-appropriate INR targets for mechanical heart valves and recognise Class III harm of all DOACs (RE-ALIGN / PROACT Xa).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '54-year-old man',
    medicalHistory: 'Mechanical bileaflet On-X aortic valve replacement implanted 2 years ago for bicuspid aortic stenosis. Sinus rhythm, LVEF 60%, no prior thromboembolism.',
    clinicalExamination: 'Crisp metallic closing click, BP 122/74 mmHg, HR 66 bpm.',
    clinicalVignette: 'A 54-year-old man with a mechanical bileaflet aortic valve prosthesis implanted 2 years ago asks to switch from warfarin to apixaban 5 mg twice daily because he finds monthly INR blood tests inconvenient. He is in sinus rhythm with normal LVEF and no prior thromboembolic events. What is the most accurate evidence-based counselling?',
    investigations: [
      { label: 'Prosthesis', value: 'Bileaflet mechanical aortic valve (normal function on TTE)', abnormal: false },
      { label: 'Recent INRs', value: 'Time in therapeutic range 78%', abnormal: false }
    ],
    options: [
      'Switch to apixaban 5 mg twice daily because PROACT Xa proved apixaban is non-inferior to warfarin for On-X mechanical aortic valves',
      'Switch to dabigatran 150 mg twice daily because RE-ALIGN proved superior safety in mechanical valves',
      'Switch to dual antiplatelet therapy (aspirin plus clopidogrel) because bileaflet aortic valves are low thrombogenicity',
      'Continue lifelong vitamin K antagonist (warfarin) — ALL direct oral anticoagulants (dabigatran, apixaban, rivaroxaban, edoxaban) are strictly contraindicated (Class III harm) in mechanical heart valves after excess valve thrombosis and stroke in RE-ALIGN and PROACT Xa',
      'Stop anticoagulation altogether after 2 years once endothelialisation of the sewing ring is complete'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Vitamin K antagonists (warfarin) remain the ONLY safe and approved oral anticoagulant for ALL mechanical heart valves (Class I Level A). Both RE-ALIGN (dabigatran vs warfarin in mechanical valves) and PROACT Xa (apixaban 5 mg BD vs warfarin specifically in low-thrombogenicity On-X mechanical aortic valves, stopped prematurely in 2022) demonstrated unacceptable excess rates of prosthetic valve thrombosis and thromboembolic stroke on DOACs. Consequently, both ESC/EACTS 2025 and ACC/AHA 2020 VHD guidelines assign ALL DOACs a Class III (HARM) recommendation in mechanical heart valves. For convenience and improved TTR, offer patient INR self-monitoring/self-management (Class I) — and for an On-X AVR >=3 months post-op without risk factors, a lower warfarin INR target of 1.5-2.0 plus low-dose aspirin (or standard bileaflet AVR INR 2.5 [2.0-3.0]) is evidence-based.',
    incorrectOptionExplanations: {
      '0': 'PROACT Xa was stopped early by the DSMB due to excess thromboembolic events (4.2% vs 1.3%/patient-year, including valve thrombosis and ischaemic stroke) in the apixaban arm.',
      '1': 'RE-ALIGN was terminated prematurely because dabigatran increased BOTH thromboembolic complications (stroke/valve thrombosis) AND major bleeding compared with warfarin.',
      '2': 'Dual antiplatelet therapy without VKA carries catastrophic mechanical valve thrombosis risk (Class III harm).',
      '4': 'Pyrolytic carbon mechanical leaflets NEVER endothelialise and require lifelong uninterrupted VKA anticoagulation.'
    },
    pathophysiology: 'Artificial mechanical valve surfaces activate the contact pathway (Factor XII -> XI -> IX) generating explosive local thrombin bursts that overwhelm single-target DOACs (Factor IIa or Xa inhibitors), whereas warfarin depletes multiple coagulation factors simultaneously (II, VII, IX, X) across both intrinsic and extrinsic cascades.',
    clinicalReasoning: 'ANY mechanical heart valve (aortic or mitral, including On-X) -> lifelong VKA (warfarin) is MANDATORY; ALL DOACs = Class III HARM (RE-ALIGN & PROACT Xa). Offer INR home self-monitoring to improve convenience and TTR.',
    clinicalManagementImplications: 'Support home point-of-care INR self-testing (which significantly improves TTR and reduces thromboembolism) and maintain target INR 2.5 for standard bileaflet AVR without risk factors (3.0 for MVR or AVR with risk factors such as AF, LVEF <35%, prior embolism).',
    examinationPearl: 'Mechanical heart valves = lifelong WARFARIN ONLY! ALL DOACs are Class III HARM (RE-ALIGN = dabigatran failed; PROACT Xa = apixaban failed even in On-X AVR). Note also: DOACs are contraindicated in moderate-to-severe rheumatic mitral stenosis (INVICTUS).',
    commonExaminationTrap: 'Thinking apixaban is approved for On-X mechanical aortic valves after forgetting that PROACT Xa was halted early for excess valve thrombosis/stroke.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'III', levelOfEvidence: 'B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'III', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1925',
    batchId: 'phase-7a-batch-39',
    title: 'Concomitant tricuspid annuloplasty during left-sided valve surgery',
    category: 'Valvular heart disease',
    subcategory: 'Tricuspid regurgitation',
    learningObjective: 'Apply guideline indications for concomitant tricuspid valve repair during left-sided valve surgery when severe TR or tricuspid annular dilatation (>=40 mm or >=21 mm/m2) is present.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '66-year-old woman',
    medicalHistory: 'Severe degenerative primary mitral regurgitation scheduled for surgical mitral valve repair. Persistent atrial fibrillation.',
    clinicalExamination: 'BP 126/74 mmHg, HR 72 bpm irregularly irregular, grade 4/6 apical pansystolic murmur, mild ankle oedema.',
    clinicalVignette: 'A 66-year-old woman with severe degenerative mitral regurgitation and persistent atrial fibrillation is scheduled for elective surgical mitral valve repair. Preoperative echocardiography also reveals moderate secondary tricuspid regurgitation (vena contracta 5 mm) with a dilated tricuspid annulus measuring 44 mm in the apical four-chamber view (24 mm/m2) and preserved RV systolic function. What is the most appropriate intraoperative management of her tricuspid valve?',
    investigations: [
      { label: 'Mitral valve', value: 'Severe primary MR (P2 prolapse) scheduled for surgical repair', abnormal: true },
      { label: 'Tricuspid valve & Annulus', value: 'Moderate secondary TR; tricuspid annular diameter 44 mm (24 mm/m2; threshold >=40 mm or >=21 mm/m2)', abnormal: true },
      { label: 'Right ventricular function', value: 'Preserved (TAPSE 20 mm, FAC 42%)', abnormal: false }
    ],
    options: [
      'Leave the tricuspid valve untouched because moderate TR always resolves completely after mitral valve repair',
      'Perform prophylactic mechanical tricuspid valve replacement rather than annuloplasty',
      'Cancel mitral valve repair because moderate TR makes surgery prohibitively high risk',
      'Defer tricuspid intervention until severe symptomatic right heart failure and cirrhosis develop years later',
      'Perform concomitant surgical tricuspid ring annuloplasty at the time of mitral valve repair (Class IIa indication for mild-to-moderate secondary TR with annular dilatation >=40 mm or >=21 mm/m2)'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Secondary tricuspid regurgitation frequently fails to regress — and often progressively worsens — after isolated left-sided valve surgery once annular dilatation has occurred, while late reoperation for isolated severe TR carries high operative mortality (8-15%). Both ESC/EACTS 2025 and ACC/AHA 2020 VHD guidelines therefore issue a Class I recommendation for concomitant tricuspid valve surgery when SEVERE TR is present during left-sided surgery, AND a Class IIa recommendation for concomitant tricuspid annuloplasty in MILD-TO-MODERATE secondary TR whenever tricuspid annular dilatation is present (>=40 mm or >=21 mm/m2 on 2D echo) or prior right heart failure occurred — supported by the CTSN randomised trial showing markedly less progression to severe TR with concomitant repair (with awareness of a modest increase in permanent pacemaker need).',
    incorrectOptionExplanations: {
      '0': 'Annular dilatation >=40 mm predicts progressive late severe TR even after successful correction of mitral regurgitation.',
      '1': 'Rigid or semi-rigid ring annuloplasty repair is strongly preferred over valve replacement; mechanical tricuspid prostheses carry high thrombosis risk in the low-pressure right heart.',
      '2': 'Moderate TR with preserved RV function does NOT contraindicate mitral valve repair; adding a tricuspid annuloplasty ring adds minimal surgical risk.',
      '3': 'Waiting for late isolated severe TR with RV failure/hepatic congestion results in markedly worse surgical outcomes and mortality.'
    },
    pathophysiology: 'Chronic left-sided valve disease and atrial fibrillation dilate the right atrium and thin posterior-anterior tricuspid annulus (the septal annulus is fixed to the fibrous skeleton), creating self-perpetuating secondary TR unless stabilised by ring annuloplasty.',
    clinicalReasoning: 'Left-sided valve surgery + TR check: Severe TR -> Class I concomitant TV repair. Mild-moderate TR + annulus >=40 mm (or >=21 mm/m2) -> Class IIa concomitant TV ring annuloplasty.',
    clinicalManagementImplications: 'Use a prosthetic ring annuloplasty (superior durability to suture De Vega annuloplasty) and counsel the patient preoperatively about the modest ~10-14% pacemaker risk associated with concomitant TV repair (CTSN trial).',
    examinationPearl: 'During left-sided valve surgery: Severe TR = Class I concomitant TV repair; Mild-moderate TR with tricuspid annulus >=40 mm (or >=21 mm/m2) = Class IIa concomitant ring annuloplasty.',
    commonExaminationTrap: 'Ignoring a 44 mm dilated tricuspid annulus during mitral surgery in the false belief that moderate TR always disappears postoperatively.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'IIa', levelOfEvidence: 'B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'IIa', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['echo', 'qbank', 'guidelines']
  })
];
