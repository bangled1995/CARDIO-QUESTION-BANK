import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const BATCH_35B_QUESTIONS: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1714',
    batchId: 'phase-7a-batch-35',
    title: 'Typical slow-fast AV nodal reentrant tachycardia (AVNRT): modified Valsalva, adenosine, and curative slow-pathway ablation',
    category: 'Arrhythmias',
    subcategory: 'Supraventricular tachycardia management',
    learningObjective: 'Recognise typical slow-fast AVNRT on 12-lead ECG (pseudo-R\' in V1, RP <70 ms), terminate acutely via modified Valsalva or IV adenosine, and offer curative slow-pathway catheter ablation.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '34-year-old woman',
    medicalHistory: 'Five recurrent episodes over 2 years of abrupt-onset, abrupt-offset rapid regular palpitations accompanied by visible neck pounding ("frog sign"); structurally normal heart.',
    clinicalExamination: 'Haemodynamically stable (BP 116/74 mmHg), regular rapid pulse 188 bpm, rapid jugular venous cannon A waves ("frog sign"), clear lungs.',
    clinicalVignette: 'The 12-lead ECG during tachycardia reveals a regular narrow-complex tachycardia (QRS 84 ms) at 188 bpm with a subtle positive deflection at the end of the QRS in lead V1 (pseudo-R\' wave) and a pseudo-S wave in leads II, III, and aVF (RP interval 45 ms), both of which disappear on her baseline sinus rhythm ECG.',
    investigations: [
      { label: 'Tachycardia 12-lead ECG', value: 'Regular narrow-complex tachycardia 188 bpm; pseudo-R\' in V1 and pseudo-S in II/III/aVF (RP <70 ms)', abnormal: true },
      { label: 'Baseline sinus ECG', value: 'Normal sinus rhythm, normal PR 152 ms, no delta wave, no pseudo-R\' in V1', abnormal: false }
    ],
    options: [
      'Deliver immediate 200 J unsynchronised defibrillation shock',
      'Initiate lifelong oral amiodarone 400 mg daily as first-line chronic suppression in a 34-year-old woman',
      'Implant a dual-chamber permanent pacemaker to override supraventricular tachycardia',
      'Perform the postural modified Valsalva manoeuvre (REVERT technique) first-line acutely, escalating to rapid IV adenosine (6 mg -> 12 mg) if unsuccessful, and offer elective catheter ablation of the AV nodal slow pathway (>95% curative success, <1% AV block risk) for recurrent symptomatic AVNRT',
      'Administer intravenous digoxin bolus as the fastest emergency cardioversion agent'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Abrupt regular narrow-complex tachycardia with neck pounding ("frog sign" from simultaneous atrial contraction against closed AV valves) and a short-RP (<70 ms) pseudo-R\' in V1 / pseudo-S in inferior leads (retrograde P wave buried at the terminal QRS) is the textbook signature of typical slow-fast AV nodal reentrant tachycardia (AVNRT). Per ESC 2019 and ACC/AHA/HRS SVT guidelines, acute haemodynamically stable management starts with vagal manoeuvres — specifically the postural modified Valsalva manoeuvre (15 s semi-recumbent 40 mmHg strain followed by immediate supine positioning with 45-degree passive leg raise, achieving ~43% conversion in REVERT vs ~17% standard Valsalva) — followed by rapid IV adenosine (6 mg, then 12 mg). For recurrent symptomatic AVNRT, catheter ablation of the slow pathway is Class I first-line definitive curative therapy (>95% cure, <1% permanent AV block risk).',
    incorrectOptionExplanations: {
      '0': 'Unsynchronised defibrillation in a haemodynamically stable narrow-complex SVT is inappropriate and risks R-on-T ventricular fibrillation.',
      '1': 'Amiodarone carries severe cumulative thyroid, pulmonary, hepatic, and teratogenic toxicity and has NO role as first-line therapy in benign curable AVNRT.',
      '2': 'Permanent pacing does not cure AVNRT and is never indicated.',
      '4': 'IV digoxin has a slow onset of several hours and is ineffective for acute SVT termination.'
    },
    pathophysiology: 'Dual AV nodal physiology (a slow-conducting pathway with short refractory period and a fast-conducting pathway with long refractory period) allows a premature atrial beat to block in the fast pathway, travel down the slow pathway, and return rapidly up the fast pathway, depolarising atria and ventricles nearly simultaneously.',
    clinicalReasoning: 'Regular narrow-complex tachycardia 188 bpm + frog sign + pseudo-R\' in V1 (RP <70 ms) -> typical slow-fast AVNRT -> modified Valsalva -> IV adenosine -> elective slow-pathway catheter ablation (Class I).',
    clinicalManagementImplications: 'If the patient prefers not to undergo ablation immediately, intermittent pill-in-the-pocket or daily beta-blocker / verapamil / diltiazem are Class IIa alternatives (avoiding verapamil/diltiazem if pre-excitation were ever present).',
    examinationPearl: 'Typical slow-fast AVNRT = frog sign + pseudo-R\' in V1 / pseudo-S in II, III, aVF (RP <70 ms) -> Modified Valsalva (REVERT) -> IV adenosine -> Slow-pathway ablation (Class I, >95% cure).',
    commonExaminationTrap: 'Prescribing amiodarone for young AVNRT or failing to recognise pseudo-R\' in V1 as a retrograde P wave rather than incomplete RBBB.',
    guidelineIds: [
      { id: 'esc-2019-svt', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-hrs-2015-svt', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['ecg', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1715',
    batchId: 'phase-7a-batch-35',
    title: 'Brugada syndrome with spontaneous Type 1 ECG, arrhythmic syncope, fever triggers, and oral quinidine for electrical storm',
    category: 'Arrhythmias',
    subcategory: 'Inherited channelopathies and sudden death prevention',
    learningObjective: 'Manage spontaneous Type 1 Brugada syndrome with arrhythmic syncope using ICD implantation, strict fever/drug avoidance, and isoproterenol/quinidine (rather than amiodarone or flecainide) for recurrent VF storm.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '39-year-old man',
    medicalHistory: 'Awoke last night with nocturnal agonal breathing followed by sudden syncope while recovering from an influenza fever (39.1 C); structurally normal heart on echocardiography and CMR.',
    clinicalExamination: 'Temperature 38.8 C, BP 118/72 mmHg, HR 84 bpm, normal cardiopulmonary exam.',
    clinicalVignette: 'The 12-lead ECG demonstrates a spontaneous Type 1 Brugada pattern: 3 mm coved ST-segment elevation smoothly descending into an inverted T wave in leads V1 and V2 (recorded in the standard 4th and high 2nd–3rd intercostal spaces). Telemetry captures two brief self-terminating runs of polymorphic VT triggered by short-coupled PVCs.',
    investigations: [
      { label: '12-lead ECG', value: 'Spontaneous Type 1 coved ST elevation (3 mm) + inverted T wave in V1–V2', abnormal: true },
      { label: 'Telemetry & symptoms', value: 'Nocturnal agonal syncope during fever (39.1 C) with short-coupled polymorphic VT runs', abnormal: true },
      { label: 'Cardiac MRI', value: 'Structurally normal heart, normal LVEF/RVEF, no LGE', abnormal: false }
    ],
    options: [
      'Prescribe oral flecainide or propafenone to suppress the short-coupled PVCs',
      'Treat with beta-blocker monotherapy alone and defer ICD because beta-blockers prevent Brugada VF completely',
      'Administer intravenous ajmaline challenge immediately despite an already diagnostic spontaneous Type 1 ECG',
      'Observe conservatively without an ICD because nocturnal fever-triggered syncope is vasovagal',
      'Treat fever aggressively with antipyretics, enforce lifelong avoidance of Brugadagenic drugs (BrugadaDrugs.org) and excessive alcohol, implant an ICD (Class IIa for spontaneous Type 1 + arrhythmic syncope; Class I if aborted arrest), and use intravenous isoproterenol acutely or oral quinidine (Ito blocker) — plus epicardial RVOT ablation if refractory — for recurrent VF storm'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Spontaneous Type 1 coved ST-segment elevation >=2 mm in >=1 right precordial lead (V1–V2) paired with nocturnal agonal breathing and arrhythmic syncope (or aborted cardiac arrest) defines high-risk Brugada syndrome. Universal Class I measures include IMMEDIATE aggressive antipyretic treatment of fever (heat accelerates SCN5A sodium channel inactivation!), strict avoidance of sodium-channel-blocking and Brugadagenic drugs (flecainide, propafenone, ajmaline, tricyclics, lithium, propofol, cocaine), and avoiding heavy alcohol binges. ICD implantation is indicated (Class I for aborted arrest / documented sustained VT; Class IIa for spontaneous Type 1 + arrhythmic syncope). Uniquely, for acute Brugada electrical storm, IV ISOPROTERENOL (augments ICa-L to restore the epicardial action potential dome!) and chronic ORAL QUINIDINE (blocks transient outward K+ current Ito!) are the drugs of choice — alongside RVOT anterior epicardial substrate ablation if refractory.',
    incorrectOptionExplanations: {
      '0': 'Class IC sodium-channel blockers (flecainide, propafenone, ajmaline) UNMASK and severely WORSEN Brugada syndrome, precipitating lethal VF storm!',
      '1': 'Beta-blockers do NOT prevent Brugada VF (in fact high vagal tone/bradycardia promotes nocturnal Brugada VF) and cannot replace an ICD in symptomatic spontaneous Type 1 Brugada.',
      '2': 'Sodium-channel blocker provocation (ajmaline/flecainide) is strictly UNNECESSARY and potentially hazardous once a spontaneous Type 1 ECG is already present.',
      '3': 'Nocturnal agonal respiration with syncope during fever and polymorphic VT runs is classic arrhythmic syncope, NOT benign vasovagal syncope.'
    },
    pathophysiology: 'Loss-of-function SCN5A (Na+ channel) variants (or polygenic substrate) create an outward Ito-over-INa imbalance in the right ventricular outflow tract epicardium, producing epicardial conduction delay/loss of action potential dome, transmural dispersion of repolarisation, and phase-2 reentrant polymorphic VT/VF — dramatically exacerbated by fever and vagal tone.',
    clinicalReasoning: 'Spontaneous Type 1 coved V1–V2 + fever + nocturnal agonal arrhythmic syncope + PVT = high-risk Brugada -> aggressive fever control + avoid Brugadagenic drugs + ICD + IV isoproterenol / oral quinidine (and epicardial RVOT ablation if recurrent shocks).',
    clinicalManagementImplications: 'Also screen all first-degree relatives with standard and high-precordial-lead (2nd/3rd intercostal space) ECGs and offer SCN5A genetic counselling.',
    examinationPearl: 'Brugada storm drugs are UNIQUE: IV ISOPROTERENOL acutely + oral QUINIDINE chronically (blocks Ito) + epicardial RVOT ablation if refractory! NEVER give flecainide/propafenone, and treat FEVER aggressively!',
    commonExaminationTrap: 'Giving flecainide or beta-blockers for Brugada VF storm, or performing an ajmaline challenge when a spontaneous Type 1 ECG is already documented.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['ecg', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1716',
    batchId: 'phase-7a-batch-35',
    title: 'Idiopathic verapamil-sensitive left posterior fascicular ventricular tachycardia (Belhassen VT)',
    category: 'Arrhythmias',
    subcategory: 'Idiopathic ventricular tachycardia',
    learningObjective: 'Recognise Belhassen left posterior fascicular VT (RBBB + superior left-axis deviation, relatively narrow QRS 120–140 ms in a young normal heart) and treat acutely with IV verapamil and definitively with catheter ablation.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '24-year-old man',
    medicalHistory: 'Previously healthy university runner presenting with sudden sustained palpitations after light jogging; structurally normal heart on echocardiography and CMR.',
    clinicalExamination: 'Haemodynamically stable (BP 114/72 mmHg), regular tachycardia 176 bpm, clear lungs.',
    clinicalVignette: 'The 12-lead ECG shows a regular tachycardia at 176 bpm with a relatively narrow wide-complex QRS of 132 ms, classic right bundle branch block (RBBB) morphology in V1, marked superior left-axis deviation (-70 degrees), and subtle AV dissociation with occasional capture beats. Two doses of rapid IV adenosine (6 mg and 12 mg) fail completely to terminate or slow the rhythm.',
    investigations: [
      { label: 'Tachycardia 12-lead ECG', value: 'Regular tachycardia 176 bpm, QRS 132 ms, RBBB + left superior axis deviation (-70 deg), AV dissociation', abnormal: true },
      { label: 'Response to IV adenosine', value: 'Completely unresponsive to 6 mg and 12 mg IV adenosine', abnormal: true },
      { label: 'Echocardiography', value: 'Structurally normal heart, LVEF 62%', abnormal: false }
    ],
    options: [
      'Idiopathic verapamil-sensitive left posterior fascicular ventricular tachycardia (Belhassen VT) — administer intravenous verapamil acutely (Class I) and offer curative catheter ablation of the left posterior fascicular Purkinje network (>90–95% success)',
      'Supraventricular tachycardia with rate-related right bundle branch block aberrancy — repeat adenosine at 36 mg',
      'Right ventricular outflow tract (RVOT) adenosine-sensitive VT — note RVOT VT displays LBBB + inferior axis, not RBBB + superior left axis',
      'Ischaemic scar-related VT requiring urgent implantable cardioverter-defibrillator (ICD) implantation',
      'Pre-excited antidromic AVRT requiring urgent procainamide and accessory pathway ablation'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'A young patient with a structurally normal heart presenting with a haemodynamically stable, adenosine-resistant, relatively narrow (120–140 ms) tachycardia displaying RBBB morphology + left superior axis deviation + AV dissociation has the classic textbook presentation of idiopathic left posterior fascicular VT (Belhassen VT — the most common form of fascicular VT, ~90%). Because the reentrant circuit involves slow calcium-channel-dependent Purkinje fibres adjacent to the left posterior fascicle, it is UNIQUELY terminated by intravenous VERAPAMIL (ESC 2022 Class I, Level C) — whereas adenosine fails! Catheter ablation targeting the diastolic Purkinje potential achieves >90–95% permanent cure (Class I) without needing an ICD.',
    incorrectOptionExplanations: {
      '1': 'Presence of AV dissociation and capture beats definitively proves ventricular tachycardia (not SVT with aberrancy), and Belhassen VT is characteristically unresponsive to adenosine.',
      '2': 'RVOT VT exhibits LEFT bundle branch block morphology with an INFERIOR axis (tall positive R waves in II, III, aVF) and IS characteristically sensitive to adenosine — the exact opposite of left posterior fascicular VT (RBBB + superior left axis + verapamil-sensitive).',
      '3': 'Idiopathic fascicular VT in a structurally normal heart carries an excellent benign prognosis and does NOT require an ICD; catheter ablation is curative.',
      '4': 'Antidromic AVRT shows 1:1 AV association (no AV dissociation) and baseline pre-excitation.'
    },
    pathophysiology: 'A small macro-reentrant circuit uses slow-conducting verapamil-sensitive L-type calcium-channel Purkinje fibres near the left posterior fascicle as the anterograde limb and the normal Purkinje network as the retrograde limb, activating the ventricles relatively rapidly (QRS 120–140 ms) with an RBBB + left anterior hemiblock pattern.',
    clinicalReasoning: 'Young normal heart + RBBB + left superior axis + QRS 132 ms + AV dissociation + failed adenosine = Belhassen left posterior fascicular VT -> IV verapamil acutely (if haemodynamically stable!) -> curative catheter ablation.',
    clinicalManagementImplications: 'Remember the golden safety caveat: IV verapamil is ONLY given for wide-complex tachycardia when Belhassen fascicular VT is confidently diagnosed in a structurally normal, haemodynamically stable patient — NEVER give verapamil to undifferentiated wide-complex tachycardia or structural-heart scar VT!',
    examinationPearl: 'Contrast the two classic idiopathic VTs in structurally normal hearts: RVOT VT = LBBB + inferior axis (adenosine-sensitive); Belhassen Left Posterior Fascicular VT = RBBB + left superior axis, QRS 120–140 ms (VERAPAMIL-sensitive!).',
    commonExaminationTrap: 'Misdiagnosing narrow-ish (132 ms) Belhassen VT as SVT with bifascicular aberrancy, or confusing its RBBB + left axis pattern with RVOT VT (LBBB + inferior axis).',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['ecg', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1717',
    batchId: 'phase-7a-batch-35',
    title: 'Catheter ablation as first-line curative therapy for high-burden PVC-induced cardiomyopathy',
    category: 'Arrhythmias',
    subcategory: 'PVC-induced cardiomyopathy',
    learningObjective: 'Recognise reversible PVC-induced cardiomyopathy when monomorphic PVC burden exceeds 10–20% without myocardial scar and select catheter ablation as Class I therapy to restore LVEF.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '52-year-old man',
    medicalHistory: 'Six months of progressive exertional fatigue and mild dyspnoea; no ischaemic history; coronary CT angiography shows normal coronary arteries.',
    clinicalExamination: 'BP 120/74 mmHg, frequent regular premature beats every 3rd–4th beat on pulse palpation, mild bibasal crackles.',
    clinicalVignette: 'Transthoracic echocardiography demonstrates newly reduced LVEF of 36% with mild LV dilatation. Cardiac MRI confirms LVEF 36% with ZERO late gadolinium enhancement (no scar or myocarditis). A 7-day ambulatory Holter monitor documents a 28% daily burden of monomorphic PVCs (uniform LBBB, inferior-axis, late V4 precordial transition suggesting RVOT origin) persisting despite 3 months of bisoprolol 10 mg daily and quadruple HFrEF GDMT.',
    investigations: [
      { label: '7-day Holter PVC burden', value: '28% monomorphic PVCs (single RVOT morphology; threshold >10–15% for PVC cardiomyopathy)', abnormal: true },
      { label: 'Cardiac MRI', value: 'LVEF 36%, mild LV dilatation, ZERO late gadolinium enhancement (scar-free)', abnormal: true },
      { label: 'Coronary CT angiography', value: 'Normal unobstructed coronary arteries', abnormal: false }
    ],
    options: [
      'Implant a primary-prevention ICD immediately without attempting PVC suppression',
      'Perform catheter ablation of the monomorphic RVOT PVC focus (ESC 2022 Class I recommendation for cardiomyopathy suspected to be predominantly PVC-induced), which eliminates the >20% PVC burden and restores LVEF towards normal in ~80% of scar-free patients',
      'Prescribe flecainide 100 mg twice daily as first-line drug suppression in a patient with LVEF 36%',
      'Reassure that a 28% PVC burden is benign and incapable of lowering LVEF',
      'Start lifelong oral amiodarone 400 mg daily as preferred long-term therapy over ablation in a 52-year-old'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'A high daily burden of monomorphic PVCs (typically >10–15%, and especially >20% — here 28%) induces reversible dyssynchronous LV systolic dysfunction (PVC-induced cardiomyopathy), particularly when PVCs have wide QRS duration, epicardial/RVOT origin, and interpolative timing. Absence of LGE scar on CMR strongly predicts near-complete LVEF normalisation once the PVC burden is eradicated. Per ESC 2022 VA/SCD guidelines (Class I, Level C) and AHA/ACC/HRS guidelines (Class I), catheter ablation is the preferred first-line therapy for suspected PVC-induced cardiomyopathy (especially for an accessible monomorphic RVOT focus) over long-term amiodarone toxicity, while Class IC antiarrhythmics (flecainide/propafenone) are generally avoided/contraindicated in structural LV dysfunction.',
    incorrectOptionExplanations: {
      '0': 'Immediate ICD implantation is premature because ablating the 28% PVC burden typically normalises LVEF above 50% within 3–6 months, eliminating any ICD indication.',
      '2': 'Class IC sodium-channel blockers (flecainide/propafenone) are traditionally contraindicated in structural heart disease / LV dysfunction (though rarely used with extreme caution only in select non-ischaemic scar-free PVC-CM if ablation fails/declined — never ahead of Class I RVOT catheter ablation!).',
      '3': 'A PVC burden of 28% is well above the 10–15% threshold proven to induce severe reversible LV dysfunction.',
      '4': 'Long-term amiodarone in a 52-year-old carries high cumulative organ toxicity compared with a single curative >85–90%-success RVOT catheter ablation.'
    },
    pathophysiology: 'Frequent ectopic ventricular contractions create chronic electromechanical dyssynchrony, abnormal intracellular calcium cycling, altered sympathetic tone, and eccentric remodelling that completely reverses once sinus activation is restored.',
    clinicalReasoning: '28% monomorphic RVOT PVC burden + LVEF 36% + normal coronaries + ZERO CMR LGE + failed beta-blocker = reversible PVC-induced cardiomyopathy -> Class I catheter ablation (then reassess LVEF at 3–6 months before any ICD consideration).',
    clinicalManagementImplications: 'Continue HFrEF GDMT during recovery and repeat echocardiography plus 24–48 h Holter at 3–6 months post-ablation to verify durable PVC reduction (<1–2%) and LVEF normalisation.',
    examinationPearl: 'Monomorphic PVC burden >10–20% + reduced LVEF + ZERO CMR LGE = reversible PVC-induced cardiomyopathy -> Catheter ablation is Class I first-line therapy (defer ICD until LVEF recovery is reassessed!).',
    commonExaminationTrap: 'Implanting a primary-prevention ICD before ablating a 28% monomorphic PVC burden in a scar-free heart.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['ecg', 'cmr', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1718',
    batchId: 'phase-7a-batch-35',
    title: 'Class I versus Class III QRS morphology and duration criteria for cardiac resynchronisation therapy (CRT)',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'CRT patient selection',
    learningObjective: 'Distinguish the Class I optimal CRT profile (sinus rhythm, LBBB, QRS >=150 ms, LVEF <=35%) from narrow-QRS HFrEF (<130 ms), where CRT increases mortality (EchoCRT Class III Harm).',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '65-year-old woman',
    medicalHistory: 'Non-ischaemic dilated cardiomyopathy (LVEF 27%, NYHA Class III) despite 4 months of maximally tolerated sacubitril/valsartan, carvedilol, eplerenone, and dapagliflozin.',
    clinicalExamination: 'BP 112/68 mmHg, HR 64 bpm, euvolaemic, clear lungs.',
    clinicalVignette: 'Her 12-lead ECG shows sinus rhythm with a classic Strauss true left bundle branch block morphology (broad notched R waves in I, aVL, V5–V6) and a QRS duration of 162 ms. In the adjacent bay, another HFrEF patient (LVEF 27%, NYHA Class III on full GDMT) has sinus rhythm with a narrow QRS duration of 108 ms and mechanical dyssynchrony noted on tissue Doppler echocardiography.',
    investigations: [
      { label: 'Patient A ECG', value: 'Sinus rhythm, true LBBB, QRS duration 162 ms (>=150 ms); LVEF 27% on 4 mo GDMT', abnormal: true },
      { label: 'Patient B ECG & echo', value: 'Sinus rhythm, narrow QRS 108 ms (<130 ms); tissue Doppler mechanical dyssynchrony; LVEF 27%', abnormal: true }
    ],
    options: [
      'Both Patient A and Patient B have identical Class I indications for CRT because echocardiographic mechanical dyssynchrony overrides QRS duration',
      'Neither patient qualifies for CRT until LVEF drops below 20%',
      'Patient A has the highest-grade Class I (Level A) indication for CRT (sinus rhythm, LVEF <=35%, LBBB, QRS >=150 ms), whereas CRT is strictly CONTRAINDICATED (Class III Harm) in Patient B because the EchoCRT trial proved CRT increases mortality when QRS duration is <130 ms regardless of echocardiographic dyssynchrony',
      'Patient B has a stronger CRT indication than Patient A because narrow QRS allows easier coronary sinus cannulation',
      'Patient A should receive a single-chamber RV-only ICD rather than CRT because LBBB already synchronises left ventricular contraction'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Across COMPANION, CARE-HF, MADIT-CRT, and RAFT, the strongest survival, reverse-remodelling, and HF-hospitalisation benefits of CRT occur in symptomatic HFrEF (LVEF <=35% despite >=3 months GDMT) in sinus rhythm with TRUE LBBB morphology and QRS duration >=150 ms (Patient A: ESC 2021 Class I, Level A). Conversely, the landmark EchoCRT trial randomised HFrEF patients with narrow QRS (<130 ms) PLUS echocardiographic mechanical dyssynchrony to CRT-on vs CRT-off and was stopped early for FUTILITY AND INCREASED ALL-CAUSE MORTALITY in the CRT arm (HR 1.81, p=0.02), establishing an absolute Class III (Harm) contraindication to CRT when QRS <130 ms without an AV-block pacing indication!',
    incorrectOptionExplanations: {
      '0': 'Echocardiographic mechanical dyssynchrony NEVER overrides QRS duration <130 ms; EchoCRT proved CRT harms narrow-QRS HFrEF patients even when echo dyssynchrony is present.',
      '1': 'The established CRT LVEF cutoff is <=35% (after >=3 months GDMT), not <20%.',
      '3': 'Narrow QRS (<130 ms) is a Class III Harm contraindication to CRT.',
      '4': 'LBBB causes severe delayed lateral LV wall activation and intraventricular mechanical dyssynchrony; RV-only pacing worsens dyssynchrony, whereas CRT restores synchrony and dramatically improves LVEF and survival.'
    },
    pathophysiology: 'True LBBB delays lateral/posterolateral LV electrical depolarisation by >100 ms relative to the septum, wasting systolic work; epicardial coronary sinus LV lead pacing (or left bundle branch area pacing) restores synchronous septal-to-lateral contraction, reducing mitral regurgitation and driving marked reverse remodelling.',
    clinicalReasoning: 'Patient A (LVEF 27% + NYHA III + SR + LBBB + QRS 162 ms) = Class I, Level A CRT; Patient B (narrow QRS 108 ms + echo dyssynchrony) = Class III Harm against CRT (EchoCRT).',
    clinicalManagementImplications: 'For non-LBBB QRS >=150 ms, CRT holds a Class IIa indication; for LBBB QRS 130–149 ms, Class IIa (ESC 2021); and for QRS <130 ms without AV block, Class III Harm.',
    examinationPearl: 'CRT hierarchy (LVEF <=35%, SR, >=3 mo GDMT): LBBB >=150 ms = Class I (Level A); LBBB 130–149 ms or non-LBBB >=150 ms = Class IIa; QRS <130 ms (even WITH echo dyssynchrony!) = Class III HARM (EchoCRT)!',
    commonExaminationTrap: 'Recommending CRT for a narrow-QRS (<130 ms) HFrEF patient because tissue Doppler echocardiography reports mechanical dyssynchrony.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    relatedModuleLinks: ['ecg', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1719',
    batchId: 'phase-7a-batch-35',
    title: 'Upfront CRT (or conduction-system pacing) over RV-only pacing for high-grade AV block with reduced LVEF <=40% (BLOCK-HF)',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Prevention of pacing-induced cardiomyopathy',
    learningObjective: 'Select de novo CRT (rather than standard RV-only pacing) in patients with high-grade AV block requiring substantial ventricular pacing when LVEF is <=40%, even if intrinsic QRS is narrow.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '73-year-old man',
    medicalHistory: 'Mildly symptomatic ischaemic heart failure (LVEF 38%, NYHA Class II on GDMT) admitted with recurrent presyncope due to newly developed persistent complete (third-degree) AV block.',
    clinicalExamination: 'BP 118/70 mmHg, regular escape rhythm 38 bpm, clear lungs, no peripheral oedema.',
    clinicalVignette: 'Baseline ECG prior to developing complete AV block showed a narrow intrinsic QRS duration of 104 ms. Because he now has complete heart block, he is expected to require nearly 100% ventricular pacing. The team debates implanting a standard dual-chamber (DDD) RV pacemaker versus upfront biventricular CRT-P (or conduction-system pacing).',
    investigations: [
      { label: 'Rhythm & pacing requirement', value: 'Complete (3rd-degree) AV block requiring ~100% ventricular pacing', abnormal: true },
      { label: 'LVEF & baseline QRS', value: 'LVEF 38% (<=40%); prior intrinsic QRS 104 ms', abnormal: true }
    ],
    options: [
      'Implant a standard right ventricular apical DDD pacemaker because intrinsic QRS before AV block was <130 ms (EchoCRT prohibits CRT)',
      'Implant a single-chamber leadless RV-only VVI pacemaker to maximise AV dyssynchrony',
      'Implant a standard RV pacemaker and wait until LVEF deteriorates below 25% before considering an upgrade to CRT',
      'Implant upfront cardiac resynchronisation therapy (CRT — ESC 2021 Class I, Level A for high-degree AV block requiring substantial ventricular pacing with LVEF <40% regardless of NYHA class or narrow baseline QRS, supported by BLOCK-HF) or physiological conduction-system pacing to prevent pacing-induced LV deterioration',
      'Defer pacing permanently and treat complete heart block with oral theophylline'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Do NOT confuse EchoCRT (which prohibits CRT in narrow-QRS HFrEF WITHOUT an AV-block pacing indication) with BLOCK-HF (which studied patients WITH high-grade AV block who MUST be ventricularly paced)! When a patient with LVEF <=40% requires continuous ventricular pacing (e.g. complete AV block), standard right ventricular apical pacing imposes an iatrogenic LBBB dyssynchrony that rapidly precipitates worsening heart failure and death. In the landmark BLOCK-HF trial (n=691, AV block + LVEF <=50%), upfront biventricular CRT reduced the composite of all-cause death, urgent HF visit, or >=15% LVESVi increase by 26% compared with RV pacing. Accordingly, ESC 2021 Pacing guidelines assign a Class I (Level A) recommendation for upfront CRT rather than RV pacing in patients with HFrEF (LVEF <40%) and an indication for ventricular pacing due to high-degree AV block, regardless of NYHA class or narrow baseline QRS!',
    incorrectOptionExplanations: {
      '0': 'EchoCRT applies ONLY to patients with intrinsic narrow-QRS ventricular conduction who do NOT require ventricular pacing; complete AV block forces 100% ventricular pacing, where RV pacing harms an impaired LV (LVEF 38%) and CRT is Class I!',
      '1': 'Single-chamber RV-only VVI pacing destroys BOTH AV synchrony and interventricular synchrony in an impaired LV.',
      '2': 'Waiting for LVEF to crash below 25% subjects the patient to preventable HF hospitalisations and a higher-risk second generator/lead upgrade procedure (infection and venous occlusion risk).',
      '4': 'Complete heart block with symptomatic 38 bpm escape requires permanent pacing (Class I); oral theophylline is unsafe and ineffective.'
    },
    pathophysiology: 'RV apical pacing forces slow cell-to-cell myocardial activation from right apex to left lateral base (iatrogenic LBBB), lowering myocardial efficiency and triggering adverse LV remodelling — especially when LVEF is already reduced (<=40%) and RV pacing burden exceeds 20–40%.',
    clinicalReasoning: 'Complete AV block (~100% expected V-pacing) + LVEF 38% (<=40%) -> upfront CRT (Class I, Level A per ESC 2021 & BLOCK-HF; or physiological His/LBBAP where expertise exists), NOT RV-only DDD pacing!',
    clinicalManagementImplications: 'Similarly, in patients already carrying an RV pacemaker/ICD who subsequently develop LVEF <=35% with >=20% RV pacing burden, upgrading to CRT significantly reduces mortality/HF hospitalisation (BUDAPEST-CRT Upgrade trial).',
    examinationPearl: 'High-degree AV block (expected high V-pacing) + LVEF <=40% -> upfront CRT is Class I, Level A (BLOCK-HF / ESC 2021) EVEN IF baseline QRS was narrow! (EchoCRT only applies when pacing is NOT required.)',
    commonExaminationTrap: 'Misapplying the EchoCRT narrow-QRS contraindication to a patient with complete heart block and LVEF 38% who requires 100% ventricular pacing.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-hrs-2018-bradycardia', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['ecg', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1720',
    batchId: 'phase-7a-batch-35',
    title: 'Evidence-based ICD tachycardia detection programming to prevent inappropriate shocks and reduce mortality (MADIT-RIT)',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'ICD programming and shock reduction',
    learningObjective: 'Apply MADIT-RIT programming principles (high-rate cutoff >=200 bpm, prolonged detection delays, and painless ATP) to cut inappropriate shocks and lower all-cause mortality in primary-prevention ICD recipients.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '61-year-old man',
    medicalHistory: 'Ischaemic cardiomyopathy (LVEF 29%) undergoing uncomplicated de novo single-chamber primary-prevention ICD implantation; history of paroxysmal atrial fibrillation with occasional rapid ventricular responses to 180 bpm.',
    clinicalExamination: 'Post-implant wound clean, BP 118/72 mmHg, HR 64 bpm.',
    clinicalVignette: 'Before hospital discharge, the electrophysiology fellow reviews the ICD tachycardia detection zones. An outdated default template proposes an immediate-shock VT zone starting at 165 bpm with a short 2.5-second detection delay and no antitachycardia pacing (ATP). You revise the programming based on MADIT-RIT, ADVANCE III, and ESC 2022 VA/SCD guidelines.',
    investigations: [
      { label: 'ICD indication', value: 'Primary-prevention ICD in ischaemic HFrEF (LVEF 29%) with paroxysmal AF', abnormal: true },
      { label: 'Proposed outdated settings', value: 'Shock zone >=165 bpm, short 2.5 s detection delay, ATP disabled', abnormal: true }
    ],
    options: [
      'Accept the 165 bpm immediate-shock zone with a 2.5-second detection delay because shocking self-terminating NSVT immediately improves survival',
      'Disable all SVT discriminators so rapid atrial fibrillation at 175 bpm is promptly shocked back to sinus rhythm',
      'Programme a single shock-only zone starting at 140 bpm without antitachycardia pacing',
      'Deactivate all ICD tachycardia therapies permanently to eliminate inappropriate shock risk',
      'Programme a high-rate therapy threshold (>=188–200 bpm for primary prevention), prolonged detection duration (e.g. >=30/40 intervals or 6–12 s / up to 60 s in slower VT monitor/therapy zones), active SVT discriminators, and painless antitachycardia pacing (ATP) prior to/during capacitor charging — as MADIT-RIT proved this cuts inappropriate therapy by ~79% AND reduces all-cause mortality by ~55%'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'In the landmark MADIT-RIT trial (n=1,500 primary-prevention ICD patients), replacing conventional low-rate/short-delay programming (>=170 bpm with 2.5 s delay) with EITHER high-rate therapy (therapy only >=200 bpm) OR prolonged detection delay (60 s at 170–199 bpm, 12 s at 200–249 bpm) reduced first inappropriate therapy by 76–79% (p<0.001) AND dramatically reduced all-cause mortality by 44–55% (p=0.01)! Allowing self-terminating NSVT and rapid AF bursts time to resolve — combined with painless antitachycardia pacing (ATP, which terminates ~75–85% of monomorphic VTs painlessly, including during capacitor charging per PainFREE Rx II) and dual/morphology SVT discriminators — is a Class I (Level A) mandate in ESC 2022 and HRS ICD programming consensus.',
    incorrectOptionExplanations: {
      '0': 'Aggressive low-rate (165 bpm), short-delay (2.5 s) shock programming delivers high rates of painful inappropriate shocks (for AF/sinus tachycardia) and unnecessary shocks for self-terminating NSVT, which directly INCREASE all-cause mortality (myocardial stunning, catecholamine surge, sympathetic remodelling).',
      '1': 'SVT discriminators (onset, stability, QRS morphology/wavelet, AV relationship) are essential to prevent shocking rapid AF.',
      '2': 'A 140 bpm shock-only zone would shock routine exercise sinus tachycardia repeatedly.',
      '3': 'Disabling therapies leaves the patient completely unprotected against fatal VF.'
    },
    pathophysiology: 'Both inappropriate shocks (AF/SVT) and unnecessary shocks (brief NSVT that would have spontaneously terminated) cause acute myocardial electroporation injury, sympathetic storm, anxiety/PTSD, and increased heart failure mortality; prolonged detection allows self-limiting rhythms to settle safely without increasing syncope.',
    clinicalReasoning: 'Primary-prevention ICD + paroxysmal AF -> MADIT-RIT Class I programming: high-rate threshold (>=188–200 bpm) + prolonged detection delay + SVT discriminators + painless ATP.',
    clinicalManagementImplications: 'If a patient has documented slower clinical sustained monomorphic VT (secondary prevention), programme a dedicated VT zone 10–20 bpm below the clinical VT cycle length with prolonged detection and multiple bursts of painless ATP before shock.',
    examinationPearl: 'MADIT-RIT Class I ICD programming: High-rate cutoff (>=200 bpm for primary prevention) + Prolonged detection delay + Painless ATP + SVT discriminators -> slashes inappropriate shocks (~79%) AND cuts all-cause mortality (~55%)!',
    commonExaminationTrap: 'Programming fast 2.5-second detection at 165–170 bpm in primary-prevention ICDs, causing lethal inappropriate shock cascades.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    relatedModuleLinks: ['ecg', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1721',
    batchId: 'phase-7a-batch-35',
    title: 'Acute severe aortic regurgitation: haemodynamic collapse, premature mitral valve closure, and absolute IABP contraindication',
    category: 'Valvular heart disease',
    subcategory: 'Acute valvular emergencies',
    learningObjective: 'Recognise the unique haemodynamics of acute severe aortic regurgitation (short soft murmur, narrow pulse pressure, premature mitral valve closure) and avoid strictly contraindicated intra-aortic balloon counterpulsation.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '54-year-old man',
    medicalHistory: 'Staphylococcus aureus native aortic valve endocarditis admitted 24 hours ago; suddenly develops acute pulmonary oedema and cardiogenic shock.',
    clinicalExamination: 'BP 86/58 mmHg (narrow pulse pressure!), HR 128 bpm, cool mottled skin, florid pulmonary crackles, soft SHORT early diastolic decrescendo murmur, muffled S1.',
    clinicalVignette: 'Bedside echocardiography shows a flail perforated non-coronary aortic cusp with torrential acute aortic regurgitation, steep AR pressure half-time of 135 ms, non-dilated LV cavity, and premature closure of the mitral valve BEFORE the onset of the ECG QRS complex on M-mode (with diastolic mitral regurgitation). Urgent surgical aortic valve replacement is being prepared in theatre. A registrar suggests inserting an intra-aortic balloon pump (IABP) immediately for shock support.',
    investigations: [
      { label: 'Echocardiography', value: 'Flail perforated aortic cusp, torrential acute AR (PHT 135 ms), normal-sized LV, premature mitral valve closure before QRS', abnormal: true },
      { label: 'Haemodynamics', value: 'BP 86/58 mmHg (narrow pulse pressure), HR 128 bpm, severe pulmonary oedema', abnormal: true }
    ],
    options: [
      'STRICTLY AVOID intra-aortic balloon pump (IABP) counterpulsation (absolute contraindication because diastolic balloon inflation drives massive regurgitant blood backward through the destroyed aortic valve into the LV!) and avoid beta-blockers (which prolong diastole and worsen regurgitant volume); bridge briefly with IV vasodilators/inotropes (e.g. nitroprusside if BP allows / dobutamine) directly to EMERGENT surgical aortic valve replacement',
      'Insert an intra-aortic balloon pump immediately because diastolic augmentation boosts coronary and forward cardiac output in severe aortic regurgitation',
      'Administer intravenous esmolol to slow the heart rate from 128 bpm to 55 bpm so diastolic filling time doubles',
      'Reassure that a soft short diastolic murmur and narrow pulse pressure prove the aortic regurgitation is only mild',
      'Defer surgery for 6 weeks to complete full intravenous antibiotics before replacing the perforated aortic valve'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'In ACUTE severe aortic regurgitation (endocarditis cusp perforation or Type A dissection), an unprepared, normal-sized stiff left ventricle cannot accommodate sudden massive diastolic regurgitant volume: LVEDP skyrockets rapidly (>40–50 mmHg), equalising aortic and LV diastolic pressures early (explaining the deceptively SHORT soft diastolic murmur, steep PHT <200 ms, NARROW pulse pressure, and premature mitral valve closure before QRS!). Two lethal iatrogenic traps must be strictly avoided: (1) Intra-aortic balloon pump (IABP) is ABSOLUTELY CONTRAINDICATED because diastolic aortic balloon inflation directly worsens regurgitant backflow into the LV and causes immediate fatal collapse; (2) Beta-blockers are contraindicated (except if needed in Type A dissection prior to theatre) because slowing compensatory sinus tachycardia lengthens diastole and increases regurgitant volume. Emergent surgical AVR is the ONLY definitive life-saving therapy.',
    incorrectOptionExplanations: {
      '1': 'Diastolic IABP inflation raises aortic root diastolic pressure directly across an incompetent aortic valve, pumping blood backward into the LV and causing lethal cardiogenic shock.',
      '2': 'Compensatory tachycardia shortens diastole and reduces regurgitant volume per beat; slowing HR to 55 bpm with esmolol dramatically increases diastolic regurgitation and precipitates cardiac arrest!',
      '3': 'Unlike chronic severe AR (wide bounding pulse pressure, long murmur, dilated LV), acute severe AR causes rapid LV-aortic diastolic pressure equalisation, yielding a deceptively SHORT soft murmur and NARROW pulse pressure!',
      '4': 'Acute severe AR with pulmonary oedema/cardiogenic shock and premature mitral closure is a Class I EMERGENT surgical indication (<24 hours / immediate); delaying for antibiotics is universally fatal.'
    },
    pathophysiology: 'Sudden massive diastolic regurgitation into a non-compliant normal-sized LV shoots LVEDP above LA pressure in mid-diastole, slamming the mitral valve shut prematurely (muffled S1, diastolic MR) and collapsing forward stroke volume.',
    clinicalReasoning: 'Acute endocarditis cusp perforation + pulmonary oedema + short soft diastolic murmur + premature MV closure + PHT 135 ms = acute severe AR -> NEVER insert IABP, NEVER give beta-blockers -> emergent surgical AVR immediately.',
    clinicalManagementImplications: 'Temporary cautious IV vasodilator (sodium nitroprusside if BP permits) and/or inotrope (dobutamine/adrenaline) may stabilise forward flow ONLY as a brief bridge to the operating theatre — never delaying surgery.',
    examinationPearl: 'Acute severe AR clues: SHORT soft murmur, NARROW pulse pressure, muffled S1, premature mitral closure on M-mode, PHT <200 ms. ABSOLUTE CONTRAINDICATIONS: IABP (diastolic inflation worsens AR!) and beta-blockers (longer diastole worsens AR!).',
    commonExaminationTrap: 'Inserting an IABP for cardiogenic shock in acute severe AR, or misjudging severity as "mild" because the diastolic murmur is short and pulse pressure is narrow.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['echo', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1722',
    batchId: 'phase-7a-batch-35',
    title: 'Surgical intervention thresholds in asymptomatic chronic severe aortic regurgitation',
    category: 'Valvular heart disease',
    subcategory: 'Chronic aortic regurgitation surgical timing',
    learningObjective: 'Apply Class I surgical AVR thresholds in asymptomatic chronic severe AR (LVEF <=50% or LVESD >50 mm / indexed LVESDi >25 mm/m2, and emerging lower indexed thresholds in small-BSA low-risk patients).',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '51-year-old woman (BSA 1.56 m2)',
    medicalHistory: 'Congenital bicuspid aortic valve with chronic severe aortic regurgitation followed annually; completely asymptomatic with normal exercise tolerance (NYHA Class I).',
    clinicalExamination: 'BP 146/54 mmHg (wide pulse pressure, collapsing pulse), grade 3/6 holodiastolic decrescendo murmur along left sternal border, displaced hyperdynamic apex.',
    clinicalVignette: 'Today\'s surveillance echocardiogram confirms severe chronic aortic regurgitation (vena contracta 7 mm, holodiastolic flow reversal in descending thoracic aorta, regurgitant fraction 56%). Her LVEF is preserved at 57%, and her absolute LV end-systolic diameter (LVESD) has enlarged from 39 mm to 43 mm (indexed LVESDi = 43 / 1.56 = 27.6 mm/m2). Ascending aorta is 39 mm.',
    investigations: [
      { label: 'AR severity', value: 'Severe AR: VC 7 mm, RF 56%, holodiastolic descending aortic flow reversal', abnormal: true },
      { label: 'LV systolic dimensions & function', value: 'LVEF 57%; absolute LVESD 43 mm; indexed LVESDi = 27.6 mm/m2 (exceeds >25 mm/m2 Class I threshold!)', abnormal: true },
      { label: 'Body surface area', value: '1.56 m2 (small body habitus)', abnormal: false }
    ],
    options: [
      'Continue annual watchful waiting until absolute LVESD exceeds 50 mm because unindexed diameter is the only validated criterion',
      'Refer for surgical aortic valve replacement (or repair at an experienced centre) now (Class I indication), because despite preserved LVEF (57%) and absolute LVESD 43 mm, indexing to her small BSA (1.56 m2) yields an LVESDi of 27.6 mm/m2 — exceeding the Class I >25 mm/m2 threshold (and modern ESC/EACTS 2025 low-risk thresholds of >20–22 mm/m2)',
      'Prescribe high-dose oral nifedipine to permanently avoid aortic valve surgery',
      'Refer for transfemoral TAVI with a standard balloon-expandable valve as Class I first-line therapy in a 51-year-old with pure non-calcific AR',
      'Defer surgery until LVEF falls below 35% and NYHA Class III symptoms emerge'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'In asymptomatic chronic severe aortic regurgitation, Class I surgical triggers are LVEF <=50% (with ACC/AHA 2020 and ESC/EACTS 2025 lowering to <=55% as Class I/IIa in low-risk patients) OR LVESD >50 mm OR indexed LVESDi >25 mm/m2 (with ESC/EACTS 2025 further recommending consideration at LVESDi >20–22 mm/m2 / LVESVi >45 mL/m2 in low-surgical-risk patients!). Crucially, relying on UNINDEXED LVESD (>50 mm) systematically misses severe LV decompensation in women and smaller-stature adults: here, LVESD 43 mm divided by BSA 1.56 m2 equals 27.6 mm/m2 (>25 mm/m2 Class I surgical cutoff!), mandating timely surgical intervention before irreversible myocardial fibrosis occurs.',
    incorrectOptionExplanations: {
      '0': 'Waiting for unindexed LVESD >50 mm in a 1.56 m2 woman (which would equal a massive LVESDi of 32 mm/m2!) leads to irreversible LV dysfunction and excess postoperative mortality.',
      '2': 'Vasodilators (ACEi/ARB/dihydropyridine CCBs) treat concomitant hypertension or inoperable AR, but do NOT delay surgery or preserve myocardium once surgical LV remodelling thresholds are met.',
      '3': 'Pure non-calcific aortic regurgitation lacks annular calcium for standard TAVI anchoring (high risk of valve embolisation/PVL); surgical AVR (or expert bicuspid valve repair) is Class I in a low-risk 51-year-old.',
      '4': 'Waiting for LVEF <35% severely impairs long-term postoperative survival and LVEF recovery.'
    },
    pathophysiology: 'Chronic severe AR imposes combined volume AND pressure overload on the LV; indexing LVESD to BSA prevents underestimation of eccentric ventricular remodelling in smaller adults and women.',
    clinicalReasoning: 'Small BSA (1.56 m2) + severe chronic AR + LVESD 43 mm -> calculate LVESDi = 43/1.56 = 27.6 mm/m2 (>25 mm/m2 Class I cutoff!) -> refer for surgical AVR/repair now despite asymptomatic status and LVEF 57%.',
    clinicalManagementImplications: 'Also note the ACC/AHA 2020 Class I LVEF cutoff for chronic severe AR was raised to <=55% (and ESC/EACTS 2025 endorses Class IIa/early surgery at LVEF <=55% or LVESDi >20–22 mm/m2 in low-risk patients).',
    examinationPearl: 'ALWAYS index LVESD to BSA in chronic severe AR (especially in women!): absolute LVESD 43 mm / BSA 1.56 m2 = 27.6 mm/m2 (>25 mm/m2 Class I surgery trigger)!',
    commonExaminationTrap: 'Looking only at unindexed LVESD (43 mm < 50 mm) and LVEF (57%) without dividing by BSA (1.56 m2) to discover LVESDi 27.6 mm/m2.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['echo', 'calculators', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1723',
    batchId: 'phase-7a-batch-35',
    title: 'Lifetime valve management and ESC/EACTS 2025 versus ACC/AHA 2020 age guidance for SAVR versus TAVI in low-risk severe aortic stenosis',
    category: 'Valvular heart disease',
    subcategory: 'Heart Team lifetime management of aortic stenosis',
    learningObjective: 'Compare ESC/EACTS 2025 and ACC/AHA 2020 age thresholds, anatomical suitability, and lifetime valve durability considerations (PARTNER 3 / Evolut Low Risk) when choosing between SAVR and TAVI.',
    difficulty: 'Advanced',
    questionType: 'ESC versus ACC/AHA recommendation comparison',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '62-year-old man',
    medicalHistory: 'Physically active, otherwise healthy non-smoker with symptomatic severe bicuspid (Sievers Type 1) aortic stenosis (Vmax 4.6 m/s, mean gradient 54 mmHg, AVA 0.72 cm2), heavy eccentric raphe calcification, and ascending aortic root dilatation of 47 mm; STS surgical risk score 1.1%.',
    clinicalExamination: 'Slow-rising pulse, absent A2, grade 4/6 harsh late-peaking systolic murmur, BP 126/76 mmHg.',
    clinicalVignette: 'The patient asks whether he should undergo transfemoral TAVI rather than open surgical aortic valve replacement because he heard PARTNER 3 approved TAVI for low-risk patients.',
    investigations: [
      { label: 'Valve & aortic anatomy', value: 'Sievers Type 1 bicuspid aortic valve with heavy calcified raphe + ascending aorta 47 mm', abnormal: true },
      { label: 'Patient profile', value: 'Age 62, life expectancy >20 years, low surgical risk (STS 1.1%)', abnormal: false }
    ],
    options: [
      'Recommend transfemoral TAVI as Class I preferred over SAVR because PARTNER 3 enrolled predominantly 60-year-old bicuspid aortic stenosis patients with 47 mm aortas',
      'Defer all valve intervention until age 75 so he can receive TAVI instead of surgery',
      'Recommend surgical aortic valve replacement (SAVR) with concomitant ascending aortic replacement (Class I under BOTH ESC/EACTS 2025 and ACC/AHA 2020 guidelines), given young age (62 years; <65 ACC/AHA and <70–75 ESC/EACTS thresholds), long life expectancy (>20 years), heavily calcified bicuspid anatomy (excluded from PARTNER 3!), and concomitant 47 mm ascending aortopathy (>=45 mm concomitant surgical threshold)',
      'Perform balloon aortic valvuloplasty alone as definitive long-term therapy in a 62-year-old',
      'Insert a transcatheter valve first and ignore the 47 mm ascending aorta because TAVI prevents aortic aneurysm growth'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Lifetime valve management requires integrating age/life expectancy, anatomical suitability, concomitant aortopathy/CAD, and future coronary access/re-intervention. Both guidelines strongly favour SAVR in this 62-year-old: ACC/AHA 2020 recommends SAVR for <65 years (shared TAVI/SAVR at 65–80; TAVI >80), while ESC/EACTS 2025 similarly favours SAVR in younger low-risk patients (<70–75 years) and transfemoral TAVI in older trileaflet patients (>=70–75 years). Furthermore, FOUR decisive surgical factors converge here: (1) young age 62 with >20-year life expectancy (mechanical vs durable surgical bioprosthesis planning), (2) heavily calcified bicuspid Sievers Type 1 anatomy (EXCLUDED from PARTNER 3 and Evolut Low Risk — higher PVL, stroke, and pacemaker rates with TAVI), (3) concomitant ascending aorta 47 mm (meeting the >=45 mm threshold for simultaneous ascending aortic replacement during SAVR!), and (4) very low STS risk (1.1%).',
    incorrectOptionExplanations: {
      '0': 'PARTNER 3 explicitly EXCLUDED bicuspid aortic valves and ascending aortopathy, and enrolled older low-risk patients (mean age ~73 years, NOT 62-year-olds with calcified bicuspid valves and 47 mm aortas).',
      '1': 'Symptomatic severe AS carries ~50% 2-year mortality without prompt intervention; waiting 13 years is lethal.',
      '3': 'Balloon aortic valvuloplasty causes rapid restenosis within 6–12 months and is strictly a temporary bridge/palliative measure in adults.',
      '4': 'TAVI does not repair a 47 mm ascending aortic aneurysm, which crosses the >=45 mm surgical threshold when undergoing concomitant bicuspid AVR.'
    },
    pathophysiology: 'Heavily calcified bicuspid raphes distort circular transcatheter frame expansion (risking paravalvular leak, annular rupture, and pacemaker requirement), while bicuspid aortopathy demands simultaneous surgical ascending aortic repair at >=45 mm.',
    clinicalReasoning: 'Age 62 + STS 1.1% + calcified Sievers Type 1 bicuspid AS + ascending aorta 47 mm (>=45 mm concomitant threshold) = clear Class I SAVR + ascending aortic repair under BOTH ESC/EACTS 2025 and ACC/AHA 2020.',
    clinicalManagementImplications: 'Also engage the patient in shared decision-making regarding mechanical valve (lifelong warfarin, lowest reoperation risk) versus surgical bioprosthesis (enabling future valve-in-valve TAVI if desired).',
    examinationPearl: 'SAVR vs TAVI guidelines: ACC/AHA 2020 (<65 SAVR, 65–80 shared, >80 TAVI) vs ESC/EACTS 2025 (<70 SAVR, >=70–75 TF-TAVI for suitable trileaflet AS); ALWAYS favour SAVR for calcified bicuspid AS + concomitant ascending aorta >=45 mm!',
    commonExaminationTrap: 'Recommending TAVI for a 62-year-old with calcified bicuspid AS and a 47 mm ascending aorta based on PARTNER 3 (which excluded both!).',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    trialIds: ['trial-partner-3'],
    relatedModuleLinks: ['echo', 'trials', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1724',
    batchId: 'phase-7a-batch-35',
    title: 'Low-dose dobutamine stress echocardiography differentiating true severe, pseudo-severe, and no-flow-reserve low-flow low-gradient AS',
    category: 'Valvular heart disease',
    subcategory: 'Classical low-flow low-gradient aortic stenosis',
    learningObjective: 'Interpret low-dose dobutamine stress echocardiography in classical LFLG AS (LVEF <50%, AVA <1.0 cm2, MG <40 mmHg) to distinguish true severe AS, pseudo-severe AS, and absent contractile reserve requiring CT calcium scoring.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '71-year-old man',
    medicalHistory: 'Ischaemic HFrEF (LVEF 31%, NYHA Class III) with calcific aortic valve disease; resting transthoracic echocardiography shows classical low-flow, low-gradient AS: AVA 0.78 cm2, mean gradient 24 mmHg, peak velocity 3.1 m/s, stroke volume index 28 mL/m2.',
    clinicalExamination: 'BP 110/68 mmHg, HR 72 bpm, soft grade 2/6 systolic ejection murmur, mild ankle oedema.',
    clinicalVignette: 'To distinguish true severe aortic stenosis from pseudo-severe AS (incomplete opening of a moderately stenotic valve due to weak LV flow), a low-dose dobutamine stress echocardiogram (titrated stepwise from 5 up to 20 ug/kg/min) is performed. At 15 ug/kg/min dobutamine, LVEF rises from 31% to 44% and stroke volume increases by +32% (from 54 to 71 mL). At peak stress, the aortic mean gradient rises only slightly from 24 to 30 mmHg (Vmax 3.4 m/s), while the calculated aortic valve area opens substantially from 0.78 cm2 to 1.24 cm2.',
    investigations: [
      { label: 'Resting echocardiography', value: 'LVEF 31%, SV 54 mL (SVi 28 mL/m2), AVA 0.78 cm2, MG 24 mmHg, Vmax 3.1 m/s', abnormal: true },
      { label: 'Low-dose dobutamine (15 ug/kg/min)', value: 'LVEF 44%, SV 71 mL (+32% contractile reserve), AVA opens to 1.24 cm2 (>1.0 cm2!), MG 30 mmHg (<40 mmHg)', abnormal: true }
    ],
    options: [
      'True severe low-flow low-gradient aortic stenosis — proceed urgently to SAVR or TAVI',
      'Absent LV contractile/flow reserve — obtain non-contrast cardiac CT aortic valve calcium score immediately',
      'Severe paradoxical low-flow low-gradient aortic stenosis with preserved LVEF',
      'Pseudo-severe (moderate) aortic stenosis — because intact contractile reserve (+32% SV rise) opened the aortic valve area cleanly to 1.24 cm2 (>1.0 cm2) while mean gradient stayed <40 mmHg (30 mmHg); manage with optimised quadruple HFrEF GDMT and serial echocardiographic surveillance rather than immediate AVR',
      'Inconclusive study because high-dose dobutamine (40 ug/kg/min + atropine) is mandatory to diagnose aortic stenosis'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'In classical low-flow, low-gradient AS (LVEF <50%, AVA <1.0 cm2, MG <40 mmHg, SVi <35 mL/m2), low-dose dobutamine stress echocardiography (maximum 20 ug/kg/min — NEVER 40 ug/kg/min!) yields three distinct diagnostic patterns: (1) TRUE severe AS: flow reserve present (SV rises >=20%), mean gradient rises >=40 mmHg (Vmax >=4.0 m/s) while AVA stays <=1.0 cm2 -> Class I AVR; (2) PSEUDO-severe (moderate) AS (THIS PATIENT!): flow reserve present (+32% SV), valve cusps open freely as flow increases so AVA rises >1.0 cm2 (1.24 cm2) while mean gradient stays <40 mmHg (30 mmHg) -> primary problem is HFrEF cardiomyopathy, NOT severe AS -> treat with optimised quadruple HFrEF GDMT + surveillance, NOT immediate AVR; (3) NO flow reserve (SV rises <20%): DSE cannot differentiate true vs pseudo-severe -> order non-contrast CT aortic valve calcium score (men >=2,000 AU, women >=1,200 AU confirms true severe AS).',
    incorrectOptionExplanations: {
      '0': 'In true severe AS, AVA remains fixed <=1.0 cm2 and mean gradient climbs >=40 mmHg under dobutamine; here AVA opened to 1.24 cm2 with MG 30 mmHg, proving moderate pseudo-severe AS.',
      '1': 'Stroke volume increased by +32% (well above the >=20% contractile reserve threshold), so flow reserve IS present.',
      '2': 'Paradoxical LFLG AS occurs with PRESERVED LVEF (>=50%); LVEF 31% is CLASSICAL LFLG AS.',
      '4': 'Standard protocol for LFLG AS is LOW-dose dobutamine (5 -> 10 -> 15 -> max 20 ug/kg/min) without atropine to augment stroke volume safely without provoking ischaemia or arrhythmias.'
    },
    pathophysiology: 'A severely weakened left ventricle (LVEF 31%) generates insufficient opening force to push apart moderately stiffened cusps at rest, mimicking severe AVA (<1.0 cm2); boosting stroke volume with low-dose dobutamine unmasks pliable cusp excursion (>1.0 cm2) in pseudo-severe AS.',
    clinicalReasoning: 'Classical LFLG AS (LVEF 31%) + low-dose DSE -> SV +32% (flow reserve present) + AVA opens 0.78 -> 1.24 cm2 (>1.0) + MG 30 (<40) = PSEUDO-severe moderate AS -> optimise quadruple HFrEF GDMT (do NOT rush to AVR!).',
    clinicalManagementImplications: 'If flow reserve had been absent (<20% SV rise) or if projected AVA remained borderline, non-contrast CT aortic valve calcium scoring would adjudicate true anatomical severity.',
    examinationPearl: 'Classical LFLG AS low-dose DSE (max 20 ug/kg/min): SV >=20% + MG >=40 + AVA <=1.0 = TRUE severe (AVR!); SV >=20% + AVA >1.0 + MG <40 = PSEUDO-severe (GDMT, no immediate AVR!); SV <20% (no flow reserve) = CT AVC score!',
    commonExaminationTrap: 'Sending a patient with pseudo-severe AS (AVA opening to 1.24 cm2 on DSE) for AVR, or using high-dose 40 ug/kg/min ischaemia dobutamine protocol.',
    guidelineIds: [
      { id: 'ase-eacvi-2017-aortic-stenosis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ase-2020-stress-echo', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['echo', 'ct', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1725',
    batchId: 'phase-7a-batch-35',
    title: 'Differentiating aortic prosthesis patient-prosthesis mismatch (PPM) from acquired prosthetic valve obstruction (thrombosis or structural degeneration)',
    category: 'Valvular heart disease',
    subcategory: 'Prosthetic valve echocardiographic assessment',
    learningObjective: 'Distinguish prosthesis-patient mismatch (normal leaflet motion, normal acceleration time <100 ms, stable elevated gradient from immediate postoperative baseline, low indexed EOA matching expected reference EOA) from acquired prosthetic stenosis/thrombosis.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 105,
    patientDemographics: '70-year-old man (BSA 2.18 m2, BMI 28 kg/m2)',
    medicalHistory: 'Surgical aortic valve replacement 14 months ago with a small 19 mm stented porcine bioprosthesis (manufacturer normal reference EOA = 1.25 +/- 0.20 cm2) for severe calcific AS; feels well (NYHA Class I).',
    clinicalExamination: 'BP 128/74 mmHg, HR 66 bpm, grade 2/6 early-peaking systolic ejection murmur, normal crisp prosthetic closure sound.',
    clinicalVignette: 'At routine 1-year follow-up echocardiography, the aortic prosthesis peak velocity is 3.3 m/s and mean gradient is 26 mmHg — essentially UNCHANGED from his immediate predischarge baseline echocardiogram (mean gradient 24 mmHg). All three bioprosthetic leaflets appear thin, mobile, and completely free of thickening or calcification. Calculated effective orifice area (EOA) is 1.22 cm2 (indexed EOA = 1.22 / 2.18 = 0.56 cm2/m2), Doppler velocity index (DVI) is 0.34, acceleration time (AT) is 74 ms, and AT/ejection time (AT/ET) ratio is 0.25 (early-peaking triangular CW jet contour).',
    investigations: [
      { label: 'Mean gradient vs baseline', value: '26 mmHg today vs 24 mmHg at immediate postoperative baseline (unchanged)', abnormal: true },
      { label: 'Measured EOA vs Reference EOA & iEOA', value: 'EOA 1.22 cm2 (matches manufacturer normal 1.25 cm2); indexed EOA = 0.56 cm2/m2 (severe PPM <=0.65 cm2/m2)', abnormal: true },
      { label: 'Leaflet morphology & CW contour', value: 'Thin normal mobile leaflets; DVI 0.34 (>0.25), AT 74 ms (<100 ms), AT/ET 0.25 (<0.32), triangular early-peaking jet', abnormal: false }
    ],
    options: [
      'Acute prosthetic valve thrombosis — initiate immediate systemic thrombolysis',
      'Rapid structural calcific valve degeneration requiring emergent redo SAVR',
      'Subaortic fibrotic pannus ingrowth obstructing the sewing ring',
      'High-output state from severe occult paravalvular aortic regurgitation',
      'Severe prosthesis-patient mismatch (PPM) of a normally functioning 19 mm valve in a large patient (BSA 2.18 m2) — distinguished from acquired stenosis/thrombosis by stable gradient since baseline, measured EOA matching reference normal (1.22 vs 1.25 cm2), normal thin mobile leaflets, DVI >0.25, and normal short acceleration time (<100 ms, AT/ET <0.32); manage conservatively with routine surveillance while asymptomatic'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Per ASE 2024 Prosthetic Valve guidelines, differentiating intrinsic prosthetic obstruction (thrombosis, pannus, structural valve degeneration) from prosthesis-patient mismatch (PPM — an anatomically normal valve whose orifice is simply too small for the patient\'s large body surface area) relies on FIVE classic criteria: in PPM (THIS CASE!), (1) the elevated gradient is ALREADY PRESENT at immediate postoperative baseline (24 -> 26 mmHg, no acute jump >=10 mmHg), (2) measured EOA (1.22 cm2) matches the manufacturer\'s normal reference EOA (1.25 cm2) while indexed EOA (1.22/2.18 = 0.56 cm2/m2) is <=0.65 cm2/m2 (severe PPM in BMI <30; <=0.55 if BMI >=30), (3) leaflets are thin with normal mobility, (4) DVI stays normal (>0.25, here 0.34), and (5) CW Doppler retains a normal triangular early-peaking contour with short acceleration time (<100 ms, here 74 ms) and AT/ET <0.32 (here 0.25) — whereas intrinsic prosthetic stenosis/thrombosis produces a rounded late-peaking jet with AT >=100 ms, AT/ET >=0.32–0.37, falling DVI <0.25, and measured EOA well below normal reference.',
    incorrectOptionExplanations: {
      '0': 'Acute prosthetic thrombosis causes an ACUTE rise in gradient (>=10 mmHg from baseline), thickened/immobile leaflets (HALT/RELM), prolonged AT >=100 ms, and EOA well below reference normal — NONE of which are present here.',
      '1': 'Structural valve degeneration occurs typically >5–10 years post-implant with calcified thickened leaflets, rising gradient from baseline, and prolonged AT >=100 ms.',
      '2': 'Pannus narrows the effective orifice well below normal reference EOA with rising gradient from baseline and rounded prolonged AT >=100 ms.',
      '3': 'No paravalvular regurgitation is present; the high gradient reflects a small 19 mm prosthesis in a 2.18 m2 adult (iEOA 0.56 cm2/m2).'
    },
    pathophysiology: 'Because transvalvular gradient scales inversely with (EOA/BSA)^2, implanting a small 19 mm surgical valve (EOA 1.22 cm2) into a large adult (BSA 2.18 m2) creates elevated resting gradients from Day 1 despite completely normal leaflet mechanics.',
    clinicalReasoning: 'Unchanged gradient since post-op baseline (24 -> 26 mmHg) + EOA 1.22 matches manufacturer reference 1.25 + thin mobile leaflets + DVI 0.34 + AT 74 ms (<100) & AT/ET 0.25 (<0.32) + iEOA 0.56 cm2/m2 = classic severe PPM (not thrombosis/SVD!) -> observe while asymptomatic.',
    clinicalManagementImplications: 'PPM is best PREVENTED at initial operation (root enlargement, supra-annular valve, or self-expanding supra-annular TAVI); in an asymptomatic patient with normal LV function and stable PPM, avoid unnecessary anticoagulation or risky redo surgery.',
    examinationPearl: 'PPM vs Intrinsic Prosthetic Obstruction (ASE 2024): PPM = stable since Day-1 post-op, EOA matches reference, thin mobile leaflets, AT <100 ms & AT/ET <0.32, low iEOA (<=0.65); Obstruction (thrombus/pannus/SVD) = rising gradient (+>=10 mmHg), EOA << reference, rounded jet with AT >=100 ms & AT/ET >=0.32–0.37!',
    commonExaminationTrap: 'Misdiagnosing stable Day-1 PPM with normal acceleration time (74 ms) as acute prosthetic valve thrombosis or structural valve degeneration.',
    guidelineIds: [
      { id: 'ase-2024-prosthetic-valves', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['echo', 'calculators', 'qbank']
  })
];
