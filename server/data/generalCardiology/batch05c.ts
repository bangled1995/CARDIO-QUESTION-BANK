/**
 * Phase 7A General Cardiology Question Bank — Batch 5C (GC-0226 to GC-0238)
 * Categories: Echocardiography Principles (2), Advanced Cardiac Imaging (2),
 * Interventional Cardiology (3), Preventive Cardiology & Dyslipidaemia (2),
 * Hypertension (2), Pulmonary Hypertension (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_05C: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0226',
    batchId: 'phase-7a-batch-05',
    title: 'Differentiating aortic stenosis from mitral regurgitation on continuous-wave Doppler',
    category: 'Echocardiography principles',
    subcategory: 'Spectral Doppler physics — systolic jet contamination pitfalls',
    learningObjective: 'Distinguish an aortic stenosis continuous-wave Doppler envelope from an overlapping mitral regurgitation jet by timing, peak velocity, and preceding isovolumic contraction period.',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '76-year-old woman undergoing TTE for a loud systolic murmur and both calcific aortic valve sclerosis and moderate mitral regurgitation.',
    medicalHistory: 'Hypertension, chronic kidney disease, exertional fatigue.',
    clinicalExamination: 'BP 146/78 mmHg, HR 72 bpm, harsh systolic murmur heard across both the base and apex.',
    clinicalVignette:
      'During an apical 5-chamber continuous-wave (CW) Doppler interrogation of a calcified aortic valve, the sonographer captures a dense negative systolic jet reaching a peak velocity of 5.4 m/s (estimated gradient 117 mmHg). However, closer inspection reveals that the spectral envelope begins IMMEDIATELY at the onset of the QRS complex (preceding aortic valve opening, with no isovolumic contraction gap), has a rounded holosystolic contour extending past the aortic closure click right up to mitral valve opening, and does NOT demonstrate any aortic valve opening/closing clicks. Which diagnostic error has occurred?',
    investigations: [
      { label: 'Apical CW Doppler', value: 'Peak velocity 5.4 m/s starting immediately at QRS onset with no IVCT gap, continuing through IVRT to mitral opening', abnormal: true },
      { label: 'Blood pressure', value: '146/78 mmHg (LV systolic pressure ~146 mmHg if no AS)', abnormal: false },
    ],
    options: [
      'Contamination of the apical CW Doppler beam by the mitral regurgitation (MR) jet, which starts earlier (during IVCT), lasts longer (through IVRT), and typically has a higher peak velocity (5–6 m/s) than true aortic stenosis',
      'True critical aortic stenosis because only aortic stenosis can exceed 5.0 m/s on CW Doppler',
      'Normal LVOT systolic ejection velocity amplified by pulsed-wave aliasing',
      'Dynamic mid-cavitary hypertrophic obstruction because MR jets always appear above the baseline in apical views',
      'Tricuspid regurgitation jet because TR always begins during diastole',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In apical views, both aortic stenosis (AS) and mitral regurgitation (MR) flow AWAY from the transducer (negative below-baseline spectral envelopes), making accidental MR beam contamination one of the most dangerous pitfalls in echocardiography — falsely labelling moderate AS as critical AS! Key distinguishing features of MR vs AS on CW Doppler: (1) TIMING: MR starts IMMEDIATELY at mitral closure (QRS onset, including isovolumic contraction time) and persists throughout isovolumic relaxation until mitral opening (longer duration, NO diastolic gap between mitral E/A inflow and systolic jet); AS begins ONLY AFTER the isovolumic contraction time (clear gap after mitral closure/QRS) and ends sharply at aortic valve closure; (2) VELOCITY: MR reflects LV-to-LA systolic gradient (often 120–150 mmHg -> peak velocity 5.0–6.0 m/s even with normal BP!); (3) CLICKS: AS shows distinct aortic opening/closing clicks and is best confirmed from the right parasternal or suprasternal non-imaging Pedoff window.',
    incorrectOptionExplanations: {
      '1': 'Normal systolic BP (146 mmHg) minus LA pressure (~15 mmHg) yields an MR gradient of ~130 mmHg (velocity ~5.7 m/s) with ZERO aortic stenosis.',
      '2': 'CW Doppler does not alias; pulsed-wave Doppler aliases at much lower Nyquist limits.',
      '3': 'MR flows posteriorly into the LA (AWAY from an apical probe), appearing BELOW the baseline — just like AS.',
      '4': 'TR is systolic (not diastolic) and rarely exceeds 4.5 m/s unless extreme pulmonary hypertension is present.',
    },
    pathophysiology:
      'Left ventricular pressure exceeds left atrial pressure as soon as isovolumic contraction begins and remains higher until mitral valve opening, producing a longer holosystolic high-velocity MR jet than the narrower ejection-only AS jet.',
    clinicalReasoning:
      'Check three fast visual clues before trusting an apical "AS" jet >5 m/s: (1) Is there an isovolumic contraction gap after QRS? (2) Does the jet touch the mitral E wave? (3) Confirm AS velocity from the right parasternal Pedoff window where MR cannot contaminate the beam.',
    clinicalManagementImplications:
      'Re-interrogate the aortic valve from the right parasternal and suprasternal windows using a dedicated Pedoff probe to obtain an uncontaminated true AS velocity.',
    examinationPearl:
      'MR jet vs AS jet on apical CW Doppler: MR starts right at QRS (no IVCT gap), lasts longer (touches mitral inflow), lacks valve clicks, and commonly hits 5–6 m/s.',
    commonExaminationTrap:
      'Reporting critical aortic stenosis (Vmax 5.4 m/s) from an apical CW envelope contaminated by mitral regurgitation.',
    guidelineIds: [
      { id: 'ase-eacvi-2017-aortic-stenosis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ase-2017-native-regurgitation', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0227',
    batchId: 'phase-7a-batch-05',
    title: 'Post-cardiac surgery TAPSE pitfall and multiparametric RV systolic function assessment',
    category: 'Echocardiography principles',
    subcategory: 'Right ventricular chamber quantification — post-pericardiotomy artefact',
    learningObjective: 'Recognise that surgical pericardiotomy lowers longitudinal TAPSE and RV S’ without reflecting true global RV systolic failure, requiring multiparametric RV FAC or 3D RVEF assessment.',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '64-year-old man undergoing routine follow-up TTE 6 months after uncomplicated surgical mitral valve repair.',
    medicalHistory: 'Prior median sternotomy for successful posterior mitral leaflet repair; asymptomatic, exercising 45 minutes daily.',
    clinicalExamination: 'BP 124/76 mmHg, HR 64 bpm, normal JVP, no peripheral oedema, NYHA class I.',
    clinicalVignette:
      'Six months after an uncomplicated median sternotomy for surgical mitral valve repair, an asymptomatic 64-year-old man has a routine follow-up TTE. Left ventricular ejection fraction is 60% with trace residual MR. On right ventricular assessment, tricuspid annular plane systolic excursion (TAPSE) is 12 mm (abnormal <17 mm) and tricuspid lateral annular systolic velocity (RV S’) is 7.5 cm/s (abnormal <9.5 cm/s). However, right ventricular fractional area change (RV FAC) is 44% (normal >=35%), 3D RV ejection fraction is 54% (normal >=45%), RV size is normal, and inferior vena cava is non-dilated with >50% inspiratory collapse. How should his RV systolic function be interpreted?',
    investigations: [
      { label: 'RV longitudinal indices', value: 'TAPSE 12 mm (reduced), RV S’ 7.5 cm/s (reduced)', abnormal: true },
      { label: 'Global RV indices', value: 'RV FAC 44% (normal), 3D RVEF 54% (normal), normal RV size, normal IVC', abnormal: false },
    ],
    options: [
      'Severe postoperative right ventricular failure requiring urgent loop diuretics and right heart catheterisation',
      'Preserved global right ventricular systolic function — isolated reduction in TAPSE and RV S’ is an expected geometric consequence of surgical pericardiotomy/anterior tethering and must be interpreted alongside global indices (RV FAC, 3D RVEF)',
      'Acute postoperative pulmonary embolism because TAPSE <17 mm is 100% specific for acute RV pressure overload',
      'Severe constrictive pericarditis requiring immediate pericardiectomy',
      'Right coronary artery graft occlusion because lateral tricuspid S’ reflects isolated RCA territory ischaemia',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Following open-heart surgery (median sternotomy with anterior pericardiotomy), anterior pericardial adhesions and altered translational cardiac motion consistently reduce longitudinal tricuspid annular excursion (TAPSE <17 mm and tissue Doppler RV S’ <9.5 cm/s) by 30–50% for months to years, EVEN WHEN global right ventricular systolic performance is completely preserved (compensated by enhanced transverse/radial free-wall contraction). Per ASE/EACVI Chamber Quantification and 2025 ASE Right Heart Guidelines, TAPSE and RV S’ alone are UNRELIABLE after cardiac surgery; global RV systolic function must be confirmed using RV fractional area change (FAC >=35%), 3D RVEF (>=45%), or cardiac MRI RVEF.',
    incorrectOptionExplanations: {
      '0': 'Normal RV FAC (44%), normal 3D RVEF (54%), normal RV dimensions, normal IVC, and NYHA class I exclude true RV systolic failure.',
      '2': 'TAPSE has poor specificity after cardiac surgery and does not indicate acute PE in an asymptomatic exercising patient with normal RV size and normal FAC.',
      '3': 'Isolated post-sternotomy low TAPSE with normal IVC and no symptoms is a benign postoperative finding, not constrictive pericarditis.',
      '4': 'He underwent isolated mitral valve repair (no CABG) and has preserved global RV ejection fraction.',
    },
    pathophysiology:
      'Opening the anterior pericardium abolishes pericardial constraint and tethers the RV free wall anteriorly, shifting RV ejection mechanics from longitudinal shortening toward radial/transverse inward motion while preserving total RV stroke volume.',
    clinicalReasoning:
      'Never diagnose right heart failure solely from a low TAPSE or RV S’ in a post-sternotomy patient! Always verify global RV systolic function with RV FAC (>=35%) and/or 3D RVEF (>=45%).',
    clinicalManagementImplications:
      'Reassure the patient and document preserved global RV systolic function by FAC/3D RVEF to prevent unnecessary diuretics or invasive testing.',
    examinationPearl:
      'After cardiac surgery (pericardiotomy), TAPSE (<17 mm) and RV S’ (<9.5 cm/s) drop artificially despite preserved global RV function -> rely on RV FAC (>=35%) or 3D RVEF (>=45%).',
    commonExaminationTrap:
      'Diagnosing severe RV systolic dysfunction after sternotomy based solely on TAPSE 12 mm.',
    guidelineIds: [
      { id: 'ase-eacvi-2015-chamber-quantification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ase-2025-right-heart-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0228',
    batchId: 'phase-7a-batch-05',
    title: 'Selecting stress perfusion CMR over CCTA in high-calcium intermediate-high pretest CAD',
    category: 'Advanced cardiac imaging',
    subcategory: 'Non-invasive ischaemia testing — modality selection in calcified CAD',
    learningObjective: 'Select functional stress imaging (stress perfusion CMR, stress echo, or PET) over coronary CT angiography in patients with known severe coronary calcification or prior coronary stents.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '73-year-old man with recurrent exertional chest tightness 4 years after multivessel coronary stenting and previously documented Agatston calcium score >1,400 AU.',
    medicalHistory: 'Three prior small-diameter (2.5 mm) drug-eluting stents in LAD, LCx, and RCA; chronic atrial fibrillation (resting HR 86 bpm); obesity (BMI 36 kg/m2, poor acoustic windows on prior TTE); eGFR 68 mL/min/1.73 m2.',
    clinicalExamination: 'BP 132/78 mmHg, HR 86 bpm irregularly irregular, clear lungs.',
    clinicalVignette:
      'A 73-year-old man with three prior 2.5 mm coronary stents, heavy coronary calcification (prior calcium score >1,400 AU), persistent atrial fibrillation (HR 86 bpm), poor transthoracic echocardiographic acoustic windows (BMI 36 kg/m2), and normal renal function (eGFR 68) presents with new CCS class II exertional angina. You want an accurate non-invasive test to assess inducible myocardial ischaemia and viability before considering invasive angiography. Which imaging modality is most appropriate under the 2024 ESC CCS Guidelines?',
    investigations: [
      { label: 'Prior history', value: 'Three 2.5 mm coronary stents, Agatston CAC >1,400 AU, persistent AF, poor TTE windows', abnormal: true },
      { label: 'Renal function', value: 'eGFR 68 mL/min/1.73 m2; no ferromagnetic implants', abnormal: false },
    ],
    options: [
      'Coronary CT angiography (CCTA) to directly quantify in-stent lumen diameter across the 2.5 mm stents',
      'Standard exercise treadmill ECG without imaging',
      'Vasodilator stress perfusion cardiac MRI (adenosine or regadenoson CMR) with late gadolinium enhancement',
      'Non-contrast coronary artery calcium (CAC) repeat scan',
      'Unenhanced transthoracic dobutamine stress echocardiography',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Under the 2024 ESC Chronic Coronary Syndromes Guidelines, coronary CT angiography (CCTA) is preferred in low-to-moderate likelihood of obstructive CAD without prior extensive stents/calcification, whereas FUNCTIONAL STRESS IMAGING (stress perfusion CMR, PET, SPECT, or stress echo) is Class I preferred in patients with known CAD/prior revascularisation, high clinical likelihood, heavy coronary calcification (blooming artefact), small stents (<3.0 mm, metallic beam-hardening artefact), or uncontrolled tachycardia/irregular AF that degrades CT image quality. Because this patient has poor TTE acoustic windows (making unenhanced stress echo suboptimal) and normal eGFR with no MRI contraindication, vasodilator stress perfusion CMR simultaneously delivers high spatial-resolution subendocardial ischaemia mapping, infarct viability (LGE), and accurate LVEF with zero ionising radiation.',
    incorrectOptionExplanations: {
      '0': 'Severe coronary calcification (CAC >1,400), small metallic stents (<3.0 mm), and irregular AF cause severe blooming/motion artefacts on CCTA, drastically lowering specificity.',
      '1': 'Exercise ECG alone has poor diagnostic sensitivity/specificity in known multivessel stented CAD and cannot localise ischaemic territories.',
      '3': 'Repeat CAC scoring is meaningless in a patient with established revascularised CAD and cannot assess ischaemia.',
      '4': 'Unenhanced stress echo is non-diagnostic in patients with poor acoustic windows (BMI 36).',
    },
    pathophysiology:
      'Vasodilator stress (adenosine/regadenoson) creates differential hyperaemic flow across stenotic versus normal epicardial territories (coronary steal/blunted flow reserve), visualised on first-pass gadolinium CMR as a persistent dark subendocardial hypoenhancement defect.',
    clinicalReasoning:
      'Match the imaging modality to patient barriers: (1) Low-moderate likelihood, sinus rhythm, no heavy calcium/stents -> CCTA; (2) Prior small stents, heavy calcium >1,000, or need for ischaemia/viability -> Functional imaging (stress CMR or PET; avoid stress echo if poor windows).',
    clinicalManagementImplications:
      'Order adenosine/regadenoson stress perfusion CMR (counsel patient to abstain from caffeine for 12–24 hours beforehand) to guide need for invasive angiography and revascularisation.',
    examinationPearl:
      'Heavy coronary calcification, small stents (<3.0 mm), and irregular AF degrade CCTA -> choose functional stress imaging (stress CMR or PET; Class I in 2024 ESC CCS).',
    commonExaminationTrap:
      'Ordering CCTA to evaluate 2.5 mm coronary stents in a patient with CAC >1,400 and atrial fibrillation.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'scmr-2020-standardized-protocols', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0229',
    batchId: 'phase-7a-batch-05',
    title: 'Native T1 mapping and extracellular volume (ECV) tissue signature in cardiomyopathies',
    category: 'Advanced cardiac imaging',
    subcategory: 'Parametric cardiac MRI mapping — T1, T2, and ECV interpretation',
    learningObjective: 'Differentiate Fabry disease, iron overload, cardiac amyloidosis, and acute myocarditis using native myocardial T1, T2, and extracellular volume (ECV) parametric CMR profiles.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Cardiac MRI interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 100,
    patientDemographics: '68-year-old man with unexplained concentric LV hypertrophy (wall thickness 17 mm), low-voltage limb leads, and mildly elevated hs-cTnT undergoing 1.5 T parametric cardiac MRI.',
    medicalHistory: 'Bilateral carpal tunnel syndrome, lumbar spinal stenosis, mild exertional dyspnoea.',
    clinicalExamination: 'BP 112/72 mmHg, HR 76 bpm, elevated JVP, mild ankle oedema.',
    clinicalVignette:
      'A 68-year-old man with concentric LV hypertrophy (17 mm) undergoes 1.5 T cardiac MRI with parametric mapping (normal institutional native T1: 950–1,050 ms; normal ECV: 23–28%; normal T2: 45–55 ms). His scan shows markedly ELEVATED native myocardial T1 at 1,180 ms, profoundly EXPANDED extracellular volume (ECV) at 52%, normal T2 (50 ms), diffuse circumferential subendocardial-to-transmural late gadolinium enhancement with dark blood pool, and abnormal gadolinium nulling kinetics (myocardium nulls BEFORE the blood pool on TI scout). Which tissue-characterisation profile matches this diagnosis?',
    investigations: [
      { label: '1.5 T Parametric Mapping', value: 'Native T1 1,180 ms (markedly HIGH), ECV 52% (profoundly HIGH), T2 50 ms (normal)', abnormal: true },
      { label: 'LGE & TI Scout', value: 'Diffuse subendocardial/transmural LGE; myocardium nulls before blood pool', abnormal: true },
    ],
    options: [
      'Anderson-Fabry disease (intracellular glycosphingolipid storage)',
      'Transfusion-related myocardial iron overload (haemosiderosis)',
      'Athletic physiological left ventricular hypertrophy',
      'Cardiac amyloidosis (massive extracellular amyloid fibril infiltration causing very high native T1, extreme ECV >40–50%, and reversed blood-myocardium nulling)',
      'Hypertrophic cardiomyopathy without fibrosis',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Parametric CMR T1/ECV mapping yields distinct diagnostic fingerprints for unexplained LV hypertrophy: (1) CARDIAC AMYLOIDOSIS: Markedly HIGH native T1 + profoundly HIGH ECV (often 40–60% due to massive extracellular fibril deposition) + abnormal TI nulling (myocardium nulls before or simultaneously with blood pool) + diffuse subendocardial/transmural LGE; (2) ANDERSON-FABRY DISEASE: Markedly LOW native T1 (intracellular sphingolipid/fat lowers T1) with NORMAL ECV (except focal inferolateral LGE); (3) IRON OVERLOAD: Markedly LOW native T1 and LOW T2* (<20 ms); (4) ATHLETE’S HEART: Normal or slightly LOW ECV (cellular hypertrophy without extracellular fibrosis); (5) ACUTE MYOCARDITIS: Elevated native T1 + ELEVATED T2 (oedema) + non-ischaemic subepicardial LGE.',
    incorrectOptionExplanations: {
      '0': 'Fabry disease produces markedly LOW native T1 (lipid accumulation) and normal global ECV — the exact opposite of amyloidosis.',
      '1': 'Myocardial iron overload causes markedly LOW native T1 and LOW T2* (<20 ms).',
      '2': 'Athlete’s heart shows normal/low ECV (proportional myocyte expansion) and absent diffuse LGE.',
      '4': 'Uncomplicated HCM shows modest focal ECV elevation at RV insertion points/fibrotic zones, not extreme global ECV >50% with reversed blood-pool nulling.',
    },
    pathophysiology:
      'Extracellular amyloid fibrils massively expand the myocardial interstitial space, trapping gadolinium contrast (raising ECV >40–50% and accelerating myocardial T1 shortening relative to blood pool) and elevating pre-contrast native T1.',
    clinicalReasoning:
      'Memorise the two LOW native T1 diseases (Fabry = lipid; Iron = metal) versus the extreme HIGH native T1 + HIGH ECV (>40%) disease (Cardiac Amyloidosis)!',
    clinicalManagementImplications:
      'Proceed immediately with monoclonal protein screen (serum/urine immunofixation + free light chains) and bone scintigraphy (DPD/PYP/HMDP) to distinguish AL from ATTR amyloidosis.',
    examinationPearl:
      'Native T1 mapping cheat-sheet: Very LOW native T1 = Fabry disease or Iron overload; Very HIGH native T1 + Extreme ECV (>40–50%) + Myocardium nulls before blood = Cardiac Amyloidosis.',
    commonExaminationTrap:
      'Confusing Fabry disease (LOW native T1, normal ECV) with cardiac amyloidosis (VERY HIGH native T1, VERY HIGH ECV).',
    guidelineIds: [
      { id: 'scmr-eacvi-2017-mapping-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'asnc-scmr-2019-amyloidosis-imaging', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0230',
    batchId: 'phase-7a-batch-05',
    title: 'Intravascular imaging-guided calcium modification prior to DES implantation',
    category: 'Interventional cardiology',
    subcategory: 'Complex calcified PCI — calcium scoring and plaque modification',
    learningObjective: 'Identify high-risk circumferential thick coronary calcification on OCT/IVUS (>180–270° arc, thickness >0.5 mm, length >5 mm) requiring upfront calcium modification (IVL, atherectomy) before stent deployment.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '75-year-old man with severe calcified proximal LAD stenosis undergoing PCI for refractory CCS class III angina.',
    medicalHistory: 'Stage 4 CKD, hypertension, type 2 diabetes mellitus.',
    clinicalExamination: 'BP 138/80 mmHg, HR 68 bpm; coronary angiography shows heavy tram-track calcification in proximal LAD.',
    clinicalVignette:
      'During PCI of a severely calcified proximal LAD lesion (reference vessel diameter 3.5 mm), pre-stent optical coherence tomography (OCT) demonstrates a 310° circumferential arc of dense intimal calcium measuring 0.9 mm in maximum thickness over an 11 mm longitudinal segment (calcium score 4/4). Predilation with a 3.0 mm non-compliant balloon at 18 atm leaves a pronounced "dog-bone" waist without expansion. What is the most appropriate next step in the catheterisation laboratory?',
    investigations: [
      { label: 'Pre-PCI OCT', value: '310° calcium arc, 0.9 mm thickness, 11 mm length (OCT calcium score 4/4)', abnormal: true },
      { label: 'Balloon predilation', value: 'Persistent dog-bone waist on 3.0 mm non-compliant balloon at 18 atm', abnormal: true },
    ],
    options: [
      'Deploy a 3.5 mm drug-eluting stent immediately and rely on high-pressure post-dilation afterwards',
      'Abort PCI permanently and treat medically because calcified coronary plaques cannot be modified',
      'Inflate an oversized 4.5 mm semi-compliant balloon to 28 atm to crack the calcium',
      'Switch to a bare-metal stent because bare-metal struts expand better through concentric calcium',
      'Perform dedicated calcium modification (intravascular lithotripsy [IVL] or rotational/orbital atherectomy) to fracture the concentric calcium ring and confirm full non-compliant balloon expansion BEFORE deploying the drug-eluting stent',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Deploying a drug-eluting stent inside an unfractured, concentric thick calcium ring (OCT "Rule of 5s": arc >180°, thickness >0.5 mm, length >5 mm -> score 4/4 predicts stent underexpansion) is a cardinal interventional error! Once a stent is deployed over an undilatable calcium ring, stent underexpansion (MSA <5.5 mm2 or <80% reference area) is extremely difficult to rescue and powerfully drives acute stent thrombosis and in-stent restenosis. Dedicated calcium modification — intravascular lithotripsy (IVL, ideal for deep/thick circumferential rings without heavy wire-bias risk) or rotational/orbital atherectomy — MUST be performed BEFORE stent deployment, followed by confirmation of 1:1 full non-compliant balloon expansion without waisting.',
    incorrectOptionExplanations: {
      '0': 'Never deploy a stent into a lesion where a non-compliant balloon cannot fully expand — "never stent an unprepped calcified lesion."',
      '1': 'Modern calcium modification tools (IVL, rotational/orbital atherectomy, cutting/scoring balloons) achieve high technical success in severe concentric calcium.',
      '2': 'Extreme oversizing (4.5 mm in a 3.5 mm vessel) at 28 atm causes catastrophic Ellis Grade III coronary perforation.',
      '3': 'Bare-metal stents have much higher restenosis and provide no advantage against circumferential calcific recoil.',
    },
    pathophysiology:
      'Circumferential thick intimal/medial calcium acts as a rigid inextensible ring; acoustic shockwaves (IVL) or high-speed diamond-burr debulking (atherectomy) create radial fractures that restore vessel compliance for symmetrical stent expansion.',
    clinicalReasoning:
      'Remember the OCT "Rule of 5s" calcium score predicting stent underexpansion: Arc >180° (2 pts) + Thickness >0.5 mm (1 pt) + Length >5 mm (1 pt) = 4/4 -> MANDATORY upfront calcium modification (IVL or atherectomy) prior to DES implantation!',
    clinicalManagementImplications:
      'Deliver coronary IVL (or rotational atherectomy if balloon-uncrossable), confirm calcium fracture on OCT and full 1:1 NC balloon expansion, then deploy and optimise the DES.',
    examinationPearl:
      'NEVER deploy a stent into an undilatable calcified waist! OCT calcium >180° arc, >0.5 mm thick, >5 mm long -> upfront IVL or atherectomy BEFORE DES deployment.',
    commonExaminationTrap:
      'Stenting first and hoping post-dilation will break the circumferential calcium ring.',
    guidelineIds: [
      { id: 'eapci-2018-intracoronary-imaging-p1', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-renovate-complex-pci', 'trial-ultimate'],
    relatedModuleLinks: ['angiography', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0231',
    batchId: 'phase-7a-batch-05',
    title: 'Acute stent thrombosis mechanical causes and mandatory intravascular imaging rescue',
    category: 'Interventional cardiology',
    subcategory: 'PCI complications — acute and subacute stent thrombosis',
    learningObjective: 'Recognise mechanical procedural factors (stent underexpansion, edge dissection, malapposition) as the leading cause of acute stent thrombosis and mandate IVUS/OCT during emergency repeat PCI.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '63-year-old man developing recurrent crushing chest pain and anterior ST elevation 6 hours after proximal LAD drug-eluting stent implantation.',
    medicalHistory: 'Admitted earlier today for NSTEMI, received aspirin, ticagrelor 180 mg, and UFH during PCI; no interruption of DAPT.',
    clinicalExamination: 'BP 104/66 mmHg, HR 106 bpm, diaphoretic, anterior ST-segment elevation 4 mm in V1–V4.',
    clinicalVignette:
      'Six hours after proximal LAD drug-eluting stent implantation for NSTEMI (with verified compliance to aspirin and ticagrelor loading), a 63-year-old man develops sudden crushing chest pain with 4 mm ST-segment elevation in V1–V4. Emergency repeat coronary angiography confirms total thrombotic occlusion (TIMI 0 flow) inside the freshly implanted proximal LAD stent (acute stent thrombosis). After restoring TIMI 3 flow with thrombus aspiration/balloon dilation, what is the most essential step during this rescue procedure?',
    investigations: [
      { label: 'Emergency angiography', value: 'TIMI 0 thrombotic occlusion within proximal LAD DES implanted 6 hours earlier', abnormal: true },
      { label: 'DAPT compliance', value: 'Verified aspirin 300 mg + ticagrelor 180 mg administered prior to index PCI', abnormal: false },
    ],
    options: [
      'Perform intravascular imaging (IVUS or OCT) to identify and definitively correct the underlying mechanical cause (such as stent underexpansion, proximal/distal edge dissection, or malapposition) rather than performing plain balloon angioplasty alone',
      'Finish the procedure immediately after thrombus aspiration because acute stent thrombosis is purely a haematological event',
      'Implant a second overlapping bare-metal stent blindly inside the first stent without imaging',
      'De-escalate ticagrelor to clopidogrel to lower platelet activation',
      'Administer intravenous fibrinolysis through the guiding catheter instead of mechanical correction',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Acute (<24 hours) and subacute (1–30 days) stent thrombosis is predominantly driven by MECHANICAL PROCEDURAL FACTORS — most commonly severe stent underexpansion, flow-limiting edge dissection, major malapposition, or geographical miss — alongside inadequate antiplatelet inhibition (e.g., premature DAPT cessation or vomiting/delayed absorption). Simply aspirating thrombus without diagnosing and fixing the mechanical trigger leads to catastrophic recurrent re-occlusion. Both ESC ACS/CCS Guidelines and EAPCI Intracoronary Imaging Consensus give a strong Class IIa/I recommendation to perform IVUS or OCT in EVERY case of stent failure (stent thrombosis or restenosis) to pinpoint the exact mechanism (e.g., high-pressure NC post-dilation for underexpansion; short edge DES for flow-limiting edge dissection) while ensuring potent parenteral/oral antithrombotic cover.',
    incorrectOptionExplanations: {
      '1': 'Leaving an unrecognised severe stent underexpansion or occlusive edge dissection uncorrected virtually guarantees recurrent fatal stent thrombosis.',
      '2': 'Adding a second layer of metal inside an underexpanded stent worsens luminal narrowing and increases thrombogenicity.',
      '3': 'Clopidogrel is weaker and more variable than ticagrelor/prasugrel and would increase recurrent thrombosis risk.',
      '4': 'Intracoronary fibrinolysis does not fix mechanical underexpansion or edge dissection and markedly raises bleeding risk.',
    },
    pathophysiology:
      'Stent underexpansion and protruding edge dissection flaps disturb laminar coronary shear stress and expose thrombogenic subendothelial tissue factor/collagen, rapidly propagating fibrin-platelet thrombus.',
    clinicalReasoning:
      'Stent failure (stent thrombosis OR in-stent restenosis) = ALWAYS image with IVUS or OCT! Identify whether the culprit is underexpansion, edge dissection, malapposition, neoatherosclerosis, or stent fracture, and tailor correction specifically.',
    clinicalManagementImplications:
      'Restore flow, image with IVUS/OCT, correct the exact mechanical defect (aggressive NC dilation for underexpansion; stent sealing for edge dissection), and verify potent antiplatelet inhibition (consider IV cangrelor or GP IIb/IIIa bailout for heavy thrombus burden).',
    examinationPearl:
      'Acute (<24 h) stent thrombosis is most often MECHANICAL (underexpansion or edge dissection) -> ALWAYS perform IVUS or OCT during emergency rescue PCI to find and fix the root cause.',
    commonExaminationTrap:
      'Treating acute stent thrombosis with balloon angioplasty alone without IVUS/OCT to diagnose stent underexpansion or edge dissection.',
    guidelineIds: [
      { id: 'eapci-2019-intracoronary-imaging-p2', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'esc-2023-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['angiography', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0232',
    batchId: 'phase-7a-batch-05',
    title: 'Complex distal left main true bifurcation PCI strategy (DK-crush vs provisional)',
    category: 'Interventional cardiology',
    subcategory: 'Coronary bifurcation PCI — European Bifurcation Club 18th consensus',
    learningObjective: 'Distinguish simple bifurcations (stepwise provisional single-stent default) from complex true distal left main bifurcations with long heavily diseased side branches (>10 mm) where upfront DK-crush is favoured.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '79-year-old man with prohibitive surgical risk (severe frailty and porcelain aorta) undergoing unprotected distal left main bifurcation PCI.',
    medicalHistory: 'Medina 1,1,1 true distal left main bifurcation stenosis involving a large dominant 3.2 mm LCx with 18 mm of severe (>80%) calcified ostial-to-proximal LCx disease.',
    clinicalExamination: 'BP 126/74 mmHg, HR 68 bpm, Heart Team approved complex left main PCI.',
    clinicalVignette:
      'A 79-year-old man with prohibitive surgical risk (porcelain aorta) undergoes Heart Team-approved PCI of a complex true Medina 1,1,1 distal left main stem bifurcation. The left circumflex (LCx) is a large dominant 3.2 mm vessel supplying the entire lateral and inferior myocardium, with 85% calcified stenosis extending 18 mm from the LCx ostium and a steep 75° bifurcation angle. Under the 18th European Bifurcation Club (EBC) Consensus and DKCRUSH-V trial evidence, which stenting strategy and optimisation steps are most appropriate?',
    investigations: [
      { label: 'Bifurcation anatomy', value: 'Medina 1,1,1 distal LM; dominant 3.2 mm LCx with 85% stenosis extending 18 mm; angle 75°', abnormal: true },
      { label: 'Intravascular imaging', value: 'IVUS available for sizing and final MSA optimisation', abnormal: false },
    ],
    options: [
      'Simple provisional single-stent crossover without wiring the dominant LCx',
      'Upfront planned two-stent strategy — specifically double-kissing (DK) crush technique — incorporating mandatory proximal optimisation technique (POT), two final kissing balloon inflations, and IVUS/OCT guidance',
      'Simultaneous kissing stents (SKS) creating a permanent double-barrel metallic carina in the left main',
      'Plain old balloon angioplasty (POBA) of the left main without stenting',
      'Culotte stenting without kissing balloon inflation or POT because POT distorts left main struts',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'While stepwise provisional single-stent implantation remains the default Class I strategy for the vast majority of coronary bifurcations (including simple left main lesions with short <10 mm or modest side-branch disease — EBC MAIN), complex TRUE distal left main bifurcations (Medina 1,1,1 or 0,1,1) with a LARGE side branch (>=2.75 mm) harbouring LONG (>=10 mm) severe (>70%) calcified disease — especially at a wide bifurcation angle (>=70°) — favour an UPFRONT TWO-STENT STRATEGY. In DKCRUSH-V (5-year follow-up) and the 18th EBC Consensus, the double-kissing (DK) crush technique achieved significantly lower target lesion failure and stent thrombosis than provisional stenting in complex distal left main bifurcations. Mandatory universal bifurcation optimisation steps include Proximal Optimisation Technique (POT) to respect Murray’s fractal law, Final Kissing Balloon Inflation (FKBI) in all 2-stent procedures, and mandatory IVUS/OCT guidance (Class I in 2024 ESC CCS for left main/complex bifurcation PCI).',
    incorrectOptionExplanations: {
      '0': 'Failing to wire and protect a large dominant LCx with 18 mm of severe ostial disease risks catastrophic side-branch occlusion and fatal cardiogenic shock.',
      '2': 'Simultaneous kissing stents (SKS) leaves a long unendothelialised metallic neocarina associated with high stent thrombosis and difficult future re-access.',
      '3': 'POBA of the left main causes acute elastic recoil and abrupt fatal closure.',
      '4': 'POT and final kissing balloon inflation are MANDATORY in two-stent bifurcation techniques (and Culotte performs poorly at wide 75° angles with large diameter mismatch).',
    },
    pathophysiology:
      'In complex wide-angle bifurcations with long severe side-branch plaque, single-stent crossover shifts the carina and plaque into the side-branch ostium; DK-crush achieves complete ostial scaffolding while the first kissing inflation facilitates reliable recrossing and complete strut apposition.',
    clinicalReasoning:
      'EBC bifurcation decision rule: Simple bifurcation or SB lesion <10 mm -> Stepwise provisional (1 stent default); Complex true distal LM bifurcation with large SB + lesion length >=10 mm + severe disease -> Upfront 2-stent DK-crush + mandatory POT + FKBI + IVUS/OCT.',
    clinicalManagementImplications:
      'Use IVUS-guided lesion preparation, perform DK-crush with mandatory first and final kissing balloon inflations and final POT, and verify left main MSA (>8 mm2 in distal LM, >5–6 mm2 in ostial LAD/LCx).',
    examinationPearl:
      'Simple bifurcation = Provisional 1-stent default; Complex true distal LM (Medina 1,1,1 + large SB with >=10 mm severe disease) = Upfront DK-crush + POT + FKBI + mandatory IVUS/OCT.',
    commonExaminationTrap:
      'Skipping IVUS or final kissing balloon inflation in a two-stent left main bifurcation, or failing to protect a dominant diseased LCx.',
    guidelineIds: [
      { id: 'ebc-2024-bifurcation-18th', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-october', 'trial-renovate-complex-pci'],
    relatedModuleLinks: ['angiography', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0233',
    batchId: 'phase-7a-batch-05',
    title: 'Structured evaluation and rechallenge of statin-associated muscle symptoms (SAMS)',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Statin intolerance management — structured rechallenge workflow',
    learningObjective: 'Evaluate statin-associated muscle symptoms by checking CK and thyroid function, excluding rhabdomyolysis, and performing a structured washout and rechallenge with an alternative statin before diagnosing complete statin intolerance.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '61-year-old woman with prior NSTEMI reporting bilateral thigh aching 3 weeks after starting atorvastatin 80 mg daily.',
    medicalHistory: 'NSTEMI 1 month ago (DES to RCA), hypertension; baseline LDL-C 4.1 mmol/L.',
    clinicalExamination: 'Normal muscle strength (5/5), no muscle tenderness, normal urine colour.',
    clinicalVignette:
      'Three weeks after starting atorvastatin 80 mg daily following an NSTEMI, a 61-year-old woman reports mild symmetrical bilateral thigh aching without weakness. Laboratory tests show serum creatine kinase (CK) 240 U/L (upper limit of normal 170 U/L, i.e., 1.4x ULN), normal renal function, normal liver enzymes, and normal TSH. What is the most appropriate next management step?',
    investigations: [
      { label: 'Serum CK', value: '240 U/L (1.4x ULN; well below 4x ULN threshold)', abnormal: true },
      { label: 'TSH & Renal panel', value: 'Normal TSH, eGFR 84 mL/min/1.73 m2', abnormal: false },
    ],
    options: [
      'Permanently document complete statin allergy and switch immediately to dietary fibre monotherapy',
      'Continue atorvastatin 80 mg indefinitely and ignore her symptoms because CK is under 10x ULN',
      'Briefly interrupt atorvastatin for 2–4 weeks to verify symptom resolution (dechallenge), then rechallenge with a lower dose or an alternative statin (e.g., rosuvastatin 10–20 mg or alternate-day rosuvastatin) combined with ezetimibe to reach LDL-C goals',
      'Prescribe high-dose oral corticosteroids for suspected statin-induced necrotising autoimmune myopathy',
      'Switch from atorvastatin to gemfibrozil monotherapy to achieve very-high-risk LDL-C targets',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'True complete statin intolerance is uncommon (<5%), and blind N-of-1 trials (SAMSON, StatinWISE) showed that >70–90% of mild statin-associated muscle symptoms (SAMS) reflect the nocebo effect or are tolerated on a different statin/regimen. When symptoms are intolerable with CK <4x ULN (and secondary causes like hypothyroidism, vitamin D deficiency, and CYP3A4 drug interactions are ruled out), guidelines recommend a short 2–4 week washout (dechallenge) to verify symptom resolution, followed by structured RECHALLENGE with at least two different statins (e.g., switching lipophilic atorvastatin to lower-dose or alternate-day hydrophilic rosuvastatin/pravastatin/fluvastatin) PLUS early add-on ezetimibe (and bempedoic acid/PCSK9i if needed) so the patient never loses vital post-ACS LDL-C protection.',
    incorrectOptionExplanations: {
      '0': 'Declaring complete statin intolerance after a single high-dose statin without structured rechallenge deprives a post-NSTEMI patient of proven mortality-reducing therapy.',
      '1': 'Ignoring symptomatic myalgias causes patients to secretly abandon all lipid-lowering therapy; shared decision-making with dechallenge/rechallenge preserves long-term adherence.',
      '3': 'Statin-induced anti-HMGCR necrotising myopathy presents with severe proximal weakness, CK >10–50x ULN, and persistent symptoms despite statin cessation — completely absent here.',
      '4': 'Gemfibrozil lowers triglycerides minimally lowers LDL-C, does not meet secondary prevention LDL-C targets, and increases myopathy risk.',
    },
    pathophysiology:
      'Lipophilic statins (atorvastatin, simvastatin) at maximal dose have higher skeletal muscle membrane penetration and CYP3A4 interaction liability than hydrophilic or alternate-day long-half-life statins (rosuvastatin, pravastatin).',
    clinicalReasoning:
      'Use the CK threshold ladder: (1) CK >10x ULN or rhabdomyolysis -> STOP immediately and hydrate; (2) CK 4–10x ULN with symptoms -> STOP and monitor normalisation before cautious rechallenge; (3) CK <4x ULN with intolerable symptoms -> brief 2–4 week dechallenge, rule out hypothyroidism/drug interactions, then rechallenge with alternative statin/lower dose + ezetimibe.',
    clinicalManagementImplications:
      'Pause atorvastatin for 2 weeks, verify symptom resolution, start rosuvastatin 10–20 mg daily (or 5–10 mg 3x/week) plus ezetimibe 10 mg daily, and recheck LDL-C in 4–6 weeks.',
    examinationPearl:
      'Before diagnosing statin intolerance, rule out hypothyroidism/drug interactions, check CK, perform a 2–4 week washout, and rechallenge with >=2 different statins (including lower/alternate-day rosuvastatin) plus ezetimibe.',
    commonExaminationTrap:
      'Permanently banning all statins after a first episode of mild myalgia with CK 1.4x ULN.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2018-cholesterol', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    trialIds: ['trial-clear-outcomes'],
    relatedModuleLinks: ['guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0234',
    batchId: 'phase-7a-batch-05',
    title: 'Extreme cardiovascular risk LDL-C intensification (<1.0 mmol/L) and PCSK9 therapies',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Extreme-risk ASCVD lipid lowering — PCSK9 mAbs and siRNA',
    learningObjective: 'Identify extreme cardiovascular risk criteria (recurrent vascular events within 2 years on maximally tolerated statin) and apply ESC/EAS 2025 <1.0 mmol/L (<40 mg/dL) LDL-C target using PCSK9-directed therapy.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '59-year-old man who sustained a second acute myocardial infarction 14 months after his first STEMI despite full adherence to rosuvastatin 40 mg plus ezetimibe 10 mg daily.',
    medicalHistory: 'Prior anterior STEMI 14 months ago, now recurrent NSTEMI requiring LCx PCI; confirmed daily adherence.',
    clinicalExamination: 'BP 124/74 mmHg, HR 64 bpm; fasting LDL-C today is 1.9 mmol/L (73 mg/dL).',
    clinicalVignette:
      'A 59-year-old man sustains a recurrent myocardial infarction 14 months after an index anterior STEMI despite documented adherence to rosuvastatin 40 mg daily and ezetimibe 10 mg daily. His current fasting LDL-C is 1.9 mmol/L (73 mg/dL). Under the 2025 ESC/EAS Dyslipidaemia Update and landmark PCSK9 outcome trials (FOURIER, ODYSSEY Outcomes), what is his recommended LDL-C treatment goal and next therapeutic step?',
    investigations: [
      { label: 'Fasting Lipid Panel', value: 'LDL-C 1.9 mmol/L (73 mg/dL) on rosuvastatin 40 mg + ezetimibe 10 mg', abnormal: true },
      { label: 'Clinical trajectory', value: 'Second acute vascular event within 2 years on maximally tolerated statin + ezetimibe', abnormal: true },
    ],
    options: [
      'No further lipid therapy is required because LDL-C is already below 2.0 mmol/L',
      'Discontinue ezetimibe and double rosuvastatin to 80 mg daily',
      'Add fenofibrate 160 mg daily to drive LDL-C below 1.4 mmol/L',
      'Classify as EXTREME cardiovascular risk (recurrent vascular event within 2 years on maximally tolerated statin), add a PCSK9 monoclonal antibody (evolocumab or alirocumab, Class I, Level A — reducing LDL-C by ~50–60%), and target an LDL-C goal <1.0 mmol/L (<40 mg/dL)',
      'Withhold PCSK9 inhibitors because achieving LDL-C <1.0 mmol/L causes neurocognitive impairment and haemorrhagic stroke',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Under the ESC/EAS Dyslipidaemia Guidelines (2019 & 2025 Update), patients with established ASCVD who experience a SECOND vascular event within 2 years while taking maximally tolerated statin therapy (or polyvascular ASCVD with extreme burden) may be classified at EXTREME cardiovascular risk, with an intensified LDL-C goal of <1.0 mmol/L (<40 mg/dL) (Class IIb, compared with <1.4 mmol/L / <55 mg/dL for standard very-high-risk ASCVD). Even against the standard very-high-risk target (<1.4 mmol/L), his current LDL-C of 1.9 mmol/L on maximally tolerated statin + ezetimibe is a Class I (Level A) indication for adding a PCSK9 monoclonal antibody (evolocumab — FOURIER; alirocumab — ODYSSEY Outcomes), which reduces LDL-C by an additional 50–60% and lowers MACE by ~15% without neurocognitive harm (EBBINGHAUS substudy).',
    incorrectOptionExplanations: {
      '0': 'An LDL-C of 1.9 mmol/L fails even the standard very-high-risk ASCVD goal (<1.4 mmol/L), let alone the extreme-risk goal (<1.0 mmol/L).',
      '1': 'Rosuvastatin 80 mg is NOT an approved dose due to severe myopathy/proteinuria toxicity; 40 mg is maximum.',
      '2': 'Fibrates primarily lower triglycerides and fail to achieve large LDL-C reductions or MACE reduction on top of statins.',
      '4': 'FOURIER-OLE and EBBINGHAUS demonstrated sustained safety down to ultra-low LDL-C (<0.5 mmol/L) with zero neurocognitive or haemorrhagic stroke excess.',
    },
    pathophysiology:
      'PCSK9 normally binds hepatic LDL receptors and targets them for lysosomal degradation; inhibiting circulating PCSK9 recycles LDL receptors back to the hepatocyte surface, dramatically accelerating plasma LDL particle clearance.',
    clinicalReasoning:
      'Memorise the ESC/EAS LDL-C targets: High risk <1.8 mmol/L (<70 mg/dL); Very-high risk (ASCVD) <1.4 mmol/L (<55 mg/dL) + >=50% reduction; Extreme risk (recurrent event within 2 years on max statin) <1.0 mmol/L (<40 mg/dL).',
    clinicalManagementImplications:
      'Initiate evolocumab 140 mg SC every 2 weeks or alirocumab 75–150 mg SC every 2 weeks (or inclisiran where appropriate) on top of rosuvastatin 40 mg + ezetimibe 10 mg, and recheck fasting LDL-C at 4–6 weeks.',
    examinationPearl:
      'Recurrent ASCVD event within 2 years on maximally tolerated statin = EXTREME risk (LDL-C goal <1.0 mmol/L / <40 mg/dL); add PCSK9 mAb (evolocumab/alirocumab — FOURIER/ODYSSEY Outcomes, Class I).',
    commonExaminationTrap:
      'Fearing ultra-low LDL-C (<1.0 mmol/L) causes dementia or trying to push rosuvastatin above its maximum 40 mg dose.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-2022-nonstatin-ecdp', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-fourier', 'trial-odyssey-outcomes'],
    relatedModuleLinks: ['trials', 'guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0235',
    batchId: 'phase-7a-batch-05',
    title: 'Masked hypertension diagnosis via 24-hour ABPM and cardiovascular risk management',
    category: 'Hypertension',
    subcategory: 'Out-of-office blood pressure phenotypes — masked vs white-coat hypertension',
    learningObjective: 'Diagnose masked hypertension using 24-hour ABPM diagnostic thresholds when office BP is normal despite hypertension-mediated organ damage (LVH/albuminuria), and initiate antihypertensive therapy.',
    difficulty: 'Advanced',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '53-year-old man with type 2 diabetes mellitus, normal office BP readings, and unexplained electrocardiographic LVH and microalbuminuria.',
    medicalHistory: 'Type 2 diabetes mellitus, active smoker, high-stress night-shift occupation; taking no antihypertensive therapy.',
    clinicalExamination: 'Repeated careful office BP measurements average 128/80 mmHg.',
    clinicalVignette:
      'A 53-year-old man with type 2 diabetes has normal repeated office blood pressure readings averaging 128/80 mmHg, yet his ECG shows voltage criteria for left ventricular hypertrophy and his urine albumin-to-creatinine ratio is 68 mg/g. A 24-hour ambulatory blood pressure monitor (ABPM) reveals a daytime mean of 144/90 mmHg, nighttime mean of 136/84 mmHg (non-dipping), and overall 24-hour mean of 141/88 mmHg. What is the diagnosis and prognostic significance?',
    investigations: [
      { label: 'Office BP (repeated)', value: '128/80 mmHg (non-hypertensive in clinic)', abnormal: false },
      { label: '24-hour ABPM', value: '24-hour mean 141/88 mmHg (daytime 144/90, nighttime 136/84 — non-dipping)', abnormal: true },
    ],
    options: [
      'White-coat hypertension; no pharmacological treatment is required',
      'Normal blood pressure variability due to night-shift work; ignore ABPM values',
      'Pseudohypertension due to calcified brachial arteries; avoid antihypertensive drugs',
      'Isolated systolic hypertension of the young; treat with beta-blocker monotherapy',
      'Masked hypertension (normal office BP <140/90 [or <130/80] with elevated out-of-office 24-hour ABPM >=130/80 mmHg), which carries a cardiovascular event risk comparable to sustained hypertension and warrants lifestyle plus antihypertensive therapy',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'MASKED HYPERTENSION is defined by non-elevated office blood pressure (<140/90 mmHg in ESC 2024; <130/80 mmHg in AHA/ACC 2025) paired with ELEVATED out-of-office blood pressure (ESC 2024 ABPM thresholds: 24-hour >=130/80 mmHg, daytime >=135/85 mmHg, or nighttime >=120/70 mmHg; HBPM >=135/85 mmHg). Clues to suspect masked hypertension include hypertension-mediated organ damage (LVH, albuminuria, retinopathy) despite normal office readings, diabetes, CKD, OSA, or smoking. Crucially, masked hypertension carries nearly the SAME cardiovascular morbidity and mortality as sustained hypertension (far higher than white-coat hypertension) and requires lifestyle optimisation plus pharmacological antihypertensive treatment (e.g., ACEi/ARB given diabetes + albuminuria).',
    incorrectOptionExplanations: {
      '0': 'White-coat hypertension is the exact opposite: ELEVATED office BP with NORMAL out-of-office ABPM/HBPM.',
      '1': 'Elevated 24-hour and nocturnal ABPM with LVH and albuminuria represents true pathological hypertension, not benign variability.',
      '2': 'Pseudohypertension causes falsely ELEVATED cuff office readings (Osler sign) relative to intra-arterial pressure.',
      '3': 'Both systolic and diastolic ambulatory pressures are elevated (141/88 mmHg) in a 53-year-old diabetic man.',
    },
    pathophysiology:
      'Sympathetic activation during daily work, smoking, obstructive sleep apnoea, or impaired nocturnal natriuresis (non-dipping) elevates ambulatory BP outside the calm clinic setting, driving silent LV hypertrophy and glomerular injury.',
    clinicalReasoning:
      'Always order 24-hour ABPM when you detect unexplained LVH or albuminuria despite a "normal" office BP! Remember ESC 2024 ABPM cut-offs: 24-h >=130/80, Daytime >=135/85, Nighttime >=120/70 mmHg.',
    clinicalManagementImplications:
      'Initiate combination or RAS-blocker-based antihypertensive therapy (ACEi/ARB first-line for diabetes + albuminuria), screen for OSA, encourage smoking cessation, and monitor response with home BP / repeat ABPM.',
    examinationPearl:
      'Normal office BP + LVH/albuminuria + elevated 24-hour ABPM (>=130/80 mmHg) = Masked Hypertension (carries CV risk equal to sustained hypertension -> treat pharmacologically!).',
    commonExaminationTrap:
      'Confusing masked hypertension with white-coat hypertension or withholding treatment because clinic BP is 128/80 mmHg.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0236',
    batchId: 'phase-7a-batch-05',
    title: 'Evidence-based eligibility criteria for catheter-based renal denervation (RDN)',
    category: 'Hypertension',
    subcategory: 'Device-based hypertension therapy — renal denervation guidelines',
    learningObjective: 'Apply 2024 ESC Hypertension Guidelines on catheter-based renal denervation (Class IIb in true resistant/uncontrolled hypertension after excluding secondary causes and non-adherence; Class III as first-line or in eGFR <40).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '58-year-old man with verified true resistant hypertension (office BP 162/96 mmHg, 24-h ABPM 154/92 mmHg) despite four antihypertensives including spironolactone, asking about catheter-based renal denervation.',
    medicalHistory: 'Adherence verified by biochemical urine drug testing; primary aldosteronism, phaeochromocytoma, OSA, and renal artery stenosis excluded; eGFR 68 mL/min/1.73 m2; normal dual single renal arteries on CTA.',
    clinicalExamination: 'BP 162/96 mmHg, HR 72 bpm, normal examination.',
    clinicalVignette:
      'A 58-year-old man has confirmed true resistant hypertension (24-hour ABPM 154/92 mmHg) despite witnessed adherence to maximally tolerated valsartan, amlodipine, indapamide, and spironolactone (and intolerance to higher beta-blocker/alpha-blocker doses). Secondary hypertension causes (primary aldosteronism, renal artery stenosis, phaeochromocytoma) have been thoroughly excluded, his eGFR is 68 mL/min/1.73 m2, and renal CT angiography shows favourable bilateral renal artery anatomy. According to the 2024 ESC Hypertension Guidelines, what is the current recommendation regarding catheter-based renal denervation (RDN)?',
    investigations: [
      { label: '24-hour ABPM', value: '154/92 mmHg despite verified 4-drug adherence including spironolactone', abnormal: true },
      { label: 'Renal function & CTA', value: 'eGFR 68 mL/min/1.73 m2; normal bilateral main renal arteries (no stenosis/FMD)', abnormal: false },
    ],
    options: [
      'Renal denervation may be considered (Class IIb, Level B) at a medium-to-high-volume experienced centre after shared multidisciplinary assessment, because true resistant hypertension is confirmed, secondary causes are excluded, and eGFR is >=40 mL/min/1.73 m2',
      'Renal denervation is a Class I first-line replacement for all antihypertensive drugs in newly diagnosed stage 1 hypertension',
      'Renal denervation is Class III contraindicated whenever eGFR exceeds 40 mL/min/1.73 m2',
      'Renal denervation reliably cures hypertension completely, allowing immediate discontinuation of all four oral antihypertensive medications on the day of the procedure',
      'Renal denervation is indicated specifically to treat atherosclerotic renal artery stenosis >70%',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Based on modern sham-controlled randomised trials (SPYRAL HTN-OFF/ON MED, RADIANCE-HTN SOLO/TRIO/II), the 2024 ESC Hypertension Guidelines grant catheter-based renal denervation (RDN) a Class IIb (Level B) recommendation to reduce blood pressure in patients with true RESISTANT hypertension uncontrolled on >=3 drugs (or uncontrolled HTN on <3 drugs with elevated CV risk who express preference after shared decision-making), strictly ONLY at medium-to-high-volume specialised centres after multidisciplinary evaluation and exclusion of secondary hypertension and pseudo-resistance. Crucially, the 2024 ESC Guidelines issue Class III (NOT recommended) ratings against RDN as first-line treatment, in patients with secondary hypertension, and in patients with impaired renal function (eGFR <40 mL/min/1.73 m2). RDN produces a modest average 24-hour SBP reduction (~4–6 mmHg) and is an ADJUNCT rather than a cure.',
    incorrectOptionExplanations: {
      '1': 'RDN is explicitly Class III (NOT recommended) as first-line monotherapy for newly diagnosed hypertension.',
      '2': 'RDN is Class III contraindicated when eGFR is <40 mL/min/1.73 m2 (not >=40); his eGFR of 68 is fully eligible.',
      '3': 'RDN lowers average ambulatory SBP by ~4–6 mmHg (roughly equivalent to one drug) and almost never permits abrupt withdrawal of all antihypertensives.',
      '4': 'Renal artery stenosis / fibromuscular dysplasia is a contraindication to RDN.',
    },
    pathophysiology:
      'Catheter-based radiofrequency or ultrasound ablation of perivascular renal sympathetic afferent and efferent nerves reduces renal noradrenaline spillover, renin release, and tubular sodium reabsorption.',
    clinicalReasoning:
      'Check all 4 prerequisites before considering RDN (ESC 2024 Class IIb): (1) Confirmed out-of-office uncontrolled/resistant HTN; (2) Verified adherence & secondary HTN excluded; (3) eGFR >=40 mL/min/1.73 m2 and suitable renal artery anatomy; (4) Multidisciplinary shared decision-making at an experienced centre.',
    clinicalManagementImplications:
      'Refer to a specialised hypertension multidisciplinary team to discuss RDN as an adjunctive option while maintaining existing background antihypertensive therapy.',
    examinationPearl:
      '2024 ESC Hypertension Guidelines: Renal denervation is Class IIb (Level B) in confirmed true resistant HTN at experienced centres when eGFR >=40 and secondary causes are excluded; Class III as first-line or if eGFR <40.',
    commonExaminationTrap:
      'Treating RDN as first-line therapy, offering it with eGFR <40 mL/min/1.73 m2, or promising immediate drug-free cure.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B-R' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0237',
    batchId: 'phase-7a-batch-05',
    title: 'Initial upfront oral dual combination therapy in non-vasoreactive Group 1 PAH (AMBITION)',
    category: 'Pulmonary hypertension',
    subcategory: 'Group 1 pulmonary arterial hypertension — initial pharmacotherapy strategy',
    learningObjective: 'Prescribe initial upfront dual oral combination therapy (ERA + PDE5i per AMBITION) for low/intermediate-risk non-vasoreactive Group 1 PAH without cardiopulmonary comorbidities, reserving monotherapy for patients with significant cardiopulmonary comorbidities.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '42-year-old previously healthy woman newly diagnosed with idiopathic pulmonary arterial hypertension (Group 1 PAH), WHO functional class III, negative acute vasoreactivity test.',
    medicalHistory: 'No coronary disease, diabetes, obesity, LV diastolic dysfunction, or parenchymal lung disease.',
    clinicalExamination: 'BP 112/70 mmHg, HR 86 bpm, loud P2, 6-minute walk distance 365 m, NT-proBNP 880 pg/mL.',
    clinicalVignette:
      'A 42-year-old woman without cardiopulmonary comorbidities is newly diagnosed with idiopathic Group 1 PAH on right heart catheterisation (mPAP 46 mmHg, PAWP 9 mmHg, PVR 8.4 WU, cardiac index 2.4 L/min/m2). Acute nitric oxide vasoreactivity testing is negative. Her baseline multiparametric ESC/ERS risk assessment places her in the INTERMEDIATE risk category (WHO FC III, 6MWD 365 m, NT-proBNP 880 pg/mL, no syncope). Under the 2022 ESC/ERS PH Guidelines and AMBITION trial, what is the Class I initial pharmacological regimen?',
    investigations: [
      { label: 'Right heart catheterisation', value: 'mPAP 46 mmHg, PAWP 9 mmHg, PVR 8.4 WU, CI 2.4 L/min/m2; vasoreactivity NEGATIVE', abnormal: true },
      { label: 'Risk stratification', value: 'Intermediate risk (WHO FC III, 6MWD 365 m, NT-proBNP 880 pg/mL), zero cardiopulmonary comorbidities', abnormal: true },
    ],
    options: [
      'High-dose amlodipine monotherapy',
      'Initial upfront dual oral combination therapy with an endothelin receptor antagonist (ERA, e.g., ambrisentan or macitentan) PLUS a phosphodiesterase-5 inhibitor (PDE5i, e.g., tadalafil or sildenafil) — Class I, Level B',
      'Sildenafil monotherapy for 12 months before considering combination therapy',
      'Continuous intravenous epoprostenol monotherapy without oral agents because intermediate risk mandates upfront IV prostacyclin',
      'Oral riociguat combined simultaneously with sildenafil',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In the landmark AMBITION trial (NEJM 2015), initial upfront dual oral combination therapy with ambrisentan (ERA) + tadalafil (PDE5i) reduced the risk of clinical failure events by 50% (HR 0.50, p<0.001) compared with pooled monotherapy in treatment-naive Group 1 PAH. Under the 2022 ESC/ERS Pulmonary Hypertension Guidelines, initial dual oral combination therapy (ERA + PDE5i, Class I, Level B) is the standard of care for newly diagnosed, non-vasoreactive Group 1 PAH patients at LOW or INTERMEDIATE risk WITHOUT cardiopulmonary comorbidities. (Initial monotherapy is reserved for patients WITH significant cardiopulmonary comorbidities [Class IIa]; upfront triple therapy including IV/SC prostacyclin is reserved for HIGH-risk PAH [Class IIa]).',
    incorrectOptionExplanations: {
      '0': 'High-dose CCBs are strictly contraindicated in vasoreactivity-NEGATIVE PAH (worsen hypotension and RV failure without pulmonary vasodilation).',
      '2': 'Initial monotherapy is inferior to upfront ERA + PDE5i dual therapy in comorbidity-free Group 1 PAH (AMBITION).',
      '3': 'Upfront IV/SC prostacyclin (triple therapy) is indicated for HIGH-risk PAH (e.g., WHO FC IV, syncope, CI <2.0, RAP >14), not uncomplicated intermediate risk.',
      '4': 'Combining a PDE5 inhibitor (sildenafil/tadalafil) with an sGC stimulator (riociguat) is Class III CONTRAINDICATED due to severe systemic hypotension (PATENT PLUS trial).',
    },
    pathophysiology:
      'Simultaneous targeting of the endothelin vasoconstrictive/proliferative pathway (ERA) and the nitric oxide–cGMP vasodilatory pathway (PDE5i) achieves synergistic pulmonary vascular resistance reduction and prevents early RV decompensation.',
    clinicalReasoning:
      '2022 ESC/ERS Group 1 PAH initial algorithm (vasoreactivity-negative): (1) Cardiopulmonary comorbidities present -> Initial monotherapy (PDE5i or ERA); (2) No comorbidities, Low/Intermediate risk -> Initial DUAL oral ERA + PDE5i (AMBITION, Class I); (3) No comorbidities, High risk -> Initial TRIPLE therapy including IV/SC prostacyclin.',
    clinicalManagementImplications:
      'Initiate ambrisentan/macitentan plus tadalafil/sildenafil, counsel strict contraception (ERAs are teratogenic!), and reassess 4-strata risk at 3–6 months (escalating to selexipag/sotatercept/prostacyclin if not reaching low risk).',
    examinationPearl:
      'Non-vasoreactive Group 1 PAH (low/intermediate risk, no comorbidities) = Upfront DUAL oral ERA + PDE5i (AMBITION, Class I). NEVER combine PDE5i + riociguat (Class III hypotension).',
    commonExaminationTrap:
      'Starting CCB despite negative vasoreactivity, or combining riociguat with sildenafil.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-ambition', 'trial-seraphin'],
    relatedModuleLinks: ['trials', 'guidelines', 'haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0238',
    batchId: 'phase-7a-batch-05',
    title: 'Group 3 pulmonary hypertension in lung disease — severe PH threshold and PAH drug harms',
    category: 'Pulmonary hypertension',
    subcategory: 'Group 3 PH associated with lung disease and hypoxia',
    learningObjective: 'Distinguish non-severe from severe Group 3 PH (PVR >5 WU under 2022 ESC/ERS Guidelines) and recognise Class III harms of routine PAH vasodilators (ambrisentan, riociguat) in parenchymal lung disease.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '71-year-old man with idiopathic pulmonary fibrosis (IPF) and mild-to-moderate pre-capillary pulmonary hypertension on right heart catheterisation.',
    medicalHistory: 'IPF on pirfenidone (FVC 58% predicted, DLCO 36% predicted), resting SpO2 87% on room air.',
    clinicalExamination: 'Fine bibasal velcro crackles, digital clubbing, mild ankle oedema.',
    clinicalVignette:
      'A 71-year-old man with idiopathic pulmonary fibrosis (FVC 58%, DLCO 36%, resting PaO2 54 mmHg / SpO2 87%) undergoes right heart catheterisation showing mPAP 29 mmHg, PAWP 10 mmHg, PVR 3.8 Wood units, and cardiac index 2.6 L/min/m2. Under the 2022 ESC/ERS Pulmonary Hypertension Guidelines, how is his pulmonary hypertension classified and which management statement is CORRECT?',
    investigations: [
      { label: 'Pulmonary function & ABG', value: 'IPF with FVC 58%, DLCO 36%, resting PaO2 54 mmHg (SpO2 87%)', abnormal: true },
      { label: 'Right heart catheterisation', value: 'mPAP 29 mmHg, PAWP 10 mmHg, PVR 3.8 WU (<=5 WU), CI 2.6 L/min/m2', abnormal: true },
    ],
    options: [
      'Start upfront oral ambrisentan plus tadalafil immediately because PVR >2 WU indicates Group 1 PAH',
      'Start oral riociguat immediately because sGC stimulators improve survival in idiopathic interstitial pneumonia',
      'Classify as non-severe Group 3 PH (PVR <=5 WU; severe Group 3 PH is defined by PVR >5 WU); optimise underlying IPF therapy and prescribe long-term supplemental oxygen therapy, while AVOIDING ambrisentan (Class III — ARTEMIS-IPF harm) and riociguat (Class III — RISE-IIP increased mortality)',
      'Perform balloon pulmonary angioplasty to relieve fibrotic vascular obstruction',
      'Initiate continuous intravenous epoprostenol to prevent right heart failure',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'The 2022 ESC/ERS PH Guidelines redefined SEVERE Group 3 PH (PH associated with lung diseases/hypoxia) purely by haemodynamic pulmonary vascular resistance: PVR >5 Wood units (previously mPAP >=35 mmHg). With PVR 3.8 WU, this patient has NON-SEVERE Group 3 PH driven by hypoxic pulmonary vasoconstriction and parenchymal capillary loss. Cornerstone therapy is optimising the underlying lung disease, pulmonary rehabilitation, long-term oxygen therapy (LTOT for resting hypoxaemia PaO2 <55–60 mmHg), and early lung transplant referral. Crucially, routine oral PAH vasodilators worsen ventilation-perfusion (V/Q) mismatch and hypoxaemia in parenchymal lung disease — specifically, AMBRISENTAN in IPF (ARTEMIS-IPF: disease progression/hospitalisation) and RIOCIGUAT in idiopathic interstitial pneumonia (RISE-IIP: excess mortality) carry explicit Class III (NOT recommended) warnings! (Only inhaled treprostinil has emerging Class IIb evidence in PH-ILD based on INCREASE).',
    incorrectOptionExplanations: {
      '0': 'Ambrisentan is Class III contraindicated in IPF-associated PH (ARTEMIS-IPF showed clinical worsening and higher hospitalisations).',
      '1': 'Riociguat is Class III contraindicated in idiopathic interstitial pneumonia (RISE-IIP stopped early for increased mortality and serious adverse events).',
      '3': 'Balloon pulmonary angioplasty treats inoperable CTEPH (Group 4), not interstitial lung disease.',
      '4': 'Systemic IV prostacyclins cause severe V/Q mismatch, worsening hypoxaemia, and hypotension in non-severe Group 3 PH.',
    },
    pathophysiology:
      'Systemic pulmonary vasodilators abolish protective hypoxic pulmonary vasoconstriction in fibrotic, poorly ventilated lung zones, increasing intrapulmonary shunting and worsening arterial hypoxaemia.',
    clinicalReasoning:
      'Remember the 2022 ESC/ERS Group 3 PH rules: (1) Severe Group 3 PH cut-off = PVR >5 WU; (2) Core treatment = treat lung disease + LTOT + transplant evaluation; (3) Explicit Class III harms = ambrisentan (IPF) and riociguat (IIP).',
    clinicalManagementImplications:
      'Prescribe long-term supplemental oxygen, optimise antifibrotic therapy, avoid ambrisentan and riociguat, and consider lung transplantation referral if eligible.',
    examinationPearl:
      '2022 ESC/ERS Group 3 PH: Severe PH = PVR >5 WU. Treat underlying lung disease + O2; ambrisentan (IPF) and riociguat (IIP) are Class III CONTRAINDICATED due to proven harm.',
    commonExaminationTrap:
      'Prescribing oral ERA + PDE5i or riociguat for Group 3 PH just because RHC shows pre-capillary PVR >2 WU.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics', 'guidelines'],
  }),
];
