/**
 * Phase 7A General Cardiology Question Bank — Batch 2D (GC-0089 to GC-0100)
 *
 * Strictly protected server-side authoring records (12 original postgraduate questions).
 * Unpublished Draft status pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_02D: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0089',
    batchId: 'phase-7a-batch-02',
    title: 'Secondary erythrocytosis and fatigue in an adult with cyanotic congenital heart disease',
    category: 'Adult congenital heart disease',
    subcategory: 'Eisenmenger syndrome management',
    learningObjective: 'Manage secondary erythrocytosis, iron deficiency, and targeted pulmonary vasodilator therapy safely in Eisenmenger syndrome.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '37-year-old woman with Eisenmenger syndrome secondary to an unrepaired large perimembranous VSD.',
    medicalHistory: 'Chronic central cyanosis (baseline resting SpO2 83%), WHO Functional Class III exertional dyspnoea, and persistent fatigue. Underwent four routine venesections at a local clinic over the past year whenever her haemoglobin exceeded 200 g/L.',
    clinicalExamination: 'Central cyanosis, digital clubbing, BP 108/66 mmHg, HR 82 bpm, loud single P2, no peripheral oedema, SpO2 82% on room air.',
    clinicalVignette:
      'A 37-year-old woman with Eisenmenger syndrome secondary to an unrepaired large ventricular septal defect presents to a specialist ACHD clinic with worsening fatigue, reduced exercise tolerance (6-minute walk distance 290 m), and mild headaches. She has been undergoing routine monthly venesections locally to keep her haemoglobin below 195 g/L. Laboratory tests show haemoglobin 192 g/L, haematocrit 0.62, MCV 74 fL, serum ferritin 11 µg/L, and transferrin saturation 9%. She has no focal neurological deficits, visual loss, or myalgias. What is the single most appropriate management adjustment?',
    investigations: [
      { label: 'Full blood count', value: 'Hb 192 g/L, Hct 0.62, MCV 74 fL (microcytic)', abnormal: true },
      { label: 'Iron studies', value: 'Serum ferritin 11 µg/L, transferrin saturation 9% (iron deficient)', abnormal: true },
      { label: 'Haemodynamics & function', value: 'Resting SpO2 82%, WHO FC III, 6MWD 290 m; unrepaired VSD with bidirectional shunt', abnormal: true },
    ],
    options: [
      'Perform immediate 500 mL venesection without fluid replacement to reduce haematocrit below 0.55',
      'Refer immediately for surgical VSD closure to abolish right-to-left shunting',
      'Initiate empirical warfarin plus aspirin to prevent paradoxical embolism from erythrocytosis',
      'STOP routine venesections, correct iron deficiency cautiously (monitoring haemoglobin rise), use air-filter intravenous lines, and initiate/optimise targeted PAH therapy such as bosentan (with PDE5 inhibitor escalation)',
      'Administer high-dose intravenous loop diuretics to reduce blood viscosity',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In cyanotic ACHD / Eisenmenger syndrome, secondary erythrocytosis is an adaptive physiological response maintaining tissue oxygen delivery; routine phlebotomy (venesection) is CONTRAINDICATED (Class III) because it depletes iron stores, producing rigid microcytic red blood cells that paradoxically INCREASE blood viscosity, worsen exercise tolerance, and heighten stroke risk. Venesection is reserved ONLY for severe hyperviscosity symptoms (with Hct >0.65) in an iron-replete, well-hydrated patient — always with isovolumic fluid replacement. Here, her fatigue/headaches stem from iatrogenic iron deficiency (ferritin 11 µg/L, MCV 74 fL), which requires gentle iron repletion alongside ESC Class I targeted PAH therapy (bosentan per BREATHE-5, escalating to PDE5i as needed) and strict air filters on all IV lines.',
    incorrectOptionExplanations: {
      '0': 'Unreplaced venesection in an already iron-deficient Eisenmenger patient causes acute hypovolaemia, worsening right-to-left shunting, severe hypoxia, and deeper iron depletion.',
      '1': 'Closing an Eisenmenger VSD with fixed suprasystemic PVR is strictly CONTRAINDICATED (Class III) because eliminating the right-to-left "pop-off" causes fatal acute right ventricular failure.',
      '2': 'Routine anticoagulation is NOT recommended in Eisenmenger syndrome without AF, mechanical valve, or documented pulmonary/systemic thrombosis due to high haemoptysis and bleeding risk.',
      '4': 'Aggressive diuresis induces haemoconcentration, hyperviscosity, and hypotension, increasing right-to-left shunting and syncope.',
    },
    pathophysiology:
      'Chronic arterial hypoxaemia stimulates renal erythropoietin to elevate red cell mass and preserve arterial oxygen content; repeated phlebotomy causes iron-deficient microcytosis, reducing erythrocyte deformability in the microcirculation and raising cerebrovascular ischaemia risk.',
    clinicalReasoning:
      'Key Eisenmenger safety principles (2020 ESC ACHD & 2022 ESC/ERS PH): never close the shunt; avoid routine phlebotomy; screen and treat iron deficiency; avoid dehydration, systemic vasodilators, and pregnancy (mWHO Class IV contraindication); use air filters on all IV lines; and treat symptomatic patients with bosentan (Class I) ± PDE5i.',
    clinicalManagementImplications:
      'Halt all routine venesections, give cautious oral or IV iron repletion with close FBC review (stopping once iron stores normalise so Hb does not overshoot excessively), initiate bosentan (monitoring LFTs), vaccinate against influenza/pneumococcus, and counsel strongly regarding contraception (pregnancy is contraindicated).',
    examinationPearl:
      'In Eisenmenger syndrome: NEVER perform routine venesection and NEVER close the defect; iron-deficient microcytes are MORE rigid and increase stroke risk — treat iron deficiency and initiate bosentan (BREATHE-5).',
    commonExaminationTrap:
      'Ordering phlebotomy simply because haemoglobin is >190 g/L or haematocrit >0.60, mistaking adaptive secondary erythrocytosis for polycythaemia vera.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0090',
    batchId: 'phase-7a-batch-02',
    title: 'Fulminant cardiogenic shock with refractory ventricular arrhythmias and conduction block',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Giant cell myocarditis',
    learningObjective: 'Recognise fulminant giant cell myocarditis as an urgent indication for endomyocardial biopsy and aggressive multi-agent T-cell immunosuppression.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '43-year-old previously healthy woman presenting with rapidly progressive heart failure.',
    medicalHistory: 'History of autoimmune thyroiditis. Developed dyspnoea 10 days ago with rapid progression to cardiogenic shock over 48 hours. No recent viral prodrome or drug exposure.',
    clinicalExamination: 'Cold extremities, BP 82/54 mmHg on noradrenaline and dobutamine, HR 118 bpm with frequent polymorphic and monomorphic VT, elevated JVP, diffuse pulmonary crackles.',
    clinicalVignette:
      'A 43-year-old woman with autoimmune thyroiditis deteriorates over 10 days into refractory cardiogenic shock (LVEF 18%, biventricular failure, cardiac index 1.5 L/min/m²) complicated by new complete atrioventricular block and incessant monomorphic and polymorphic ventricular tachycardia requiring multiple defibrillations despite intravenous amiodarone and lidocaine. Urgent coronary angiography demonstrates completely normal epicardial coronary arteries. She is stabilised on veno-arterial ECMO. What is the single most critical diagnostic and therapeutic step to alter her survival?',
    investigations: [
      { label: 'Coronary angiography', value: 'Completely normal epicardial coronary arteries' },
      { label: 'Bedside echocardiography', value: 'LVEF 18%, biventricular hypokinesia, mildly thickened oedematous walls', abnormal: true },
      { label: 'Telemetry & biomarkers', value: 'Complete AV block + incessant VT storm; hs-cTnI 18,400 ng/L, lactate 5.6 mmol/L', abnormal: true },
    ],
    options: [
      'Supportive care alone with VA-ECMO because all acute myocarditis is self-limiting viral inflammation that should never receive immunosuppression',
      'Defer tissue diagnosis for 4 weeks until outpatient cardiac MRI can be safely performed',
      'High-dose oral colchicine plus ibuprofen monotherapy for 3 months',
      'Immediate surgical pericardiectomy for effusive-constrictive pericarditis',
      'Urgent endomyocardial biopsy to diagnose giant cell (or eosinophilic/necrotising) myocarditis, coupled with immediate initiation of aggressive multi-agent T-cell-directed immunosuppression and early transplant/LVAD hub evaluation',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Fulminant myocarditis complicated by cardiogenic shock, high-grade AV block, and refractory ventricular arrhythmia — especially in a patient with autoimmune disease — is the classic presentation of GIANT CELL MYOCARDITIS (GCM). Unlike uncomplicated viral lymphocytic myocarditis, GCM is a rapidly fatal T-cell-mediated autoimmune disorder with >80% death/transplant rate without therapy. Urgent endomyocardial biopsy (Class I in fulminant/high-risk myocarditis with shock, AV block, or refractory VA) confirms multinucleated giant cells with myocardial necrosis, and immediate aggressive multi-agent immunosuppression (IV pulse methylprednisolone + calcineurin inhibitor [cyclosporine/tacrolimus] + mycophenolate/azathioprine ± anti-thymocyte globulin) significantly improves transplant-free survival alongside early mechanical circulatory support and transplant centre referral.',
    incorrectOptionExplanations: {
      '0': 'Withholding biopsy and immunosuppression in giant cell myocarditis leads to near-uniform mortality or irreversible myocardial destruction.',
      '1': 'Cardiac MRI cannot be performed while unstable on VA-ECMO and cannot distinguish giant cell myocarditis from lymphocytic or eosinophilic myocarditis histologically; urgent EMB is mandatory.',
      '2': 'NSAIDs and colchicine treat acute pericarditis; NSAIDs are harmful in myocarditis and completely ineffective against giant cell myocardial necrosis.',
      '3': 'Her presentation is acute biventricular myocardial failure with conduction block and VT storm, not constrictive pericarditis.',
    },
    pathophysiology:
      'Giant cell myocarditis is driven by cytotoxic CD4+/CD8+ T-lymphocyte infiltration and macrophage fusion into multinucleated giant cells causing fulminant cardiomyocyte necrosis, conduction system destruction, and incessant ventricular arrhythmias.',
    clinicalReasoning:
      'Under the 2025 ESC Myocarditis and Pericardial Diseases Guidelines, high-risk myocarditis (cardiogenic shock, severe LV dysfunction, advanced AV block, or refractory ventricular arrhythmias) is a Class I indication for early endomyocardial biopsy (ideally before or simultaneously with empirical pulse steroids in life-threatening suspected GCM/eosinophilic/ICI myocarditis) so histology guides targeted immunosuppression.',
    clinicalManagementImplications:
      'Perform urgent RV/LV endomyocardial biopsy (sensitivity ~80% in GCM; repeat if non-diagnostic with high suspicion), initiate IV methylprednisolone + cyclosporine/tacrolimus + antimetabolite (and consider ATG), maintain temporary pacing/VA-ECMO unloading, and transfer immediately to a heart transplant centre.',
    examinationPearl:
      'Classic triad of Giant Cell Myocarditis: fulminant cardiogenic shock + new high-grade AV block + incessant refractory VT -> urgent Endomyocardial Biopsy (Class I) + aggressive T-cell immunosuppression + early transplant hub referral.',
    commonExaminationTrap:
      'Treating fulminant myocarditis with AV block and VT storm conservatively as presumed viral myocarditis without urgent endomyocardial biopsy.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ishlt-2023-mcs-guidelines', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics', 'ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0091',
    batchId: 'phase-7a-batch-02',
    title: 'Intermittent calf claudication with reduced ankle-brachial index',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Chronic symptomatic lower-extremity PAD',
    learningObjective: 'Prioritise foundational guideline-directed medical therapy and supervised exercise therapy before invasive revascularisation in intermittent claudication.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '66-year-old man presenting with reproducible exertional right calf cramping.',
    medicalHistory: '40 pack-year current smoker, hypertension, and dyslipidaemia (LDL-C 3.6 mmol/L). Reports right calf pain after walking 200 metres on the flat, relieved within 3 minutes of standing still. No rest pain, ulcers, or tissue loss.',
    clinicalExamination: 'BP 144/84 mmHg, diminished right popliteal and dorsalis pedis pulses, warm well-perfused feet with intact skin and no gangrene.',
    clinicalVignette:
      'A 66-year-old current smoker presents with a 6-month history of reproducible right calf pain after walking 200 metres that resolves promptly with rest. He has no rest pain, non-healing wounds, or tissue loss. Resting ankle-brachial index (ABI) is 0.68 on the right and 0.94 on the left. Duplex ultrasound shows a focal 75% stenosis in the mid-right superficial femoral artery. Current medications are amlodipine only; fasting LDL-C is 3.6 mmol/L. What is the most appropriate initial management strategy under the 2024 ESC PAAD and 2024 ACC/AHA PAD Guidelines?',
    investigations: [
      { label: 'Ankle-brachial index (ABI)', value: 'Right 0.68 (diagnostic of PAD ≤0.90); Left 0.94', abnormal: true },
      { label: 'Arterial duplex ultrasound', value: 'Focal 75% mid-right superficial femoral artery stenosis; patent runoff' },
      { label: 'Lipid profile', value: 'LDL-C 3.6 mmol/L (139 mg/dL)', abnormal: true },
    ],
    options: [
      'Structured smoking cessation, high-intensity statin therapy (target LDL-C <1.4 mmol/L / ≥50% reduction), single antiplatelet therapy (clopidogrel or aspirin), blood pressure control, and a supervised exercise therapy programme before considering revascularisation',
      'Immediate percutaneous superficial femoral artery stenting without prior supervised exercise or lipid-lowering therapy',
      'Full-dose warfarin anticoagulation (INR 2.0–3.0) plus aspirin as first-line therapy for intermittent claudication',
      'Prophylactic femoropopliteal bypass surgery to prevent imminent limb amputation',
      'Discontinue all walking activity completely to prevent calf ischaemia and necrosis',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Symptomatic lower-extremity PAD (ABI ≤0.90) identifies a very-high-cardiovascular-risk patient whose principal mortality threat is MI and stroke rather than limb loss (~1–2%/year amputation risk in stable claudication). Both the 2024 ESC PAAD and 2024 ACC/AHA PAD Guidelines mandate Class I foundational therapy first: complete smoking cessation, high-intensity statin (ESC target LDL-C <1.4 mmol/L and ≥50% reduction), single antiplatelet therapy (clopidogrel 75 mg preferred over aspirin per CAPRIE/ESC, or aspirin 75–100 mg; vascular-dose rivaroxaban 2.5 mg BID + aspirin may be considered in high ischaemic / low bleeding risk per COMPASS), BP control, and a 3-month supervised exercise therapy (SET) programme (Class I, Level A) before considering revascularisation for persistent lifestyle-limiting claudication.',
    incorrectOptionExplanations: {
      '1': 'Upfront endovascular stenting without optimal medical therapy and supervised exercise is NOT recommended for non-limb-threatening intermittent claudication and carries restenosis/reintervention risks.',
      '2': 'Full-intensity warfarin plus aspirin increases major and intracranial haemorrhage without reducing cardiovascular events in chronic PAD (WAVE trial, Class III: Harm).',
      '3': 'Surgical bypass is reserved for chronic limb-threatening ischaemia (rest pain/ulceration/gangrene) or refractory disabling claudication after optimal medical therapy and exercise fail.',
      '4': 'Avoiding walking deconditions skeletal muscle and worsens claudication; structured walking to near-maximal claudication pain stimulates collateral growth and mitochondrial adaptation.',
    },
    pathophysiology:
      'Atherosclerotic narrowing of the superficial femoral artery limits exercise-induced skeletal muscle hyperaemia; supervised exercise training improves endothelial nitric oxide bioavailability, collateral recruitment, and muscle oxidative efficiency while systemic statin/antiplatelet therapy reduces MACE and MALE.',
    clinicalReasoning:
      'Differentiate stable intermittent claudication (medical therapy + supervised exercise first; revascularise only if disabling symptoms persist after ≥3 months) from chronic limb-threatening ischaemia (rest pain >2 weeks, non-healing ulcer, or gangrene -> urgent revascularisation to save the limb).',
    clinicalManagementImplications:
      'Enrol in supervised walking exercise (≥3 sessions/week, 30–45 min for ≥12 weeks), initiate high-intensity statin + smoking cessation pharmacotherapy + clopidogrel 75 mg daily (or low-dose rivaroxaban 2.5 mg BID + aspirin if high ischaemic / low bleeding risk), and reassess walking distance at 3 months.',
    examinationPearl:
      'For stable intermittent claudication (ABI ≤0.90, no CLTI): supervised exercise therapy + smoking cessation + high-intensity statin + antiplatelet (Class I) ALWAYS precede elective revascularisation.',
    commonExaminationTrap:
      'Referring a newly diagnosed stable claudicant straight for SFA stenting before trialling supervised exercise therapy and optimal cardiovascular secondary prevention.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2024-pad', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-compass'],
    relatedModuleLinks: ['guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0092',
    batchId: 'phase-7a-batch-02',
    title: 'Progressive aortic root dilatation in a young adult with pathogenic FBN1 variant',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Heritable thoracic aortic disease — Marfan syndrome',
    learningObjective: 'Apply Marfan syndrome aortic root surgical thresholds (standard vs high-risk features) and medical therapy recommendations.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '31-year-old man followed in the heritable aortopathy clinic.',
    medicalHistory: 'Genetically confirmed Marfan syndrome (pathogenic FBN1 variant). Older brother suffered acute Type A aortic dissection at age 33 with an aortic root of 47 mm. Currently taking bisoprolol 5 mg daily; asymptomatic.',
    clinicalExamination: 'Tall marfanoid habitus, pectus excavatum, BP 116/68 mmHg, HR 58 bpm regular, no diastolic murmur.',
    clinicalVignette:
      'A 31-year-old asymptomatic man with confirmed Marfan syndrome (pathogenic FBN1 variant) undergoes annual ECG-gated CT aortography. His aortic root at the sinuses of Valsalva measures 46 mm (increased from 42 mm 12 months ago — growth rate 4 mm/year), with mild aortic regurgitation and normal LVEF. His older brother suffered an acute Type A aortic dissection at age 33. He is currently taking bisoprolol 5 mg daily. Under the 2024 ESC PAAD and 2022 ACC/AHA Aortic Disease Guidelines, what is the most appropriate management?',
    investigations: [
      { label: 'ECG-gated CT aortography', value: 'Aortic root (sinuses of Valsalva) 46 mm; growth +4 mm over 12 months', abnormal: true },
      { label: 'Family & genetic history', value: 'Pathogenic FBN1 variant; brother had Type A dissection at age 33 (root 47 mm)', abnormal: true },
    ],
    options: [
      'Continue annual imaging surveillance until the aortic root reaches 55 mm',
      'Refer for prophylactic valve-sparing aortic root replacement (David procedure) now because the root is ≥45 mm in the presence of major high-risk features (family history of dissection and rapid growth ≥3 mm/year), while optimising ARB/beta-blocker therapy',
      'Switch bisoprolol to amlodipine monotherapy because calcium channel blockers best halt FBN1 aortic dilatation',
      'Perform transcatheter thoracic endovascular aortic repair (TEVAR) across the sinuses of Valsalva',
      'Advise high-intensity competitive isometric weightlifting to strengthen thoracic wall musculature',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In Marfan syndrome, standard prophylactic aortic root replacement is recommended at ≥50 mm (Class I), but drops to ≥45 mm (Class IIa in ESC 2024 / ACC-AHA 2022) whenever high-risk features are present — including a family history of aortic dissection at low diameter, rapid aortic root growth ≥3 mm/year, severe aortic or mitral regurgitation, or desire for pregnancy. This patient has BOTH a brother with early dissection AND 4 mm/year growth at 46 mm, warranting elective valve-sparing root replacement (e.g., David reimplantation) at an experienced aortic centre, alongside optimised beta-blocker and/or ARB (losartan/irbesartan) therapy.',
    incorrectOptionExplanations: {
      '0': '55 mm is the threshold for sporadic non-syndromic degenerative tricuspid-valve ascending aortic aneurysms — waiting to 55 mm in Marfan syndrome carries extreme risk of fatal Type A dissection.',
      '2': 'Calcium channel blockers are NOT preferred in Marfan syndrome (animal/observational data even raise concern for accelerated dilatation); beta-blockers and ARBs (losartan/irbesartan, reducing TGF-β signalling) are first-line medical therapy.',
      '3': 'TEVAR is not standard therapy in Marfan syndrome (landing zones dilate in connective tissue disease) and cannot be deployed across the aortic root/coronary ostia.',
      '4': 'Heavy isometric straining (Valsalva manoeuvres, heavy weightlifting) causes acute spikes in aortic wall stress and is strictly contraindicated in Marfan syndrome.',
    },
    pathophysiology:
      'FBN1 mutations impair fibrillin-1 microfibril integrity and dysregulate latent TGF-β sequestration in the aortic media, causing cystic medial degeneration, elastic fibre fragmentation, and progressive pear-shaped annuloaortic ectasia.',
    clinicalReasoning:
      'Memorise exact aortic root surgical thresholds across phenotypes: Sporadic degenerative tricuspid valve = ≥55 mm (or ≥50–52 mm low-risk experienced centre); Bicuspid valve = ≥55 mm (or ≥50 mm with risk factors); Marfan syndrome = ≥50 mm (or ≥45 mm with risk factors such as family dissection or growth ≥3 mm/yr); Loeys-Dietz (TGFBR1/2) = ≥40–45 mm.',
    clinicalManagementImplications:
      'Refer to an expert aortic surgery centre for valve-sparing root replacement (preserving his native tricuspid aortic valve), add an ARB (losartan/irbesartan) to maximally tolerated beta-blocker (2024 ESC supports combination BB + ARB in Marfan), restrict heavy isometric exercise, and avoid fluoroquinolones.',
    examinationPearl:
      'Marfan aortic root surgical thresholds: ≥50 mm standard, ≥45 mm with risk factors (family history of dissection, growth ≥3 mm/yr, severe AR/MR, or planned pregnancy). Medical therapy: Beta-blocker and/or ARB (avoid CCBs and fluoroquinolones).',
    commonExaminationTrap:
      'Waiting until 50 mm or 55 mm in a Marfan patient who already meets the ≥45 mm high-risk surgical trigger (growth ≥3 mm/year + sibling dissection).',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2022-aortic', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0093',
    batchId: 'phase-7a-batch-02',
    title: 'Acute heart failure with reduced ejection fraction presenting at 35 weeks of gestation',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Peripartum cardiomyopathy',
    learningObjective: 'Select fetal-safe acute heart failure pharmacotherapy during late pregnancy and apply postpartum GDMT, anticoagulation, and recurrence counselling in peripartum cardiomyopathy.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '33-year-old woman (gravida 2, para 1) at 35 weeks gestation presenting with orthopnoea.',
    medicalHistory: 'No pre-existing cardiac disease; gestational hypertension treated with labetalol. Over the past 2 weeks developed progressive orthopnoea, paroxysmal nocturnal dyspnoea, and ankle swelling.',
    clinicalExamination: 'BP 134/82 mmHg, HR 112 bpm regular, SpO2 93% on room air, elevated JVP, S3 gallop, bibasal inspiratory crackles, pitting leg oedema; fetal heart tracing reassuring.',
    clinicalVignette:
      'A 33-year-old woman at 35 weeks gestation presents with acute decompensated heart failure and orthopnoea. Urgent transthoracic echocardiography reveals newly dilated left ventricle with LVEF 30%, global hypokinesia, and mild functional mitral regurgitation without intracardiac thrombus; NT-proBNP is 4,200 ng/L. No prior cardiomyopathy or coronary disease is known, establishing a diagnosis of peripartum cardiomyopathy (PPCM). Fetal cardiotocography is currently reassuring. Which pharmacotherapy regimen is safe and appropriate BEFORE delivery?',
    investigations: [
      { label: 'Transthoracic echo', value: 'Dilated LV, LVEF 30%, global hypokinesia, mild functional MR, no LV thrombus', abnormal: true },
      { label: 'Biomarkers & vitals', value: 'NT-proBNP 4,200 ng/L; BP 134/82 mmHg, HR 112 bpm, SpO2 93%', abnormal: true },
    ],
    options: [
      'Sacubitril/valsartan, spironolactone, dapagliflozin, and warfarin',
      'Ramipril, atenolol, eplerenone, and apixaban',
      'Intravenous furosemide for decongestion, hydralazine plus isosorbide dinitrate for afterload reduction, beta-1 selective beta-blocker (metoprolol succinate once euvolaemic/stabilised), and prophylactic/therapeutic low-molecular-weight heparin (given LVEF ≤35% and pregnancy hypercoagulability)',
      'High-dose bromocriptine 2.5 mg twice daily immediately before delivery combined with oral losartan',
      'Routine empirical atenolol and amiodarone with immediate cessation of all diuretics',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'During pregnancy, ACE inhibitors, ARBs, ARNIs (sacubitril/valsartan), MRAs (spironolactone/eplerenone), ivabradine, and SGLT2 inhibitors are CONTRAINDICATED due to fetal renal/teratogenic toxicity or lack of human fetal safety data, and DOACs/warfarin are avoided in late pregnancy (warfarin crosses the placenta and causes fetal haemorrhage during labour). Ante-partum PPCM heart failure is therefore managed by the Pregnancy Heart Team using loop diuretics (furosemide, avoiding over-diuresis/placental hypoperfusion), hydralazine + nitrates for vasodilator afterload reduction, cardioselective beta-1 blockade (metoprolol succinate or bisoprolol — avoiding atenolol due to fetal growth restriction), and LMWH anticoagulation (strongly considered when LVEF ≤35% in hypercoagulable PPCM). Once delivered, standard quadruple HFrEF GDMT is initiated (selecting breastfeeding-compatible agents such as enalapril/captopril/metoprolol, or pausing lactation if full ARNI/SGLT2i/bromocriptine are used).',
    incorrectOptionExplanations: {
      '0': 'Sacubitril/valsartan, spironolactone, and SGLT2 inhibitors are fetotoxic/contraindicated during pregnancy, and warfarin at 35 weeks risks fatal fetal intracranial haemorrhage during delivery.',
      '1': 'Ramipril (ACEi), eplerenone (MRA), atenolol (causes fetal growth restriction), and apixaban (DOACs cross placenta) are all avoided/contraindicated in pregnancy.',
      '3': 'Bromocriptine is considered ONLY AFTER delivery (to suppress 16-kDa prolactin cleavage while halting lactation and always paired with at least prophylactic anticoagulation), and losartan is strictly teratogenic/fetotoxic in pregnancy.',
      '4': 'Atenolol impairs fetal growth, amiodarone causes fetal hypothyroidism/goitre, and withholding diuretics leaves acute pulmonary oedema untreated.',
    },
    pathophysiology:
      'PPCM involves oxidative-stress-mediated cleavage of prolactin into an anti-angiogenic, pro-apoptotic 16-kDa fragment alongside excess placental sFlt-1 and genetic predisposition (TTN truncating variants in ~15%), inducing acute systolic LV failure in late pregnancy or early postpartum.',
    clinicalReasoning:
      'Separate ante-partum from post-partum PPCM therapy sharply: before delivery, protect the fetus (furosemide + hydralazine/nitrates + metoprolol + LMWH); after delivery, transition immediately to disease-modifying HFrEF therapy (ACEi/ARNI, beta-blocker, MRA, SGLT2i) and consider BOARD (Bromocriptine, Oral HF drugs, Anticoagulation, Relaxants/vasodilators, Diuretics) under Pregnancy Heart Team guidance. Remember subsequent pregnancy is strongly discouraged if LVEF remains <50% due to high relapse/mortality risk.',
    clinicalManagementImplications:
      'Manage jointly with the Pregnancy Heart Team (cardiology, maternal-fetal medicine, obstetric anaesthesia); plan haemodynamically stable delivery (vaginal preferred if stable, urgent caesarean if shock/refractory hypoxia); initiate full GDMT postpartum and counsel carefully on contraception and genetic testing (TTN).',
    examinationPearl:
      'Ante-partum HFrEF/PPCM safe drugs: Furosemide + Hydralazine/Nitrates + Metoprolol (never atenolol) + LMWH. Strictly CONTRAINDICATED in pregnancy: ACEi, ARB, ARNI, MRA, SGLT2i, ivabradine, DOACs.',
    commonExaminationTrap:
      'Prescribing ACE inhibitors, sacubitril/valsartan, spironolactone, or atenolol before delivery in a pregnant woman with PPCM.',
    guidelineIds: [
      { id: 'esc-2025-pregnancy', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-2020-pregnancy-statement', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0094',
    batchId: 'phase-7a-batch-02',
    title: 'Asymptomatic decline in left ventricular ejection fraction and strain during trastuzumab therapy',
    category: 'Cardio-oncology',
    subcategory: 'HER2-targeted cancer therapy-related cardiac dysfunction (CTRCD)',
    learningObjective: 'Classify asymptomatic CTRCD severity and apply the 2022 ESC Cardio-Oncology permissive cardiotoxicity pathway for HER2-targeted therapy.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '55-year-old woman receiving adjuvant trastuzumab for HER2-positive early breast cancer.',
    medicalHistory: 'Completed 4 cycles of epirubicin/cyclophosphamide followed by 6 months of trastuzumab. Completely asymptomatic (NYHA Class I). Normal baseline echo before chemotherapy (LVEF 62%, GLS −20.5%).',
    clinicalExamination: 'BP 124/74 mmHg, HR 72 bpm regular, normal JVP, clear lungs, no peripheral oedema.',
    clinicalVignette:
      'A 55-year-old completely asymptomatic woman receiving adjuvant trastuzumab for HER2-positive early breast cancer undergoes routine 3-monthly surveillance echocardiography. Compared with her baseline scan (LVEF 62%, global longitudinal strain −20.5%), her 3D LVEF has fallen by 16 percentage points to 46%, and GLS has worsened to −16.0% (22% relative drop). High-sensitivity troponin I and NT-proBNP are mildly elevated. She remains NYHA Class I with no clinical signs of congestion. Under the 2022 ESC Cardio-Oncology Guidelines, how is this graded and what is the most appropriate management?',
    investigations: [
      { label: 'Surveillance 3D TTE & strain', value: 'LVEF 46% (baseline 62%, Δ −16%); GLS −16.0% (baseline −20.5%, 22% relative drop)', abnormal: true },
      { label: 'Clinical status & biomarkers', value: 'Asymptomatic (NYHA I); mild hs-cTnI and NT-proBNP elevation', abnormal: true },
    ],
    options: [
      'Permanently discontinue trastuzumab immediately because any LVEF under 50% prohibits all future HER2 therapy',
      'Continue trastuzumab with no cardioprotective medication because she has no heart failure symptoms',
      'Classify as severe CTRCD and list immediately for cardiac transplantation',
      'Classify as asymptomatic moderate CTRCD (LVEF 40–49% with ≥10 percentage-point decline); initiate cardioprotective ACEi/ARB and beta-blocker therapy, and continue trastuzumab under a multidisciplinary cardio-oncology decision with close cardiac monitoring (repeat echo/biomarkers in 4–6 weeks)',
      'Switch trastuzumab immediately to high-dose doxorubicin to preserve cardiac function',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Under the 2022 ESC Cardio-Oncology Guidelines, asymptomatic CTRCD is defined as: Mild (LVEF ≥50% with >15% relative GLS drop and/or new biomarker rise), Moderate (new LVEF reduction by ≥10 percentage points to 40–49%, OR <10 points to 40–49% with >15% GLS drop/biomarker rise), and Severe (LVEF <40%). For asymptomatic MODERATE HER2-targeted (trastuzumab) CTRCD (LVEF 40–49%), the guidelines endorse a "permissive cardiotoxicity" strategy (Class IIa): initiate cardioprotective therapy (ACEi/ARB + beta-blocker) and CONTINUE trastuzumab under close multidisciplinary cardio-oncology surveillance (repeat echo and biomarkers every 4–6 weeks), rather than reflexively interrupting curative cancer therapy (which is reserved for LVEF <40% or symptomatic HF).',
    incorrectOptionExplanations: {
      '0': 'Reflexively halting curative adjuvant trastuzumab at asymptomatic LVEF 46% increases breast cancer recurrence and mortality; SAFE-HEaRt and SCHOLAR showed trastuzumab can be safely continued with ACEi/ARB + beta-blocker and close monitoring when LVEF is 40–49%.',
      '1': 'Initiating cardioprotective therapy (ACEi/ARB and beta-blocker) is a Class I/IIa recommendation to prevent progression to LVEF <40% and overt heart failure.',
      '2': 'Severe asymptomatic CTRCD is defined strictly as LVEF <40%; LVEF 46% is moderate CTRCD.',
      '4': 'Doxorubicin is an anthracycline with irreversible cumulative dose-dependent cardiotoxicity and does not target HER2.',
    },
    pathophysiology:
      'Trastuzumab inhibits myocardial HER2/ErbB2 neuregulin-1 survival signalling, impairing cardiomyocyte repair capacity — especially after anthracycline oxidative priming — producing largely reversible contractile dysfunction responsive to neurohormonal blockade.',
    clinicalReasoning:
      'Know the exact 2022 ESC Cardio-Oncology HER2 CTRCD decision thresholds: LVEF <40% (Severe) OR symptomatic moderate/severe HF -> INTERRUPT trastuzumab + start full HF GDMT; Asymptomatic LVEF 40–49% (Moderate) -> START ACEi/ARB + beta-blocker AND CONTINUE trastuzumab with frequent monitoring (Class IIa); Asymptomatic LVEF ≥50% with >15% GLS drop (Mild) -> CONTINUE trastuzumab + consider ACEi/ARB/BB.',
    clinicalManagementImplications:
      'Start ramipril/candesartan and carvedilol/bisoprolol, hold multidisciplinary cardio-oncology discussion with oncology to continue curative trastuzumab, and repeat 3D echo + GLS + troponin/NT-proBNP in 4–6 weeks (interrupting only if LVEF falls <40% or symptoms emerge).',
    examinationPearl:
      '2022 ESC Cardio-Oncology "Permissive Cardiotoxicity": in asymptomatic moderate HER2 (trastuzumab) CTRCD (LVEF 40–49%), START ACEi/ARB + beta-blocker and CONTINUE trastuzumab with close monitoring; interrupt only if LVEF <40% or symptomatic HF.',
    commonExaminationTrap:
      'Stopping curative trastuzumab immediately when asymptomatic LVEF dips to 45–49%, compromising oncology survival when guidelines support continuation with cardioprotection.',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'eacvi-ase-2015-strain-standardization', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0095',
    batchId: 'phase-7a-batch-02',
    title: 'Persistent staphylococcal bacteraemia with equivocal transoesophageal echo in a prosthetic aortic valve',
    category: 'Infective endocarditis',
    subcategory: 'Prosthetic valve endocarditis multimodality imaging',
    learningObjective: 'Apply the 2023 ESC Endocarditis and 2023 Duke-ISCVID multimodality imaging criteria (18F-FDG PET/CT and cardiac CT) in suspected prosthetic valve endocarditis.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 100,
    patientDemographics: '68-year-old man presenting with persistent fever and rigors 18 months after valve surgery.',
    medicalHistory: 'Bioprosthetic aortic valve replacement 18 months ago for calcific aortic stenosis. Three separate sets of blood cultures grow Enterococcus faecalis.',
    clinicalExamination: 'Temperature 38.6°C, BP 124/70 mmHg, HR 92 bpm, stable ejection systolic murmur, no new diastolic murmur, no peripheral stigmata, PR interval 230 ms (baseline 170 ms).',
    clinicalVignette:
      'A 68-year-old man who underwent bioprosthetic aortic valve replacement 18 months ago presents with persistent fever and three positive blood culture sets growing Enterococcus faecalis. Transthoracic and transoesophageal echocardiography are heavily limited by acoustic shadowing from the prosthetic sewing ring, showing no definite vegetation or dehiscence (classified as "possible" endocarditis). However, his ECG reveals a newly prolonged PR interval (230 ms vs 170 ms baseline). Under the 2023 ESC Infective Endocarditis Guidelines and 2023 Duke-ISCVID criteria, what is the single most valuable next diagnostic investigation to establish definite prosthetic valve endocarditis and detect paravalvular abscess?',
    investigations: [
      { label: 'Blood cultures (x3)', value: 'Enterococcus faecalis (typical IE pathogen — Major Microbiological Criterion)', abnormal: true },
      { label: 'TTE & TOE', value: 'Acoustic shadowing around prosthetic ring; equivocal / no definite vegetation', abnormal: true },
      { label: '12-lead ECG', value: 'New first-degree AV block (PR 230 ms, previously 170 ms)', abnormal: true },
    ],
    options: [
      'Accept "possible" endocarditis, treat with 7 days of oral amoxicillin, and discharge',
      'Perform cardiac MRI with gadolinium to visualise prosthetic leaflet vegetations',
      'Order routine exercise stress echocardiography to unmask leaflet dysfunction',
      'Repeat transthoracic echocardiography alone in 4 weeks',
      'Perform ECG-gated cardiac CT angiography AND/OR myocardial-suppressed 18F-FDG PET/CT (both Class I major imaging modalities for suspected prosthetic valve endocarditis and paravalvular complications)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'In suspected prosthetic valve endocarditis (PVE), acoustic shadowing lowers TOE sensitivity (~80%). Under both the 2023 ESC IE Guidelines (Class I, Level B) and the 2023 Duke-ISCVID criteria, ECG-gated cardiac CT angiography (superior spatial resolution for paravalvular abscess, pseudoaneurysm, and fistula — strongly suspected here given new PR prolongation!) and 18F-FDG PET/CT (high sensitivity/specificity >3 months post-surgery — he is 18 months post-AVR — for abnormal periprosthetic metabolic activity AND occult septic emboli) serve as MAJOR imaging criteria that reclassify "possible" PVE into "definite" PVE and guide urgent Endocarditis Team surgical planning.',
    incorrectOptionExplanations: {
      '0': 'Enterococcus faecalis bacteraemia in a prosthetic valve with new PR prolongation represents high-risk PVE with probable aortic root abscess; 7 days of oral therapy would be fatal.',
      '1': 'Cardiac MRI has poor spatial/temporal resolution for small mobile prosthetic vegetations and suffers ferromagnetic artefact from prosthetic valve rings.',
      '2': 'Exercise stress echo is contraindicated in acute suspected endocarditis and provides zero anatomical data on perivalvular abscess.',
      '3': 'Waiting 4 weeks allows unchecked aortic root abscess progression to complete heart block, aortic-to-RA/RV fistula, septic shock, or valve dehiscence.',
    },
    pathophysiology:
      'Prosthetic valve infection typically initiates at the sewing ring–annulus junction rather than leaflet tips, invading directly into the membranous interventricular septum and AV node (explaining new PR prolongation/AV block) while hidden behind prosthetic echo shadowing.',
    clinicalReasoning:
      'New AV block (PR prolongation) in aortic valve endocarditis is a red flag for perivalvular aortic root abscess, which is an urgent surgical indication (Class I). Cardiac CT defines root abscess/coronary anatomy for the surgeon, while 18F-FDG PET/CT confirms active perivalvular inflammation (>3 months post-implant to avoid sterile post-surgical uptake) and screens for extracardiac septic emboli/primary colonic portal of entry (crucial in E. faecalis!).',
    clinicalManagementImplications:
      'Convene the Endocarditis Team immediately, obtain ECG-gated cardiac CT ± 18F-FDG PET/CT, initiate guideline IV therapy for E. faecalis PVE (ampicillin + ceftriaxone for 6 weeks — avoiding aminoglycoside nephrotoxicity), monitor telemetry for complete heart block, plan urgent surgery if abscess confirmed, and arrange colonoscopy once stable.',
    examinationPearl:
      'In prosthetic valve endocarditis with equivocal TOE: cardiac CT (best for root abscess/pseudoaneurysm) and 18F-FDG PET/CT (Class I major criterion >3 months post-implant) upgrade "possible" to "definite" PVE — and new PR prolongation = think aortic root abscess!',
    commonExaminationTrap:
      'Ruling out prosthetic valve endocarditis solely because TOE showed no clear vegetation despite acoustic shadowing and new PR prolongation.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'duke-iscvid-2023-ie-criteria', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct', 'echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0096',
    batchId: 'phase-7a-batch-02',
    title: 'Post-resuscitation coronary angiography timing after out-of-hospital cardiac arrest without ST-elevation',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Post-cardiac arrest coronary strategy',
    learningObjective: 'Apply COACT, TOMAHAWK, and 2023 ESC ACS Guidelines regarding immediate versus delayed/selective coronary angiography in resuscitated OHCA without ST elevation.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '63-year-old man resuscitated from witnessed out-of-hospital ventricular fibrillation arrest.',
    medicalHistory: 'Hypertension and hyperlipidaemia; collapsed at home. Bystander CPR initiated immediately; ROSC achieved after 14 minutes following two defibrillations.',
    clinicalExamination: 'Intubated, comatose (GCS 3T), BP 118/72 mmHg without vasopressors, HR 84 bpm regular, no recurrent ventricular arrhythmia, warm extremities, normal bedside echo without focal rupture.',
    clinicalVignette:
      'A 63-year-old man achieves return of spontaneous circulation (ROSC) after 14 minutes of resuscitation from a witnessed out-of-hospital ventricular fibrillation cardiac arrest. He remains comatose and mechanically ventilated, but is haemodynamically stable (BP 118/72 mmHg off vasopressors) with no recurrent arrhythmias or electrical instability. His post-ROSC 12-lead ECG shows sinus rhythm with mild non-specific lateral T-wave flattening and NO ST-segment elevation, NO posterior STEMI equivalents, and NO new left bundle branch block. Based on the COACT and TOMAHAWK trials and the 2023 ESC ACS / 2025 ACC/AHA ACS Guidelines, what is the most appropriate coronary angiography strategy?',
    investigations: [
      { label: 'Post-ROSC 12-lead ECG', value: 'Sinus rhythm 84 bpm; non-specific T-wave flattening; NO ST-segment elevation', abnormal: false },
      { label: 'Haemodynamics & rhythm', value: 'BP 118/72 mmHg off vasopressors; stable sinus rhythm; lactate falling (2.8 mmol/L)' },
    ],
    options: [
      'Avoid routine immediate (<2 h) coronary angiography (Class III); admit to ICU for targeted temperature/fever management, non-coronary aetiology assessment, and neurological recovery, reserving delayed/selective angiography unless haemodynamic or electrical instability develops',
      'Transfer emergently to the catheterisation laboratory within 30 minutes because routine immediate angiography significantly reduced 90-day mortality in COACT and TOMAHAWK',
      'Administer full-dose intravenous tenecteplase immediately in the emergency department',
      'Permanently rule out coronary angiography forever because absence of ST elevation excludes coronary artery disease',
      'Withdraw life-sustaining therapy immediately at 2 hours because GCS is 3T post-ROSC',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Both COACT (n=552, shockable rhythm without STEMI) and TOMAHAWK (n=554, all rhythms without STEMI) demonstrated that routine immediate coronary angiography in haemodynamically and electrically stable comatose OHCA survivors WITHOUT ST-segment elevation offers NO survival or neurological benefit over a delayed/selective strategy (and TOMAHAWK showed a modest signal toward higher composite death/severe neurological deficit with immediate cath). Accordingly, the 2023 ESC ACS Guidelines assign a Class III (Level A) recommendation AGAINST routine immediate angiography in stable OHCA survivors without persistent ST-segment elevation, favouring ICU stabilisation, non-coronary workup (e.g., CT head/PE if indicated), and delayed/selective angiography once neurological prognosis is clearer (or urgent cath only if shock/refractory VT/ongoing ischaemia emerges).',
    incorrectOptionExplanations: {
      '1': 'Both COACT and TOMAHAWK showed NO mortality benefit from routine immediate angiography in non-STE OHCA; immediate angiography is Class I ONLY when post-ROSC ECG shows persistent ST-segment elevation (or cardiogenic shock/electrical instability).',
      '2': 'Systemic thrombolysis is contraindicated without STEMI or confirmed massive PE and causes severe haemorrhage after CPR.',
      '3': 'Chronic or non-occlusive CAD can still underlie VF arrest; angiography is DEFERRED/SELECTIVE (performed after neurological recovery or if clinical instability arises), not permanently ruled out.',
      '4': 'Formal neurological prognostication must NEVER be performed at 2 hours post-ROSC; it requires multimodal assessment after ≥72 hours off sedation.',
    },
    pathophysiology:
      'In OHCA without ST elevation, the majority of deaths result from post-anoxic brain injury rather than acute occlusive coronary thrombosis (<15–20% have an acute culprit occlusion), so rushing stable patients to the cath lab delays ICU neuro-critical care without improving survival.',
    clinicalReasoning:
      'Apply the clean 2023 ESC post-ROSC coronary algorithm: (1) Persistent ST-elevation on post-ROSC ECG -> IMMEDIATE primary PCI (Class I); (2) No ST-elevation AND haemodynamically/electrically stable -> NO routine immediate angiography (Class III, A) -> ICU stabilisation + delayed/selective angiography; (3) No ST-elevation BUT cardiogenic shock or recurrent refractory VT/VF -> urgent angiography considered.',
    clinicalManagementImplications:
      'Admit to ICU, actively prevent fever (≤37.5°C), maintain normoxia/normocapnia and MAP ≥65 mmHg, evaluate non-cardiac arrest causes if appropriate, defer neuroprognostication until ≥72 h, and perform selective coronary angiography if he wakes neurologically intact or develops haemodynamic/electrical instability.',
    examinationPearl:
      'Post-OHCA without ST elevation (haemodynamically & electrically stable): COACT & TOMAHAWK -> Class III AGAINST routine immediate coronary angiography; proceed immediately ONLY if persistent ST-elevation, shock, or refractory electrical instability.',
    commonExaminationTrap:
      'Sending every resuscitated VF arrest patient straight to the cath lab regardless of a non-STE post-ROSC ECG and stable haemodynamics.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class III', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class III', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['angiography', 'ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0097',
    batchId: 'phase-7a-batch-02',
    title: 'Recurrent ICD shocks from incessant monomorphic ventricular tachycardia in ischaemic cardiomyopathy',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Ventricular tachycardia electrical storm',
    learningObjective: 'Execute a structured stepwise escalation protocol for ventricular tachycardia electrical storm including non-selective beta-blockade, deep sedation, autonomic modulation, and urgent catheter ablation.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '67-year-old man brought in after 7 appropriate ICD shocks within 4 hours.',
    medicalHistory: 'Prior anterior myocardial infarction (LVEF 28%) with secondary-prevention ICD. Taking bisoprolol 5 mg, ramipril, eplerenone, and dapagliflozin. No chest pain; normal electrolytes on admission (K+ 4.5 mmol/L, Mg2+ 1.0 mmol/L).',
    clinicalExamination: 'Agitated, diaphoretic, BP 106/68 mmHg between episodes, frequent recurrent sustained monomorphic VT at 185 bpm with identical RBBB superior-axis morphology triggering repeated painful ICD shocks.',
    clinicalVignette:
      'A 67-year-old man with ischaemic cardiomyopathy (LVEF 28%) presents in ventricular tachycardia electrical storm after receiving 7 appropriate ICD shocks in 4 hours for monomorphic VT (185 bpm, identical scar-related morphology). Serum potassium is 4.5 mmol/L, magnesium is 1.0 mmol/L, and acute coronary ischaemia is excluded. Despite intravenous amiodarone loading and intravenous metoprolol, he remains severely anxious and continues to have incessant recurrent monomorphic VT every 10 minutes. What is the most appropriate next management bundle under the 2022 ESC VA/SCD Guidelines?',
    investigations: [
      { label: 'ICD interrogation & ECG', value: '7 appropriate shocks in 4 h for identical monomorphic VT (185 bpm); ATP occasionally terminates', abnormal: true },
      { label: 'Electrolytes & ischaemia screen', value: 'K+ 4.5 mmol/L, Mg2+ 1.0 mmol/L; hs-cTnI minimally elevated without acute dynamic ischaemia' },
    ],
    options: [
      'Switch beta-blocker to intravenous flecainide to slow scar-circuit conduction',
      'Escalate sympathetic blockade (switch to non-selective beta-blocker propranolol, provide deep sedation/anxiolysis or intubation, and consider left stellate ganglion block), optimise ICD programming (ATP/extended detection to minimise painful shocks), and arrange urgent catheter ablation of the monomorphic VT substrate',
      'Apply a permanent magnet over the ICD indefinitely and discharge once amiodarone reaches steady state',
      'Administer intravenous verapamil 10 mg bolus because monomorphic VT responds reliably to calcium channel blockers',
      'Stop all beta-blockers immediately because they worsen hypotension in LVEF 28%',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Electrical storm (≥3 separate VT/VF episodes in 24 h) creates a vicious positive feedback loop of painful ICD shocks -> massive sympathetic catecholamine surge -> further VT. Under the 2022 ESC VA/SCD Guidelines, the cornerstone escalation bundle includes: (1) switching from beta-1 selective metoprolol to a NON-SELECTIVE beta-blocker (propranolol — proven superior to metoprolol in RCT for electrical storm due to combined β1+β2 blockade); (2) deep sedation/analgesia (up to general anaesthesia/intubation) and percutaneous left stellate ganglion block for refractory sympathetic drive (Class IIb); (3) ICD reprogramming (ATP therapies, higher/longer detection zones) to stop unnecessary shock-induced adrenergic surges; and (4) URGENT catheter ablation (Class I, Level B) for incessant or drug-refractory scar-related monomorphic VT.',
    incorrectOptionExplanations: {
      '0': 'Class IC antiarrhythmics (flecainide) are strictly CONTRAINDICATED (Class III) in structural/ischaemic heart disease due to pro-arrhythmia and increased mortality.',
      '2': 'Temporary magnet placement may pause inappropriate or relentless painful shocks ONLY under continuous monitored external defibrillator readiness, never indefinitely or for discharge.',
      '3': 'IV verapamil is contraindicated in scar-related structural VT with LVEF 28% because negative inotropy and vasodilation precipitate haemodynamic collapse (verapamil is only for idiopathic fascicular VT in structurally normal hearts).',
      '4': 'Sympathetic blockade is the single most effective medical pillar in electrical storm; stopping beta-blockers unleashes catastrophic catecholamine-driven incessant VT.',
    },
    pathophysiology:
      'Re-entrant monomorphic VT circulates around slow-conducting surviving myocardial channels within healed post-MI scar; endogenous catecholamine surges triggered by pain and anxiety shorten refractoriness and accelerate re-entry, which non-selective β1/β2 blockade (propranolol) and stellate ganglion block directly interrupt.',
    clinicalReasoning:
      'Always address reversible triggers first (K+ >4.0–4.5, Mg2+ >1.0, ischaemia, heart failure decompensation, drug toxicity), break the shock–catecholamine cycle (propranolol + IV amiodarone + deep sedation + ATP reprogramming ± stellate ganglion block), and proceed to urgent catheter ablation (Class I) for monomorphic VT storm.',
    clinicalManagementImplications:
      'Initiate oral/NG propranolol (replacing metoprolol) alongside IV amiodarone (or procainamide/lidocaine), provide deep sedation (propofol/midazolam ± intubation), reprogramme ICD to maximise painless ATP, consider bedside ultrasound-guided left stellate ganglion block, and transfer urgently for VT catheter ablation.',
    examinationPearl:
      'In VT electrical storm: non-selective PROPRANOLOL outperforms beta-1 selective metoprolol; deep sedation + left stellate ganglion block break sympathetic storm; and catheter ablation is Class I for incessant/storm scar-related monomorphic VT.',
    commonExaminationTrap:
      'Administering IV verapamil or flecainide for monomorphic VT in ischaemic cardiomyopathy (both Class III harmful), or failing to break the painful-shock sympathetic surge.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0098',
    batchId: 'phase-7a-batch-02',
    title: 'Bidirectional ventricular tachycardia and hyperkalaemia following addition of amiodarone',
    category: 'Cardiovascular pharmacology',
    subcategory: 'Digoxin toxicity and P-glycoprotein drug interactions',
    learningObjective: 'Recognise severe digoxin toxicity precipitated by AKI and P-glycoprotein inhibition and prioritise digoxin-specific Fab fragments.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 90,
    patientDemographics: '79-year-old woman presenting with nausea, yellow-green visual halos, and presyncope.',
    medicalHistory: 'Permanent atrial fibrillation and heart failure taking digoxin 250 µg daily and furosemide. Started on oral amiodarone 2 weeks ago for paroxysmal ventricular ectopy without adjusting her digoxin dose. Had 3 days of gastroenteritis.',
    clinicalExamination: 'BP 88/54 mmHg, confused, irregular rapid pulse with intermittent pauses.',
    clinicalVignette:
      'A 79-year-old woman taking digoxin 250 µg daily presents with vomiting, confusion, yellow-green visual halos (xanthopsia), and hypotension (BP 88/54 mmHg) 2 weeks after starting oral amiodarone without digoxin dose reduction. Laboratory tests show eGFR 24 mL/min/1.73 m² (baseline 55), serum potassium 6.4 mmol/L, and serum digoxin level 4.8 nmol/L (3.8 ng/mL; therapeutic 0.6–1.2 ng/mL). Her telemetry strip demonstrates alternating beat-to-beat QRS axis reversal (bidirectional ventricular tachycardia) interspersed with high-grade AV block. What is the single most appropriate definitive emergency therapy?',
    investigations: [
      { label: 'Telemetry ECG', value: 'Bidirectional ventricular tachycardia alternating with high-grade AV block', abnormal: true },
      { label: 'Biochemistry & drug level', value: 'Serum K+ 6.4 mmol/L; eGFR 24 mL/min/1.73 m²; serum digoxin 3.8 ng/mL (4.8 nmol/L)', abnormal: true },
    ],
    options: [
      'Immediate high-energy synchronised DC cardioversion at 200 J as first-line treatment',
      'Rapid intravenous calcium gluconate 30 mL bolus followed by immediate haemodialysis for digoxin removal',
      'Immediate intravenous digoxin-specific antibody Fab fragments, while withholding digoxin and correcting volume/magnesium cautiously',
      'Intravenous amiodarone bolus to suppress bidirectional ventricular tachycardia',
      'Temporary transvenous overdrive ventricular pacing at 110 bpm as definitive standalone therapy',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'This patient has life-threatening digoxin toxicity precipitated by three classic factors: high maintenance dose (250 µg/day in an elderly woman), acute kidney injury reducing renal digoxin clearance, and amiodarone inhibition of P-glycoprotein (which doubles serum digoxin levels — requiring an empirical 50% digoxin dose reduction whenever amiodarone, verapamil, dronedarone, or clarithromycin is added). Bidirectional VT, hyperkalaemia (>5.0–5.5 mmol/L, reflecting profound systemic Na+/K+-ATPase poisoning), and haemodynamic instability are absolute Class I indications for immediate IV digoxin-specific antibody (Fab) fragments, which rapidly bind free digoxin, reverse arrhythmia, and lower potassium.',
    incorrectOptionExplanations: {
      '0': 'DC cardioversion in severe digoxin toxicity is notoriously refractory and can precipitate irreversible ventricular fibrillation or asystole; reserve only for pulseless arrest when Fab is not yet effective.',
      '1': 'Digoxin has a huge volume of distribution (~5–7 L/kg) and is NOT effectively dialysed; moreover, aggressive IV calcium has traditionally been avoided in digoxin toxicity due to risk of worsening intracellular calcium overload ("stone heart"), whereas Fab fragments directly reverse the hyperkalaemia.',
      '3': 'Amiodarone inhibits P-glycoprotein clearance of digoxin, worsens AV nodal block, and further prolongs toxicity.',
      '4': 'Transvenous pacing can mechanically irritate digoxin-sensitised myocardium into refractory VF and does not neutralise systemic Na+/K+-ATPase inhibition.',
    },
    pathophysiology:
      'Digoxin inhibits sarcolemmal Na+/K+-ATPase, raising intracellular Na+ and Ca2+ (via NCX), causing delayed afterdepolarisations (triggered activity: atrial tachycardia with block, bidirectional VT) while simultaneously blocking cellular K+ uptake (causing severe hyperkalaemia that correlates directly with mortality in acute/severe toxicity).',
    clinicalReasoning:
      'Recognise hallmark ECG manifestations of digoxin toxicity (bidirectional VT, regularised AF [complete AV block + junctional escape], atrial tachycardia with 2:1 block, frequent PVCs) — remembering that "reverse tick / Salvador Dali" ST scooping alone reflects digoxin EFFECT, not necessarily toxicity. Note that serum total digoxin assays become falsely elevated after Fab administration (measuring bound Fab-digoxin complexes); follow clinical response and ECG/potassium instead.',
    clinicalManagementImplications:
      'Administer IV digoxin-specific Fab fragments immediately, stop digoxin and interacting drugs, treat potassium cautiously with insulin-dextrose only if Fab is delayed (and monitor for rebound hypokalaemia once Fab reactivates Na+/K+-ATPase), and remember to cut digoxin dose by 50% whenever initiating amiodarone or verapamil.',
    examinationPearl:
      'Starting amiodarone, verapamil, or dronedarone inhibits P-glycoprotein and roughly DOUBLES digoxin levels (halve digoxin dose!). Life-threatening digoxin toxicity (bidirectional VT, K+ >5.5, shock, severe bradyarrhythmia) -> immediate IV digoxin-specific Fab fragments (digoxin is NOT dialysable).',
    commonExaminationTrap:
      'Attempting haemodialysis to clear digoxin (ineffective due to huge volume of distribution) or giving immediate high-energy DC cardioversion before Fab fragments.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0099',
    batchId: 'phase-7a-batch-02',
    title: 'Unexplained exertional dyspnoea with normal resting filling pressures on right heart catheterisation',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Exercise haemodynamics and occult HFpEF',
    learningObjective: 'Interpret invasive supine bicycle exercise right heart catheterisation thresholds (peak PAWP and ΔPAWP/ΔCO slope) to diagnose occult HFpEF.',
    difficulty: 'Advanced',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '68-year-old obese woman with unexplained exertional dyspnoea.',
    medicalHistory: 'Hypertension, BMI 34 kg/m², paroxysmal atrial fibrillation. Resting echocardiography shows LVEF 62%, normal RV function, mild LA enlargement (LAVI 36 mL/m²), and indeterminate resting E/e′ 11. NT-proBNP is normal at 98 ng/L (often suppressed in obesity).',
    clinicalExamination: 'Euvolaemic at rest, BP 136/80 mmHg, HR 68 bpm regular, clear lungs, no peripheral oedema.',
    clinicalVignette:
      'A 68-year-old woman (BMI 34 kg/m²) with unexplained NYHA Class III exertional dyspnoea, LVEF 62%, normal resting NT-proBNP (98 ng/L), and non-diagnostic resting echocardiography undergoes invasive right heart catheterisation with supine cycle ergometry. At rest: RAP 6 mmHg, mPAP 18 mmHg, PAWP 11 mmHg, and Fick cardiac output 4.6 L/min. At peak exercise (60 watts): RAP 14 mmHg, mPAP 44 mmHg, PAWP 31 mmHg, and cardiac output rises to 9.6 L/min (ΔPAWP = +20 mmHg, ΔCO = +5.0 L/min, ΔPAWP/ΔCO slope = 4.0 mmHg/L/min; ΔmPAP/ΔCO slope = 5.2 mmHg/L/min). What is the definitive haemodynamic diagnosis?',
    investigations: [
      { label: 'Resting RHC', value: 'RAP 6 mmHg, mPAP 18 mmHg, PAWP 11 mmHg, CO 4.6 L/min (normal resting pressures)' },
      { label: 'Peak supine exercise RHC (60 W)', value: 'mPAP 44 mmHg, PAWP 31 mmHg, CO 9.6 L/min; ΔPAWP/ΔCO = 4.0 mmHg/L/min', abnormal: true },
    ],
    options: [
      'Normal physiological cardiovascular exercise response because resting PAWP was under 15 mmHg',
      'Exercise-induced precapillary pulmonary arterial hypertension (Group 1 PAH)',
      'Deconditioning and obesity-related dyspnoea excluding cardiac pathology because NT-proBNP is <125 ng/L',
      'Occult heart failure with preserved ejection fraction (HFpEF) confirmed by invasive exercise PAWP ≥25 mmHg and ΔPAWP/ΔCO slope >2.0 mmHg/L/min',
      'Constrictive pericarditis confirmed by normal resting right atrial pressure',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Many patients with early or obesity-related HFpEF have completely normal resting filling pressures (PAWP <15 mmHg) and falsely low/normal NT-proBNP (due to increased natriuretic peptide clearance and reduced LV wall stress in obesity). Invasive exercise right heart catheterisation is the diagnostic gold standard (Borlaug et al., 2019 HFA-PEFF consensus, 2022 ESC/ERS PH Guidelines): an exercise PAWP ≥25 mmHg (here 31 mmHg) and/or a ΔPAWP/ΔCO slope >2.0 mmHg/L/min (here 20/5.0 = 4.0 mmHg/L/min) definitively confirms occult HFpEF and post-capillary exercise pulmonary hypertension (with ΔmPAP/ΔCO >3.0 mmHg/L/min driven by elevated left atrial pressure).',
    incorrectOptionExplanations: {
      '0': 'Normal resting PAWP (<15 mmHg) occurs in up to 40–50% of early HFpEF patients; during exercise, normal PAWP stays <25 mmHg with a ΔPAWP/ΔCO slope ≤2.0 mmHg/L/min.',
      '1': 'In precapillary exercise PH, mPAP rises steeply (ΔmPAP/ΔCO >3.0) while PAWP remains low (<25 mmHg, ΔPAWP/ΔCO ≤2.0); here PAWP surged to 31 mmHg (post-capillary LV filling abnormality).',
      '2': 'Obesity markedly lowers circulating NT-proBNP levels; up to 20–30% of haemodynamically proven obese HFpEF patients have normal NT-proBNP (<125 ng/L).',
      '4': 'Constrictive pericarditis demonstrates elevated resting RAP with prominent Y descent, ventricular interdependence (discordant LV/RV systolic pressures), and square-root dip-and-plateau morphology — not isolated exercise PAWP surge with normal resting RAP.',
    },
    pathophysiology:
      'In HFpEF, impaired active LV relaxation, myocardial stiffness, and left atrial myopathy prevent accommodation of increased venous return during exercise, causing abrupt steep elevations in LVEDP/PAWP that transmit passively into the pulmonary vasculature and trigger acute exertional dyspnoea.',
    clinicalReasoning:
      'Key invasive exercise RHC diagnostic cut-offs (ERS 2017 / HFA-ESC 2019 / ESC-ERS 2022): (1) Occult HFpEF / post-capillary exercise PH: peak supine exercise PAWP ≥25 mmHg or ΔPAWP/ΔCO slope >2.0 mmHg/L/min; (2) Exercise PH overall: ΔmPAP/ΔCO slope >3.0 mmHg/L/min (here 26/5 = 5.2, secondary to post-capillary PAWP rise of 4.0 mmHg/L/min).',
    clinicalManagementImplications:
      'Initiate proven HFpEF therapies: SGLT2 inhibitor (dapagliflozin/empagliflozin, Class I), structured weight-loss/incretin therapy for obesity-HFpEF (semaglutide per STEP-HFpEF / tirzepatide per SUMMIT), finerenone (FINEARTS-HF), loop diuretics as needed, and structured exercise training.',
    examinationPearl:
      'Invasive exercise RHC diagnostic gold standard for occult HFpEF: supine peak exercise PAWP ≥25 mmHg or ΔPAWP/ΔCO slope >2.0 mmHg/L/min — remember normal NT-proBNP NEVER excludes obese HFpEF!',
    commonExaminationTrap:
      'Ruling out HFpEF based on a normal resting PAWP (11 mmHg) and normal NT-proBNP (98 ng/L) in a patient with BMI 34 kg/m².',
    guidelineIds: [
      { id: 'hfa-esc-2019-hfpef-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ers-2017-exercise-haemodynamics', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['study-borlaug-2010-exercise-hfpef', 'trial-step-hfpef', 'trial-summit'],
    relatedModuleLinks: ['haemodynamics', 'trials', 'calculators'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0100',
    batchId: 'phase-7a-batch-02',
    title: 'Invasive mitral valve area calculation using the Gorlin equation during catheterisation',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Valvular haemodynamics — Gorlin equation',
    learningObjective: 'Calculate invasive mitral valve area using the Gorlin equation and interpret how heart rate, diastolic filling period, and concomitant mitral regurgitation affect Gorlin accuracy.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 110,
    patientDemographics: '57-year-old woman undergoing invasive haemodynamic assessment for rheumatic mitral stenosis.',
    medicalHistory: 'Childhood rheumatic fever; NYHA Class III dyspnoea with discordant echocardiographic gradients. Referred for simultaneous left ventricular and transseptal left atrial pressure recording.',
    clinicalExamination: 'BP 116/72 mmHg, HR 60 bpm regular, loud S1, opening snap, and rumbling mid-diastolic apical murmur.',
    clinicalVignette:
      'A 57-year-old woman with rheumatic mitral stenosis and trace (negligible) mitral regurgitation undergoes invasive cardiac catheterisation with simultaneous direct left atrial and left ventricular pressure measurement to calculate mitral valve area via the Gorlin equation (MVA = [CO / (DFP × HR)] / [37.7 × √ΔP], where CO is in mL/min, DFP is diastolic filling period in seconds per beat, HR is heart rate in bpm, and ΔP is mean transmitral diastolic pressure gradient in mmHg). Measured parameters are: Fick cardiac output = 4,500 mL/min (4.5 L/min), heart rate = 60 bpm, diastolic filling period = 0.50 s/beat (total diastolic filling time = 30 s/min), and mean transmitral gradient ΔP = 16 mmHg. What is the calculated mitral valve area, and how would severe concomitant mitral regurgitation affect this calculation if forward Fick CO alone is used?',
    investigations: [
      { label: 'Fick cardiac output & rate', value: 'CO = 4,500 mL/min; HR = 60 bpm; DFP = 0.50 s/beat (DFP × HR = 30 s/min)' },
      { label: 'Simultaneous LA–LV gradient', value: 'Mean transmitral diastolic gradient (ΔP) = 16 mmHg (√16 = 4)', abnormal: true },
    ],
    options: [
      'MVA ≈ 2.00 cm² (mild MS); concomitant severe MR would overestimate true MVA',
      'MVA ≈ 1.50 cm² (moderate MS); concomitant severe MR has no effect on Gorlin MVA',
      'MVA ≈ 0.50 cm² (critical MS); concomitant severe MR would overestimate true MVA',
      'MVA ≈ 0.85 cm² (severe MS); using PAWP instead of direct LA pressure always underestimates the true transmitral gradient',
      'MVA ≈ 1.00 cm² (severe MS); concomitant severe MR would cause forward Fick CO to UNDERESTIMATE true transmitral flow and thus UNDERESTIMATE (falsely shrink) calculated MVA',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Step-by-step Gorlin calculation: (1) Transmitral diastolic flow rate Q = CO / (DFP × HR) = 4,500 mL/min / (0.50 s/beat × 60 bpm) = 4,500 / 30 = 150 mL/diastolic second. (2) Denominator = 37.7 × √(ΔP) = 37.7 × √16 = 37.7 × 4 = 150.8. (3) MVA = 150 / 150.8 = 0.995 cm² ≈ 1.00 cm² (severe mitral stenosis, ≤1.5 cm²; very severe ≤1.0 cm²). Crucially, if significant mitral regurgitation is present, total diastolic forward flow crossing the mitral valve equals (forward systemic CO + regurgitant flow); plugging ONLY net forward Fick CO into the numerator underestimates true transmitral flow and therefore UNDERESTIMATES (falsely makes smaller / exaggerates severity of) the calculated Gorlin MVA.',
    incorrectOptionExplanations: {
      '0': '2.00 cm² results from dividing by 2 instead of √16 = 4, and reverses the direction of mitral regurgitation error.',
      '1': '1.50 cm² is mathematically incorrect (150 / 150.8 ≈ 1.00 cm²), and severe MR substantially distorts Gorlin MVA when forward CO is used.',
      '2': '0.50 cm² is half the true calculated value (150 / 150.8 ≈ 1.00 cm²) and reverses the MR error direction.',
      '3': 'First, the calculation yields 1.00 cm² (not 0.85 cm²); second, PAWP (rather than direct transseptal LA pressure) has phase delay and damping that OVERESTIMATES — not underestimates — the transmitral gradient unless properly realigned.',
    },
    pathophysiology:
      'The Gorlin formula applies the Torricelli orifice-flow relationship to pulsatile cardiac valves: mitral valve flow occurs exclusively during diastole (DFP × HR) with empirical constant 37.7 (vs 44.3 for the aortic valve during systole), meaning tachycardia drastically shortens DFP and spikes transmitral gradient quadratically.',
    clinicalReasoning:
      'Master the three classic cath-lab pitfalls of the Gorlin mitral valve equation: (1) Significant MR -> forward Fick CO underestimates total transmitral flow -> UNDERESTIMATES MVA (overestimates MS severity); (2) Unrealigned PAWP tracing -> delayed V wave / damped descent -> OVERESTIMATES transmitral gradient -> UNDERESTIMATES MVA; (3) Tachycardia -> shortens diastolic filling time -> raises ΔP sharply for the same anatomic MVA.',
    clinicalManagementImplications:
      'Confirm mitral valve morphology (Wilkins score) and absence of >mild MR or left atrial appendage thrombus on TOE; for symptomatic severe rheumatic MS (MVA ≤1.5 cm²) with favourable valve anatomy, percutaneous mitral commissurotomy (PMC) is Class I first-line therapy.',
    examinationPearl:
      'Gorlin constants: Mitral = 37.7 (diastolic filling period), Aortic = 44.3 (systolic ejection period). Concomitant significant MR or unrealigned PAWP both cause Gorlin to UNDERESTIMATE true MVA (falsely overestimating MS severity)!',
    commonExaminationTrap:
      'Using the aortic Gorlin constant (44.3) instead of the mitral constant (37.7), or thinking concomitant MR makes Gorlin MVA appear falsely larger instead of falsely smaller.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo', 'calculators'],
  }),
];
