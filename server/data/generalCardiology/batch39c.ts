import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const BATCH_39C_QUESTIONS: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1926',
    batchId: 'phase-7a-batch-39',
    title: 'Continuity equation calculation of aortic valve area and primary source of measurement error',
    category: 'Echocardiography principles',
    subcategory: 'Aortic stenosis quantification',
    learningObjective: 'Calculate aortic valve area accurately via the continuity equation and identify LVOT diameter measurement as the dominant squared error source.',
    difficulty: 'Foundation',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '73-year-old man',
    medicalHistory: 'Progressive exertional dyspnoea and calcific aortic valve disease.',
    clinicalExamination: 'Pulse 70 bpm regular, BP 126/74 mmHg, late-peaking harsh systolic ejection murmur at right upper sternal border.',
    clinicalVignette: 'During transthoracic echocardiography for calcific aortic stenosis, the zoomed parasternal long-axis mid-systolic LVOT diameter measures 2.0 cm, pulsed-wave Doppler LVOT velocity-time integral (VTI_LVOT) is 20 cm, and continuous-wave Doppler aortic valve velocity-time integral (VTI_AV) is 80 cm. What is the calculated aortic valve area (AVA) by the continuity equation, and which single measurement carries the greatest risk of mathematical error if mismeasured?',
    investigations: [
      { label: 'LVOT diameter (mid-systole)', value: '2.0 cm (CSA_LVOT = pi x r^2 = 3.14 cm2)', abnormal: false },
      { label: 'VTI_LVOT (PW Doppler)', value: '20 cm (stroke volume = 62.8 mL)', abnormal: false },
      { label: 'VTI_AV (CW Doppler)', value: '80 cm (DVI = 20 / 80 = 0.25)', abnormal: true }
    ],
    options: [
      'AVA = 0.79 cm2 (severe AS); LVOT diameter carries the largest error risk because it is squared in the cross-sectional area calculation',
      'AVA = 1.26 cm2 (moderate AS); VTI_AV carries the largest error risk because it is squared',
      'AVA = 0.50 cm2 (critical AS); heart rate carries the largest error risk',
      'AVA = 1.57 cm2 (mild AS); VTI_LVOT carries the largest error risk because it is cubed',
      'AVA = 3.14 cm2 (normal valve); LVOT radius is divided by VTI_AV'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'By conservation of mass (continuity equation), flow through the LVOT equals flow across the aortic valve: CSA_LVOT x VTI_LVOT = AVA x VTI_AV. First compute LVOT cross-sectional area: CSA_LVOT = 0.785 x (diameter)^2 = 0.785 x (2.0)^2 = 3.14 cm2 (or pi x 1.0^2 = 3.14 cm2). Then AVA = (3.14 x 20) / 80 = 62.8 / 80 = 0.785 cm2 (~0.79 cm2, severe aortic stenosis <=1.0 cm2). Because LVOT diameter is SQUARED in CSA_LVOT, even a 2 mm (10%) underestimate of LVOT diameter creates a ~20% underestimate of AVA, making LVOT diameter the single largest source of continuity-equation error (hence ASE/EACVI also recommend checking the dimensionless velocity index DVI = VTI_LVOT / VTI_AV <=0.25, which eliminates LVOT diameter entirely).',
    incorrectOptionExplanations: {
      '1': '1.26 cm2 results from an arithmetic error, and VTI_AV is linear (not squared) in the continuity equation.',
      '2': '0.50 cm2 underestimates AVA by omitting the pi factor (calculating 2.0 x 20 / 80 instead of 3.14 x 20 / 80).',
      '3': '1.57 cm2 doubles the true AVA by misapplying radius vs diameter.',
      '4': '3.14 cm2 is the LVOT cross-sectional area, not the stenotic aortic valve area.'
    },
    pathophysiology: 'Because blood is incompressible, stroke volume passing through the circular left ventricular outflow tract must equal stroke volume accelerating through the narrowed stenotic aortic orifice.',
    clinicalReasoning: 'Compute CSA_LVOT = 0.785 x d^2 = 3.14 cm2 -> AVA = (3.14 x 20) / 80 = 0.79 cm2 -> verify with dimensionless index DVI = 20 / 80 = 0.25 (confirms severe AS independent of LVOT diameter).',
    clinicalManagementImplications: 'Always measure LVOT diameter inner-edge to inner-edge in mid-systole on a zoomed parasternal long-axis frame and cross-check continuity AVA against DVI (<=0.25), mean gradient, and peak velocity.',
    examinationPearl: 'Continuity AVA = [0.785 x (LVOTd)^2 x VTI_LVOT] / VTI_AV. Because LVOTd is SQUARED, it is the #1 source of error — always cross-check with Dimensionless Index (DVI = VTI_LVOT / VTI_AV <=0.25 = severe AS).',
    commonExaminationTrap: 'Forgetting to square the LVOT diameter (or using diameter instead of radius in pi*r^2) and overlooking the dimensionless velocity index.',
    guidelineIds: [
      { id: 'ase-eacvi-2017-aortic-stenosis', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'eae-ase-2009-valve-stenosis', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['echo', 'calculators', 'qbank']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1927',
    batchId: 'phase-7a-batch-39',
    title: 'Diastolic dysfunction grading and left atrial pressure estimation under ASE 2025 guidelines',
    category: 'Echocardiography principles',
    subcategory: 'Diastolic function and LV filling pressures',
    learningObjective: 'Grade severe (Grade III restrictive) diastolic dysfunction and elevated left atrial pressure using contemporary ASE 2025 multiparametric Doppler and LA reservoir strain criteria.',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 90,
    patientDemographics: '69-year-old man',
    medicalHistory: 'Ischaemic cardiomyopathy (LVEF 36%) admitted with orthopnoea and pulmonary congestion.',
    clinicalExamination: 'Elevated JVP, S3 gallop, bibasal pulmonary crackles.',
    clinicalVignette: 'A 69-year-old man with ischaemic cardiomyopathy (LVEF 36%) undergoes bedside echocardiography during acute heart failure admission. Mitral inflow pulsed-wave Doppler shows peak E velocity 112 cm/s, peak A velocity 42 cm/s (E/A ratio 2.67), and E-wave deceleration time 122 ms. Tissue Doppler reveals septal e\' 4.0 cm/s and lateral e\' 5.6 cm/s (average E/e\' 23.3). TR peak velocity is 3.3 m/s, LA volume index is 48 mL/m2, and LA reservoir strain is 11%. How are his diastolic function and left atrial pressure graded under ASE 2025 guidelines?',
    investigations: [
      { label: 'Mitral inflow PW Doppler', value: 'E 112 cm/s, A 42 cm/s, E/A 2.67 (>=2.0), deceleration time 122 ms (<150 ms)', abnormal: true },
      { label: 'Tissue Doppler & Average E/e\'', value: 'Septal e\' 4.0 cm/s, lateral e\' 5.6 cm/s, average E/e\' 23.3 (>14)', abnormal: true },
      { label: 'LA & Right heart markers', value: 'TR Vmax 3.3 m/s, LAVI 48 mL/m2, LA reservoir strain 11% (<18%)', abnormal: true }
    ],
    options: [
      'Grade I diastolic dysfunction with normal left atrial pressure',
      'Grade III (restrictive) diastolic dysfunction with markedly elevated left atrial pressure',
      'Normal diastolic function for age because E exceeds A',
      'Indeterminate diastolic function requiring mandatory invasive catheterisation before diuresis',
      'Grade II (pseudonormal) diastolic dysfunction because E/A is between 0.8 and 2.0'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'In patients with reduced LVEF or myocardial disease, mitral inflow E/A >=2.0 (here 2.67) with short deceleration time (<150 ms) indicates Grade III (restrictive) diastolic dysfunction with markedly elevated left atrial pressure — further corroborated here by average E/e\' 23.3 (>14), TR Vmax 3.3 m/s (>2.8 m/s), dilated LAVI 48 mL/m2, and severely depressed LA reservoir strain (11%, well below the <18% elevated-LAP threshold integrated into ASE 2025 Diastolic Function guidelines). Grade III restrictive filling carries high risk of HF hospitalisation and mortality and guides aggressive decongestion.',
    incorrectOptionExplanations: {
      '0': 'Grade I (impaired relaxation with normal LAP) shows E/A <=0.8 with peak E <=50 cm/s and normal E/e\'/TR velocity.',
      '2': 'Supernormal E/A >2.0 can occur in healthy young athletes ONLY with brisk tissue Doppler e\' (septal >=7, lateral >=10 cm/s) and normal LA size/strain — here e\' is severely reduced (4.0/5.6 cm/s) proving severe myocardial stiffness.',
      '3': 'All parameters are concordantly abnormal (E/A 2.67, E/e\' 23.3, TR 3.3 m/s, LA strain 11%), making elevated LAP definitive without needing invasive confirmation.',
      '4': 'Grade II (pseudonormal) has E/A 0.8 to <2.0 with elevated LAP markers; once E/A reaches >=2.0 in myocardial disease, filling is Grade III (restrictive).'
    },
    pathophysiology: 'Severe LV chamber stiffness elevates left atrial pressure so high that opening of the mitral valve produces an explosive early-diastolic pressure gradient (tall E wave) abruptly equilibrated in mid-diastole (short deceleration time <150 ms), leaving minimal late atrial contribution (tiny A wave).',
    clinicalReasoning: 'Reduced LVEF + markedly blunted e\' (4.0/5.6 cm/s) + E/A >=2.0 (2.67) + short DT (122 ms) + E/e\' 23 + TR 3.3 m/s + LA reservoir strain 11% -> Grade III restrictive filling with markedly elevated LAP.',
    clinicalManagementImplications: 'Intensify intravenous loop diuretic decongestion and monitor whether restrictive filling reverses to Grade I/II after unloading (irreversible Grade III carries a much worse prognosis).',
    examinationPearl: 'ASE 2025 Diastolic Grading in myocardial disease: E/A >=2.0 + low e\' = Grade III (restrictive, very high LAP); LA reservoir strain <18% serves as a key modern tie-breaker for elevated LAP alongside E/e\' >14 and TR Vmax >2.8 m/s.',
    commonExaminationTrap: 'Mistaking a tall E/A >2.0 wave for normal diastolic filling without noticing severely reduced tissue Doppler e\' velocities (<7 cm/s).',
    guidelineIds: [
      { id: 'ase-2025-diastolic-function', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'ase-eacvi-2015-chamber-quantification', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['echo', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1928',
    batchId: 'phase-7a-batch-39',
    title: 'Updated 2018 Lake Louise cardiac MRI criteria for acute myocarditis',
    category: 'Advanced cardiac imaging',
    subcategory: 'CMR tissue characterisation and Lake Louise criteria',
    learningObjective: 'Apply the 2018 updated Lake Louise Criteria requiring both T2-based myocardial oedema and T1-based non-ischaemic myocardial injury to diagnose acute myocarditis on CMR.',
    difficulty: 'Advanced',
    questionType: 'Cardiac MRI interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 90,
    patientDemographics: '27-year-old man',
    medicalHistory: 'Viral gastroenteritis 5 days ago followed by acute chest pain and troponin elevation (hs-cTnT 1,240 ng/L). Coronary CT angiography excluded coronary artery disease.',
    clinicalExamination: 'Afebrile, BP 118/74 mmHg, HR 78 bpm, normal physical exam.',
    clinicalVignette: 'A 27-year-old man with acute chest pain, markedly elevated troponin, and unobstructed coronary arteries undergoes 1.5 T multiparametric cardiac MRI on day 3. Native T1 mapping in the lateral wall is prolonged at 1,140 ms (normal <1,030 ms), extracellular volume (ECV) is elevated at 35%, T2 mapping is elevated at 64 ms (normal <53 ms), and late gadolinium enhancement demonstrates patchy subepicardial enhancement of the basal-to-mid inferolateral wall sparing the subendocardium. Under the updated 2018 Lake Louise Criteria, which diagnostic requirement is fulfilled?',
    investigations: [
      { label: 'T2-based criterion (oedema)', value: 'Elevated myocardial T2 mapping 64 ms (normal <53 ms) in inferolateral wall', abnormal: true },
      { label: 'T1-based criterion (non-ischaemic injury)', value: 'Elevated native T1 1,140 ms, ECV 35%, and subepicardial inferolateral LGE (subendocardium spared)', abnormal: true },
      { label: 'Coronary CTA', value: 'Normal unobstructed coronary arteries', abnormal: false }
    ],
    options: [
      'Subendocardial ischaemic infarction because inferolateral LGE always localises to circumflex occlusion',
      'Criteria NOT met because early gadolinium enhancement (EGE) ratio was not calculated',
      'Both main criteria of the 2018 updated Lake Louise Criteria (one T2-based oedema marker AND one T1-based non-ischaemic myocardial injury marker) are fulfilled, providing high diagnostic specificity for acute myocarditis',
      'Chronic healed myocarditis only because T2 mapping is elevated',
      'Cardiac amyloidosis because elevated native T1 and subepicardial LGE are specific for amyloid'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'The updated 2018 Lake Louise Criteria (validated prospectively by Luetkens et al., JACC Cardiovasc Imaging 2019, achieving ~88% sensitivity and ~96% specificity) replaced the older 2009 early-gadolinium-enhancement ratio with quantitative parametric mapping. High-specificity CMR diagnosis of acute myocarditis requires BOTH main criteria: (1) >=1 T2-based marker of myocardial oedema (regional/global elevated T2 mapping OR regional high T2-STIR signal) AND (2) >=1 T1-based marker of non-ischaemic myocardial injury (elevated native T1, elevated ECV, OR non-ischaemic subepicardial/mid-wall LGE). Supportive criteria include pericardial effusion/inflammation and regional/global systolic dysfunction.',
    incorrectOptionExplanations: {
      '0': 'Ischaemic infarction ALWAYS involves the subendocardium first ("wavefront phenomenon") within a coronary territory; isolated subepicardial LGE sparing the subendocardium is classic non-ischaemic myocarditis.',
      '1': 'Early gadolinium enhancement (EGE) was retired from the mandatory criteria in the 2018 Lake Louise update in favour of superior native T1, ECV, and T2 parametric mapping.',
      '3': 'Elevated T2 mapping (64 ms) specifically proves ACUTE active myocardial oedema/inflammation rather than chronic burnt-out scar (which shows LGE with normal T2).',
      '4': 'Cardiac amyloidosis shows global subendocardial/transmural LGE with difficult myocardial nulling and typically normal T2, not acute viral focal subepicardial oedema in a 27-year-old.'
    },
    pathophysiology: 'Acute viral/immune-mediated myocarditis induces interstitial water accumulation (prolonging T2 relaxation), capillary leak/necrosis (expanding ECV and elevating native T1), and preferential subepicardial inferolateral cardiomyocyte necrosis (non-ischaemic LGE).',
    clinicalReasoning: 'Subepicardial LGE (sparing subendocardium) + elevated T1/ECV (T1 criterion) + elevated T2 mapping (T2 oedema criterion) -> BOTH 2018 Lake Louise main criteria met -> acute myocarditis (restrict competitive sports for 3-6 months until oedema/inflammation resolves per ESC 2025).',
    clinicalManagementImplications: 'Advise abstinence from vigorous/competitive exercise for at least 3-6 months until repeat evaluation confirms resolution of myocardial oedema, biomarkers, and arrhythmias.',
    examinationPearl: '2018 Updated Lake Louise Criteria ("2 out of 2"): (1) T2-based oedema (T2 mapping or T2-STIR) + (2) T1-based non-ischaemic injury (native T1, ECV, or subepicardial/mid-wall LGE). EGE is no longer required!',
    commonExaminationTrap: 'Requiring the obsolete 2009 early gadolinium enhancement (EGE) ratio or mistaking subepicardial LGE for ischaemic MI.',
    guidelineIds: [
      { id: 'lake-louise-2018-myocarditis-cmr', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'esc-2025-myo-peri', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    trialIds: ['study-luetkens-2019-llc'],
    relatedModuleLinks: ['cmr', 'qbank', 'trials', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1929',
    batchId: 'phase-7a-batch-39',
    title: 'Pre-TAVI ECG-gated cardiac CT annular sizing phase and coronary occlusion risk markers',
    category: 'Advanced cardiac imaging',
    subcategory: 'Structural heart cardiac CT planning',
    learningObjective: 'Select systolic-phase ECG-gated CT for aortic annular sizing and identify anatomical predictors of catastrophic coronary ostial occlusion during TAVI.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '81-year-old woman',
    medicalHistory: 'Symptomatic severe calcific tricuspid aortic stenosis (AVA 0.62 cm2) evaluated by Heart Team for transfemoral TAVI.',
    clinicalExamination: 'Small body habitus (BSA 1.54 m2), BP 130/72 mmHg, HR 72 bpm.',
    clinicalVignette: 'An 81-year-old woman undergoes retrospective ECG-gated pre-TAVI cardiac CT angiography. The aortic annulus measures 365 mm2 in end-diastole (75% R-R) and 402 mm2 in mid-systole (35% R-R). The left main coronary ostium arises 7.8 mm above the annular plane, the sinuses of Valsalva measure 25.5 mm in diameter, and there is a bulky 13 mm calcific nodule on the left coronary cusp tip. Which technical CT principle and procedural risk alert are MOST accurate?',
    investigations: [
      { label: 'Annular area (systole vs diastole)', value: 'Mid-systole (35% R-R) 402 mm2 vs end-diastole (75% R-R) 365 mm2', abnormal: false },
      { label: 'Left main height & Sinus of Valsalva', value: 'LM height 7.8 mm (<10 mm), Sinus of Valsalva 25.5 mm (<28-30 mm), bulky 13 mm LCC leaflet', abnormal: true }
    ],
    options: [
      'Size the TAVI valve from end-diastole (365 mm2) because the aortic annulus reaches its largest circular cross-section in diastole',
      'Proceed with standard oversized balloon-expandable TAVI without coronary protection because LM height <10 mm is benign',
      'Use non-gated chest CT without intravenous contrast to size the aortic annulus',
      'Size the TAVI prosthesis from the SYSTOLIC phase (402 mm2, when the annulus is largest and most circular) AND flag HIGH risk of acute left main coronary occlusion (LM height <10 mm, narrow sinus <28-30 mm, bulky leaflet >LM height) requiring coronary protection/BASILICA or surgical consideration',
      'Exclude her from TAVI solely because systolic annular area exceeds diastolic area by 10%'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Per SCCT 2019 TAVI CT Consensus and EACVI/SCCT 2020 Structural CT guidelines, the aortic annulus undergoes dynamic conformational change across the cardiac cycle — becoming MORE CIRCULAR and LARGER in area during SYSTOLE (typically 20-40% R-R interval) than in diastole. Sizing from diastole systematically undersizes the valve and increases paravalvular regurgitation or valve embolisation; therefore, SYSTOLIC annular area/perimeter (402 mm2 here) is mandatory for prosthesis selection. Equally critical, this CT reveals all three classic high-risk predictors of fatal acute coronary ostial obstruction (displacement of the calcified native left coronary cusp over the LM ostium): (1) low coronary height (<10 mm; here 7.8 mm), (2) narrow sinuses of Valsalva (<28-30 mm; here 25.5 mm), and (3) bulky calcified leaflet length exceeding coronary ostial height (13 mm > 7.8 mm). This requires Heart Team re-evaluation (SAVR if operable, or upfront LM coronary wire/stent protection or BASILICA leaflet laceration).',
    incorrectOptionExplanations: {
      '0': 'The aortic annulus is elliptical and smallest in diastole and expands into a larger, more circular shape in systole; diastolic sizing leads to undersizing and paravalvular leak.',
      '1': 'Ignoring LM height 7.8 mm + narrow sinus 25.5 mm + 13 mm calcified cusp risks catastrophic fatal acute left main occlusion immediately upon valve deployment.',
      '2': 'Non-gated non-contrast CT cannot define the basal virtual annular ring or coronary heights accurately.',
      '4': 'A ~5-10% larger annular area in systole than diastole is normal physiological annular mechanics, not a contraindication to TAVI.'
    },
    pathophysiology: 'During TAVI deployment, the transcatheter frame pushes native calcified aortic cusps outward toward the sinus walls; if the sinus of Valsalva is narrow (<28-30 mm) and coronary height is low (<10 mm), the displaced cusp physically seals the left main ostium.',
    clinicalReasoning: 'Pre-TAVI CT rules: (1) Always measure basal virtual ring in SYSTOLE (30-40% R-R, largest/most circular); (2) Check coronary occlusion triad: coronary height <10 mm + SoV <28-30 mm + leaflet length > ostial height -> Heart Team SAVR vs upfront LM protection / BASILICA.',
    clinicalManagementImplications: 'Present the high coronary occlusion risk at Heart Team MDT to decide between SAVR (if surgical risk allows) versus TAVI with prophylactic left main chimney protection or BASILICA electrosurgical leaflet splitting.',
    examinationPearl: 'Pre-TAVI CT sizing = SYSTOLE (20-40% R-R, annulus largest/most circular; diastole undersizes!). High coronary occlusion risk triad: coronary height <10 mm + Sinus of Valsalva <28-30 mm + bulky leaflet > ostial height.',
    commonExaminationTrap: 'Sizing TAVI valves in diastole (like standard coronary CTA) or failing to flag a 7.8 mm left main ostial height with 25.5 mm sinuses.',
    guidelineIds: [
      { id: 'scct-2019-tavi-ct-consensus', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'eacvi-scct-2020-structural-ct', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['ct', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1930',
    batchId: 'phase-7a-batch-39',
    title: 'Default arterial access route in acute and chronic coronary syndrome PCI',
    category: 'Interventional cardiology',
    subcategory: 'Vascular access and bleeding avoidance',
    learningObjective: 'Select transradial access as the Class I Level A default vascular route for coronary angiography and PCI to reduce major bleeding, vascular complications, and mortality in ACS.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '74-year-old woman',
    medicalHistory: 'High-risk NSTEMI (GRACE score 152), obesity (BMI 36 kg/m2), stage 3a CKD, taking aspirin, fondaparinux, and ticagrelor.',
    clinicalExamination: 'Strong bilateral radial and femoral pulses, BP 138/76 mmHg, HR 78 bpm.',
    clinicalVignette: 'A 74-year-old obese woman with high-risk NSTEMI is brought to the cardiac catheterisation laboratory for early invasive coronary angiography and likely PCI. Both radial and femoral pulses are easily palpable. Which arterial access strategy carries a Class I Level A recommendation across ESC 2023 ACS and ACC/AHA/SCAI 2021 Revascularisation guidelines specifically to reduce major bleeding, access-site complications, and all-cause mortality?',
    investigations: [
      { label: 'Clinical risk profile', value: 'Age 74, female, BMI 36 kg/m2, NSTEMI on anticoagulation + DAPT (elevated femoral bleeding risk)', abnormal: true },
      { label: 'Peripheral pulses', value: 'Strong bilateral radial pulses and femoral pulses', abnormal: false }
    ],
    options: [
      'Routine transfemoral access without ultrasound guidance because 6 Fr guides fit only the femoral artery',
      'Routine brachial cutdown access to maximise catheter support',
      'Transradial access as default standard over transfemoral access ONLY in stable elective patients, NOT in ACS',
      'Routine transfemoral access with prophylactic surgical closure device',
      'Transradial arterial access as the default Class I Level A strategy (using patent haemostasis post-procedure to preserve radial patency)'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Large randomised trials (MATRIX, RIVAL, RIFLE-STEACS) and individual-patient meta-analyses proved that transradial access — compared with transfemoral access — significantly reduces access-site major bleeding, retroperitoneal haematoma, vascular complications, AND all-cause mortality in patients undergoing PCI for acute coronary syndromes. Both ESC 2023 ACS and ACC/AHA/SCAI 2021 Revascularisation guidelines therefore assign transradial access a Class I Level A recommendation as the default approach whenever performed by experienced radial operators, coupled with non-occlusive ("patent") haemostasis compression post-procedure to minimise radial artery occlusion.',
    incorrectOptionExplanations: {
      '0': 'Standard 6 Fr (and slender 7 Fr) guiding catheters fit the radial artery routinely; non-ultrasound transfemoral access in an obese elderly woman carries the highest risk of retroperitoneal haemorrhage.',
      '1': 'Brachial access carries high risk of median nerve injury and limb ischaemia and is reserved only for rare salvage situations.',
      '2': 'The mortality benefit of radial over femoral access is actually STRONGEST in acute coronary syndromes (MATRIX / RIFLE-STEACS), where potent antithrombotics amplify femoral bleeding.',
      '3': 'Vascular closure devices shorten ambulation after femoral access but do NOT eliminate retroperitoneal bleeding or match the mortality and major bleeding reduction of transradial access.'
    },
    pathophysiology: 'The radial artery runs superficially over the distal radius bone, allowing simple, reliable external compression with dual ulnar palmar collateral supply — eliminating life-threatening retroperitoneal haemorrhage and transfusion-triggered ischaemic/inflammatory mortality.',
    clinicalReasoning: 'ACS + potent antithrombotics + elderly/female/obese -> transradial access is Class I Level A default (MATRIX/RIVAL/RIFLE-STEACS) -> reduces major bleeding AND all-cause mortality. If femoral access is required (e.g. large-bore MCS/CTO), mandate real-time ultrasound + fluoroscopic guidance.',
    clinicalManagementImplications: 'Use real-time ultrasound if radial pulse is subtle, administer radial vasodilator spasm cocktail (verapamil/nitroglycerin + heparin), and apply patent haemostasis band post-PCI.',
    examinationPearl: 'Transradial access is Class I Level A default in ACS and CCS PCI (MATRIX / RIVAL) — cuts major bleeding AND all-cause mortality in ACS. Whenever femoral access IS needed, use real-time ultrasound + fluoroscopic guidance.',
    commonExaminationTrap: 'Choosing transfemoral access for routine ACS PCI in an obese older woman, exposing her to preventable retroperitoneal haemorrhage.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'I', levelOfEvidence: 'A' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'I', levelOfEvidence: 'A' }
    ],
    relatedModuleLinks: ['angiography', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1931',
    batchId: 'phase-7a-batch-39',
    title: 'Abbreviated DAPT followed by P2Y12 inhibitor monotherapy in ARC-HBR PCI (MASTER DAPT / TWILIGHT)',
    category: 'Interventional cardiology',
    subcategory: 'Antiplatelet duration and high bleeding risk',
    learningObjective: 'Apply ARC-HBR criteria and MASTER DAPT / TWILIGHT evidence to shorten DAPT to 1-3 months followed by single antiplatelet (P2Y12i) therapy in high-bleeding-risk patients after contemporary DES PCI.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '79-year-old woman',
    medicalHistory: 'Uncomplicated single-vessel mid-RCA PCI with a contemporary sirolimus-eluting stent for CCS angina 1 month ago. Baseline haemoglobin 104 g/L, platelets 88 x 10^9/L, prior upper GI bleed 9 months ago (multiple ARC-HBR major criteria).',
    clinicalExamination: 'Asymptomatic, BP 126/72 mmHg, HR 68 bpm, no active bleeding.',
    clinicalVignette: 'A 79-year-old woman with multiple Academic Research Consortium High Bleeding Risk (ARC-HBR) major criteria (Hb 104 g/L, platelets 88 x 10^9/L, GI bleed 9 months ago) underwent uncomplicated single-vessel mid-RCA drug-eluting stent implantation 1 month ago for stable angina. She has tolerated 1 month of aspirin plus clopidogrel plus PPI without ischaemic or bleeding events. Based on MASTER DAPT and ESC 2024 CCS guidelines, what is the most appropriate next antiplatelet step?',
    investigations: [
      { label: 'ARC-HBR major criteria', value: 'Hb <110 g/L (104), platelets <100 (88), prior bleed <12m -> definite ARC-HBR', abnormal: true },
      { label: 'PCI complexity', value: 'Single 3.0 x 18 mm contemporary DES in mid-RCA, event-free at 1 month', abnormal: false }
    ],
    options: [
      'De-escalate at 1 month to single antiplatelet therapy (clopidogrel monotherapy, or aspirin monotherapy per MASTER DAPT) with ongoing PPI gastroprotection, reducing major bleeding without increasing ischaemic MACE or stent thrombosis',
      'Continue mandatory dual antiplatelet therapy (aspirin plus prasugrel) for 12 full months regardless of bleeding risk',
      'Extend dual antiplatelet therapy to 30 months to eliminate late stent thrombosis',
      'Stop ALL antiplatelet therapy completely at 1 month after DES implantation',
      'Switch from clopidogrel to full-dose rivaroxaban 20 mg daily monotherapy'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'This patient meets multiple ARC-HBR major criteria (haemoglobin <110 g/L, thrombocytopenia <100 x 10^9/L, prior bleed within 12 months). In the landmark MASTER DAPT randomised trial (4,579 ARC-HBR patients after contemporary bioresorbable-polymer DES PCI), abbreviating DAPT to just 1 month followed by single antiplatelet therapy (predominantly clopidogrel monotherapy) was NON-INFERIOR for net adverse clinical events and MACE/stent thrombosis while significantly reducing major or clinically relevant non-major bleeding (6.5% vs 9.4%, p < 0.001). Similarly, TWILIGHT demonstrated that dropping aspirin after 3 months of DAPT to continue ticagrelor monotherapy halved BARC 2-5 bleeding without increasing death/MI/stroke. ESC 2024 CCS guidelines endorse 1-3 months DAPT followed by SAPT (Class I Level A in HBR CCS PCI).',
    incorrectOptionExplanations: {
      '1': 'Forcing 12 months of potent DAPT (especially prasugrel, which is contraindicated/avoided in elderly HBR patients) causes preventable life-threatening haemorrhage.',
      '2': 'Prolonged 30-month DAPT (DAPT trial) is reserved exclusively for high ischaemic risk patients with LOW bleeding risk, never ARC-HBR patients.',
      '3': 'Discontinuing ALL antiplatelet agents at 1 month post-DES carries severe stent thrombosis risk; single antiplatelet therapy must continue.',
      '4': 'Full-dose rivaroxaban monotherapy does not prevent coronary stent thrombosis and increases GI bleeding.'
    },
    pathophysiology: 'Contemporary thin-strut biocompatible/bioresorbable-polymer drug-eluting stents achieve rapid endothelial strut coverage within weeks, making early aspirin withdrawal to P2Y12 monotherapy highly effective at preventing platelet-mediated stent thrombosis while sparing gastric mucosal COX-1 integrity.',
    clinicalReasoning: 'Check ARC-HBR criteria (>=1 major or >=2 minor: OAC, severe CKD, Hb <110, recent bleed, platelets <100, age >=75 minor) -> in HBR CCS PCI, abbreviate DAPT to 1-3 months then step down to SAPT (MASTER DAPT / TWILIGHT, Class I Level A) + PPI.',
    clinicalManagementImplications: 'Continue PPI gastroprotection indefinitely, monitor haemoglobin and platelet count, and document the stenting date clearly in case urgent non-cardiac surgery is required.',
    examinationPearl: 'ARC-HBR (>=1 major or >=2 minor criteria) + contemporary DES PCI -> Abbreviate DAPT to 1-3 months then SAPT (P2Y12i monotherapy; MASTER DAPT / TWILIGHT, ESC 2024 CCS Class I Level A) to halve bleeding without excess stent thrombosis.',
    commonExaminationTrap: 'Insisting on an outdated 12-month mandatory DAPT rule for a 79-year-old ARC-HBR patient with Hb 104 g/L and recent GI bleeding.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'I', levelOfEvidence: 'A' },
      { id: 'arc-hbr-2019-consensus', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    trialIds: ['trial-master-dapt', 'trial-twilight'],
    relatedModuleLinks: ['angiography', 'trials', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1932',
    batchId: 'phase-7a-batch-39',
    title: 'Invasive coronary physiology (FFR vs iFR) in intermediate tandem epicardial stenoses',
    category: 'Interventional cardiology',
    subcategory: 'Invasive coronary physiology (FFR and iFR)',
    learningObjective: 'Apply FFR (<=0.80) and iFR (<=0.89) ischaemic thresholds and explain the physiological advantage of resting iFR pullback in tandem serial coronary lesions.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Coronary angiography interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '64-year-old man',
    medicalHistory: 'Stable exertional angina and asthma (bronchospasm history). Coronary angiography reveals two intermediate 60% serial lesions (proximal and mid-LAD) without prior non-invasive stress imaging.',
    clinicalExamination: 'Pulse 68 bpm regular, BP 128/76 mmHg, mild expiratory wheeze on history.',
    clinicalVignette: 'A 64-year-old man with stable angina and reactive airways disease undergoes coronary angiography showing two sequential intermediate (55-60%) tandem lesions in the proximal and mid-LAD. The operator elects to perform non-hyperaemic instantaneous wave-free ratio (iFR) pressure-wire assessment and pullback. Distal LAD iFR measures 0.84, and pullback reveals a sharp 0.11 step-up across the proximal LAD lesion with only a 0.02 gradient across the mid-LAD lesion. Which interpretation and physiological principle are MOST accurate?',
    investigations: [
      { label: 'Distal LAD iFR (non-hyperaemic)', value: '0.84 (ischaemic threshold <=0.89)', abnormal: true },
      { label: 'iFR pullback mapping', value: '0.11 step-up across proximal LAD lesion; 0.02 step-up across mid-LAD lesion', abnormal: true }
    ],
    options: [
      'Defer PCI completely because iFR must be <=0.80 to indicate flow-limiting ischaemia',
      'Proceed with targeted PCI of the proximal LAD lesion (deferring the mid-LAD lesion after post-PCI iFR recheck), noting iFR <=0.89 is validated non-inferior to FFR <=0.80 (DEFINE-FLAIR / iFR-SWEDEHEART), avoids adenosine bronchospasm, and minimises hyperaemic serial-lesion cross-talk',
      'Stent both proximal and mid-LAD lesions simultaneously without physiology because tandem lesions cannot be assessed with pressure wires',
      'Administer high-dose intravenous adenosine immediately despite his reactive airways disease because iFR is not accepted in guidelines',
      'Repeat angiography in 6 months because any lesion <70% visually never causes ischaemia'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Both DEFINE-FLAIR and iFR-SWEDEHEART demonstrated that instantaneous wave-free ratio (iFR, ischaemic cut-off <=0.89, measured during the diastolic wave-free period without adenosine) is non-inferior to hyperaemic fractional flow reserve (FFR, ischaemic cut-off <=0.80, validated in FAME / FAME-2) for 1-year and 5-year MACE, while significantly reducing adenosine-related adverse symptoms (including bronchospasm in asthmatic patients) and procedure time. ESC 2024 CCS and ACC/AHA/SCAI 2021 guidelines both grant Class I Level A status to FFR OR iFR for assessing intermediate 40-90% stenoses without prior documented ischaemia. Moreover, in TANDEM serial lesions, resting resting-flow iFR pullback suffers far less haemodynamic "cross-talk" than hyperaemic FFR (where a severe proximal stenosis blunts maximal hyperaemic flow across the distal stenosis, causing FFR to underestimate the distal lesion until the proximal one is stented) — allowing targeted single-stent PCI of the focal 0.11 step-up followed by physiological recheck.',
    incorrectOptionExplanations: {
      '0': '0.80 is the hyperaemic FFR cut-off; the validated ischaemic threshold for non-hyperaemic iFR (and RFR/dPR) is <=0.89, so 0.84 is clearly flow-limiting.',
      '2': 'Unnecessary full-metal-jacket stenting of a non-flow-limiting mid-LAD lesion (0.02 step-up) increases restenosis and stent thrombosis without symptom benefit.',
      '3': 'Adenosine can trigger severe bronchospasm in asthmatic patients, and iFR holds a Class I Level A guideline recommendation.',
      '4': 'Visual angiography correlates poorly with functional ischaemia (~35% of 50-70% lesions are FFR/iFR positive, while ~20% of 70-90% lesions are negative).'
    },
    pathophysiology: 'During the diastolic wave-free period, resting microvascular resistance is naturally constant and flow remains stable across subcritical stenoses, minimising serial lesion interaction compared with maximal hyperaemia where hyperaemic flow falls nonlinearly across tandem obstructions.',
    clinicalReasoning: 'Intermediate 50-60% tandem LAD lesions + asthma -> non-hyperaemic iFR (<=0.89 abnormal; avoids adenosine bronchospasm) -> focal 0.11 step-up in proximal LAD -> stent proximal lesion only, then re-measure distal iFR to confirm mid-LAD deferral (>0.89).',
    clinicalManagementImplications: 'After stenting the focal proximal LAD lesion and confirming optimal expansion, re-advance the pressure wire to verify final post-PCI iFR (>0.89-0.95) and confirm the mid-LAD remains functionally non-significant.',
    examinationPearl: 'Physiology cut-offs (Class I Level A): Hyperaemic FFR <=0.80 (FAME/FAME-2) vs Non-hyperaemic iFR <=0.89 (DEFINE-FLAIR / iFR-SWEDEHEART). iFR avoids adenosine (ideal in asthma/AV block) and enables cleaner pullback mapping in tandem serial lesions.',
    commonExaminationTrap: 'Applying the 0.80 FFR threshold to an iFR value of 0.84 and wrongly deferring a truly ischaemic proximal LAD lesion.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'I', levelOfEvidence: 'A' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'I', levelOfEvidence: 'A' }
    ],
    trialIds: ['trial-define-flair', 'trial-ifr-swedeheart', 'trial-fame', 'trial-fame-2'],
    relatedModuleLinks: ['angiography', 'trials', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1933',
    batchId: 'phase-7a-batch-39',
    title: 'Cardiovascular outcome benefit of semaglutide in overweight/obese non-diabetic ASCVD (SELECT)',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Cardiometabolic prevention and GLP-1 receptor agonists',
    learningObjective: 'Apply SELECT trial evidence and ESC 2024 CCS recommendations for subcutaneous semaglutide 2.4 mg weekly to reduce MACE in overweight/obese patients with established ASCVD without diabetes.',
    difficulty: 'Foundation',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '62-year-old man',
    medicalHistory: 'Prior NSTEMI 2 years ago, BMI 31.4 kg/m2, hypertension. Non-diabetic (HbA1c 40 mmol/mol). Taking aspirin, rosuvastatin 40 mg, ezetimibe 10 mg, ramipril, and bisoprolol (LDL-C 1.2 mmol/L, BP 122/74 mmHg).',
    clinicalExamination: 'BMI 31.4 kg/m2, waist circumference 109 cm, BP 122/74 mmHg, HR 62 bpm.',
    clinicalVignette: 'A 62-year-old non-diabetic man with prior myocardial infarction and obesity (BMI 31.4 kg/m2, HbA1c 5.8%) has achieved optimal LDL-C (1.2 mmol/L) and blood pressure control on standard secondary prevention. Based on the landmark SELECT trial and ESC 2024 CCS guidelines, which pharmacotherapy reduces major adverse cardiovascular events (CV death, non-fatal MI, or non-fatal stroke) by 20% in non-diabetic overweight/obese patients with established ASCVD?',
    investigations: [
      { label: 'BMI & HbA1c', value: 'BMI 31.4 kg/m2 (>=27 kg/m2); HbA1c 40 mmol/mol (5.8%, non-diabetic)', abnormal: true },
      { label: 'Current risk control', value: 'LDL-C 1.2 mmol/L, BP 122/74 mmHg (at secondary prevention goal)', abnormal: false }
    ],
    options: [
      'Orlistat 120 mg three times daily',
      'Phentermine-topiramate combination therapy',
      'Subcutaneous semaglutide (GLP-1 receptor agonist titrated to 2.4 mg once weekly) alongside structured lifestyle modification',
      'Metformin 1,000 mg twice daily as primary MACE-reduction therapy in non-diabetic ASCVD',
      'No weight-management drug has ever demonstrated MACE reduction in non-diabetic patients with ASCVD'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'In the landmark SELECT cardiovascular outcomes trial (17,604 overweight or obese adults with BMI >=27 kg/m2 and established ASCVD — prior MI, stroke, or symptomatic PAD — WITHOUT diabetes mellitus), once-weekly subcutaneous semaglutide 2.4 mg reduced the primary 3-point MACE endpoint (CV death, non-fatal MI, or non-fatal stroke) by 20% (6.5% vs 8.0%, HR 0.80, p < 0.001) alongside ~9.4% sustained weight loss and early cardiovascular risk separation preceding maximal weight loss. ESC 2024 Chronic Coronary Syndromes guidelines incorporated this directly (Class IIa Level B for semaglutide in overweight/obese non-diabetic CCS patients to reduce CV mortality, MI, or stroke).',
    incorrectOptionExplanations: {
      '0': 'Orlistat has no proven cardiovascular outcome (MACE) reduction in ASCVD.',
      '1': 'Sympathomimetic phentermine raises heart rate and blood pressure and lacks cardiovascular outcome safety/efficacy in ASCVD.',
      '3': 'Metformin has not demonstrated MACE reduction in non-diabetic ASCVD patients.',
      '4': 'SELECT (NEJM 2023) was the first trial to prove definitive 20% MACE reduction from an obesity/GLP-1 pharmacotherapy in non-diabetic patients with established ASCVD.'
    },
    pathophysiology: 'GLP-1 receptor agonism lowers visceral/epicardial adiposity, systemic hs-CRP inflammation, systolic blood pressure, and atherogenic remnant lipoproteins while exerting direct vascular anti-inflammatory plaque-stabilising effects independent of glycaemia.',
    clinicalReasoning: 'Established ASCVD (prior MI/stroke/PAD) + BMI >=27 kg/m2 + NO diabetes -> semaglutide 2.4 mg SC weekly (SELECT trial: 20% MACE reduction; ESC 2024 CCS Class IIa Level B).',
    clinicalManagementImplications: 'Titrate gradually over 16 weeks (0.25 -> 0.5 -> 1.0 -> 1.7 -> 2.4 mg weekly) to minimise gastrointestinal nausea, screen for medullary thyroid carcinoma/MEN2 contraindications, and preserve muscle mass with resistance exercise and protein intake.',
    examinationPearl: 'SELECT trial: Weekly semaglutide 2.4 mg cut 3-point MACE by 20% (HR 0.80) in NON-DIABETIC overweight/obese (BMI >=27) patients with established ASCVD (ESC 2024 CCS Class IIa Level B).',
    commonExaminationTrap: 'Believing GLP-1 receptor agonists reduce cardiovascular events ONLY in patients with type 2 diabetes mellitus.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'IIa', levelOfEvidence: 'B' },
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'IIa', levelOfEvidence: 'B' }
    ],
    trialIds: ['trial-select'],
    relatedModuleLinks: ['qbank', 'trials', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1934',
    batchId: 'phase-7a-batch-39',
    title: 'Evidence-based lipid lowering in true statin intolerance (bempedoic acid / CLEAR Outcomes)',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Statin intolerance and non-statin lipid therapies',
    learningObjective: 'Manage confirmed statin-associated muscle symptoms systematically and select liver-activated bempedoic acid (plus ezetimibe/PCSK9i) for cardiovascular risk reduction without skeletal myopathy.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '64-year-old woman',
    medicalHistory: 'Prior non-ST-elevation MI 18 months ago. Developed reproducible debilitating bilateral proximal myalgia on atorvastatin, rosuvastatin (even 5 mg twice weekly), and pitavastatin despite normal CK and normal vitamin D/TSH. Currently on ezetimibe 10 mg daily alone (LDL-C 3.2 mmol/L).',
    clinicalExamination: 'BP 124/76 mmHg, normal muscle strength off statins, no gout history.',
    clinicalVignette: 'A 64-year-old woman with prior NSTEMI has confirmed complete statin intolerance after structured rechallenge across three different statins including low-dose intermittent dosing. On ezetimibe 10 mg daily monotherapy her LDL-cholesterol remains 3.2 mmol/L (124 mg/dL), serum uric acid is normal, and CK is normal. Which oral non-statin agent inhibits ATP-citrate lyase exclusively in hepatocytes (avoiding skeletal muscle myopathy) and proved significant 4-point MACE reduction in statin-intolerant patients in CLEAR Outcomes?',
    investigations: [
      { label: 'LDL-cholesterol on ezetimibe alone', value: '3.2 mmol/L (124 mg/dL; target <1.4 mmol/L)', abnormal: true },
      { label: 'CK, TSH & Serum urate', value: 'CK 84 U/L (normal), TSH normal, urate 290 umol/L (normal)', abnormal: false }
    ],
    options: [
      'Over-the-counter red yeast rice supplement because it contains no HMG-CoA reductase inhibitor',
      'Gemfibrozil 600 mg twice daily',
      'High-dose vitamin E and coenzyme Q10 monotherapy without lipid-lowering drugs',
      'Bempedoic acid 180 mg daily (combined with ezetimibe 10 mg, plus PCSK9 inhibitor if LDL-C remains >=1.4 mmol/L), monitoring serum uric acid for gout',
      'Discontinue ezetimibe and accept LDL-C 3.2 mmol/L as unavoidable'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Bempedoic acid is an oral prodrug inhibiting ATP-citrate lyase (upstream of HMG-CoA reductase in hepatic cholesterol synthesis) that requires activation by the enzyme ACSVL1 — expressed abundantly in the LIVER but ABSENT in skeletal muscle, thereby avoiding statin-like myopathy. In the landmark CLEAR Outcomes trial (13,970 statin-intolerant high-risk patients), bempedoic acid 180 mg daily lowered LDL-C by ~21% (and ~38% when fixed-dose combined with ezetimibe) and significantly reduced 4-point MACE by 13% (HR 0.87, p = 0.004) and fatal/non-fatal MI by 23%. Key side effects to monitor are modest hyperuricaemia/gout (avoid in active uncontrolled gout) and cholelithiasis. Because her target post-ACS LDL-C is <1.4 mmol/L, adding a PCSK9 inhibitor (evolocumab, alirocumab, or inclisiran) is also strongly recommended if bempedoic acid + ezetimibe leaves LDL-C >=1.4 mmol/L.',
    incorrectOptionExplanations: {
      '0': 'Red yeast rice contains monacolin K — chemically IDENTICAL to lovastatin — in unregulated variable doses and causes the same statin myopathy without standardised quality control.',
      '1': 'Gemfibrozil does not effectively lower LDL-C to <1.4 mmol/L and carries substantial myopathy/cholelithiasis risks.',
      '2': 'Vitamin E and coenzyme Q10 do not reduce LDL-C or prevent recurrent myocardial infarction.',
      '4': 'Leaving a very-high-risk post-NSTEMI patient at LDL-C 3.2 mmol/L exposes her to high risk of recurrent MI when proven non-statin therapies (ezetimibe, bempedoic acid, PCSK9i) exist.'
    },
    pathophysiology: 'Because skeletal muscle lacks very-long-chain acyl-CoA synthetase-1 (ACSVL1), bempedoic acid remains inactive in myocytes while suppressing hepatic cholesterol synthesis and upregulating hepatocyte LDL receptors.',
    clinicalReasoning: 'True multi-statin intolerance post-NSTEMI -> ezetimibe + bempedoic acid (CLEAR Outcomes: liver-only ACSVL1 activation, watch uric acid/gout, cuts MACE 13% & MI 23%) -> escalate to PCSK9i (FOURIER/ODYSSEY) if LDL-C stays >=1.4 mmol/L.',
    clinicalManagementImplications: 'Monitor serum uric acid (gout risk ~3.1% vs 2.1% in CLEAR Outcomes) and recheck fasting lipids at 4-6 weeks to determine need for injectable PCSK9 inhibitor escalation.',
    examinationPearl: 'Bempedoic acid (CLEAR Outcomes): oral ATP-citrate lyase inhibitor prodrug activated ONLY in liver (ACSVL1 absent in skeletal muscle -> no myopathy). Lowers LDL-C ~21% (~38% with ezetimibe) and cuts MACE 13%. Main adverse effect: hyperuricaemia / gout.',
    commonExaminationTrap: 'Recommending red yeast rice to a statin-intolerant patient (it IS lovastatin!) or forgetting bempedoic acid\'s hyperuricaemia/gout side effect.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'aha-acc-2018-cholesterol', recommendationClass: 'IIa', levelOfEvidence: 'B' }
    ],
    trialIds: ['trial-fourier'],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1935',
    batchId: 'phase-7a-batch-39',
    title: 'Fourth-line pharmacotherapy in true resistant hypertension (PATHWAY-2)',
    category: 'Hypertension',
    subcategory: 'Resistant hypertension',
    learningObjective: 'Confirm true resistant hypertension and select low-dose spironolactone as the most effective fourth-line agent when eGFR >=30-45 mL/min and serum potassium <=4.5 mmol/L.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '61-year-old man',
    medicalHistory: 'True resistant hypertension confirmed by 24-hour ABPM (daytime mean 152/92 mmHg) and witnessed adherence on maximally tolerated ramipril 10 mg, amlodipine 10 mg, and indapamide 2.5 mg daily. Secondary causes excluded.',
    clinicalExamination: 'BP 156/94 mmHg, HR 72 bpm, BMI 28 kg/m2, no oedema.',
    clinicalVignette: 'A 61-year-old man has confirmed true resistant hypertension (24-hour daytime ABPM 152/92 mmHg, verified adherence, secondary hypertension excluded) despite maximum-dose ramipril 10 mg, amlodipine 10 mg, and indapamide 2.5 mg daily. His eGFR is 72 mL/min/1.73 m2 and serum potassium is 4.0 mmol/L. Based on the PATHWAY-2 randomised crossover trial and ESC 2024 / AHA-ACC 2025 Hypertension guidelines, which fourth-line agent achieves the greatest blood pressure reduction?',
    investigations: [
      { label: '24-hour daytime ABPM', value: '152/92 mmHg on full triple therapy (A+C+D) with verified adherence', abnormal: true },
      { label: 'Renal function & Potassium', value: 'eGFR 72 mL/min/1.73 m2, serum K+ 4.0 mmol/L (<=4.5 mmol/L)', abnormal: false }
    ],
    options: [
      'Add losartan 100 mg daily on top of ramipril 10 mg daily (dual RAS blockade)',
      'Add oral hydralazine 25 mg daily as superior first-choice fourth-line therapy',
      'Replace indapamide with oral furosemide 20 mg daily',
      'Refer immediately for renal denervation without trialling a fourth antihypertensive drug',
      'Add low-dose spironolactone 25 mg once daily (monitoring potassium and creatinine at 2-4 weeks)'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'After excluding pseudo-resistance (non-adherence, white-coat effect via ABPM, wrong cuff size, interfering NSAIDs/liquorice) and secondary hypertension, true resistant hypertension is defined as uncontrolled BP despite maximally tolerated triple therapy (RAS blocker + calcium-channel blocker + thiazide/thiazide-like diuretic). In the landmark PATHWAY-2 crossover RCT, low-dose spironolactone (25-50 mg daily) was decisively superior to doxazosin, bisoprolol, and placebo as fourth-line therapy — lowering home SBP by nearly twice as much as comparator drugs and achieving BP control in ~60% of patients (ESC 2024 HTN Class IIa / AHA-ACC 2025 Class I/IIa when eGFR >=30-45 mL/min and baseline K+ <=4.5 mmol/L). If spironolactone is not tolerated (e.g. gynaecomastia), eplerenone or amiloride are preferred alternatives.',
    incorrectOptionExplanations: {
      '0': 'Combining an ACE inhibitor and an ARB (dual RAS blockade, ONTARGET) increases hyperkalaemia, hypotension, and acute kidney injury without cardiovascular benefit and is Class III HARM.',
      '1': 'Hydralazine causes reflex tachycardia, fluid retention, and drug-induced lupus and is a late fifth/sixth-line agent, far inferior to spironolactone.',
      '2': 'Thiazide-like diuretics (indapamide, chlorthalidone) are superior to short-acting loop diuretics for hypertension when eGFR is >30 mL/min (furosemide is reserved for eGFR <30 mL/min or volume overload).',
      '3': 'Catheter renal denervation (ESC 2024 Class IIb) may be considered in selected patients with uncontrolled resistant hypertension at experienced centres AFTER optimising medical therapy including spironolactone (or when drugs are not tolerated).'
    },
    pathophysiology: 'True resistant hypertension is predominantly a sodium-retaining, low-renin state driven by relative aldosterone excess; mineralocorticoid receptor blockade directly corrects renal collecting-duct sodium retention and vascular stiffness.',
    clinicalReasoning: 'Uncontrolled BP on max A+C+D -> Step 1: confirm adherence + ABPM + rule out secondary HTN -> Step 2: check eGFR (>=30-45) & K+ (<=4.5) -> Step 3: add spironolactone 25-50 mg OD (PATHWAY-2 winner) -> recheck K+/creatinine in 2-4 weeks.',
    clinicalManagementImplications: 'Recheck serum potassium and creatinine within 2-4 weeks of starting spironolactone; if gynaecomastia develops, switch to eplerenone (50-100 mg) or amiloride.',
    examinationPearl: 'True resistant HTN (verified on max ACEi/ARB + CCB + thiazide-like diuretic): 4th-line drug of choice = Spironolactone 25-50 mg OD (PATHWAY-2 beat doxazosin & bisoprolol by 2x). NEVER combine ACEi + ARB (Class III harm).',
    commonExaminationTrap: 'Adding an ARB onto an ACE inhibitor (ONTARGET Class III harm) or jumping to doxazosin/beta-blocker ahead of spironolactone when K+ is 4.0 and eGFR is 72.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'IIa', levelOfEvidence: 'B' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1936',
    batchId: 'phase-7a-batch-39',
    title: 'Sequence of intravenous anti-impulse therapy in acute aortic dissection hypertensive emergency',
    category: 'Hypertension',
    subcategory: 'Hypertensive emergencies',
    learningObjective: 'Initiate intravenous beta-blockade BEFORE arterial vasodilators in acute aortic dissection to suppress heart rate (<60 bpm) and dP/dt while rapidly targeting SBP <120 mmHg.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '59-year-old man',
    medicalHistory: 'Long-standing poorly controlled hypertension. Presented with abrupt tearing interscapular back pain.',
    clinicalExamination: 'BP 212/114 mmHg right arm, 198/108 mmHg left arm, HR 104 bpm regular, intact distal pulses, normal neurological exam.',
    clinicalVignette: 'A 59-year-old man presents with abrupt tearing interscapular pain. Emergency CT aortography confirms an acute uncomplicated Stanford Type B aortic dissection beginning just distal to the left subclavian artery without malperfusion or rupture. His blood pressure is 212/114 mmHg and his heart rate is 104 bpm. Which intravenous pharmacologic sequence is MANDATORY immediately?',
    investigations: [
      { label: 'CT aortogram', value: 'Acute uncomplicated Stanford Type B aortic dissection, no branch malperfusion or rupture', abnormal: true },
      { label: 'Haemodynamics', value: 'BP 212/114 mmHg, HR 104 bpm, severe ongoing pain', abnormal: true }
    ],
    options: [
      'Intravenous short-acting beta-blocker FIRST (e.g. esmolol or labetalol) plus IV opioid analgesia to rapidly lower heart rate to <=60 bpm and systolic BP to <120 mmHg within 20 minutes, adding IV nicardipine or clevidipine ONLY AFTER heart rate is controlled',
      'Intravenous sodium nitroprusside or nicardipine FIRST to drop systolic BP below 120 mmHg before giving any beta-blocker',
      'Sublingual nifedipine 10 mg followed by gradual blood pressure lowering by no more than 25% over 24 hours',
      'Intravenous hydralazine 20 mg bolus to gently lower diastolic pressure while maintaining heart rate above 90 bpm',
      'Permissive hypertension up to 220/120 mmHg for 48 hours to preserve spinal cord collateral perfusion'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'In acute aortic dissection (both Type A awaiting emergency surgery and Type B), shear stress propagating the intimal flap depends directly on BOTH aortic systolic pressure AND the rate of systolic pressure rise (dP/dt, driven by heart rate and contractility). ESC 2024 PAAD, ESC 2024 HTN, and AHA/ACC 2025 HTN guidelines mandate IMMEDIATE anti-impulse therapy (Class I): intravenous opioid analgesia PLUS intravenous beta-blocker FIRST (esmolol or labetalol infusion) to drop heart rate to <=60 bpm AND systolic BP to <120 mmHg (typically 100-120 mmHg) within 20 minutes. If SBP remains >120 mmHg once beta-blockade has controlled HR, add an intravenous dihydropyridine vasodilator (nicardipine or clevidipine). NEVER give a pure vasodilator BEFORE beta-blockade because baroreceptor-mediated reflex tachycardia and elevated dP/dt violently tear the dissection flap further!',
    incorrectOptionExplanations: {
      '1': 'Administering nitroprusside or nicardipine BEFORE beta-blockade triggers baroreceptor reflex sympathetic activation, increasing heart rate and ventricular ejection velocity (dP/dt) and extending the aortic tear.',
      '2': 'Sublingual nifedipine causes unpredictable hypotension and reflex tachycardia (contraindicated in hypertensive emergencies), and gradual 24-hour lowering applies to hypertensive encephalopathy/malignant HTN, NOT acute aortic dissection (target <120 mmHg within 20 minutes!).',
      '3': 'Hydralazine provokes severe reflex tachycardia and increases aortic wall shear stress (dP/dt) and is strictly avoided in acute aortic dissection.',
      '4': 'Permissive hypertension up to 220/120 mmHg applies to acute ischaemic stroke not receiving thrombolysis, NOT acute aortic dissection where systolic BP >200 mmHg risks imminent aortic rupture.'
    },
    pathophysiology: 'Aortic dissection propagation is governed by left ventricular ejection impulse (dP/dt_max) and pulsatile systolic wall tension; beta-1 blockade slows heart rate and blunts systolic contractility (dP/dt) before arterial vasodilators reduce systemic pressure.',
    clinicalReasoning: 'Acute aortic dissection (BP 212/114, HR 104) -> IV opioid + IV beta-blocker FIRST (esmolol/labetalol) -> target HR <=60 bpm & SBP <120 mmHg within 20 min -> add IV nicardipine/clevidipine SECOND only if SBP remains >120.',
    clinicalManagementImplications: 'Place an arterial line in the arm with the HIGHER blood pressure reading (right arm here), avoid anticoagulation, and repeat imaging if pain recurs or malperfusion signs emerge (triggering urgent TEVAR in complicated Type B dissection).',
    examinationPearl: 'Acute aortic dissection anti-impulse rule: IV Beta-blocker FIRST (esmolol/labetalol) + IV opioid -> HR <=60 bpm & SBP <120 mmHg within 20 minutes -> add IV nicardipine/clevidipine ONLY AFTER beta-blockade (avoid reflex tachycardia/dP/dt surge!).',
    commonExaminationTrap: 'Starting IV nicardipine or nitroprusside before beta-blockade, or applying the 25%-over-first-hour rule instead of rapid <120 mmHg within 20 minutes.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'I', levelOfEvidence: 'C' },
      { id: 'esc-2024-htn', recommendationClass: 'I', levelOfEvidence: 'C' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['ct', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1937',
    batchId: 'phase-7a-batch-39',
    title: 'Positive acute vasoreactivity testing criteria and CCB therapy in idiopathic PAH (Sitbon criteria)',
    category: 'Pulmonary hypertension',
    subcategory: 'Group 1 PAH vasoreactivity testing',
    learningObjective: 'Apply the exact Sitbon criteria for positive acute vasoreactivity testing during RHC and restrict high-dose calcium-channel blocker monotherapy strictly to true vasoreactive IPAH/HPAH/DPAH.',
    difficulty: 'Advanced',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '37-year-old woman',
    medicalHistory: 'Newly diagnosed idiopathic pulmonary arterial hypertension (WHO functional class II-III), normal PAWP 8 mmHg, negative V/Q scan, negative autoimmune screen.',
    clinicalExamination: 'Pulse 82 bpm regular, BP 114/70 mmHg, loud P2, clear lungs, no peripheral oedema.',
    clinicalVignette: 'A 37-year-old woman with newly diagnosed idiopathic PAH undergoes diagnostic right heart catheterisation with acute vasoreactivity testing using inhaled nitric oxide (20 ppm). Baseline haemodynamics show mPAP 56 mmHg, PAWP 8 mmHg, and cardiac output 4.6 L/min (PVR 10.4 WU). During inhaled nitric oxide challenge, her mPAP drops to 34 mmHg, PAWP remains 9 mmHg, and cardiac output increases to 5.4 L/min. How should this vasoreactivity test be interpreted and managed under ESC/ERS 2022 PH guidelines?',
    investigations: [
      { label: 'Baseline RHC', value: 'mPAP 56 mmHg, PAWP 8 mmHg, CO 4.6 L/min, PVR 10.4 WU', abnormal: true },
      { label: 'Inhaled nitric oxide challenge', value: 'mPAP drops by 22 mmHg to 34 mmHg (<=40 mmHg), CO rises to 5.4 L/min', abnormal: false }
    ],
    options: [
      'Negative vasoreactivity test because mPAP did not normalise below 20 mmHg',
      'Positive acute vasoreactivity test (Sitbon criteria: mPAP drop >=10 mmHg to absolute mPAP <=40 mmHg with unchanged/increased CO) — initiate high-dose calcium-channel blocker therapy (amlodipine, nifedipine, or diltiazem) with mandatory reassessment including repeat RHC at 3-4 months',
      'Positive test — start oral verapamil 480 mg daily immediately because verapamil is the preferred CCB in PAH',
      'Perform acute vasoreactivity testing identically in all patients with Group 2 HFpEF-PH and Group 4 CTEPH to prescribe CCBs',
      'Start immediate intravenous epoprostenol because vasoreactive IPAH patients respond poorly to CCBs'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Acute vasoreactivity testing during RHC (using inhaled nitric oxide, inhaled iloprost, or IV epoprostenol — NEVER oral CCBs during testing!) is Class I recommended exclusively in idiopathic, heritable, or drug/toxin-associated PAH (Group 1 subsets). A positive Sitbon response (Sitbon et al., Circulation 2005) requires ALL THREE criteria: (1) decrease in mPAP by >=10 mmHg, (2) reaching an ABSOLUTE mPAP <=40 mmHg, AND (3) an unchanged or INCREASED cardiac output. This patient dropped mPAP by 22 mmHg down to 34 mmHg while CO increased from 4.6 to 5.4 L/min — a classic positive response (~5-10% of IPAH). These patients receive progressive high-dose calcium-channel blocker therapy (nifedipine, amlodipine, or diltiazem if resting tachycardia — NEVER verapamil due to negative inotropy!) with mandatory comprehensive reassessment INCLUDING repeat RHC at 3-4 months to confirm sustained WHO FC I-II and near-normal haemodynamics (mPAP <30 mmHg, PVR <4 WU); non-responders switch immediately to standard PAH combination therapy.',
    incorrectOptionExplanations: {
      '0': 'Full normalisation below 20 mmHg is NOT required; the validated Sitbon threshold is >=10 mmHg drop to absolute mPAP <=40 mmHg with preserved/increased CO.',
      '2': 'Verapamil has pronounced negative inotropic effects on the pressure-overloaded right ventricle and is strictly AVOIDED in PAH; use nifedipine, amlodipine, or diltiazem.',
      '3': 'Acute vasoreactivity testing is NOT recommended in Group 2, 3, 4, or 5 PH (or scleroderma/CHD-PAH) where CCBs are ineffective and dangerous.',
      '4': 'True long-term CCB-responsive IPAH patients have an exceptional ~95% 5-year survival on high-dose CCBs and should not be committed prematurely to parenteral prostacyclins.'
    },
    pathophysiology: 'A small (~5-10%) subset of idiopathic PAH is driven predominantly by intense reversible pulmonary arteriolar smooth muscle vasoconstriction prior to fixed plexiform obliteration, responding dramatically to L-type calcium-channel blockade.',
    clinicalReasoning: 'IPAH + inhaled NO -> mPAP dropped >=10 (56->34) AND absolute mPAP <=40 (34) AND CO preserved/increased (4.6->5.4) = Positive Sitbon test -> start high-dose nifedipine/amlodipine/diltiazem (NEVER verapamil!) + mandatory repeat RHC at 3-4 months.',
    clinicalManagementImplications: 'Titrate CCB progressively to high tolerated doses (e.g. amlodipine up to 20 mg, nifedipine up to 120-240 mg, or diltiazem up to 240-720 mg daily) and confirm sustained haemodynamic response on repeat RHC at 3-4 months.',
    examinationPearl: 'Sitbon positive vasoreactivity (IPAH/HPAH/DPAH ONLY, using inhaled NO/iloprost): mPAP drop >=10 mmHg to absolute <=40 mmHg + unchanged/increased CO -> high-dose nifedipine/amlodipine/diltiazem (NEVER verapamil!) + repeat RHC at 3-4 months.',
    commonExaminationTrap: 'Selecting verapamil for vasoreactive PAH or calling a drop from 68 to 48 mmHg "positive" even though absolute mPAP remained >40 mmHg.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'I', levelOfEvidence: 'C' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    trialIds: ['study-sitbon-2005-vasoreactivity'],
    relatedModuleLinks: ['haemodynamics', 'trials', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1938',
    batchId: 'phase-7a-batch-39',
    title: 'Upfront combination therapy and risk-stratified escalation in non-vasoreactive Group 1 PAH',
    category: 'Pulmonary hypertension',
    subcategory: 'Group 1 PAH risk stratification and pharmacotherapy',
    learningObjective: 'Match baseline 3-strata risk assessment in non-vasoreactive Group 1 PAH without cardiopulmonary comorbidities to initial dual oral combination (low/intermediate risk) vs upfront triple therapy including parenteral prostacyclin (high risk).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '46-year-old woman',
    medicalHistory: 'Newly diagnosed non-vasoreactive idiopathic PAH with NO cardiopulmonary comorbidities. Rapidly worsening dyspnoea over 3 months with two exertional syncopal episodes.',
    clinicalExamination: 'WHO functional class IV, BP 96/62 mmHg, HR 108 bpm, elevated JVP with prominent V wave, hepatomegaly, peripheral oedema.',
    clinicalVignette: 'A 46-year-old woman with no cardiopulmonary comorbidities is diagnosed with non-vasoreactive idiopathic PAH. She is in WHO functional class IV with recurrent exertional syncope, 6-minute walk distance 145 m (<165 m), NT-proBNP 3,800 pg/mL (>1,100 pg/mL), pericardial effusion on echocardiography, right atrial pressure 16 mmHg (>14 mmHg), cardiac index 1.7 L/min/m2 (<2.0 L/min/m2), and SvO2 54% (<60%). What is the recommended INITIAL PAH-specific regimen under ESC/ERS 2022 and WSPH 2024 guidelines?',
    investigations: [
      { label: 'Functional & Biomarker risk', value: 'WHO FC IV, 6MWD 145 m (<165 m), NT-proBNP 3,800 pg/mL (>1,100), recurrent syncope', abnormal: true },
      { label: 'RHC & Echo high-risk markers', value: 'RAP 16 mmHg (>14), CI 1.7 L/min/m2 (<2.0), SvO2 54% (<60%), pericardial effusion', abnormal: true }
    ],
    options: [
      'Initial oral monotherapy with sildenafil 20 mg three times daily alone, reassessing in 12 months',
      'High-dose oral nifedipine 120 mg daily despite negative vasoreactivity testing',
      'Initial triple combination therapy comprising an endothelin receptor antagonist (ERA), a PDE5 inhibitor, AND a continuous intravenous or subcutaneous prostacyclin analogue (epoprostenol or treprostinil), with early lung transplantation referral',
      'Oral macitentan monotherapy combined with high-dose beta-blocker bisoprolol',
      'Routine empirical anticoagulation with apixaban plus oral riociguat combined with sildenafil'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'This patient meets every major HIGH-RISK criterion on the ESC/ERS 2022 / WSPH 2024 3-strata risk model (expected 1-year mortality >20%): WHO FC IV, recurrent syncope, 6MWD <165 m, NT-proBNP >1,100 pg/mL, pericardial effusion, RAP >14 mmHg, cardiac index <2.0 L/min/m2, and SvO2 <60%. In high-risk non-vasoreactive PAH without cardiopulmonary comorbidities, ESC/ERS 2022 and WSPH 2024 guidelines recommend INITIAL TRIPLE COMBINATION THERAPY including an ERA + PDE5i + continuous parenteral (IV/SC) prostacyclin analogue (epoprostenol or treprostinil, Class IIa — with IV epoprostenol remaining the only agent individually shown to reduce mortality in severe PAH), alongside diuretics for RV congestion and early lung transplant centre referral. By contrast, low/intermediate-risk PAH without cardiopulmonary comorbidities starts with upfront DUAL oral combination (ERA + PDE5i, Class I Level B, AMBITION) followed by 3-6 month 4-strata risk reassessment (adding sotatercept or prostacyclin if low risk is not achieved).',
    incorrectOptionExplanations: {
      '0': 'Oral monotherapy in a high-risk WHO FC IV PAH patient with CI 1.7 L/min/m2 carries prohibitive early mortality; monotherapy is reserved ONLY for PAH patients with significant cardiopulmonary comorbidities.',
      '1': 'Calcium-channel blockers are strictly contraindicated in non-vasoreactive PAH and cause lethal systemic hypotension and RV ischaemia.',
      '3': 'Beta-blockers impair RV chronotropic/inotropic compensation in severe PAH and are generally avoided unless compellingly indicated for arrhythmia/CAD.',
      '4': 'Combining a soluble guanylate cyclase stimulator (riociguat) with a PDE5 inhibitor (sildenafil/tadalafil) is strictly CONTRAINDICATED (Class III HARM — PATENT PLUS trial) due to severe refractory hypotension!'
    },
    pathophysiology: 'Severe PAH causes progressive plexiform obliteration of pulmonary arterioles, elevating RV afterload until RV-PA uncoupling, tricuspid annular dilatation, septal bowing (impairing LV preload), pericardial effusion (high RAP impairing venous lymphatic drainage), and low cardiac output ensue.',
    clinicalReasoning: 'Non-vasoreactive Group 1 PAH without cardiopulmonary comorbidities -> calculate baseline 3-strata risk -> HIGH RISK (FC IV, syncope, 6MWD <165, NT-proBNP >1100, CI <2.0, RAP >14, SvO2 <60%, pericardial effusion) -> upfront TRIPLE therapy (ERA + PDE5i + IV/SC prostacyclin) + early lung transplant referral. Bonus rule: NEVER combine PDE5i + riociguat (Class III)!',
    clinicalManagementImplications: 'Initiate continuous IV epoprostenol (or SC/IV treprostinil) via a specialist PH centre alongside oral ERA + PDE5i, optimise RV volume with diuretics, avoid systemic vasodilating anaesthesia, and refer early for lung transplantation evaluation.',
    examinationPearl: 'PAH therapy by baseline risk (no cardiopulmonary comorbidities): Low/Intermediate -> upfront DUAL oral (ERA + PDE5i, AMBITION); High risk (FC IV, CI <2.0, RAP >14, 6MWD <165, pericardial effusion) -> upfront TRIPLE including IV/SC prostacyclin + transplant referral. NEVER combine PDE5i + riociguat (Class III)!',
    commonExaminationTrap: 'Starting oral monotherapy in WHO FC IV high-risk PAH, or combining sildenafil with riociguat (strict Class III contraindication due to profound hypotension).',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'IIa', levelOfEvidence: 'C' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['haemodynamics', 'qbank', 'guidelines']
  })
];
