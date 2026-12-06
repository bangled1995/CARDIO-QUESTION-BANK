import { buildExpansionEcgQuestion } from './ecgExpansionHelpers.ts';
import type { CardiologyEcgQuestionRecord } from '../../../src/types/ecg.ts';

/**
 * Phase 7B ECG Masterclass Expansion — Batch 06 (15 questions: ECG-EXP-076 to ECG-EXP-090)
 * Cases covered: ECG_007 (9 questions -> 12/12) & ECG_008 (6 questions)
 * Difficulty balance: 2 Foundation, 8 Advanced, 5 Specialist
 * Option balance: [3, 3, 3, 3, 3] across indices 0–4
 */
export const ECG_EXPANSION_BATCH_06: CardiologyEcgQuestionRecord[] = [
  buildExpansionEcgQuestion({
    id: 'ECG-EXP-076',
    caseKey: 'ECG_007',
    ecgDomain: 'diagnosis',
    title: 'Antidromic AVRT vs Ventricular Tachycardia — Regular Wide-Complex Pre-Excited SVT',
    scenarioBody:
      'A 24-year-old man with known Wolff-Parkinson-White (WPW) pattern on a prior resting ECG presents with a regular, VERY WIDE monomorphic tachycardia at 212 bpm (QRS duration 162 ms, slurred initial upstroke across precordial leads, matching the polarity of his baseline sinus delta waves). Contrasting this mechanism against typical narrow-complex orthodromic AVRT (linked SVT case), what is the circuit direction and safest acute management?',
    patientDemographics: '24-year-old male with known WPW presenting with regular 212 bpm WCT',
    medicalHistory: 'Known manifest left-lateral accessory pathway (delta waves on prior baseline ECG).',
    clinicalExamination: 'BP 108/68 mmHg, HR 212 bpm regular, mild dizziness.',
    investigations: [
      { parameter: 'QRS morphology vs baseline sinus ECG', siValue: 'Maximal pre-excitation matching baseline delta-wave polarity, QRS 162 ms', flag: 'Critical' },
    ],
    options: [
      'Anterograde conduction DOWN the accessory pathway and retrograde conduction UP the AV node (antidromic AVRT, ~5% of WPW tachycardias); manage acutely with synchronised DC cardioversion (if unstable or uncertain vs VT) or IV procainamide/ibutilide/flecainide (if confirmed antidromic AVRT in a structurally normal heart) — AVOID IV verapamil/diltiazem/digoxin',
      'Anterograde conduction down the AV node and retrograde up the accessory pathway; treat with IV verapamil and digoxin',
      'Typical slow-fast AVNRT with benign functional LBBB; treat with IV diltiazem',
      'Accelerated junctional rhythm requiring atropine',
      'Typical counterclockwise atrial flutter; treat with oral digoxin alone',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In ANTIDROMIC AVRT (~5% of WPW re-entrant tachycardias), activation descends ANTEROGRADELY down the accessory pathway (activating the ventricles exclusively via non-His myocardial cell-to-cell spread -> maximally wide QRS matching baseline delta-wave polarity!) and returns retrogradely up the AV node (or a second accessory pathway). Because antidromic AVRT is virtually indistinguishable from VT on a surface ECG AND ~30% of antidromic AVRT patients harbour multiple accessory pathways (risking rapid pre-excited AF if AV nodal blockers are given), treat with synchronised DC cardioversion or IV procainamide/ibutilide (or flecainide/propafenone if confirmed & normal heart) — NEVER verapamil, diltiazem, or digoxin!',
    incorrectOptionExplanations: {
      '0': 'Correct: antidromic AVRT conducts DOWN the accessory pathway (maximally wide QRS) and UP the AV node; treat with DC shock or IV procainamide/ibutilide and avoid CCBs/digoxin.',
      '1': 'Down the AV node and up the accessory pathway is ORTHODROMIC AVRT (narrow QRS, 95% of WPW SVT).',
      '2': 'IV diltiazem is dangerous in both VT and pre-excited tachycardias.',
      '3': '212 bpm maximally wide regular tachycardia is not junctional rhythm.',
      '4': 'Digoxin shortens accessory pathway refractoriness and is Class III Harm in WPW.',
    },
    pathophysiology:
      'Total ventricular activation via the accessory pathway produces maximal pre-excitation (QRS width >=150–160 ms) whose initial vector mirrors the patient’s sinus delta wave.',
    clinicalManagementImplications:
      'Stabilise acutely (DC shock or IV procainamide), then perform Class I electrophysiology study and catheter ablation (note high incidence of multiple accessory pathways in antidromic AVRT!).',
    examinationPearl:
      'WPW SVT split: Orthodromic (95%) = Down AV node, Up AP -> NARROW QRS. Antidromic (5%) = Down AP, Up AV node -> MAXIMALLY WIDE QRS (looks like VT; treat with DC shock or IV procainamide, NEVER verapamil/digoxin!).',
    commonExaminationTrap:
      'Giving IV verapamil or digoxin to a regular wide-complex tachycardia in a WPW patient.',
    difficulty: 'Specialist',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2019-svt', section: 'Acute management of antidromic AVRT' },
      { id: 'acc-aha-hrs-2015-svt', section: 'Antidromic AVRT pharmacological and electrical therapy' },
    ],
    structuredOverrides: {
      rhythm: 'Regular maximally wide tachycardia (QRS 162 ms matching sinus delta waves) = antidromic AVRT.',
      nextManagementStep: 'Synchronised DC cardioversion or IV procainamide/ibutilide; Class I catheter ablation.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-077',
    caseKey: 'ECG_007',
    ecgDomain: 'management',
    title: 'Asymptomatic WPW Pre-Excitation Risk Stratification — ESC 2019 vs ACC/AHA 2015 High-Risk Criteria',
    scenarioBody:
      'A 25-year-old asymptomatic competitive footballer is incidentally found to have manifest ventricular pre-excitation (PR 104 ms, prominent delta waves) on a routine sports ECG, compared against a paroxysmal SVT patient (linked case). He undergoes an electrophysiology study for risk stratification. Which combination of non-invasive/invasive findings classifies his accessory pathway as HIGH RISK for sudden cardiac death, warranting Class I catheter ablation even without prior symptoms?',
    patientDemographics: '25-year-old asymptomatic competitive athlete with incidental WPW pattern',
    medicalHistory: 'No palpitations or syncope; competitive high-intensity football player.',
    clinicalExamination: 'Normal physical examination.',
    investigations: [
      { parameter: 'EP study / Pre-excitation metrics', siValue: 'Evaluating SPERRI, APERP, and pathway count', flag: 'Normal' },
    ],
    options: [
      'Intermittent abrupt loss of delta waves at rest or during gentle exercise',
      'Shortest pre-excited RR interval during induced AF (SPERRI) <=250 ms, accessory pathway effective refractory period (APERP) <=250 ms, multiple accessory pathways, or inducible AVRT during EP study',
      'SPERRI of 360 ms and APERP of 340 ms with no inducible arrhythmia',
      'PR interval of 118 ms that disappears immediately at heart rate 110 bpm on treadmill',
      'Isolated presence of a delta wave in lead V4 with normal exercise loss of pre-excitation',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In the 2019 ESC SVT Guidelines, invasive EP risk stratification is Class I recommended in asymptomatic pre-excitation patients in high-risk occupations or competitive athletes (and Class IIa in other asymptomatic patients). High-risk EP criteria mandating Class I catheter ablation are: (1) SPERRI during AF <=250 ms, (2) APERP <=250 ms, (3) multiple accessory pathways, or (4) inducible AP-mediated tachycardia (AVRT). Conversely, abrupt complete loss of pre-excitation during exercise (or intermittent pre-excitation) indicates a long APERP and low SCD risk.',
    incorrectOptionExplanations: {
      '0': 'Abrupt complete loss of pre-excitation during exercise (or intermittent pre-excitation) is a LOW-RISK feature (though ESC 2019 still notes non-invasive tests have imperfect specificity in athletes).',
      '1': 'Correct: SPERRI <=250 ms, APERP <=250 ms, multiple pathways, or inducible AVRT define high-risk WPW mandating Class I catheter ablation.',
      '2': 'SPERRI >250 ms (360 ms) and APERP >250 ms (340 ms) represent low-risk accessory pathway properties.',
      '3': 'Abrupt loss of pre-excitation at 110 bpm indicates a long pathway refractory period (low risk).',
      '4': 'Abrupt exercise loss of pre-excitation is reassuring/low risk.',
    },
    pathophysiology:
      'A pathway with APERP/SPERRI <=250 ms can transmit atrial fibrillation impulses faster than 240/min directly to the ventricles, triggering ventricular fibrillation.',
    clinicalManagementImplications:
      'Perform invasive EP risk stratification in competitive athletes/high-risk professions with asymptomatic WPW (Class I ESC 2019) and proceed immediately to catheter ablation if SPERRI/APERP <=250 ms, multiple pathways, or inducible AVRT.',
    examinationPearl:
      'WPW High-Risk Cutoffs (<=250 ms!): SPERRI <=250 ms, APERP <=250 ms, Multiple pathways, or Inducible AVRT -> Class I Catheter Ablation even in asymptomatic WPW!',
    commonExaminationTrap:
      'Assuming gradual narrowing of the QRS during exercise (which can occur merely from enhanced AV nodal fusion!) proves low risk — only ABRUPT, COMPLETE beat-to-beat loss of the delta wave indicates a long pathway ERP.',
    difficulty: 'Specialist',
    questionType: 'Risk stratification',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    guidelineIds: [
      { id: 'esc-2019-svt', section: 'Risk stratification and ablation of asymptomatic pre-excitation' },
      { id: 'esc-2020-sports-cardiology', section: 'Athletes with ventricular pre-excitation' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Perform EP risk stratification in competitive athlete with WPW; ablate (Class I) if SPERRI/APERP <=250 ms, multiple pathways, or inducible AVRT.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-078',
    caseKey: 'ECG_007',
    ecgDomain: 'measurement',
    title: 'Cycle Length Prolongation with Bundle Branch Block During SVT — Coumel Sign Localising Accessory Pathway',
    scenarioBody:
      'During an electrophysiology study of a 31-year-old man with paroxysmal orthodromic AVRT (linked SVT case), spontaneous functional LEFT bundle branch block develops mid-tachycardia. Immediately upon onset of LBBB, the tachycardia cycle length INCREASES by 40 ms (tachycardia slows from 188 bpm [RR 320 ms] to 167 bpm [RR 360 ms], driven by a 40 ms prolongation in the VA interval). What does this classic Coumel sign prove about the location of the accessory pathway?',
    patientDemographics: '31-year-old male undergoing EP study for orthodromic AVRT',
    medicalHistory: 'Paroxysmal orthodromic AVRT; spontaneous LBBB aberrancy during tachycardia.',
    clinicalExamination: 'In EP laboratory, stable.',
    investigations: [
      { parameter: 'Tachycardia RR (narrow -> LBBB)', siValue: '320 ms -> 360 ms (+40 ms VA prolongation)', flag: 'High' },
    ],
    options: [
      'A concealed LEFT-SIDED (left free-wall) accessory pathway IPSILATERAL to the blocked left bundle branch',
      'A right-sided free-wall accessory pathway contralateral to the left bundle branch',
      'Typical slow-fast AVNRT (because bundle branch block always slows AVNRT by >35 ms)',
      'Focal right atrial tachycardia originating at the crista terminalis',
      'Sinus node re-entrant tachycardia',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Coumel sign is a classic electrophysiology board pearl: in orthodromic AVRT, if bundle branch block occurs IPSILATERAL to a free-wall accessory pathway, the ventricular activation wavefront must first travel down the contralateral bundle and cross the interventricular septum transseptally to reach the accessory pathway — lengthening the VA interval and tachycardia cycle length by >=35 ms! Here, LBBB slowed the tachycardia by 40 ms -> proves an IPSILATERAL LEFT FREE-WALL accessory pathway! (By contrast, BBB has ZERO effect on AVNRT or atrial tachycardia because the ventricles are not part of the circuit.)',
    incorrectOptionExplanations: {
      '0': 'Correct: LBBB lengthening cycle length/VA by >=35 ms (Coumel sign) proves a LEFT free-wall accessory pathway (ipsilateral to the LBBB) and excludes AVNRT/AT.',
      '1': 'A right free-wall pathway would lengthen with RBBB, not LBBB.',
      '2': 'The His-Purkinje bundles lie outside the AVNRT circuit; therefore BBB does NOT alter AVNRT cycle length!',
      '3': 'Focal atrial tachycardia originates solely in the atrium and is completely unaffected by ventricular bundle branch block.',
      '4': 'Sinus node re-entry is completely unaffected by bundle branch block.',
    },
    pathophysiology:
      'Ipsilateral LBBB blocks rapid Purkinje delivery to the left ventricular free wall, forcing slow transseptal myocardial propagation from the RV to the left-sided accessory pathway and prolonging the VA conduction limb by >=35 ms.',
    clinicalManagementImplications:
      'Confirms orthodromic AVRT over a left free-wall accessory pathway, immediately informing transseptal (or retrograde aortic) left-sided mapping and ablation.',
    examinationPearl:
      'Coumel Sign: If LBBB slows SVT by >=35 ms -> LEFT free-wall accessory pathway! If RBBB slows SVT by >=35 ms -> RIGHT free-wall accessory pathway! If BBB does NOT change rate -> AVNRT, AT, or contralateral/septal pathway.',
    commonExaminationTrap:
      'Thinking LBBB slows a right-sided pathway (it slows the IPSILATERAL pathway — LBBB = Left pathway, RBBB = Right pathway!).',
    difficulty: 'Specialist',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    guidelineIds: [{ id: 'esc-2019-svt', section: 'Electrophysiological mechanisms of orthodromic AVRT' }],
    structuredOverrides: {
      rhythm: '40 ms RR/VA prolongation upon onset of LBBB (Coumel sign) proves ipsilateral left free-wall orthodromic AVRT.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-079',
    caseKey: 'ECG_007',
    ecgDomain: 'diagnosis',
    title: 'Delta Wave Localisation — Distinguishing Left-Sided vs Right-Sided / Septal Pathways on Sinus ECG',
    scenarioBody:
      'Following successful adenosine conversion of paroxysmal SVT (linked case), a 29-year-old man’s resting sinus 12-lead ECG reveals manifest ventricular pre-excitation (PR 108 ms, QRS 126 ms) with a TALL POSITIVE R wave and positive delta wave in lead V1 (R > S in V1), and NEGATIVE delta waves in leads I and aVL. Which anatomical region most likely houses this accessory pathway?',
    patientDemographics: '29-year-old male post-SVT conversion showing manifest WPW pattern',
    medicalHistory: 'Paroxysmal orthodromic AVRT.',
    clinicalExamination: 'Normal cardiac examination.',
    investigations: [
      { parameter: 'Lead V1 delta / QRS', siValue: 'Positive delta wave, tall R wave (R > S in V1)', flag: 'High' },
      { parameter: 'Leads I and aVL delta', siValue: 'Negative delta wave', flag: 'High' },
    ],
    options: [
      'Left lateral free-wall accessory pathway (mitral annulus)',
      'Right anteroseptal (parahisian) accessory pathway',
      'Right posterolateral tricuspid annular pathway',
      'Mid-septal right atrial pathway adjacent to the AV node',
      'Sinus node pacemaker exit site',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In WPW pathway localisation (Arruda/EASY-WPW algorithms), a pathway on the LEFT LATERAL free wall depolarises the posterior-left heart first, directing the initial delta vector AWAY from leads I and aVL (NEGATIVE delta waves in I and aVL!) and ANTERIORLY/RIGHTWARD toward lead V1 (POSITIVE delta wave and tall R > S in V1 — "Type A" WPW). Conversely, right-sided pathways direct forces leftward away from V1 (negative/rS in V1, positive in I and aVL).',
    incorrectOptionExplanations: {
      '0': 'Correct: positive delta/tall R in V1 + negative delta in I and aVL localises cleanly to the left lateral free wall (mitral annulus).',
      '1': 'Right anteroseptal pathways produce a negative/isoelectric delta in V1 (LBBB-like) and strongly positive delta waves in II, III, aVF, I, and aVL.',
      '2': 'Right posterolateral pathways produce negative delta waves in V1 and II/III/aVF, and positive delta waves in I and aVL.',
      '3': 'Mid-septal pathways have negative/isoelectric V1 and positive lead I.',
      '4': 'The sinus node is not an accessory AV pathway.',
    },
    pathophysiology:
      'Early pre-excitation of the left lateral basal myocardium generates an initial electrical dipole moving rightward and anteriorly (away from aVL/I -> negative delta; toward V1 -> positive delta/tall R).',
    clinicalManagementImplications:
      'Left free-wall pathways have the highest ablation success (>97%) and lowest AV block risk (far from the AV node/His bundle), whereas anteroseptal/parahisian pathways carry higher AV block risk (often favouring cryoablation).',
    examinationPearl:
      'Quick WPW Localiser: Negative delta in I/aVL + Positive tall R in V1 = LEFT Lateral pathway! Negative in II/III/aVF = Posteroseptal/Inferior! Negative in V1 + Positive in I/aVL = RIGHT-sided pathway!',
    commonExaminationTrap:
      'Misdiagnosing a tall R wave in V1 from a left lateral WPW pathway as "right ventricular hypertrophy" or "posterior myocardial infarction".',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2019-svt', section: 'Accessory pathway localisation and ablation planning' }],
    structuredOverrides: {
      qrsMorphology: 'Positive V1 (R > S) + negative delta waves in I and aVL localise to a left lateral accessory pathway.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-080',
    caseKey: 'ECG_007',
    ecgDomain: 'management',
    title: 'Parahisian / Anteroseptal Accessory Pathway Ablation — Role of Cryoablation to Protect the His Bundle',
    scenarioBody:
      'A 22-year-old woman with recurrent symptomatic orthodromic AVRT (linked SVT case) undergoes an electrophysiology study which maps her accessory pathway to the right anteroseptal (parahisian) region, within 2 mm of the compact AV node and His bundle. Which ablation energy modality is specifically favoured over standard irrigated radiofrequency ablation in parahisian pathways to minimise the risk of inadvertent permanent complete AV block?',
    patientDemographics: '22-year-old female with symptomatic parahisian accessory pathway',
    medicalHistory: 'Recurrent symptomatic orthodromic AVRT, structurally normal heart.',
    clinicalExamination: 'Normal cardiovascular exam.',
    investigations: [
      { parameter: 'EP mapping location', siValue: 'Right anteroseptal (parahisian) pathway, 2 mm from His recording', flag: 'High' },
    ],
    options: [
      'Cryoablation (allowing reversible "cryomapping" at −30°C to test for AV nodal/His conduction injury before creating a permanent lesion at −70°C to −80°C, with catheter cryoadhesion preventing dislodgement)',
      'High-power unipolar radiofrequency ablation at 70 Watts directly on the His deflection',
      'Routine AV node ablation followed by lifelong single-chamber RV pacemaker implantation',
      'Ethanol injection into the proximal left anterior descending artery',
      'Oral amiodarone 400 mg daily for life in a 22-year-old woman',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Parahisian/anteroseptal accessory pathways sit millimetres from the His bundle and compact AV node. Cryoablation provides two decisive safety advantages: (1) Reversible cryomapping at −30°C tests whether pathway block occurs safely WITHOUT PR prolongation or His injury before freezing permanently at −70°C to −80°C, and (2) Cryoadhesion freezes the catheter tip firmly to the endocardium, preventing beat-to-beat sliding onto the His bundle — reducing permanent AV block risk nearly to zero!',
    incorrectOptionExplanations: {
      '0': 'Correct: cryoablation enables reversible −30°C cryomapping + cryoadhesion stability, dramatically reducing AV block risk near the His bundle.',
      '1': 'High-power RF directly over the His bundle carries an unacceptably high risk of permanent complete heart block in a 22-year-old.',
      '2': 'Intentional AV node ablation + pacemaker is completely unacceptable for a curable accessory pathway in a 22-year-old.',
      '3': 'LAD septal ethanol is used for hypertrophic obstructive cardiomyopathy, never SVT accessory pathways.',
      '4': 'Lifelong high-dose amiodarone in a 22-year-old woman causes severe thyroid, pulmonary, and teratogenic toxicity.',
    },
    pathophysiology:
      'Cooling tissue transiently to −30°C reversibly suppresses sodium-channel excitability without permanent cellular ice-crystal necrosis, allowing live functional verification of AV nodal integrity prior to permanent cryo-lesion formation.',
    clinicalManagementImplications:
      'Counsel patients with septal/parahisian pathways that cryoablation offers dramatically superior AV-nodal safety (with slightly higher recurrence rate than RF, readily re-treated if needed).',
    examinationPearl:
      'Parahisian / Anteroseptal accessory pathway (near His bundle) = Cryoablation! Reversible cryomapping (−30°C) + cryoadhesion protects the young patient from permanent pacemaker!',
    commonExaminationTrap:
      'Choosing high-power RF directly on the His bundle or defaulting to amiodarone instead of cryoablation in a young patient.',
    difficulty: 'Specialist',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2019-svt', section: 'Cryoablation for anteroseptal/parahisian pathways' }],
    structuredOverrides: {
      nextManagementStep: 'Perform cryoablation with reversible −30°C cryomapping to protect the adjacent His bundle.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-081',
    caseKey: 'ECG_007',
    ecgDomain: 'diagnosis',
    title: 'AVNRT vs Junctional Ectopic Tachycardia (JET) — Clinical Context & Adenosine Response',
    scenarioBody:
      'A 19-year-old adult congenital heart disease patient 18 hours after surgical ventricular septal defect closure develops a regular narrow-complex tachycardia at 166 bpm (compare linked SVT recording). Surface ECG reveals subtle AV dissociation (slower independent sinus P waves at 92/min marching through the narrow QRS complexes) with occasional narrower sinus capture beats. IV adenosine produces NO termination of the tachycardia (only transient VA block). What is the diagnosis?',
    patientDemographics: '19-year-old post-cardiac surgery patient with narrow tachycardia + AV dissociation',
    medicalHistory: 'Surgical VSD repair 18 hours ago, on mild inotropic support.',
    clinicalExamination: 'BP 96/58 mmHg, HR 166 bpm regular, warm-up gradual onset noted on ICU monitor.',
    investigations: [
      { parameter: 'ECG P-QRS relationship', siValue: 'Narrow QRS (84 ms) at 166 bpm with AV dissociation (sinus P waves at 92/min)', flag: 'Critical' },
    ],
    options: [
      'Typical slow-fast AVNRT (which always requires 1:1 atrial participation and terminates with adenosine)',
      'Junctional ectopic tachycardia (JET) — automatic focal tachycardia arising from the His/AV junctional region, classically post-congenital heart surgery, showing narrow QRS with AV dissociation and warm-up/cool-down without termination by DC shock or adenosine',
      'Orthodromic AVRT over a concealed accessory pathway',
      'Typical 2:1 counterclockwise atrial flutter',
      'Atrial fibrillation with rapid ventricular response',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'A regular NARROW-complex tachycardia with AV DISSOCIATION (slower independent P waves + occasional capture beats), gradual warm-up onset, and failure to terminate with adenosine or DC shock is diagnostic of JUNCTIONAL ECTOPIC TACHYCARDIA (JET) — classically seen after congenital cardiac surgery near the AV junction (VSD, Tetralogy of Fallot, AVSD). Because JET is an automatic focus (not re-entrant), DC cardioversion and adenosine DO NOT terminate it!',
    incorrectOptionExplanations: {
      '0': 'Typical AVNRT has sudden onset/offset and terminates cleanly with adenosine; AV dissociation is exceptionally rare in AVNRT and classic for JET.',
      '1': 'Correct: post-VSD-repair narrow tachycardia with AV dissociation + warm-up + adenosine non-termination = JET.',
      '2': 'Orthodromic AVRT requires obligatory 1:1 atrial-ventricular conduction — AV dissociation is electrophysiologically IMPOSSIBLE in AVRT!',
      '3': '2:1 atrial flutter has atrial rate (~300/min) FASTER than ventricular rate (150 bpm), whereas here ventricular rate (166) > atrial rate (92)!',
      '4': 'AF is irregularly irregular with absent P waves.',
    },
    pathophysiology:
      'Surgical trauma, suture oedema, and exogenous catecholamines near the AV junction/His bundle trigger enhanced abnormal automaticity (phase-4 depolarisation) within the junctional pacemaker tissue.',
    clinicalManagementImplications:
      'Reduce inotropes/catecholamines, correct fever (mild cooling to 35–36°C), optimise electrolytes (K+/Mg2+), use IV amiodarone or ivabradine/esmolol, and apply atrial-overdrive pacing (AAI/DDD) slightly above JET rate to restore AV synchrony — avoid repeated futile DC shocks!',
    examinationPearl:
      'Narrow-complex tachycardia + Ventricular rate > Atrial rate (AV dissociation) post-VSD/TOF surgery = Junctional Ectopic Tachycardia (JET)! Automatic mechanism -> DC shock & Adenosine FAIL -> Cool patient, wean catecholamines, give amiodarone/ivabradine + atrial overdrive pacing!',
    commonExaminationTrap:
      'Delivering repeated synchronised DC shocks to post-operative JET (ineffective because the mechanism is automaticity, not re-entry).',
    difficulty: 'Specialist',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2019-svt', section: 'Junctional ectopic tachycardia (JET) diagnosis and management' },
      { id: 'esc-2020-achd', section: 'Post-operative junctional arrhythmias' },
    ],
    structuredOverrides: {
      rhythm: 'Regular narrow-complex tachycardia (166 bpm) with AV dissociation (atria 92/min) = junctional ectopic tachycardia (JET).',
      nextManagementStep: 'Wean catecholamines, cool fever, correct Mg2+/K+, give IV amiodarone/ivabradine, avoid futile DC shocks.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-082',
    caseKey: 'ECG_007',
    ecgDomain: 'management',
    title: 'Chronic Medical Prophylaxis in SVT When Patient Declines Catheter Ablation — ESC 2019 Drug Hierarchy',
    scenarioBody:
      'A 48-year-old woman with recurrent symptomatic AVNRT (linked SVT case), structurally normal heart, and NO ventricular pre-excitation firmly declines catheter ablation at this time and requests daily oral suppressive therapy. According to the 2019 ESC SVT Guidelines, what is the first-line chronic oral medical therapy?',
    patientDemographics: '48-year-old female with recurrent AVNRT declining catheter ablation',
    medicalHistory: 'Paroxysmal AVNRT, normal LVEF 64%, no asthma, no pre-excitation.',
    clinicalExamination: 'Sinus rhythm 72 bpm, BP 124/76 mmHg.',
    investigations: [
      { parameter: 'Resting ECG & Echo', siValue: 'Normal sinus rhythm, normal LVEF 64%', flag: 'Normal' },
    ],
    options: [
      'Oral diltiazem/verapamil OR oral beta-blocker (Class IIa first-line medical therapy when ablation is not desired or not feasible)',
      'Oral amiodarone 200 mg daily as first-line prophylaxis',
      'Oral digoxin monotherapy as Class I first-line prophylaxis',
      'Oral quinidine monotherapy',
      'Oral aspirin 75 mg daily to prevent AV nodal re-entry',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'When a patient with recurrent symptomatic AVNRT (without pre-excitation and with preserved LVEF) declines Class I catheter ablation, the 2019 ESC SVT Guidelines recommend oral non-dihydropyridine calcium channel blockers (diltiazem or verapamil) OR oral beta-blockers as first-line pharmacological prophylaxis (Class IIa). Note that ESC 2019 explicitly downgraded "pill-in-the-pocket" therapy and does NOT recommend amiodarone, sotalol, or digoxin for benign AVNRT.',
    incorrectOptionExplanations: {
      '0': 'Correct: oral verapamil/diltiazem or beta-blocker (Class IIa) when a patient with AVNRT declines catheter ablation.',
      '1': 'Amiodarone toxicity far outweighs benefits in benign AVNRT (not recommended).',
      '2': 'Digoxin is ineffective for preventing paroxysmal AVNRT.',
      '3': 'Quinidine is reserved for Brugada syndrome/short QT/idiopathic VF, never routine AVNRT.',
      '4': 'Aspirin has zero antiarrhythmic effect.',
    },
    pathophysiology:
      'Beta-blockers and non-dihydropyridine calcium channel blockers depress slow-pathway conduction and prolong AV nodal refractoriness, reducing PAC-triggered re-entry.',
    clinicalManagementImplications:
      'Initiate oral beta-blocker or diltiazem/verapamil (after confirming normal LVEF and absence of manifest WPW pre-excitation), teach modified Valsalva self-termination, and leave the door open for curative catheter ablation.',
    examinationPearl:
      'AVNRT chronic therapy (ESC 2019): Ablation = Class I! If patient declines ablation -> Beta-blocker OR Diltiazem/Verapamil (Class IIa) — NEVER use verapamil/diltiazem/digoxin if manifest WPW pre-excitation is present!',
    commonExaminationTrap:
      'Prescribing verapamil or diltiazem for chronic prophylaxis in a patient with MANIFEST WPW (short PR + delta waves), which is Class III Harm due to risk of rapid pre-excited AF.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2019-svt', section: 'Chronic pharmacological management of AVNRT' },
      { id: 'acc-aha-hrs-2015-svt', section: 'Ongoing therapy of AVNRT' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Start oral beta-blocker or verapamil/diltiazem (Class IIa) since patient declines Class I ablation.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-083',
    caseKey: 'ECG_007',
    ecgDomain: 'measurement',
    title: 'Differentiating Paroxysmal SVT with 2:1 Block — Why 2:1 AV Block Excludes Orthodromic AVRT',
    scenarioBody:
      'A 53-year-old woman has a regular narrow-complex tachycardia recorded during an EP clinic visit (compare linked SVT recording) with an atrial rate of 190/min and a ventricular rate of 95 bpm (strict 2:1 AV block, with every second atrial wave non-conducted to the ventricles while the tachycardia continues uninterrupted!). Which SVT mechanism is ABSOLUTELY EXCLUDED with 100% certainty by ongoing tachycardia in the presence of 2:1 AV block?',
    patientDemographics: '53-year-old female with narrow tachycardia demonstrating 2:1 AV block',
    medicalHistory: 'Palpitations; continuous tachycardia despite intermittent 2:1 AV block.',
    clinicalExamination: 'BP 124/76 mmHg, HR 95 bpm regular.',
    investigations: [
      { parameter: 'Atrial : Ventricular ratio', siValue: '190/min : 95 bpm (2:1 AV block with sustained tachycardia)', flag: 'High' },
    ],
    options: [
      'Focal atrial tachycardia',
      'Atrial flutter',
      'Orthodromic or antidromic AVRT (because the ventricles are an obligatory link in the AVRT macro-re-entrant loop, making 2:1 AV block electrophysiologically IMPOSSIBLE)',
      'AVNRT (since rare infra-nodal/lower-common-pathway 2:1 block can occur in AVNRT)',
      'Sinus tachycardia with 2:1 Mobitz block',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In AVRT (orthodromic or antidromic), BOTH the atria AND the ventricles form obligatory limbs of the re-entrant loop: if a single beat fails to conduct to the ventricle, the impulse can never reach the accessory pathway to return to the atrium, and the tachycardia MUST immediately terminate! Therefore, sustained SVT with 2:1 AV block (or AV dissociation) EXCLUDES AVRT 100% of the time! By contrast, focal AT and flutter easily continue with 2:1 block — and remarkably, AVNRT can occasionally sustain with 2:1 block below the compact node (lower common pathway/His block)!',
    incorrectOptionExplanations: {
      '0': 'Focal atrial tachycardia originates solely in the atrium and very frequently sustains with 2:1 AV block.',
      '1': 'Atrial flutter classically conducts 2:1 while the atrial circuit continues uninterrupted.',
      '2': 'Correct: AVRT requires obligatory 1:1 participation of both atria and ventricles — 2:1 AV block is 100% IMPOSSIBLE during ongoing AVRT!',
      '3': 'AVNRT resides wholly within the perinodal region; rare block below the lower common pathway can permit sustained AVNRT with 2:1 AV block (~5–10% of induced AVNRT!).',
      '4': 'Sinus tachycardia with 2:1 AV block easily continues because the SA node does not require ventricular conduction.',
    },
    pathophysiology:
      'Macro-re-entry over an AV accessory pathway spans the AV groove, making every ventricular depolarisation mandatory for the next atrial activation.',
    clinicalManagementImplications:
      'Spotting sustained 2:1 AV block (or VA block) instantly narrows the EP differential to Atrial Tachycardia, Atrial Flutter, or rare lower-common-pathway AVNRT — completely ruling out an accessory pathway AVRT.',
    examinationPearl:
      'EP Golden Law: Ongoing SVT with 2:1 AV block (or AV dissociation) = 100% EXCLUDES AVRT! (Yes, even AVNRT can rarely have 2:1 block below the node — only AVRT strictly demands 1:1 AV conduction!)',
    commonExaminationTrap:
      'Thinking 2:1 AV block excludes AVNRT as well as AVRT (classic fellowship exam question: AVNRT CAN rarely sustain with 2:1 block; AVRT NEVER can!).',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    guidelineIds: [{ id: 'esc-2019-svt', section: 'Differential diagnosis of SVT with AV block' }],
    structuredOverrides: {
      rhythm: 'Sustained 2:1 AV block during SVT rules out AVRT with 100% certainty.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-084',
    caseKey: 'ECG_007',
    ecgDomain: 'management',
    title: 'Post-Conversion Sinus ECG Inspection — Mandatory Checklist After Every SVT Termination',
    scenarioBody:
      'A 33-year-old woman presents with regular narrow-complex SVT at 194 bpm (linked ECG) that terminates smoothly into sinus rhythm after a modified Valsalva manoeuvre. Before discharging her with an outpatient electrophysiology referral, you perform a mandatory 12-lead ECG in sinus rhythm. Which finding on the POST-CONVERSION sinus ECG would fundamentally alter acute medication advice and urgency of specialist referral?',
    patientDemographics: '33-year-old female immediately post-SVT termination',
    medicalHistory: 'First ED presentation with regular SVT.',
    clinicalExamination: 'Sinus rhythm 74 bpm, BP 118/72 mmHg, asymptomatic.',
    investigations: [
      { parameter: 'Post-conversion sinus 12-lead ECG', siValue: 'Mandatory before discharge', flag: 'Normal' },
    ],
    options: [
      'A short PR interval (<120 ms) with slurred QRS upstroke (delta waves) indicating manifest WPW syndrome — which strictly contraindicates discharging her on verapamil, diltiazem, or digoxin and warrants prompt EP ablation referral',
      'Physiological sinus arrhythmia varying between 64 and 74 bpm',
      'Mild J-point early repolarisation in V3–V4',
      'Normal frontal QRS axis of +45°',
      'Disappearance of the intra-SVT pseudo-r′ in lead V1',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'During orthodromic AVRT, ventricular activation travels down the normal AV node, so the QRS is NARROW and completely hides the accessory pathway! Only AFTER conversion to sinus rhythm do manifest delta waves and a short PR (<120 ms) become visible. Identifying manifest WPW on the post-conversion sinus ECG is critical because discharging the patient on verapamil, diltiazem, or digoxin is dangerous (Class III Harm if AF ever occurs) and prompt EP ablation is Class I indicated.',
    incorrectOptionExplanations: {
      '0': 'Correct: manifest WPW pre-excitation is invisible during narrow orthodromic AVRT and only unmasked on the post-conversion sinus ECG.',
      '1': 'Physiological sinus arrhythmia is completely benign.',
      '2': 'Benign early repolarisation in V3–V4 does not alter SVT drug safety.',
      '3': 'Frontal axis +45° is completely normal.',
      '4': 'Disappearance of pseudo-r′ confirms typical AVNRT (reassuring — no manifest WPW).',
    },
    pathophysiology:
      'In sinus rhythm, atrial impulses descend both the AV node and any anterogradely conducting accessory pathway simultaneously, generating fused pre-excited QRS complexes (short PR + delta wave) that were concealed during narrow orthodromic AVRT.',
    clinicalManagementImplications:
      'Always obtain and inspect a full 12-lead sinus rhythm ECG after EVERY SVT conversion before prescribing discharge medications.',
    examinationPearl:
      'Never discharge an SVT patient without a POST-CONVERSION 12-lead sinus ECG — orthodromic AVRT is narrow and hides WPW delta waves until sinus rhythm returns!',
    commonExaminationTrap:
      'Discharging a post-SVT patient on oral diltiazem or verapamil without checking the post-conversion sinus 12-lead ECG for manifest delta waves.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2019-svt', section: 'Mandatory post-conversion 12-lead ECG evaluation' },
      { id: 'acc-aha-hrs-2015-svt', section: 'Discharge evaluation after acute SVT' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Always inspect the post-conversion 12-lead sinus ECG to exclude manifest WPW pre-excitation before prescribing any AV nodal blocker.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-085',
    caseKey: 'ECG_008',
    ecgDomain: 'diagnosis',
    title: 'Localising Idiopathic Outflow Tract PVCs — LBBB Morphology + Inferior Axis (RVOT Origin)',
    scenarioBody:
      'A 38-year-old woman with a structurally normal heart on echocardiography presents with symptomatic "skipped beats" and frequent monomorphic premature ventricular complexes (linked PVC recording concept). On her 12-lead ECG, the PVCs display a LEFT bundle branch block (LBBB) morphology in lead V1 (deep negative rS complex), TALL upright positive R waves across the inferior leads (II, III, and aVF — inferior axis ~+90°), negative QRS in aVR/aVL, and a late precordial R/S transition at lead V4. Where do these PVCs most likely originate?',
    patientDemographics: '38-year-old female with frequent monomorphic PVCs and normal echo',
    medicalHistory: 'Palpitations for 6 months; no syncope, no family history of SCD, normal echo LVEF 62%.',
    clinicalExamination: 'BP 118/72 mmHg, regular sinus rhythm interrupted by frequent ectopic beats.',
    investigations: [
      { parameter: 'PVC 12-lead morphology', siValue: 'LBBB in V1, strongly positive in II/III/aVF, precordial transition at V4', flag: 'High' },
    ],
    options: [
      'Right ventricular outflow tract (RVOT) — the commonest site of idiopathic benign outflow tract PVCs',
      'Left ventricular apical scar secondary to prior transmural anterior MI',
      'Left posterior fascicle (classic RBBB + superior left axis)',
      'Left lateral mitral annulus (classic RBBB + right/inferior axis)',
      'Epicardial left ventricular crux (superior axis, negative II/III/aVF)',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Idiopathic RVOT PVCs (representing ~70–80% of idiopathic ventricular ectopy) originate superiorly and anteriorly in the right ventricular outflow tract. Depolarisation spreads away from V1 (creating an LBBB-like negative rS in V1) and straight inferiorly toward leads II, III, and aVF (tall monophasic positive R waves in II, III, aVF -> inferior axis). A LATE precordial transition (>=V4, i.e. V2 transition ratio <0.6) distinguishes RVOT from LVOT/aortic cusp origin (which transitions early at V1–V2 or V3).',
    incorrectOptionExplanations: {
      '0': 'Correct: LBBB in V1 + strongly positive inferior leads (II, III, aVF) + late precordial transition (>=V4) is the classic signature of RVOT PVCs.',
      '1': 'LV apical origin activates from apex to base (NEGATIVE across precordial leads and superior/negative in II, III, aVF).',
      '2': 'Left posterior fascicular VT/PVCs exhibit RBBB morphology (positive in V1) + LEFT/SUPERIOR axis (negative II/III/aVF).',
      '3': 'Left lateral mitral annular origin shows RBBB morphology (tall positive R in V1) and negative QRS in I/aVL.',
      '4': 'LV crux origin produces a superior axis (deeply negative II, III, aVF).',
    },
    pathophysiology:
      'cAMP-mediated triggered activity (delayed afterdepolarisations) in the RVOT musculature fires monomorphic ectopic beats; because the RVOT is superior/anterior-right, impulses travel inferiorly (+II, +III, +aVF) and leftward (negative V1, late V4 transition).',
    clinicalManagementImplications:
      'Quantify 24-hour PVC burden on Holter and exclude ARVC/cardiomyopathy (check epsilon waves, V1–V3 TWI, family history, CMR if red flags); if symptomatic or high burden (>10–15%) with LV dysfunction, catheter ablation of idiopathic RVOT PVCs is Class I (ESC 2022 VA/SCD)!',
    examinationPearl:
      'Outflow Tract PVC Rules: LBBB (negative V1) + Positive II, III, aVF (Inferior axis) = Outflow Tract! Late transition (>=V4) = RVOT; Early transition (<=V2–V3) = LVOT / Aortic Cusp!',
    commonExaminationTrap:
      'Failing to exclude arrhythmogenic right ventricular cardiomyopathy (ARVC) when evaluating LBBB-morphology PVCs — always check sinus V1–V3 T-wave inversions, family history, and cardiac MRI if polymorphic/superior-axis or high-risk features exist!',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2022-va-scd', section: 'Idiopathic RVOT PVCs and catheter ablation indications' }],
    structuredOverrides: {
      qrsMorphology: 'Monomorphic PVCs with LBBB in V1, tall positive II/III/aVF, and transition at V4 = classic RVOT origin.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-086',
    caseKey: 'ECG_008',
    ecgDomain: 'measurement',
    title: 'PVC-Induced Cardiomyopathy Burden Threshold & Compensatory Pause Mechanism',
    scenarioBody:
      'A 54-year-old man with frequent monomorphic RVOT-type PVCs (linked PVC recording) undergoes 24-hour ambulatory Holter monitoring and echocardiography because of mild exertional dyspnoea. His Holter reveals 24,500 monomorphic PVCs out of 100,000 total beats (24.5% daily PVC burden) with full compensatory pauses after each PVC, and his echocardiogram shows newly reduced LVEF of 41% with unobstructed coronary arteries on CCTA. According to the 2022 ESC VA/SCD Guidelines, what threshold PVC burden most strongly predicts PVC-induced cardiomyopathy, and what is the Class I treatment?',
    patientDemographics: '54-year-old male with 24.5% monomorphic PVC burden and LVEF 41%',
    medicalHistory: 'Frequent monomorphic PVCs, unobstructed coronaries, mild exertional dyspnoea.',
    clinicalExamination: 'BP 124/76 mmHg, frequent ectopy (trigeminy/bigeminy), clear lungs.',
    investigations: [
      { parameter: '24-hour PVC burden', siValue: '24.5% (24,500 monomorphic PVCs/24 h)', referenceRange: '>10% risk; >20% high risk of PVC-CM', flag: 'Critical' },
      { parameter: 'LVEF', siValue: '41%', referenceRange: '>=55%', flag: 'Low' },
    ],
    options: [
      'Burden >1% causes cardiomyopathy; treat strictly with oral flecainide despite LVEF 41%',
      'A daily PVC burden >10% (especially >15–24%) substantially increases the risk of reversible PVC-induced cardiomyopathy; catheter ablation is Class I recommended to eliminate the monomorphic PVC focus and restore normal LVEF',
      'PVC-induced cardiomyopathy never occurs below 50% burden; reassure without treatment',
      'Implant a primary-prevention ICD immediately without attempting PVC suppression',
      'Full compensatory pauses prove atrial premature beats rather than ventricular ectopy',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'PVC-induced cardiomyopathy typically emerges at daily PVC burdens >10% and becomes highly prevalent above 15–24% (especially with wider PVC QRS >150 ms, epicardial origin, or interpolated PVCs). Under the 2022 ESC VA/SCD Guidelines, catheter ablation is Class I recommended in patients with LV systolic dysfunction suspected to be caused by predominantly monomorphic frequent PVCs (and Class I first-line for symptomatic idiopathic RVOT/fascicular PVCs). Note also that a FULL compensatory pause (R1–R3 = 2 x sinus R–R) occurs because a PVC typically does NOT reset the SA node!',
    incorrectOptionExplanations: {
      '0': 'PVC burden <10% rarely causes cardiomyopathy in isolation, and flecainide is avoided/cautious in reduced LVEF (especially if structural scar is not excluded by CMR).',
      '1': 'Correct: PVC burden >10% (especially >15–24%) drives reversible PVC-induced cardiomyopathy; catheter ablation is Class I recommended.',
      '2': 'Cardiomyopathy frequently develops at 15–25% burden; waiting until 50% causes avoidable LV remodelling.',
      '3': 'LVEF 41% does not meet primary-prevention ICD criteria (<=35%) and is reversible upon PVC ablation.',
      '4': 'Full compensatory pauses are classic for PVCs (SA node is NOT reset); PACs typically reset the SA node producing an INCOMPLETE (non-compensatory) pause.',
    },
    pathophysiology:
      'Chronic dyssynchronous ectopic ventricular activation (akin to high-burden RV pacing) plus post-extrasystolic potentiation Ca2+ overload induces adverse LV dilation and systolic dysfunction that typically normalises within 3–6 months after PVC ablation.',
    clinicalManagementImplications:
      'Perform cardiac MRI (to exclude underlying myocardial scar/LGE) and refer for Class I catheter ablation; repeat echocardiography 3–6 months post-ablation to verify LVEF normalisation.',
    examinationPearl:
      'PVC-Induced Cardiomyopathy: Risk starts >10% burden (high >15–24%) -> Catheter Ablation is Class I (ESC 2022)! Full compensatory pause (R1–R3 = 2 x RR) = PVC (SA node untouched); Incomplete pause = PAC (SA node reset).',
    commonExaminationTrap:
      'Reassuring a patient with a 24% PVC burden and LVEF 41% because they have "no chest pain", missing curable PVC-induced cardiomyopathy.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2022-va-scd', section: 'PVC-induced cardiomyopathy (>10% burden) and Class I ablation' },
      { id: 'aha-acc-hrs-2017-va-scd', section: 'Catheter ablation of frequent PVCs with LV dysfunction' },
    ],
    structuredOverrides: {
      clinicalSignificance: '24.5% monomorphic PVC burden driving reversible PVC-induced cardiomyopathy (LVEF 41%).',
      nextManagementStep: 'Perform CMR to exclude scar and proceed with Class I catheter ablation.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-087',
    caseKey: 'ECG_008',
    ecgDomain: 'diagnosis',
    title: 'Interpolated PVCs & Concealed Retrograde AV Nodal Penetration — Why the Next Sinus PR Lengthens',
    scenarioBody:
      'A 51-year-old man with mild sinus bradycardia (52 bpm) has occasional monomorphic PVCs (linked PVC recording) that sit neatly sandwiched between two consecutively conducted sinus QRS complexes WITHOUT dropping the next sinus beat and WITHOUT a compensatory pause ("interpolated PVC"). Immediately following the interpolated PVC, the PR interval of the next normal sinus beat lengthens abruptly from 160 ms to 250 ms before returning to 160 ms on the subsequent beat. What explains this transient PR prolongation?',
    patientDemographics: '51-year-old male with interpolated PVCs on Holter/12-lead ECG',
    medicalHistory: 'Healthy, asymptomatic bradycardia at 52 bpm with occasional PVCs.',
    clinicalExamination: 'Normal cardiovascular examination.',
    investigations: [
      { parameter: 'Sinus PR before / after interpolated PVC', siValue: '160 ms -> 250 ms -> 160 ms', flag: 'Normal' },
    ],
    options: [
      'Concealed retrograde penetration of the PVC impulse partway into the AV node, leaving the AV node partially refractory when the next timely sinus P wave arrives',
      'Acute development of permanent Mobitz Type II second-degree AV block',
      'Intermittent pre-excitation over a left-sided accessory pathway',
      'Sinus node arrest triggered by the PVC',
      'Acute anterior wall myocardial infarction',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'An interpolated PVC occurs during slower sinus rates when the ectopic beat depolarises and repolarises quickly enough that the next regular sinus P wave still conducts to the ventricles (no dropped beat, no compensatory pause). However, the PVC travels retrogradely partially into the AV node ("concealed retrograde conduction") without reaching the atria — leaving the AV node in its relative refractory period so the very next sinus P wave conducts with a transiently prolonged PR interval!',
    incorrectOptionExplanations: {
      '0': 'Correct: concealed retrograde AV nodal penetration by the interpolated PVC transiently prolongs the PR interval of the immediately following sinus beat.',
      '1': 'Mobitz II causes abrupt dropped QRS beats with constant PR intervals, not transient post-PVC PR lengthening.',
      '2': 'Pre-excitation shortens the PR interval (<120 ms), never prolongs it to 250 ms.',
      '3': 'The sinus P wave arrived exactly on time (no SA node arrest).',
      '4': 'Transient single-beat post-PVC PR prolongation is a classic physiological phenomenon, not acute MI.',
    },
    pathophysiology:
      'Partial retrograde invasion of the AV node ("concealed conduction") cannot be seen directly on the surface ECG but reveals itself through its physiological consequence — slowed anterograde conduction (prolonged PR) of the next sinus impulse.',
    clinicalManagementImplications:
      'Recognise this classic physiological pattern as benign concealed conduction rather than intermittent AV block, avoiding unnecessary pacing referrals.',
    examinationPearl:
      'Interpolated PVC (no compensatory pause) + Prolonged PR on the VERY NEXT sinus beat = Classic textbook demonstration of Concealed Retrograde AV Nodal Conduction!',
    commonExaminationTrap:
      'Diagnosing "intermittent first-degree / Mobitz I AV block" from post-interpolated-PVC PR prolongation.',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    guidelineIds: [{ id: 'esc-2022-va-scd', section: 'Benign ventricular ectopy assessment' }],
    structuredOverrides: {
      prInterval: 'Transient PR lengthening (160 -> 250 ms) immediately after an interpolated PVC = concealed retrograde AV nodal penetration.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-088',
    caseKey: 'ECG_008',
    ecgDomain: 'diagnosis',
    title: 'High-Risk PVC Red Flags — Polymorphic Ectopy, Short Coupling Interval & Exercise Worsening',
    scenarioBody:
      'Four asymptomatic patients present to cardiology clinic with incidental PVCs on resting 12-lead ECG (linked PVC case). According to the 2022 ESC VA/SCD Guidelines and 2020 ESC Sports Cardiology Guidelines, which specific PVC profile represents the HIGHEST-RISK red flag mandating urgent cardiac MRI and comprehensive structural/arrhythmic evaluation before clearing the patient?',
    patientDemographics: 'Risk stratification of incidental PVCs in four cardiology clinic patients',
    medicalHistory: 'Comparing benign idiopathic PVCs vs structural/cardiomyopathy-associated PVCs.',
    clinicalExamination: 'Normal baseline physical examination in all four patients.',
    investigations: [
      { parameter: 'Holter & Exercise ECG comparison', siValue: 'Assessing morphology, coupling, and exercise response', flag: 'Normal' },
    ],
    options: [
      'Isolated monomorphic RVOT PVCs (<2% burden) that disappear completely at peak exercise',
      'Polymorphic (multiform) PVCs with RBBB + superior axis morphology, very short coupling interval (<300 ms, R-on-T phenomenon), or PVCs that INCREASE in frequency and form couplets/NSVT during exercise stress testing',
      'Single monomorphic PVC on a 10-second ECG with normal echo and <500 PVCs/24 h',
      'Benign isolated RVOT PVCs during rest that are suppressed by sinus tachycardia >120 bpm',
      'Monomorphic fascicular PVCs with normal CMR and 0.5% burden',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Benign idiopathic PVCs (e.g. RVOT) are typically MONOMORPHIC, have longer coupling intervals (>350–400 ms), and SUPPRESS during peak exercise. By contrast, high-risk red flags demanding cardiac MRI (to exclude non-ischaemic LV scar/ACM/myocarditis/sarcoidosis/HCM) and channelopathy evaluation include: (1) Polymorphic/multiform PVCs, (2) Non-outflow-tract morphologies (especially RBBB + superior axis suggesting inferolateral LV scar, or LBBB + superior axis suggesting ARVC), (3) Very short coupling intervals (<300 ms -> risk of Purkinje-triggered VF), and (4) Exercise-INDUCED increase in PVC frequency/complexity (couplets/NSVT)!',
    incorrectOptionExplanations: {
      '0': 'Monomorphic low-burden RVOT PVCs that suppress during exercise are the textbook benign idiopathic pattern.',
      '1': 'Correct: polymorphic PVCs, RBBB + superior axis, short coupling (<300 ms), and exercise-provoked increase/NSVT are major red flags for underlying scar/ACM/CPVT.',
      '2': '<500 PVCs/24 h (<0.5% burden) with normal echo is very low risk.',
      '3': 'Exercise suppression of monomorphic RVOT ectopy is reassuring.',
      '4': 'Low-burden monomorphic fascicular PVCs with normal CMR are benign.',
    },
    pathophysiology:
      'Myocardial fibrosis (ARVC, post-myocarditis ring-like scar, sarcoidosis, DCM) or Purkinje/RYR2 calcium mishandling produces multifocal exit sites, adrenergically driven ectopy during exercise, and dangerous short-coupled R-on-T triggers.',
    clinicalManagementImplications:
      'Perform cardiac MRI with late gadolinium enhancement (LGE) whenever PVCs are multifocal, RBBB+superior axis, LBBB+superior axis, short-coupled (<300 ms), or worsen during exercise (2022 ESC VA/SCD Class IIa).',
    examinationPearl:
      'PVC Red Flags needing Cardiac MRI: (1) Polymorphic/multiform, (2) RBBB + Superior axis (non-ischaemic LV scar!) or LBBB + Superior axis (ARVC!), (3) Exercise-WORSENING / NSVT, (4) Short coupling (<300 ms), (5) Burden >10% or >=2 PVCs on baseline 10 s ECG in an athlete!',
    commonExaminationTrap:
      'Clearing an athlete with RBBB-superior-axis PVCs that worsen on exercise testing simply because transthoracic echocardiography shows a normal LVEF (echo misses subepicardial LV scar that only CMR LGE detects!).',
    difficulty: 'Advanced',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2022-va-scd', section: 'Diagnostic evaluation and CMR indications for PVCs' },
      { id: 'esc-2020-sports-cardiology', section: 'Evaluation of athletes with PVCs (>=2 PVCs on 12-lead ECG)' },
    ],
    structuredOverrides: {
      clinicalSignificance: 'Polymorphic, short-coupled (<300 ms), superior-axis, or exercise-aggravated PVCs mandate cardiac MRI.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-089',
    caseKey: 'ECG_008',
    ecgDomain: 'management',
    title: 'Pharmacological Suppression of Idiopathic PVCs — CAST Trial Lesson & Drug Selection',
    scenarioBody:
      'A 63-year-old man who sustained an anterior myocardial infarction 2 years ago (LVEF 42%, anterior wall akinesia) has frequent asymptomatic monomorphic PVCs (6% burden on Holter, linked PVC concept) without sustained VT. A junior clinician suggests prescribing oral flecainide or encainide to suppress the PVCs and reduce sudden cardiac death risk. Based on the landmark CAST trial and 2022 ESC VA/SCD Guidelines, what is the correct guidance?',
    patientDemographics: '63-year-old male post-anterior MI (LVEF 42%) with 6% asymptomatic PVCs',
    medicalHistory: 'Prior anterior MI 2 years ago, LVEF 42%, on optimal post-MI GDMT (aspirin, statin, ramipril, bisoprolol, empagliflozin).',
    clinicalExamination: 'Asymptomatic, BP 122/74 mmHg, HR 62 bpm.',
    investigations: [
      { parameter: '24-hour PVC burden', siValue: '6% (asymptomatic)', flag: 'High' },
      { parameter: 'LVEF', siValue: '42%', flag: 'Low' },
    ],
    options: [
      'Class IC antiarrhythmic drugs (flecainide/propafenone) are STRICTLY CONTRAINDICATED (Class III: Harm) in patients with prior myocardial infarction or structural CAD — the CAST trial proved they MORE THAN DOUBLED arrhythmic and all-cause mortality despite suppressing PVCs; continue optimal beta-blocker/GDMT without prophylactic AADs',
      'Flecainide is Class I recommended after MI whenever PVC burden exceeds 5%',
      'Routine prophylactic oral amiodarone is Class I recommended for asymptomatic 6% PVCs post-MI',
      'Immediate primary-prevention ICD is Class I indicated at LVEF 42% solely for 6% asymptomatic PVCs',
      'Discontinue bisoprolol because beta-blockers increase post-MI PVC mortality',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The landmark Cardiac Arrhythmia Suppression Trial (CAST) permanently transformed cardiology by proving that although Class IC sodium-channel blockers (encainide, flecainide, moricizine) effectively suppressed post-MI PVCs on Holter, they caused a 2.5- to 3.6-fold INCREASE in arrhythmic death and total mortality! Consequently, Class IC agents are strictly Class III (Harm) in prior MI/CAD/structural heart disease. Asymptomatic 6% PVCs post-MI require ONLY optimal beta-blocker + GDMT (no AADs, no ablation unless symptomatic or driving LVEF drop).',
    incorrectOptionExplanations: {
      '0': 'Correct: CAST proved Class IC drugs dramatically increase mortality post-MI (Class III Harm); optimise beta-blocker and post-MI GDMT.',
      '1': 'Flecainide post-MI is one of the most famous Class III Harm contraindications in cardiology.',
      '2': 'Prophylactic amiodarone for asymptomatic post-MI PVCs does not reduce total mortality (EMIAT/CAMIAT) and adds toxicity.',
      '3': 'Primary-prevention post-MI ICD requires LVEF <=35% (or <=40% with inducible sustained VT at EP study + NSVT per MUSTT), not asymptomatic 6% PVCs at LVEF 42%.',
      '4': 'Beta-blockers are the ONLY antiarrhythmic class consistently proven to reduce post-MI sudden cardiac death!',
    },
    pathophysiology:
      'In infarcted scar border zones, Class IC Na+-channel blockade severely slows anisotropic conduction, converting harmless unidirectional PVCs into lethal sustained re-entrant VT/VF during transient ischaemia.',
    clinicalManagementImplications:
      'Never suppress asymptomatic post-MI PVCs with Class IC drugs (flecainide/propafenone); maximise beta-blocker and four-pillar GDMT, and treat PVCs specifically only if severely symptomatic or causing PVC-induced cardiomyopathy (using beta-blockers, amiodarone, or catheter ablation).',
    examinationPearl:
      'CAST Trial Landmark Lesson: Suppressing post-MI PVCs with Class IC drugs (flecainide/encainide) KILLED patients (2.5–3.6x higher mortality)! Class IC is Class III Harm in CAD / prior MI / HFrEF!',
    commonExaminationTrap:
      'Treating a cosmetic Holter number (6% asymptomatic post-MI PVCs) with flecainide or amiodarone instead of adhering to CAST and optimising beta-blockers.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    guidelineIds: [
      { id: 'esc-2022-va-scd', section: 'Contraindication of Class IC drugs in ischaemic heart disease (CAST)' },
      { id: 'aha-acc-hrs-2017-va-scd', section: 'Management of post-MI PVCs' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Avoid Class IC antiarrhythmics (Class III Harm post-MI per CAST); continue optimal beta-blocker and GDMT.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-090',
    caseKey: 'ECG_008',
    ecgDomain: 'measurement',
    title: 'Ventricular Bigeminy & Pulse Deficit — Why Radial Palpation Underestimates True Ventricular Rate by Half',
    scenarioBody:
      'A 67-year-old man in ventricular bigeminy (alternating sinus beat + early PVC on every beat; linked PVC recording concept) has a bedside nursing chart documenting "severe symptomatic bradycardia at 38 bpm" based on his radial pulse oximeter and manual radial pulse check, prompting an urgent call for atropine and temporary pacing. When you record a 12-lead ECG immediately, the true electrical ventricular rate is 76 bpm (38 sinus beats/min + 38 early-coupled PVCs/min) and his BP is 128/76 mmHg. What causes this dramatic discrepancy ("pseudo-bradycardia"), and what is the correct action?',
    patientDemographics: '67-year-old male with ventricular bigeminy and radial pulse 38 bpm',
    medicalHistory: 'Hypertension, mildly low serum K+ (3.1 mmol/L), completely asymptomatic.',
    clinicalExamination: 'Radial pulse 38/min, apical heart sounds 76/min (alternating strong/weak beat), BP 128/76 mmHg.',
    investigations: [
      { parameter: '12-lead ECG electrical rate', siValue: '76 bpm (sinus 38 + alternating PVCs 38 = ventricular bigeminy)', flag: 'High' },
      { parameter: 'Serum potassium', siValue: '3.1 mmol/L', referenceRange: '3.5–5.1 mmol/L', flag: 'Low' },
    ],
    options: [
      'Early-coupled PVCs occur before adequate LV diastolic filling, generating insufficient stroke volume to produce a palpable radial pulse or SpO2 plethysmographic peak ("pulse deficit / pseudo-bradycardia"); withhold atropine/pacing, correct hypokalaemia, and evaluate the PVC trigger',
      'Administer IV atropine 1 mg immediately to treat severe 38 bpm bradycardia',
      'Insert an emergency transvenous temporary pacemaker for complete heart block',
      'The radial pulse oximeter is always more accurate than a 12-lead ECG for diagnosing bradycardia',
      'Perform immediate unsynchronised defibrillation for ventricular bigeminy',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In ventricular bigeminy, every second beat is a premature ventricular contraction arriving early in diastole when LV preload is minimal. As a result, the PVC often fails to open the aortic valve forcefully enough to generate a palpable radial pulse or pulse-oximeter waveform — cutting the recorded pulse rate exactly in HALF (76 -> 38 bpm, "pseudo-bradycardia"). Giving atropine or placing a temporary pacemaker is inappropriate; always verify bradycardia on a 12-lead ECG, correct K+ (3.1 mmol/L) and Mg2+, and evaluate underlying triggers.',
    incorrectOptionExplanations: {
      '0': 'Correct: early PVCs generate a mechanical pulse deficit ("pseudo-bradycardia"); check the 12-lead ECG and correct K+/Mg2+ instead of giving atropine or pacing!',
      '1': 'Atropine does not cure hypokalaemia-driven bigeminy and may worsen myocardial ischaemia or arrhythmia.',
      '2': 'There is NO AV block or true bradycardia — electrical rate is 76 bpm.',
      '3': 'Pulse oximeters miss non-perfusing ectopic beats and notoriously misreport ventricular bigeminy as severe bradycardia.',
      '4': 'Defibrillation is NEVER indicated for stable ventricular bigeminy.',
    },
    pathophysiology:
      'Short coupling interval truncates ventricular filling time (Frank-Starling curve), so the ectopic contraction produces minimal forward stroke volume (no radial pulse), followed by a prolonged post-extrasystolic pause.',
    clinicalManagementImplications:
      'Never administer atropine or activate transcutaneous/transvenous pacing for a low SpO2/radial pulse rate without inspecting the ECG monitor/12-lead trace first to rule out bigeminal pseudo-bradycardia.',
    examinationPearl:
      '"Bradycardia" at 35–42 bpm on a pulse oximeter in a warm, well-perfused patient = Always check the ECG for Ventricular (or Atrial) Bigeminy causing a 50% mechanical pulse deficit!',
    commonExaminationTrap:
      'Treating bigeminal pseudo-bradycardia with IV atropine or urgent pacing before checking a 12-lead ECG and serum K+/Mg2+.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'International / General',
    guidelineIds: [{ id: 'esc-2022-va-scd', section: 'Clinical assessment of ventricular bigeminy and electrolyte triggers' }],
    structuredOverrides: {
      heartRate: 'Electrical rate 76 bpm vs radial pulse 38 bpm = bigeminal pulse deficit (pseudo-bradycardia).',
      nextManagementStep: 'Withhold atropine/pacing; replete K+ (3.1 mmol/L) and Mg2+ and investigate PVC trigger.',
    },
  }),
];
