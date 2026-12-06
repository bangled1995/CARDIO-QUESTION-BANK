import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';
import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';

export const GENERAL_CARDIOLOGY_BATCH_24C: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1176',
    batchId: 'phase-7a-batch-24',
    title: 'Quantitative PISA Assessment of Severe Primary Mitral Regurgitation',
    category: 'Echocardiography principles',
    subcategory: 'Valvular regurgitation Doppler quantification',
    learningObjective: 'Calculate effective regurgitant orifice area and regurgitant volume by the PISA method and recognise technical pitfalls in eccentric mitral regurgitation.',
    difficulty: 'Foundation',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 95,
    patientDemographics: '62-year-old man',
    medicalHistory: 'Asymptomatic posterior mitral leaflet flail (P2 scallop) detected after a routine physical examination revealed a loud apical systolic murmur.',
    clinicalExamination: 'BP 126/74 mmHg, HR 68 bpm. Grade 4/6 apical holosystolic murmur radiating anteriorly toward the base.',
    clinicalVignette: 'A 62-year-old man with a flail P2 mitral scallop undergoes comprehensive transthoracic echocardiography. With the colour Doppler baseline shifted downward to an aliasing velocity (Va) of 40 cm/s, the proximal isovelocity surface area (PISA) hemispheric radius (r) measures 1.0 cm. Continuous-wave Doppler across the mitral regurgitant jet yields a peak velocity (Vmax) of 500 cm/s (5.0 m/s) and a regurgitant velocity-time integral (VTI-MR) of 150 cm. Pulmonary venous Doppler demonstrates systolic flow reversal. What are the calculated effective regurgitant orifice area (EROA), regurgitant volume (RVol), and severity grade?',
    investigations: [
      { label: 'PISA Measurements', value: 'Radius r = 1.0 cm at aliasing velocity Va = 40 cm/s', abnormal: true },
      { label: 'CW Doppler MR Jet', value: 'Peak velocity Vmax = 500 cm/s, MR VTI = 150 cm, dense triangular contour', abnormal: true },
      { label: 'Pulmonary Vein Doppler', value: 'Systolic flow reversal in right upper pulmonary vein; vena contracta 0.8 cm', abnormal: true }
    ],
    options: [
      'EROA ~0.50 cm2, Regurgitant Volume ~75 mL -> Severe primary mitral regurgitation',
      'EROA ~0.25 cm2, Regurgitant Volume ~38 mL -> Moderate primary mitral regurgitation',
      'EROA ~0.18 cm2, Regurgitant Volume ~27 mL -> Mild primary mitral regurgitation',
      'EROA ~1.00 cm2, Regurgitant Volume ~150 mL -> Invalid calculation because aliasing velocity must be >100 cm/s',
      'EROA ~0.32 cm2, Regurgitant Volume ~48 mL -> Mild-to-moderate mitral regurgitation'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'By conservation of mass, instantaneous regurgitant flow rate Q = 2 * pi * r^2 * Va = 2 * 3.1416 * (1.0)^2 * 40 = 251.3 mL/s. Dividing by peak MR velocity gives EROA = Q / Vmax = 251.3 / 500 = 0.50 cm2, and multiplying by MR VTI gives Regurgitant Volume = EROA * VTI-MR = 0.503 * 150 = 75.4 mL. Under ASE 2017 and ESC/EACTS 2025 criteria, primary MR with EROA >=0.40 cm2, RVol >=60 mL, vena contracta >=0.7 cm, flail leaflet, and pulmonary vein systolic flow reversal unequivocally defines SEVERE primary mitral regurgitation.',
    incorrectOptionExplanations: {
      '1': 'This error results from forgetting the factor of 2 in the hemispheric surface area formula (2*pi*r^2) or using pi*r^2 instead.',
      '2': 'Both the quantitative PISA calculation (EROA 0.50 cm2, RVol 75 mL) and supporting markers (vena contracta 0.8 cm, systolic pulmonary vein reversal, flail P2) indicate severe, not mild, MR.',
      '3': 'Optimal PISA measurement specifically requires lowering the colour baseline aliasing velocity to 30-40 cm/s to create a well-defined hemisphere; an aliasing velocity >100 cm/s would flatten and underestimate the hemisphere.',
      '4': 'These values reflect an arithmetic error and contradict the unmistakable severe grading markers (flail scallop, VC 0.8 cm, pulmonary vein systolic reversal).'
    },
    pathophysiology: 'As blood accelerates toward a discrete regurgitant orifice, concentric hemispheric isovelocity shells form on the ventricular side; by the continuity principle, flow across the hemispheric shell (2*pi*r^2*Va) equals instantaneous flow through the orifice (EROA * Vmax).',
    clinicalReasoning: 'Remember key PISA pitfalls for board exams: (1) Always check the single-frame assumption—in late-systolic MVP, a single peak-systolic PISA frame OVERESTIMATES total regurgitant volume; (2) In non-circular/elliptical orifices (secondary MR), a single 2D hemispheric PISA UNDERESTIMATES EROA; (3) Always integrate PISA with vena contracta, jet density, pulmonary vein reversal, and LA/LV remodelling.',
    clinicalManagementImplications: 'Quantify LV dimensions (LVESD, LVEF) and pulmonary artery systolic pressure accurately; a flail leaflet with severe primary MR should be evaluated by a Heart Valve Centre for durable surgical mitral valve repair.',
    examinationPearl: 'PISA formulas: Flow Q = 2*pi*r^2*Va; EROA = Q / Vmax; RVol = EROA * VTI-MR. Primary severe MR thresholds: EROA >=0.40 cm2, RVol >=60 mL, VC >=0.7 cm, plus systolic pulmonary vein flow reversal.',
    commonExaminationTrap: 'Using pi*r^2 instead of 2*pi*r^2 (halving EROA) or failing to recognise that single-frame PISA overestimates non-holosystolic late-systolic mitral valve prolapse MR.',
    guidelineIds: [
      { id: 'ase-2017-native-regurgitation', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'echo', 'calculators', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1177',
    batchId: 'phase-7a-batch-24',
    title: 'Multiparametric Right Ventricular Function Assessment After Cardiac Surgery',
    category: 'Echocardiography principles',
    subcategory: 'Right ventricular systolic quantification and strain',
    learningObjective: 'Recognise the pitfall of isolated TAPSE and RV S-prime after pericardiectomy or cardiac surgery and apply multiparametric RV assessment including fractional area change and RV free-wall strain.',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 95,
    patientDemographics: '66-year-old man',
    medicalHistory: 'Underwent uncomplicated elective surgical aortic valve replacement 6 months ago via median sternotomy. Completely asymptomatic, walking 5 km daily without dyspnoea or oedema.',
    clinicalExamination: 'BP 124/74 mmHg, HR 66 bpm. JVP normal, clear lungs, no peripheral oedema, well-healed sternotomy scar.',
    clinicalVignette: 'Six months after uncomplicated SAVR, an asymptomatic 66-year-old man has a routine follow-up transthoracic echocardiogram. The sonographer flags "severe right ventricular systolic dysfunction" solely because tricuspid annular plane systolic excursion (TAPSE) is 12 mm and tissue Doppler RV S\' velocity is 7.5 cm/s. However, RV size is normal, RV fractional area change (FAC) is 44%, 3D RVEF is 54%, and RV free-wall longitudinal strain is -23%. How should his right ventricular systolic function be interpreted?',
    investigations: [
      { label: 'Longitudinal Annular Indices', value: 'TAPSE 12 mm (threshold <17 mm), RV S\' 7.5 cm/s (threshold <9.5 cm/s)', abnormal: true },
      { label: 'Global RV Functional Indices', value: 'RV Fractional Area Change (FAC) 44% (normal >=35%), 3D RVEF 54% (normal >=45%), RV free-wall longitudinal strain -23% (normal more negative than -20%)', abnormal: false },
      { label: 'RV Dimensions & IVC', value: 'Normal RV basal diameter 35 mm, IVC 14 mm with >50% collapse', abnormal: false }
    ],
    options: [
      'True severe RV failure requiring immediate intravenous milrinone and loop diuretic escalation',
      'Preserved global RV systolic function; post-sternotomy pericardial incision alters longitudinal tricuspid annular translation (falsely lowering TAPSE and RV S\'), so FAC, 3D RVEF, and RV free-wall strain accurately confirm normal RV contractility',
      'Acute postoperative right coronary artery occlusion requiring emergency coronary angiography',
      'Severe chronic thromboembolic pulmonary hypertension requiring immediate right heart catheterisation',
      'Constrictive pericarditis confirmed solely by TAPSE <17 mm'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Opening the pericardium during median sternotomy alters RV geometry and tethers/reduces basal longitudinal excursion of the lateral tricuspid annulus, routinely lowering TAPSE (<17 mm) and RV S\' (<9.5 cm/s) for months or permanently—even when global RV ejection fraction and radial/transverse shortening remain completely normal! Per ASE/EACVI 2015 Chamber Quantification and ASE 2025 Right Heart guidelines, global RV function after cardiac surgery must be evaluated multiparametrically using RV FAC (>=35%), 3D RVEF (>=45%), and RV free-wall longitudinal strain (normal more negative than -20%), all of which confirm normal RV function here.',
    incorrectOptionExplanations: {
      '0': 'Inotropes and diuretics are inappropriate in an asymptomatic euvolaemic patient with normal 3D RVEF (54%), FAC (44%), and RV free-wall strain (-23%).',
      '2': 'An asymptomatic patient exercising 5 km daily with normal global RV free-wall strain (-23%) and normal FAC has no evidence of acute RCA infarction.',
      '3': 'Nothing in the vignette suggests pulmonary hypertension (normal RV size, normal IVC, asymptomatic exercise capacity).',
      '4': 'Reduced TAPSE after sternotomy is an expected physiological consequence of pericardiotomy and does NOT diagnose constrictive pericarditis.'
    },
    pathophysiology: 'Loss of intact pericardial restraint after sternotomy shifts RV contraction mechanics from predominantly longitudinal base-to-apex shortening toward compensatory transverse/radial inward contraction, preserving global stroke volume and 3D RVEF despite persistently depressed annular TAPSE and S\'.',
    clinicalReasoning: 'Always verify isolated abnormal TAPSE/S\' against global indices (FAC, 3D RVEF, RV free-wall strain) and clinical volume status—especially in post-cardiac surgery patients, and remember the opposite pitfall too: severe TR can falsely NORMALISE TAPSE by offloading RV afterload into the right atrium!',
    clinicalManagementImplications: 'Reassure the patient and document preserved global RV systolic function based on FAC, 3D RVEF, and RV free-wall strain so subsequent clinicians do not mislabel him with RV failure.',
    examinationPearl: 'After cardiac surgery/pericardiotomy, TAPSE (<17 mm) and RV S\' (<9.5 cm/s) are chronically reduced even when global RV function is completely NORMAL—use RV FAC (>=35%), 3D RVEF (>=45%), and RV free-wall strain to assess true RV contractility.',
    commonExaminationTrap: 'Diagnosing postoperative RV failure based solely on low TAPSE and RV S\' while ignoring normal FAC, 3D RVEF, RV free-wall strain, and asymptomatic clinical status.',
    guidelineIds: [
      { id: 'ase-2025-right-heart-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ase-eacvi-2015-chamber-quantification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'echo', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1178',
    batchId: 'phase-7a-batch-24',
    title: 'Long-Term Prognostic Impact of Coronary CT Angiography in Stable Chest Pain (SCOT-HEART 5-Year)',
    category: 'Advanced cardiac imaging',
    subcategory: 'Coronary CT angiography clinical outcomes',
    learningObjective: 'Interpret 5-year SCOT-HEART outcomes explaining why anatomic coronary CT angiography reduced myocardial infarction compared with standard functional testing alone.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '58-year-old man',
    medicalHistory: 'New-onset intermittent atypical exertional chest discomfort over 3 months. Mildly elevated LDL-C (3.6 mmol/L), ex-smoker, no prior statin or aspirin therapy. Referred to rapid-access chest pain clinic.',
    clinicalExamination: 'BP 132/80 mmHg, HR 70 bpm. Normal cardiovascular examination, resting ECG normal.',
    clinicalVignette: 'A 58-year-old man with low-to-intermediate pre-test likelihood of CAD undergoes coronary CT angiography (CCTA), which reveals non-obstructive (40%) positively remodelled mixed plaque in the proximal LAD and proximal RCA without flow-limiting stenosis (CAD-RADS 2). Based on the 5-year SCOT-HEART randomised trial and 2024 ESC CCS guidelines, why did adding CCTA to standard care significantly reduce fatal and nonfatal myocardial infarction?',
    investigations: [
      { label: 'Coronary CT Angiography', value: 'Non-obstructive 40% mixed calcified/non-calcified plaque in proximal LAD and RCA (CAD-RADS 2), no >=50% stenosis', abnormal: true },
      { label: 'Lipid Profile', value: 'LDL-C 3.6 mmol/L (statin-naive)', abnormal: true },
      { label: 'Resting ECG', value: 'Normal sinus rhythm', abnormal: false }
    ],
    options: [
      'CCTA doubled the rate of urgent prophylactic coronary stenting of 40% non-obstructive plaques',
      'CCTA showed no reduction in myocardial infarction at 5 years and only reduced clinic waiting times',
      'CCTA directly visualises subclinical and non-obstructive coronary atherosclerosis invisible to functional stress tests, prompting targeted initiation of preventive statin and antiplatelet therapy that reduced 5-year CHD death or nonfatal MI by 41% without increasing overall 5-year invasive angiography',
      'CCTA completely replaced all preventive medical therapy once >=50% stenosis was excluded',
      'CCTA reduced MI exclusively by identifying severe left main stenosis in >40% of stable chest pain patients'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'In the SCOT-HEART 5-year follow-up (4,146 patients with suspected angina), adding CCTA to standard care (which largely used exercise ECG) reduced the primary endpoint of death from coronary heart disease or nonfatal myocardial infarction by 41% (2.3% vs 3.9%, HR 0.59, P=0.004)—driven primarily by reduced nonfatal MI—WITHOUT increasing overall 5-year invasive coronary angiography or revascularisation rates. The mechanism was diagnostic clarity: direct visualisation of non-obstructive coronary atherosclerosis triggered significantly higher sustained uptake of preventive statin and antiplatelet therapies that stabilise vulnerable plaques.',
    incorrectOptionExplanations: {
      '0': 'Prophylactic PCI of 40% non-obstructive plaque is inappropriate and did NOT drive SCOT-HEART outcomes; 5-year cumulative invasive angiography and revascularisation rates were virtually identical between arms.',
      '1': 'SCOT-HEART 5-year follow-up showed a highly significant 41% relative reduction in CHD death or nonfatal MI (and sustained benefit at 10 years).',
      '3': 'Excluding obstructive (>=50%) stenosis does NOT mean the coronaries are healthy—non-obstructive plaque accounts for the majority of subsequent MIs and mandates preventive statin therapy!',
      '4': 'Severe left main stenosis is uncommon (<2-5%) in low-to-intermediate risk rapid-access chest pain clinics; the benefit came primarily from identifying and medically treating non-obstructive and obstructive CAD accurately.'
    },
    pathophysiology: 'Functional stress tests detect only flow-limiting epicardial narrowing (>=70% stenosis), missing lipid-rich non-obstructive plaques (30-50%) that frequently rupture to cause acute myocardial infarction; CCTA exposes total plaque burden early so statins can delipidate and thicken fibrous caps.',
    clinicalReasoning: 'Pair SCOT-HEART (CCTA detects non-obstructive plaque -> targeted statins -> 41% lower MI at 5 years) with PROMISE (neutral overall vs functional testing at 2 years, but superior prognostic stratification by plaque burden) and DISCHARGE (lower procedural complications with CCTA-first vs direct ICA). Together they underpin the Class I ESC 2024 CCS recommendation for CCTA in low-to-moderate pre-test likelihood stable chest pain.',
    clinicalManagementImplications: 'Initiate high-intensity statin therapy (targeting LDL-C reduction >=50% and <1.4-1.8 mmol/L depending on overall risk/plaque burden), aggressive smoking/BP/lifestyle modification, and avoid unnecessary invasive angiography in CAD-RADS 2 non-obstructive disease.',
    examinationPearl: 'SCOT-HEART 5-year takeaway: CCTA cuts CHD death/nonfatal MI by 41% NOT by doing more stents, but by visualising non-obstructive plaque invisible to stress testing and driving targeted preventive statin therapy!',
    commonExaminationTrap: 'Reassuring a patient with CAD-RADS 2 (40% non-obstructive plaque on CCTA) that no preventive therapy is needed because there is no flow-limiting stenosis.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'scct-acc-aha-2022-cadrads2', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    trialIds: ['study-scot-heart-5yr', 'study-promise-2015'],
    relatedModuleLinks: ['qbank', 'ct', 'trials', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1179',
    batchId: 'phase-7a-batch-24',
    title: 'Cardiac MRI T2-Star Quantification in Transfusion-Dependent Myocardial Iron Overload',
    category: 'Advanced cardiac imaging',
    subcategory: 'CMR tissue characterisation and T2* mapping',
    learningObjective: 'Interpret myocardial T2* relaxation values on cardiac MRI to stratify acute heart failure risk and guide urgent iron chelation intensification in thalassaemia major.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Cardiac MRI interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 100,
    patientDemographics: '24-year-old man',
    medicalHistory: 'Transfusion-dependent beta-thalassaemia major receiving red cell transfusions every 3 weeks since infancy; admits to poor adherence with oral deferasirox over the past 18 months. Currently asymptomatic with preserved exercise tolerance.',
    clinicalExamination: 'BP 114/68 mmHg, HR 78 bpm. Clear lungs, no peripheral oedema, mild hepatomegaly.',
    clinicalVignette: 'An asymptomatic 24-year-old man with beta-thalassaemia major undergoes surveillance 1.5 T cardiac MRI. His left ventricular ejection fraction is still preserved at 59%, but mid-septal myocardial T2* measures 7.8 ms (normal >20 ms) while liver T2* is 4.1 ms and serum ferritin is 2,900 ug/L. Based on the landmark Kirk et al. (2009) T2* study and SCMR 2020 guidance, what is the clinical significance of myocardial T2* <10 ms and the most appropriate management?',
    investigations: [
      { label: 'Cardiac MRI (1.5 T)', value: 'LVEF 59%, RVEF 56%, mid-septal myocardial T2* = 7.8 ms (severe myocardial iron overload <10 ms)', abnormal: true },
      { label: 'Liver MRI & Ferritin', value: 'Liver T2* = 4.1 ms, serum ferritin 2,900 ug/L', abnormal: true },
      { label: 'ECG', value: 'Sinus rhythm 78 bpm, normal QRS and QTc', abnormal: false }
    ],
    options: [
      'Reassure and repeat CMR in 2 years because preserved LVEF of 59% excludes clinically relevant cardiac siderosis',
      'Perform urgent endomyocardial biopsy to confirm iron deposition before modifying chelation',
      'Myocardial T2* <10 ms indicates only mild iron loading; continue current non-adherent monotherapy unchanged',
      'Myocardial T2* <10 ms signifies severe myocardial iron overload carrying a very high (~47%) 1-year risk of overt heart failure and arrhythmia even with preserved LVEF; initiate immediate intensified combination iron chelation (e.g., deferoxamine plus deferiprone) with close CMR re-evaluation',
      'Serum ferritin alone accurately predicts cardiac iron content, making CMR T2* redundant'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'In the landmark Kirk et al. (2009) multicentre study of 652 thalassaemia major patients, myocardial T2* <10 ms (1.5 T) predicted 98% of patients who developed heart failure within 1 year (relative risk 160; ~47% 1-year incidence of heart failure!) and 83% of serious arrhythmias—even when baseline LVEF is still preserved. Conversely, T2* >20 ms virtually excludes near-term iron-induced heart failure. Immediate intensive chelation (typically combination intravenous/subcutaneous deferoxamine plus oral deferiprone, which penetrates cardiomyocytes rapidly) is mandatory and has reduced UK/global thalassaemia cardiac mortality by >70%.',
    incorrectOptionExplanations: {
      '0': 'LVEF remains preserved until catastrophic late-stage decompensation in cardiac siderosis; waiting for LVEF to fall misses the golden window for reversible chelation.',
      '1': 'CMR T2* is the non-invasive gold standard that is far more reproducible than patchy endomyocardial biopsy, which carries unnecessary perforation risk.',
      '2': 'Myocardial T2* cut-offs are: >20 ms normal, 10-20 ms mild-to-moderate iron overload, and <10 ms SEVERE cardiac iron overload requiring urgent intensive chelation.',
      '4': 'Serum ferritin and liver iron correlate POORLY with cardiac iron because cardiac iron uptake and clearance kinetics differ markedly from hepatic iron.'
    },
    pathophysiology: 'Excess non-transferrin-bound iron enters cardiomyocytes through L-type calcium channels, generating Fenton-reaction free radicals that impair mitochondrial respiration and excitation-contraction coupling; paramagnetic haemosiderin/ferritin creates local magnetic field inhomogeneities that sharply shorten T2* relaxation time.',
    clinicalReasoning: 'Remember that T2* is INVERSELY related to tissue iron concentration: LOWER T2* = MORE IRON! Thresholds at 1.5 T: >20 ms = normal, 10-20 ms = mild/moderate, <10 ms = SEVERE (urgent combined chelation, repeat CMR T2* in 6 months). Note also that myocardial T2* must be measured in the mid-interventricular septum to avoid susceptibility artefacts from cardiac veins and lung interface.',
    clinicalManagementImplications: 'Initiate intensive combination iron chelation (continuous IV/SC deferoxamine plus oral deferiprone with weekly neutrophil monitoring for agranulocytosis), provide adherence support, monitor for arrhythmias, and repeat CMR T2* in 6 months.',
    examinationPearl: 'CMR myocardial T2* (1.5 T) in iron overload: >20 ms = normal, 10-20 ms = mild/moderate, <10 ms = SEVERE iron overload (nearly 50% 1-yr HF risk even if LVEF is still normal!) -> urgent intensified chelation (deferoxamine + deferiprone).',
    commonExaminationTrap: 'Thinking a normal LVEF (59%) or low liver iron excludes imminent iron-induced heart failure when myocardial T2* is <10 ms, or thinking higher T2* means more iron.',
    guidelineIds: [
      { id: 'scmr-2020-standardized-protocols', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'scmr-eacvi-2017-mapping-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['study-kirk-2009-t2star'],
    relatedModuleLinks: ['qbank', 'cmr', 'trials', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1180',
    batchId: 'phase-7a-batch-24',
    title: 'Provisional Single-Stent Strategy and Proximal Optimisation Technique in Coronary Bifurcations',
    category: 'Interventional cardiology',
    subcategory: 'Coronary bifurcation PCI techniques',
    learningObjective: 'Apply European Bifurcation Club 18th consensus principles favouring provisional stenting with proximal optimisation technique for non-complex true coronary bifurcations.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '65-year-old man',
    medicalHistory: 'Limiting CCS Class III angina despite triple antianginal therapy. Normal LVEF (60%).',
    clinicalExamination: 'BP 128/76 mmHg, HR 64 bpm. Normal physical examination.',
    clinicalVignette: 'A 65-year-old man with refractory exertional angina undergoes coronary angiography revealing an 85% stenosis of the mid-LAD (distal reference 3.0 mm, proximal reference 3.5 mm) involving a moderate-sized first diagonal branch (reference diameter 2.5 mm) with a focal 4 mm ostial 60% stenosis (Medina 1,1,1) and no severe calcification. Based on the 18th European Bifurcation Club (EBC 2024) consensus, what is the recommended default PCI strategy?',
    investigations: [
      { label: 'Coronary Angiography', value: 'Medina 1,1,1 mid-LAD / D1 bifurcation; LAD proximal 3.5 mm / distal 3.0 mm; D1 2.5 mm with focal 4 mm ostial 60% non-calcified lesion', abnormal: true },
      { label: 'FFR (LAD)', value: '0.71 across mid-LAD stenosis', abnormal: true }
    ],
    options: [
      'Upfront systematic two-stent simultaneous kissing stenting (SKS) for all Medina 1,1,1 lesions',
      'Plain old balloon angioplasty of the LAD and diagonal without stenting',
      'Mandatory upfront culotte two-stent technique regardless of side-branch lesion length',
      'Size the main-vessel stent strictly to the larger proximal reference diameter (3.5 mm) and omit proximal optimisation',
      'Provisional stepwise single-stent strategy: size the main-vessel stent to the distal reference (3.0 mm), perform mandatory proximal optimisation technique (POT) with a short 3.5 mm non-compliant balloon just proximal to the carina, and treat the side branch only if flow/ischaemia is compromised'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Per the 18th European Bifurcation Club (EBC 2024) consensus, the stepwise PROVISIONAL single-stent technique is the default gold-standard strategy for the vast majority of coronary bifurcations—including simple Medina 1,1,1 lesions with short (<10 mm) non-calcified side-branch ostial disease. The main-vessel stent MUST be sized 1:1 to the DISTAL main-vessel reference (3.0 mm, avoiding distal dissection/carina shift), followed by mandatory Proximal Optimisation Technique (POT) using a short non-compliant balloon sized to the PROXIMAL main-vessel diameter (3.5 mm) positioned just proximal to the carina to ensure proximal apposition and open struts toward the side branch. A second side-branch stent is added ONLY if severe dissection, TIMI <3 flow, or significant ischaemia persists.',
    incorrectOptionExplanations: {
      '0': 'Routine upfront two-stent strategies in non-complex bifurcations increase procedure time, contrast, peri-procedural MI, and stent thrombosis without reducing target lesion failure compared with provisional stenting.',
      '1': 'POBA alone carries unacceptably high acute recoil and restenosis rates in a 3.0-3.5 mm epicardial LAD lesion.',
      '2': 'Upfront two-stent strategies (e.g., DK-crush) are reserved for complex true bifurcations (such as distal left main or large side branches with >=10 mm ostial lesion length/heavy calcification, per DEFINITION criteria), not focal 4 mm diagonal lesions.',
      '3': 'Sizing the main-vessel stent to the larger proximal reference (3.5 mm in a 3.0 mm distal vessel) causes distal edge dissection and pronounced carina shift that acutely jailing/occludes the side branch!'
    },
    pathophysiology: 'Because of Murray\'s/Finet\'s fractal law of arterial branching, the proximal main vessel is always larger than the distal main vessel; sizing the stent to the distal reference prevents distal vessel overstretch and carina shift, while POT restores circular proximal strut apposition against the larger proximal wall.',
    clinicalReasoning: 'Remember the EBC 2024 bifurcation checklist: (1) Default = Provisional single-stent; (2) Size stent to DISTAL MV; (3) Always do POT (short NC balloon sized to PROXIMAL MV, marker right at carina); (4) If SB needs re-crossing, cross through the DISTAL strut cell closest to the carina -> Kissing Balloon Inflation -> final re-POT! Reserve upfront DK-crush for complex true bifurcations (especially complex distal LM with long >=10 mm LCx disease).',
    clinicalManagementImplications: 'Keep a jailed wire in the diagonal during main-vessel stenting to preserve anatomy and facilitate re-crossing if flow drops, and use intracoronary imaging (IVUS/OCT) to verify proximal apposition and distal landing zones.',
    examinationPearl: 'EBC 2024 default bifurcation rule: Provisional single-stent sized to DISTAL main vessel + mandatory POT sized to PROXIMAL main vessel right at the carina; upfront DK-crush is reserved for complex true bifurcations (SB lesion >=10 mm / heavy calcium / complex LM).',
    commonExaminationTrap: 'Sizing the main-vessel stent to the proximal diameter (causing distal dissection and carina shift) or performing routine upfront two-stent PCI for a short 4 mm focal side-branch ostial lesion.',
    guidelineIds: [
      { id: 'ebc-2024-bifurcation-18th', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    relatedModuleLinks: ['qbank', 'angiography', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1181',
    batchId: 'phase-7a-batch-24',
    title: 'Intravascular Imaging Guidance in Complex PCI (RENOVATE-COMPLEX-PCI and ULTIMATE)',
    category: 'Interventional cardiology',
    subcategory: 'Intravascular ultrasound and optical coherence tomography',
    learningObjective: 'Apply contemporary randomised trial evidence (RENOVATE-COMPLEX-PCI, ULTIMATE, IVUS-XPL, OCTOBER) and ESC 2024 Class I guidelines for intravascular imaging in complex PCI.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '70-year-old man',
    medicalHistory: 'Chronic coronary syndrome with limiting CCS Class III angina despite optimal antianginal therapy. Angiography shows a 42 mm heavily calcified distal left main into proximal LAD true bifurcation lesion (SYNTAX score 26); patient declined CABG after Heart Team counselling.',
    clinicalExamination: 'BP 130/76 mmHg, HR 62 bpm. Normal physical exam.',
    clinicalVignette: 'A 70-year-old man with a heavily calcified 42 mm distal left main into proximal LAD bifurcation stenosis is scheduled for complex PCI after Heart Team discussion. Based on RENOVATE-COMPLEX-PCI, ULTIMATE, OCTOBER, and the 2024 ESC Chronic Coronary Syndromes guidelines, what is the clinical impact and guideline class of intravascular imaging (IVUS or OCT) guidance compared with angiography guidance alone?',
    investigations: [
      { label: 'Coronary Angiography', value: 'Complex distal left main true bifurcation extending 42 mm into heavily calcified proximal-mid LAD', abnormal: true },
      { label: 'LVEF & Renal Function', value: 'LVEF 56%, eGFR 68 mL/min/1.73m2', abnormal: false }
    ],
    options: [
      'Intravascular imaging (IVUS or OCT) carries a Class I, Level A recommendation in ESC 2024 CCS for complex PCI (left main, true bifurcations, long lesions), significantly reducing target-vessel failure (cardiac death, target-vessel MI, clinically driven TVR) and stent thrombosis compared with angiography alone',
      'Intravascular imaging reduces contrast volume only and has never demonstrated any reduction in hard clinical endpoints such as cardiac death or target-vessel MI',
      'OCT is strictly superior to IVUS specifically for aorto-ostial left main lesions because OCT requires zero blood clearance',
      'Angiography alone reliably detects stent underexpansion and edge dissections with >95% accuracy, making IVUS Class IIb only',
      'RENOVATE-COMPLEX-PCI showed higher target-vessel failure in the intravascular imaging arm'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Multiple landmark randomised trials—ULTIMATE (all-comers), IVUS-XPL (long lesions), RENOVATE-COMPLEX-PCI (complex lesions including LM, bifurcations, CTO, heavy calcium: 36% reduction in target-vessel failure, 7.7% vs 12.3%, HR 0.64), and OCTOBER (complex bifurcations)—along with updated network meta-analyses showing significant reductions in cardiac death, target-vessel MI, and stent thrombosis—prompted the 2024 ESC Chronic Coronary Syndromes guidelines to upgrade IVUS/OCT guidance for complex PCI (left main, true bifurcations, long lesions) to a Class I, Level A recommendation.',
    incorrectOptionExplanations: {
      '1': 'Both individual trials (ULTIMATE, RENOVATE-COMPLEX-PCI, OCTOBER) and pooled randomised meta-analyses prove significant reductions in target-vessel failure, cardiac death, target-vessel MI, and stent thrombosis.',
      '2': 'OCT requires vigorous contrast flushing to clear red blood cells and therefore struggles with aorto-ostial left main lesions (where blood cannot be flushed proximally); IVUS is specifically preferred over OCT for ostial left main PCI and severe CKD!',
      '3': 'Two-dimensional angiography is merely a luminogram that misses >30-40% of stent underexpansion, malapposition, geographical miss, and major edge dissections.',
      '4': 'RENOVATE-COMPLEX-PCI demonstrated a highly significant 36% LOWER rate of target-vessel failure (7.7% vs 12.3%) in the intravascular imaging arm.'
    },
    pathophysiology: 'Stent underexpansion (small minimal stent area, MSA), landing in lipid-rich plaque edges (geographical miss), and large medial edge dissections are the dominant mechanical drivers of stent thrombosis and restenosis; pre-PCI imaging guides true vessel sizing and calcium modification, while post-PCI imaging verifies optimal expansion (>80-90% reference area; distal LM MSA >=7-8 mm2).',
    clinicalReasoning: 'Remember the IVUS vs OCT exam pearls: both achieve identical clinical outcome gains in non-ostial complex PCI (OCTIVUS), but pick IVUS for (a) aorto-ostial left main lesions (no blood clearance needed) and (b) advanced CKD (zero extra contrast); pick OCT when ultrahigh axial resolution (10-20 um) is needed for thrombus/SCAD/plaque rupture/calcified nodule/stent-strut healing evaluation.',
    clinicalManagementImplications: 'Perform pre-PCI imaging to measure true media-to-media diameter, lesion length, and calcium arc/thickness (guiding IVL/atherectomy), and mandatory post-PCI pullback to confirm optimal MSA and absence of major edge dissection.',
    examinationPearl: 'ESC 2024 CCS upgraded IVUS/OCT to Class I, Level A for complex PCI (LM, true bifurcations, long lesions) based on RENOVATE-COMPLEX-PCI, ULTIMATE, IVUS-XPL, and OCTOBER; choose IVUS over OCT for ostial LM and severe CKD!',
    commonExaminationTrap: 'Selecting OCT for an aorto-ostial left main lesion (impossible to clear blood at the ostium!) or citing outdated Class IIa guidance instead of ESC 2024 Class I, Level A.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'eapci-2018-intracoronary-imaging-p1', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    trialIds: ['trial-renovate-complex-pci', 'trial-ultimate', 'trial-october'],
    relatedModuleLinks: ['qbank', 'angiography', 'trials', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1182',
    batchId: 'phase-7a-batch-24',
    title: 'Emergency Bailout Management of Ellis Type III Coronary Artery Perforation During PCI',
    category: 'Interventional cardiology',
    subcategory: 'Catheterisation laboratory emergencies and complications',
    learningObjective: 'Execute the immediate step-by-step catheterisation laboratory rescue protocol for Ellis Type III coronary artery perforation with impending cardiac tamponade.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 100,
    patientDemographics: '76-year-old woman',
    medicalHistory: 'Underwent PCI to a heavily calcified proximal LAD stenosis with high-pressure non-compliant post-dilatation (22 atm). She is anticoagulated with intravenous unfractionated heparin (ACT 285 seconds) and loaded with aspirin and ticagrelor.',
    clinicalExamination: 'BP abruptly plunges from 134/78 to 72/48 mmHg, HR rises to 124 bpm, diaphoretic with acute chest pain.',
    clinicalVignette: 'Immediately after high-pressure post-dilatation of a calcified proximal LAD stent, contrast injection shows a large free-streaming jet of contrast extravasating directly into the pericardial space (Ellis Type III coronary perforation). Blood pressure falls rapidly to 72/48 mmHg and fluoroscopy shows reduced cardiac border excursion with an expanding pericardial silhouette. The coronary guidewire remains across the perforated segment. What is the single most important IMMEDIATE first step?',
    investigations: [
      { label: 'Coronary Angiogram', value: 'Ellis Type III perforation in proximal LAD with free contrast jet >1 mm streaming into pericardium', abnormal: true },
      { label: 'Haemodynamics', value: 'BP 72/48 mmHg, HR 124 bpm, pulsus paradoxus emerging, ACT 285 seconds', abnormal: true },
      { label: 'Bedside Echo (Cath Lab)', value: 'Rapidly accumulating 16 mm pericardial effusion with right atrial systolic and RV diastolic collapse', abnormal: true }
    ],
    options: [
      'Immediately withdraw the coronary guidewire and guiding catheter from the LAD to relieve vessel irritation',
      'Immediately inflate a 1:1 sized balloon across the perforation site for prolonged low-pressure tamponade while preparing urgent pericardiocentesis and a covered stent (via ping-pong dual guide if needed)',
      'Administer full-dose intravenous protamine immediately BEFORE inflating an occlusive balloon while the guidewire and fresh stent are still unprotected',
      'Inject intracoronary adenosine and nitroglycerin to dilate the perforated proximal LAD',
      'Stop the procedure and send the patient immediately for outpatient cardiac CT'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Ellis Type III coronary perforation (free contrast jet into the pericardium) carries ~15-20% mortality from rapid cardiac tamponade. The absolute FIRST immediate action—within seconds—is to inflate a 1:1 sized semi-compliant balloon at low pressure (4-8 atm) directly across the perforation site over the EXISTING guidewire to halt ongoing intrapericardial haemorrhage, simultaneously mobilising urgent bedside pericardiocentesis (with autotransfusion if severe shock) and preparing a PTFE/polyurethane covered stent (often using a dual-guide "ping-pong" technique to minimise blood leakage during balloon deflation).',
    incorrectOptionExplanations: {
      '0': 'NEVER pull the guidewire across a coronary perforation! Losing wire access makes balloon tamponade and covered stent delivery nearly impossible and is rapidly fatal.',
      '2': 'Administering protamine early while catheters/wires/fresh stent remain inside the coronary tree causes catastrophic acute total thrombosis of the guiding catheter and coronary artery; protamine is reserved cautiously only after haemorrhage control is attempted or as last-resort rescue when bleeding persists despite covered stenting.',
      '3': 'Vasodilators like nitroglycerin worsen hypotension and do nothing to seal a mechanical arterial wall rupture.',
      '4': 'An Ellis Type III perforation with acute tamponade is an immediate life-threatening cath-lab emergency that will cause fatal arrest within minutes if left unsealed.'
    },
    pathophysiology: 'Over-expansion of a stiff eccentric calcified plaque tears through the media and adventitia, allowing systemic arterial pressure to pump blood rapidly into the non-compliant pericardial sac, raising intrapericardial pressure above ventricular filling pressures (acute tamponade).',
    clinicalReasoning: 'Remember the exact Ellis Type III proximal-vessel rescue cascade: (1) KEEP WIRE IN PLACE -> IMMEDIATE 1:1 balloon inflation across rupture (stops bleeding in seconds); (2) Urgent echo-guided pericardiocentesis for tamponade; (3) Deploy COVERED STENT via ping-pong dual-guiding-catheter technique (so balloon stays inflated until the covered stent is ready right at the perforation); (4) Reserve coil/fat/microsphere embolisation for DISTAL wire perforations (where covered stents cannot reach); (5) Avoid premature protamine while equipment is intracoronary!',
    clinicalManagementImplications: 'Monitor closely in CCU with pericardial drain in place for 24 hours, perform serial echo checks for re-accumulation, and maintain dual antiplatelet therapy carefully after covered stent placement (given higher restenosis/thrombosis risk of covered stents) once haemostasis is completely secure.',
    examinationPearl: 'Ellis Type III proximal coronary perforation: (1) NEVER lose wire access -> IMMEDIATE 1:1 balloon tamponade across the leak; (2) Urgent pericardiocentesis; (3) Covered stent (ping-pong dual guide); (4) Avoid premature protamine while equipment is intracoronary!',
    commonExaminationTrap: 'Administering full-dose protamine immediately before balloon tamponade (clotting off the guiding catheter and freshly stented LAD) or pulling the coronary guidewire out.',
    guidelineIds: [
      { id: 'esc-eacts-2018-myocardial-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level C-EO' }
    ],
    relatedModuleLinks: ['qbank', 'angiography', 'echo']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1183',
    batchId: 'phase-7a-batch-24',
    title: 'PCSK9 Inhibitor Escalation in Very High-Risk ASCVD (FOURIER and ESC/EAS 2025)',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Intensive LDL-C lowering and PCSK9 inhibition',
    learningObjective: 'Escalate non-statin lipid-lowering therapy appropriately using PCSK9 inhibitors in very high-risk ASCVD patients not achieving guideline LDL-C targets.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '61-year-old man',
    medicalHistory: 'Prior anterior STEMI 18 months ago and symptomatic carotid artery disease. Adherent to maximally tolerated rosuvastatin 40 mg daily plus ezetimibe 10 mg daily for 4 months without muscle symptoms.',
    clinicalExamination: 'BP 122/74 mmHg, HR 62 bpm. Normal physical exam, no tendon xanthomas.',
    clinicalVignette: 'A 61-year-old man with established polyvascular ASCVD (prior STEMI and carotid stenosis) has a fasting LDL-C of 2.2 mmol/L (85 mg/dL) despite documented adherence to rosuvastatin 40 mg daily plus ezetimibe 10 mg daily. Triglycerides are 1.3 mmol/L and HDL-C is 1.2 mmol/L. According to the FOURIER trial and 2025 ESC/EAS Dyslipidaemias guidelines, what is the most appropriate next step?',
    investigations: [
      { label: 'Fasting Lipid Panel', value: 'LDL-C 2.2 mmol/L (85 mg/dL), HDL-C 1.2 mmol/L, triglycerides 1.3 mmol/L', abnormal: true },
      { label: 'Current Lipid Therapy', value: 'Rosuvastatin 40 mg daily + ezetimibe 10 mg daily (100% adherent)', abnormal: false }
    ],
    options: [
      'Accept LDL-C of 2.2 mmol/L because lowering LDL-C below 1.8 mmol/L increases haemorrhagic stroke and cognitive decline',
      'Add fenofibrate 145 mg daily to further reduce LDL-C below 1.4 mmol/L',
      'Add a PCSK9 monoclonal antibody (evolocumab or alirocumab) to achieve >=50% LDL-C reduction and an LDL-C goal <1.4 mmol/L (<55 mg/dL)',
      'Stop rosuvastatin and switch to bempedoic acid monotherapy',
      'Add high-dose niacin 2 g daily to raise HDL-C and lower LDL-C'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'In very high-risk ASCVD patients (prior MI + carotid disease), ESC/EAS guidelines mandate an LDL-C goal <1.4 mmol/L (<55 mg/dL) AND >=50% reduction from baseline (and ACC/AHA recommends adding non-statin therapy if LDL-C remains >=1.8 mmol/L [>=70 mg/dL]). Adding a PCSK9 monoclonal antibody (evolocumab in FOURIER or alirocumab in ODYSSEY OUTCOMES) lowers LDL-C by a further ~55-60% (here from 2.2 to ~0.9 mmol/L) and carries a Class I, Level A recommendation to significantly reduce MACE (MI, stroke, coronary revascularisation) without excess cognitive adverse events (EBBINGHAUS) or haemorrhagic stroke.',
    incorrectOptionExplanations: {
      '0': 'In FOURIER (and its neurocognitive substudy EBBINGHAUS and FOURIER-OLE), achieving ultra-low LDL-C (<0.5-0.8 mmol/L) continued to reduce cardiovascular events linearly with NO increase in neurocognitive decline or haemorrhagic stroke.',
      '1': 'Fenofibrate lowers triglycerides modestly and has minimal effect on LDL-C; it failed to reduce MACE on top of statins in ACCORD-Lipid and PROMINENT.',
      '3': 'Stopping maximally tolerated rosuvastatin loses substantial baseline LDL-C reduction and clinical protection; bempedoic acid is an add-on or statin-intolerant option (~18-24% LDL-C drop, insufficient alone here).',
      '4': 'Niacin failed to reduce MACE on top of statins in AIM-HIGH and HPS2-THRIVE while increasing infections, bleeding, myopathy, and new-onset diabetes (Class III).'
    },
    pathophysiology: 'PCSK9 binds hepatic LDL receptors and targets them for lysosomal degradation; monoclonal antibodies (evolocumab, alirocumab) or hepatic PCSK9 siRNA (inclisiran) block PCSK9, dramatically increasing surface LDL-receptor recycling and accelerating plasma ApoB/LDL particle clearance.',
    clinicalReasoning: 'Follow the stepwise lipid escalation algorithm cleanly: (1) High-intensity statin; (2) Add ezetimibe (~20% further LDL-C drop); (3) If still above goal (<1.4 mmol/L in very high risk, or <1.0 mmol/L in recurrent events within 2 years!), add PCSK9 inhibitor (~55-60% drop, Class I) — or bempedoic acid/inclisiran as additional evidence-based options.',
    clinicalManagementImplications: 'Repeat fasting lipids 4-8 weeks after starting subcutaneous evolocumab (140 mg every 2 weeks) or alirocumab (75-150 mg every 2 weeks), continue high-intensity statin + ezetimibe backbone, and verify BP/antiplatelet/lifestyle control.',
    examinationPearl: 'Very high-risk ASCVD not at LDL-C <1.4 mmol/L on max statin + ezetimibe -> Add PCSK9 inhibitor (evolocumab/alirocumab, Class I, Level A per FOURIER/ODYSSEY OUTCOMES); ultra-low LDL-C does NOT cause cognitive impairment (EBBINGHAUS)!',
    commonExaminationTrap: 'Withholding PCSK9 inhibition out of unfounded fear that very low LDL-C causes dementia or choosing fenofibrate/niacin instead.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2018-cholesterol', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' }
    ],
    trialIds: ['trial-fourier'],
    relatedModuleLinks: ['qbank', 'trials', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1184',
    batchId: 'phase-7a-batch-24',
    title: 'Clinical Interpretation and Risk Management of Markedly Elevated Lipoprotein(a)',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Lipoprotein(a) and residual atherosclerotic risk',
    learningObjective: 'Interpret elevated lipoprotein(a) levels correctly, recognise its causal links to ASCVD and calcific aortic stenosis, and implement contemporary risk-mitigation therapy.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '48-year-old woman',
    medicalHistory: 'No personal history of diabetes or hypertension, non-smoker. Father died of myocardial infarction at age 49 and paternal aunt required surgical aortic valve replacement at age 61. Baseline untreated LDL-C is 3.3 mmol/L (128 mg/dL).',
    clinicalExamination: 'BP 118/74 mmHg, HR 68 bpm. Normal cardiac exam, BMI 23 kg/m2.',
    clinicalVignette: 'A 48-year-old asymptomatic woman with a strong family history of premature MI and premature calcific aortic stenosis undergoes comprehensive lipid evaluation. Her untreated LDL-C is 3.3 mmol/L, HDL-C 1.6 mmol/L, triglycerides 0.9 mmol/L, and serum lipoprotein(a) [Lp(a)] measures 465 nmol/L (~195 mg/dL; high risk >125 nmol/L / >50 mg/dL). Which statement accurately guides her risk stratification and management?',
    investigations: [
      { label: 'Lipoprotein(a)', value: '465 nmol/L (~195 mg/dL; >430 nmol/L / >180 mg/dL extreme risk)', abnormal: true },
      { label: 'Standard Lipid Profile', value: 'LDL-C 3.3 mmol/L, HDL-C 1.6 mmol/L, triglycerides 0.9 mmol/L', abnormal: true },
      { label: 'Coronary Artery Calcium Score', value: '85 Agatston units (>95th percentile for age and sex)', abnormal: true }
    ],
    options: [
      'Lp(a) levels fluctuate drastically with diet and exercise, so low-fat diet alone will reduce Lp(a) by >60%',
      'Statins reduce serum Lp(a) by 50%, so low-dose pravastatin should be prescribed specifically to normalise Lp(a)',
      'Elevated Lp(a) is strictly a benign laboratory marker with no causal link to myocardial infarction or aortic valve stenosis',
      'Lp(a) is >80-90% genetically determined and causal for both premature ASCVD and calcific aortic valve stenosis; levels >430 nmol/L (>180 mg/dL) confer lifetime ASCVD risk comparable to heterozygous familial hypercholesterolaemia, warranting intensive comprehensive risk-factor and LDL-C lowering (high-intensity statin +/- ezetimibe) and cascade family screening',
      'Oral aspirin 300 mg daily plus high-dose niacin is Class I guideline-recommended as first-line Lp(a)-lowering therapy'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Lipoprotein(a) is an LDL-like particle covalently bound to apolipoprotein(a) that is >80-90% genetically determined by LPA copy-number/sequence variation and is causally linked via Mendelian randomisation to both premature ASCVD (pro-atherogenic, pro-inflammatory oxidised phospholipids, pro-thrombotic homology to plasminogen) and calcific aortic valve stenosis. Under ESC/EAS dyslipidaemia guidelines, Lp(a) should be measured at least once in every adult\'s lifetime; levels >430 nmol/L (>180 mg/dL) carry lifetime ASCVD risk equivalent to untreated heterozygous FH. Because diet and statins do NOT lower Lp(a) (statins may raise Lp(a) slightly by ~10-20%), contemporary management focuses on aggressively lowering total ApoB/LDL-C (high-intensity statin +/- ezetimibe, and PCSK9i if indicated—which modestly lowers Lp(a) by ~20-25% while slashing LDL-C), strict BP/smoking control, and cascade testing of first-degree relatives.',
    incorrectOptionExplanations: {
      '0': 'Lp(a) concentration is >80-90% genetically fixed and barely responds to diet, weight loss, or exercise.',
      '1': 'Statins do NOT reduce Lp(a) (they can mildly increase it by 10-20%), though high-intensity statins are STILL strongly indicated because dramatically lowering overall ApoB/LDL-C substantially reduces total absolute cardiovascular risk!',
      '2': 'Large genetic (Mendelian randomisation) and epidemiological studies prove Lp(a) is an independent CAUSAL risk factor for both premature ASCVD and calcific aortic stenosis.',
      '4': 'Niacin lowers Lp(a) modestly (~20%) but failed to reduce cardiovascular events and increased harm in AIM-HIGH and HPS2-THRIVE (Class III); targeted RNA therapeutics (pelacarsen, olpasiran, lepodisiran) are currently in Phase 3 outcomes trials.'
    },
    pathophysiology: 'Apolipoprotein(a) carries pro-inflammatory oxidised phospholipids directly into arterial intima and aortic valve leaflets (driving valvular interstitial cell osteogenic calcification) while its kringle-IV homology to plasminogen impairs endogenous fibrinolysis.',
    clinicalReasoning: 'Remember that standard LDL-C assays actually include the cholesterol content carried inside Lp(a) particles (~30% of Lp(a) mass), which can make patients with very high Lp(a) appear "statin-hyporesponsive" on standard LDL-C testing. Measure Lp(a) once in every adult (and especially in premature ASCVD, family history, calcific AS, or statin hyporesponse) and report ideally in molar units (nmol/L).',
    clinicalManagementImplications: 'Initiate high-intensity statin therapy targeting aggressive LDL-C reduction (especially given CAC 85 >95th percentile), screen first-degree relatives for Lp(a), monitor clinically for aortic valve sclerosis/stenosis, and avoid niacin.',
    examinationPearl: 'Measure Lp(a) ONCE in every adult\'s lifetime: >125 nmol/L (>50 mg/dL) = high risk; >430 nmol/L (>180 mg/dL) = lifetime ASCVD risk equal to Heterozygous FH! Causal for BOTH ASCVD and calcific aortic stenosis; statins do NOT lower Lp(a) yet remain essential to slash overall ApoB/LDL-C risk.',
    commonExaminationTrap: 'Withholding statins because statins slightly raise Lp(a), or believing diet/statins lower Lp(a) directly.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2018-cholesterol', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' }
    ],
    relatedModuleLinks: ['qbank', 'ct', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1185',
    batchId: 'phase-7a-batch-24',
    title: 'Diagnostic Pathway and Lateralisation in Primary Aldosteronism',
    category: 'Hypertension',
    subcategory: 'Secondary hypertension and primary aldosteronism',
    learningObjective: 'Screen, confirm, and subtype primary aldosteronism accurately, recognising the essential role of adrenal venous sampling before adrenalectomy in older adults.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '54-year-old man',
    medicalHistory: 'Resistant hypertension (home BP 156/94 mmHg) despite amlodipine 10 mg, perindopril 8 mg, and indapamide 2.5 mg daily. Mild spontaneous hypokalaemia (K+ 3.3 mmol/L) noted previously before diuretic initiation.',
    clinicalExamination: 'BP 162/96 mmHg, HR 72 bpm. No Cushingoid features, no abdominal bruit.',
    clinicalVignette: 'A 54-year-old man with resistant hypertension has an elevated aldosterone-to-renin ratio (suppressed plasma renin activity, elevated plasma aldosterone 760 pmol/L) confirmed by a positive intravenous saline suppression test (post-saline aldosterone 380 pmol/L). Adrenal CT demonstrates a 1.3 cm lipid-rich left adrenal nodule and a normal-appearing right adrenal gland. He is keen to consider curative laparoscopic adrenalectomy if appropriate. What is the most appropriate next diagnostic step?',
    investigations: [
      { label: 'Screening ARR (off MRA)', value: 'Plasma aldosterone 760 pmol/L, direct renin <2 mU/L (markedly elevated ARR)', abnormal: true },
      { label: 'Saline Infusion Suppression Test', value: '4-hour post-saline aldosterone 380 pmol/L (positive >277 pmol/L; non-suppressible)', abnormal: true },
      { label: 'Adrenal CT', value: '1.3 cm well-circumscribed left adrenal adenoma (<10 HU); normal right adrenal gland', abnormal: true }
    ],
    options: [
      'Proceed directly to left laparoscopic adrenalectomy based on CT alone because CT lateralisation is 100% accurate at age 54',
      'Exclude primary aldosteronism because serum potassium is currently 3.6 mmol/L on potassium supplements',
      'Perform immediate bilateral adrenalectomy to ensure complete cure',
      'Repeat plasma metanephrines and initiate lifelong alpha-blockade alone',
      'Perform bilateral adrenal venous sampling (AVS) to confirm unilateral aldosterone lateralisation prior to surgery'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Adrenal CT has a 30-40% discordance rate with true functional lateralisation in adults aged >35 years because non-functioning adrenal incidentalomas are common while contralateral microadenomas (<1 cm) or bilateral idiopathic adrenal hyperplasia may be invisible on CT. Therefore, in surgical candidates aged >35 years (here 54 years old) with biochemically confirmed primary aldosteronism, bilateral adrenal venous sampling (AVS) is the gold-standard investigation to distinguish unilateral aldosterone-producing adenoma (cured/dramatically improved by unilateral laparoscopic adrenalectomy) from bilateral adrenal hyperplasia (treated medically with mineralocorticoid receptor antagonist spironolactone/eplerenone).',
    incorrectOptionExplanations: {
      '0': 'Proceeding directly to surgery on CT alone is reasonable ONLY in young patients (<35 years) with florid primary aldosteronism, spontaneous hypokalaemia, and a solitary clear unilateral adenoma >1 cm (where incidentalomas are rare); at age 54, CT alone leads to wrong-sided or unnecessary surgery in over one-third of patients!',
      '1': 'Over 50-70% of patients with primary aldosteronism are NORMOKALAEMIC; normal serum potassium NEVER excludes primary aldosteronism.',
      '2': 'Bilateral adrenalectomy causes lifelong adrenal insufficiency (Addison disease) and is never performed for primary aldosteronism.',
      '3': 'Plasma metanephrines screen for phaeochromocytoma, whereas his non-suppressible aldosterone with suppressed renin has already confirmed primary aldosteronism.'
    },
    pathophysiology: 'Autonomous zona glomerulosa aldosterone secretion activates renal epithelial sodium channels (ENaC), driving volume expansion, renin suppression, potassium/hydrogen wasting, and direct aldosterone-mediated myocardial fibrosis and stroke risk disproportionately higher than essential hypertension at the same BP.',
    clinicalReasoning: 'Follow the exact 4-step primary aldosteronism algorithm: (1) Screen with ARR (remember: ESC 2024 HTN recommends broad ARR screening in ALL confirmed hypertension or resistant HTN/hypokalaemia/incidentaloma; wash out MRAs for 4-6 weeks, use interfering-neutral drugs like verapamil/doxazosin/hydralazine if needed); (2) Confirmatory testing (saline infusion or oral salt loading—skipped only if florid K+ <3.5 + suppressed renin + aldosterone >550 pmol/L); (3) Adrenal CT (exclude rare adrenocortical carcinoma >4 cm); (4) Adrenal Venous Sampling (AVS) if surgical candidate and age >35 yr!',
    clinicalManagementImplications: 'If AVS lateralises to the left adrenal gland, proceed to unilateral laparoscopic adrenalectomy; if bilateral secretion is found (or patient declines surgery), initiate spironolactone or eplerenone (monitoring K+ and renal function).',
    examinationPearl: 'Primary Aldosteronism: Most patients are NORMOKALAEMIC! In surgical candidates >35 years old, NEVER operate on CT alone—perform Adrenal Venous Sampling (AVS) first to exclude a non-functioning incidentaloma!',
    commonExaminationTrap: 'Sending a 54-year-old directly to unilateral adrenalectomy based solely on a 1.3 cm CT nodule without adrenal venous sampling, or excluding primary aldosteronism because serum potassium is normal.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' }
    ],
    relatedModuleLinks: ['qbank', 'ct', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1186',
    batchId: 'phase-7a-batch-24',
    title: 'Controlled Intravenous Blood Pressure Reduction in Malignant Hypertension With Microangiopathy',
    category: 'Hypertension',
    subcategory: 'Hypertensive emergencies and target-organ damage',
    learningObjective: 'Manage malignant hypertension with hypertensive thrombotic microangiopathy safely using titratable intravenous agents while preventing watershed organ hypoperfusion.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '47-year-old man',
    medicalHistory: 'Known hypertension, stopped all medications 6 months ago. Presents with 4 days of severe occipital headache, blurred vision, and nausea. No chest pain or focal limb weakness.',
    clinicalExamination: 'BP 228/138 mmHg (equal in both arms), HR 92 bpm, alert and oriented. Fundoscopy reveals bilateral flame-shaped retinal haemorrhages, cotton-wool spots, and bilateral optic disc swelling (papilloedema). Clear chest, no focal motor deficit.',
    clinicalVignette: 'A 47-year-old man presents with BP 228/138 mmHg (MAP 168 mmHg), blurred vision, bilateral papilloedema with retinal haemorrhages, acute kidney injury (creatinine 224 umol/L), anaemia (Hb 96 g/L), thrombocytopenia (platelets 88 x10^9/L), elevated LDH (890 U/L), undetectable haptoglobin, and schistocytes on blood film. Brain CT excludes haemorrhage. What is the most appropriate immediate blood pressure management?',
    investigations: [
      { label: 'Blood Pressure', value: '228/138 mmHg (MAP 168 mmHg), symmetric in both arms', abnormal: true },
      { label: 'Fundoscopy', value: 'Grade IV hypertensive retinopathy with bilateral papilloedema, flame haemorrhages, cotton-wool spots', abnormal: true },
      { label: 'Haematology & Renal', value: 'Hb 96 g/L, platelets 88 x10^9/L, LDH 890 U/L, schistocytes present (hypertensive TMA), creatinine 224 umol/L', abnormal: true },
      { label: 'Non-Contrast CT Head', value: 'No intracranial haemorrhage or territorial infarct', abnormal: false }
    ],
    options: [
      'Admit to HDU/ICU for continuous arterial monitoring and titratable intravenous labetalol or nicardipine, lowering mean arterial pressure by 20-25% gradually over several hours (avoiding abrupt normalisation)',
      'Administer sublingual immediate-release nifedipine 20 mg to normalise BP to 120/80 mmHg within 30 minutes',
      'Discharge home with oral amlodipine 10 mg daily because CT head excluded stroke',
      'Initiate immediate plasma exchange and withhold antihypertensive therapy until ADAMTS13 returns',
      'Administer intravenous furosemide 120 mg bolus to force brisk diuresis because all malignant hypertension patients are severely volume-overloaded'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Severe hypertension with acute target-organ damage (Grade III/IV retinopathy/malignant hypertension and hypertensive thrombotic microangiopathy with AKI) is a true HYPERTENSIVE EMERGENCY requiring immediate ICU/HDU admission and controlled, titratable intravenous antihypertensive therapy (IV labetalol or IV nicardipine first-line per ESC 2024 HTN and AHA/ACC 2025 HTN guidelines). Because chronic hypertension right-shifts cerebral and renal autoregulation curves, MAP must be lowered cautiously by NO MORE THAN 20-25% over the first several hours (not abruptly normalised!) to prevent catastrophic watershed ischaemic stroke, optic nerve infarction, or worsening renal ischaemia.',
    incorrectOptionExplanations: {
      '1': 'Sublingual immediate-release nifedipine is strictly contraindicated (Class III) in hypertensive emergencies because it produces unpredictable, precipitous hypotension causing watershed cerebral infarction, blindness, and myocardial ischaemia.',
      '2': 'Malignant hypertension with papilloedema, AKI, and thrombotic microangiopathy carries extreme short-term mortality and cannot be discharged on oral therapy alone.',
      '3': 'Hypertensive TMA (typically milder thrombocytopenia ~70-120 and severe AKI with BP >220/130 and papilloedema) responds rapidly to controlled BP reduction—never withhold IV antihypertensives while awaiting ADAMTS13 (check ADAMTS13 to exclude TTP if severe platelets <30 or failure to improve).',
      '4': 'Pressure natriuresis in malignant hypertension frequently leaves patients INTRAVASCULARLY VOLUME DEPLETED with massive secondary RAAS activation; blind high-dose IV loop diuretics can trigger abrupt catastrophic hypotension and renal shutdown.'
    },
    pathophysiology: 'Extreme arteriolar wall stress triggers fibrinoid necrosis of small vessels across the retina, kidneys, and brain, shearing red blood cells (microangiopathic haemolytic anaemia/TMA) and causing pressure-induced natriuresis that paradoxically activates renin-angiotensin vasoconstriction.',
    clinicalReasoning: 'Know the crucial exception table for hypertensive emergencies: (1) Malignant HTN / encephalopathy / TMA -> reduce MAP by 20-25% over several hours (IV labetalol/nicardipine); (2) Acute aortic dissection -> IMMEDIATE SBP <120 mmHg and HR <60 bpm within 20 min (IV esmolol/labetalol first); (3) Acute cardiogenic pulmonary oedema -> IMMEDIATE SBP <140 mmHg (IV nitroglycerin/nitroprusside + loop diuretic); (4) Acute ischaemic stroke -> permissive HTN up to 220/120 (or <185/110 if thrombolysis/thrombectomy)!',
    clinicalManagementImplications: 'Monitor urine output, serial creatinine, LDH/platelets (which recover within days of BP control), screen for secondary causes (renal artery stenosis, primary aldosteronism, phaeochromocytoma) once stabilised, and transition smoothly to multi-drug oral therapy.',
    examinationPearl: 'Malignant HTN + microangiopathic haemolysis (TMA): IV labetalol or nicardipine to cut MAP by 20-25% over several hours; NEVER normalise BP abruptly, NEVER use sublingual nifedipine, and watch for pressure-natriuresis volume depletion!',
    commonExaminationTrap: 'Rapidly normalising BP to 120/80 mmHg in malignant hypertension (precipitating watershed stroke/blindness) or giving blind high-dose furosemide in a pressure-natriuresis volume-depleted patient.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level C-LD' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1187',
    batchId: 'phase-7a-batch-24',
    title: 'Acute Vasoreactivity Testing and Calcium Channel Blocker Therapy in Idiopathic PAH',
    category: 'Pulmonary hypertension',
    subcategory: 'Acute vasoreactivity testing and Sitbon criteria',
    learningObjective: 'Apply the Sitbon criteria for positive acute vasoreactivity testing during right heart catheterisation and identify which pulmonary hypertension subgroups qualify for high-dose calcium channel blocker therapy.',
    difficulty: 'Advanced',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '36-year-old woman',
    medicalHistory: 'Idiopathic pulmonary arterial hypertension (WHO Functional Class II) newly diagnosed after excluding connective tissue disease, HIV, portal hypertension, congenital shunts, left heart disease, lung disease, and CTEPH.',
    clinicalExamination: 'BP 116/72 mmHg, HR 76 bpm, SpO2 97% on air. Loud P2, mild right ventricular heave, no peripheral oedema.',
    clinicalVignette: 'A 36-year-old woman with newly confirmed idiopathic pulmonary arterial hypertension undergoes acute vasoreactivity testing with inhaled nitric oxide (20 ppm) during diagnostic right heart catheterisation. Baseline haemodynamics show mPAP 52 mmHg, PAWP 8 mmHg, cardiac output 4.6 L/min, and PVR 9.6 Wood units. After inhaled nitric oxide, mPAP falls to 34 mmHg, PAWP remains 9 mmHg, and cardiac output increases to 5.4 L/min (PVR 4.6 Wood units). What is the correct interpretation and initial pharmacotherapy?',
    investigations: [
      { label: 'Baseline RHC', value: 'mPAP 52 mmHg, PAWP 8 mmHg, CO 4.6 L/min, PVR 9.6 Wood units', abnormal: true },
      { label: 'Post-Inhaled NO (20 ppm)', value: 'mPAP 34 mmHg (drop of 18 mmHg), PAWP 9 mmHg, CO 5.4 L/min, PVR 4.6 Wood units', abnormal: false },
      { label: 'Aetiologic Workup', value: 'Negative ANA/scl-70, normal V/Q scan, normal spirometry/HRCT, normal LVEF (confirmed IPAH)', abnormal: false }
    ],
    options: [
      'Negative vasoreactivity test because mPAP did not fall below 20 mmHg; initiate upfront intravenous epoprostenol',
      'Positive acute vasoreactivity response (mPAP drop >=10 mmHg to an absolute mPAP <=40 mmHg with unchanged/increased CO); initiate carefully up-titrated high-dose calcium channel blocker therapy (e.g., amlodipine, nifedipine, or diltiazem) and repeat RHC at 3-4 months to confirm sustained long-term response',
      'Positive vasoreactivity test; prescribe low-dose verapamil 40 mg daily because verapamil is the preferred CCB in PAH',
      'Acute vasoreactivity testing should also be performed routinely in all Group 2 (left heart) and Group 4 (CTEPH) patients to guide CCB therapy',
      'Start high-dose calcium channel blocker therapy without ever repeating haemodynamic reassessment'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Per the Sitbon 2005 criteria adopted by ESC/ERS 2022 PH and 2024 WSPH guidelines, a positive acute vasoreactivity test is defined strictly as a reduction in mPAP by >=10 mmHg to reach an absolute value <=40 mmHg WITH unchanged or increased cardiac output (here mPAP fell by 18 mmHg from 52 to 34 mmHg while CO rose from 4.6 to 5.4 L/min). Only ~10% of IPAH/HPAH/drug-induced PAH patients test acutely positive (and ~5% are long-term responders); they receive Class I high-dose calcium channel blocker therapy (nifedipine, diltiazem if resting tachycardia, or amlodipine—NEVER verapamil due to negative inotropy!) with mandatory clinical and repeat RHC reassessment at 3-4 months (confirming WHO FC I-II and near-normal haemodynamics mPAP <30 mmHg, PVR <4 WU) before continuing CCB monotherapy.',
    incorrectOptionExplanations: {
      '0': 'The Sitbon threshold is an absolute mPAP <=40 mmHg (with >=10 mmHg drop and preserved/increased CO), NOT <20 mmHg; she clearly meets positive criteria.',
      '2': 'Verapamil is AVOIDED in PAH because of its pronounced negative inotropic effect on the pressure-loaded right ventricle; high-dose nifedipine, diltiazem (if HR >80 bpm), or amlodipine are used.',
      '3': 'Acute vasoreactivity testing for CCB selection is indicated ONLY in idiopathic, heritable, and drug/toxin-associated PAH (Group 1)—NOT in connective tissue disease PAH (e.g., scleroderma), portopulmonary HTN, Group 2, Group 3, or CTEPH, where empirical CCBs can cause fatal hypotension and RV decompensation!',
      '4': 'Half of acutely vasoreactive patients fail to maintain a durable long-term CCB response; repeat RHC at 3-4 months is mandatory (Class I) to verify sustained haemodynamic normalisation, failing which standard PAH-targeted combination therapy must be initiated.'
    },
    pathophysiology: 'In the rare vasoreactive IPAH endotype, elevated pulmonary vascular resistance is driven predominantly by reversible pulmonary arteriolar smooth muscle vasoconstriction rather than fixed plexiform intimal obliteration, conferring dramatically superior long-term survival (>90% at 5 years) on high-dose CCB therapy.',
    clinicalReasoning: 'Remember all four Sitbon exam traps: (1) ONLY test IPAH, HPAH, or drug/toxin PAH (NOT scleroderma/Group 2/3/4); (2) Test with inhaled NO (or inhaled iloprost / IV epoprostenol—NEVER oral CCBs acutely!); (3) Exact criteria: mPAP drop >=10 mmHg AND absolute mPAP <=40 mmHg AND CO unchanged/increased; (4) Treat with high-dose nifedipine/amlodipine/diltiazem (NO verapamil!) + mandatory repeat RHC at 3-4 months.',
    clinicalManagementImplications: 'Initiate amlodipine or nifedipine (or diltiazem if resting HR >80 bpm) gradually to high tolerated doses, monitor closely for systemic hypotension/oedema, and schedule mandatory repeat clinical + RHC evaluation at 3-4 months.',
    examinationPearl: 'Sitbon acute vasoreactivity test (ONLY in IPAH/HPAH/drug-induced PAH): mPAP drop >=10 mmHg TO <=40 mmHg + unchanged/increased CO -> high-dose nifedipine/amlodipine/diltiazem (NEVER verapamil!) + mandatory repeat RHC at 3-4 months.',
    commonExaminationTrap: 'Starting empirical calcium channel blockers in scleroderma PAH or un-tested PAH (risking fatal RV collapse), choosing verapamil, or skipping the mandatory 3-4 month repeat RHC.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    trialIds: ['study-sitbon-2005-vasoreactivity'],
    relatedModuleLinks: ['qbank', 'haemodynamics', 'trials', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1188',
    batchId: 'phase-7a-batch-24',
    title: 'Recognition and Management Pitfalls of Pulmonary Veno-Occlusive Disease (PVOD)',
    category: 'Pulmonary hypertension',
    subcategory: 'Pulmonary veno-occlusive disease and capillary haemangiomatosis',
    learningObjective: 'Recognise the clinical, diffusion-capacity, and HRCT triad of pulmonary veno-occlusive disease and avoid vasodilator-induced acute pulmonary oedema.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 110,
    patientDemographics: '31-year-old man',
    medicalHistory: 'Prior alkylating chemotherapy (cyclophosphamide) 5 years ago for lymphoma. Presents with rapidly progressive dyspnoea, severe exertional oxygen desaturation, and a diagnosis of "idiopathic PAH" made elsewhere. Three days after starting oral sildenafil and macitentan, he was rushed to the emergency department with acute severe pulmonary oedema and worsening hypoxaemia.',
    clinicalExamination: 'BP 108/66 mmHg, HR 110 bpm, SpO2 84% on 4 L/min oxygen. Bilateral fine basal crackles, digital clubbing, loud P2.',
    clinicalVignette: 'A 31-year-old man with prior cyclophosphamide exposure and severe pre-capillary pulmonary hypertension (RHC: mPAP 56 mmHg, PAWP 10 mmHg, PVR 12.2 Wood units) develops abrupt severe pulmonary oedema and hypoxaemia 72 hours after starting dual oral PAH vasodilators. Pulmonary function tests show normal spirometry (FEV1/FVC 82%) but a profoundly reduced DLCO (34% predicted). High-resolution chest CT demonstrates diffuse centrilobular ground-glass opacities, smooth interlobular septal lines, and mediastinal lymphadenopathy. What is the most likely diagnosis and definitive management priority?',
    investigations: [
      { label: 'Right Heart Catheterisation', value: 'mPAP 56 mmHg, PAWP 10 mmHg (normal!), PVR 12.2 Wood units (pre-capillary PH)', abnormal: true },
      { label: 'Pulmonary Function Tests', value: 'Normal FEV1 and FVC, severely depressed DLCO 34% predicted, resting PaO2 6.8 kPa', abnormal: true },
      { label: 'High-Resolution Chest CT', value: 'Classic triad: centrilobular ground-glass nodules, smooth interlobular septal thickening, and mediastinal lymphadenopathy', abnormal: true }
    ],
    options: [
      'Classic idiopathic PAH; immediately escalate to high-dose intravenous epoprostenol without transplant referral',
      'Occult HFpEF; stop all oxygen and start high-dose beta-blocker therapy',
      'Pulmonary veno-occlusive disease (PVOD / PAH with overt features of venous/capillary involvement); refer immediately for lung transplantation evaluation, stop/withhold aggressive PAH vasodilators, and provide oxygen and diuretics (plus genetic testing for biallelic EIF2AK4 mutations)',
      'Chronic thromboembolic pulmonary hypertension (CTEPH); refer for immediate pulmonary endarterectomy',
      'Surgical open lung biopsy is mandatory before suspecting PVOD'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Pulmonary veno-occlusive disease (PVOD / pulmonary capillary haemangiomatosis, classified within Group 1 PAH with overt features of venous/capillary involvement) is classically triggered by alkylating agents (cyclophosphamide, mitomycin), organic solvents, systemic sclerosis, or autosomal recessive biallelic EIF2AK4 mutations. Even though PAWP is paradoxically NORMAL (because the occlusion is in tiny post-capillary venules downstream of the wedged larger pulmonary artery), selective arteriolar vasodilation with PAH drugs floods obstructed post-capillary venules, precipitating life-threatening acute pulmonary oedema! The non-invasive diagnostic hallmark is severely depressed DLCO (<50%), severe hypoxaemia, and the HRCT triad (centrilobular ground-glass nodules, interlobular septal thickening, mediastinal lymphadenopathy). Because no medical therapy reverses PVOD and prognosis is dismal, IMMEDIATE referral for lung transplantation at diagnosis is Class I recommended.',
    incorrectOptionExplanations: {
      '0': 'Escalating to aggressive IV epoprostenol in PVOD can precipitate fatal acute hydrostatic pulmonary oedema and respiratory arrest.',
      '1': 'PAWP is normal (10 mmHg) with severe pre-capillary PVR (12.2 WU), excluding left-sided HFpEF; beta-blockers can worsen RV failure in severe PH.',
      '3': 'CTEPH shows mismatched wedge-shaped perfusion defects on V/Q scanning and chronic webs/bands on CTPA, not the PVOD septal-line/lymphadenopathy HRCT triad with vasodilator-induced pulmonary oedema.',
      '4': 'Surgical lung biopsy is strictly CONTRAINDICATED in suspected PVOD because of prohibitive perioperative mortality; non-invasive diagnosis (clinical + DLCO <50% + HRCT triad +/- EIF2AK4 genetic testing) is definitive!'
    },
    pathophysiology: 'Fibrous intimal obliteration of small pulmonary venules creates extreme post-capillary resistance while larger pulmonary veins remain patent (explaining normal measured PAWP); arterial vasodilators increase capillary inflow against fixed venular outflow obstruction, surging capillary hydrostatic pressure into fulminant alveolar oedema.',
    clinicalReasoning: 'Whenever a board vignette describes pre-capillary PH (normal PAWP!) + PRIOR ALKYLATING CHEMOTHERAPY (or EIF2AK4) + VERY LOW DLCO (<50%) + HRCT triad (ground-glass nodules, septal lines, mediastinal nodes) + ACUTE PULMONARY OEDEMA after starting PAH vasodilators -> instantly recognise PVOD! Never biopsy; refer urgently for lung transplantation.',
    clinicalManagementImplications: 'Discontinue or strictly restrict PAH vasodilators under expert PH centre supervision, provide supplemental oxygen and loop diuretics, test for biallelic EIF2AK4 mutations (which confirms heritable PVOD non-invasively), and expedite urgent lung transplant listing.',
    examinationPearl: 'PVOD diagnostic tetrad: Pre-capillary PH (NORMAL PAWP!) + Severe hypoxaemia/very low DLCO (<50%) + HRCT triad (centrilobular ground-glass, septal thickening, mediastinal nodes) + Acute pulmonary oedema on PAH vasodilators -> NO lung biopsy; immediate lung transplant referral + EIF2AK4 testing!',
    commonExaminationTrap: 'Assuming normal PAWP (10 mmHg) rules out pulmonary venous obstruction or ordering a surgical lung biopsy (which carries prohibitive mortality in PVOD).',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['qbank', 'haemodynamics', 'ct', 'guidelines']
  })
];
