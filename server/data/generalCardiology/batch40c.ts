import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const BATCH_40C_QUESTIONS: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1976',
    batchId: 'phase-7a-batch-40',
    title: 'Doppler aliasing physics, Nyquist limit, and pulsed-wave vs continuous-wave selection',
    category: 'Echocardiography principles',
    subcategory: 'Ultrasound physics and Doppler instrumentation',
    learningObjective: 'Explain pulsed-wave Doppler aliasing above the Nyquist limit (PRF/2) and select continuous-wave Doppler to accurately measure high-velocity stenotic or regurgitant jets.',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '74-year-old man',
    medicalHistory: 'Suspected severe aortic stenosis undergoing transthoracic echocardiography.',
    clinicalExamination: 'Harsh late-peaking systolic ejection murmur at right upper sternal border.',
    clinicalVignette: 'While interrogating the aortic valve from the apical five-chamber view using pulsed-wave (PW) Doppler, the spectral waveform wraps abruptly around the top of the display onto the opposite baseline so that peak transvalvular velocity cannot be measured (aliasing). Which ultrasound modality eliminates velocity aliasing completely to measure the true 4.6 m/s peak aortic stenosis velocity, and what physical trade-off does it introduce?',
    investigations: [
      { label: 'Apical 5-chamber PW Doppler', value: 'Severe spectral aliasing exceeding the 1.6 m/s Nyquist limit', abnormal: true }
    ],
    options: [
      'Switch to continuous-wave (CW) Doppler — eliminates the Nyquist velocity limit completely so any peak velocity can be measured accurately, at the trade-off of losing range/depth specificity (range ambiguity along the entire beam line)',
      'Increase the transducer imaging frequency from 2 MHz to 10 MHz to raise the Nyquist limit',
      'Increase imaging depth to 28 cm so pulse repetition frequency increases',
      'Switch to M-mode echocardiography to measure peak Doppler velocity in metres per second',
      'Angle the Doppler beam 60 degrees away from the jet direction to maximise recorded peak velocity'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Pulsed-wave (PW) Doppler uses a single crystal that alternates between transmitting and listening, giving exact depth/range localisation (sample volume) but limiting maximum measurable velocity to the Nyquist limit (PRF / 2). Because deeper sampling requires longer listening times, PRF falls and aliasing worsens with depth or higher transducer frequency. Continuous-wave (CW) Doppler uses two separate crystals — one transmitting continuously and one receiving continuously — eliminating sampling pulses and the Nyquist limit completely so high-velocity jets (aortic stenosis 4.6 m/s, MR 5.5 m/s, VSD 5 m/s) are measured accurately without aliasing. The physical trade-off of CW Doppler is RANGE AMBIGUITY: it records the highest velocity anywhere along the entire ultrasound beam line without distinguishing exact depth.',
    incorrectOptionExplanations: {
      '1': 'By the Doppler equation (f_d = 2 f_0 v cos theta / c), INCREASING transducer frequency f_0 INCREASES the Doppler shift for a given velocity, causing aliasing to occur EARLIER (lower velocity limit); a LOWER-frequency probe reduces aliasing.',
      '2': 'Increasing imaging depth REDUCES pulse repetition frequency (PRF) because sound takes longer to return, LOWERING the Nyquist limit and WORSENING aliasing.',
      '3': 'M-mode tracks spatial tissue motion over time with superb temporal resolution but cannot measure blood flow velocity.',
      '4': 'Doppler velocity measurement uses cos(theta): cos(0 degrees) = 1.0 (true peak velocity), whereas cos(60 degrees) = 0.5, which severely UNDERESTIMATES true jet velocity by 50%!'
    },
    pathophysiology: 'According to the Nyquist-Shannon sampling theorem, a pulsed signal must be sampled at least twice per cycle (PRF >= 2 x Doppler shift) to determine velocity direction and magnitude unambiguously; above PRF/2, high velocities wrap around into the opposite direction (aliasing).',
    clinicalReasoning: 'High-velocity AS/MR/TR jet aliasing on PW Doppler -> switch to CW Doppler (no aliasing, infinite velocity range, trade-off = range ambiguity) and align ultrasound beam parallel (<20 degrees) to flow so cos(theta) ~ 1.0.',
    clinicalManagementImplications: 'Interrogate severe aortic stenosis from multiple acoustic windows (apical, right parasternal with dedicated Pedoff non-imaging CW probe, suprasternal) to capture the true parallel peak velocity without underestimation.',
    examinationPearl: 'PW Doppler = exact depth localisation, suffers ALIASING above Nyquist limit (PRF/2). CW Doppler = NO aliasing (measures any high jet velocity), trade-off = RANGE AMBIGUITY. Remember: aliasing worsens with HIGHER probe frequency and GREATER depth; always align beam <20 deg to flow!',
    commonExaminationTrap: 'Thinking higher transducer frequency or deeper sector depth raises the Nyquist limit, when both actually WORSEN aliasing.',
    guidelineIds: [
      { id: 'ase-eacvi-2017-aortic-stenosis', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'ase-eacvi-2015-chamber-quantification', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['echo', 'qbank']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1977',
    batchId: 'phase-7a-batch-40',
    title: 'Avoiding PISA overestimation in late-systolic mitral valve prolapse regurgitation',
    category: 'Echocardiography principles',
    subcategory: 'Mitral regurgitation PISA quantification pitfalls',
    learningObjective: 'Recognise how single-frame PISA EROA severely overestimates regurgitation severity in non-holosystolic (mid-to-late systolic) mitral valve prolapse unless regurgitant volume is integrated.',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '44-year-old woman',
    medicalHistory: 'Asymptomatic classic Barlow-type mitral valve prolapse undergoing surveillance echocardiography.',
    clinicalExamination: 'Mid-systolic click followed by a short late-systolic apical murmur, normal apex beat.',
    clinicalVignette: 'An asymptomatic 44-year-old woman with mitral valve prolapse undergoes transthoracic echocardiography. On colour M-mode and continuous-wave Doppler, mitral regurgitation occurs ONLY during the final one-third of systole (late-systolic MR, zero flow in early and mid-systole). At peak late systole, shifting the colour baseline to 38 cm/s yields a hemispheric PISA radius of 0.9 cm with a peak MR velocity of 5.0 m/s, giving a single-frame peak EROA of 0.39 cm2. However, her left ventricle and left atrium are completely normal in size (LVEDD 45 mm, LAVI 26 mL/m2), pulmonary venous flow is normal (S > D), mitral E velocity is 68 cm/s, and the regurgitant volume integrated over the short late-systolic MR VTI (55 cm) is only 21 mL. How should her mitral regurgitation be graded under ASE 2017 Native Regurgitation guidelines?',
    investigations: [
      { label: 'Timing & Regurgitant volume', value: 'Strictly late-systolic MR (final 1/3 of systole); single-frame peak EROA 0.39 cm2 BUT true Regurgitant Volume = 21 mL (mild <30 mL)', abnormal: true },
      { label: 'Chamber remodelling & Supportive Doppler', value: 'Normal LV (45 mm), normal LAVI (26 mL/m2), normal pulmonary vein S > D, mitral E 68 cm/s', abnormal: false }
    ],
    options: [
      'Severe mitral regurgitation requiring immediate surgical mitral valve repair based solely on peak EROA 0.39 cm2',
      'Mild (non-severe) late-systolic mitral regurgitation — single-frame peak EROA grossly overestimates severity in non-holosystolic MVP because regurgitation lasts only a fraction of systole; true regurgitant volume (21 mL) and normal chamber/Doppler findings confirm mild MR',
      'Moderate-to-severe functional secondary mitral regurgitation',
      'Severe mitral stenosis based on E-wave velocity 68 cm/s',
      'Technical error caused by shifting the colour Doppler baseline downward toward the direction of the MR jet'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'One of the most important pitfalls highlighted in the ASE 2017 Native Valvular Regurgitation guidelines is interpreting single-frame PISA EROA in NON-HOLOSYSTOLIC (mid-to-late systolic) mitral valve prolapse! Standard severe primary MR EROA cut-offs (>=0.40 cm2) assume HOLOSYSTOLIC regurgitation across all of systole. When MR occurs only during the final 30% of systole, a brief late-systolic orifice can generate a large instantaneous peak PISA hemisphere (EROA 0.39 cm2) while transferring only a tiny total REGURGITANT VOLUME (RVol = EROA x VTI_MR = 0.39 x 55 = 21 mL, well below the >=60 mL severe threshold and even below 30 mL!). Consistently, all multiparametric markers confirm mild MR: normal LV/LA size, normal systolic-dominant pulmonary venous flow (S > D), and low mitral E velocity (<1.2 m/s). Thus, in non-holosystolic MR, REGURGITANT VOLUME (and chamber remodelling/holosystolic integration) — NOT single-frame peak EROA — must dictate severity grading!',
    incorrectOptionExplanations: {
      '0': 'Referring an asymptomatic woman with RVol 21 mL and completely normal LV/LA chambers for open-heart surgery because of a single late-systolic PISA frame is a classic iatrogenic over-grading error.',
      '2': 'Classic mitral valve prolapse with normal LV size is primary (organic) MR, not secondary functional MR.',
      '3': 'A mitral E velocity of 68 cm/s (0.68 m/s) is completely normal (severe MR typically causes E-dominant >1.2 m/s inflow).',
      '4': 'Shifting the colour baseline TOWARD the direction of the regurgitant jet (to 30-40 cm/s Nyquist) is the CORRECT technical step to optimise PISA hemisphere display.'
    },
    pathophysiology: 'In mild-to-moderate mitral valve prolapse, leaflet coaptation remains competent during early systole until declining LV cavity volume in late systole allows prolapse and brief late-systolic separation, delivering far less total volume load per beat than holosystolic flail MR.',
    clinicalReasoning: 'Always inspect MR timing (colour M-mode / CW Doppler) BEFORE trusting single-frame PISA EROA -> non-holosystolic late-systolic MR + tiny RVol (21 mL) + normal LV/LA/PV flow -> mild MR (NEVER grade by peak instantaneous EROA alone!).',
    clinicalManagementImplications: 'Reassure the patient, avoid unnecessary surgical referral, and perform routine surveillance echocardiography every 3-5 years unless symptoms or chamber dilatation appear.',
    examinationPearl: 'ASE 2017 MR PISA pitfall: In NON-HOLOSYSTOLIC (late-systolic) MVP, single-frame peak EROA severely OVERESTIMATES MR severity! Always calculate Regurgitant Volume (EROA x VTI_MR) and integrate chamber size, pulmonary vein flow (S-wave reversal = severe), and E velocity (>1.2 m/s).',
    commonExaminationTrap: 'Grading late-systolic MVP as severe MR from a single peak PISA radius while ignoring a regurgitant volume of 21 mL and normal LV/LA size.',
    guidelineIds: [
      { id: 'ase-2017-native-regurgitation', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['echo', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1978',
    batchId: 'phase-7a-batch-40',
    title: 'Adenosine stress perfusion CMR quality control (splenic switch-off sign and caffeine antagonism)',
    category: 'Advanced cardiac imaging',
    subcategory: 'Stress perfusion cardiac MRI',
    learningObjective: 'Verify adequate adenosine stress vasodilatation via the splenic switch-off sign and recognise caffeine antagonism as a major cause of false-negative stress perfusion CMR.',
    difficulty: 'Advanced',
    questionType: 'Cardiac MRI interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '63-year-old man',
    medicalHistory: 'Typical CCS class II exertional angina with intermediate-high pre-test likelihood of obstructive CAD.',
    clinicalExamination: 'BP 130/78 mmHg, HR 64 bpm at rest.',
    clinicalVignette: 'A 63-year-old man with typical exertional angina undergoes 1.5 T adenosine stress perfusion cardiac MRI (140 mcg/kg/min for 3 minutes). During stress, his heart rate increases by only 2 bpm, he reports zero flushing or dyspnoea, first-pass myocardial perfusion looks completely homogeneous without defects, AND visual comparison of stress versus rest images shows persistent BRIGHT splenic enhancement during stress (ABSENT splenic switch-off). Upon direct questioning, he drank two strong espressos 2 hours before the scan. What is the correct interpretation of this scan?',
    investigations: [
      { label: 'Haemodynamic stress response', value: 'HR rose +2 bpm (<10 bpm), zero symptoms; consumed 2 espressos 2 hours pre-scan', abnormal: true },
      { label: 'Splenic switch-off sign', value: 'ABSENT (spleen remains brightly enhancing on stress perfusion frames — failed adenosine A2A/A1 vasodilatation)', abnormal: true }
    ],
    options: [
      'Definitively negative stress CMR excluding obstructive coronary artery disease with >98% negative predictive value',
      'Diagnostic of balanced three-vessel ischaemia solely because the spleen remained bright',
      'Non-diagnostic / likely FALSE-NEGATIVE stress study due to inadequate adenosine hyperaemia from recent caffeine antagonism (A2A receptor blockade confirmed by absent splenic switch-off) — repeat after strict >=12-24h caffeine abstinence (or higher-dose adenosine / regadenoson)',
      'Diagnostic of acute splenic infarction requiring urgent surgical review',
      'Proof of coronary microvascular spasm requiring immediate intravenous verapamil'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Stress perfusion cardiac MRI achieves exceptional diagnostic accuracy (~87-90% sensitivity, superior to SPECT in CE-MARC and guiding safe deferral of invasive angiography in CE-MARC 2 and MR-INFORM) ONLY when adequate maximal coronary hyperaemia is achieved. Caffeine and methylxanthines (theophylline/aminophylline) are potent competitive antagonists of adenosine A2A/A1 receptors; drinking espresso 2 hours pre-scan blocks adenosine vasodilatation and produces a FALSE-NEGATIVE normal-looking perfusion scan! The SPLENIC SWITCH-OFF SIGN — visually decreased splenic perfusion (dark spleen) during adenosine stress compared with bright enhancement at rest, mediated via adenosine A1/A2B splenic vasoconstriction — is a validated internal stress-adequacy marker (SCMR 2020 Standardized Protocols). Absent splenic switch-off + blunted HR/symptom response + recent espresso confirms failed stress, mandating repeat testing after strict >=12-24h caffeine abstinence (note splenic switch-off applies specifically to adenosine, NOT regadenoson or dobutamine!).',
    incorrectOptionExplanations: {
      '0': 'Issuing a negative report after failed adenosine hyperaemia (caffeine blockade + absent splenic switch-off) risks discharging a patient with critical left main or proximal LAD stenosis.',
      '1': 'Persistent bright spleen on stress CMR reflects failed systemic adenosine receptor stimulation (typically caffeine antagonism), NOT balanced 3-vessel CAD.',
      '3': 'Bright normal splenic enhancement proves intact splenic blood flow (no infarction); during adequate adenosine stress the spleen transiently darkens ("switches off").',
      '4': 'Absent splenic switch-off is a pharmacodynamic stress-adequacy indicator, not a sign of coronary vasospasm.'
    },
    pathophysiology: 'Adenosine binds coronary arteriolar A2A receptors to induce 4-fold hyperaemia (unmasking stenotic subendocardial steal) and simultaneously constricts splenic vasculature via A1/A2B receptors ("splenic switch-off"); caffeine competitively blocks both receptor classes.',
    clinicalReasoning: 'Recent coffee + zero HR/symptom response + ABSENT splenic switch-off on adenosine stress CMR = failed hyperaemia (false-negative risk!) -> repeat after strict >=12-24h caffeine avoidance (and verify HR rise >=10 bpm or dose escalation to 210 mcg/kg/min + splenic switch-off).',
    clinicalManagementImplications: 'Reschedule adenosine stress perfusion CMR with explicit written instructions to avoid all coffee, tea, cola, chocolate, energy drinks, and caffeine-containing analgesics for 24 hours prior to scanning.',
    examinationPearl: 'Adenosine stress CMR quality check: "Splenic switch-off" (spleen turns DARK during adenosine stress vs bright at rest) confirms true systemic adenosine effect! Absent splenic switch-off + blunted HR rise = suspect caffeine antagonism -> FALSE-NEGATIVE risk! (Note: splenic switch-off does NOT occur with regadenoson.)',
    commonExaminationTrap: 'Reporting an adenosine stress CMR as "normal/no ischaemia" despite absent splenic switch-off and recent coffee intake.',
    guidelineIds: [
      { id: 'scmr-2020-standardized-protocols', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'esc-2024-ccs', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    trialIds: ['study-ce-marc', 'study-ce-marc-2', 'study-mr-inform'],
    relatedModuleLinks: ['cmr', 'trials', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1979',
    batchId: 'phase-7a-batch-40',
    title: 'Gadolinium-based contrast agent (GBCA) safety and NSF risk in severe CKD (ACR/NKF 2021)',
    category: 'Advanced cardiac imaging',
    subcategory: 'CMR contrast safety in chronic kidney disease',
    learningObjective: 'Distinguish macrocyclic Group II GBCAs (virtually zero NSF risk even in eGFR <30 / dialysis) from contraindicated Group I linear GBCAs under the ACR/NKF 2021 consensus.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 90,
    patientDemographics: '64-year-old man',
    medicalHistory: 'Stage 4 CKD (eGFR 22 mL/min/1.73 m2, not on dialysis) with unexplained complete heart block and suspected cardiac sarcoidosis requiring late gadolinium enhancement CMR to guide immunosuppression and ICD therapy.',
    clinicalExamination: 'Stable on temporary/MR-conditional pacing, BP 126/74 mmHg.',
    clinicalVignette: 'A 64-year-old man with stage 4 CKD (eGFR 22 mL/min/1.73 m2, non-dialysis) requires a contrast-enhanced cardiac MRI with late gadolinium enhancement to diagnose suspected cardiac sarcoidosis and guide life-saving ICD and immunosuppression decisions. According to the joint ACR / National Kidney Foundation (NKF) 2021 Consensus on Intravenous Gadolinium-Based Contrast Media in Kidney Disease, which policy is MOST accurate?',
    investigations: [
      { label: 'Renal function', value: 'Stage 4 CKD, eGFR 22 mL/min/1.73 m2 (non-dialysis)', abnormal: true },
      { label: 'Clinical indication', value: 'High-impact diagnostic LGE CMR for suspected cardiac sarcoidosis', abnormal: true }
    ],
    options: [
      'ALL gadolinium contrast agents are strictly contraindicated below eGFR 30 mL/min due to high (>10%) risk of nephrogenic systemic fibrosis',
      'Administer a Group I linear non-ionic agent (gadodiamide) because linear chelates have lower viscosity',
      'Initiate urgent temporary haemodialysis via a new central venous catheter immediately after a Group II GBCA solely to prevent NSF in a non-dialysis patient',
      'Proceed safely using the lowest diagnostic dose of an ACR Group II macrocyclic/high-stability GBCA (e.g. gadoterate meglumine, gadobutrol, or gadoteridol) — Group II GBCAs carry an exceedingly low (<0.07%, near-zero) NSF risk even at eGFR <30 mL/min, and initiation of haemodialysis in non-dialysis patients is NOT indicated',
      'Administer high-dose intravenous iodinated CT contrast instead because iodinated contrast is completely non-nephrotoxic in eGFR 22'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'A landmark update in the joint ACR / National Kidney Foundation (NKF) 2021 Consensus Statement resolved decades of over-restriction of life-saving contrast MRI in kidney disease. Nephrogenic systemic fibrosis (NSF) was overwhelmingly linked to older unstable Group I linear GBCAs (gadodiamide, gadopentetate dimeglumine, gadoversetamide), which remain strictly CONTRAINDICATED in eGFR <30 or AKI. By contrast, ACR GROUP II GBCAs — macrocyclic agents (gadobutrol, gadoterate meglumine, gadoteridol) and high-stability gadobenate dimeglumine — tightly cage the gadolinium ion and carry an exceedingly low, near-zero (<0.07%) incidence of unconfounded NSF even in stage 4-5 CKD and dialysis! Accordingly, ACR/NKF 2021 states that when clinically indicated, Group II GBCAs should NOT be withheld solely for eGFR <30 mL/min, routine renal function screening is optional before Group II agents, and initiating haemodialysis solely to clear a Group II GBCA in a non-dialysis patient is NOT indicated (as dialysis access carries far greater harm than Group II GBCA exposure).',
    incorrectOptionExplanations: {
      '0': 'This outdated blanket ban conflates unstable Group I linear GBCAs with modern ultra-stable Group II macrocyclic GBCAs; withholding essential CMR in suspected cardiac sarcoidosis causes far greater clinical harm.',
      '1': 'Group I linear chelates (gadodiamide) release free Gd3+ ions and are the primary cause of NSF — strictly CONTRAINDICATED in eGFR <30!',
      '2': 'ACR/NKF 2021 explicitly advises AGAINST initiating haemodialysis in non-dialysis patients (or altering routine dialysis schedules solely for Group II GBCA clearance) because catheter/dialysis morbidity vastly outweighs near-zero Group II NSF risk.',
      '4': 'Iodinated CT contrast does not provide standard CMR LGE tissue characterisation and carries genuine contrast-associated AKI risk at eGFR 22 mL/min (whereas GBCAs at standard MRI doses are NOT nephrotoxic!).'
    },
    pathophysiology: 'Macrocyclic Group II chelates enclose trivalent gadolinium (Gd3+) within a rigid pre-organised ring cavity with extremely high kinetic stability, preventing transmetallation and tissue deposition that triggers fibrocytic NSF.',
    clinicalReasoning: 'Clinically high-value CMR (cardiac sarcoidosis/amyloid/viability) + eGFR 22 -> NEVER use Group I linear GBCA (gadodiamide) -> DO proceed with standard lowest diagnostic dose of Group II macrocyclic GBCA (gadobutrol / gadoterate / gadoteridol) -> DO NOT initiate dialysis in a non-dialysis patient!',
    clinicalManagementImplications: 'Use a standard single diagnostic dose (0.1-0.15 mmol/kg) of a macrocyclic Group II GBCA, avoid unnecessary repeat doses within 24 hours, and document the exact agent and dose.',
    examinationPearl: 'ACR/NKF 2021 GBCA rule: Group I linear GBCAs (gadodiamide) = CONTRAINDICATED in eGFR <30 (cause NSF). Group II macrocyclic GBCAs (gadobutrol, gadoterate, gadoteridol) = near-zero (<0.07%) NSF risk -> DO NOT withhold clinically indicated CMR in CKD 4-5 & DO NOT start dialysis to clear Group II GBCA!',
    commonExaminationTrap: 'Refusing a life-saving cardiac sarcoidosis LGE CMR in CKD 4 under outdated 2007 blanket gadolinium bans, or ordering unnecessary central-line haemodialysis post-macrocyclic GBCA.',
    guidelineIds: [
      { id: 'acr-nkf-2021-gbca-kidney', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'scmr-2020-standardized-protocols', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['cmr', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1980',
    batchId: 'phase-7a-batch-40',
    title: 'OCT-guided calcium modification (intravascular lithotripsy / atherectomy) prior to DES implantation',
    category: 'Interventional cardiology',
    subcategory: 'Calcified lesion preparation',
    learningObjective: 'Apply the OCT "Rule of 5s" calcium score (>180-degree arc, >0.5 mm thickness, >5 mm length) to mandate upfront calcium fracture with IVL or atherectomy BEFORE stent deployment.',
    difficulty: 'Advanced',
    questionType: 'Coronary angiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 90,
    patientDemographics: '74-year-old man',
    medicalHistory: 'Diabetes, stage 3b CKD, and refractory CCS class III angina from a heavily calcified proximal LAD lesion.',
    clinicalExamination: 'BP 132/76 mmHg, HR 64 bpm.',
    clinicalVignette: 'During complex PCI of a heavily calcified proximal LAD stenosis (reference vessel diameter 3.5 mm), pre-stent optical coherence tomography (OCT) passes cleanly across the lesion and demonstrates a 320-degree circumferential arc of dense concentric calcium measuring 1.1 mm in thickness and 14 mm in length (OCT calcium score 4/4). A 3.5 mm non-compliant balloon fails to fully expand ("dog-boning" waist persists at 18 atm). What is the most appropriate next procedural step?',
    investigations: [
      { label: 'Pre-PCI OCT calcium assessment', value: '320-degree calcium arc (>180), thickness 1.1 mm (>0.5 mm), length 14 mm (>5 mm) — OCT calcium score 4/4', abnormal: true },
      { label: 'Balloon predilatation', value: 'Persistent waist ("dog-boning") on 1:1 non-compliant balloon at 18 atm', abnormal: true }
    ],
    options: [
      'Deploy the drug-eluting stent immediately and attempt to crack the calcium afterward at 30 atm',
      'Abort PCI permanently and tell the patient calcified arteries cannot be treated percutaneously',
      'Deploy a bare-metal stent because bare metal resists underexpansion',
      'Inflate a 4.5 mm oversized compliant balloon to 24 atm to force expansion',
      'Perform dedicated upfront calcium modification (intravascular lithotripsy [IVL] or rotational/orbital atherectomy) to fracture the concentric calcific ring and confirm full 1:1 non-compliant balloon expansion BEFORE implanting the drug-eluting stent'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Stent underexpansion caused by rigid circumferential coronary calcium is the single strongest mechanical predictor of catastrophic stent thrombosis and in-stent restenosis. On OCT, the validated Fujino "Rule of 5s" calcium score (arc >180 degrees [2 points] + thickness >0.5 mm [1 point] + length >5 mm [1 point] = total 4 points -> high risk of stent underexpansion!) mandates UPFRONT dedicated calcium modification BEFORE any stent enters the vessel! Because the OCT catheter crossed the lesion and calcium is deep (1.1 mm) and concentric (320 degrees) in a large 3.5 mm artery, intravascular lithotripsy (IVL — sonic pressure waves fracturing both superficial AND deep circumferential calcium safely with low perforation/no-reflow risk, Disrupt CAD III) or rotational/orbital atherectomy (particularly if uncrossable by balloon/IVL) should be performed until a 1:1 non-compliant balloon expands completely without a waist on two orthogonal views — ONLY THEN deploy the DES!',
    incorrectOptionExplanations: {
      '0': 'NEVER deploy a stent into an undilated calcified lesion ("stent jail") — trapped underexpanded stents are extraordinarily difficult and hazardous to dilate afterward and carry extreme stent thrombosis risk.',
      '1': 'Modern calcium modification tools (IVL, rotational/orbital atherectomy, cutting/scoring balloons) achieve >90-95% procedural success in severe calcific CAD.',
      '2': 'Bare-metal stents suffer equally from underexpansion plus massive neointimal restenosis.',
      '3': 'Grossly oversizing a compliant balloon (4.5 mm in a 3.5 mm vessel) at 24 atm causes catastrophic coronary artery rupture (Ellis Type III perforation) at the non-calcified wall segment while failing to crack the thick calcium.'
    },
    pathophysiology: 'Thick (>0.5 mm) concentric (>270 deg) calcified plaques resist standard radial balloon expansion; acoustic shockwaves (IVL) create selective tensile stress fractures in rigid calcium while sparing elastic soft vascular tissue, restoring vessel compliance.',
    clinicalReasoning: 'OCT "Rule of 5s" score 4/4 (arc >180, thickness >0.5 mm, length >5 mm) + NC balloon waist -> DO NOT STENT YET! -> Crack calcium upfront with IVL (ideal for deep concentric crossable calcium) or atherectomy (ideal for balloon-uncrossable nodular/ostial calcium) -> verify 1:1 NC balloon full expansion -> deploy DES -> post-PCI OCT/IVUS check.',
    clinicalManagementImplications: 'After IVL/atherectomy and full 1:1 NC balloon expansion, verify calcium fractures and optimal minimum stent area (>5.5 mm2, >80-90% reference) on post-PCI OCT.',
    examinationPearl: 'OCT Calcium "Rule of 5s": Arc >180 deg (+2) + Thickness >0.5 mm (+1) + Length >5 mm (+1) = score 4 -> MANDATES upfront calcium modification (IVL for deep concentric crossable calcium; Rotational/Orbital atherectomy for uncrossable calcium) BEFORE stenting! Never stent an undilated waist!',
    commonExaminationTrap: 'Stenting through an undilated calcified waist hoping to fix expansion afterward with high-pressure post-dilatation.',
    guidelineIds: [
      { id: 'eapci-2018-intracoronary-imaging-p1', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'esc-2024-ccs', recommendationClass: 'I', levelOfEvidence: 'A' }
    ],
    relatedModuleLinks: ['angiography', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1981',
    batchId: 'phase-7a-batch-40',
    title: 'Immediate cath-lab rescue for Ellis Type III large-vessel coronary perforation',
    category: 'Interventional cardiology',
    subcategory: 'Coronary perforation management',
    learningObjective: 'Execute the exact emergency sequence for Ellis Type III large-vessel coronary perforation: immediate 1:1 balloon tamponade, covered stent via dual-guide technique, and cautious timing of heparin reversal.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Complication recognition',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '75-year-old woman',
    medicalHistory: 'Heavy calcified mid-LAD PCI post-dilated at high pressure.',
    clinicalExamination: 'Abrupt severe chest pain on cath-lab table, BP plunges from 130/75 to 74/46 mmHg, HR 118 bpm, fluoroscopy shows loss of cardiac border motion.',
    clinicalVignette: 'Immediately after high-pressure post-dilatation of a calcified mid-LAD stent, angiography reveals a brisk, active jet of free contrast streaming through a >1 mm arterial wall tear directly into the pericardial space (Ellis Type III coronary perforation). Within 30 seconds the patient\'s blood pressure drops to 74/46 mmHg and fluoroscopy shows an immobile cardiac silhouette. What is the FIRST immediate life-saving cath-lab manoeuvre?',
    investigations: [
      { label: 'Coronary angiography', value: 'Ellis Type III perforation (free contrast jet streaming from mid-LAD into pericardial space)', abnormal: true },
      { label: 'Haemodynamics', value: 'BP 74/46 mmHg, HR 118 bpm, impending acute haemorrhagic cardiac tamponade', abnormal: true }
    ],
    options: [
      'IMMEDIATELY inflate a 1:1 sized semi-compliant balloon at low pressure (4-8 atm) directly across the mid-LAD perforation site to arrest pericardial haemorrhage, simultaneously prepare bedside echo-guided pericardiocentesis and a covered stent (using a second "ping-pong" guide catheter to minimise unsealed time), and AVOID reversing heparin with protamine while wires/catheters remain inside the coronary arteries',
      'Immediately pull all guidewires and catheters out of the LAD and administer 50 mg IV protamine sulfate first before controlling the tear',
      'Administer intracoronary adenosine and nitroprusside to improve distal TIMI flow',
      'Deliver subcutaneous fat or microcoils into the proximal LAD main vessel',
      'Leave the perforation unsealed and observe conservatively because Ellis Type III perforations seal spontaneously'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Ellis Type III coronary perforation (frank extravasation through a >=1 mm orifice into the pericardium) is one of the deadliest cath-lab emergencies (~20-40% mortality if mismanaged) causing explosive haemorrhagic tamponade within seconds. The golden first-second rule is IMMEDIATE PROLONGED BALLOON TAMPONADE: advance a 1:1 sized semi-compliant balloon (often the same balloon already on the wire!) across the tear and inflate at low pressure (4-8 atm) to instantly stop pericardial bleeding while preserving wire access. Simultaneously call for help, perform urgent echo/fluoro-guided pericardiocentesis (with autotransfusion if severe shock) to restore BP, alert cardiac surgery, and prepare a covered stent (e.g. PK Papyrus / Graftmaster) — ideally via a SECOND ("ping-pong") guide catheter from a second access site so the sealing balloon stays inflated until the exact second the covered stent slides into position! Crucially, DO NOT reverse heparin with protamine while balloons/wires/guides remain in the coronaries (causes catastrophic instant thrombosis of the entire left main/LAD) — reverse heparin ONLY AFTER bleeding control/covered stenting or distal wire exit.',
    incorrectOptionExplanations: {
      '1': 'Pulling the guidewire loses coronary access permanently and reversing heparin first causes lethal thrombotic arrest while the tear continues pouring blood into the pericardium.',
      '2': 'Vasodilators dilate the vessel and worsen catastrophic haemorrhage.',
      '3': 'Coils/fat embolisation are used exclusively for DISTAL small-vessel wire-tip perforations (not large proximal/mid-LAD main vessels, where embolisation causes massive anterior infarction — large vessels require covered stents!).',
      '4': 'Ellis Type III perforations almost never seal spontaneously and rapidly cause fatal cardiac tamponade.'
    },
    pathophysiology: 'Full-thickness disruption of the calcified adventitia allows arterial-pressure systolic jets (100+ mmHg) to rapidly fill the non-compliant pericardial sac, collapsing right and left heart filling within 1-2 minutes.',
    clinicalReasoning: 'Ellis Type III large-vessel (mid-LAD) perforation -> Second 1: Inflate 1:1 balloon across tear (low atm) -> Second 30: Pericardiocentesis if tamponade + alert surgery -> Definitive seal: Covered stent via dual-guide ("ping-pong") technique (vs coils/fat for distal wire perforation!). Hold protamine until gear is out/stent sealed!',
    clinicalManagementImplications: 'After deploying the covered stent and confirming zero extravasation, leave the pericardial pigtail drain in place for 24h in CCU and prescribe strict prolonged DAPT (covered stents carry elevated stent thrombosis risk).',
    examinationPearl: 'Ellis Type III large-vessel perforation rescue: (1) IMMEDIATE 1:1 balloon tamponade at low atm (NEVER lose wire!), (2) Urgent pericardiocentesis for tamponade, (3) Covered stent via "ping-pong" dual guide (vs coils/fat for distal wire perforations), (4) Delay protamine until covered stent/gear clear to avoid fatal coronary thrombosis!',
    commonExaminationTrap: 'Pulling the coronary wire out or reversing heparin with protamine BEFORE achieving balloon tamponade and covered stent sealing.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'I', levelOfEvidence: 'C' },
      { id: 'eapci-2019-intracoronary-imaging-p2', recommendationClass: 'IIa', levelOfEvidence: 'C' }
    ],
    relatedModuleLinks: ['angiography', 'haemodynamics', 'qbank']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1982',
    batchId: 'phase-7a-batch-40',
    title: 'Intracoronary imaging diagnosis of mechanical root causes in subacute stent thrombosis',
    category: 'Interventional cardiology',
    subcategory: 'Stent thrombosis and stent failure',
    learningObjective: 'Mandate intracoronary imaging (OCT/IVUS) during emergent PCI for stent thrombosis to identify and correct underlying mechanical defects (underexpansion, edge dissection, malapposition).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '62-year-old man',
    medicalHistory: 'Underwent angiography-guided proximal LAD DES PCI 6 days ago for NSTEMI. Adherent to aspirin 75 mg and clopidogrel 75 mg daily.',
    clinicalExamination: 'Acute recurrent severe chest pain, anterior ST elevation 4 mm in V1-V4, BP 106/66 mmHg, HR 98 bpm.',
    clinicalVignette: 'Six days after angiography-guided proximal LAD drug-eluting stent implantation for NSTEMI, a 62-year-old man compliant with aspirin and clopidogrel presents with acute anterior STEMI. Emergent angiography confirms thrombotic total occlusion inside the proximal LAD stent (ARC definite subacute stent thrombosis). After wire crossing and gentle thrombus clearance restoring TIMI 3 flow, what is the Class IIa/I EAPCI consensus-mandated step BEFORE deciding on further ballooning or re-stenting?',
    investigations: [
      { label: 'Emergent angiography', value: 'Definite subacute (day 6) thrombotic occlusion of proximal LAD DES', abnormal: true },
      { label: 'Current DAPT', value: 'Adherent to aspirin + clopidogrel', abnormal: false }
    ],
    options: [
      'Immediately implant a second drug-eluting stent layer inside the occluded stent without imaging',
      'Perform intracoronary imaging (OCT or IVUS) to identify the exact mechanical cause of stent failure (such as severe stent underexpansion, major edge dissection, or malapposition) so therapy targets the root defect, AND escalate P2Y12 therapy from clopidogrel to prasugrel or ticagrelor',
      'Administer intravenous tenecteplase and avoid balloon dilatation',
      'Discharge on aspirin plus clopidogrel at the exact same dose once TIMI 3 flow returns',
      'Switch from DAPT to single-agent aspirin monotherapy to reduce stent thrombogenicity'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Acute (<24h) and subacute (1-30 days) stent thrombosis is driven overwhelmingly by TWO addressable factors: (1) MECHANICAL procedural defects — most commonly severe stent underexpansion, major untreated stent-edge dissection, incomplete lesion coverage (geographic miss), or gross malapposition — and (2) inadequate antiplatelet inhibition (DAPT non-adherence or clopidogrel non-response/CYP2C19 loss-of-function). EAPCI 2019 Intracoronary Imaging Part 2 Consensus and ESC 2023 ACS guidelines strongly recommend INTRACORONARY IMAGING (OCT or IVUS, Class IIa/I) in ALL cases of stent failure (stent thrombosis or in-stent restenosis) to diagnose the exact mechanism: if underexpansion is found, high-pressure non-compliant ballooning (or IVL if underlying rigid calcium) fixes the root cause WITHOUT adding an unnecessary extra metal layer (re-stenting an underexpanded stent worsens lumen loss and repeats thrombosis!); if a major edge dissection is found, targeted edge stenting seals it. Simultaneously, escalate antiplatelet therapy from clopidogrel to a potent P2Y12 inhibitor (prasugrel or ticagrelor).',
    incorrectOptionExplanations: {
      '0': 'Blindly placing a second DES inside an underexpanded first stent doubles metallic strut burden without fixing the underlying underexpansion and triggers recurrent thrombosis.',
      '2': 'Primary mechanical PCI with imaging-guided correction is vastly superior to fibrinolysis for acute stent thrombosis.',
      '3': 'Continuing clopidogrel without addressing possible clopidogrel non-responsiveness or verifying mechanical expansion invites fatal repeat stent thrombosis.',
      '4': 'Dropping P2Y12 blockade immediately after stent thrombosis causes almost certain recurrent lethal occlusion.'
    },
    pathophysiology: 'Underexpanded struts disturb laminar shear stress, creating flow stagnation and high-shear platelet activation zones, while untreated edge dissections expose thrombogenic medial tissue factor directly to circulating blood.',
    clinicalReasoning: 'Subacute stent thrombosis (day 6 on clopidogrel) -> emergent PCI restore flow -> MANDATORY OCT/IVUS to diagnose mechanical root cause (underexpansion -> NC balloon/IVL, NOT blind re-stent; edge dissection -> seal edge) + escalate clopidogrel -> prasugrel or ticagrelor!',
    clinicalManagementImplications: 'Verify optimal final minimum stent area on post-optimisation OCT/IVUS, switch clopidogrel to prasugrel/ticagrelor (checking stroke/bleeding contraindications), and verify strict medication adherence.',
    examinationPearl: 'Stent failure (stent thrombosis or ISR) rule: ALWAYS perform OCT or IVUS (EAPCI Part 2 Consensus)! #1 mechanical cause of early stent thrombosis = stent underexpansion (treat with NC balloon/IVL, NOT blind extra stent) + escalate clopidogrel -> prasugrel/ticagrelor.',
    commonExaminationTrap: 'Reflexively deploying a second layer of stent inside a thrombosed stent without performing OCT or IVUS to find severe underexpansion.',
    guidelineIds: [
      { id: 'eapci-2019-intracoronary-imaging-p2', recommendationClass: 'IIa', levelOfEvidence: 'C' },
      { id: 'esc-2023-acs', recommendationClass: 'I', levelOfEvidence: 'C' }
    ],
    relatedModuleLinks: ['angiography', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1983',
    batchId: 'phase-7a-batch-40',
    title: 'Coronary artery calcium (CAC) scoring in borderline/intermediate-risk primary prevention (MESA)',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Primary prevention risk reclassification and CAC',
    learningObjective: 'Use non-contrast CAC scoring (CAC = 0 vs CAC >=100) to refine statin shared decision-making in intermediate-risk primary prevention adults while recognising exceptions where CAC = 0 does not defer statins.',
    difficulty: 'Foundation',
    questionType: 'Risk stratification',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 80,
    patientDemographics: '56-year-old man',
    medicalHistory: 'Non-smoker, non-diabetic, no family history of premature CAD. Borderline-intermediate 10-year ASCVD risk of 9.2% (LDL-C 3.5 mmol/L / 135 mg/dL). Hesitant about starting lifelong daily statin therapy.',
    clinicalExamination: 'BP 126/78 mmHg, BMI 26 kg/m2, completely asymptomatic.',
    clinicalVignette: 'A 56-year-old asymptomatic non-smoking, non-diabetic man with no family history of premature CAD has an intermediate 10-year ASCVD risk of 9.2% (LDL-C 3.5 mmol/L) and is uncertain whether to start statin therapy. A non-contrast ECG-gated coronary artery calcium (CAC) CT scan yields an Agatston score of 0. Based on the MESA cohort and AHA/ACC 2018 Cholesterol / SCCT 2021 CAC guidelines, what is the most appropriate interpretation and plan?',
    investigations: [
      { label: '10-year ASCVD risk & Lipids', value: '9.2% intermediate risk; LDL-C 3.5 mmol/L (135 mg/dL); non-smoker, non-diabetic', abnormal: false },
      { label: 'Coronary artery calcium (CAC) score', value: 'Agatston score = 0', abnormal: false }
    ],
    options: [
      'CAC = 0 provides no risk reclassification — start atorvastatin 80 mg plus ezetimibe immediately',
      'Order immediate invasive coronary angiography to exclude soft non-calcified left main stenosis in an asymptomatic man',
      'CAC = 0 ("power of zero") strongly downgrades his 10-year ASCVD event risk below the statin threshold (<5%) — it is reasonable (Class IIa) to withhold/defer statin therapy, reinforce lifestyle optimisation, and consider repeating CAC in 5-10 years',
      'CAC = 0 proves lifelong immunity from atherosclerosis so he never requires cardiovascular risk reassessment again',
      'Start low-dose aspirin 75 mg daily instead of a statin because CAC = 0 indicates aspirin benefit'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'In the landmark Multi-Ethnic Study of Atherosclerosis (MESA; Detrano et al. NEJM 2008 and subsequent 10-year follow-ups), a coronary artery calcium (CAC) score of 0 ("power of zero") in asymptomatic borderline/intermediate-risk (5-19.9% 10-year ASCVD risk) adults reclassified actual 10-year ASCVD event rates to <3-5%, below the threshold of net statin benefit. Both AHA/ACC 2018 Cholesterol guidelines (Class IIa Level B) and SCCT 2021 CAC Consensus state that when statin initiation is uncertain in intermediate-risk primary prevention: (1) CAC = 0 makes it reasonable to withhold/defer statin therapy and reassess in 5-10 years — PROVIDED the patient does NOT have diabetes mellitus, active heavy smoking, LDL-C >=4.9 mmol/L (>=190 mg/dL), or strong family history of premature ASCVD (where statins are NOT deferred despite CAC = 0!); (2) CAC 1-99 favours statins especially age >=55; and (3) CAC >=100 (or >=75th percentile) strongly warrants statin initiation (Class I/IIa).',
    incorrectOptionExplanations: {
      '0': 'CAC = 0 is the single strongest negative risk-reclassification marker in primary prevention and specifically informs deferring statins in uncertain non-diabetic non-smoking intermediate-risk adults.',
      '1': 'Invasive coronary angiography has zero role in an asymptomatic man with CAC = 0.',
      '3': 'Atherosclerosis develops dynamically with age; the "warranty period" of CAC = 0 is typically 5-7 (up to 10) years, after which risk reassessment/repeat CAC may be considered.',
      '4': 'Primary prevention aspirin causes net bleeding harm when CAC = 0 (net benefit of primary-prevention aspirin emerges only at high CAC >=100-300 with low bleeding risk, if at all).'
    },
    pathophysiology: 'Coronary intimal calcification tracks cumulative subclinical atherosclerotic plaque burden tightly; absence of detectable coronary calcium in middle-aged non-diabetic non-smokers correlates with extremely low 10-year myocardial infarction risk.',
    clinicalReasoning: 'Asymptomatic intermediate-risk adult uncertain about statin -> check exclusions first (NO diabetes, NO active smoking, NO FH/LDL >=4.9, NO premature family Hx!) -> CAC = 0 -> Class IIa reasonable to defer statin + lifestyle + recheck 5-10 yrs. (If CAC >=100 or >=75th percentile -> START statin!)',
    clinicalManagementImplications: 'Reinforce Mediterranean-style diet, regular aerobic exercise, and blood pressure control, and schedule cardiovascular risk reassessment (with optional repeat CAC) in 5-7 years.',
    examinationPearl: 'CAC scoring in uncertain intermediate-risk primary prevention (MESA / AHA-ACC Class IIa): CAC = 0 -> safe to DEFER statin (5-10 yr warranty) EXCEPT in diabetes, active smoking, LDL >=4.9 (190 mg/dL), or strong premature family Hx! CAC >=100 (or >=75th percentile) -> START statin.',
    commonExaminationTrap: 'Forgetting the four critical exceptions where CAC = 0 must NOT defer statin therapy (diabetes, active smoking, severe hypercholesterolaemia >=190 mg/dL, strong family history of premature CAD).',
    guidelineIds: [
      { id: 'aha-acc-2018-cholesterol', recommendationClass: 'IIa', levelOfEvidence: 'B' },
      { id: 'scct-2021-plaque-cac-consensus', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    trialIds: ['study-mesa-cac-2008'],
    relatedModuleLinks: ['ct', 'trials', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1984',
    batchId: 'phase-7a-batch-40',
    title: 'Residual hypertriglyceridaemia risk reduction with purified icosapent ethyl vs mixed omega-3 (REDUCE-IT)',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Hypertriglyceridaemia and omega-3 fatty acids',
    learningObjective: 'Differentiate purified EPA icosapent ethyl 2 g twice daily (REDUCE-IT 25% MACE reduction) from over-the-counter mixed EPA+DHA fish oil (STRENGTH neutral) and note the small excess AF risk.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '64-year-old man',
    medicalHistory: 'Established coronary artery disease (prior PCI) and type 2 diabetes mellitus. Taking rosuvastatin 40 mg and ezetimibe 10 mg daily with LDL-C at target (1.2 mmol/L), HbA1c 51 mmol/mol, no history of atrial fibrillation.',
    clinicalExamination: 'BP 122/74 mmHg, HR 66 bpm regular, BMI 29 kg/m2.',
    clinicalVignette: 'A 64-year-old man with established CAD and type 2 diabetes has achieved an LDL-C of 1.2 mmol/L (46 mg/dL) on rosuvastatin plus ezetimibe, yet his fasting triglycerides remain persistently elevated at 2.8 mmol/L (248 mg/dL) despite lifestyle optimisation and good glycaemic control. Which specific triglyceride-targeting pharmacotherapy demonstrated a 25% reduction in major adverse cardiovascular events in REDUCE-IT (ESC/EAS Dyslipidaemias Class IIa), and which cardiac arrhythmia adverse effect requires awareness?',
    investigations: [
      { label: 'Fasting lipid profile', value: 'LDL-C 1.2 mmol/L (at goal); fasting triglycerides 2.8 mmol/L (248 mg/dL, range 1.5-5.6 mmol/L)', abnormal: true },
      { label: 'Cardiac rhythm', value: 'Sinus rhythm, no history of atrial fibrillation', abnormal: false }
    ],
    options: [
      'Over-the-counter mixed EPA/DHA fish oil capsules 1 g daily (proven identical to icosapent ethyl in STRENGTH)',
      'Gemfibrozil 600 mg twice daily combined with rosuvastatin 40 mg daily',
      'Fenofibrate 160 mg daily because PROMINENT proved fibrates cut MACE by 25% on top of statins',
      'Purified eicosapentaenoic acid — icosapent ethyl 2 g twice daily (4 g/day total) — which cut 5-point MACE by 25% in REDUCE-IT (noting a small ~1-1.5% absolute excess in atrial fibrillation/flutter and minor bleeding)',
      'High-dose extended-release niacin 2 g daily'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'In the landmark REDUCE-IT trial (8,179 statin-treated patients with established ASCVD or diabetes + risk factors, controlled LDL-C, and fasting triglycerides 1.5-5.6 mmol/L [135-499 mg/dL]), high-dose purified eicosapentaenoic acid (icosapent ethyl 2 g twice daily = 4 g/day) significantly reduced 5-point MACE (CV death, MI, stroke, coronary revascularisation, unstable angina) by 25% (HR 0.75, p < 0.001) and CV death by 20%. ESC/EAS Dyslipidaemias guidelines recommend icosapent ethyl 2 g BD (Class IIa Level B) in high/very-high-risk statin-treated patients with persistent TG 1.5-5.6 mmol/L. Crucially: (1) mixed EPA+DHA carboxylic acids FAILED completely in STRENGTH (zero MACE reduction), so over-the-counter fish oil is NOT interchangeable; (2) fibrates (pemafibrate in PROMINENT, fenofibrate in ACCORD) FAILED to lower MACE on top of statins (and gemfibrozil + statin causes severe rhabdomyolysis!); and (3) high-dose omega-3 therapy including icosapent ethyl carries a modest increased risk of incident ATRIAL FIBRILLATION (~3.1% vs 2.1% hospitalised AF in REDUCE-IT) and minor bleeding.',
    incorrectOptionExplanations: {
      '0': 'STRENGTH (mixed EPA+DHA 4 g/day) and VITAL/ASCEND (1 g/day fish oil) were completely NEUTRAL for cardiovascular events; only purified EPA (icosapent ethyl 4 g/day) achieved positive MACE outcomes.',
      '1': 'Gemfibrozil inhibits statin glucuronidation and dramatically increases lethal rhabdomyolysis when combined with statins (strictly contraindicated!).',
      '2': 'PROMINENT (pemafibrate) and ACCORD-Lipid (fenofibrate) showed ZERO overall MACE reduction when added to statins; fibrates are reserved primarily to prevent acute pancreatitis when triglycerides exceed 5.6-10 mmol/L (>500-885 mg/dL).',
      '4': 'Niacin failed in AIM-HIGH and HPS2-THRIVE while increasing diabetes, myopathy, and infection.'
    },
    pathophysiology: 'Purified eicosapentaenoic acid (EPA) integrates into vascular endothelial and atheromatous plaque membranes without raising LDL-C (unlike DHA), stabilising fibrous caps, lowering oxidised lipids and inflammatory eicosanoids, and modestly inhibiting platelet aggregation.',
    clinicalReasoning: 'Statin-treated ASCVD + LDL-C at goal + persistent TG 1.5-5.6 mmol/L -> purified EPA icosapent ethyl 2 g BD (REDUCE-IT: -25% MACE; ESC/EAS Class IIa). Remember: mixed EPA+DHA (STRENGTH) & fibrates (PROMINENT) = NEUTRAL; NEVER gemfibrozil + statin; watch for modest AF increase!',
    clinicalManagementImplications: 'Monitor periodically for symptoms of new-onset atrial fibrillation and minor bruising, and remember that severe hypertriglyceridaemia (>10 mmol/L / >885 mg/dL) requires immediate low-fat diet/alcohol cessation + fenofibrate to prevent acute pancreatitis.',
    examinationPearl: 'Persistent TG 1.5-5.6 mmol/L on statin in ASCVD -> Purified EPA Icosapent ethyl 2 g BD (REDUCE-IT: -25% MACE; watch small ~1% excess AF risk). Mixed EPA+DHA (STRENGTH) & fibrates (PROMINENT) = NEUTRAL. NEVER combine gemfibrozil + statin (rhabdomyolysis)!',
    commonExaminationTrap: 'Substituting over-the-counter fish oil or fenofibrate for icosapent ethyl, or combining gemfibrozil with a statin.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'IIa', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1985',
    batchId: 'phase-7a-batch-40',
    title: 'Mandatory alpha-before-beta blockade in preoperative phaeochromocytoma preparation',
    category: 'Hypertension',
    subcategory: 'Secondary hypertension and phaeochromocytoma',
    learningObjective: 'Mandate alpha-adrenergic blockade and volume expansion BEFORE adding any beta-blocker in phaeochromocytoma to prevent unopposed alpha-mediated hypertensive crisis.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '42-year-old woman',
    medicalHistory: 'Episodic pounding headaches, profuse sweating, palpitations, and paroxysmal BP spikes to 220/124 mmHg.',
    clinicalExamination: 'BP 178/104 mmHg, resting sinus tachycardia 114 bpm, postural BP drop of 18 mmHg on standing.',
    clinicalVignette: 'A 42-year-old woman with paroxysmal severe hypertension, diaphoresis, and sinus tachycardia (114 bpm) has plasma-free normetanephrine and metanephrine levels >8 times the upper limit of normal. Abdominal CT confirms a 4.2 cm right adrenal phaeochromocytoma. She is scheduled for laparoscopic adrenalectomy in 3 weeks. Which preoperative pharmacological sequence is MANDATORY to prevent lethal hypertensive crisis and pulmonary oedema?',
    investigations: [
      { label: 'Plasma-free metanephrines', value: 'Normetanephrine & metanephrine >8x ULN (diagnostic of phaeochromocytoma)', abnormal: true },
      { label: 'Abdominal CT', value: '4.2 cm vascular right adrenal mass (phaeochromocytoma)', abnormal: true }
    ],
    options: [
      'Start intravenous metoprolol immediately to slow her heart rate of 114 bpm before giving any alpha-blocker',
      'Proceed directly to laparoscopic adrenalectomy tomorrow without preoperative adrenergic blockade',
      'Start oral labetalol monotherapy as first-line because it has stronger alpha-blockade than beta-blockade',
      'Start oral verapamil plus furosemide diuresis to shrink plasma volume before surgery',
      'Initiate selective or non-selective ALPHA-adrenergic blockade (doxazosin or phenoxybenzamine) PLUS high-sodium diet and oral fluid volume expansion for 7-14 days FIRST, adding a beta-blocker ONLY AFTER adequate alpha-blockade is established if tachycardia persists'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'In phaeochromocytoma, massive episodic adrenaline/noradrenaline release stimulates BOTH alpha-1 vascular vasoconstriction AND beta-2 skeletal-muscle vasodilatation. Giving a beta-blocker BEFORE establishing adequate alpha-blockade eliminates protective beta-2 vasodilatation while leaving extreme alpha-1 vasoconstriction completely UNOPPOSED — precipitating violent paradoxical hypertensive crisis, flash pulmonary oedema, Takotsubo-like catecholamine cardiomyopathy, and cardiac arrest! Therefore, preoperative preparation (Class I) mandates: (1) ALPHA-BLOCKADE FIRST (phenoxybenzamine or selective alpha-1 blocker doxazosin) for at least 7-14 days targeting seated BP <130/80 mmHg and upright SBP >90 mmHg; (2) generous salt and fluid intake to expand chronically contracted catecholamine-depleted intravascular volume (preventing catastrophic postoperative hypotension once the tumour is ligated!); and (3) adding a beta-1 selective beta-blocker ONLY AFTER full alpha-blockade if reflex tachycardia (>80-90 bpm) persists.',
    incorrectOptionExplanations: {
      '0': 'Starting a beta-blocker before alpha-blockade causes unopposed alpha-1 vasoconstriction and lethal hypertensive crisis / cardiogenic pulmonary oedema.',
      '1': 'Operating on an unblocked phaeochromocytoma carries >25-50% perioperative mortality from intraoperative catecholamine storm during tumour manipulation.',
      '2': 'Labetalol has a ~7:1 beta-to-alpha blocking ratio (predominantly a beta-blocker!) and can itself trigger paradoxical hypertensive crisis if used alone without prior full alpha-blockade.',
      '3': 'Phaeochromocytoma patients are severely volume-contracted; diuretics worsen intravascular depletion and trigger catastrophic postoperative vasodilatory shock.'
    },
    pathophysiology: 'Chronically elevated catecholamines cause intense arteriolar vasoconstriction and pressure natriuresis (contracting plasma volume by 15-25%); alpha-1 blockade restores vascular capacitance while fluid/salt repletion refills volume prior to sudden tumour resection.',
    clinicalReasoning: 'Paroxysmal HTN + headache + diaphoresis + tachycardia -> plasma-free/24h urine metanephrines (most sensitive test) -> adrenal CT/MRI -> Pre-op: Step 1 ALPHA-blocker (phenoxybenzamine/doxazosin) + SALT/FLUIDS x 7-14 days -> Step 2 Beta-blocker ONLY AFTER alpha-blockade! (Avoid lone labetalol & diuretics.)',
    clinicalManagementImplications: 'Screen ALL phaeochromocytoma patients for hereditary syndromes (~30-40% are genetic: MEN2/RET, VHL, NF1, SDHB/SDHD) and monitor closely for postoperative hypotension and hypoglycaemia after adrenalectomy.',
    examinationPearl: 'Phaeochromocytoma golden rule: ALPHA-blocker (phenoxybenzamine/doxazosin) + SALT/FLUIDS for 7-14 days FIRST -> add Beta-blocker ONLY AFTER alpha-blockade! NEVER give beta-blocker (or lone labetalol, which is 7:1 beta:alpha) first -> unopposed alpha crisis!',
    commonExaminationTrap: 'Treating the 114 bpm sinus tachycardia first with metoprolol or starting labetalol monotherapy before alpha-blockade.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'I', levelOfEvidence: 'C' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'I', levelOfEvidence: 'C' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1986',
    batchId: 'phase-7a-batch-40',
    title: 'Medical therapy vs renal revascularisation in atherosclerotic renal artery stenosis vs FMD (CORAL / ASTRAL)',
    category: 'Hypertension',
    subcategory: 'Renovascular hypertension',
    learningObjective: 'Distinguish medical-first management of stable atherosclerotic renal artery stenosis (CORAL / ASTRAL) from specific stenting exceptions (flash pulmonary oedema / Pickering syndrome) and balloon angioplasty for FMD.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '71-year-old man',
    medicalHistory: 'Diffuse coronary and peripheral atherosclerosis, hypertension well controlled (home BP 126/74 mmHg) on amlodipine, perindopril, and indapamide. Stable eGFR 58 mL/min over 3 years. No history of flash pulmonary oedema.',
    clinicalExamination: 'BP 126/74 mmHg, HR 64 bpm, euvolaemic, clear lungs.',
    clinicalVignette: 'During CT angiography for intermittent claudication, a 71-year-old man is incidentally found to have an 80% ostial atherosclerotic stenosis of the right renal artery (normal left renal artery). His blood pressure is well controlled at 126/74 mmHg on three standard drugs, his eGFR has remained completely stable at 58 mL/min/1.73 m2 for 3 years, and he has NEVER had flash pulmonary oedema. Based on the CORAL and ASTRAL randomised trials and ESC 2024 PAAD / HTN guidelines, what is the recommended management?',
    investigations: [
      { label: 'Renal CT angiography', value: '80% unilateral ostial atherosclerotic right renal artery stenosis; normal left renal artery', abnormal: true },
      { label: 'BP & Renal trajectory', value: 'BP well controlled 126/74 mmHg; completely stable eGFR 58 mL/min over 3 years; zero flash pulmonary oedema', abnormal: false }
    ],
    options: [
      'Continue optimal medical therapy (antihypertensives, high-intensity statin, antiplatelet, smoking cessation) and DO NOT perform routine renal artery stenting — CORAL and ASTRAL proved zero cardiovascular, renal, or mortality benefit from routine stenting in stable atherosclerotic RAS (ESC Class III)',
      'Perform urgent right renal artery stenting immediately because any >=70% atherosclerotic renal stenosis mandates revascularisation',
      'Discontinue perindopril immediately because ACE inhibitors are strictly contraindicated in unilateral renal artery stenosis',
      'Perform surgical aorto-renal bypass grafting to prevent future renal atrophy',
      'Perform renal balloon angioplasty without stenting because atherosclerotic ostial RAS behaves identically to fibromuscular dysplasia'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Two landmark multicentre randomised trials — ASTRAL (806 patients) and CORAL (947 patients) — definitively established that routine percutaneous renal artery stenting added to optimal medical therapy provides ZERO benefit in blood pressure control, renal function preservation, cardiovascular events, or all-cause mortality in stable atherosclerotic renal artery stenosis (ARAS), while exposing patients to procedural atheroembolism, dissection, and bleeding. Consequently, ESC 2024 PAAD & HTN guidelines assign routine revascularisation in stable ARAS a Class III (NOT recommended) rating! By sharp contrast, renal artery revascularisation IS reserved selectively (Class IIa/IIb) for: (1) recurrent FLASH PULMONARY OEDEMA ("Pickering syndrome") with bilateral (or solitary-kidney) severe ARAS, (2) truly refractory resistant hypertension despite maximal medical therapy, or (3) rapidly progressive otherwise unexplained renal failure with bilateral/solitary-kidney severe ARAS — AND for FIBROMUSCULAR DYSPLASIA (FMD, classic "string-of-beads" in younger women, where balloon angioplasty WITHOUT routine stenting is often curative!). Note also that ACEi/ARBs ARE safe and first-line in UNILATERAL RAS (monitor creatinine/K+ and avoid/caution only if >30% creatinine jump in bilateral/solitary-kidney RAS).',
    incorrectOptionExplanations: {
      '1': 'Routine stenting of >=70-80% stable ARAS failed completely in ASTRAL and CORAL (ESC Class III).',
      '2': 'ACE inhibitors/ARBs are safe and actually Class I preferred in UNILATERAL renal artery stenosis (the contralateral kidney maintains GFR, while RAS blockade controls angiotensin-driven hypertension and lowers CV mortality).',
      '3': 'Open surgical renal bypass carries high morbidity and is not indicated in stable unilateral ARAS.',
      '4': 'Ostial atherosclerotic plaque recoils immediately after balloon angioplasty alone (requiring a stent if revascularised), whereas medial FMD ("string-of-beads") responds durably to balloon angioplasty WITHOUT stenting.'
    },
    pathophysiology: 'In elderly atherosclerotic RAS, chronic hypertensive nephrosclerosis and microvascular parenchymal damage downstream limit any benefit of opening a single ostial narrowing unless bilateral ischaemia drives recurrent volume-overload flash pulmonary oedema.',
    clinicalReasoning: 'Renal artery stenosis split: (1) Stable atherosclerotic RAS -> Optimal Medical Therapy ONLY (CORAL/ASTRAL, ESC Class III against routine stenting; ACEi/ARB safe in unilateral RAS!). (2) ARAS stenting exceptions -> Flash pulmonary oedema (Pickering syndrome), truly refractory HTN, or rapid bilateral renal decline. (3) FMD ("string-of-beads") -> Balloon angioplasty WITHOUT stenting!',
    clinicalManagementImplications: 'Maintain optimal cardiovascular risk reduction (statin, BP control, antiplatelet for PAD) and check serum creatinine/eGFR periodically.',
    examinationPearl: 'ARAS vs FMD: Stable Atherosclerotic RAS -> Medical therapy ONLY (CORAL & ASTRAL = routine stenting is Class III!). Stent ARAS ONLY for flash pulmonary oedema (Pickering syndrome), refractory HTN, or rapid bilateral GFR loss. FMD ("string-of-beads") -> Balloon angioplasty WITHOUT stenting! ACEi/ARB IS safe in unilateral RAS.',
    commonExaminationTrap: 'Stenting an asymptomatic/well-controlled 80% atherosclerotic renal stenosis or stopping an ACE inhibitor unnecessarily in unilateral RAS.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'III', levelOfEvidence: 'A' },
      { id: 'esc-2024-htn', recommendationClass: 'III', levelOfEvidence: 'A' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1987',
    batchId: 'phase-7a-batch-40',
    title: 'Management of Group 3 pulmonary hypertension due to COPD and harms of oral PAH vasodilators',
    category: 'Pulmonary hypertension',
    subcategory: 'Group 3 pulmonary hypertension (chronic lung disease)',
    learningObjective: 'Prioritise long-term oxygen therapy and lung disease optimisation in Group 3 COPD-PH and avoid oral PAH vasodilators (ERAs/riociguat) that worsen V/Q mismatch and hypoxaemia.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '69-year-old man',
    medicalHistory: 'Severe COPD (GOLD stage IV, FEV1 32% predicted, resting PaO2 6.8 kPa / 51 mmHg on room air, SpO2 85%), former 55-pack-year smoker.',
    clinicalExamination: 'Barrel chest, prolonged expiration, mild ankle oedema, JVP slightly elevated.',
    clinicalVignette: 'A 69-year-old man with severe GOLD stage IV COPD (FEV1 32%, resting PaO2 51 mmHg) undergoes right heart catheterisation for suspected pulmonary hypertension, showing mPAP 29 mmHg, PAWP 11 mmHg, and PVR 3.8 Wood units (non-severe Group 3 PH; PVR <=5 WU). He has not yet been started on home oxygen therapy. Which therapeutic strategy is recommended under ESC/ERS 2022 PH guidelines, and which drug class is CONTRAINDICATED?',
    investigations: [
      { label: 'Spirometry & ABG', value: 'FEV1 32% predicted (severe COPD); resting PaO2 51 mmHg (6.8 kPa, SpO2 85%)', abnormal: true },
      { label: 'Right heart catheterisation', value: 'mPAP 29 mmHg, PAWP 11 mmHg, PVR 3.8 WU (non-severe Group 3 COPD-PH, PVR <=5 WU)', abnormal: true }
    ],
    options: [
      'Initiate upfront dual oral ambrisentan plus riociguat to normalise mPAP below 20 mmHg',
      'Optimise COPD pharmacotherapy, pulmonary rehabilitation, and initiate LONG-TERM OXYGEN THERAPY (>=15 h/day, proven to slow PH progression and improve survival in hypoxaemic COPD) while AVOIDING oral PAH vasodilators (ambrisentan/riociguat are Class III HARM in Group 3 PH because they abolish hypoxic pulmonary vasoconstriction and worsen V/Q mismatch and hypoxaemia)',
      'Start high-dose oral nifedipine 120 mg daily for hypoxic pulmonary vasoconstriction',
      'Start continuous intravenous epoprostenol immediately as first-line for non-severe COPD-PH',
      'Perform bilateral pulmonary endarterectomy (PEA)'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'In Group 3 pulmonary hypertension due to chronic lung disease (COPD/emphysema, interstitial lung disease), mild-to-moderate PH (PVR <=5 Wood units) is common and driven by alveolar hypoxia-induced hypoxic pulmonary vasoconstriction (which physiologically redirects blood AWAY from poorly ventilated emphysematous alveoli to preserve arterial oxygenation!) and parenchymal capillary destruction. ESC/ERS 2022 PH guidelines mandate: (1) optimising underlying lung disease (bronchodilators, smoking cessation, pulmonary rehabilitation, lung transplant evaluation if eligible) AND (2) LONG-TERM OXYGEN THERAPY (LTOT >=15 h/day for resting PaO2 <=55 mmHg or <=59 mmHg with cor pulmonale, Class I) — the ONLY therapy proven to improve survival and attenuate PH progression in hypoxaemic COPD. Systemic oral PAH vasodilators — specifically endothelin receptor antagonists (ambrisentan harmed IPF in ARTEMIS-IPF, Class III) and riociguat (increased mortality and SAE in IIP in RISE-IIP, Class III) — are NOT recommended / contraindicated in non-severe Group 3 COPD-PH because they abolish protective hypoxic pulmonary vasoconstriction, causing severe V/Q mismatch and worsening hypoxaemia! (Note the sole contemporary targeted Group 3 exception: INHALED treprostinil in PH-ILD [INCREASE trial, Class IIb], which delivers vasodilatation selectively to ventilated lung units!)',
    incorrectOptionExplanations: {
      '0': 'Both ambrisentan (ARTEMIS-IPF) and riociguat (RISE-IIP) carry Class III HARM recommendations in Group 3 lung-disease PH and worsen hypoxaemia via V/Q mismatch.',
      '2': 'Calcium-channel blockers worsen V/Q mismatch and systemic hypotension in Group 3 PH and are strictly avoided.',
      '3': 'Intravenous epoprostenol worsens V/Q shunting and hypoxaemia in COPD-PH.',
      '4': 'Pulmonary endarterectomy is for Group 4 CTEPH, not Group 3 COPD-PH.'
    },
    pathophysiology: 'Hypoxic pulmonary vasoconstriction (Euler-Liljestrand reflex) diverts pulmonary blood flow from hypoxic emphysematous zones toward well-ventilated alveoli; non-selective systemic pulmonary vasodilators override this reflex, increasing intrapulmonary shunting and worsening arterial hypoxaemia.',
    clinicalReasoning: 'Severe COPD (FEV1 32%, resting PaO2 51 mmHg) + non-severe PH (mPAP 29, PVR 3.8 WU <=5 WU) = Group 3 COPD-PH -> Treat lung disease + LTOT (>=15 h/day) -> AVOID oral PAH vasodilators (Class III harm: V/Q mismatch/hypoxaemia!). Exception to know: Inhaled treprostinil in PH-ILD (INCREASE trial).',
    clinicalManagementImplications: 'Prescribe home long-term oxygen therapy >=15 hours/day, optimise triple inhaled COPD therapy and pulmonary rehabilitation, and refer to an expert PH centre only if SEVERE PH (PVR >5 WU) develops disproportionately to spirometry.',
    examinationPearl: 'Group 3 COPD/Lung-disease PH: Cornerstone = Treat lung disease + Long-Term Oxygen Therapy (PaO2 <=55 mmHg). AVOID oral PAH vasodilators (ERAs/riociguat = Class III harm -> abolish hypoxic vasoconstriction -> V/Q mismatch & hypoxaemia!). Sole Group 3 targeted exception = INHALED treprostinil in PH-ILD (INCREASE).',
    commonExaminationTrap: 'Prescribing oral ambrisentan, bosentan, or riociguat for non-severe Group 3 COPD-PH instead of long-term oxygen therapy.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'III', levelOfEvidence: 'B' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['haemodynamics', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1988',
    batchId: 'phase-7a-batch-40',
    title: 'Recognition and lethal vasodilator hazard in pulmonary veno-occlusive disease (PVOD)',
    category: 'Pulmonary hypertension',
    subcategory: 'Pulmonary veno-occlusive disease (Group 1.6)',
    learningObjective: 'Recognise the clinical, DLCO (<50%), HRCT triad, and EIF2AK4 genetic hallmarks of PVOD and understand why standard PAH vasodilators trigger fatal flash pulmonary oedema.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '34-year-old man',
    medicalHistory: 'Progressive severe dyspnoea and resting hypoxaemia (SpO2 88% on room air). Treated 10 days ago at a local clinic with oral sildenafil plus macitentan for presumed "idiopathic PAH" after RHC showed mPAP 52 mmHg, PAWP 10 mmHg, and PVR 11 WU.',
    clinicalExamination: 'Acutely breathless with diffuse bilateral inspiratory crackles, SpO2 81% on room air, BP 102/64 mmHg.',
    clinicalVignette: 'A 34-year-old man diagnosed with pre-capillary pulmonary hypertension (mPAP 52 mmHg, normal PAWP 10 mmHg, PVR 11 WU) abruptly develops severe acute pulmonary oedema and profound hypoxaemia within days of starting sildenafil and macitentan. Review of his pre-treatment pulmonary function tests reveals an isolated, profoundly reduced carbon monoxide diffusing capacity (DLCO 34% predicted) with normal spirometry. High-resolution chest CT demonstrates the classic triad of smooth interlobular septal thickening, diffuse centrilobular ground-glass nodules, and mediastinal lymphadenopathy. What is the underlying diagnosis and definitive life-saving management?',
    investigations: [
      { label: 'RHC & PFTs', value: 'mPAP 52 mmHg, PAWP 10 mmHg (normal wedge!), PVR 11 WU; severely reduced DLCO 34% predicted (<50%)', abnormal: true },
      { label: 'High-resolution chest CT', value: 'Classic triad: smooth interlobular septal lines, centrilobular ground-glass nodules, mediastinal lymphadenopathy', abnormal: true },
      { label: 'Response to PAH vasodilators', value: 'Precipitated acute flash pulmonary oedema', abnormal: true }
    ],
    options: [
      'Idiopathic pulmonary arterial hypertension requiring immediate escalation to high-dose IV epoprostenol',
      'Chronic thromboembolic pulmonary hypertension (CTEPH) requiring pulmonary endarterectomy',
      'Pulmonary veno-occlusive disease (PVOD, associated with biallelic EIF2AK4 mutations or alkylating chemotherapy/solvents) — immediately stop/cautiously de-escalate pulmonary arteriolar vasodilators, give oxygen/diuretics, and refer URGENTLY at diagnosis for bilateral lung transplantation',
      'Occult left-sided HFpEF because pulmonary oedema proves elevated left ventricular end-diastolic pressure',
      'Vasoreactive idiopathic PAH requiring high-dose oral nifedipine'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Pulmonary veno-occlusive disease (PVOD / pulmonary capillary haemangiomatosis, Group 1.6 PH) is caused by fibrous obliteration of small POST-CAPILLARY PULMONARY VENULES (heritable biallelic EIF2AK4 mutations, or acquired after alkylating chemotherapy like mitomycin/cyclophosphamide or organic solvents). Crucially, because standard right heart catheterisation measures wedged pressure in larger patent pulmonary veins, PAWP appears COMPLETELY NORMAL (<=15 mmHg), mimicking pre-capillary IPAH! However, FOUR unmistakable red flags separate PVOD from IPAH: (1) severely reduced DLCO (typically <50% predicted, here 34%), (2) severe resting/exertional hypoxaemia, (3) the pathognomonic HRCT triad (smooth interlobular septal thickening + centrilobular ground-glass nodules + mediastinal lymphadenopathy), and (4) FLASH PULMONARY OEDEMA triggered by PAH arteriolar vasodilators (which flood blood through dilated arterioles into fixed obstructed downstream venules, skyrocketing pulmonary capillary hydrostatic pressure!). Lung biopsy is strictly contraindicated (high fatal haemorrhage risk); confirmation is non-invasive via HRCT + DLCO + EIF2AK4 sequencing. Because no medical therapy cures PVOD and 1-year mortality exceeds 70%, ESC/ERS 2022 PH guidelines issue a Class I recommendation for IMMEDIATE referral for LUNG TRANSPLANTATION AT THE TIME OF DIAGNOSIS!',
    incorrectOptionExplanations: {
      '0': 'Escalating to high-dose IV epoprostenol in PVOD violently floods obstructed pulmonary venules and causes lethal flash pulmonary oedema.',
      '1': 'CTEPH causes mismatched perfusion defects on V/Q scanning and chronic arterial webs, NOT the HRCT septal-line/ground-glass/lymphadenopathy triad or vasodilator-induced pulmonary oedema.',
      '3': 'PAWP was completely normal (10 mmHg) — the obstruction lies upstream of the large pulmonary veins in the tiny post-capillary venules, NOT in the left ventricle.',
      '4': 'Calcium-channel blockers are strictly contraindicated in PVOD and precipitate pulmonary oedema and shock.'
    },
    pathophysiology: 'Fibrous intimal proliferation obliterates small pulmonary venules downstream of the alveolar capillaries while sparing larger veins (preserving normal PAWP); dilating upstream pulmonary arterioles with PAH drugs catastrophically surges capillary transudation into alveoli.',
    clinicalReasoning: 'Pre-capillary PH (normal PAWP 10) + very low DLCO (<50%) + HRCT triad (septal lines + centrilobular GGO + mediastinal nodes) + flash pulmonary oedema on PAH vasodilators = PVOD (EIF2AK4) -> STOP/avoid aggressive vasodilators + oxygen/diuretics + URGENT LUNG TRANSPLANT REFERRAL AT DIAGNOSIS (Class I; NEVER lung biopsy!).',
    clinicalManagementImplications: 'Treat acute pulmonary oedema with oxygen and gentle diuretics, perform EIF2AK4 genetic testing (diagnostic without biopsy!), and initiate immediate urgent lung transplant listing.',
    examinationPearl: 'PVOD signature: Normal PAWP + VERY LOW DLCO (<50%) + HRCT triad (septal lines + centrilobular GGO + mediastinal nodes) + PAH vasodilators trigger FLASH PULMONARY OEDEMA! Gene = biallelic EIF2AK4. NEVER do lung biopsy; refer IMMEDIATELY for lung transplantation at diagnosis (Class I)!',
    commonExaminationTrap: 'Escalating PAH vasodilators (epoprostenol/sildenafil/ERA) when a patient with "IPAH", DLCO 34%, and septal lines develops pulmonary oedema.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'I', levelOfEvidence: 'C' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'I', levelOfEvidence: 'C' }
    ],
    relatedModuleLinks: ['haemodynamics', 'qbank', 'guidelines']
  })
];
