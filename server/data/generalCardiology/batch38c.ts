import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const BATCH_38C_QUESTIONS: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1876',
    batchId: 'phase-7a-batch-38',
    title: 'Calculating estimated pulmonary artery systolic pressure from tricuspid regurgitation Doppler',
    category: 'Echocardiography principles',
    subcategory: 'Doppler haemodynamics and right heart assessment',
    learningObjective: 'Apply the simplified Bernoulli equation and IVC-derived right atrial pressure estimate to calculate RVSP/PASP and recognise when pulmonary stenosis invalidates PASP equivalence.',
    difficulty: 'Foundation',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '62-year-old woman',
    medicalHistory: 'Limited cutaneous systemic sclerosis presenting with progressive exertional dyspnoea.',
    clinicalExamination: 'Elevated JVP to 8 cm above sternal angle, loud P2, soft holosystolic murmur at left lower sternal border increasing with inspiration.',
    clinicalVignette: 'A 62-year-old woman with systemic sclerosis undergoes transthoracic echocardiography for exertional dyspnoea. Continuous-wave Doppler aligned with a complete tricuspid regurgitation envelope yields a peak velocity (TR Vmax) of 3.5 m/s. The inferior vena cava measures 2.4 cm in diameter with <20% inspiratory collapse. There is no pulmonary valve or RVOT obstruction. What is her estimated pulmonary artery systolic pressure (PASP)?',
    investigations: [
      { label: 'TR peak velocity (CW Doppler)', value: '3.5 m/s', abnormal: true },
      { label: 'IVC diameter & collapsibility', value: '2.4 cm with <20% inspiratory collapse (estimated RAP 15 mmHg)', abnormal: true },
      { label: 'RVOT & pulmonary valve', value: 'Normal trileaflet pulmonary valve, no RVOT gradient', abnormal: false }
    ],
    options: [
      '64 mmHg',
      '49 mmHg',
      '52 mmHg',
      '39 mmHg',
      '78 mmHg'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'By the simplified Bernoulli equation, the systolic pressure gradient across the tricuspid valve equals 4 x (TR Vmax)^2 = 4 x (3.5)^2 = 4 x 12.25 = 49 mmHg. An IVC >2.1 cm that collapses <50% with sniff indicates an estimated right atrial pressure (RAP) of 15 mmHg (ASE 2025 Right Heart / PH guidelines). Adding RAP yields RVSP = 49 + 15 = 64 mmHg. Because there is no RVOT or pulmonary valve stenosis, estimated PASP equals RVSP (64 mmHg).',
    incorrectOptionExplanations: {
      '1': '49 mmHg is the RV-to-RA systolic pressure gradient alone and omits the 15 mmHg right atrial pressure.',
      '2': '52 mmHg adds an RAP of 3 mmHg, which applies only to a normal IVC <=2.1 cm with >50% inspiratory collapse.',
      '3': '39 mmHg underestimates both the Bernoulli squared velocity term and the elevated right atrial pressure.',
      '4': '78 mmHg overestimates the pressure gradient and does not follow 4v^2 + RAP.'
    },
    pathophysiology: 'In the absence of pulmonary stenosis, peak systolic RV pressure equals peak systolic pulmonary artery pressure, and the RV-to-RA pressure drop drives the tricuspid regurgitant jet velocity according to modified Bernoulli physics.',
    clinicalReasoning: 'Compute 4 x (3.5)^2 = 49 mmHg, determine RAP from IVC (>2.1 cm and <50% collapse = 15 mmHg), sum to 64 mmHg, and confirm absence of RVOT/PV obstruction before equating RVSP to PASP.',
    clinicalManagementImplications: 'A TR Vmax >3.4 m/s indicates high echocardiographic probability of pulmonary hypertension and warrants right heart catheterisation at a specialist PH centre.',
    examinationPearl: 'PASP = RVSP (if no PS) = 4(TR Vmax)^2 + RAP. IVC RAP rule: <=2.1 cm & >50% collapse = 3 mmHg; indeterminate = 8 mmHg; >2.1 cm & <50% collapse = 15 mmHg.',
    commonExaminationTrap: 'Forgetting to add right atrial pressure to 4v^2, or equating RVSP to PASP in a patient with severe pulmonary valve stenosis.',
    guidelineIds: [
      { id: 'ase-2025-right-heart-ph', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'esc-ers-2022-ph', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['echo', 'calculators', 'qbank']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1877',
    batchId: 'phase-7a-batch-38',
    title: 'Differentiating prosthetic aortic valve stenosis from patient-prosthesis mismatch',
    category: 'Echocardiography principles',
    subcategory: 'Prosthetic valve Doppler assessment',
    learningObjective: 'Use Doppler velocity index (DVI), acceleration time (AT), jet contour, and leaflet motion to distinguish prosthetic aortic valve stenosis from patient-prosthesis mismatch.',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '71-year-old woman',
    medicalHistory: 'Surgical aortic valve replacement with a 19 mm stented bioprosthesis 6 months ago. Body surface area 1.92 m2. Mild exertional fatigue.',
    clinicalExamination: 'Pulse 70 bpm regular, BP 128/76 mmHg, grade 3/6 systolic ejection murmur at the right upper sternal border.',
    clinicalVignette: 'A 71-year-old woman (BSA 1.92 m2) who received a 19 mm aortic bioprosthesis 6 months ago undergoes routine follow-up echocardiography. Continuous-wave Doppler shows a peak aortic velocity of 3.4 m/s and mean gradient of 26 mmHg. The Doppler velocity index (DVI = VTI_LVOT / VTI_AV) is 0.34, the acceleration time (AT) is 72 ms with a triangular early-peaking spectral contour, and the effective orifice area is 1.15 cm2 (indexed EOA 0.60 cm2/m2). All three bioprosthetic cusps open freely and appear thin without calcification or thrombus. Which diagnosis best explains these findings?',
    investigations: [
      { label: 'Transprosthetic Vmax / mean gradient', value: '3.4 m/s / 26 mmHg', abnormal: true },
      { label: 'Doppler velocity index (DVI) & AT', value: 'DVI 0.34 (>=0.30), acceleration time 72 ms (<80 ms), triangular early-peaking jet', abnormal: false },
      { label: 'Effective orifice area (EOA / iEOA)', value: 'EOA 1.15 cm2 (matches manufacturer normal), iEOA 0.60 cm2/m2 (severe PPM <=0.65)', abnormal: true }
    ],
    options: [
      'Early structural valve degeneration with true bioprosthetic stenosis',
      'Severe patient-prosthesis mismatch (PPM) with normally functioning bioprosthetic leaflets',
      'Subclinical leaflet thrombosis (HALT) causing restricted leaflet excursion',
      'High-output anaemia causing pure flow augmentation with normal iEOA',
      'Paravalvular aortic regurgitation causing elevated antegrade flow velocity'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'ASE 2024 Prosthetic Valve guidelines emphasise multiparametric differentiation between intrinsic prosthetic stenosis and patient-prosthesis mismatch (PPM). In PPM, the prosthesis opens normally and its measured EOA matches the manufacturer reference EOA, yielding a normal Doppler velocity index (DVI >=0.30), short acceleration time (<80 ms), and triangular early-peaking CW jet — yet the indexed EOA (EOA/BSA) is abnormally small (<=0.65 cm2/m2 defines severe PPM in non-obese patients). By contrast, true prosthetic stenosis shows restricted/thickened leaflets, DVI <0.25, rounded late-peaking jet with AT >100 ms (and AT/ET >0.37), and measured EOA significantly below reference.',
    incorrectOptionExplanations: {
      '0': 'True prosthetic stenosis produces DVI <0.25, prolonged AT >100 ms with a rounded late-peaking contour, and visibly thickened or restricted leaflets.',
      '2': 'Leaflet thrombosis restricts leaflet mobility and prolongs acceleration time (>100 ms) while depressing DVI below 0.25.',
      '3': 'Pure high-flow states preserve a normal indexed EOA (>0.85 cm2/m2); here iEOA is severely reduced at 0.60 cm2/m2.',
      '4': 'Significant paravalvular AR elevates forward flow and gradient without reducing the continuity-derived indexed EOA to 0.60 cm2/m2.'
    },
    pathophysiology: 'In patient-prosthesis mismatch, the implanted valve functions mechanically normally, but its fixed orifice is disproportionately small for the patient\'s body surface area and resting cardiac output, producing elevated resting gradients from implantation onward.',
    clinicalReasoning: 'Elevated gradient + normal thin mobile leaflets + normal DVI (>=0.30) + short AT (<80 ms, triangular jet) + reduced iEOA (<=0.65 cm2/m2) = severe patient-prosthesis mismatch.',
    clinicalManagementImplications: 'Compare against the early postoperative baseline echocardiogram (PPM is present from day 1, whereas thrombosis/degeneration causes progressive gradient rise and DVI fall) and avoid unnecessary anticoagulation or premature reoperation unless symptomatic severe haemodynamic compromise develops.',
    examinationPearl: 'Prosthetic AV stenosis = DVI <0.25 + AT >100 ms (rounded late-peaking jet) + abnormal leaflets. PPM = normal DVI (>=0.30) + AT <80 ms (triangular jet) + normal leaflets + low iEOA (<=0.65 cm2/m2).',
    commonExaminationTrap: 'Diagnosing structural valve deterioration from an elevated mean gradient alone without checking DVI, acceleration time, and indexed EOA.',
    guidelineIds: [
      { id: 'ase-2024-prosthetic-valves', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'I', levelOfEvidence: 'C' }
    ],
    relatedModuleLinks: ['echo', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1878',
    batchId: 'phase-7a-batch-38',
    title: 'Cardiac MRI T2-star mapping in transfusion-dependent thalassaemia major',
    category: 'Advanced cardiac imaging',
    subcategory: 'Parametric CMR mapping and iron overload',
    learningObjective: 'Interpret myocardial T2* values (<20 ms abnormal, <10 ms severe overload) and trigger urgent intensified iron chelation to prevent heart failure.',
    difficulty: 'Advanced',
    questionType: 'Cardiac MRI interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 90,
    patientDemographics: '24-year-old man',
    medicalHistory: 'Transfusion-dependent beta-thalassaemia major receiving red cell transfusions every 3 weeks; admitted suboptimal adherence to oral deferasirox.',
    clinicalExamination: 'Asymptomatic at rest. Pulse 78 bpm regular, BP 112/68 mmHg, JVP normal, clear lung fields.',
    clinicalVignette: 'A 24-year-old man with transfusion-dependent beta-thalassaemia major undergoes routine surveillance 1.5 T cardiac MRI. His LVEF is preserved at 58%, but mid-septal myocardial T2* relaxation time measures 7.8 ms (normal >20 ms). Serum ferritin is 2,900 ug/L. What is the clinical significance and most appropriate immediate action?',
    investigations: [
      { label: 'Myocardial T2* (1.5 T CMR)', value: '7.8 ms (severe myocardial iron overload <10 ms)', abnormal: true },
      { label: 'CMR LVEF', value: '58% (preserved)', abnormal: false },
      { label: 'Serum ferritin', value: '2,900 ug/L', abnormal: true }
    ],
    options: [
      'Reassure and repeat CMR in 2 years because LVEF is still preserved at 58%',
      'Perform urgent endomyocardial biopsy to confirm iron deposition before changing chelation',
      'Recognise severe myocardial iron overload carrying high 1-year risk of heart failure and urgently intensify iron chelation (e.g. combination deferoxamine plus deferiprone)',
      'Discontinue red blood cell transfusions permanently to eliminate iron loading',
      'Start high-dose intravenous methylprednisolone for suspected acute lymphocytic myocarditis'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Myocardial T2* mapping at 1.5 T is the gold-standard non-invasive measure of cardiac siderosis: >20 ms excludes significant myocardial iron, 10-20 ms denotes mild-to-moderate iron loading, and <10 ms denotes SEVERE myocardial iron overload. In the landmark Kirk et al. cohort (652 thalassaemia patients), T2* <10 ms predicted a 47% risk of developing overt heart failure within 1 year (relative risk 160), even when resting LVEF is still preserved. Immediate intensification of chelation therapy — typically continuous parenteral deferoxamine combined with oral deferiprone (which has superior myocardial penetration) — reverses myocardial iron and prevents lethal dilated cardiomyopathy.',
    incorrectOptionExplanations: {
      '0': 'Waiting until LVEF drops is dangerous because cardiac siderosis progresses rapidly from preserved LVEF to fulminant biventricular failure and lethal arrhythmias when T2* <10 ms.',
      '1': 'Myocardial iron deposition is patchy and subepicardial; CMR T2* is non-invasive, reproducible, and superior to endomyocardial biopsy.',
      '3': 'Transfusion-dependent thalassaemia major requires lifelong transfusion to prevent severe anaemia and extramedullary haematopoiesis; iron toxicity is treated with intensified chelation.',
      '4': 'Shortened myocardial T2* reflects paramagnetic haemosiderin/iron accumulation, not inflammatory oedema (which prolongs T2).'
    },
    pathophysiology: 'Paramagnetic haemosiderin iron creates local magnetic field inhomogeneities that accelerate transverse spin dephasing, drastically shortening T2* (and native T1) while catalysing Fenton free-radical damage to cardiomyocytes.',
    clinicalReasoning: 'T2* <10 ms = severe cardiac iron overload with imminent 1-year HF/arrhythmia risk regardless of preserved LVEF or ferritin -> urgent intensified chelation (deferiprone + deferoxamine) and repeat CMR T2* in 6 months.',
    clinicalManagementImplications: 'Coordinate immediately with haematology to initiate intensive combination chelation, obtain 24-hour Holter monitoring for silent arrhythmias, and repeat CMR T2* at 6-month intervals.',
    examinationPearl: 'CMR T2* thresholds (1.5 T): >20 ms normal; 10-20 ms mild-moderate iron; <10 ms SEVERE cardiac iron overload (high 1-year HF risk -> urgent intensified chelation even if LVEF is normal).',
    commonExaminationTrap: 'Being falsely reassured by a normal LVEF of 58% when myocardial T2* has already fallen below 10 ms.',
    guidelineIds: [
      { id: 'scmr-eacvi-2017-mapping-consensus', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'scmr-2020-standardized-protocols', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    trialIds: ['study-kirk-2009-t2star'],
    relatedModuleLinks: ['cmr', 'qbank', 'trials']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1879',
    batchId: 'phase-7a-batch-38',
    title: 'CAD-RADS 2.0 classification and high-risk plaque (HRP) modifier on coronary CTA',
    category: 'Advanced cardiac imaging',
    subcategory: 'Coronary CT angiography reporting',
    learningObjective: 'Apply CAD-RADS 2.0 stenosis grading, plaque burden (P1-P4), and high-risk plaque (HRP) modifier rules to guide downstream testing and aggressive preventive therapy.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '56-year-old man',
    medicalHistory: 'Hyperlipidaemia and 25-pack-year smoking history. Presented with atypical exertional chest discomfort.',
    clinicalExamination: 'Pulse 66 bpm regular, BP 134/82 mmHg, unremarkable cardiorespiratory examination.',
    clinicalVignette: 'A 56-year-old man with atypical exertional chest discomfort undergoes coronary CT angiography. The scan demonstrates a single 60% diameter stenosis in the proximal LAD with positive arterial remodelling, a low-attenuation lipid core measuring 22 HU, and a thin rim of higher attenuation surrounding the core (napkin-ring sign). Overall coronary plaque burden is moderate (segment involvement score 4). Under CAD-RADS 2.0, how should this scan be classified and managed?',
    investigations: [
      { label: 'Proximal LAD stenosis', value: '60% luminal diameter stenosis (50-69% moderate stenosis)', abnormal: true },
      { label: 'Plaque morphology', value: 'Positive remodelling, low-attenuation plaque (22 HU <30 HU), napkin-ring sign', abnormal: true },
      { label: 'Plaque burden', value: 'Segment involvement score 4 (moderate plaque burden = P2)', abnormal: true }
    ],
    options: [
      'CAD-RADS 2/P2 — discharge with reassurance and no lipid-lowering therapy',
      'CAD-RADS 4A/P2 — mandate immediate invasive coronary angiography and PCI without functional assessment',
      'CAD-RADS 3/P2 without modifiers because napkin-ring sign is benign healed plaque',
      'CAD-RADS 3/P2/HRP — initiate aggressive preventive pharmacotherapy and consider functional assessment (CT-FFR or stress imaging)',
      'CAD-RADS 5/P4 — refer directly for urgent surgical revascularisation'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'In CAD-RADS 2.0 (SCCT/ACC/AHA 2022), a 50-69% epicardial stenosis is graded CAD-RADS 3, moderate plaque burden (SIS 3-4 or CAC 101-300) is graded P2, and the presence of >=2 high-risk plaque features (positive remodelling, low-attenuation plaque <30 HU, spotty calcification, or napkin-ring sign) mandates the HRP modifier: CAD-RADS 3/P2/HRP. Recommended management includes aggressive guideline-directed preventive therapy (high-intensity statin, antiplatelet therapy as appropriate, risk-factor control) plus consideration of functional ischaemia testing (CT-FFR, stress imaging, or invasive physiology if persistent symptoms) because 50-69% lesions often are not flow-limiting yet HRP signals elevated ACS risk.',
    incorrectOptionExplanations: {
      '0': 'CAD-RADS 2 corresponds to 25-49% mild stenosis; a 60% stenosis is CAD-RADS 3 and definitely warrants preventive therapy.',
      '1': 'CAD-RADS 4A denotes 70-99% severe stenosis (1- or 2-vessel); a 60% lesion is CAD-RADS 3 and should undergo functional assessment rather than automatic PCI.',
      '2': 'Napkin-ring sign, low-attenuation plaque (<30 HU), and positive remodelling are classic vulnerable plaque features requiring the HRP modifier when >=2 are present.',
      '4': 'CAD-RADS 5 denotes 100% total occlusion (or subtotal occlusion) and P4 denotes extensive plaque burden (SIS >=8 or CAC >1000).'
    },
    pathophysiology: 'Vulnerable thin-cap fibroatheromas with large necrotic lipid cores (<30 HU), outward positive remodelling, spotty microcalcification, and vasa vasorum neovascularisation (napkin-ring sign) are strongly associated with subsequent plaque rupture and acute coronary syndromes.',
    clinicalReasoning: '50-69% stenosis = CAD-RADS 3; SIS 3-4 = P2; >=2 of 4 vulnerable plaque features = HRP -> CAD-RADS 3/P2/HRP -> aggressive secondary prevention + functional evaluation (CT-FFR or stress imaging).',
    clinicalManagementImplications: 'Initiate high-intensity statin therapy to stabilise low-attenuation plaque, counsel smoking cessation, and obtain CT-FFR or stress imaging if exertional symptoms persist.',
    examinationPearl: 'CAD-RADS 2.0: 3 = 50-69%; 4A = 70-99% (1-2v); 4B = LM >=50% or 3v >=70%; 5 = total occlusion. HRP modifier requires >=2 of: Positive remodelling, Low-attenuation <30 HU, Spotty calcium, Napkin-ring sign.',
    commonExaminationTrap: 'Referring CAD-RADS 3 (50-69%) lesions straight to invasive PCI without functional confirmation, or failing to append the HRP modifier when >=2 vulnerable features are present.',
    guidelineIds: [
      { id: 'scct-acc-aha-2022-cadrads2', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'scct-2021-plaque-cac-consensus', recommendationClass: 'IIa', levelOfEvidence: 'B' }
    ],
    trialIds: ['study-scot-heart-5yr'],
    relatedModuleLinks: ['ct', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1880',
    batchId: 'phase-7a-batch-38',
    title: 'Class I guideline indication for intravascular imaging guidance in complex PCI',
    category: 'Interventional cardiology',
    subcategory: 'Intravascular ultrasound and optical coherence tomography',
    learningObjective: 'Recognise the upgraded Class I Level A recommendation for IVUS or OCT guidance in complex anatomical PCI (left main, true bifurcations, long lesions).',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '67-year-old man',
    medicalHistory: 'Diabetes mellitus and refractory Canadian Cardiovascular Society class III angina despite triple antianginal therapy.',
    clinicalExamination: 'Pulse 60 bpm regular, BP 126/74 mmHg, normal physical examination.',
    clinicalVignette: 'A 67-year-old man with refractory angina is scheduled for PCI of a 44 mm heavily calcified proximal-to-mid LAD lesion involving a large diagonal bifurcation (Medina 1,1,1). After Heart Team discussion favouring PCI, which procedural adjunct carries an ESC 2024 CCS Class I Level A recommendation to reduce target-vessel failure, stent thrombosis, and cardiac death?',
    investigations: [
      { label: 'Coronary angiography', value: '44 mm calcified proximal-mid LAD stenosis involving large diagonal bifurcation (Medina 1,1,1)', abnormal: true },
      { label: 'LVEF', value: '56%', abnormal: false }
    ],
    options: [
      'Routine intra-aortic balloon pump insertion before wire crossing',
      'Angiography-only sizing with bare-metal stent implantation',
      'Routine upfront glycoprotein IIb/IIIa inhibitor infusion for 24 hours',
      'Routine distal embolic protection filter placement in the LAD',
      'Intracoronary imaging guidance with IVUS or OCT during stent sizing, landing-zone selection, and post-dilatation optimisation'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Multiple landmark randomised trials (RENOVATE-COMPLEX-PCI, OCTOBER, ULTIMATE, IVUS-XPL, and meta-analyses) demonstrated that intravascular imaging guidance (IVUS or OCT) during complex PCI — including left main stem, true bifurcations, and long lesions — significantly lowers target-vessel failure, myocardial infarction, stent thrombosis, and cardiac death compared with angiography alone. Accordingly, ESC 2024 Chronic Coronary Syndromes guidelines upgraded IVUS/OCT guidance for anatomically complex PCI to Class I Level A.',
    incorrectOptionExplanations: {
      '0': 'Routine prophylactic IABP in stable patients with preserved LVEF (56%) increases vascular bleeding without reducing MACE.',
      '1': 'Bare-metal stents have dramatically higher restenosis and thrombosis rates than contemporary drug-eluting stents, and angiography alone underestimates vessel size and stent underexpansion.',
      '2': 'Routine GP IIb/IIIa inhibitors in elective CCS PCI increase major bleeding without reducing mortality and are reserved for bailout thrombotic complications.',
      '3': 'Distal embolic protection filters are used in degenerated saphenous vein grafts or carotid interventions, not native LAD bifurcations.'
    },
    pathophysiology: 'Coronary angiography displays only a two-dimensional luminogram; IVUS and OCT directly visualise calcium arc/thickness, true vessel reference diameter, plaque burden at landing zones, stent underexpansion (the strongest predictor of restenosis and stent thrombosis), malapposition, and edge dissection.',
    clinicalReasoning: 'Anatomically complex PCI (long lesion >28-38 mm, true bifurcation, left main, heavy calcification) -> Class I Level A IVUS or OCT guidance to verify calcium preparation and achieve optimal minimum stent area (MSA >5.5 mm2 non-LM, >7-8 mm2 LM).',
    clinicalManagementImplications: 'Use IVUS or OCT pre-PCI to determine calcium modification needs (e.g. IVL/atherectomy) and reference sizing, and post-PCI to confirm full expansion (>80-90% of reference lumen) and absence of major edge dissection.',
    examinationPearl: 'ESC 2024 CCS upgraded IVUS/OCT guidance for anatomically complex PCI (LM, true bifurcations, long lesions) to Class I Level A (RENOVATE-COMPLEX-PCI, OCTOBER, ULTIMATE, IVUS-XPL).',
    commonExaminationTrap: 'Treating intracoronary imaging as optional (old Class IIa) when modern evidence and ESC 2024 guidelines make it Class I Level A for complex lesions.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'I', levelOfEvidence: 'A' },
      { id: 'eapci-2018-intracoronary-imaging-p1', recommendationClass: 'I', levelOfEvidence: 'A' }
    ],
    trialIds: ['trial-renovate-complex-pci', 'trial-october', 'trial-ultimate', 'trial-ivus-xpl'],
    relatedModuleLinks: ['angiography', 'qbank', 'trials', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1881',
    batchId: 'phase-7a-batch-38',
    title: 'Complex distal left main true bifurcation PCI strategy (DK-crush vs provisional)',
    category: 'Interventional cardiology',
    subcategory: 'Left main and bifurcation PCI',
    learningObjective: 'Distinguish simple bifurcation lesions (default provisional 1-stent) from complex distal left main true bifurcations favouring upfront two-stent DK-crush with mandatory POT and kissing balloon inflation.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 100,
    patientDemographics: '70-year-old man',
    medicalHistory: 'Declined CABG after Heart Team discussion (low-intermediate SYNTAX score 23, preserved LVEF 58%, refractory angina).',
    clinicalExamination: 'Pulse 64 bpm regular, BP 122/74 mmHg, unremarkable cardiac examination.',
    clinicalVignette: 'A 70-year-old man undergoes Heart Team-approved PCI for a distal left main true bifurcation (Medina 1,1,1). The dominant left circumflex artery has a reference diameter of 3.2 mm, a 90% ostial-to-proximal calcified stenosis extending 16 mm into the vessel, and a 75-degree bifurcation angle. Which bifurcation stenting strategy is best supported by European Bifurcation Club consensus and randomised left main trials?',
    investigations: [
      { label: 'Bifurcation anatomy', value: 'Distal LM Medina 1,1,1; LCx reference 3.2 mm, 90% calcified stenosis length 16 mm, angle 75 deg', abnormal: true },
      { label: 'SYNTAX score / LVEF', value: 'SYNTAX 23, LVEF 58%', abnormal: false }
    ],
    options: [
      'Upfront two-stent strategy (specifically double-kissing [DK] crush) with proximal optimisation technique (POT), final kissing balloon inflation, and IVUS/OCT optimisation',
      'Provisional main-vessel stenting leaving the 90% 16 mm LCx lesion untouched without side-branch protection',
      'Simultaneous kissing stents (SKS) creating a long metallic neocarina in the left main shaft',
      'Plain old balloon angioplasty of both branches without drug-eluting stents',
      'Routine T-stenting without final kissing balloon inflation to shorten procedure time'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'While provisional single-stent strategy is default for most non-complex bifurcations (EBC MAIN), complex distal left main true bifurcations — defined by DEFINITION criteria (major criterion: side-branch diameter >=2.5 mm with stenosis >=70% AND side-branch lesion length >=10 mm, as seen here with 3.2 mm LCx, 90% stenosis, 16 mm length) — show superior target-lesion failure and lower stent thrombosis with an upfront two-stent strategy, specifically double-kissing (DK) crush (DKCRUSH-V, DEFINITION II). Regardless of two-stent technique, European Bifurcation Club 18th consensus mandates proximal optimisation technique (POT), final kissing balloon inflation, and intravascular imaging optimisation.',
    incorrectOptionExplanations: {
      '1': 'Leaving a 90% 16 mm calcified ostial stenosis in a large 3.2 mm dominant LCx risks acute side-branch occlusion, periprocedural MI, and high crossover/restenosis rates.',
      '2': 'Simultaneous kissing stents (SKS) creates a long floating metallic neocarina prone to stent thrombosis and makes future re-crossing extremely difficult; EBC consensus recommends against it.',
      '3': 'POBA alone in the left main stem has catastrophic elastic recoil and restenosis rates.',
      '4': 'Final kissing balloon inflation (and POT) is mandatory in EVERY two-stent bifurcation procedure to restore carinal geometry and prevent ostial side-branch restenosis/thrombosis.'
    },
    pathophysiology: 'In DK-crush, performing a first kissing balloon inflation immediately after crushing the side-branch stent clears double-layer strut distortion at the ostium, enabling reliable wire re-crossing and optimal scaffolding after main-vessel stenting and final kissing.',
    clinicalReasoning: 'Distal LM Medina 1,1,1 + large SB (>=2.5 mm) + severe stenosis (>=70%) + long SB lesion (>=10 mm) meets DEFINITION complex bifurcation criteria -> upfront DK-crush + mandatory POT + final KBI + IVUS/OCT.',
    clinicalManagementImplications: 'Verify minimum stent areas on IVUS post-PCI (classic Kang/EBC benchmarks: distal LM >7-8 mm2, polygon of confluence >7-8 mm2, ostial LAD >6 mm2, ostial LCx >5 mm2).',
    examinationPearl: 'Simple bifurcation -> provisional 1-stent. Complex distal LM bifurcation (SB >=2.5 mm, >=70% stenosis, length >=10 mm) -> upfront DK-crush + POT + final KBI + IVUS/OCT.',
    commonExaminationTrap: 'Omitting final kissing balloon inflation in a two-stent technique or applying provisional single-stent reflexively to a long 16 mm calcified dominant LCx ostial lesion.',
    guidelineIds: [
      { id: 'ebc-2024-bifurcation-18th', recommendationClass: 'I', levelOfEvidence: 'A' },
      { id: 'eapci-2018-intracoronary-imaging-p1', recommendationClass: 'I', levelOfEvidence: 'A' }
    ],
    trialIds: ['trial-october', 'trial-renovate-complex-pci'],
    relatedModuleLinks: ['angiography', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1882',
    batchId: 'phase-7a-batch-38',
    title: 'Immediate cath-lab management of coronary no-reflow during primary PCI',
    category: 'Interventional cardiology',
    subcategory: 'Primary PCI complications',
    learningObjective: 'Diagnose microvascular no-reflow after excluding epicardial mechanical obstruction and treat with distally delivered intracoronary vasodilators.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Complication recognition',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '61-year-old man',
    medicalHistory: 'Presented 5 hours after onset of anterior STEMI with high thrombus burden in the proximal LAD.',
    clinicalExamination: 'Worsening chest pain on the cath-lab table, BP 104/66 mmHg, HR 96 bpm, persistent 5 mm anterior ST elevation.',
    clinicalVignette: 'Immediately after post-dilating a well-expanded proximal LAD drug-eluting stent during primary PCI for a late-presenting anterior STEMI, antegrade coronary flow abruptly deteriorates from TIMI 3 to TIMI 1 with slow contrast washout. Urgent angiography and IVUS confirm full stent expansion with no edge dissection, no residual epicardial stenosis, and no proximal thrombus. Blood pressure is 104/66 mmHg. What is the most appropriate immediate cath-lab therapy?',
    investigations: [
      { label: 'Coronary angiography', value: 'Patent proximal LAD stent, abrupt drop to TIMI 1 flow with sluggish distal dye clearance', abnormal: true },
      { label: 'IVUS pullback', value: 'Well-expanded stent, no edge dissection, no epicardial obstruction', abnormal: false },
      { label: 'ECG monitor', value: 'Persistent 5 mm ST elevation in V2-V4', abnormal: true }
    ],
    options: [
      'Deploy an overlapping second drug-eluting stent distally across the normal mid-LAD',
      'Administer intracoronary microvascular vasodilators (e.g. adenosine, nicardipine/verapamil, or nitroprusside) via a distal microcatheter or over-the-wire balloon',
      'Administer intracoronary nitroglycerin alone because nitrates dilate arteriolar resistance vessels <100 um',
      'Perform high-pressure post-dilatation at 24 atm inside the proximal stent',
      'Administer intravenous beta-blocker to slow microvascular washout'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Sudden TIMI 0-1 flow despite a fully expanded, patent epicardial vessel without dissection or thrombus defines coronary no-reflow — driven by distal atherothrombotic microembolisation, microvascular vasospasm, endothelial swelling, and reperfusion injury. First-line pharmacologic therapy is selective distal delivery (via microcatheter or aspiration/OTW catheter so the drug actually reaches the microvascular bed rather than washing into the aorta) of arteriolar vasodilators such as adenosine, calcium-channel blockers (nicardipine or verapamil), or sodium nitroprusside (plus bailout GP IIb/IIIa inhibitor if heavy residual thrombus is present).',
    incorrectOptionExplanations: {
      '0': 'Stenting an unobstructed epicardial segment worsens embolisation and cannot relieve microvascular obstruction.',
      '2': 'Nitrates dilate epicardial conductance arteries (>200 um) but lack enzymatic conversion in arteriolar resistance vessels (<100 um), so nitroglycerin alone is ineffective for true microvascular no-reflow.',
      '3': 'Aggressive high-pressure post-dilatation in a already well-expanded stent risks further distal atherothrombotic embolisation and coronary perforation.',
      '4': 'Intravenous beta-blockers can exacerbate hypotension and microvascular vasoconstriction during acute no-reflow.'
    },
    pathophysiology: 'No-reflow reflects obstruction at the level of coronary microvessels (<100 um) by platelet-fibrin microthrombi, lipid debris, neutrophil plugging, interstitial oedema, and intense alpha-adrenergic/serotonin-mediated arteriolar constriction.',
    clinicalReasoning: 'Abrupt TIMI 0-1 drop during PCI -> rule out mechanical epicardial causes (dissection, thrombus, spasm, air) -> confirm microvascular no-reflow -> deliver adenosine / nicardipine / nitroprusside distally through a microcatheter (avoid relying on nitrates alone).',
    clinicalManagementImplications: 'Monitor for transient AV block (adenosine/verapamil) or hypotension (nitroprusside) during intracoronary boluses and verify ST-segment resolution and TIMI myocardial perfusion grade.',
    examinationPearl: 'Coronary no-reflow = microvascular obstruction (<100 um) despite patent epicardial stent. Nitrates DO NOT dilate microvessels; give distal intracoronary adenosine, nicardipine/verapamil, or nitroprusside via a microcatheter.',
    commonExaminationTrap: 'Giving repeated intracoronary nitroglycerin boluses through the guiding catheter, which neither reaches the stagnant distal bed nor dilates coronary resistance arterioles.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'IIa', levelOfEvidence: 'C' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'IIa', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['angiography', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1883',
    batchId: 'phase-7a-batch-38',
    title: 'Stepwise LDL-cholesterol intensification after acute coronary syndrome',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Secondary prevention lipid targets',
    learningObjective: 'Apply ESC/EAS very-high-risk LDL-C goals (<1.4 mmol/L and >=50% reduction) and stepwise combination lipid-lowering therapy (statin + ezetimibe + PCSK9i).',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '59-year-old man',
    medicalHistory: 'Inferior NSTEMI treated with RCA drug-eluting stent 6 weeks ago. Taking atorvastatin 80 mg daily with good adherence and no myalgia.',
    clinicalExamination: 'Pulse 62 bpm regular, BP 124/76 mmHg, BMI 27 kg/m2.',
    clinicalVignette: 'A 59-year-old man attends his 6-week post-NSTEMI review. Before his index admission his baseline LDL-cholesterol was 4.4 mmol/L (170 mg/dL). After 6 weeks of atorvastatin 80 mg daily, his repeat fasting lipid panel shows LDL-cholesterol 2.1 mmol/L (81 mg/dL), HDL-C 1.1 mmol/L, and triglycerides 1.5 mmol/L. What is the most appropriate next adjustment to his lipid-lowering therapy under ESC/EAS guidelines?',
    investigations: [
      { label: 'Current LDL-cholesterol', value: '2.1 mmol/L (81 mg/dL) — baseline 4.4 mmol/L (52% reduction)', abnormal: true },
      { label: 'Triglycerides / HDL-C', value: 'TG 1.5 mmol/L, HDL-C 1.1 mmol/L', abnormal: false },
      { label: 'Creatine kinase & ALT', value: 'Normal', abnormal: false }
    ],
    options: [
      'Continue atorvastatin 80 mg alone because he has achieved a >50% LDL-C reduction',
      'Switch atorvastatin 80 mg to simvastatin 40 mg to reduce pill burden',
      'Add ezetimibe 10 mg daily now, and add a PCSK9 inhibitor if LDL-C remains >=1.4 mmol/L (<55 mg/dL) after 4-6 weeks',
      'Add fenofibrate 160 mg daily to lower LDL-C below 1.4 mmol/L',
      'Add high-dose niacin to raise HDL-C and lower LDL-C'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Patients after an acute coronary syndrome are at very high cardiovascular risk and require BOTH an LDL-C <1.4 mmol/L (<55 mg/dL) AND >=50% reduction from baseline (ESC/EAS 2025 Dyslipidaemias Class I Level A). Although atorvastatin 80 mg lowered his LDL-C by 52%, his absolute LDL-C of 2.1 mmol/L remains well above 1.4 mmol/L. Adding ezetimibe 10 mg daily (Class I Level B) provides an additional ~20-24% LDL-C reduction; if LDL-C still remains >=1.4 mmol/L at 4-6 weeks, a PCSK9 inhibitor (evolocumab or alirocumab, FOURIER/ODYSSEY OUTCOMES, Class I Level A) is added.',
    incorrectOptionExplanations: {
      '0': 'Achieving >=50% reduction alone is insufficient; BOTH criteria (<1.4 mmol/L AND >=50% reduction) must be met in very-high-risk patients.',
      '1': 'Simvastatin 40 mg is a moderate-intensity statin that would worsen LDL-C control and increase recurrent MI risk.',
      '3': 'Fibrates target severe hypertriglyceridaemia rather than LDL-C reduction and do not reduce ASCVD events on top of statins in patients with normal triglycerides.',
      '4': 'Niacin failed to reduce cardiovascular events in AIM-HIGH and HPS2-THRIVE while increasing adverse effects and is no longer recommended.'
    },
    pathophysiology: 'Ezetimibe inhibits the intestinal NPC1L1 cholesterol transporter, blocking biliary and dietary cholesterol absorption and synergistically upregulating hepatic LDL receptors alongside statin-mediated HMG-CoA reductase inhibition.',
    clinicalReasoning: 'Post-ACS (very high risk) -> dual goal: LDL-C <1.4 mmol/L AND >=50% reduction -> atorvastatin 80 mg gives 2.1 mmol/L -> add ezetimibe 10 mg -> recheck 4-6 weeks -> add PCSK9i if still >=1.4 mmol/L (and remember <1.0 mmol/L target if a second vascular event occurs within 2 years).',
    clinicalManagementImplications: 'Recheck lipids in 4-6 weeks after adding ezetimibe; for patients presenting with very high baseline LDL-C unlikely to reach <1.4 mmol/L on statin monotherapy, upfront statin + ezetimibe during ACS hospitalisation is increasingly recommended.',
    examinationPearl: 'ESC/EAS Very High Risk LDL-C goal: BOTH <1.4 mmol/L (<55 mg/dL) AND >=50% reduction (and <1.0 mmol/L if a 2nd vascular event occurs within 2 years). Escalate: max statin -> + ezetimibe -> + PCSK9i.',
    commonExaminationTrap: 'Stopping escalation because the patient achieved a >50% reduction even though absolute LDL-C remains above 1.4 mmol/L.',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'I', levelOfEvidence: 'A' },
      { id: 'esc-2023-acs', recommendationClass: 'I', levelOfEvidence: 'A' }
    ],
    trialIds: ['trial-fourier'],
    relatedModuleLinks: ['qbank', 'guidelines', 'trials']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1884',
    batchId: 'phase-7a-batch-38',
    title: 'Clinical interpretation and management of severely elevated lipoprotein(a)',
    category: 'Preventive cardiology and dyslipidaemia',
    subcategory: 'Lipoprotein(a) and residual ASCVD risk',
    learningObjective: 'Recognise the genetic determination, once-per-lifetime screening role, and clinical management of markedly elevated Lp(a) (>180 mg/dL or >430 nmol/L).',
    difficulty: 'Advanced',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '44-year-old man',
    medicalHistory: 'Father had an anterior STEMI at age 47 and calcific aortic stenosis at age 61. Non-smoker, normotensive, active runner.',
    clinicalExamination: 'BP 118/72 mmHg, BMI 23 kg/m2, no tendon xanthomas or corneal arcus.',
    clinicalVignette: 'A 44-year-old asymptomatic man with a strong family history of premature coronary disease and calcific aortic stenosis requests preventive cardiovascular assessment. His fasting lipids show LDL-C 3.1 mmol/L (120 mg/dL), HDL-C 1.4 mmol/L, triglycerides 1.0 mmol/L, and lipoprotein(a) 480 nmol/L (~200 mg/dL). What is the most accurate interpretation and management strategy?',
    investigations: [
      { label: 'Lipoprotein(a) [Lp(a)]', value: '480 nmol/L (~200 mg/dL; normal <75 nmol/L / <30 mg/dL)', abnormal: true },
      { label: 'Standard lipid panel', value: 'LDL-C 3.1 mmol/L, HDL-C 1.4 mmol/L, TG 1.0 mmol/L', abnormal: false },
      { label: 'HbA1c', value: '35 mmol/mol (5.4%)', abnormal: false }
    ],
    options: [
      'Repeat Lp(a) every 3 months after a strict low-saturated-fat diet because lifestyle modification normalises Lp(a)',
      'Start high-dose atorvastatin specifically because statins lower Lp(a) by 40-50%',
      'Reassure him that his cardiovascular risk is low because his standard LDL-C is 3.1 mmol/L and he is a non-smoker',
      'Recognise that Lp(a) >430 nmol/L (>180 mg/dL) confers lifetime ASCVD risk equivalent to heterozygous familial hypercholesterolaemia and warrants aggressive global risk-factor and LDL-C lowering plus cascade family screening',
      'Prescribe low-dose aspirin 75 mg daily alone and withhold statin therapy because statins can modestly raise Lp(a)'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Lipoprotein(a) levels are >90% genetically determined by the LPA gene and remain stable throughout life, so ESC/EAS guidelines recommend measuring Lp(a) at least ONCE in every adult\'s lifetime. Very high Lp(a) (>180 mg/dL or >430 nmol/L) independently confers a lifetime risk of ASCVD (and calcific aortic valve stenosis) equivalent to heterozygous familial hypercholesterolaemia. Because diet and statins do NOT lower Lp(a) (statins may even slightly raise it by ~10% while still delivering substantial net ASCVD event reduction), current management centres on aggressive LDL-C lowering (high-intensity statin +/- ezetimibe/PCSK9i), optimal BP/glycaemic control, and cascade screening of first-degree relatives.',
    incorrectOptionExplanations: {
      '0': 'Lp(a) is >90% genetically determined and largely unresponsive to diet, exercise, or weight loss; serial 3-monthly measurements are unnecessary.',
      '1': 'Statins do NOT lower Lp(a) (they modestly increase it by 10-20%), though they remain essential to reduce overall apoB/LDL-C-driven cardiovascular risk.',
      '2': 'Standard risk calculators underestimate risk in patients with markedly elevated Lp(a); Lp(a) >430 nmol/L markedly elevates risk of premature MI and calcific aortic stenosis.',
      '4': 'Withholding statins due to minor Lp(a) elevation is harmful; statins substantially lower total cardiovascular risk across all Lp(a) strata.'
    },
    pathophysiology: 'Lp(a) consists of an LDL-like apoB100 particle covalently linked to apolipoprotein(a), carrying oxidised phospholipids that drive arterial inflammation, atherogenesis, calcific aortic valve interstitial cell osteogenesis, and antifibrinolytic homology with plasminogen.',
    clinicalReasoning: 'Lp(a) >180 mg/dL (>430 nmol/L) = heterozygous FH-equivalent risk + calcific AS risk -> do NOT withhold statins; aggressively lower LDL-C/apoB and all modifiable risk factors, and test first-degree relatives.',
    clinicalManagementImplications: 'Initiate statin therapy (and consider CAC scoring or PCSK9i if very high risk) while educating the patient about emerging RNA-targeted Lp(a)-lowering therapies in clinical trials and screening relatives.',
    examinationPearl: 'Measure Lp(a) at least ONCE in every adult. Lp(a) >180 mg/dL (>430 nmol/L) = heterozygous FH-equivalent ASCVD risk + calcific aortic stenosis risk. Statins do NOT lower Lp(a) yet remain essential to lower overall apoB risk.',
    commonExaminationTrap: 'Thinking statins reduce Lp(a) by 40-50%, or conversely stopping statins because of a slight statin-induced rise in Lp(a).',
    guidelineIds: [
      { id: 'esc-eas-2025-dyslipidaemias', recommendationClass: 'IIa', levelOfEvidence: 'C' },
      { id: 'aha-acc-2018-cholesterol', recommendationClass: 'IIa', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1885',
    batchId: 'phase-7a-batch-38',
    title: 'Accurate diagnostic screening for primary aldosteronism in resistant hypertension',
    category: 'Hypertension',
    subcategory: 'Secondary hypertension',
    learningObjective: 'Prepare patients properly for plasma aldosterone-to-renin ratio (ARR) testing and recognise drug interference from mineralocorticoid receptor antagonists and beta-blockers.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '49-year-old woman',
    medicalHistory: 'Resistant hypertension (BP 162/98 mmHg despite amlodipine 10 mg, perindopril 8 mg, indapamide 2.5 mg, and spironolactone 25 mg started 6 weeks ago). History of mild hypokalaemia (3.2 mmol/L) prior to starting spironolactone.',
    clinicalExamination: 'BP 158/96 mmHg, pulse 72 bpm regular, BMI 26 kg/m2, no abdominal bruit, no Cushingoid stigmata.',
    clinicalVignette: 'A 49-year-old woman with resistant hypertension and prior spontaneous hypokalaemia (K+ 3.2 mmol/L) is being evaluated for primary aldosteronism. She currently takes amlodipine, perindopril, indapamide, and spironolactone 25 mg daily. Her current serum potassium is 4.1 mmol/L. What is the most appropriate initial diagnostic approach?',
    investigations: [
      { label: 'Office blood pressure', value: '158/96 mmHg on 4 antihypertensive agents', abnormal: true },
      { label: 'Prior serum potassium (off MRA)', value: '3.2 mmol/L (spontaneous hypokalaemia)', abnormal: true },
      { label: 'Current medications', value: 'Amlodipine, perindopril, indapamide, spironolactone 25 mg', abnormal: false }
    ],
    options: [
      'Order an adrenal CT scan first and refer directly for unilateral adrenalectomy if an adenoma is seen',
      'Measure 24-hour urinary vanillylmandelic acid (VMA) as the gold-standard test for primary aldosteronism',
      'Measure plasma aldosterone-to-renin ratio immediately while continuing spironolactone and indapamide because neither affects renin',
      'Perform adrenal venous sampling immediately before biochemical confirmation of primary aldosteronism',
      'Withdraw spironolactone (and diuretics) for >=4 weeks while maintaining BP control with non-interfering agents (e.g. verapamil SR, doxazosin, or hydralazine), ensure normokalaemia, and measure morning seated plasma aldosterone-to-renin ratio (ARR)'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Primary aldosteronism should be screened in all patients with resistant hypertension, hypertension with hypokalaemia, or adrenal incidentaloma (ESC 2024 & AHA/ACC 2025 HTN Class I/IIa). The screening test is morning seated plasma aldosterone-to-renin ratio (ARR) — an elevated aldosterone with suppressed plasma renin. Mineralocorticoid receptor antagonists (spironolactone, eplerenone) and potassium-wasting diuretics strongly elevate renin and produce FALSE-NEGATIVE ARR results, so MRAs must be withdrawn for at least 4-6 weeks (substituting minimal-interference agents like slow-release verapamil, doxazosin, or hydralazine) and serum potassium must be normalised before sampling (hypokalaemia suppresses aldosterone secretion).',
    incorrectOptionExplanations: {
      '0': 'Non-functioning adrenal incidentalomas are common (>4-10% in middle age) and aldosterone-producing microadenomas can be CT-invisible; biochemical confirmation and adrenal venous sampling (in patients >=35 years who are surgical candidates) are required before surgery.',
      '1': 'Urinary VMA/metanephrines screen for phaeochromocytoma, not primary aldosteronism.',
      '2': 'Spironolactone and thiazide/loop diuretics stimulate renin release and cause false-negative ARR testing.',
      '3': 'Adrenal venous sampling is an invasive localisation procedure performed ONLY after biochemical confirmation of primary aldosteronism in patients desiring curative surgical adrenalectomy.'
    },
    pathophysiology: 'Autonomous zona glomerulosa aldosterone secretion causes renal sodium retention, volume expansion, potassium/hydrogen wasting, and feedback suppression of juxtaglomerular renin release, producing disproportionate target-organ fibrosis (LVH, AF, CKD) beyond BP elevation alone.',
    clinicalReasoning: 'Resistant HTN + prior hypokalaemia -> suspect primary aldosteronism -> stop MRA >=4 weeks + correct K+ + bridge with doxazosin/verapamil SR/hydralazine -> morning seated ARR -> confirmatory suppression test -> adrenal CT + AVS if surgical candidate.',
    clinicalManagementImplications: 'If ARR is positive and confirmed by saline infusion or oral salt-loading test, perform adrenal CT followed by adrenal venous sampling (AVS) to distinguish unilateral adenoma (laparoscopic adrenalectomy) from bilateral adrenal hyperplasia (lifelong MRA).',
    examinationPearl: 'Primary aldosteronism screen = morning seated ARR (high aldosterone + suppressed renin). Stop MRAs >=4 weeks before testing (false negative) and correct hypokalaemia; bridge with verapamil SR, doxazosin, or hydralazine.',
    commonExaminationTrap: 'Ruling out primary aldosteronism based on a normal ARR drawn while the patient is still taking spironolactone, or operating solely on an adrenal CT finding without adrenal venous sampling.',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'IIa', levelOfEvidence: 'B' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1886',
    batchId: 'phase-7a-batch-38',
    title: 'ESC 2024 vs AHA/ACC 2025 blood pressure classification and intensive systolic target',
    category: 'Hypertension',
    subcategory: 'Blood pressure targets and guideline comparison',
    learningObjective: 'Compare ESC 2024 and AHA/ACC 2025 blood pressure categories and apply the evidence-based 120-129 mmHg (ESC) / <130/80 mmHg (AHA/ACC) treatment target grounded in SPRINT.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'ESC versus ACC/AHA recommendation comparison',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '66-year-old man',
    medicalHistory: 'Hypertension, stage 3a CKD (eGFR 54 mL/min/1.73 m2, uACR 12 mg/mmol), no orthostatic hypotension, non-frail.',
    clinicalExamination: 'Standardised attended office BP 138/84 mmHg (mean of 3 readings); home BP average 136/82 mmHg. Pulse 68 bpm, standing BP 136/82 mmHg.',
    clinicalVignette: 'A 66-year-old non-frail man with stage 3a CKD and albuminuria takes amlodipine 5 mg and perindopril 4 mg daily. His validated home blood pressure averages 136/82 mmHg without orthostatic symptoms. How do the ESC 2024 and AHA/ACC 2025 hypertension guidelines align regarding his target systolic blood pressure?',
    investigations: [
      { label: 'Validated 7-day home BP average', value: '136/82 mmHg (standing BP 136/82 mmHg, no orthostasis)', abnormal: true },
      { label: 'Renal function & uACR', value: 'eGFR 54 mL/min/1.73 m2, uACR 12 mg/mmol', abnormal: true },
      { label: 'Serum potassium', value: '4.3 mmol/L', abnormal: false }
    ],
    options: [
      'Both guidelines recommend intensifying therapy toward an on-treatment systolic BP target of 120-129 mmHg (ESC 2024 Class I) / <130 mmHg with encouragement toward <120 mmHg if tolerated (AHA/ACC 2025), supported by SPRINT',
      'ESC 2024 recommends leaving his systolic BP at 136 mmHg because ESC still maintains an old <140/90 mmHg target for all adults aged >65 years',
      'AHA/ACC 2025 defines 136/82 mmHg as Elevated BP rather than Stage 1 Hypertension',
      'Both guidelines contraindicate lowering systolic BP below 130 mmHg in CKD due to irreversible AKI risk',
      'ESC 2024 classifies 120-139/70-89 mmHg as Normal BP requiring no cardiovascular risk assessment'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'A major convergence in contemporary guidelines is intensive systolic BP lowering in most treated, non-frail adults: ESC 2024 Hypertension guidelines eliminated the old higher age-65 cut-off and now assign a Class I Level A recommendation to target a systolic BP of 120-129 mmHg in most treated adults (provided treatment is well tolerated, applying the ALARA "as low as reasonably achievable" principle if not tolerated). Similarly, AHA/ACC 2025 Hypertension guidelines recommend <130/80 mmHg (Class I) with further lowering toward <120 mmHg encouraged in higher-risk patients (consistent with SPRINT, ESPRIT, and BPROAD). Note also that ESC 2024 introduced the new "Elevated BP" category (120-139/70-89 mmHg), while AHA/ACC defines Stage 1 HTN starting at 130-139/80-89 mmHg.',
    incorrectOptionExplanations: {
      '1': 'ESC 2024 explicitly replaced the older <140/90 mmHg target with a unified 120-129 mmHg systolic target for most treated adults, relaxing only for severe frailty, symptomatic orthostasis, or limited life expectancy.',
      '2': 'Under AHA/ACC guidelines, 130-139/80-89 mmHg is Stage 1 Hypertension (Elevated BP is 120-129/<80 mmHg).',
      '3': 'In SPRINT, intensive systolic BP lowering (<120 vs <140 mmHg) reduced major cardiovascular events by 25% and all-cause mortality by 27%, including in the non-diabetic CKD subgroup; modest haemodynamic eGFR dips (<30%) are expected and reversible.',
      '4': 'ESC 2024 classifies 120-139/70-89 mmHg as Elevated BP (NOT Non-elevated BP, which is <120/70 mmHg) and recommends formal 10-year CVD risk stratification to trigger pharmacotherapy at >=130/80 mmHg in high-risk individuals.'
    },
    pathophysiology: 'Sustained systolic BP >130 mmHg accelerates glomerular hyperfiltration, albuminuria, arterial stiffening, LV hypertrophy, and stroke; lowering SBP into the 120-129 mmHg range markedly lowers stroke, HF, and cardiovascular mortality.',
    clinicalReasoning: 'Non-frail high-risk CKD patient with home BP 136/82 mmHg -> uptitrate RAS inhibitor/CCB (or add low-dose thiazide-like diuretic in single-pill combination) toward 120-129 mmHg (ESC 2024) / <130/80 mmHg (AHA/ACC 2025) while monitoring creatinine/K+ and standing BP.',
    clinicalManagementImplications: 'Use single-pill combination therapy to optimise adherence, confirm standing BP to rule out orthostatic hypotension, and recheck serum creatinine and potassium 2-4 weeks after RAS inhibitor uptitration.',
    examinationPearl: 'ESC 2024 HTN: Non-elevated <120/70, Elevated 120-139/70-89, HTN >=140/90; treated SBP target 120-129 mmHg (Class I) if tolerated. AHA/ACC 2025: Stage 1 HTN >=130/80; target <130/80 mmHg (encouraging <120 mmHg in high risk per SPRINT).',
    commonExaminationTrap: 'Quoting outdated <140/90 mmHg targets for patients over age 65 or misstating the new ESC 2024 Elevated BP category (120-139/70-89 mmHg).',
    guidelineIds: [
      { id: 'esc-2024-htn', recommendationClass: 'I', levelOfEvidence: 'A' },
      { id: 'aha-acc-2025-htn', recommendationClass: 'I', levelOfEvidence: 'A' }
    ],
    trialIds: ['trial-sprint'],
    relatedModuleLinks: ['qbank', 'guidelines', 'trials']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1887',
    batchId: 'phase-7a-batch-38',
    title: 'Haemodynamic classification of pulmonary hypertension on right heart catheterisation',
    category: 'Pulmonary hypertension',
    subcategory: 'Right heart catheterisation and PH definitions',
    learningObjective: 'Apply the updated ESC/ERS 2022 and WSPH 2024 haemodynamic definitions (mPAP >20 mmHg, PAWP <=15 vs >15 mmHg, PVR >2 vs <=2 WU) to classify PH.',
    difficulty: 'Advanced',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '68-year-old woman',
    medicalHistory: 'Hypertension, obesity, paroxysmal atrial fibrillation, and progressive exertional dyspnoea.',
    clinicalExamination: 'Pulse 74 bpm regular, BP 142/82 mmHg, JVP elevated 6 cm, mild ankle oedema, clear chest.',
    clinicalVignette: 'A 68-year-old woman with suspected HFpEF and elevated echocardiographic TR velocity undergoes right heart catheterisation at rest. Haemodynamics show mean pulmonary artery pressure (mPAP) 36 mmHg, pulmonary arterial wedge pressure (PAWP) 22 mmHg, and thermodilution cardiac output 4.0 L/min. How is her pulmonary hypertension haemodynamically classified under ESC/ERS 2022 and WSPH 2024 criteria?',
    investigations: [
      { label: 'Mean pulmonary artery pressure (mPAP)', value: '36 mmHg (threshold >20 mmHg)', abnormal: true },
      { label: 'Pulmonary arterial wedge pressure (PAWP)', value: '22 mmHg (threshold >15 mmHg)', abnormal: true },
      { label: 'Cardiac output & calculated PVR', value: 'CO 4.0 L/min; PVR = (36 - 22) / 4.0 = 3.5 Wood units (>2 WU)', abnormal: true }
    ],
    options: [
      'Pre-capillary pulmonary hypertension (Group 1 PAH profile)',
      'Combined post- and pre-capillary pulmonary hypertension (CpcPH)',
      'Isolated post-capillary pulmonary hypertension (IpcPH)',
      'Normal pulmonary haemodynamics because PVR is below 5 Wood units',
      'Exercise-induced pulmonary hypertension only'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Under ESC/ERS 2022 and WSPH 2024 guidelines, pulmonary hypertension is defined by resting mPAP >20 mmHg (lowered from >=25 mmHg), and pulmonary vascular resistance (PVR) = (mPAP - PAWP) / CO is abnormal when >2 Wood units (lowered from >3 WU). Here mPAP = 36 mmHg (>20), PAWP = 22 mmHg (>15, proving a post-capillary left-heart component), and PVR = (36 - 22) / 4.0 = 3.5 WU (>2 WU, proving an additional pre-capillary pulmonary vascular remodelling component). Together, mPAP >20, PAWP >15, and PVR >2 WU define combined post- and pre-capillary pulmonary hypertension (CpcPH).',
    incorrectOptionExplanations: {
      '0': 'Pre-capillary PH requires PAWP <=15 mmHg alongside mPAP >20 mmHg and PVR >2 WU; here PAWP is markedly elevated at 22 mmHg.',
      '2': 'Isolated post-capillary PH (IpcPH) requires mPAP >20 mmHg, PAWP >15 mmHg, and PVR <=2.0 WU; here PVR is 3.5 WU.',
      '3': 'The threshold for elevated PVR is >2.0 Wood units (5 WU denotes a severe pre-capillary component in Group 2 PH, not the upper limit of normal).',
      '4': 'Resting mPAP is already markedly elevated at 36 mmHg.'
    },
    pathophysiology: 'Chronic left atrial hypertension (HFpEF) initially transmits passive backward pressure (IpcPH); in a subset of patients, sustained endothelial injury triggers reactive pulmonary arteriolar vasoconstriction and medial hypertrophy, elevating PVR >2 WU (CpcPH).',
    clinicalReasoning: 'Always check 3 numbers: mPAP >20? (Yes, 36) -> PAWP >15? (Yes, 22 -> post-capillary) -> calculate PVR = (36-22)/4 = 3.5 WU (>2 -> combined post- and pre-capillary PH, CpcPH).',
    clinicalManagementImplications: 'Optimise HFpEF volume status (diuretics, SGLT2i, finerenone, weight loss) and do NOT routinely prescribe PAH vasodilators (e.g. endothelin receptor antagonists or prostacyclins), which are Class III harm in Group 2 PH.',
    examinationPearl: 'ESC/ERS 2022 & WSPH 2024 PH thresholds: mPAP >20 mmHg, PVR >2 WU. Pre-capillary = PAWP <=15 & PVR >2; IpcPH = PAWP >15 & PVR <=2; CpcPH = PAWP >15 & PVR >2.',
    commonExaminationTrap: 'Using outdated pre-2022 thresholds (mPAP >=25 mmHg and PVR >3 WU) or failing to calculate PVR = (mPAP - PAWP) / CO.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['haemodynamics', 'calculators', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1888',
    batchId: 'phase-7a-batch-38',
    title: 'Diagnostic gold standard and curative treatment of chronic thromboembolic pulmonary hypertension (CTEPH)',
    category: 'Pulmonary hypertension',
    subcategory: 'Group 4 CTEPH screening and management',
    learningObjective: 'Select ventilation/perfusion (V/Q) scintigraphy as the screening test of choice to exclude CTEPH and prioritise surgical pulmonary endarterectomy (PEA) as potentially curative first-line therapy.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '55-year-old man',
    medicalHistory: 'Unprovoked bilateral pulmonary embolism 10 months ago treated with apixaban. Persistent NYHA class III dyspnoea despite 10 months of anticoagulation.',
    clinicalExamination: 'Pulse 84 bpm regular, BP 118/74 mmHg, loud P2, prominent V wave in JVP, mild peripheral oedema.',
    clinicalVignette: 'A 55-year-old man remains breathless in NYHA class III ten months after an acute pulmonary embolism despite continuous anticoagulation. Transthoracic echocardiography shows RV dilatation and TR Vmax 3.8 m/s (estimated PASP 66 mmHg). A routine CT pulmonary angiogram (CTPA) performed at a local hospital was reported as "no acute central pulmonary embolism". What is the most appropriate next diagnostic test to exclude CTEPH, and what is the treatment of choice if operable disease is confirmed?',
    investigations: [
      { label: 'Transthoracic echocardiogram', value: 'Dilated RV, D-shaped septum, TR Vmax 3.8 m/s (high PH probability)', abnormal: true },
      { label: 'Local CTPA report', value: 'No acute central pulmonary embolism seen', abnormal: false }
    ],
    options: [
      'Accept the normal local CTPA as ruling out CTEPH and start empirical sildenafil for idiopathic PAH',
      'Repeat D-dimer testing and stop anticoagulation if negative',
      'Perform ventilation/perfusion (V/Q) lung scintigraphy (screening test of choice); if mismatched perfusion defects are found, confirm with RHC/pulmonary angiography and refer to a CTEPH team for surgical pulmonary endarterectomy (PEA)',
      'Proceed directly to bilateral lung transplantation without V/Q scanning',
      'Administer systemic alteplase thrombolysis to dissolve organised 10-month-old fibrotic webs'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Ventilation/perfusion (V/Q) scintigraphy is the Class I Level C screening test of choice for suspected CTEPH (Group 4 PH) because it has >96-97% sensitivity and nearly 100% negative predictive value — a normal V/Q scan virtually excludes CTEPH, whereas standard CTPA frequently misses distal organised webs, bands, and recanalised thrombi. When V/Q reveals mismatched wedge-shaped perfusion defects, patients require right heart catheterisation, specialist pulmonary angiography/dual-energy CT, and multidisciplinary CTEPH team evaluation. Surgical pulmonary endarterectomy (PEA) is the Class I potentially CURATIVE treatment of choice for operable CTEPH alongside lifelong anticoagulation (while balloon pulmonary angioplasty and riociguat are used for inoperable or persistent postoperative disease).',
    incorrectOptionExplanations: {
      '0': 'A negative standard CTPA does NOT exclude CTEPH (sensitivity can be as low as 50-75% outside expert centres), and misdiagnosing CTEPH as idiopathic PAH denies the patient curative PEA.',
      '1': 'D-dimer is useless in chronic organised fibrotic thromboembolism, and lifelong therapeutic anticoagulation is mandatory in CTEPH.',
      '3': 'Pulmonary endarterectomy is potentially curative with >90% 3-year survival at expert centres and avoids the morbidity of lung transplantation.',
      '4': 'Organised fibrotic intravascular webs and scars in CTEPH are collagenous rather than fresh fibrin and do not respond to fibrinolysis.'
    },
    pathophysiology: 'Incomplete resolution of pulmonary emboli leads to fibrous organisation of intravascular thrombus into occlusive webs, bands, and stenoses, compounded by secondary distal small-vessel vasculopathy in unobstructed vascular beds.',
    clinicalReasoning: 'Persistent dyspnoea + high PH probability >3 months post-PE -> ALWAYS order V/Q scan (even if CTPA was called negative) -> mismatched defects -> RHC + CTEPH MDT -> lifelong anticoagulation + surgical PEA (operable) or BPA + riociguat (inoperable).',
    clinicalManagementImplications: 'Maintain uninterrupted lifelong therapeutic anticoagulation (traditionally VKA, especially mandatory if antiphospholipid syndrome is present) and refer early to a national CTEPH expert centre.',
    examinationPearl: 'V/Q scan is the Class I screening test of choice for CTEPH (normal V/Q excludes CTEPH; CTPA misses distal webs). Operable CTEPH -> Surgical PEA (potentially curative); Inoperable -> riociguat + balloon pulmonary angioplasty (BPA).',
    commonExaminationTrap: 'Excluding CTEPH based on a locally reported "negative CTPA" or prescribing systemic thrombolysis for chronic organised clots.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'I', levelOfEvidence: 'C' },
      { id: 'wsph-2024-ph-definition-classification', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines', 'haemodynamics']
  })
];
