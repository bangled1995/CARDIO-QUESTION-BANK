import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const BATCH_38D_QUESTIONS: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1889',
    batchId: 'phase-7a-batch-38',
    title: 'CMR thresholds for pulmonary valve replacement in asymptomatic repaired tetralogy of Fallot',
    category: 'Adult congenital heart disease',
    subcategory: 'Repaired tetralogy of Fallot',
    learningObjective: 'Apply cardiac MRI volumetric thresholds (RVEDVi >=160 mL/m2 or RVESVi >=80 mL/m2) to time pulmonary valve replacement in asymptomatic repaired TOF with severe pulmonary regurgitation.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '31-year-old man',
    medicalHistory: 'Transannular patch repair of tetralogy of Fallot at age 14 months. Completely asymptomatic, works full time as an architect.',
    clinicalExamination: 'Pulse 68 bpm regular, BP 118/72 mmHg, RV parasternal heave, soft early diastolic decrescendo murmur at left upper sternal border, QRS duration 158 ms (RBBB).',
    clinicalVignette: 'An asymptomatic 31-year-old man with repaired tetralogy of Fallot and severe free pulmonary regurgitation (regurgitant fraction 48%) undergoes serial surveillance cardiac MRI. Over 2 years his indexed RV end-diastolic volume has risen from 144 to 168 mL/m2 and his indexed RV end-systolic volume from 68 to 86 mL/m2, with RVEF 49% and LVEF 58%. There is no residual VSD or significant RVOT obstruction. What is the most appropriate management under ESC 2020 ACHD guidelines?',
    investigations: [
      { label: 'CMR RV volumes & RVEF', value: 'RVEDVi 168 mL/m2 (>=160), RVESVi 86 mL/m2 (>=80), RVEF 49%', abnormal: true },
      { label: 'Pulmonary regurgitant fraction', value: '48% (severe free PR)', abnormal: true },
      { label: '12-lead ECG', value: 'Sinus rhythm, RBBB with QRS 158 ms', abnormal: true }
    ],
    options: [
      'Continue annual CMR surveillance until overt right heart failure symptoms develop',
      'Implant a primary-prevention transvenous ICD immediately without addressing pulmonary regurgitation',
      'Start sildenafil and bosentan to reduce pulmonary regurgitant volume',
      'Refer for pulmonary valve replacement (surgical or transcatheter if anatomically suitable) because progressive RV dilatation exceeds CMR thresholds (RVEDVi >=160 mL/m2 and RVESVi >=80 mL/m2)',
      'Perform prophylactic catheter ablation of the RVOT isthmus alone'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'In repaired tetralogy of Fallot with severe pulmonary regurgitation, waiting for symptoms risks irreversible RV dilatation, fibrosis, and sudden death. ESC 2020 ACHD guidelines recommend pulmonary valve replacement (Class IIa) in asymptomatic patients with severe PR when progressive RV dilatation reaches RVEDVi >=160 mL/m2 and/or RVESVi >=80 mL/m2 (or progressive RV systolic dysfunction, progressive >=moderate TR, RVOT obstruction with RVSP >80 mmHg, or objective exercise decline). Timely PVR before RVESVi exceeds ~80-85 mL/m2 maximises the likelihood of RV volumetric normalisation.',
    incorrectOptionExplanations: {
      '0': 'Deferring PVR once RVEDVi >=160 mL/m2 and RVESVi >=80 mL/m2 markedly lowers the probability of postoperative RV reverse remodelling.',
      '1': 'Primary-prevention ICD without prior VT/syncope is not first-line when haemodynamic unloading by PVR is indicated (although pre-PVR EP risk assessment may be considered if inducible VT/risk factors exist).',
      '2': 'Pulmonary vasodilators do not correct anatomical free pulmonary regurgitation across a transannular patch.',
      '4': 'Catheter ablation does not relieve chronic RV volume overload and is indicated for documented or inducible monomorphic VT (typically mapped across anatomical isthmuses).'
    },
    pathophysiology: 'Transannular patch repair destroys native pulmonary valve competence, exposing the right ventricle to decades of chronic volume overload that drives eccentric dilatation, electromechanical dyssynchrony (QRS prolongation), fibrosis, and macro-re-entrant VT.',
    clinicalReasoning: 'Asymptomatic repaired TOF + severe PR + CMR RVEDVi >=160 mL/m2 and RVESVi >=80 mL/m2 -> Class IIa indication for surgical or transcatheter PVR (and assess QRS >=180 ms, LV dysfunction, and scar/isthmus VT risk).',
    clinicalManagementImplications: 'Evaluate coronary artery proximity to the RVOT (by CT/angiography) if transcatheter PVR is contemplated to prevent coronary compression during balloon/stent deployment.',
    examinationPearl: 'Asymptomatic repaired TOF + severe PR -> PVR triggers (ESC 2020 ACHD Class IIa): RVEDVi >=160 mL/m2 OR RVESVi >=80 mL/m2, progressive RV dysfunction, progressive TR, or exercise decline.',
    commonExaminationTrap: 'Waiting for symptoms or confusing RVESVi >=80 mL/m2 with RVEDVi >=160 mL/m2.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'IIa', levelOfEvidence: 'C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'IIa', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['cmr', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1890',
    batchId: 'phase-7a-batch-38',
    title: 'Contraindications and supportive management in Eisenmenger syndrome',
    category: 'Adult congenital heart disease',
    subcategory: 'Eisenmenger syndrome and cyanotic ACHD',
    learningObjective: 'Recognise strict contraindications to shunt closure and routine phlebotomy in Eisenmenger syndrome, and prioritise iron repletion, air-filtered IV lines, and targeted PAH therapy.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '36-year-old woman',
    medicalHistory: 'Unrepaired large non-restrictive ventricular septal defect with Eisenmenger syndrome. WHO functional class III dyspnoea.',
    clinicalExamination: 'Central cyanosis, digital clubbing, resting SpO2 84% on room air, loud single S2, no VSD murmur.',
    clinicalVignette: 'A 36-year-old woman with Eisenmenger syndrome secondary to a large unrepaired VSD (PVR 16 Wood units, bidirectional/right-to-left shunting, SpO2 84%) attends an ACHD clinic. Her haemoglobin is 198 g/L, haematocrit 0.61 (61%), MCV 74 fL, and serum ferritin 9 ug/L. She has no headache, visual blurring, or hyperviscosity symptoms. Which intervention is strictly CONTRAINDICATED?',
    investigations: [
      { label: 'Haemoglobin / Haematocrit / MCV', value: 'Hb 198 g/L, Hct 61%, MCV 74 fL (microcytic)', abnormal: true },
      { label: 'Serum ferritin', value: '9 ug/L (iron deficiency)', abnormal: true },
      { label: 'Right heart catheterisation', value: 'Systemic PA pressure, PVR 16 WU, right-to-left shunting, SpO2 84%', abnormal: true }
    ],
    options: [
      'Oral or intravenous iron replacement to correct iron-deficient microcytosis',
      'Initiation of targeted PAH therapy starting with an endothelin receptor antagonist (e.g. bosentan)',
      'Using inline air filters on all peripheral and central intravenous lines',
      'Counselling on strict pregnancy avoidance (mWHO class IV) with safe non-oestrogen contraception',
      'Surgical or transcatheter VSD closure and routine prophylactic venesection to lower haematocrit below 55%'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'In established Eisenmenger syndrome (severe irreversible pulmonary vascular disease with PVR >=5-8 WU and right-to-left shunting), defect closure is strictly CONTRAINDICATED (Class III harm) because closing the VSD removes the right-to-left "pop-off" decompressive shunt, causing acute right ventricular failure and death. Likewise, routine prophylactic phlebotomy/venesection is strictly contraindicated: compensatory secondary erythrocytosis preserves tissue oxygen delivery, and unnecessary venesection depletes iron stores, creating rigid microcytic red cells that paradoxically INCREASE hyperviscosity and stroke risk. Phlebotomy is reserved exclusively for moderate-to-severe hyperviscosity symptoms with Hct >65% AFTER excluding dehydration and iron deficiency.',
    incorrectOptionExplanations: {
      '0': 'Iron deficiency (ferritin 9 ug/L, MCV 74 fL) causes rigid microcytic erythrocytes that worsen blood viscosity, exercise capacity, and stroke risk; cautious iron repletion IS indicated.',
      '1': 'Targeted PAH therapy — starting with an endothelin receptor antagonist such as bosentan (BREATHE-5, Class I Level B) — improves exercise capacity and haemodynamics in symptomatic Eisenmenger patients.',
      '2': 'Right-to-left shunting bypasses the pulmonary capillary filter, creating high risk of paradoxical air/thrombus embolism to the brain; inline air filters are mandatory for all IV access.',
      '3': 'Pregnancy in Eisenmenger syndrome carries 30-50% maternal mortality (mWHO Class IV) and is strictly contraindicated.'
    },
    pathophysiology: 'Long-standing systemic-to-pulmonary shunting induces plexiform pulmonary arteriopathy until PVR exceeds systemic vascular resistance, reversing the shunt. The VSD then sustains systemic cardiac output at the expense of hypoxaemia, which physiologically drives erythropoietin-mediated secondary erythrocytosis.',
    clinicalReasoning: 'Eisenmenger syndrome = NEVER close the shunt (Class III) + NEVER perform routine phlebotomy (causes iron deficiency -> rigid microcytes -> stroke) -> treat iron deficiency, use IV air filters, avoid pregnancy, and start bosentan/PDE5i.',
    clinicalManagementImplications: 'Administer controlled iron supplementation until ferritin/TSAT normalise (monitoring Hb to avoid excessive overshoot), initiate bosentan, and avoid dehydration or systemic vasodilating anaesthesia outside specialist ACHD centres.',
    examinationPearl: 'Eisenmenger syndrome Class III harms: (1) Defect closure (removes RV pop-off -> fatal RV failure) and (2) Routine phlebotomy (causes iron-deficient microcytosis -> increases stroke). Treat iron deficiency and start bosentan (BREATHE-5).',
    commonExaminationTrap: 'Ordering phlebotomy for an asymptomatic haematocrit of 61% in cyanotic congenital heart disease, which worsens iron deficiency and hyperviscosity.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'III', levelOfEvidence: 'C' },
      { id: 'esc-ers-2022-ph', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines', 'haemodynamics']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1891',
    batchId: 'phase-7a-batch-38',
    title: 'First-line pharmacotherapy and recurrence prevention in acute idiopathic pericarditis',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Acute and recurrent pericarditis',
    learningObjective: 'Prescribe high-dose NSAID plus 3-month colchicine and exercise restriction as Class I first-line therapy for acute pericarditis while avoiding first-line corticosteroids.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '34-year-old man',
    medicalHistory: 'Previously healthy recreational marathon runner. Viral upper respiratory tract illness 1 week ago.',
    clinicalExamination: 'Afebrile, pulse 88 bpm regular, BP 122/76 mmHg, triphasic pericardial friction rub best heard leaning forward at left sternal edge.',
    clinicalVignette: 'A 34-year-old man presents with 24 hours of sharp pleuritic retrosternal chest pain relieved by sitting forward. ECG demonstrates diffuse concave-upward ST elevation and PR-segment depression across leads I, II, aVF, and V2-V6 with PR elevation in aVR. High-sensitivity troponin T is normal (<14 ng/L), CRP is 46 mg/L, and echocardiography shows a tiny 4 mm pericardial effusion with normal LVEF. What is the most appropriate first-line management?',
    investigations: [
      { label: '12-lead ECG', value: 'Diffuse concave ST elevation and PR depression (PR elevation in aVR)', abnormal: true },
      { label: 'CRP / hs-Troponin T', value: 'CRP 46 mg/L (elevated); hs-cTnT 8 ng/L (normal)', abnormal: true },
      { label: 'Transthoracic echocardiogram', value: '4 mm trace pericardial effusion, normal LVEF 62%, no tamponade', abnormal: false }
    ],
    options: [
      'High-dose NSAID (e.g. ibuprofen 600 mg TDS with gastroprotection, tapered after CRP normalises) PLUS weight-adjusted colchicine for 3 months AND strict exercise restriction until full clinical and CRP resolution',
      'Oral prednisolone 1 mg/kg/day monotherapy for 14 days to induce rapid symptom relief',
      'Aspirin 75 mg daily alone without colchicine because this is his first episode',
      'High-dose ibuprofen for 5 days only with immediate return to marathon training once pain improves',
      'Intravenous anakinra (IL-1 receptor antagonist) as first-line monotherapy for uncomplicated initial acute pericarditis'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'ESC 2025 Myocarditis and Pericarditis guidelines issue a Class I Level A recommendation for a high-dose NSAID (ibuprofen 600 mg q8h or aspirin 750-1000 mg q8h with PPI gastroprotection, guided by symptoms and CRP normalisation before tapering) COMBINED with weight-adjusted colchicine (0.5 mg OD if <70 kg, 0.5 mg BD if >=70 kg) for 3 months in first-episode acute pericarditis. Adding colchicine cuts recurrence rates by ~50% (COPE/ICAP trials). Strict restriction of strenuous physical activity is also mandatory until symptoms resolve and CRP/ECG/echo normalise (minimum 3 months in athletes).',
    incorrectOptionExplanations: {
      '1': 'Corticosteroids (especially high doses) promote viral persistence and dramatically increase the risk of chronic recurrent pericarditis; low-to-moderate dose steroids are reserved strictly as second-line when NSAIDs/colchicine are contraindicated or fail.',
      '2': 'Low-dose antiplatelet aspirin (75 mg) has no anti-inflammatory efficacy in pericarditis, and omitting colchicine doubles recurrence risk.',
      '3': 'Abrupt 5-day NSAID courses without CRP-guided tapering and premature endurance exercise strongly provoke early relapse.',
      '4': 'Anti-IL-1 agents (anakinra, rilonacept) are reserved for corticosteroid-dependent, colchicine-resistant recurrent pericarditis with an inflammatory phenotype, not uncomplicated initial episodes.'
    },
    pathophysiology: 'Acute idiopathic/viral pericarditis is mediated by NLRP3 inflammasome activation and IL-1 release within pericardial mesothelial cells; colchicine concentrates in neutrophils, inhibits tubulin polymerisation, and suppresses NLRP3 inflammasome assembly.',
    clinicalReasoning: 'Uncomplicated first-episode acute pericarditis (no fever >38 C, no large effusion/tamponade, normal troponin) -> outpatient high-dose NSAID (tapered by CRP) + 3 months colchicine + PPI + exercise restriction. Never start steroids first-line.',
    clinicalManagementImplications: 'Monitor CRP weekly until normalised before tapering the NSAID over 1-2 weeks, complete the full 3-month colchicine course, and forbid competitive/endurance training until complete inflammatory resolution.',
    examinationPearl: 'First-episode acute pericarditis = High-dose NSAID (taper by CRP) + Colchicine x 3 months (Class I Level A) + exercise restriction. Corticosteroids are NOT first-line (they drive recurrence).',
    commonExaminationTrap: 'Prescribing prednisolone first-line for uncomplicated viral/idiopathic pericarditis or stopping colchicine after 2 weeks instead of 3 months.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'I', levelOfEvidence: 'A' }
    ],
    relatedModuleLinks: ['ecg', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1892',
    batchId: 'phase-7a-batch-38',
    title: 'Elective surgical threshold for sporadic degenerative ascending thoracic aortic aneurysm',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Thoracic aortic aneurysms',
    learningObjective: 'Differentiate elective surgical diameter thresholds across sporadic tricuspid ascending aneurysms (>=55 mm), bicuspid aortopathy, and Marfan/heritable thoracic aortic diseases.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '64-year-old man',
    medicalHistory: 'Hypertension treated with losartan and amlodipine. No family history of aortic dissection, normal tricuspid aortic valve, no connective tissue disorder.',
    clinicalExamination: 'Asymptomatic. BP 124/74 mmHg, pulse 64 bpm regular, no aortic regurgitation murmur.',
    clinicalVignette: 'A 64-year-old asymptomatic man with a normal tricuspid aortic valve and no family history of aortic disease undergoes ECG-gated CT aortography for surveillance of an ascending thoracic aortic aneurysm. The maximal true cross-sectional diameter of the tubular ascending aorta has increased from 52 mm two years ago to 56 mm today. The aortic valve functions normally with trace regurgitation. What is the most appropriate management?',
    investigations: [
      { label: 'ECG-gated CT aortogram', value: 'Tubular ascending aorta maximal diameter 56 mm (was 52 mm 2 years ago)', abnormal: true },
      { label: 'Aortic valve morphology', value: 'Normal tricuspid aortic valve, trace AR, normal root (41 mm)', abnormal: false }
    ],
    options: [
      'Continue annual CT surveillance until diameter reaches 60 mm because he has a tricuspid aortic valve',
      'Refer for elective surgical replacement of the ascending thoracic aorta (Class I indication at >=55 mm)',
      'Perform thoracic endovascular aortic repair (TEVAR) as first-line over open surgery in the ascending aorta',
      'Switch losartan to hydralazine monotherapy to reduce aortic wall shear stress',
      'No intervention is warranted unless he develops severe aortic regurgitation or chest pain'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'In sporadic degenerative ascending thoracic aortic aneurysms with a normal tricuspid aortic valve and no heritable aortopathy, the risk of acute type A aortic dissection and rupture increases sharply ("hinge point") around 55-60 mm. Both ESC 2024 PAAD and ACC/AHA 2022 Aortic guidelines assign a Class I recommendation for elective open surgical replacement of the ascending aorta once maximal diameter reaches >=55 mm (and lower thresholds in heritable diseases such as >=50 mm in Marfan syndrome, >=45 mm in Marfan with risk factors or TGFBR1/2 Loeys-Dietz, and >=50-55 mm in bicuspid aortic valve depending on risk factors/surgery).',
    incorrectOptionExplanations: {
      '0': 'Waiting until 60 mm applies to descending thoracic aortic aneurysms (>=55-60 mm), NOT the ascending aorta where >=55 mm is the established Class I surgical threshold.',
      '2': 'Open surgical repair remains the Class I standard for ascending thoracic aortic aneurysms in operable patients; ascending TEVAR is investigational/bailout only in prohibitive-risk patients.',
      '3': 'Direct vasodilators like hydralazine provoke reflex tachycardia and increased dP/dt wall shear stress; beta-blockers and ARBs are preferred.',
      '4': 'Symptoms in a thoracic aortic aneurysm often herald impending rupture or acute dissection; prophylactic elective repair at >=55 mm is performed specifically while asymptomatic.'
    },
    pathophysiology: 'By the Law of Laplace (wall tension proportional to pressure x radius / wall thickness), progressive ascending aortic dilatation accelerates medial elastic lamina degeneration and exponentially increases dissection risk beyond 55 mm.',
    clinicalReasoning: 'Asymptomatic sporadic tricuspid ascending aortic aneurysm >=55 mm -> Class I elective open surgical replacement (remember: >=55 mm sporadic ascending; >=50 mm Marfan / BAV with risk factors; >=45 mm Marfan with risk factors or concomitant AVR).',
    clinicalManagementImplications: 'Maintain strict blood pressure control (<130/80 mmHg), avoid heavy isometric weightlifting, and perform preoperative coronary evaluation prior to elective ascending aortic replacement.',
    examinationPearl: 'Ascending aortic aneurysm Class I surgical cut-offs: Sporadic tricuspid >=55 mm; Marfan >=50 mm (>=45 mm with risk factors); Concomitant valve surgery >=45 mm; Rapid growth >=3-5 mm/year.',
    commonExaminationTrap: 'Applying the 60 mm descending aortic threshold to the ascending aorta, or recommending TEVAR as first-line for an operable ascending aneurysm.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['ct', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1893',
    batchId: 'phase-7a-batch-38',
    title: 'Dual-pathway antithrombotic therapy in symptomatic peripheral artery disease (COMPASS / VOYAGER PAD)',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Lower extremity peripheral artery disease',
    learningObjective: 'Select low-dose rivaroxaban 2.5 mg twice daily plus aspirin 75-100 mg daily to reduce both MACE and major adverse limb events (MALE) in symptomatic PAD without high bleeding risk.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '65-year-old man',
    medicalHistory: 'Ex-smoker with type 2 diabetes and severe intermittent claudication who underwent successful femoropopliteal endovascular revascularisation 1 week ago. No prior major bleeding, normal renal function (eGFR 78), no atrial fibrillation.',
    clinicalExamination: 'Palpable bilateral femoral and popliteal pulses, warm foot, ABI improved from 0.52 to 0.88.',
    clinicalVignette: 'A 65-year-old man with diabetes and symptomatic lower-extremity PAD recently underwent uncomplicated femoropopliteal endovascular revascularisation. He is already taking atorvastatin 80 mg daily, metformin, and ramipril. He has no atrial fibrillation, normal renal function (eGFR 78 mL/min), and low bleeding risk. Which long-term antithrombotic regimen is supported by COMPASS and VOYAGER PAD (ESC 2024 PAAD Class IIa) to reduce both major cardiovascular events and acute limb ischaemia/amputation?',
    investigations: [
      { label: 'Post-revascularisation ABI', value: '0.88 (improved from 0.52)', abnormal: false },
      { label: 'eGFR & Bleeding risk', value: 'eGFR 78 mL/min/1.73 m2; low bleeding risk, Hb 142 g/L', abnormal: false }
    ],
    options: [
      'Full-dose warfarin targeting INR 2.0-3.0 plus aspirin indefinitely',
      'Full-dose apixaban 5 mg twice daily monotherapy',
      'Dual-pathway inhibition with low-dose rivaroxaban 2.5 mg twice daily plus aspirin 75-100 mg daily',
      'No antithrombotic therapy because his ABI has normalised after revascularisation',
      'Full-dose rivaroxaban 20 mg once daily plus clopidogrel indefinitely'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'In both COMPASS (stable symptomatic PAD/polyvascular disease) and VOYAGER PAD (following lower-extremity surgical or endovascular revascularisation), dual-pathway inhibition with vascular-dose rivaroxaban 2.5 mg twice daily PLUS low-dose aspirin 75-100 mg daily significantly reduced the composite of cardiovascular death, MI, stroke, acute limb ischaemia, and major amputation (MALE) compared with aspirin alone, with a favourable net clinical benefit in patients without high bleeding risk. ESC 2024 PAAD guidelines give rivaroxaban 2.5 mg BD + aspirin a Class IIa Level A/B recommendation in high-ischaemic-risk symptomatic PAD and post-revascularisation PAD without high bleeding risk.',
    incorrectOptionExplanations: {
      '0': 'Full-dose warfarin plus aspirin in PAD (WAVE trial) did not reduce ischaemic events while tripling life-threatening haemorrhage (Class III).',
      '1': 'Full-dose DOAC monotherapy is not indicated for PAD without concomitant atrial fibrillation or venous thromboembolism.',
      '3': 'All symptomatic PAD patients require lifelong antithrombotic therapy and aggressive LDL-C lowering (<1.4 mmol/L) regardless of post-revascularisation ABI improvement.',
      '4': 'Full-dose rivaroxaban 20 mg OD + clopidogrel carries excessive bleeding risk; the evidence-based vascular dose is rivaroxaban 2.5 mg TWICE daily plus aspirin.'
    },
    pathophysiology: 'Peripheral arterial atherothrombosis is driven synergistically by platelet activation (COX-1/thromboxane A2) and thrombin generation (Factor Xa); low-dose Factor Xa inhibition combined with aspirin suppresses thrombin-mediated microvascular and conduit thrombosis without full anticoagulation bleeding penalties.',
    clinicalReasoning: 'Symptomatic PAD or post-revascularisation PAD + high ischaemic risk (diabetes, polyvascular disease) + low bleeding risk -> vascular-dose rivaroxaban 2.5 mg BD + aspirin 75-100 mg OD (COMPASS / VOYAGER PAD) alongside high-intensity statin targeting LDL-C <1.4 mmol/L and supervised exercise.',
    clinicalManagementImplications: 'Avoid dual-pathway inhibition in patients with high bleeding risk, prior intracranial haemorrhage, recent ischaemic stroke (<1 month), or CrCl <15 mL/min; note short-term clopidogrel (<=1-6 months) may be combined transiently post-stenting per VOYAGER PAD.',
    examinationPearl: 'Symptomatic or post-revascularisation PAD (non-HBR): Vascular-dose rivaroxaban 2.5 mg BD + aspirin 75-100 mg OD (COMPASS & VOYAGER PAD) lowers BOTH MACE and major adverse limb events (acute limb ischaemia/amputation).',
    commonExaminationTrap: 'Prescribing AF-dose rivaroxaban 20 mg OD or full-dose warfarin + aspirin (WAVE trial harm) instead of the vascular dose 2.5 mg BD.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'IIa', levelOfEvidence: 'A' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1894',
    batchId: 'phase-7a-batch-38',
    title: 'Pharmacotherapy and subsequent pregnancy counselling in peripartum cardiomyopathy',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Peripartum cardiomyopathy',
    learningObjective: 'Manage peripartum cardiomyopathy safely during pregnancy vs postpartum lactation and apply persistent LVEF <50% criteria when counselling about future pregnancies.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '31-year-old woman',
    medicalHistory: 'Gravida 1 para 0 at 35 weeks gestation with twin pregnancy and gestational hypertension. No prior cardiac disease.',
    clinicalExamination: 'Orthopnoea, pulse 108 bpm regular, BP 136/86 mmHg, elevated JVP, S3 gallop, bibasal crackles, bilateral pitting leg oedema.',
    clinicalVignette: 'A 31-year-old woman at 35 weeks of a twin pregnancy presents with acute orthopnoea and pulmonary oedema. Echocardiography reveals newly dilated left ventricle with LVEF 32% and moderate functional mitral regurgitation, confirming peripartum cardiomyopathy (PPCM). The fetus is stable on cardiotocography. Which initial pharmacotherapy regimen is SAFE and appropriate BEFORE delivery?',
    investigations: [
      { label: 'Transthoracic echocardiogram', value: 'LVEDD 59 mm, LVEF 32%, moderate functional MR, no LV thrombus', abnormal: true },
      { label: 'NT-proBNP', value: '3,450 pg/mL', abnormal: true },
      { label: 'Obstetric status', value: '35 weeks viable twin gestation, reassuring CTG', abnormal: false }
    ],
    options: [
      'Sacubitril/valsartan, spironolactone, dapagliflozin, and furosemide immediately',
      'Ramipril, atenolol, and eplerenone immediately',
      'Warfarin targeting INR 2.5-3.0 plus losartan',
      'Intravenous/oral loop diuretics (furosemide), hydralazine plus nitrates for afterload reduction, and a beta-1-selective beta-blocker (e.g. metoprolol) once euvolaemic, with prophylactic LMWH anticoagulation given LVEF <=35%',
      'High-dose intravenous bromocriptine 5 mg twice daily started antenatally while pregnant'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Peripartum cardiomyopathy (PPCM) presents with HF and LVEF <45% toward the end of pregnancy or in the months following delivery in the absence of another cause. BEFORE delivery, ACE inhibitors, ARBs, ARNIs (fetotoxic — renal dysgenesis, oligohydramnios), MRAs (spironolactone anti-androgenic), SGLT2 inhibitors, and ivabradine are CONTRAINDICATED. Safe antenatal HFrEF therapy comprises loop diuretics (furosemide) for congestion, hydralazine + nitrates for afterload unloading, a beta-1-selective beta-blocker (metoprolol or bisoprolol — avoiding atenolol which causes fetal growth restriction) once stabilised, and prophylactic/therapeutic LMWH anticoagulation given high thromboembolic risk when LVEF <=35%. Full quadruple GDMT is initiated postpartum (with enalapril/captopril safe during breastfeeding; bromocriptine + anticoagulation may be considered postpartum per BOARD framework).',
    incorrectOptionExplanations: {
      '0': 'ARNI (sacubitril/valsartan), spironolactone, and SGLT2 inhibitors are strictly contraindicated during pregnancy due to fetal toxicity and lack of safety data.',
      '1': 'ACE inhibitors (ramipril) cause fetal renal failure/oligohydramnios, atenolol is linked to fetal growth restriction, and eplerenone is avoided in pregnancy.',
      '2': 'ARBs (losartan) are teratogenic/fetotoxic in pregnancy, and warfarin crosses the placenta (carrying fetal haemorrhage risk near delivery at 35 weeks).',
      '4': 'Bromocriptine is strictly a POSTPARTUM adjunct (suppressing prolactin/16-kDa prolactin fragment cleavage alongside mandatory anticoagulation) and is NOT given antenatally.'
    },
    pathophysiology: 'PPCM involves a "two-hit" vascular-hormonal mechanism: oxidative stress cleaves 23-kDa prolactin into an anti-angiogenic, pro-apoptotic 16-kDa fragment alongside placental sFlt-1 excess in genetically predisposed women (e.g. TTN truncating variants).',
    clinicalReasoning: 'Antenatal PPCM (35 weeks, LVEF 32%) -> safe vasodilator (hydralazine + nitrates) + loop diuretic + beta-1 selective BB (metoprolol) + LMWH (LVEF <=35%) + Pregnancy Heart Team delivery planning. Postpartum -> full GDMT (and counsel against future pregnancy if LVEF remains <50%).',
    clinicalManagementImplications: 'Convene a Pregnancy Heart Team (cardiology, obstetrics, anaesthetics) to plan timing/mode of delivery; after delivery initiate full GDMT and counsel that persistent LVEF <50% carries >30-50% relapse risk and significant maternal mortality in any subsequent pregnancy.',
    examinationPearl: 'Antenatal PPCM safe drugs: Furosemide + Hydralazine/Nitrates + Metoprolol + LMWH (if LVEF <=35%). NEVER give ACEi/ARB/ARNI/MRA/SGLT2i or atenolol during pregnancy. Persistent LVEF <50% = strong advice against subsequent pregnancy.',
    commonExaminationTrap: 'Starting ACE inhibitors, ARNI, or spironolactone before delivery in a 35-week pregnant woman with PPCM.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'I', levelOfEvidence: 'C' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'I', levelOfEvidence: 'C' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1895',
    batchId: 'phase-7a-batch-38',
    title: 'Immediate emergency management of suspected immune checkpoint inhibitor myocarditis',
    category: 'Cardio-oncology',
    subcategory: 'Immune checkpoint inhibitor cardiotoxicity',
    learningObjective: 'Recognise the fulminant presentation and myositis/myasthenia overlap of ICI myocarditis and initiate immediate ICI cessation plus high-dose IV methylprednisolone without awaiting biopsy.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '63-year-old man',
    medicalHistory: 'Metastatic melanoma started on combination ipilimumab (anti-CTLA-4) plus nivolumab (anti-PD-1) 24 days ago.',
    clinicalExamination: 'Diplopia, bilateral ptosis, proximal muscle weakness, dyspnoea. Pulse 48 bpm, BP 102/64 mmHg, clear lungs.',
    clinicalVignette: 'A 63-year-old man receiving ipilimumab plus nivolumab for metastatic melanoma presents 24 days after cycle 1 with acute dyspnoea, proximal myalgia, and diplopia. ECG demonstrates new complete right bundle branch block with Mobitz type II AV block. High-sensitivity troponin I is 4,800 ng/L, creatine kinase is 6,200 U/L, and bedside echocardiography shows LVEF 54%. Urgent coronary angiography excludes obstructive CAD. What is the single most critical immediate step?',
    investigations: [
      { label: 'hs-Troponin I & Creatine kinase', value: 'hs-cTnI 4,800 ng/L; CK 6,200 U/L (myocarditis-myositis-myasthenia overlap)', abnormal: true },
      { label: '12-lead ECG', value: 'New RBBB with intermittent Mobitz type II AV block', abnormal: true },
      { label: 'Coronary angiography & TTE', value: 'Unobstructed coronary arteries; preserved LVEF 54%', abnormal: false }
    ],
    options: [
      'Continue nivolumab alone at half dose because LVEF is still preserved at 54%',
      'Withhold corticosteroids for 5 days until cardiac MRI and endomyocardial biopsy confirm lymphocytic infiltration',
      'Start oral ibuprofen and colchicine for 3 months as standard viral myopericarditis',
      'Administer oral prednisolone 20 mg daily as an outpatient and recheck troponin in 2 weeks',
      'Immediately interrupt immune checkpoint inhibitor therapy, admit to CCU with continuous telemetry/pacing backup, and administer high-dose intravenous methylprednisolone 500-1,000 mg daily immediately'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Immune checkpoint inhibitor (ICI) myocarditis — especially with dual anti-CTLA-4 + anti-PD-1 therapy — typically presents early (median ~30 days), frequently preserves LVEF (~50% of cases!), overlaps with skeletal myositis and myasthenia gravis ("triple M" syndrome), and carries a 25-50% fatality rate from malignant conduction block/arrhythmias and cardiogenic shock. ESC 2022 Cardio-Oncology guidelines issue a Class I recommendation to IMMEDIATELY interrupt ICI therapy, institute continuous ECG/CCU monitoring, and administer high-dose intravenous methylprednisolone (500-1,000 mg IV daily for 3-5 days) WITHOUT delaying for CMR or endomyocardial biopsy. Early steroid administration within 24 hours dramatically lowers MACE and mortality; steroid-refractory cases escalate rapidly to abatacept, mycophenolate, ruxolitinib, or IVIG/plasmapheresis.',
    incorrectOptionExplanations: {
      '0': 'Preserved LVEF (~50% of ICI myocarditis cases) does NOT indicate benign disease; fulminant conduction block and sudden death occur even with normal LVEF, and ICI must be halted immediately.',
      '1': 'Delaying IV pulse corticosteroids beyond 24 hours to await biopsy or CMR sharply increases mortality in ICI myocarditis.',
      '2': 'NSAIDs and colchicine do not suppress T-cell-mediated autoimmune ICI myocarditis.',
      '3': 'Low-dose oral prednisolone (20 mg) is grossly inadequate for acute ICI myocarditis and outpatient observation is unsafe given high-grade AV block.'
    },
    pathophysiology: 'CTLA-4 and PD-1 blockade unleashes autoreactive CD4+/CD8+ T lymphocytes targeting shared cardiac/skeletal muscle antigens (such as alpha-myosin), causing severe necrotising myocarditis, conduction system infiltration, and overlapping myositis/myasthenia.',
    clinicalReasoning: 'Early post-ICI (especially dual CTLA-4/PD-1) + high troponin + conduction block + myositis/ptosis ("triple M" overlap) + clean coronaries = fulminant ICI myocarditis -> STOP ICI + CCU monitoring + IMMEDIATE IV methylprednisolone 500-1000 mg/day (do NOT wait for CMR/biopsy or be falsely reassured by LVEF 54%).',
    clinicalManagementImplications: 'Monitor troponin daily; if troponin fails to fall by >=50% within 24-72 hours or clinical/arrhythmic instability persists, classify as steroid-refractory and escalate immediately to second-line immunosuppression (e.g. abatacept/MMF/IVIG) in a cardio-oncology MDT.',
    examinationPearl: 'ICI myocarditis: early (~30 days), highest with dual CTLA-4 + PD-1, ~50% have NORMAL LVEF, watch for Myocarditis-Myositis-Myasthenia ("Triple M"). STOP ICI + IMMEDIATE IV methylprednisolone 500-1000 mg/day without awaiting biopsy.',
    commonExaminationTrap: 'Being falsely reassured by preserved LVEF 54% or delaying IV pulse methylprednisolone while waiting for CMR or endomyocardial biopsy.',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'I', levelOfEvidence: 'C' },
      { id: 'esc-2025-myo-peri', recommendationClass: 'I', levelOfEvidence: 'C' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1896',
    batchId: 'phase-7a-batch-38',
    title: 'Eligibility criteria for partial oral antibiotic step-down in left-sided infective endocarditis (POET)',
    category: 'Infective endocarditis',
    subcategory: 'Antimicrobial management and POET criteria',
    learningObjective: 'Apply POET trial and ESC 2023 Infective Endocarditis criteria to identify clinically stable patients eligible for step-down to dual oral antibiotic therapy.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '60-year-old man',
    medicalHistory: 'Native mitral valve infective endocarditis caused by penicillin-susceptible Streptococcus gallolyticus. Treated with 14 days of intravenous benzylpenicillin plus gentamicin.',
    clinicalExamination: 'Afebrile for 10 days, haemodynamically stable, no heart failure, no focal neurological deficit, normal GI absorption.',
    clinicalVignette: 'A 60-year-old man with native mitral valve infective endocarditis caused by Streptococcus gallolyticus has completed 14 days of appropriate intravenous antimicrobial therapy. He has been afebrile for 10 days, his blood cultures cleared on day 2, CRP has fallen from 140 to 16 mg/L, and repeat transoesophageal echocardiography shows a shrinking 5 mm vegetation with mild MR and NO paravalvular abscess or surgical indication. Which discharge strategy is supported by the POET trial and ESC 2023 Infective Endocarditis guidelines?',
    investigations: [
      { label: 'Causative organism', value: 'Penicillin-susceptible Streptococcus gallolyticus (blood cultures negative x 12 days)', abnormal: false },
      { label: 'Repeat TOE (day 14)', value: 'Shrinking 5 mm mitral vegetation, mild MR, no abscess or leaflet perforation', abnormal: false },
      { label: 'Inflammatory markers', value: 'CRP fallen from 140 to 16 mg/L, WBC 7.4 x 10^9/L, afebrile 10 days', abnormal: false }
    ],
    options: [
      'Transition to a guideline-specified combination of two oral antibiotics (e.g. amoxicillin plus rifampicin or moxifloxacin) to complete the remaining antimicrobial course with close outpatient follow-up',
      'Discontinue all antibiotics immediately at day 14 because blood cultures have cleared',
      'Keep him hospitalised for the full 6 weeks of intravenous therapy because oral antibiotics are always contraindicated in left-sided endocarditis',
      'Switch to oral doxycycline monotherapy for 2 weeks',
      'Perform urgent prophylactic mitral valve replacement before considering outpatient therapy'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'The landmark POET randomised trial (and its 5-year follow-up) demonstrated that in clinically stable patients with left-sided infective endocarditis caused by Streptococcus species, Enterococcus faecalis, Staphylococcus aureus, or coagulase-negative staphylococci who have received >=10 days of appropriate IV antibiotics (>=7 days post-surgery), are afebrile for >=2 days, have falling CRP (<25% of peak or <20 mg/L) and WBC <15, have reliable GI absorption, and have a pre-switch TOE excluding abscess or surgical indications, switching to a DUAL oral antibiotic regimen (two agents with different mechanisms to prevent resistance/malabsorption) is non-inferior to continued IV therapy (ESC 2023 IE Class IIa Level A).',
    incorrectOptionExplanations: {
      '1': 'Stopping antibiotics at day 14 before completing the standard 4-week regimen risks high relapse rates.',
      '2': 'ESC 2023 guidelines specifically incorporate OPAT and POET partial-oral step-down (Class IIa Level A) after day 10 in rigorously stabilised patients, shortening hospital stay and catheter complications.',
      '3': 'POET mandated TWO active oral agents with distinct mechanisms/pharmacokinetics — oral monotherapy is not recommended.',
      '4': 'There is no surgical indication (mild MR, small shrinking 5 mm vegetation, controlled infection, no abscess or recurrent emboli).'
    },
    pathophysiology: 'Once the initial 10+ days of bactericidal IV therapy sterilises the bloodstream and markedly reduces bacterial inoculum inside fibrin-platelet vegetations, high-bioavailability dual oral combinations sustain supra-MIC tissue concentrations to eradicate residual organisms.',
    clinicalReasoning: 'Verify all POET stability gates: >=10 days IV, eligible pathogen (Strep / E. faecalis / S. aureus / CoNS), afebrile >=2 days, falling CRP/WBC, repeat TOE excluding abscess/surgical need, intact GI absorption -> dual oral step-down + outpatient review (plus colonoscopy for S. gallolyticus!).',
    clinicalManagementImplications: 'Arrange an outpatient colonoscopy because Streptococcus gallolyticus (formerly S. bovis) endocarditis has a strong association with occult colorectal neoplasia.',
    examinationPearl: 'POET step-down criteria (ESC 2023 IE Class IIa): >=10 days IV, eligible organism (Strep/E. faecalis/S. aureus/CoNS), stable/afebrile, falling CRP, repeat TOE rules out abscess/surgery -> DUAL oral antibiotics. Bonus: S. gallolyticus = ALWAYS do colonoscopy!',
    commonExaminationTrap: 'Believing oral antibiotics are never permissible in left-sided IE, or prescribing oral monotherapy instead of a POET-validated dual oral regimen.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'IIa', levelOfEvidence: 'A' }
    ],
    trialIds: ['trial-poet'],
    relatedModuleLinks: ['echo', 'qbank', 'trials', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1897',
    batchId: 'phase-7a-batch-38',
    title: 'Temporary mechanical circulatory support selection in STEMI-related cardiogenic shock (DanGer Shock vs ECLS-SHOCK / IABP-SHOCK II)',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Cardiogenic shock and mechanical circulatory support',
    learningObjective: 'Synthesise modern randomised trials of mechanical circulatory support in AMI cardiogenic shock (IABP-SHOCK II, ECLS-SHOCK, and DanGer Shock) to guide device selection.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 100,
    patientDemographics: '62-year-old man',
    medicalHistory: 'Presented 2 hours after onset of anterior STEMI without out-of-hospital cardiac arrest. Awake and oriented on arrival.',
    clinicalExamination: 'Cool mottled extremities, BP 82/54 mmHg on noradrenaline 0.25 mcg/kg/min, HR 116 bpm, SpO2 94% on 6 L/min O2, bibasal crackles.',
    clinicalVignette: 'A 62-year-old awake man without prior cardiac arrest presents with an acute anterior STEMI and SCAI stage C-D cardiogenic shock (BP 82/54 mmHg on noradrenaline, arterial lactate 4.8 mmol/L, LVEF 24%, no severe aortic regurgitation, no LV thrombus). Emergent culprit-only proximal LAD PCI is being performed. Which temporary mechanical circulatory support (MCS) strategy is the ONLY device shown in a contemporary randomised controlled trial to reduce 180-day all-cause mortality in this specific non-comatose STEMI cardiogenic shock population?',
    investigations: [
      { label: 'Haemodynamics & Lactate', value: 'BP 82/54 mmHg on noradrenaline, lactate 4.8 mmol/L (SCAI stage C-D)', abnormal: true },
      { label: 'Bedside TTE', value: 'LVEF 24%, akinetic anterior wall, no LV thrombus, trace AR', abnormal: true },
      { label: 'Neurological status', value: 'Awake, GCS 15, no out-of-hospital cardiac arrest', abnormal: false }
    ],
    options: [
      'Routine intra-aortic balloon pump (IABP) insertion',
      'Microaxial transvalvular left ventricular flow pump (Impella CP) alongside standard care, balancing survival benefit against vascular bleeding, limb ischaemia, and renal replacement risks',
      'Routine upfront veno-arterial ECMO (VA-ECMO) in all AMI cardiogenic shock patients regardless of lactate',
      'Immediate surgical implantation of a permanent HeartMate 3 LVAD in the catheterisation laboratory',
      'Simultaneous multivessel PCI of all non-culprit chronic stenoses plus IABP'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'In DanGer Shock (NEJM 2024), routine implantation of a microaxial transvalvular flow pump (Impella CP) in strictly selected non-comatose STEMI-related cardiogenic shock patients (lactate >=2.5 mmol/L, LVEF <45%, excluding comatose OHCA patients and RV failure) reduced 180-day all-cause mortality from 58.5% to 45.8% (absolute risk reduction 12.7%, NNT ~8), albeit with higher rates of major bleeding, limb ischaemia, sepsis, and renal replacement therapy. By contrast, both IABP-SHOCK II (routine IABP) and ECLS-SHOCK (routine VA-ECMO) showed NO mortality reduction in AMI cardiogenic shock (ESC 2023 ACS gives routine IABP Class III).',
    incorrectOptionExplanations: {
      '0': 'IABP-SHOCK II showed zero reduction in 30-day, 1-year, or 6-year mortality with routine IABP in AMI cardiogenic shock without mechanical complications (ESC Class III).',
      '2': 'ECLS-SHOCK (2023) demonstrated no 30-day survival benefit from routine early VA-ECMO in AMI cardiogenic shock while significantly increasing major bleeding and peripheral vascular complications (and increasing LV afterload).',
      '3': 'Durable LVADs are not implanted emergently during acute STEMI; temporary MCS bridges acute recovery or durable-therapy evaluation.',
      '4': 'CULPRIT-SHOCK proved that immediate multivessel PCI in AMI cardiogenic shock INCREASES 30-day mortality/renal failure compared with culprit-lesion-only PCI (Class III for immediate non-culprit PCI).'
    },
    pathophysiology: 'A transvalvular microaxial flow pump continuously aspirates blood from the left ventricle into the ascending aorta, simultaneously augmenting systemic perfusion AND directly unloading LV end-diastolic volume/pressure and myocardial oxygen demand — unlike VA-ECMO which increases LV afterload.',
    clinicalReasoning: 'Non-comatose STEMI cardiogenic shock (lactate >=2.5, LVEF <45%, no OHCA coma, no severe AR/LV thrombus) -> culprit-only PCI (CULPRIT-SHOCK) + consider microaxial flow pump (DanGer Shock, upgraded in ACC/AHA 2025 ACS Class IIa) with strict vascular/limb/renal surveillance.',
    clinicalManagementImplications: 'Screen for contraindications (LV thrombus, severe AR, mechanical aortic valve, severe iliofemoral PAD) and institute meticulous large-bore vascular access protocols and distal limb perfusion monitoring.',
    examinationPearl: 'AMI Cardiogenic Shock RCT triad: IABP-SHOCK II = neutral (Class III routine); ECLS-SHOCK (VA-ECMO) = neutral + more bleeding; DanGer Shock (Impella CP in non-comatose STEMI shock) = 12.7% lower 180-day mortality (more bleeding/limb ischaemia/RRT). Also CULPRIT-SHOCK = culprit-only PCI!',
    commonExaminationTrap: 'Selecting routine IABP or routine upfront VA-ECMO as survival-improving therapies in AMI cardiogenic shock without mechanical complications.',
    guidelineIds: [
      { id: 'acc-aha-2025-acs', recommendationClass: 'IIa', levelOfEvidence: 'B' },
      { id: 'scai-2022-shock-classification', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'ishlt-2023-mcs-guidelines', recommendationClass: 'IIa', levelOfEvidence: 'B' }
    ],
    trialIds: ['trial-danger-shock', 'study-iabp-shock-ii-2012', 'study-ecls-shock-2023', 'trial-culprit-shock'],
    relatedModuleLinks: ['haemodynamics', 'qbank', 'trials', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1898',
    batchId: 'phase-7a-batch-38',
    title: 'Mandatory organ-toxicity surveillance during chronic oral amiodarone therapy',
    category: 'Cardiovascular pharmacology',
    subcategory: 'Antiarrhythmic drug safety and monitoring',
    learningObjective: 'Specify the required baseline and routine 6-monthly organ surveillance (thyroid, liver, pulmonary, and ECG) for patients receiving long-term oral amiodarone.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '70-year-old man',
    medicalHistory: 'Recurrent symptomatic atrial fibrillation and ischaemic HFrEF (LVEF 34%) started on maintenance oral amiodarone 200 mg daily after loading.',
    clinicalExamination: 'Pulse 60 bpm regular, BP 122/74 mmHg, clear lungs, no tremor or jaundice.',
    clinicalVignette: 'A 70-year-old man with HFrEF is maintained on oral amiodarone 200 mg daily to maintain sinus rhythm. Baseline ECG, thyroid function, liver enzymes, chest radiograph, and pulmonary function tests (with DLCO) were normal before initiation. Which routine surveillance schedule is essential during ongoing long-term amiodarone therapy?',
    investigations: [
      { label: 'Maintenance regimen', value: 'Oral amiodarone 200 mg once daily', abnormal: false },
      { label: 'Baseline organ screen', value: 'Normal TSH/fT4, LFTs, CXR, and PFTs with DLCO', abnormal: false }
    ],
    options: [
      'No routine laboratory monitoring is needed unless jaundice or goitre develops',
      'Monthly serum amiodarone drug level assays to titrate the dose',
      'Routine thyroid function tests (TSH/free T4) and liver function tests every 6 months, periodic ECG (QTc/PR/HR), and prompt chest imaging/PFTs for any new cough or dyspnoea',
      'Routine 3-monthly bronchoalveolar lavage to screen for asymptomatic pulmonary fibrosis',
      'Routine monthly renal biopsy because nephrotoxicity is the most fatal complication of amiodarone'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Amiodarone is a highly lipophilic, iodine-rich (37% iodine by weight) Class III antiarrhythmic with a massive volume of distribution and a half-life of 40-60 days. Long-term therapy requires baseline TFTs, LFTs, CXR, PFTs (with DLCO), and ECG, followed by routine TSH/free T4 and LFT monitoring every 6 months, annual/periodic ECG (for bradycardia, AV block, and QTc prolongation), and immediate pulmonary assessment (CXR/HRCT/DLCO) for any new dyspnoea or dry cough — because amiodarone-induced interstitial pneumonitis/pulmonary fibrosis is its most lethal extracardiac toxicity. Also remember critical CYP/P-gp drug interactions: reduce warfarin and digoxin doses by ~30-50% when starting amiodarone.',
    incorrectOptionExplanations: {
      '0': 'Amiodarone-induced hypothyroidism, thyrotoxicosis (AIT type 1 and type 2), and hepatotoxicity often present subtly before overt clinical signs appear, mandating 6-monthly testing.',
      '1': 'Routine serum amiodarone levels correlate poorly with antiarrhythmic efficacy and organ toxicity and are not recommended.',
      '3': 'Invasive bronchoscopy is not a screening test; baseline PFTs/CXR plus prompt clinical evaluation of respiratory symptoms is standard.',
      '4': 'Amiodarone is hepatically metabolised and does not cause direct renal injury requiring biopsy (though it mildly inhibits tubular creatinine secretion without lowering true GFR).'
    },
    pathophysiology: 'Amiodarone\'s high iodine load and direct phospholipidosis induce thyroid dysfunction (Wolff-Chaikoff hypothyroidism or destructive/Jod-Basedow hyperthyroidism), hepatic steatohepatitis, corneal microdeposits, blue-grey skin photosensitivity, and cytotoxic/immune alveolar pneumonitis.',
    clinicalReasoning: 'Chronic amiodarone -> baseline TFT/LFT/CXR/PFT/ECG -> 6-monthly TFT & LFT + symptom-triggered pulmonary imaging/PFTs + dose-reduce warfarin/digoxin/simvastatin (cap simvastatin at 20 mg).',
    clinicalManagementImplications: 'Advise broad-spectrum sunscreen to prevent photosensitivity and blue-grey skin discolouration, and check INR closely within 1 week if co-prescribed with warfarin.',
    examinationPearl: 'Amiodarone monitoring: Baseline TFT, LFT, CXR, PFT/DLCO, ECG -> 6-monthly TFT & LFT. Most fatal toxicity = pulmonary toxicity (interstitial pneumonitis). Key interactions: cut warfarin & digoxin doses by 30-50%, cap simvastatin <=20 mg.',
    commonExaminationTrap: 'Ordering routine serum amiodarone blood levels or forgetting to halve warfarin/digoxin doses upon amiodarone initiation.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'I', levelOfEvidence: 'C' },
      { id: 'acc-aha-2023-af', recommendationClass: 'I', levelOfEvidence: 'C' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1899',
    batchId: 'phase-7a-batch-38',
    title: 'Right atrial pressure waveform interpretation in severe tricuspid regurgitation',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Right atrial and venous pressure waveforms',
    learningObjective: 'Identify the fused systolic c-v wave ("ventricularisation") with obliterated x descent and rapid y descent on right atrial tracings in severe tricuspid regurgitation.',
    difficulty: 'Advanced',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '74-year-old woman',
    medicalHistory: 'Long-standing persistent atrial fibrillation, progressive abdominal fullness, hepatomegaly, and severe ankle oedema.',
    clinicalExamination: 'Pulsatile tender liver edge, massively engorged neck veins oscillating synchronously with the carotid pulse, soft holosystolic murmur at the left lower sternal border increasing on inspiration (Carvallo sign).',
    clinicalVignette: 'A 74-year-old woman with chronic atrial fibrillation and severe peripheral oedema undergoes right heart catheterisation. Her right atrial pressure tracing demonstrates a mean RAP of 18 mmHg, absent a waves, obliteration of the x descent replaced by a broad, tall positive systolic wave peaking at 30 mmHg simultaneous with the QRS-T ventricular systolic interval ("ventricularisation"), followed by a rapid, steep y descent. Which haemodynamic lesion produces this classic right atrial waveform?',
    investigations: [
      { label: 'Right atrial pressure tracing', value: 'Mean RAP 18 mmHg; absent a wave; tall fused c-v wave to 30 mmHg obliterating x descent; steep y descent', abnormal: true },
      { label: 'ECG rhythm', value: 'Atrial fibrillation at 78 bpm', abnormal: true }
    ],
    options: [
      'Acute cardiac tamponade',
      'Severe tricuspid stenosis in sinus rhythm',
      'Complete atrioventricular dissociation with cannon a waves',
      'Severe tricuspid regurgitation',
      'Normal right atrial waveform in uncomplicated atrial fibrillation'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'In severe tricuspid regurgitation, systolic regurgitation of high-pressure right ventricular blood directly across an incompetent tricuspid orifice into the right atrium obliterates the normal systolic x descent and fuses the c and v waves into a tall, broad systolic c-v ("Lancisi") wave — making the RA waveform resemble an RV pressure curve ("ventricularisation" of the RA tracing). Once the tricuspid valve opens in early diastole, elevated RA pressure empties rapidly into the RV, producing a steep y descent (while chronic AF explains the absent a wave).',
    incorrectOptionExplanations: {
      '0': 'Cardiac tamponade classically displays a prominent x descent with an ABSENT or severely blunted y descent (impaired diastolic filling throughout diastole), the exact opposite of a lost x descent with steep y descent.',
      '1': 'Severe tricuspid stenosis in sinus rhythm produces giant a waves and a very SLOW, blunted y descent due to obstructed diastolic emptying across the stenotic valve.',
      '2': 'Cannon a waves are irregular, sharp peaks occurring when the right atrium contracts against a closed tricuspid valve during AV dissociation — they do not occur in atrial fibrillation.',
      '4': 'Uncomplicated atrial fibrillation eliminates the a wave but does not produce a giant 30 mmHg ventricularised systolic c-v wave.'
    },
    pathophysiology: 'Normally, systolic downward descent of the tricuspid annulus drops RA pressure (x descent). In severe TR, systolic regurgitant jet volume overwhelms atrial compliance, driving RA pressure sharply upward during ventricular systole (c-v wave) and creating pulsatile hepatomegaly.',
    clinicalReasoning: 'Mean RAP elevated + obliterated x descent + tall broad systolic c-v wave ("ventricularisation") + steep y descent + pulsatile liver + Carvallo sign = severe tricuspid regurgitation.',
    clinicalManagementImplications: 'Quantify TR severity (severe/massive/torrential) and RV/PA coupling by echocardiography and RHC to evaluate diuretic optimisation and Heart Team candidacy for transcatheter tricuspid repair/replacement (TEER/TTVR) or surgery.',
    examinationPearl: 'RA waveform cheat sheet: Severe TR = tall fused c-v wave (obliterated x) + steep y. Tamponade = prominent x + ABSENT y. Constriction = steep x + steep y (W/M sign). Tricuspid stenosis = giant a + SLOW y.',
    commonExaminationTrap: 'Confusing the absent x descent / prominent c-v wave of severe TR with cardiac tamponade (which abolishes the y descent instead).',
    guidelineIds: [
      { id: 'ase-2025-right-heart-ph', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['haemodynamics', 'echo', 'qbank']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1900',
    batchId: 'phase-7a-batch-38',
    title: 'Dynamic ventricular interdependence (systolic area index) in constrictive pericarditis vs restrictive cardiomyopathy',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Constrictive pericarditis haemodynamics',
    learningObjective: 'Identify respiratory ventricular discordance and the systolic area index (>1.1) as the most specific invasive haemodynamic criterion distinguishing constrictive pericarditis from restrictive cardiomyopathy.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '58-year-old man',
    medicalHistory: 'Prior mediastinal radiotherapy for Hodgkin lymphoma 18 years ago. Presents with refractory ascites, peripheral oedema, and elevated JVP with Kussmaul sign.',
    clinicalExamination: 'Elevated JVP rising with inspiration, sharp early diastolic pericardial knock, hepatomegaly, ascites.',
    clinicalVignette: 'A 58-year-old man with prior chest radiotherapy undergoes simultaneous left and right ventricular high-fidelity catheterisation to differentiate constrictive pericarditis from radiation-induced restrictive cardiomyopathy. Resting tracings show end-diastolic pressure equalisation (RVEDP 21 mmHg, LVEDP 22 mmHg) and a dip-and-plateau ("square-root") sign in both ventricles. Which dynamic respiratory catheterisation finding provides the HIGHEST diagnostic accuracy (>95% sensitivity and specificity) specifically confirming constrictive pericarditis over restrictive cardiomyopathy?',
    investigations: [
      { label: 'Resting ventricular diastolic pressures', value: 'RVEDP 21 mmHg, LVEDP 22 mmHg, bilateral dip-and-plateau (square-root) sign', abnormal: true },
      { label: 'Simultaneous LV-RV respiratory recording', value: 'Evaluated during peak inspiration vs peak expiration', abnormal: true }
    ],
    options: [
      'End-diastolic pressure equalisation within 5 mmHg alone',
      'Presence of a dip-and-plateau (square-root) sign in the right ventricle alone',
      'Concordant inspiratory decrease in BOTH LV and RV peak systolic pressures',
      'Marked pulmonary artery systolic hypertension exceeding 70 mmHg',
      'Discordant respiratory change in ventricular systolic pressures (RV systolic pressure rises while LV systolic pressure falls on inspiration) with a systolic area index (SAI) >1.1'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Classic static criteria (dip-and-plateau sign, RVEDP/LVEDP equalisation within 5 mmHg, RVEDP/RVSP >1/3) overlap substantially between constrictive pericarditis and restrictive cardiomyopathy (up to 25-30% misclassification). In the landmark Talreja et al. (JACC 2008) study, dynamic respiratory ventricular interdependence — manifest as DISCORDANT systolic pressure changes (inspiration INCREASES RV systolic pressure while simultaneously DECREASING LV systolic pressure, reversing on expiration) quantified by the systolic area index (ratio of RV-to-LV systolic pressure-time area in inspiration divided by expiration >1.1) — achieved 97% sensitivity and 100% specificity for constrictive pericarditis. By contrast, restrictive cardiomyopathy shows CONCORDANT respiratory drops in both RV and LV systolic pressures.',
    incorrectOptionExplanations: {
      '0': 'End-diastolic pressure equalisation occurs in up to one-third of restrictive cardiomyopathy cases and is insufficient alone to confirm constriction.',
      '1': 'The dip-and-plateau ("square-root") morphology reflects rapid early filling abruptly halted in mid-diastole and occurs in BOTH constriction and restriction.',
      '2': 'Concordant inspiratory drops in both LV and RV systolic pressures are characteristic of RESTRICTIVE cardiomyopathy (and normal hearts), NOT constrictive pericarditis.',
      '3': 'Severe pulmonary hypertension (PASP >55-70 mmHg) favours restrictive cardiomyopathy (or mixed disease) rather than pure constrictive pericarditis.'
    },
    pathophysiology: 'A rigid, non-compliant pericardial shell fixes total cardiac volume and isolates intracardiac chambers from intrathoracic pressure swings. During inspiration, pulmonary venous pressure drops while LV pressure stays encased, reducing LV filling so the interventricular septum shifts leftward, increasing RV filling/systolic pressure while lowering LV filling/systolic pressure (discordance).',
    clinicalReasoning: 'Prior chest radiation -> must separate operable constriction from restrictive cardiomyopathy -> static dip-and-plateau/equalisation is non-specific -> look for DYNAMIC respiratory LV-RV discordance (inspiration: RV UP, LV DOWN) with Systolic Area Index >1.1 (Talreja 2008).',
    clinicalManagementImplications: 'Confirm chronicity and pericardial inflammation/calcification with CMR and CT; chronic calcific/fibrotic constriction requires surgical pericardiectomy (transient inflammatory constriction may respond to NSAID/colchicine/steroids).',
    examinationPearl: 'Constrictive pericarditis invasive gold standard = DISCORDANT LV-RV systolic pressures during respiration (inspiration: RV UP, LV DOWN) with Systolic Area Index >1.1 (97% sensitivity, 100% specificity; Talreja 2008). Restrictive cardiomyopathy = CONCORDANT.',
    commonExaminationTrap: 'Relying solely on the dip-and-plateau (square-root) sign or LVEDP-RVEDP equalisation, both of which occur frequently in restrictive cardiomyopathy.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    trialIds: ['study-talreja-2008-constriction-sai'],
    relatedModuleLinks: ['haemodynamics', 'qbank', 'trials', 'guidelines']
  })
];
