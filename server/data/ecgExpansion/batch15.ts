import { buildExpansionEcgQuestion } from './ecgExpansionHelpers.ts';
import type { CardiologyEcgQuestionRecord } from '../../../src/types/ecg.ts';

/**
 * Phase 7B ECG Masterclass Expansion — Batch 15 (15 questions: ECG-EXP-211 to ECG-EXP-225)
 * Cases covered: ECG_018 (6 questions -> 12/12) & ECG_019 (9 questions)
 * Difficulty balance: 2 Foundation, 7 Advanced, 6 Specialist
 */
export const ECG_EXPANSION_BATCH_15: CardiologyEcgQuestionRecord[] = [
  buildExpansionEcgQuestion({
    id: 'ECG-EXP-211',
    caseKey: 'ECG_018',
    ecgDomain: 'diagnosis',
    title: 'Takotsubo (Stress) Cardiomyopathy — ECG Evolution (Giant Deep Symmetric TWI + Marked QTc Prolongation) & InterTAK Criteria',
    scenarioBody:
      'A 68-year-old postmenopausal woman presents 24 hours after learning of her husband’s sudden death with acute substernal chest pain and dyspnoea. Her admission ECG showed mild non-specific ST-T changes (compare linked ECG_018) with modest hs-cTnT elevation (110 ng/L) yet **markedly elevated NT-proBNP (6,800 ng/L)**. Coronary angiography shows **normal coronary arteries**, ventriculography shows **apical ballooning with basal hypercontractility (LVEF 34%)**, and by Day 2–3 her ECG evolves into **striking deep, symmetric, diffuse T-wave inversions across V2–V6, I, II, aVF with severe QTc prolongation (560 ms)**! What is the #1 acute lethal arrhythmic complication you must vigilantly monitor on telemetry during Days 2–5?',
    patientDemographics: '68-year-old female with Takotsubo apical ballooning developing diffuse deep TWI and QTc 560 ms on Day 2',
    medicalHistory: 'Acute emotional stress (bereavement), normal coronaries, apical ballooning (LVEF 34%), NT-proBNP 6,800 ng/L.',
    clinicalExamination: 'BP 108/68 mmHg, HR 72 bpm, mild bibasal crackles.',
    investigations: [
      { parameter: 'Day 2–3 12-lead ECG', siValue: 'Diffuse giant symmetric T-wave inversions (V2–V6, limb leads) + QTc 560 ms', flag: 'Critical' },
      { parameter: 'Biomarker dissociation', siValue: 'Modest hs-cTnT (110 ng/L) vs markedly elevated NT-proBNP (6,800 ng/L)', flag: 'High' },
    ],
    options: [
      'Complete permanent loss of sinus node automaticity requiring lifelong VVI pacing',
      'Fixed chronic left bundle branch block requiring immediate CRT-D',
      'Isolated benign Mobitz I AV block',
      '**Pause-dependent Torsades de Pointes (polymorphic VT) / ventricular fibrillation driven by severe Day 2–5 QTc prolongation (>500 ms)** — requiring **continuous telemetry monitoring until QTc narrows (<480 ms)**, **strict avoidance of ALL QT-prolonging drugs** (amiodarone, sotalol, macrolides, haloperidol, ondansetron!), aggressive **K+ (>4.0 mmol/L) and Mg2+ (>1.0 mmol/L) repletion**, AND **echocardiographic screening for LVOT obstruction** (present in ~15–20% due to basal hypercontractility — where **inotropes/dobutamine are strictly contraindicated!**)!',
      'Immediate prophylactic ICD implantation on Day 3 before LV recovery',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In **Takotsubo syndrome**, the classic ECG evolves in 2 phases: acute subtle/anterior ST elevation or non-specific ST-T changes (Day 0–1) -> **diffuse giant symmetric T-wave inversions + profound QTc prolongation (>500–600 ms) peaking on Days 2–5** (reflecting transmural apical myocardial oedema seen on T2-weighted CMR without LGE!). That marked QTc prolongation puts patients at substantial risk (~3–8%) of **Torsades de Pointes (TdP)**! Key board management traps in Takotsubo:\n1. **Continuous telemetry** until QTc normalises; **replace K+/Mg2+**, **ban all QT-prolonging drugs**!\n2. **NEVER implant an ICD acutely** — LVEF and QTc typically recover completely within **4–8 weeks**!\n3. **ALWAYS check for dynamic LVOT obstruction (basal hypercontractility + SAM)** before treating hypotension — if LVOTO is present, **inotropes (dobutamine/adrenaline) are LETHAL**; give **fluids + short-acting beta-blocker (esmolol) + phenylephrine**!',
    incorrectOptionExplanations: {
      '0': 'Sinus node failure is not the hallmark Day 2–5 complication of Takotsubo QTc prolongation.',
      '1': 'Takotsubo is reversible over weeks — CRT-D is completely inappropriate.',
      '2': 'The lethal Day 2–5 threat with QTc 560 ms is Torsades de Pointes, not benign Mobitz I.',
      '3': 'Correct: Severe Day 2–5 QTc prolongation (>500 ms) carries high Torsades de Pointes risk -> telemetry, K+/Mg2+ repletion, ban QT-prolonging drugs, and check for dynamic LVOTO before giving any inotrope!',
      '4': 'Prophylactic ICD is NOT indicated in acute Takotsubo because LV dysfunction and QTc prolongation are transient/reversible!',
    },
    pathophysiology:
      'Catecholamine-induced microvascular dysfunction and beta-2 adrenergic Gs-to-Gi switching produce marked transmural apical myocardial oedema, creating steep repolarisation dispersion (giant TWI + severe QTc prolongation).',
    clinicalManagementImplications:
      'Keep Takotsubo patients on telemetry whenever QTc >500 ms, check bedside echo for LVOTO/apical thrombus, and confirm complete LVEF recovery on repeat echo/CMR at 4–8 weeks.',
    examinationPearl:
      '**Takotsubo ECG & Traps**: Day 2–5 **Giant Diffuse TWI + QTc >500 ms -> Torsades de Pointes** (Telemetry + K+/Mg2+ + NO QT drugs + NO acute ICD!). Classic Biomarker Pattern: **Modest Troponin vs HUGE NT-proBNP**! Check Echo for **LVOTO (~20%)** — if present, **NO catecholamines/dobutamine**!',
    commonExaminationTrap:
      'Administering IV amiodarone or dobutamine to a hypotensive Takotsubo patient with QTc 560 ms and basal hypercontractile LVOT obstruction.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Takotsubo syndrome differentiation and acute arrhythmia management' },
      { id: 'esc-2022-va-scd', section: 'Acquired LQTS and Torsades de Pointes prevention in Takotsubo' },
    ],
    structuredOverrides: {
      tWaveAbnormalities: 'Evolution from non-specific ST-T changes to diffuse giant symmetric TWI + QTc 560 ms -> Takotsubo high TdP risk.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-212',
    caseKey: 'ECG_018',
    ecgDomain: 'diagnosis',
    title: 'Digoxin Effect ("Salvador Dalí Moustache" Scooped ST Depression) vs Digoxin Toxicity Arrhythmias',
    scenarioBody:
      'A 78-year-old woman taking digoxin 125 mcg daily for rate control of chronic AF has a routine 12-lead ECG showing **downward-sloping, concave ("scooped / reverse-checkmark / Salvador Dalí moustache") ST-segment depression** most prominent in leads V4–V6, II, III, and aVF, accompanied by **shortened QT interval** and flattened/biphasic T waves (compare non-specific ST-T changes in linked ECG_018). She feels completely well, her ventricular rate is 74 bpm irregularly irregular, serum K+ is 4.3 mmol/L, creatinine is normal, and trough serum digoxin level is **0.7 ng/mL (0.9 nmol/L)**. What is the correct interpretation?',
    patientDemographics: '78-year-old female on digoxin (trough 0.7 ng/mL) with scooped ST depression and shortened QT',
    medicalHistory: 'Permanent AF on digoxin 125 mcg/day; asymptomatic, normal renal function and K+.',
    clinicalExamination: 'BP 128/76 mmHg, HR 74 bpm irregularly irregular, no nausea or visual xanthopsia.',
    investigations: [
      { parameter: '12-lead ECG & Digoxin level', siValue: 'Scooped concave ST depression V4–V6/inferior + short QT; serum digoxin 0.7 ng/mL (therapeutic <0.9 ng/mL)', flag: 'Normal' },
    ],
    options: [
      'Life-threatening acute digoxin toxicity requiring immediate Digoxin-specific Fab antibodies (DigiFab)',
      'Acute subendocardial NSTEMI requiring emergent catheterisation',
      'Severe hypercalcaemia emergency',
      'Acute hypokalaemia with long QT syndrome',
      '**Benign therapeutic "Digoxin Effect"** — concave "scooped" ST depression + shortened QT simply reflects **therapeutic Na+/K+-ATPase inhibition** (accelerating phase 2/3 repolarisation) and does **NOT indicate digoxin toxicity**! True **digoxin toxicity** manifests clinically (nausea, xanthopsia, hyperkalaemia) and electrophysiologically as **enhanced automaticity + AV nodal block** (classic: **paroxysmal atrial tachycardia with 2:1 AV block**, **regularised AF [complete AV block + accelerated junctional rhythm]**, **bidirectional VT**, or frequent PVCs)!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'One of the highest-yield ECG pharmacology distinctions: **Digoxin Effect != Digoxin Toxicity**! **Digoxin Effect** (seen even at therapeutic trough levels 0.5–0.9 ng/mL) produces **concave "scooped / reverse-checkmark / Salvador Dalí" ST depression** + **short QT interval** + biphasic T waves — it requires **NO intervention**! By contrast, **Digoxin Toxicity** (precipitated by AKI, hypokalaemia, hypomagnesaemia, or amiodarone/verapamil/clarithromycin interactions!) causes **increased automaticity PLUS impaired AV conduction**: most characteristic rhythms are **PVCs (most common)**, **paroxysmal atrial tachycardia with block**, **AF that suddenly becomes REGULAR (complete AV block + junctional escape)**, and **bidirectional VT** (most specific — shared with CPVT and aconite)!',
    incorrectOptionExplanations: {
      '0': 'DigiFab is reserved for life-threatening digoxin toxicity (severe arrhythmias, K+ >5.0–5.5 mmol/L in acute overdose, haemodynamic instability) — NEVER for benign therapeutic digoxin effect!',
      '1': 'Asymptomatic concave scooped ST depression with short QT and therapeutic digoxin level is classic digoxin effect, not acute NSTEMI.',
      '2': 'Hypercalcaemia shortens the QT without producing classic concave scooped lateral ST depression in an asymptomatic digoxin-treated patient.',
      '3': 'Hypokalaemia PROLONGS the QU interval with prominent U waves (opposite of the shortened QT of digoxin effect).',
      '4': 'Correct: Benign therapeutic digoxin effect (scooped ST depression + short QT) does NOT indicate toxicity — continue therapy at therapeutic target (0.5–0.9 ng/mL)!',
    },
    pathophysiology:
      'Therapeutic Na+/K+-ATPase inhibition increases intracellular Ca2+ and shortens ventricular action potential plateau (phase 2), scooping the ST segment and shortening QT without triggering delayed afterdepolarisations.',
    clinicalManagementImplications:
      'Keep chronic digoxin trough levels between **0.5–0.9 ng/mL** (levels >1.2 ng/mL increase mortality per DIG trial post-hoc analysis) and check renal function/K+ when adding interacting drugs (amiodarone, verapamil, clarithromycin).',
    examinationPearl:
      '**Digoxin Effect** (BENIGN!) = **Scooped "Salvador Dalí" ST depression + SHORT QT**! **Digoxin Toxicity** = **Enhanced Automaticity + AV Block** (Regularised AF, PAT with 2:1 block, **Bidirectional VT**; treat life-threatening toxicity with **Digoxin-Fab** — NEVER give IV calcium in digoxin hyperkalaemia ["stone heart"]!).',
    commonExaminationTrap:
      'Administering DigiFab or stopping digoxin for benign therapeutic scooped ST depression with a completely normal serum level of 0.7 ng/mL.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2024-af', section: 'Digoxin rate control and therapeutic monitoring' },
    ],
    structuredOverrides: {
      stSegmentAbnormalities: 'Concave scooped ("Salvador Dalí") ST depression + shortened QT = benign therapeutic digoxin effect.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-213',
    caseKey: 'ECG_018',
    ecgDomain: 'diagnosis',
    title: 'Cerebral T Waves (Subarachnoid Haemorrhage / Intracranial Catastrophe) — Giant Wide Bizarre TWI & Severe QTc Prolongation Mimicking ACS',
    scenarioBody:
      'A 56-year-old woman is brought to the ED obtunded (GCS 11) after a sudden thunderclap headache and vomiting. Her initial 12-lead ECG (contrast non-specific ST-T changes in linked ECG_018) shows **massive, wide, bizarre, deeply inverted ("cerebral") T waves up to 12 mm deep across V2–V6 and limb leads**, **severe QTc prolongation (580 ms)**, prominent U waves, and mild hs-cTnT elevation (42 ng/L). Emergency coronary angiography has NOT been performed yet. What is the single most critical immediate diagnostic step BEFORE giving any antiplatelet or anticoagulant drugs?',
    patientDemographics: '56-year-old female with thunderclap headache, GCS 11, giant deep bizarre TWI, and QTc 580 ms',
    medicalHistory: 'Hypertension; sudden worst headache of life + vomiting + obtundation.',
    clinicalExamination: 'BP 196/108 mmHg, HR 58 bpm, GCS 11, meningism / neck stiffness.',
    investigations: [
      { parameter: '12-lead ECG', siValue: 'Giant wide deep symmetric T-wave inversions (12 mm) V2–V6 + QTc 580 ms + prominent U waves', flag: 'Critical' },
    ],
    options: [
      'Immediately load aspirin 300 mg + ticagrelor 180 mg + IV heparin 5,000 units and rush to cath lab',
      'Give immediate IV tenecteplase thrombolysis for presumed Wellens syndrome',
      'Discharge with neurology clinic appointment in 2 weeks',
      '**Immediate non-contrast CT head to rule out Subarachnoid Haemorrhage (SAH) / intracranial haemorrhage — and STRICTLY WITHHOLD ALL antiplatelets, anticoagulants, and thrombolytics!** Neurogenic stunned myocardium / massive insular catecholamine surge produces dramatic **"Cerebral T Waves" + severe QTc prolongation** and mild troponin leak mimicking NSTE-ACS/Wellens syndrome, where giving heparin/DAPT would be **instantly fatal**!',
      'Start high-dose IV amiodarone immediately despite QTc 580 ms',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Acute **subarachnoid haemorrhage (SAH)**, intracranial haemorrhage, or large ischaemic stroke involving the **insular cortex** triggers a massive neurogenic catecholamine storm ("neurogenic stunned myocardium") that generates dramatic ECG changes in >50% of patients: **giant, wide, deeply inverted "Cerebral T Waves"**, **profound QTc prolongation (>550 ms)**, prominent U waves, and even ST elevation with mild troponin leak! **Deadly Board & ED Trap**: mistaking Cerebral T waves for Wellens syndrome or NSTE-ACS and loading **aspirin + P2Y12 + IV heparin** causes catastrophic expansion of the intracranial bleed! **ALWAYS perform urgent non-contrast CT head FIRST** whenever dramatic ECG TWI/QTc prolongation accompanies headache, focal deficits, syncope with head trauma, or altered mental status!',
    incorrectOptionExplanations: {
      '0': 'Giving DAPT + IV heparin to an unrecognised subarachnoid haemorrhage causes catastrophic fatal re-bleeding!',
      '1': 'Thrombolysis in SAH is immediately lethal (and Wellens is NOT a thrombolysis indication anyway).',
      '2': 'Thunderclap headache with GCS 11 and meningism is a neurosurgical emergency.',
      '3': 'Correct: Urgent non-contrast CT head FIRST and strictly withhold ALL antiplatelets/anticoagulants for suspected SAH producing "Cerebral T Waves"!',
      '4': 'Amiodarone further prolongs a QTc of 580 ms and treats the wrong emergency.',
    },
    pathophysiology:
      'Insular cortex/hypothalamic injury triggers massive local cardiac sympathetic nerve terminal norepinephrine release, causing patchy subendocardial contraction-band necrosis and marked repolarisation dispersion (giant deep TWI + extreme QTc).',
    clinicalManagementImplications:
      'Whenever giant wide T-wave inversions + severe QTc prolongation appear in an obtunded patient or patient with headache/neurological signs, obtain CT head BEFORE a single dose of aspirin or heparin!',
    examinationPearl:
      '**Cerebral T Waves (SAH / Stroke)** = **Giant Wide Deep TWI + Severe QTc Prolongation + Prominent U Waves** -> **URGENT CT HEAD FIRST & WITHHOLD ALL HEPARIN / DAPT**!',
    commonExaminationTrap:
      'Calling giant wide deep T-wave inversions in a drowsy headache patient "Wellens Syndrome" and giving aspirin + ticagrelor + heparin.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'International / General',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Non-cardiac mimics of ACS ECG changes (intracranial haemorrhage)' },
    ],
    structuredOverrides: {
      tWaveAbnormalities: 'Giant wide deep symmetric "Cerebral T waves" (12 mm) + QTc 580 ms -> acute SAH / neurogenic stunned myocardium.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-214',
    caseKey: 'ECG_018',
    ecgDomain: 'diagnosis',
    title: 'Electrolyte & Metabolic Causes of Non-Specific ST-T Changes — Hypokalaemia Triad (ST Depression + T Flattening + Giant U Wave / Apparent Long QU)',
    scenarioBody:
      'A 63-year-old man on high-dose loop + thiazide sequential diuresis for cirrhosis/oedema presents with generalised muscle weakness. His 12-lead ECG (contrast mild non-specific ST-T flattening in linked ECG_018) displays **diffuse ST-segment depression, markedly flattened/inverted T waves, and giant positive U waves in leads V2–V4 fusing into the T wave** (creating an apparent "long QT" of 560 ms that is actually a **long QU interval**!), along with frequent premature ventricular complexes. Which electrolyte disturbance explains this exact ECG signature?',
    patientDemographics: '63-year-old male on dual diuretics with muscle weakness, ST depression, flat T waves, giant U waves, and PVCs',
    medicalHistory: 'High-dose furosemide + metolazone; serum K+ 2.3 mmol/L, Mg2+ 0.58 mmol/L.',
    clinicalExamination: 'BP 112/68 mmHg, HR 86 bpm with frequent ectopy, proximal muscle weakness.',
    investigations: [
      { parameter: '12-lead ECG & Electrolytes', siValue: 'Diffuse ST depression + flat T waves + giant U waves (V2–V4) + apparent QU 560 ms; K+ 2.3 mmol/L, Mg2+ 0.58 mmol/L', flag: 'Critical' },
    ],
    options: [
      'Severe hyperkalaemia (K+ 7.2 mmol/L)',
      'Severe hypercalcaemia (Ca2+ 3.4 mmol/L)',
      'Acute hypermagnesaemia',
      'Pure isolated hyponatraemia (Na+ 128 mmol/L)',
      '**Severe Hypokalaemia (K+ 2.3 mmol/L, typically with concurrent hypomagnesaemia!)** — produces the classic **"T goes DOWN, U goes UP"** triad (**ST depression + T-wave flattening/inversion + giant U waves fusing to form a prolonged QU interval**), carrying high risk of **Torsades de Pointes**; **MUST replete BOTH K+ AND Mg2+ simultaneously** because refractory hypokalaemia cannot be corrected while hypomagnesaemia persists (renal ROMK K+ wasting)!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'The classic **Hypokalaemia ECG Triad** is easy to remember as **"Push down the T, pull up the U"**: (1) **ST-segment depression**, (2) **T-wave flattening/inversion**, and (3) **Prominent/giant U waves** (best seen in V2–V4, fusing with T waves -> **pseudo-long-QT / true long QU interval**!), plus PR prolongation and increased ventricular ectopy -> **Torsades de Pointes**! Crucially, always check and replete **serum magnesium** alongside potassium: intracellular Mg2+ normally plugs renal outer medullary potassium (**ROMK**) channels, so **low Mg2+ causes relentless urinary K+ wasting**, making hypokalaemia refractory until Mg2+ is corrected!',
    incorrectOptionExplanations: {
      '0': 'Hyperkalaemia causes the exact OPPOSITE: tall narrow peaked ("tented") T waves, flat/absent P waves, and widened sine-wave QRS!',
      '1': 'Hypercalcaemia markedly SHORTENS the ST segment and QT interval (J waves / Osborn waves in severe cases).',
      '2': 'Hypermagnesaemia prolongs PR and QRS intervals and causes bradycardia/heart block, not giant U waves.',
      '3': 'Isolated hyponatraemia does not produce the classic ST-depression + flat T + giant U wave triad.',
      '4': 'Correct: Severe hypokalaemia ("T goes down, U goes up" -> ST depression + flat T + giant U wave / long QU) -> replete BOTH K+ AND Mg2+ to prevent TdP!',
    },
    pathophysiology:
      'Hypokalaemia paradoxically inhibits IKr potassium channels (slowing phase 3 repolarisation and prolonging M-cell/Purkinje action potentials), flattening T waves, amplifying U waves, and triggering EAD-mediated Torsades de Pointes.',
    clinicalManagementImplications:
      'Replete potassium cautiously (IV + oral with telemetry) AND co-administer IV magnesium sulphate (2 g) to both prevent Torsades de Pointes and halt ROMK-mediated renal K+ wasting.',
    examinationPearl:
      '**Hypokalaemia ECG** = **"T down, U up"** (ST depression + flat T + giant U wave -> long QU -> **TdP**)! Always co-replete **Magnesium** (Mg2+ blocks renal **ROMK** channels to stop K+ wasting)!',
    commonExaminationTrap:
      'Giving repeated boluses of potassium without checking/repleting magnesium, or misreading the giant T–U fusion wave as a normal T wave.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    guidelineIds: [
      { id: 'esc-2022-va-scd', section: 'Electrolyte-induced acquired LQTS and Torsades de Pointes' },
    ],
    structuredOverrides: {
      tWaveAbnormalities: 'Hypokalaemia triad: diffuse ST depression + flattened T waves + giant V2–V4 U waves (prolonged QU 560 ms).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-215',
    caseKey: 'ECG_018',
    ecgDomain: 'diagnosis',
    title: 'Cardiac Memory T-Wave Inversions (Rosenbaum Phenomenon) — Differentiating Deep Anterior/Inferior TWI Post-Pacing or Post-WPW Ablation from Ischaemia',
    scenarioBody:
      'A 64-year-old man who had temporary RV apical pacing for 48 hours (and also occurs after intermittent LBBB, frequent PVCs, or WPW accessory pathway ablation) returns to intrinsic narrow-QRS sinus rhythm. His asymptomatic routine 12-lead ECG now displays **striking deep symmetric T-wave inversions in leads II, III, aVF, and V1–V4** (compare non-specific ST-T changes in linked ECG_018), yet serial high-sensitivity troponins are completely normal (<5 ng/L) and his coronary angiogram is pristine! Remarkably, the **T-wave axis during intrinsic narrow QRS points in the EXACT SAME direction as the QRS axis was during RV apical pacing (negative in II, III, aVF, V1–V4)**! What is this benign electrophysiologic phenomenon and its classic diagnostic triad (**Shvilkin criteria**)?',
    patientDemographics: '64-year-old asymptomatic male post-48h RV pacing with deep TWI matching prior paced QRS polarity',
    medicalHistory: 'Temporary RV pacing x 48h; now intrinsic narrow QRS, asymptomatic, undetectable troponin, normal coronaries.',
    clinicalExamination: 'BP 124/76 mmHg, HR 66 bpm, completely comfortable.',
    investigations: [
      { parameter: 'Intrinsic vs Paced ECG vector', siValue: 'Deep TWI in II, III, aVF, V1–V4 + POSITIVE T wave in I and aVL (Shvilkin triad: +T aVL, +/iso T I, max TWI precordial > III)', flag: 'High' },
    ],
    options: [
      'Acute Wellens Type B critical proximal LAD stenosis despite pristine angiogram',
      'Permanent irreversible myocardial infarction requiring DAPT',
      'Acute hyperkalaemia',
      '**Cardiac Memory T-Wave Inversions (Chatterjee / Rosenbaum Phenomenon)** — transient electrotonic remodelling of **Ito potassium channels** causing intrinsic-rhythm T waves to "remember" and align with the **polarity of the prior wide-QRS depolarisation vector** (RV pacing, LBBB, VT, or pre-excitation); distinguished from anterior LAD ischaemia by the **Shvilkin Criteria** (**positive T in aVL**, **positive/isoelectric T in I**, and **maximal precordial TWI > TWI in lead III** — 92% sensitivity, 100% specificity!), resolving spontaneously over days to weeks!',
      'Apical hypertrophic cardiomyopathy',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      '**Cardiac Memory** (Chatterjee phenomenon / Rosenbaum concept) is a favourite senior cardiology board trap! Whenever the ventricles undergo sustained abnormal activation (RV apical pacing, intermittent LBBB, WPW pre-excitation, or prolonged VT), transcriptional downregulation of transient outward potassium channels (**Ito / Kv4.3**) causes the **T wave upon return to normal narrow QRS to point in the EXACT SAME direction as the prior abnormal QRS**! Thus, after RV apical pacing (negative QRS in II, III, aVF, V1–V4; positive QRS in I and aVL), cardiac memory produces **deep TWI in II, III, aVF, V1–V4** alongside **POSITIVE T waves in I and aVL**! The **Shvilkin Criteria** separate Cardiac Memory from ischaemic LAD TWI with **92% sensitivity / 100% specificity**: (1) **Positive T in aVL**, (2) **Positive or isoelectric T in I**, AND (3) **Max precordial TWI > TWI in lead III**!',
    incorrectOptionExplanations: {
      '0': 'Wellens syndrome has negative T in aVL/I (or precordial ischaemia) with anginal history and critical proximal LAD stenosis — here coronaries are pristine and T in I/aVL is positive matching the prior RV paced QRS!',
      '1': 'Cardiac memory is completely benign and reversible within days to weeks once normal ventricular activation persists.',
      '2': 'Hyperkalaemia produces tall peaked upright T waves, not deep post-pacing TWI.',
      '3': 'Correct: Cardiac Memory (Chatterjee/Rosenbaum phenomenon) via Ito channel remodelling — identified by the Shvilkin Criteria (+T in aVL, +/iso T in I, precordial TWI > III)!',
      '4': 'Apical HCM causes chronic giant TWI in V3–V6 with high LVH voltage, not acute transient post-pacing TWI matching paced QRS vectors.',
    },
    pathophysiology:
      'Altered regional myocardial stretch during abnormal ventricular activation (RV pacing/LBBB/WPW) activates angiotensin-II/CREB signalling that downregulates Ito potassium channels, aligning subsequent repolarisation (T wave) with the prior depolarisation vector (QRS).',
    clinicalManagementImplications:
      'Always ask about recent pacing, intermittent LBBB, VT, or WPW ablation before ordering urgent invasive angiography for asymptomatic deep T-wave inversions — apply the **Shvilkin Criteria**!',
    examinationPearl:
      '**Cardiac Memory** ("T wave remembers prior wide QRS polarity!"): **Shvilkin Criteria** (vs LAD Ischaemia — 92% sens, **100% spec**): **(1) Positive T in aVL + (2) Positive/isoelectric T in I + (3) Max precordial TWI > TWI in III**! Mechanism: **Ito channel remodelling**!',
    commonExaminationTrap:
      'Misdiagnosing benign post-RV-pacing Cardiac Memory T-wave inversions as Wellens syndrome and rushing an asymptomatic troponin-negative patient to emergent angiography.',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'ECG repolarisation changes after ventricular pacing (cardiac memory)' },
    ],
    structuredOverrides: {
      tWaveAbnormalities: 'Deep TWI in II/III/aVF/V1–V4 with positive T in I & aVL matching prior RV-paced QRS vector -> Cardiac Memory (Shvilkin criteria positive).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-216',
    caseKey: 'ECG_018',
    ecgDomain: 'diagnosis',
    title: 'Anthracycline / HER2 / Immune Checkpoint Inhibitor (ICI) Cardio-Oncology ECG Surveillance — New ST-T/Conduction Abnormalities & Fulminant ICI Myocarditis',
    scenarioBody:
      'A 61-year-old man receiving combination **nivolumab + ipilimumab (dual immune checkpoint inhibitors)** for metastatic melanoma presents 3 weeks after Cycle 1 with mild fatigue, ptosis/diplopia (myasthenia-like overlap), and mild dyspnoea. His 12-lead ECG (previously normal; compare subtle ST-T changes in linked ECG_018) now shows **new diffuse non-specific ST-T inversions, new PR prolongation (236 ms), and new right bundle branch block**; **hs-cTnI is 420 ng/L**, **CK is 1,850 U/L**, and coronary angiography is normal. Per the **2022 ESC Cardio-Oncology Guidelines**, what is the diagnosis and **immediate Class I life-saving intervention**?',
    patientDemographics: '61-year-old male 3 weeks after nivolumab + ipilimumab with ptosis, new AV/BBB block, ST-T changes, hs-cTnI 420, CK 1,850',
    medicalHistory: 'Metastatic melanoma started on dual ICI (nivolumab + ipilimumab) 3 weeks ago.',
    clinicalExamination: 'BP 112/70 mmHg, HR 88 bpm, bilateral mild ptosis, clear lungs.',
    investigations: [
      { parameter: 'ECG + Biomarkers', siValue: 'New ST-T inversions + PR 236 ms + new RBBB; hs-cTnI 420 ng/L; CK 1,850 U/L; normal coronaries', flag: 'Critical' },
    ],
    options: [
      'Continue nivolumab + ipilimumab at full dose and monitor outpatient ECG in 1 month',
      'Start low-dose oral prednisone 10 mg daily and observe at home',
      'Treat exclusively with NSAIDs and colchicine as benign viral pericarditis',
      '**Immune Checkpoint Inhibitor (ICI)-Associated Myocarditis (classic "3M overlap": Myocarditis + Myositis + Myasthenia Gravis!)** — carrying **~25–50% mortality** even when LVEF is initially preserved! Immediately **INTERRUPT/PERMANENTLY DISCONTINUE ICI therapy**, admit to continuous **CCU telemetry** (high risk of sudden complete AV block/VT!), and initiate **IMMEDIATE high-dose IV pulse methylprednisolone (500–1,000 mg/day IV x 3–5 days, Class I ESC 2022 Cardio-Oncology!)** — escalating early to **second-line immunosuppression (abatacept, ruxolitinib, MMF, or IVIG)** if steroid-refractory!',
      'Implant a prophylactic ICD today without immunosuppression',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      '**Immune Checkpoint Inhibitor (ICI) Myocarditis** (especially **dual ICI = anti-PD-1 + anti-CTLA-4**, typically presenting early within the **first 2–6 weeks / 1–2 cycles**!) is the highest-fatality immune-related adverse event (~25–50% mortality!). Crucial board pearls from the **2022 ESC Cardio-Oncology Guidelines**:\n1. **LVEF is NORMAL (>50%) in ~50% of fulminant ICI myocarditis cases** — NEVER rule out ICI myocarditis because TTE LVEF is normal!\n2. Look for the classic **"3M Overlap Syndrome"**: **Myocarditis + Myositis (high CK!) + Myasthenia Gravis (ptosis/diplopia/bulbar weakness)**!\n3. **ECG is abnormal in ~90%** (new PR/QRS widening, AV block, BBB, ST-T shifts -> sudden complete AV block/VT!).\n4. **Class I Immediate Treatment**: **STOP ICI immediately** + **IV pulse methylprednisolone 500–1,000 mg/day** WITHOUT waiting for CMR or biopsy confirmation! Escalate early to **abatacept / ruxolitinib / MMF** if troponin fails to fall or arrhythmias persist!',
    incorrectOptionExplanations: {
      '0': 'Continuing ICI in confirmed ICI myocarditis is lethal; rechallenge after fulminant/severe myocarditis is generally contraindicated.',
      '1': 'Low-dose oral prednisone (10 mg) is grossly inadequate — high-dose IV pulse methylprednisolone 500–1,000 mg/day is Class I!',
      '2': 'NSAIDs/colchicine do NOT halt T-cell-mediated ICI myocarditis!',
      '3': 'Correct: ICI Myocarditis ("3M Overlap" = Myocarditis + Myositis + Myasthenia) -> immediately STOP ICI + CCU telemetry + IV pulse methylprednisolone 500–1,000 mg/day (Class I ESC 2022 Cardio-Oncology)!',
      '4': 'Unchecked T-cell myocardial necrosis requires immediate high-dose IV immunosuppression first, not an ICD alone.',
    },
    pathophysiology:
      'Blockade of PD-1/CTLA-4 checkpoints unleashes autoreactive CD8+ T-cell infiltration targeting shared cardiac and skeletal muscle antigens, destroying myocardium and the His-Purkinje conduction system rapidly.',
    clinicalManagementImplications:
      'Check baseline and serial ECG + hs-cTn + CK in patients starting dual ICI therapy; administer **IV methylprednisolone 500–1,000 mg immediately** upon strong clinical suspicion without delaying for CMR/EMB!',
    examinationPearl:
      '**ICI Myocarditis** (ESC 2022 Cardio-Oncology): Early onset (**Cycles 1–2**), **Dual ICI highest risk**, **LVEF is NORMAL in ~50%!** Classic **"3M Overlap"**: **Myocarditis + Myositis (high CK) + Myasthenia (ptosis/diplopia)**! Immediate Rx = **STOP ICI + IV Methylprednisolone 500–1,000 mg/day (Class I)**!',
    commonExaminationTrap:
      'Reassuring a patient on nivolumab/ipilimumab with new conduction delay + high troponin/CK because bedside TTE shows a normal LVEF of 60%.',
    difficulty: 'Specialist',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', section: 'ICI-associated myocarditis diagnosis and Class I IV pulse methylprednisolone' },
      { id: 'esc-2025-myo-peri', section: 'Immune-mediated fulminant myocarditis management' },
    ],
    structuredOverrides: {
      prInterval: 'New PR prolongation (236 ms) + new RBBB + diffuse ST-T inversions on dual ICI -> fulminant ICI myocarditis.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-217',
    caseKey: 'ECG_019',
    ecgDomain: 'diagnosis',
    title: 'ECG Voltage Criteria for Left Ventricular Hypertrophy — Sokolow-Lyon vs Sex-Specific Cornell Voltage & Romhilt-Estes Point Score',
    scenarioBody:
      'A 62-year-old woman with longstanding severe hypertension has a resting 12-lead ECG demonstrating tall left-sided R waves and deep right-sided S waves (compare LVH morphology in linked ECG_019): **R in aVL = 13 mm**, **S in V3 = 12 mm** (sum **R-aVL + S-V3 = 25 mm**), **S in V1 = 12 mm**, **R in V5 = 20 mm** (sum **S-V1 + R-V5 = 32 mm**), accompanied by **left atrial abnormality (deep negative P terminal force in V1)** and **asymmetric lateral ST-T strain in V5–V6**. Why does **Cornell Voltage** identify LVH here even though classic **Sokolow-Lyon** is negative (<35 mm)?',
    patientDemographics: '62-year-old hypertensive female with R-aVL 13 mm + S-V3 12 mm (=25 mm) and S-V1 + R-V5 = 32 mm',
    medicalHistory: 'Longstanding uncontrolled hypertension (BP 168/98 mmHg); concentric LVH on echo.',
    clinicalExamination: 'Sustained heaving apical beat, loud S4 gallop.',
    investigations: [
      { parameter: 'LVH ECG indices', siValue: 'Cornell Voltage (R-aVL + S-V3) = 25 mm (>20 mm in women!); Sokolow-Lyon (S-V1 + R-V5) = 32 mm (<35 mm); R-aVL = 13 mm (>11 mm)', flag: 'High' },
    ],
    options: [
      'Sokolow-Lyon requires >=50 mm in women so Cornell Voltage is never used in women',
      'ECG voltage criteria have 98% sensitivity for LVH so a negative Sokolow-Lyon rules out LVH completely',
      'Cornell Voltage only applies to right ventricular hypertrophy',
      'R-aVL >11 mm is only valid in patients with complete right bundle branch block',
      '**Sex-Specific Cornell Voltage Criteria (R in aVL + S in V3 >20 mm in women, >28 mm in men)** — plus **R in aVL >11 mm (Gubner-Ungerleider)** and **Romhilt-Estes >=5 points** (voltage + LA abnormality + LV strain + axis/intrinsicoid deflection) — achieve **markedly higher sensitivity in women and obese/older hypertensive patients** than Sokolow-Lyon (S-V1 + R-V5/V6 >=35 mm), because breast tissue/body habitus attenuates precordial V5–V6 R waves while sparing frontal-plane lead aVL!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Mastering all major **ECG LVH Criteria** is mandatory for EECC & ACC/AHA exams:\n• **Sokolow-Lyon**: S(V1) + R(V5 or V6) **>=35 mm** (or R-aVL >=11 mm) — high specificity (~90–95%), **low sensitivity (~20–40%)**, especially poor in women and obesity!\n• **Cornell Voltage (Sex-Specific!)**: R(aVL) + S(V3) **>28 mm in MEN**, **>20 mm in WOMEN** (highest overall accuracy among voltage-only criteria!)\n• **Cornell Product**: [R(aVL) + S(V3) (+6 mm in women)] × QRS duration **>2,440 mm·ms** (used in LIFE trial!)\n• **Peguero-Lo Presti** (highest sensitivity!): Deepest S in any lead (SD) + S(V4) **>=28 mm in men, >=23 mm in women**!\n• **Romhilt-Estes Point Score**: **>=5 points = Definite LVH** (4 = Probable): Voltage (3 pts), ST-T strain without digoxin (3 pts; 1 pt with digoxin), LA abnormality in V1 (3 pts), LAD <=−30° (2 pts), QRS >=90 ms (1 pt), intrinsicoid deflection V5–V6 >=50 ms (1 pt)!',
    incorrectOptionExplanations: {
      '0': 'Sokolow-Lyon cutoff is >=35 mm (not 50 mm), and Cornell Voltage is specifically validated with a sex-specific threshold >20 mm in women (>28 mm in men)!',
      '1': 'ECG LVH criteria have HIGH specificity (~90%) but LOW sensitivity (~20–50%) — a normal ECG NEVER rules out echocardiographic LVH!',
      '2': 'Cornell Voltage is strictly a LEFT ventricular hypertrophy criterion.',
      '3': 'R-aVL >11 mm is valid in normal conduction (note: LAFB artificially increases R-aVL so require R-aVL >13 mm or Cornell adjustment in LAFB!).',
      '4': 'Correct: Cornell Voltage (R-aVL + S-V3 >20 mm in women, >28 mm in men) + R-aVL >11 mm + Romhilt-Estes capture LVH missed by Sokolow-Lyon!',
    },
    pathophysiology:
      'Concentric hypertensive LV wall thickening increases transmural myocardial mass directed superiorly/leftward (R-aVL) and posteriorly (deep S-V3), even when anterior chest wall tissue dampens V5–V6 amplitude.',
    clinicalManagementImplications:
      'Screen every hypertensive ECG with **Cornell Voltage** (men >28, women >20) and **LV strain** — ECG-LVH represents **hypertension-mediated organ damage (HMOD)** triggering immediate pharmacological BP lowering and favouring RAS blockade (LIFE trial: losartan > atenolol for LVH regression & stroke reduction)!',
    examinationPearl:
      'ECG LVH Cutoffs to Memorise: **Sokolow-Lyon** S(V1)+R(V5/V6) **>=35 mm**; **Cornell Voltage** R(aVL)+S(V3) **>28 mm (M) / >20 mm (F)**; **R-aVL >11 mm**; **Peguero-Lo Presti** SD+S(V4) **>=28 (M) / >=23 (F)**! High specificity (~90%), LOW sensitivity (~25–50%)!',
    commonExaminationTrap:
      'Ruling out LVH because Sokolow-Lyon is 32 mm (<35 mm) without checking sex-specific Cornell Voltage (25 mm > 20 mm in women) and Romhilt-Estes!',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2024-htn', section: 'ECG-LVH voltage criteria (Sokolow-Lyon, Cornell) as hypertension-mediated organ damage' },
      { id: 'aha-acc-2025-htn', section: 'Evaluation of LVH in hypertension' },
    ],
    structuredOverrides: {
      qrsMorphology: 'Positive sex-specific Cornell Voltage (R-aVL 13 + S-V3 12 = 25 mm >20 mm in women) + LA abnormality + lateral LV strain.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-218',
    caseKey: 'ECG_019',
    ecgDomain: 'diagnosis',
    title: 'LVH with "Strain" Pattern (Secondary Asymmetric Lateral ST Depression/TWI) vs Primary Subendocardial Ischaemia — Prognostic Significance',
    scenarioBody:
      'A 64-year-old man with severe hypertension and echocardiographically confirmed concentric LVH (IVS 14 mm, LVEF 62%) has a baseline clinic ECG (compare linked ECG_019) showing high LVH voltages paired with **downsloping ST-segment depression and deeply ASYMMETRIC T-wave inversions (slow downslope, rapid steep upslope back to baseline, often with subtle terminal positive overshoot!) in leads I, aVL, V5, and V6**, and concordant **discordant mild ST elevation in V1–V3**. He is completely pain-free with undetectable serial hs-cTnI. What is the mechanism and long-term prognostic meaning of this **LVH with strain** pattern?',
    patientDemographics: '64-year-old hypertensive male with concentric LVH and asymmetric lateral ST depression/TWI ("LVH strain")',
    medicalHistory: 'Hypertension, severe concentric LVH (IVS 14 mm); asymptomatic, negative troponin.',
    clinicalExamination: 'BP 166/96 mmHg, sustained apical impulse, S4 gallop.',
    investigations: [
      { parameter: 'Leads I, aVL, V5–V6', siValue: 'Downsloping ST depression + asymmetric TWI (gradual downslope, steep upslope) = classic LVH strain pattern', flag: 'High' },
    ],
    options: [
      'Purely benign athletic repolarisation requiring no BP treatment',
      'Pathognomonic for acute anterior STEMI requiring emergent thrombolysis',
      'Classic symmetric Wellens Type B ischaemic pattern',
      '**Secondary repolarisation abnormality ("LVH with Strain")** caused by delayed epicardial repolarisation + chronic subendocardial microvascular ischaemia/fibrosis in thickened LV myocardium — while distinct morphologically from acute symmetric primary ischaemia (slow downslope + steep return vs symmetric ischaemic TWI), **ECG LVH with strain independently predicts a 2–3× HIGHER risk of heart failure, cardiovascular mortality, and aortic stenosis decompensation**, mandating aggressive BP control (target **120–129 mmHg systolic** per **2024 ESC Hypertension Guidelines**) and echocardiography to rule out severe AS or HCM!',
      'Indicates digoxin toxicity even if the patient has never taken digoxin',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      '**LVH with Strain** (asymmetric downsloping ST depression + asymmetric TWI with a **slow downslope and steep return** in high-voltage lateral leads I, aVL, V5–V6, plus reciprocal mild concave STE in V1–V3) is NEVER a "harmless benign finding"! CMR studies prove that **ECG LVH with strain correlates tightly with mid-wall replacement myocardial fibrosis (LGE)** and chronic subendocardial supply-demand mismatch, conferring a **2–3× higher hazard of HF, MI, and CV death** (and in aortic stenosis, predicts rapid progression to symptoms and mortality!). Per **2024 ESC Hypertension Guidelines**, ECG-LVH with strain establishes **HMOD** requiring prompt dual combination antihypertensive therapy targeting **SBP 120–129 mmHg** (if tolerated) and **echocardiography** to exclude **severe aortic stenosis** or **hypertrophic cardiomyopathy**!',
    incorrectOptionExplanations: {
      '0': 'LVH with strain is NEVER normal in athletes (it is an ABNORMAL ECG finding requiring immediate workup for HCM/AS/HTN per ESC Sports Cardiology!).',
      '1': 'Discordant mild concave STE in V1–V3 opposite deep S waves in LVH is a classic STEMI mimic (chronic secondary repolarisation), NOT acute STEMI when asymptomatic with negative troponin!',
      '2': 'Primary ischaemic TWI (e.g. Wellens) is typically deeply SYMMETRIC without severe LVH voltages.',
      '3': 'Correct: LVH with strain (asymmetric downsloping STD + slow-down/steep-up TWI) reflects chronic subendocardial ischaemia/fibrosis -> 2–3× CV risk -> echocardiography (r/o AS/HCM) + aggressive BP control (120–129 mmHg)!',
      '4': 'Digoxin produces concave scooped ST depression with shortened QT, not asymmetric high-voltage LVH strain.',
    },
    pathophysiology:
      'Marked LV wall thickening prolongs epicardial action potential duration and impairs subendocardial coronary flow reserve, reversing the normal epicardium-to-endocardium repolarisation sequence and driving mid-wall fibrosis.',
    clinicalManagementImplications:
      'Always perform TTE in any patient with ECG-LVH + strain (never miss severe aortic stenosis or HCM!), and note that **LVH with strain is an ABNORMAL finding in athletes**!',
    examinationPearl:
      '**LVH Strain Morphology**: **Asymmetric** TWI (**slow downslope, steep upslope**) in I, aVL, V5–V6 (with mild discordant STE in V1–V3!). **NOT benign** — signals **mid-wall fibrosis (LGE)**, 2–3× CV risk, and mandates TTE (rule out **Aortic Stenosis / HCM**) + SBP target **120–129 mmHg (ESC 2024 HTN)**!',
    commonExaminationTrap:
      'Dismissing ECG LVH with strain in a young athlete as "physiological athlete’s heart" — isolated Sokolow-Lyon voltage MAY be normal in athletes, but **LVH WITH STRAIN / TWI is ALWAYS ABNORMAL**!',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2024-htn', section: 'Target SBP 120–129 mmHg and HMOD management in ECG-LVH with strain' },
      { id: 'esc-2020-sports-cardiology', section: 'Distinguishing isolated athletic voltage from pathological LVH strain' },
    ],
    structuredOverrides: {
      tWaveAbnormalities: 'Asymmetric lateral ST depression and TWI (slow downslope, steep return) in I, aVL, V5–V6 = LVH with strain (mid-wall fibrosis marker).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-219',
    caseKey: 'ECG_019',
    ecgDomain: 'diagnosis',
    title: 'Apical Hypertrophic Cardiomyopathy (Yamaguchi Syndrome) — Giant Precordial T-Wave Inversions (>=10 mm) & "Spade-Like" LV Cavity',
    scenarioBody:
      'A 47-year-old Japanese-heritage man presents with mild exertional dyspnoea and palpitations. His 12-lead ECG (contrast standard hypertensive LVH in linked ECG_019) demonstrates **striking extreme precordial LVH voltages (R in V4 = 38 mm)** paired with **giant, deeply symmetric, negative T-wave inversions reaching −14 mm maximally in leads V3–V5** (normal QT, normal coronaries on CTCA). Non-contrast TTE initially reported "normal wall thickness," yet **contrast-enhanced TTE and Cardiac MRI** reveal severe **apical hypertrophy (21 mm)** creating an **"ace-of-spades" diastolic LV cavity**! What is this classic cardiomyopathy and its signature ECG hallmark?',
    patientDemographics: '47-year-old male with giant deep symmetric TWI (−14 mm in V3–V5), extreme V4 R wave, and spade-shaped apex',
    medicalHistory: 'Mild exertional dyspnoea; normal coronary CTCA; non-contrast TTE missed apical thickening.',
    clinicalExamination: 'BP 122/76 mmHg, HR 64 bpm, S4 gallop, no LVOT murmur on Valsalva.',
    investigations: [
      { parameter: '12-lead ECG & CMR', siValue: 'Giant symmetric TWI (−14 mm) maximal in V3–V5 + R-V4 38 mm; CMR: 21 mm apical HCM ("ace-of-spades" LV cavity)', flag: 'Critical' },
    ],
    options: [
      'Isolated benign athlete’s heart',
      'Acute Wellens Type A LAD occlusion',
      'Cardiac amyloidosis (AL/ATTR)',
      'Right ventricular outflow tract cardiomyopathy',
      '**Apical Hypertrophic Cardiomyopathy (Yamaguchi Syndrome)** — classically presenting with **extreme LVH voltages + giant deeply symmetric precordial T-wave inversions (>=10 mm deep, maximal in V3–V5)** and an **"ace-of-spades" LV cavity** on contrast echo/CMR; frequently **missed on non-contrast TTE** due to apical foreshortening, and **MUST be screened on CMR for apical aneurysm** (a major SCD and thromboembolism risk factor in HCM per **2023 ESC / 2024 AHA-ACC HCM Guidelines**)!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      '**Apical Hypertrophic Cardiomyopathy (Yamaguchi Syndrome)** accounts for ~15–25% of HCM in East Asia and ~3–10% in Western cohorts. Its pathognomonic ECG signature is **giant deeply negative T-wave inversions (>=10 mm deep, maximal in V3–V5)** paired with **massive mid-precordial R waves (V4–V5)**! Two crucial fellowship imaging & risk pearls:\n1. **Non-contrast TTE frequently misses apical HCM** (near-field clutter/foreshortening) -> ALWAYS perform **contrast-enhanced TTE or Cardiac MRI** whenever giant precordial TWI + LVH appears!\n2. While classic apical HCM has a relatively favourable prognosis, development of an **LV apical aneurysm** (detected best on contrast echo/CMR, often with mid-ventricular obstruction!) dramatically increases risk of **sustained VT/SCD (Class IIa ICD consideration in 2024 AHA/ACC HCM Guidelines!)** and **apical thrombus/stroke (requiring anticoagulation)**!',
    incorrectOptionExplanations: {
      '0': 'Deep precordial TWI >=2 mm (let alone −14 mm!) is NEVER benign athlete’s heart — it mandates urgent CMR to rule out apical HCM!',
      '1': 'Wellens syndrome occurs in acute chest pain without extreme 38 mm LVH voltages and without an ace-of-spades hypertrophic apex.',
      '2': 'Cardiac amyloidosis causes LOW ECG voltage (voltage-to-mass mismatch!), the exact OPPOSITE of giant 38 mm R waves!',
      '3': 'ARVC affects the right ventricle with TWI in V1–V3 and epsilon waves, not 38 mm V4 R waves and spade-like LV apical hypertrophy.',
      '4': 'Correct: Apical HCM (Yamaguchi syndrome) = giant >=10 mm V3–V5 TWI + extreme LVH voltages + "ace-of-spades" cavity on contrast echo/CMR -> screen for apical aneurysm (SCD & thrombus risk)!',
    },
    pathophysiology:
      'Severe asymmetric hypertrophy confined to the LV apex alters apical action potential duration and transmural repolarisation gradient, generating extreme negative T waves centred over V3–V5.',
    clinicalManagementImplications:
      'Never clear a patient with giant precordial T-wave inversions after a normal non-contrast TTE — order **Cardiac MRI** (or contrast TTE) to diagnose apical HCM and exclude **apical aneurysm + extensive LGE (>=15%)**!',
    examinationPearl:
      '**Apical HCM (Yamaguchi)** = **Giant Deep TWI (>=10 mm in V3–V5) + Huge V4 R-Wave + "Ace-of-Spades" Apex**! Non-contrast TTE misses it -> order **CMR / Contrast Echo** and hunt for an **LV Apical Aneurysm** (major SCD & thrombus risk marker)!',
    commonExaminationTrap:
      'Ruling out hypertrophic cardiomyopathy based on a non-contrast TTE without apical contrast or Cardiac MRI in a patient with giant V3–V5 T-wave inversions.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'AHA/ACC',
    guidelineIds: [
      { id: 'aha-acc-2024-hcm', section: 'Apical HCM, CMR evaluation, and LV apical aneurysm SCD risk' },
      { id: 'esc-2023-cardiomyopathies', section: 'HCM ECG phenotype and CMR assessment' },
    ],
    structuredOverrides: {
      tWaveAbnormalities: 'Giant deeply symmetric TWI (−14 mm) maximal in V3–V5 with extreme R-V4 voltage -> Apical HCM (Yamaguchi syndrome).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-220',
    caseKey: 'ECG_019',
    ecgDomain: 'diagnosis',
    title: 'Classic Hypertrophic Cardiomyopathy (HCM) — Deep Narrow "Dagger" Q Waves in Lateral/Inferior Leads vs Post-MI Pathological Q Waves',
    scenarioBody:
      'A 24-year-old asymptomatic male football player undergoes pre-participation screening. His 12-lead ECG (compare LVH patterns in linked ECG_019) shows **prominent LVH voltages** plus **strikingly DEEP (>5 mm) yet NARROW (<40 ms) "dagger-like" Q waves in leads I, aVL, V5, and V6 (and II, III, aVF)** accompanied by **UPRIGHT T waves** in the same lateral leads, with a completely normal coronary CT angiogram. What is the anatomical mechanism of these **deep narrow "dagger" Q waves**?',
    patientDemographics: '24-year-old male athlete with deep (>5 mm) narrow (<40 ms) lateral "dagger" Q waves and upright T waves',
    medicalHistory: 'Asymptomatic; paternal uncle died suddenly at age 38; asymmetric septal hypertrophy (22 mm) on echo.',
    clinicalExamination: 'Bifid carotid pulse, harsh grade 3/6 systolic ejection murmur louder on standing/Valsalva.',
    investigations: [
      { parameter: '12-lead ECG leads I, aVL, V5–V6', siValue: 'Deep (>5 mm) narrow (<40 ms) "dagger" Q waves + upright T waves + LVH voltage', flag: 'Critical' },
    ],
    options: [
      'Silent prior lateral transmural myocardial infarction from atherosclerotic CAD',
      'Normal physiological septal q waves (<2 mm deep) seen in healthy athletes',
      'Pre-excited Wolff-Parkinson-White pseudo-Q waves (delta waves)',
      '**Asymmetric Septal Hypertrophy in Hypertrophic Cardiomyopathy (HCM)** — massive hypertrophy of the interventricular septum amplifies initial **left-to-right septal depolarisation forces**, inscribing **deep (>3–5 mm) yet NARROW (<40 ms) "dagger" Q waves** in lateral/inferior leads (I, aVL, V5–V6 / II, III, aVF) — contrasting sharply with **post-MI Q waves**, which are **WIDE (>=40 ms)**, slurred/notched, and typically paired with **inverted T waves**!',
      'Isolated left anterior fascicular block',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'A quintessential ECG morphological pearl separating **HCM** from **prior MI**:\n• **HCM "Dagger" Q waves**: Caused by exuberant initial depolarisation of a **massively hypertrophied asymmetric interventricular septum** (NOT electrical silence/scar!). Therefore they are **VERY DEEP (>3–5 mm) yet NARROW (<40 ms)**, typically in **lateral (I, aVL, V5–V6) and/or inferior leads**, and often accompanied by **UPRIGHT T waves**!\n• **Post-MI Pathological Q waves**: Caused by dead electrically silent scar -> **WIDE (>=40 ms)**, often notched/fragmented, and paired with **T-wave inversions**!\nRemember: per **2020 ESC Sports Cardiology** & **2023 ESC Cardiomyopathies Guidelines**, pathological Q waves (**>=40 ms OR >=25% of R-wave depth** in >=2 contiguous leads) on an athlete’s ECG are **ALWAYS ABNORMAL** and mandate TTE/CMR workup for HCM!',
    incorrectOptionExplanations: {
      '0': 'A 24-year-old with normal coronaries, harsh Valsalva-louder murmur, and deep NARROW (<40 ms) Q waves with upright T waves has HCM, not atherosclerotic MI.',
      '1': 'Physiological septal q waves are tiny (<2 mm deep, <25% R-wave height, <30 ms wide) — deep >5 mm "dagger" Q waves are ALWAYS pathological!',
      '2': 'WPW causes short PR (<120 ms) and slurred wide QRS delta waves, not normal PR with narrow dagger Q waves.',
      '3': 'Correct: Deep (>3–5 mm) NARROW (<40 ms) "dagger" Q waves in I/aVL/V5–V6 reflect massive asymmetric septal depolarisation in HCM!',
      '4': 'LAFB produces tiny (<20 ms, <2 mm) q waves in I/aVL with marked left axis deviation <=−45°, never >5 mm deep dagger Q waves in V5–V6.',
    },
    pathophysiology:
      'Exuberant left-to-right depolarisation of a severely thickened asymmetric interventricular septum generates large, brief initial negative deflections (deep narrow "dagger" Q waves) in lateral leads.',
    clinicalManagementImplications:
      'Perform TTE, CMR, Holter, exercise stress test, HCM Risk-SCD calculation, genetic testing, and cascade first-degree family screening upon identifying HCM dagger Q waves.',
    examinationPearl:
      '**HCM "Dagger" Q Waves** = **DEEP (>3–5 mm) & NARROW (<40 ms)** in lateral/inferior leads (often with **UPRIGHT T waves**!) -> Caused by massive septal hypertrophy! (Post-MI Q waves = **WIDE >=40 ms** + inverted T waves!)',
    commonExaminationTrap:
      'Calling deep narrow lateral Q waves in a young adult "normal septal q waves" or "silent lateral MI" instead of recognising asymmetric septal HCM.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', section: 'HCM ECG diagnostic features — pseudoinfarction dagger Q waves' },
      { id: 'aha-acc-2024-hcm', section: 'Initial diagnostic evaluation and ECG findings in HCM' },
    ],
    structuredOverrides: {
      qrsMorphology: 'Deep (>5 mm) narrow (<40 ms) lateral "dagger" Q waves in I, aVL, V5–V6 -> asymmetric septal HCM.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-221',
    caseKey: 'ECG_019',
    ecgDomain: 'diagnosis',
    title: 'ECG Voltage-to-Mass Mismatch — Cardiac Amyloidosis (Low QRS Voltage Despite Thick "Hypertrophied" LV Walls on Echo!)',
    scenarioBody:
      'A 74-year-old man with bilateral **carpal tunnel syndrome**, lumbar spinal stenosis, and progressive HFpEF undergoes transthoracic echocardiography showing **marked concentric "LV hypertrophy" (septal and posterior wall thickness 17 mm!)** and apical-sparing ("cherry-on-top") longitudinal strain. Yet when you inspect his 12-lead ECG (sharply contrasting with the tall QRS voltages of true hypertensive LVH in linked ECG_019), you find **LOW limb-lead QRS voltage (<5 mm in every limb lead)** and **anterior pseudo-infarct Q waves in V1–V3** despite normal coronary arteries! What is this classic **ECG–Echo Voltage-to-Mass Discrepancy** and the non-invasive diagnostic pathway?',
    patientDemographics: '74-year-old male with carpal tunnel syndrome, 17 mm LV walls on TTE, yet LOW limb-lead ECG voltage (<5 mm)',
    medicalHistory: 'Bilateral carpal tunnel surgery 5 years ago, lumbar spinal stenosis, HFpEF, normal coronaries.',
    clinicalExamination: 'BP 108/68 mmHg (formerly hypertensive — now "normotensive" off meds!), elevated JVP, peripheral oedema.',
    investigations: [
      { parameter: 'ECG vs TTE Discrepancy', siValue: 'TTE: 17 mm concentric LV thickening + apical-sparing strain; ECG: Low limb voltage (<5 mm) + V1–V3 pseudo-infarct Q waves', flag: 'Critical' },
    ],
    options: [
      'True hypertensive LVH cured spontaneously by age',
      'Hypertrophic cardiomyopathy (sarcomeric MYBPC3 mutation)',
      'Anderson-Fabry disease (which classically shows SHORT PR + EXTREME HIGH LVH voltages!)',
      'Isolated constrictive pericarditis with normal 9 mm myocardial walls',
      '**Cardiac Amyloidosis (ATTR or AL)** — extracellular amyloid fibril infiltration thickens the LV walls WITHOUT adding electrically active myocytes, creating the pathognomonic **Voltage-to-Mass Mismatch (thick walls >=12–15 mm on echo + low/normal ECG voltage + anterior pseudo-infarct Q waves)**! Immediate workup MUST FIRST **exclude AL amyloidosis** (**serum free light chains + serum AND urine immunofixation electrophoresis** — NEVER rely on SPEP alone!) **BEFORE/ALONGSIDE 99mTc-PYP/DPD/HMDP bone scintigraphy** (Perugini Grade 2–3 uptake with NEGATIVE monoclonal protein diagnoses **ATTR-CM non-invasively without biopsy!**)!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'The **ECG–Echo Voltage-to-Mass Mismatch** (**thick LV walls >=14–17 mm on echo/CMR + LOW or disproportionately normal ECG QRS voltage + anterior V1–V3 pseudo-infarct Q waves**) is the #1 board clue to **Cardiac Amyloidosis** (plus classic red flags: **bilateral carpal tunnel syndrome, biceps tendon rupture [Popeye sign], lumbar spinal stenosis, autonomic orthostasis, spontaneous resolution of prior hypertension, and intolerance to beta-blockers/ACEi**)! **CRITICAL Diagnostic Rule (2023 ESC Cardiomyopathies / ASNC-SCMR Consensus)**:\n1. **ALWAYS check ALL THREE monoclonal protein tests FIRST**: **Serum Free Light Chains (kappa/lambda ratio) + Serum Immunofixation (SIFE) + Urine Immunofixation (UIFE)** (SPEP alone misses ~20–30% of AL amyloidosis!).\n2. If ALL THREE monoclonal tests are **NEGATIVE** AND **99mTc-PYP / DPD / HMDP scintigraphy** shows **Grade 2 or 3 cardiac uptake** -> **Non-invasive diagnosis of ATTR cardiac amyloidosis** (followed by **TTR gene sequencing** to separate wild-type ATTRwt from hereditary ATTRv, and treat with **tafamidis / acoramidis / vutrisiran**!).\n3. If **ANY monoclonal protein is POSITIVE**, scintigraphy CANNOT exclude AL amyloidosis (up to 20–40% of AL shows Grade 2–3 uptake!) -> **tissue biopsy with mass spectrometry** is MANDATORY!',
    incorrectOptionExplanations: {
      '0': 'Thick 17 mm walls with falling BP ("self-curing hypertension") and low ECG voltage is classic cardiac amyloidosis, NOT cured HTN!',
      '1': 'Sarcomeric HCM causes TRUE myocyte hypertrophy with TALL ECG voltages (not low voltage!).',
      '2': 'Anderson-Fabry disease classically shows SHORT PR interval + EXTREME HIGH LVH voltages (not low voltage!).',
      '3': 'Constrictive pericarditis does not produce 17 mm concentric LV wall thickening with apical-sparing strain.',
      '4': 'Correct: Cardiac Amyloidosis (voltage-to-mass mismatch + carpal tunnel + apical sparing) -> SFLC + SIFE + UIFE FIRST alongside 99mTc-PYP/DPD scintigraphy!',
    },
    pathophysiology:
      'Infiltration of the myocardial interstitium by electrically inert misfolded amyloid fibrils (ATTR or AL light chains) thickens LV walls while attenuating surface QRS voltage and creating pseudo-infarct Q waves.',
    clinicalManagementImplications:
      'Check **SFLC + SIFE + UIFE** (all three!) before interpreting 99mTc-PYP/DPD scan; avoid digoxin (binds amyloid fibrils -> toxicity!) and non-DHP CCBs (Class III harm!) in cardiac amyloidosis.',
    examinationPearl:
      '**Cardiac Amyloidosis Triad**: **Thick LV Walls (>=15 mm) + LOW ECG Voltage** (Voltage-to-Mass Mismatch!) + **Apical-Sparing ("Cherry-on-Top") Strain**! Diagnostic Mandatory Rule: **SFLC + SIFE + UIFE** MUST be negative before Grade 2–3 **99mTc-PYP/DPD** diagnoses ATTR non-invasively! **AVOID CCBs & Digoxin**!',
    commonExaminationTrap:
      'Ordering 99mTc-PYP scintigraphy WITHOUT Serum/Urine Immunofixation + Free Light Chains and misdiagnosing lethal AL amyloidosis as ATTR!',
    difficulty: 'Advanced',
    questionType: 'Most appropriate diagnostic test',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', section: 'Cardiac amyloidosis diagnostic algorithm — voltage-to-mass mismatch and SFLC/SIFE/UIFE' },
      { id: 'asnc-scmr-2019-amyloidosis-imaging', section: 'Non-invasive 99mTc-PYP/DPD diagnosis of ATTR amyloidosis' },
    ],
    structuredOverrides: {
      qrsMorphology: 'Low limb-lead QRS voltage (<5 mm) + V1–V3 pseudo-infarct Q waves despite 17 mm echo LV walls -> Cardiac Amyloidosis voltage-to-mass mismatch.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-222',
    caseKey: 'ECG_019',
    ecgDomain: 'diagnosis',
    title: 'Anderson-Fabry Disease vs PRKAG2 / Danon Glycogen Storage Phenocopies — Concentric LVH + SHORT PR Interval (Without Delta Wave!) & Low Native T1 on CMR',
    scenarioBody:
      'A 44-year-old man with unexplained severe **concentric LVH (wall thickness 16 mm)**, angiokeratomas around the bathing-trunk area, acroparesthesias since childhood, proteinuria, and progressive CKD has a resting 12-lead ECG (compare LVH in linked ECG_019) displaying **extreme LVH voltages with lateral strain**, **a markedly SHORT PR interval (102 ms) WITHOUT a delta wave**, and emerging right bundle branch block. Cardiac MRI demonstrates **strikingly LOW native myocardial T1 mapping** and **basal inferolateral mid-wall LGE**. What is the unifying diagnosis and specific genetic/enzymatic confirmation test?',
    patientDemographics: '44-year-old male with concentric LVH, short PR (102 ms, no delta wave), angiokeratomas, CKD, and LOW native T1 on CMR',
    medicalHistory: 'Childhood neuropathic hand/foot pain, hypohidrosis, angiokeratomas, proteinuria; maternal family history of kidney/heart disease.',
    clinicalExamination: 'BP 126/78 mmHg, HR 58 bpm, small dark red papules in bathing-trunk distribution, corneal verticillata on slit lamp.',
    investigations: [
      { parameter: 'ECG & CMR Tissue Mapping', siValue: 'Extreme LVH + short PR 102 ms (no delta wave); CMR: LOW native T1 (sphingolipid!) + basal inferolateral LGE', flag: 'Critical' },
    ],
    options: [
      'Cardiac ATTR amyloidosis (which shows HIGH native T1 and LOW ECG voltage)',
      'Hypertensive heart disease alone',
      'Classic sarcomeric MYH7 hypertrophic cardiomyopathy',
      '**Anderson-Fabry Disease (X-linked lysosomal alpha-galactosidase A deficiency — GLA gene)** — glycosphingolipid (Gb3) accumulation accelerates AV conduction (**short PR without delta wave**), drives massive concentric LVH, and produces the pathognomonic CMR signature of **LOW native T1 mapping** + **basal inferolateral LGE**! Confirm in men via **leukocyte/plasma alpha-galactosidase A enzyme activity** (and **GLA gene sequencing** — mandatory in women because female carriers can have normal enzyme levels!), and treat with **enzyme replacement therapy (agalsidase alfa/beta)** or **oral chaperone therapy (migalastat for amenable GLA mutations)**!',
      'Isolated Wolff-Parkinson-White syndrome requiring catheter ablation alone',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      '**HCM Phenocopies with LVH + SHORT PR Interval** are classic specialist board questions (**2023 ESC Cardiomyopathies Guidelines**):\n• **Anderson-Fabry Disease** (X-linked **GLA** mutation -> **alpha-galactosidase A** deficiency): Concentric LVH + **SHORT PR (no delta wave!)** + progressive AV/BBB block + **LOW native T1 on CMR** (fat/sphingolipid lowers T1 — contrasting with HIGH native T1 in amyloidosis & fibrosis!) + **basal inferolateral LGE** + angiokeratomas/acroparesthesias/cornea verticillata/CKD! **Testing trap**: In **MEN**, alpha-galactosidase A enzyme activity is diagnostic (<1–5%), whereas in **WOMEN** (random X-inactivation), enzyme activity is frequently normal -> **GLA genetic sequencing is MANDATORY in women**!\n• Contrast **PRKAG2** & **Danon (LAMP2)** syndromes: LVH + **TRUE pre-excitation (short PR WITH delta waves)** + early severe conduction disease/pacemaker need (Danon also has skeletal myopathy + intellectual disability + extreme TTE/ECG hypertrophy -> rapid transplant need!).',
    incorrectOptionExplanations: {
      '0': 'Amyloidosis has HIGH native T1 (and high ECV) + LOW ECG voltage — the exact opposite of Fabry’s LOW native T1 + EXTREME HIGH ECG voltage!',
      '1': 'Hypertension does not cause short PR, angiokeratomas, acroparesthesias, cornea verticillata, or low native T1 on CMR.',
      '2': 'Sarcomeric HCM shows normal/high native T1 and normal PR without systemic neuropathic/cutaneous/renal Fabry stigmata.',
      '3': 'Correct: Anderson-Fabry disease (X-linked GLA / alpha-galactosidase A deficiency) -> LVH + short PR (no delta wave) + LOW native T1 + basal inferolateral LGE -> ERT or migalastat!',
      '4': 'There is NO accessory pathway (no delta wave) — ablation would be useless and miss a treatable systemic storage disease!',
    },
    pathophysiology:
      'Lysosomal accumulation of globotriaosylceramide (Gb3) within cardiomyocytes, conduction tissue, and vascular endothelium shortens AV nodal delay (short PR), lowers CMR native T1, and causes concentric LVH and basal inferolateral fibrosis.',
    clinicalManagementImplications:
      'Screen unexplained adult concentric LVH (>13–15 mm) with short PR or low native T1 for Fabry disease (enzyme assay in men; GLA genetics in women) so disease-modifying ERT or migalastat can start before irreversible fibrosis develops.',
    examinationPearl:
      '**Anderson-Fabry Disease**: **Extreme LVH + SHORT PR (NO delta wave!) + LOW Native T1 on CMR + Basal Inferolateral LGE**! Men -> **alpha-Gal A enzyme**; Women -> **GLA gene sequencing** (enzyme can be normal!). Rx: **ERT** or **Migalastat** (amenable mutations)!',
    commonExaminationTrap:
      'Ruling out Anderson-Fabry disease in a female patient solely on a normal plasma alpha-galactosidase A enzyme level without performing GLA genetic sequencing!',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', section: 'Anderson-Fabry disease ECG (short PR + LVH), CMR low T1, and GLA diagnosis' },
    ],
    structuredOverrides: {
      prInterval: 'Short PR interval (102 ms) WITHOUT delta wave + extreme LVH voltages -> Anderson-Fabry disease red flag.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-223',
    caseKey: 'ECG_019',
    ecgDomain: 'diagnosis',
    title: 'Severe Aortic Stenosis with ECG LVH & Strain — Discordant Anterior ST Elevation Mimicking STEMI & Early Intervention Thresholds (ESC 2025 VHD)',
    scenarioBody:
      'A 71-year-old man with **severe calcific aortic stenosis** (AVA 0.72 cm², mean gradient 54 mmHg, Vmax 4.6 m/s, LVEF 58%) presents with exertional presyncope and chest tightness. His 12-lead ECG (compare linked ECG_019) shows **massive LVH voltages (S-V2 = 34 mm, R-V5 = 30 mm), deep asymmetric lateral strain (I, aVL, V5–V6)**, and **2.5 mm concave ST-segment elevation in V1–V3** (which is proportional to the giant 34 mm S waves: ST/S ratio = 7.3%, unchanged from 6 months ago, with flat mildly elevated hs-cTnT 21 -> 22 ng/L). What is the clinical interpretation of both the anterior ST elevation and his severe aortic stenosis management?',
    patientDemographics: '71-year-old male with symptomatic severe AS (Vmax 4.6 m/s), massive LVH + strain, and chronic proportional V1–V3 STE',
    medicalHistory: 'Known severe aortic stenosis; new exertional presyncope + angina; flat chronic hs-cTnT.',
    clinicalExamination: 'BP 118/78 mmHg, slow-rising parvus et tardus pulse, harsh late-peaking ejection systolic murmur radiating to carotids, absent A2.',
    investigations: [
      { parameter: 'ECG & TTE', siValue: 'Massive LVH + lateral strain + chronic proportional V1–V3 STE (ST/S 7.3%); AVA 0.72 cm², mean gradient 54 mmHg, Vmax 4.6 m/s', flag: 'Critical' },
    ],
    options: [
      'Activate immediate fibrinolysis for acute anterior STEMI',
      'Start high-dose sublingual nitroglycerin + hydralazine and defer valve intervention for 1 year',
      'Perform exercise treadmill stress test tomorrow to confirm symptoms',
      '**Discordant secondary ST elevation from severe LVH (NOT acute STEMI — unchanged baseline, ST/S <25%, flat troponin)**, while his **exertional presyncope + angina + severe AS (Vmax 4.6 m/s)** constitute an unequivocal **Class I indication for prompt Aortic Valve Intervention (TAVI or SAVR via Heart Team — 2025 ESC/EACTS VHD Guidelines!)**, and **exercise stress testing is strictly CONTRAINDICATED (Class III)** in symptomatic severe AS!',
      'Start high-dose beta-blocker and watchful waiting because LVEF is >50%',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Two classic cardiology board pitfalls tested together here:\n1. **Severe LVH Anterior ST Elevation Mimic**: Deep S waves (30–40 mm) in V1–V3 routinely create **2–4 mm concave discordant secondary ST elevation** (an **ST/S ratio <25%**, chronic and unchanged, with flat troponin -> NOT acute anterior STEMI!). Note that severe AS also causes subendocardial demand ischaemia (angina + mild chronic troponin elevation) even with normal coronaries!\n2. **Symptomatic Severe AS Management (2025 ESC/EACTS VHD Guidelines)**: Any classic symptom (angina, **syncope/presyncope**, dyspnoea/HF) in severe high-gradient AS (**AVA <=1.0 cm², MG >=40 mmHg, Vmax >=4.0 m/s**) is an urgent **Class I** indication for **TAVI or SAVR** (with **exercise stress testing strictly Class III** in symptomatic severe AS due to sudden death risk, and **vasodilators/nitrates used with extreme caution** due to fixed afterload hypotension)! Furthermore, per the **2025 ESC/EACTS VHD Guidelines** (incorporating **EARLY TAVR** & **AVATAR/RECOVERY**), even **asymptomatic** severe AS with Vmax >5.0 m/s, LVEF <55%, or high-risk ECG/BNP/early TAVI eligibility is increasingly referred earlier rather than delayed!',
    incorrectOptionExplanations: {
      '0': 'Proportional chronic concave V1–V3 STE opposite 34 mm S waves with flat troponin is LVH secondary repolarisation — fibrinolysis would be harmful and miss the true diagnosis of symptomatic severe AS.',
      '1': 'Aggressive vasodilators (nitrates/hydralazine) in severe AS with fixed outflow obstruction precipitate severe hypotension and coronary hypoperfusion; delaying AVR carries ~25–50% 1–2 year mortality!',
      '2': 'Exercise stress testing is strictly Class III (contraindicated!) in SYMPTOMATIC severe aortic stenosis!',
      '3': 'Correct: Proportional LVH secondary V1–V3 STE (not acute STEMI) + Class I prompt TAVI/SAVR for symptomatic severe AS (and Class III against exercise testing)!',
      '4': 'Once symptoms develop in severe AS, survival drops sharply (~2–3 years median) regardless of preserved LVEF — prompt valve replacement is Class I!',
    },
    pathophysiology:
      'Chronic severe pressure overload in calcific AS induces massive concentric LVH (high voltages + proportional discordant V1–V3 STE + lateral strain) and limits coronary perfusion reserve.',
    clinicalManagementImplications:
      'Always correlate anterior ST elevation with precordial S-wave depth (ST/S ratio) and prior ECGs in severe LVH, and refer symptomatic severe AS promptly to the Heart Team for TAVI/SAVR (age >=70–75 favouring TAVI per 2025 ESC/EACTS VHD, <70–75 low-risk favouring SAVR).',
    examinationPearl:
      'Severe LVH STEMI Mimic: Deep S waves in V1–V3 produce **proportional discordant concave STE (ST/S <25%)**! Symptomatic Severe AS -> **Class I Prompt TAVI/SAVR** & **Class III NO Exercise Stress Test**!',
    commonExaminationTrap:
      'Ordering an exercise stress test in a patient with severe aortic stenosis who ALREADY has exertional presyncope and angina!',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', section: 'Symptomatic severe aortic stenosis Class I intervention and Class III exercise test' },
      { id: 'acc-aha-2020-vhd', section: 'Management of severe symptomatic aortic stenosis' },
    ],
    structuredOverrides: {
      stSegmentAbnormalities: 'Chronic proportional discordant V1–V3 STE (ST/S 7.3%) + lateral strain in symptomatic severe AS -> NOT acute STEMI; Class I AVR.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-224',
    caseKey: 'ECG_019',
    ecgDomain: 'diagnosis',
    title: 'LVH in Complete LBBB — Why Standard LVH Voltage Criteria Fail & Modified Criteria (S-V2 + R-V6 / LA Abnormality)',
    scenarioBody:
      'A 69-year-old hypertensive man has **complete Left Bundle Branch Block (QRS 156 ms)** alongside tall R waves in V6 and very deep S waves in V2 (compare LVH voltages in linked ECG_019). Why do standard Sokolow-Lyon (S-V1 + R-V5/V6 >=35 mm) and routine ST-T strain criteria **lose specificity and reliability in the presence of complete LBBB**, and what ECG clues still favour underlying anatomical LVH?',
    patientDemographics: '69-year-old hypertensive male with complete LBBB (QRS 156 ms) and deep precordial S waves',
    medicalHistory: 'Hypertension, chronic complete LBBB; echocardiographic LV mass evaluation pending.',
    clinicalExamination: 'BP 154/90 mmHg, HR 68 bpm, S4 gallop.',
    investigations: [
      { parameter: '12-lead ECG in LBBB', siValue: 'Complete LBBB (QRS 156 ms) with S-V2 = 32 mm, R-V6 = 18 mm (S-V2 + R-V6 = 50 mm), prominent LA abnormality in V1', flag: 'High' },
    ],
    options: [
      'Complete LBBB eliminates all electrical voltages so any QRS >10 mm confirms LVH',
      'Standard Sokolow-Lyon >=35 mm achieves 99% specificity in LBBB without modification',
      'Discordant lateral T-wave inversion in LBBB always proves severe hypertensive LVH strain',
      'LBBB completely prevents anatomical LVH from ever developing',
      '**Delayed unopposed leftward LV depolarisation in LBBB inherently increases QRS amplitude and ALWAYS produces secondary discordant lateral ST-T depression/TWI** (mimicking LVH strain!) — therefore **standard LVH criteria are unreliable in LBBB**; echocardiography/CMR is required to quantify LV mass, while ECG clues that retain higher specificity for true LVH in LBBB include **left atrial abnormality (P terminal force in V1)**, **very high modified voltage thresholds (e.g. S-V2 + R-V6 >45 mm or R-aVL >11 mm)**, and **QRS >155–160 ms**!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'In **complete LBBB**, the right and left ventricles depolarise sequentially rather than simultaneously — removing normal right-ventricular electrical cancellation of left-ventricular forces! Consequently, **LBBB artificially amplifies QRS voltages** AND **inherently creates discordant ST-T inversions in I, aVL, V5–V6** (indistinguishable from LVH strain!). Therefore, per AHA/ACCF/HRS ECG Standardisation Guidelines, **do NOT diagnose LVH using standard Sokolow-Lyon/strain alone in LBBB** — rely on **echocardiography** for LV mass, though **left atrial abnormality in V1** + **extreme modified voltages (e.g. S-V2 + R-V6 >45 mm)** raise specificity!',
    incorrectOptionExplanations: {
      '0': 'Exact opposite: LBBB INCREASES (not eliminates) precordial QRS amplitudes by removing opposing RV cancellation forces.',
      '1': 'Standard Sokolow-Lyon suffers poor specificity in LBBB because LBBB itself inflates S-V1/V2 and R-V5/V6 amplitudes.',
      '2': 'Discordant lateral ST-T depression/TWI is a normal expected consequence of EVERY complete LBBB, with or without LVH.',
      '3': 'On the contrary, >75% of patients with LBBB actually have underlying structural heart disease or LVH — ECG alone just loses specificity to separate them.',
      '4': 'Correct: LBBB artificially amplifies voltages and creates mandatory discordant ST-T changes -> standard LVH criteria are unreliable; confirm LVH via TTE (LA abnormality & S-V2+R-V6 >45 mm are more specific clues)!',
    },
    pathophysiology:
      'Asynchronous delayed LV activation in LBBB eliminates opposing RV electrical cancellation and reverses transmural repolarisation polarity, mimicking both LVH voltage and strain.',
    clinicalManagementImplications:
      'Order transthoracic echocardiography (which is indicated in every newly diagnosed LBBB anyway!) to accurately measure LV wall thickness, mass index, and LVEF.',
    examinationPearl:
      '**LVH in LBBB Trap**: LBBB removes opposing RV cancellation -> artificially inflates QRS voltages + mandates discordant lateral TWI! Do NOT rely on standard Sokolow-Lyon/strain in LBBB — use **TTE** (clues: **LA abnormality** + **S-V2 + R-V6 >45 mm**)!',
    commonExaminationTrap:
      'Diagnosing "LVH with acute strain" solely from expected discordant lateral ST-T inversions in complete LBBB.',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'AHA/ACC',
    guidelineIds: [
      { id: 'aha-acc-2025-htn', section: 'Limitations of ECG LVH criteria in bundle branch block' },
    ],
    structuredOverrides: {
      qrsMorphology: 'Complete LBBB confounds standard LVH voltage/strain criteria; confirm LV mass on TTE (LA abnormality + S-V2+R-V6 >45 mm supportive).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-225',
    caseKey: 'ECG_019',
    ecgDomain: 'diagnosis',
    title: 'ECG Left Atrial Abnormality (P Mitrale / Morris Index) — High-Specificity Companion Marker of Hypertensive LVH & Diastolic Dysfunction',
    scenarioBody:
      'A 59-year-old man with hypertension and preserved LVEF (62%) has a 12-lead ECG (compare linked ECG_019) demonstrating borderline Sokolow-Lyon voltage (33 mm) alongside a **broad notched ("M-shaped") P wave of 130 ms duration in lead II** and a **deep, broad negative terminal deflection of the P wave in lead V1 measuring 1.5 mm deep × 60 ms wide (P-wave terminal force in V1 [PTFV1 / Morris Index] = −90 mm·ms, well beyond the −40 mm·ms threshold!)**. What cardiac abnormality does this P-wave signature represent, and what does it predict?',
    patientDemographics: '59-year-old hypertensive male with P wave 130 ms notched in II and PTFV1 = −90 mm·ms in V1',
    medicalHistory: 'Hypertension, Grade II diastolic dysfunction, enlarged left atrium (LAVI 44 mL/m²).',
    clinicalExamination: 'BP 150/92 mmHg, HR 70 bpm, audible S4 gallop.',
    investigations: [
      { parameter: 'P-wave indices (II & V1)', siValue: 'Lead II P duration 130 ms (notched); Lead V1 negative terminal P = 1.5 mm × 60 ms (PTFV1 = −90 mm·ms)', flag: 'High' },
    ],
    options: [
      'Isolated right atrial enlargement (P pulmonale)',
      'Complete sinus node arrest',
      'Benign athletic respiratory sinus arrhythmia',
      '**Left Atrial Abnormality (Left Atrial Enlargement / Interatrial Conduction Delay — "P Mitrale" & Positive Morris Index PTFV1 <= −40 mm·ms)** — earning **3 points on the Romhilt-Estes LVH score**, reflecting **chronically elevated LV filling pressures / diastolic dysfunction (or mitral valve disease)**, and serving as a powerful independent predictor of **incident atrial fibrillation, HFpEF, and cardioembolic stroke**!',
      'Diagnostic of acute right ventricular infarction',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      '**Left Atrial Abnormality (LAA)** is defined on 12-lead ECG by:\n1. **Lead II**: P-wave duration **>=120 ms** (often bifid/notched **"P mitrale"** with inter-peak separation >=40 ms).\n2. **Lead V1 (Morris Index / PTFV1)**: Negative terminal P-wave deflection **>=1 mm deep AND >=40 ms wide** (area **>=1 small box = 40 mm·ms** — here 1.5 mm × 60 ms = **90 mm·ms**!).\nBecause the left atrium lies **posteriorly** and depolarises **second**, LA enlargement/delay pulls the terminal half of the P wave **away from anterior lead V1** (creating the deep wide negative terminal deflection!). Clinically, LAA is often the **EARLIEST ECG marker of hypertensive target-organ damage** (scoring **3 full points** on Romhilt-Estes LVH!) and strongly predicts **new-onset AF, HFpEF, and ischaemic stroke**!',
    incorrectOptionExplanations: {
      '0': 'Right atrial enlargement (P pulmonale) produces TALL peaked P waves >=2.5 mm in lead II and a tall positive initial P deflection >=1.5 mm in V1.',
      '1': 'Distinct sinus P waves are clearly present.',
      '2': 'PTFV1 of −90 mm·ms with 130 ms notched P wave in II is pathological left atrial abnormality, not benign sinus arrhythmia.',
      '3': 'Correct: Left Atrial Abnormality (P mitrale >=120 ms in II + Morris Index PTFV1 >=40 mm·ms in V1) -> 3 points on Romhilt-Estes LVH, reflects diastolic dysfunction, and predicts AF/stroke!',
      '4': 'RV infarction alters V4R ST segments, not chronic left atrial terminal P-wave force in V1.',
    },
    pathophysiology:
      'Elevated LV end-diastolic pressure from hypertensive LVH/diastolic stiffness dilates and fibroses the posterior left atrium, prolonging interatrial conduction (Bachmann bundle) and deepening the posterior terminal P vector in V1.',
    clinicalManagementImplications:
      'Recognise abnormal PTFV1 (Morris Index) as an early marker of hypertensive diastolic dysfunction and atrial cardiopathy — intensify BP control and screen vigilantly for paroxysmal AF!',
    examinationPearl:
      '**Left Atrial Abnormality (Morris Index)** = **Lead V1 negative terminal P >=1 small box** (**>=1 mm deep × >=40 ms wide = >=40 mm·ms**) + **Lead II P >=120 ms ("P mitrale")**! Scores **3 points** on Romhilt-Estes LVH and strongly predicts **AF & stroke**!',
    commonExaminationTrap:
      'Ignoring P-wave morphology in lead V1 when Sokolow-Lyon voltage is borderline (33 mm) and missing clear hypertensive atrial/ventricular remodelling.',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2024-htn', section: 'Hypertension-mediated organ damage — LVH and left atrial remodelling' },
      { id: 'esc-2024-af', section: 'Atrial cardiomyopathy and risk factors for incident AF' },
    ],
    structuredOverrides: {
      pWaveMorphology: 'Left atrial abnormality: notched P wave 130 ms in II ("P mitrale") + V1 negative terminal deflection 1.5 mm × 60 ms (Morris Index −90 mm·ms).',
    },
  }),
];
