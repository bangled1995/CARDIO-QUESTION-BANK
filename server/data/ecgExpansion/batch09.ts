import { buildExpansionEcgQuestion } from './ecgExpansionHelpers.ts';
import type { CardiologyEcgQuestionRecord } from '../../../src/types/ecg.ts';

/**
 * Phase 7B ECG Masterclass Expansion — Batch 09 (15 questions: ECG-EXP-121 to ECG-EXP-135)
 * Cases covered: ECG_011 (12 questions -> 12/12) & ECG_012 (3 questions)
 * Difficulty balance: 2 Foundation, 8 Advanced, 5 Specialist
 */
export const ECG_EXPANSION_BATCH_09: CardiologyEcgQuestionRecord[] = [
  buildExpansionEcgQuestion({
    id: 'ECG-EXP-121',
    caseKey: 'ECG_011',
    ecgDomain: 'diagnosis',
    title: 'Complete (Third-Degree) AV Block vs Isorhythmic AV Dissociation — Atrial Rate vs Ventricular Rate Rule',
    scenarioBody:
      'A 74-year-old man presents with fatigue and presyncope. His 12-lead ECG (linked ECG_011) shows completely independent P waves marching regularly at 86/min and independent escape QRS complexes marching regularly at 36 bpm (wide QRS 146 ms), with continuously changing apparent "PR intervals" and ZERO conducted beats. A trainee asks how to distinguish true **complete (third-degree) AV block** from **isorhythmic AV dissociation** (e.g. accelerated junctional rhythm). What is the decisive diagnostic rule?',
    patientDemographics: '74-year-old male with presyncope and complete AV block (atria 86/min, ventricles 36 bpm)',
    medicalHistory: 'Hypertension, no AV-nodal-blocking drugs, recurrent dizzy spells.',
    clinicalExamination: 'BP 138/64 mmHg (wide pulse pressure), HR 36 bpm regular, intermittent cannon A waves in JVP, variable S1 intensity.',
    investigations: [
      { parameter: 'Atrial rate / Ventricular escape rate', siValue: '86/min / 36 bpm (P–P regular, R–R regular, A rate > V rate)', flag: 'Critical' },
    ],
    options: [
      'Complete AV block is confirmed whenever the ventricular rate is FASTER than the atrial rate',
      'Isorhythmic AV dissociation always requires urgent transvenous pacing, whereas complete AV block is benign',
      'In complete (third-degree) AV block, the ATRIAL rate is FASTER than the ventricular escape rate (A > V, e.g. 86 vs 36 bpm) yet ZERO P waves conduct even when landing well outside the ventricular refractory period; conversely, in default/usurpation AV dissociation (e.g. accelerated junctional rhythm or VT), the ventricular/junctional rate is EQUAL TO OR FASTER than the atrial rate (V >= A)',
      'Variable S1 intensity and cannon A waves exclude complete AV block',
      'Complete AV block only exists if the QRS complex is <100 ms wide',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'AV dissociation is a DESCRIPTION, not a single diagnosis! The universal rule: (1) **Complete (3rd-degree) AV block**: **Atrial rate > Ventricular escape rate** (here 86 > 36 bpm), so ample P waves fall in non-refractory diastole yet STILL fail to conduct -> true AV block! (2) **AV dissociation by usurpation (accelerated junctional rhythm, AIVR, VT)** or **default (sinus bradycardia with junctional escape)**: **Ventricular rate >= Atrial rate** (V >= A), so P waves cannot conduct merely because the junctional/ventricular focus keeps resetting the AV junction first! Clinically, AV dissociation also produces classic **variable S1 intensity** and **intermittent cannon A waves**!',
    incorrectOptionExplanations: {
      '0': 'Ventricular rate faster than atrial rate is AV dissociation by usurpation (VT, AIVR, accelerated junctional rhythm), NOT complete AV block!',
      '1': 'The exact opposite is true: irreversible complete AV block is Class I for permanent pacing, whereas benign isorhythmic junctional dissociation often needs no pacing.',
      '2': 'Correct: A > V with zero conduction despite non-refractory timing = true Complete (3rd-degree) AV block; V >= A = usurpation/default AV dissociation.',
      '3': 'Intermittent cannon A waves (atria contracting against closed AV valves) and beat-to-beat variable S1 intensity are the classic bedside physical signs of complete AV block!',
      '4': 'Infranodal complete AV block classically produces a WIDE ventricular escape QRS (>120 ms, 20–40 bpm), while AV nodal/Hisian complete block produces a NARROW junctional escape (40–60 bpm).',
    },
    pathophysiology:
      'Fibrotic degeneration (Lev/Lenègre disease) disrupts all infranodal His-Purkinje fibres, isolating the ventricles to rely on a slow unstable idioventricular escape pacemaker (36 bpm, QRS 146 ms) while the SA node fires independently at 86/min.',
    clinicalManagementImplications:
      'Exclude reversible causes (hyperkalaemia, drugs, acute MI, Lyme, endocarditis); irreversible complete AV block carries a **Class I** indication for permanent dual-chamber pacing regardless of symptoms (ESC 2021 / ACC/AHA/HRS 2018)!',
    examinationPearl:
      'AV Dissociation Rule: Atria FASTER than Ventricles (A > V) + no conducted beats = Complete (3rd-degree) AV Block! Ventricles >= Atria (V >= A) = Accelerated Junctional / AIVR / VT! Physical exam: Variable S1 + Intermittent Cannon A Waves!',
    commonExaminationTrap:
      'Calling an accelerated junctional rhythm at 76 bpm with sinus rate 68 bpm "complete heart block" and implanting an unnecessary pacemaker.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'Class I pacing indication in acquired third-degree AV block' },
      { id: 'acc-aha-hrs-2018-bradycardia', section: 'Complete AV block vs AV dissociation' },
    ],
    structuredOverrides: {
      rhythm: 'Independent P waves (86/min) and wide escape QRS (36 bpm) with A > V = infranodal third-degree AV block.',
      nextManagementStep: 'Exclude reversible causes and implant Class I permanent dual-chamber (or conduction system/CRT) pacemaker.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-122',
    caseKey: 'ECG_011',
    ecgDomain: 'management',
    title: 'BLOCK-HF & Conduction System Pacing — Device Selection for Complete AV Block with LVEF 38%',
    scenarioBody:
      'A 68-year-old man with non-ischaemic cardiomyopathy (LVEF 38%, NYHA class II) develops irreversible third-degree complete AV block (linked ECG_011) requiring >95% ventricular pacing. According to the 2021 ESC Pacing & CRT Guidelines (and BLOCK-HF trial) and 2023 HRS Physiologic Pacing Guidelines, which pacing strategy is Class I recommended over standard single-site right ventricular apical pacing?',
    patientDemographics: '68-year-old male with LVEF 38% and irreversible complete AV block',
    medicalHistory: 'HFrEF (LVEF 38%, NYHA II), now presenting with complete AV block requiring ~100% ventricular pacing.',
    clinicalExamination: 'BP 118/66 mmHg, HR 38 bpm regular, mild exertional dyspnoea.',
    investigations: [
      { parameter: 'LVEF / Expected RV pacing burden', siValue: '38% (<=40%) / ~100% (>40% expected V-pacing)', flag: 'Critical' },
    ],
    options: [
      'Standard single-chamber VVIR right ventricular apical pacemaker',
      'Standard dual-chamber DDDR pacemaker with right ventricular apical lead',
      'Implantable loop recorder only',
      'Cardiac resynchronisation therapy (CRT — biventricular pacing; Class I in ESC 2021 for patients with HFrEF LVEF <40% who have an indication for ventricular pacing and high-degree AV block, regardless of NYHA class or baseline QRS width! — or physiological Left Bundle Branch Area Pacing as an emerging physiologic alternative per 2023 HRS)',
      'Leadless single-chamber VVI RV pacemaker without atrial sensing',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Chronic right ventricular apical pacing induces iatrogenic LBBB-like electrical/mechanical dyssynchrony, worsening LV remodelling, HF hospitalisations, and mortality in patients with reduced LVEF (BLOCK-HF trial!). Therefore, the **2021 ESC Pacing & CRT Guidelines assign a Class I recommendation for CRT (biventricular pacing) rather than RV pacing** in patients with **HFrEF (LVEF <40%)** and high-degree/complete AV block requiring ventricular pacing (regardless of baseline QRS width or NYHA class; ACC/AHA/HRS uses LVEF 36–50% with >40% expected V-pacing as Class IIa for CRT/physiologic pacing, and 2023 HRS endorses Left Bundle Branch Area Pacing [LBBAP] as physiological pacing!).',
    incorrectOptionExplanations: {
      '0': 'VVIR RV apical pacing causes both AV dyssynchrony AND severe ventricular dyssynchrony, accelerating HFrEF progression.',
      '1': 'Standard RV apical DDD pacing causes pacing-induced cardiomyopathy worsening in LVEF 38% (inferior to CRT in BLOCK-HF).',
      '2': 'Irreversible complete AV block at 38 bpm requires immediate permanent pacing, never an ILR.',
      '3': 'Correct: ESC 2021 Class I CRT (biventricular pacing) over RV pacing for AV block + LVEF <40% (BLOCK-HF), or physiological conduction system pacing (LBBAP) per 2023 HRS.',
      '4': 'Single-chamber leadless VVI pacing causes both AV and interventricular dyssynchrony in HFrEF.',
    },
    pathophysiology:
      'RV apical pacing initiates slow cell-to-cell activation across the septum to the LV lateral wall (identical to complete LBBB), reducing LV dP/dt, worsening functional MR, and accelerating HFrEF remodelling.',
    clinicalManagementImplications:
      'ALWAYS check echocardiography (LVEF!) before implanting a pacemaker for AV block! If LVEF <40% with high expected V-pacing -> implant **CRT (Class I ESC 2021)** (or consider CRT-D if LVEF <=35% + primary-prevention ICD criteria!).',
    examinationPearl:
      'BLOCK-HF / ESC 2021 Class I Rule: High-degree/Complete AV Block + LVEF <40% (regardless of NYHA class or baseline QRS!) -> Implant CRT (not RV-only pacemaker)! Also check if CRT-D is needed when LVEF <=35%!',
    commonExaminationTrap:
      'Implanting a routine RV dual-chamber pacemaker for complete heart block without checking LVEF first (missing a Class I CRT indication when LVEF is <40%).',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'Class I CRT for high-degree AV block with LVEF <40% (BLOCK-HF)' },
      { id: 'hrs-2023-physiologic-pacing', section: 'CRT and conduction system pacing for anticipated high V-pacing burden' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Implant CRT (Class I ESC 2021 for AV block with LVEF <40%) or physiological LBBAP; avoid isolated RV apical pacing.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-123',
    caseKey: 'ECG_011',
    ecgDomain: 'diagnosis',
    title: 'Congenital Complete Heart Block — Narrow Junctional Escape, Maternal Anti-Ro/SSA & Pacing Indications',
    scenarioBody:
      'A 22-year-old woman referred for evaluation of a slow pulse noted since childhood has a resting 12-lead ECG showing complete third-degree AV block (compare linked ECG_011) with a **NARROW QRS escape rhythm (86 ms)** at a resting rate of 54 bpm that accelerates appropriately to 92 bpm during exercise treadmill testing without pauses or ventricular ectopy. Her mother has systemic lupus erythematosus (anti-Ro/SSA positive). According to the 2021 ESC Pacing Guidelines, which finding in an asymptomatic adult with congenital complete AV block triggers a **Class I** indication for permanent pacemaker implantation?',
    patientDemographics: '22-year-old female with congenital complete AV block (maternal anti-Ro/SSA)',
    medicalHistory: 'Congenital complete AV block since birth; maternal SLE (anti-Ro/SSA positive); asymptomatic.',
    clinicalExamination: 'BP 114/68 mmHg, HR 54 bpm regular, normal exercise tolerance.',
    investigations: [
      { parameter: 'Escape QRS width & mean daytime HR', siValue: 'Narrow QRS (86 ms), resting HR 54 bpm (exercise 92 bpm), QTc 418 ms', flag: 'Normal' },
    ],
    options: [
      'A narrow escape QRS (86 ms) with daytime HR 54 bpm and normal exercise acceleration mandates emergency pacing today',
      'Atropine 1 mg orally every morning cures congenital complete heart block',
      'All congenital complete heart block patients must receive a primary-prevention ICD regardless of LVEF',
      'Presence of ANY high-risk risk factor: symptoms (syncope/presyncope/HF), mean daytime heart rate <50 bpm, pauses >3x basic cycle length, WIDE QRS escape rhythm, prolonged QTc, complex ventricular ectopy, or LV systolic dysfunction (Class I in ESC 2021!)',
      'Congenital complete heart block resolves spontaneously after age 30 in >80% of cases',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Isolated congenital complete AV block (classically caused by transplacental maternal anti-Ro/SSA or anti-La/SSB autoantibodies damaging the foetal AV node) typically features a NARROW junctional escape rhythm. Per the **2021 ESC Pacing Guidelines**, permanent pacing is **Class I** if symptomatic OR if ANY high-risk risk factor is present: **mean daytime HR <50 bpm, pauses >3x cycle length, wide QRS escape, prolonged QTc, complex ventricular ectopy, or LV dysfunction** (and Class IIb prophylactic pacing may even be considered in asymptomatic adults without those risk factors due to unpredictable lifelong risk of Stokes-Adams attacks!).',
    incorrectOptionExplanations: {
      '0': 'With zero symptoms, daytime HR >=50 bpm (54 bpm), narrow QRS, normal QTc, no pauses, and normal LVEF, she does NOT meet emergency Class I pacing criteria today (though close surveillance / Class IIb discussion applies).',
      '1': 'Oral atropine has no role in congenital fibrous AV nodal destruction.',
      '2': 'Standard physiological pacing (DDD/LBBAP), not an ICD, is indicated unless cardiomyopathy/SCD criteria exist.',
      '3': 'Correct: symptoms, mean daytime HR <50 bpm, pauses >3x cycle length, wide escape QRS, prolonged QTc, complex ventricular ectopy, or LV dysfunction are the exact ESC 2021 Class I pacing criteria in congenital CHB!',
      '4': 'Immune-mediated foetal AV nodal fibrosis is permanent and NEVER spontaneously resolves in adulthood.',
    },
    pathophysiology:
      'Transplacental maternal anti-Ro/SSA IgG antibodies induce inflammation and irreversible fibrosis of the foetal compact AV node, leaving a stable junctional pacemaker below the block.',
    clinicalManagementImplications:
      'Perform annual 24–48 h Holter, 12-lead ECG (checking QTc and escape width), and echocardiogram (checking LV dilation/function); implant DDD/conduction-system pacemaker immediately if any Class I risk factor emerges.',
    examinationPearl:
      'Congenital Complete Heart Block (Maternal Anti-Ro/SSA) -> ESC 2021 Class I Pacing Triggers: Symptoms, Daytime HR <50 bpm, Pauses >3x cycle length, Wide QRS escape, Prolonged QTc, Complex PVCs, or LV Dysfunction!',
    commonExaminationTrap:
      'Assuming congenital CHB is completely benign forever without screening annually for QTc prolongation, pauses >3x cycle length, mean HR <50 bpm, or progressive LV dilation.',
    difficulty: 'Specialist',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'Pacing indications in congenital complete AV block' },
      { id: 'esc-2020-achd', section: 'Congenital AV block management' },
    ],
    structuredOverrides: {
      rhythm: 'Congenital complete AV block with narrow junctional escape (86 ms, HR 54 bpm).',
      nextManagementStep: 'Annual Holter/ECG/echo surveillance; Class I pacing if mean HR <50 bpm, pauses >3x CL, wide escape, long QTc, complex PVCs, or LV dysfunction.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-124',
    caseKey: 'ECG_011',
    ecgDomain: 'management',
    title: 'Emergency Stabilisation of Unstable Complete AV Block — Why Transcutaneous Pacing/Isoprenaline Beats Repeated Atropine in Wide-QRS Block',
    scenarioBody:
      'A 78-year-old woman arrives in the emergency department confused and hypotensive (BP 72/44 mmHg) with third-degree complete AV block and a **WIDE idioventricular escape rhythm at 26 bpm (QRS 158 ms)** (compare linked ECG_011). One dose of IV atropine 0.5–1.0 mg has ALREADY failed to increase her ventricular rate (sinus P waves sped up from 82 to 112/min, while ventricular escape stayed at 26 bpm!). What is the IMMEDIATE next intervention?',
    patientDemographics: '78-year-old female in cardiogenic shock with atropine-refractory wide-QRS complete AV block (26 bpm)',
    medicalHistory: 'Degenerative conduction disease, no MI on ECG, normal serum K+ 4.4 mmol/L.',
    clinicalExamination: 'BP 72/44 mmHg, HR 26 bpm regular, mottled cool extremities, confused.',
    investigations: [
      { parameter: 'Ventricular escape / Atrial rate post-atropine', siValue: 'Ventricular 26 bpm (QRS 158 ms) / Atrial accelerated to 112/min', flag: 'Critical' },
    ],
    options: [
      'Give three additional 1 mg boluses of IV atropine up to 6 mg total',
      'Administer IV amiodarone 300 mg to narrow the escape QRS',
      'Give IV metoprolol 5 mg to slow the atrial P-wave rate',
      'Initiate IMMEDIATE transcutaneous pacing (verifying both ELECTRICAL capture on ECG and MECHANICAL arterial pulse capture!) and/or start an IV isoprenaline (isoproterenol) or adrenaline/dopamine infusion as a bridge to urgent transvenous temporary/permanent pacing',
      'Discharge home with an outpatient Holter monitor for 7 days',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Wide-QRS complete AV block (26 bpm, QRS 158 ms) is **INFRANODAL** (below the His bundle, lacking vagal innervation). Therefore, atropine rarely improves infranodal block (and can even worsen high-grade block by speeding atrial P waves!). In a patient in shock (BP 72/44 mmHg), immediately initiate **transcutaneous pacing** (checking BOTH electrical capture AND a matching palpable mechanical pulse — never trust ECG spikes alone due to pacing artefact!) and/or **IV isoprenaline/adrenaline/dopamine** infusion while urgently arranging transvenous temporary or direct permanent pacing!',
    incorrectOptionExplanations: {
      '0': 'Repeated atropine doses (>3 mg max) are futile in infranodal wide-QRS block and waste life-saving minutes during shock.',
      '1': 'Amiodarone suppresses escape pacemakers and can cause fatal asystole!',
      '2': 'Beta-blockers are strictly contraindicated in complete AV block and shock.',
      '3': 'Correct: immediate transcutaneous pacing (verify mechanical pulse capture!) and/or chronotropic infusion (isoprenaline/adrenaline/dopamine) bridging to urgent transvenous/permanent pacing.',
      '4': 'Shock at 26 bpm is an immediate life-threatening emergency.',
    },
    pathophysiology:
      'Infranodal His-Purkinje tissue lacks muscarinic M2 vagal receptors (making atropine ineffective) but retains beta-1 adrenergic receptors (responding to isoprenaline/adrenaline) and direct external electrical capture.',
    clinicalManagementImplications:
      'Always verify MECHANICAL capture (femoral/carotid pulse or arterial line/SpO2 pleth matching paced rate!) during transcutaneous pacing, provide light analgesia/sedation once perfusing, and avoid delaying transvenous pacing.',
    examinationPearl:
      'Wide-QRS Complete AV Block (Infranodal) in Shock: Do NOT waste time repeating atropine! Go straight to Transcutaneous Pacing (CHECK MECHANICAL PULSE!) + Isoprenaline/Adrenaline/Dopamine bridge to transvenous/permanent pacing!',
    commonExaminationTrap:
      'Assuming tall electrical spikes + wide pseudo-QRS artefact on the monitor during transcutaneous pacing mean capture without feeling a real femoral pulse or checking the SpO2 waveform ("pseudo-capture").',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'Acute emergency pacing and chronotropic support for unstable AV block' },
      { id: 'acc-aha-hrs-2018-bradycardia', section: 'Transcutaneous pacing and beta-agonists in infranodal AV block' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Immediate transcutaneous pacing (confirm mechanical pulse!) + isoprenaline/adrenaline infusion -> urgent transvenous/permanent pacing.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-125',
    caseKey: 'ECG_011',
    ecgDomain: 'diagnosis',
    title: 'Bradycardia-Induced Torsades de Pointes Complicating Complete AV Block — Why Isoprenaline / Temporary Overdrive Pacing Saves Lives',
    scenarioBody:
      'An 82-year-old woman with newly developed complete third-degree AV block (escape rate 34 bpm, linked ECG_011) develops markedly prolonged raw QT (640 ms) with giant bizarre T-U waves and recurrent episodes of self-terminating polymorphic VT (torsades de pointes) triggered after every slow beat. Serum K+ is 4.0 mmol/L and Mg2+ is 0.85 mmol/L. After giving IV magnesium sulfate 2 g, what is the single most effective emergency intervention to STOP recurrent pause-dependent torsades de pointes in complete AV block?',
    patientDemographics: '82-year-old female with complete AV block (34 bpm), QT 640 ms, and recurrent torsades',
    medicalHistory: 'New complete AV block; no prior congenital LQTS; normal electrolytes.',
    clinicalExamination: 'BP 108/58 mmHg between runs of torsades, HR 34 bpm.',
    investigations: [
      { parameter: 'Raw QT / Escape HR', siValue: 'QT 640 ms at escape HR 34 bpm with recurrent torsades de pointes', flag: 'Critical' },
    ],
    options: [
      'Intravenous amiodarone 300 mg bolus followed by continuous infusion',
      'Intravenous sotalol 1.5 mg/kg to suppress ventricular ectopy',
      'Intravenous metoprolol 5 mg to blunt adrenergic surges',
      'Temporary transvenous overdrive pacing at 90–110 bpm (or IV isoprenaline infusion as an immediate bridge while preparing temporary pacing) — accelerating ventricular rate shortens the QT interval dramatically and abolishes pause-dependent early afterdepolarisations!',
      'Oral digoxin loading',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Profound bradycardia (34 bpm) in complete AV block causes extreme pause-dependent QT prolongation (640 ms), triggering early afterdepolarisations (EADs) and lethal **pause-dependent torsades de pointes**! After IV **magnesium sulfate 2 g** (works even when serum Mg2+ is normal!), the Class I life-saving intervention is **increasing the heart rate to 90–110 bpm** via **temporary overdrive pacing** (or IV **isoprenaline** bridge — note: isoprenaline is indicated in ACQUIRED bradycardia-induced torsades, though contraindicated in congenital LQTS!). Amiodarone, sotalol, and beta-blockers FURTHER slow HR / prolong QT and are CATASTROPHIC here!',
    incorrectOptionExplanations: {
      '0': 'Amiodarone further prolongs QT and slows the escape rate, worsening pause-dependent torsades!',
      '1': 'Sotalol is a potent Class III QT-prolonging drug and beta-blocker — lethal in bradycardia-induced torsades!',
      '2': 'Beta-blockers slow heart rate further and worsen acquired bradycardia-dependent torsades (unlike congenital LQT1/LQT2 where beta-blockers are first-line!).',
      '3': 'Correct: IV magnesium + temporary overdrive pacing at 90–110 bpm (bridged with IV isoprenaline if needed) immediately shortens QT and abolishes pause-dependent torsades!',
      '4': 'Digoxin worsens AV block and ectopy.',
    },
    pathophysiology:
      'Extreme RR cycle lengthening in complete AV block allows excessive recovery of L-type Ca2+ channels during prolonged phase 2/3 repolarisation, generating EADs; pacing at 90–110 bpm shortens action potential duration and homogenises transmural repolarisation.',
    clinicalManagementImplications:
      'Give IV magnesium 2 g (regardless of serum Mg2+), push K+ >4.5 mmol/L, stop all QT-prolonging drugs, and start temporary pacing at 90–110 bpm (or IV isoprenaline bridge) until permanent pacemaker implantation (keeping lower rate limit >=70–80 bpm initially until QT normalises!).',
    examinationPearl:
      'Complete AV Block (HR 34) + Giant QT (640 ms) + Torsades de Pointes = IV Magnesium 2 g + OVERDRIVE PACE at 90–110 bpm (or IV Isoprenaline bridge)! NEVER give amiodarone, sotalol, or beta-blockers for bradycardia-induced acquired torsades!',
    commonExaminationTrap:
      'Treating torsades de pointes during complete AV block with IV amiodarone or beta-blockers as if it were scar VT or congenital LQTS.',
    difficulty: 'Specialist',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2022-va-scd', section: 'Acquired pause-dependent torsades de pointes — IV Mg2+, overdrive pacing, and isoprenaline' },
      { id: 'esc-2021-pacing-crt', section: 'Temporary pacing for bradycardia-induced torsades' },
    ],
    structuredOverrides: {
      qtInterval: 'Extreme bradycardia-induced QT prolongation (640 ms at 34 bpm) driving pause-dependent torsades de pointes.',
      nextManagementStep: 'IV MgSO4 2 g + temporary overdrive pacing at 90–110 bpm (IV isoprenaline bridge) -> permanent pacemaker.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-126',
    caseKey: 'ECG_011',
    ecgDomain: 'measurement',
    title: 'Pacemaker ECG Analysis — Distinguishing Failure to Capture, Failure to Sense (Undersensing), and Oversensing',
    scenarioBody:
      'Three days after receiving a dual-chamber (DDD) permanent pacemaker for complete AV block (linked ECG_011), a 76-year-old man has a telemetry strip showing regular ventricular pacing spikes occurring at 60 bpm (every 1,000 ms) that are **NOT followed by any QRS complex** during a 3.2-second symptomatic pause, even though the spikes land outside the myocardial refractory period in clear diastole. What specific pacemaker malfunction is demonstrated?',
    patientDemographics: '76-year-old male 3 days post-DDD pacemaker implant with symptomatic pauses',
    medicalHistory: 'Complete AV block treated with DDD pacemaker 3 days ago.',
    clinicalExamination: 'Dizziness during pauses, BP 104/60 mmHg.',
    investigations: [
      { parameter: 'Telemetry pacemaker strip', siValue: 'Timely pacing spikes at 1,000 ms intervals NOT followed by QRS complexes', flag: 'Critical' },
    ],
    options: [
      'Ventricular oversensing (inappropriate inhibition — would show ABSENT pacing spikes during a pause!)',
      'Failure to sense (undersensing — would show pacing spikes firing inappropriately TOO EARLY on top of intrinsic QRS/T waves!)',
      'Normal DDD pacemaker behaviour (magnet mode)',
      'Failure to capture (exit block / RV lead dislodgement, micro-perforation, severe hyperkalaemia, or high pacing threshold) — spikes fire on schedule but fail to depolarise the myocardium',
      'Pacemaker-mediated tachycardia (PMT)',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Master the 3-way Pacemaker Malfunction ECG Differential: (1) **Failure to CAPTURE** = Pacing spikes ARE visible on time, yet NO QRS follows them! (Causes: lead dislodgement — #1 cause in first days post-implant! — perforation, fibrosis/exit block, hyperkalaemia, MI, flecainide). (2) **OVERSENSING** = NO pacing spikes appear at all during a bradycardic pause (device falsely senses myopotentials/T-waves/lead fracture noise as heartbeats and inhibits itself!). (3) **UNDERSENSING (Failure to sense)** = Pacing spikes fire TOO EARLY (ignoring intrinsic QRS complexes, risking R-on-T!).',
    incorrectOptionExplanations: {
      '0': 'Oversensing inhibits the generator so pacing spikes are ABSENT during pauses (resolved immediately by placing a magnet over the device to force asynchronous DOO/VOO pacing!).',
      '1': 'Undersensing causes spikes to fire inappropriately on top of intrinsic beats (too many spikes / spikes too early).',
      '2': 'Spikes failing to evoke QRS complexes during a 3.2-second pause is a life-threatening malfunction, never normal.',
      '3': 'Correct: spikes present on schedule with NO following QRS = Failure to Capture (most commonly acute RV lead dislodgement on day 3 -> urgent CXR + device interrogation + lead repositioning!).',
      '4': 'PMT is an endless-loop rapid ventricularly paced tachycardia at upper tracking rate (e.g. 120–130 bpm).',
    },
    pathophysiology:
      'Macro- or micro-dislodgement of a freshly implanted RV lead away from the endocardium raises capture threshold above programmed output voltage, preventing myocardial depolarisation despite normal pulse generator discharge.',
    clinicalManagementImplications:
      'Place transcutaneous pacing backup pads immediately, interrogate device (check impedance/capture threshold — temporarily increase output to maximum if partial capture), obtain urgent PA/lateral chest radiograph + echocardiogram (exclude perforation/tamponade), and arrange prompt lead revision.',
    examinationPearl:
      '3 Pacemaker Malfunctions in 10 Seconds: Spikes ON TIME + NO QRS = Failure to CAPTURE (check CXR for lead dislodgement/K+!). NO Spikes at all during pause = OVERSENSING (magnet fixes it!). Spikes TOO EARLY on intrinsic QRS = UNDERSENSING!',
    commonExaminationTrap:
      'Confusing oversensing (NO spikes during pause) with failure to capture (spikes PRESENT without QRS) — placing a magnet fixes oversensing immediately, whereas a magnet CANNOT fix true lead-dislodgement failure to capture!',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2021-pacing-crt', section: 'Post-implantation pacemaker troubleshooting and lead dislodgement' }],
    structuredOverrides: {
      rhythm: 'Timely pacing stimuli with absent evoked QRS complexes = ventricular failure to capture (suspect early lead dislodgement).',
      nextManagementStep: 'Apply backup transcutaneous pads, interrogate device, check K+/CXR/echo, arrange urgent lead revision.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-127',
    caseKey: 'ECG_011',
    ecgDomain: 'diagnosis',
    title: 'Pacemaker-Mediated Tachycardia (Endless-Loop Tachycardia) — ECG Recognition & Magnet Termination',
    scenarioBody:
      'A 75-year-old man with a dual-chamber (DDD) pacemaker implanted for complete AV block (linked ECG_011) develops sudden-onset regular ventricularly paced wide-complex tachycardia at exactly **130 bpm** (matching his programmed upper tracking rate) immediately triggered by a single premature ventricular contraction (PVC). Every paced QRS is preceded by a ventricular pacing spike without atrial pacing spikes. Placing a standard clinical magnet over the pulse generator IMMEDIATELY breaks the tachycardia into steady DOO pacing at 85 bpm, and removing the magnet restores normal sinus-tracked pacing at 68 bpm. What was the mechanism?',
    patientDemographics: '75-year-old male with DDD pacemaker presenting with regular 130 bpm paced tachycardia',
    medicalHistory: 'DDD pacemaker for AV block (intact VA retrograde conduction); upper tracking rate 130 bpm.',
    clinicalExamination: 'BP 116/72 mmHg, HR 130 bpm regular, palpitations.',
    investigations: [
      { parameter: 'Device rhythm & magnet response', siValue: 'Regular V-paced tachycardia at upper tracking rate (130 bpm) initiated by a PVC; instantly broken by magnet', flag: 'High' },
    ],
    options: [
      'Atrial fibrillation with rapid ventricular response',
      'Lead fracture causing myopotential oversensing',
      'Battery end-of-life depletion',
      'Pacemaker-mediated tachycardia (PMT / endless-loop tachycardia) — a PVC conducts retrogradely up the AV node to the atria, the atrial lead senses the retrograde P wave after PVARP expires, triggers another paced ventricular beat, creating a re-entrant loop broken instantly by magnet application and prevented permanently by lengthening PVARP',
      'Sustained polymorphic ventricular tachycardia',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Pacemaker-mediated tachycardia (PMT / endless-loop tachycardia) occurs in DDD/VDD pacemakers when a PVC (or loss of atrial capture) conducts **retrogradely (VA)** to the atrium, producing a retrograde P wave that falls AFTER the Post-Ventricular Atrial Refractory Period (PVARP) expires. The atrial lead senses this retrograde P wave and fires a ventricularly paced beat, which again conducts retrogradely — locking the pacemaker at its **upper tracking rate (130 bpm)**! Applying a **magnet** switches the pacemaker to asynchronous mode (DOO — disabling atrial sensing), INSTANTLY breaking the loop! Definitive fix: reprogramme a **longer PVARP** (or enable PVARP extension after PVCs)!',
    incorrectOptionExplanations: {
      '0': 'AF tracking would be irregular (or trigger automatic mode switch to DDI/VVI), and removing the magnet would immediately resume AF tracking rather than returning to normal 68 bpm sinus tracking!',
      '1': 'Oversensing causes pacing INHIBITION (bradycardia/pauses), not 130 bpm tachycardia.',
      '2': 'Battery depletion slows magnet rate and reverts to VVI, not 130 bpm PVC-triggered endless loop.',
      '3': 'Correct: PVC-initiated V-paced tachycardia at upper tracking rate broken permanently by magnet = PMT; definitive programming fix is lengthening PVARP!',
      '4': 'Polymorphic VT is irregular and does not have uniform ventricular pacing spikes preceding every beat.',
    },
    pathophysiology:
      'The DDD pacemaker acts as the anterograde limb of a macro-re-entrant loop while intact retrograde VA conduction forms the retrograde limb; asynchronous DOO magnet mode blinds the atrial sensing channel and terminates the circuit instantly.',
    clinicalManagementImplications:
      'Apply a bedside clinical magnet to terminate acute PMT immediately (and confirm diagnosis), then interrogate the pacemaker to extend **PVARP** (beyond the patient’s measured VA conduction time) and activate automatic post-PVC PVARP extension.',
    examinationPearl:
      'DDD Pacemaker + PVC triggers regular V-paced tachycardia at Upper Tracking Rate (120–130 bpm) -> Apply MAGNET (breaks it instantly!) -> Definitive Fix = Lengthen PVARP!',
    commonExaminationTrap:
      'Confusing PMT (terminated cleanly by magnet and stays broken when magnet is removed!) with Sensor-Driven Tachycardia or Atrial Tachycardia Tracking (which resumes immediately when the magnet is lifted!).',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2021-pacing-crt', section: 'Pacemaker-mediated tachycardia recognition and PVARP programming' }],
    structuredOverrides: {
      rhythm: 'Regular V-paced tachycardia at upper tracking rate (130 bpm) broken permanently by magnet = PMT.',
      nextManagementStep: 'Apply magnet to terminate acutely; interrogate and lengthen PVARP / enable post-PVC PVARP extension.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-128',
    caseKey: 'ECG_011',
    ecgDomain: 'diagnosis',
    title: 'Left Bundle Branch Area Pacing (LBBAP) vs Standard RV Apical Pacing — Surface ECG Signatures',
    scenarioBody:
      'A 70-year-old man undergoes physiological **Left Bundle Branch Area Pacing (LBBAP)** rather than standard RV apical pacing for complete AV block (linked ECG_011). Reviewing his post-implant paced 12-lead ECG, which paced QRS morphology specifically confirms successful direct left bundle branch capture rather than standard RV apical myocardial capture?',
    patientDemographics: '70-year-old male post-LBBAP implantation for complete AV block',
    medicalHistory: 'Complete AV block, preserved LVEF 55%, high expected ventricular pacing burden (>95%).',
    clinicalExamination: 'Stable post-implant, HR 70 bpm regular.',
    investigations: [
      { parameter: 'Paced V1 & V6 ECG features', siValue: 'Evaluating V1 r′ morphology, paced QRS width, and V6 R-wave peak time (RWPT)', flag: 'Normal' },
    ],
    options: [
      'Broad LBBB morphology in V1 (deep QS, QRS 176 ms) with superior left axis deviation (−70°) and V6 RWPT 125 ms',
      'Narrow paced QRS (<120–130 ms) with an **RBBB-like pattern (qR or rSr′) in lead V1**, rapid LV lateral activation (**short V6 R-wave peak time [V6 RWPT] <75–80 ms** from pacing stimulus), and physiological frontal axis',
      'Complete absence of pacing spikes with wide chaotic polymorphic QRS complexes',
      'Deep Q waves in V5–V6 with R wave peak time >140 ms in V6',
      'Pure QS pattern across V1–V6 (negative precordial concordance)',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Standard RV apical pacing produces a very wide **LBBB-like** pattern (deep QS in V1, QRS ~160–180 ms, superior axis) because activation spreads slowly from the RV apex to the LV. By contrast, **Left Bundle Branch Area Pacing (LBBAP)** screws the pacing lead deep across the interventricular septum directly into the left bundle branch — capturing the LV Purkinje network first! This yields a **narrow paced QRS (<120–130 ms)**, a characteristic **RBBB-like morphology (qR or rSr′) in lead V1** (because the LV activates slightly BEFORE the RV!), and a **short V6 R-wave peak time (V6 RWPT <75–80 ms)** confirming rapid physiological LV lateral activation (2023 HRS Physiologic Pacing Guidelines)!',
    incorrectOptionExplanations: {
      '0': 'Wide LBBB (QS in V1, 176 ms, −70° axis) is classic standard RV APICAL pacing, NOT LBBAP!',
      '1': 'Correct: LBBAP produces an RBBB-like qR/rSr′ in V1, narrow paced QRS, and short V6 RWPT (<75–80 ms)!',
      '2': 'Absence of spikes with chaotic polymorphic complexes is VF/artefact, not LBBAP.',
      '3': 'V6 RWPT >140 ms indicates delayed non-physiologic myocardial activation.',
      '4': 'Negative precordial concordance V1–V6 is classic for RV apical pacing (or apical VT), not LBBAP.',
    },
    pathophysiology:
      'Deep transseptal placement of the pacing lead helix into the left ventricular subendocardial conduction system engages the left bundle branches immediately, achieving rapid physiological LV depolarisation (short V6 RWPT) with delayed RV activation (qR/rSr′ in V1).',
    clinicalManagementImplications:
      'Confirm short V6 RWPT (<75–80 ms) and V1 qR/rSr′ on the post-implant 12-lead ECG (and note that an RBBB-paced pattern in V1 is EXPECTED in LBBAP — unlike an RV lead where a paced RBBB pattern in V1 would raise alarm for septal perforation or inadvertent LV placement!).',
    examinationPearl:
      'Paced V1 Pattern Rule: Standard RV pacing = LBBB in V1 (if you see RBBB in V1 on a supposed RV lead -> suspect septal perforation / coronary sinus / inadvertent LV placement — EXCEPT in intentional LBBAP or BiV/CRT pacing, where qR/rSr′ in V1 + V6 RWPT <75–80 ms = SUCCESSFUL LBBAP!)',
    commonExaminationTrap:
      'Panicking and diagnosing "RV lead perforation into the LV" when reviewing a normal post-implant LBBAP or biventricular CRT ECG showing an RBBB-like qR wave in V1!',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ACC/AHA',
    guidelineIds: [
      { id: 'hrs-2023-physiologic-pacing', section: 'LBBAP ECG capture criteria (qR/rSr′ in V1 and V6 RWPT <75–80 ms)' },
      { id: 'esc-2021-pacing-crt', section: 'Conduction system pacing overview' },
    ],
    structuredOverrides: {
      qrsMorphology: 'qR/rSr′ in V1 + narrow paced QRS + short V6 RWPT (<75–80 ms) confirms physiological LBBAP capture.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-129',
    caseKey: 'ECG_011',
    ecgDomain: 'diagnosis',
    title: 'Inadvertent LV Lead Malposition vs Coronary Sinus Placement — Unexpected RBBB Pattern After Standard RV Pacemaker',
    scenarioBody:
      'A 79-year-old woman receives a **standard single-chamber RV apical pacemaker** for complete AV block (linked ECG_011) via left subclavian vein access. Her post-procedure 12-lead ECG unexpectedly demonstrates a **WIDE RBBB morphology (tall monophasic R wave in V1–V2, deep S in V6)** during ventricular pacing, and a lateral chest radiograph shows the lead tip curving **POSTERIORLY** toward the spine rather than anteriorly toward the sternum. What serious complication MUST be suspected immediately?',
    patientDemographics: '79-year-old female immediately post-standard RV pacemaker with RBBB paced QRS',
    medicalHistory: 'Standard RV apical lead attempted; no CRT or LBBAP performed.',
    clinicalExamination: 'BP 126/74 mmHg, HR 70 bpm paced, comfortable.',
    investigations: [
      { parameter: 'Post-implant 12-lead ECG & Lateral CXR', siValue: 'Wide RBBB paced pattern (tall R in V1) + posterior-pointing lead on lateral CXR', flag: 'Critical' },
    ],
    options: [
      'Normal RV apical lead position — standard RV apical leads always point posteriorly and cause RBBB in V1',
      'Inadvertent malposition of the pacing lead in the **LEFT VENTRICLE** (via inadvertent subclavian artery puncture across the aortic valve, or across a PFO/ASD, or interventricular septal perforation) OR placement in the **coronary sinus/middle cardiac vein** — perform urgent echocardiography and CT immediately (systemic LV lead carries high thromboembolic stroke risk!)',
      'Normal physiological LBBAP capture achieved accidentally',
      'Benign right atrial appendage placement',
      'Pacemaker battery depletion',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'A standard RV apical pacing lead sits ANTERIORLY (pointing toward the sternum on a lateral CXR) and ALWAYS generates an **LBBB-like** paced pattern (negative QS/rS in V1)! When a standard RV lead shows a **WIDE RBBB paced pattern (positive R in V1)** AND points **POSTERIORLY** on the lateral CXR, it is either: (1) Malpositioned inside the **LEFT VENTRICLE** (via PFO/ASD, inadvertent arterial puncture across aortic valve, or septal perforation — carrying huge systemic **stroke/embolism** risk!), or (2) Inside the **coronary sinus**! Urgent echocardiography (and CT if needed) is mandatory immediately!',
    incorrectOptionExplanations: {
      '0': 'Standard RV leads point ANTERIORLY on lateral CXR and produce LBBB (negative V1) morphology.',
      '1': 'Correct: unexpected wide RBBB paced QRS + posterior lead tip on lateral CXR = inadvertent LV malposition (or CS placement) -> urgent echo/CT to prevent systemic embolism/perforation!',
      '2': 'LBBAP requires dedicated deep transseptal screwing and yields a narrow QRS (<130 ms) with short V6 RWPT, not a wide malpositioned posterior lead.',
      '3': 'Right atrial appendage leads pace the atrium (P waves), not wide ventricular QRS complexes.',
      '4': 'Battery depletion does not shift a lead tip posteriorly or change paced QRS from LBBB to RBBB.',
    },
    pathophysiology:
      'Pacing from the left ventricular endocardium (or epicardial posterior CS branch) activates the LV first and spreads anteriorly/rightward toward lead V1 (producing a tall positive R wave / RBBB pattern in V1).',
    clinicalManagementImplications:
      'Perform urgent transthoracic/transoesophageal echocardiography and chest CT to determine exact lead course; if fresh (<3–6 months) in the LV, extract/reposition promptly (or maintain lifelong warfarin INR 2.5–3.5 if chronic/high extraction risk).',
    examinationPearl:
      'Standard RV Pacemaker Post-Implant Check: Should show LBBB in V1 + ANTERIOR lead on lateral CXR! Unexpected RBBB in V1 + POSTERIOR lead on lateral CXR = Suspect inadvertent LV malposition (PFO/arterial/perforation -> STROKE risk!) or Coronary Sinus -> Urgent Echo!',
    commonExaminationTrap:
      'Checking only the PA chest radiograph (where LV and RV tips can overlap!) and skipping the LATERAL CXR and 12-lead paced ECG after pacemaker implantation.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2021-pacing-crt', section: 'Complications of pacemaker implantation and lead malposition' }],
    structuredOverrides: {
      qrsMorphology: 'Unexpected wide RBBB paced QRS (tall R in V1) + posterior lead on lateral CXR = suspect inadvertent LV/CS malposition.',
      nextManagementStep: 'Urgent echocardiography (and CT) to confirm anatomical lead position and prevent thromboembolic stroke.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-130',
    caseKey: 'ECG_011',
    ecgDomain: 'management',
    title: 'MRI Safety in Patients with Permanent Pacemakers & ICDs — 2021 ESC & 2017 HRS Consensus',
    scenarioBody:
      'A 68-year-old man who received a modern **MRI-conditional** dual-chamber pacemaker 18 months ago for complete AV block (linked ECG_011; he is 100% pacemaker-dependent with no underlying escape rhythm) now requires an urgent brain MRI (1.5 Tesla) for suspected acute spinal cord compression. According to the 2021 ESC Pacing Guidelines and 2017 HRS CIED-MRI Consensus, how should his device be managed during the MRI scan?',
    patientDemographics: '68-year-old pacemaker-dependent male with MRI-conditional DDD pacemaker needing 1.5T MRI',
    medicalHistory: 'Complete AV block (100% V-paced, no intrinsic escape), intact MRI-conditional DDD system implanted 18 months ago.',
    clinicalExamination: 'Stable paced rhythm 70 bpm.',
    investigations: [
      { parameter: 'Device & lead status', siValue: 'Intact MRI-conditional generator + leads (no abandoned/fractured leads); pacemaker-dependent', flag: 'Normal' },
    ],
    options: [
      'MRI is absolutely contraindicated forever in all pacemaker-dependent patients even with MRI-conditional systems',
      'Proceed directly into the MRI scanner without device interrogation or reprogramming',
      'Interrogate device immediately pre-MRI, programme into **MRI-conditional ASYNCHRONOUS mode (DOO or VOO)** (specifically because he is pacemaker-dependent, preventing electromagnetic oversensing inhibition!), monitor continuously with ECG + pulse oximetry during the 1.5T scan, and restore normal DDD programming immediately post-MRI',
      'Turn pacing OFF (ODO mode) throughout the MRI scan in a pacemaker-dependent patient',
      'Replace the MRI-conditional generator surgically before performing any 1.5T MRI',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Both MRI-conditional (Class I) and even most intact non-MRI-conditional CIEDs (Class IIa under strict protocol, excluding epicardial/abandoned/fractured leads) can safely undergo 1.5T MRI under a structured cardiology-radiology protocol! The **crucial board programming distinction**: (1) If the patient is **PACEMAKER-DEPENDENT** (no intrinsic escape -> this patient!) -> programme **ASYNCHRONOUS mode (DOO or VOO)** so MRI electromagnetic interference cannot cause oversensing inhibition and fatal asystole! (2) If the patient is **NOT pacemaker-dependent** -> programme **ODO/OVO (pacing OFF)** or inhibited mode so asynchronous pacing cannot cause R-on-T!',
    incorrectOptionExplanations: {
      '0': 'MRI-conditional systems are specifically engineered and Class I approved for MRI even in pacemaker-dependent patients.',
      '1': 'Entering MRI without reprogramming risks dangerous EMI oversensing inhibition (asystole) or inappropriate ICD shocks.',
      '2': 'Correct: pre-MRI interrogation -> asynchronous DOO/VOO mode (mandatory in pacemaker-dependent patients!) -> continuous ECG/SpO2 monitoring -> immediate post-MRI restoration.',
      '3': 'Turning pacing OFF (ODO) in a 100% pacemaker-dependent patient with complete AV block causes IMMEDIATE ASYSTOLIC CARDIAC ARREST!',
      '4': 'No surgical intervention is needed for an intact MRI-conditional CIED.',
    },
    pathophysiology:
      'MRI radiofrequency and gradient magnetic fields can induce electrical noise sensed by pacemaker leads as intrinsic cardiac activity, inhibiting demand pacing unless switched to asynchronous DOO/VOO mode.',
    clinicalManagementImplications:
      'Follow the 3-step CIED-MRI protocol: (1) Verify intact system (no abandoned/epicardial/fractured leads), (2) Programme asynchronous DOO/VOO if dependent (or ODO if non-dependent; disable tachy-therapies in ICDs!), (3) Continuous ECG + SpO2 monitoring + immediate post-scan reprogramming.',
    examinationPearl:
      'CIED-MRI Programming Board Rule: Pacemaker-DEPENDENT -> Asynchronous **DOO/VOO** (prevents asystole from EMI oversensing)! NOT dependent -> **ODO/inhibited**! ICD -> **Disable VT/VF therapies** during scan!',
    commonExaminationTrap:
      'Selecting ODO (pacing off) for a pacemaker-dependent patient or forgetting to re-enable ICD tachy-therapies immediately after the MRI finishes.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'MRI scanning in patients with MRI-conditional and non-conditional CIEDs' },
      { id: 'hrs-2017-cied-mri-consensus', section: 'Asynchronous programming (DOO/VOO) in pacemaker-dependent patients' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Programme MRI-conditional asynchronous DOO/VOO mode (pacemaker-dependent), monitor continuously, restore DDD immediately post-MRI.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-131',
    caseKey: 'ECG_011',
    ecgDomain: 'diagnosis',
    title: 'Paroxysmal Phase-4 (Bradycardia-Dependent) AV Block vs Vagal AV Block — Distinguishing High-Risk Infranodal Syncope',
    scenarioBody:
      'A 71-year-old man with recurrent sudden unheralded syncope without prodrome has an implantable loop recorder (ILR) trace capturing an abrupt 6-second episode of ventricular asystole with marching P waves (paroxysmal complete AV block; compare linked ECG_011). Just BEFORE the block begins, a single PVC produces a pause — immediately AFTER that pause, all subsequent P waves (at a steady regular PP interval of 820 ms!) abruptly fail to conduct until a delayed escape beat finally resets conduction. What specific type of paroxysmal AV block is this, and how does its mechanism differ from benign vagal AV block?',
    patientDemographics: '71-year-old male with unheralded syncope and ILR-documented paroxysmal AV block',
    medicalHistory: 'Two abrupt injurious syncopes without nausea/diaphoresis; baseline RBBB on ECG.',
    clinicalExamination: 'Normal baseline cardiovascular exam.',
    investigations: [
      { parameter: 'ILR syncope capture', siValue: 'PVC-induced pause -> abrupt complete AV block with CONSTANT steady PP intervals (no sinus slowing!)', flag: 'Critical' },
    ],
    options: [
      'Benign reflex vasovagal AV block — always preceded by progressive sinus slowing (PP lengthening) and progressive PR lengthening before block',
      'Intrinsic paroxysmal **Phase-4 (pause-dependent) infranodal AV block** — triggered by a pause (PVC/PAC) causing spontaneous phase-4 diastolic depolarisation and sodium-channel inactivation in diseased His-Purkinje fibres, characterised by **CONSTANT/ACCELERATING PP intervals** (NO sinus slowing!) and carrying very high risk of sudden asystolic death -> Class I urgent permanent pacemaker',
      'Benign sleep apnoea nocturnal Wenckebach block requiring CPAP alone',
      'Artifactual telemetry lead detachment',
      'Normal post-extrasystolic compensatory pause',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Distinguishing **intrinsic paroxysmal infranodal AV block** from **benign reflex/vagal AV block** on Holter/ILR is a premier fellowship ECG pearl: (1) **Reflex/Vagal AV block** ALWAYS shows **concomitant SINUS SLOWING (progressive PP lengthening!)** and PR lengthening BEFORE and DURING the block (because vagal surge slows BOTH the SA node AND the AV node!). (2) **Intrinsic Paroxysmal Phase-4 Infranodal Block** is classically triggered by a pause (after a PVC/PAC), exhibits **UNCHANGED or ACCELERATING PP intervals** (sympathetic surge from hypotension speeds up the P waves!), and abruptly halts His-Purkinje conduction — requiring **URGENT Class I permanent pacemaker implantation**!',
    incorrectOptionExplanations: {
      '0': 'Reflex vagal AV block ALWAYS slows the sinus P–P interval before/during block; here PP intervals remained rock-steady (820 ms)!',
      '1': 'Correct: pause-triggered abrupt complete AV block with steady/accelerating PP intervals = intrinsic Phase-4 infranodal AV block -> Class I urgent pacemaker!',
      '2': 'Nocturnal vagal Wenckebach slows the sinus rate and occurs during sleep apnoea, not unheralded daytime injurious syncope with steady PP intervals.',
      '3': 'Marching visible P waves with post-pause ventricular asystole proves true electrical block, not lead detachment.',
      '4': 'A 6-second asystolic syncopal episode with multiple non-conducted P waves is complete paroxysmal AV block, never a benign compensatory pause.',
    },
    pathophysiology:
      'During a post-ectopic pause, diseased His-Purkinje cells undergo spontaneous phase-4 diastolic depolarisation toward less negative membrane potentials, inactivating voltage-gated Na+ channels so subsequent timely sinus impulses block completely until an escape beat repolarises the membrane.',
    clinicalManagementImplications:
      'Inspect the **PP interval trend** on EVERY paroxysmal AV block strip: PP lengthening = vagal; PP steady or shortening = intrinsic infranodal Phase-4 block -> implant permanent pacemaker urgently (Class I)!',
    examinationPearl:
      'Paroxysmal AV Block on Holter/ILR — Check the PP Intervals! PP gets LONGER (sinus slows too) = Reflex/Vagal AV block! PP stays CONSTANT or FASTER (triggered by PVC/pause!) = Intrinsic Phase-4 Infranodal Block -> URGENT PACEMAKER!',
    commonExaminationTrap:
      'Misdiagnosing intrinsic pause-dependent paroxysmal AV block as "vasovagal syncope" and failing to implant a life-saving pacemaker.',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2018-syncope', section: 'Intrinsic paroxysmal vs vagal AV block on ILR' },
      { id: 'esc-2021-pacing-crt', section: 'Phase-4 paroxysmal AV block pacing indication' },
    ],
    structuredOverrides: {
      rhythm: 'PVC-pause-triggered abrupt complete AV block with constant PP intervals = intrinsic Phase-4 infranodal block.',
      nextManagementStep: 'Urgent Class I permanent dual-chamber pacemaker implantation.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-132',
    caseKey: 'ECG_011',
    ecgDomain: 'management',
    title: 'Leadless Pacemaker vs Transvenous Pacemaker Selection — High Infection Risk & Vascular Access Constraints',
    scenarioBody:
      'A 78-year-old man on chronic haemodialysis via a left brachiocephalic AV fistula with prior recurrent bacteraemia and bilateral subclavian vein stenosis develops permanent atrial fibrillation with symptomatic complete AV block (compare linked ECG_011: slow ventricular escape at 36 bpm) and preserved LVEF (58%). According to the 2021 ESC Pacing Guidelines, what is the preferred pacing system?',
    patientDemographics: '78-year-old haemodialysis male with permanent AF, complete AV block, and preserved LVEF',
    medicalHistory: 'ESKD on haemodialysis, prior MRSA line bacteraemia, bilateral upper-extremity venous stenosis, permanent AF, LVEF 58%.',
    clinicalExamination: 'BP 132/68 mmHg, HR 36 bpm regular, left arm AV fistula thrill intact.',
    investigations: [
      { parameter: 'LVEF & Rhythm', siValue: 'LVEF 58% / Permanent AF with complete AV block (HR 36 bpm)', flag: 'Critical' },
    ],
    options: [
      'Transvenous dual-chamber (DDD) pacemaker via the ipsilateral AV fistula subclavian vein',
      'Transvenous CRT-D system via bilateral subclavian veins',
      'Catheter-implanted **leadless pacemaker** (via femoral vein directly into the RV septum; Class IIa in ESC 2021 for patients with no upper-extremity venous access or particularly high risk of pocket/lead infection such as haemodialysis and prior bacteraemia, ideally suited to permanent AF with preserved LVEF!)',
      'Oral theophylline lifelong without pacing',
      'Subcutaneous ICD (S-ICD) to provide chronic bradycardia pacing',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Transvenous pacing leads in haemodialysis patients cause high rates of central venous occlusion (endangering AV fistulae) and devastating endocarditis/pocket infection. In a patient with **permanent AF** (so no atrial pacing is needed!), **preserved LVEF (58%)**, central venous stenosis, and haemodialysis/bacteraemia risk, a femoral **leadless pacemaker** carries a **Class IIa** recommendation in the 2021 ESC Pacing Guidelines (eliminating the subcutaneous pocket and transvenous subclavian leads completely!). Note that S-ICDs provide ZERO chronic bradycardia pacing!',
    incorrectOptionExplanations: {
      '0': 'Placing transvenous leads ipsilateral to a dialysis AV fistula risks fistula thrombosis and bloodstream infection; moreover atrial leads are useless in permanent AF.',
      '1': 'LVEF is preserved (58%) and bilateral subclavian stenosis makes transvenous CRT-D hazardous and unindicated.',
      '2': 'Correct: femoral leadless pacemaker (Class IIa ESC 2021) avoids upper-extremity venous access/fistula compromise and drastically cuts infection risk in haemodialysis patients with permanent AF.',
      '3': 'Oral theophylline is never a substitute for pacing in irreversible complete AV block at 36 bpm.',
      '4': 'Subcutaneous ICDs (S-ICD) have NO chronic bradycardia pacing (and no ATP) capability — strictly contraindicated when bradycardia pacing is required!',
    },
    pathophysiology:
      'Eliminating intravascular transvenous leads and subcutaneous generator pockets reduces device infection rates by >70% and preserves upper-limb central veins essential for haemodialysis access.',
    clinicalManagementImplications:
      'Choose a leadless pacemaker (Class IIa ESC 2021) when upper-extremity venous access is obstructed or infection risk is very high (haemodialysis, prior CIED endocarditis), especially in permanent AF with preserved LVEF.',
    examinationPearl:
      'Leadless Pacemaker Sweet Spot (ESC 2021 Class IIa): Permanent AF + Preserved LVEF + Haemodialysis / Prior CIED Infection / Obstructed Upper-Limb Veins! Remember: S-ICD gives ZERO chronic bradycardia pacing!',
    commonExaminationTrap:
      'Choosing a subcutaneous ICD (S-ICD) for a patient who needs bradycardia pacing, or inserting a transvenous lead on the same side as a haemodialysis AV fistula.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2021-pacing-crt', section: 'Leadless pacemaker indications (Class IIa in high infection risk / no venous access)' }],
    structuredOverrides: {
      nextManagementStep: 'Implant femoral leadless pacemaker (Class IIa ESC 2021 — ideal for haemodialysis, venous stenosis, and permanent AF with preserved LVEF).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-133',
    caseKey: 'ECG_012',
    ecgDomain: 'diagnosis',
    title: 'Strauss "Strict" Complete LBBB Criteria — Why Mid-QRS Notching/Slurring Matters for CRT Super-Response',
    scenarioBody:
      'A 64-year-old woman with non-ischaemic dilated cardiomyopathy (LVEF 28%, NYHA III) is being evaluated for cardiac resynchronisation therapy (CRT) with a resting 12-lead ECG showing complete left bundle branch block (linked ECG_012). According to the **Strauss strict LBBB criteria** (used to predict true electrical dyssynchrony and super-response to CRT), which exact sex-specific QRS duration cutoff and morphological hallmark define TRUE complete LBBB as opposed to non-specific intraventricular conduction delay (IVCD)?',
    patientDemographics: '64-year-old female with non-ischaemic HFrEF (LVEF 28%) evaluated for CRT',
    medicalHistory: 'Non-ischaemic DCM, NYHA III on 4-pillar GDMT, LVEF 28%, sinus rhythm.',
    clinicalExamination: 'BP 112/70 mmHg, HR 68 bpm regular, S3 gallop.',
    investigations: [
      { parameter: 'ECG LBBB morphology', siValue: 'Evaluating Strauss strict LBBB criteria for CRT selection', flag: 'High' },
    ],
    options: [
      'QRS >=110 ms in both sexes with sharp narrow R waves and prominent Q waves in V5–V6',
      'QRS >=130 ms in WOMEN and >=140 ms in MEN, QS or rS in V1–V2, AND **mid-QRS notching or slurring in >=2 contiguous leads of V1, V2, V5, V6, I, and aVL** (reflecting delayed transseptal and LV free-wall breakthrough)',
      'QRS >=120 ms with a triphasic rSR′ pattern in V1 and slurred S wave in V6',
      'QRS >=150 ms strictly with negative concordance in V5–V6',
      'QRS width has no effect on CRT response as long as LVEF is <35%',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Up to 30% of ECGs labelled "LBBB" by older >=120 ms criteria actually represent LVH or myocardial scar (non-specific IVCD) that respond poorly to CRT! The **Strauss strict LBBB criteria** accurately isolate true complete left bundle block: (1) **QRS >=130 ms in women, >=140 ms in men**, (2) **QS or rS in V1 and V2**, AND (3) **Mid-QRS notching or slurring in >=2 of leads V1, V2, V5, V6, I, aVL** (representing delayed transseptal wavefront arrival at the LV endocardium followed by delayed epicardial lateral wall breakthrough) — predicting maximal CRT super-response!',
    incorrectOptionExplanations: {
      '0': 'Prominent Q waves in V5–V6 are ABSENT in pure LBBB (normal septal Q waves vanish in LBBB because septal activation reverses from right-to-left!).',
      '1': 'Correct: Strauss strict LBBB = >=130 ms (women) / >=140 ms (men) + QS/rS in V1–V2 + mid-QRS notching/slurring in >=2 of V1, V2, V5, V6, I, aVL!',
      '2': 'Triphasic rSR′ in V1 + slurred S in V6 is RBBB, not LBBB.',
      '3': 'LBBB shows tall broad monophasic notched R waves in V5–V6, not negative concordance.',
      '4': 'QRS duration and morphology are the #1 predictors of CRT benefit: QRS <130 ms is Class III (HARM — EchoCRT trial increased mortality!), whereas LBBB >=150 ms is the strongest Class I indication!',
    },
    pathophysiology:
      'In true LBBB, right-to-left transseptal propagation takes ~40–50 ms (first mid-QRS notch when breaking into LV endocardium) followed by ~50–60 ms slow LV lateral wall spread (second notch at lateral epicardium), creating massive resynchronisable dyssynchrony.',
    clinicalManagementImplications:
      'With sinus rhythm, LVEF <=35%, NYHA II–IV on optimal GDMT, and true LBBB (especially >=150 ms -> Class I; 130–149 ms -> Class IIa in ESC 2021!), CRT-P/CRT-D strongly reduces mortality and HF hospitalisations!',
    examinationPearl:
      'Strauss Strict LBBB Criteria: >=130 ms Women / >=140 ms Men + QS/rS in V1–V2 + Mid-QRS notching/slurring in >=2 of (V1, V2, V5, V6, I, aVL)! Remember: EchoCRT proved CRT in QRS <130 ms is Class III HARM!',
    commonExaminationTrap:
      'Referring an HFrEF patient with a narrow QRS (<130 ms) for CRT based on echocardiographic dyssynchrony alone (Class III Harm per EchoCRT!).',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'CRT selection — LBBB >=150 ms (Class I), 130–149 ms (Class IIa), <130 ms (Class III)' },
      { id: 'esc-2023-hf-update', section: 'Device therapy (CRT) in HFrEF' },
    ],
    structuredOverrides: {
      qrsMorphology: 'Strauss strict LBBB (>=130 ms F / >=140 ms M + V1–V2 QS/rS + mid-QRS notching in >=2 lateral/septal leads).',
      nextManagementStep: 'Class I CRT implantation (LVEF 28%, NYHA III, sinus rhythm, strict LBBB >=150 ms).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-134',
    caseKey: 'ECG_012',
    ecgDomain: 'diagnosis',
    title: 'Acute Coronary Occlusion in Complete LBBB — Smith-Modified Sgarbossa Criteria vs Original Sgarbossa',
    scenarioBody:
      'A 68-year-old man with known chronic complete LBBB (linked ECG_012) presents with 45 minutes of crushing central chest pain and diaphoresis. His ECG shows complete LBBB with: Lead V2 has an S wave of **20 mm** depth and **6.0 mm** of discordant ST-segment elevation (ST/S ratio = −0.30); Lead V5 has a positive R wave with 0.5 mm discordant ST depression; Lead V1 has no concordant depression. Applying the **Smith-Modified Sgarbossa Criteria**, does this ECG meet emergency reperfusion (OMI/STEMI-equivalent) criteria?',
    patientDemographics: '68-year-old male with chronic LBBB and 45 min of crushing ischaemic chest pain',
    medicalHistory: 'Known chronic LBBB for 4 years, hypertension, hyperlipidaemia, smoker.',
    clinicalExamination: 'BP 134/82 mmHg, HR 96 bpm, diaphoretic, severe ongoing chest pain.',
    investigations: [
      { parameter: 'Lead V2 discordant STE & S-wave depth', siValue: 'STE +6.0 mm / S depth −20 mm -> ST/S ratio = −0.30 (<= −0.25)', flag: 'Critical' },
    ],
    options: [
      'No — because his LBBB is chronic (not new), acute coronary occlusion is excluded on ECG',
      'No — because discordant ST elevation in V2 is ALWAYS benign in LBBB regardless of ST/S proportion',
      'Yes — **Smith-Modified Sgarbossa Criterion 3** replaces the rigid >=5 mm rule with a proportional **ST/S ratio <= −0.25** (excessively discordant ST elevation >=25% of the preceding S-wave depth in >=1 lead with >=1 mm STE; here 6/20 = 30%!) — vastly improving sensitivity (~80% vs ~50%) while preserving >90% specificity for acute coronary occlusion -> activate primary PCI immediately!',
      'Wait 6 hours for serial troponin before considering angiography because ECG cannot diagnose MI in LBBB',
      'Administer beta-blockers and discharge if pain improves mildly',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In LBBB, normal "appropriate discordance" means ST deviation opposes the main QRS vector in proportion to QRS size (usually <20% of the S wave). **Sgarbossa & Smith-Modified Sgarbossa** identify acute occlusion MI (OMI) in LBBB (AND right ventricular paced rhythms!): (1) **Concordant ST elevation >=1 mm** in >=1 lead with positive QRS (5 pts), (2) **Concordant ST depression >=1 mm** in V1, V2, or V3 (3 pts), (3) **Smith-Modified Excessively Discordant ST elevation: ST/S ratio <= −0.25** (i.e. discordant STE >=25% of preceding S-wave depth, replacing original arbitrary >=5 mm which missed small-S leads and over-called huge-S LVH leads!). Here 6 mm / 20 mm = **30% (>=25%) -> POSITIVE -> Immediate primary PCI**!',
    incorrectOptionExplanations: {
      '0': 'New/presumed-new LBBB alone is NO LONGER an automatic STEMI trigger (only ~10% have acute occlusion!), whereas CHRONIC LBBB with positive Sgarbossa/Smith-modified criteria IS an immediate OMI emergency!',
      '1': 'Discordant STE exceeding 25% of the S-wave depth (ST/S <= −0.25) is EXCESSIVELY discordant and >90% specific for acute LAD occlusion.',
      '2': 'Correct: Smith-Modified Criterion 3 (ST/S <= −0.25; here 6/20 = −0.30) confirms acute coronary occlusion in LBBB -> activate emergency primary PCI!',
      '3': 'Waiting 6 hours in acute coronary occlusion causes massive irreversible anterior myocardial necrosis.',
      '4': 'Discharging an acute LAD occlusion is fatal.',
    },
    pathophysiology:
      'Acute transmural myocardial injury superimposes a systolic epicardial injury current atop LBBB secondary repolarisation, either flipping ST segments concordantly with the QRS or pushing discordant ST elevation disproportionately beyond 25% of S-wave amplitude.',
    clinicalManagementImplications:
      'Apply Smith-Modified Sgarbossa Criteria to EVERY patient with LBBB (whether new OR chronic!) or RV-paced rhythm presenting with suspected ACS; positive criteria = immediate primary PCI pathway (2023 ESC ACS Guidelines).',
    examinationPearl:
      'Smith-Modified Sgarbossa Criteria (for LBBB & RV Pacing): (1) Concordant STE >=1 mm in ANY lead, (2) Concordant STD >=1 mm in V1–V3, (3) Excessively Discordant STE with **ST/S ratio <= −0.25** (>=25% of S depth)! Any ONE positive = Emergency Primary PCI!',
    commonExaminationTrap:
      'Either ignoring acute chest pain because "the LBBB is old" OR blindly calling cath-lab STEMI for an asymptomatic/non-ischaemic patient solely because of "new LBBB" without applying Sgarbossa/clinical criteria.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Diagnosis of acute coronary occlusion in LBBB (Sgarbossa / Smith-modified criteria)' },
      { id: 'acc-aha-2025-acs', section: 'STEMI-equivalents and LBBB management' },
    ],
    structuredOverrides: {
      stSegmentAbnormalities: 'V2 discordant STE 6 mm / S depth 20 mm (ST/S = −0.30 <= −0.25) = Positive Smith-Modified Sgarbossa!',
      nextManagementStep: 'Activate emergency primary PCI pathway immediately.',
    },
    categoryOverride: 'Acute coronary syndromes',
    subcategoryOverride: 'Smith-Modified Sgarbossa Criteria in LBBB & Paced Rhythms',
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-135',
    caseKey: 'ECG_012',
    ecgDomain: 'management',
    title: 'CRT-P vs CRT-D & ESC 2021 QRS Duration Cutoffs — LBBB vs Non-LBBB Recommendations',
    scenarioBody:
      'A 66-year-old man with ischaemic cardiomyopathy (LVEF 30%, NYHA III on 4-pillar GDMT, sinus rhythm) has a resting 12-lead ECG showing **NON-LBBB** (complete RBBB with QRS duration **156 ms**; compare linked complete LBBB ECG_012). How does the **2021 ESC Pacing & CRT Guidelines** class of recommendation for CRT differ between **LBBB >=150 ms**, **Non-LBBB >=150 ms**, and **Non-LBBB 130–149 ms**?',
    patientDemographics: '66-year-old male with HFrEF (LVEF 30%, NYHA III) and non-LBBB QRS 156 ms',
    medicalHistory: 'Ischaemic cardiomyopathy (LVEF 30%), NYHA III on optimal GDMT, sinus rhythm, RBBB 156 ms.',
    clinicalExamination: 'BP 112/70 mmHg, HR 66 bpm regular, euvolaemic.',
    investigations: [
      { parameter: 'ECG rhythm, morphology & width', siValue: 'Sinus rhythm, RBBB (Non-LBBB), QRS 156 ms', flag: 'High' },
    ],
    options: [
      'LBBB >=150 ms = Class I; LBBB 130–149 ms = Class IIa; Non-LBBB >=150 ms = Class IIa; Non-LBBB 130–149 ms = Class IIb; ANY QRS <130 ms (without AV block pacing need) = Class III (Harm)',
      'Both LBBB and Non-LBBB with QRS >=120 ms receive identical Class I recommendations in ESC 2021',
      'Non-LBBB >=150 ms is strictly Class III contraindicated for CRT',
      'QRS 110–129 ms with echocardiographic dyssynchrony is Class I for CRT',
      'CRT is only indicated in atrial fibrillation and never in sinus rhythm',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Memorise the exact **2021 ESC Pacing & CRT Guideline** matrix for symptomatic HFrEF (LVEF <=35%, sinus rhythm, optimal GDMT): (1) **LBBB >=150 ms** -> **Class I (Level A)**; (2) **LBBB 130–149 ms** -> **Class IIa** (downgraded from Class I in 2013!); (3) **Non-LBBB >=150 ms** -> **Class IIa**; (4) **Non-LBBB 130–149 ms** -> **Class IIb**; (5) **QRS <130 ms** (without pacing indication) -> **Class III (Harm — EchoCRT)**! Because this patient has ischaemic cardiomyopathy (LVEF 30%) and Non-LBBB 156 ms, **CRT-D** is **Class IIa** (while ICD itself is Class I)!',
    incorrectOptionExplanations: {
      '0': 'Correct: exact ESC 2021 CRT hierarchy: LBBB >=150 (I), LBBB 130–149 (IIa), Non-LBBB >=150 (IIa), Non-LBBB 130–149 (IIb), <130 ms (III Harm)!',
      '1': 'ESC 2021 sharply stratifies by BOTH morphology (LBBB vs Non-LBBB) and width (>=150 vs 130–149 ms), and dropped the old 120 ms cutoff up to 130 ms.',
      '2': 'Non-LBBB >=150 ms is Class IIa (not Class III) in ESC 2021.',
      '3': 'QRS <130 ms is Class III (Harm) for CRT in HFrEF regardless of echocardiographic dyssynchrony (EchoCRT trial).',
      '4': 'Sinus rhythm has the strongest CRT evidence (AF is Class IIa if LVEF <=35% + QRS >=130 ms + strategy ensuring near-100% BiV capture).',
    },
    pathophysiology:
      'True LBBB >=150 ms creates maximal LV lateral activation delay amenable to biventricular resynchronisation, whereas RBBB (Non-LBBB) predominantly delays the RV unless QRS is markedly prolonged (>=150 ms with concealed LV conduction delay).',
    clinicalManagementImplications:
      'Apply the exact 2021 ESC QRS/morphology CRT matrix and remember CRT-D is strongly favoured over CRT-P in ischaemic cardiomyopathy (higher scar-VT risk), whereas CRT-P may be considered in older non-ischaemic patients with comorbidities (DANISH).',
    examinationPearl:
      'ESC 2021 CRT Matrix (LVEF <=35%, Sinus Rhythm): LBBB >=150 = **I** | LBBB 130–149 = **IIa** | Non-LBBB >=150 = **IIa** | Non-LBBB 130–149 = **IIb** | QRS <130 = **III (HARM)**!',
    commonExaminationTrap:
      'Using the outdated 2013 ESC cutoff of "LBBB 120–149 ms = Class I" instead of the updated 2021 ESC cutoff ("LBBB 130–149 ms = Class IIa; <130 ms = Class III")!',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'CRT recommendation classes by LBBB vs non-LBBB and QRS duration (>=150 vs 130–149 ms)' },
      { id: 'esc-2023-hf-update', section: 'CRT-D vs CRT-P in ischaemic vs non-ischaemic HFrEF' },
    ],
    trialReferenceIds: ['trial-danish'],
    structuredOverrides: {
      nextManagementStep: 'Class IIa CRT-D (Non-LBBB 156 ms + ischaemic HFrEF LVEF 30% with Class I ICD indication).',
    },
  }),
];
