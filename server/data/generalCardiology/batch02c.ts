/**
 * Phase 7A General Cardiology Question Bank — Batch 2C (GC-0076 to GC-0088)
 *
 * Strictly protected server-side authoring records (13 original postgraduate questions).
 * Unpublished Draft status pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_02C: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0076',
    batchId: 'phase-7a-batch-02',
    title: 'Proximal isovelocity surface area quantification of central mitral regurgitation',
    category: 'Echocardiography principles',
    subcategory: 'PISA calculation and quantitative Doppler',
    learningObjective: 'Accurately calculate effective regurgitant orifice area (EROA) using the PISA formula and recognise its geometric assumptions.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '66-year-old man undergoing quantitative transthoracic echocardiography for a systolic murmur.',
    medicalHistory: 'Hypertension and mild exertional dyspnoea. No prior cardiac surgery.',
    clinicalExamination: 'BP 132/76 mmHg, HR 72 bpm regular, apical holosystolic murmur radiating to the axilla.',
    clinicalVignette:
      'During quantitative transthoracic echocardiography in a 66-year-old man with a central holosystolic mitral regurgitation jet, the colour Doppler baseline is shifted downward toward the direction of regurgitant flow to an aliasing velocity (Va) of 40 cm/s. At mid-systole, the measured hemispheric proximal isovelocity surface area (PISA) radius (r) is 1.0 cm. Continuous-wave Doppler aligned parallel to the MR jet records a peak regurgitant velocity (Vmax) of 500 cm/s (5.0 m/s) and an MR velocity-time integral (VTI) of 140 cm. Assuming an ideal hemispheric flow convergence shell, what are the calculated effective regurgitant orifice area (EROA) and regurgitant volume (RVol)?',
    investigations: [
      { label: 'Colour Doppler baseline shift', value: 'Aliasing velocity (Va) = 40 cm/s; PISA radius (r) = 1.0 cm', abnormal: true },
      { label: 'Continuous-wave Doppler (MR)', value: 'Peak velocity (Vmax) = 500 cm/s; MR VTI = 140 cm', abnormal: true },
    ],
    options: [
      'EROA 0.50 cm² and regurgitant volume 70 mL (consistent with severe MR)',
      'EROA 0.25 cm² and regurgitant volume 35 mL (consistent with moderate MR)',
      'EROA 0.80 cm² and regurgitant volume 112 mL (consistent with torrential MR)',
      'EROA 0.16 cm² and regurgitant volume 22 mL (consistent with mild MR)',
      'EROA 1.00 cm² and regurgitant volume 140 mL (consistent with severe MR)',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'By conservation of mass, instantaneous regurgitant flow rate Q = 2πr² × Va = 2 × 3.1416 × (1.0 cm)² × 40 cm/s ≈ 251.3 mL/s. Dividing flow rate by peak MR velocity yields EROA = Q / Vmax = 251.3 / 500 = 0.503 cm² (~0.50 cm²). Regurgitant volume RVol = EROA × MR VTI = 0.503 cm² × 140 cm ≈ 70.4 mL (~70 mL). Both EROA ≥0.40 cm² and RVol ≥60 mL meet ASE/EACVI quantitative criteria for severe primary mitral regurgitation.',
    incorrectOptionExplanations: {
      '1': '0.25 cm² erroneously uses πr² (a flat circle) instead of 2πr² (the surface area of a hemisphere), halving the true EROA and RVol.',
      '2': '0.80 cm² results from dividing by an incorrect velocity or using a sphere surface area (4πr²) instead of a hemisphere (2πr²).',
      '3': '0.16 cm² omits the factor of π in the hemispheric surface area equation.',
      '4': '1.00 cm² incorrectly doubles the hemispheric area (4πr² × 40 / 500 = 1.00 cm²).',
    },
    pathophysiology:
      'As blood accelerates toward a small regurgitant orifice, it forms concentric hemispheric shells of equal velocity; the flow crossing a visible aliasing shell (2πr² × Va) must equal the flow passing through the orifice (EROA × Vmax).',
    clinicalReasoning:
      'Always keep units consistent in centimetres and seconds (cm, cm/s, cm², mL). Remember the classic clinical pitfalls of PISA: non-hemispheric (crescentic) orifices in secondary MR underestimate severity, non-holosystolic late-systolic prolapse jets overestimate RVol if single-frame mid-systolic PISA is extrapolated across all systole, and eccentric jets impinging on the leaflet wall distort the convergence hemisphere.',
    clinicalManagementImplications:
      'Integrate PISA-derived EROA and RVol with vena contracta width, pulmonary venous flow reversal, left atrial/ventricular remodelling, and 3D colour Doppler planimetry (or CMR phase-contrast quantification) when eccentric or non-holosystolic jets limit single-frame PISA.',
    examinationPearl:
      'PISA shortcut when Va = 40 cm/s and Vmax = 500 cm/s: EROA ≈ 0.5 × r² (for r = 1.0 cm, EROA = 0.50 cm²; for r = 0.9 cm, EROA = 0.40 cm²).',
    commonExaminationTrap:
      'Forgetting the factor of 2 in the hemisphere surface area (2πr²) or mixing m/s with cm/s when computing EROA.',
    guidelineIds: [
      { id: 'ase-2017-native-regurgitation', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'calculators'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0077',
    batchId: 'phase-7a-batch-02',
    title: 'Discordant echocardiographic and catheterisation gradients in aortic stenosis with a small ascending aorta',
    category: 'Echocardiography principles',
    subcategory: 'Pressure recovery and energy loss index',
    learningObjective: 'Explain the pressure recovery phenomenon in aortic stenosis with a small sinotubular junction and calculate the energy loss index.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 105,
    patientDemographics: '74-year-old small-framed woman referred for discrepant aortic stenosis measurements.',
    medicalHistory: 'BSA 1.48 m². Mild exertional fatigue; normal coronary arteries on angiography.',
    clinicalExamination: 'BP 126/74 mmHg, HR 70 bpm regular, mid-systolic ejection murmur at the right upper sternal border.',
    clinicalVignette:
      'A 74-year-old woman (BSA 1.48 m²) undergoes transthoracic echocardiography for calcific aortic stenosis, which reports a peak aortic velocity of 4.1 m/s, mean transaortic gradient of 42 mmHg, and continuity-equation AVA of 0.88 cm² (indexed AVA 0.59 cm²/m²). However, subsequent invasive left heart catheterisation measures a much lower mean transaortic pressure gradient of 26 mmHg with identical heart rate and normal cardiac output. Repeat imaging demonstrates a narrow ascending aorta with a sinotubular junction diameter of 24 mm (cross-sectional area 4.5 cm²). Which physiological mechanism best explains this discrepancy, and how should severity be reclassified?',
    investigations: [
      { label: 'Transthoracic echo', value: 'Vmax 4.1 m/s, mean gradient 42 mmHg, AVA 0.88 cm², STJ diameter 24 mm (Aa 4.5 cm²)', abnormal: true },
      { label: 'Invasive cardiac catheterisation', value: 'Mean LV–ascending aortic gradient 26 mmHg; normal cardiac output 4.8 L/min' },
    ],
    options: [
      'Subaortic dynamic LVOT obstruction overestimating invasive catheterisation gradients',
      'Significant pressure recovery distal to the vena contracta in a small ascending aorta (<30 mm), overestimating net energy loss on Doppler; calculate the energy loss index (ELI)',
      'Doppler beam misalignment (>30° angle) causing overestimation of the true peak jet velocity',
      'Severe concomitant mitral regurgitation lowering the Doppler gradient relative to catheterisation',
      'Catheter damping artefact because invasive pull-back gradients are always higher than Doppler gradients',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Continuous-wave Doppler measures peak kinetic energy at the narrowest vena contracta (maximal pressure drop), whereas catheterisation measures net pressure loss downstream in the ascending aorta after a fraction of kinetic energy has converted back into static pressure ("pressure recovery"). Pressure recovery becomes clinically substantial when the ascending aorta / sinotubular junction diameter is small (<30 mm). Calculating the energy loss coefficient ELC = (AVA × Aa) / (Aa − AVA) = (0.88 × 4.5) / (4.5 − 0.88) = 1.09 cm², giving an energy loss index ELI = 1.09 / 1.48 = 0.74 cm²/m² (>0.60 cm²/m²), reclassifying this patient from severe to moderate aortic stenosis!',
    incorrectOptionExplanations: {
      '0': 'Subaortic obstruction would elevate rather than lower the catheter gradient measured from LV apex to ascending aorta.',
      '2': 'Doppler beam misalignment (cos θ < 1) always UNDERESTIMATES — never overestimates — peak velocity and pressure gradient.',
      '3': 'Concomitant mitral regurgitation lowers forward stroke volume and reduces both Doppler and catheter gradients unless the MR jet is mistakenly interrogated as AS.',
      '4': 'Because of pressure recovery, Doppler mean gradients are systematically equal to or HIGHER than catheter mean gradients (not lower), particularly in small aortas.',
    },
    pathophysiology:
      'As blood exits the stenotic orifice into the ascending aorta, flow decelerates and part of its kinetic energy reconverts into static pressure rather than being lost as heat/turbulence; a small sinotubular junction (<30 mm) minimises turbulent expansion, maximising pressure recovery and lowering true LV afterload.',
    clinicalReasoning:
      'Whenever Doppler suggests severe AS (AVA <1.0 cm²) in a patient with a small sinotubular junction (<30 mm), compute the Energy Loss Index: ELI = [(AVA × Aa) / (Aa − AVA)] / BSA. An ELI ≤0.60 cm²/m² confirms truly severe AS, whereas ELI >0.60 cm²/m² indicates moderate true haemodynamic load.',
    clinicalManagementImplications:
      'Reclassify as moderate aortic stenosis based on ELI 0.74 cm²/m² and concordant invasive haemodynamics; pursue close clinical and echocardiographic surveillance rather than premature valve replacement.',
    examinationPearl:
      'Pressure recovery is clinically important when STJ diameter <30 mm (especially in smaller women and prosthetic valves). Doppler sees vena contracta peak drop; cath sees recovered downstream pressure; ELI ≤0.60 cm²/m² defines severe AS.',
    commonExaminationTrap:
      'Dismissing a lower catheterisation gradient as "catheter error" without checking sinotubular junction diameter and computing the Energy Loss Index.',
    guidelineIds: [
      { id: 'ase-eacvi-2017-aortic-stenosis', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'haemodynamics', 'calculators'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0078',
    batchId: 'phase-7a-batch-02',
    title: 'Myocardial tissue characterisation in a transfusion-dependent young adult',
    category: 'Advanced cardiac imaging',
    subcategory: 'CMR T2* iron overload quantification',
    learningObjective: 'Interpret cardiac MRI T2* relaxation times for myocardial iron overload risk stratification and chelation escalation.',
    difficulty: 'Advanced',
    questionType: 'Cardiac MRI interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '24-year-old man with transfusion-dependent beta-thalassaemia major.',
    medicalHistory: 'Monthly red blood cell transfusions since infancy; poor adherence to oral deferasirox over the past 18 months. Currently asymptomatic on daily activities.',
    clinicalExamination: 'Pulse 76 bpm regular, BP 114/68 mmHg, clear chest, mild hepatomegaly, no ankle oedema.',
    clinicalVignette:
      'A 24-year-old asymptomatic man with transfusion-dependent beta-thalassaemia major and erratic chelation adherence undergoes surveillance cardiac MRI at 1.5 Tesla. Cine imaging demonstrates preserved LVEF (58%) with normal biventricular volumes. Serum ferritin is 2,900 µg/L. Mid-ventricular septal multi-echo gradient-echo T2* mapping yields a myocardial T2* value of 7.8 ms (normal >20 ms). Which clinical interpretation and action is most appropriate?',
    investigations: [
      { label: 'CMR cine function', value: 'LVEF 58%, RVEF 56%, normal chamber sizes' },
      { label: 'CMR myocardial T2* (1.5T)', value: '7.8 ms (normal >20 ms)', abnormal: true },
      { label: 'Serum ferritin', value: '2,900 µg/L', abnormal: true },
    ],
    options: [
      'Mild subclinical iron deposition requiring no change in therapy because LVEF is normal (58%)',
      'Low cardiac risk because serum ferritin correlates perfectly with myocardial iron and must exceed 5,000 µg/L before heart failure occurs',
      'Severe myocardial iron overload carrying a high near-term (~47% 1-year) risk of heart failure and arrhythmia despite preserved LVEF, mandating urgent intensification of iron chelation therapy',
      'Endomyocardial biopsy is mandatory before modifying chelation because T2* is unreliable at 1.5 Tesla',
      'Immediate prophylactic ICD implantation is indicated for all patients with T2* <10 ms regardless of LVEF',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Myocardial T2* <10 ms at 1.5 Tesla defines SEVERE myocardial iron overload. In the landmark Kirk et al. prospective cohort (Circulation 2009), patients with T2* <10 ms had a dramatically elevated 1-year risk of developing heart failure (relative risk 160; nearly half developing heart failure within 12 months if untreated) and fatal arrhythmias even when baseline LVEF was still normal. Urgent intensification of iron chelation (e.g., combined deferoxamine + deferiprone or optimised high-dose chelation) with close repeat T2* surveillance is required.',
    incorrectOptionExplanations: {
      '0': 'LVEF remains preserved until late in iron-overload cardiomyopathy and then deteriorates precipitously; waiting for LVEF to fall misses the crucial reversible therapeutic window.',
      '1': 'Serum ferritin and liver iron concentration correlate poorly with myocardial iron loading; patients can have severe myocardial iron overload despite moderate ferritin values.',
      '3': 'Cardiac MRI T2* at 1.5T is the non-invasive gold standard for myocardial iron quantification; endomyocardial biopsy is invasive, prone to sampling error, and unnecessary.',
      '4': 'Reversible myocardial iron overload is managed first with aggressive iron chelation and arrhythmia monitoring, not routine primary-prevention ICD implantation with normal LVEF.',
    },
    pathophysiology:
      'Paramagnetic intracellular iron (haemosiderin and labile iron) creates local magnetic field inhomogeneities that accelerate transverse spin-spin relaxation, shortening myocardial T2* (and native T1) inversely with myocardial iron concentration.',
    clinicalReasoning:
      'Key 1.5T myocardial T2* thresholds: >20 ms = normal (no cardiac iron); 10–20 ms = mild-to-moderate iron overload; <10 ms = severe iron overload with high imminent heart failure and arrhythmia risk. Deferiprone has superior myocardial iron clearance and is frequently combined with deferoxamine in severe loading.',
    clinicalManagementImplications:
      'Urgently intensify chelation therapy (haematology–cardiology multidisciplinary care), perform Holter monitoring for arrhythmias, and repeat CMR T2* in 3–6 months to confirm rising T2* values.',
    examinationPearl:
      'Myocardial T2* thresholds at 1.5T: >20 ms normal, 10–20 ms mild/moderate, <10 ms SEVERE iron overload (very high 1-year HF risk even with normal LVEF; Kirk et al.).',
    commonExaminationTrap:
      'Being falsely reassured by a normal LVEF (58%) when myocardial T2* is <10 ms — systolic decline is a late and rapidly lethal event in cardiac siderosis.',
    guidelineIds: [
      { id: 'scmr-eacvi-2017-mapping-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'scmr-2020-standardized-protocols', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['study-kirk-2009-t2star'],
    relatedModuleLinks: ['cmr', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0079',
    batchId: 'phase-7a-batch-02',
    title: 'Pre-procedural cardiac CT annular sizing and coronary risk assessment before TAVI',
    category: 'Advanced cardiac imaging',
    subcategory: 'Pre-TAVI ECG-gated cardiac CT',
    learningObjective: 'Apply SCCT pre-TAVI cardiac CT principles regarding systolic annular sizing and anatomical predictors of coronary ostial obstruction.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 105,
    patientDemographics: '81-year-old woman undergoing pre-TAVI cardiac CT planning.',
    medicalHistory: 'Symptomatic severe calcific aortic stenosis (AVA 0.70 cm², mean gradient 49 mmHg), LVEF 62%, STS-PROM 5.4%.',
    clinicalExamination: 'BP 134/76 mmHg, HR 66 bpm regular, classic late-peaking harsh aortic systolic murmur.',
    clinicalVignette:
      'An 81-year-old woman with symptomatic severe calcific aortic stenosis undergoes retrospectively ECG-gated pre-TAVI cardiac CT angiography. Multiplanar reconstruction at the basal hinge-point virtual ring shows an aortic annulus area of 412 mm² in mid-systole (30% R-R interval) and 368 mm² in end-diastole (75% R-R interval). Additional root measurements reveal left main coronary ostial height of 8.2 mm above the annular plane, bulky calcification at the tip of the left coronary cusp (leaflet length 14.5 mm), and shallow sinuses of Valsalva measuring 25.5 mm in diameter. Which statement regarding TAVI planning is most accurate?',
    investigations: [
      { label: 'Annular area (systole vs diastole)', value: '412 mm² (30% R-R systolic) vs 368 mm² (75% R-R diastolic)', abnormal: true },
      { label: 'Coronary ostium & root geometry', value: 'Left main height 8.2 mm; left cusp length 14.5 mm with bulky tip calcium; sinus of Valsalva 25.5 mm', abnormal: true },
    ],
    options: [
      'Size the transcatheter valve using the smaller diastolic annular area (368 mm²) to minimise annular rupture risk',
      'Proceed with routine transfemoral TAVI because left main coronary obstruction only occurs when ostial height is under 4 mm',
      'Use standard 2D transthoracic echocardiography LVOT diameter instead of CT for valve sizing because CT overestimates circular area',
      'Size the valve using the larger systolic annular dimensions (412 mm²) and recognise high risk for left main coronary obstruction requiring surgical AVR reconsideration or coronary protection (e.g., BASILICA/chimney stenting)',
      'Order non-ECG-gated chest CT to reassess sinus of Valsalva diameter without motion artefact',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'The aortic annulus is elliptical and reaches its largest area and perimeter during systole (20–40% R-R); SCCT pre-TAVI guidelines mandate sizing on the SYSTOLIC phase (412 mm²) to avoid valve undersizing, paravalvular leak, and embolisation. Simultaneously, this patient exhibits classic high-risk predictors of acute left main coronary obstruction during native leaflet displacement: low coronary ostial height (<10–12 mm), narrow sinuses of Valsalva (<28–30 mm), and bulky calcified leaflet length exceeding coronary height (14.5 mm > 8.2 mm). The Heart Team must reconsider SAVR or plan deliberate coronary protection (pre-emptive guidewire/stent or BASILICA leaflet laceration).',
    incorrectOptionExplanations: {
      '0': 'Sizing on diastole underestimates true systolic annular dimensions, increasing the risk of significant paravalvular regurgitation and transcatheter valve migration.',
      '1': 'Coronary obstruction risk rises sharply whenever ostial height is <10–12 mm combined with narrow sinuses of Valsalva (<28–30 mm) and long bulky leaflets — 8.2 mm with 25.5 mm sinuses is very high risk.',
      '2': '2D TTE measures a single anteroposterior diameter assuming circular geometry, systematically underestimating the elliptical annulus compared with 3D ECG-gated cardiac CT.',
      '4': 'Non-ECG-gated CT introduces severe cardiac motion blur at the aortic root and cannot accurately measure annular or coronary ostial geometry.',
    },
    pathophysiology:
      'During transcatheter valve deployment, calcified native aortic cusps are pushed upward and outward toward the sinotubular wall; if the sinus of Valsalva is shallow (<28–30 mm) and the coronary ostium sits low (<10 mm) beneath a longer calcified leaflet, the displaced leaflet seals the coronary ostium, causing catastrophic acute myocardial ischaemia.',
    clinicalReasoning:
      'ECG-gated systolic multiplanar reconstruction defines both optimal prosthesis sizing (area for balloon-expandable, perimeter for self-expanding) and anatomical hazards (coronary occlusion, subannular LVOT calcification predisposing to annular rupture, and iliofemoral tortuosity/calcification).',
    clinicalManagementImplications:
      'Present these CT risk metrics at the multidisciplinary Heart Team: weigh SAVR versus TAVI with dedicated left main protection (BASILICA intentional leaflet laceration or snorkel/chimney wire-stent readiness) and select prosthesis type/size on systolic 412 mm² area.',
    examinationPearl:
      'Pre-TAVI CT rules: always size the annulus in SYSTOLE (largest dimension), and flag coronary obstruction risk whenever coronary height <10–12 mm + sinus of Valsalva <28–30 mm + bulky leaflet > ostial height.',
    commonExaminationTrap:
      'Using diastolic CT reconstructions (used for coronary artery interpretation) to size the TAVI aortic annulus, resulting in dangerous valve undersizing.',
    guidelineIds: [
      { id: 'scct-2019-tavi-ct-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0080',
    batchId: 'phase-7a-batch-02',
    title: 'Dual antiplatelet duration after drug-eluting stent implantation in a high-bleeding-risk patient',
    category: 'Interventional cardiology',
    subcategory: 'High bleeding risk PCI and shortened DAPT',
    learningObjective: 'Apply ARC-HBR criteria, MASTER DAPT, and TWILIGHT evidence to de-escalate DAPT duration safely in high-bleeding-risk PCI.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '78-year-old man 4 weeks after percutaneous coronary intervention.',
    medicalHistory: 'Presented with NSTEMI treated with a single contemporary biodegradable-polymer sirolimus-eluting stent in the mid-right coronary artery (uncomplicated PCI). History of severe upper gastrointestinal bleeding 4 months ago requiring transfusion (Hb 102 g/L at baseline), CKD stage 3b (eGFR 38 mL/min/1.73 m²), and age 78 years.',
    clinicalExamination: 'Pain-free, BP 126/74 mmHg, HR 64 bpm regular, no ongoing bleeding, Hb stable at 104 g/L on proton pump inhibitor.',
    clinicalVignette:
      'A 78-year-old man (baseline Hb 102 g/L, eGFR 38 mL/min/1.73 m², major GI haemorrhage 4 months ago) underwent uncomplicated single-vessel contemporary drug-eluting stent PCI for NSTEMI 1 month ago. He has remained free of ischaemic or bleeding events during the first 30 days on aspirin plus clopidogrel with pantoprazole. He meets multiple ARC-HBR major and minor criteria. Based on MASTER DAPT, TWILIGHT, and the 2023 ESC ACS Guidelines, what is the most appropriate antiplatelet strategy at 1 month?',
    investigations: [
      { label: 'ARC-HBR criteria', value: '2 Major (prior GI bleed <6 mo, Hb <110 g/L) + 2 Minor (age ≥75 y, CKD eGFR 38)', abnormal: true },
      { label: 'PCI complexity', value: 'Single mid-RCA contemporary DES; optimal angiographic expansion; event-free at 30 days' },
    ],
    options: [
      'Mandatory continuation of aspirin plus prasugrel for 12 months because the index presentation was NSTEMI',
      'Discontinue all antiplatelet agents at 1 month to eliminate bleeding risk completely',
      'Switch to aspirin plus full-dose rivaroxaban 20 mg daily for 12 months',
      'Extend triple therapy with warfarin, aspirin, and clopidogrel for 6 months',
      'Abbreviate DAPT to 1 month and transition to single antiplatelet therapy (P2Y12 inhibitor monotherapy such as clopidogrel, or aspirin) to significantly reduce major bleeding without increasing ischaemic events',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'This patient satisfies multiple ARC-HBR major criteria (spontaneous major bleeding within 6 months and haemoglobin <110 g/L) plus minor criteria (age ≥75, CKD). In MASTER DAPT (n=4,579 ARC-HBR patients, ~48% ACS), stopping DAPT at 1 month and continuing single antiplatelet therapy (predominantly clopidogrel) was non-inferior for net and major adverse cardiac/cerebral events while significantly lowering major or clinically relevant non-major bleeding (6.5% vs 9.4%). Similarly, TWILIGHT showed 3 months DAPT followed by ticagrelor monotherapy halved BARC 2–5 bleeding without increasing death, MI, or stroke. The 2023 ESC ACS Guidelines endorse shortening DAPT to 1 month (Class IIb) or 3–6 months (Class IIa) followed by SAPT (preferably P2Y12 inhibitor monotherapy) in HBR patients.',
    incorrectOptionExplanations: {
      '0': 'Prasugrel is generally avoided in elderly (≥75 y) high-bleeding-risk patients, and rigid 12-month potent DAPT carries prohibitive recurrent haemorrhage risk in ARC-HBR patients.',
      '1': 'Stopping ALL antiplatelet therapy at 1 month after DES implantation leaves the fresh stent unprotected and carries an unacceptable risk of catastrophic stent thrombosis.',
      '2': 'Full-dose rivaroxaban 20 mg is an atrial fibrillation anticoagulation dose (not indicated here) and dramatically elevates GI bleeding.',
      '3': 'There is no indication for warfarin (no AF or mechanical valve), and triple therapy would cause severe bleeding harm.',
    },
    pathophysiology:
      'Modern thin-strut biocompatible/biodegradable-polymer drug-eluting stents endothelialise rapidly, markedly lowering subacute stent thrombosis risk beyond 30 days so that bleeding risk outweighs ischaemic benefit from prolonged DAPT in HBR cohorts.',
    clinicalReasoning:
      'ARC-HBR defines high bleeding risk as ≥1 major criterion (e.g., oral anticoagulation, severe CKD eGFR <30, Hb <110 g/L, spontaneous bleeding <6 mo) or ≥2 minor criteria (age ≥75, moderate CKD, mild anaemia). In event-free HBR patients with non-complex PCI, transitioning to P2Y12 inhibitor monotherapy (or aspirin) after 1–3 months preserves stent protection while cutting major bleeding.',
    clinicalManagementImplications:
      'Transition to clopidogrel 75 mg daily (or aspirin 75–100 mg daily) at 1 month, maintain daily PPI gastroprotection, and educate the patient never to interrupt single antiplatelet therapy without cardiology advice.',
    examinationPearl:
      'MASTER DAPT (1 month DAPT -> SAPT in ARC-HBR) and TWILIGHT (3 months DAPT -> ticagrelor monotherapy) both significantly cut bleeding without increasing ischaemic events.',
    commonExaminationTrap:
      'Insisting on 12 months of potent DAPT after NSTEMI despite overwhelming ARC-HBR major bleeding criteria.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'arc-hbr-2019-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-master-dapt', 'trial-twilight'],
    relatedModuleLinks: ['angiography', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0081',
    batchId: 'phase-7a-batch-02',
    title: 'Multivessel coronary disease with viable myocardium in severe ischaemic cardiomyopathy',
    category: 'Interventional cardiology',
    subcategory: 'Revascularisation in ischaemic LV dysfunction',
    learningObjective: 'Interpret the REVIVED-BCIS2 randomised trial regarding PCI versus optimal medical therapy in severe ischaemic LV systolic dysfunction.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 110,
    patientDemographics: '70-year-old man with severe ischaemic left ventricular systolic dysfunction.',
    medicalHistory: 'LVEF 28%, NYHA Class II dyspnoea, NO limiting angina (CCS Class 0). On maximally tolerated sacubitril/valsartan, carvedilol, eplerenone, dapagliflozin, and atorvastatin with CRT-D in situ.',
    clinicalExamination: 'Euvolaemic, BP 114/68 mmHg, HR 62 bpm regular, clear chest, no peripheral oedema.',
    clinicalVignette:
      'A 70-year-old man with chronic ischaemic cardiomyopathy (LVEF 28%), NYHA Class II dyspnoea, and NO angina undergoes coronary angiography showing severe proximal LAD and proximal circumflex disease (no left main stenosis; BCIS jeopardy score 8). Cardiac MRI confirms extensive viable hibernating myocardium (>6 dysfunctional segments with <25% transmural LGE). He is stable on optimal quadruple HFrEF therapy plus CRT-D. Surgical risk for CABG is prohibitive due to severe COPD and porcelain aorta. Based on the REVIVED-BCIS2 trial, what should you advise regarding multivessel PCI purely to improve survival and LVEF?',
    investigations: [
      { label: 'Coronary angiography', value: 'Severe proximal LAD and LCx stenoses; unobstructed left main; BCIS jeopardy score 8', abnormal: true },
      { label: 'Cardiac MRI viability', value: 'LVEF 28%; 7 dysfunctional segments with <25% transmural LGE (viable)', abnormal: true },
      { label: 'Symptom burden', value: 'NYHA Class II dyspnoea; CCS Class 0 (no angina)' },
    ],
    options: [
      'Multivessel PCI added to optimal medical therapy did NOT reduce all-cause mortality or heart failure hospitalisation and did NOT produce incremental LVEF recovery compared with OMT alone in REVIVED-BCIS2',
      'Multivessel PCI doubled 2-year LVEF recovery and reduced all-cause mortality by 38% in REVIVED-BCIS2 whenever CMR showed viable myocardium',
      'Presence of extensive viability on CMR proved mandatory for survival benefit from PCI in REVIVED-BCIS2',
      'PCI is superior to CABG in all patients with LVEF ≤35% and three-vessel disease',
      'Optimal medical therapy should be discontinued after multivessel PCI once hibernating myocardium is revascularised',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In REVIVED-BCIS2 (n=700, LVEF ≤35%, extensive CAD amenable to PCI, demonstrable myocardial viability, and mostly minimal/no angina), adding multivessel PCI to optimal medical therapy did NOT reduce the primary composite outcome of all-cause death or heart failure hospitalisation (37.2% vs 38.0%; HR 0.99, p=0.96) over 3.4 years, nor did it improve LVEF recovery at 6 or 12 months beyond OMT alone. Moreover, viability extent did not identify a subgroup that benefited from PCI. Therefore, routine PCI solely to improve prognosis or LVEF in angina-free ischaemic HFrEF is not supported.',
    incorrectOptionExplanations: {
      '1': 'REVIVED-BCIS2 was completely neutral for both all-cause death/HF hospitalisation (HR 0.99) and incremental LVEF improvement.',
      '2': 'The REVIVED-BCIS2 viability substudy demonstrated that neither extent of viable myocardium nor scar burden modified the neutral effect of PCI over OMT (though scar burden predicted overall prognosis).',
      '3': 'Unlike PCI in REVIVED-BCIS2, CABG in STICHES (10-year follow-up) demonstrated a significant long-term mortality reduction in surgically eligible patients with LVEF ≤35% and multivessel CAD.',
      '4': 'Quadruple HFrEF GDMT is the cornerstone of survival and reverse remodelling and must NEVER be discontinued after revascularisation.',
    },
    pathophysiology:
      'In chronic ischaemic cardiomyopathy on modern quadruple GDMT and device therapy, myocardial remodelling and progressive failure are driven by neurohormonal activation and scar-related remodelling rather than reversible demand ischaemia alone; unlike CABG (which bypasses entire proximal vulnerable segments protecting against future plaque rupture), focal PCI treats individual lesions without altering global atherosclerotic progression.',
    clinicalReasoning:
      'Distinguish carefully between CABG (STICHES 10-year mortality benefit in surgical candidates with LVEF ≤35% and multivessel CAD — Class I in 2024 ESC CCS) and PCI (REVIVED-BCIS2 neutral for death, HF hospitalisation, and LVEF in angina-free HFrEF). PCI remains appropriate in ischaemic HFrEF if the patient has refractory limiting angina or acute coronary syndrome.',
    clinicalManagementImplications:
      'Continue maximally tolerated quadruple HFrEF GDMT, lipid/secondary prevention therapy, and CRT-D management; defer prognostic multivessel PCI in the absence of limiting angina, left main disease, or ACS.',
    examinationPearl:
      'Contrast STICHES (CABG lowered 10-year mortality in LVEF ≤35% multivessel CAD) with REVIVED-BCIS2 (PCI + OMT showed HR 0.99 — NO mortality, HF hospitalisation, or LVEF benefit over OMT even with CMR viability).',
    commonExaminationTrap:
      'Assuming demonstrable CMR viability automatically mandates percutaneous revascularisation to boost LVEF and survival in angina-free ischaemic cardiomyopathy.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-revived-bcis2'],
    relatedModuleLinks: ['angiography', 'cmr', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0082',
    batchId: 'phase-7a-batch-02',
    title: 'Abrupt loss of distal epicardial flow immediately after primary PCI stent deployment',
    category: 'Interventional cardiology',
    subcategory: 'Coronary no-reflow phenomenon',
    learningObjective: 'Recognise coronary no-reflow during primary PCI and execute evidence-based microvascular pharmacotherapy rather than harmful mechanical escalation.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '62-year-old man undergoing primary PCI for late-presenting inferior STEMI.',
    medicalHistory: 'Presented 7 hours after symptom onset with acute inferior ST-elevation myocardial infarction and large thrombus burden in the proximal right coronary artery.',
    clinicalExamination: 'On the cath lab table: sudden recurrence of severe chest pain, BP drops from 118/72 to 94/58 mmHg, monitor shows resurgent ST elevation in leads II, III, and aVF.',
    clinicalVignette:
      'A 62-year-old man presenting 7 hours after onset of inferior STEMI undergoes primary PCI of a thrombus-laden proximal right coronary artery occlusion. Immediately after high-pressure stent deployment and post-dilatation, repeat angiography shows a widely patent proximal stent with NO coronary dissection, NO epicardial spasm, and NO residual macro-thrombus, yet contrast stagnates mid-vessel with TIMI 0–1 distal flow and myocardial blush grade 0. Chest pain and inferior ST-segment elevation abruptly recur. What is the most appropriate immediate cath-lab intervention?',
    investigations: [
      { label: 'Coronary angiography', value: 'Patent proximal RCA stent without dissection or epicardial spasm; abrupt TIMI 0–1 flow and MBG 0', abnormal: true },
      { label: 'Cath-lab telemetry', value: 'Recurrent 3 mm ST elevation in leads II, III, and aVF; BP 94/58 mmHg', abnormal: true },
    ],
    options: [
      'Perform repeated high-pressure post-dilatation with an oversized non-compliant balloon inside the stent',
      'Administer intracoronary microvascular vasodilators (such as adenosine, sodium nitroprusside, or verapamil/nicardipine) delivered distally via a microcatheter/aspiration catheter, plus bailout GP IIb/IIIa inhibitor if high thrombus burden',
      'Deploy a second overlapping drug-eluting stent distally into the angiographically normal mid-RCA',
      'Administer intravenous protamine immediately to reverse unfractionated heparin',
      'Inject intracoronary ergonovine to confirm microvascular integrity',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Abrupt TIMI 0–1 flow despite an open, undissected epicardial stent in a late-presenting, thrombus-rich STEMI is classic coronary NO-REFLOW (microvascular obstruction from distal atherothrombotic embolisation, arteriolar vasospasm, endothelial oedema, and neutrophil plugging). First confirm no epicardial mechanical complication (dissection/haematoma/thrombus), then deliver intracoronary microvascular vasodilators (adenosine, sodium nitroprusside, nicardipine, or verapamil — noting hypotension/AV block risk) directly into the distal vascular bed via a microcatheter or dual-lumen catheter, with bailout GP IIb/IIIa inhibition for heavy micro-thrombus.',
    incorrectOptionExplanations: {
      '0': 'Repeated high-pressure ballooning in an already well-expanded stent dislodges additional necrotic core and micro-thrombus distally, severely worsening no-reflow.',
      '2': 'Stenting an angiographically normal distal epicardial segment treats nothing because the obstruction resides in the distal microcirculation (<200 µm).',
      '3': 'Reversing heparin during acute PCI precipitates immediate catastrophic acute stent thrombosis.',
      '4': 'Ergonovine is a potent coronary vasoconstrictor that would provoke severe spasm and worsen myocardial ischaemia.',
    },
    pathophysiology:
      'No-reflow reflects acute microvascular obstruction driven by four synergistic mechanisms: distal embolisation of friable plaque/thrombus, microvascular vasospasm, ischaemia–reperfusion endothelial swelling/capillary compression, and platelet-neutrophil microaggregates.',
    clinicalReasoning:
      'Always exclude epicardial causes first (proximal/distal edge dissection, intramural haematoma, acute stent thrombosis, guide-induced spasm) using careful angiographic views or IVUS/OCT if unclear. Delivering vasodilators through the guide catheter often fails because zero forward flow prevents drug from reaching the capillary bed — selective distal delivery via a microcatheter ensures therapeutic microvascular concentrations.',
    clinicalManagementImplications:
      'Deliver distal intracoronary adenosine (or nitroprusside/nicardipine/epinephrine if hypotensive), verify ACT (250–300 s), consider bailout IV/IC GP IIb/IIIa inhibitor for thrombus burden, support haemodynamics, and avoid further unnecessary balloon inflations.',
    examinationPearl:
      'No-reflow = patent epicardial stent + TIMI 0–1 flow. Deliver intracoronary vasodilators (adenosine, nitroprusside, nicardipine, verapamil) DISTALLY via microcatheter; never repeatedly balloon a well-expanded stent.',
    commonExaminationTrap:
      'Injecting vasodilators solely into the ostial guiding catheter when TIMI 0 flow prevents drug transit to the distal microcirculation, or aggressively post-dilating the stent.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C-LD' },
    ],
    relatedModuleLinks: ['angiography', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0083',
    batchId: 'phase-7a-batch-02',
    title: 'Residual hypercholesterolaemia in a statin-intolerant secondary prevention patient',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Statin intolerance and non-statin lipid lowering',
    learningObjective: 'Integrate CLEAR Outcomes evidence with ESC/EAS and ACC non-statin pathways for confirmed statin-intolerant high-risk patients.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '64-year-old woman with established coronary artery disease and documented statin intolerance.',
    medicalHistory: 'Prior NSTEMI with LAD stenting 2 years ago. Developed reproducible severe proximal myalgias on three separate statins (atorvastatin, rosuvastatin low-dose, and pravastatin alternating-day rechallenge) resolving completely off therapy. Currently taking ezetimibe 10 mg daily.',
    clinicalExamination: 'BP 124/72 mmHg, HR 66 bpm, BMI 29 kg/m², normal physical examination.',
    clinicalVignette:
      'A 64-year-old woman with prior NSTEMI and confirmed multi-agent statin intolerance (including low-dose alternate-day hydrophilic statin rechallenge) is currently treated with ezetimibe 10 mg daily. Her fasting lipid panel shows LDL-cholesterol 3.4 mmol/L (131 mg/dL), triglycerides 1.5 mmol/L (133 mg/dL), serum urate 310 µmol/L (normal), and normal liver and renal function. She has no history of gout. Based on the CLEAR Outcomes trial and the 2025 ESC/EAS Dyslipidaemia Focused Update, which statement best guides evidence-based lipid-lowering escalation?',
    investigations: [
      { label: 'Fasting lipid panel on ezetimibe', value: 'LDL-C 3.4 mmol/L (131 mg/dL), HDL-C 1.3 mmol/L, TG 1.5 mmol/L', abnormal: true },
      { label: 'Safety labs', value: 'eGFR 78 mL/min/1.73 m², ALT 22 U/L, urate 310 µmol/L (no gout history)' },
    ],
    options: [
      'Accept LDL-C 3.4 mmol/L because non-statin agents have never reduced cardiovascular outcomes in statin-intolerant patients',
      'Add fenofibrate 160 mg daily as first-line LDL-cholesterol lowering therapy',
      'Add bempedoic acid (or a PCSK9 monoclonal antibody if target <1.4 mmol/L requires >50% further reduction), noting that bempedoic acid is a hepatic prodrug avoiding skeletal muscle myotoxicity and reduced 4-point MACE in CLEAR Outcomes',
      'Add extended-release niacin 2 g daily to lower LDL-C and raise HDL-C',
      'Discontinue ezetimibe and prescribe high-dose red yeast rice supplements for equivalent potency without statin side effects',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In very-high-risk ASCVD patients (target LDL-C <1.4 mmol/L and ≥50% reduction), LDL-C 3.4 mmol/L on ezetimibe alone is far above goal. Bempedoic acid (ATP-citrate lyase inhibitor) is activated exclusively in the liver (by ACSVL1, absent in skeletal muscle), avoiding statin-associated myopathy; in CLEAR Outcomes (n=13,970 statin-intolerant patients), bempedoic acid lowered LDL-C by ~21% and significantly reduced 4-component MACE by 13% (HR 0.87) and fatal/non-fatal MI by 23%. Because she requires a ~60% further LDL-C reduction to reach <1.4 mmol/L, combining ezetimibe with bempedoic acid and/or a PCSK9 inhibitor (evolocumab/alirocumab, reducing LDL-C ~55–60% with proven FOURIER/ODYSSEY outcomes) is Class I guideline-directed care.',
    incorrectOptionExplanations: {
      '0': 'Both PCSK9 inhibitors (FOURIER, ODYSSEY OUTCOMES) and bempedoic acid (CLEAR Outcomes) have definitive randomised cardiovascular outcomes evidence reducing MACE.',
      '1': 'Fibrates primarily lower triglycerides and have minimal LDL-C efficacy and neutral MACE outcomes in modern statin-era trials (PROMINENT).',
      '3': 'Niacin failed to reduce MACE in AIM-HIGH and HPS2-THRIVE while significantly increasing diabetes, myopathy, infection, and bleeding.',
      '4': 'Red yeast rice contains monacolin K (chemically identical to lovastatin) in unstandardised doses and causes the same statin myopathy without quality control.',
    },
    pathophysiology:
      'Bempedoic acid inhibits hepatic ATP-citrate lyase upstream of HMG-CoA reductase, upregulating hepatic LDL receptors to clear circulating ApoB particles while sparing skeletal myocytes that lack the activating enzyme ACSVL1; modest hyperuricaemia/gout and tendon rupture are the principal adverse effects to monitor.',
    clinicalReasoning:
      'Calculate the exact percentage LDL-C drop needed: from 3.4 mmol/L to <1.4 mmol/L requires ~59% reduction. Bempedoic acid adds ~20–25% LDL-C reduction on top of ezetimibe (fixed-dose bempedoic acid + ezetimibe reduces LDL-C ~38% from untreated baseline), while a PCSK9 mAb adds ~55–60% — making bempedoic acid ± PCSK9i ideal evidence-based escalation in statin-intolerant very-high-risk ASCVD.',
    clinicalManagementImplications:
      'Add bempedoic acid 180 mg daily (monitoring serum urate for gout) and escalate to a PCSK9 monoclonal antibody (evolocumab or alirocumab) to achieve ESC very-high-risk LDL-C <1.4 mmol/L (<55 mg/dL).',
    examinationPearl:
      'Bempedoic acid is activated ONLY in the liver (ACSVL1 absent in skeletal muscle), reduced 4-point MACE in CLEAR Outcomes (HR 0.87), and warrants monitoring for hyperuricaemia/gout.',
    commonExaminationTrap:
      'Recommending red yeast rice (which actually contains lovastatin/monacolin K) or niacin/fibrates for LDL-C reduction in statin-intolerant ASCVD.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-2022-nonstatin-ecdp', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-clear-outcomes', 'trial-fourier', 'trial-improve-it'],
    relatedModuleLinks: ['trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0084',
    batchId: 'phase-7a-batch-02',
    title: 'Extremely elevated lipoprotein(a) in a middle-aged adult with premature family coronary disease',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Lipoprotein(a) risk reclassification',
    learningObjective: 'Interpret markedly elevated Lipoprotein(a) reported in molar units (nmol/L), explain why patient-specific unit conversion between mg/dL and nmol/L is discouraged, and apply ESC/EAS risk management principles.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '49-year-old man referred to preventive cardiology clinic.',
    medicalHistory: 'Father suffered fatal myocardial infarction at age 51 and older brother underwent CABG at age 54. Non-smoker, non-diabetic, physically active.',
    clinicalExamination: 'BP 126/76 mmHg, BMI 24.5 kg/m², normal cardiovascular examination, no tendon xanthomata.',
    clinicalVignette:
      'A 49-year-old asymptomatic man with a strong family history of premature coronary artery disease (father fatal MI at 51, brother CABG at 54) undergoes comprehensive cardiovascular risk evaluation. His calculated 10-year SCORE2 risk is borderline (4.2%). Fasting lipid panel shows total cholesterol 5.4 mmol/L, LDL-C 3.2 mmol/L (124 mg/dL), HDL-C 1.4 mmol/L, and triglycerides 1.1 mmol/L. A once-in-a-lifetime isoform-insensitive molar Lipoprotein(a) assay returns markedly elevated at 480 nmol/L. Which clinical interpretation and management approach aligns with ESC/EAS guidance?',
    investigations: [
      { label: 'Lipoprotein(a) (molar assay)', value: '480 nmol/L (very high; ESC/EAS high-risk threshold >430 nmol/L)', abnormal: true },
      { label: 'Standard lipid panel', value: 'LDL-C 3.2 mmol/L (124 mg/dL), HDL-C 1.4 mmol/L, TG 1.1 mmol/L' },
      { label: 'Baseline SCORE2 (10-year)', value: '4.2% (intermediate before Lp(a) reclassification)' },
    ],
    options: [
      'Reassure the patient because standard LDL-C is only 3.2 mmol/L and SCORE2 is under 5%',
      'Initiate a high-intensity statin specifically because statins lower Lipoprotein(a) concentrations by 50–60%',
      'Repeat Lipoprotein(a) testing every 3 months to monitor dietary fat reduction response',
      'Recognise that Lp(a) >430 nmol/L (or >180 mg/dL if measured on a mass assay, without converting an individual patient value between units) confers a lifetime ASCVD risk equivalent to heterozygous familial hypercholesterolaemia and elevates aortic valve stenosis risk; aggressively lower global risk and LDL-C/ApoB with intensive lipid-lowering therapy and offer cascade family Lp(a) testing',
      'Prescribe low-dose warfarin because Lp(a) mimics plasminogen and requires systemic anticoagulation',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Lipoprotein(a) is >80–90% genetically determined, causal for both ASCVD and calcific aortic valve stenosis, and recommended by ESC/EAS to be measured at least once in every adult lifetime—preferably using an isoform-insensitive assay reported in molar units (nmol/L). Per the 2022 EAS Consensus Statement on Lipoprotein(a) (Eur Heart J 2022;43(39):3925–3946), patient-specific conversion between mg/dL and nmol/L using a single fixed conversion factor is strongly discouraged because apolipoprotein(a) kringle IV type 2 (KIV-2) isoform size heterogeneity causes wide inter-individual variation in particle molecular weight. An Lp(a) concentration above the very-high threshold (>430 nmol/L on a molar assay, or >180 mg/dL on a mass assay) identifies individuals with a lifetime ASCVD risk comparable to heterozygous familial hypercholesterolaemia (and elevated calcific AS risk), warranting upward risk reclassification, aggressive lowering of modifiable risk factors—especially intensive LDL-C/ApoB reduction (high-intensity statin ± ezetimibe ± PCSK9i, the latter also modestly lowering Lp(a) by ~20–25%)—and cascade screening of first-degree relatives.',
    incorrectOptionExplanations: {
      '0': 'Standard risk equations (SCORE2, Pooled Cohort Equations) omit Lp(a) and substantially underestimate lifetime ASCVD risk when Lp(a) exceeds 430 nmol/L.',
      '1': 'Statins are essential to reduce overall ApoB/LDL-C burden and MACE in high-Lp(a) patients, but statins do NOT lower Lp(a) (and may slightly increase it by ~10–15%).',
      '2': 'Lp(a) is predominantly genetically fixed and unaffected by diet or lifestyle; serial quarterly monitoring is unnecessary unless specific Lp(a)-lowering therapies are started.',
      '4': 'Although apolipoprotein(a) shares kringle structural homology with plasminogen, systemic anticoagulation with warfarin is not indicated for isolated elevated Lp(a).',
    },
    pathophysiology:
      'Lp(a) consists of an LDL-like ApoB-100 particle covalently linked to apolipoprotein(a) containing variable numbers of KIV-2 repeats (which alter particle molecular mass and preclude exact individual mg/dL-to-nmol/L conversion), carrying pro-inflammatory oxidised phospholipids into the arterial intima and aortic valve leaflets.',
    clinicalReasoning:
      'Report and interpret Lp(a) in the single unit measured by the laboratory (preferring molar nmol/L assays per 2022 EAS Consensus) rather than converting an individual result between mg/dL and nmol/L. Until dedicated nucleic-acid Lp(a)-lowering outcome trials complete evaluation, proven management is intensive control of all modifiable risk factors—particularly aggressive LDL-C/ApoB lowering—plus clinical vigilance for calcific aortic stenosis and cascade family testing.',
    clinicalManagementImplications:
      'Document Lp(a) in molar units (nmol/L) without applying a fixed conversion factor, initiate high-intensity statin therapy (plus ezetimibe if needed to achieve aggressive LDL-C/ApoB targets), monitor clinically for aortic valve sclerosis/stenosis, and recommend Lp(a) measurement in first-degree relatives.',
    examinationPearl:
      '2022 EAS Lp(a) Consensus: Prefer molar units (nmol/L) and NEVER convert an individual patient Lp(a) value between mg/dL and nmol/L (variable apo(a) KIV-2 isoform mass). Very high Lp(a) (>430 nmol/L) confers heterozygous FH-equivalent lifetime ASCVD risk, is not lowered by statins, and warrants intensive LDL-C/ApoB reduction plus family screening.',
    commonExaminationTrap:
      'Applying a fixed numerical conversion factor between mg/dL and nmol/L for an individual patient, or stating that statins lower Lipoprotein(a).',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2021-cvd-prevention', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['guidelines', 'evidence-masterclass'],
    version: 2,
    workflowStatus: 'Specialist Review',
    dateOfEvidenceVerification: '2026-12-06',
    flaggedForAudit: true,
    reviewNotes: 'Audit revision v2 (pending specialist review): Removed patient-specific Lp(a) unit conversion (previously 215 mg/dL (~515 nmol/L)); reported patient value in a single preferred molar unit (480 nmol/L) and explicitly explained why individual conversion between mg/dL and nmol/L is discouraged due to apo(a) KIV-2 isoform size variability per 2022 EAS Consensus Statement (Kronenberg et al., Eur Heart J 2022;43(39):3925-3946, Section on Lp(a) measurement).',
    additionalApprovalHistory: [
      {
        action: 'edited',
        fromStatus: 'Draft',
        toStatus: 'Specialist Review',
        timestampIso: '2026-12-06T09:18:00.000Z',
        notes: 'v2 audit correction routed to Specialist Review (excluded from guest practice pending specialist sign-off). Source: 2022 EAS Consensus Statement on Lipoprotein(a) (Eur Heart J 2022;43(39):3925-3946).',
      },
    ],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0085',
    batchId: 'phase-7a-batch-02',
    title: 'Severe hypertension with encephalopathy and grade IV retinopathy',
    category: 'Hypertension',
    subcategory: 'Hypertensive emergencies',
    learningObjective: 'Apply controlled blood pressure reduction targets and first-line intravenous agents in hypertensive encephalopathy / malignant hypertension.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '54-year-old man brought to the emergency department with confusion and blurred vision.',
    medicalHistory: 'Long-standing poorly controlled hypertension; stopped taking ramipril and amlodipine 3 months ago.',
    clinicalExamination: 'BP 236/138 mmHg (MAP 171 mmHg) symmetrically in both arms, HR 96 bpm regular, confused and drowsy without focal limb weakness, bilateral papilloedema with flame haemorrhages and cotton-wool spots on fundoscopy, clear chest.',
    clinicalVignette:
      'A 54-year-old man who discontinued his antihypertensives 3 months ago presents with severe headache, blurred vision, and acute confusion. Blood pressure is 236/138 mmHg (MAP 171 mmHg) equally in both arms. Fundoscopy reveals bilateral papilloedema, flame-shaped retinal haemorrhages, and cotton-wool exudates. Non-contrast head CT excludes intracranial haemorrhage and acute territorial infarction; serum creatinine is 178 µmol/L with microangiopathic haemolysis on blood film. ECG shows LV hypertrophy without acute ST elevation. What is the most appropriate immediate blood pressure reduction target and therapy?',
    investigations: [
      { label: 'Blood pressure', value: '236/138 mmHg (MAP 171 mmHg), symmetric bilaterally', abnormal: true },
      { label: 'Fundoscopy', value: 'Bilateral papilloedema, flame haemorrhages, cotton-wool spots (Grade IV)', abnormal: true },
      { label: 'Head CT & bloods', value: 'No haemorrhage/infarct; Cr 178 µmol/L, schistocytes, LDH elevated', abnormal: true },
    ],
    options: [
      'Administer sublingual nifedipine 10 mg to normalise blood pressure rapidly to 120/80 mmHg within 30 minutes',
      'Restart oral ramipril and amlodipine and observe in the waiting area for 6 hours',
      'Administer intravenous furosemide monotherapy as volume overload is the sole mechanism of malignant hypertension',
      'Target systolic blood pressure <100 mmHg within 15 minutes using intravenous sodium nitroprusside',
      'Admit to critical care for titratable intravenous labetalol or nicardipine, lowering mean arterial pressure gradually by 20–25% over the first several hours to preserve cerebral and renal autoregulation',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Hypertensive encephalopathy with malignant hypertension (grade III–IV retinopathy and thrombotic microangiopathy) is a true hypertensive emergency requiring immediate admission to a monitored HDU/ICU setting and continuous titratable IV antihypertensive therapy (first-line IV labetalol or IV nicardipine). Critically, because chronic severe hypertension shifts the cerebral and renal autoregulation curve rightward, mean arterial pressure must be lowered GRADUALLY by no more than 20–25% over the first 1 to several hours (not normalised immediately) to prevent watershed cerebral infarction, optic nerve ischaemia, or acute kidney injury.',
    incorrectOptionExplanations: {
      '0': 'Sublingual immediate-release nifedipine causes unpredictable, precipitous hypotension associated with watershed stroke, myocardial ischaemia, and blindness — strictly contraindicated.',
      '1': 'Acute hypertensive organ damage (encephalopathy + thrombotic microangiopathy) requires monitored IV titratable therapy, not unmonitored oral restarting.',
      '2': 'Malignant hypertension causes pressure natriuresis and intravascular volume DEPLETION; aggressive loop diuretics worsen renin-angiotensin activation and trigger precipitous hypotensive renal ischaemia.',
      '3': 'Immediate SBP <100–120 mmHg is reserved for acute aortic dissection, NOT hypertensive encephalopathy where rapid normalisation causes cerebral hypoperfusion.',
    },
    pathophysiology:
      'Extreme arterial pressure overwhelms cerebral arteriolar autoregulation (breakthrough hyperperfusion causing vasogenic oedema / PRES) and induces fibrinoid arteriolar necrosis with endothelial shear injury and microangiopathic haemolysis.',
    clinicalReasoning:
      'Tailor emergency BP targets to the specific target-organ syndrome: acute aortic dissection requires immediate SBP <120 mmHg + HR <60 bpm; acute pulmonary oedema/ACS requires immediate SBP <140 mmHg; whereas malignant hypertension / hypertensive encephalopathy requires controlled 20–25% MAP reduction over the first 1–6 hours with IV labetalol or nicardipine.',
    clinicalManagementImplications:
      'Start IV labetalol or IV nicardipine with arterial-line monitoring, target ~20–25% MAP drop initially, perform brain MRI if encephalopathy persists (to confirm PRES), and investigate secondary causes of hypertension once stabilised.',
    examinationPearl:
      'Hypertensive encephalopathy / malignant HTN: IV labetalol or nicardipine -> lower MAP by 20–25% (never normalise immediately; never use sublingual nifedipine; avoid aggressive diuretics because patients are often volume-depleted).',
    commonExaminationTrap:
      'Applying the acute aortic dissection target (immediate SBP <120 mmHg) to hypertensive encephalopathy, causing watershed cerebral stroke.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['guidelines', 'calculators'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0086',
    batchId: 'phase-7a-batch-02',
    title: 'Severe early-onset hypertension with an epigastric bruit in a young woman',
    category: 'Hypertension',
    subcategory: 'Secondary hypertension — fibromuscular dysplasia',
    learningObjective: 'Diagnose renal artery fibromuscular dysplasia and select percutaneous transluminal balloon angioplasty without routine stenting.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '32-year-old woman referred for newly diagnosed stage 2 hypertension.',
    medicalHistory: 'No family history of hypertension, non-smoker, BMI 21.5 kg/m², takes no oral contraceptives or NSAIDs. Frequent pulsatile headaches over the past year.',
    clinicalExamination: 'BP 174/106 mmHg symmetrically in both arms, HR 72 bpm, continuous high-pitched systolic-diastolic bruit audible in the right upper abdomen, normal peripheral pulses.',
    clinicalVignette:
      'A 32-year-old non-smoking woman with no family history of hypertension presents with persistent blood pressure of 174/106 mmHg despite amlodipine and ramipril, accompanied by a right upper quadrant systolic-diastolic abdominal bruit. Serum creatinine is 72 µmol/L (eGFR >90 mL/min/1.73 m²) and potassium is 3.4 mmol/L. CT renal angiography demonstrates multifocal alternating stenoses and aneurysmal dilatations ("string-of-beads" appearance) affecting the mid-to-distal right main renal artery, with a normal left renal artery and normal adrenal glands. What is the most appropriate definitive management?',
    investigations: [
      { label: 'CT renal angiography', value: 'Mid-to-distal right renal artery "string-of-beads" multifocal stenoses; left renal artery normal', abnormal: true },
      { label: 'Renal function & electrolytes', value: 'Creatinine 72 µmol/L, eGFR >90 mL/min/1.73 m², potassium 3.4 mmol/L' },
    ],
    options: [
      'Catheter-based percutaneous transluminal renal balloon angioplasty WITHOUT routine stent placement, plus screening of cerebrovascular beds for associated aneurysms/FMD',
      'Medical therapy alone because renal artery revascularisation never improves hypertension in any form of renal artery stenosis',
      'Primary covered stent implantation across the entire right renal artery without prior balloon angioplasty',
      'Laparoscopic right adrenalectomy for primary hyperaldosteronism',
      'Right nephrectomy to abolish hyper-reninaemic hypertension',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Multifocal medial fibroplasia ("string-of-beads") of the mid-to-distal renal artery in a young woman is diagnostic of renal artery fibromuscular dysplasia (FMD). Unlike atherosclerotic renal artery stenosis (where CORAL/ASTRAL showed neutral benefit from routine stenting), FMD responds exceptionally well to percutaneous transluminal renal balloon angioplasty (PTRA) WITHOUT routine stenting — curing or markedly improving hypertension in the majority of young patients. Stenting is reserved strictly for bailout flow-limiting dissection or refractory elastic recoil. Because FMD is a systemic arteriopathy, one-time brain-to-pelvis CTA/MRA screening for carotid/intracranial FMD and aneurysms is also recommended.',
    incorrectOptionExplanations: {
      '1': 'Neutral stenting trials (ASTRAL, CORAL) exclusively studied older patients with ATHEROSCLEROTIC ostial renal artery stenosis, NOT young patients with fibromuscular dysplasia.',
      '2': 'Primary stenting in FMD is avoided due to high rates of stent fracture/kinking in mobile mid-distal renal arteries and in-stent restenosis; balloon angioplasty alone is first-line.',
      '3': 'Mild hypokalaemia here reflects secondary hyperaldosteronism driven by renal hypoperfusion (high renin, high aldosterone), not primary adrenal adenoma.',
      '4': 'Nephrectomy sacrifices a viable kidney with normal function when percutaneous balloon angioplasty is minimally invasive and highly curative.',
    },
    pathophysiology:
      'Medial fibroplasia causes alternating ridges of collagenous thickening and thinned aneurysmal webs in the mid-to-distal renal artery, triggering renal ischaemia and renin-angiotensin-aldosterone activation (high renin, secondary hyperaldosteronism).',
    clinicalReasoning:
      'Always differentiate the two major causes of renovascular hypertension: (1) Atherosclerotic RAS (older, smoking/PAD, ostial/proximal lesion -> optimal medical therapy first; stent only for flash pulmonary oedema, refractory HTN, or rapid renal decline) vs (2) FMD (young woman, mid-distal string-of-beads -> balloon angioplasty without routine stenting, Class I/IIa).',
    clinicalManagementImplications:
      'Confirm haemodynamic significance via translesional pressure gradient if uncertain, perform balloon angioplasty (reserving stenting strictly for bailout dissection), prescribe antiplatelet prophylaxis, and screen cerebral/cervical vessels once by CTA/MRA.',
    examinationPearl:
      'Renal FMD ("string-of-beads" in mid-distal artery of young woman) -> percutaneous balloon angioplasty WITHOUT routine stenting, PLUS head-to-pelvis vascular screening for carotid/cerebral FMD/aneurysms.',
    commonExaminationTrap:
      'Applying CORAL trial results (atherosclerotic RAS) to young FMD patients, or recommending primary stenting instead of plain balloon angioplasty for FMD.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
      { id: 'esc-2024-paad', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0087',
    batchId: 'phase-7a-batch-02',
    title: 'Escalation of therapy in intermediate-high-risk idiopathic pulmonary arterial hypertension',
    category: 'Pulmonary hypertension',
    subcategory: 'Group 1 PAH combination therapy and activin signalling inhibition',
    learningObjective: 'Apply AMBITION initial dual therapy and STELLAR sotatercept trial evidence within the 4-strata PAH risk stratification framework.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 110,
    patientDemographics: '44-year-old woman with idiopathic pulmonary arterial hypertension on background therapy.',
    medicalHistory: 'Diagnosed 18 months ago with Group 1 idiopathic PAH (vasoreactivity-negative at baseline RHC: mPAP 54 mmHg, PAWP 8 mmHg, PVR 10.2 WU). Initiated on upfront ambrisentan plus tadalafil per AMBITION with initial improvement, now with persistent symptoms.',
    clinicalExamination: 'BP 110/68 mmHg, HR 84 bpm regular, loud P2, mild right ventricular heave, no peripheral oedema, SpO2 96% on room air.',
    clinicalVignette:
      'A 44-year-old woman with vasoreactivity-negative idiopathic Group 1 PAH has been treated for 18 months with upfront dual oral therapy (ambrisentan + tadalafil). At follow-up risk reassessment using the ESC/ERS 4-strata tool, she remains in WHO Functional Class III, walks 310 m on 6-minute walk testing, and has NT-proBNP 1,380 ng/L (intermediate-high risk). Repeat RHC confirms persistent severe precapillary PH (mPAP 49 mmHg, PAWP 9 mmHg, PVR 8.4 WU, cardiac index 2.3 L/min/m²). Based on the STELLAR trial and 2024 WSPH / ESC-ERS PAH updates, which therapeutic statement is most accurate?',
    investigations: [
      { label: 'ESC/ERS 4-strata risk variables', value: 'WHO FC III, 6MWD 310 m, NT-proBNP 1,380 ng/L (Intermediate-High Risk)', abnormal: true },
      { label: 'Follow-up RHC', value: 'mPAP 49 mmHg, PAWP 9 mmHg, PVR 8.4 WU, CI 2.3 L/min/m²', abnormal: true },
    ],
    options: [
      'Switch ambrisentan + tadalafil to high-dose oral diltiazem because calcium channel blockers are preferred in intermediate-high-risk PAH',
      'Escalate beyond dual oral therapy (adding an activin signalling inhibitor such as sotatercept — shown in STELLAR to significantly improve 6MWD, PVR, NT-proBNP, and clinical worsening on top of background PAH therapy — and/or parenteral prostacyclin) with the goal of achieving low-risk status',
      'Maintain dual oral therapy unchanged because intermediate-high risk represents an acceptable stable therapeutic target',
      'Combine riociguat directly with tadalafil to achieve synergistic cGMP stimulation',
      'Add an ACE inhibitor and high-dose beta-blocker as proven mortality-reducing agents in Group 1 PAH',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In Group 1 PAH, the mandatory treatment goal is achieving and maintaining LOW-RISK status (WHO FC I–II, 6MWD >440 m, NT-proBNP <300 ng/L). Persistent intermediate-high risk on dual oral ERA + PDE5i therapy demands prompt escalation — either adding parenteral prostacyclin (IV epoprostenol / SC or IV treprostinil) and/or adding sotatercept (a first-in-class activin receptor type IIA-Fc fusion protein restoring BMPR2/activin balance), which in the STELLAR phase 3 trial improved 6MWD by +40.8 m, markedly reduced PVR and NT-proBNP, and cut clinical worsening/death by 84% (HR 0.16) on top of double/triple background PAH therapy, alongside early lung transplant referral consideration if high-risk features persist.',
    incorrectOptionExplanations: {
      '0': 'High-dose calcium channel blockers are indicated ONLY in acute vasoreactivity-POSITIVE IPAH/HPAH/drug-induced PAH (<10% of patients); this patient is vasoreactivity-negative and CCBs could cause lethal hypotension/RV failure.',
      '2': 'Intermediate-high risk carries an estimated 1-year mortality of ~10–20% and is NEVER an acceptable maintenance plateau in PAH.',
      '3': 'Concomitant administration of a soluble guanylate cyclase stimulator (riociguat) with a PDE5 inhibitor (tadalafil/sildenafil) is strictly CONTRAINDICATED (Class III) due to severe systemic hypotension (PATENT PLUS).',
      '4': 'Beta-blockers and ACE inhibitors have no mortality benefit in Group 1 PAH and beta-blockers can blunt compensatory RV chronotropy/inotropy, precipitating acute RV failure.',
    },
    pathophysiology:
      'Group 1 PAH is driven by pulmonary arteriolar remodelling with loss of anti-proliferative BMPR2 signalling and unchecked pro-proliferative activin/TGF-β signalling; sotatercept acts as a ligand trap for activins/GDFs to rebalance vascular smooth muscle proliferation and reduce PVR.',
    clinicalReasoning:
      'Follow the 2022 ESC/ERS + 2024 WSPH PAH pathway: (1) baseline vasoreactivity testing in IPAH/HPAH/drug-induced PAH; (2) upfront dual ERA + PDE5i in non-vasoreactive low/intermediate risk (AMBITION); (3) 4-strata follow-up risk assessment (low, intermediate-low, intermediate-high, high); (4) aggressive escalation (sotatercept per STELLAR, parenteral prostacyclin, transplant evaluation) whenever low-risk status is not reached.',
    clinicalManagementImplications:
      'Escalate therapy promptly (sotatercept — monitoring haemoglobin/erythrocytosis, platelets, telangiectasia, and epistaxis — and/or parenteral prostacyclin pathway), re-evaluate 4-strata risk within 3–4 months, and involve a PH referral centre and transplant team early if risk fails to improve.',
    examinationPearl:
      'Never combine riociguat with a PDE5 inhibitor (Class III contraindication), never give CCBs to vasoreactivity-negative PAH, and remember STELLAR (sotatercept) adds a fourth biological pathway (activin signalling inhibition) on top of ERA/PDE5i/prostacyclin.',
    commonExaminationTrap:
      'Adding riociguat on top of tadalafil instead of replacing it, or settling for intermediate-high risk rather than escalating toward low-risk PAH status.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-ambition', 'trial-stellar', 'trial-griphon'],
    relatedModuleLinks: ['haemodynamics', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0088',
    batchId: 'phase-7a-batch-02',
    title: 'Upper-extremity hypertension with radio-femoral delay in a young adult',
    category: 'Adult congenital heart disease',
    subcategory: 'Native aortic coarctation',
    learningObjective: 'Diagnose native adult aortic coarctation and apply ESC/ACC/AHA indications for transcatheter covered stenting.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '29-year-old man evaluated for resistant hypertension and leg fatigue on running.',
    medicalHistory: 'Hypertension diagnosed 3 years ago requiring three antihypertensive medications. Reports calf fatigue during jogging. Known bicuspid aortic valve without significant stenosis.',
    clinicalExamination: 'Right arm BP 168/94 mmHg, left arm BP 164/92 mmHg, right thigh BP 126/78 mmHg (arm-to-leg systolic gradient 42 mmHg), marked radio-femoral pulse delay, continuous murmur audible over the interscapular back.',
    clinicalVignette:
      'A 29-year-old man with a bicuspid aortic valve and hypertension on three drugs presents with exertional leg fatigue. Blood pressure is 168/94 mmHg in the right arm and 126/78 mmHg in the right leg (non-invasive systolic gradient 42 mmHg) with prominent radio-femoral delay. Chest radiography shows inferior rib notching of ribs 4–8 bilaterally. Cardiac MRI/MRA confirms discrete severe juxtaductal native coarctation of the thoracic aorta (minimal lumen diameter 6 mm, 70% narrowing relative to the diaphragmatic aorta) with extensive intercostal collaterals and a peak-to-peak invasive catheter gradient of 34 mmHg. What is the most appropriate definitive management?',
    investigations: [
      { label: 'Four-limb blood pressure', value: 'Right arm 168/94 mmHg vs right leg 126/78 mmHg (systolic gradient 42 mmHg)', abnormal: true },
      { label: 'Chest X-ray & Cardiac MRA', value: 'Bilateral inferior rib notching (ribs 4–8); discrete juxtaductal coarctation 70% narrowing with collaterals', abnormal: true },
      { label: 'Catheterisation gradient', value: 'Peak-to-peak systolic gradient 34 mmHg across coarctation', abnormal: true },
    ],
    options: [
      'Medical antihypertensive titration alone because extensive collaterals prevent aortic complications',
      'Plain balloon angioplasty alone without stenting because stents are contraindicated in adults',
      'Transcatheter covered stent implantation across the discrete coarctation segment, followed by lifelong blood pressure and aortic imaging surveillance',
      'Immediate Bentall aortic root replacement for the concomitant non-stenotic bicuspid aortic valve',
      'Lifelong oral anticoagulation with warfarin to prevent collateral thrombosis',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'This patient meets Class I criteria for coarctation repair under both the 2020 ESC ACHD and 2018 AHA/ACC ACHD guidelines: hypertensive adult with a non-invasive upper-to-lower extremity systolic gradient ≥20 mmHg (42 mmHg) and invasive peak-to-peak gradient ≥20 mmHg (34 mmHg) with >50% discrete narrowing. In adults with suitable discrete juxtaductal anatomy, transcatheter covered stent implantation is the treatment of choice (Class I) because covered stents provide durable radial support while protecting against catastrophic aortic wall rupture, dissection, or pseudoaneurysm formation. Lifelong surveillance remains mandatory due to residual hypertension, recoarctation, aneurysm, and bicuspid aortopathy.',
    incorrectOptionExplanations: {
      '0': 'Untreated severe coarctation carries high premature mortality from stroke, aortic dissection/rupture, premature CAD, and heart failure regardless of collateral formation.',
      '1': 'In adults with native coarctation, plain balloon angioplasty alone has high rates of recoarctation and late aortic wall aneurysm compared with covered stent implantation.',
      '3': 'A non-stenotic bicuspid aortic valve without significant aortic root dilatation does not require Bentall root replacement.',
      '4': 'Anticoagulation is not indicated for native coarctation collaterals.',
    },
    pathophysiology:
      'Discrete narrowing at the aortic isthmus distal to the left subclavian artery elevates upper-body and cerebral arterial pressure, drives collateral enlargement through the internal mammary and posterior intercostal arteries (eroding the inferior margins of ribs 3–8), and accelerates premature atherosclerosis and bicuspid aortopathy.',
    clinicalReasoning:
      'Remember that severe collaterals can occasionally blunt the pressure gradient below 20 mmHg; therefore, ESC ACHD guidelines also assign Class IIa repair to hypertensive patients with ≥50% narrowing relative to the diaphragmatic aorta on CMR/CT even when the peak-to-peak gradient is <20 mmHg.',
    clinicalManagementImplications:
      'Perform transcatheter covered stent repair at a specialist ACHD centre, control paradoxical post-repair rebound hypertension, screen for intracranial berry aneurysms if clinically indicated, and maintain lifelong CMR/CT aortic surveillance and bicuspid valve follow-up.',
    examinationPearl:
      'Adult native aortic coarctation repair Class I trigger: hypertensive + arm-leg / invasive peak-to-peak gradient ≥20 mmHg -> transcatheter COVERED stenting is first-line in suitable adult anatomy.',
    commonExaminationTrap:
      'Assuming successful coarctation repair cures hypertension permanently or eliminates the need for lifelong aortic/bicuspid surveillance — late hypertension and pseudoaneurysms remain common.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['cmr', 'ct', 'haemodynamics'],
  }),
];
