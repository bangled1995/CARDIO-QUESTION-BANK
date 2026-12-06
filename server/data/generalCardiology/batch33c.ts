import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const BATCH_33C_QUESTIONS: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1626',
    batchId: 'phase-7a-batch-33',
    title: 'Continuous-wave Doppler beam alignment and non-imaging Pedoff interrogation in severe aortic stenosis',
    category: 'Echocardiography principles',
    subcategory: 'Doppler physics and stenotic jet interrogation',
    learningObjective: 'Recognise angle-dependent cosine underestimation of peak transvalvular velocity and apply multi-window Pedoff probe interrogation in aortic stenosis.',
    difficulty: 'Foundation',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '74-year-old man',
    medicalHistory: 'Progressive exertional dyspnoea and mild angina over 8 months; calcific trileaflet aortic valve noted on a community scan.',
    clinicalExamination: 'Slow-rising carotid pulse, absent A2, late-peaking grade 4/6 crescendo-decrescendo murmur radiating to both carotids; BP 126/78 mmHg.',
    clinicalVignette: 'On transthoracic echocardiography from the apical 5-chamber window alone, continuous-wave Doppler records a peak aortic jet velocity of 3.3 m/s and mean gradient of 26 mmHg despite a heavily calcified, immobile valve and normal LV ejection fraction of 62%. The sonographer suspects an eccentric stenotic jet directed anteriorly and rightward.',
    investigations: [
      { label: 'Apical 5-chamber CW Vmax', value: '3.3 m/s (mean gradient 26 mmHg)', abnormal: true },
      { label: 'Valve morphology', value: 'Heavily calcified trileaflet aortic valve with severely restricted cusp opening', abnormal: true },
      { label: 'LV ejection fraction', value: '62% with concentric hypertrophy (IVSd 14 mm)', abnormal: true },
      { label: 'LVOT VTI / diameter', value: '21 cm / 2.1 cm (SVi 40 mL/m2)', abnormal: false }
    ],
    options: [
      'Interrogate the aortic jet from right parasternal and suprasternal windows using a dedicated non-imaging Pedoff continuous-wave probe',
      'Apply angle correction software in the apical 5-chamber view to adjust the 3.3 m/s velocity upward',
      'Switch from continuous-wave Doppler to pulsed-wave Doppler across the aortic valve cusps to eliminate spectral broadening',
      'Accept the apical 5-chamber gradient as definitive moderate aortic stenosis because normal stroke volume excludes underestimation',
      'Increase the colour Doppler Nyquist limit to 100 cm/s to obtain an accurate peak instantaneous pressure gradient'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Doppler velocity measurement depends on the cosine of the intercept angle between the ultrasound beam and blood flow. An intercept angle exceeding 20 degrees significantly underestimates true peak velocity and squares that error in the simplified Bernoulli equation (4v^2). Whenever valve calcification and clinical signs suggest more severe stenosis than the apical signal shows, multi-window interrogation — especially the right parasternal border in right lateral decubitus and suprasternal notch using a small-footprint non-imaging Pedoff continuous-wave probe — is mandatory to align parallel with eccentric jets.',
    incorrectOptionExplanations: {
      '1': 'Angle correction should never be used for valvular continuous-wave Doppler jets because the true three-dimensional direction of an eccentric stenotic jet is unknown and manual correction introduces unpredictable overestimation.',
      '2': 'Pulsed-wave Doppler suffers from aliasing at velocities above ~1.5–2.0 m/s and cannot measure high-velocity stenotic jets across the aortic valve.',
      '3': 'Normal flow (SVi 40 mL/m2) excludes low-flow states, not poor Doppler beam alignment; failing to interrogate the right parasternal window misses severe AS in roughly 15–20% of patients.',
      '4': 'Adjusting the colour Doppler Nyquist limit alters aliasing appearance for qualitative jet visualisation or PISA radius measurement, but cannot derive peak transvalvular pressure gradients.'
    },
    pathophysiology: 'In the Doppler equation, measured velocity equals true velocity multiplied by cos(theta). At a 30-degree intercept angle, cos(30) is 0.866, reducing a true 4.4 m/s jet to 3.8 m/s and dropping the calculated peak gradient from 77 mmHg to 58 mmHg because pressure gradient scales with velocity squared.',
    clinicalReasoning: 'Clinical-echocardiographic discordance (tardus-parvus pulse, absent A2, heavily calcified immobile cusps, normal SVi, yet Vmax only 3.3 m/s) is the classic hallmark of non-parallel Doppler alignment requiring right parasternal Pedoff interrogation.',
    clinicalManagementImplications: 'Always report the highest well-defined modal continuous-wave envelope obtained across apical, right parasternal, suprasternal, and subcostal windows so severe symptomatic aortic stenosis is not misclassified as moderate.',
    examinationPearl: 'In up to 20% of patients with calcific aortic stenosis, the highest and most accurate Vmax is recorded from the right parasternal window with a non-imaging Pedoff probe.',
    commonExaminationTrap: 'Using manual angle correction on valvular CW Doppler or stopping after the apical 5-chamber window when clinical signs point to severe stenosis.',
    guidelineIds: [
      { id: 'ase-eacvi-2017-aortic-stenosis', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['echo', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1627',
    batchId: 'phase-7a-batch-33',
    title: 'Non-invasive estimation of left ventricular filling pressure in persistent atrial fibrillation',
    category: 'Echocardiography principles',
    subcategory: 'Diastolic function assessment in arrhythmia',
    learningObjective: 'Apply validated echocardiographic parameters to identify elevated left atrial pressure when atrial fibrillation eliminates the mitral A wave.',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 100,
    patientDemographics: '71-year-old woman',
    medicalHistory: 'Persistent atrial fibrillation (ventricular rate 76 bpm), hypertension, and exertional breathlessness with preserved LVEF.',
    clinicalExamination: 'Irregularly irregular pulse 76 bpm, BP 134/78 mmHg, clear lungs at rest, trace ankle oedema.',
    clinicalVignette: 'Echocardiography is performed to evaluate for HFpEF. Because the patient is in atrial fibrillation, mitral inflow shows only a monophasic E wave with no A wave, and pulmonary venous Ar duration cannot be measured. Measurements are averaged over 5–10 cardiac cycles with matched preceding RR intervals.',
    investigations: [
      { label: 'LVEF / LV mass index', value: '60% / 108 g/m2', abnormal: true },
      { label: 'Septal E/e\' ratio (averaged)', value: '14.5', abnormal: true },
      { label: 'Mitral E-wave deceleration time', value: '138 ms', abnormal: true },
      { label: 'Isovolumic relaxation time (IVRT)', value: '56 ms', abnormal: true },
      { label: 'Peak TR velocity', value: '3.2 m/s (estimated PASP 46 mmHg)', abnormal: true }
    ],
    options: [
      'Diastolic filling pressure cannot be assessed by echocardiography in atrial fibrillation and requires immediate right heart catheterisation',
      'Elevated left atrial pressure is strongly supported by septal E/e\' >=11, short mitral E deceleration time (<=160 ms), short IVRT (<=65 ms), and elevated TR velocity',
      'Left atrial volume index >34 mL/m2 alone confirms acutely elevated left ventricular filling pressure in persistent atrial fibrillation',
      'Mitral E/A ratio should be estimated from the fibrillatory f waves on ECG to assign grade II versus grade III diastolic dysfunction',
      'Normal LVEF with a short E-wave deceleration time indicates normal compliance and low left atrial pressure'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'In atrial fibrillation, loss of organised atrial contraction eliminates the mitral A wave and pulmonary venous Ar wave, so standard sinus-rhythm E/A algorithms cannot be applied directly. Per ASE diastolic function guidelines, elevated left atrial pressure in AF is reliably identified using averaged measurements (or matched RR cycles) of septal E/e\' (>=11), peak TR velocity (>2.8 m/s), short mitral E deceleration time (<=160 ms), short IVRT (<=65 ms), short pulmonary venous diastolic deceleration time, and reduced LA reservoir strain.',
    incorrectOptionExplanations: {
      '0': 'Echocardiography retains strong diagnostic accuracy for elevated filling pressures in AF when validated AF-specific Doppler and strain parameters are combined over multiple beats.',
      '2': 'Left atrial enlargement occurs directly from chronic atrial fibrillation itself even when LV filling pressures are normal, so LAVI alone lacks specificity for elevated LAP in AF.',
      '3': 'Fibrillatory f waves do not produce an organised transmitral A wave, and E/A grading is invalid in atrial fibrillation.',
      '4': 'A short E-wave deceleration time (<=160 ms) reflects rapid early diastolic pressure equalisation between a high-pressure left atrium and a stiff left ventricle, indicating elevated — not low — filling pressure.'
    },
    pathophysiology: 'High left atrial pressure drives earlier mitral valve opening (shortening IVRT <=65 ms) and steep early transmitral deceleration into a non-compliant left ventricle (shortening E deceleration time <=160 ms), while elevated septal E/e\' reflects increased LA driving pressure relative to impaired myocardial relaxation.',
    clinicalReasoning: 'Concordance of four independent AF-validated indicators (septal E/e\' 14.5, DT 138 ms, IVRT 56 ms, TR velocity 3.2 m/s) establishes high LV filling pressure without needing an A wave.',
    clinicalManagementImplications: 'Confirming elevated filling pressures supports a diagnosis of HFpEF in dyspnoeic patients with AF, guiding decongestion and SGLT2 inhibitor therapy alongside rate or rhythm optimisation.',
    examinationPearl: 'In atrial fibrillation, LAVI loses specificity for elevated filling pressure; rely on septal E/e\' >=11, short IVRT <=65 ms, short DT <=160 ms, TR >2.8 m/s, and LA reservoir strain.',
    commonExaminationTrap: 'Declaring diastolic function indeterminate purely because no A wave exists, or relying solely on LAVI in chronic AF.',
    guidelineIds: [
      { id: 'ase-2025-diastolic-function', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'hfa-esc-2019-hfpef-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['echo', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1628',
    batchId: 'phase-7a-batch-33',
    title: 'CAD-RADS 2.0 modifier N and calcium blooming artefact on coronary CT angiography',
    category: 'Advanced cardiac imaging',
    subcategory: 'Coronary CT angiography interpretation',
    learningObjective: 'Manage non-diagnostic heavily calcified coronary segments (CAD-RADS N) on CCTA appropriately without misinterpreting calcium blooming as proven high-grade stenosis.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 95,
    patientDemographics: '68-year-old man',
    medicalHistory: 'Hypertension, hyperlipidaemia, ex-smoker; intermittent exertional chest tightness climbing two flights of stairs (CCS Class II).',
    clinicalExamination: 'BP 136/80 mmHg, HR 64 bpm, normal cardiac auscultation, no heart failure signs.',
    clinicalVignette: 'Coronary CT angiography is performed as the initial anatomical test. The Agatston coronary artery calcium score is 1,180 AU. Extensive circumferential calcification in the proximal left anterior descending artery causes severe partial-volume blooming artefact that precludes confident luminal grading, while the LCx and RCA show 30% non-obstructive plaque. The report assigns CAD-RADS N / P4.',
    investigations: [
      { label: 'Agatston CAC score', value: '1,180 AU (extensive plaque burden P4)', abnormal: true },
      { label: 'Proximal LAD segment', value: 'Non-diagnostic due to severe circumferential calcium blooming', abnormal: true },
      { label: 'LCx and RCA', value: 'Mild 25–49% non-obstructive calcified plaque', abnormal: true },
      { label: 'Resting ECG / troponin', value: 'Normal sinus rhythm; high-sensitivity troponin normal', abnormal: false }
    ],
    options: [
      'Reassure the patient that normal LCx and RCA segments exclude significant ischaemia and defer further cardiac testing',
      'Repeat the same coronary CT angiogram immediately with a higher intravenous iodinated contrast bolus to penetrate the calcium',
      'Initiate intensive preventive therapy for extensive plaque burden (P4) and perform non-invasive functional stress imaging (stress CMR, stress echo, or PET/SPECT) or invasive angiography if symptoms are refractory',
      'Refer directly for urgent coronary artery bypass grafting because an Agatston score >1,000 AU implies left main equivalent three-vessel obstruction',
      'Assign CAD-RADS 4B automatically whenever proximal LAD calcification prevents luminal visualisation'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Dense coronary calcium causes partial-volume blooming artefact on conventional CCTA, artificially exaggerating luminal narrowing and rendering segments non-diagnostic (CAD-RADS N). Because CAD-RADS N cannot exclude obstructive proximal LAD stenosis, SCCT/ACC/AHA CAD-RADS 2.0 guidelines recommend additional functional stress imaging (or invasive angiography if clinical likelihood/symptoms warrant) to establish ischaemia, while simultaneously acting on the extensive plaque burden (P4) with intensive lipid-lowering and preventive pharmacotherapy.',
    incorrectOptionExplanations: {
      '0': 'A non-diagnostic proximal LAD segment cannot exclude high-risk obstructive disease and must not be dismissed as benign.',
      '1': 'Increasing contrast bolus concentration does not eliminate partial-volume blooming from dense hydroxyapatite calcium and exposes the patient to redundant radiation and contrast.',
      '3': 'High CAC reflects extensive atherosclerotic plaque burden and cardiovascular risk, not guaranteed luminal obstruction requiring CABG.',
      '4': 'CAD-RADS 2.0 explicitly distinguishes non-diagnostic segments (CAD-RADS N or modifier N) from confirmed >=70% stenosis (CAD-RADS 4) to prevent unnecessary invasive revascularisation from blooming overestimation.'
    },
    pathophysiology: 'X-ray beam hardening and partial-volume averaging expand the apparent spatial footprint of dense calcified plaques into the adjacent contrast-filled coronary lumen, reducing CCTA specificity in heavily calcified vessels.',
    clinicalReasoning: 'CAD-RADS N with P4 plaque burden delivers two actionable messages: aggressive secondary-level risk factor control is warranted immediately, and physiological assessment is needed to determine whether the obscured proximal LAD causes ischaemia.',
    clinicalManagementImplications: 'In patients with very high pre-scan calcium scores or CAD-RADS N findings, pivot to functional stress imaging (or photon-counting CT where available / ICA if high-risk refractory angina) rather than repeating conventional CCTA.',
    examinationPearl: 'CAD-RADS 2.0 decouples stenosis severity (0–5 or N) from plaque burden (P1–P4): even when stenosis is non-diagnostic (N), P4 mandates aggressive preventive therapy.',
    commonExaminationTrap: 'Equating severe calcium blooming with confirmed 70–99% stenosis or assuming a repeat conventional CCTA will resolve heavy calcification.',
    guidelineIds: [
      { id: 'scct-acc-aha-2022-cadrads2', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['study-scot-heart-5yr', 'study-promise-2015'],
    relatedModuleLinks: ['ct', 'imaging', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1629',
    batchId: 'phase-7a-batch-33',
    title: 'Myocardial T2* CMR quantification in transfusion-dependent beta-thalassaemia major',
    category: 'Advanced cardiac imaging',
    subcategory: 'Parametric CMR tissue mapping',
    learningObjective: 'Interpret severely reduced myocardial T2* values on CMR and initiate urgent intensified iron chelation despite preserved left ventricular ejection fraction.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Cardiac MRI interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 105,
    patientDemographics: '24-year-old man',
    medicalHistory: 'Transfusion-dependent beta-thalassaemia major receiving red cell transfusions every 3 weeks; suboptimal adherence to oral deferasirox monotherapy over the past 18 months.',
    clinicalExamination: 'Asymptomatic at rest; BP 112/68 mmHg, HR 78 bpm, normal jugular venous pressure, no murmurs or peripheral oedema.',
    clinicalVignette: 'Routine surveillance cardiac MRI with 1.5T multi-echo gradient-echo T2* mapping is performed. Biventricular volumes and systolic function remain completely normal, and serum ferritin is 2,100 ug/L. However, mid-ventricular septal myocardial T2* is severely shortened.',
    investigations: [
      { label: 'Myocardial T2* (1.5T, septal ROI)', value: '7.2 ms (normal >20 ms; severe iron overload <10 ms)', abnormal: true },
      { label: 'LV ejection fraction (CMR)', value: '61% (normal)', abnormal: false },
      { label: 'Liver T2* / LIC', value: '3.5 ms (moderate hepatic siderosis)', abnormal: true },
      { label: 'Serum ferritin', value: '2,100 ug/L', abnormal: true }
    ],
    options: [
      'Continue current deferasirox monotherapy unchanged because LVEF is normal at 61% and repeat CMR in 2 years',
      'Rely on serial serum ferritin and liver T2* alone because hepatic iron accurately tracks myocardial iron clearance',
      'Initiate a beta-blocker and ICD implantation immediately without modifying chelation because T2* <10 ms indicates irreversible myocardial fibrosis',
      'Urgently intensify iron chelation with combined deferoxamine and deferiprone therapy and repeat T2* CMR in 6 months because myocardial T2* <10 ms carries a very high 1-year risk of acute heart failure even with preserved LVEF',
      'Withhold chelation and perform endomyocardial biopsy to confirm myocardial haemosiderosis before changing therapy'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Myocardial T2* <10 ms indicates severe cardiac iron overload and is the strongest independent predictor of imminent heart failure (nearly 50% 1-year risk without treatment escalation) and fatal arrhythmia, even when LVEF is still preserved. Because cardiac iron loading and clearance are poorly correlated with serum ferritin and liver iron, urgent intensification of chelation — classically combined subcutaneous/IV deferoxamine plus oral deferiprone (which uniquely penetrates cardiomyocytes rapidly) — is mandatory and can completely reverse iron cardiomyopathy before systolic decompensation occurs.',
    incorrectOptionExplanations: {
      '0': 'Waiting for LVEF to fall is dangerous; once overt systolic dysfunction develops in iron-overload cardiomyopathy, clinical deterioration can be fulminant.',
      '1': 'Myocardial iron uptake and clearance kinetics differ substantially from hepatic iron; severe cardiac siderosis frequently coexists with modest ferritin or controlled liver iron.',
      '2': 'Iron-overload cardiomyopathy is predominantly reversible with aggressive chelation rather than irreversible scar, and ICD implantation is not indicated for preserved LVEF without sustained ventricular arrhythmias.',
      '4': 'T2* CMR is a validated, non-invasive quantitative standard that directly measures myocardial iron concentration across the septum; invasive biopsy is unnecessary and prone to sampling error.'
    },
    pathophysiology: 'Paramagnetic haemosiderin and ferritin iron deposits create local magnetic field inhomogeneities that accelerate transverse spin-spin dephasing, sharply shortening T2* relaxation time (<20 ms abnormal, <10 ms severe cardiac iron overload) and generating Fenton-reaction oxidative injury.',
    clinicalReasoning: 'Preserved LVEF provides a critical window of reversibility; a septal T2* of 7.2 ms demands immediate chelation escalation and shortened 6-month CMR reassessment.',
    clinicalManagementImplications: 'Routine T2* CMR surveillance has reduced cardiac mortality in thalassaemia major by over 70% by triggering pre-emptive combination chelation prior to LVEF decline.',
    examinationPearl: 'Myocardial T2* thresholds at 1.5T: >20 ms normal, 10–20 ms mild-to-moderate iron overload, <10 ms severe iron overload with high 1-year heart failure risk.',
    commonExaminationTrap: 'Being falsely reassured by a normal LVEF of 61% or assuming liver iron/ferritin levels can substitute for myocardial T2* CMR.',
    guidelineIds: [
      { id: 'scmr-eacvi-2017-mapping-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'scmr-2020-standardized-protocols', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['study-kirk-2009-t2star'],
    relatedModuleLinks: ['cmr', 'imaging', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1630',
    batchId: 'phase-7a-batch-33',
    title: 'Immediate management of an expanding forearm haematoma after transradial angiography',
    category: 'Interventional cardiology',
    subcategory: 'Vascular access complications',
    learningObjective: 'Recognise an expanding transradial forearm haematoma (EASY Grade III–IV) and prevent compartment syndrome using prompt external pressure cuff haemostasis.',
    difficulty: 'Foundation',
    questionType: 'Complication recognition',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '76-year-old woman',
    medicalHistory: 'NSTEMI treated with PCI via right transradial access (6 Fr sheath) after unfractionated heparin and ticagrelor loading.',
    clinicalExamination: 'Two hours post-procedure, the right forearm is visibly swollen and tense proximal to the wrist extending to the elbow (EASY Grade IV); fingers are warm with intact capillary refill but patient reports escalating forearm aching.',
    clinicalVignette: 'The TR compression band at the wrist puncture site is dry with no external oozing, suggesting a small proximal radial side-branch wire perforation during guidewire advancement. The haematoma continues to enlarge over 15 minutes.',
    investigations: [
      { label: 'Forearm haematoma extent', value: 'Tense swelling extending to the elbow (EASY Grade IV)', abnormal: true },
      { label: 'Distal perfusion', value: 'Radial/ulnar oximetry 98%, capillary refill <2 s, intact finger movement', abnormal: false },
      { label: 'Activated clotting time (ACT)', value: '245 seconds', abnormal: true }
    ],
    options: [
      'Deflate the wrist compression band completely and massage the forearm vigorously to disperse the blood',
      'Administer immediate intravenous alteplase to dissolve the forearm thrombus',
      'Elevate the arm alone and reassess in 6 hours because intact distal capillary refill excludes progression',
      'Perform immediate bedside surgical fasciotomy before attempting external compression',
      'Apply immediate external compression with a blood pressure cuff inflated to ~15 mmHg below systolic pressure (or intermittent systolic pressure) over the haematoma with close neurovascular monitoring and reversal/cessation of anticoagulation as clinically safe'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'An expanding proximal forearm haematoma (EASY Grade III–IV) following transradial PCI typically reflects a small radial side-branch perforation by a hydrophilic wire. Prompt application of an external blood pressure cuff (or elastic compression wrap) over the forearm inflated near systolic pressure (commonly 10–15 mmHg below systolic, deflated briefly every 15 minutes while monitoring distal pulse oximetry) tamponades the bleeding vessel and almost always prevents progression to acute compartment syndrome.',
    incorrectOptionExplanations: {
      '0': 'Vigorous massage disrupts clot formation, worsens active arterial extravasation, and increases intracompartmental pressure.',
      '1': 'Thrombolysis is strictly contraindicated and would cause catastrophic bleeding.',
      '2': 'Expectant observation of an actively expanding tense Grade IV haematoma risks rapid progression to compartment syndrome and permanent median/ulnar nerve ischaemia.',
      '3': 'Surgical fasciotomy is reserved for established compartment syndrome (severe pain on passive finger extension, paraesthesia, rising compartment pressure >30 mmHg) refractory to prompt external cuff tamponade.'
    },
    pathophysiology: 'Small radial artery side branches (recurrent radial or palmar branches) can be inadvertently entered and perforated by stiff or polymer-jacketed wires; persistent arterial bleeding within the tight antebrachial fascial compartment rapidly elevates tissue pressure.',
    clinicalReasoning: 'Because the bleeding source is proximal to the wrist band, wrist compression alone fails; controlled forearm blood pressure cuff inflation provides targeted internal tamponade while preserving distal hand monitoring.',
    clinicalManagementImplications: 'Monitor neurovascular status (pain on passive finger stretch, sensory changes, distal oximetry) every 15 minutes; call vascular/hand surgery urgently if compartment syndrome develops despite compression.',
    examinationPearl: 'EASY Grade III–IV transradial forearm haematomas are controlled by inflating a BP cuff directly over the forearm bleeding zone — not by tightening the wrist TR band.',
    commonExaminationTrap: 'Waiting for distal pulses to disappear before intervening (pulselessness is a late sign of compartment syndrome) or focusing only on the wrist puncture band.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    relatedModuleLinks: ['angiography', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1631',
    batchId: 'phase-7a-batch-33',
    title: 'Complex true distal left main bifurcation PCI: upfront DK-Crush versus provisional strategy',
    category: 'Interventional cardiology',
    subcategory: 'Complex bifurcation PCI technique',
    learningObjective: 'Identify DEFINITION criteria for complex true distal left main bifurcations favouring an upfront two-stent DK-Crush strategy with intracoronary imaging guidance.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '64-year-old man',
    medicalHistory: 'Refractory CCS Class III angina; prior severe radiation-induced chest wall fibrosis making him prohibitive risk for sternotomy/CABG after Heart Team review.',
    clinicalExamination: 'BP 128/76 mmHg, HR 62 bpm, normal cardiopulmonary examination.',
    clinicalVignette: 'Coronary angiography demonstrates a true Medina 1,1,1 distal left main bifurcation stenosis involving a large dominant left circumflex artery (reference diameter 3.2 mm). The ostial-to-proximal LCx lesion is heavily calcified with 85% diameter stenosis extending 16 mm into the vessel, and the LAD-LCx bifurcation angle is 75 degrees. IVUS confirms minimal luminal area 3.8 mm2 in the distal left main.',
    investigations: [
      { label: 'Medina classification', value: '1,1,1 true distal left main bifurcation', abnormal: true },
      { label: 'Side branch (LCx) anatomy', value: '3.2 mm reference diameter, 85% stenosis, lesion length 16 mm, calcified', abnormal: true },
      { label: 'Bifurcation angle', value: '75 degrees', abnormal: true },
      { label: 'Heart Team decision', value: 'PCI recommended due to prohibitive sternotomy risk', abnormal: false }
    ],
    options: [
      'Upfront two-stent Double-Kissing (DK) Crush technique guided by IVUS/OCT with mandatory proximal optimisation technique (POT) and final kissing balloon inflation',
      'Provisional single-stent crossover from left main into LAD leaving the 16 mm calcified LCx untreated unless TIMI 0 flow occurs',
      'Balloon angioplasty alone of both branches without stenting to avoid metallic carina layers',
      'Simultaneous kissing stents (SKS) extending into the ascending aorta without intracoronary imaging',
      'Direct stenting of the left main without side-branch protection wire or post-dilatation'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'While provisional single-stent strategy is default for most non-complex bifurcations, true complex distal left main bifurcations meeting DEFINITION criteria (side-branch diameter >=2.5 mm, stenosis >=70%, and side-branch lesion length >=10 mm — here 16 mm and 85% calcified) exhibit superior target lesion failure and lower stent thrombosis with an upfront two-stent DK-Crush strategy (DKCRUSH-V, DEFINITION II) combined with mandatory intracoronary imaging (IVUS/OCT), proximal optimisation (POT), and final kissing balloon inflation per the 18th EBC Consensus.',
    incorrectOptionExplanations: {
      '1': 'Provisional stenting in a large 3.2 mm LCx with a 16 mm calcified 85% lesion carries a high rate of acute side-branch closure, bailout crossover, and higher 1-year target lesion failure compared with planned DK-Crush.',
      '2': 'Plain balloon angioplasty of a calcified distal left main bifurcation carries unacceptably high acute recoil, dissection, and restenosis risk.',
      '3': 'Simultaneous kissing stents create a long metallic neocarina with high thrombosis risk and hinder future re-access; they are discouraged in contemporary EBC guidance.',
      '4': 'Failing to protect a large diseased side branch and omitting POT/imaging in left main PCI violates fundamental bifurcation safety standards.'
    },
    pathophysiology: 'Long (>10 mm), calcified ostial side-branch disease causes plaque and carina shift during main-vessel stenting; double-kissing crush secures side-branch scaffold coverage while the first kiss facilitates reliable second-kiss rewiring and optimal ostial apposition.',
    clinicalReasoning: 'Both vessel calibre (3.2 mm dominant LCx) and lesion length (16 mm, >=10 mm threshold) fulfil complex bifurcation criteria favouring planned DK-Crush under IVUS/OCT guidance.',
    clinicalManagementImplications: 'Intracoronary imaging (IVUS/OCT) is a Class I recommendation for left main and complex bifurcation PCI to verify plaque modification, stent expansion, and complete ostial apposition.',
    examinationPearl: 'Provisional single stent is default for simple bifurcations; upfront DK-Crush shines in complex true distal left main bifurcations (side-branch stenosis >=70% AND lesion length >=10 mm).',
    commonExaminationTrap: 'Applying a rigid provisional-only rule to a large dominant LCx with a 16 mm calcified ostial lesion.',
    guidelineIds: [
      { id: 'ebc-2024-bifurcation-18th', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    trialIds: ['trial-october', 'trial-renovate-complex-pci'],
    relatedModuleLinks: ['angiography', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1632',
    batchId: 'phase-7a-batch-33',
    title: 'Ellis Type III coronary perforation management during rotational atherectomy',
    category: 'Interventional cardiology',
    subcategory: 'Catheterisation laboratory emergencies',
    learningObjective: 'Execute immediate prolonged balloon tamponade, dual-catheter covered stent delivery, and pericardiocentesis while avoiding premature protamine reversal in Ellis Type III coronary perforation.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 110,
    patientDemographics: '73-year-old man',
    medicalHistory: 'Severely calcified proximal LAD stenosis undergoing rotational atherectomy (1.75 mm burr) followed by non-compliant balloon post-dilatation.',
    clinicalExamination: 'Within 60 seconds of high-pressure balloon inflation, BP drops abruptly from 134/78 to 72/44 mmHg with sinus tachycardia 124 bpm and acute chest pain.',
    clinicalVignette: 'Contrast injection shows a frank jet of free-streaming extravasation (diameter >1 mm) pouring directly into the pericardial space (Ellis Type III perforation) at the mid-LAD. Bedside echocardiography confirms rapidly accumulating pericardial effusion with right ventricular diastolic collapse.',
    investigations: [
      { label: 'Angiography', value: 'Ellis Type III perforation with brisk free-streaming contrast jet into pericardium', abnormal: true },
      { label: 'Echocardiography', value: 'Rapidly expanding circumferential effusion with RV diastolic collapse', abnormal: true },
      { label: 'Haemodynamics', value: 'BP 72/44 mmHg, HR 124 bpm, pulsus paradoxus', abnormal: true }
    ],
    options: [
      'Administer full-dose intravenous protamine immediately while the guidewire and deflated balloon remain in the LAD, then observe for spontaneous sealing',
      'Immediately inflate a 1:1 sized compliant balloon at low pressure across the perforation site for prolonged tamponade, perform urgent pericardiocentesis for tamponade, and use a dual-guide ("ping-pong") technique to deliver a covered stent',
      'Withdraw the coronary guidewire completely from the LAD to relieve vessel tension and refer directly for emergency CABG without balloon occlusion',
      'Deploy a standard open-cell drug-eluting stent at 18 atmospheres across the tear to seal the vessel wall',
      'Administer intravenous glycoprotein IIb/IIIa inhibitor to prevent thrombus formation while awaiting pericardiocentesis'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Ellis Type III coronary perforation carries ~20–40% mortality from rapid cardiac tamponade. The immediate life-saving step is instant low-pressure (4–6 atm) 1:1 balloon inflation directly across the perforation site to arrest extravasation, simultaneous emergency pericardiocentesis (with autotransfusion if needed) to reverse tamponade, and preparation of a second arterial access / guide catheter ("ping-pong" technique) to rapidly deliver and deploy a PTFE- or polyurethane-covered stent with minimal interruption of tamponade.',
    incorrectOptionExplanations: {
      '0': 'Full-dose protamine while intravascular hardware (wires, balloons, fresh stents) remains in a low-flow coronary risks catastrophic acute vessel/stent thrombosis; reversal is delayed or avoided until definitive sealing is achieved or used cautiously only if bleeding persists after hardware removal.',
      '2': 'Losing wire access across a Type III perforation eliminates the ability to tamponade or deliver a covered stent and almost guarantees fatal tamponade before surgery can begin.',
      '3': 'Standard open-cell drug-eluting stents have uncovered struts that do not seal a frank arterial wall rupture; a dedicated covered stent is required.',
      '4': 'GP IIb/IIIa inhibitors dramatically worsen arterial haemorrhage and must be stopped immediately if running.'
    },
    pathophysiology: 'Full-thickness laceration of a heavily calcified epicardial coronary artery exposes systemic arterial pressure directly to the low-pressure pericardial sac, causing rapid tamponade and obstructive shock within minutes.',
    clinicalReasoning: 'Time to balloon inflation is measured in seconds: tamponade the leak first, drain the pericardium concurrently, maintain wire access, and seal permanently via ping-pong covered stent delivery.',
    clinicalManagementImplications: 'After covered stent deployment, prolong DAPT (typically >=12 months) and use IVUS/OCT to ensure optimal covered-stent expansion because covered stents have elevated restenosis and thrombosis risk.',
    examinationPearl: 'In Ellis Type III perforation: inflate balloon FIRST (1:1, low pressure), tap the pericardium, use ping-pong dual-guide to deliver a covered stent, and NEVER pull your wire or blindly give full-dose protamine over hardware.',
    commonExaminationTrap: 'Giving full-dose protamine immediately with catheters and wires still inside the coronary artery, causing lethal acute thrombosis.',
    guidelineIds: [
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'eapci-2019-intracoronary-imaging-p2', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['angiography', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1633',
    batchId: 'phase-7a-batch-33',
    title: 'Management of extremely elevated lipoprotein(a) in premature atherosclerotic cardiovascular disease',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Lipoprotein(a) risk stratification and lipid intensification',
    learningObjective: 'Interpret markedly elevated Lp(a) (>180 mg/dL) as an FH-equivalent risk enhancer and intensify global LDL-C lowering and preventive therapy per ESC/EAS 2025.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '46-year-old man',
    medicalHistory: 'No diabetes, non-smoker, normotensive; brother suffered an acute MI at age 43 and father had calcific aortic stenosis requiring SAVR at age 58.',
    clinicalExamination: 'BMI 24.5 kg/m2, BP 118/74 mmHg, no tendon xanthomas, normal cardiac auscultation.',
    clinicalVignette: 'The patient presents for primary prevention screening. Standard fasting lipids appear only mildly elevated on rosuvastatin 10 mg daily, yet his once-in-a-lifetime lipoprotein(a) measurement is extraordinarily high. Coronary artery calcium scoring reveals a CAC score of 310 AU (99th percentile for age).',
    investigations: [
      { label: 'Lipoprotein(a)', value: '215 mg/dL (515 nmol/L; very high risk >180 mg/dL)', abnormal: true },
      { label: 'LDL-C (on rosuvastatin 10 mg)', value: '2.5 mmol/L (97 mg/dL)', abnormal: true },
      { label: 'Coronary artery calcium score', value: '310 AU (99th percentile for age/sex)', abnormal: true },
      { label: 'HbA1c / renal / liver profile', value: 'Normal', abnormal: false }
    ],
    options: [
      'Discontinue rosuvastatin immediately because statins can modestly increase Lp(a) levels by 10–20%',
      'Prescribe high-dose extended-release niacin to lower Lp(a) and reduce major adverse cardiovascular events',
      'Substantially intensify overall LDL-C and global cardiovascular risk reduction (maximally tolerated high-intensity statin plus ezetimibe, and consider a PCSK9 inhibitor) to achieve strict LDL-C targets (<1.4 mmol/L) alongside cascade Lp(a) testing of first-degree relatives',
      'Reassure the patient that Lp(a) is a non-causal biomarker and keep current rosuvastatin 10 mg because LDL-C is below 2.6 mmol/L',
      'Initiate low-dose colchicine and fish oil alone because ApoB-lowering therapy cannot mitigate Lp(a)-associated risk'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'An Lp(a) >180 mg/dL (>430 nmol/L) confers a lifetime ASCVD risk equivalent to heterozygous familial hypercholesterolaemia and strongly accelerates calcific aortic valve stenosis. While dedicated Lp(a)-lowering nucleic acid therapies remain under outcome investigation, ESC/EAS 2025 guidelines emphasise measuring Lp(a) at least once in every adult and responding to extreme elevations (especially with subclinical atherosclerosis CAC 310) by aggressively intensifying overall ApoB/LDL-C lowering (high-intensity statin + ezetimibe, +/- PCSK9i which also lowers Lp(a) ~20–30%) and offering cascade screening to relatives.',
    incorrectOptionExplanations: {
      '0': 'Stopping statins is harmful; although statins may slightly raise measured Lp(a) by ~10%, their profound LDL-C reduction delivers large net absolute cardiovascular risk reduction in high-Lp(a) individuals.',
      '1': 'Despite lowering Lp(a) by ~20–30%, niacin failed to reduce cardiovascular events in AIM-HIGH and HPS2-THRIVE while increasing serious adverse effects and is not recommended.',
      '3': 'Mendelian randomisation establishes Lp(a) as directly causal for ASCVD and aortic stenosis; leaving LDL-C at 2.5 mmol/L in a patient with CAC 310 and Lp(a) 215 mg/dL leaves substantial modifiable residual risk.',
      '4': 'Aggressive LDL-C/ApoB reduction substantially offsets overall lifetime ASCVD risk conferred by elevated Lp(a) and remains the cornerstone of current therapy.'
    },
    pathophysiology: 'Lipoprotein(a) consists of an LDL-like ApoB-100 particle covalently linked to apolipoprotein(a), which carries pro-inflammatory oxidised phospholipids and shares structural homology with plasminogen, promoting atherogenesis, thrombosis, and valve calcification.',
    clinicalReasoning: 'Because >90% of Lp(a) variance is genetically determined (LPA gene), lifestyle changes barely alter it; clinicians must neutralise total modifiable ApoB burden aggressively and screen first-degree relatives.',
    clinicalManagementImplications: 'Also monitor for early calcific aortic valve disease over time, as elevated Lp(a) is one of the strongest causal risk factors for aortic stenosis progression.',
    examinationPearl: 'Lp(a) >180 mg/dL (>430 nmol/L) equals heterozygous FH in lifetime ASCVD risk; NEVER stop a statin over a minor statin-induced Lp(a) rise.',
    commonExaminationTrap: 'Stopping statins due to mild Lp(a) elevation or prescribing niacin despite neutral/harmful outcome trials.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-cholesterol', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['trial-fourier'],
    relatedModuleLinks: ['guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1634',
    batchId: 'phase-7a-batch-33',
    title: 'LDLR-independent therapy with evinacumab in receptor-negative homozygous familial hypercholesterolaemia',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Genetic severe dyslipidaemias',
    learningObjective: 'Explain why PCSK9 inhibitors fail in receptor-negative (null/null) homozygous FH and select LDLR-independent lipid-lowering therapies such as evinacumab and lipoprotein apheresis.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '19-year-old woman',
    medicalHistory: 'Homozygous familial hypercholesterolaemia (HoFH) diagnosed in childhood with cutaneous planar xanthomas, Achilles tendon xanthomas, and mild supravalvular aortic root narrowing.',
    clinicalExamination: 'Corneal arcus, prominent bilateral Achilles and extensor tendon xanthomas, soft grade 2/6 basal systolic ejection murmur; BP 114/70 mmHg.',
    clinicalVignette: 'Genetic testing confirms biallelic receptor-negative (null/null) pathogenic variants in LDLR (<2% residual LDL receptor activity). Despite rosuvastatin 40 mg daily, ezetimibe 10 mg daily, and a 3-month trial of evolocumab 420 mg monthly, her LDL-C remains markedly elevated at 11.4 mmol/L (440 mg/dL).',
    investigations: [
      { label: 'Genetic testing', value: 'Biallelic LDLR null/null variants (<2% residual receptor activity)', abnormal: true },
      { label: 'Untreated / current LDL-C', value: '16.8 mmol/L baseline -> 11.4 mmol/L on rosuvastatin 40 mg + ezetimibe + evolocumab', abnormal: true },
      { label: 'CT coronary & aortic angiogram', value: 'Proximal aortic root calcific atheroma with mild supravalvular narrowing', abnormal: true }
    ],
    options: [
      'Double the evolocumab frequency to weekly injections because higher PCSK9 blockade overcomes complete absence of LDL receptors',
      'Switch evolocumab to inclisiran siRNA because hepatic PCSK9 mRNA silencing acts independently of the LDL receptor',
      'Discontinue ezetimibe and add bempedoic acid monotherapy, which clears plasma LDL independently of LDL receptors',
      'Add an LDLR-independent therapy — evinacumab (ANGPTL3 monoclonal antibody) and/or lomitapide — alongside regular lipoprotein apheresis and continued statin plus ezetimibe',
      'Switch to fibrate monotherapy because PPAR-alpha activation accelerates direct VLDL-to-bile excretion'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'PCSK9 inhibitors (evolocumab, alirocumab, inclisiran) lower LDL-C exclusively by preserving hepatic LDL receptors on the hepatocyte surface. In receptor-negative (null/null) HoFH with virtually zero functional LDL receptors, PCSK9 inhibition produces little to no LDL-C reduction. ESC/EAS 2025 guidelines therefore direct adding LDLR-independent therapies — specifically evinacumab (an anti-ANGPTL3 monoclonal antibody that lowers LDL-C by ~45–50% independently of LDLR via endothelial lipase-mediated VLDL remnant clearance) and/or lomitapide (MTP inhibitor) alongside lipoprotein apheresis.',
    incorrectOptionExplanations: {
      '0': 'Escalating evolocumab dose cannot create LDL receptors where biallelic null mutations eliminate receptor synthesis.',
      '1': 'Inclisiran also depends entirely on functional hepatic LDL receptors to clear circulating LDL particles and is similarly ineffective in null/null HoFH.',
      '2': 'Bempedoic acid inhibits hepatic ATP citrate lyase upstream of HMG-CoA reductase and still relies primarily on upregulation of hepatic LDL receptors for LDL clearance.',
      '4': 'Fibrates predominantly lower triglycerides and provide negligible LDL-C lowering in HoFH.'
    },
    pathophysiology: 'ANGPTL3 normally inhibits lipoprotein lipase and endothelial lipase; blocking ANGPTL3 with evinacumab accelerates VLDL remnant lipolysis and hepatic uptake via LDLR-independent remnant pathways before conversion to LDL, reducing LDL-C by ~47% even in null/null HoFH (ELIPSE HoFH).',
    clinicalReasoning: 'Identifying null/null LDLR genotype immediately explains the non-response to evolocumab and points directly to LDLR-independent mechanisms (evinacumab, lomitapide, lipoprotein apheresis).',
    clinicalManagementImplications: 'Perform regular echocardiographic and CT surveillance for supravalvular aortic stenosis and ostial coronary disease, which progress aggressively in HoFH.',
    examinationPearl: 'Null/null HoFH = zero LDL receptors -> PCSK9i/inclisiran fail -> use LDLR-independent evinacumab (anti-ANGPTL3), lomitapide (MTPi), and lipoprotein apheresis.',
    commonExaminationTrap: 'Switching from a PCSK9 monoclonal antibody to inclisiran in null/null HoFH without realising both require functional LDL receptors.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1635',
    batchId: 'phase-7a-batch-33',
    title: 'Lateralisation and adrenal venous sampling before surgery in primary aldosteronism',
    category: 'Hypertension',
    subcategory: 'Secondary endocrine hypertension',
    learningObjective: 'Perform adrenal venous sampling before adrenalectomy in patients >35 years with confirmed primary aldosteronism rather than relying on adrenal CT alone.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '54-year-old man',
    medicalHistory: 'Resistant hypertension (162/96 mmHg on amlodipine, indapamide, and losartan) with recurrent mild hypokalaemia (K+ 3.2 mmol/L).',
    clinicalExamination: 'BP 158/94 mmHg, HR 72 bpm, no Cushingoid features, no abdominal bruits.',
    clinicalVignette: 'After switching interfering medications to slow-release verapamil and doxazosin and correcting serum potassium, his aldosterone-to-renin ratio is markedly elevated. A seated intravenous saline infusion test confirms autonomous aldosterone hypersecretion (post-saline aldosterone 420 pmol/L). Dedicated adrenal CT reveals a 1.1 cm hypodense nodule in the left adrenal gland and a normal-appearing right adrenal gland. The patient is keen on potentially curative laparoscopic adrenalectomy.',
    investigations: [
      { label: 'Confirmatory seated saline infusion test', value: 'Post-infusion plasma aldosterone 420 pmol/L (confirmed primary aldosteronism)', abnormal: true },
      { label: 'Serum potassium (pre-correction)', value: '3.2 mmol/L', abnormal: true },
      { label: 'Adrenal CT', value: '1.1 cm lipid-rich left adrenal nodule; normal right adrenal gland', abnormal: true }
    ],
    options: [
      'Proceed directly to laparoscopic left adrenalectomy because adrenal CT confirms a unilateral left aldosterone-producing adenoma',
      'Start spironolactone and avoid further testing because adrenalectomy offers no benefit over medical therapy in unilateral disease',
      'Perform a 24-hour urinary fractionated metanephrines assay as the definitive lateralisation test for aldosterone secretion',
      'Repeat the aldosterone-to-renin ratio while on losartan and indapamide to quantify surgical cure probability',
      'Perform bilateral adrenal venous sampling (AVS) to confirm unilateral aldosterone lateralisation before proceeding to adrenalectomy'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'In adults >35 years of age, non-functioning adrenal incidentalomas are increasingly common while aldosterone-producing microadenomas (<1 cm) can be invisible on CT. Adrenal CT misclassifies lateralisation in up to 35–40% of patients with primary aldosteronism, risking removal of the wrong adrenal or futile surgery in bilateral idiopathic hyperplasia. Therefore, both ESC 2024 and AHA/ACC 2025 guidelines recommend bilateral adrenal venous sampling (AVS) prior to surgery in surgical candidates aged >35 years.',
    incorrectOptionExplanations: {
      '0': 'Proceeding directly to surgery based on CT alone in a 54-year-old risks resecting a non-functioning incidentaloma while leaving bilateral hyperplasia or a contralateral microadenoma untreated; bypassing AVS is generally restricted to young patients (<35 years) with florid spontaneous hypokalaemia and a clear >1 cm solitary adenoma.',
      '1': 'Unilateral adrenalectomy cures or markedly improves hypertension and reduces cardiovascular morbidity more effectively than medical MRA therapy when lateralisation is confirmed.',
      '2': 'Urinary/plasma metanephrines screen for phaeochromocytoma, not aldosterone lateralisation.',
      '3': 'ARBs and thiazide diuretics raise renin and cause false-negative ARR results and do not provide lateralisation data.'
    },
    pathophysiology: 'Autonomous zona glomerulosa aldosterone secretion drives epithelial sodium channel (ENaC) sodium reabsorption, volume expansion, kaliuresis, and direct MR-mediated myocardial/vascular fibrosis independent of blood pressure.',
    clinicalReasoning: 'At age 54, a 1.1 cm left adrenal nodule could easily be an incidentaloma coexisting with bilateral adrenal hyperplasia; AVS measuring cortisol-corrected aldosterone gradients definitively proves unilateral hypersecretion.',
    clinicalManagementImplications: 'If AVS confirms unilateral lateralisation, laparoscopic adrenalectomy is recommended; if bilateral secretion is demonstrated, lifelong mineralocorticoid receptor antagonist therapy (spironolactone or eplerenone) is first-line.',
    examinationPearl: 'In primary aldosteronism surgical candidates >35 years old, CT is NOT enough — bilateral adrenal venous sampling (AVS) is required to avoid resecting a non-functioning incidentaloma.',
    commonExaminationTrap: 'Sending a 54-year-old straight for left adrenalectomy based solely on a 1.1 cm CT nodule.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1636',
    batchId: 'phase-7a-batch-33',
    title: 'Renal fibromuscular dysplasia: percutaneous angioplasty without routine stenting and systemic vascular screening',
    category: 'Hypertension',
    subcategory: 'Renovascular hypertension',
    learningObjective: 'Distinguish fibromuscular dysplasia from atherosclerotic renal artery stenosis in selecting balloon angioplasty without routine stenting and mandatory head-to-pelvis vascular screening.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '34-year-old woman',
    medicalHistory: 'New-onset severe hypertension (178/108 mmHg) over 6 months despite amlodipine 10 mg and ramipril 10 mg; non-smoker with normal lipids and occasional pulsatile tinnitus.',
    clinicalExamination: 'BP 174/106 mmHg symmetrically in both arms, high-pitched systolic-diastolic epigastric bruit, normal femoral pulses.',
    clinicalVignette: 'CT renal angiography reveals alternating stenoses and microaneurysms ("string-of-beads" appearance) affecting the mid-to-distal right main renal artery without ostial atherosclerotic plaque. Renal function is normal (eGFR >90 mL/min/1.73 m2).',
    investigations: [
      { label: 'Renal CT angiography', value: 'Mid-to-distal right renal artery multifocal "string-of-beads" medial fibroplasia', abnormal: true },
      { label: 'Renal function / lipids', value: 'eGFR >90 mL/min/1.73 m2; LDL-C 2.1 mmol/L', abnormal: false },
      { label: 'Renal duplex Doppler', value: 'Right renal peak systolic velocity 340 cm/s; tardus-parvus intrarenal waveform', abnormal: true }
    ],
    options: [
      'Percutaneous transluminal renal balloon angioplasty WITHOUT routine stenting, plus one-time head-to-pelvis CT or MR angiography to screen for carotid/cerebral aneurysms and multisite FMD',
      'Medical antihypertensive therapy alone because the CORAL trial proved renal revascularisation offers no benefit in any form of renal artery stenosis',
      'Primary drug-eluting stent implantation across the mid-to-distal right renal artery as first-line therapy to prevent elastic recoil',
      'Bilateral renal denervation as definitive treatment for medial fibroplasia',
      'High-dose corticosteroid and cyclophosphamide induction therapy for large-vessel vasculitis'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Multifocal medial fibroplasia ("string-of-beads" in the mid-to-distal renal artery) is the classic signature of fibromuscular dysplasia (FMD). Unlike atherosclerotic ostial renal artery stenosis (where CORAL/ASTRAL favoured medical therapy), FMD responds dramatically to percutaneous transluminal renal balloon angioplasty alone — often curing hypertension — while stenting is avoided unless flow-limiting dissection or refractory gradient occurs (due to stent kinking/fracture risk in mobile mid-distal segments). Because FMD is systemic with ~10–13% prevalence of intracranial aneurysms, one-time brain-to-pelvis CTA/MRA screening is recommended.',
    incorrectOptionExplanations: {
      '1': 'The CORAL and ASTRAL trials specifically enrolled atherosclerotic renal artery stenosis and explicitly excluded fibromuscular dysplasia, where balloon angioplasty achieves high hypertension cure/control rates.',
      '2': 'Routine stenting in FMD is contraindicated as first-line therapy because webs yield easily to balloon dilatation and stents in the mid-distal renal artery risk fracture and in-stent restenosis.',
      '3': 'Renal denervation does not correct anatomical haemodynamic obstruction from FMD webs and is not indicated.',
      '4': 'FMD is a non-inflammatory, non-atherosclerotic arteriopathy; immunosuppression is ineffective and harmful.'
    },
    pathophysiology: 'Fibroplastic medial dysplasia creates concentric collagenous webs alternating with thinned aneurysmal zones ("string of beads"), reducing renal perfusion pressure, activating the renin-angiotensin-aldosterone axis, and commonly coexisting with cervicocephalic FMD and spontaneous coronary artery dissection (SCAD).',
    clinicalReasoning: 'Young woman + severe recent-onset hypertension + mid-distal string-of-beads + pulsatile tinnitus (clue to carotid FMD) = systemic FMD requiring balloon angioplasty without routine stenting AND brain-to-pelvis screening.',
    clinicalManagementImplications: 'Also counsel female FMD patients regarding the strong association between FMD and spontaneous coronary artery dissection (SCAD) if chest pain ever develops.',
    examinationPearl: 'Atherosclerotic RAS = ostial + medical therapy first (CORAL); Renal FMD = mid-distal "string of beads" + balloon angioplasty WITHOUT stenting + brain-to-pelvis aneurysm screening.',
    commonExaminationTrap: 'Extrapolating the CORAL atherosclerotic trial to FMD or placing a routine stent in a mid-distal FMD renal lesion.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2024-paad', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1637',
    batchId: 'phase-7a-batch-33',
    title: 'Initial screening test and definitive management pathway for chronic thromboembolic pulmonary hypertension (CTEPH)',
    category: 'Pulmonary hypertension',
    subcategory: 'Group 4 pulmonary hypertension',
    learningObjective: 'Select ventilation-perfusion (V/Q) scintigraphy as the highest-sensitivity screening test for CTEPH and refer confirmed cases to a multidisciplinary CTEPH team for pulmonary endarterectomy.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '59-year-old man',
    medicalHistory: 'Unprovoked submassive pulmonary embolism 9 months ago treated with apixaban for 6 months, now presenting with progressive WHO Functional Class III exertional dyspnoea.',
    clinicalExamination: 'Loud P2, mild right ventricular parasternal heave, JVP +4 cm, clear lung fields, oxygen saturation 93% on room air.',
    clinicalVignette: 'Transthoracic echocardiography reveals right ventricular dilatation, TAPSE 14 mm, and peak TR velocity of 3.9 m/s (high echocardiographic probability of pulmonary hypertension). A routine contrast CT pulmonary angiogram (CTPA) performed at a district hospital was reported as showing "no acute central pulmonary emboli."',
    investigations: [
      { label: 'Echocardiography', value: 'TR Vmax 3.9 m/s, RV/LV basal ratio 1.2, D-shaped septum, normal LVEF 60%', abnormal: true },
      { label: 'District CTPA report', value: 'No acute central pulmonary embolism identified', abnormal: false },
      { label: 'Spirometry / lung volumes', value: 'Normal FEV1/FVC and TLC; mild reduction in DLCO', abnormal: true }
    ],
    options: [
      'Exclude Group 4 CTEPH based on the negative district CTPA and initiate empiric ambrisentan plus tadalafil for idiopathic PAH',
      'Perform planar or SPECT ventilation-perfusion (V/Q) lung scintigraphy to screen for mismatched perfusion defects, followed by right heart catheterisation and pulmonary angiography at a specialist CTEPH centre',
      'Restart apixaban for 3 months without further diagnostic workup because chronic dyspnoea reflects routine post-PE deconditioning',
      'Perform a cardiopulmonary exercise test alone to establish operability for pulmonary endarterectomy',
      'Proceed directly to balloon pulmonary angioplasty before confirming pre-capillary haemodynamics or surgical operability'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Ventilation-perfusion (V/Q) scintigraphy remains the Class I screening test of choice to rule out CTEPH (sensitivity ~96–97%, negative predictive value approaching 100%). Standard CTPA interpreted outside expert centres frequently misses organised eccentric chronic webs, bands, and distal subsegmental occlusions. Mismatched segmental/lobar perfusion defects on V/Q mandate referral to an expert CTEPH centre for RHC, selective pulmonary angiography, lifelong anticoagulation, and multidisciplinary assessment for potentially curative surgical pulmonary endarterectomy (PEA).',
    incorrectOptionExplanations: {
      '0': 'A negative non-specialist CTPA does NOT exclude CTEPH; misdiagnosing CTEPH as idiopathic PAH deprives the patient of potentially curative pulmonary endarterectomy.',
      '2': 'High-probability PH with RV failure (TR 3.9 m/s, TAPSE 14 mm) is never benign deconditioning and requires urgent diagnostic classification.',
      '3': 'CPET cannot image pulmonary vascular obstruction or determine surgical operability.',
      '4': 'Surgical pulmonary endarterectomy (PEA) is the treatment of choice for operable CTEPH; balloon pulmonary angioplasty and riociguat are reserved for inoperable disease or persistent/recurrent PH after PEA.'
    },
    pathophysiology: 'Incomplete fibrinolytic resolution of pulmonary thromboemboli leaves fibrotic intravascular webs, bands, and organised occlusions coupled with secondary distal microvasculopathy, progressively elevating pulmonary vascular resistance and causing right ventricular failure.',
    clinicalReasoning: 'Post-PE persistent dyspnoea + high echocardiographic PH probability + "no acute PE" on routine CTPA is the textbook trigger for V/Q scanning so operable CTEPH is never missed.',
    clinicalManagementImplications: 'All CTEPH patients require lifelong therapeutic anticoagulation (historically VKAs preferred especially if antiphospholipid syndrome is present) and assessment by a dedicated multidisciplinary PEA team.',
    examinationPearl: 'A normal V/Q scan virtually rules out CTEPH (sensitivity ~97%), whereas a routine CTPA frequently misses distal chronic organised webs.',
    commonExaminationTrap: 'Accepting a "no acute PE" CTPA report as sufficient to exclude CTEPH.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['haemodynamics', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1638',
    batchId: 'phase-7a-batch-33',
    title: 'Pulmonary veno-occlusive disease (PVOD/PCH): HRCT triad and vasodilator-induced pulmonary oedema',
    category: 'Pulmonary hypertension',
    subcategory: 'Group 1.6 pulmonary veno-occlusive disease',
    learningObjective: 'Diagnose PVOD/PCH from severe hypoxaemia, profoundly reduced DLCO, and classic HRCT triad, and recognise the life-threatening hazard of pulmonary arterial vasodilators.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '31-year-old man',
    medicalHistory: 'Eight months of rapidly progressive dyspnoea and exertional cyanosis; prior alkylating chemotherapy (cyclophosphamide) in adolescence; sister died young with "atypical pulmonary hypertension."',
    clinicalExamination: 'Resting SpO2 87% dropping to 74% on mild walking, mild digital clubbing, loud P2, bibasal fine inspiratory crackles after starting a trial of sildenafil at a local clinic.',
    clinicalVignette: 'Right heart catheterisation confirms severe pre-capillary pulmonary hypertension (mPAP 56 mmHg, PAWP 10 mmHg, PVR 11.2 WU). Pulmonary function testing shows normal spirometry but a profoundly low diffusing capacity (DLCO 28% predicted). Within 48 hours of starting oral sildenafil, he develops acute hypoxic respiratory distress and bilateral alveolar infiltrates. High-resolution chest CT shows smooth interlobular septal thickening, diffuse centrilobular ground-glass nodules, and mediastinal lymphadenopathy.',
    investigations: [
      { label: 'Right heart catheterisation', value: 'mPAP 56 mmHg, PAWP 10 mmHg, PVR 11.2 WU (pre-capillary PH)', abnormal: true },
      { label: 'DLCO', value: '28% predicted (profoundly reduced despite normal FEV1/FVC)', abnormal: true },
      { label: 'High-resolution chest CT', value: 'Smooth interlobular septal thickening, centrilobular ground-glass nodules, mediastinal lymphadenopathy', abnormal: true },
      { label: 'Response to sildenafil', value: 'Acute pulmonary oedema and worsening hypoxaemia', abnormal: true }
    ],
    options: [
      'Idiopathic pulmonary arterial hypertension with high-output cardiac decompensation',
      'Occult heart failure with preserved ejection fraction misclassified due to under-wedged PAWP',
      'Pulmonary veno-occlusive disease / pulmonary capillary haemangiomatosis (PVOD/PCH) requiring immediate cessation of vasodilators, genetic testing for EIF2AK4, and urgent lung transplantation referral',
      'Chronic thromboembolic pulmonary hypertension complicated by reperfusion pulmonary oedema',
      'Eisenmenger syndrome secondary to an unrecognised sinus venosus atrial septal defect'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Pulmonary veno-occlusive disease / pulmonary capillary haemangiomatosis (PVOD/PCH, Group 1.6) causes fibrotic occlusion of small pulmonary venules and capillaries. Despite pre-capillary haemodynamics on RHC (PAWP remains normal <=15 mmHg because wedging reflects larger downstream pulmonary veins), PVOD presents with severe hypoxaemia, markedly reduced DLCO (<40%), the pathognomonic HRCT triad (interlobular septal thickening, centrilobular ground-glass opacities, mediastinal lymphadenopathy), and biallelic EIF2AK4 mutations or alkylating chemotherapy exposure. Standard PAH vasodilators dilate pre-capillary arterioles against fixed post-capillary venular obstruction, triggering potentially fatal acute pulmonary oedema; early lung transplantation referral is mandatory.',
    incorrectOptionExplanations: {
      '0': 'Idiopathic PAH does not produce the HRCT triad, profoundly depressed DLCO (28%), or acute flash pulmonary oedema upon initiating sildenafil.',
      '1': 'HFpEF does not produce severe pre-capillary PVR 11.2 WU with centrilobular ground-glass nodules, mediastinal lymphadenopathy, and autosomal-recessive family history.',
      '3': 'Reperfusion pulmonary oedema occurs after pulmonary endarterectomy or balloon pulmonary angioplasty, not after starting oral sildenafil.',
      '4': 'Eisenmenger syndrome produces a large intracardiac shunt rather than the HRCT interstitial triad and acute sildenafil-induced pulmonary oedema.'
    },
    pathophysiology: 'Fibrous intimal proliferation obliterates small pulmonary venules distal to the capillary bed while sparing larger veins; consequently PAWP reads normal, yet arteriolar vasodilation floods the obstructed capillary bed, elevating transcapillary hydrostatic pressure and causing fulminant alveolar oedema.',
    clinicalReasoning: 'Pre-capillary RHC + DLCO <40% + HRCT triad + alkylating agent exposure / family history + acute oedema on PAH vasodilator = pathognomonic PVOD/PCH (do NOT biopsy — surgical lung biopsy carries prohibitive mortality; test EIF2AK4).',
    clinicalManagementImplications: 'Avoid or discontinue PAH vasodilators, avoid surgical lung biopsy, test for biallelic EIF2AK4 mutations, provide oxygen and cautious diuretics, and list early for bilateral lung transplantation.',
    examinationPearl: 'PVOD/PCH signature: pre-capillary PH (normal PAWP!) + DLCO <40% + HRCT triad (septal lines, centrilobular GGO, lymphadenopathy) + pulmonary oedema on PAH drugs + EIF2AK4 mutation.',
    commonExaminationTrap: 'Assuming a normal PAWP of 10 mmHg excludes pulmonary venous obstruction, or escalating PAH vasodilator therapy when hypoxaemia worsens.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['haemodynamics', 'imaging', 'qbank']
  })
];
