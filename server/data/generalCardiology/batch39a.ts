import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const BATCH_39A_QUESTIONS: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1901',
    batchId: 'phase-7a-batch-39',
    title: 'Recognition and immediate management of isolated posterior STEMI equivalent',
    category: 'Acute coronary syndromes',
    subcategory: 'STEMI equivalents and ECG localisation',
    learningObjective: 'Identify isolated posterior myocardial infarction from reciprocal V1-V3 ST depression with tall R waves, confirm with posterior leads V7-V9, and activate emergent primary PCI.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '58-year-old man',
    medicalHistory: 'Hypertension, hyperlipidaemia, current smoker. Sudden severe crushing central chest pain for 45 minutes.',
    clinicalExamination: 'Diaphoretic, pulse 94 bpm regular, BP 132/82 mmHg, clear lung fields, no murmurs.',
    clinicalVignette: 'A 58-year-old man presents 45 minutes after onset of severe ongoing central chest pain. His standard 12-lead ECG shows 2.5 mm horizontal ST-segment depression in leads V1-V3 accompanied by tall broad R waves (R/S >1 in V2) and upright T waves, with no ST elevation in standard leads. Posterior leads V7-V9 are immediately recorded and demonstrate 1.0 mm ST-segment elevation across V7-V9. What is the most appropriate immediate management?',
    investigations: [
      { label: 'Standard 12-lead ECG', value: '2.5 mm horizontal ST depression, tall R waves, upright T waves in V1-V3', abnormal: true },
      { label: 'Posterior ECG leads (V7-V9)', value: '1.0 mm ST-segment elevation in V7, V8, and V9', abnormal: true },
      { label: 'Vital signs', value: 'BP 132/82 mmHg, HR 94 bpm, ongoing 9/10 chest pain', abnormal: true }
    ],
    options: [
      'Activate immediate primary PCI pathway for acute circumflex/posterior STEMI equivalent without waiting for troponin results',
      'Diagnose low-risk NSTEMI and schedule elective coronary angiography within 72 hours',
      'Await serial high-sensitivity troponin measurements at 0 and 3 hours before contacting cardiology',
      'Perform urgent CT pulmonary angiography because V1-V3 ST depression indicates acute pulmonary embolism',
      'Start oral beta-blocker and discharge for outpatient stress echocardiography'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Isolated horizontal ST-segment depression >=0.5 mm in leads V1-V3 (especially with tall R waves and upright T waves) represents the mirror image of acute transmural posterior (inferobasal) wall injury, usually from acute left circumflex or dominant RCA occlusion. Recording posterior leads V7-V9 confirms the diagnosis when ST elevation is >=0.5 mm (lower threshold than standard leads because of increased distance from the posterior epicardium). ESC 2023 ACS guidelines classify isolated posterior MI as a STEMI equivalent requiring immediate emergent primary PCI without awaiting troponin assays.',
    incorrectOptionExplanations: {
      '1': 'Treating an acute transmural posterior occlusion as routine 72-hour NSTEMI causes extensive lateral/posterior myocardial necrosis and papillary muscle rupture risk.',
      '2': 'Waiting 3 hours for serial troponin assays in an active STEMI equivalent violates door-to-balloon reperfusion standards.',
      '3': 'While right ventricular strain from PE can cause T-wave inversions in V1-V4, horizontal ST depression in V1-V3 with >=0.5 mm ST elevation in V7-V9 is diagnostic of acute posterior STEMI.',
      '4': 'Discharging a patient with active ongoing acute coronary occlusion is catastrophic.'
    },
    pathophysiology: 'Standard precordial leads V1-V3 face the anterior myocardium directly opposite the posterior (inferobasal) left ventricular wall; transmural posterior injury therefore projects inverted ST depression, tall reciprocal R waves (mirror of posterior Q waves), and upright T waves onto V1-V3.',
    clinicalReasoning: 'Ongoing chest pain + horizontal V1-V3 ST depression + tall R waves -> immediately record V7-V9 -> >=0.5 mm ST elevation confirms isolated posterior STEMI -> immediate cath-lab activation.',
    clinicalManagementImplications: 'Administer loading aspirin and anticoagulation per STEMI protocol and expedite transfer to primary PCI (typically revealing an occluded left circumflex or obtuse marginal artery).',
    examinationPearl: 'Isolated posterior MI: horizontal ST depression + tall R wave + upright T wave in V1-V3. Confirm with V7-V9 (diagnostic cut-off is >=0.5 mm ST elevation) -> immediate primary PCI.',
    commonExaminationTrap: 'Misclassifying isolated posterior STEMI as routine NSTEMI and waiting for troponins or delayed angiography.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['ecg', 'angiography', 'qbank']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1902',
    batchId: 'phase-7a-batch-39',
    title: 'Haemodynamic stabilisation in acute right ventricular myocardial infarction',
    category: 'Acute coronary syndromes',
    subcategory: 'Inferior STEMI and right ventricular infarction',
    learningObjective: 'Identify right ventricular myocardial infarction from the clinical triad and V4R ST elevation, prioritise IV fluid preload maintenance and urgent RCA reperfusion, and avoid preload-depleting nitrates.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '64-year-old man',
    medicalHistory: 'Hypertension and dyslipidaemia. Presented 90 minutes after acute severe chest pain and light-headedness.',
    clinicalExamination: 'BP 84/52 mmHg, pulse 62 bpm regular, JVP markedly elevated to earlobes with Kussmaul sign, completely clear lung fields on auscultation.',
    clinicalVignette: 'A 64-year-old man presents with an acute inferior STEMI (ST elevation in lead III > lead II, aVF) and severe hypotension (BP 84/52 mmHg). His JVP is distended to the angle of the jaw and rises on inspiration, yet his lung fields are completely clear. Right-sided chest lead V4R demonstrates 2 mm ST-segment elevation. While mobilising the primary PCI team, which immediate intervention is MOST appropriate?',
    investigations: [
      { label: '12-lead + right-sided ECG', value: 'ST elevation III > II, aVF, and 2.0 mm ST elevation in V4R', abnormal: true },
      { label: 'Haemodynamics & Lung exam', value: 'BP 84/52 mmHg, HR 62 bpm, markedly elevated JVP, clear lung fields', abnormal: true }
    ],
    options: [
      'Administer sublingual glyceryl trinitrate and intravenous morphine 10 mg for chest pain',
      'Administer cautious intravenous isotonic crystalloid fluid boluses to maintain RV preload, strictly avoid nitrates/diuretics, and perform immediate primary PCI of the proximal RCA',
      'Administer intravenous furosemide 80 mg because the JVP is elevated',
      'Start intravenous metoprolol 5 mg boluses to reduce myocardial oxygen demand',
      'Administer intravenous nitroprusside infusion to reduce systemic vascular resistance'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'The classic clinical triad of hypotension, elevated JVP (often with Kussmaul sign), and clear lung fields in an inferior STEMI — confirmed by ST elevation >=1 mm in lead V4R (and ST elevation III > II) — defines acute right ventricular myocardial infarction caused by proximal right coronary artery occlusion proximal to the RV marginal branches. The acutely stunned, non-compliant right ventricle is exquisitely preload-dependent to push blood passively into the pulmonary circulation and fill the left ventricle. Immediate management comprises cautious IV isotonic saline boluses (typically 250-500 mL aliquots while monitoring response), strict avoidance of nitrates, diuretics, and morphine (which slash preload and cause cardiovascular collapse), maintenance of AV synchrony, inotropic support (dobutamine) if shock persists despite adequate preload, and urgent primary PCI of the proximal RCA.',
    incorrectOptionExplanations: {
      '0': 'Nitrates (and morphine venodilation) abruptly collapse RV venous return in RV infarction, precipitating profound refractory hypotension and arrest.',
      '2': 'Although JVP is high due to RV diastolic failure, loop diuretics catastrophically deplete RV preload and abolish LV filling.',
      '3': 'Intravenous beta-blockers worsen hypotension, blunt compensatory contractility, and aggravate sinus bradycardia/AV block common in proximal RCA occlusion.',
      '4': 'Arteriolar and venous vasodilators such as nitroprusside worsen severe hypotension and RV preload depletion.'
    },
    pathophysiology: 'Proximal RCA occlusion impairs systolic RV ejection and diastolic compliance, turning the RV into a passive conduit dependent on elevated right atrial filling pressure (preload) and atrial kick to sustain transpulmonary flow into the left heart.',
    clinicalReasoning: 'Inferior STEMI (III > II) + hypotension + high JVP + clear lungs + V4R ST elevation = acute RV MI -> IV saline boluses + strict NO nitrates/diuretics/beta-blockers + immediate proximal RCA primary PCI (+ temporary AV sequential pacing if high-grade AV block occurs).',
    clinicalManagementImplications: 'Avoid over-resuscitation once RV distension shifts the interventricular septum leftward (limiting LV filling); if BP fails to respond after 1-2 L crystalloid, add dobutamine and expedite immediate RCA reperfusion.',
    examinationPearl: 'RV infarction triad = Hypotension + High JVP + Clear lungs (plus ST elevation III > II and V4R >=1 mm). Treat with IV crystalloid + immediate proximal RCA PCI; NEVER give nitrates or diuretics.',
    commonExaminationTrap: 'Giving sublingual GTN for chest pain or IV furosemide for an elevated JVP in an inferior STEMI before checking lead V4R.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['ecg', 'haemodynamics', 'qbank']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1903',
    batchId: 'phase-7a-batch-39',
    title: 'Complete revascularisation vs culprit-only PCI in haemodynamically stable multivessel STEMI (COMPLETE)',
    category: 'Acute coronary syndromes',
    subcategory: 'Multivessel STEMI revascularisation',
    learningObjective: 'Apply COMPLETE trial findings and ESC 2023 ACS Class I Level A recommendations for complete revascularisation in stable multivessel STEMI, distinguishing this from cardiogenic shock (CULPRIT-SHOCK).',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '61-year-old man',
    medicalHistory: 'Hypertension, non-diabetic. Presented 2 hours after acute inferior STEMI, completely haemodynamically stable.',
    clinicalExamination: 'Killip class I, BP 126/78 mmHg, HR 72 bpm, pain-free after primary PCI.',
    clinicalVignette: 'A 61-year-old haemodynamically stable man undergoes successful primary PCI of a totally occluded proximal right coronary artery for acute inferior STEMI (TIMI 3 flow restored). Angiography also reveals a discrete 85% stenosis in the mid-LAD (reference diameter 3.25 mm) with no left main involvement. He is Killip class I with preserved renal function. What is the ESC 2023 ACS Class I Level A guideline recommendation for the non-culprit mid-LAD lesion?',
    investigations: [
      { label: 'Culprit vessel PCI', value: 'Proximal RCA successfully stented, TIMI 3 flow', abnormal: false },
      { label: 'Non-culprit vessel', value: '85% mid-LAD stenosis (3.25 mm vessel), Killip class I, haemodynamically stable', abnormal: true }
    ],
    options: [
      'Leave the 85% mid-LAD lesion medically managed permanently because non-culprit PCI increases mortality in STEMI',
      'Defer revascularisation for 12 months and perform PCI only if refractory class III angina develops',
      'Perform complete revascularisation of the significant non-culprit mid-LAD lesion either during the index procedure or staged within 45 days (Class I Level A)',
      'Refer emergently for on-pump surgical CABG during the same night',
      'Perform bare-metal stenting of the mid-LAD to shorten DAPT to 2 weeks'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'In the landmark COMPLETE randomised trial (4,041 patients with haemodynamically stable STEMI and multivessel CAD), complete revascularisation of significant non-culprit lesions (>=70% visually or 50-69% with FFR <=0.80) performed either during the index hospitalisation or staged within 45 days significantly reduced the hard composite endpoint of cardiovascular death or myocardial infarction by 26% compared with culprit-only PCI. ESC 2023 ACS guidelines assign complete revascularisation in haemodynamically stable STEMI a Class I Level A recommendation (either index or within 45 days). Crucially, this contrasts with AMI CARDIOGENIC SHOCK, where CULPRIT-SHOCK proved immediate non-culprit PCI is harmful (Class III).',
    incorrectOptionExplanations: {
      '0': 'Non-culprit PCI increases harm ONLY in cardiogenic shock during the index procedure (CULPRIT-SHOCK), whereas in haemodynamically stable STEMI complete revascularisation significantly lowers CV death and MI (COMPLETE).',
      '1': 'Waiting 12 months misses the early vulnerable-plaque hazard window; COMPLETE achieved its benefit when staged within 45 days.',
      '3': 'An isolated discrete mid-LAD lesion after successful RCA PCI does not warrant emergency CABG.',
      '4': 'Contemporary drug-eluting stents are Class I over bare-metal stents in all ACS settings.'
    },
    pathophysiology: 'Acute STEMI triggers a systemic pan-coronary inflammatory state that destabilises vulnerable thin-cap fibroatheromas in non-culprit vessels (demonstrated in COMPLETE-OCT), explaining why revascularising severe non-culprit stenoses lowers subsequent MI and cardiovascular death.',
    clinicalReasoning: 'Always check haemodynamic state FIRST in multivessel STEMI: Stable (Killip I-II) -> COMPLETE strategy (index or staged <=45 days complete revascularisation, Class I Level A). Cardiogenic shock -> CULPRIT-SHOCK strategy (culprit-only index PCI, Class I; immediate multivessel PCI is Class III).',
    clinicalManagementImplications: 'Plan staged or immediate non-culprit DES PCI within 45 days alongside optimal secondary prevention (DAPT, high-intensity statin + ezetimibe, ACEi/BB as indicated).',
    examinationPearl: 'Multivessel STEMI contrast: Stable STEMI = COMPLETE revascularisation (index or <=45 days, Class I Level A). Cardiogenic shock STEMI = CULPRIT-ONLY index PCI (CULPRIT-SHOCK, Class I).',
    commonExaminationTrap: 'Applying the CULPRIT-SHOCK culprit-only rule to a haemodynamically stable Killip I STEMI patient.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'I', levelOfEvidence: 'A' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'I', levelOfEvidence: 'A' }
    ],
    trialIds: ['trial-complete', 'trial-culprit-shock'],
    relatedModuleLinks: ['angiography', 'trials', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1904',
    batchId: 'phase-7a-batch-39',
    title: 'Conservative vs interventional management of spontaneous coronary artery dissection (SCAD)',
    category: 'Acute coronary syndromes',
    subcategory: 'Spontaneous coronary artery dissection',
    learningObjective: 'Recognise angiographic type 2 SCAD in younger women, prioritise conservative medical therapy over PCI when stable with preserved distal flow, and screen for fibromuscular dysplasia.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '43-year-old woman',
    medicalHistory: 'No traditional cardiovascular risk factors (non-smoker, normotensive, normal lipids). History of migraines. Presented with acute NSTEMI after severe emotional stress.',
    clinicalExamination: 'Pain-free in CCU, BP 118/72 mmHg, HR 68 bpm, normal physical exam.',
    clinicalVignette: 'A 43-year-old woman without atherosclerotic risk factors presents with NSTEMI (hs-troponin T 640 ng/L) following intense emotional stress. Coronary angiography shows completely smooth proximal arteries except for a long (38 mm), smooth, diffuse calibre narrowing of the distal-to-apical LAD (type 2 SCAD) with preserved TIMI 3 flow and no proximal left main or proximal LAD involvement. Her chest pain has resolved and she is haemodynamically stable. What is the preferred management strategy?',
    investigations: [
      { label: 'Coronary angiography', value: 'Long 38 mm smooth diffuse narrowing of distal LAD (Type 2 SCAD), preserved TIMI 3 flow, zero atherosclerosis elsewhere', abnormal: true },
      { label: 'Clinical status', value: 'Pain-free, BP 118/72 mmHg, LVEF 56%, no arrhythmias', abnormal: false }
    ],
    options: [
      'Immediate multi-stent PCI across the entire 38 mm distal LAD segment to seal the intramural haematoma',
      'Systemic intravenous alteplase fibrinolysis to dissolve the presumed intraluminal thrombus',
      'Emergency coronary artery bypass grafting to the distal LAD',
      'Conservative medical management (inpatient telemetry monitoring, beta-blocker, single antiplatelet or short DAPT per consensus, avoiding PCI unless ongoing ischaemia/haemodynamic instability/LM dissection) plus cross-sectional brain-to-pelvis imaging for fibromuscular dysplasia',
      'High-dose intravenous unfractionated heparin plus glycoprotein IIb/IIIa inhibitor for 72 hours'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Spontaneous coronary artery dissection (SCAD) results from non-atherosclerotic intimal tearing or spontaneous vasa vasorum haemorrhage creating an intramural haematoma (IMH) that compresses the true lumen. Over 80-90% of SCAD vessels heal completely spontaneously within 1-3 months with conservative therapy, whereas PCI in SCAD carries very high procedural failure rates (>30-50%) due to iatrogenic false-lumen wiring, proximal/distal IMH propagation ("toothpaste effect"), and late stent malapposition once the haematoma resorbs. Therefore, conservative management is strongly preferred whenever the patient is stable, pain-free, and has preserved flow without left main or proximal multivessel threat. Beta-blockers and blood pressure control are associated with lower SCAD recurrence, and brain-to-pelvis CTA/MRA is recommended to screen for underlying fibromuscular dysplasia (present in 50-70% of SCAD patients).',
    incorrectOptionExplanations: {
      '0': 'Stenting stable distal SCAD risks longitudinal propagation of the intramural haematoma into the proximal LAD/left main and high rates of late malapposition/restenosis.',
      '1': 'Fibrinolysis is strictly contraindicated in SCAD because it worsens intramural bleeding, extends the dissection, and can cause coronary rupture/tamponade.',
      '2': 'CABG is reserved for unstable left main or proximal multivessel SCAD unsuitable for PCI; grafts frequently occlude once the native SCAD vessel heals.',
      '4': 'Prolonged aggressive anticoagulation and GP IIb/IIIa inhibitors can expand the intramural haematoma and are avoided once SCAD is confirmed angiographically.'
    },
    pathophysiology: 'Fragile arterial walls (commonly associated with fibromuscular dysplasia, pregnancy/postpartum hormonal shifts, or connective tissue traits) develop spontaneous medial vasa vasorum bleeding or intimal rupture, forming an intramural haematoma that extrinsically compresses the true coronary lumen.',
    clinicalReasoning: 'Young/middle-aged woman + no risk factors + Type 2 smooth long distal narrowing + stable with TIMI 3 flow = SCAD -> CONSERVATIVE therapy (stop heparin/GPIIbIIIa, give beta-blocker, avoid PCI/thrombolysis) + observe 3-5 days in hospital + screen brain-to-pelvis for FMD.',
    clinicalManagementImplications: 'Monitor inpatient for 3-5 days for early recurrent dissection, start a beta-blocker and strict BP control, advise dedicated SCAD cardiac rehabilitation, and avoid future systemic oestrogen/unplanned pregnancy.',
    examinationPearl: 'SCAD golden rule: Conservative management is first-line if stable with TIMI 3 flow (>85% heal spontaneously; PCI causes IMH propagation). NEVER thrombolyse SCAD; give beta-blocker and screen brain-to-pelvis for fibromuscular dysplasia (FMD).',
    commonExaminationTrap: 'Reflexively stenting a long smooth distal LAD Type 2 SCAD lesion or continuing aggressive heparin/GP IIb/IIIa therapy after confirming SCAD.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'I', levelOfEvidence: 'C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'IIa', levelOfEvidence: 'C' }
    ],
    relatedModuleLinks: ['angiography', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1905',
    batchId: 'phase-7a-batch-39',
    title: 'Invasive coronary function endotyping and tailored therapy in ANOCA / INOCA (CorMicA)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Microvascular and vasospastic angina',
    learningObjective: 'Distinguish structural microvascular angina from epicardial vasospastic angina on invasive coronary function testing and select endotype-specific pharmacotherapy.',
    difficulty: 'Advanced',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '54-year-old woman',
    medicalHistory: 'Recurrent severe chest pain awakening her at 04:00 AM several times weekly, relieved rapidly by sublingual nitroglycerin. Exertional capacity is well preserved. Current smoker.',
    clinicalExamination: 'Pulse 64 bpm regular, BP 122/74 mmHg, normal cardiorespiratory exam.',
    clinicalVignette: 'A 54-year-old woman with recurrent nocturnal rest angina undergoes invasive coronary angiography and coronary function testing. Epicardial coronary arteries show <20% smooth plaques. Adenosine wire assessment shows normal coronary flow reserve (CFR 3.1) and normal index of microcirculatory resistance (IMR 16). Intracoronary acetylcholine provocation reproduces her typical chest pain with 2.5 mm ST-segment elevation in V2-V4 and >90% focal proximal LAD constriction that reverses completely after intracoronary nitroglycerin. Which diagnosis and first-line regimen are most appropriate?',
    investigations: [
      { label: 'Adenosine physiology (CFR / IMR)', value: 'CFR 3.1 (normal >=2.0), IMR 16 (normal <25)', abnormal: false },
      { label: 'Acetylcholine provocation test', value: '>90% focal proximal LAD spasm + 2.5 mm anterior ST elevation + reproduced angina, reversed by IC GTN', abnormal: true }
    ],
    options: [
      'Structural coronary microvascular dysfunction — initiate high-dose propranolol monotherapy',
      'Normal coronary study — diagnose non-cardiac oesophageal spasm and stop cardiac medications',
      'Deploy a drug-eluting stent across the spasm segment in the proximal LAD',
      'Initiate high-dose aspirin 300 mg daily plus non-selective beta-blocker nadolol',
      'Epicardial vasospastic (Prinzmetal) angina — strict smoking cessation plus calcium-channel blocker (e.g. diltiazem or amlodipine) and long-acting nitrates/nicorandil while avoiding non-selective beta-blockers'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'COVADIS and EAPCI/ESC 2024 CCS criteria define epicardial vasospastic angina by nitrate-responsive angina (classically nocturnal/early-morning rest episodes) plus >=90% epicardial vasoconstriction with ischaemic ECG changes and symptom reproduction on acetylcholine provocation. Normal CFR (>=2.0) and IMR (<25) exclude structural microvascular dysfunction. As demonstrated in CorMicA and recommended by ESC 2024 CCS (Class I), stratified endotype-guided therapy for vasospastic angina centres on strict smoking cessation, calcium-channel blockers (non-DHP such as diltiazem or DHP such as amlodipine/nifedipine, sometimes combining both classes) plus long-acting nitrates or nicorandil, while strictly AVOIDING non-selective beta-blockers (which cause unopposed alpha-adrenergic vasoconstriction and worsen spasm) and avoiding high-dose aspirin (which inhibits prostacyclin).',
    incorrectOptionExplanations: {
      '0': 'CFR 3.1 and IMR 16 rule out structural microvascular dysfunction; non-selective beta-blockers (propranolol) worsen epicardial coronary vasospasm via unopposed alpha-receptor vasoconstriction.',
      '1': 'Reproducible >90% spasm with 2.5 mm ST elevation and chest pain on acetylcholine is definitively diagnostic of epicardial vasospastic angina.',
      '2': 'Stenting non-obstructive vasospastic segments is contraindicated because spasm frequently migrates adjacent to stent edges and causes stent thrombosis/restenosis.',
      '3': 'Both non-selective beta-blockers (nadolol) and high-dose aspirin (>300 mg, inhibiting endothelial prostacyclin) can aggravate coronary vasospasm.'
    },
    pathophysiology: 'Vascular smooth muscle hyper-reactivity (via Rho-kinase upregulation) combined with endothelial nitric oxide deficiency (strongly promoted by tobacco smoking) triggers intense focal or diffuse epicardial smooth muscle constriction, particularly during nocturnal parasympathetic surges.',
    clinicalReasoning: 'Nocturnal angina + normal CFR/IMR + acetylcholine >90% spasm + ST elevation = Epicardial vasospastic angina -> smoking cessation + CCB (diltiazem/amlodipine) + long-acting nitrate/nicorandil; AVOID non-selective beta-blockers and stents.',
    clinicalManagementImplications: 'Counsel absolute smoking cessation (single biggest modifiable trigger), titrate calcium-channel blockers (dosing before bedtime for nocturnal attacks), and consider statin/ACEi for endothelial dysfunction.',
    examinationPearl: 'ANOCA endotyping (CorMicA / ESC 2024 CCS): Low CFR (<2.0) + High IMR (>=25) = Microvascular angina (treat with BB + ACEi + statin). Acetylcholine >=90% spasm + ECG ischaemia = Vasospastic angina (treat with CCB + nitrates + stop smoking; AVOID non-selective beta-blockers!).',
    commonExaminationTrap: 'Prescribing propranolol or stenting the proximal LAD for acetylcholine-proven epicardial vasospasm.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'eapci-2020-inoca-consensus', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['angiography', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1906',
    batchId: 'phase-7a-batch-39',
    title: 'Haemodynamically neutral antianginal selection (ranolazine) in bradycardic hypotensive CCS',
    category: 'Chronic coronary syndromes',
    subcategory: 'Antianginal pharmacotherapy',
    learningObjective: 'Select ranolazine as a haemodynamically neutral second-line antianginal in patients limited by bradycardia and hypotension, and recognise its late INa mechanism and QTc/CYP3A4 precautions.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '72-year-old man',
    medicalHistory: 'Diffuse non-revascularisable distal multivessel CAD with persistent CCS class III exertional angina despite bisoprolol 5 mg daily. Baseline ECG shows sinus bradycardia 51 bpm and normal QTc 415 ms.',
    clinicalExamination: 'Pulse 51 bpm regular, BP 102/62 mmHg, no orthostasis, clear lungs.',
    clinicalVignette: 'A 72-year-old man with diffuse non-revascularisable chronic coronary disease continues to experience limiting exertional angina on bisoprolol 5 mg daily, aspirin, and rosuvastatin. His resting heart rate is 51 bpm, blood pressure is 102/62 mmHg, and QTc is 415 ms. He experienced severe dizziness and presyncope previously when isosorbide mononitrate and amlodipine were trialled. Which add-on antianginal agent is MOST appropriate given his bradycardia and low blood pressure?',
    investigations: [
      { label: 'Resting haemodynamics', value: 'HR 51 bpm (sinus bradycardia), BP 102/62 mmHg', abnormal: true },
      { label: '12-lead ECG QTc', value: '415 ms (normal)', abnormal: false },
      { label: 'Renal & hepatic function', value: 'eGFR 68 mL/min, normal LFTs', abnormal: false }
    ],
    options: [
      'Ranolazine (inhibits late inward sodium current INaL without lowering heart rate or blood pressure)',
      'Ivabradine 7.5 mg twice daily to further suppress sinus rate',
      'Diltiazem 240 mg daily combined with bisoprolol',
      'Increase bisoprolol from 5 mg to 10 mg daily',
      'Nicorandil 20 mg twice daily plus transdermal GTN patch'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Ranolazine inhibits the pathological late inward sodium current (INaL) in ischaemic cardiomyocytes, reducing sodium-dependent intracellular calcium overload, diastolic LV stiffness, and subendocardial microvascular compression WITHOUT reducing heart rate, AV conduction, or systemic blood pressure. Under the ESC 2024 CCS diamond-model personalisation (and AHA/ACC 2023 CCD guidelines), ranolazine (or trimetazidine) is the ideal add-on antianginal when resting bradycardia (<55 bpm) and low BP (~100/60 mmHg) preclude uptitrating beta-blockers, ivabradine, calcium-channel blockers, or nitrates. Monitor QTc (modest prolongation) and avoid strong CYP3A4 inhibitors and severe renal impairment (CrCl <30 mL/min).',
    incorrectOptionExplanations: {
      '1': 'Ivabradine requires a resting sinus heart rate >=70 bpm (contraindicated at HR 51 bpm) and would cause severe symptomatic bradycardia.',
      '2': 'Combining non-DHP calcium-channel blockers (diltiazem/verapamil) with beta-blockers in a patient at HR 51 bpm risks severe bradycardia, high-grade AV block, and hypotension.',
      '3': 'Doubling bisoprolol at HR 51 bpm and BP 102/62 mmHg will precipitate symptomatic bradycardia and hypotension.',
      '4': 'Both nicorandil and GTN are potent vasodilators that will worsen his low blood pressure (102/62 mmHg) and recreate his previous presyncope.'
    },
    pathophysiology: 'Myocardial ischaemia activates persistent late Na+ influx (INaL), driving reverse-mode Na+/Ca2+ exchange and cytosolic Ca2+ overload, which impairs diastolic relaxation and compresses intramural coronary capillaries; ranolazine blocks INaL directly without affecting sinus node automaticity or vascular tone.',
    clinicalReasoning: 'Refractory angina + HR 51 bpm (blocks BB uptitration, ivabradine, diltiazem/verapamil) + BP 102/62 mmHg with vasodilator intolerance (blocks nitrates, DHP-CCB, nicorandil) + normal QTc -> ranolazine (or trimetazidine).',
    clinicalManagementImplications: 'Check baseline and follow-up ECG QTc, review CYP3A4 interactions (cap simvastatin at 20 mg daily; avoid ketoconazole/clarithromycin), and note ranolazine also modestly lowers HbA1c in diabetic patients.',
    examinationPearl: 'Antianginal diamond matching: Low HR & Low BP -> Ranolazine (late INa inhibitor, watch QTc/CYP3A4) or Trimetazidine (metabolic shift, avoid in Parkinsonism). High HR (>=70) & Low BP -> Ivabradine (sinus rhythm only).',
    commonExaminationTrap: 'Prescribing ivabradine when heart rate is already 51 bpm, or combining diltiazem with a beta-blocker in a bradycardic patient.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'IIa', levelOfEvidence: 'B' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1907',
    batchId: 'phase-7a-batch-39',
    title: 'CABG vs multivessel PCI in diabetes mellitus with three-vessel coronary disease (FREEDOM)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Myocardial revascularisation and Heart Team',
    learningObjective: 'Apply the FREEDOM trial and ESC/ACC Class I Level A guidelines favouring CABG over PCI for diabetic patients with multivessel CAD involving the LAD.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '63-year-old woman',
    medicalHistory: 'Type 2 diabetes mellitus (HbA1c 66 mmol/mol), hypertension, CCS class III angina despite optimal medical therapy. Low surgical risk (STS score 1.1%).',
    clinicalExamination: 'Pulse 66 bpm regular, BP 128/76 mmHg, BMI 29 kg/m2, no frailty.',
    clinicalVignette: 'A 63-year-old woman with type 2 diabetes mellitus and refractory exertional angina undergoes coronary angiography revealing diffuse three-vessel disease: 85% proximal LAD, 80% proximal dominant LCx, and 90% mid-RCA stenoses (anatomical SYNTAX score 26), with LVEF 54% and low surgical risk (STS 1.1%). In Heart Team discussion, which revascularisation strategy carries a Class I Level A recommendation for superior long-term survival and myocardial infarction reduction?',
    investigations: [
      { label: 'Coronary angiography', value: 'Diffuse 3-vessel CAD (proximal LAD 85%, LCx 80%, RCA 90%), SYNTAX score 26', abnormal: true },
      { label: 'Diabetes & Surgical risk', value: 'Type 2 diabetes mellitus, LVEF 54%, STS mortality risk 1.1%', abnormal: true }
    ],
    options: [
      'Staged multivessel drug-eluting stent PCI because SYNTAX score is below 33',
      'Coronary artery bypass grafting (CABG) with LIMA-to-LAD grafting, which significantly reduces all-cause mortality and myocardial infarction compared with PCI in diabetic multivessel CAD (FREEDOM)',
      'Medical therapy alone forever because diabetic patients do not benefit from CABG even with refractory angina',
      'Hybrid PCI of the LCx and RCA with medical management of the proximal LAD',
      'Routine bare-metal stenting of all three vessels'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'The landmark FREEDOM randomised trial (1,900 diabetic patients with multivessel CAD, predominantly 3-vessel disease, plus 7.5-year FREEDOM Follow-On) demonstrated that CABG significantly reduced all-cause mortality (24.3% PCI vs 18.3% CABG at 8 years) and myocardial infarction compared with drug-eluting stent PCI — with benefit observed consistently across ALL SYNTAX score tertiles (low, intermediate, and high) — at the expense of a small early excess in periprocedural stroke. Both ESC 2024 CCS and ACC/AHA/SCAI 2021 Revascularisation guidelines give CABG (with LIMA-LAD) a Class I Level A recommendation over PCI in diabetic patients with multivessel CAD involving the LAD who are suitable surgical candidates.',
    incorrectOptionExplanations: {
      '0': 'In diabetic patients with 3-vessel CAD, FREEDOM proved CABG outperforms PCI across EVERY SYNTAX tertile (even SYNTAX <=22), unlike non-diabetic low-SYNTAX cohorts.',
      '2': 'She has refractory CCS class III angina AND high-risk diabetic 3-vessel CAD involving the proximal LAD, where CABG improves both symptoms and survival.',
      '3': 'Leaving a severe proximal LAD lesion unrevascularised forfeits the cornerstone survival advantage of LIMA-to-LAD grafting.',
      '4': 'Bare-metal stents have extreme restenosis rates in diabetic vessels and are obsolete.'
    },
    pathophysiology: 'Diabetic coronary atherosclerosis is characteristically diffuse, lipid-rich, and rapidly progressive throughout the entire vessel wall; surgical bypass grafts (especially LIMA-to-LAD) bypass long proximal diseased segments and protect against future proximal plaque ruptures, whereas focal stents only treat discrete lesions.',
    clinicalReasoning: 'Diabetes mellitus + 3-vessel CAD (involving proximal LAD) + good surgical candidate -> CABG (LIMA-LAD) is Class I Level A over PCI (FREEDOM), regardless of intermediate SYNTAX score 26.',
    clinicalManagementImplications: 'Inform the patient transparently during shared Heart Team decision-making about the long-term survival and MI advantage of CABG balanced against the slightly higher early stroke risk (~5% vs ~2% at 5 years in FREEDOM) and longer recovery.',
    examinationPearl: 'Diabetes + multivessel (3-vessel) CAD involving LAD -> CABG (Class I Level A over PCI) across ALL SYNTAX tertiles (FREEDOM trial: lower mortality and MI, slightly higher early stroke).',
    commonExaminationTrap: 'Assuming SYNTAX <=22 or <=32 makes multivessel PCI equivalent to CABG in a diabetic patient with 3-vessel CAD.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'I', levelOfEvidence: 'A' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'I', levelOfEvidence: 'A' }
    ],
    trialIds: ['trial-freedom', 'trial-syntax'],
    relatedModuleLinks: ['angiography', 'trials', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1908',
    batchId: 'phase-7a-batch-39',
    title: 'Class I Level A indication for SGLT2 inhibitors in non-diabetic HFpEF',
    category: 'Heart failure',
    subcategory: 'HFpEF pharmacotherapy',
    learningObjective: 'Recognise SGLT2 inhibitors (empagliflozin or dapagliflozin) as Class I Level A disease-modifying therapy in HFpEF regardless of diabetes mellitus status.',
    difficulty: 'Foundation',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '75-year-old woman',
    medicalHistory: 'Hypertension, paroxysmal atrial fibrillation, and heart failure with preserved ejection fraction (HFpEF). No diabetes mellitus (HbA1c 38 mmol/mol).',
    clinicalExamination: 'NYHA class II-III dyspnoea, BP 126/74 mmHg, HR 68 bpm, mild bilateral ankle oedema.',
    clinicalVignette: 'A 75-year-old non-diabetic woman with symptomatic HFpEF (LVEF 58%, elevated E/e\' 17, NT-proBNP 980 pg/mL, eGFR 52 mL/min/1.73 m2) attends clinic taking amlodipine, apixaban, and bumetanide 1 mg daily. Which medication carries an ESC 2023 Heart Failure Update Class I Level A recommendation to reduce cardiovascular death and heart failure hospitalisations in this patient?',
    investigations: [
      { label: 'Transthoracic echocardiogram', value: 'LVEF 58%, concentric LVH, LA volume index 44 mL/m2, average E/e\' 17', abnormal: true },
      { label: 'NT-proBNP & HbA1c', value: 'NT-proBNP 980 pg/mL; HbA1c 38 mmol/mol (5.6%, non-diabetic)', abnormal: true },
      { label: 'Renal function', value: 'eGFR 52 mL/min/1.73 m2, potassium 4.3 mmol/L', abnormal: false }
    ],
    options: [
      'Digoxin 250 mcg daily to improve diastolic relaxation',
      'Isosorbide mononitrate 60 mg daily to improve daily activity levels',
      'An SGLT2 inhibitor (dapagliflozin 10 mg daily or empagliflozin 10 mg daily) irrespective of diabetes status',
      'Ivabradine 5 mg twice daily to prolong diastolic filling time',
      'Sildenafil 20 mg three times daily to lower left ventricular filling pressures'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Both EMPEROR-Preserved (empagliflozin) and DELIVER (dapagliflozin) demonstrated a highly consistent ~18-21% relative risk reduction in the composite of cardiovascular death or worsening heart failure hospitalisation across HFmrEF and HFpEF (LVEF >40%), with identical efficacy in patients WITH and WITHOUT diabetes mellitus. Consequently, the ESC 2023 Focused Update on Heart Failure elevated SGLT2 inhibitors to Class I Level A across the entire LVEF spectrum (HFrEF, HFmrEF, and HFpEF) alongside diuretics for congestion and comorbidity control.',
    incorrectOptionExplanations: {
      '0': 'Digoxin has no outcome benefit in HFpEF and carries toxicity risks in older adults with CKD.',
      '1': 'In the NEAT-HFpEF trial, isosorbide mononitrate actually DECREASED daily physical activity levels in HFpEF patients.',
      '3': 'Ivabradine is indicated only in HFrEF (LVEF <=35%, sinus rhythm HR >=70 bpm despite max beta-blocker) and failed to improve outcomes in HFpEF (EDIFY).',
      '4': 'In the RELAX trial, sildenafil showed no benefit in exercise capacity or clinical status in HFpEF.'
    },
    pathophysiology: 'SGLT2 inhibitors reduce proximal tubular sodium-glucose reabsorption, improving tubuloglomerular feedback, reducing interstitial congestion without neurohormonal activation, lowering epicardial adipose inflammation, enhancing myocardial ketone energetics, and slowing eGFR decline.',
    clinicalReasoning: 'Symptomatic HFpEF (LVEF 58%, high NT-proBNP) + eGFR 52 + non-diabetic -> SGLT2 inhibitor (empagliflozin or dapagliflozin) is Class I Level A (EMPEROR-Preserved / DELIVER), regardless of HbA1c.',
    clinicalManagementImplications: 'Counsel the patient about a benign early ~3-5 mL/min haemodynamic eGFR dip (do not stop therapy unless acute illness/AKI), genital mycotic hygiene, and sick-day rules.',
    examinationPearl: 'SGLT2 inhibitors (dapagliflozin / empagliflozin) are Class I Level A across ALL heart failure phenotypes — HFrEF (DAPA-HF/EMPEROR-Reduced), HFmrEF, AND HFpEF (DELIVER/EMPEROR-Preserved) — independent of diabetes.',
    commonExaminationTrap: 'Withholding SGLT2 inhibitors in HFpEF because the patient does not have type 2 diabetes mellitus.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'I', levelOfEvidence: 'A' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'IIa', levelOfEvidence: 'B' }
    ],
    trialIds: ['trial-emperor-preserved', 'trial-deliver', 'trial-dapa-hf'],
    relatedModuleLinks: ['qbank', 'trials', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1909',
    batchId: 'phase-7a-batch-39',
    title: 'Non-steroidal mineralocorticoid receptor antagonist finerenone in HFmrEF/HFpEF (FINEARTS-HF)',
    category: 'Heart failure',
    subcategory: 'HFmrEF and HFpEF emerging disease-modifying therapy',
    learningObjective: 'Interpret FINEARTS-HF trial outcomes supporting finerenone in symptomatic HF with LVEF >=40% and identify its monitoring requirements and advantages over steroidal MRAs.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 90,
    patientDemographics: '71-year-old man',
    medicalHistory: 'HFpEF (LVEF 52%) with prior HF hospitalisation 4 months ago, stage 3a CKD (eGFR 48 mL/min), hypertension. Currently on empagliflozin 10 mg, furosemide 40 mg, and candesartan 16 mg. Previously developed painful gynaecomastia on spironolactone.',
    clinicalExamination: 'NYHA class II-III, BP 134/78 mmHg, HR 70 bpm, clear lungs, trace ankle oedema.',
    clinicalVignette: 'A 71-year-old man with symptomatic HFpEF (LVEF 52%) and prior heart failure hospitalisation already takes empagliflozin, candesartan, and furosemide, and previously discontinued spironolactone due to painful gynaecomastia. His eGFR is 48 mL/min/1.73 m2 and serum potassium is 4.2 mmol/L. Which additional agent demonstrated a statistically significant reduction in total worsening heart failure events and cardiovascular death in the FINEARTS-HF trial across LVEF >=40% without anti-androgenic side effects?',
    investigations: [
      { label: 'LVEF & NT-proBNP', value: 'LVEF 52%, NT-proBNP 1,120 pg/mL', abnormal: true },
      { label: 'eGFR & Serum potassium', value: 'eGFR 48 mL/min/1.73 m2, K+ 4.2 mmol/L', abnormal: false }
    ],
    options: [
      'Ivabradine 5 mg twice daily',
      'Hydralazine plus isosorbide dinitrate',
      'Omecamtiv mecarbil',
      'Finerenone (non-steroidal selective mineralocorticoid receptor antagonist), monitoring serum potassium and eGFR',
      'Verapamil 240 mg daily'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'In the landmark FINEARTS-HF randomised trial (6,001 patients with HFmrEF or HFpEF, LVEF >=40%, NYHA II-IV), the non-steroidal selective mineralocorticoid receptor antagonist finerenone significantly reduced the primary composite of total worsening heart failure events and cardiovascular death by 16% (rate ratio 0.84, p = 0.007) compared with placebo — with consistent benefit regardless of baseline SGLT2 inhibitor use or diabetes status. Unlike steroidal spironolactone, finerenone has high selectivity for the mineralocorticoid receptor with negligible affinity for androgen/progesterone receptors, avoiding gynaecomastia, though it still increases hyperkalaemia risk (~9.7% vs 4.2%) and requires baseline and follow-up potassium and eGFR monitoring.',
    incorrectOptionExplanations: {
      '0': 'Ivabradine has no outcome benefit in HFpEF (LVEF 52%).',
      '1': 'Hydralazine-isosorbide dinitrate is specifically indicated in self-identified Black patients with HFrEF (A-HeFT) or ACEi/ARB-intolerant HFrEF, not HFpEF.',
      '2': 'Omecamtiv mecarbil is a cardiac myosin activator studied in HFrEF (GALACTIC-HF), not HFpEF.',
      '4': 'Non-dihydropyridine calcium-channel blockers have no proven morbidity/mortality benefit in HFpEF.'
    },
    pathophysiology: 'Mineralocorticoid receptor overactivation drives myocardial interstitial fibrosis, vascular stiffening, microvascular inflammation, and renal sodium retention; finerenone achieves balanced heart-kidney tissue distribution and bulky cofactor displacement without steroid-hormone receptor cross-reactivity.',
    clinicalReasoning: 'HFpEF/HFmrEF (LVEF >=40%) already on SGLT2i + prior gynaecomastia on spironolactone + eGFR >=25 + K+ <=5.0 -> finerenone (FINEARTS-HF) with serial K+/eGFR checks.',
    clinicalManagementImplications: 'Initiate finerenone according to eGFR-based dosing (10 mg if eGFR 25-59, titrating to 20 mg; 20 mg titrating to 40 mg if eGFR >=60 in FINEARTS-HF), and recheck serum potassium and creatinine at 4 weeks.',
    examinationPearl: 'FINEARTS-HF: Non-steroidal MRA finerenone reduced total worsening HF events + CV death by 16% across HFmrEF/HFpEF (LVEF >=40%), additive to SGLT2i, with no gynaecomastia (still monitor K+ and eGFR).',
    commonExaminationTrap: 'Assuming MRAs have zero randomised outcome evidence in HFpEF after the neutral overall TOPCAT trial, overlooking FINEARTS-HF.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'IIa', levelOfEvidence: 'B' }
    ],
    trialIds: ['trial-finearts-hf', 'trial-emperor-preserved'],
    relatedModuleLinks: ['qbank', 'trials', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1910',
    batchId: 'phase-7a-batch-39',
    title: 'Diagnosis and intravenous iron repletion for iron deficiency in symptomatic HFrEF',
    category: 'Heart failure',
    subcategory: 'Iron deficiency in heart failure',
    learningObjective: 'Apply heart-failure-specific iron deficiency criteria (ferritin <100 ng/mL or ferritin 100-299 ng/mL with TSAT <20%) and prescribe intravenous (not oral) iron supplementation.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '66-year-old woman',
    medicalHistory: 'Non-ischaemic HFrEF (LVEF 33%) in NYHA class III despite maximally tolerated quadruple GDMT.',
    clinicalExamination: 'BP 110/68 mmHg, HR 64 bpm, euvolaemic, clear lungs, no pallor.',
    clinicalVignette: 'A 66-year-old woman with symptomatic HFrEF (LVEF 33%, NYHA class III) on full quadruple GDMT undergoes routine iron-status screening. Her haemoglobin is 128 g/L (non-anaemic), serum ferritin is 142 ng/mL, and transferrin saturation (TSAT) is 14%. Gastrointestinal malignancy screening is negative. What is the most appropriate next management step under ESC 2023 Heart Failure guidelines?',
    investigations: [
      { label: 'Haemoglobin', value: '128 g/L (normal / non-anaemic)', abnormal: false },
      { label: 'Serum ferritin & TSAT', value: 'Ferritin 142 ng/mL, TSAT 14% (<20% -> functional iron deficiency)', abnormal: true }
    ],
    options: [
      'No iron therapy is indicated because her haemoglobin is normal at 128 g/L',
      'Prescribe oral ferrous sulfate 200 mg three times daily for 6 months',
      'Start subcutaneous darbepoetin alfa (erythropoiesis-stimulating agent) to raise haemoglobin above 140 g/L',
      'Transfuse 2 units of packed red blood cells to boost oxygen delivery',
      'Administer intravenous iron supplementation (ferric carboxymaltose or ferric derisomaltose) to improve symptoms, exercise capacity, and reduce HF hospitalisations'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'In heart failure, iron deficiency is defined independently of anaemia as serum ferritin <100 ng/mL (absolute) OR ferritin 100-299 ng/mL WITH TSAT <20% (functional — as seen here with ferritin 142 and TSAT 14%). ESC 2023 Heart Failure Update assigns a Class I Level A recommendation for intravenous iron supplementation (ferric carboxymaltose or ferric derisomaltose, supported by AFFIRM-AHF, IRONMAN, FAIR-HF, CONFIRM-HF) in symptomatic HFrEF/HFmrEF with iron deficiency to alleviate symptoms and improve quality of life, and Class IIa Level A to reduce heart failure hospitalisations. Oral iron is ineffective in HF (IRONOUT-HF) because chronic inflammation elevates hepcidin, blocking enterocyte iron absorption.',
    incorrectOptionExplanations: {
      '0': 'Iron is essential for mitochondrial oxidative phosphorylation in cardiomyocytes and skeletal muscle; IV iron improves symptoms and functional capacity in HFrEF even WITHOUT anaemia.',
      '1': 'In IRONOUT-HF, high-dose oral iron failed to replenish iron stores or improve peak VO2 because elevated hepcidin in heart failure blocks intestinal ferroportin absorption.',
      '2': 'Erythropoiesis-stimulating agents (darbepoetin in RED-HF) did NOT reduce mortality or HF hospitalisations and significantly increased thromboembolic stroke (Class III harm).',
      '3': 'Blood transfusion is inappropriate at Hb 128 g/L and carries volume overload and transfusion-reaction risks.'
    },
    pathophysiology: 'Chronic HF inflammation upregulates hepatic hepcidin, trapping iron in reticuloendothelial macrophages and blocking intestinal absorption; depleted cardiomyocyte mitochondrial iron-sulfur clusters impair ATP synthesis independent of haemoglobin concentration.',
    clinicalReasoning: 'Symptomatic HFrEF/HFmrEF -> check ferritin + TSAT even if Hb normal -> ferritin <100 OR (100-299 + TSAT <20%) -> IV ferric carboxymaltose or ferric derisomaltose (Class I Level A); NEVER oral iron (IRONOUT-HF) and NEVER ESAs (RED-HF Class III).',
    clinicalManagementImplications: 'Also investigate for occult gastrointestinal blood loss when new iron deficiency is detected, and re-evaluate iron indices 3-6 months after IV repletion.',
    examinationPearl: 'HF iron deficiency = Ferritin <100 ng/mL OR (Ferritin 100-299 + TSAT <20%), EVEN WITHOUT ANAEMIA. Give IV iron (ferric carboxymaltose / derisomaltose, Class I Level A). Oral iron fails (IRONOUT-HF); ESAs cause stroke (RED-HF, Class III).',
    commonExaminationTrap: 'Withholding IV iron because haemoglobin is normal, or prescribing oral ferrous sulfate despite hepcidin blockade.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'I', levelOfEvidence: 'A' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'IIa', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1911',
    batchId: 'phase-7a-batch-39',
    title: 'Implantable pulmonary artery pressure monitoring in recurrently hospitalised heart failure',
    category: 'Heart failure',
    subcategory: 'Remote haemodynamic telemonitoring',
    learningObjective: 'Identify patient selection and clinical mechanism of implantable pulmonary artery pressure sensor-guided management (CHAMPION / GUIDE-HF / MONITOR-HF).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '68-year-old man',
    medicalHistory: 'Ischaemic HFrEF (LVEF 30%) on maximally tolerated quadruple GDMT and CRT-D, yet hospitalised twice in the past 8 months for acute decompensated heart failure despite daily weight monitoring.',
    clinicalExamination: 'NYHA class III, currently euvolaemic after recent discharge, BP 108/66 mmHg, HR 66 bpm.',
    clinicalVignette: 'A 68-year-old man with NYHA class III HFrEF (LVEF 30%) on optimal quadruple GDMT and CRT-D has suffered two acute heart failure hospitalisations in 8 months despite strict daily weight checks. Which remote monitoring strategy directly detects subclinical haemodynamic congestion 2-3 weeks BEFORE weight gain or dyspnoea and has reduced heart failure hospitalisations across CHAMPION, pre-COVID GUIDE-HF, and MONITOR-HF?',
    investigations: [
      { label: 'Recent clinical course', value: '2 HF hospitalisations in 8 months despite daily scale monitoring and full GDMT + CRT-D', abnormal: true },
      { label: 'Current status', value: 'NYHA class III, LVEF 30%, eGFR 49 mL/min', abnormal: true }
    ],
    options: [
      'Implantable wireless pulmonary artery pressure sensor (e.g. CardioMEMS) guiding proactive diuretic and vasodilator titration based on PA diastolic pressure trends',
      'Weekly outpatient chest radiography to detect Kerley B lines',
      'Routine right heart catheterisation repeated every 4 weeks in the catheterisation laboratory',
      'Daily self-measured finger pulse oximetry as the primary congestion metric',
      'Implantable arterial line in the radial artery for continuous systemic BP telemonitoring'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Intracardiac and pulmonary artery diastolic filling pressures begin rising 2 to 3 weeks BEFORE overt weight gain, peripheral oedema, or dyspnoea emerge. Wireless implantable pulmonary artery pressure sensors (CardioMEMS) enable daily home PA pressure transmission so clinicians can proactively adjust diuretics and vasodilators to keep PA diastolic pressure within target range. Across CHAMPION (37% HFH reduction), pre-COVID GUIDE-HF, and the European MONITOR-HF RCT (44% HFH reduction + significant KCCQ QoL improvement on top of modern quadruple GDMT), PA-pressure-guided management significantly reduced heart failure hospitalisations (ACC/AHA 2022 HF & ESC guidelines Class IIb for selected NYHA III patients with prior HF hospitalisation).',
    incorrectOptionExplanations: {
      '1': 'Radiographic pulmonary congestion is a late finding with poor sensitivity and unnecessary cumulative radiation exposure.',
      '2': 'Serial monthly invasive right heart catheterisations are impractical, risky, and resource-prohibitive.',
      '3': 'Arterial oxygen desaturation occurs very late during fulminant alveolar oedema and fails to detect early haemodynamic congestion.',
      '4': 'Indwelling outpatient radial arterial catheters carry catastrophic thrombosis, haemorrhage, and infection hazards.'
    },
    pathophysiology: 'Decompensation follows a predictable cascade: rising LV end-diastolic and pulmonary artery diastolic pressure occurs weeks ahead of autonomic changes, intrathoracic impedance drops, body weight increase, and finally clinical dyspnoea.',
    clinicalReasoning: 'Recurrently hospitalised NYHA III HF patient on optimal GDMT -> daily scales fail because weight lags pressure by 2-3 weeks -> wireless implantable PA pressure sensor (CHAMPION / GUIDE-HF / MONITOR-HF) detects subclinical pressure surges early.',
    clinicalManagementImplications: 'Pair sensor implantation with a dedicated heart failure nursing/clinician review protocol so upward PA diastolic trends trigger timely diuretic/vasodilator adjustments.',
    examinationPearl: 'Haemodynamic congestion precedes clinical weight gain/dyspnoea by 2-3 weeks. Implantable PA pressure sensors (CardioMEMS: CHAMPION, GUIDE-HF, MONITOR-HF) reduce HF hospitalisations in selected NYHA III patients with prior HF admission.',
    commonExaminationTrap: 'Assuming daily body weight monitoring detects early congestion with the same sensitivity as direct pulmonary artery pressure telemetry.',
    guidelineIds: [
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'IIb', levelOfEvidence: 'B' },
      { id: 'esc-2023-hf-update', recommendationClass: 'IIb', levelOfEvidence: 'B' }
    ],
    trialIds: ['study-champion-2011', 'study-guide-hf-2021', 'study-monitor-hf-2023'],
    relatedModuleLinks: ['haemodynamics', 'trials', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1912',
    batchId: 'phase-7a-batch-39',
    title: 'Cardiac myosin inhibitor mavacamten and mandatory LVEF safety surveillance in obstructive HCM',
    category: 'Cardiomyopathies',
    subcategory: 'Hypertrophic cardiomyopathy',
    learningObjective: 'Position mavacamten as second-line targeted therapy in symptomatic obstructive HCM and apply mandatory echocardiographic LVEF <50% interruption rules.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '52-year-old woman',
    medicalHistory: 'Sarcomeric obstructive hypertrophic cardiomyopathy (MYH7 variant) with NYHA class III exertional dyspnoea and presyncope despite maximally tolerated metoprolol succinate 200 mg daily.',
    clinicalExamination: 'Pulse 56 bpm regular, BP 122/76 mmHg, harsh grade 3/6 systolic ejection murmur at left sternal edge increasing markedly during Valsalva manoeuvre.',
    clinicalVignette: 'A 52-year-old woman with obstructive hypertrophic cardiomyopathy remains in NYHA class III despite maximally tolerated metoprolol succinate 200 mg daily. Echocardiography shows asymmetric septal hypertrophy (22 mm), systolic anterior motion (SAM) of the mitral valve, Valsalva LVOT gradient 84 mmHg, and hyperdynamic LVEF 70%. She wishes to trial targeted medical therapy before considering surgical myectomy. Which medication and mandatory safety rule apply?',
    investigations: [
      { label: 'Transthoracic echocardiogram', value: 'Septum 22 mm, SAM with mild MR, Valsalva LVOT gradient 84 mmHg, LVEF 70%', abnormal: true },
      { label: 'Current therapy', value: 'Metoprolol succinate 200 mg OD (HR 56 bpm); persistent NYHA III', abnormal: true }
    ],
    options: [
      'Amlodipine 10 mg daily plus high-dose furosemide to unload the left ventricle',
      'Mavacamten (cardiac myosin ATPase inhibitor) added to beta-blocker with mandatory serial echocardiographic monitoring and temporary drug interruption if LVEF falls below 50%',
      'Digoxin 250 mcg daily to improve systolic emptying across the LVOT',
      'Disopyramide combined with amiodarone and sotalol simultaneously to maximise negative inotropy',
      'Oral isosorbide mononitrate to dilate the subaortic outflow tract'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Mavacamten is a first-in-class selective allosteric inhibitor of cardiac beta-myosin ATPase that directly reduces excess actin-myosin cross-bridge formation — the root hypercontractile defect of sarcomeric HCM. In EXPLORER-HCM and VALOR-HCM, mavacamten dramatically abolished LVOT obstruction, improved peak VO2 and NYHA class, and eliminated surgical septal reduction eligibility in >80% of severely symptomatic patients. Both ESC 2023 Cardiomyopathies (Class IIa) and AHA/ACC 2024 HCM (Class I) guidelines recommend cardiac myosin inhibitors (or disopyramide, or septal reduction therapy) when symptoms persist despite first-line beta-blocker or non-DHP CCB. Because excessive myosin inhibition can cause reversible systolic dysfunction (~5-10%), mandatory serial echocardiography (REMS programme) is required with temporary interruption whenever LVEF drops <50% (and strict avoidance of CYP2C19/CYP3A4 inhibitors and pregnancy).',
    incorrectOptionExplanations: {
      '0': 'Arterial vasodilators (dihydropyridine CCBs like amlodipine) and aggressive diuresis reduce afterload/preload and WORSEN dynamic LVOT obstruction.',
      '2': 'Positive inotropes (digoxin, dobutamine) increase hypercontractility and catastrophically aggravate dynamic LVOT obstruction (Class III).',
      '3': 'Combining multiple QT-prolonging antiarrhythmics (disopyramide + amiodarone + sotalol) risks lethal torsades de pointes.',
      '4': 'Nitrates reduce LV preload, shrinking cavity size and severely worsening SAM and LVOT gradient.'
    },
    pathophysiology: 'Pathogenic MYH7/MYBPC3 mutations shift myosin heads out of the energy-conserving super-relaxed (SRX) state into excessive hypercontractile actin-myosin cross-bridges; mavacamten restores the SRX state, attenuating hypercontractility and abolishing Venturi/drag-mediated SAM.',
    clinicalReasoning: 'Symptomatic obstructive HCM (Valsalva gradient >=50 mmHg, NYHA II-III) refractory to beta-blocker -> add mavacamten (or disopyramide, or SRT) -> MUST monitor serial echo LVEF and hold immediately if LVEF <50% (and check CYP2C19/3A4 interactions & contraception).',
    clinicalManagementImplications: 'Perform baseline CYP2C19 genotyping where required by local label (EU) or REMS protocol, obtain serial LVEF/Valsalva gradient echoes at weeks 4, 8, 12 and every 12 weeks, and counsel effective contraception (teratogenic).',
    examinationPearl: 'Obstructive HCM refractory to BB/verapamil -> Mavacamten (myosin inhibitor, EXPLORER-HCM / VALOR-HCM) or disopyramide or septal myectomy/ASA. Mavacamten rule: mandatory serial echo; HOLD immediately if LVEF <50%!',
    commonExaminationTrap: 'Starting amlodipine, nitrates, or digoxin in obstructive HCM (all worsen dynamic LVOT gradient) or forgetting the LVEF <50% stop rule for mavacamten.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'IIa', levelOfEvidence: 'A' },
      { id: 'aha-acc-2024-hcm', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['echo', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1913',
    batchId: 'phase-7a-batch-39',
    title: 'Mandatory monoclonal protein exclusion in the non-biopsy diagnosis of ATTR cardiac amyloidosis',
    category: 'Cardiomyopathies',
    subcategory: 'Cardiac amyloidosis diagnostic pathway',
    learningObjective: 'Apply the exact non-biopsy ATTR-CM diagnostic algorithm requiring BOTH Grade 2-3 Tc-99m bone scintigraphy AND negative serum/urine immunofixation plus serum free light chains to exclude AL amyloidosis.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '74-year-old man',
    medicalHistory: 'Bilateral carpal tunnel release 6 years ago, lumbar spinal stenosis, and newly diagnosed HFpEF with mild peripheral neuropathy.',
    clinicalExamination: 'BP 108/68 mmHg, JVP elevated 5 cm, bilateral ankle oedema.',
    clinicalVignette: 'A 74-year-old man with prior bilateral carpal tunnel syndrome and HFpEF has concentric LV wall thickness of 16 mm, relative apical sparing ("cherry-on-top") on global longitudinal strain, and paradoxically low limb-lead QRS voltages on ECG. A Tc-99m DPD bone scintigraphy scan demonstrates Perugini Grade 3 intense myocardial uptake (greater than bone) confirmed as myocardial on SPECT. Before diagnosing ATTR cardiac amyloidosis non-invasively and initiating tafamidis, which laboratory workup is ABSOLUTELY MANDATORY?',
    investigations: [
      { label: 'Echocardiogram & ECG', value: 'IVS 16 mm, apical sparing GLS pattern, low limb-lead QRS voltage', abnormal: true },
      { label: 'Tc-99m DPD SPECT scintigraphy', value: 'Perugini Grade 3 diffuse myocardial uptake', abnormal: true }
    ],
    options: [
      'No further testing is needed because Perugini Grade 3 uptake on DPD scintigraphy has 100% specificity for ATTR amyloidosis alone',
      'Serum protein electrophoresis (SPEP) alone without immunofixation or free light chains',
      'Serum free light-chain (FLC) assay PLUS serum AND urine protein electrophoresis with immunofixation (SPIE and UPIE) to exclude AL amyloidosis — followed by TTR genetic testing if monoclonal protein is absent',
      'Routine abdominal fat-pad biopsy alone to exclude wild-type ATTR',
      'Immediate initiation of tafamidis followed by checking light chains only if renal failure develops'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Perugini Grade 2-3 myocardial uptake on Tc-99m PYP/DPD/HMDP scintigraphy (with SPECT confirming myocardial rather than blood-pool uptake) achieves ~100% specificity for ATTR cardiac amyloidosis ONLY AFTER a monoclonal protein (AL amyloidosis) has been rigorously excluded! Up to 20% of patients with light-chain (AL) cardiac amyloidosis — a haematological emergency requiring urgent plasma-cell clone chemotherapy — exhibit Grade 2-3 false-positive uptake on bone scintigraphy. Standard SPEP misses ~25% of AL cases; therefore ALL THREE tests are mandatory (Class I): serum free light chains (kappa/lambda ratio), serum immunofixation electrophoresis (SPIE), AND urine immunofixation electrophoresis (UPIE). If all three are negative, non-biopsy ATTR-CM is confirmed and TTR gene sequencing distinguishes wild-type (ATTRwt) from hereditary (ATTRv). If ANY monoclonal abnormality is present, tissue biopsy with mass spectrometry typing is mandatory.',
    incorrectOptionExplanations: {
      '0': 'Grade 2-3 bone tracer uptake occurs in ~20% of AL amyloidosis patients; omitting light-chain testing causes fatal misdiagnosis of AL amyloid as ATTR.',
      '1': 'SPEP alone has poor sensitivity (~70%) for small amyloidogenic monoclonal clones and misses light-chain-only AL amyloidosis; serum/urine immunofixation AND serum FLC ratio are all mandatory.',
      '3': 'Abdominal fat-pad aspiration has very low sensitivity (~15-30%) in wild-type ATTR amyloidosis and cannot substitute for excluding AL amyloidosis.',
      '4': 'Starting tafamidis in undiagnosed AL amyloidosis leaves a rapidly lethal haematological malignancy untreated (median survival <6 months without clone-directed therapy).'
    },
    pathophysiology: 'Both transthyretin (ATTR) and immunoglobulin light-chain (AL) amyloid fibrils infiltrate the myocardial interstitium causing restrictive thickening and apical-sparing strain; calcium-microcalcification affinity drives bone tracer uptake intensely in ATTR and occasionally in AL.',
    clinicalReasoning: 'Red flags (carpal tunnel + lumbar stenosis + thick walls + low voltage + apical sparing) -> ALWAYS pair Tc-99m DPD/PYP SPECT with the AL triad (serum FLC + SPIE + UPIE). All 3 negative + Grade 2-3 SPECT = non-biopsy ATTR -> TTR gene sequencing -> tafamidis/acoramidis/vutrisiran. Any monoclonal abnormality -> haematology + tissue biopsy typing.',
    clinicalManagementImplications: 'Avoid standard digoxin and non-DHP calcium-channel blockers (which bind amyloid fibrils and cause toxicity/heart block) and consider anticoagulation if AF develops regardless of CHA2DS2-VASc score due to extreme atrial electromechanical standstill.',
    examinationPearl: 'Non-biopsy ATTR-CM requires BOTH (1) Perugini Grade 2-3 Tc-99m DPD/PYP SPECT uptake AND (2) NEGATIVE AL triad (Serum FLC + Serum Immunofixation + Urine Immunofixation). ~20% of AL amyloid has a positive bone scan! Then ALWAYS sequence TTR gene.',
    commonExaminationTrap: 'Diagnosing ATTR-CM from a Grade 3 PYP/DPD scan alone without checking serum FLC + serum/urine immunofixation, or ordering SPEP alone.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'asnc-scmr-2019-amyloidosis-imaging', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['echo', 'cmr', 'qbank', 'guidelines']
  })
];
