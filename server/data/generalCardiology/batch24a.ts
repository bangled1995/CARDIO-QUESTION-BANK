import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';
import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';

export const GENERAL_CARDIOLOGY_BATCH_24A: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1151',
    batchId: 'phase-7a-batch-24',
    title: 'Post-Infarction Ventricular Septal Rupture Diagnosis and Stabilisation',
    category: 'Acute coronary syndromes',
    subcategory: 'Mechanical complications of acute myocardial infarction',
    learningObjective: 'Recognise acute post-infarction ventricular septal rupture clinically and haemodynamically and initiate appropriate stabilisation and Heart Team surgical planning.',
    difficulty: 'Foundation',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '73-year-old man',
    medicalHistory: 'Presented late (18 hours after symptom onset) with an extensive anterior STEMI 5 days ago and received delayed PCI to a proximal LAD occlusion. No prior valvular heart disease.',
    clinicalExamination: 'BP 84/52 mmHg, HR 118 bpm, RR 28/min, SpO2 91% on 6 L/min oxygen. New harsh grade 4/6 pansystolic murmur maximal at the left lower sternal border accompanied by a palpable precordial thrill, elevated JVP, and cool extremities.',
    clinicalVignette: 'Five days after a late-presenting anterior STEMI, a 73-year-old man suddenly develops cardiogenic shock, pulmonary congestion, and a loud harsh holosystolic murmur with a palpable parasternal thrill. Right heart catheterisation performed during urgent stabilisation shows right atrial oxygen saturation of 61% and pulmonary artery oxygen saturation of 84%. What is the most likely diagnosis?',
    investigations: [
      { label: 'Bedside Echo (Colour Doppler)', value: '14 mm defect in the apical interventricular septum with turbulent high-velocity left-to-right systolic shunt', abnormal: true },
      { label: 'Oximetry Run', value: 'RA SpO2 61%, RV SpO2 83%, PA SpO2 84% (23% oxygen step-up)', abnormal: true },
      { label: 'Arterial Blood Gas', value: 'pH 7.29, lactate 4.8 mmol/L', abnormal: true },
      { label: 'ECG', value: 'Pathological anterior Q waves with persistent ST elevation in V1-V4', abnormal: true }
    ],
    options: [
      'Post-infarction ventricular septal rupture',
      'Acute posteromedial papillary muscle rupture with severe mitral regurgitation',
      'Subacute left ventricular free wall rupture with cardiac tamponade',
      'Acute right ventricular myocardial infarction without mechanical defect',
      'Acute prosthetic aortic valve dehiscence'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Sudden cardiogenic shock 3 to 7 days after a late-presenting transmural STEMI accompanied by a harsh pansystolic murmur with a palpable left lower sternal thrill, turbulent interventricular colour Doppler jet, and a marked >=7-10% oxygen saturation step-up from the right atrium (61%) to right ventricle/pulmonary artery (83-84%) is diagnostic of post-infarction ventricular septal rupture (VSR).',
    incorrectOptionExplanations: {
      '1': 'Papillary muscle rupture causes a murmur radiating to the axilla (rarely with a sternal thrill), large V-waves on the PAWP tracing, and NO oxygen saturation step-up between the right atrium and right ventricle.',
      '2': 'Free wall rupture produces abrupt electromechanical dissociation or cardiac tamponade (muffled heart sounds, pulsus paradoxus, haemopericardium) without a harsh pansystolic murmur or RV oximetry step-up.',
      '3': 'Isolated RV myocardial infarction presents with hypotension, elevated JVP, and clear lungs without a new holosystolic murmur or left-to-right intracardiac shunt.',
      '4': 'He has no prosthetic valve, and aortic dehiscence produces a diastolic regurgitation murmur rather than a systolic left-to-right ventricular step-up.'
    },
    pathophysiology: 'Coagulative necrosis and neutrophil-mediated collagenolysis weaken the infarcted interventricular septum 3-7 days after transmural MI; rupture creates an acute high-flow left-to-right shunt that causes sudden biventricular failure, pulmonary overcirculation, and systemic hypoperfusion.',
    clinicalReasoning: 'The combination of a precordial thrill (present in ~50% of VSR vs rare in acute MR) and a 23% RA-to-RV oxygen saturation step-up definitively distinguishes VSR from acute papillary muscle rupture. Immediate Heart Team referral is essential: use cautious vasodilators (if BP permits) and intra-aortic balloon pump (or temporary MCS) to reduce LV afterload and shunt fraction as a bridge to urgent surgical repair (or delayed repair only if haemodynamically stable to allow scar maturation).',
    clinicalManagementImplications: 'Avoid aggressive vasoconstrictors alone (which raise SVR and worsen left-to-right shunting), insert IABP/temporary MCS for afterload reduction and stabilisation, and engage cardiac surgery and structural interventional teams urgently.',
    examinationPearl: 'Post-MI new harsh pansystolic murmur + palpable parasternal thrill + >7-10% O2 step-up from RA to RV/PA = Ventricular Septal Rupture (whereas acute papillary muscle rupture gives giant PAWP V-waves without an O2 step-up).',
    commonExaminationTrap: 'Confusing post-MI ventricular septal rupture with papillary muscle rupture despite the palpable parasternal thrill and large RA-to-RV oxygen saturation step-up.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C-LD' }
    ],
    relatedModuleLinks: ['qbank', 'echo', 'haemodynamics', 'cases']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1152',
    batchId: 'phase-7a-batch-24',
    title: 'Ticagrelor Monotherapy De-Escalation After Complex PCI (TWILIGHT)',
    category: 'Acute coronary syndromes',
    subcategory: 'Antiplatelet de-escalation and bleeding reduction',
    learningObjective: 'Apply evidence from TWILIGHT and contemporary ACS guidelines to select P2Y12 inhibitor monotherapy after 3 months of event-free dual antiplatelet therapy.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '69-year-old woman',
    medicalHistory: 'Underwent complex drug-eluting stent PCI to a calcified proximal LAD bifurcation for NSTEMI 3 months ago. Also has diabetes mellitus, Stage 3a CKD (eGFR 52 mL/min/1.73m2), and mild normocytic anaemia (Hb 108 g/L). Event-free on aspirin 75 mg daily plus ticagrelor 90 mg twice daily.',
    clinicalExamination: 'BP 126/74 mmHg, HR 68 bpm. No angina, no overt bleeding, but reports extensive spontaneous bruising on her forearms and legs.',
    clinicalVignette: 'A 69-year-old woman who underwent complex DES PCI for NSTEMI 3 months ago attends follow-up. She has remained free from ischaemic or major bleeding events on aspirin plus ticagrelor, though she has mild chronic anaemia and significant nuisance bruising. Based on the TWILIGHT trial and 2023 ESC / 2025 ACC/AHA ACS guidelines, what is the most appropriate evidence-based antithrombotic strategy to reduce bleeding without increasing ischaemic events?',
    investigations: [
      { label: 'Full Blood Count', value: 'Hb 108 g/L (stable), platelets 236 x10^9/L', abnormal: true },
      { label: 'Renal Function', value: 'eGFR 52 mL/min/1.73m2', abnormal: true },
      { label: 'PCI Record', value: 'Two overlapping 2nd-generation DES in proximal LAD bifurcation, IVUS-optimised', abnormal: false },
      { label: 'Echocardiogram', value: 'LVEF 54%, no thrombus', abnormal: false }
    ],
    options: [
      'Stop ticagrelor at 3 months and continue aspirin monotherapy alone',
      'Discontinue aspirin at 3 months and continue ticagrelor 90 mg twice daily monotherapy through 12 months',
      'Continue full-dose aspirin plus ticagrelor and add low-dose rivaroxaban 2.5 mg twice daily immediately',
      'Stop all antiplatelet therapy at 3 months because modern drug-eluting stents fully endothelialise by 90 days',
      'Switch to warfarin targeting INR 2.0-3.0 without antiplatelet therapy'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'In the TWILIGHT trial of high-risk patients undergoing PCI who completed 3 months of event-free DAPT with ticagrelor plus aspirin, stopping aspirin and continuing ticagrelor monotherapy reduced clinically relevant BARC 2, 3, or 5 bleeding by 44% (4.0% vs 7.1%) without any increase in all-cause death, myocardial infarction, or stroke (including in complex PCI and NSTE-ACS subgroups). Both ESC 2023 (Class IIa) and ACC/AHA 2025 (Class I for ticagrelor monotherapy >=1-3 months post-PCI) endorse this bleeding-reduction strategy.',
    incorrectOptionExplanations: {
      '0': 'Dropping the potent P2Y12 inhibitor in favour of aspirin monotherapy at 3 months after complex ACS PCI is inferior to P2Y12 inhibitor monotherapy and carries higher early stent thrombosis/MI risk unless strict HBR criteria necessitate ultra-short DAPT.',
      '2': 'Adding rivaroxaban to full DAPT ("triple therapy" without AF) markedly increases major and fatal bleeding and is contraindicated.',
      '3': 'Stopping all antiplatelet therapy 3 months after NSTEMI PCI carries catastrophic risk of stent thrombosis and recurrent MI.',
      '4': 'Warfarin alone provides inadequate protection against platelet-driven coronary stent thrombosis.'
    },
    pathophysiology: 'Potent P2Y12 blockade (ticagrelor) inhibits ADP-mediated platelet amplification and partially attenuates thromboxane-dependent aggregation, rendering concomitant aspirin redundant after the initial high-risk post-PCI period while aspirin continues to injure gastric mucosa via COX-1 inhibition.',
    clinicalReasoning: 'The key distinction between de-escalation strategies is knowing WHICH drug to drop: TWILIGHT (and TICO/ULTIMATE-DAPT) dropped ASPIRIN and kept TICAGRELOR monotherapy at 1-3 months, slashing bleeding nearly in half while preserving full ischaemic protection even after complex bifurcation PCI.',
    clinicalManagementImplications: 'Continue proton-pump inhibitor gastroprotection if bleeding risk persists, counsel strictly on twice-daily ticagrelor adherence (avoiding missed doses), and re-evaluate long-term secondary prevention single antiplatelet therapy at 12 months.',
    examinationPearl: 'TWILIGHT: After 3 months of event-free DAPT post-PCI, dropping ASPIRIN and continuing TICAGRELOR monotherapy cuts BARC 2/3/5 bleeding by 44% with zero excess ischaemic risk—even in complex PCI.',
    commonExaminationTrap: 'Stopping ticagrelor instead of aspirin at 3 months after complex NSTEMI PCI, misremembering which agent TWILIGHT discontinued.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    trialIds: ['trial-twilight'],
    relatedModuleLinks: ['qbank', 'trials', 'angiography', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1153',
    batchId: 'phase-7a-batch-24',
    title: 'Wellens Syndrome Type A and B ECG Recognition and Stress Testing Contraindication',
    category: 'Acute coronary syndromes',
    subcategory: 'High-risk NSTE-ACS ECG patterns',
    learningObjective: 'Identify Wellens syndrome in pain-free patients as a marker of critical proximal LAD stenosis and avoid hazardous stress testing.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 90,
    patientDemographics: '56-year-old man',
    medicalHistory: 'Smoker with hypercholesterolaemia. Experienced 25 minutes of severe substernal chest tightness at home 4 hours ago, now completely pain-free upon arrival in the emergency department.',
    clinicalExamination: 'BP 132/78 mmHg, HR 66 bpm, SpO2 99% on room air. Comfortable, pain-free, normal cardiovascular and respiratory examination.',
    clinicalVignette: 'A 56-year-old man presents 4 hours after an episode of resting chest pain that has now completely resolved. Serial high-sensitivity troponin I values are mildly elevated (28 ng/L -> 34 ng/L). His pain-free ECG demonstrates normal precordial R-wave progression, no pathological Q waves, minimal ST-segment shift, and biphasic (initially positive then sharply negative) T waves in leads V2 and V3. What is the most appropriate next step?',
    investigations: [
      { label: 'ECG (pain-free)', value: 'Sinus rhythm 66 bpm, biphasic (+/-) T waves in V2-V3 (Wellens Type A), preserved R waves, no Q waves', abnormal: true },
      { label: 'Serial hs-cTnI', value: '0 h: 28 ng/L; 1 h: 34 ng/L (URL <19 ng/L)', abnormal: true },
      { label: 'Chest X-ray', value: 'Normal cardiac silhouette, clear lung fields', abnormal: false }
    ],
    options: [
      'Discharge home with an outpatient Bruce protocol treadmill exercise stress test within 72 hours',
      'Perform immediate inpatient dobutamine stress echocardiography to confirm inducible anterior ischaemia',
      'Admit for ACS medical therapy (aspirin, anticoagulation, statin) and arrange early invasive coronary angiography without stress testing',
      'Reassure the patient that biphasic T waves in V2-V3 represent benign early repolarisation in a pain-free adult',
      'Administer immediate systemic intravenous thrombolysis for acute anterior STEMI'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Biphasic (+/-) T waves in V2-V3 (Wellens Type A, ~25% of cases) or deep symmetrical T-wave inversions in V2-V3 (Wellens Type B, ~75%) recorded during a pain-free interval after recent angina are highly specific for critical proximal LAD stenosis (post-reperfusion myocardial stunning). Provocative stress testing is strictly contraindicated because it can precipitate acute total proximal LAD occlusion, massive anterior MI, or ventricular fibrillation; early invasive coronary angiography is mandatory.',
    incorrectOptionExplanations: {
      '0': 'Exercise stress testing in Wellens syndrome is dangerous and contraindicated because increased myocardial demand and catecholamines can trigger acute thrombotic closure of a critical proximal LAD lesion.',
      '1': 'Pharmacological dobutamine stress testing carries the exact same catastrophic risk of precipitating acute anterior STEMI or cardiac arrest.',
      '3': 'Benign early repolarisation manifests as concave J-point elevation with upright T waves, not biphasic anterior T waves following resting angina with elevated troponin.',
      '4': 'Thrombolysis is contraindicated in NSTE-ACS without acute ST elevation; invasive angiography and revascularisation are the correct pathway.'
    },
    pathophysiology: 'Transient subtotal or spontaneously recanalised thrombotic occlusion of the proximal LAD leaves jeopardised anterior myocardium in a state of post-ischaemic reperfusion oedema, generating characteristic biphasic or deeply inverted precordial T waves that paradoxically pseudonormalise when pain recurs.',
    clinicalReasoning: 'Clinicians frequently get falsely reassured because the patient is pain-free and troponin is normal or only mildly elevated. Recognising Wellens Type A (biphasic V2-V3) or Type B (deep symmetrical V2-V3 inversion) immediately prevents lethal stress-test scheduling and prompts urgent NSTE-ACS pharmacotherapy and invasive angiography.',
    clinicalManagementImplications: 'Place on continuous telemetry, repeat ECG immediately if chest pain recurs (watch for T-wave pseudonormalisation or overt STEMI), initiate guideline ACS therapy, and proceed to early coronary angiography (<24 hours).',
    examinationPearl: 'Wellens syndrome (pain-free patient + recent angina + biphasic [Type A] or deep symmetrical inverted [Type B] T waves in V2-V3 + preserved R waves) = critical proximal LAD stenosis -> NEVER stress test; proceed to early invasive angiography.',
    commonExaminationTrap: 'Scheduling an exercise or dobutamine stress test because the patient is pain-free with only borderline troponin elevation.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    relatedModuleLinks: ['qbank', 'ecg', 'angiography', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1154',
    batchId: 'phase-7a-batch-24',
    title: 'Anticoagulation Management of Post-STEMI Left Ventricular Apical Thrombus',
    category: 'Acute coronary syndromes',
    subcategory: 'Left ventricular thrombus post-MI',
    learningObjective: 'Diagnose and manage post-myocardial infarction left ventricular apical thrombus with appropriate anticoagulation duration, agent selection, and follow-up imaging.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '63-year-old man',
    medicalHistory: 'Underwent primary PCI with a drug-eluting stent to the proximal LAD 4 days ago for a large anterior STEMI. Currently receiving aspirin 75 mg daily, clopidogrel 75 mg daily, bisoprolol, ramipril, eplerenone, empagliflozin, and atorvastatin.',
    clinicalExamination: 'BP 114/68 mmHg, HR 72 bpm. No neurological deficits, clear lungs, no peripheral embolic signs.',
    clinicalVignette: 'Four days after primary PCI for a large anterior STEMI, transthoracic echocardiography with an ultrasound-enhancing contrast agent reveals an akinetic left ventricular apex (LVEF 34%) containing a 16 x 11 mm mobile mural apical thrombus. He has normal renal function (eGFR 78 mL/min/1.73m2) and low bleeding risk. What is the most appropriate antithrombotic management?',
    investigations: [
      { label: 'Contrast Transthoracic Echo', value: 'LVEF 34%, apical akinesis, 16 x 11 mm mobile filling defect consistent with LV apical thrombus', abnormal: true },
      { label: 'Renal and Liver Function', value: 'eGFR 78 mL/min/1.73m2, normal transaminases', abnormal: false },
      { label: 'Full Blood Count', value: 'Hb 136 g/L, platelets 265 x10^9/L', abnormal: false }
    ],
    options: [
      'Continue dual antiplatelet therapy alone without anticoagulation because DAPT dissolves LV mural thrombi',
      'Initiate lifelong full-dose triple therapy with aspirin, ticagrelor, and warfarin without reassessment',
      'Administer immediate systemic intravenous alteplase to lyse the apical thrombus',
      'Initiate oral anticoagulation (VKA targeting INR 2.0-3.0 or a DOAC) for 3-6 months alongside shortened triple therapy (transitioning rapidly to OAC plus clopidogrel) and repeat contrast echo or CMR to confirm thrombus resolution',
      'Refer immediately for emergency open-heart surgical ventriculotomy and thrombectomy'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Confirmed post-MI left ventricular thrombus requires therapeutic oral anticoagulation (either VKA targeting INR 2.0-3.0 or a DOAC—both accepted as reasonable options by ESC 2023 ACS and ACC/AHA 2025 ACS guidelines) for 3 to 6 months, guided by repeat contrast echocardiography or CMR to confirm resolution. When combined with recent PCI, clopidogrel is the preferred P2Y12 inhibitor and aspirin should be stopped early (typically at 1 week to 1 month depending on ischaemic vs bleeding balance) to avoid excess bleeding from prolonged triple therapy.',
    incorrectOptionExplanations: {
      '0': 'Antiplatelet therapy alone does not adequately inhibit fibrin-rich stagnant LV mural thrombus formation and carries a high risk of disabling ischaemic stroke.',
      '1': 'Combining potent P2Y12 inhibitors (ticagrelor/prasugrel) with oral anticoagulation and lifelong aspirin causes prohibitive major bleeding without additional benefit.',
      '2': 'Systemic thrombolysis for LV thrombus carries severe risks of fragmenting the mobile thrombus into catastrophic embolic stroke and causing intracranial haemorrhage.',
      '4': 'Surgical thrombectomy carries high perioperative mortality in acute anterior STEMI and is reserved only for rare cases undergoing cardiac surgery for another indication (e.g., CABG or VSR).'
    },
    pathophysiology: 'Large anterior STEMI satisfies all three limbs of Virchow\'s triad: apical akinesis/blood stasis, subendocardial endothelial injury, and systemic post-infarction hypercoagulability, forming fibrin-rich mural thrombi most frequently within the first 2 weeks.',
    clinicalReasoning: 'Contrast echocardiography (and even more sensitively, early gadolinium-enhancement CMR) detects mural thrombi missed on standard unenhanced TTE. Per ESC 2023 ACS (Class IIa) and ACC/AHA 2025 ACS (Class I/IIa), either VKA or DOAC is reasonable for 3-6 months with mandatory repeat imaging before discontinuing anticoagulation, while minimizing triple-therapy exposure using clopidogrel and proton-pump inhibitor protection.',
    clinicalManagementImplications: 'Prescribe a proton-pump inhibitor, avoid ticagrelor/prasugrel in combination with OAC, repeat contrast echo or CMR at 3-6 months, and consider extended OAC if thrombus persists or severe apical aneurysm with recurrent stasis remains.',
    examinationPearl: 'Post-STEMI LV apical thrombus: Anticoagulate (VKA or DOAC) for 3-6 months + confirm resolution on repeat contrast echo/CMR; use clopidogrel (never ticagrelor/prasugrel in triple therapy) and keep aspirin duration short.',
    commonExaminationTrap: 'Combining ticagrelor with oral anticoagulation and aspirin (triple therapy) or stopping anticoagulation empirically at 3 months without repeat imaging confirmation of thrombus resolution.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' }
    ],
    relatedModuleLinks: ['qbank', 'echo', 'cmr', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1155',
    batchId: 'phase-7a-batch-24',
    title: 'Haemodynamically Neutral Antianginal Selection in Chronic Coronary Syndrome',
    category: 'Chronic coronary syndromes',
    subcategory: 'Antianginal pharmacotherapy selection',
    learningObjective: 'Select an appropriate add-on antianginal agent for chronic coronary syndrome patients limited by resting bradycardia and low blood pressure.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '68-year-old man',
    medicalHistory: 'Diffuse non-revascularisable distal coronary artery disease with CCS Class II exertional angina despite bisoprolol 5 mg daily, aspirin, atorvastatin, and sublingual GTN. Normal LVEF 58%. No diabetes or hepatic cirrhosis.',
    clinicalExamination: 'BP 102/62 mmHg, HR 51 bpm. Normal heart sounds, clear lungs, no ankle oedema.',
    clinicalVignette: 'A 68-year-old man with diffuse distal coronary artery disease unsuitable for PCI or CABG continues to experience exertional angina twice weekly despite bisoprolol 5 mg daily. His resting heart rate is 51 bpm and blood pressure is 102/62 mmHg; his baseline ECG shows sinus bradycardia with QTc 418 ms. Which add-on antianginal agent is most appropriate?',
    investigations: [
      { label: 'ECG', value: 'Sinus bradycardia 51 bpm, PR 176 ms, QRS 92 ms, QTc 418 ms', abnormal: true },
      { label: 'Transthoracic Echo', value: 'LVEF 58%, no significant valve disease', abnormal: false },
      { label: 'Laboratory', value: 'eGFR 64 mL/min/1.73m2, normal LFTs', abnormal: false }
    ],
    options: [
      'Ivabradine 5 mg twice daily',
      'Diltiazem modified-release 180 mg daily',
      'Isosorbide mononitrate 60 mg daily plus amlodipine 10 mg daily',
      'Increase bisoprolol to 10 mg daily',
      'Ranolazine 375 mg twice daily (titrating to 500-750 mg twice daily if tolerated)'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Ranolazine inhibits the late inward sodium current (late INa) in ischaemic cardiomyocytes, reducing intracellular calcium overload and myocardial wall stiffness without lowering heart rate or blood pressure. It is therefore the ideal add-on antianginal in patients whose resting heart rate (51 bpm) and blood pressure (102/62 mmHg) preclude up-titration of beta-blockers, ivabradine, calcium channel blockers, or long-acting nitrates.',
    incorrectOptionExplanations: {
      '0': 'Ivabradine is contraindicated when resting heart rate is already below 70 bpm (here 51 bpm) because it causes severe symptomatic bradycardia.',
      '1': 'Combining a non-dihydropyridine calcium channel blocker (diltiazem) with a beta-blocker when resting HR is 51 bpm risks severe bradycardia and high-grade AV block.',
      '2': 'Adding both a long-acting nitrate and maximal-dose amlodipine to a baseline BP of 102/62 mmHg will precipitate symptomatic orthostatic hypotension and syncope.',
      '3': 'Doubling bisoprolol at a resting heart rate of 51 bpm and systolic BP of 102 mmHg will worsen bradycardia, fatigue, and hypotension.'
    },
    pathophysiology: 'Myocardial ischaemia activates persistent late inward sodium channels, raising intracellular Na+ and driving reverse-mode Na+/Ca2+ exchange; resulting Ca2+ overload impairs diastolic relaxation and compresses intramyocardial microvessels. Ranolazine blocks late INa directly without altering chronotropy or systemic vascular resistance.',
    clinicalReasoning: 'The 2024 ESC Chronic Coronary Syndromes guidelines endorse the "diamond approach" to antianginal personalisation based on patient haemodynamics and comorbidities: when both HR (<55 bpm) and BP (<105 mmHg) are low, haemodynamically neutral agents (ranolazine or trimetazidine) are uniquely suited, provided baseline QTc is not prolonged and strong CYP3A4 inhibitors/cirrhosis are absent.',
    clinicalManagementImplications: 'Check baseline and follow-up QTc interval (ranolazine mildly prolongs QTc), review CYP3A4 drug interactions (avoid ketoconazole/clarithromycin; cap simvastatin at 20 mg), and note its modest beneficial HbA1c-lowering effect in diabetic patients.',
    examinationPearl: 'Low HR + Low BP in refractory angina -> choose Ranolazine (or trimetazidine), which has ZERO effect on heart rate or blood pressure; check QTc and CYP3A4 interactions.',
    commonExaminationTrap: 'Prescribing ivabradine (requires sinus rhythm AND HR >=70 bpm) or diltiazem on top of a beta-blocker when resting heart rate is already 51 bpm.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' }
    ],
    relatedModuleLinks: ['qbank', 'ecg', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1156',
    batchId: 'phase-7a-batch-24',
    title: 'Invasive Endotyping and Stratified Therapy of Coronary Microvascular Dysfunction in INOCA',
    category: 'Chronic coronary syndromes',
    subcategory: 'Ischaemia with non-obstructive coronary arteries (INOCA)',
    learningObjective: 'Interpret invasive coronary physiology indices (FFR, CFR, IMR, acetylcholine provocation) to diagnose coronary microvascular dysfunction and prescribe endotype-guided therapy.',
    difficulty: 'Advanced',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '57-year-old woman',
    medicalHistory: 'Two years of typical exertional chest tightness and dyspnoea limiting walking uphill. Hypertension and dyslipidaemia. Stress cardiac MRI demonstrated diffuse subendocardial inducible perfusion defect.',
    clinicalExamination: 'BP 138/84 mmHg, HR 78 bpm. Normal cardiac and respiratory examination.',
    clinicalVignette: 'A 57-year-old woman with limiting typical exertional angina and diffuse subendocardial ischaemia on stress CMR undergoes invasive coronary angiography, which reveals smooth non-obstructive epicardial coronary arteries (<20% luminal irregularities). Invasive coronary function testing in the LAD demonstrates: FFR 0.92, coronary flow reserve (CFR) 1.5, index of microcirculatory resistance (IMR) 34 units, and negative intracoronary acetylcholine provocation (no epicardial spasm or ischaemic ECG changes). What is the diagnosis and most appropriate stratified therapy?',
    investigations: [
      { label: 'Coronary Angiography', value: 'Non-obstructive epicardial coronary arteries (<20% stenosis)', abnormal: false },
      { label: 'Pressure-Temperature Wire (Adenosine)', value: 'FFR 0.92 (normal >0.80), CFR 1.5 (abnormal <2.0), IMR 34 (abnormal >=25)', abnormal: true },
      { label: 'Acetylcholine Provocation', value: 'No epicardial vasoconstriction >=90%, no angina reproduction, no ischaemic ECG shift', abnormal: false }
    ],
    options: [
      'Structural coronary microvascular dysfunction (microvascular angina); initiate beta-blocker, ACE inhibitor, statin, and cardiovascular risk modification',
      'Epicardial vasospastic (Prinzmetal) angina; initiate high-dose non-selective beta-blocker monotherapy',
      'Non-cardiac musculoskeletal chest pain because epicardial FFR is 0.92; discontinue all antianginal medications',
      'Haemodynamically significant diffuse epicardial LAD disease requiring immediate drug-eluting stenting',
      'Microvascular vasospasm requiring immediate dual antiplatelet therapy and percutaneous coronary intervention'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'A normal FFR (>0.80) excludes flow-limiting epicardial stenosis, while impaired CFR (<2.0) combined with elevated IMR (>=25) during adenosine hyperaemia and negative acetylcholine testing specifically defines structural coronary microvascular dysfunction (microvascular angina). As demonstrated in CorMicA and endorsed by the EAPCI 2020 INOCA consensus and ESC 2024 CCS guidelines (Class I for invasive endotyping in persistent INOCA), stratified therapy with beta-blockers (first-line for structural CMD to prolong diastolic perfusion), ACE inhibitors/ARBs, statins, and lifestyle risk factor control significantly improves angina and quality of life.',
    incorrectOptionExplanations: {
      '1': 'Acetylcholine testing was completely negative, excluding epicardial vasospastic angina—and non-selective beta-blockers would worsen epicardial vasospasm if it were present.',
      '2': 'Dismissing symptomatic INOCA patients with objective inducible ischaemia and abnormal CFR/IMR as "non-cardiac" leads to persistent morbidity, repeat hospitalisations, and elevated MACE risk.',
      '3': 'FFR 0.92 proves absence of epicardial obstruction; stenting non-obstructive arteries causes harm without benefit.',
      '4': 'Negative acetylcholine provocation argues against microvascular spasm (which requires angina + ischaemic ECG shifts without >=90% epicardial constriction), and PCI has no role in microvascular disease.'
    },
    pathophysiology: 'Microvascular remodelling (arteriolar wall thickening, capillary rarefaction, and endothelial dysfunction) elevates minimal hyperaemic microvascular resistance (IMR >=25) and blunts vasodilatory flow reserve (CFR <2.0), causing subendocardial ischaemia on exertion despite unobstructed epicardial vessels.',
    clinicalReasoning: 'Invasive coronary function testing separates three distinct INOCA endotypes that require opposite medications: (1) Structural CMD (CFR <2.0, IMR >=25 -> beta-blocker, ACEi, statin, ranolazine); (2) Vasospastic angina (positive ACh -> CCB + long-acting nitrate, AVOID non-selective beta-blockers); (3) Non-cardiac pain (normal CFR, normal IMR, negative ACh -> safely stop antianginals).',
    clinicalManagementImplications: 'Provide a clear diagnostic label to the patient, optimise blood pressure and lipids, add ranolazine or nicorandil if angina persists on beta-blocker, and enrol in supervised exercise training.',
    examinationPearl: 'INOCA physiology triad: Normal FFR (>0.80) + Low CFR (<2.0) + High IMR (>=25) = Structural Coronary Microvascular Dysfunction -> treat with beta-blocker + ACEi + statin (CorMicA / ESC 2024 CCS Class I).',
    commonExaminationTrap: 'Reassuring an INOCA patient that their symptoms are non-cardiac solely because epicardial FFR is >0.80 while ignoring severely impaired CFR (1.5) and elevated IMR (34).',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'eapci-2020-inoca-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'angiography', 'cmr', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1157',
    batchId: 'phase-7a-batch-24',
    title: 'Initial Invasive Versus Conservative Strategy in Stable CAD With Advanced CKD (ISCHEMIA-CKD)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Chronic coronary disease in chronic kidney disease',
    learningObjective: 'Apply ISCHEMIA-CKD trial results when counselling patients with advanced chronic kidney disease and stable moderate-to-severe myocardial ischaemia.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 100,
    patientDemographics: '66-year-old man',
    medicalHistory: 'Stage 4 chronic kidney disease (eGFR 22 mL/min/1.73m2, diabetic nephropathy, not yet on dialysis) and mild stable exertional angina (CCS Class I) well controlled on amlodipine and bisoprolol. LVEF 56%. No left main disease suspected clinically and no recent ACS.',
    clinicalExamination: 'BP 130/74 mmHg, HR 64 bpm. Euvolaemic, normal cardiac exam.',
    clinicalVignette: 'A 66-year-old man with Stage 4 CKD (eGFR 22 mL/min/1.73m2) and mild well-controlled stable angina undergoes a dobutamine stress echocardiogram showing moderate inducible lateral wall ischaemia with preserved resting LVEF (56%). Based on the ISCHEMIA-CKD trial and contemporary ACC/AHA and ESC chronic coronary guidelines, what is the most evidence-based initial management recommendation?',
    investigations: [
      { label: 'Renal Function', value: 'Creatinine 268 umol/L, eGFR 22 mL/min/1.73m2 (Stage 4 CKD)', abnormal: true },
      { label: 'Dobutamine Stress Echo', value: 'LVEF 56% at rest; moderate inducible ischaemia in 3 lateral segments', abnormal: true },
      { label: 'Lipids and HbA1c', value: 'LDL-C 1.7 mmol/L on atorvastatin 40 mg, HbA1c 56 mmol/mol', abnormal: false }
    ],
    options: [
      'Routine early invasive coronary angiography and revascularisation because it significantly reduces 3-year all-cause mortality in advanced CKD',
      'Initial conservative guideline-directed medical therapy (optimising antianginals, statin/ezetimibe, SGLT2 inhibitor, and BP control), reserving invasive angiography for refractory angina or acute coronary syndrome',
      'Mandatory upfront coronary CT angiography to exclude left main disease before every conservative strategy in eGFR 22 mL/min/1.73m2',
      'Immediate multivessel CABG because surgical revascularisation lowers stroke risk compared with medical therapy in advanced CKD',
      'Discontinue statin therapy because statins have no benefit in non-dialysis Stage 4 CKD'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'In the ISCHEMIA-CKD trial (777 patients with eGFR <30 mL/min/1.73m2 or on dialysis and moderate-to-severe ischaemia on stress testing), an initial invasive strategy did NOT reduce death or nonfatal myocardial infarction compared with an initial conservative optimal medical therapy strategy (3-year event rate 36.4% vs 36.7%, HR 1.01), did NOT improve angina-related quality of life in minimally symptomatic patients, and significantly increased the risks of stroke (HR 3.76) and death or initiation of dialysis (HR 1.48).',
    incorrectOptionExplanations: {
      '0': 'ISCHEMIA-CKD showed zero survival or MI reduction with routine early invasive management in advanced CKD.',
      '2': 'Unlike the main ISCHEMIA trial, ISCHEMIA-CKD intentionally omitted mandatory pre-randomisation CCTA to avoid contrast-associated acute kidney injury in patients with eGFR <30 mL/min/1.73m2.',
      '3': 'The invasive strategy in ISCHEMIA-CKD carried a nearly 4-fold higher risk of stroke and higher rate of dialysis initiation, not lower stroke risk.',
      '4': 'SHARP and ESC/AHA dyslipidaemia guidelines strongly recommend statin or statin/ezetimibe therapy in non-dialysis Stage 3-5 CKD (Class I) to reduce atherosclerotic cardiovascular events.'
    },
    pathophysiology: 'Advanced CKD accelerates diffuse medial arterial calcification, microvascular rarefaction, uraemic cardiomyopathy, and non-atherosclerotic sudden cardiac death, limiting the prognostic impact of focal epicardial revascularisation while heightening procedural contrast nephropathy and atheroembolic stroke hazards.',
    clinicalReasoning: 'Because his symptoms are mild and controlled (CCS I), LVEF is preserved, and he is not yet on dialysis, an initial conservative strategy avoids unnecessary contrast exposure, stroke risk, and accelerated dialysis initiation while delivering identical survival and MI outcomes to invasive therapy.',
    clinicalManagementImplications: 'Intensify LDL-C lowering (target <1.4 mmol/L with statin + ezetimibe), initiate an SGLT2 inhibitor for cardiorenal protection (down to eGFR 20 mL/min/1.73m2), optimise BP and antianginal therapy, and escalate to ultra-low-contrast invasive angiography only if refractory limiting angina or ACS occurs.',
    examinationPearl: 'ISCHEMIA-CKD (eGFR <30 or dialysis + moderate-severe stable ischaemia): Initial invasive strategy = NO reduction in death/MI, NO QoL benefit if minimally symptomatic, MORE stroke (HR 3.76) and MORE death/dialysis initiation -> start with conservative GDMT.',
    commonExaminationTrap: 'Assuming moderate-to-severe stress ischaemia mandates routine coronary angiography in Stage 4-5 CKD despite ISCHEMIA-CKD showing harm (stroke and dialysis progression) without survival benefit.',
    guidelineIds: [
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    trialIds: ['trial-ischemia-ckd', 'trial-ischemia'],
    relatedModuleLinks: ['qbank', 'trials', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1158',
    batchId: 'phase-7a-batch-24',
    title: 'Non-Steroidal Mineralocorticoid Receptor Antagonist Therapy in HFpEF (FINEARTS-HF)',
    category: 'Heart failure',
    subcategory: 'HFmrEF and HFpEF pharmacotherapy',
    learningObjective: 'Apply FINEARTS-HF trial evidence for finerenone in patients with heart failure with mildly reduced or preserved ejection fraction.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '74-year-old woman',
    medicalHistory: 'Heart failure with preserved ejection fraction (LVEF 56%), hypertension, atrial fibrillation, and recent heart failure hospitalisation 2 months ago. Currently taking empagliflozin 10 mg daily, furosemide 40 mg daily, apixaban, and losartan 50 mg daily. Still NYHA Class II-III.',
    clinicalExamination: 'BP 134/76 mmHg, HR 72 bpm irregularly irregular. Mild ankle oedema, clear lung bases.',
    clinicalVignette: 'A 74-year-old woman with symptomatic HFpEF (LVEF 56%, NT-proBNP 1,180 ng/L) remains NYHA Class II-III despite SGLT2 inhibitor therapy (empagliflozin) and loop diuretics. Her eGFR is 54 mL/min/1.73m2 and serum potassium is 4.2 mmol/L. Adding which medication is supported by the landmark FINEARTS-HF randomised controlled trial to reduce total worsening heart failure events and cardiovascular death?',
    investigations: [
      { label: 'Transthoracic Echo', value: 'LVEF 56%, concentric LV remodelling, LA volume index 42 mL/m2, E/e\' 15', abnormal: true },
      { label: 'NT-proBNP', value: '1,180 ng/L', abnormal: true },
      { label: 'Renal and Electrolytes', value: 'eGFR 54 mL/min/1.73m2, serum potassium 4.2 mmol/L', abnormal: true }
    ],
    options: [
      'Digoxin 250 ug daily',
      'Ivabradine 7.5 mg twice daily',
      'Finerenone (non-steroidal selective mineralocorticoid receptor antagonist) with potassium and eGFR monitoring',
      'Oral isosorbide mononitrate 60 mg daily',
      'Phosphodiesterase-5 inhibitor sildenafil 20 mg three times daily'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'In the FINEARTS-HF trial (6,001 patients with symptomatic HFmrEF or HFpEF, LVEF >=40%), the non-steroidal selective mineralocorticoid receptor antagonist finerenone significantly reduced the primary composite of total worsening heart failure events and cardiovascular death by 16% (rate ratio 0.84, P=0.007), consistently across LVEF subgroups and on top of background SGLT2 inhibitor therapy, with predictable manageable increases in hyperkalaemia and fewer hypokalaemic episodes.',
    incorrectOptionExplanations: {
      '0': 'Digoxin has not demonstrated reduction in the composite of worsening HF events and CV death in contemporary HFpEF and carries toxicity risks in older adults with CKD.',
      '1': 'Ivabradine is ineffective in atrial fibrillation (she is in AF) and failed to improve outcomes in HFpEF (EDIFY).',
      '3': 'Oral nitrates failed to improve exercise capacity or outcomes in HFpEF and actually reduced daily physical activity in NEAT-HFpEF.',
      '4': 'Sildenafil showed no benefit in exercise capacity or clinical status in HFpEF in the RELAX trial.'
    },
    pathophysiology: 'Mineralocorticoid receptor overactivation in HFmrEF/HFpEF promotes systemic and myocardial inflammation, endothelial dysfunction, interstitial fibrosis, ventricular stiffening, and sodium retention; finerenone selectively antagonises MR with more balanced cardiac-renal tissue distribution and minimal sexual-hormone receptor off-target effects.',
    clinicalReasoning: 'With EMPEROR-Preserved and DELIVER establishing SGLT2 inhibitors as foundational therapy in HFmrEF/HFpEF, FINEARTS-HF established a second disease-modifying pillar—finerenone—providing additive event reduction irrespective of background SGLT2i use (note: SGLT2i also modestly mitigates MRA-induced hyperkalaemia).',
    clinicalManagementImplications: 'Initiate finerenone at 10 mg daily (eGFR 25-60) or 20 mg daily (eGFR >60) with target 20-40 mg daily depending on eGFR/K+, recheck serum potassium and creatinine at 4 weeks, and avoid if baseline K+ >5.0 mmol/L or eGFR <25 mL/min/1.73m2.',
    examinationPearl: 'FINEARTS-HF proved that the non-steroidal MRA finerenone significantly reduces total worsening HF events and CV death in HFmrEF/HFpEF (LVEF >=40%), additive to SGLT2 inhibitors.',
    commonExaminationTrap: 'Selecting nitrates (NEAT-HFpEF harmful/neutral), sildenafil (RELAX neutral), or ivabradine in AF instead of finerenone.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B-R' }
    ],
    trialIds: ['trial-finearts-hf', 'trial-deliver', 'trial-emperor-preserved'],
    relatedModuleLinks: ['qbank', 'trials', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1159',
    batchId: 'phase-7a-batch-24',
    title: 'Revascularisation Versus Optimal Medical Therapy in Ischaemic Cardiomyopathy (REVIVED-BCIS2)',
    category: 'Heart failure',
    subcategory: 'Ischaemic cardiomyopathy and myocardial viability',
    learningObjective: 'Interpret REVIVED-BCIS2 findings regarding percutaneous coronary intervention and viability testing in stable severe ischaemic left ventricular systolic dysfunction.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '70-year-old man',
    medicalHistory: 'Ischaemic cardiomyopathy with LVEF 28% and NYHA Class II exertional dyspnoea, completely free of angina or recent acute coronary syndrome. Taking sacubitril/valsartan, bisoprolol, eplerenone, dapagliflozin, and atorvastatin.',
    clinicalExamination: 'BP 112/68 mmHg, HR 62 bpm. Euvolaemic, soft apical pansystolic murmur, clear lungs.',
    clinicalVignette: 'A 70-year-old man with severe ischaemic LV dysfunction (LVEF 28%) and no angina undergoes cardiac MRI and coronary angiography, showing severe proximal LAD and circumflex stenoses amenable to PCI alongside 6 viable dysfunctional myocardial segments (only 12% total scar burden). He is stable on quadruple GDMT with an ICD in situ. According to the REVIVED-BCIS2 trial and its viability substudy, what is the expected benefit of adding routine multivessel PCI to optimal medical therapy?',
    investigations: [
      { label: 'Cardiac MRI', value: 'LVEF 28%, 6 dysfunctional viable segments (<25% transmural LGE), total scar burden 12%', abnormal: true },
      { label: 'Coronary Angiogram', value: '85% proximal LAD and 80% proximal LCx stenoses, normal left main stem, BCIS Jeopardy Score 8', abnormal: true },
      { label: 'Symptoms', value: 'NYHA Class II dyspnoea, CCS Class 0 (no angina)', abnormal: false }
    ],
    options: [
      'PCI significantly reduces 3-year all-cause mortality by 35% whenever >=4 viable segments are demonstrated on CMR',
      'PCI produces a large sustained 15% absolute improvement in LVEF at 12 months compared with GDMT alone',
      'PCI eliminates the need for continued sacubitril/valsartan and SGLT2 inhibitor therapy',
      'Routine PCI does NOT reduce all-cause death or heart failure hospitalisation and does NOT produce incremental LVEF recovery compared with contemporary optimal medical therapy alone',
      'Viability extent on CMR strongly interacts with PCI to identify a subgroup with clear mortality reduction'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'In the REVIVED-BCIS2 randomised trial (700 patients with LVEF <=35%, extensive CAD amenable to PCI, and demonstrable myocardial viability without acute ACS or limiting angina), adding PCI to contemporary optimal medical therapy failed to reduce the primary outcome of all-cause death or heart failure hospitalisation (37.2% vs 38.0%, HR 0.99) and did NOT improve LVEF at 6 or 12 months. Furthermore, the REVIVED viability CMR substudy showed that scar burden—not the extent of viable myocardium—predicted prognosis and LV recovery, with zero interaction favouring PCI.',
    incorrectOptionExplanations: {
      '0': 'All-cause mortality was virtually identical between PCI (31.7%) and OMT alone (32.6%) despite every enrolled patient having >=4 viable dysfunctional segments.',
      '1': 'Both PCI and OMT groups experienced similar modest LVEF improvement (~2%), with no incremental LVEF recovery from PCI.',
      '2': 'Quadruple GDMT remains the foundational life-saving therapy in ischaemic HFrEF regardless of coronary revascularisation.',
      '4': 'The 2023 REVIVED-BCIS2 CMR viability substudy explicitly demonstrated NO interaction between the extent of viable myocardium and benefit from PCI.'
    },
    pathophysiology: 'In chronic stable ischaemic cardiomyopathy on modern quadruple GDMT and device therapy, adverse outcomes are heavily driven by myocardial scar, ventricular arrhythmias, and progressive adverse remodelling rather than reversible epicardial flow limitation treatable by PCI.',
    clinicalReasoning: 'Contrast REVIVED-BCIS2 (PCI vs OMT -> neutral for death/HF hospitalisation and LVEF) with STICH/STICHES (CABG vs older OMT -> 10-year survival benefit in younger surgical candidates with multivessel disease). In stable non-anginal ischaemic HFrEF, PCI should NOT be performed purely to chase LVEF recovery or survival based on viability imaging; prioritise maximal GDMT, CRT/ICD as indicated, and Heart Team surgical discussion if appropriate.',
    clinicalManagementImplications: 'Continue and optimise quadruple GDMT, review QRS duration for CRT eligibility, and reserve PCI for limiting refractory angina, acute coronary syndromes, or left main disease after Heart Team discussion.',
    examinationPearl: 'REVIVED-BCIS2: In stable ischaemic HFrEF (LVEF <=35%) with viable myocardium and NO limiting angina/ACS, routine PCI + OMT showed NO reduction in death/HF hospitalisation and NO incremental LVEF gain over OMT alone; scar burden (not viability) predicted recovery.',
    commonExaminationTrap: 'Assuming CMR viability guarantees LVEF improvement and survival benefit from multivessel PCI in asymptomatic/non-anginal ischaemic cardiomyopathy.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    trialIds: ['trial-revived-bcis2', 'study-revived-viability-2023'],
    relatedModuleLinks: ['qbank', 'cmr', 'trials', 'angiography']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1160',
    batchId: 'phase-7a-batch-24',
    title: 'Using Novel Potassium Binders to Enable Target-Dose GDMT in HFrEF With Hyperkalaemia',
    category: 'Heart failure',
    subcategory: 'GDMT optimisation and hyperkalaemia management',
    learningObjective: 'Manage chronic recurrent hyperkalaemia in HFrEF using oral potassium binders to preserve target-dose RAAS inhibitor and MRA therapy.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '71-year-old man',
    medicalHistory: 'HFrEF (LVEF 29%), Stage 3b CKD (eGFR 38 mL/min/1.73m2), and Type 2 diabetes mellitus. Taking sacubitril/valsartan 49/51 mg twice daily, bisoprolol 5 mg daily, eplerenone 25 mg daily, and dapagliflozin 10 mg daily. Already follows a low-potassium diet and avoids NSAIDs.',
    clinicalExamination: 'BP 118/72 mmHg, HR 64 bpm. Clinically euvolaemic, asymptomatic.',
    clinicalVignette: 'A 71-year-old man with HFrEF (LVEF 29%) and CKD (eGFR 38 mL/min/1.73m2) has a routine outpatient serum potassium of 5.7 mmol/L with no ECG changes (normal QRS, no peaked T waves). His renal function is stable, he has adhered to dietary potassium restriction, and two prior attempts to up-titrate sacubitril/valsartan and eplerenone were thwarted by potassium rising to 5.6-5.8 mmol/L. What is the most appropriate next management step?',
    investigations: [
      { label: 'Electrolytes and Renal', value: 'Serum K+ 5.7 mmol/L (confirmed non-haemolysed), creatinine 156 umol/L (stable), eGFR 38 mL/min/1.73m2', abnormal: true },
      { label: 'ECG', value: 'Sinus rhythm 64 bpm, normal PR/QRS, no peaked T waves', abnormal: false },
      { label: 'Medication Review', value: 'No NSAIDs, trimethoprim, or potassium supplements; already on dapagliflozin 10 mg daily', abnormal: false }
    ],
    options: [
      'Switch eplerenone to spironolactone 50 mg daily because spironolactone causes less hyperkalaemia',
      'Permanently discontinue both sacubitril/valsartan and eplerenone to prevent future hyperkalaemia',
      'Prescribe daily oral sodium polystyrene sulfonate (Kayexalate) long-term',
      'Administer intravenous calcium gluconate and insulin-dextrose immediately and stop dapagliflozin',
      'Initiate a novel oral potassium binder (patiromer or sodium zirconium cyclosilicate) to control hyperkalaemia while maintaining and enabling target-dose RAASi/MRA therapy'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Hyperkalaemia is a leading cause of premature down-titration or discontinuation of life-saving RAASi/ARNI and MRA therapy in HFrEF, which is strongly associated with increased mortality. As supported by DIAMOND (patiromer) and HARMONIZE (sodium zirconium cyclosilicate) and ESC/AHA HF guidelines, initiating a novel gastrointestinal potassium binder lowers serum K+ safely and enables continuation and up-titration of target-dose RAASi and MRA therapy.',
    incorrectOptionExplanations: {
      '0': 'Spironolactone 50 mg causes at least as much hyperkalaemia as eplerenone 25 mg (plus anti-androgenic side effects).',
      '1': 'Permanently discontinuing both ARNI and MRA deprives the patient of substantial mortality reduction when hyperkalaemia is moderate (5.7 mmol/L without ECG changes) and readily controllable with a potassium binder.',
      '2': 'Sodium polystyrene sulfonate has poor tolerability, unpredictable efficacy, high sodium load, and a well-recognised risk of fatal intestinal necrosis—making it unsuitable for chronic HFrEF therapy.',
      '3': 'Without ECG toxicity or K+ >=6.0-6.5 mmol/L, emergency IV calcium/insulin is unnecessary, and stopping dapagliflozin is counterproductive because SGLT2 inhibitors actually REDUCE hyperkalaemia risk in HFrEF.'
    },
    pathophysiology: 'Impaired renal potassium excretion in CKD combined with RAAS/aldosterone blockade reduces distal collecting-duct ROMK potassium secretion. Patiromer (calcium-for-potassium exchanger in the colon) and sodium zirconium cyclosilicate (selective potassium-trapping crystal lattice throughout the GI tract) enhance faecal potassium elimination.',
    clinicalReasoning: 'First confirm non-haemolysed sampling, exclude ECG emergencies, review culprit drugs (NSAIDs/trimethoprim), ensure SGLT2i is on board (which protects against hyperkalaemia), and use patiromer or SZC to retain ARNI and MRA at target doses rather than forfeiting prognostic therapy.',
    clinicalManagementImplications: 'Separate patiromer dosing by at least 3 hours from other oral medications to prevent drug binding, monitor serum potassium and magnesium (patiromer can lower Mg2+) within 1-2 weeks, and watch for mild oedema with SZC sodium exchange.',
    examinationPearl: 'In HFrEF with recurrent moderate hyperkalaemia (5.5-5.9 mmol/L, normal ECG) blocking RAASi/MRA optimisation, add patiromer or sodium zirconium cyclosilicate (and keep SGLT2i!) instead of permanently stopping life-saving ARNI/MRA.',
    commonExaminationTrap: 'Permanently discontinuing ARNI and MRA—or stopping the SGLT2 inhibitor—for moderate outpatient hyperkalaemia without ECG changes.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B-R' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines', 'ecg']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1161',
    batchId: 'phase-7a-batch-24',
    title: 'Implantable Pulmonary Artery Pressure-Guided Heart Failure Management (CHAMPION, GUIDE-HF, MONITOR-HF)',
    category: 'Heart failure',
    subcategory: 'Remote invasive haemodynamic monitoring',
    learningObjective: 'Identify appropriate candidates and clinical trial evidence for wireless pulmonary artery pressure-guided heart failure therapy.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 105,
    patientDemographics: '67-year-old man',
    medicalHistory: 'Recurrent hospitalisations for acute decompensated heart failure (two admissions in the past 9 months) despite adherence to maximally tolerated quadruple GDMT (LVEF 33%, NYHA Class III) and daily home weights. Prior admissions were preceded by minimal weight gain before abrupt pulmonary oedema.',
    clinicalExamination: 'BP 110/66 mmHg, HR 64 bpm. Currently euvolaemic after recent discharge, NT-proBNP 2,140 ng/L.',
    clinicalVignette: 'A 67-year-old man with NYHA Class III HFrEF (LVEF 33%) has had two heart failure hospitalisations in the last 9 months despite optimised quadruple GDMT and diligent daily weight checks. Which statement best reflects the haemodynamic rationale and trial evidence (CHAMPION, GUIDE-HF, MONITOR-HF) for an implantable wireless pulmonary artery pressure sensor (CardioMEMS)?',
    investigations: [
      { label: 'NT-proBNP', value: '2,140 ng/L (persistently elevated despite euvolaemic appearance)', abnormal: true },
      { label: 'Transthoracic Echo', value: 'LVEF 33%, moderate secondary MR, estimated PASP 44 mmHg', abnormal: true },
      { label: 'Hospitalisation History', value: '2 ADHF hospitalisations in past 9 months despite daily weights and telephone nurse follow-up', abnormal: true }
    ],
    options: [
      'Pulmonary artery diastolic pressure rises 2-3 weeks BEFORE symptoms or weight gain, and PA pressure-guided proactive diuretic/vasodilator titration reduced heart failure hospitalisations in CHAMPION and improved quality of life and HF events in MONITOR-HF (with pre-COVID benefit in GUIDE-HF)',
      'Daily body weight monitoring detects decompensation 2 weeks earlier than pulmonary artery pressure rises, making invasive sensors inferior',
      'Wireless PA pressure sensors are effective only in HFrEF (LVEF <30%) and are contraindicated in HFpEF',
      'Implantable PA pressure sensors require permanent dual antiplatelet therapy plus lifelong warfarin for every patient',
      'GUIDE-HF and MONITOR-HF showed that PA pressure monitoring eliminates the need for loop diuretics and GDMT'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Intracardiac and pulmonary artery filling pressures rise silently 2 to 3 weeks before clinical congestion, weight gain, or dyspnoea emerge. Proactive diuretic and vasodilator adjustments guided by daily wireless PA diastolic pressure transmissions reduced HF hospitalisations by 28-37% in CHAMPION (NYHA III across both HFrEF and HFpEF), demonstrated significant benefit in the pre-COVID-19 sensitivity analysis of GUIDE-HF (including NYHA II-IV), and significantly improved both Kansas City Cardiomyopathy Questionnaire QoL scores and total HF hospitalisations by 44% in the open-label European MONITOR-HF trial.',
    incorrectOptionExplanations: {
      '1': 'Weight gain and clinical symptoms are LATE markers of fluid redistribution and retention, typically lagging behind haemodynamic filling pressure rises by 1-3 weeks.',
      '2': 'CHAMPION, GUIDE-HF, and MONITOR-HF all demonstrated consistent reductions in HF hospitalisations across the entire LVEF spectrum (both HFrEF and HFpEF).',
      '3': 'Patients not already on oral anticoagulation require only 1 month of dual antiplatelet therapy (aspirin + clopidogrel) followed by aspirin alone after sensor implantation; lifelong warfarin is not required.',
      '4': 'The sensor is a monitoring tool that works strictly by triggering earlier, more precise adjustments of diuretics, vasodilators, and GDMT—never replacing them.'
    },
    pathophysiology: 'Sympathetic-driven splanchnic venoconstriction shifts blood from stressed venous reservoirs into the central cardiopulmonary circulation, elevating PA diastolic pressure (a surrogate for PAWP in the absence of pre-capillary PH) weeks before net sodium/water weight gain or overt dyspnoea occurs.',
    clinicalReasoning: 'A patient with NYHA Class III HF and recurrent hospitalisations despite maximal GDMT is the textbook Class IIb candidate (AHA/ACC/HFSA 2022 and ESC HF guidelines) for wireless PA pressure monitoring. Success requires a structured remote heart failure clinic team acting weekly on pressure trends.',
    clinicalManagementImplications: 'Confirm appropriate PA branch anatomy (7-15 mm diameter) and absence of severe uncontrolled pre-capillary PH, ensure dedicated nurse/physician telemetry review protocols, and titrate diuretics/vasodilators smoothly to keep PA diastolic pressure within patient-specific target zones.',
    examinationPearl: 'Haemodynamic congestion (rising PA diastolic pressure) precedes weight gain and symptoms by 2-3 weeks; wireless PA pressure monitoring (CHAMPION, GUIDE-HF, MONITOR-HF) cuts HF hospitalisations across both HFrEF and HFpEF.',
    commonExaminationTrap: 'Believing implantable PA sensors work only in HFrEF or that daily weight monitoring detects congestion earlier than intracardiac pressures.',
    guidelineIds: [
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B-R' },
      { id: 'esc-2023-hf-update', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['study-champion-2011', 'study-guide-hf-2021', 'study-monitor-hf-2023'],
    relatedModuleLinks: ['qbank', 'haemodynamics', 'trials', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1162',
    batchId: 'phase-7a-batch-24',
    title: 'Cardiac Myosin Inhibitor (Mavacamten) Safety Monitoring in Obstructive HCM',
    category: 'Cardiomyopathies',
    subcategory: 'Hypertrophic cardiomyopathy pharmacotherapy',
    learningObjective: 'Initiate and safely monitor cardiac myosin inhibitor therapy (mavacamten) in symptomatic obstructive hypertrophic cardiomyopathy according to 2023 ESC and 2024 AHA/ACC guidelines.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 100,
    patientDemographics: '49-year-old woman',
    medicalHistory: 'Symptomatic obstructive hypertrophic cardiomyopathy (NYHA Class III dyspnoea and exertional lightheadedness) despite maximally tolerated metoprolol succinate 200 mg daily. Resting LVOT gradient 58 mmHg, Valsalva gradient 86 mmHg, LVEF 68%. Prefers medical therapy over septal myectomy if effective.',
    clinicalExamination: 'BP 124/76 mmHg, HR 58 bpm. Harsh crescendo-decrescendo systolic murmur at left sternal border increasing markedly with Valsalva.',
    clinicalVignette: 'A 49-year-old woman with obstructive HCM remains NYHA Class III despite maximal beta-blocker therapy, with Valsalva LVOT gradient 86 mmHg and baseline LVEF 68%. Her cardiologist proposes adding mavacamten (a selective cardiac myosin ATPase inhibitor). Which statement regarding mavacamten eligibility, efficacy, and mandatory safety monitoring is correct?',
    investigations: [
      { label: 'Transthoracic Echo', value: 'Basal septal thickness 21 mm, SAM of mitral valve, resting LVOT gradient 58 mmHg, Valsalva gradient 86 mmHg, LVEF 68%', abnormal: true },
      { label: 'CYP2C19 Genotyping', value: 'Normal metaboliser (*1/*1)', abnormal: false },
      { label: 'Pregnancy Test', value: 'Negative; using reliable non-hormonal contraception', abnormal: false }
    ],
    options: [
      'Mavacamten should be combined with disopyramide and high-dose verapamil simultaneously for synergistic gradient reduction',
      'Mavacamten is an effective guideline-recommended second-line therapy (Class I AHA/ACC 2024; Class IIa ESC 2023) that reduces LVOT gradients and symptoms, requires mandatory serial LVEF echocardiographic surveillance (temporarily interrupting therapy if LVEF drops below 50%), and is contraindicated in pregnancy',
      'Once started, mavacamten requires no follow-up echocardiography because cardiac myosin inhibitors never reduce LVEF',
      'Mavacamten is Class I first-line monotherapy in asymptomatic non-obstructive HCM with LVEF 48%',
      'Mavacamten permanently replaces implantable cardioverter-defibrillators in high-risk HCM patients'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Mavacamten (validated in EXPLORER-HCM and VALOR-HCM) directly reduces excessive actin-myosin cross-bridge formation, dramatically lowering resting/provoked LVOT gradients, improving NYHA class and peak VO2, and reducing eligibility for septal reduction therapy. Because its mechanism is negative inotropy, mandatory serial echocardiography (at weeks 4, 8, 12, then every 12 weeks) is required to interrupt dosing if LVEF falls below 50%; it is strictly teratogenic (contraindicated in pregnancy) and subject to CYP2C19/CYP3A4 interactions.',
    incorrectOptionExplanations: {
      '0': 'Combining mavacamten with disopyramide (or dual beta-blocker + verapamil/diltiazem) carries excessive risk of acute severe LV systolic dysfunction and heart failure and is contraindicated.',
      '2': 'Approximately 5-10% of patients develop reversible LVEF reduction <50% on mavacamten; structured REMS/echocardiographic LVEF monitoring is mandatory.',
      '3': 'Mavacamten is NOT indicated in asymptomatic patients, NOT approved for non-obstructive HCM, and MUST NOT be initiated if baseline LVEF is <55%.',
      '4': 'Mavacamten treats symptomatic LVOT obstruction and has no proven role in replacing ICDs for primary/secondary sudden cardiac death prevention.'
    },
    pathophysiology: 'Sarcomeric HCM mutations cause hypercontractility through excess disordered-relaxed myosin heads forming actin-myosin cross-bridges; mavacamten stabilises myosin in the energy-conserving super-relaxed state, reducing hypercontractility, systolic anterior motion, and LVOT obstruction.',
    clinicalReasoning: 'Both the 2024 AHA/ACC HCM guidelines (Class I as second-line option alongside disopyramide or septal reduction therapy) and 2023 ESC Cardiomyopathies guidelines (Class IIa) endorse mavacamten for persistent symptomatic obstructive HCM (NYHA II-III, LVEF >=55%) after beta-blocker or non-DHP CCB. Screen CYP2C19 metaboliser status (poor metabolisers require lower starting/maximum doses) and avoid strong CYP2C19/3A4 inhibitors (e.g., omeprazole/clarithromycin).',
    clinicalManagementImplications: 'Enrol in structured echocardiographic surveillance (check Valsalva gradient and LVEF at weeks 4, 8, 12 and every 12 weeks), pause immediately if LVEF <50% or acute intercurrent AF/infection causes HF, and counsel on effective contraception during and for 4 months after stopping therapy.',
    examinationPearl: 'Mavacamten in obstructive HCM: start only if LVEF >=55%, monitor serial echo LVEF (HOLD if LVEF <50%), check CYP2C19/CYP3A4 interactions (no omeprazole/disopyramide combo), and strictly contraindicated in pregnancy.',
    commonExaminationTrap: 'Failing to interrupt mavacamten when LVEF falls below 50% or co-prescribing it with disopyramide or strong CYP2C19 inhibitors like omeprazole.',
    guidelineIds: [
      { id: 'aha-acc-2024-hcm', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' }
    ],
    relatedModuleLinks: ['qbank', 'echo', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1163',
    batchId: 'phase-7a-batch-24',
    title: 'Anderson-Fabry Disease Cardiac Phenocopy Recognition via CMR Native T1 Mapping',
    category: 'Cardiomyopathies',
    subcategory: 'Infiltrative and metabolic HCM phenocopies',
    learningObjective: 'Distinguish Anderson-Fabry disease from sarcomeric HCM and cardiac amyloidosis using ECG clues, CMR native T1 mapping, and definitive biochemical/genetic testing.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Cardiac MRI interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 110,
    patientDemographics: '46-year-old man',
    medicalHistory: 'Progressive exertional dyspnoea, mild proteinuria, childhood history of burning acroparaesthesiae in hands and feet during fever, and scattered dark-red periumbilical angiokeratomas. No hypertension.',
    clinicalExamination: 'BP 118/72 mmHg, HR 58 bpm. Sustained apical impulse, no murmur, subtle periumbilical and groin angiokeratomas.',
    clinicalVignette: 'A 46-year-old man with unexplained concentric left ventricular hypertrophy (maximal wall thickness 18 mm) and mild proteinuria undergoes cardiac MRI. Native myocardial T1 at 1.5 T is markedly LOW (850 ms; normal 950-1,050 ms), extracellular volume (ECV) is normal (25%), and late gadolinium enhancement shows a focal mid-myocardial scar strictly confined to the basal inferolateral wall. His ECG shows LVH with a short PR interval (110 ms) and no delta wave. What is the most likely diagnosis and confirmatory test?',
    investigations: [
      { label: 'ECG', value: 'Sinus bradycardia 58 bpm, voltage LVH with deep lateral T-wave inversions, short PR interval (110 ms), no delta wave', abnormal: true },
      { label: 'Cardiac MRI (1.5 T)', value: 'Concentric LVH (18 mm), markedly LOW native T1 (850 ms), normal ECV (25%), focal basal inferolateral mid-wall LGE', abnormal: true },
      { label: 'Urinalysis', value: 'Urine albumin-to-creatinine ratio 48 mg/mmol (proteinuria)', abnormal: true }
    ],
    options: [
      'Transthyretin cardiac amyloidosis; confirm with 99mTc-DPD bone scintigraphy',
      'Sarcomeric MYBPC3 hypertrophic cardiomyopathy; confirm with endomyocardial biopsy',
      'Anderson-Fabry disease (X-linked GLA deficiency); confirm with leukocyte alpha-galactosidase A enzyme activity and GLA genetic sequencing',
      'Danon disease (LAMP2 deficiency); confirm with serum ceruloplasmin',
      'Cardiac haemochromatosis; confirm with myocardial T2* <10 ms'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Anderson-Fabry disease is an X-linked lysosomal storage disorder caused by GLA mutations leading to alpha-galactosidase A deficiency and intracellular accumulation of glycosphingolipids (globotriaosylceramide, Gb3). Because intracellular lipid shortens T1 relaxation times, Fabry disease uniquely causes LOW native myocardial T1 (with normal ECV, since storage is intracellular rather than extracellular), classically paired with basal inferolateral mid-wall LGE, short PR without pre-excitation, angiokeratomas, acroparaesthesiae, and proteinuria. In males, diagnosis is confirmed by severely reduced leukocyte/plasma alpha-galactosidase A activity plus GLA genetic sequencing (whereas heterozygous females require direct GLA genotyping because enzyme activity can be normal).',
    incorrectOptionExplanations: {
      '0': 'Cardiac amyloidosis expands the extracellular space with amyloid fibrils, causing markedly HIGH native T1 and markedly HIGH ECV (>40%) with diffuse subendocardial/transmural LGE—the exact opposite of Fabry disease.',
      '1': 'Sarcomeric HCM displays normal or mildly elevated native T1 (fibrosis), asymmetric septal hypertrophy, and RV insertion-point LGE rather than low native T1 and systemic angiokeratomas/proteinuria.',
      '3': 'Danon disease (LAMP2) presents in young males with massive LVH, true WPW pre-excitation (delta wave), skeletal myopathy, and intellectual disability, and has elevated—not low—T1; ceruloplasmin tests for Wilson disease.',
      '4': 'Iron overload lowers T2* (<20 ms) and T1, causing dilated/restrictive cardiomyopathy with cirrhosis/diabetes/bronze skin rather than concentric LVH with angiokeratomas and basal inferolateral LGE.'
    },
    pathophysiology: 'Intracellular sphingolipid (Gb3) deposition inside cardiomyocytes lowers native T1 relaxation times (even before overt LVH develops), while secondary chronic inflammation and replacement fibrosis classically localize to the basal inferolateral wall (where pseudo-normalisation of local T1 occurs within the scar).',
    clinicalReasoning: 'Remember the CMR Native T1 triad in unexplained LVH: (1) LOW Native T1 + Normal ECV + Basal inferolateral LGE = Fabry disease (lipid!); (2) HIGH Native T1 + Very HIGH ECV (>40%) = Cardiac Amyloidosis (extracellular amyloid!); (3) Normal/mildly high T1 + RV insertion LGE = Sarcomeric HCM.',
    clinicalManagementImplications: 'Initiate disease-specific therapy early (enzyme replacement therapy with agalsidase alfa/beta or oral pharmacological chaperone migalastat for amenable GLA mutations), avoid amiodarone (causes lysosomal phospholipidosis and worsens Fabry cardiomyopathy), perform X-linked cascade family screening, and note that the standard HCM Risk-SCD score is NOT validated for Fabry disease.',
    examinationPearl: 'Unexplained LVH + LOW CMR Native T1 + Normal ECV + Basal inferolateral mid-wall LGE + Short PR (no delta wave) = Anderson-Fabry disease (test alpha-Gal A in males, direct GLA genetics in females; AVOID amiodarone!).',
    commonExaminationTrap: 'Ordering alpha-galactosidase A enzyme activity alone to exclude Fabry disease in a female patient (females require GLA genetic testing due to X-inactivation) or confusing Fabry low T1 with amyloidosis high T1/high ECV.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'scmr-eacvi-2017-mapping-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'cmr', 'ecg', 'guidelines']
  })
];
