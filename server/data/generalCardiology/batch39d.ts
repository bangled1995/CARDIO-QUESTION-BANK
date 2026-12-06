import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const BATCH_39D_QUESTIONS: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1939',
    batchId: 'phase-7a-batch-39',
    title: 'Indication and method for closure of secundum atrial septal defect in an adult',
    category: 'Adult congenital heart disease',
    subcategory: 'Atrial septal defect',
    learningObjective: 'Identify haemodynamic criteria (RV volume overload and PVR <3-5 WU) for Class I transcatheter closure of secundum ASD versus surgical-only sinus venosus/primum ASDs.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '34-year-old woman',
    medicalHistory: 'Mild progressive exertional dyspnoea and fatigue over 1 year. Normal resting oxygen saturation (98%).',
    clinicalExamination: 'Wide fixed splitting of S2, grade 2/6 systolic ejection murmur at left upper sternal border, mild RV parasternal lift.',
    clinicalVignette: 'A 34-year-old woman with wide fixed splitting of S2 undergoes transoesophageal echocardiography and cardiac MRI showing an 18 mm ostium secundum atrial septal defect with adequate surrounding septal rims (>6 mm circumferentially), significant left-to-right shunt (Qp:Qs 2.2:1), and right ventricular volume overload (RV dilatation). Right heart catheterisation confirms normal pulmonary vascular resistance (1.4 Wood units) and mPAP 19 mmHg. What is the most appropriate management?',
    investigations: [
      { label: 'Transoesophageal echocardiogram', value: '18 mm secundum ASD with adequate rims (>6 mm), left-to-right flow', abnormal: true },
      { label: 'CMR & RHC haemodynamics', value: 'RV dilatation (volume overload), Qp:Qs 2.2:1, PVR 1.4 WU, mPAP 19 mmHg', abnormal: true }
    ],
    options: [
      'Watchful waiting until right heart failure or pulmonary arterial hypertension develops',
      'Open median sternotomy surgical patch closure as mandatory first-line for all secundum ASDs',
      'Lifelong oral anticoagulation alone without closing the septal defect',
      'Transcatheter percutaneous ASD device closure (Class I treatment of choice for secundum ASD with RV volume overload, PVR <3 WU, and suitable rims)',
      'Initiate bosentan and sildenafil because all adult ASDs are inoperable'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'In adults with an atrial septal defect causing right ventricular volume overload (typically Qp:Qs >1.5:1) and low pulmonary vascular resistance (<3 Wood units, with no pulmonary arterial hypertension or left ventricular restrictive disease), ESC 2020 ACHD and AHA/ACC 2018 ACHD guidelines assign a Class I recommendation for ASD closure regardless of symptom status to prevent progressive RV failure, atrial arrhythmias, and late pulmonary vascular disease. For OSTIUM SECUNDUM ASDs with adequate rims and size <=38 mm, percutaneous transcatheter device closure is the Class I treatment of choice (avoiding sternotomy and cardiopulmonary bypass). By contrast, ostium primum, sinus venosus (frequently associated with partial anomalous pulmonary venous drainage), and coronary sinus ASDs require surgical repair.',
    incorrectOptionExplanations: {
      '0': 'Waiting until irreversible pulmonary hypertension or severe RV failure develops forfeits the window for safe curative closure.',
      '1': 'Open surgery is reserved for non-secundum ASDs (primum, sinus venosus, coronary sinus) or secundum ASDs with deficient rims/excessive diameter >38 mm.',
      '2': 'Anticoagulation does not stop chronic RV volume overload and progressive right-heart remodelling.',
      '4': 'Her PVR is completely normal at 1.4 WU (closure is contraindicated ONLY if PVR >=5 WU despite PAH therapy / Eisenmenger physiology).'
    },
    pathophysiology: 'Higher left atrial pressure and greater right ventricular compliance drive continuous left-to-right atrial shunting, chronically volume-overloading the RA, RV, and pulmonary vascular bed and causing fixed wide splitting of S2.',
    clinicalReasoning: 'Secundum ASD + RV volume overload (Qp:Qs 2.2) + PVR <3 WU (1.4 WU) + adequate rims -> Class I percutaneous device closure (remember: primum/sinus venosus = surgery; PVR >=5 WU with right-to-left shunt = Class III contraindication to closure).',
    clinicalManagementImplications: 'Prescribe antiplatelet therapy (typically aspirin for 6 months) post-device closure for endothelialisation and arrange follow-up echocardiography to confirm device seating and RV reverse remodelling.',
    examinationPearl: 'Secundum ASD + RV volume overload + PVR <3 WU + adequate rims -> Transcatheter device closure (Class I). Primum & sinus venosus ASDs (check for PAPVR!) -> Surgical closure. Eisenmenger / PVR >=5 WU -> Class III DO NOT close.',
    commonExaminationTrap: 'Recommending open surgery for an uncomplicated secundum ASD with good rims, or confusing secundum ASD with sinus venosus ASD (which cannot be device-closed).',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['echo', 'cmr', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1940',
    batchId: 'phase-7a-batch-39',
    title: 'Indication and preferred intervention for native aortic coarctation in an adult',
    category: 'Adult congenital heart disease',
    subcategory: 'Coarctation of the aorta',
    learningObjective: 'Identify Class I intervention thresholds for adult aortic coarctation and select endovascular covered stenting plus lifelong specialist surveillance.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '29-year-old man',
    medicalHistory: 'Newly diagnosed severe hypertension (BP 174/96 mmHg) and leg fatigue when running. Known bicuspid aortic valve.',
    clinicalExamination: 'Right brachial BP 174/96 mmHg, left brachial BP 170/94 mmHg, lower-limb popliteal systolic BP 128 mmHg (gradient 46 mmHg). Marked radio-femoral pulse delay and continuous interscapular murmur.',
    clinicalVignette: 'A 29-year-old man with resistant hypertension and a bicuspid aortic valve has a 46 mmHg resting systolic blood pressure gradient between his right arm (174/96 mmHg) and leg (128/78 mmHg) with marked radio-femoral delay. Cardiac MRI confirms a discrete native juxtaductal coarctation of the descending thoracic aorta with 75% luminal narrowing (minimum diameter 6 mm) and prominent intercostal collateral arteries. Invasive peak-to-peak systolic gradient is 38 mmHg. What is the preferred Class I definitive intervention under ESC 2020 ACHD guidelines?',
    investigations: [
      { label: 'Arm-to-leg systolic BP gradient', value: '46 mmHg (threshold >=20 mmHg); invasive peak-to-peak gradient 38 mmHg', abnormal: true },
      { label: 'Thoracic MRA / CMR', value: 'Discrete juxtaductal coarctation with 75% narrowing and large intercostal collaterals', abnormal: true }
    ],
    options: [
      'Antihypertensive medical therapy alone without relieving the anatomical obstruction',
      'Balloon angioplasty alone without stent implantation because bare balloons eliminate dissection and aneurysm risk',
      'Immediate surgical aortic valve replacement alone',
      'Prophylactic bilateral renal artery denervation',
      'Transcatheter endovascular stenting (preferably covered stent) as first-line treatment in anatomically suitable adults, followed by lifelong ACHD surveillance for persistent hypertension, recoarctation, aortic aneurysm, and bicuspid aortopathy'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'ESC 2020 ACHD guidelines issue a Class I Level C recommendation for intervention in hypertensive patients with aortic coarctation when there is a non-invasive upper-to-lower extremity systolic pressure difference >=20 mmHg (or invasive peak-to-peak gradient >=20 mmHg, or >=50% aortic narrowing relative to the diaphragmatic aorta on CMR/CT even with lower gradients if extensive collaterals decompress the gradient). In anatomically suitable adults, transcatheter endovascular stent implantation (typically a covered stent to protect against aortic wall rupture/pseudoaneurysm) is the Class I treatment of choice over open thoracotomy. Crucially, coarctation represents a systemic arteriopathy — patients require LIFELONG ACHD follow-up for persistent hypertension (present in >30-50% even after successful repair), recoarctation, stent-site aneurysm, bicuspid valve progression, and intracranial berry aneurysms.',
    incorrectOptionExplanations: {
      '0': 'Medical therapy alone leaves severe proximal hypertension, LV hypertrophy, and premature aortic rupture/stroke risk untreated (and excessive BP lowering risks lower-body/renal hypoperfusion).',
      '1': 'Balloon angioplasty alone in adults carries higher rates of elastic recoil, aortic dissection, and late aneurysm formation compared with covered stenting.',
      '2': 'His bicuspid aortic valve is non-stenotic here; the primary haemodynamic emergency is the 75% aortic coarctation.',
      '3': 'Renal denervation does not relieve a mechanical aortic arch/isthmic obstruction.'
    },
    pathophysiology: 'Juxtaductal aortic narrowing creates upper-body systolic hypertension, baroreceptor resetting, and renal hypoperfusion activating the renin-angiotensin system, while promoting collateral enlargement (causing classic rib notching on CXR) and premature atherosclerotic/aneurysmal disease.',
    clinicalReasoning: 'Adult hypertension + arm-leg gradient >=20 mmHg (46 mmHg) + discrete 75% coarctation -> Class I endovascular covered stenting -> LIFELONG follow-up (persistent HTN, BAV/aortopathy, aneurysm/recoarctation, cerebral aneurysms).',
    clinicalManagementImplications: 'Monitor closely post-stenting for paradoxical rebound hypertension (managed with beta-blockers/ACEi) and perform periodic CMR/CT imaging of the repair site and ascending aorta.',
    examinationPearl: 'Adult coarctation of the aorta Class I intervention: HTN + >=20 mmHg gradient (or >=50% narrowing with HTN). First-line in suitable adults = transcatheter covered stenting. Always check for BAV (~50-80%), persistent HTN, and cerebral berry aneurysms.',
    commonExaminationTrap: 'Assuming successful stenting cures hypertension permanently and discharging the patient from lifelong ACHD surveillance.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'I', levelOfEvidence: 'C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['cmr', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1941',
    batchId: 'phase-7a-batch-39',
    title: 'Diagnosis and urgent immunosuppression of fulminant giant cell myocarditis',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Fulminant and giant cell myocarditis',
    learningObjective: 'Recognise the fulminant heart failure, refractory ventricular arrhythmia, and AV block triad of giant cell myocarditis, mandating urgent endomyocardial biopsy and immediate multi-agent T-cell immunosuppression.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '46-year-old woman',
    medicalHistory: 'History of ulcerative colitis and Hashimoto thyroiditis. Previously normal heart; developed rapidly progressive dyspnoea and recurrent syncope over 10 days.',
    clinicalExamination: 'BP 86/54 mmHg on noradrenaline and dobutamine, frequent runs of sustained monomorphic and polymorphic VT, intermittent complete heart block.',
    clinicalVignette: 'A 46-year-old woman with ulcerative colitis presents with fulminant cardiogenic shock (LVEF dropped to 18%), electrical storm with incessant ventricular tachycardia, and new complete heart block over 10 days. Urgent coronary angiography confirms completely normal coronary arteries. Urgent right ventricular endomyocardial biopsy demonstrates diffuse myocardial necrosis with widespread T-lymphocytic infiltration and prominent multinucleated giant cells without well-formed granulomas. What is the single most critical disease-specific therapy alongside temporary mechanical circulatory support and urgent transplant listing?',
    investigations: [
      { label: 'Coronary angiography & TTE', value: 'Normal coronaries; newly severely reduced LVEF 18% with thickened oedematous walls', abnormal: true },
      { label: 'Endomyocardial biopsy', value: 'Extensive cardiomyocyte necrosis, T-cell infiltrate, and multinucleated giant cells (giant cell myocarditis)', abnormal: true },
      { label: 'Telemetry', value: 'Incessant sustained VT and complete AV block requiring temporary pacing', abnormal: true }
    ],
    options: [
      'Immediate multi-agent T-cell-directed immunosuppression (high-dose IV methylprednisolone PLUS calcineurin inhibitor [cyclosporine or tacrolimus] PLUS mycophenolate or azathioprine, often with anti-thymocyte globulin induction) alongside early MCS/transplant evaluation',
      'High-dose ibuprofen and colchicine alone because corticosteroids are contraindicated in all myocarditis',
      'Standard oral heart failure quadruple GDMT alone without immunosuppression',
      'Intravenous acyclovir and ganciclovir monotherapy',
      'Immediate implantation of a standalone permanent dual-chamber pacemaker and outpatient discharge'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Giant cell myocarditis (GCM) is a rare, rapidly lethal autoimmune T-cell-mediated myocarditis strongly associated with other autoimmune diseases (~20%, e.g. IBD, thyroiditis, thymoma) and classically presenting as fulminant heart failure/cardiogenic shock refractory to standard therapy, incessant ventricular arrhythmias, and high-grade AV block. Untreated, median transplant-free survival is <3-6 months (mortality ~90%). Urgent endomyocardial biopsy (ESC 2025 Myocarditis/Pericarditis Class I in fulminant/complicated myocarditis with shock, AV block, or refractory VA) is mandatory to distinguish GCM (and eosinophilic myocarditis / cardiac sarcoidosis) from viral myocarditis. Once GCM is confirmed, immediate aggressive COMBINATION T-cell immunosuppression (pulse IV methylprednisolone + cyclosporine/tacrolimus + azathioprine/mycophenolate +/- ATG/muromonab) increases 1-year transplant-free survival from ~10% to ~65-75%, while early temporary MCS and urgent heart transplantation listing are initiated in parallel.',
    incorrectOptionExplanations: {
      '1': 'NSAIDs are contraindicated in myocarditis (exacerbate myocardial injury and heart failure), and while steroids are avoided in uncomplicated viral myocarditis, aggressive combination immunosuppression is life-saving in biopsy-proven GCM.',
      '2': 'Standard GDMT alone fails to halt T-cell-mediated necrotising myocardial destruction in GCM.',
      '3': 'GCM is autoimmune T-cell-mediated, not herpesvirus infection, and does not respond to antivirals.',
      '4': 'Discharging a patient in fulminant cardiogenic shock and VT storm from GCM is immediately fatal.'
    },
    pathophysiology: 'CD4+ and CD8+ autoreactive T lymphocytes and macrophage-derived multinucleated giant cells cause rapid widespread cardiomyocyte necrosis, conduction system destruction, and intractable arrhythmogenesis.',
    clinicalReasoning: 'Fulminant HF/shock + incessant VT + AV block + clean coronaries (especially with autoimmune disease) -> Class I urgent endomyocardial biopsy -> multinucleated giant cells without granulomas = GCM -> IMMEDIATE combination T-cell immunosuppression (steroids + cyclosporine/tacrolimus + MMF/AZA) + MCS/transplant evaluation.',
    clinicalManagementImplications: 'Monitor closely for recurrence even in a transplanted allograft (~20-25% recurrence rate in donor hearts, which still responds well to intensified immunosuppression).',
    examinationPearl: 'Fulminant HF + incessant VT + high-grade AV block + clean coronaries -> Urgent Endomyocardial Biopsy (Class I) to diagnose Giant Cell Myocarditis (or necrotising eosinophilic / sarcoid). GCM treatment = IMMEDIATE multi-agent T-cell immunosuppression (pulse steroids + cyclosporine/tacrolimus + MMF/AZA) + early MCS/transplant.',
    commonExaminationTrap: 'Withholding endomyocardial biopsy or immunosuppression by treating fulminant GCM like benign viral myocarditis.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'ishlt-2023-mcs-guidelines', recommendationClass: 'I', levelOfEvidence: 'C' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1942',
    batchId: 'phase-7a-batch-39',
    title: 'Emergency surgical priority in acute Stanford Type A aortic dissection mimicking inferior STEMI',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Acute aortic syndromes',
    learningObjective: 'Recognise acute Type A aortic dissection extending into the right coronary ostium, strictly withhold antithrombotics/fibrinolysis, and expedite immediate open surgical repair.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '62-year-old man',
    medicalHistory: 'Hypertension. Sudden maximal-onset tearing chest pain radiating to the back with transient syncope 40 minutes ago.',
    clinicalExamination: 'BP 168/82 mmHg right arm, 134/74 mmHg left arm, HR 96 bpm, new grade 3/6 early diastolic decrescendo murmur along sternal border.',
    clinicalVignette: 'A 62-year-old man presents with abrupt maximal-onset tearing chest pain radiating to his back, a 34 mmHg inter-arm systolic blood pressure differential, and a new early diastolic aortic regurgitation murmur. His ECG shows 2 mm ST-segment elevation in leads II, III, and aVF. Because aortic dissection was suspected clinically, an immediate bedside TOE/CT aortogram was performed before administering antiplatelets or heparin, confirming an acute Stanford Type A aortic dissection originating at the sinotubular junction with flap extension compressing the right coronary ostium and moderate haemopericardium. What is the single most appropriate immediate action?',
    investigations: [
      { label: 'CT aortogram', value: 'Acute Stanford Type A ascending aortic dissection involving RCA ostium + moderate haemopericardium', abnormal: true },
      { label: '12-lead ECG', value: '2 mm ST-segment elevation in II, III, aVF (secondary to RCA ostial flap compression)', abnormal: true }
    ],
    options: [
      'Administer loading aspirin 300 mg, ticagrelor 180 mg, and IV unfractionated heparin and perform primary PCI of the right coronary artery first',
      'Immediate emergency open cardiothoracic surgical repair of the ascending aorta (with strict avoidance of anticoagulation, antiplatelets, fibrinolysis, and unnecessary pericardiocentesis) alongside IV beta-blocker anti-impulse control',
      'Administer intravenous tenecteplase fibrinolysis immediately for inferior STEMI',
      'Perform immediate high-volume pericardiocentesis in the emergency department to drain the haemopericardium completely',
      'Manage conservatively with oral antihypertensives for 48 hours to let the intimal flap stabilise before surgery'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Acute Stanford Type A aortic dissection carries a mortality rate of ~1-2% per hour in the first 48 hours (50% mortality by 48 hours if unoperated) from free aortic rupture, cardiac tamponade, coronary malperfusion (most commonly the right coronary artery, mimicking inferior STEMI in ~3-7% of Type A dissections!), or severe acute AR. Emergency open surgical repair (replacing the ascending aorta and restoring coronary perfusion/aortic valve competence) is the Class I life-saving priority (ESC 2024 PAAD). Anticoagulation, DAPT, and fibrinolysis are catastrophically lethal (precipitating fatal aortic rupture/tamponade). Moreover, routine pericardiocentesis in Type A dissection haemopericardium is AVOIDED unless the patient is in extremis/peri-arrest (and then only tiny 10-30 mL aliquots to restore minimal perfusion en route to theatre), because raising arterial BP abruptly causes fatal recurrent rupture into the pericardial space.',
    incorrectOptionExplanations: {
      '0': 'Giving DAPT and heparin and wiring a dissected RCA false lumen delays life-saving open surgery and precipitates fatal intraoperative haemorrhage and pericardial rupture.',
      '2': 'Thrombolysis in Type A aortic dissection carries >70% mortality from catastrophic aortic rupture and haemorrhagic tamponade.',
      '3': 'Aggressive pericardiocentesis suddenly raises systolic arterial pressure and disrupts the contained pericardial clot, triggering fatal free aortic rupture.',
      '4': 'Conservative medical management is for uncomplicated Type B dissection, NEVER Type A dissection (where hourly mortality is 1-2%).'
    },
    pathophysiology: 'Retrograde propagation of an ascending aortic intimal tear frequently shears or compresses the right coronary ostium (producing inferior STEMI ECG changes), detaches the aortic valve commissures (acute AR), and leaks intrapericardially into the pericardial sac (haemopericardium).',
    clinicalReasoning: 'Tearing maximal-onset pain + inter-arm BP gap + new AR murmur + inferior ST elevation -> suspect Type A dissection BEFORE giving heparin/DAPT -> confirm via CT/TOE -> immediate cardiothoracic theatre + IV esmolol/labetalol; NO DAPT/heparin/lysis; avoid routine pericardiocentesis.',
    clinicalManagementImplications: 'Alert cardiothoracic surgery immediately, control HR <=60 bpm and SBP 100-120 mmHg with IV esmolol/labetalol, crossmatch blood products, and transfer directly to the operating room.',
    examinationPearl: 'Type A aortic dissection can mimic inferior STEMI (RCA ostial flap compression)! NEVER give thrombolysis/DAPT/heparin; go straight to emergency open surgical repair; avoid routine pericardiocentesis for haemopericardium (causes abrupt BP surge & free rupture).',
    commonExaminationTrap: 'Giving fibrinolysis or DAPT/heparin for inferior ST elevation without recognising the tearing pain, inter-arm BP differential, and new diastolic murmur of Type A dissection.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['ct', 'ecg', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1943',
    batchId: 'phase-7a-batch-39',
    title: 'Elective aortic root surgery threshold and pharmacotherapy in Marfan syndrome with risk factors',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Heritable thoracic aortic diseases (Marfan syndrome)',
    learningObjective: 'Apply lower prophylactic aortic root surgical thresholds (>=45 mm with risk factors vs >=50 mm without) and beta-blocker/ARB pharmacotherapy in Marfan syndrome.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '28-year-old woman',
    medicalHistory: 'Genetically confirmed Marfan syndrome (pathogenic FBN1 mutation). Her older brother suffered acute Type A aortic dissection at age 32. She wishes to plan a pregnancy next year.',
    clinicalExamination: 'Tall marfanoid habitus, pectus excavatum, BP 114/68 mmHg, HR 64 bpm on losartan 100 mg daily.',
    clinicalVignette: 'A 28-year-old woman with genetically confirmed Marfan syndrome (FBN1 mutation) and a family history of acute aortic dissection in her brother attends clinic wishing to conceive next year. Serial ECG-gated MRA shows her aortic root diameter at the sinuses of Valsalva has increased from 42 mm to 46 mm over the past 12 months (+4 mm/year). Her aortic valve is tricuspid with mild regurgitation. What is the most appropriate management under ESC 2024 PAAD guidelines?',
    investigations: [
      { label: 'ECG-gated aortic MRA', value: 'Sinus of Valsalva diameter 46 mm (increased +4 mm in 12 months)', abnormal: true },
      { label: 'High-risk features', value: 'Pathogenic FBN1 Marfan syndrome, brother with Type A dissection, growth >=3 mm/yr, planned pregnancy', abnormal: true }
    ],
    options: [
      'Continue losartan alone and wait until the aortic root reaches 55 mm before surgery',
      'Proceed with pregnancy immediately while continuing losartan 100 mg daily throughout gestation',
      'Recommend elective valve-sparing aortic root replacement now (Class IIa/I threshold >=45 mm in Marfan syndrome with risk factors such as family history of dissection, rapid growth >=3 mm/yr, or planned pregnancy) AND add beta-blocker therapy (stopping ARB before any conception)',
      'Perform percutaneous endovascular stent-grafting of the aortic root',
      'Start fluoroquinolone prophylaxis to strengthen fibrillin-1 cross-linking'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'In Marfan syndrome (FBN1), the standard Class I threshold for elective aortic root replacement (preferring valve-sparing David/Yacoub root replacement to avoid mechanical valve anticoagulation in young women) is >=50 mm, BUT ESC 2024 PAAD guidelines lower the surgical threshold to >=45 mm (Class IIa) whenever HIGH-RISK features are present — including family history of aortic dissection, rapid root growth >=3 mm/year, severe AR/MR, or desire for pregnancy (indeed, pregnancy in Marfan syndrome with aortic root >45 mm is mWHO Class IV contraindicated prior to prophylactic root repair!). Medical therapy combines a beta-blocker and/or ARB (losartan/irbesartan, AIMS / Cochrane meta-analysis showing additive slowing of root expansion), though ARBs are teratogenic and MUST be stopped before conception (continuing beta-blocker through pregnancy). Furthermore, fluoroquinolones are AVOIDED in aortic aneurysm/Marfan patients due to matrix metalloproteinase-mediated collagen degradation and dissection risk.',
    incorrectOptionExplanations: {
      '0': '55 mm is the sporadic tricuspid ascending aneurysm threshold — waiting to 55 mm in a Marfan patient growing 4 mm/yr with family dissection history carries extreme risk of fatal Type A dissection.',
      '1': 'Pregnancy with Marfan syndrome and aortic root >45 mm is mWHO Class IV (extreme dissection risk), AND losartan (ARB) is strictly teratogenic/fetotoxic and must be discontinued before conception.',
      '3': 'Endovascular stent-grafting is contraindicated in heritable connective tissue disorders (Marfan/Loeys-Dietz/vEDS) due to extreme arterial fragility and retrograde Type A dissection.',
      '4': 'Fluoroquinolones INCREASE the risk of aortic aneurysm rupture and dissection and should be strictly avoided in Marfan syndrome unless no alternative antibiotic exists.'
    },
    pathophysiology: 'FBN1 mutations disrupt extracellular fibrillin-1 microfibrils, leading to dysregulated TGF-beta signalling, cystic medial degeneration, smooth muscle apoptosis, and progressive aortic root dilatation at the sinuses of Valsalva.',
    clinicalReasoning: 'Marfan syndrome root thresholds: >=50 mm standard Class I; >=45 mm with risk factors (family dissection, growth >=3 mm/yr, severe AR, planned pregnancy) -> elective valve-sparing root replacement + beta-blocker (+ ARB outside pregnancy; NEVER fluoroquinolones; NEVER elective EVAR/TEVAR).',
    clinicalManagementImplications: 'Perform elective valve-sparing aortic root replacement before any planned pregnancy, switch off losartan to beta-blocker monotherapy prior to conception, and counsel that distal descending dissection risk persists even after root replacement.',
    examinationPearl: 'Marfan syndrome root thresholds: >=50 mm standard; >=45 mm with risk factors (family Hx dissection, growth >=3 mm/yr, planned pregnancy). Rx: Beta-blocker +/- ARB (stop ARB before pregnancy!). AVOID fluoroquinolones & elective stent-grafts in Marfan!',
    commonExaminationTrap: 'Using the 55 mm sporadic aneurysm cut-off in Marfan syndrome or continuing losartan during pregnancy.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'IIa', levelOfEvidence: 'C' }
    ],
    relatedModuleLinks: ['cmr', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1944',
    batchId: 'phase-7a-batch-39',
    title: 'Anticoagulation strategy for a mechanical mitral valve during pregnancy',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Prosthetic heart valves in pregnancy',
    learningObjective: 'Balance maternal mechanical valve thrombosis risk against fetal warfarin embryopathy across trimesters and mandate peak anti-Xa monitoring whenever LMWH is used.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '29-year-old woman',
    medicalHistory: 'Mechanical bileaflet mitral valve replacement implanted 4 years ago for rheumatic mitral disease. Requires warfarin 8 mg daily (high dose >5 mg/day) to maintain target INR 3.0. Just tested positive for pregnancy at 5 weeks gestation.',
    clinicalExamination: 'BP 112/68 mmHg, HR 76 bpm, crisp metallic S1, asymptomatic.',
    clinicalVignette: 'A 29-year-old woman with a mechanical mitral valve requiring warfarin 8 mg daily (>5 mg/day) for target INR 3.0 presents at 5 weeks gestation desiring to continue the pregnancy. She asks about the safest first-trimester (weeks 6-12) anticoagulation regimen to reduce fetal warfarin embryopathy while protecting her mechanical mitral valve. What is the guideline-recommended strategy during weeks 6-12 and weeks 13-36?',
    investigations: [
      { label: 'Mechanical prosthesis & VKA dose', value: 'Mechanical bileaflet MVR; high warfarin requirement 8 mg/day (>5 mg/day)', abnormal: true },
      { label: 'Gestational age', value: '5 weeks gestation (entering critical organogenesis window weeks 6-12)', abnormal: false }
    ],
    options: [
      'Switch to apixaban 5 mg twice daily throughout pregnancy to avoid both embryopathy and injections',
      'Switch to weight-based fixed-dose LMWH without monitoring anti-Xa levels throughout all three trimesters',
      'Stop all anticoagulation during the first trimester and prescribe aspirin 75 mg daily alone',
      'During weeks 6-12, switch from high-dose warfarin (>5 mg/day) to twice-daily therapeutic LMWH with strict weekly peak (4-hour post-dose) anti-Xa monitoring (target 1.0-1.2 U/mL for mitral valve, plus pre-dose trough >=0.6 U/mL) — or continuous IV UFH — then resume warfarin from week 13 to week 36, switching to IV UFH/LMWH prior to planned delivery',
      'Continue high-dose warfarin 8 mg daily straight through vaginal delivery at 40 weeks without switching to heparin'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Pregnancy in a woman with a mechanical heart valve is mWHO Class III high-risk (maternal mortality ~1.4%, valve thrombosis ~5-10% with suboptimal heparin). Warfarin provides the LOWEST maternal valve thrombosis risk, but crosses the placenta causing dose-dependent fetal embryopathy during weeks 6-12 (~6-10% when warfarin >5 mg/day vs <2-3% when <=5 mg/day). Therefore, when daily warfarin dose EXCEEDS 5 mg/day (as here, 8 mg/day), ESC and ACC/AHA VHD guidelines recommend switching during weeks 6-12 to twice-daily therapeutic LMWH WITH MANDATORY STRICT PEAK (4-hour post-dose) ANTI-XA MONITORING (target 1.0-1.2 U/mL for mitral/high-risk valves, 0.8-1.2 U/mL for AVR, plus trough >=0.6 U/mL) or dose-adjusted IV UFH (never unmonitored fixed-dose LMWH, which causes fatal valve thrombosis!). From week 13 to week 36, warfarin is resumed (lowest maternal risk), then switched at week 36 to hospitalised IV UFH/monitored LMWH prior to planned delivery so the fetus is not anticoagulated during birth (avoiding fatal fetal intracranial haemorrhage).',
    incorrectOptionExplanations: {
      '0': 'ALL DOACs are strictly contraindicated (Class III harm) in BOTH mechanical valves AND pregnancy.',
      '1': 'Unmonitored weight-based LMWH in pregnancy results in subtherapeutic levels due to rising maternal GFR/volume of distribution and carries catastrophic mechanical valve thrombosis mortality (Class III without anti-Xa monitoring).',
      '2': 'Aspirin alone carries >30-50% risk of fatal mechanical mitral valve thrombosis.',
      '4': 'Vaginal delivery while the mother (and therefore fetus) is on warfarin carries massive risk of fatal fetal intracranial haemorrhage — if labour starts on warfarin, emergency caesarean section is required.'
    },
    pathophysiology: 'Pregnancy induces a hypercoagulable state (rising Factors VII, VIII, X, fibrinogen; falling protein S) and increased renal clearance, sharply accelerating mechanical valve thrombosis unless anticoagulation is meticulously monitored.',
    clinicalReasoning: 'Mechanical valve + pregnancy (check warfarin dose!): Warfarin <=5 mg/day -> may continue warfarin weeks 6-12 (Class IIa) OR monitored LMWH. Warfarin >5 mg/day -> switch to STRICT anti-Xa-monitored BD LMWH weeks 6-12 -> warfarin weeks 13-36 -> IV UFH/LMWH at week 36 before delivery. NEVER unmonitored LMWH, NEVER DOACs, NEVER vaginal delivery on warfarin.',
    clinicalManagementImplications: 'Manage jointly in a specialist Pregnancy Heart Team clinic with weekly peak/trough anti-Xa checks during LMWH phases, frequent INR checks during VKA phases, and an urgent echocardiography pathway for any new dyspnoea or muffled prosthetic click.',
    examinationPearl: 'Mechanical valve in pregnancy: Warfarin >5 mg/day -> Weeks 6-12 switch to BD LMWH with MANDATORY peak anti-Xa monitoring (1.0-1.2 U/mL for MVR; NEVER unmonitored LMWH!) -> Weeks 13-36 Warfarin -> Week 36 IV UFH/LMWH -> planned delivery. NEVER vaginal birth on warfarin (fetal ICH)!',
    commonExaminationTrap: 'Prescribing fixed-dose unmonitored LMWH in pregnancy (leading to lethal mechanical valve thrombosis) or permitting vaginal delivery on warfarin.',
    guidelineIds: [
      { id: 'acc-aha-2020-vhd', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'I', levelOfEvidence: 'C' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1945',
    batchId: 'phase-7a-batch-39',
    title: 'Management of asymptomatic mild-to-moderate trastuzumab-related cardiac dysfunction (CTRCD)',
    category: 'Cardio-oncology',
    subcategory: 'HER2-targeted therapy cardiotoxicity',
    learningObjective: 'Distinguish asymptomatic moderate HER2-targeted CTRCD (LVEF 40-49% -> start ACEi/ARB + beta-blocker and CONTINUE trastuzumab under close monitoring) from severe/symptomatic CTRCD (LVEF <40% -> interrupt trastuzumab).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '51-year-old woman',
    medicalHistory: 'HER2-positive early-stage breast cancer receiving adjuvant trastuzumab (cycle 6 of 17) following non-anthracycline chemotherapy. Completely asymptomatic (NYHA class I).',
    clinicalExamination: 'BP 124/76 mmHg, HR 72 bpm, euvolaemic, clear chest.',
    clinicalVignette: 'A 51-year-old completely asymptomatic woman receiving curative-intent adjuvant trastuzumab for HER2-positive breast cancer undergoes routine 3-monthly surveillance echocardiography. Her LVEF has declined from 61% at baseline to 46% (a 15-percentage-point drop into the 40-49% range) and her global longitudinal strain has worsened from -20% to -15.5%. High-sensitivity troponin and NT-proBNP are mildly elevated. What is the ESC 2022 Cardio-Oncology guideline-recommended management?',
    investigations: [
      { label: 'Serial TTE (LVEF & GLS)', value: 'LVEF declined from 61% to 46% (moderate asymptomatic CTRCD 40-49%); GLS -20% -> -15.5%', abnormal: true },
      { label: 'Clinical status', value: 'Completely asymptomatic (NYHA class I), BP 124/76 mmHg', abnormal: false }
    ],
    options: [
      'Permanently discontinue curative-intent trastuzumab immediately and never rechallenge',
      'Observe without starting heart failure medications because she is asymptomatic',
      'Switch immediately to high-dose doxorubicin anthracycline chemotherapy',
      'Start high-dose intravenous methylprednisolone 1,000 mg daily for 5 days',
      'Initiate cardioprotective heart failure therapy (ACE inhibitor/ARB plus beta-blocker) AND continue trastuzumab with multidisciplinary cardio-oncology close surveillance (repeat echo/biomarkers in 4 weeks), interrupting trastuzumab only if LVEF falls <40% or symptomatic HF develops'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'A major practice-changing recommendation of the ESC 2022 Cardio-Oncology guidelines (grounded in the SAFE-HEaRt and SCHOLAR trials) is the concept of "permissive cardiotoxicity" for asymptomatic moderate HER2-targeted CTRCD (asymptomatic LVEF decline >=10% to 40-49%): rather than prematurely halting life-saving curative HER2 therapy (which worsens breast cancer relapse and mortality), clinicians should IMMEDIATELY initiate cardioprotective ACE inhibitor/ARB + beta-blocker therapy (Class I) AND CONTINUE trastuzumab under close multidisciplinary cardio-oncology surveillance (Class IIa), repeating echocardiography and biomarkers in ~4 weeks. By contrast, if symptomatic HF develops OR asymptomatic LVEF falls to <40% (severe CTRCD), trastuzumab MUST be temporarily interrupted (Class I) while full HFrEF GDMT is started, followed by MDT re-evaluation for potential rechallenge once LVEF recovers.',
    incorrectOptionExplanations: {
      '0': 'Permanently abandoning curative HER2-targeted therapy for asymptomatic LVEF 46% markedly increases breast cancer recurrence and death; SAFE-HEaRt demonstrated >90% safe completion on ACEi/ARB + beta-blocker.',
      '1': 'Initiating ACEi/ARB + beta-blocker promptly (Class I) reverses early trastuzumab-mediated myocardial dysfunction and prevents progression to LVEF <40%.',
      '2': 'Anthracyclines (doxorubicin) cause irreversible dose-dependent type I myocyte necrosis and dramatically amplify HER2 cardiotoxicity — never administer anthracyclines concurrently with trastuzumab.',
      '3': 'Pulse IV methylprednisolone is for autoimmune immune checkpoint inhibitor myocarditis, NOT HER2-receptor (ErbB2) signalling blockade.'
    },
    pathophysiology: 'Trastuzumab blocks cardiomyocyte ErbB2/neuregulin-1 survival signalling, causing largely reversible contractile dysfunction (unlike anthracycline topoisomerase-IIbeta oxidative myocyte death) that responds rapidly to neurohormonal blockade with ACEi/ARB and beta-blockers.',
    clinicalReasoning: 'Asymptomatic HER2/trastuzumab CTRCD with LVEF 40-49% (moderate CTRCD) -> start ACEi/ARB + BB (Class I) + CONTINUE trastuzumab under close cardio-oncology follow-up (Class IIa, SAFE-HEaRt). Interrupt trastuzumab ONLY if LVEF <40% or symptomatic HF.',
    clinicalManagementImplications: 'Start ramipril/candesartan and carvedilol/bisoprolol, repeat TTE + biomarkers in 4 weeks, and maintain close coordination between cardiology and medical oncology.',
    examinationPearl: 'ESC 2022 Cardio-Oncology HER2/Trastuzumab CTRCD: Asymptomatic LVEF 40-49% -> Start ACEi/ARB + Beta-blocker (Class I) & CONTINUE trastuzumab with close monitoring (Class IIa, SAFE-HEaRt). LVEF <40% or symptomatic HF -> INTERRUPT trastuzumab (Class I) + full GDMT.',
    commonExaminationTrap: 'Permanently stopping curative trastuzumab at LVEF 46% in an asymptomatic patient instead of instituting permissive cardioprotection (ACEi/ARB + BB).',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'IIa', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['echo', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1946',
    batchId: 'phase-7a-batch-39',
    title: 'Urgent surgical indication for locally uncontrolled perivalvular abscess in aortic valve endocarditis',
    category: 'Infective endocarditis',
    subcategory: 'Surgical indications and paravalvular complications',
    learningObjective: 'Recognise new PR prolongation/AV block in aortic valve endocarditis as the classic sentinel of aortic root abscess and trigger urgent surgical debridement and valve replacement.',
    difficulty: 'Advanced',
    questionType: 'Complication recognition',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '64-year-old man',
    medicalHistory: 'Prosthetic bioprosthetic aortic valve infective endocarditis caused by methicillin-resistant Staphylococcus aureus (MRSA), receiving IV vancomycin for 6 days.',
    clinicalExamination: 'Persistent fever 38.6 C, BP 114/64 mmHg, HR 52 bpm regular, mild basal crackles.',
    clinicalVignette: 'A 64-year-old man receiving intravenous vancomycin for MRSA prosthetic aortic valve endocarditis remains febrile on day 6. Daily 12-lead ECGs show progressive PR prolongation from 165 ms on admission to 260 ms yesterday and new Mobitz type II second-degree AV block today. Urgent transoesophageal echocardiography confirms a 14 mm perivalvular aortic root abscess extending into the aorto-mitral curtain. What is the most appropriate immediate management?',
    investigations: [
      { label: 'Serial 12-lead ECGs', value: 'Progressive PR prolongation (165 -> 260 ms) progressing to Mobitz II AV block', abnormal: true },
      { label: 'Transoesophageal echocardiogram', value: '14 mm perivalvular aortic root abscess involving the aorto-mitral curtain', abnormal: true },
      { label: 'Blood cultures', value: 'MRSA remaining positive on day 6 of therapeutic vancomycin', abnormal: true }
    ],
    options: [
      'Urgent cardiac surgical debridement of the aortic root abscess and valve replacement/reconstruction (within 3-5 days, Class I Level B) alongside targeted IV antimicrobials',
      'Complete 6 full weeks of intravenous vancomycin plus gentamicin before considering surgery',
      'Implant a permanent transvenous dual-chamber pacemaker today and continue medical therapy alone',
      'Switch immediately to oral POET step-down antibiotics to shorten hospital stay',
      'Add oral prednisolone 40 mg daily to reduce AV nodal inflammation'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'New or progressive conduction abnormality (PR prolongation, new bundle branch block, or high-grade AV block) in a patient with aortic valve infective endocarditis is the classic clinical red flag for perivalvular extension and aortic root abscess invading the adjacent membranous septum and AV node/His bundle. Locally uncontrolled infection — specifically perivalvular abscess, pseudoaneurysm, intracardiac fistula, enlarging vegetation, or persistent bacteraemia despite appropriate antibiotics — is a Class I Level B indication for URGENT cardiac surgery (within 3-5 days, ESC 2023 Infective Endocarditis guidelines) to eradicate necrotic infected tissue before fatal complete heart block, aortic root rupture, or refractory sepsis ensues.',
    incorrectOptionExplanations: {
      '1': 'Antibiotics cannot penetrate or sterilise an established perivalvular aortic root abscess; waiting 6 weeks leads to fatal root rupture, fistula, or cardiogenic shock.',
      '2': 'Implanting a permanent transvenous pacemaker directly through active MRSA bacteraemia seeds the pacing leads and fails to remove the necrotic root abscess.',
      '3': 'POET oral step-down explicitly EXCLUDES patients with perivalvular abscess, uncontrolled infection, or surgical indications.',
      '4': 'Corticosteroids worsen uncontrolled invasive MRSA sepsis and tissue destruction.'
    },
    pathophysiology: 'The non-coronary and right coronary aortic cusps lie directly adjacent to the central fibrous body and penetrating bundle of His; perivalvular infection eroding from the aortic annulus immediately compresses or destroys the AV conduction axis.',
    clinicalReasoning: 'Aortic valve IE (especially prosthetic / S. aureus) + daily ECG showing new PR lengthening/AV block -> suspect aortic root abscess immediately -> urgent TOE -> abscess confirmed -> Class I URGENT surgery (3-5 days) under Endocarditis Team care.',
    clinicalManagementImplications: 'Perform DAILY 12-lead ECGs in every patient with aortic valve endocarditis to catch early PR prolongation, refer immediately to the Endocarditis Heart Team, and use epicardial pacing post-root surgery if AV block persists.',
    examinationPearl: 'Three Class I surgical pillars in left-sided IE (ESC 2023): (1) Heart failure (acute severe AR/MR), (2) Uncontrolled infection (ABSCESS/fistula/pseudoaneurysm -> sentinel sign = new PR prolongation or AV block in aortic IE! / persistent bacteraemia / fungal), (3) Embolism prevention (vegetation >10 mm with embolism or severe valve dysfunction).',
    commonExaminationTrap: 'Waiting to complete a full 6-week antibiotic course when an aortic root abscess is already present, or implanting a permanent transvenous pacemaker during active MRSA bacteraemia.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['ecg', 'echo', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1947',
    batchId: 'phase-7a-batch-39',
    title: 'Timing of coronary angiography in comatose OHCA survivors without ST-segment elevation (COACT / TOMAHAWK)',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Post-resuscitation care after out-of-hospital cardiac arrest',
    learningObjective: 'Distinguish immediate angiography in OHCA WITH ST elevation from deferred/selective angiography in haemodynamically stable OHCA survivors WITHOUT ST elevation per COACT, TOMAHAWK, and ESC 2023 ACS Class III.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '64-year-old man',
    medicalHistory: 'Witnessed out-of-hospital ventricular fibrillation arrest; ROSC achieved after 14 minutes of CPR and two shocks. Comatose (GCS 4), intubated and ventilated.',
    clinicalExamination: 'Haemodynamically stable off vasopressors (BP 122/74 mmHg, HR 82 bpm, no recurrent VT/VF).',
    clinicalVignette: 'A 64-year-old man is brought to the emergency department after a witnessed out-of-hospital VF cardiac arrest with ROSC after 14 minutes. He remains comatose and intubated, but is haemodynamically stable without vasopressors or electrical instability. His post-ROSC 12-lead ECG shows sinus rhythm with non-specific mild lateral T-wave flattening and NO ST-segment elevation or STEMI equivalent. Based on the COACT and TOMAHAWK randomised trials and ESC 2023 ACS guidelines, what is the recommended coronary angiography strategy?',
    investigations: [
      { label: 'Post-ROSC 12-lead ECG', value: 'Sinus rhythm 82 bpm, mild T-wave flattening, NO ST-segment elevation or new LBBB', abnormal: false },
      { label: 'Haemodynamic stability', value: 'BP 122/74 mmHg off vasopressors, no cardiogenic shock or recurrent electrical storm', abnormal: false }
    ],
    options: [
      'Mandatory immediate emergent coronary angiography within 2 hours because routine immediate cath improves survival in all OHCA survivors regardless of ECG',
      'Avoid routine immediate emergent coronary angiography (ESC 2023 ACS Class III); prioritise ICU stabilisation, active fever prevention (<=37.5 C), non-cardiac cause exclusion (e.g. CT head/PE), and delayed/selective coronary angiography after neurological/cardiac reassessment',
      'Administer immediate intravenous thrombolysis before transferring to the ICU',
      'Induce deep therapeutic hypothermia to 30 C for 72 hours immediately',
      'Never perform coronary angiography at any time even if the patient wakes up neurologically intact with elevated troponin'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Two landmark multicentre randomised trials — COACT (shockable OHCA without ST elevation, NEJM 2019) and TOMAHAWK (both shockable and non-shockable OHCA without ST elevation, NEJM 2021) — conclusively proved that routine IMMEDIATE emergent coronary angiography does NOT improve 30-day, 90-day, or 1-year survival or neurological outcomes compared with a delayed/selective invasive strategy in haemodynamically stable OHCA survivors WITHOUT ST-segment elevation (in TOMAHAWK, immediate angiography actually showed a trend toward higher death/severe neurological deficit, because most non-STEMI arrests lack an acute thrombotic occlusion and urgent transfer delays ICU stabilisation and diagnostic CT head/chest workup). Consequently, ESC 2023 ACS guidelines assign routine immediate angiography in haemodynamically stable OHCA WITHOUT ST elevation a Class III (NOT recommended) rating — reserving immediate angiography for OHCA WITH ST-segment elevation (Class I) OR haemodynamic/electrical instability. In addition, per TTM2, post-arrest ICU temperature management centres on continuous core monitoring with active FEVER PREVENTION (<=37.5 C) rather than deep cooling.',
    incorrectOptionExplanations: {
      '0': 'COACT and TOMAHAWK disproved routine immediate angiography in non-ST-elevation stable OHCA, leading to an ESC 2023 Class III recommendation against routine immediate cath.',
      '2': 'Empirical systemic thrombolysis is NOT indicated in non-STEMI post-ROSC care unless massive pulmonary embolism is strongly suspected/confirmed.',
      '3': 'The TTM2 trial showed hypothermia (33 C) offered no survival or neurological benefit over active normothermia/fever prevention (<=37.5 C) while increasing arrhythmias; 30 C is harmful.',
      '4': 'Delayed/selective coronary angiography IS appropriate once the patient stabilises, especially if neurological recovery is favourable or recurrent ischaemia/shock develops.'
    },
    pathophysiology: 'Whereas >70-80% of OHCA patients WITH post-ROSC ST elevation harbour an acutely occluded culprit artery, only ~15-20% of non-ST-elevation OHCA patients have an acute thrombotic occlusion; hypoxic-ischaemic brain injury (not myocardial salvage) dominates mortality in this group.',
    clinicalReasoning: 'Post-ROSC OHCA -> Check ECG & stability: (1) ST elevation OR cardiogenic shock/electrical storm -> Immediate emergent coronary angiography (Class I). (2) NO ST elevation AND haemodynamically stable -> NO routine immediate cath (COACT/TOMAHAWK, ESC Class III) -> ICU care + active fever prevention (<=37.5 C, TTM2) + exclude PE/ICH + delayed selective cath.',
    clinicalManagementImplications: 'Transfer directly to ICU for post-resuscitation bundle (normoxia, normocapnia, MAP >=65 mmHg, active fever prevention <=37.5 C, CT brain/PE if indicated, and multimodal neuroprognostication >=72 hours before delayed angiography).',
    examinationPearl: 'OHCA post-ROSC without ST elevation & haemodynamically stable: Routine immediate angiography is Class III NOT recommended (COACT & TOMAHAWK). Pair with TTM2 active fever prevention (<=37.5 C) rather than mandatory 33 C hypothermia.',
    commonExaminationTrap: 'Activating immediate cath-lab transfer for a stable comatose OHCA patient whose post-ROSC ECG has zero ST elevation.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'III', levelOfEvidence: 'A' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'III', levelOfEvidence: 'A' }
    ],
    relatedModuleLinks: ['ecg', 'angiography', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1948',
    batchId: 'phase-7a-batch-39',
    title: 'Precipitants, ECG toxicity hallmarks, and Fab antidote therapy in acute digoxin toxicity',
    category: 'Cardiovascular pharmacology',
    subcategory: 'Cardiac glycoside toxicity',
    learningObjective: 'Identify hypokalaemia and P-gp inhibitors as major precipitants of digoxin toxicity, distinguish therapeutic ST scooping from toxic arrhythmias, and administer digoxin-specific Fab fragments for severe toxicity.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '78-year-old woman',
    medicalHistory: 'Permanent atrial fibrillation and HFrEF taking digoxin 250 mcg daily and furosemide 40 mg daily. Recently prescribed clarithromycin for pneumonia and developed diarrhoea and anorexia.',
    clinicalExamination: 'Confused, reporting yellow-green halos around lights, nausea. BP 88/52 mmHg, pulse 132 bpm regular alternating beat morphology.',
    clinicalVignette: 'A 78-year-old woman taking digoxin 250 mcg daily presents with nausea, xanthopsia (yellow-green visual halos), and hypotension (BP 88/52 mmHg) 5 days after starting clarithromycin. Serum creatinine has risen to 215 umol/L, serum potassium is 5.8 mmol/L, and serum digoxin concentration is 4.4 ng/mL (therapeutic 0.5-0.9 ng/mL). Her telemetry shows sustained bidirectional ventricular tachycardia. What is the single most effective life-saving antidote?',
    investigations: [
      { label: 'Serum digoxin & Potassium', value: 'Digoxin 4.4 ng/mL (toxic); serum K+ 5.8 mmol/L (hyperkalaemia = poor prognosis in acute digoxin toxicity)', abnormal: true },
      { label: 'Telemetry ECG', value: 'Bidirectional ventricular tachycardia (pathognomonic of severe digoxin toxicity)', abnormal: true },
      { label: 'Precipitants', value: 'AKI (Cr 215 umol/L) + clarithromycin (potent P-gp inhibitor)', abnormal: true }
    ],
    options: [
      'Emergency haemodialysis to rapidly clear digoxin from the bloodstream',
      'Intravenous calcium gluconate 10% 30 mL bolus immediately to stabilise the myocardium',
      'Intravenous digoxin-specific antibody (Fab) fragments (DigiFab) immediately',
      'Immediate synchronised 200 J DC cardioversion as first-line over antidote therapy',
      'Intravenous amiodarone 300 mg loading infusion'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Severe life-threatening digoxin toxicity — manifested by malignant arrhythmias (bidirectional VT, ventricular fibrillation, atrial tachycardia with 2:1 AV block, or symptomatic high-grade AV block), haemodynamic instability, or acute hyperkalaemia >5.0-5.5 mmol/L (which directly reflects massive Na+/K+-ATPase pump poisoning and predicts high mortality) — is an immediate indication for intravenous digoxin-specific Fab antibody fragments (DigiFab). Fab fragments bind free intravascular digoxin within minutes, drawing tissue-bound digoxin off cardiac Na+/K+-ATPase pumps and restoring normal rhythm and potassium homeostasis. Precipitants here include AKI (digoxin is renally cleared) and clarithromycin (a potent P-glycoprotein efflux inhibitor that doubles digoxin bioavailability and kills gut Eubacterium lentum).',
    incorrectOptionExplanations: {
      '0': 'Digoxin has a huge volume of distribution (~500 L) tightly bound to skeletal/cardiac muscle tissue, making haemodialysis completely ineffective for removing digoxin.',
      '1': 'Intravenous calcium is traditionally avoided/cautioned in severe digoxin toxicity ("stone heart" cytosolic calcium overload risk), and digoxin-specific Fab fragments rapidly reverse the hyperkalaemia itself by reactivating Na+/K+-ATPase.',
      '3': 'DC cardioversion in severe digoxin toxicity frequently precipitates refractory ventricular fibrillation or asystole and is avoided unless peri-arrest while Fab fragments are being given.',
      '4': 'Amiodarone further inhibits P-gp renal/biliary digoxin clearance, elevates digoxin levels, and fails to reverse Na+/K+-ATPase poisoning.'
    },
    pathophysiology: 'Digoxin inhibits sarcolemmal Na+/K+-ATPase, raising intracellular Na+ and driving Ca2+ accumulation via Na+/Ca2+ exchange; toxic intracellular Ca2+ overload triggers delayed afterdepolarisations (bidirectional VT, AT with block) while impaired K+ cellular uptake causes acute hyperkalaemia.',
    clinicalReasoning: 'AKI + P-gp inhibitor (clarithromycin/amiodarone/verapamil) + xanthopsia + K+ 5.8 + bidirectional VT = lethal digoxin toxicity -> IMMEDIATE IV digoxin-specific Fab fragments (DigiFab). Note: "Salvador Dali" downsloping ST scooping reflects digoxin EFFECT (not toxicity!).',
    clinicalManagementImplications: 'Monitor serum potassium closely AFTER Fab administration because rapid reactivation of Na+/K+-ATPase shifts K+ back intracellularly and can cause rebound hypokalaemia; note standard serum digoxin immunoassays remain falsely elevated for days after Fab because they measure bound Fab-digoxin complexes.',
    examinationPearl: 'Digoxin-specific Fab fragments indications: life-threatening arrhythmia (bidirectional VT, AT with block, high-grade AV block), shock, or acute K+ >5.0-5.5 mmol/L. Haemodialysis DOES NOT clear digoxin (huge Vd). Remember: ST scooping = digoxin effect, NOT toxicity!',
    commonExaminationTrap: 'Ordering urgent haemodialysis for digoxin overdose or mistaking benign "reverse tick" ST scooping for digoxin toxicity.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'I', levelOfEvidence: 'C' },
      { id: 'esc-2022-va-scd', recommendationClass: 'I', levelOfEvidence: 'C' }
    ],
    relatedModuleLinks: ['ecg', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1949',
    batchId: 'phase-7a-batch-39',
    title: 'Invasive haemodynamic signature of acute cardiac tamponade',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Pericardial tamponade physiology',
    learningObjective: 'Identify the exact cardiac tamponade catheterisation profile (elevated equalised diastolic pressures, prominent x descent with absent y descent, and pulsus paradoxus >10 mmHg) and prioritise urgent echo-guided pericardiocentesis.',
    difficulty: 'Advanced',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '58-year-old woman',
    medicalHistory: 'Metastatic lung adenocarcinoma presenting with progressive dyspnoea and light-headedness.',
    clinicalExamination: 'BP 88/62 mmHg (systolic pressure drops by 18 mmHg on normal inspiration), HR 122 bpm, markedly distended JVP, muffled heart sounds, clear lung fields.',
    clinicalVignette: 'A 58-year-old woman with lung adenocarcinoma presents with hypotension (BP 88/62 mmHg), sinus tachycardia (122 bpm), distended neck veins, and an inspiratory systolic arterial pressure drop of 18 mmHg (pulsus paradoxus). Bedside echocardiography reveals a large circumferential pericardial effusion with right atrial systolic collapse, right ventricular early diastolic collapse, and >30% inspiratory reduction in mitral inflow E velocity. Which invasive right atrial pressure waveform finding is pathognomonic of acute cardiac tamponade?',
    investigations: [
      { label: 'Arterial pressure trace', value: 'BP 88/62 mmHg with 18 mmHg inspiratory fall in systolic pressure (pulsus paradoxus)', abnormal: true },
      { label: 'Bedside echocardiogram', value: 'Large pericardial effusion, RA systolic collapse, RV diastolic collapse, >30% mitral E respiratory variation, plethoric IVC', abnormal: true }
    ],
    options: [
      'Equalised low diastolic pressures with prominent deep y descent and absent x descent',
      'Giant fused systolic c-v wave with steep y descent and pulsatile liver',
      'Normal right atrial pressure with isolated elevation of pulmonary arterial wedge pressure to 32 mmHg',
      'Elevated right atrial pressure equalised with RVEDP, PADP, and PAWP (~18-20 mmHg), showing a preserved prominent systolic x descent and an ABSENT or severely blunted diastolic y descent',
      'Inspiratory rise in right atrial pressure (Kussmaul sign) with a steep W-shaped x and y descent'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'In acute cardiac tamponade, pressurised pericardial fluid compresses all four cardiac chambers continuously throughout diastole. This elevates and equalises intracardiac diastolic pressures (RAP = RVEDP = PADP = PAWP = intrapericardial pressure, typically 15-25 mmHg). On the right atrial tracing, ventricular systole ejects blood out of the pericardial sac, transiently lowering intrapericardial volume/pressure and preserving a PROMINENT x descent; however, when the tricuspid valve opens in early diastole, total pericardial volume is fixed at maximum tension so blood CANNOT rush passively from the RA into the RV, ABOLISHING (or severely blunting) the y descent! Urgent echo- or fluoroscopy-guided pericardiocentesis immediately restores transmural filling pressure (noting that even removing the first 50 mL drops intrapericardial pressure steeply due to the steep J-shaped pericardial pressure-volume curve).',
    incorrectOptionExplanations: {
      '0': 'A deep steep y descent with blunted x descent does NOT occur in tamponade; tamponade preserves the x descent and ABOLISHES the y descent.',
      '1': 'Giant fused c-v wave with obliterated x descent and steep y descent is the signature of severe tricuspid regurgitation.',
      '2': 'Tamponade equalises ALL diastolic pressures across both right and left hearts (RAP = RVEDP = PADP = PAWP).',
      '4': 'Kussmaul sign and steep x + steep y ("W" or "M" sign) are classic for CONSTRICTIVE PERICARDITIS — Kussmaul sign is characteristically ABSENT in uncomplicated cardiac tamponade because intrathoracic inspiratory pressure IS transmitted across fluid.'
    },
    pathophysiology: 'Pressurised pericardial fluid collapses the lowest-pressure chambers first (RA in late diastole/systole, then RV in early diastole) and fixes total cardiac volume throughout diastole, preventing passive early diastolic RA-to-RV emptying (loss of y descent) and amplifying ventricular interdependence (pulsus paradoxus).',
    clinicalReasoning: 'Beck triad + pulsus paradoxus >10 mmHg + RA/RV collapse -> RA waveform = elevated equalised diastolic pressures + prominent x descent + ABSENT y descent -> urgent echo-guided pericardiocentesis (avoid aggressive diuretics or positive-pressure intubation prior to drainage whenever feasible).',
    clinicalManagementImplications: 'Perform urgent echo-guided pericardiocentesis leaving a pigtail drain until output falls <25-30 mL/24h, send fluid for cytology/microbiology, and avoid excessive fluid boluses in normotensive patients (which can paradoxically raise intrapericardial pressure further).',
    examinationPearl: 'Cardiac tamponade vs Constriction RA tracing: Tamponade = prominent x + ABSENT y (Kussmaul sign ABSENT, pulsus paradoxus PRESENT). Constriction = steep x + steep y (W/M sign, Kussmaul sign PRESENT).',
    commonExaminationTrap: 'Confusing tamponade (absent y descent) with constrictive pericarditis (steep y descent and Kussmaul sign).',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['haemodynamics', 'echo', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1950',
    batchId: 'phase-7a-batch-39',
    title: 'Invasive exercise right heart catheterisation for diagnosing occult HFpEF',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Exercise haemodynamics and occult HFpEF',
    learningObjective: 'Apply validated invasive supine exercise RHC diagnostic thresholds (peak exercise PAWP >=25 mmHg and PAWP/CO slope >2.0 mmHg/L/min) to diagnose occult HFpEF when resting haemodynamics are normal.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '67-year-old woman',
    medicalHistory: 'Hypertension, obesity (BMI 33 kg/m2), and severe exertional dyspnoea on climbing one flight of stairs. Normal spirometry, normal haemoglobin, normal resting NT-proBNP (95 pg/mL — falsely low in obesity), and indeterminate HFA-PEFF score (3 points).',
    clinicalExamination: 'Euvolaemic at rest, BP 134/78 mmHg, HR 68 bpm, clear lungs.',
    clinicalVignette: 'A 67-year-old obese woman with unexplained exertional dyspnoea, normal spirometry, normal resting NT-proBNP (95 pg/mL), and an intermediate HFA-PEFF score of 3 undergoes supine bicycle exercise right heart catheterisation. At rest, her haemodynamics appear completely normal: mPAP 17 mmHg, end-expiratory PAWP 11 mmHg, and Fick cardiac output 5.0 L/min. At low-level 40-watt supine cycling, she reproduces her exact dyspnoea while her PAWP surges steeply to 31 mmHg, mPAP rises to 46 mmHg, and cardiac output increases modestly to 8.0 L/min (delta PAWP / delta CO slope = 6.7 mmHg/L/min). What is the definitive diagnosis?',
    investigations: [
      { label: 'Resting RHC haemodynamics', value: 'mPAP 17 mmHg, PAWP 11 mmHg (<=15 mmHg), CO 5.0 L/min (normal at rest)', abnormal: false },
      { label: 'Supine exercise RHC (40 W)', value: 'PAWP 31 mmHg (>=25 mmHg), mPAP 46 mmHg, CO 8.0 L/min; PAWP/CO slope 6.7 mmHg/L/min (>2.0)', abnormal: true }
    ],
    options: [
      'Normal physiological exercise response because PAWP normally rises above 30 mmHg during low-level cycling',
      'Idiopathic pre-capillary pulmonary arterial hypertension (Group 1 PAH)',
      'Deconditioning / non-cardiac dyspnoea because her resting PAWP (11 mmHg) and resting NT-proBNP (95 pg/mL) are normal',
      'High-output heart failure from systemic arteriovenous shunting',
      'Early/occult heart failure with preserved ejection fraction (HFpEF), definitively confirmed by supine exercise PAWP >=25 mmHg and an abnormal PAWP/CO slope >2.0 mmHg/L/min'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'As demonstrated in the landmark Borlaug et al. (Circulation 2010) invasive exercise study and codified in the HFA-ESC 2019 HFpEF Consensus and ERS 2017 / ESC-ERS 2022 Exercise Haemodynamics guidelines, up to 30-50% of patients with early/ambulatory HFpEF (especially obese patients, in whom increased epicardial/adipose NPR-C clearance and pericardial restraint frequently keep resting NT-proBNP falsely normal!) have completely normal resting PAWP (<=15 mmHg). Invasive supine bicycle exercise right heart catheterisation is the definitive gold standard for equivocal cases (intermediate HFA-PEFF score 2-4): a peak supine exercise PAWP >=25 mmHg (and/or a delta PAWP / delta CO slope >2.0 mmHg/L/min; here PAWP surged to 31 mmHg with a slope of 6.7 mmHg/L/min) definitively confirms occult HFpEF, whereas healthy controls keep supine exercise PAWP <20-25 mmHg and PAWP/CO slope <2.0 mmHg/L/min.',
    incorrectOptionExplanations: {
      '0': 'In healthy individuals, LV diastolic relaxation accelerates briskly during exercise to accommodate higher venous return, keeping supine PAWP <25 mmHg and PAWP/CO slope <2.0 mmHg/L/min.',
      '1': 'Pre-capillary PAH elevates mPAP/CO slope (>3.0 mmHg/L/min) while PAWP remains low (<20-25 mmHg); here the surge is driven primarily by massive left atrial hypertension (PAWP 31 mmHg).',
      '2': 'Normal resting NT-proBNP occurs in ~20-30% of obese HFpEF patients and normal resting PAWP does NOT rule out occult HFpEF; exercise RHC specifically unmasks the stiff left ventricle.',
      '3': 'Her cardiac output rose modestly from 5.0 to 8.0 L/min (impaired reserve), inconsistent with high-output shunting.'
    },
    pathophysiology: 'In occult HFpEF, impaired active LV relaxation, passive titin/collagen stiffness, and obese pericardial restraint become haemodynamically unmasked only when exercise tachycardia shortens diastole and boosts venous return, skyrocketing left atrial and pulmonary capillary pressures.',
    clinicalReasoning: 'Obese exertional dyspnoea + normal resting NT-proBNP + intermediate HFA-PEFF (2-4) + normal resting PAWP (11 mmHg) -> invasive exercise RHC -> supine exercise PAWP >=25 mmHg (31) AND PAWP/CO slope >2.0 (6.7) = DEFINITIVE HFpEF -> start SGLT2i + weight loss/GLP-1 RA + diuretic/MRA as needed.',
    clinicalManagementImplications: 'Initiate proven HFpEF therapies — SGLT2 inhibitor (Class I), structured weight reduction / GLP-1 or GIP/GLP-1 agonist (STEP-HFpEF / SUMMIT for obesity-related HFpEF), blood pressure control, and finerenone/diuretics as clinically indicated.',
    examinationPearl: 'Invasive exercise RHC gold standard for occult HFpEF (Borlaug 2010 / HFA-PEFF): Supine peak exercise PAWP >=25 mmHg OR PAWP/CO slope >2.0 mmHg/L/min! Remember: resting NT-proBNP is falsely normal in ~20-30% of obese HFpEF.',
    commonExaminationTrap: 'Excluding HFpEF based on a normal resting NT-proBNP (95 pg/mL) in an obese patient or a normal resting PAWP (11 mmHg) without exercise haemodynamic provocation.',
    guidelineIds: [
      { id: 'hfa-esc-2019-hfpef-consensus', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'ers-2017-exercise-haemodynamics', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    trialIds: ['study-borlaug-2010-exercise-hfpef'],
    relatedModuleLinks: ['haemodynamics', 'trials', 'qbank', 'guidelines']
  })
];
