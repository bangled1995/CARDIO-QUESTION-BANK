import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const BATCH_35C_QUESTIONS: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1726',
    batchId: 'phase-7a-batch-35',
    title: 'Colour Doppler Nyquist baseline shifting and geometric pitfalls of the PISA method in mitral regurgitation',
    category: 'Echocardiography principles',
    subcategory: 'Quantitative valvular regurgitation assessment',
    learningObjective: 'Apply proper colour Doppler baseline shifting in the direction of the regurgitant jet when measuring PISA radius and recognise overestimation in non-holosystolic late-systolic mitral valve prolapse.',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 85,
    patientDemographics: '55-year-old woman',
    medicalHistory: 'Mid-to-late systolic click and apical murmur from myxomatous posterior mitral leaflet prolapse; completely asymptomatic with normal exercise tolerance.',
    clinicalExamination: 'Mid-systolic click followed by a late-systolic apical murmur; normal S1/S2; BP 118/72 mmHg.',
    clinicalVignette: 'On apical 4-chamber transthoracic echocardiography, colour Doppler demonstrates mitral regurgitation occurring EXCLUSIVELY in the final one-third of systole (late-systolic MR). When the sonographer shifts the colour baseline downward (toward the regurgitant jet direction, aliasing velocity 38 cm/s) during peak late systole, the single-frame PISA radius measures 0.9 cm, yielding an instantaneous peak EROA of 0.42 cm2. However, the left atrium is completely normal in size (LAVI 24 mL/m2), LV dimensions are normal, mitral inflow is A-wave dominant, and pulmonary vein systolic flow is normal antegrade.',
    investigations: [
      { label: 'MR timing on colour M-mode / CW', value: 'Strictly late-systolic MR (occupying only ~33% of systole)', abnormal: true },
      { label: 'Single-frame peak PISA EROA', value: '0.42 cm2 (calculated at peak late systole with baseline shifted toward jet at 38 cm/s)', abnormal: true },
      { label: 'Chamber & Doppler concordance', value: 'Normal LAVI 24 mL/m2, normal LV size, mitral E < A, normal antegrade pulmonary vein S wave', abnormal: false }
    ],
    options: [
      'Recognise that a single-frame peak PISA EROA (0.42 cm2) markedly OVERESTIMATES total mitral regurgitant severity when regurgitation is strictly late-systolic rather than holosystolic; integrate actual regurgitant volume (accounting for shorter MR VTI/duration) alongside normal LA/LV size and pulmonary vein flow, confirming non-severe (mild-to-moderate) MR rather than referring for urgent valve surgery',
      'Shift the colour Doppler baseline in the OPPOSITE direction of the regurgitant jet to 80 cm/s to expand the hemispheric PISA shell',
      'Refer immediately for urgent surgical mitral valve replacement solely because instantaneous peak EROA exceeds 0.40 cm2',
      'Conclude that PISA EROA automatically accounts for partial systolic duration without needing regurgitant volume or chamber size correlation',
      'Rely exclusively on colour Doppler jet area as a percentage of left atrial area because colour jet area is immune to Coanda wall-hugging artefacts'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Two high-yield echocardiographic principles are tested here: (1) Technical acquisition of PISA requires shifting the colour Doppler baseline IN THE DIRECTION OF THE REGURGITANT JET (downward in apical views for MR) to ~30–40 cm/s so the aliasing velocity creates a crisp hemispheric convergence shell; (2) Interpretive limitation: a single-frame instantaneous PISA EROA assumes HOLOSYSTOLIC regurgitation across a flat circular orifice. In late-systolic mitral valve prolapse occupying only one-third of systole, peak late-systolic EROA can look "severe" (0.42 cm2) even while true total regurgitant volume per beat (EROA x short MR VTI) is small (<30 mL), fully matching the normal LA volume (24 mL/m2), normal LV size, A-dominant mitral inflow, and normal pulmonary vein systolic forward flow! Per ASE 2017 Native Regurgitation guidelines, an integrative multiparametric approach prevents unnecessary surgery for non-severe late-systolic MR.',
    incorrectOptionExplanations: {
      '1': 'The colour baseline must be shifted IN THE DIRECTION OF THE REGURGITANT JET (reducing the aliasing velocity in that direction to ~30–40 cm/s) — shifting opposite shrinks the convergence zone and worsens radius measurement error.',
      '2': 'Operating on an asymptomatic patient with normal LA/LV size and strictly late-systolic MR based purely on an unadjusted single-frame PISA EROA is a classic echocardiographic error.',
      '3': 'Instantaneous EROA reflects orifice size at ONE single frame in systole and does NOT adjust for short regurgitant duration; true regurgitant volume is much lower when MR occupies only late systole.',
      '4': 'Eccentric wall-hugging jets lose apparent colour Doppler area by up to 40% via the Coanda effect, making colour jet area notoriously unreliable.'
    },
    pathophysiology: 'Total haemodynamic volume overload on the LA and LV depends on total regurgitant volume per beat (integrated over systolic duration), not merely the peak instantaneous orifice area during the final 100 ms of systole.',
    clinicalReasoning: 'Strictly late-systolic MR + normal LA/LV + normal pulmonary vein S wave + E < A -> peak single-frame PISA EROA (0.42 cm2) overestimates overall severity -> integrate RVol and multiparametric echo showing mild-to-moderate MR (do NOT operate!).',
    clinicalManagementImplications: 'Always verify PISA measurements against chamber remodelling (LAVI, LV size), mitral inflow E velocity (>1.2 m/s favours severe), pulmonary vein systolic blunting/reversal, and continuous-wave jet density/duration.',
    examinationPearl: 'PISA pearls (ASE 2017): shift colour baseline TOWARD the regurgitant jet (~30–40 cm/s); in late-systolic MVP, single-frame peak EROA OVERESTIMATES severity — check total RVol, LA/LV size, and pulmonary vein S-wave reversal!',
    commonExaminationTrap: 'Sending an asymptomatic patient with normal LA/LV size and strictly late-systolic MVP for surgery solely because single-frame PISA EROA is 0.42 cm2.',
    guidelineIds: [
      { id: 'ase-2017-native-regurgitation', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['echo', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1727',
    batchId: 'phase-7a-batch-35',
    title: 'Agitated saline contrast echocardiography differentiating intracardiac PFO/ASD from intrapulmonary arteriovenous shunt',
    category: 'Echocardiography principles',
    subcategory: 'Contrast echocardiography and shunt localization',
    learningObjective: 'Differentiate intracardiac right-to-left shunting (early microbubble appearance <=3 beats, augmented by Valsalva release) from intrapulmonary AV shunting (delayed appearance >=4–6 beats via pulmonary veins).',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 90,
    patientDemographics: '48-year-old man',
    medicalHistory: 'Childhood recurrent epistaxis and mucocutaneous telangiectasias (hereditary haemorrhagic telangiectasia) presenting with platypnoea-orthodeoxia (SpO2 94% supine dropping to 86% upright) and a prior cryptogenic embolic brain abscess.',
    clinicalExamination: 'Lip and tongue telangiectasias, digital clubbing, clear lungs, no cardiac murmurs.',
    clinicalVignette: 'An agitated saline contrast ("bubble") transthoracic echocardiogram is performed via an antecubital vein at rest and with Valsalva manoeuvre. Following complete opacification of the right atrium and right ventricle, the left heart remains completely clear during beats 1, 2, and 3. Beginning on cardiac cycle 6, dense showers of microbubbles pour continuously into the left atrium directly from the right inferior pulmonary vein, unaffected by Valsalva release.',
    investigations: [
      { label: 'Agitated saline bubble study timing', value: 'Zero left-heart bubbles during beats 1–3; dense left atrial opacification beginning at beat 6', abnormal: true },
      { label: 'Site of left atrial bubble entry', value: 'Originating from the right inferior pulmonary vein (not across the fossa ovalis); unaffected by Valsalva', abnormal: true },
      { label: 'Clinical clues', value: 'Epistaxis, mucocutaneous telangiectasias, platypnoea-orthodeoxia, prior brain abscess', abnormal: true }
    ],
    options: [
      'Large patent foramen ovale (PFO) requiring immediate percutaneous septal occluder implantation',
      'Intrapulmonary right-to-left shunt (pulmonary arteriovenous malformation in hereditary haemorrhagic telangiectasia) — indicated by delayed microbubble appearance (>=4–6 cardiac cycles after right-heart opacification) entering via pulmonary veins independently of Valsalva -> order chest CT angiography for transcatheter PAVM embolisation rather than PFO closure',
      'Unroofed coronary sinus with persistent left superior vena cava',
      'False-positive study because agitated saline microbubbles normally cross healthy pulmonary capillaries at beat 6',
      'Small ostium secundum atrial septal defect with bidirectional shunting across the interatrial septum'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Agitated saline microbubbles (diameter ~10–30 um) are completely filtered out by normal pulmonary capillaries (~7–8 um diameter) and NEVER appear in the left heart in healthy lungs. When bubbles DO reach the left atrium, timing and anatomic entry separate the two shunt locations: (1) INTRACARDIAC shunt (PFO/ASD): bubbles cross the interatrial septum IMMEDIATELY within <=3 cardiac cycles of full RA opacification, markedly amplified upon Valsalva release (when transient RA > LA pressure opens the PFO flap); (2) INTRAPULMONARY shunt (pulmonary AV malformation in HHT or hepatopulmonary syndrome in cirrhosis): bubbles bypass normal capillaries through dilated precapillary AV channels and enter via the PULMONARY VEINS after a DELAY of >=4–6 cardiac cycles, independent of Valsalva. Here, beat-6 pulmonary-vein entry + HHT telangiectasias + brain abscess + platypnoea-orthodeoxia confirm PAVM requiring chest CTA and transcatheter coil/plug embolisation.',
    incorrectOptionExplanations: {
      '0': 'PFO bubbles cross the interatrial septum early (<=3 beats) and surge on Valsalva release; implanting a PFO occluder here would leave the true PAVM untreated.',
      '2': 'An unroofed coronary sinus/PLSVC injected via the left arm opacifies the coronary sinus and LA immediately (beats 1–2), not at beat 6 from the right pulmonary vein.',
      '3': 'Healthy pulmonary capillaries completely trap saline microbubbles; delayed beat-6 left-heart opacification is ALWAYS pathological (intrapulmonary shunt).',
      '4': 'Ostium secundum ASD produces early (<=3 beats) microbubble transit directly across the mid-interatrial septum.'
    },
    pathophysiology: 'Pulmonary arteriovenous malformations create direct high-flow conduits bypassing the 7–8 um capillary filter (allowing saline bubbles, paradoxical thromboemboli, and septic emboli/brain abscesses into the systemic circulation after pulmonary transit time of ~4–8 beats).',
    clinicalReasoning: 'Beat-6 delayed bubbles entering from pulmonary vein (none in beats 1–3, Valsalva-independent) + HHT telangiectasias + platypnoea-orthodeoxia + brain abscess = pulmonary AVM -> chest CTA + percutaneous PAVM embolisation.',
    clinicalManagementImplications: 'PAVMs with feeding arteries >=2–3 mm (or symptomatic/embolic) warrant transcatheter embolisation to prevent recurrent stroke, brain abscess, and life-threatening haemoptysis; also note hepatopulmonary syndrome produces the identical beat-4–6 bubble pattern in cirrhotic liver disease.',
    examinationPearl: 'Agitated saline bubble study: <=3 beats across septum + Valsalva boost = intracardiac PFO/ASD; >=4–6 beats from pulmonary veins + no Valsalva change = intrapulmonary shunt (PAVM in HHT or hepatopulmonary syndrome in cirrhosis)!',
    commonExaminationTrap: 'Sending a beat-6 intrapulmonary-shunt patient for PFO closure, or thinking late beat-6 bubbles are normal capillary transit.',
    guidelineIds: [
      { id: 'ase-eacvi-2015-chamber-quantification', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['echo', 'imaging', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1728',
    batchId: 'phase-7a-batch-35',
    title: 'Prognostic impact and procedural safety of first-line coronary CT angiography in stable chest pain (SCOT-HEART 5-year and DISCHARGE)',
    category: 'Advanced cardiac imaging',
    subcategory: 'Evidence base for coronary CT angiography',
    learningObjective: 'Explain why upfront CCTA reduced 5-year CHD death/MI in SCOT-HEART (direct visualisation of non-obstructive plaque triggering preventive therapy) and reduced major procedural complications versus upfront ICA in DISCHARGE.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '58-year-old woman',
    medicalHistory: 'Atypical exertional chest discomfort for 3 months (pre-test likelihood of obstructive CAD ~25%, low-to-moderate); hyperlipidaemia untreated (LDL-C 3.8 mmol/L), non-smoker, normal resting ECG and normal kidney function.',
    clinicalExamination: 'BP 132/78 mmHg, HR 64 bpm, normal cardiopulmonary exam.',
    clinicalVignette: 'You recommend coronary CT angiography (CCTA) as her initial diagnostic test per ESC 2024 CCS guidelines (Class I, Level A for low-to-moderate >5%–50% pre-test likelihood). The CCTA reveals non-obstructive (30–40%) non-calcified and mixed atherosclerotic plaque in the proximal LAD and mid-RCA (CAD-RADS 2 / P2) with NO obstructive >=50% stenosis. A trainee asks why detecting non-obstructive plaque on CCTA improved hard clinical outcomes at 5 years in SCOT-HEART.',
    investigations: [
      { label: 'Coronary CT angiography', value: 'Non-obstructive 30–40% mixed plaque in proximal LAD & mid-RCA (CAD-RADS 2 / P2); no >=50% stenosis', abnormal: true },
      { label: 'Baseline LDL-C', value: '3.8 mmol/L (currently not on statin)', abnormal: true }
    ],
    options: [
      'SCOT-HEART reduced 5-year MI exclusively because CCTA led to double the rate of coronary artery bypass grafting',
      'Non-obstructive 30–40% plaque carries zero cardiovascular risk and requires no preventive statin or lifestyle intensification',
      'Direct anatomical visualisation of subclinical non-obstructive coronary atherosclerosis on CCTA triggers earlier, targeted initiation of preventive pharmacotherapy (high-intensity statins and risk-factor modification) — driving the 41% reduction in 5-year CHD death or non-fatal MI in SCOT-HEART (without excess revascularisation) — while DISCHARGE showed initial CCTA yields comparable 3.5-year MACE with 74% fewer major procedure-related complications than upfront invasive angiography',
      'DISCHARGE proved that upfront invasive coronary angiography has lower major procedural complications and lower MACE than CCTA in intermediate-probability stable chest pain',
      'CCTA should be followed immediately by invasive coronary angiography and stenting of the 35% proximal LAD plaque'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'In the landmark SCOT-HEART 5-year follow-up (n=4,146), adding CCTA to standard care reduced the primary endpoint of coronary heart disease death or non-fatal myocardial infarction by 41% (2.3% vs 3.9%, HR 0.59, p=0.004) — despite IDENTICAL 5-year overall rates of invasive angiography and revascularisation! The mechanism was direct anatomical detection of non-obstructive coronary plaque (invisible to functional stress tests!), which prompted much higher targeted statin and antiplatelet preventive prescribing. Complementarily, the DISCHARGE trial (n=3,561, intermediate probability stable chest pain) demonstrated that a CT-first strategy achieved similar 3.5-year MACE (2.1% vs 3.0%, p=0.10) while slashing major procedure-related complications by 74% (0.5% vs 1.9%, p<0.001) compared with an ICA-first strategy.',
    incorrectOptionExplanations: {
      '0': '5-year revascularisation rates were identical between CCTA and standard care in SCOT-HEART; the 41% MI/CHD-death reduction was driven by preventive pharmacotherapy (statins/aspirin) triggered by plaque visualisation.',
      '1': 'Most acute myocardial infarctions arise from rupture of non-obstructive (<50%) lipid-rich plaques; visualising CAD-RADS 2 / P2 atherosclerosis is a strong trigger for preventive statin and lifestyle optimisation.',
      '3': 'DISCHARGE showed the exact opposite: CCTA-first dramatically REDUCED major procedural complications (0.5% vs 1.9%) with similar MACE compared with ICA-first.',
      '4': 'Stenting a 35% non-obstructive plaque is harmful and contraindicated; intensive medical prevention is indicated.'
    },
    pathophysiology: 'Functional ischaemia tests (exercise ECG, SPECT) only turn positive once luminal narrowing restricts hyperaemic flow (>=70%), missing extensive non-obstructive vulnerable plaques that CCTA directly visualises for early statin stabilisation.',
    clinicalReasoning: 'Low-to-moderate pre-test likelihood stable chest pain -> Class I CCTA -> reveals non-obstructive plaque (CAD-RADS 2 / P2) -> start preventive statin/lifestyle therapy (SCOT-HEART mechanism) without unnecessary ICA (DISCHARGE safety).',
    clinicalManagementImplications: 'Reserve upfront invasive angiography directly for patients with very high clinical likelihood (>85%), severe refractory angina at low workload, or high-risk non-invasive features.',
    examinationPearl: 'SCOT-HEART 5-yr = CCTA cut CHD death/MI by 41% via visualising non-obstructive plaque -> targeted statins/prevention (NOT more stents!); DISCHARGE = CCTA-first cut major procedural complications by 74% vs ICA-first!',
    commonExaminationTrap: 'Assuming SCOT-HEART reduced MI through higher stenting rates, or dismissing CAD-RADS 2 (30–40% plaque) as "normal" without starting preventive statin therapy.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'scct-acc-aha-2022-cadrads2', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    trialIds: ['study-scot-heart-5yr', 'study-discharge-2022'],
    relatedModuleLinks: ['ct', 'trials', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1729',
    batchId: 'phase-7a-batch-35',
    title: 'Stress perfusion cardiac MRI versus invasive FFR and SPECT in stable angina (CE-MARC and MR-INFORM)',
    category: 'Advanced cardiac imaging',
    subcategory: 'Stress perfusion CMR evidence base',
    learningObjective: 'Apply CE-MARC and MR-INFORM evidence demonstrating superior sensitivity of stress perfusion CMR over SPECT without radiation and non-inferior MACE with >50% fewer angiograms versus invasive FFR.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '64-year-old man',
    medicalHistory: 'Prior anterior PCI 5 years ago with two overlapping stents in the proximal LAD and dense coronary calcification; now presents with recurrent typical exertional angina (CCS Class II) and normal renal function.',
    clinicalExamination: 'BP 126/74 mmHg, HR 62 bpm, normal heart sounds.',
    clinicalVignette: 'Because overlapping metallic LAD stents and dense calcium reduce CCTA diagnostic accuracy, the team evaluates non-invasive functional imaging (adenosine stress perfusion CMR vs SPECT) versus going straight to invasive angiography with FFR, referencing CE-MARC and MR-INFORM.',
    investigations: [
      { label: 'Prior anatomy', value: 'Two overlapping proximal LAD stents + dense coronary calcification (limits CCTA lumen grading)', abnormal: true },
      { label: 'Clinical status', value: 'Stable CCS Class II angina, normal renal function, no MRI contraindications', abnormal: false }
    ],
    options: [
      'SPECT has higher spatial resolution and higher sensitivity than stress perfusion CMR with zero ionising radiation',
      'In MR-INFORM, a stress perfusion CMR-guided strategy caused twice as many major adverse cardiac events at 1 year compared with invasive FFR',
      'Stress perfusion CMR cannot detect subendocardial myocardial infarction scar or myocardial viability during the same examination',
      'Stress perfusion CMR offers higher sensitivity and negative predictive value than SPECT with zero ionising radiation (CE-MARC), simultaneously quantifies LVEF and subendocardial LGE viability, and in MR-INFORM was non-inferior to invasive FFR for 1-year MACE while reducing index invasive angiography and coronary revascularisation by >50%',
      'Adenosine stress perfusion CMR is strictly contraindicated in patients with prior coronary drug-eluting stents'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'In patients with prior stents, heavy calcification, or moderate-to-high pre-test likelihood of obstructive CAD, functional stress imaging is preferred over CCTA (ESC 2024 Class I). Two landmark UK/European trials anchor stress perfusion CMR: (1) CE-MARC (n=752) proved multiparametric CMR had significantly superior sensitivity (86.5% vs 66.5%, p<0.0001) and negative predictive value compared with SPECT against invasive angiography, without ionising radiation (and CE-MARC 2 cut unnecessary angiography dramatically vs NICE guideline care); (2) MR-INFORM (n=918 typical angina patients with >=2 risk factors) proved a stress perfusion CMR-guided strategy was non-inferior to direct invasive angiography + FFR for 1-year MACE (3.6% vs 3.7%) while reducing index invasive angiography by ~52% (48.2% vs 96.8%) and revascularisation (35.7% vs 45.0%).',
    incorrectOptionExplanations: {
      '0': 'CMR has far superior spatial resolution (~1.5–2 mm vs ~10 mm for SPECT), higher sensitivity (86.5% vs 66.5% in CE-MARC), detects subendocardial balanced three-vessel ischaemia better, and uses ZERO ionising radiation (unlike nuclear SPECT).',
      '1': 'MR-INFORM showed virtually identical 1-year MACE (3.6% CMR vs 3.7% invasive FFR, meeting non-inferiority) with >50% fewer invasive angiograms.',
      '2': 'Multiparametric CMR uniquely combines cine LV function, adenosine first-pass stress perfusion, and high-resolution LGE scar/viability in a single ~35–45 minute exam.',
      '4': 'Modern coronary drug-eluting stents are MRI-safe immediately after implantation (non-ferromagnetic / weakly ferromagnetic stainless steel/cobalt-chromium/platinum-chromium safely anchored in the vessel wall).'
    },
    pathophysiology: 'High-resolution first-pass gadolinium stress perfusion CMR resolves subtle subendocardial perfusion deficits between endocardium and epicardium, avoiding the "balanced ischaemia" false negatives that can affect relative-uptake SPECT in three-vessel or left main disease.',
    clinicalReasoning: 'Prior overlapping LAD stents + dense calcium + stable CCS II angina -> stress perfusion CMR (superior sensitivity & zero radiation vs SPECT per CE-MARC; non-inferior MACE & >50% fewer invasive angiograms vs FFR per MR-INFORM).',
    clinicalManagementImplications: 'Remember to instruct patients to abstain from caffeine/methylxanthines for >=12–24 hours before adenosine/regadenoson stress CMR to prevent competitive A2A-receptor antagonism and false-negative perfusion scans (verify splenic switch-off sign!).',
    examinationPearl: 'CE-MARC = stress CMR beat SPECT sensitivity (86.5% vs 66.5%) with zero radiation; MR-INFORM = stress CMR non-inferior to invasive FFR for MACE while cutting invasive angiograms by >50%! Check "splenic switch-off" to confirm adequate adenosine stress!',
    commonExaminationTrap: 'Thinking coronary stents contraindicate MRI or claiming SPECT outperforms stress perfusion CMR for sensitivity and spatial resolution.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'scmr-2020-standardized-protocols', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    trialIds: ['study-ce-marc', 'study-ce-marc-2', 'study-mr-inform'],
    relatedModuleLinks: ['cmr', 'trials', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1730',
    batchId: 'phase-7a-batch-35',
    title: 'Intracoronary vasodilator management of coronary no-reflow during primary PCI for STEMI',
    category: 'Interventional cardiology',
    subcategory: 'Microvascular obstruction and no-reflow',
    learningObjective: 'Recognise coronary no-reflow (TIMI 0–1 flow without epicardial mechanical obstruction) during primary PCI and administer distal intracoronary vasodilators (adenosine, nicardipine/verapamil, or nitroprusside) via a microcatheter.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '64-year-old man',
    medicalHistory: 'Late-presenting inferior STEMI (7 hours from onset) undergoing primary PCI to a large thrombus-laden proximal right coronary artery.',
    clinicalExamination: 'Immediately following stent deployment and post-dilatation, chest pain intensifies with worsening ST elevation in leads II, III, and aVF and BP drops from 118/72 to 94/60 mmHg.',
    clinicalVignette: 'Repeat angiography shows a well-expanded proximal RCA stent with ZERO residual epicardial stenosis, ZERO edge dissection, and ZERO epicardial spasm — yet antegrade contrast hangs in the mid-RCA with TIMI 1 sluggish flow and absent myocardial blush (MBG 0).',
    investigations: [
      { label: 'Post-stent angiography', value: 'Fully expanded stent, no dissection/stenosis, abrupt TIMI 1 flow and MBG 0 (no-reflow)', abnormal: true },
      { label: 'ECG & haemodynamics', value: 'Worsening inferior ST elevation, BP 94/60 mmHg, sinus rate 74 bpm', abnormal: true }
    ],
    options: [
      'Perform repeated high-pressure (22 atm) non-compliant balloon inflations across the stent to smash distal microvascular thrombus',
      'Withdraw the guidewire immediately and administer intravenous protamine to reverse heparin',
      'Deploy two additional overlapping stents distally down the normal-calibre mid-to-distal RCA',
      'Administer intravenous beta-blocker (metoprolol) to dilate the distal coronary microcirculation',
      'Confirm absence of mechanical obstruction/dissection (via IVUS if uncertain) and deliver selective distal intracoronary microvascular vasodilators (adenosine, nicardipine/verapamil, sodium nitroprusside, or intracoronary adrenaline if hypotensive) through a distal microcatheter, plus bailout GP IIb/IIIa inhibitor if heavy thrombus persists'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Coronary no-reflow (TIMI 0–1 flow or slow-flow TIMI 2 without epicardial stenosis, dissection, or epicardial spasm) occurs in ~5–15% of primary PCIs (especially late-presenting thrombus-rich STEMI and SVG PCI) due to distal atherothrombotic microembolisation, endothelial swelling/ischaemia-reperfusion injury, and intense arteriolar microvascular spasm. First verify no mechanical cause (stent edge dissection, acute stent thrombosis, air embolism); then advance a dual-lumen or single-lumen microcatheter distally so concentrated microvascular vasodilators — intracoronary adenosine, nicardipine/verapamil (watching for AV block/hypotension in RCA), sodium nitroprusside (nitric oxide donor active on resistance arterioles unlike nitroglycerin!), or diluted intracoronary adrenaline (especially helpful if hypotensive/bradycardic!) — reach the capillary bed directly rather than washing down side branches.',
    incorrectOptionExplanations: {
      '0': 'Repeated high-pressure ballooning in no-reflow squeezes MORE atherothrombotic debris distally into the microcirculation and worsens microvascular obstruction.',
      '1': 'Reversing heparin with protamine inside a stagnant TIMI 1 fresh STEMI stent triggers instant catastrophic acute stent thrombosis.',
      '2': 'Stenting normal distal epicardial vessel segments does nothing for distal microvascular obstruction and increases stent thrombosis/restenosis.',
      '3': 'Beta-blockers cause unopposed alpha-mediated coronary vasoconstriction and worsen hypotension/bradycardia in inferior STEMI no-reflow.'
    },
    pathophysiology: 'Distal embolisation of platelet-fibrin thrombus and necrotic lipid core releases serotonin and thromboxane A2, triggering intense arteriolar microvasospasm and neutrophil capillary plugging (microvascular obstruction, MVO on CMR) that predicts infarct expansion and mortality.',
    clinicalReasoning: 'Well-expanded fresh RCA stent + no dissection + abrupt TIMI 1/MBG 0 + worsening STE = classic no-reflow -> deliver distal IC adenosine / nitroprusside / nicardipine (or IC adrenaline given BP 94/60) via microcatheter (+ bailout GP IIb/IIIa if heavy thrombus).',
    clinicalManagementImplications: 'Remember why intracoronary nitroglycerin ALONE usually FAILS in no-reflow: nitroglycerin requires enzymatic conversion absent in small resistance arterioles (<100 um) so it only dilates large epicardial vessels, whereas nitroprusside, adenosine, and nicardipine directly dilate the distal resistance microvasculature!',
    examinationPearl: 'Coronary no-reflow: NEVER rely on IC nitroglycerin alone (doesn\'t dilate <100 um microvessels!) — give distal microcatheter IC adenosine, nitroprusside, nicardipine/verapamil (or IC adrenaline if hypotensive/bradycardic)!',
    commonExaminationTrap: 'Giving only proximal intracoronary nitroglycerin or repeatedly high-pressure post-dilating a well-expanded stent during no-reflow.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['angiography', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1731',
    batchId: 'phase-7a-batch-35',
    title: 'Intracoronary calcium modification: OCT Rule of 5s, intravascular lithotripsy (IVL), and rotational atherectomy',
    category: 'Interventional cardiology',
    subcategory: 'Calcified coronary lesion preparation',
    learningObjective: 'Apply OCT calcium scoring ("Rule of 5s": arc >180 deg, thickness >0.5 mm, length >5 mm) to select intravascular lithotripsy versus rotational/orbital atherectomy before stenting heavily calcified lesions.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '73-year-old man',
    medicalHistory: 'Stable refractory CCS Class III angina despite triple antianginals; moderate CKD (eGFR 54 mL/min/1.73 m2).',
    clinicalExamination: 'BP 134/78 mmHg, HR 62 bpm, normal cardiopulmonary exam.',
    clinicalVignette: 'Coronary angiography reveals a heavily calcified 85% proximal LAD stenosis immediately adjacent to a large 2.75 mm diagonal bifurcation (the lesion is easily crossed with a standard workhorse wire and a 2.5 mm balloon, though a 1:1 non-compliant balloon at 20 atm leaves a pronounced focal "dog-bone" waist). Optical coherence tomography (OCT) confirms a 300-degree circumferential concentric calcium ring with maximal calcium thickness of 1.1 mm extending over 14 mm in length.',
    investigations: [
      { label: 'OCT calcium morphology ("Rule of 5s")', value: '300-degree arc (>180 deg), thickness 1.1 mm (>0.5 mm), length 14 mm (>5 mm) — score 4/4 predicting severe stent underexpansion', abnormal: true },
      { label: 'Balloon crossability & expansion', value: 'Easily balloon-crossable, but persistent dog-bone waist at 20 atm on non-compliant balloon', abnormal: true }
    ],
    options: [
      'Modify the deep circumferential calcium BEFORE stenting using intravascular lithotripsy (IVL — sonic pressure waves fracture both superficial and deep >1 mm concentric calcium safely while keeping a protective wire in the diagonal side branch!), confirm calcium fracture/full 1:1 balloon expansion, and ONLY THEN deploy the drug-eluting stent under OCT guidance',
      'Deploy the drug-eluting stent immediately across the unyielding dog-bone waist and rely on post-dilatation at 30 atmospheres afterward',
      'Perform rotational atherectomy with the diagonal side-branch protection guidewire left in place',
      'Abort PCI because calcium thicker than 0.5 mm cannot be fractured by any percutaneous modality',
      'Implant a bare-metal stent instead of a drug-eluting stent because bare-metal stents resist concentric calcium recoil'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Deploying a drug-eluting stent into an inadequately prepared concentric calcium ring guarantees severe stent underexpansion — the #1 predictor of acute stent thrombosis and target-lesion failure! On OCT, the Fujino "Rule of 5s" (calcium arc >180 deg = 2 pts, thickness >0.5 mm = 1 pt, length >5 mm = 1 pt; score 4/4 here!) mandates dedicated calcium modification BEFORE stenting. Because this lesion is balloon-crossable with deep 1.1 mm 300-degree concentric calcium right at a large diagonal bifurcation, intravascular lithotripsy (IVL / Shockwave) is uniquely ideal: acoustic shockwaves selectively fracture BOTH superficial and deep medial calcium rings circumferentially (yielding immediate 1:1 non-compliant balloon expansion) WITHOUT risk of embolising burr debris and ALLOWING a side-branch protection wire to stay safely in the diagonal! (By contrast, rotational/orbital atherectomy is mandatory if a lesion is balloon-uncrossable, and requires removing any side-branch wire during burring to avoid wire transection.)',
    incorrectOptionExplanations: {
      '1': 'Stenting first across an unexpanded dog-bone waist traps an underexpanded stent inside a rigid calcific ring — once stented, aggressive 30 atm post-dilatation risks Ellis Type III coronary perforation!',
      '2': 'Never run a high-speed rotational atherectomy burr alongside a jailed/parallel side-branch wire — the diamond-coated burr will instantly shear and fracture the side-branch guidewire!',
      '3': 'Intravascular lithotripsy specifically excels at fracturing thick (>0.5–1.0 mm) circumferential deep calcium.',
      '4': 'Bare-metal stents suffer identical mechanical underexpansion plus far higher restenosis and are obsolete in contemporary PCI.'
    },
    pathophysiology: 'Localized acoustic sonic pressure waves (~50 atm effective peak energy) emitted by IVL emitters pass harmlessly through compliant soft tissue while generating compressive and tensile stress fractures selectively in rigid circumferential hydroxyapatite calcium plates.',
    clinicalReasoning: 'OCT score 4/4 (300 deg, 1.1 mm, 14 mm) + dog-bone NC waist + balloon-crossable + large diagonal side branch -> IVL calcium fracture FIRST (with side-branch wire safely retained) -> confirm full 1:1 NC expansion -> DES + OCT optimisation.',
    clinicalManagementImplications: 'If a heavily calcified lesion is balloon-UNCROSSABLE, start with rotational or orbital atherectomy (removing side-branch wires!) to debulk superficial luminal calcium, then add IVL ("RotaTripsy") if deep eccentric/concentric calcium still resists expansion.',
    examinationPearl: 'OCT Calcium Rule of 5s: arc >180 deg, thickness >0.5 mm, length >5 mm -> modify BEFORE stenting! Balloon-uncrossable = Rotational/Orbital Atherectomy (NO parallel side-branch wire!); Crossable deep concentric calcium/bifurcation = IVL!',
    commonExaminationTrap: 'Stenting across a non-yielding dog-bone calcific waist first, or leaving a side-branch protection wire in place during rotational atherectomy.',
    guidelineIds: [
      { id: 'eapci-2019-intracoronary-imaging-p2', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['angiography', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1732',
    batchId: 'phase-7a-batch-35',
    title: 'Prioritising native coronary artery PCI over degenerated saphenous vein graft intervention in prior CABG patients',
    category: 'Interventional cardiology',
    subcategory: 'Post-CABG revascularisation strategy',
    learningObjective: 'Prefer native-vessel PCI over degenerated saphenous vein graft (SVG) PCI in symptomatic post-CABG patients due to lower distal no-reflow, lower periprocedural MI, and vastly superior long-term patency.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 100,
    patientDemographics: '71-year-old man',
    medicalHistory: 'Three-vessel CABG 12 years ago (LIMA-to-LAD, SVG-to-OM1, SVG-to-RCA); now presents with progressive CCS Class III angina refractory to optimal antianginal therapy; stress CMR confirms extensive reversible inferolateral ischaemia.',
    clinicalExamination: 'BP 128/74 mmHg, HR 62 bpm, normal heart sounds.',
    clinicalVignette: 'Coronary angiography reveals a widely patent LIMA-to-LAD graft and patent SVG-to-OM1. However, the 12-year-old SVG-to-RCA is diffusely degenerated, ectatic, and packed with friable lipid-rich atherothrombotic lesions causing subtotal 95% occlusion. Meanwhile, the native proximal RCA has a short (12 mm), non-calcified, straight chronic total occlusion with clear tapered entry cap and good distal landing zone (J-CTO score 1).',
    investigations: [
      { label: 'LIMA-to-LAD & SVG-to-OM1', value: 'Widely patent', abnormal: false },
      { label: '12-year-old SVG-to-RCA', value: 'Diffusely degenerated, ectatic, friable thrombus-laden 95% stenosis', abnormal: true },
      { label: 'Native RCA', value: 'Short 12 mm tapered-cap CTO (J-CTO score 1) with healthy distal vessel', abnormal: true }
    ],
    options: [
      'Perform immediate high-pressure stenting of the diffusely degenerated friable SVG-to-RCA without embolic protection as first-line over native RCA PCI',
      'Prioritise percutaneous revascularisation of the bypassed NATIVE right coronary artery (favourable J-CTO 1 anatomy) over stenting the diffusely degenerated SVG (ESC and ACC/AHA Class IIa recommendation), because degenerated SVG PCI carries high no-reflow/periprocedural MI risk and ~50% 3–5-year graft failure — using an embolic protection device and direct stenting ONLY if SVG PCI cannot be avoided',
      'Perform urgent redo open-heart sternotomy CABG despite a widely patent LIMA-to-LAD graft',
      'Perform rotational atherectomy inside the friable thrombus-laden saphenous vein graft',
      'Treat the patent LIMA-to-LAD with prophylactic stenting to augment collateral flow'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Degenerated saphenous vein grafts (>10 years old) develop fragile, necrotic, poorly encapsulated lipid-rich atheroma lacking a fibrous cap; PCI of degenerated SVGs carries high rates of catastrophic distal atheroembolic no-reflow, periprocedural MI, and dismal long-term patency (~40–50% restenosis/re-occlusion within 3–5 years). Therefore, BOTH ESC Myocardial Revascularisation and ACC/AHA/SCAI 2021 guidelines explicitly recommend (Class IIa) targeting the bypassed NATIVE coronary artery rather than a degenerated SVG whenever technically feasible (here an ideal J-CTO 1 short tapered native RCA!). If SVG PCI is unavoidable (e.g. acute STEMI culprit with impossible native anatomy), direct stenting (avoiding aggressive predilatation), distal embolic protection filters (when technically feasible), and intracoronary vasodilators reduce no-reflow.',
    incorrectOptionExplanations: {
      '0': 'Aggressive high-pressure stenting of a friable degenerated SVG without embolic protection triggers severe distal embolisation/no-reflow and poor durable patency when an easy J-CTO 1 native RCA target is available.',
      '2': 'Redo sternotomy CABG with a patent LIMA-to-LAD graft carries markedly elevated perioperative mortality and catastrophic risk of injuring the patent LIMA during sternal re-entry.',
      '3': 'Rotational atherectomy is strictly CONTRAINDICATED in friable/thrombotic saphenous vein grafts due to extreme distal embolisation and perforation risk.',
      '4': 'Stenting a widely patent normal LIMA graft is harmful and unjustified.'
    },
    pathophysiology: 'Venous conduits exposed to arterial pressure undergo accelerated diffuse concentric neoatherosclerosis with fragile necrotic cores that crumble into distal coronary microvessels during ballooning/stenting, whereas native coronary arteries retain intact muscular walls and far superior DES durability.',
    clinicalReasoning: 'Patent LIMA-to-LAD + diffusely degenerated 12-yr SVG-to-RCA + favourable J-CTO 1 native RCA -> prioritise NATIVE RCA PCI (Class IIa) over degenerated SVG PCI (and avoid redo sternotomy!).',
    clinicalManagementImplications: 'If native RCA recanalisation is successful, the competing degenerated SVG typically thromboses harmlessly (or can be coiled if competitive flow threatens the native stent).',
    examinationPearl: 'Post-CABG failing degenerated SVG -> Prefer NATIVE coronary artery PCI over degenerated SVG PCI (Class IIa)! Avoid redo sternotomy when LIMA-to-LAD is patent, and NEVER use rotational atherectomy in a friable SVG.',
    commonExaminationTrap: 'Automatically stenting the degenerated friable SVG instead of recanalising a favourable J-CTO 1 native RCA, or recommending redo CABG over a patent LIMA-to-LAD.',
    guidelineIds: [
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-eacts-2018-myocardial-revasc', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['angiography', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1733',
    batchId: 'phase-7a-batch-35',
    title: 'Mechanism, cardiovascular outcome benefit, and gout/hyperuricaemia safety profile of bempedoic acid in statin intolerance (CLEAR Outcomes)',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Non-statin LDL-lowering pharmacotherapy',
    learningObjective: 'Explain why bempedoic acid avoids skeletal muscle myopathy (liver-specific prodrug activation), reduces MACE in statin-intolerant patients (CLEAR Outcomes), and requires monitoring for hyperuricaemia/gout.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '64-year-old man',
    medicalHistory: 'Prior NSTEMI 2 years ago; documented true statin intolerance (severe reproducible proximal myalgia and mild CK rise on atorvastatin, rosuvastatin, and low-dose pitavastatin); currently taking ezetimibe 10 mg daily with LDL-C still elevated at 3.1 mmol/L. History of two prior gout flares (baseline serum urate 460 umol/L).',
    clinicalExamination: 'BP 126/74 mmHg, HR 64 bpm, no active joint synovitis.',
    clinicalVignette: 'The clinic discusses adding oral bempedoic acid 180 mg daily (based on the CLEAR Outcomes trial) versus a PCSK9 inhibitor, carefully reviewing bempedoic acid\'s mechanism of action, MACE reduction, and specific adverse-effect profile.',
    investigations: [
      { label: 'Current LDL-C (on ezetimibe 10 mg)', value: '3.1 mmol/L (well above <1.4 mmol/L very-high-risk target)', abnormal: true },
      { label: 'Baseline serum urate', value: '460 umol/L (history of recurrent gout)', abnormal: true }
    ],
    options: [
      'Bempedoic acid inhibits HMG-CoA reductase directly in skeletal muscle, causing identical myalgia rates to high-dose simvastatin',
      'Bempedoic acid lowers LDL-C by ~21% but failed to reduce major adverse cardiovascular events in the CLEAR Outcomes trial',
      'Bempedoic acid is an oral ATP citrate lyase (ACLY) prodrug activated selectively in hepatocytes (by ACSVL1, absent in skeletal muscle), avoiding statin-like myopathy and reducing 4-point MACE by 13% in CLEAR Outcomes — while specifically increasing serum uric acid / gout flares (via renal OAT2 inhibition) and cholelithiasis, requiring caution/urate management here alongside considering a PCSK9 inhibitor to reach LDL-C <1.4 mmol/L',
      'Bempedoic acid reduces serum uric acid levels and prevents recurrent gout attacks',
      'Combining bempedoic acid with ezetimibe provides no greater LDL-C lowering than ezetimibe alone'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Bempedoic acid inhibits hepatic ATP citrate lyase (ACLY) two steps upstream of HMG-CoA reductase in the cholesterol biosynthesis pathway, upregulating hepatic LDL receptors. Crucially, it is administered as an inactive prodrug converted to its active CoA thioester exclusively by very-long-chain acyl-CoA synthetase-1 (ACSVL1), an enzyme abundant in liver hepatocytes but ABSENT in skeletal muscle — explaining why myalgia rates match placebo! In CLEAR Outcomes (n=13,970 statin-intolerant high-risk patients), bempedoic acid 180 mg lowered LDL-C by ~21% and hs-CRP by ~22%, significantly reducing 4-point MACE (CV death, non-fatal MI, non-fatal stroke, or coronary revascularisation) by 13% (HR 0.87, p=0.004; and combined with ezetimibe achieves ~38% LDL-C reduction). Its signature adverse effects are inhibition of renal tubular OAT2 raising serum urate / gout flares (3.1% vs 2.1%) and cholelithiasis (2.2% vs 1.2%), making baseline gout history a key clinical consideration (alongside PCSK9i which lowers LDL-C ~55–60% without raising urate).',
    incorrectOptionExplanations: {
      '0': 'Skeletal muscle lacks the activating enzyme ACSVL1, so bempedoic acid stays inactive in muscle and avoids statin-associated muscle symptoms.',
      '1': 'CLEAR Outcomes proved a statistically significant 13% reduction in 4-point MACE and 23% reduction in myocardial infarction.',
      '3': 'Bempedoic acid RAISES serum uric acid via renal OAT2 transporter competition and INCREASES gout risk — it does not lower urate.',
      '4': 'Fixed-dose bempedoic acid + ezetimibe acts additively to lower LDL-C by ~38%.'
    },
    pathophysiology: 'Hepatic ACLY blockade lowers intracellular hepatocyte cholesterol synthesis -> SREBP-2 upregulation of hepatic LDL receptors -> enhanced plasma LDL clearance, while renal OAT2 competition mildly reduces tubular urate excretion.',
    clinicalReasoning: 'True statin intolerance + LDL-C 3.1 on ezetimibe + history of gout -> bempedoic acid avoids myopathy and cut MACE 13% in CLEAR Outcomes, but raises urate/gout (requires gout counselling/prophylaxis if used, and PCSK9i will likely also be needed to achieve <1.4 mmol/L from 3.1 mmol/L).',
    clinicalManagementImplications: 'Also note that bempedoic acid mildly increases simvastatin/pravastatin exposure (limit simvastatin <=20 mg / pravastatin <=40 mg if ever co-prescribed) and is now endorsed in ESC/EAS 2025 dyslipidaemia updates for statin-intolerant patients.',
    examinationPearl: 'Bempedoic acid (CLEAR Outcomes: -13% MACE): hepatic ACLY prodrug activated ONLY in liver (no ACSVL1 in muscle -> NO myalgia!), lowers LDL-C ~21% (~38% with ezetimibe), key side effect = HYPERURICAEMIA / GOUT (renal OAT2 inhibition)!',
    commonExaminationTrap: 'Forgetting bempedoic acid\'s hyperuricaemia/gout adverse effect or confusing its target enzyme (ACLY) with PCSK9 or HMG-CoA reductase.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['trial-fourier'],
    relatedModuleLinks: ['trials', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1734',
    batchId: 'phase-7a-batch-35',
    title: 'Coronary artery calcium score of zero ("Power of Zero") risk reclassification and critical exclusions (MESA / SCCT)',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Subclinical atherosclerosis risk reclassification',
    learningObjective: 'Use a coronary artery calcium (CAC) score of 0 to safely reclassify borderline/intermediate-risk primary prevention adults downward while recognising major exclusions (diabetes, active smoking, premature family history).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Risk stratification',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 100,
    patientDemographics: '59-year-old woman',
    medicalHistory: 'Non-smoker, non-diabetic, no family history of premature CAD; mildly elevated LDL-C 3.6 mmol/L (140 mg/dL) and borderline-high BP 130/78 mmHg; calculated 10-year ASCVD risk is 8.6% (intermediate risk 7.5%–19.9%). She is reluctant to start lifelong statin therapy without stronger personal risk evidence.',
    clinicalExamination: 'BMI 25 kg/m2, BP 130/78 mmHg, normal cardiopulmonary exam.',
    clinicalVignette: 'After shared decision-making, a non-contrast gated cardiac CT coronary artery calcium (CAC) scan is performed and returns an Agatston CAC score of 0 AU. In contrast, her 58-year-old brother — who has poorly controlled type 2 diabetes mellitus and smokes 20 cigarettes daily — also had an incidental CAC score of 0 AU on a chest CT last month and asks whether he can stop his atorvastatin.',
    investigations: [
      { label: 'Patient (non-smoker, non-diabetic, 8.6% 10-yr risk)', value: 'Agatston CAC score = 0 AU', abnormal: false },
      { label: 'Brother (active smoker + type 2 diabetes)', value: 'Agatston CAC score = 0 AU', abnormal: true }
    ],
    options: [
      'Both the patient and her diabetic smoking brother must start high-intensity statins immediately because CAC = 0 has no predictive value',
      'Both the patient and her diabetic smoking brother can safely discontinue/defer statins permanently based solely on CAC = 0',
      'A CAC score of 0 guarantees zero non-calcified plaque and permanently eliminates the need for risk reassessment for life',
      'In the non-diabetic, non-smoking intermediate-risk patient without premature family history, CAC = 0 strongly reclassifies 10-year risk downward (<5% per MESA), making it reasonable to defer statin therapy and reassess in 5 years while maintaining lifestyle optimisation; whereas in her brother (active smoker with diabetes mellitus), CAC = 0 MUST NOT be used to withhold or stop statin therapy because non-calcified vulnerable plaque and high event rates persist',
      'Order immediate invasive coronary angiography in the woman to rule out non-calcified left main stenosis despite CAC = 0 and no symptoms'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'In the landmark Multi-Ethnic Study of Atherosclerosis (MESA), a coronary artery calcium (CAC) score of 0 AU proved the single strongest negative risk-reclassification marker ("Power of Zero"), conferring a very low 10-year ASCVD event rate (~1.5–3%) in borderline-to-intermediate risk (5%–19.9%) primary prevention adults. Per AHA/ACC 2018 Cholesterol, SCCT 2021 CAC Consensus, and ESC/EAS guidelines (Class IIa), when a statin decision is uncertain in intermediate-risk primary prevention, CAC = 0 supports safely withholding/deferring statin therapy with repeat risk/CAC reassessment in ~5 years — EXCEPT in THREE explicitly excluded high-risk groups where CAC = 0 does NOT reliably confer low risk and statins must NOT be withheld: (1) diabetes mellitus, (2) active cigarette smoking, and (3) strong family history of premature ASCVD (plus severe hypercholesterolaemia LDL-C >=4.9 mmol/L / FH)!',
    incorrectOptionExplanations: {
      '0': 'MESA and AHA/ACC guidelines explicitly endorse CAC = 0 as a powerful negative risk marker allowing safe statin deferral in uncertain borderline/intermediate-risk non-diabetic non-smokers.',
      '1': 'Active smoking and diabetes mellitus are explicit AHA/ACC guideline exclusions where CAC = 0 fails to exclude high risk from non-calcified lipid-rich plaque and prothrombotic endothelium; her brother MUST continue statin therapy.',
      '2': 'CAC = 0 does not guarantee lifelong immunity ("warranty period" is ~3–7 years, typically reassessed at ~5 years) and does not exclude non-calcified plaque in smokers/diabetics/symptomatic patients.',
      '4': 'Invasive angiography is completely inappropriate in an asymptomatic primary-prevention woman with CAC = 0.'
    },
    pathophysiology: 'Coronary calcification develops in later atherosclerotic remodelling; while absence of calcium strongly indicates low global plaque burden in average-risk adults, smokers and diabetics frequently harbour inflamed, non-calcified thin-cap fibroatheromas invisible to non-contrast calcium scoring.',
    clinicalReasoning: 'Woman (intermediate risk 8.6%, non-smoker, non-diabetic, no premature FHx, CAC 0) -> reasonable to defer statin & reassess in 5 yrs; Brother (smoker + diabetes, CAC 0) -> NEVER stop statin (explicit exclusion)!',
    clinicalManagementImplications: 'Conversely, a CAC score >=100 AU (or >=75th percentile for age/sex/race) firmly reclassifies risk UPWARD and mandates statin initiation (and CAC >=300–400 AU identifies very high risk warranting intensive LDL-C targets).',
    examinationPearl: 'CAC = 0 "Power of Zero" allows statin deferral (~5-year warranty) in uncertain intermediate-risk primary prevention — EXCEPT in 3 explicit exclusions where CAC = 0 NEVER stops statins: Diabetes, Active Smoking, and Premature ASCVD Family History (plus LDL >=4.9 mmol/L)!',
    commonExaminationTrap: 'Allowing a diabetic or active smoker to stop their statin because an incidental chest CT showed CAC = 0.',
    guidelineIds: [
      { id: 'aha-acc-2018-cholesterol', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'scct-2021-plaque-cac-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['study-mesa-cac-2008'],
    relatedModuleLinks: ['ct', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1735',
    batchId: 'phase-7a-batch-35',
    title: 'Fourth-line spironolactone in true resistant hypertension (PATHWAY-2 trial)',
    category: 'Hypertension',
    subcategory: 'Resistant hypertension pharmacotherapy',
    learningObjective: 'Verify true resistant hypertension (adherence, ABPM, secondary causes excluded on maximal triple therapy) and select low-dose spironolactone as the superior fourth-line agent per PATHWAY-2 and ESC 2024 / AHA-ACC 2025 guidelines.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '61-year-old man',
    medicalHistory: 'Hypertension uncontrolled despite directly observed adherence to maximally tolerated triple therapy: olmesartan 40 mg, amlodipine 10 mg, and indapamide 2.5 mg daily.',
    clinicalExamination: 'BP 156/92 mmHg, HR 68 bpm, BMI 29 kg/m2, normal cardiopulmonary exam, no abdominal bruits.',
    clinicalVignette: '24-hour ambulatory blood pressure monitoring confirms true sustained resistant hypertension (daytime mean 152/88 mmHg, excluding white-coat effect). Secondary hypertension workup (ARR, renal duplex, sleep apnoea screen, metanephrines) is unremarkable. Renal function is preserved (eGFR 72 mL/min/1.73 m2) and serum potassium is 4.0 mmol/L.',
    investigations: [
      { label: '24-hour ABPM (on triple therapy)', value: 'Daytime mean 152/88 mmHg (confirmed true resistant hypertension)', abnormal: true },
      { label: 'Renal function & potassium', value: 'eGFR 72 mL/min/1.73 m2; K+ 4.0 mmol/L', abnormal: false },
      { label: 'Current triple regimen', value: 'Olmesartan 40 mg + amlodipine 10 mg + indapamide 2.5 mg (verified adherence)', abnormal: false }
    ],
    options: [
      'Add an ACE inhibitor (ramipril 10 mg) directly on top of olmesartan 40 mg for dual RAAS blockade',
      'Add clonidine as preferred Class I fourth-line monotherapy ahead of mineralocorticoid receptor antagonists',
      'Switch indapamide to low-dose oral furosemide 20 mg daily despite normal eGFR 72 mL/min/1.73 m2',
      'Proceed directly to bilateral surgical sympathectomy without trying a fourth-line oral antihypertensive',
      'Add low-dose spironolactone (25–50 mg daily) with early serum potassium and creatinine monitoring, as PATHWAY-2 demonstrated spironolactone is significantly more effective than bisoprolol or doxazosin as fourth-line therapy in true resistant hypertension (ESC 2024 / AHA-ACC 2025 Class I/IIa)'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'True resistant hypertension is defined as confirmed BP >=140/90 mmHg (verified by ABPM/HBPM and adherence check) despite maximally tolerated doses of three complementary classes: a RAAS blocker (ACEi/ARB), a calcium-channel blocker, and a thiazide/thiazide-like diuretic. In the landmark randomised crossover PATHWAY-2 trial (n=335), adding low-dose spironolactone (25–50 mg daily) lowered home systolic BP by ~8.7 mmHg versus placebo — nearly TWICE the BP reduction achieved by bisoprolol (~4.5 mmHg) or doxazosin (~4.0 mmHg), across ALL renin strata (especially low-renin sodium-retaining phenotypes)! Accordingly, ESC 2024 and AHA/ACC 2025 guidelines endorse spironolactone as the preferred fourth-line agent (eplerenone if gynaecomastia/intolerance; beta-blocker/alpha-blocker/amiloride/renal denervation if K+ >4.5 or eGFR <30–45 precludes spironolactone).',
    incorrectOptionExplanations: {
      '0': 'Combining an ACE inhibitor with an ARB (dual RAAS blockade, ONTARGET) increases hyperkalaemia, hypotension, and acute kidney injury without improving CV outcomes and is strictly CONTRAINDICATED (Class III Harm).',
      '1': 'Central alpha-2 agonists (clonidine) cause sedation, dry mouth, and severe rebound hypertensive crises upon missed doses and are reserved strictly as late-line alternatives.',
      '2': 'Thiazide-like diuretics (indapamide/chlorthalidone) provide superior 24-hour antihypertensive efficacy over short-acting furosemide whenever eGFR >=30 mL/min/1.73 m2 (note: chlorthalidone even remains effective down to Stage 4 CKD per CLICK trial!).',
      '3': 'Oral fourth-line pharmacotherapy (spironolactone) comes well before any procedural intervention.'
    },
    pathophysiology: 'True resistant hypertension is predominantly driven by subclinical aldosterone-mediated renal sodium retention and extracellular volume expansion (often associated with low plasma renin), explaining the dramatic efficacy of mineralocorticoid receptor blockade.',
    clinicalReasoning: 'True ABPM-confirmed resistant HTN on maximal ARB + CCB + thiazide-like diuretic + eGFR 72 + K+ 4.0 -> add spironolactone 25 mg daily (PATHWAY-2 #1 fourth-line choice) and monitor K+/creatinine within 2–4 weeks.',
    clinicalManagementImplications: 'If spironolactone causes gynaecomastia or breast tenderness, switch to selective eplerenone (or amiloride, proven nearly as potent in PATHWAY-2 substudy); if eGFR <30 or K+ >=4.5–5.0, consider chlorthalidone/loop diuretic + beta-blocker/doxazosin or specialist renal denervation evaluation.',
    examinationPearl: 'True resistant HTN (verified adherence + ABPM on ACEi/ARB + CCB + thiazide-like diuretic) -> Fourth-line drug of choice = SPIRONOLACTONE 25–50 mg (PATHWAY-2 beat bisoprolol and doxazosin 2:1)! NEVER combine ACEi + ARB (Class III Harm).',
    commonExaminationTrap: 'Adding an ACE inhibitor to an ARB (ONTARGET harm) or prescribing furosemide/clonidine ahead of spironolactone when eGFR is 72 and K+ is 4.0.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1736',
    batchId: 'phase-7a-batch-35',
    title: 'Controlled blood pressure reduction target in malignant hypertension with thrombotic microangiopathy',
    category: 'Hypertension',
    subcategory: 'Hypertensive emergencies and autoregulation',
    learningObjective: 'Diagnose malignant hypertension with hypertensive thrombotic microangiopathy and achieve controlled intravenous MAP reduction (<=20–25% over several hours) to avoid watershed cerebral or optic nerve infarction.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '44-year-old man',
    medicalHistory: 'Stopped all antihypertensive medications 9 months ago; presents with 4 days of severe occipital headache, blurred vision, and nausea.',
    clinicalExamination: 'BP 238/142 mmHg (MAP 174 mmHg), HR 94 bpm, alert and oriented without focal limb deficit; fundoscopy reveals bilateral flame-shaped retinal haemorrhages, cotton-wool spots, and blurred optic disc margins (Grade IV papilloedema).',
    clinicalVignette: 'Laboratory tests reveal acute kidney injury (creatinine 245 umol/L, baseline 82), microangiopathic haemolytic anaemia (Hb 96 g/L, LDH 780 U/L, undetectable haptoglobin, schistocytes on blood film), and moderate thrombocytopenia (platelets 92 x 10^9/L). Brain CT excludes acute intracranial haemorrhage or ischaemic stroke.',
    investigations: [
      { label: 'Blood pressure & fundoscopy', value: 'BP 238/142 mmHg (MAP 174 mmHg); bilateral Grade IV papilloedema and retinal haemorrhages', abnormal: true },
      { label: 'Blood film & renal function', value: 'MAHA (schistocytes, high LDH, low haptoglobin), platelets 92, creatinine 245 umol/L (hypertensive TMA)', abnormal: true },
      { label: 'Brain CT', value: 'No intracranial haemorrhage or established infarction', abnormal: false }
    ],
    options: [
      'Admit to HDU/ICU with continuous arterial-line monitoring and administer titratable intravenous labetalol or nicardipine targeting a CONTROLLED reduction in mean arterial pressure of no more than 20–25% over the first several hours (to ~130–140 mmHg MAP), while checking ADAMTS13 to exclude primary TTP',
      'Administer immediate sublingual short-acting nifedipine 20 mg to plunge blood pressure to 110/70 mmHg within 15 minutes',
      'Discharge home on oral amlodipine 5 mg and arrange outpatient ophthalmology review in 2 weeks because there is no intracranial haemorrhage on CT',
      'Initiate immediate systemic therapeutic plasma exchange BEFORE controlling blood pressure because schistocytes prove primary TTP regardless of BP 238/142',
      'Administer aggressive intravenous sodium nitroprusside to normalise BP to <120/80 mmHg within 30 minutes'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Severe hypertension (238/142 mmHg) accompanied by acute hypertension-mediated organ damage (HMOD: bilateral Grade III–IV hypertensive retinopathy, AKI, and shear-stress thrombotic microangiopathy with schistocytes/thrombocytopenia) defines malignant hypertension — a true hypertensive emergency requiring immediate ICU/HDU admission and titratable intravenous antihypertensive infusion (IV labetalol or nicardipine; avoiding unpredictable oral/sublingual agents). Critically, because chronic severe hypertension shifts the cerebral, retinal, and renal autoregulatory curves markedly to the RIGHT, dropping BP precipitously to "normal" (<120/80) plunges perfusion below the lower autoregulatory threshold, causing irreversible watershed cerebral infarction, cortical blindness, or acute ischaemic optic neuropathy! ESC 2024 and AHA/ACC 2025 guidelines therefore mandate lowering MAP by NO MORE THAN 20–25% over the first several hours (exceptions with faster immediate drops are acute aortic dissection <120 mmHg and acute pulmonary oedema/ACS). Hypertensive TMA resolves promptly with controlled BP lowering (still send ADAMTS13 to exclude rare primary TTP, which typically has platelets <30 x 10^9/L and normal/mild BP).',
    incorrectOptionExplanations: {
      '1': 'Sublingual short-acting nifedipine causes unpredictable, precipitous hypotension and watershed stroke/MI/blindness and is strictly CONTRAINDICATED in hypertensive emergencies.',
      '2': 'Papilloedema, AKI, and TMA represent life-threatening acute target-organ damage (hypertensive emergency, NOT benign urgency); outpatient discharge is negligent and potentially fatal.',
      '3': 'Blood pressure 238/142 + Grade IV papilloedema + moderate platelets (92) + AKI points strongly to malignant hypertensive TMA (where controlled BP lowering resolves haemolysis rapidly); send ADAMTS13 to exclude TTP, rather than delaying urgent IV BP control.',
      '4': 'Dropping MAP by >45% to <120/80 within 30 minutes exceeds shifted autoregulation and precipitates watershed stroke and blindness (plus prolonged nitroprusside risks cyanide/thiocyanate toxicity in AKI).'
    },
    pathophysiology: 'Extreme arteriolar shear stress causes endothelial fibrinoid necrosis ("onion-skinning"), microvascular platelet consumption, and mechanical erythrocyte fragmentation (schistocytes), while rightward-shifted cerebral autoregulation demands gradual <=20–25% initial MAP reduction.',
    clinicalReasoning: 'BP 238/142 + Grade IV papilloedema + AKI + schistocytes/platelets 92 = malignant hypertensive emergency with TMA -> ICU + arterial line + titratable IV labetalol/nicardipine -> drop MAP <=20–25% over several hours (NEVER drop to 110/70 fast; NEVER use sublingual nifedipine!).',
    clinicalManagementImplications: 'Once stabilised over 24–48 hours, transition smoothly to oral antihypertensives (often requiring RAAS blockade cautiously once AKI stabilises, since malignant HTN drives extreme secondary hyperreninaemia) and screen for secondary causes (renal artery stenosis, glomerulonephritis, phaeochromocytoma).',
    examinationPearl: 'Malignant HTN / encephalopathy / TMA emergency rule: titratable IV labetalol or nicardipine lowering MAP by <=20–25% over several hours (shifted cerebral autoregulation!); NEVER give sublingual nifedipine or plunge BP to 120/80 in 30 minutes!',
    commonExaminationTrap: 'Plunging BP rapidly to normal (<120/80 mmHg) in malignant hypertension, causing watershed stroke or ischaemic optic neuropathy.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1737',
    batchId: 'phase-7a-batch-35',
    title: 'Harm of PAH-targeted vasodilators in Group 2 pulmonary hypertension due to left heart disease (MELODY-1 / SIOVAC)',
    category: 'Pulmonary hypertension',
    subcategory: 'Group 2 post-capillary pulmonary hypertension',
    learningObjective: 'Distinguish Group 2 post-capillary pulmonary hypertension (PAWP >15 mmHg) from Group 1 PAH and recognise the Class III recommendation against routine PAH-specific vasodilators in left heart disease.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '74-year-old woman',
    medicalHistory: 'Longstanding HFpEF (LVEF 58%), persistent atrial fibrillation, hypertension, obesity (BMI 34 kg/m2), and history of surgically corrected severe mitral stenosis 4 years ago (normal functioning prosthetic valve); persistent NYHA Class III dyspnoea.',
    clinicalExamination: 'BP 134/78 mmHg, HR 72 bpm, loud P2, mild bibasal crackles, mild ankle oedema.',
    clinicalVignette: 'Right heart catheterisation is performed to evaluate an echocardiographic PASP of 62 mmHg. Haemodynamics reveal mPAP 38 mmHg, PAWP 21 mmHg, cardiac output 4.4 L/min, and calculated PVR of 3.9 Wood units (combined post- and pre-capillary pulmonary hypertension, CpcPH). A junior physician suggests starting macitentan plus sildenafil immediately to lower her PVR of 3.9 WU.',
    investigations: [
      { label: 'Right heart catheterisation', value: 'mPAP 38 mmHg, PAWP 21 mmHg (>15 mmHg), CO 4.4 L/min, PVR 3.9 WU (Group 2 CpcPH)', abnormal: true },
      { label: 'Left heart phenotype', value: 'HFpEF (LVEF 58%), AF, obesity, prior MV surgery (classic Group 2 PH)', abnormal: true }
    ],
    options: [
      'Initiate macitentan plus sildenafil immediately because a PVR of 3.9 WU converts Group 2 PH into Group 1 PAH',
      'DO NOT prescribe PAH-targeted drugs (ERAs, PDE5i, riociguat, or prostacyclins — ESC/ERS 2022 Class III Harm/Not Recommended in Group 2 PH due to left heart disease, as MELODY-1 and SIOVAC demonstrated increased fluid retention, pulmonary oedema, and worse clinical outcomes); instead aggressively optimise left-heart decongestion, SGLT2i, finerenone, AF control, BP, and weight',
      'Start continuous intravenous epoprostenol infusion to drop PAWP below 10 mmHg',
      'Perform immediate surgical pulmonary endarterectomy because PVR exceeds 3 Wood units',
      'Discontinue loop diuretics so right ventricular preload stays maximal'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Group 2 pulmonary hypertension due to left heart disease (defined haemodynamically by mPAP >20 mmHg and PAWP >15 mmHg — further divided into isolated post-capillary PH [IpcPH: PVR <=2 WU] and combined post- and pre-capillary PH [CpcPH: PVR >2 WU]) is by far the MOST COMMON form of pulmonary hypertension worldwide (~65–70%). Critically, multiple randomised trials of PAH vasodilators in Group 2 PH — including MELODY-1 (macitentan in CpcPH -> excess fluid retention/adverse events), SIOVAC (sildenafil in persistent PH after corrected valvular disease -> SIGNIFICANTLY WORSE clinical outcomes and more HF hospitalisations!), RELAX (sildenafil in HFpEF), and FIRST (epoprostenol in HFrEF -> increased mortality!) — proved harm or futility. Per ESC/ERS 2022 and WSPH 2024 guidelines, PAH drugs are Class III NOT RECOMMENDED in Group 2 PH; management must focus strictly on optimising the underlying left heart disease (diuresis, SGLT2i, finerenone/GDMT, rhythm/valvular control, comorbidities).',
    incorrectOptionExplanations: {
      '0': 'A PAWP of 21 mmHg (>15 mmHg) classifies this unequivocally as Group 2 post-capillary PH (CpcPH subtype with PVR 3.9 WU), NOT Group 1 PAH; macitentan worsened fluid retention in MELODY-1 and sildenafil worsened outcomes in SIOVAC.',
      '2': 'IV epoprostenol in left heart failure floods the already high-pressure left atrium (PAWP 21 mmHg), precipitating flash pulmonary oedema and increased mortality (FIRST trial).',
      '3': 'Pulmonary endarterectomy treats Group 4 CTEPH, not Group 2 left-heart CpcPH.',
      '4': 'With PAWP 21 mmHg and bibasal crackles/oedema, adequate loop diuretic decongestion is essential to unload the LA and passively lower pulmonary artery pressure.'
    },
    pathophysiology: 'Dilating pre-capillary pulmonary arterioles upstream of a stiff, high-pressure left atrium (PAWP 21 mmHg) increases pulmonary blood flow into an obstructed venous outflow bed, raising pulmonary capillary hydrostatic pressure and provoking acute alveolar oedema and right-left volume overload.',
    clinicalReasoning: 'PAWP 21 mmHg (>15) + PVR 3.9 (>2) + HFpEF/AF/prior MV surgery = Group 2 CpcPH -> Class III AGAINST PAH vasodilators (MELODY-1 / SIOVAC harm!) -> optimise left-heart HFpEF therapy and decongestion.',
    clinicalManagementImplications: 'Only in rare extreme Group 2 CpcPH with very high severe pre-capillary component (PVR >5 WU) at an expert PH centre might an individualised closely monitored PDE5i trial be considered on a case-by-case basis — NEVER ERAs (macitentan/bosentan/ambrisentan) or prostacyclins, and NEVER routinely for PVR 3.9 WU.',
    examinationPearl: 'Group 2 PH (PAWP >15 mmHg — IpcPH if PVR <=2 WU, CpcPH if PVR >2 WU): PAH drugs (ERAs, PDE5i, prostacyclins) are Class III NOT RECOMMENDED (MELODY-1, SIOVAC, FIRST showed harm/oedema!) — treat the LEFT HEART!',
    commonExaminationTrap: 'Prescribing macitentan or sildenafil for a PAWP of 21 mmHg simply because PVR is 3.9 WU.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class III', levelOfEvidence: 'Level A' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class III', levelOfEvidence: 'Level A' }
    ],
    relatedModuleLinks: ['haemodynamics', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1738',
    batchId: 'phase-7a-batch-35',
    title: 'Portopulmonary hypertension (PoPH) haemodynamic thresholds governing orthotopic liver transplantation eligibility',
    category: 'Pulmonary hypertension',
    subcategory: 'Portopulmonary hypertension and liver transplant',
    learningObjective: 'Differentiate true portopulmonary hypertension (high PVR >2–3 WU) from hyperdynamic cirrhotic circulation (normal PVR) and apply strict mPAP (<35 mmHg) and PVR targets required prior to safe liver transplantation.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '55-year-old man',
    medicalHistory: 'Decompensated cirrhosis with portal hypertension (MELD score 24) undergoing mandatory pre-orthotopic liver transplantation (OLT) cardiovascular screening; mild exertional dyspnoea.',
    clinicalExamination: 'Spider naevi, mild ascites, loud P2, SpO2 96% supine and upright (excluding hepatopulmonary syndrome).',
    clinicalVignette: 'Screening echocardiography reveals a peak TR velocity of 4.1 m/s and mild RV dilatation. Diagnostic right heart catheterisation confirms true severe portopulmonary hypertension (PoPH): mPAP 50 mmHg, PAWP 11 mmHg, cardiac output 6.5 L/min, and calculated PVR of 6.0 Wood units (not merely high-output cirrhotic circulation).',
    investigations: [
      { label: 'Right heart catheterisation', value: 'mPAP 50 mmHg, PAWP 11 mmHg, CO 6.5 L/min, PVR 6.0 WU (true severe PoPH)', abnormal: true },
      { label: 'Liver transplant candidacy', value: 'MELD 24, otherwise suitable liver transplant candidate', abnormal: true }
    ],
    options: [
      'Proceed directly to immediate orthotopic liver transplantation tomorrow because liver replacement instantly cures severe PoPH without perioperative risk',
      'Attribute the mPAP of 50 mmHg purely to benign hyperdynamic cirrhotic high cardiac output because CO is 6.5 L/min',
      'Defer liver transplantation currently — untreated severe PoPH (mPAP >=45–50 mmHg with PVR 6.0 WU) carries prohibitive (>70–80%) perioperative right ventricular failure mortality during graft reperfusion; initiate PAH-targeted therapy (e.g. macitentan/ambrisentan + PDE5i, adding parenteral prostacyclin if needed — avoiding hepatotoxic bosentan and avoiding beta-blockers!) and reassess RHC, clearing for OLT only if mPAP falls <35 mmHg (or 35–45 mmHg with PVR <3 WU) with preserved RV function',
      'Start high-dose propranolol to lower portal pressure and improve PoPH right ventricular haemodynamics',
      'Start bosentan monotherapy because it has the lowest hepatotoxicity among all endothelin receptor antagonists'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Portopulmonary hypertension (PoPH, Group 1.4 PAH occurring in ~2–6% of portal hypertension patients) must be distinguished on RHC from benign cirrhotic hyperdynamic flow (where mPAP is mildly elevated with high CO and NORMAL PVR <2 WU) and volume overload (high PAWP >15 mmHg). Here, PAWP 11 mmHg and PVR 6.0 WU with mPAP 50 mmHg confirm severe true pre-capillary PoPH! During orthotopic liver transplantation, abrupt unclamping of the portal vein/IVC during graft reperfusion sends a massive surge of cold, acidotic, vasoactive venous blood into the right heart: untreated mPAP >=45–50 mmHg carries 70–100% intraoperative/perioperative mortality from acute RV collapse and is an ABSOLUTE contraindication to OLT! Therefore, ESC/ERS 2022 and WSPH 2024 guidelines direct deferring OLT while treating aggressively with PAH therapy (macitentan/ambrisentan [PORTICO trial] + PDE5i +/- IV prostacyclin, avoiding hepatotoxic bosentan and stopping non-selective beta-blockers which depress RV contractility/chronotropy in PoPH!), proceeding to liver transplant ONLY once repeat RHC achieves safe thresholds (mPAP <35 mmHg with PVR <5 WU, or mPAP 35–45 mmHg with PVR <3 WU and good RV function).',
    incorrectOptionExplanations: {
      '0': 'Proceeding directly to liver transplantation with an untreated mPAP of 50 mmHg and PVR 6.0 WU carries near-certain fatal acute RV failure at graft reperfusion.',
      '1': 'Although cirrhotic CO is elevated at 6.5 L/min, the transpulmonary gradient is massive (50 - 11 = 39 mmHg) and PVR is severely elevated at 6.0 WU (benign high-output state has normal PVR <2 WU).',
      '3': 'Non-selective beta-blockers (propranolol/carvedilol used for variceal bleeding) are poorly tolerated and generally discontinued/replaced with endoscopic variceal ligation in PoPH because they blunt RV inotropy/chronotropy and worsen exercise capacity and survival.',
      '4': 'Bosentan carries the HIGHEST risk of idiosyncratic hepatocellular transaminitis (~10%) among ERAs and is avoided in cirrhosis; macitentan (validated in the PORTICO PoPH trial) and ambrisentan have much superior hepatic safety profiles.'
    },
    pathophysiology: 'Portosystemic shunting bypasses hepatic clearance of splanchnic vasoconstrictors/cytokines (endothelin-1, serotonin, IL-1) and shear-stresses the pulmonary arterioles, inducing plexiform PAH arteriopathy that cannot accommodate massive venous reperfusion surges during liver transplantation.',
    clinicalReasoning: 'Cirrhosis + pre-OLT RHC showing mPAP 50, PAWP 11, PVR 6.0 WU = severe true PoPH -> ABSOLUTE contraindication to immediate OLT -> treat with PAH therapy (macitentan/ambrisentan + PDE5i +/- prostacyclin; NO bosentan, stop propranolol -> use variceal banding!) -> re-cath to target mPAP <35 mmHg before OLT.',
    clinicalManagementImplications: 'Also avoid TIPS (transjugular intrahepatic portosystemic shunt) in moderate-to-severe PoPH because acutely shunting massive portal blood volume into the right heart can precipitate fatal acute RV failure!',
    examinationPearl: 'Portopulmonary HTN (PoPH) pre-liver transplant thresholds: mPAP >=45–50 mmHg = ABSOLUTE contraindication to OLT (fatal RV collapse at reperfusion!) -> bridge with PAH therapy (macitentan/PORTICO + PDE5i +/- prostacyclin; NO bosentan, stop propranolol, avoid TIPS) to achieve mPAP <35 mmHg!',
    commonExaminationTrap: 'Sending a cirrhotic patient with mPAP 50 mmHg directly for liver transplant, prescribing hepatotoxic bosentan, or continuing propranolol in PoPH.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['haemodynamics', 'guidelines', 'qbank']
  })
];
