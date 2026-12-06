import { buildExpansionEcgQuestion } from './ecgExpansionHelpers.ts';
import type { CardiologyEcgQuestionRecord } from '../../../src/types/ecg.ts';

/**
 * Phase 7B ECG Masterclass Expansion — Batch 04 (15 questions: ECG-EXP-046 to ECG-EXP-060)
 * Cases covered: ECG_004 (3 questions -> 12/12) & ECG_005 (12 questions -> 12/12)
 * Difficulty balance: 3 Foundation, 7 Advanced, 5 Specialist
 * Option balance: [3, 3, 3, 3, 3] across indices 0–4
 */
export const ECG_EXPANSION_BATCH_04: CardiologyEcgQuestionRecord[] = [
  buildExpansionEcgQuestion({
    id: 'ECG-EXP-046',
    caseKey: 'ECG_004',
    ecgDomain: 'diagnosis',
    title: 'AF with T-Wave Inversion in V1–V4 & S1Q3T3 — Acute Pulmonary Embolism vs NSTE-ACS',
    scenarioBody:
      'A 63-year-old woman 12 days after total knee replacement develops sudden-onset dyspnoea, pleuritic chest pain, and new-onset atrial fibrillation at 126 bpm (compare linked AF repolarisation trace). Her 12-lead ECG reveals new T-wave inversions simultaneously across the right precordial leads (V1–V4) AND the inferior leads (II, III, aVF), plus a new incomplete RBBB and S1Q3T3 pattern. What diagnosis carries the highest specificity for simultaneous T-wave inversions in V1–V4 AND lead III?',
    patientDemographics: '63-year-old female 12 days post-knee arthroplasty with acute dyspnoea',
    medicalHistory: 'Total knee replacement 12 days ago; stopped prophylactic LMWH early.',
    clinicalExamination: 'HR 126 bpm irregular, BP 104/66 mmHg, RR 26/min, SpO2 88% on room air, swollen right calf.',
    investigations: [
      { parameter: 'ECG T-wave inversions', siValue: 'Simultaneous TWI in V1–V4 AND lead III (with S1Q3T3)', flag: 'Critical' },
      { parameter: 'Bedside echo', siValue: 'Dilated RV with McConnell sign and D-shaped septum', flag: 'Critical' },
    ],
    options: [
      'Acute pulmonary embolism with right ventricular pressure overload (strain)',
      'Isolated left circumflex NSTEMI',
      'Benign non-specific repolarisation of new-onset AF',
      'Hyperkalaemia',
      'Hypertrophic cardiomyopathy',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Simultaneous T-wave inversions in the anterior/right precordial leads (V1–V4) AND the inferior leads (especially lead III) has >90% specificity for acute pulmonary embolism over ACS (where TWI is typically confined to one coronary territory). Paired with post-orthopaedic immobility, hypoxia, new AF, incomplete RBBB, and RV dilation on echo, this is classic acute PE with RV strain.',
    incorrectOptionExplanations: {
      '0': 'Correct: simultaneous TWI in V1–V4 + III (with hypoxia, post-op state, and RV dilation) is highly specific for acute PE with RV strain.',
      '1': 'LCx ischaemia involves lateral (I, aVL, V5–V6) or posterior (V1–V3 ST depression) leads, not simultaneous V1–V4 + III TWI with RV dilation.',
      '2': 'Deep V1–V4 + III TWI with hypoxia and McConnell sign reflects acute RV pressure overload, not benign AF repolarisation.',
      '3': 'Hyperkalaemia produces tall peaked T waves, not simultaneous V1–V4 + III TWI.',
      '4': 'HCM produces lateral LVH voltage + V4–V6 TWI, not acute post-op hypoxia with RV strain.',
    },
    pathophysiology:
      'Sudden rise in pulmonary vascular resistance causes acute RV dilation, subendocardial RV ischaemia, and catecholamine surge, producing right precordial (V1–V4) and inferior (lead III) T-wave inversions and atrial stretch triggering AF.',
    clinicalManagementImplications:
      'Start immediate therapeutic anticoagulation (UFH or LMWH) without delaying for imaging in high clinical probability, confirm with CTPA, and risk-stratify using ESC 2019 Acute PE criteria (RV dysfunction + troponin = intermediate-high risk).',
    examinationPearl:
      'Simultaneous T-wave inversions in BOTH V1–V4 AND lead III = think Acute Pulmonary Embolism (far more sensitive than S1Q3T3 and >90% specific vs ACS!).',
    commonExaminationTrap:
      'Ruling out PE because S1Q3T3 is absent (S1Q3T3 occurs in only ~15–20% of PEs), or mistaking V1–V4 TWI in acute PE for Wellens LAD syndrome.',
    difficulty: 'Advanced',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2019-acute-pe', section: 'ECG markers of RV strain and diagnostic strategy in acute PE' }],
    structuredOverrides: {
      tWaveAbnormalities: 'Simultaneous T-wave inversions in V1–V4 and lead III signify acute RV strain in pulmonary embolism.',
    },
    categoryOverride: 'Pulmonary hypertension',
    subcategoryOverride: 'Acute Pulmonary Embolism & Right Ventricular Strain ECG',
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-047',
    caseKey: 'ECG_004',
    ecgDomain: 'management',
    title: 'AF with Concomitant Mechanical Mitral Valve — Strict Contraindication to DOACs',
    scenarioBody:
      'A 64-year-old woman with permanent atrial fibrillation (linked ECG) and a St Jude mechanical bileaflet mitral valve implanted 8 years ago asks whether she can switch from warfarin to apixaban to avoid INR monitoring. According to the 2024 ESC AF Guidelines and 2025 ESC/EACTS VHD Guidelines, what is the evidence-based recommendation?',
    patientDemographics: '64-year-old female with AF and mechanical mitral prosthesis',
    medicalHistory: 'Mechanical bileaflet mitral valve (target INR 3.0), permanent AF, stable INR control.',
    clinicalExamination: 'Crisp metallic S1 click, BP 124/74 mmHg, HR 72 bpm irregular.',
    investigations: [
      { parameter: 'INR', siValue: '2.9', referenceRange: '2.5–3.5 (mitral mechanical)', flag: 'Normal' },
    ],
    options: [
      'Switch to apixaban 5 mg twice daily because RE-ALIGN only studied dabigatran',
      'DOACs are strictly CONTRAINDICATED (Class III: Harm) in patients with mechanical heart valves (RE-ALIGN and PROACT Xa trials showed excess valve thrombosis/stroke); maintain VKA (warfarin) with target INR 3.0',
      'Switch to rivaroxaban 20 mg daily plus aspirin 75 mg daily',
      'Stop anticoagulation and implant a percutaneous left atrial appendage occluder',
      'Lower warfarin target INR to 1.5–2.0 because bileaflet valves have minimal thrombogenicity',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Both RE-ALIGN (dabigatran vs warfarin in mechanical valves) and PROACT Xa (apixaban vs warfarin in On-X mechanical aortic valves) were terminated early due to significantly higher thromboembolic / valve thrombosis events with DOACs. Therefore, ALL DOACs are strictly Class III (Harm / Contraindicated) in mechanical heart valves (and also in moderate-to-severe rheumatic mitral stenosis — INVICTUS trial!). Lifelong VKA (warfarin) is mandatory.',
    incorrectOptionExplanations: {
      '0': 'PROACT Xa specifically proved apixaban is inferior/harmful in mechanical valves; NO DOAC may be used.',
      '1': 'Correct: lifelong VKA (warfarin) is mandatory; all DOACs are Class III Harm in mechanical prosthetic valves.',
      '2': 'Rivaroxaban is likewise strictly contraindicated in mechanical prosthetic valves.',
      '3': 'LAA occlusion does NOT prevent catastrophic mechanical mitral valve leaflet thrombosis.',
      '4': 'Mechanical mitral valves have high thrombogenicity and require a higher INR target (typically 3.0, range 2.5–3.5 in ESC/EACTS 2025 VHD guidelines).',
    },
    pathophysiology:
      'Contact-pathway activation (Factor XII/XI) on synthetic mechanical valve surfaces overwhelms single-target Factor Xa or thrombin inhibition at tolerable DOAC doses, whereas VKA depletes multiple factors (II, VII, IX, X) across both intrinsic and extrinsic cascades.',
    clinicalManagementImplications:
      'Counsel the patient to continue warfarin strictly (target INR 3.0; consider INR self-monitoring to improve TTR) and remember the ONLY TWO absolute contraindications to DOACs in AF: (1) Mechanical heart valves, (2) Moderate-to-severe rheumatic mitral stenosis.',
    examinationPearl:
      'Absolute DOAC contraindications in AF (Warfarin ONLY, Class III Harm for DOACs): (1) Mechanical heart valves (RE-ALIGN, PROACT Xa), (2) Moderate-to-severe rheumatic mitral stenosis (INVICTUS)! Bioprosthetic valves and TAVI CAN use DOACs!',
    commonExaminationTrap:
      'Thinking apixaban is safe for mechanical valves or conversely withholding DOACs from a patient with a bioprosthetic valve or TAVI (>3 months post-implant).',
    difficulty: 'Foundation',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2024-af', section: 'Anticoagulation in mechanical valves and mitral stenosis' },
      { id: 'esc-eacts-2025-vhd', section: 'Antithrombotic therapy for mechanical prostheses' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Continue warfarin (target INR 3.0); DOACs are strictly contraindicated (Class III Harm).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-048',
    caseKey: 'ECG_004',
    ecgDomain: 'measurement',
    title: 'Differentiating Coarse Atrial Fibrillation from Atrial Flutter — Lead V1 vs Inferior Lead Pitfall',
    scenarioBody:
      'A 68-year-old man has an irregularly irregular ECG (linked AF recording concept) where lead V1 shows prominent, somewhat regular-appearing atrial waves at ~400/min, leading a trainee to misclassify the rhythm as atrial flutter. However, across the simultaneous inferior leads (II, III, aVF) the atrial baseline is completely chaotic with varying amplitude, morphology, and cycle length (<200 ms) and no consistent sawtooth pattern. What distinguishes coarse AF ("fib-flutter") from true atrial flutter?',
    patientDemographics: '68-year-old male with irregular atrial arrhythmia',
    medicalHistory: 'Hypertension, enlarged left atrium (LAVI 46 mL/m²).',
    clinicalExamination: 'HR 86 bpm irregularly irregular, BP 130/78 mmHg.',
    investigations: [
      { parameter: 'Lead V1 atrial deflection rate', siValue: '~400/min, variable cycle length', flag: 'High' },
      { parameter: 'Leads II, III, aVF baseline', siValue: 'Chaotic, non-uniform fibrillatory waves', flag: 'High' },
    ],
    options: [
      'True atrial flutter requires an atrial rate >450/min with variable wave morphology in every lead',
      'Coarse AF often shows organized-looking deflections in V1 (>350/min with variable morphology/cycle length across leads), whereas true typical atrial flutter demonstrates uniform, constant-cycle-length sawtooth waves (~250–320/min, typically ~300/min) across leads II, III, aVF and upright discrete waves in V1',
      'Any patient with coarse AF in V1 is cured by simple cavotricuspid isthmus (CTI) ablation alone',
      'Coarse AF has zero stroke risk and does not require anticoagulation',
      'Lead V1 alone is always superior to leads II, III, and aVF for confirming typical flutter',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Coarse atrial fibrillation frequently produces prominent pseudo-regular deflections in lead V1 (nearest the right atrium), a classic trap termed "pseudo-flutter". However, inspecting ALL 12 leads simultaneously reveals atrial rates >350/min with beat-to-beat variation in cycle length and amplitude and NO constant sawtooth wave in II, III, aVF. True typical CTI flutter maintains a rock-steady atrial rate (~250–320/min) with uniform morphology in every cycle.',
    incorrectOptionExplanations: {
      '0': 'Typical atrial flutter has an atrial rate of ~250–320/min (not >450/min) with completely uniform morphology.',
      '1': 'Correct: coarse AF mimics flutter in V1, but multi-lead inspection shows rates >350/min and non-uniform morphology, distinguishing it from uniform ~300/min flutter.',
      '2': 'CTI ablation cures typical atrial flutter (>90% success) but does NOT cure atrial fibrillation (which requires pulmonary vein isolation).',
      '3': 'Both AF and atrial flutter carry identical thromboembolic risk and identical CHA2DS2-VA anticoagulation rules.',
      '4': 'Always inspect simultaneous inferior leads (II, III, aVF) AND V1 together to avoid being fooled by coarse AF in V1.',
    },
    pathophysiology:
      'Large fibrillatory wavelets in a remodelled atrium can briefly organise locally near the right atrial free wall under lead V1 while the left atrium remains completely chaotic.',
    clinicalManagementImplications:
      'Avoid using the imprecise term "fib-flutter" to guide ablation strategy: coarse AF requires pulmonary vein isolation (not isolated CTI ablation), while anticoagulation is identical for both.',
    examinationPearl:
      'Never call a rhythm "atrial flutter" from lead V1 alone! Check II, III, aVF: uniform constant cycle length (~300/min) = Flutter; >350/min varying amplitude/cycle across leads = Coarse AF.',
    commonExaminationTrap:
      'Scheduling a patient with coarse AF for isolated CTI flutter ablation instead of AF pulmonary vein isolation.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2024-af', section: 'ECG differentiation of coarse AF and atrial flutter' },
      { id: 'esc-2019-svt', section: 'Typical cavotricuspid isthmus atrial flutter ECG criteria' },
    ],
    structuredOverrides: {
      pWaveMorphology: 'Inspect simultaneous II/III/aVF and V1: coarse AF (>350/min, variable) vs typical flutter (~300/min, uniform sawtooth).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-049',
    caseKey: 'ECG_005',
    ecgDomain: 'diagnosis',
    title: 'Typical Counterclockwise vs Clockwise Cavotricuspid Isthmus Atrial Flutter — Polarity Signature',
    scenarioBody:
      'A 64-year-old man presents with persistent palpitations and a 12-lead ECG demonstrating classic typical atrial flutter (linked recording) with an atrial rate of 290/min, continuous undulating sawtooth flutter waves WITHOUT an isoelectric baseline in leads II, III, and aVF (deeply negative downward deflections), and upright positive flutter deflections in lead V1 (negative in V6). Which macro-re-entrant circuit direction produces this exact ECG polarity?',
    patientDemographics: '64-year-old male with typical atrial flutter',
    medicalHistory: 'Hypertension, mild COPD, recurrent palpitations for 4 months.',
    clinicalExamination: 'BP 130/78 mmHg, HR 145 bpm regular.',
    investigations: [
      { parameter: 'Atrial flutter rate', siValue: '290/min (cycle length 207 ms)', flag: 'High' },
      { parameter: 'Inferior leads (II, III, aVF) F-waves', siValue: 'Deeply negative sawtooth, no flat baseline', flag: 'High' },
      { parameter: 'Lead V1 F-waves', siValue: 'Positive (upright)', flag: 'High' },
    ],
    options: [
      'Counterclockwise cavotricuspid isthmus (CTI)-dependent right atrial flutter (90% of typical flutter cases)',
      'Clockwise (reverse typical) CTI-dependent right atrial flutter',
      'Left atrial perimitral atypical atrial flutter originating around the left superior pulmonary vein',
      'Atrioventricular nodal re-entrant tachycardia (typical slow-fast AVNRT)',
      'Sinus tachycardia with first-degree AV block',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Typical COUNTERCLOCKWISE CTI-dependent atrial flutter (viewed from the LAO projection around the tricuspid annulus) ascends the interatrial septum and descends the right atrial free wall, activating the left atrium from inferior-to-superior. This produces the hallmark negative sawtooth flutter waves in leads II, III, and aVF (with NO isoelectric baseline), POSITIVE flutter waves in V1, and negative flutter waves in V6.',
    incorrectOptionExplanations: {
      '0': 'Correct: negative sawtooth in II/III/aVF + positive in V1 + negative in V6 = typical counterclockwise CTI-dependent flutter.',
      '1': 'Clockwise (reverse typical) CTI flutter reverses the polarity: POSITIVE (notched) flutter waves in II, III, aVF and NEGATIVE flutter waves in V1.',
      '2': 'Atypical left atrial flutter (e.g. post-AF ablation or mitral surgery) usually has positive waves across V1–V6, lower amplitude in inferior leads, and often isoelectric segments.',
      '3': 'AVNRT has a 1:1 atrial-to-ventricular relationship without continuous 290/min sawtooth waves.',
      '4': 'Sinus tachycardia exhibits discrete upright P waves in II/III/aVF separated by flat baselines.',
    },
    pathophysiology:
      'The macro-re-entrant wavefront circles the tricuspid annulus bounded posteriorly by the crista terminalis/Eustachian ridge, passing through the slow-conducting cavotricuspid isthmus between the tricuspid valve and inferior vena cava.',
    clinicalManagementImplications:
      'Catheter ablation of the cavotricuspid isthmus (creating bidirectional CTI conduction block) is Class I recommended with >90–95% single-procedure cure rate for symptomatic recurrent typical flutter (and Class IIa even after the first symptomatic episode).',
    examinationPearl:
      'Typical Counterclockwise CTI Flutter: Negative sawtooth in II/III/aVF + Positive in V1 + Negative in V6! Reverse (Clockwise) CTI Flutter: Positive in II/III/aVF + Negative in V1!',
    commonExaminationTrap:
      'Assuming positive inferior flutter waves automatically mean "left atrial atypical flutter" without remembering clockwise CTI-dependent right atrial flutter.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2019-svt', section: 'Typical cavotricuspid isthmus-dependent atrial flutter' }],
    structuredOverrides: {
      pWaveMorphology: 'Negative sawtooth F-waves in II/III/aVF + positive F-waves in V1 = typical counterclockwise CTI flutter.',
      nextManagementStep: 'Rate control, CHA2DS2-VA anticoagulation, and offer Class I CTI catheter ablation.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-050',
    caseKey: 'ECG_005',
    ecgDomain: 'diagnosis',
    title: 'Regular Narrow-Complex Tachycardia at 150 bpm — Unmasking 2:1 Atrial Flutter with Vagal/Adenosine',
    scenarioBody:
      'A 66-year-old man presents with a regular narrow-complex tachycardia at EXACTLY 148 bpm (QRS 88 ms). Every alternate flutter wave is buried inside the QRS complex or T wave, making the rhythm look like sinus tachycardia or AVNRT at first glance (compare linked atrial flutter recording). You administer IV adenosine 6 mg while running a continuous 12-lead rhythm strip. What diagnostic response confirms 2:1 atrial flutter rather than AVNRT or AVRT?',
    patientDemographics: '66-year-old male with regular narrow-complex tachycardia at 148 bpm',
    medicalHistory: 'Hypertension, prior heavy alcohol intake, sudden-onset persistent palpitations.',
    clinicalExamination: 'BP 126/78 mmHg, HR 148 bpm strictly regular.',
    investigations: [
      { parameter: 'Ventricular rate', siValue: '148 bpm strictly regular', flag: 'High' },
    ],
    options: [
      'Abrupt permanent termination of the tachycardia into sinus rhythm with a single pause',
      'Transient high-grade AV block (e.g. 4:1 or 6:1 conduction) exposing continuous uninterrupted sawtooth atrial flutter waves at ~296/min in leads II, III, and aVF without terminating the atrial circuit',
      'Acceleration of the ventricular rate to 300 bpm with polymorphic ventricular fibrillation',
      'Complete flattening of both atrial and ventricular activity for 30 seconds',
      'Conversion of the narrow QRS into permanent complete left bundle branch block',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'A regular narrow-complex tachycardia at ~150 bpm (135–160 bpm) is 2:1 atrial flutter until proven otherwise! Because the flutter macro-re-entrant circuit resides solely in the atrium (independent of the AV node), IV adenosine transiently blocks AV nodal conduction without stopping the atrial circuit — cleanly unveiling continuous sawtooth flutter waves at ~300/min on the continuous 12-lead strip.',
    incorrectOptionExplanations: {
      '0': 'Abrupt termination into sinus rhythm occurs in AV-node-dependent re-entry (AVNRT or orthodromic AVRT), NOT atrial flutter.',
      '1': 'Correct: transient AV block during adenosine exposes the underlying ~300/min sawtooth flutter waves without terminating the atrial macro-re-entry.',
      '2': 'Adenosine-induced acceleration into VF occurs in pre-excited AF (WPW), not narrow-complex 2:1 typical flutter.',
      '3': 'Adenosine blocks the AV node briefly (few seconds); atrial flutter waves continue uninterrupted throughout.',
      '4': 'Adenosine does not produce permanent LBBB.',
    },
    pathophysiology:
      'Adenosine activates A1 receptors in the AV node (opening IK,Ado potassium channels and hyperpolarising nodal cells), creating transient high-grade AV block while leaving right atrial macro-re-entry unaffected.',
    clinicalManagementImplications:
      'Always record a continuous 12-lead strip (not a single lead!) during vagal manoeuvres or adenosine administration so inferior sawtooth waves are unmistakably documented.',
    examinationPearl:
      'Regular narrow-complex tachycardia at ~150 bpm = 2:1 Atrial Flutter until proven otherwise! Adenosine exposes the sawtooth F-waves (unlike AVNRT/AVRT which terminate).',
    commonExaminationTrap:
      'Giving adenosine without recording a continuous 12-lead ECG strip, missing the brief 3-second diagnostic window of unveiled sawtooth flutter waves.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2019-svt', section: 'Diagnostic use of adenosine in regular narrow-complex tachycardia' },
      { id: 'acc-aha-hrs-2015-svt', section: 'Acute evaluation of regular SVT' },
    ],
    structuredOverrides: {
      rhythm: '2:1 atrial flutter (atrial rate ~296/min, ventricular rate 148 bpm) unveiled during transient adenosine AV block.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-051',
    caseKey: 'ECG_005',
    ecgDomain: 'management',
    title: 'Class IC "1:1 Atrial Flutter" Catastrophe — Why Flecainide Requires Concomitant AV Nodal Blockade',
    scenarioBody:
      'A 55-year-old man with paroxysmal atrial fibrillation and a structurally normal heart is started on flecainide 100 mg twice daily WITHOUT a concomitant beta-blocker or non-dihydropyridine calcium channel blocker. One week later, he collapses with a regular WIDE-complex tachycardia at 220 bpm and BP 78/48 mmHg. Review of his telemetry shows conversion of AF into slowed atrial flutter (atrial rate slowed from 300 to 220/min) conducting 1:1 through the AV node with rate-related aberrancy (compare linked atrial flutter recording). What caused this life-threatening proarrhythmia?',
    patientDemographics: '55-year-old male on flecainide monotherapy presenting with 220 bpm WCT',
    medicalHistory: 'Paroxysmal AF, structurally normal heart; started flecainide monotherapy without AV nodal blocker.',
    clinicalExamination: 'BP 78/48 mmHg, HR 220 bpm regular, presyncopal, diaphoretic.',
    investigations: [
      { parameter: 'Tachycardia rate & QRS', siValue: '220 bpm regular, QRS 156 ms (use-dependent widening)', flag: 'Critical' },
    ],
    options: [
      'Flecainide organised AF into slower atrial flutter (~220/min) that fell below the AV nodal refractory cutoff, permitting rapid 1:1 AV conduction with severe use-dependent QRS widening ("IC flutter")',
      'Flecainide induced complete AV block with a slow junctional escape',
      'Flecainide caused severe hyperkalaemia and sine-wave bradycardia',
      'Flecainide triggered pure sinus tachycardia via beta-1 agonism',
      'Flecainide caused benign Ashman phenomenon at 70 bpm',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Class IC agents (flecainide, propafenone) slow atrial conduction velocity, frequently converting AF into organised atrial flutter with a SLOWER atrial rate (e.g. 200–240/min instead of 300/min). Without an AV nodal blocker, the AV node can conduct 220/min in a 1:1 ratio — and use-dependent Na+-channel blockade at 220 bpm dramatically widens the QRS ("IC flutter"), closely mimicking VT and causing cardiogenic shock! Therefore, Class IC agents MUST ALWAYS be paired with an AV nodal blocker (beta-blocker, verapamil, or diltiazem).',
    incorrectOptionExplanations: {
      '0': 'Correct: Class IC slows atrial flutter from ~300 to ~220/min enabling 1:1 AV conduction with marked use-dependent QRS widening ("IC flutter").',
      '1': 'This is rapid 1:1 conduction at 220 bpm, not AV block.',
      '2': 'While severe flecainide overdose causes wide QRS, the classic mechanism here is 1:1 IC flutter due to omitted AV nodal blockade.',
      '3': 'Flecainide has no beta-1 agonist activity.',
      '4': 'Ashman phenomenon occurs in irregular AF with long–short cycles, not regular 220 bpm shock.',
    },
    pathophysiology:
      'Atrial flutter at 300/min normally forces physiological 2:1 AV block (ventricular rate 150 bpm); slowing the atrial flutter rate to 210–230/min via Class IC Na+ blockade paradoxically allows EVERY flutter beat through the unblocked AV node (ventricular rate jumps from 150 -> 220 bpm!).',
    clinicalManagementImplications:
      'Immediate synchronised DC cardioversion (BP 78/48 mmHg), discontinue flecainide (consider IV sodium bicarbonate if severe QRS toxicity persists), and ALWAYS co-prescribe a beta-blocker or diltiazem/verapamil whenever using Class IC drugs.',
    examinationPearl:
      '"IC Flutter" Trap: NEVER prescribe Flecainide or Propafenone without an AV nodal blocker! Slowing flutter from 300 -> 220/min paradoxically JUMPS the ventricular rate from 150 (2:1) to 220 (1:1) with giant wide QRS mimicking VT!',
    commonExaminationTrap:
      'Diagnosing 1:1 IC flutter as "VT" and giving IV lidocaine or procainamide (another Na+-channel blocker), which worsens Na+-channel toxicity instead of cardioverting.',
    difficulty: 'Specialist',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2024-af', section: 'Mandatory AV nodal blockade with Class IC antiarrhythmics' },
      { id: 'esc-2019-svt', section: 'Management of 1:1 atrial flutter on Class IC drugs' },
    ],
    structuredOverrides: {
      rhythm: '1:1 atrial flutter ("IC flutter") at 220 bpm with use-dependent QRS widening.',
      nextManagementStep: 'Immediate synchronised DC cardioversion; stop flecainide; always co-prescribe AV nodal blocker with Class IC agents.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-052',
    caseKey: 'ECG_005',
    ecgDomain: 'management',
    title: 'Anticoagulation & Catheter Ablation in Typical Atrial Flutter — Post-Ablation AF Surveillance',
    scenarioBody:
      'A 68-year-old man with hypertension, diabetes, and prior TIA (CHA2DS2-VA = 4) undergoes successful cavotricuspid isthmus (CTI) catheter ablation for recurrent typical atrial flutter (linked ECG), achieving confirmed bidirectional CTI conduction block. Three months post-ablation he feels completely well with no palpitations and sinus rhythm on clinic ECG. He asks to stop apixaban permanently. According to the 2024 ESC AF Guidelines and 2019 ESC SVT Guidelines, what is the correct recommendation?',
    patientDemographics: '68-year-old male 3 months post-successful CTI flutter ablation',
    medicalHistory: 'Hypertension, diabetes, prior TIA (CHA2DS2-VA = 4); bidirectional CTI block achieved.',
    clinicalExamination: 'Sinus rhythm 66 bpm, BP 126/74 mmHg, asymptomatic.',
    investigations: [
      { parameter: 'CHA2DS2-VA score', siValue: '4 (Age 65–74 + HTN + DM + prior TIA)', flag: 'High' },
    ],
    options: [
      'Stop apixaban immediately because CTI ablation cures typical atrial flutter in >95% of cases and eliminates stroke risk',
      'Continue lifelong oral anticoagulation (apixaban) guided by CHA2DS2-VA = 4, because up to 30–50% of patients with isolated typical flutter subsequently develop silent or clinical atrial fibrillation',
      'Switch apixaban to aspirin 75 mg daily after 3 months of sinus rhythm',
      'Continue apixaban only if a 24-hour Holter monitor detects recurrent flutter',
      'Stop apixaban because atrial flutter has one-tenth the thromboembolic risk of atrial fibrillation',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Atrial flutter carries substantial thromboembolic risk and is anticoagulated identically to AF using CHA2DS2-VA. Crucially, even after a 100% technically successful CTI ablation, 30–50% of patients develop clinically overt or silent atrial fibrillation over the following 3–5 years due to shared underlying atrial cardiomyopathy. Therefore, patients with high stroke risk (CHA2DS2-VA >=2, especially prior TIA!) MUST continue lifelong OAC.',
    incorrectOptionExplanations: {
      '0': 'CTI ablation eliminates the CTI flutter circuit, NOT the underlying atrial myopathy or future AF/stroke risk.',
      '1': 'Correct: continue lifelong DOAC based on CHA2DS2-VA = 4 (and prior TIA) because of high subsequent AF incidence post-CTI ablation.',
      '2': 'Aspirin is ineffective for cardioembolic stroke prevention in AF/flutter.',
      '3': 'A single normal 24-hour Holter cannot exclude paroxysmal silent AF.',
      '4': 'Anticoagulation indications for atrial flutter are IDENTICAL to atrial fibrillation in both ESC and ACC/AHA guidelines.',
    },
    pathophysiology:
      'Typical CTI flutter and AF share common structural atrial remodelling (stretch, fibrosis, autonomic triggers); eliminating the right atrial isthmus unmasks or permits subsequent left atrial pulmonary vein-triggered AF.',
    clinicalManagementImplications:
      'Maintain lifelong apixaban (CHA2DS2-VA 4) and counsel the patient on symptom awareness and periodic rhythm surveillance for incident AF.',
    examinationPearl:
      'Two golden rules of Atrial Flutter: (1) Anticoagulate IDENTICALLY to AF; (2) Even after curative CTI ablation, DO NOT stop DOAC when CHA2DS2-VA >=2 because 30–50% develop subsequent AF!',
    commonExaminationTrap:
      'Stopping oral anticoagulation 3 months after successful CTI ablation in a high-CHA2DS2-VA patient because "flutter is cured".',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2019-svt', section: 'Post-CTI ablation anticoagulation and subsequent AF risk' },
      { id: 'esc-2024-af', section: 'Long-term anticoagulation after catheter ablation' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Continue lifelong apixaban (CHA2DS2-VA = 4) despite successful CTI ablation.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-053',
    caseKey: 'ECG_005',
    ecgDomain: 'measurement',
    title: 'Atrial Flutter with Variable AV Block (2:1, 3:1, 4:1) — Calculating Atrial Cycle Length & Rate',
    scenarioBody:
      'A 70-year-old woman on amiodarone for recurrent arrhythmias has a 12-lead ECG showing typical sawtooth atrial flutter (linked recording concept) with irregular ventricular response alternating between 2:1, 3:1, and 4:1 AV conduction. Measuring carefully with calipers on the 25 mm/s rhythm strip, the distance between two consecutive sawtooth flutter wave nadirs (F–F interval) is exactly 6.5 small squares (6.5 mm). What is the exact atrial flutter rate, and why is it slower than the classic 300/min?',
    patientDemographics: '70-year-old female on chronic amiodarone with variable-block flutter',
    medicalHistory: 'Recurrent atrial arrhythmias on maintenance amiodarone 200 mg daily.',
    clinicalExamination: 'BP 128/76 mmHg, HR ~84 bpm irregular.',
    investigations: [
      { parameter: 'F–F interval (25 mm/s)', siValue: '6.5 mm = 260 ms', referenceRange: 'Classic flutter ~200 ms (300/min)', flag: 'High' },
    ],
    options: [
      'Atrial rate is 300/min (cycle length 200 ms)',
      'Atrial rate is 115/min; amiodarone converts flutter into sinus tachycardia',
      'Atrial rate is 231/min (60,000 / 260 ms); chronic amiodarone (or severe atrial dilatation/scarring) slows intra-atrial conduction velocity and lengthens the flutter cycle length',
      'Atrial rate is 460/min; amiodarone accelerates atrial flutter rate',
      'Variable AV block (2:1–4:1) excludes atrial flutter and proves atrial fibrillation',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'At 25 mm/s, each 1 mm small square equals 40 ms. Thus 6.5 mm = 6.5 x 40 = 260 ms cycle length, corresponding to an atrial rate of 60,000 / 260 = 231 beats/min (or 1,500 / 6.5 = 231/min). Antiarrhythmic drugs (amiodarone, sotalol, Class IC) and extensive atrial fibrosis/prior ablation slow conduction around the macro-re-entrant circuit, slowing flutter rates from the classic ~300/min down to 180–240/min.',
    incorrectOptionExplanations: {
      '0': '300/min corresponds to 5.0 mm (1 large square = 200 ms), not 6.5 mm.',
      '1': '115/min would be a 2:1 ventricular rate (231 / 2), not the atrial rate.',
      '2': 'Correct: 6.5 mm x 40 ms = 260 ms -> 60,000 / 260 = 231/min, classic "slow flutter" on amiodarone.',
      '3': 'Amiodarone lengthens atrial refractoriness and slows conduction (reducing flutter rate, never raising it to 460/min).',
      '4': 'Atrial flutter very commonly exhibits variable AV block (irregularly irregular ventricular response!), yet the F–F interval remains rock-steady and uniform.',
    },
    pathophysiology:
      'Class III and IC antiarrhythmics prolong atrial conduction time and wavelength around the cavotricuspid circuit, increasing flutter cycle length from ~200 ms to 250–320 ms.',
    clinicalManagementImplications:
      'Always check the underlying atrial F–F regularity before diagnosing "AF" from an irregular ventricular rhythm, and watch closely for 1:1 conduction whenever flutter slows below 220–240/min.',
    examinationPearl:
      'At 25 mm/s: Rate = 1,500 / (small squares) = 60,000 / (ms). Amiodarone/atrial scar slows flutter to 180–240/min — and flutter with variable AV block CAN feel irregularly irregular on the pulse!',
    commonExaminationTrap:
      'Assuming an irregularly irregular rhythm CANNOT be atrial flutter (variable 2:1/3:1/4:1 block in flutter is a common mimic of AF).',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2019-svt', section: 'Atrial flutter cycle length and variable AV conduction' }],
    structuredOverrides: {
      heartRate: 'Atrial rate 231/min (F–F interval 260 ms = 6.5 mm at 25 mm/s) slowed by amiodarone.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-054',
    caseKey: 'ECG_005',
    ecgDomain: 'management',
    title: 'Electrical Cardioversion Energy & Acute Pharmacological Options in Typical Atrial Flutter',
    scenarioBody:
      'A 59-year-old man with symptomatic typical atrial flutter of 10 hours duration (linked ECG, ventricular rate 146 bpm, BP 124/76 mmHg, structurally normal heart) elects for acute rhythm control after therapeutic anticoagulation is started. Which statement accurately compares electrical cardioversion and pharmacological cardioversion specifically for typical atrial flutter?',
    patientDemographics: '59-year-old male with 10-hour typical atrial flutter',
    medicalHistory: 'No structural heart disease, first episode of typical atrial flutter (<24 h duration).',
    clinicalExamination: 'BP 124/76 mmHg, HR 146 bpm regular, comfortable.',
    investigations: [
      { parameter: 'LVEF / QTcF', siValue: '60% / 410 ms', flag: 'Normal' },
    ],
    options: [
      'Typical atrial flutter requires much higher biphasic shock energy (minimum 360 J) than atrial fibrillation',
      'Low-energy synchronised biphasic DC cardioversion (50–100 J) has >95% first-shock efficacy in typical flutter; if pharmacological cardioversion is selected, IV ibutilide or dofetilide is effective (monitoring QTc >=4 h), whereas IV vernakalant and Class IC agents have poor efficacy in flutter',
      'Intravenous vernakalant is the Class I first-line drug specifically for typical atrial flutter',
      'Intravenous adenosine converts typical atrial flutter to sinus rhythm in >80% of patients',
      'Rate control is consistently easier to achieve in atrial flutter than in atrial fibrillation',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Typical atrial flutter is uniquely sensitive to low-energy synchronised biphasic DC cardioversion (often 50–100 J succeeds on shock 1, compared with 120–200 J for AF) and is notoriously HARDER to rate-control than AF (often snapping abruptly between 2:1 [150 bpm] and 4:1 [75 bpm]). For pharmacological conversion, Class III agents (IV ibutilide or oral dofetilide) are effective (Class I/IIa in ESC 2019 SVT, requiring >=4 h telemetry for torsades risk), whereas vernakalant is INEFFECTIVE (Class III) in atrial flutter and Class IC drugs risk 1:1 flutter.',
    incorrectOptionExplanations: {
      '0': 'Typical flutter is an organised single macro-re-entrant circuit that cardioverts reliably at LOW biphasic energy (50–100 J).',
      '1': 'Correct: low-energy DC shock (50–100 J) is highly effective; IV ibutilide/dofetilide work pharmacologically (with QTc monitoring), whereas vernakalant is ineffective in flutter.',
      '2': 'Vernakalant is specifically NOT recommended (Class III) in atrial flutter due to minimal conversion efficacy and risk of 1:1 conduction.',
      '3': 'Adenosine causes only transient AV block to reveal flutter waves; it does not terminate the atrial circuit.',
      '4': 'Atrial flutter is famously MORE difficult to rate-control with AV nodal blockers than AF (because organised wavefronts penetrate the AV node cleanly without concealed conduction).',
    },
    pathophysiology:
      'A single organised macro-re-entrant loop around the tricuspid annulus is easily extinguished by a uniform low-energy electrical shock or IKr blockade (ibutilide), unlike chaotic multi-wavelet AF.',
    clinicalManagementImplications:
      'In acute typical flutter, favour low-energy synchronised biphasic cardioversion (50–100 J) or IV ibutilide (after ensuring normal K+/Mg2+ and QTc <440 ms), and offer definitive CTI ablation.',
    examinationPearl:
      'Typical Flutter pearls: HARDER to rate-control than AF, EASIER to shock (50–100 J biphasic!), IV ibutilide works (watch QTc 4 h!), IV vernakalant is Class III (ineffective in flutter)!',
    commonExaminationTrap:
      'Using IV vernakalant for typical atrial flutter (Class III in ESC SVT guidelines) or forgetting 4-hour post-ibutilide QT telemetry monitoring.',
    difficulty: 'Specialist',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2019-svt', section: 'Acute cardioversion of atrial flutter (DC shock, ibutilide, vernakalant Class III)' }],
    structuredOverrides: {
      nextManagementStep: 'Low-energy synchronised DC cardioversion (50–100 J) or IV ibutilide (with >=4 h QTc monitoring); avoid vernakalant.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-055',
    caseKey: 'ECG_005',
    ecgDomain: 'diagnosis',
    title: 'Atypical Left Atrial / Scar-Related Macro-Re-Entrant Flutter After Prior AF Ablation',
    scenarioBody:
      'A 62-year-old woman who underwent extensive left atrial catheter ablation (pulmonary vein isolation plus roof and mitral isthmus lines) 9 months ago presents with incessant palpitations. Her 12-lead ECG shows regular monomorphic atrial flutter waves at 260/min (2:1 ventricular response at 130 bpm) that are POSITIVE across ALL precordial leads (V1–V6) and low-amplitude/positive in leads II, III, and aVF — contrasting sharply with the negative inferior sawtooth waves of typical counterclockwise CTI flutter (linked recording). What is the most likely flutter circuit?',
    patientDemographics: '62-year-old female 9 months post-complex left atrial ablation',
    medicalHistory: 'Persistent AF treated with PVI + linear left atrial ablation 9 months ago.',
    clinicalExamination: 'BP 122/74 mmHg, HR 130 bpm regular.',
    investigations: [
      { parameter: 'Flutter wave polarity', siValue: 'Positive across V1–V6; low-amplitude positive in II, III, aVF', flag: 'High' },
    ],
    options: [
      'Typical counterclockwise cavotricuspid isthmus-dependent right atrial flutter',
      'Atypical (non-CTI-dependent) left atrial macro-re-entrant tachycardia (e.g. perimitral or roof-dependent atrial flutter across an incomplete linear ablation gap)',
      'Sinus node re-entrant tachycardia',
      'Junctional ectopic tachycardia',
      'Multifocal atrial tachycardia',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Atypical (non-CTI) left atrial macro-re-entrant flutter is a well-recognised complication after extensive left atrial ablation (especially incomplete roof or mitral isthmus lines) or mitral valve surgery. Because the left atrium sits posteriorly, left atrial flutter wavefronts propagate anteriorly toward the chest wall, producing BROAD POSITIVE flutter waves across V1 (and often V1–V6) without the classic negative inferior sawtooth of counterclockwise CTI flutter.',
    incorrectOptionExplanations: {
      '0': 'Typical counterclockwise CTI flutter displays deep negative sawtooth waves in II, III, aVF and a transition from positive in V1 to NEGATIVE in V6.',
      '1': 'Correct: positive F-waves across V1–V6 post-LA linear ablation strongly point to left atrial atypical macro-re-entrant flutter (perimitral/roof-dependent).',
      '2': 'Sinus node re-entry produces P waves identical to normal sinus P waves at lower rates (100–150/min).',
      '3': 'JET has no preceding atrial flutter waves at 260/min (often VA dissociation).',
      '4': 'MAT is irregular with >=3 distinct P-wave morphologies and isoelectric baselines.',
    },
    pathophysiology:
      'Gaps of slow conduction along prior left atrial ablation lines or surgical atriotomy scars create fixed anatomical obstacles supporting stable perimitral or roof-dependent macro-re-entry.',
    clinicalManagementImplications:
      'Requires 3D electroanatomical high-density activation/entrainment mapping in the left atrium (transseptal access), NOT empiric right-sided CTI ablation alone.',
    examinationPearl:
      'Post-AF ablation or post-mitral surgery regular atrial tachycardia with POSITIVE F-waves across V1–V6 = Left Atrial Atypical Flutter (needs 3D LA mapping, not just CTI line!).',
    commonExaminationTrap:
      'Assuming all atrial flutters originate in the right atrial cavotricuspid isthmus and under-planning for transseptal left atrial 3D mapping.',
    difficulty: 'Specialist',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2019-svt', section: 'Atypical (non-CTI) macro-re-entrant atrial tachycardia' },
      { id: 'ehra-hrs-2024-af-ablation', section: 'Post-ablation atypical atrial flutter' },
    ],
    structuredOverrides: {
      pWaveMorphology: 'Positive F-waves across V1–V6 (no V6 negativity) + prior LA ablation = atypical left atrial flutter.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-056',
    caseKey: 'ECG_005',
    ecgDomain: 'diagnosis',
    title: 'Atrial Flutter with 1:1 Conduction vs Ventricular Tachycardia — High-Risk Sympathetic Trigger',
    scenarioBody:
      'A 52-year-old man with known paroxysmal typical atrial flutter (linked ECG) and severe untreated hyperthyroidism (TSH <0.01 mIU/L, free T4 64 pmol/L) runs up a flight of stairs and arrives in the emergency department with a regular narrow-to-borderline-wide tachycardia at 285 bpm and BP 84/50 mmHg. What is the single most likely mechanism of this 285 bpm regular tachycardia?',
    patientDemographics: '52-year-old male with untreated thyrotoxicosis and 285 bpm tachycardia',
    medicalHistory: 'Known typical atrial flutter, newly diagnosed severe Graves hyperthyroidism.',
    clinicalExamination: 'BP 84/50 mmHg, HR 285 bpm regular, warm sweaty skin, fine tremor, lid lag.',
    investigations: [
      { parameter: 'TSH / Free T4', siValue: '<0.01 mIU/L / 64 pmol/L', referenceRange: '0.4–4.0 / 12–22', flag: 'Critical' },
    ],
    options: [
      'Typical atrial flutter conducting 1:1 through an adrenergically enhanced AV node (or concealed accessory pathway)',
      'Sinus tachycardia secondary to thyrotoxicosis (maximum physiological sinus rate is ~220 − age = 168 bpm)',
      'Complete third-degree AV block with accelerated junctional escape',
      'Benign atrial bigeminy',
      'Junctional bradycardia with bundle branch block',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'A ventricular rate of 285 bpm far exceeds the maximum physiological sinus rate (~220 − age = 168 bpm) and typical AVNRT rates. In severe thyrotoxicosis and peak exercise sympathetic surge, AV nodal refractoriness shortens dramatically, allowing typical atrial flutter (~285–300/min) to conduct 1:1 to the ventricles — a haemodynamic emergency requiring immediate synchronised DC cardioversion (followed by propranolol/esmolol and antithyroid therapy).',
    incorrectOptionExplanations: {
      '0': 'Correct: intense sympathetic/thyroid excess shortens AV nodal ERP, allowing 1:1 conduction of ~285/min atrial flutter.',
      '1': 'Sinus tachycardia in a 52-year-old cannot reach 285 bpm.',
      '2': 'Complete AV block produces bradycardia (30–50 bpm), not 285 bpm.',
      '3': 'Atrial bigeminy is irregular (paired beats), not a 285 bpm regular tachycardia.',
      '4': 'Junctional bradycardia is <60 bpm.',
    },
    pathophysiology:
      'Excess thyroid hormone upregulates myocardial beta-1 adrenergic receptors and accelerates AV nodal conduction velocity while shortening refractory periods, permitting lethal 1:1 flutter conduction.',
    clinicalManagementImplications:
      'Immediate synchronised DC cardioversion (unstable BP 84/50 mmHg), IV/oral non-selective beta-blocker (propranolol inhibits peripheral T4->T3 conversion as well as AV conduction), antithyroid therapy (carbimazole/PTU), and anticoagulation assessment.',
    examinationPearl:
      'Ventricular rate ~270–300 bpm regular in an adult = ALWAYS suspect 1:1 Atrial Flutter (thyrotoxicosis, exercise surge, Class IC drug, or WPW accessory pathway) — NEVER sinus tachycardia!',
    commonExaminationTrap:
      'Misdiagnosing a 285 bpm regular tachycardia as "severe sinus tachycardia from thyroid storm" and delaying immediate synchronised cardioversion.',
    difficulty: 'Advanced',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2019-svt', section: 'Haemodynamically unstable 1:1 atrial flutter' }],
    structuredOverrides: {
      heartRate: '285 bpm regular = 1:1 conducted atrial flutter precipitated by severe thyrotoxicosis.',
      nextManagementStep: 'Immediate synchronised DC cardioversion, propranolol, and urgent antithyroid therapy.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-057',
    caseKey: 'ECG_005',
    ecgDomain: 'measurement',
    title: 'Recognizing Hidden Flutter Waves in 2:1 Conduction — The "Two-to-One Divider" Caliper Technique',
    scenarioBody:
      'A cardiology fellow evaluates a regular narrow-complex tachycardia at 142 bpm (RR interval 422 ms) suspected of being 2:1 typical atrial flutter (linked ECG). A single negative atrial deflection is visible in lead II midway between the T wave and the next QRS, but the second flutter wave appears concealed. Using the exact caliper-bisection ("divider") rule on lead II or V1, where MUST the concealed second flutter wave fall if this is true 2:1 atrial flutter?',
    patientDemographics: '61-year-old male with regular narrow-complex tachycardia at 142 bpm',
    medicalHistory: 'Hypertension, sudden-onset palpitations 18 hours ago.',
    clinicalExamination: 'BP 128/80 mmHg, HR 142 bpm regular.',
    investigations: [
      { parameter: 'RR interval', siValue: '422 ms (142 bpm)', flag: 'High' },
    ],
    options: [
      'Exactly 211 ms (half the RR interval) earlier and later than the visible flutter wave — marching out symmetrically across the QRS/ST-T segment',
      'At a completely random variable distance between 80 ms and 390 ms',
      'Exactly 422 ms away with only one atrial wave per ventricular complex',
      'Only visible in lead aVR and never present in leads II, III, aVF, or V1',
      'Always 120 ms before every alternate QRS complex only',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In 2:1 atrial flutter, the atrial cycle length (F–F interval) is EXACTLY half the ventricular RR interval (422 / 2 = 211 ms -> atrial rate 284/min). Placing caliper points on the visible deflection in lead II or V1 and bisecting the RR interval precisely locates the second flutter wave (typically creating a subtle notch on the terminal QRS, ST segment, or T-wave upstroke) — confirming 2:1 flutter even before giving adenosine!',
    incorrectOptionExplanations: {
      '0': 'Correct: exact bisection of the RR interval (211 ms) marches out the hidden flutter wave distorting the QRS/ST-T complex.',
      '1': 'Flutter cycle length is strictly constant; random intervals would indicate AF or MAT.',
      '2': 'One atrial wave per 422 ms would be a 1:1 atrial tachycardia at 142 bpm, not 2:1 flutter.',
      '3': 'Leads II, III, aVF, and V1 are the highest-yield leads for marching out flutter waves.',
      '4': 'With fixed 2:1 conduction, every alternate flutter wave has the exact same constant F–F spacing (RR / 2).',
    },
    pathophysiology:
      'Fixed 2:1 AV nodal physiological refractoriness transmits every second constant-cycle-length macro-re-entrant impulse, locking the concealed flutter wave into a fixed midpoint position within each RR cycle.',
    clinicalManagementImplications:
      'Always apply the RR-bisection caliper check in lead V1 and lead II on EVERY regular narrow-complex tachycardia between 125 and 170 bpm to catch 2:1 flutter immediately.',
    examinationPearl:
      'Beat-the-examiner trick for 130–165 bpm regular SVT: Look in V1 and II, locate the obvious atrial bump, then measure HALF the RR interval — you will spot the twin flutter bump hiding inside the T wave or terminal QRS!',
    commonExaminationTrap:
      'Misreading a subtle positive bump in V1 as a "normal P wave" of sinus tachycardia at 145 bpm without marching out the twin flutter wave halfway through the RR cycle.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    guidelineIds: [{ id: 'esc-2019-svt', section: 'Differential diagnosis of regular narrow-complex tachycardia' }],
    structuredOverrides: {
      pWaveMorphology: 'Bisecting the 422 ms RR interval (211 ms F–F) marches out the concealed twin flutter wave.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-058',
    caseKey: 'ECG_005',
    ecgDomain: 'diagnosis',
    title: 'Atrial Flutter in Adult Congenital Heart Disease (Post-Fontan / Post-Mustard) — Intra-Atrial Re-Entrant Tachycardia',
    scenarioBody:
      'A 34-year-old man who underwent an atrial switch (Mustard) repair in infancy for d-transposition of the great arteries presents with mild fatigue and a heart rate of 112 bpm. His 12-lead ECG shows an apparently "modest" regular tachycardia at 112 bpm, yet careful review reveals continuous abnormal flutter waves at 224/min conducting 2:1 (compare linked atrial flutter recording). According to the 2020 ESC ACHD Guidelines, why is this arrhythmia particularly dangerous in Mustard/Senning or Fontan patients?',
    patientDemographics: '34-year-old male with Mustard repair for d-TGA presenting with 2:1 IART at 112 bpm',
    medicalHistory: 'Mustard atrial switch for d-TGA in infancy; systemic right ventricle (RVEF 42%).',
    clinicalExamination: 'BP 108/68 mmHg, HR 112 bpm regular, mild fatigue.',
    investigations: [
      { parameter: 'Atrial IART rate / Ventricular rate', siValue: '224/min (2:1) -> 112 bpm', flag: 'High' },
    ],
    options: [
      'A ventricular rate of 112 bpm is benign and requires no treatment unless >160 bpm',
      'Scar-slowed intra-atrial re-entrant tachycardia (IART, often 180–240/min) conducts easily at 2:1 (appearing deceptively slow at ~110 bpm) yet can abruptly accelerate to 1:1 conduction causing systemic RV collapse and sudden cardiac death; prompt cardioversion/ablation and anticoagulation are essential',
      'Class IC antiarrhythmics (flecainide) are first-line therapy in Mustard patients with systemic RV dysfunction',
      'Atrial flutter in Fontan/Mustard patients does not carry thromboembolic risk',
      'Simple beta-blocker monotherapy without rhythm restoration or anticoagulation is preferred',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In complex ACHD (Mustard/Senning, Fontan, repaired Tetralogy of Fallot), extensive atrial baffle/atriotomy scars slow intra-atrial re-entrant tachycardia (IART / scar flutter) to 180–240/min. At 2:1 conduction, the ventricular rate (~95–120 bpm) mimics benign sinus tachycardia, delaying diagnosis — yet loss of atrial transport severely compromises Fontan/systemic RV preload, and abrupt 1:1 conduction can cause sudden death! Prompt rhythm restoration (cardioversion/3D-mapped ablation) + anticoagulation is mandatory.',
    incorrectOptionExplanations: {
      '0': 'Even at 112 bpm, persistent IART in Mustard/Fontan causes rapid haemodynamic deterioration, baffle thrombosis, and risk of sudden 1:1 collapse.',
      '1': 'Correct: scar-slowed IART looks deceptively slow at 2:1 (~112 bpm) but carries high risk of systemic RV decompensation, thromboembolism, and sudden 1:1 death.',
      '2': 'Class IC drugs are Class III CONTRAINDICATED in systemic RV dysfunction / complex ACHD due to proarrhythmia and mortality.',
      '3': 'Complex ACHD (Fontan/Mustard) with IART/flutter carries VERY HIGH thromboembolic risk — lifelong OAC is Class I regardless of CHA2DS2-VA score!',
      '4': 'Maintaining sinus rhythm (cardioversion + specialist ACHD catheter ablation) is strongly prioritised over simple rate control.',
    },
    pathophysiology:
      'Atrial suture lines, baffles, and high right atrial pressures create slowed macro-re-entrant corridors; because systemic RV/Fontan filling depends critically on AV synchrony, even moderate-rate IART rapidly reduces cardiac output.',
    clinicalManagementImplications:
      'Anticoagulate immediately (regardless of CHA2DS2-VA in Fontan/Mustard/cyanotic ACHD!), restore sinus rhythm promptly after TOE exclusion of baffle thrombus, refer to an ACHD EP centre for 3D-mapped ablation, and avoid Class IC agents.',
    examinationPearl:
      'ACHD (Fontan/Mustard) + "Sinus tachycardia at 110–120 bpm" = ALWAYS search for 2:1 Scar Flutter (IART)! Anticoagulate regardless of CHA2DS2-VA, restore sinus rhythm urgently, and NEVER give flecainide!',
    commonExaminationTrap:
      'Dismissing a 112 bpm regular rhythm in a Mustard or Fontan patient as "mild sinus tachycardia" and missing 2:1 IART.',
    difficulty: 'Specialist',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2020-achd', section: 'Intra-atrial re-entrant tachycardia (IART) in Mustard and Fontan circulation' },
      { id: 'aha-acc-2018-achd', section: 'Arrhythmia management in d-TGA atrial switch' },
    ],
    structuredOverrides: {
      rhythm: '2:1 scar-slowed intra-atrial re-entrant tachycardia (IART 224/min -> 112 bpm) in post-Mustard ACHD.',
      nextManagementStep: 'Anticoagulate, perform TOE-guided cardioversion, and refer to ACHD EP for 3D ablation; avoid Class IC drugs.',
    },
    categoryOverride: 'Congenital heart disease',
    subcategoryOverride: 'ACHD Intra-Atrial Re-Entrant Tachycardia (Scar Flutter)',
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-059',
    caseKey: 'ECG_005',
    ecgDomain: 'management',
    title: 'Pacing-Induced Termination (Overdrive Atrial Pacing) in Post-Operative Typical Atrial Flutter',
    scenarioBody:
      'A 68-year-old man on day 3 after uncomplicated coronary artery bypass grafting (CABG) develops haemodynamically stable typical atrial flutter at 150 bpm (2:1 conduction, linked ECG). Temporary epicardial atrial pacing wires placed during surgery remain in situ and capture cleanly. Which bedside non-pharmacological manoeuvre can terminate typical atrial flutter WITHOUT requiring general anaesthesia or sedated DC shock?',
    patientDemographics: '68-year-old male day 3 post-CABG with temporary epicardial atrial wires',
    medicalHistory: 'Elective CABG 3 days ago; stable BP 126/74 mmHg, anticoagulated, no LAA thrombus risk (<12 h onset).',
    clinicalExamination: 'HR 150 bpm regular, BP 126/74 mmHg, temporary atrial wires intact.',
    investigations: [
      { parameter: 'Flutter atrial rate', siValue: '300/min (cycle length 200 ms)', flag: 'High' },
    ],
    options: [
      'Rapid atrial overdrive pacing (burst pacing via epicardial atrial wires at 110–130% of the flutter rate, i.e. ~330–390 bpm, for 10–30 seconds)',
      'Asynchronous ventricular pacing (VOO) at 60 bpm',
      'Carotid sinus massage for 60 seconds',
      'Sublingual nitroglycerin spray',
      'Temporary ventricular overdrive pacing at 200 bpm',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Because typical atrial flutter is a single organised macro-re-entrant circuit with an excitable gap, rapid atrial overdrive pacing (110–130% of the atrial flutter rate — e.g. 330–390 bpm — via temporary epicardial wires, an implanted pacemaker/ICD atrial lead, or transoesophageal lead) enters and entrains the circuit, extinguishing re-entry upon cessation and restoring sinus rhythm in ~70–80% of cases without sedation (Class I in 2019 ESC SVT Guidelines).',
    incorrectOptionExplanations: {
      '0': 'Correct: rapid atrial overdrive pacing at 10–30% faster than the flutter rate entrains and terminates typical atrial flutter cleanly without anaesthesia.',
      '1': 'Slow VOO pacing at 60 bpm does not interact with the atrial re-entrant circuit and risks R-on-T ventricular fibrillation.',
      '2': 'Carotid sinus massage only transiently slows AV conduction (exposing flutter waves); it does not terminate atrial flutter.',
      '3': 'Nitroglycerin has no antiarrhythmic effect on atrial flutter.',
      '4': 'Rapid ventricular pacing does not terminate atrial flutter and risks inducing VT/VF.',
    },
    pathophysiology:
      'Pacing the atrium faster than the flutter cycle length captures the excitable gap; the antidromic wavefront collides with the returning flutter front while the orthodromic front blocks when pacing stops, terminating re-entry.',
    clinicalManagementImplications:
      'Use rapid atrial overdrive pacing via existing epicardial wires or permanent dual-chamber CIEDs (after verifying appropriate anticoagulation status!) as an elegant Class I alternative to sedated DC cardioversion.',
    examinationPearl:
      'Post-CABG epicardial atrial wires + Typical Atrial Flutter = Rapid Atrial Overdrive Pacing (110–130% of flutter rate, Class I ESC SVT) terminates flutter without anaesthesia!',
    commonExaminationTrap:
      'Forgetting that identical anticoagulation precautions (duration <24–48 h or TOE/3 weeks OAC) still apply to overdrive pacing cardioversion just as they do to DC shock.',
    difficulty: 'Specialist',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2019-svt', section: 'High-rate atrial overdrive pacing for typical atrial flutter' }],
    structuredOverrides: {
      nextManagementStep: 'Perform rapid atrial overdrive pacing via epicardial atrial wires (110–130% of flutter rate) after confirming anticoagulation eligibility.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-060',
    caseKey: 'ECG_005',
    ecgDomain: 'measurement',
    title: 'ECG Differentiation of Typical Atrial Flutter vs Focal Atrial Tachycardia — The Isoelectric Baseline Rule',
    scenarioBody:
      'A 57-year-old woman presents with a regular narrow-complex tachycardia at 136 bpm. You compare her 12-lead ECG against a typical cavotricuspid isthmus atrial flutter recording (linked case). On her trace, the atrial rate is 272/min (2:1 conduction), and in EVERY single limb and precordial lead there is a clear, flat ISOELECTRIC baseline between discrete abnormal P′ waves lasting >100 ms. What is the single most accurate mechanistic distinction indicated by this flat isoelectric baseline?',
    patientDemographics: '57-year-old female with 2:1 narrow-complex tachycardia',
    medicalHistory: 'No prior cardiac surgery or ablation; recurrent palpitations.',
    clinicalExamination: 'BP 126/76 mmHg, HR 136 bpm regular.',
    investigations: [
      { parameter: 'Inter-P′ baseline in all 12 leads', siValue: 'Flat isoelectric baseline across all 12 leads', flag: 'Normal' },
    ],
    options: [
      'A flat isoelectric baseline across all 12 leads favours focal atrial tachycardia (point-source activation), whereas continuous undulation without an isoelectric baseline in >=2 leads (especially II, III, aVF) favours macro-re-entrant atrial flutter',
      'A flat isoelectric baseline proves typical counterclockwise CTI-dependent atrial flutter',
      'A flat isoelectric baseline proves atrial fibrillation with rapid ventricular response',
      'A flat isoelectric baseline proves ventricular tachycardia with 1:1 retrograde conduction',
      'Isoelectric baselines have zero diagnostic value in distinguishing focal vs macro-re-entrant atrial tachycardias',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In focal atrial tachycardia, depolarisation emanates centrifugally from a tiny point focus and completes rapidly, leaving an electrically silent ISOELECTRIC baseline between discrete P′ waves across all 12 leads. By contrast, in macro-re-entrant atrial flutter, an electrical wavefront is continuously propagating somewhere around a large anatomical loop throughout 100% of the cycle, abolishing any flat isoelectric baseline (creating continuous undulating sawtooth waves in leads II, III, aVF).',
    incorrectOptionExplanations: {
      '0': 'Correct: discrete P′ waves separated by flat isoelectric baselines in all leads favour focal atrial tachycardia; continuous undulation without flat baseline favours macro-re-entrant flutter.',
      '1': 'Typical CTI flutter specifically LACKS a flat isoelectric baseline in leads II, III, and aVF.',
      '2': 'AF lacks discrete uniform P′ waves and has an irregular chaotic baseline.',
      '3': 'VT presents with wide QRS complexes and AV dissociation, not 2:1 discrete narrow-QRS atrial waves.',
      '4': 'Presence vs absence of an isoelectric baseline across all 12 leads is the primary surface ECG differentiator between focal AT and macro-re-entrant flutter.',
    },
    pathophysiology:
      'Continuous electrical circulation around the tricuspid annulus generates uninterrupted surface dipole potentials (zero isoelectric gap), whereas focal centrifugal atrial depolarisation finishes in ~90–110 ms, leaving an electrically quiet diastolic gap.',
    clinicalManagementImplications:
      'Guides EP catheter ablation planning: focal AT requires point-source activation mapping (e.g. crista terminalis, pulmonary veins, coronary sinus ostium) rather than an empiric CTI linear lesion.',
    examinationPearl:
      'Focal AT = Discrete P′ waves + Flat isoelectric baseline in ALL leads! Macro-re-entrant Flutter = Continuous undulating sawtooth with NO flat baseline in II/III/aVF! (Caveat: very scarred atria with slow conduction can occasionally show flat segments in atypical flutter.)',
    commonExaminationTrap:
      'Labelling any regular atrial tachycardia with 2:1 AV block as "atrial flutter" without checking for discrete P′ waves separated by flat isoelectric baselines (classic for digoxin-induced or focal AT with 2:1 block).',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2019-svt', section: 'Focal atrial tachycardia vs macro-re-entrant atrial flutter' }],
    structuredOverrides: {
      pWaveMorphology: 'Discrete P′ waves separated by flat isoelectric baselines across all leads favour focal AT over CTI flutter.',
    },
  }),
];
