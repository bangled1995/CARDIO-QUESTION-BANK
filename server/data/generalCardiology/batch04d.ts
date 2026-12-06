/**
 * Phase 7A General Cardiology Question Bank — Batch 4D (GC-0189 to GC-0200)
 * Categories: Adult Congenital Heart Disease (1), Pericardial Diseases & Myocarditis (2),
 * Aortic & Peripheral Vascular Diseases (1), Cardiovascular Disease in Pregnancy (2),
 * Cardio-Oncology (1), Infective Endocarditis (1), Cardiac Emergencies & Critical Care (1),
 * Cardiovascular Pharmacology (1), Haemodynamics & Cardiac Catheterisation (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_04D: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0189',
    batchId: 'phase-7a-batch-04',
    title: 'Haemodynamic emergency of sustained atrial arrhythmia in an adult with Fontan circulation',
    category: 'Adult congenital heart disease',
    subcategory: 'Single-ventricle Fontan palliation — arrhythmia, thromboembolism, and failing Fontan',
    learningObjective: 'Recognise sustained intra-atrial re-entrant tachycardia in a Fontan circulation as a high-risk haemodynamic emergency requiring prompt anticoagulation, rhythm restoration, and invasive Fontan pathway evaluation.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '31-year-old man with tricuspid atresia palliated with an atriopulmonary Fontan connection in childhood presenting with acute dyspnoea and dizziness.',
    medicalHistory: 'Atriopulmonary Fontan completed at age 5; baseline SpO2 94% on room air, previously in sinus rhythm on aspirin alone. Presented after 36 hours of rapid palpitations, fatigue, and abdominal fullness.',
    clinicalExamination: 'BP 88/58 mmHg, HR 148 bpm regular, markedly elevated non-pulsatile JVP, tender hepatomegaly, SpO2 88% on room air, cool extremities.',
    clinicalVignette:
      'A 31-year-old man with an atriopulmonary Fontan circulation presents after 36 hours of rapid palpitations with hypotension (BP 88/58 mmHg), SpO2 falling from 94% to 88%, and tender hepatomegaly. His 12-lead ECG reveals sustained intra-atrial re-entrant tachycardia (atypical atrial flutter) with 2:1 conduction at a ventricular rate of 148 bpm. Under the 2020 ESC ACHD and 2018 AHA/ACC ACHD Guidelines, what is the most appropriate immediate management and subsequent workup?',
    investigations: [
      { label: '12-lead ECG', value: 'Sustained intra-atrial re-entrant tachycardia (IART / atrial flutter) with 2:1 conduction at 148 bpm', abnormal: true },
      { label: 'Haemodynamics & oxygenation', value: 'BP 88/58 mmHg, elevated non-pulsatile JVP, SpO2 dropped 94% -> 88%, cool extremities', abnormal: true },
    ],
    options: [
      'Accept permanent rate control with high-dose oral diltiazem and discharge on aspirin monotherapy because atrial flutter is benign in Fontan physiology',
      'Perform immediate elective direct-current cardioversion without anticoagulation or TOE even if he were haemodynamically stable for 5 days',
      'Initiate intravenous flecainide monotherapy to chemically cardiovert an atriopulmonary Fontan with systemic hypotension',
      'Treat sustained atrial arrhythmia in a Fontan circulation as a true medical emergency: initiate therapeutic parenteral anticoagulation immediately, perform urgent synchronised electrical cardioversion (given haemodynamic instability BP 88/58 mmHg; if stable >48 h, TOE is mandatory first to rule out sluggish Fontan pathway thrombus!), maintain long-term therapeutic anticoagulation (Class I for atrial arrhythmia/thrombus in Fontan), pursue rhythm-control strategy (catheter ablation/amiodarone) at a specialist ACHD centre, and perform cardiac catheterisation/imaging to evaluate for underlying Fontan pathway obstruction, elevated PVR, or failing Fontan (including protein-losing enteropathy and Fontan-associated liver disease)',
      'Administer aggressive diuresis to drop central venous pressure below 4 mmHg to relieve passive pulmonary congestion',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In a Fontan circulation, there is NO subpulmonary pumping ventricle — systemic venous blood flows PASSIVELY from the venae cavae through the lungs driven solely by the transpulmonary gradient (elevated CVP ~12–15 mmHg minus low LA pressure) and intact low pulmonary vascular resistance! Consequently, sustained atrial tachycardia (IART / AF — notoriously common in older atriopulmonary Fontans) causes rapid catastrophic haemodynamic collapse via loss of atrial kick, shortened diastolic filling, rising LA pressure, stasis inside the dilated atrium (high risk of silent Fontan pathway thrombus!), and low cardiac output. Under 2020 ESC ACHD Guidelines: (1) Sustained atrial arrhythmia in Fontan is a MEDICAL EMERGENCY requiring prompt therapeutic anticoagulation + urgent synchronised cardioversion if unstable (or TOE-guided cardioversion if stable, because sluggish non-pulsatile flow creates high thrombus risk even early!); (2) Long-term therapeutic anticoagulation is Class I for ANY history of atrial arrhythmia or thromboembolism in Fontan; (3) Rhythm control (specialist ACHD catheter ablation / amiodarone — AVOID Class IC flecainide in structural/Fontan disease!) is strongly preferred over rate control; (4) ALWAYS investigate new arrhythmia with invasive cath/CMR for reversible Fontan pathway obstruction, AV valve regurgitation, venovenous collaterals, and failing-Fontan sequelae (protein-losing enteropathy [high stool alpha-1 antitrypsin, low albumin] & Fontan-associated liver disease [FALD / cirrhosis]).',
    incorrectOptionExplanations: {
      '0': 'Long-term rate control alone is poorly tolerated in Fontan physiology (loss of atrial synchrony and high resting pressure rapidly trigger failing Fontan), and aspirin alone is wholly inadequate for Fontan atrial arrhythmia (Class I anticoagulation!).',
      '1': 'Slow non-pulsatile Fontan flow creates extremely high intracardiac/conduit thrombus risk; stable patients require TOE exclusion of thrombus and anticoagulation prior to cardioversion.',
      '2': 'Class IC agents (flecainide/propafenone) risk 1:1 atrial flutter conduction and proarrhythmia in scarred structurally abnormal Fontan hearts (Class III avoid).',
      '4': 'Fontan pulmonary perfusion DEPENDS on adequate central venous preload (CVP ~10–14 mmHg); aggressive over-diuresis dropping CVP to <4 mmHg collapses pulmonary blood flow and precipitates shock!',
    },
    pathophysiology:
      'Without a subpulmonary ventricle, pulmonary blood flow requires low PVR, adequate systemic venous preload, unobstructed Fontan conduits, and synchronous sinus rhythm; atrial tachycardia elevates LA pressure, collapsing the transpulmonary driving gradient and promoting stagnant atrial thrombosis.',
    clinicalReasoning:
      'Remember 4 golden Fontan rules for boards: (1) Sustained atrial arrhythmia = EMERGENCY -> immediate anticoagulation + prompt cardioversion (TOE if stable) + specialist rhythm control; (2) Class I lifelong OAC if ANY atrial arrhythmia or thrombus; (3) NEVER over-diurese (Fontan is preload-dependent!) and avoid positive-pressure high PEEP (impedes passive pulmonary flow!); (4) Screen failing Fontan for PLE (elevated faecal alpha-1 antitrypsin, hypoalbuminaemia) & FALD (liver fibrosis/HCC)!',
    clinicalManagementImplications:
      'Stabilise with urgent synchronised cardioversion + heparin at/in liaison with an ACHD specialist centre, initiate therapeutic oral anticoagulation, check serum albumin/liver elastography/stool alpha-1 antitrypsin, and plan invasive haemodynamic Fontan evaluation.',
    examinationPearl:
      'Fontan + atrial flutter/IART = HAEMODYNAMIC EMERGENCY! Immediate anticoagulation + prompt cardioversion (TOE if stable) + lifelong OAC (Class I) + rhythm control + cath for pathway obstruction! Never over-diurese (preload-dependent) & screen PLE (faecal alpha-1 antitrypsin) + FALD!',
    commonExaminationTrap:
      'Accepting rate control on aspirin monotherapy in a Fontan patient with atrial flutter, or aggressively diuresing CVP down to 4 mmHg.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'haemodynamics', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0190',
    batchId: 'phase-7a-batch-04',
    title: 'Urgent endomyocardial biopsy and combination immunosuppression in giant cell myocarditis',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Fulminant myocarditis — giant cell myocarditis diagnosis and therapy',
    learningObjective: 'Recognise the fulminant refractory heart failure, ventricular arrhythmia, and conduction-block presentation of giant cell myocarditis, perform urgent Class I endomyocardial biopsy, and start immediate aggressive multi-agent T-cell immunosuppression.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '44-year-old previously healthy woman presenting with rapidly deteriorating cardiogenic shock and recurrent polymorphic ventricular tachycardia.',
    medicalHistory: 'History of ulcerative colitis in remission. Developed rapidly progressive dyspnoea and presyncope 10 days ago, now worsening despite IV inotropes and diuretics. Coronary angiography today showed completely normal epicardial coronary arteries.',
    clinicalExamination: 'BP 86/56 mmHg on dobutamine and norepinephrine, HR 118 bpm with frequent non-sustained VT and intermittent Mobitz II AV block, elevated JVP, bibasal crackles.',
    clinicalVignette:
      'A 44-year-old woman with a history of ulcerative colitis presents with fulminant biventricular heart failure (LVEF dropped to 20% over 10 days), incessant ventricular tachycardia requiring multiple shocks, and new high-grade AV block despite completely normal coronary arteries on angiography. She fails to stabilise on initial vasoactive support over the first 48 hours. Under the 2025 ESC Guidelines for Myocarditis and Pericarditis, what is the mandatory Class I diagnostic procedure, and what is the life-saving medical treatment if giant cell myocarditis (GCM) is confirmed?',
    investigations: [
      { label: 'Coronary angiography & TTE', value: 'Unobstructed coronary arteries; rapid biventricular failure (LVEF 20%) over 10 days', abnormal: true },
      { label: 'Telemetry & clinical course', value: 'Incessant VT + new high-grade AV block + refractory haemodynamic decline (history of ulcerative colitis)', abnormal: true },
    ],
    options: [
      'Defer tissue biopsy and treat exclusively with supportive loop diuretics and beta-blockers for 3 months because all acute myocarditis resolves spontaneously',
      'Perform cardiac CT angiography to rule out anomalous coronary origins rather than endomyocardial biopsy',
      'Treat empirically with oral colchicine and ibuprofen monotherapy as standard care for fulminant myocarditis with incessant VT',
      'Implant a prophylactic subcutaneous ICD immediately and discharge home on amiodarone',
      'Perform URGENT endomyocardial biopsy (Class I in fulminant myocarditis with haemodynamic compromise, incessant ventricular arrhythmias, or high-grade AV block failing initial therapy) to diagnose specific treatable histologies such as giant cell myocarditis (multinucleated giant cells + diffuse T-cell necrosis without well-formed granulomas); if GCM is confirmed, immediately initiate aggressive multi-agent T-cell-directed immunosuppression (high-dose IV methylprednisolone PLUS a calcineurin inhibitor [cyclosporine/tacrolimus] PLUS an antimetabolite [azathioprine/mycophenolate], often with anti-thymocyte globulin) alongside early temporary MCS / transplant centre transfer',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'While uncomplicated mild viral myocarditis is diagnosed non-invasively by CMR and managed supportively, FULMINANT MYOCARDITIS presenting with acute haemodynamic compromise/cardiogenic shock, incessant ventricular arrhythmias, or high-grade AV block failing initial stabilisation is an absolute Class I indication for URGENT ENDOMYOCARDIAL BIOPSY (EMB)! Why? Because EMB has >80% sensitivity in Giant Cell Myocarditis (GCM) and immediately separates conditions demanding urgent targeted immunosuppression — GCM, necrotising eosinophilic myocarditis, and cardiac sarcoidosis — from acute viral myocarditis! GCM classically affects young-to-middle-aged adults (~20% have an associated autoimmune disorder such as IBD/ulcerative colitis, thyroiditis, or thymoma) and carries >80–90% 1-year death/transplant rate if untreated. Immediate aggressive combination T-cell immunosuppression (pulse IV methylprednisolone + cyclosporine/tacrolimus + azathioprine/MMF +/- anti-thymocyte globulin) combined with early mechanical circulatory support and urgent transplant-centre referral dramatically improves transplant-free survival!',
    incorrectOptionExplanations: {
      '0': 'Untreated giant cell myocarditis does NOT resolve spontaneously — it progresses relentlessly to death or heart transplantation within weeks to months (~85% mortality/HTx without combination immunosuppression), and beta-blockers are contraindicated in acute shock/AV block.',
      '1': 'Invasive coronary angiography has already excluded epicardial CAD; urgent EMB (not repeat CT) is required to obtain a histological diagnosis.',
      '2': 'NSAIDs are actually harmful in acute myocarditis (worsen inflammation/mortality in experimental models) and colchicine alone treats pericarditis, NOT fulminant GCM.',
      '3': 'A patient in acute cardiogenic shock with incessant VT and AV block requires urgent EMB, MCS/transplant evaluation, and immunosuppression — never discharge with an S-ICD (which also cannot pace AV block!).',
    },
    pathophysiology:
      'CD4+/CD8+ autoreactive T lymphocytes and macrophage-derived multinucleated giant cells cause widespread fulminant myocyte necrosis and conduction-system destruction without the well-formed non-caseating epithelioid granulomas characteristic of cardiac sarcoidosis.',
    clinicalReasoning:
      'Know the classic 3 red flags triggering URGENT Class I Endomyocardial Biopsy in acute myocarditis: (1) Cardiogenic shock / haemodynamic instability; (2) Incessant / refractory ventricular arrhythmias; (3) New Mobitz II / complete heart block (especially with autoimmune history -> think Giant Cell Myocarditis or Cardiac Sarcoidosis!) -> Urgent EMB -> Immediate multi-agent T-cell immunosuppression + early MCS / HTx centre!',
    clinicalManagementImplications:
      'Transfer early to a quaternary heart failure/transplant centre capable of biventricular MCS (VA-ECMO / Impella), obtain >=5 right ventricular septal EMB specimens (ideally CMR/electroanatomic-guided if stable), and initiate triple immunosuppression without delay upon pathology confirmation.',
    examinationPearl:
      'Fulminant myocarditis + shock + incessant VT + AV block (+/- autoimmune disease like IBD) = URGENT Class I Endomyocardial Biopsy! Giant cell myocarditis -> immediate TRIPLE T-cell immunosuppression (pulse IV steroids + cyclosporine/tacrolimus + AZA/MMF +/- ATG) + early MCS/HTx centre!',
    commonExaminationTrap:
      'Treating fulminant myocarditis with incessant VT and AV block as routine supportive viral myocarditis without urgent endomyocardial biopsy.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0191',
    batchId: 'phase-7a-batch-04',
    title: 'Echocardiographic tamponade physiology and critical contraindication to pericardiocentesis in Type A dissection',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Acute cardiac tamponade — bedside diagnosis and management exceptions',
    learningObjective: 'Recognise the clinical and echocardiographic hallmarks of cardiac tamponade and identify when immediate surgical repair supersedes percutaneous pericardiocentesis (Type A aortic dissection haemopericardium).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '62-year-old man brought to the resuscitation bay with sudden tearing chest pain, syncope, and shock.',
    medicalHistory: 'Hypertension; collapsed 40 minutes after abrupt tearing retrosternal chest pain radiating between the scapulae.',
    clinicalExamination: 'BP 76/52 mmHg, HR 122 bpm, pulsus paradoxus 20 mmHg, markedly distended neck veins, muffled heart sounds, clear lung fields, asymmetric weak left radial pulse.',
    clinicalVignette:
      'A 62-year-old man collapses 40 minutes after tearing interscapular chest pain. On arrival he has Beck triad (BP 76/52 mmHg, markedly elevated JVP, muffled heart sounds), pulsus paradoxus of 20 mmHg, and an absent left radial pulse. Bedside point-of-care echocardiography demonstrates a moderate-to-large echogenic pericardial effusion with right atrial systolic inversion, right ventricular early diastolic collapse, dilated non-collapsing IVC (26 mm), >30% inspiratory drop in mitral inflow E velocity, AND a dilated 54 mm ascending aortic root containing an undulating intimal dissection flap. What is the most appropriate immediate management under the 2025 ESC Myocarditis/Pericarditis and 2024 ESC Aortic Disease Guidelines?',
    investigations: [
      { label: 'Bedside echocardiography', value: 'Moderate-large echogenic pericardial effusion with RA systolic & RV diastolic collapse, IVC plethora 26 mm, AND 54 mm ascending aorta with intimal dissection flap', abnormal: true },
      { label: 'Clinical haemodynamics', value: 'BP 76/52 mmHg, HR 122 bpm, pulsus paradoxus 20 mmHg, absent left radial pulse', abnormal: true },
    ],
    options: [
      'Avoid routine percutaneous pericardiocentesis (Class III contraindicated in Type A aortic dissection haemopericardium because abruptly decompressing pericardial pressure triggers a sudden surge in systolic blood pressure and shear stress that causes catastrophic free intrapericardial aortic rupture!) — expedite IMMEDIATE emergency open cardiothoracic surgical repair (controlling BP cautiously and performing only limited tiny-volume [10–30 mL] drainage strictly as a desperate last-resort bridge if cardiac arrest/PEA occurs while transferring to theatre)',
      'Immediately perform full-volume percutaneous subxiphoid pericardiocentesis draining 500 mL to restore BP to 150/90 mmHg before calling cardiac surgery',
      'Administer 120 mg intravenous furosemide and initiate high-PEEP positive-pressure mechanical ventilation immediately to unload the right ventricle',
      'Administer intravenous unfractionated heparin and systemic alteplase for presumed massive pulmonary embolism',
      'Observe overnight in the coronary care unit with serial troponins and schedule elective CT aortography tomorrow morning',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'While urgent echocardiographically guided percutaneous pericardiocentesis is the Class I life-saving treatment for almost all causes of acute cardiac tamponade (malignant, viral, post-PCI perforation, uraemic), there is ONE classic lethal exam EXCEPTION: HAEMOPERICARDIUM FROM ACUTE STANFORD TYPE A AORTIC DISSECTION (and free-wall LV myocardial rupture)! In Type A dissection tamponade, the elevated intrapericardial pressure partially tamponades the ruptured ascending aortic tear; performing aggressive percutaneous pericardiocentesis abruptly drops pericardial pressure, causing a sudden spike in arterial blood pressure and aortic wall tension that blows open the aortic tear and causes INSTANT FATAL EXSANGUINATION (~40–50% immediate mortality post-pericardiocentesis!). Under BOTH 2025 ESC Myo-Peri and 2024 ESC PAAD/Aortic Guidelines, routine pericardiocentesis is Class III CONTRAINDICATED in Type A dissection tamponade — the patient must go IMMEDIATELY to the operating room for emergent open surgical repair! Only if the patient suffers refractory PEA/imminent arrest before reaching the operating room may minimal controlled aspiration (just enough tiny volume, ~10–30 mL, to regain a minimal perfusing SBP ~70–80 mmHg) be considered as a desperate bridge. Also remember: avoid positive-pressure high-PEEP ventilation and diuretics in ALL tamponade patients (both abolish venous return and trigger cardiac arrest!).',
    incorrectOptionExplanations: {
      '1': 'Full-volume pericardiocentesis in Type A aortic dissection causes abrupt rebound hypertension and fatal free aortic rupture (Class III contraindicated!).',
      '2': 'Both aggressive loop diuretics (depleting preload) and positive-pressure intubation/PEEP (impeding venous return) rapidly precipitate PEA arrest in cardiac tamponade!',
      '3': 'Heparin and thrombolysis in acute Type A aortic dissection are immediately lethal.',
      '4': 'Acute Type A dissection with cardiac tamponade carries rapid hourly mortality and demands instant surgical theatre transfer.',
    },
    pathophysiology:
      'Intrapericardial pressure exceeding intracardiac diastolic pressures collapses thin-walled right heart chambers (RA systolic collapse = earliest/most sensitive; RV diastolic collapse = most specific) and exaggerates ventricular interdependence (pulsus paradoxus >10 mmHg, >25% mitral E drop); in Type A dissection, pericardial counter-pressure temporarily limits free aortic exsanguination.',
    clinicalReasoning:
      'Keep the 3 tamponade resuscitation rules crystal clear: (1) Echo signs = RA systolic collapse (earliest) -> RV diastolic collapse (most specific) -> IVC plethora -> >25% inspiratory mitral E / >40% tricuspid E respiratory variation; (2) NEVER give diuretics or aggressive positive-pressure PEEP intubation before relieving tamponade (causes PEA arrest!); (3) Routine pericardiocentesis is Class I for almost all tamponade EXCEPT Type A Aortic Dissection & LV free-wall rupture -> IMMEDIATE OPEN SURGERY (pericardiocentesis causes fatal aortic rupture)!',
    clinicalManagementImplications:
      'Alert the cardiothoracic surgical team instantly for emergency operating room transfer, cross-match blood products, avoid excessive vasopressors/hypertension, and prepare rapid direct surgical sternotomy decompression.',
    examinationPearl:
      'Cardiac tamponade + Type A Aortic Dissection = Class III CONTRAINDICATION to routine pericardiocentesis (abrupt BP surge causes fatal free aortic rupture!) -> IMMEDIATE EMERGENCY OPEN SURGERY! Also avoid diuretics & high-PEEP intubation in ALL tamponade!',
    commonExaminationTrap:
      'Performing routine full-volume pericardiocentesis on a tamponade caused by an acute Stanford Type A aortic dissection.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class III', levelOfEvidence: 'Level C' },
      { id: 'esc-2024-paad', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0192',
    batchId: 'phase-7a-batch-04',
    title: 'Dual-pathway antithrombotic intensification and supervised exercise in symptomatic peripheral artery disease',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Lower extremity peripheral artery disease — COMPASS/VOYAGER PAD and exercise therapy',
    learningObjective: 'Apply 2024 ESC PAAD and 2024 ACC/AHA PAD guidelines integrating supervised exercise therapy, intensive lipid lowering (<1.4 mmol/L), and low-dose rivaroxaban plus aspirin (COMPASS) to reduce MACE and major adverse limb events.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '68-year-old man with chronic symptomatic intermittent claudication (150 m walking distance) and prior coronary stenting.',
    medicalHistory: 'Symptomatic femoropopliteal PAD (resting ankle-brachial index 0.62 right, 0.68 left), prior PCI 3 years ago, ex-smoker, normal renal function (eGFR 72), low bleeding risk (no prior major bleed, no stroke/ICH). Currently taking aspirin 100 mg, atorvastatin 80 mg, ezetimibe 10 mg (LDL-C 1.2 mmol/L), and ramipril 10 mg.',
    clinicalExamination: 'BP 124/74 mmHg, HR 66 bpm, diminished bilateral popliteal and pedal pulses, intact skin with no rest pain, ulcers, or gangrene.',
    clinicalVignette:
      'A 68-year-old man with chronic symptomatic lower-extremity peripheral artery disease (intermittent claudication at 150 m, ABI 0.62, no chronic limb-threatening ischaemia) and stable prior coronary artery disease (PCI 3 years ago) takes aspirin 100 mg, atorvastatin 80 mg, ezetimibe 10 mg (LDL-C 1.2 mmol/L), and ramipril 10 mg. He has low bleeding risk (no prior haemorrhage or stroke) and normal renal function (eGFR 72 mL/min). Under the 2024 ESC PAAD and 2024 ACC/AHA PAD Guidelines incorporating COMPASS, what combination of exercise and antithrombotic intensification provides the strongest evidence-based reduction in MACE, acute limb ischaemia, and major amputation?',
    investigations: [
      { label: 'Ankle-brachial index & limb exam', value: 'Right ABI 0.62, Left ABI 0.68; claudication at 150 m; no rest pain or tissue loss (non-CLTI)', abnormal: true },
      { label: 'Bleeding & risk profile', value: 'LDL-C 1.2 mmol/L, eGFR 72 mL/min, low bleeding risk, polyvascular CAD + PAD', abnormal: true },
    ],
    options: [
      'Proceed immediately to prophylactic femoral-popliteal endovascular stenting before trialling supervised exercise therapy and switch aspirin to full-dose warfarin',
      'Prescribe a structured supervised exercise therapy (SET) programme (Class I, Level A first-line for intermittent claudication) AND add low-dose vascular rivaroxaban 2.5 mg twice daily on top of aspirin 100 mg once daily (dual-pathway inhibition, Class IIa in 2024 ESC PAAD & Class I in 2024 ACC/AHA PAD — supported by COMPASS showing a 28% MACE reduction and 46% reduction in major adverse limb events including major amputation in high-ischaemic/low-bleeding-risk PAD)',
      'Substitute aspirin with full-dose apixaban 5 mg twice daily monotherapy because full-dose DOAC monotherapy is Class I preferred in chronic PAD',
      'Add oral pentoxifylline 400 mg three times daily as Class I disease-modifying therapy to reduce limb amputation and myocardial infarction',
      'Discontinue statins because LDL-C 1.2 mmol/L impairs skeletal muscle collateral angiogenesis during walking',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Symptomatic lower-extremity PAD is a VERY HIGH cardiovascular risk equivalent (target LDL-C <1.4 mmol/L and >=50% reduction, Class I). For non-CLTI intermittent claudication, TWO evidence-based cornerstones transform limb and cardiovascular outcomes under both 2024 ESC PAAD and 2024 ACC/AHA PAD Guidelines: (1) Structured Supervised Exercise Therapy (SET — walking to moderate-severe claudication 3x/week for >=12 weeks) is Class I, Level A first-line therapy (superior or equivalent to upfront endovascular revascularisation for walking distance, with lower procedural reintervention!); (2) Dual-pathway antithrombotic intensification — LOW-DOSE RIVAROXABAN 2.5 mg TWICE DAILY PLUS ASPIRIN 75–100 mg ONCE DAILY — proved in COMPASS (PAD subgroup: 28% lower MACE [HR 0.72], 46% lower major adverse limb events [HR 0.54], and 70% lower major amputation!) and VOYAGER PAD (post-lower-extremity revascularisation: 15% reduction in acute limb ischaemia/amputation/MACE) to uniquely protect BOTH heart and limbs in high-ischaemic / low-bleeding-risk PAD patients (Class IIa ESC 2024 / Class I ACC-AHA 2024)! Note: Full-dose anticoagulation alone (warfarin/full-dose DOAC) without another indication like AF is Class III HARMFUL in PAD (WAVE trial: major bleeding without MACE reduction!).',
    incorrectOptionExplanations: {
      '0': 'Structured supervised exercise therapy (SET) is Class I first-line before revascularisation in non-CLTI claudication, and full-dose warfarin increases fatal/major bleeding without MACE benefit in PAD (WAVE trial, Class III).',
      '2': 'Full-dose DOAC monotherapy is NOT approved or effective for chronic PAD without AF/VTE — ONLY low-dose vascular rivaroxaban 2.5 mg BID PLUS aspirin 100 mg OD has randomised proof (COMPASS/VOYAGER PAD).',
      '3': 'Pentoxifylline is Class III NOT recommended in PAD guidelines (no meaningful walking or CV benefit; cilostazol is the optional symptom-relief agent — contraindicated in ANY heart failure!).',
      '4': 'High-intensity statin therapy is Class I, Level A mandatory in PAD, reducing both MACE and limb amputation/revascularisation.',
    },
    pathophysiology:
      'Polyvascular PAD combines aggressive platelet activation with thrombin-mediated arterial thrombo-occlusion; synergistic low-dose Factor Xa blockade (rivaroxaban 2.5 mg BID) plus COX-1 inhibition (aspirin) halts both coronary plaque rupture and acute limb ischaemia while supervised exercise stimulates collateral arteriogenesis and skeletal mitochondrial efficiency.',
    clinicalReasoning:
      'Remember the 4 pillars of chronic symptomatic PAD (non-CLTI): (1) Smoking cessation + Intensive statin/ezetimibe (LDL-C <1.4 mmol/L, Class I); (2) Supervised Exercise Therapy (SET, Class I FIRST before elective stenting for claudication!); (3) Antithrombotic: SAPT (clopidogrel or aspirin) -> escalate to COMPASS dual-pathway (rivaroxaban 2.5 mg BID + aspirin) in high-ischaemic / low-bleed PAD or post-revascularisation (VOYAGER PAD) — NEVER full-dose warfarin (WAVE harm!); (4) Cilostazol for symptoms ONLY if NO heart failure!',
    clinicalManagementImplications:
      'Enrol in a 12-week supervised treadmill walking programme, initiate rivaroxaban 2.5 mg twice daily + aspirin 100 mg daily (with PPI if GI bleed risk), and reserve endovascular revascularisation only if lifestyle-limiting claudication persists despite >=3 months of SET.',
    examinationPearl:
      'Chronic symptomatic PAD (non-CLTI): Supervised Exercise Therapy (Class I FIRST!) + LDL-C <1.4 mmol/L + COMPASS dual-pathway (rivaroxaban 2.5 mg BID + aspirin 100 mg OD cuts MACE 28% & MALE/amputation 46%!)! NEVER full-dose warfarin (WAVE Class III) and NEVER cilostazol in HF!',
    commonExaminationTrap:
      'Prescribing full-dose anticoagulation (warfarin/apixaban 5 mg BID) instead of low-dose rivaroxaban 2.5 mg BID + aspirin, or stenting non-CLTI claudication before supervised exercise therapy.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2024-pad', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-compass'],
    relatedModuleLinks: ['guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0193',
    batchId: 'phase-7a-batch-04',
    title: 'Peripartum cardiomyopathy safe pharmacotherapy and subsequent pregnancy recurrence risk',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Peripartum cardiomyopathy — acute/postpartum therapy and future pregnancy counselling',
    learningObjective: 'Select fetal- and lactation-safe heart failure therapies in peripartum cardiomyopathy and counsel accurately on the high relapse and mortality risk of subsequent pregnancy when LVEF fails to recover.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '32-year-old woman 3 weeks postpartum presenting with orthopnoea, peripheral oedema, and newly reduced LVEF of 28%.',
    medicalHistory: 'Delivered a healthy term infant 3 weeks ago via uncomplicated vaginal delivery. No prior cardiac disease; coronary angiography normal. Exclusively formula-feeding her infant after discussing bromocriptine with the Pregnancy Heart Team.',
    clinicalExamination: 'BP 116/74 mmHg, HR 98 bpm regular, JVP +8 cm, audible S3 gallop, bibasal lung crackles, bilateral ankle oedema.',
    clinicalVignette:
      'A 32-year-old woman presents 3 weeks postpartum with acute orthopnoea and ankle oedema. Echocardiography confirms peripartum cardiomyopathy (PPCM) with LVEF 28%, LVEDD 60 mm, and no intracardiac thrombus; she elects not to breastfeed. She is started on standard four-pillar HFrEF therapy (sacubitril-valsartan, metoprolol, spironolactone, dapagliflozin, plus loop diuretic) and asks about adjunctive bromocriptine and whether it would be safe to become pregnant again next year if her LVEF only recovers to 40%. Under the 2025 ESC Pregnancy Guidelines and 2020 AHA Pregnancy Statement, which guidance is most accurate?',
    investigations: [
      { label: 'Postpartum TTE (3 weeks)', value: 'LVEF 28%, LVEDD 60 mm, mild functional MR, no LV thrombus (PPCM)', abnormal: true },
      { label: 'Feeding & haemodynamic status', value: 'Postpartum (not pregnant, formula-feeding); BP 116/74 mmHg, HR 98 bpm', abnormal: false },
    ],
    options: [
      'Because ACE inhibitors and ARNI are contraindicated during pregnancy, they must also be withheld permanently postpartum even when the mother is not breastfeeding',
      'If bromocriptine is administered for PPCM, prophylactic anticoagulation is strictly contraindicated due to postpartum haemorrhage',
      'Because she is postpartum and not breastfeeding, full quadruple HFrEF GDMT is indicated; adjunctive bromocriptine (blocking prolactin cleavage into cardiotoxic 16-kDa vasoinhibin) may be considered (Class IIb ESC) ONLY when paired with AT LEAST prophylactic-dose anticoagulation (LMWH/heparin, Class IIa) due to thromboembolic risk — and if her LVEF fails to recover completely (<50%, e.g., stays 40%), a SUBSEQUENT PREGNANCY IS STRONGLY CONTRAINDICATED (mWHO Class IV) due to ~30–50% risk of severe HF relapse and high maternal mortality',
      'If her LVEF recovers to 40%, a subsequent pregnancy carries <1% risk of heart failure recurrence and requires no contraception',
      'Immediate permanent transvenous ICD implantation is Class I mandatory on day 3 of PPCM diagnosis before trialling medical therapy',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Peripartum cardiomyopathy (PPCM) is an idiopathic dilated cardiomyopathy presenting with LVEF <45% toward the end of pregnancy or in the months following delivery after excluding other causes. Management follows distinct ANTEPARTUM vs POSTPARTUM rules under the 2025 ESC Pregnancy Guidelines: (1) DURING pregnancy -> ACEi/ARB/ARNI/MRA/SGLT2i are FETOTOXIC/contraindicated (use hydralazine + nitrates, beta-1 selective beta-blockers like metoprolol, and loop diuretics); (2) POSTPARTUM -> full quadruple HFrEF GDMT is started promptly (if breastfeeding, enalapril/captopril + metoprolol are lactation-compatible; ARNI/SGLT2i are avoided while breastfeeding); (3) BOARD-scheme adjunctive BROMOCRIPTINE (2.5 mg OD x7d, or 2.5 mg BID x14d then OD x6 wks if LVEF <25%/shock) blocks pituitary prolactin cleavage into anti-angiogenic 16-kDa prolactin fragments (Class IIb ESC), and MUST ALWAYS be accompanied by AT LEAST PROPHYLACTIC ANTICOAGULATION (LMWH/UFH) because bromocriptine increases thrombotic stroke/MI risk (plus LVEF <=30–35% in postpartum hypercoagulability already warrants anticoagulation!); (4) DO NOT rush to permanent ICD immediately because >50–60% of PPCM women recover LVEF >50% within 6–12 months (consider a wearable cardioverter-defibrillator bridge if LVEF <=35%!); (5) SUBSEQUENT PREGNANCY COUNSELLING: If LVEF does NOT fully recover (<50%), subsequent pregnancy is mWHO Class IV CONTRAINDICATED (~30–50% severe relapse and high maternal death!); even if LVEF normalises >=50%, ~20% relapse risk persists requiring close Pregnancy Heart Team monitoring and reliable contraception until resolved.',
    incorrectOptionExplanations: {
      '0': 'ACEi/ARB/ARNI/MRA/SGLT2i are teratogenic DURING pregnancy, NOT postpartum in a non-breastfeeding woman — full quadruple GDMT must be initiated immediately postpartum!',
      '1': 'Bromocriptine MUST ALWAYS be combined with at least prophylactic-dose anticoagulation (LMWH/heparin) because bromocriptine carries a well-documented risk of arterial/venous thrombosis (stroke, MI, LV thrombus).',
      '3': 'Persistent LV dysfunction (LVEF <50%, such as 40%) after PPCM is mWHO Class IV — subsequent pregnancy carries a 30–50% risk of severe relapse and significant maternal mortality, mandating effective contraception!',
      '4': 'Because PPCM has the highest LVEF recovery rate of any cardiomyopathy (>50–60% normalise within 6 months), early permanent ICD implantation is deferred (use a wearable defibrillator bridge if LVEF <=35% while titrating GDMT).',
    },
    pathophysiology:
      'Oxidative stress in late pregnancy/postpartum triggers cathepsin-D cleavage of full-length prolactin into a cardiotoxic, anti-angiogenic 16-kDa fragment alongside excess placental sFlt-1, causing microvascular endothelial apoptosis and acute systolic failure.',
    clinicalReasoning:
      'Master the 5 PPCM exam pearls: (1) Antepartum drugs -> Hydralazine + nitrates + metoprolol + furosemide (NO ACEi/ARB/ARNI/MRA/SGLT2i!); (2) Postpartum drugs -> Full 4-pillar GDMT (if breastfeeding: enalapril/captopril + metoprolol OK); (3) Bromocriptine (Class IIb ESC) -> ALWAYS give anticoagulation alongside! (4) Defer permanent ICD x3–6 mo (high LVEF recovery — consider LifeVest bridge!); (5) Future pregnancy -> CONTRAINDICATED (mWHO IV) if LVEF stays <50%!',
    clinicalManagementImplications:
      'Provide reliable non-oestrogen contraception immediately (progestin-only LARC / levonorgestrel IUD; avoid oestrogen-containing pills due to VTE risk), screen for TTN truncating genetic variants (~15% of PPCM!), and reassess LVEF at 3–6 months.',
    examinationPearl:
      'PPCM: Antepartum = hydralazine/nitrates/metoprolol (NO RASi/MRA/SGLT2i); Postpartum = full GDMT; Bromocriptine (Class IIb ESC) MUST pair with ANTICOAGULATION! Defer permanent ICD (high recovery); Subsequent pregnancy CONTRAINDICATED (mWHO IV) if LVEF stays <50%!',
    commonExaminationTrap:
      'Administering bromocriptine without prophylactic anticoagulation, implanting a permanent ICD on day 3, or clearing subsequent pregnancy when LVEF remains 40%.',
    guidelineIds: [
      { id: 'esc-2025-pregnancy', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-2020-pregnancy-statement', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0194',
    batchId: 'phase-7a-batch-04',
    title: 'Modified WHO (mWHO) Class IV pregnancy contraindications and Marfan aortic root thresholds',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Pre-conception risk stratification — mWHO Class IV lesions and aortopathies',
    learningObjective: 'Identify modified WHO Class IV cardiac conditions where pregnancy is contraindicated due to extreme maternal mortality risk, including exact aortic root surgical thresholds in Marfan and bicuspid aortopathy.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '28-year-old woman with Marfan syndrome attending pre-conception counselling clinic.',
    medicalHistory: 'Confirmed pathogenic FBN1 mutation (Marfan syndrome), taking losartan 50 mg daily and bisoprolol 2.5 mg daily. Family history of fatal Type A aortic dissection in her father at age 38. No prior aortic surgery.',
    clinicalExamination: 'BP 112/66 mmHg, HR 62 bpm, tall stature with arachnodactyly, mild aortic regurgitation murmur.',
    clinicalVignette:
      'A 28-year-old woman with confirmed Marfan syndrome (FBN1 mutation) attends pre-conception cardiology clinic wishing to conceive. ECG-gated CT aortography and cardiac MRI confirm an aortic root diameter of 47 mm at the sinuses of Valsalva (up from 44 mm two years ago) with mild aortic regurgitation and normal LVEF (62%). She is currently taking losartan 50 mg and bisoprolol 2.5 mg daily. Under the 2025 ESC Guidelines for Cardiovascular Disease in Pregnancy, how is her pregnancy risk classified, and what pre-conception surgical and medication steps are mandatory?',
    investigations: [
      { label: 'ECG-gated CT / CMR aortography', value: 'Aortic root (sinuses of Valsalva) 47 mm (grew +3 mm over 2 yrs); mild AR; LVEF 62%', abnormal: true },
      { label: 'Genetics & medications', value: 'Pathogenic FBN1 (Marfan syndrome); currently on losartan 50 mg + bisoprolol 2.5 mg', abnormal: true },
    ],
    options: [
      'mWHO Class II (low-to-moderate risk); continue losartan throughout pregnancy and clear her for immediate conception without surgery',
      'mWHO Class I (near-normal risk); discontinue both beta-blocker and losartan because pregnancy lowers aortic wall tension',
      'mWHO Class III; advise immediate conception on losartan plus metoprolol and schedule caesarean section at 40 weeks',
      'mWHO Class IV (extremely high risk of fatal Type A aortic dissection — pregnancy is CONTRAINDICATED in Marfan syndrome when aortic root diameter exceeds 45 mm!); counsel strongly against pregnancy until prophylactic valve-sparing aortic root replacement (Class I pre-pregnancy surgery for Marfan root >45 mm) is performed, discontinue teratogenic losartan prior to conception, and maintain beta-blocker therapy (metoprolol/bisoprolol/labetalol) throughout any future post-repair pregnancy (remembering distal descending aortic dissection risk still persists post-root replacement)',
      'Prophylactic pre-conception aortic root surgery in Marfan syndrome is deferred until root diameter reaches >=60 mm',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Pregnancy induces marked increases in blood volume/cardiac output (~40–50%) PLUS oestrogen/progesterone-mediated fragmentation of aortic medial elastic fibres, creating an extreme hazard of lethal Type A aortic dissection in hereditary aortopathies (peaking in the 3rd trimester and early postpartum!). Under the 2025 ESC Pregnancy Guidelines, Modified WHO (mWHO) Class IV (pregnancy CONTRAINDICATED; maternal cardiac event rate 40–100% — offer termination if pregnant!) includes: (1) Pulmonary arterial hypertension of ANY cause; (2) Severe systemic ventricular dysfunction (LVEF <30% or NYHA III–IV); (3) Prior PPCM with any residual LV impairment (<50%); (4) Severe symptomatic mitral stenosis or severe symptomatic aortic stenosis; (5) Marfan syndrome with aortic root >45 mm (or Bicuspid AV with aorta >50 mm, or Turner syndrome ASI >25 mm/m^2, or vascular Ehlers-Danlos [COL3A1] at ANY diameter!); (6) Severe (re)coarctation. In Marfan syndrome with root 47 mm (>45 mm), prophylactic valve-sparing aortic root replacement BEFORE conception is Class I recommended! Furthermore, ARBs (losartan) and ACE inhibitors are strictly TERATOGENIC (fetal renal dysplasia/oligohydramnios/skull hypoplasia) and MUST be stopped BEFORE conception, while beta-blocker therapy (e.g., metoprolol/labetalol — avoid atenolol due to fetal growth restriction!) is continued throughout pregnancy.',
    incorrectOptionExplanations: {
      '0': 'Marfan with aortic root >45 mm is mWHO Class IV (NOT Class II), and losartan (ARB) is strictly teratogenic and contraindicated in pregnancy.',
      '1': 'Pregnancy INCREASES (never lowers) aortic shear stress and medial degeneration; stopping beta-blockers markedly increases dissection risk.',
      '2': 'Marfan root 40–45 mm is mWHO Class III, whereas >45 mm crosses into mWHO Class IV (pregnancy contraindicated prior to prophylactic root repair), and losartan is teratogenic.',
      '4': 'Even outside pregnancy, Marfan surgical threshold is >=50 mm (>=45 mm with risk factors like family dissection or >=3 mm/yr growth); before pregnancy, >45 mm is the strict Class I pre-conception surgical cut-off.',
    },
    pathophysiology:
      'Fibrillin-1 mutations dysregulate TGF-beta signalling and weaken aortic medial elastin; pregnancy-associated hypervolaemia and gestational hormonal remodelling further degrade aortic wall integrity, driving catastrophic intimal tearing when root diameter exceeds 45 mm.',
    clinicalReasoning:
      'Memorise the mWHO Class IV "Do Not Become Pregnant" list: (1) ANY Pulmonary Arterial Hypertension; (2) LVEF <30% / NYHA III–IV; (3) Prior PPCM with LVEF <50%; (4) Severe symptomatic MS or severe symptomatic AS; (5) Marfan aorta >45 mm / Bicuspid aorta >50 mm / Vascular EDS (any size)! Always STOP losartan/ACEi BEFORE conception and keep beta-blocker (metoprolol/labetalol — avoid atenolol -> IUGR)!',
    clinicalManagementImplications:
      'Provide reliable contraception immediately, refer to an expert aortic surgical team for pre-conception valve-sparing aortic root replacement (David procedure), stop losartan before trying to conceive, and counsel on 50% autosomal dominant FBN1 inheritance (pre-implantation genetic testing option).',
    examinationPearl:
      'mWHO Class IV pregnancy contraindications: PAH, LVEF <30%/NYHA III–IV, PPCM with residual LVEF <50%, severe symptomatic MS/AS, Marfan aorta >45 mm (bicuspid >50 mm, vascular EDS any size)! STOP losartan before conception; continue beta-blocker (avoid atenolol -> IUGR)!',
    commonExaminationTrap:
      'Continuing losartan during pregnancy in Marfan syndrome or failing to recognise aortic root >45 mm as mWHO Class IV requiring pre-conception root replacement.',
    guidelineIds: [
      { id: 'esc-2025-pregnancy', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-2020-pregnancy-statement', recommendationClass: 'Class I', levelOfEvidence: 'Level C-EO' },
    ],
    relatedModuleLinks: ['ct', 'cmr', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0195',
    batchId: 'phase-7a-batch-04',
    title: 'Fluoropyrimidine (5-FU / capecitabine) coronary vasospasm cardiotoxicity and rechallenge rules',
    category: 'Cardio-oncology',
    subcategory: 'Chemotherapy-induced vascular toxicity — 5-fluorouracil acute coronary vasospasm',
    learningObjective: 'Diagnose acute fluoropyrimidine-induced coronary vasospasm, immediately discontinue the infusion and treat with vasodilators, and apply 2022 ESC Cardio-Oncology rules regarding avoidance of rechallenge.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '58-year-old man receiving his first 46-hour continuous infusion of 5-fluorouracil (FOLFOX) for stage III colon cancer.',
    medicalHistory: 'No prior history of coronary artery disease, diabetes, or hypertension. Non-smoker. Thirty hours into his continuous 5-FU infusion, he develops severe crushing retrosternal chest pain at rest.',
    clinicalExamination: 'Diaphoretic, BP 132/80 mmHg, HR 96 bpm, normal heart sounds, clear lung fields.',
    clinicalVignette:
      'Thirty hours into his first continuous intravenous 5-fluorouracil (5-FU) infusion for stage III colorectal cancer, a 58-year-old man with no prior cardiac history develops severe crushing chest pain at rest. His 12-lead ECG reveals transient 3 mm ST-segment elevation in leads II, III, aVF, and V4–V6 that resolves completely within 10 minutes of stopping the infusion and administering sublingual glyceryl trinitrate. Emergency coronary angiography confirms completely unobstructed epicardial coronary arteries with normal LVEF (60%) and mildly elevated troponin. Under the 2022 ESC Cardio-Oncology Guidelines, what is the mechanism and most appropriate oncological/cardiology management?',
    investigations: [
      { label: '12-lead ECG (during pain vs post-GTN)', value: 'Transient 3 mm inferolateral STE resolving completely within 10 minutes of stopping 5-FU + GTN', abnormal: true },
      { label: 'Emergency coronary angiography', value: 'Unobstructed epicardial coronary arteries; normal LVEF 60%', abnormal: false },
    ],
    options: [
      'Continue the exact same continuous 46-hour 5-FU infusion unchanged after starting oral propranolol 80 mg twice daily',
      'Perform prophylactic drug-eluting stent placement in the unobstructed RCA to prevent future spasm during cycle 2',
      'Diagnose benign gastro-oesophageal reflux from chemotherapy and resume capecitabine orally the same evening without cardiology involvement',
      'Initiate permanent therapeutic warfarin plus clopidogrel because fluoropyrimidine cardiotoxicity is exclusively mediated by deep venous thrombosis',
      'Diagnose acute fluoropyrimidine-induced coronary vasospasm (vascular endothelial dysfunction & smooth-muscle hyper-reactivity); IMMEDIATELY discontinue 5-FU and treat acutely with vasodilators (nitrates and non-dihydropyridine/dihydropyridine CCBs, avoiding beta-blockers), discuss alternative non-fluoropyrimidine oncology regimens first (rechallenge carries 20–90% recurrence and significant mortality!), and ONLY if curative rechallenge is unavoidable under cardio-oncology MDT, switch from continuous infusion to a bolus 5-FU protocol (or raltitrexed/S-1 where available) with inpatient telemetry and prophylactic CCB + long-acting nitrate pre-treatment',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Fluoropyrimidines (5-fluorouracil and its oral prodrug capecitabine) are the second most common cause of chemotherapy-related cardiotoxicity, classically presenting during the FIRST cycle (typically 24–72 hours into continuous infusion!) as acute CORONARY VASOSPASM (resting angina, transient ST elevation, polymorphic VT/VF, or Takotsubo-like dysfunction) with unobstructed coronary arteries. Management per 2022 ESC Cardio-Oncology Guidelines: (1) IMMEDIATELY STOP the 5-FU/capecitabine infusion and treat acute vasospasm with NITRATES and CALCIUM CHANNEL BLOCKERS (avoiding beta-blockers, which worsen unopposed alpha-mediated coronary vasospasm!); (2) Exclude obstructive CAD (coronary angiography or CCTA) and check DPD (DPYD) deficiency if severe systemic toxicity; (3) AVOID RECHALLENGE whenever an effective alternative oncology agent exists (e.g., raltitrexed or non-fluoropyrimidine protocol), because unprotected rechallenge carries a 20–90% recurrence risk and up to ~8–13% mortality (NOTE: switching IV 5-FU to oral capecitabine is NOT safe because capecitabine converts directly to 5-FU!); (4) If curative rechallenge is truly unavoidable after multidisciplinary Cardio-Oncology discussion -> admit for inpatient continuous telemetry, pre-treat with prophylactic CCB (diltiazem/amlodipine) + long-acting nitrate, and switch from continuous 46-h infusion (highest spasm risk!) to a BOLUS 5-FU schedule!',
    incorrectOptionExplanations: {
      '0': 'Continuing the same continuous 5-FU infusion risks fatal malignant arrhythmia/MI, and non-selective beta-blockers (propranolol) exacerbate coronary vasospasm via unopposed alpha-adrenergic vasoconstriction!',
      '1': 'Stenting normal unobstructed arteries does not prevent diffuse chemical vasospasm and exposes a cancer patient to unnecessary DAPT bleeding risk.',
      '2': 'Capecitabine is an oral prodrug of 5-FU and triggers the EXACT SAME life-threatening coronary vasospasm (never switch 5-FU to capecitabine as a "safe" alternative!).',
      '3': 'The primary mechanism is acute coronary arterial vasospasm and endothelial toxicity — not venous thrombosis — so vasodilators (CCBs/nitrates) and drug withdrawal are required.',
    },
    pathophysiology:
      '5-FU and its catabolite fluoroacetate induce protein kinase C-mediated vascular smooth-muscle hypercontractility, endothelial nitric oxide depletion, and endothelin-1 upregulation — triggering severe epicardial and microvascular coronary vasospasm (far more frequent with prolonged continuous infusion than bolus dosing).',
    clinicalReasoning:
      'Recognise 5-FU / Capecitabine cardiotoxicity immediately: Cycle 1 (24–72 h of continuous infusion) + resting angina + transient STE + normal coronaries -> (1) STOP infusion + nitrates/CCB (NO beta-blockers!); (2) NEVER swap 5-FU for capecitabine (same drug!); (3) Prefer alternative chemo; if curative rechallenge unavoidable -> MDT + inpatient telemetry + CCB/nitrate prophylaxis + switch continuous infusion -> BOLUS regimen!',
    clinicalManagementImplications:
      'Coordinate urgently with medical oncology to evaluate non-fluoropyrimidine regimens (or raltitrexed), rule out obstructive CAD, and strictly avoid unprotected outpatient capecitabine substitution.',
    examinationPearl:
      '5-FU / Capecitabine cardiotoxicity = Acute CORONARY VASOSPASM (especially 1st cycle continuous infusion)! STOP infusion + nitrates/CCB (avoid beta-blockers & NEVER substitute capecitabine!); if rechallenge unavoidable -> inpatient telemetry + CCB/nitrate + switch continuous -> BOLUS schedule!',
    commonExaminationTrap:
      'Switching IV 5-FU to oral capecitabine (which is a 5-FU prodrug causing identical spasm!) or prescribing propranolol for fluoropyrimidine vasospasm.',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ecg', 'angiography', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0196',
    batchId: 'phase-7a-batch-04',
    title: '2023 Duke-ISCVID imaging criteria and Class I urgent surgical indications in infective endocarditis',
    category: 'Infective endocarditis',
    subcategory: 'Diagnostic criteria and surgical timing — paravalvular abscess and heart block',
    learningObjective: 'Apply the 2023 Duke-ISCVID criteria (cardiac CT and 18F-FDG PET/CT as major imaging criteria) and identify Class I urgent surgical triggers in left-sided prosthetic/native infective endocarditis.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 100,
    patientDemographics: '64-year-old man with a surgical bioprosthetic aortic valve presenting with 5 days of fever, Staphylococcus aureus bacteraemia, and new PR prolongation.',
    medicalHistory: 'Surgical aortic bioprosthesis implanted 2 years ago. Four sets of blood cultures grow methicillin-susceptible Staphylococcus aureus (MSSA); started on IV flucloxacillin plus rifampicin/gentamicin per Endocarditis Team.',
    clinicalExamination: 'Temp 38.4°C, BP 114/64 mmHg, HR 58 bpm, new soft early diastolic murmur, subtle splinter haemorrhages.',
    clinicalVignette:
      'A 64-year-old man with a 2-year-old surgical aortic bioprosthesis has MSSA bacteraemia (4/4 blood culture bottles) and develops progressive PR interval prolongation on daily ECGs (from 170 ms on day 1 to 260 ms with intermittent Mobitz type II block on day 3) despite targeted intravenous antibiotics. Transthoracic echo is obscured by prosthetic acoustic shadowing; transoesophageal echo raises suspicion of posterior aortic root thickening, and ECG-gated cardiac CT confirms a 14 mm periannular aortic root abscess extending into the intervalvular fibrosa alongside focal prosthetic uptake on 18F-FDG PET/CT. Under the 2023 Duke-ISCVID Criteria and 2023 ESC Infective Endocarditis Guidelines, how do these imaging findings contribute to diagnosis, and what is the Class I management?',
    investigations: [
      { label: 'Serial 12-lead ECGs', value: 'New progressive PR prolongation (170 -> 260 ms) with intermittent Mobitz II AV block', abnormal: true },
      { label: 'ECG-gated Cardiac CT & 18F-FDG PET/CT', value: '14 mm periannular aortic root abscess extending into intervalvular fibrosa + intense focal prosthetic valve FDG uptake', abnormal: true },
    ],
    options: [
      'Both ECG-gated cardiac CT (demonstrating paravalvular abscess/pseudoaneurysm/fistula) and 18F-FDG PET/CT (focal/multifocal abnormal prosthetic uptake) now qualify as MAJOR IMAGING CRITERIA under the 2023 Duke-ISCVID and 2023 ESC IE Criteria (confirming Definite IE); furthermore, locally uncontrolled infection with a periannular aortic root abscess and new conduction block is a Class I, Level B indication for URGENT CARDIAC SURGERY (within 3–5 days, or emergency if haemodynamic instability develops) rather than medical antibiotic therapy alone',
      'Cardiac CT and 18F-FDG PET/CT remain strictly minor criteria; treat the 14 mm aortic root abscess with 6 weeks of intravenous antibiotics alone and implant a permanent transvenous pacemaker tomorrow',
      'Defer cardiac surgery for at least 6 weeks until blood cultures have been sterile for a month so the abscess cavity fibroses spontaneously',
      'Switch immediately to POET partial oral antibiotic therapy because he has been on IV flucloxacillin for 3 days',
      'New PR prolongation and Mobitz II AV block in aortic valve endocarditis are benign beta-blocker effects unrelated to periannular root extension',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'New PR prolongation or AV block in AORTIC VALVE infective endocarditis is a classic board-exam red flag signifying local burrowing extension of a PERIANNULAR AORTIC ROOT ABSCESS into the adjacent membranous interventricular septum and His bundle / AV node! Because prosthetic sewing rings create heavy acoustic shadowing on echo, BOTH the 2023 Duke-ISCVID IE Criteria and 2023 ESC IE Guidelines elevated ECG-gated CARDIAC CT (superior anatomical resolution for periannular abscess, pseudoaneurysm, fistula, and leaflet perforation) AND 18F-FDG PET/CT (high sensitivity for prosthetic valve IE — note: 2023 Duke-ISCVID removed the old 3-month post-op exclusion, requiring careful interpretation <3 months!) to MAJOR IMAGING CRITERIA! Once a periannular abscess / locally uncontrolled infection is confirmed, antibiotics ALONE virtually never sterilise a deep abscess cavity and carry catastrophic risk of aortic root rupture, fistula, and complete heart block: URGENT SURGERY (within 3–5 days, Class I, Level B) for radical debridement and root/valve reconstruction is MANDATORY! Memorise the 3 universal Class I surgical pillars in left-sided IE: (1) Heart Failure (acute severe AR/MR or obstruction -> emergency/urgent); (2) Uncontrolled Infection (abscess, pseudoaneurysm, fistula, enlarging vegetation, persistent bacteraemia >5–7 d, fungi/MDR -> urgent); (3) Embolism Prevention (vegetation >10 mm with >=1 embolic event OR severe valve disease -> urgent)!',
    incorrectOptionExplanations: {
      '1': 'Both cardiac CT and 18F-FDG PET/CT are MAJOR imaging criteria under 2023 Duke-ISCVID and 2023 ESC IE Guidelines; moreover, antibiotics alone fail in periannular abscess, and implanting a permanent transvenous pacemaker during active MSSA bacteraemia seeds the leads catastrophically!',
      '2': 'Delaying surgery for 6 weeks in a 14 mm MSSA aortic root abscess with progressive AV block risks fatal aortic root rupture, intracardiac fistula, and complete heart block.',
      '3': 'POET oral switch strictly EXCLUDES patients with paravalvular abscess or surgical indications (and requires >=10 days IV stability!).',
      '4': 'Progressive PR lengthening / AV block in aortic valve IE ALWAYS mandates immediate evaluation for periannular aortic root abscess!',
    },
    pathophysiology:
      'Anatomical proximity of the right and non-coronary aortic cusps to the central fibrous body and membranous septum allows invasive Staphylococcus aureus proteolytic destruction to burrow directly into the AV node and bundle of His, causing progressive heart block.',
    clinicalReasoning:
      'Pair two high-yield IE facts: (1) Aortic valve IE + new PR prolongation / AV block = PERIANNULAR AORTIC ROOT ABSCESS until proven otherwise -> get TOE + ECG-gated Cardiac CT / 18F-FDG PET-CT (both MAJOR criteria in 2023 Duke-ISCVID!); (2) The 3 Class I Urgent Surgery triggers = Heart failure, Uncontrolled infection (abscess/fistula/fungi/persistent positive cultures), and Embolism prevention (vegetation >10 mm + embolus/severe valve dysfunction)!',
    clinicalManagementImplications:
      'Escalate immediately through the multidisciplinary Endocarditis Team to cardiac surgery for urgent debridement and aortic root reconstruction (with epicardial pacing readiness rather than transvenous pacemaker implantation during active bacteraemia).',
    examinationPearl:
      'Aortic valve IE + new PR prolongation/AV block = PERIANNULAR ROOT ABSCESS! 2023 Duke-ISCVID made Cardiac CT & 18F-FDG PET/CT MAJOR criteria -> Paravalvular abscess = Class I URGENT SURGERY (never wait 6 weeks & never implant permanent transvenous leads in active bacteraemia)!',
    commonExaminationTrap:
      'Treating an aortic root abscess medically for 6 weeks or implanting a permanent transvenous pacemaker during active MSSA bacteraemia.',
    guidelineIds: [
      { id: 'duke-iscvid-2023-ie-criteria', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct', 'echo', 'ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0197',
    batchId: 'phase-7a-batch-04',
    title: 'Perioperative cardiovascular medication rules before intermediate-risk non-cardiac surgery',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Perioperative cardiology — beta-blockers, SGLT2 inhibitors, statins, and DAPT timing',
    learningObjective: 'Apply 2022 ESC and 2024 AHA/ACC Perioperative Guidelines regarding continuing chronic beta-blockers/statins, avoiding day-of-surgery beta-blocker initiation (POISE harm), and holding SGLT2 inhibitors 3–4 days pre-operatively.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '69-year-old man with type 2 diabetes, stable coronary artery disease, and hypertension scheduled for elective laparoscopic hemicolectomy in 1 week.',
    medicalHistory: 'Prior LAD drug-eluting stent 2 years ago, type 2 diabetes, LVEF 55%, good functional capacity (>4 METs: climbs two flights of stairs effortlessly). Current medications: aspirin 75 mg, atorvastatin 40 mg, bisoprolol 5 mg, ramipril 5 mg, and empagliflozin 10 mg daily.',
    clinicalExamination: 'BP 128/76 mmHg, HR 62 bpm regular, normal cardiopulmonary examination.',
    clinicalVignette:
      'A 69-year-old man with good functional capacity (>4 METs), type 2 diabetes, and prior LAD DES 2 years ago is evaluated 1 week before elective laparoscopic hemicolectomy (intermediate-risk non-cardiac surgery). He takes aspirin 75 mg, atorvastatin 40 mg, bisoprolol 5 mg, ramipril 5 mg, and empagliflozin 10 mg daily. Under the 2022 ESC Non-Cardiac Surgery Guidelines and 2024 AHA/ACC Perioperative Guidelines, which perioperative medication management plan is completely correct?',
    investigations: [
      { label: 'Pre-operative functional capacity & ECG', value: '>4 METs (climbs 2 flights easily), LVEF 55%, normal resting ECG, prior DES >2 years ago', abnormal: false },
      { label: 'Current medication list', value: 'Aspirin 75 mg, atorvastatin 40 mg, bisoprolol 5 mg, ramipril 5 mg, empagliflozin 10 mg', abnormal: false },
    ],
    options: [
      'Stop his chronic bisoprolol and atorvastatin 5 days before surgery, continue empagliflozin on the morning of surgery, and order routine invasive coronary angiography pre-operatively',
      'CONTINUE his chronic bisoprolol (Class I — never abruptly withdraw chronic beta-blockers, while ALSO recognising that starting de novo high-dose beta-blockers on the day of surgery is Class III HARMFUL per POISE due to stroke and mortality!), CONTINUE atorvastatin (Class I), WITHHOLD empagliflozin (SGLT2 inhibitor) for 3–4 days prior to surgery (Class I — prevents perioperative euglycaemic diabetic ketoacidosis!), consider holding ramipril on the morning of surgery (for HTN without HFrEF, to prevent intraoperative hypotension), and continue aspirin unless extreme surgical bleeding risk mandates brief pause',
      'Double his bisoprolol dose on the morning of surgery to push heart rate below 45 bpm and continue empagliflozin through fasting to control glucose',
      'Perform routine prophylactic pre-operative stress echocardiography and coronary revascularisation despite >4 METs functional capacity and zero ischaemic symptoms',
      'Switch aspirin to therapeutic subcutaneous enoxaparin bridging 7 days before surgery because he received a drug-eluting stent 2 years ago',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Both the 2022 ESC Non-Cardiac Surgery Guidelines and the 2024 AHA/ACC Perioperative Guidelines emphasise five crystal-clear perioperative medication rules: (1) BETA-BLOCKERS: CONTINUE chronic established beta-blockers perioperatively (Class I — abrupt withdrawal causes rebound tachycardia and MI!), whereas starting high-dose DE NOVO beta-blockers on the day of surgery is strictly Class III HARMFUL (POISE trial: cut MI slightly but SIGNIFICANTLY INCREASED stroke [HR 2.17] and all-cause mortality [HR 1.33] via severe hypotension/bradycardia!); (2) STATINS: CONTINUE chronic statins perioperatively (Class I); (3) SGLT2 INHIBITORS (empagliflozin/dapagliflozin/canagliflozin): WITHHOLD 3–4 DAYS BEFORE SURGERY (3 days for empa/dapa/cana; 4 days for ertugliflozin; Class I) because surgical fasting + stress catecholamines + glycosuria precipitate life-threatening perioperative EUGLYCAEMIC DIABETIC KETOACIDOSIS (euDKA with normal blood glucose!); (4) ACEi/ARB: for hypertension WITHOUT HFrEF, consider holding 24 h / morning of surgery to reduce refractory intraoperative hypotension; (5) FUNCTIONAL CAPACITY >4 METs without active unstable cardiac conditions -> proceed directly to intermediate-risk surgery WITHOUT routine pre-operative stress testing or prophylactic coronary revascularisation (CARP trial showed zero benefit!).',
    incorrectOptionExplanations: {
      '0': 'Abruptly stopping chronic beta-blockers causes rebound ischaemia/MI, continuing SGLT2i during surgical fasting risks lethal euglycaemic DKA, and routine pre-op angiography in an asymptomatic >4 METs patient is Class III unnecessary.',
      '2': 'Over-dosing beta-blockers acutely on surgery day causes POISE-like hypotension/stroke, and continuing empagliflozin during fasting risks euDKA.',
      '3': 'Routine non-invasive stress testing or prophylactic PCI in asymptomatic stable patients with >4 METs capacity provides ZERO perioperative benefit (CARP trial; Class III).',
      '4': 'LMWH/heparin bridging NEVER substitutes for antiplatelet therapy and increases surgical bleeding without protecting against stent thrombosis (and for a 2-year-old DES, simple aspirin continuation suffices unless extreme closed-space bleeding risk).',
    },
    pathophysiology:
      'During perioperative fasting and surgical stress, SGLT2 inhibition lowers insulin-to-glucagon ratios and promotes renal ketone reabsorption despite near-normal plasma glucose, triggering severe high-anion-gap euglycaemic ketoacidosis.',
    clinicalReasoning:
      'Memorise the 5 Perioperative Cardio rules: (1) Chronic beta-blocker -> CONTINUE (Class I); Day-of-surgery new beta-blocker -> NEVER (Class III, POISE stroke/death!); (2) Statin -> CONTINUE (Class I); (3) SGLT2i -> STOP 3–4 days pre-op (prevents euglycaemic DKA, Class I!); (4) ACEi/ARB for HTN (no HFrEF) -> consider holding morning of surgery; (5) >4 METs asymptomatic -> NO routine pre-op stress test or prophylactic PCI!',
    clinicalManagementImplications:
      'Provide written day-by-day pre-operative medication instructions (stop empagliflozin 3 days before surgery, hold morning ramipril, take morning bisoprolol + atorvastatin + aspirin with a sip of water) and check post-operative hs-cTn if high-risk (MINS surveillance).',
    examinationPearl:
      'Perioperative rules (ESC 2022 / AHA-ACC 2024): CONTINUE chronic beta-blocker & statin (Class I); NEVER start beta-blocker day of surgery (POISE stroke/death, Class III!); STOP SGLT2i 3–4 days pre-op (euglycaemic DKA!); >4 METs asymptomatic -> NO routine pre-op stress test!',
    commonExaminationTrap:
      'Forgetting to stop SGLT2 inhibitors 3–4 days before surgery (causing euglycaemic DKA) or initiating a de novo beta-blocker on the morning of surgery.',
    guidelineIds: [
      { id: 'esc-2022-noncardiac-surgery', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2024-perioperative', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0198',
    batchId: 'phase-7a-batch-04',
    title: 'Differentiating Type 1 versus Type 2 amiodarone-induced thyrotoxicosis and organ-toxicity surveillance',
    category: 'Cardiovascular pharmacology',
    subcategory: 'Antiarrhythmic drug toxicity — amiodarone thyroid, pulmonary, and hepatic monitoring',
    learningObjective: 'Distinguish Type 1 (iodine-induced synthesis) from Type 2 (destructive thyroiditis) amiodarone-induced thyrotoxicosis using colour-flow Doppler ultrasound and select thionamides versus corticosteroids accordingly.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '67-year-old man on chronic oral amiodarone 200 mg daily for recurrent ventricular tachycardia presenting with weight loss, tremor, and breakthrough ICD shocks.',
    medicalHistory: 'Ischaemic cardiomyopathy (LVEF 33%) with ICD, maintained on amiodarone 200 mg daily for 20 months. No prior history of thyroid nodules or Graves disease. Over 4 weeks developed 5 kg weight loss, heat intolerance, and two appropriate ICD shocks for recurrent VT.',
    clinicalExamination: 'BP 134/78 mmHg, HR 96 bpm, fine hand tremor, normal-sized non-tender thyroid gland without palpable nodules or bruit, no ophthalmopathy.',
    clinicalVignette:
      'A 67-year-old man with ischaemic cardiomyopathy (LVEF 33%) taking chronic amiodarone 200 mg daily for 20 months presents with weight loss, tremor, and breakthrough VT shocks. Routine thyroid function tests reveal suppressed TSH (<0.01 mIU/L) and markedly elevated free T4 (54 pmol/L). TRAb and TPO thyroid antibodies are negative. Thyroid colour-flow Doppler ultrasonography demonstrates a normal-sized homogeneous gland with ABSENT intraparenchymal vascularity (no hyperaemia and no autonomous nodules). Which subtype of amiodarone-induced thyrotoxicosis (AIT) is present, and what is the primary targeted pharmacotherapy?',
    investigations: [
      { label: 'Thyroid biochemistry & antibodies', value: 'TSH <0.01 mIU/L, Free T4 54 pmol/L; TRAb and anti-TPO antibodies negative', abnormal: true },
      { label: 'Thyroid colour-flow Doppler ultrasound', value: 'Normal-sized homogeneous gland with ABSENT vascularity (no nodules, no hypervascularity)', abnormal: true },
    ],
    options: [
      'Type 1 AIT (iodine-induced hyperthyroidism in an autonomous multinodular goitre); treat solely with low-dose levothyroxine',
      'Euthyroid sick syndrome secondary to normal amiodarone 5\'-deiodinase inhibition; reassure without treatment because TSH <0.01 mIU/L is expected on amiodarone',
      'Type 2 amiodarone-induced thyrotoxicosis (destructive follicular thyroiditis in a previously normal gland, classically characterised by negative antibodies and ABSENT vascularity on colour-flow Doppler); treat primarily with oral systemic CORTICOSTEROIDS (e.g., prednisolone 30–40 mg daily tapered over 2–3 months) alongside beta-blocker control and multidisciplinary endocrinology/EP review regarding amiodarone continuation versus withdrawal (recognising that amiodarone\'s 40–60 day half-life means stopping it alone will not rapidly reverse thyrotoxicosis)',
      'Type 2 AIT; treat exclusively with radioactive iodine-131 ablation tomorrow morning',
      'Type 1 AIT; prescribe urgent amiodarone dose doubling to 400 mg daily to block peripheral T4-to-T3 conversion',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Amiodarone is ~37% iodine by weight (a single 200 mg tablet releases ~7 mg free iodine daily — ~50x daily requirements!) and has a massive tissue half-life of 40–60 days. It requires strict baseline + every-6-month monitoring of TSH/FT4 and LFTs (plus baseline PFTs/DLCO & CXR — pulmonary fibrosis is the most fatal toxicity!). When overt thyrotoxicosis occurs (suppressed TSH + elevated FT4/FT3 — NOT to be confused with benign amiodarone-induced mild high-normal FT4 with NORMAL TSH from peripheral 5\'-deiodinase inhibition!), separating AIT Type 1 vs Type 2 is essential: (1) TYPE 1 AIT = Jod-Basedow iodine-driven hormone OVERPRODUCTION in a diseased thyroid (latent Graves disease or autonomous multinodular goitre -> positive TRAb or nodules + INCREASED vascularity on colour-flow Doppler!) -> Treat with THIONAMIDES (high-dose carbimazole/methimazole +/- potassium perchlorate); (2) TYPE 2 AIT = Direct cytotoxic DESTRUCTIVE THYROIDITIS in a previously normal gland (negative antibodies + normal gland + ABSENT vascularity on colour-flow Doppler!) -> Treat with ORAL CORTICOSTEROIDS (prednisolone 30–40 mg/day, tapered slowly over 2–3 months) — thionamides alone do NOT work because preformed hormone is leaking from destroyed follicles! (When mixed/indeterminate in critically ill cardiac patients, combine BOTH prednisolone + thionamides, and consider urgent total thyroidectomy if refractory with life-threatening VT/HF!).',
    incorrectOptionExplanations: {
      '0': 'Type 1 AIT occurs in an abnormal thyroid (nodular goitre/Graves) with INCREASED Doppler vascularity and is treated with thionamides (never levothyroxine, which worsens thyrotoxicosis!).',
      '1': 'Normal amiodarone blockade of peripheral T4->T3 conversion mildly elevates FT4 with a NORMAL (not suppressed <0.01) TSH and normal/low FT3; TSH <0.01 + FT4 54 + tremor/VT is true overt thyrotoxicosis!',
      '3': 'Radioactive iodine-131 uptake is blocked (<1%) by amiodarone\'s massive iodine load and destructive follicle damage, rendering I-131 ineffective in Type 2 AIT.',
      '4': 'Doubling amiodarone worsens toxic iodine exposure and destructive thyroiditis.',
    },
    pathophysiology:
      'Amiodarone and its metabolite desethylamiodarone exert direct lysosomal/cytotoxic injury on thyroid follicular epithelial cells in Type 2 AIT, releasing stored T4/T3 into the circulation without new hormone synthesis or hyperaemic vascularity.',
    clinicalReasoning:
      'Distinguish AIT Type 1 vs Type 2 cleanly on Thyroid Colour-Flow Doppler: Type 1 = Abnormal gland (goitre/Graves) + INCREASED vascularity (new hormone synthesis!) -> THIONAMIDES (carbimazole/methimazole); Type 2 = Normal gland + ABSENT vascularity (destructive leak!) -> ORAL PREDNISOLONE! Also remember: Amiodarone-induced HYPOTHYROIDISM does NOT require stopping amiodarone — simply add levothyroxine!',
    clinicalManagementImplications:
      'Start oral prednisolone 30–40 mg daily with endocrinology co-management, optimise beta-blocker/electrolytes to suppress VT, review whether amiodarone can be transitioned (e.g., to catheter VT ablation) once euthyroid, and monitor closely for relapse during steroid taper.',
    examinationPearl:
      'Amiodarone-induced thyrotoxicosis (AIT): Type 1 = abnormal gland + HIGH Doppler vascularity -> THIONAMIDES; Type 2 = normal gland + ABSENT Doppler vascularity (destructive thyroiditis) -> PREDNISOLONE! (Amiodarone hypothyroidism -> keep amiodarone + add levothyroxine!)',
    commonExaminationTrap:
      'Treating destructive Type 2 AIT (absent Doppler vascularity) with carbimazole monotherapy instead of corticosteroids, or confusing benign amiodarone-elevated FT4 (normal TSH) with overt thyrotoxicosis (suppressed TSH <0.01).',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['guidelines', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0199',
    batchId: 'phase-7a-batch-04',
    title: 'Invasive supine exercise right heart catheterisation to diagnose occult early HFpEF',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Exercise haemodynamics — unmasking elevated filling pressures in HFpEF',
    learningObjective: 'Apply invasive exercise right heart catheterisation diagnostic thresholds (exercise PAWP >=25 mmHg and delta PAWP / delta CO slope >2.0 mmHg/L/min) per Borlaug et al. and HFA-PEFF/ERS consensus to confirm occult HFpEF.',
    difficulty: 'Advanced',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '64-year-old woman with unexplained severe exertional dyspnoea, preserved LVEF (62%), and equivocal resting echocardiography and NT-proBNP.',
    medicalHistory: 'Hypertension, BMI 31.5 kg/m^2, normal spirometry/DLCO, unobstructed coronary arteries on CTCA. Resting TTE shows LVEF 62%, E/e\' 11 (indeterminate), normal TR velocity (2.4 m/s), and resting NT-proBNP 115 pg/mL (HFA-PEFF score 3 — intermediate probability).',
    clinicalExamination: 'BP 134/78 mmHg, HR 70 bpm regular, clinically euvolaemic at rest, clear lungs, no peripheral oedema.',
    clinicalVignette:
      'A 64-year-old woman (BMI 31.5 kg/m^2) with unexplained severe exertional dyspnoea has normal spirometry, unobstructed coronaries, LVEF 62%, indeterminate resting E/e\' of 11, normal resting NT-proBNP of 115 pg/mL, and an intermediate HFA-PEFF score of 3. She undergoes invasive supine bicycle exercise right heart catheterisation to clarify the diagnosis: at REST, her mPAP is 18 mmHg, PAWP is 12 mmHg (normal <15 mmHg), and Fick cardiac output is 5.0 L/min. At peak low-level exercise (40 Watts), her cardiac output rises to 9.0 L/min (+4.0 L/min), mPAP rises to 46 mmHg, and end-expiratory PAWP surges sharply to 29 mmHg (delta PAWP / delta CO slope = [29 - 12] / [9.0 - 5.0] = 4.25 mmHg/L/min). Under the Borlaug et al. invasive exercise studies, ERS Exercise Haemodynamics Statement, and HFA-PEFF Consensus, what is the definitive diagnosis?',
    investigations: [
      { label: 'Resting right heart catheterisation', value: 'mPAP 18 mmHg, PAWP 12 mmHg (<15 mmHg), CO 5.0 L/min (normal at rest)', abnormal: false },
      { label: 'Supine bicycle exercise RHC (40 W)', value: 'PAWP surged to 29 mmHg (>=25 mmHg), mPAP 46 mmHg, CO 9.0 L/min; delta PAWP / delta CO = 4.25 mmHg/L/min (>2.0)', abnormal: true },
    ],
    options: [
      'HFpEF is definitively ruled out because resting PAWP (12 mmHg) and resting NT-proBNP (115 pg/mL) are completely normal',
      'Primary pre-capillary pulmonary arterial hypertension (Group 1 PAH) confirmed by exercise mPAP 46 mmHg; initiate upfront macitentan plus tadalafil',
      'Pure physical deconditioning because healthy adults normally double their PAWP to 30 mmHg during 40 W supine cycling',
      'Confirmed occult/early HFpEF (gold-standard invasive exercise haemodynamic criteria met: supine exercise PAWP >=25 mmHg AND abnormal delta PAWP / delta CO slope >2.0 mmHg/L/min per Borlaug et al. and HFA-PEFF/ERS consensus; normal resting PAWP and low NT-proBNP in obesity NEVER exclude early HFpEF) — initiate Class I SGLT2 inhibitor, targeted obesity/BP management, and structured aerobic exercise training',
      'Constrictive pericarditis definitively proven solely by an exercise PAWP of 29 mmHg',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Many euvolaemic patients with early/obesity-related HFpEF have completely NORMAL resting filling pressures (resting PAWP <15 mmHg) and normal/low resting NT-proBNP (obesity suppresses natriuretic peptides via increased adipocyte clearance and reduced wall stress!) — yet they experience debilitating exertional dyspnoea because their stiff left ventricle cannot accommodate normal exercise-induced venous return! As established in the landmark Borlaug et al. invasive exercise study (Circ Heart Fail 2010), the 2019 HFA-ESC HFpEF Consensus (HFA-PEFF Step 3), and the ERS Exercise Haemodynamics Statement, SUPINE BICYCLE EXERCISE RIGHT HEART CATHETERISATION is the definitive gold standard for equivocal cases: (1) Resting PAWP >=15 mmHg OR (2) Supine exercise PAWP >=25 mmHg (normal adults stay <20–25 mmHg even at high workload!) AND/OR a flow-indexed delta PAWP / delta CO slope >2.0 mmHg/L/min (here 17 / 4.0 = 4.25 mmHg/L/min — more than double normal!) definitively CONFIRMS HFpEF! Notice also the secondary post-capillary mPAP rise (mPAP/CO slope = [46 - 18]/4 = 7.0 mmHg/L/min, driven predominantly by left atrial hypertension PAWP 29 mmHg — NOT Group 1 PAH!).',
    incorrectOptionExplanations: {
      '0': 'Roughly half of ambulatory euvolaemic HFpEF patients have normal resting PAWP <15 mmHg (and obesity lowers NT-proBNP), which is precisely why Borlaug et al. proved invasive exercise haemodynamics are needed to unmask occult HFpEF!',
      '1': 'An exercise PAWP of 29 mmHg proves LEFT-SIDED POST-CAPILLARY (Group 2 HFpEF) hypertension — NOT Group 1 pre-capillary PAH; PAH vasodilators are contraindicated in HFpEF and can trigger pulmonary oedema!',
      '2': 'Healthy individuals show minimal rise in PAWP (<20–25 mmHg, delta PAWP / delta CO slope <2.0 mmHg/L/min) even at high exercise workloads; surging to 29 mmHg at just 40 W is markedly pathological.',
      '4': 'Exercise PAWP >=25 mmHg defines left atrial hypertension (HFpEF), whereas constrictive pericarditis requires respiratory ventricular interdependence (SAI >1.1, steep Y descent, discordant LV/RV systolic pressures).',
    },
    pathophysiology:
      'Steep end-diastolic LV pressure-volume stiffness (Eed) and impaired active relaxation prevent normal diastolic suction during tachycardia/venous return on exertion, driving an abrupt surge in left atrial pressure (PAWP >=25 mmHg) and acute exertional pulmonary venous congestion.',
    clinicalReasoning:
      'Remember the exact invasive HFpEF diagnostic thresholds (Borlaug / HFA-PEFF / ERS): (1) Resting PAWP >=15 mmHg = HFpEF; (2) If resting PAWP <15 mmHg with unexplained dyspnoea -> Supine exercise RHC: Exercise PAWP >=25 mmHg AND/OR delta PAWP / delta CO slope >2.0 mmHg/L/min = GOLD-STANDARD CONFIRMED HFpEF! (Also check exercise PH threshold: delta mPAP / delta CO >3.0 mmHg/L/min!)',
    clinicalManagementImplications:
      'Initiate an SGLT2 inhibitor (Class I), consider obesity-HFpEF incretin therapy (semaglutide/tirzepatide) and/or finerenone, optimise blood pressure, and prescribe supervised aerobic/resistance exercise training.',
    examinationPearl:
      'Occult HFpEF invasive gold standard (Borlaug / HFA-PEFF / ERS): Normal resting PAWP (<15) & normal NT-proBNP (especially in obesity!) do NOT rule out HFpEF -> Supine exercise PAWP >=25 mmHg OR delta PAWP / delta CO slope >2.0 mmHg/L/min CONFIRMS HFpEF!',
    commonExaminationTrap:
      'Ruling out HFpEF because resting PAWP is 12 mmHg and resting NT-proBNP is 115 pg/mL in an obese patient, or misdiagnosing exercise mPAP 46 / PAWP 29 mmHg as Group 1 PAH.',
    guidelineIds: [
      { id: 'hfa-esc-2019-hfpef-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ers-2017-exercise-haemodynamics', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['study-borlaug-2010-exercise-hfpef'],
    relatedModuleLinks: ['haemodynamics', 'echo', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0200',
    batchId: 'phase-7a-batch-04',
    title: 'Cardiac catheterisation oximetry run, Flamm mixed venous formula, and Qp:Qs shunt calculation',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Invasive shunt quantification — oximetry step-up thresholds and Fick Qp:Qs ratio',
    learningObjective: 'Localise an intracardiac left-to-right shunt from a right heart oximetry run, compute mixed venous oxygen saturation via the Flamm formula, and calculate the pulmonary-to-systemic blood flow ratio (Qp:Qs).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '38-year-old woman undergoing diagnostic right heart catheterisation for unexplained right ventricular dilatation and fixed splitting of S2.',
    medicalHistory: 'Mild exertional dyspnoea (NYHA class II). Transthoracic echo showed dilated right atrium and right ventricle (normal LVEF 62%) with suboptimal interatrial septal windows.',
    clinicalExamination: 'BP 118/72 mmHg, HR 72 bpm regular, wide fixed split S2, grade 2/6 pulmonary flow murmur at left upper sternal border.',
    clinicalVignette:
      'A 38-year-old woman with unexplained right ventricular dilatation undergoes a diagnostic right heart catheterisation oximetry run breathing room air. Haemodynamic pressures show normal mPAP (19 mmHg), PAWP 9 mmHg, and PVR 1.2 Wood units. Blood oxygen saturations sampled sequentially across cardiac chambers are: Superior vena cava (SVC) 72%, Inferior vena cava (IVC) 80%, Mid-Right Atrium (RA) 84%, Right Ventricle (RV) 84%, Pulmonary Artery (PA) 84%, and Femoral Artery (SaO2, assumed equal to pulmonary venous SpvO2) 98%. Using the standard Flamm mixed venous formula [SvO2 = (3 x SVC + 1 x IVC) / 4] and the Fick shunt equation [Qp:Qs = (SaO2 - SvO2) / (SpvO2 - SpaO2)], identify the shunt level, exact Qp:Qs ratio, and guideline management.',
    investigations: [
      { label: 'Right heart oximetry run (room air)', value: 'SVC 72%, IVC 80%, RA 84%, RV 84%, PA 84%, Femoral artery (SaO2 = SpvO2) 98%', abnormal: true },
      { label: 'Pulmonary haemodynamics', value: 'mPAP 19 mmHg, PAWP 9 mmHg, PVR 1.2 Wood units (normal)', abnormal: false },
    ],
    options: [
      'Ventricular septal defect (step-up at RV level) with Qp:Qs = 1.2 : 1; conservative observation without intervention',
      'Patent ductus arteriosus (step-up at PA level) with Qp:Qs = 2.4 : 1; refer for surgical ligation',
      'No significant intracardiac shunt because RA, RV, and PA saturations are identical at 84%',
      'Atrial-level left-to-right shunt with mixed venous SvO2 = 76% (simple average) and Qp:Qs = 1.3 : 1; defer closure because Qp:Qs is <1.5',
      'Atrial-level left-to-right shunt (e.g., ASD or anomalous pulmonary venous drainage — marked >=10% O2 saturation step-up from mixed venous SvO2 = [3 x 72 + 80] / 4 = 74% to RA 84%), with Qp:Qs = (98 - 74) / (98 - 84) = 24 / 14 = 1.71 : 1 (>1.5 with RV volume overload and PVR 1.2 WU <3 WU); perform TOE/CMR to define exact anatomy (secundum ASD vs sinus venosus/PAPVR) and proceed with Class I shunt closure (transcatheter device if secundum with suitable rims, surgical repair if sinus venosus/PAPVR)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Step-by-step invasive shunt calculation is a cornerstone cardiology board skill: (1) MIXED VENOUS OXYGEN SATURATION (Flamm formula — weights SVC 3:1 over IVC because high-oxygen renal venous blood inflates IVC saturation): SvO2 = (3 x SVC + 1 x IVC) / 4 = (3 x 72 + 80) / 4 = (216 + 80) / 4 = 296 / 4 = 74%! (2) SHUNT LOCALISATION: Saturation jumps sharply by +10% between mixed venous (74%) / SVC (72%) and the RIGHT ATRIUM (84%) — exceeding the >=7–8% atrial step-up threshold (thresholds: SVC->RA >=7–8% = Atrial shunt [ASD, PAPVR, coronary sinus defect]; RA->RV >=5% = VSD; RV->PA >=5% = PDA). Because RA, RV, and PA stay uniformly 84%, there is NO additional downstream shunt! (3) FICK SHUNT RATIO (notice haemoglobin and VO2 cancel cleanly!): Qp:Qs = (SaO2 - SvO2) / (SpvO2 - SpaO2) = (98 - 74) / (98 - 84) = 24 / 14 = 1.71 : 1! (4) MANAGEMENT (2020 ESC ACHD): RV volume overload + significant left-to-right shunt (Qp:Qs 1.71 > 1.5) + normal PVR 1.2 WU (<3 WU) = Class I indication for defect closure — first defining exact anatomy via TOE/CMR (crucial to exclude superior sinus venosus ASD / partial anomalous pulmonary venous return, which require surgical repair rather than a transcatheter secundum device!).',
    incorrectOptionExplanations: {
      '0': 'The oxygen step-up occurs ALREADY in the Right Atrium (74% -> 84%), NOT between RA and RV (84% -> 84%), and Qp:Qs is 1.71 (not 1.2).',
      '1': 'A PDA causes a step-up between RV and PA (not SVC -> RA), and Qp:Qs is 1.71 (not 2.4).',
      '2': 'Identical 84% saturation across RA, RV, and PA reflects downstream carriage of oxygenated left-to-right shunt blood that ALREADY entered at the right atrial level (step-up from 74% SvO2 to 84% RA)!',
      '3': 'The Flamm formula weights SVC 3:1 over IVC ([3x72 + 80]/4 = 74%, NOT the simple average 76%), AND even with 76%, (98-76)/(98-84) = 22/14 = 1.57 (still >1.5, NOT 1.3!).',
    },
    pathophysiology:
      'High-oxygen pulmonary venous blood (~98% saturated) crossing an atrial septal defect or anomalous pulmonary vein elevates right atrial saturation well above systemic venous return (Flamm SvO2), increasing pulmonary blood flow (Qp) relative to systemic output (Qs) and causing chronic right heart volume overload.',
    clinicalReasoning:
      'Run the 3-step cath oximetry algorithm cleanly: (1) Flamm SvO2 = (3 x SVC + IVC) / 4 (always check SVC->RA >=7–8% = ASD/PAPVR; RA->RV >=5% = VSD; RV->PA >=5% = PDA); (2) Qp:Qs = (SaO2 - SvO2) / (SpvO2 - SpaO2) [assume SpvO2 = SaO2 if SaO2 >=95% on room air, or 98% if desaturated]; (3) Qp:Qs >1.5 + RV volume overload + PVR <3 WU = Class I closure (define anatomy on TOE/CMR to catch sinus venosus/PAPVR)!',
    clinicalManagementImplications:
      'Perform transoesophageal echocardiography and/or cardiac MRI (specifically tracing all four pulmonary veins!) to distinguish device-amenable ostium secundum ASD from surgical sinus venosus ASD or PAPVR prior to Class I closure.',
    examinationPearl:
      'Cath shunt math: Flamm SvO2 = (3 x SVC + IVC) / 4; Qp:Qs = (SaO2 - SvO2) / (SpvO2 - SpaO2)! Step-up thresholds: SVC->RA >=7–8% (ASD/PAPVR), RA->RV >=5% (VSD), RV->PA >=5% (PDA)! Always trace all 4 pulmonary veins on CMR/TOE before closing an atrial shunt!',
    commonExaminationTrap:
      'Taking a simple 50/50 average of SVC and IVC instead of the 3:1 Flamm formula, or missing an atrial-level shunt because RA, RV, and PA are all equally elevated at 84%.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo', 'cmr', 'guidelines'],
  }),
];
