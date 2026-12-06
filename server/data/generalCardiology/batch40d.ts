import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const BATCH_40D_QUESTIONS: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1989',
    batchId: 'phase-7a-batch-40',
    title: 'Diagnosis and haemodynamic evaluation of protein-losing enteropathy in failing Fontan circulation',
    category: 'Adult congenital heart disease',
    subcategory: 'Single-ventricle Fontan palliation',
    learningObjective: 'Recognise protein-losing enteropathy (diarrhoea, oedema, hypoalbuminaemia, elevated stool alpha-1-antitrypsin) in adult Fontan patients and mandate haemodynamic catheterisation to uncover correctable pathway obstruction.',
    difficulty: 'Advanced',
    questionType: 'Complication recognition',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '26-year-old man',
    medicalHistory: 'Tricuspid atresia palliated with an extracardiac total cavopulmonary connection (Fontan) at age 4. Presents with 3 months of watery diarrhoea, facial puffiness, pleural effusions, and marked ankle oedema.',
    clinicalExamination: 'BP 108/68 mmHg, HR 78 bpm, SpO2 93% on room air, ascites, bilateral leg oedema, hepatomegaly.',
    clinicalVignette: 'A 26-year-old man with an extracardiac Fontan circulation presents with chronic diarrhoea, bilateral pleural effusions, ascites, and generalised oedema. Blood tests show serum albumin 19 g/L (normal >35 g/L), low serum IgG, lymphopenia, normal urinary protein-to-creatinine ratio (no proteinuria), and markedly elevated faecal alpha-1-antitrypsin clearance. What is the diagnosis and most critical initial diagnostic step under ESC 2020 ACHD guidelines?',
    investigations: [
      { label: 'Serum albumin, IgG & Lymphocytes', value: 'Albumin 19 g/L, low IgG, lymphopenia; urine PCR completely normal (excludes nephrotic syndrome)', abnormal: true },
      { label: 'Faecal alpha-1-antitrypsin', value: 'Markedly elevated (confirms enteric protein loss)', abnormal: true }
    ],
    options: [
      'Nephrotic syndrome secondary to cyanotic nephropathy — perform renal biopsy',
      'Coeliac disease — start gluten-free diet alone without cardiac investigation',
      'Acute viral gastroenteritis — discharge with oral loperamide',
      'Fontan-associated protein-losing enteropathy (PLE) — perform urgent comprehensive cardiac catheterisation (and cross-sectional imaging) to identify and treat reversible Fontan pathway obstructions, elevated Fontan pressures, AV valve regurgitation, or aortopulmonary collaterals alongside targeted therapy (enteric-coated budesonide, diuretics, sildenafil/pulmonary vasodilators, and transplant evaluation)',
      'Initiate high-dose beta-blocker monotherapy to raise systemic venous pressure'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'In the Fontan circulation, systemic venous blood flows PASSIVELY through the lungs without a subpulmonary ventricle, driven solely by chronically elevated central venous pressure (10-15 mmHg) and low pulmonary vascular resistance. Chronic mesenteric venous hypertension and lymphatic congestion cause Fontan-associated protein-losing enteropathy (PLE) in ~5-15% of survivors, classically presenting with oedema/effusions/diarrhoea, severe hypoalbuminaemia, hypogammaglobulinaemia, lymphopenia, normal urine protein, and markedly elevated faecal alpha-1-antitrypsin! ESC 2020 ACHD guidelines emphasise that any patient presenting with PLE (or plastic bronchitis / failing Fontan) MUST undergo comprehensive haemodynamic cardiac catheterisation to search for correctable mechanical/haemodynamic lesions (Fontan conduit or pulmonary artery stenosis amenable to stenting, restrictive fenestration, AV valve regurgitation, arrhythmias, or aortopulmonary collaterals) alongside targeted medical therapy (high-protein MCT diet, diuretics, enteric-coated budesonide, pulmonary vasodilators such as sildenafil/bosentan in selected high-PVR cases, anticoagulation given severe thrombotic risk, and early heart +/- liver transplant evaluation for Fontan-associated liver disease [FALD]).',
    incorrectOptionExplanations: {
      '0': 'Normal urine protein-to-creatinine ratio cleanly excludes nephrotic syndrome; elevated stool alpha-1-antitrypsin confirms gastrointestinal protein loss (PLE).',
      '1': 'Treating Fontan PLE as primary bowel disease without evaluating Fontan haemodynamics misses lethal pathway obstruction and Fontan failure.',
      '2': 'PLE carries ~30-50% 5-year mortality without specialist ACHD intervention and is never benign viral gastroenteritis.',
      '4': 'Raising systemic venous pressure worsens mesenteric lymphatic leak and PLE.'
    },
    pathophysiology: 'Chronically elevated central venous pressure (>14-18 mmHg) in the passive Fontan circuit impedes thoracic duct lymphatic drainage and elevates intestinal capillary/lymphatic pressure, leaking albumin, immunoglobulins, and lymphocytes directly into the gut lumen.',
    clinicalReasoning: 'Adult Fontan + oedema/effusions/diarrhoea + low albumin/IgG/lymphocytes + zero proteinuria + high faecal alpha-1-antitrypsin = Fontan PLE -> ALWAYS perform haemodynamic catheterisation to fix pathway obstruction/collaterals + medical therapy (budesonide/diuretics/sildenafil) + assess FALD & transplant.',
    clinicalManagementImplications: 'Screen simultaneously for Fontan-associated liver disease (FALD — universal hepatic fibrosis/cirrhosis risk requiring periodic elastography/MRI and AFP surveillance) and ensure therapeutic anticoagulation if atrial arrhythmia or thromboembolism is present.',
    examinationPearl: 'Fontan complications triad: (1) Protein-losing enteropathy (low albumin/IgG/lymphocytes + HIGH faecal alpha-1-antitrypsin -> ALWAYS do cardiac cath to rule out pathway stenosis!), (2) Fontan-associated liver disease (FALD), (3) Plastic bronchitis (expectorated bronchial casts).',
    commonExaminationTrap: 'Assuming hypoalbuminaemia and oedema in a Fontan adult is nephrotic syndrome or hepatic synthetic failure alone without checking stool alpha-1-antitrypsin and performing Fontan catheterisation.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'I', levelOfEvidence: 'C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'I', levelOfEvidence: 'C' }
    ],
    relatedModuleLinks: ['haemodynamics', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1990',
    batchId: 'phase-7a-batch-40',
    title: 'Anatomical hallmarks, pre-excitation, and surgical cone repair in Ebstein anomaly',
    category: 'Adult congenital heart disease',
    subcategory: 'Ebstein anomaly of the tricuspid valve',
    learningObjective: 'Identify apical septal tricuspid leaflet displacement (>=8 mm/m2), right-sided WPW accessory pathways, and Class I surgical cone repair indications in adult Ebstein anomaly.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '33-year-old woman',
    medicalHistory: 'Congenital Ebstein anomaly followed since childhood. Progressive exertional dyspnoea (NYHA class III), recurrent orthodromic/pre-excited tachyarrhythmias, and progressive cyanosis on exertion (SpO2 drops from 94% to 84%).',
    clinicalExamination: 'Widely split S1 ("sail sound"), holosystolic TR murmur, mild exertional cyanosis.',
    clinicalVignette: 'A 33-year-old woman with Ebstein anomaly (apical displacement of the septal tricuspid leaflet by 18 mm/m2 with a large atrialised right ventricle and severe tricuspid regurgitation) develops progressive NYHA class III dyspnoea, progressive RV dilatation on CMR, and exertional desaturation (SpO2 84%) from right-to-left shunting across a patent foramen ovale. Her 12-lead ECG shows right bundle branch block, tall "Himalayan" P waves, and a short PR interval with delta waves suggesting a right-sided accessory pathway. What is the Class I ESC 2020 ACHD management strategy?',
    investigations: [
      { label: 'Echocardiogram & CMR', value: 'Septal TV leaflet displaced 18 mm/m2 (>=8 mm/m2), severe TR, large atrialised RV, progressive RV dilatation, PFO right-to-left shunt', abnormal: true },
      { label: '12-lead ECG', value: 'Tall P waves, RBBB, short PR with delta wave (right-sided accessory pathway)', abnormal: true }
    ],
    options: [
      'Close the PFO percutaneously as standalone therapy without repairing the severe tricuspid regurgitation',
      'Watchful waiting until irreversible biventricular failure develops',
      'Perform isolated surgical mechanical tricuspid valve replacement without evaluating the accessory pathway',
      'Initiate bosentan and sildenafil because exertional cyanosis proves Eisenmenger syndrome',
      'Perform preoperative electrophysiology study and catheter ablation of the right-sided accessory pathway(s) followed by surgical tricuspid valve repair (preferably anatomical Cone repair) with PFO/ASD closure at a specialised ACHD surgical centre'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Ebstein anomaly is defined by failure of delamination of the septal and posterior tricuspid valve leaflets, resulting in apical displacement >=8 mm/m2 into the RV cavity, a thin-walled "atrialised" RV, severe tricuspid regurgitation, and an ASD/PFO in >80% (causing right-to-left cyanotic shunting). Uniquely, 15-25% of Ebstein patients harbour right-sided accessory pathways (often MULTIPLE right free-wall/posteroseptal pathways!) causing WPW and pre-excited AF/sudden death. Under ESC 2020 ACHD guidelines, surgical repair — specifically the anatomical CONE RECONSTRUCTION (mobilising and suturing native leaflets into a 360-degree functional tricuspid cone) by an experienced congenital surgeon — carries a Class I Level C recommendation for severe TR with symptoms (NYHA >II) or objective exercise deterioration (and Class IIa for progressive RV dilatation/dysfunction or cyanosis). Crucially, preoperative EP study and catheter ablation of accessory pathways (Class I) MUST be performed before surgery (because surgical plication/rings make post-op ablation exceedingly difficult), and PFO/ASD closure is performed concomitantly ONLY if haemodynamically tolerated (never closing an ASD/PFO in isolation without fixing severe TR, which drops LV preload/CO!).',
    incorrectOptionExplanations: {
      '0': 'Closing the PFO alone without repairing severe TR eliminates a decompressive right-to-left shunt when RV forward output is failing, risking acute low cardiac output and right-sided collapse.',
      '1': 'She already has NYHA III symptoms, progressive RV dilatation, and exertional cyanosis — meeting Class I indications for surgical repair before irreversible RV failure ensues.',
      '2': 'Valve repair (Cone procedure) is strongly preferred over valve replacement (especially avoiding thrombogenic mechanical tricuspid valves), AND pre-op EP ablation of accessory pathways is essential before annular surgery.',
      '3': 'Exertional cyanosis in Ebstein anomaly is caused by severe TR pushing blood right-to-left across the PFO at NORMAL pulmonary artery pressure, NOT pulmonary arterial hypertension/Eisenmenger syndrome!'
    },
    pathophysiology: 'Apical leaflet displacement leaves a small functional RV and severe tricuspid incompetence; elevated right atrial pressure drives venous blood right-to-left across the PFO despite low pulmonary vascular resistance, while malformed AV fibrous annulus continuity creates multiple right-sided WPW pathways.',
    clinicalReasoning: 'Ebstein anomaly (apical septal leaflet >=8 mm/m2 + Himalayan P waves + WPW) + symptomatic severe TR / progressive RV dilatation / cyanosis -> Step 1: Pre-op EP study & ablation of right-sided accessory pathway(s) -> Step 2: Surgical Cone tricuspid repair + PFO closure at specialist ACHD centre (Class I).',
    clinicalManagementImplications: 'If functional RV size is severely diminished with high risk of post-repair RV failure, the surgeon may add a bidirectional Glenn (cavopulmonary) shunt ("1.5-ventricle repair") to unload the right ventricle.',
    examinationPearl: 'Ebstein anomaly: Apical displacement of septal TV leaflet >=8 mm/m2 + "Himalayan" P waves + right-sided WPW (15-25%, often multiple!). Always ablate accessory pathways BEFORE surgery -> Surgical CONE repair (Class I for symptomatic severe TR). Note: Maternal lithium exposure is a classic teratogenic link!',
    commonExaminationTrap: 'Diagnosing Eisenmenger syndrome from exertional cyanosis in Ebstein anomaly (PA pressure is normal!), or closing the PFO percutaneously without addressing severe TR.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'I', levelOfEvidence: 'C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['echo', 'cmr', 'ecg', 'qbank']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1991',
    batchId: 'phase-7a-batch-40',
    title: 'Anti-IL-1 therapy (anakinra / rilonacept) for colchicine-resistant, corticosteroid-dependent recurrent pericarditis',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Refractory recurrent pericarditis',
    learningObjective: 'Select interleukin-1 blockers (anakinra or rilonacept) for colchicine-resistant, corticosteroid-dependent recurrent pericarditis with an inflammatory phenotype (AIRTRIP / RHAPSODY).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '44-year-old woman',
    medicalHistory: 'Four episodes of recurrent idiopathic pericarditis over 18 months. Currently taking colchicine 0.5 mg BD and prednisolone 15 mg OD; every attempt to taper prednisolone below 12.5 mg triggers severe pleuritic chest pain, fever, and CRP spike.',
    clinicalExamination: 'Cushingoid facies, BP 136/82 mmHg, pericardial friction rub.',
    clinicalVignette: 'A 44-year-old woman with colchicine-resistant, corticosteroid-dependent recurrent pericarditis experiences her fourth inflammatory relapse (severe pleuritic chest pain, fever 38.1 C, CRP 88 mg/L, marked diffuse pericardial oedema and late gadolinium enhancement on cardiac MRI) whenever prednisolone is tapered below 12.5 mg daily despite full-dose colchicine and NSAIDs. She has significant steroid toxicity (weight gain, osteopenia). Which targeted therapy carries an ESC 2025 Myocarditis and Pericarditis Class I / Level A-B recommendation to achieve rapid remission and successful corticosteroid withdrawal?',
    investigations: [
      { label: 'Inflammatory phenotype', value: 'Fever 38.1 C, CRP 88 mg/L, recurrent relapse on prednisolone <12.5 mg + colchicine', abnormal: true },
      { label: 'Cardiac MRI', value: 'Intense pericardial T2 oedema and circumferential pericardial LGE (active inflammatory phenotype)', abnormal: true }
    ],
    options: [
      'Interleukin-1 (IL-1) pathway blockade (anakinra daily SC or rilonacept weekly SC), supported by AIRTRIP and RHAPSODY trials, permitting rapid tapering and complete discontinuation of corticosteroids',
      'Increase oral prednisolone permanently to 60 mg daily lifelong',
      'Immediate open surgical total pericardiectomy without trialling targeted biologic therapy',
      'Start empirical 4-drug anti-tuberculous chemotherapy despite zero epidemiological risk or effusion',
      'Switch colchicine to oral methotrexate monotherapy and stop all anti-inflammatories immediately'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Recurrent pericarditis with an inflammatory phenotype (fever, markedly elevated CRP, pericardial T2 oedema and LGE on CMR) is an autoinflammatory NLRP3 inflammasome-driven disorder mediated directly by interleukin-1 (IL-1alpha and IL-1beta). In two landmark randomised withdrawal trials — AIRTRIP (anakinra, IL-1 receptor antagonist, JAMA 2016: 90% recurrence reduction) and RHAPSODY (rilonacept, weekly IL-1alpha/beta trap, NEJM 2021: 96% reduction in recurrence risk, HR 0.04, p < 0.001, with rapid pain/CRP resolution within days) — IL-1 blockade achieved dramatic, steroid-free durable remission! Accordingly, ESC 2025 Myocarditis and Pericarditis guidelines recommend anti-IL-1 agents (anakinra or rilonacept, Class I) for colchicine-resistant, corticosteroid-dependent recurrent pericarditis with evidence of systemic/pericardial inflammation (high CRP / CMR pericardial LGE), enabling safe corticosteroid withdrawal and sparing patients lifelong steroid toxicity or premature pericardiectomy.',
    incorrectOptionExplanations: {
      '1': 'Escalating to high-dose 60 mg prednisolone worsens Cushingoid toxicity, osteoporosis, and paradoxically deepens long-term steroid dependency and recurrence.',
      '2': 'Surgical pericardiectomy is reserved as a last resort for truly refractory cases failing medical/biologic therapy or chronic non-inflammatory constrictive pericarditis — NOT before trialling IL-1 blockade.',
      '3': 'Empirical TB therapy is reserved for tuberculous pericarditis in endemic regions or confirmed mycobacterial/ADA-positive exudates, not idiopathic recurrent autoinflammatory pericarditis.',
      '4': 'Methotrexate is an older third-line steroid-sparing agent with far slower onset and much weaker trial evidence than IL-1 blockers (AIRTRIP/RHAPSODY).'
    },
    pathophysiology: 'Pericardial mesothelial injury releases damage-associated molecular patterns activating the NLRP3 inflammasome and caspase-1, driving massive IL-1beta secretion; direct IL-1 blockade breaks the autoinflammatory amplification loop completely.',
    clinicalReasoning: 'Recurrent pericarditis failing NSAID + colchicine + steroid-dependent WITH inflammatory phenotype (high CRP / fever / CMR pericardial LGE) -> Anti-IL-1 biologic (Anakinra [AIRTRIP] or Rilonacept [RHAPSODY], ESC 2025 Class I) -> rapidly taper steroids off! (Screen for latent TB/hepatitis before starting.)',
    clinicalManagementImplications: 'Screen for latent tuberculosis (IGRA/CXR) and active infection prior to starting anakinra or rilonacept, taper corticosteroids off smoothly once remission is achieved, and continue IL-1 blockade for sufficient duration (often >=6-12 months with slow taper/CMR guidance) to prevent rebound.',
    examinationPearl: 'Colchicine-resistant, steroid-dependent recurrent pericarditis + inflammatory phenotype (high CRP / CMR LGE) -> Anti-IL-1 therapy: Anakinra (AIRTRIP) or Rilonacept (RHAPSODY, HR 0.04!) — ESC 2025 Class I! Always screen for latent TB before starting.',
    commonExaminationTrap: 'Recommending lifelong high-dose prednisolone or premature pericardiectomy instead of IL-1 blockade (anakinra/rilonacept) in inflammatory recurrent pericarditis.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'I', levelOfEvidence: 'A' }
    ],
    relatedModuleLinks: ['cmr', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1992',
    batchId: 'phase-7a-batch-40',
    title: 'Sex-specific elective repair thresholds for infrarenal abdominal aortic aneurysm',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Abdominal aortic aneurysm',
    learningObjective: 'Apply sex-specific infrarenal AAA elective surgical/EVAR diameter thresholds (>=55 mm in men vs >=50 mm in women) and recognise rapid growth or symptomatic/saccular morphology triggers.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '69-year-old woman',
    medicalHistory: 'Former 40-pack-year smoker with hypertension and hyperlipidaemia. Asymptomatic infrarenal abdominal aortic aneurysm detected on abdominal ultrasound 2 years ago.',
    clinicalExamination: 'Non-tender pulsatile central abdominal mass, BP 128/74 mmHg, intact femoral pulses.',
    clinicalVignette: 'A 69-year-old asymptomatic woman with a 40-pack-year smoking history undergoes surveillance CT angiography of her fusiform infrarenal abdominal aortic aneurysm. The maximal orthogonal outer-to-outer diameter has expanded from 46 mm 12 months ago to 51 mm today. She has good functional capacity and suitable infrarenal neck anatomy for endovascular repair. What is the ESC 2024 PAAD guideline-recommended management?',
    investigations: [
      { label: 'CT aortogram (infrarenal AAA)', value: 'Maximal diameter 51 mm in a woman (increased from 46 mm 12 months ago)', abnormal: true },
      { label: 'Symptoms', value: 'Asymptomatic, non-tender', abnormal: false }
    ],
    options: [
      'Defer elective repair and repeat ultrasound in 12 months because AAA repair is never indicated below 55 mm in either sex',
      'Refer for elective infrarenal AAA repair (EVAR or open surgical repair based on anatomy and life expectancy) because the Class I elective repair threshold in WOMEN is >=50 mm (vs >=55 mm in men) given women\'s 3-to-4-fold higher rupture risk at matched diameters',
      'Start high-dose oral doxycycline specifically to shrink the aneurysm below 40 mm',
      'Switch her antihypertensive to a fluoroquinolone-based regimen',
      'Discharge from surveillance because fusiform AAAs under 55 mm have zero risk of rupture'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Because women have smaller native reference aortic diameters, a 50 mm infrarenal AAA in a woman represents substantially greater relative dilatation and carries a 3-to-4-fold higher annual rupture rate than a 50 mm AAA in a man. Accordingly, ESC 2024 PAAD guidelines (and SVS/ESVS AAA guidelines) establish sex-specific elective repair thresholds: >=55 mm in MEN (Class I Level A, supported by UKSAT and ADAM trials) and >=50 mm in WOMEN (Class I Level C)! Elective repair is also indicated regardless of diameter for rapid expansion (>=10 mm/year or >=5 mm/6 months), saccular morphology (higher focal rupture risk), or ANY symptomatic AAA (back/abdominal pain or tenderness -> urgent/emergent repair!). Choice between EVAR (lower 30-day perioperative mortality, requires lifelong endoleak surveillance) and open surgical repair (superior long-term durability without reintervention) is individualised by anatomy, surgical risk, and life expectancy.',
    incorrectOptionExplanations: {
      '0': '55 mm is the threshold for MEN; applying the male 55 mm cut-off to women exposes them to preventable fatal AAA rupture.',
      '2': 'In the N-TA3CT randomised trial, doxycycline failed completely to slow AAA expansion or reduce diameter.',
      '3': 'Fluoroquinolones INCREASE the risk of aortic aneurysm rupture and dissection and must be avoided in patients with aortic aneurysms.',
      '4': 'A 51 mm AAA in a woman already crosses the >=50 mm elective repair threshold and must never be discharged.'
    },
    pathophysiology: 'Smoking-induced elastolysis and matrix metalloproteinase degradation weaken the infrarenal aortic wall; because female baseline aortic diameter is smaller, wall stress (Law of Laplace) reaches critical rupture thresholds at 50 mm rather than 55 mm.',
    clinicalReasoning: 'Infrarenal AAA elective repair cut-offs (ESC 2024 PAAD): MEN >=55 mm; WOMEN >=50 mm; Rapid growth >=10 mm/yr (or >=5 mm/6m); ANY symptomatic or saccular AAA -> elective EVAR vs open repair + strict smoking cessation + statin + BP control (AVOID fluoroquinolones!).',
    clinicalManagementImplications: 'Ensure smoking cessation (strongest modifiable driver of AAA expansion), statin/BP optimisation, and multidisciplinary vascular team review for EVAR versus open surgical repair.',
    examinationPearl: 'Infrarenal AAA elective repair cut-offs (ESC 2024 PAAD): MEN >=55 mm; WOMEN >=50 mm; rapid growth >=10 mm/yr (or >=5 mm/6m); saccular or symptomatic AAA. Remember: smoking accelerates growth; AVOID fluoroquinolones; doxycycline does NOT slow growth!',
    commonExaminationTrap: 'Applying the male 55 mm AAA repair threshold to a woman with a 51 mm AAA.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'I', levelOfEvidence: 'C' }
    ],
    relatedModuleLinks: ['ct', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1993',
    batchId: 'phase-7a-batch-40',
    title: 'Emergency TEVAR for complicated acute Stanford Type B aortic dissection with malperfusion',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Acute Type B aortic dissection',
    learningObjective: 'Distinguish uncomplicated from complicated acute Type B aortic dissection (organ/limb malperfusion, refractory pain/HTN, rupture) and mandate emergency TEVAR as Class I first-line intervention.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '61-year-old man',
    medicalHistory: 'Hypertension. Admitted 6 hours ago with acute Stanford Type B aortic dissection managed initially with IV esmolol and nicardipine.',
    clinicalExamination: 'Suddenly develops severe diffuse abdominal pain, oliguria (urine output 5 mL/h), a cold pulseless pale right lower limb, and refractory back pain despite BP 112/68 mmHg and HR 58 bpm.',
    clinicalVignette: 'Six hours after admission for an acute Stanford Type B aortic dissection (primary entry tear 2 cm distal to the left subclavian artery), a 61-year-old man develops severe abdominal pain, rising arterial lactate (5.2 mmol/L), acute anuria, and a cold pulseless right leg despite optimal IV esmolol anti-impulse therapy (BP 112/68 mmHg, HR 58 bpm). Repeat CT aortography demonstrates dynamic true-lumen collapse compressing the superior mesenteric, bilateral renal, and right common iliac arteries. What is the Class I life-saving definitive intervention?',
    investigations: [
      { label: 'Repeat CT aortogram', value: 'Dynamic true-lumen collapse with visceral (SMA), renal, and right iliofemoral malperfusion', abnormal: true },
      { label: 'Arterial lactate & Urine output', value: 'Lactate 5.2 mmol/L, acute anuria, cold pulseless right leg', abnormal: true }
    ],
    options: [
      'Continue conservative medical anti-impulse therapy alone because Type B dissections are always treated medically',
      'Administer intravenous unfractionated heparin and alteplase to recanalise the superior mesenteric and iliac arteries',
      'Emergency thoracic endovascular aortic repair (TEVAR) to cover the proximal primary entry tear, re-expand the true lumen, and restore visceral, renal, and limb perfusion (Class I Level B)',
      'Emergency open median sternotomy ascending aortic replacement',
      'Watchful observation for 14 days until the subacute phase before considering any intervention'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'While UNCOMPLICATED acute Stanford Type B aortic dissection is managed initially with anti-impulse medical therapy (IV beta-blocker + analgesia, considering subacute TEVAR at 14-90 days if high-risk anatomical features like aortic diameter >=40 mm or entry tear >=10 mm are present), the onset of COMPLICATED acute Type B dissection — defined by end-organ/visceral/renal/spinal/limb MALPERFUSION, aortic rupture/haemothorax, periaortic haematoma, rapid expansion, or refractory pain/hypertension despite optimal IV medical therapy — is a surgical/endovascular emergency! ESC 2024 PAAD guidelines issue a Class I Level B recommendation for EMERGENCY THORACIC ENDOVASCULAR AORTIC REPAIR (TEVAR) as first-line therapy over open surgery (dramatically lower perioperative mortality and paraplegia risk): covering the proximal entry tear depressurises the false lumen, immediately re-expands the collapsed true lumen, and restores downstream mesenteric, renal, and limb perfusion (supplemented by branch stenting/fenestration if static branch obstruction persists).',
    incorrectOptionExplanations: {
      '0': 'Medical therapy alone in complicated Type B dissection with visceral/renal/limb malperfusion carries >50-80% mortality from bowel necrosis and multiorgan failure.',
      '1': 'Anticoagulation and fibrinolysis are strictly contraindicated in acute aortic dissection (causing fatal aortic rupture and false-lumen expansion).',
      '3': 'Open ascending aortic replacement via sternotomy treats Type A dissection; this dissection begins distal to the left subclavian artery (Type B) and is treated first-line by TEVAR.',
      '4': 'Waiting 14 days for the subacute phase applies ONLY to uncomplicated high-risk Type B dissection — active bowel/renal/limb ischaemia requires IMMEDIATE emergency TEVAR today.'
    },
    pathophysiology: 'High-pressure inflow through the proximal descending entry tear pressurises the false lumen above true-lumen pressure, bowing the mobile intimal flap across visceral, renal, and iliac ostia (dynamic malperfusion); sealing the proximal tear with TEVAR immediately reverses this gradient.',
    clinicalReasoning: 'Acute Type B dissection -> Check for complications (malperfusion [bowel/renal/limb/spinal], rupture, refractory pain/HTN) -> COMPLICATED -> EMERGENCY TEVAR (Class I Level B, superior to open surgery)! Uncomplicated -> IV beta-blocker anti-impulse therapy (consider subacute TEVAR at 14-90d if high-risk anatomy).',
    clinicalManagementImplications: 'Transfer emergently to the hybrid operating theatre for TEVAR covering the proximal entry tear, verify visceral/renal/limb flow immediately post-deployment (adding branch stents if static flap persists), and institute spinal cord protection (MAP >=80-90 mmHg post-TEVAR, CSF drainage if extensive coverage).',
    examinationPearl: 'Acute Type B Aortic Dissection: Uncomplicated = medical anti-impulse therapy. COMPLICATED (malperfusion [visceral/renal/limb], rupture, refractory pain/HTN) = EMERGENCY TEVAR (Class I Level B)! Remember: Type A = Emergency Open Surgery; Complicated Type B = Emergency TEVAR.',
    commonExaminationTrap: 'Treating complicated Type B dissection with visceral/limb ischaemia medically alone, or waiting 2 weeks for the subacute window while the bowel infarcts.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['ct', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1994',
    batchId: 'phase-7a-batch-40',
    title: 'Modified WHO Class IV contraindications to pregnancy in cardiovascular disease',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Pre-conception risk stratification (mWHO)',
    learningObjective: 'Identify modified WHO (mWHO) Class IV conditions carrying prohibitive maternal mortality/morbidity risk where pregnancy is strictly contraindicated.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '30-year-old woman',
    medicalHistory: 'Attending pre-conception cardiology counselling clinic.',
    clinicalExamination: 'Counselling assessment across five congenital/acquired cardiovascular profiles.',
    clinicalVignette: 'Five women aged 28-32 attend a specialist cardio-obstetrics pre-conception clinic requesting risk stratification under the modified World Health Organization (mWHO) maternal cardiovascular risk classification. Which patient falls into mWHO Class IV — where pregnancy carries extremely high (40-100% cardiac event / up to 30-50% mortality) risk and pregnancy is STRICTLY CONTRAINDICATED?',
    investigations: [
      { label: 'Risk classification framework', value: 'Modified WHO (mWHO) maternal cardiovascular risk classification (Classes I to IV)', abnormal: false }
    ],
    options: [
      'A woman with a successfully repaired isolated secundum atrial septal defect in childhood, normal RV size, and normal PA pressure',
      'A woman with mild asymptomatic pulmonary valve stenosis (peak gradient 24 mmHg) and normal RV function',
      'A woman with a well-functioning bioprosthetic aortic valve, LVEF 62%, and normal ascending aorta',
      'A woman with idiopathic pulmonary arterial hypertension (mPAP 48 mmHg, PVR 9 Wood units, WHO functional class III)',
      'A woman with mild mitral valve prolapse and trivial mitral regurgitation'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Under the modified World Health Organization (mWHO) maternal cardiovascular risk classification (endorsed by ESC Pregnancy and ACHD/PH guidelines), mWHO Class IV represents an EXTREMELY HIGH risk of maternal mortality or severe morbidity (40-100% maternal cardiac event rate) in which PREGNANCY IS CONTRAINDICATED (and termination should be discussed if pregnancy occurs, with specialist Pregnancy Heart Team care if continued). Classic mWHO Class IV conditions include: (1) PULMONARY ARTERIAL HYPERTENSION of ANY cause (including Eisenmenger syndrome — maternal mortality ~16-50%, especially in the first 2 weeks postpartum when abrupt autotransfusion and rising PVR cause lethal RV failure!), (2) Severe systemic ventricular dysfunction (LVEF <30% or NYHA III-IV), (3) Prior peripartum cardiomyopathy with ANY residual LV impairment (LVEF <50%), (4) Severe mitral stenosis or severe symptomatic aortic stenosis, (5) Severe aortic dilatation (Marfan >45 mm, BAV >50 mm, Turner ASI >25 mm/m2, vascular Ehlers-Danlos), (6) Severe native/re-coarctation, and (7) Fontan circulation with any complication.',
    incorrectOptionExplanations: {
      '0': 'Uncomplicated repaired ASD with normal chambers and normal PA pressure is mWHO Class I (no detectable increased maternal mortality; low risk).',
      '1': 'Mild isolated pulmonary stenosis is mWHO Class I (very low maternal risk).',
      '2': 'A normally functioning bioprosthetic heart valve with normal LVEF is mWHO Class II (small increased risk; unlike mechanical valves which are mWHO Class III).',
      '4': 'Mild MVP with trivial MR is mWHO Class I.'
    },
    pathophysiology: 'Pregnancy increases plasma volume and cardiac output by ~40-50% while lowering systemic vascular resistance; a fixed high-resistance pulmonary vascular bed (PVR 9 WU) cannot dilate to accommodate surging cardiac output, precipitating acute RV failure, cardiogenic shock, and sudden death during late pregnancy and especially the immediate postpartum fluid shift.',
    clinicalReasoning: 'Memorise the core mWHO Class IV absolute contraindications: PAH/Eisenmenger, LVEF <30% (or NYHA III-IV), prior PPCM with residual LVEF <50%, severe MS / symptomatic severe AS, Marfan aorta >45 mm / BAV >50 mm / vEDS, severe coarctation, complicated Fontan. Here idiopathic PAH (mPAP 48, PVR 9 WU) = definite mWHO IV!',
    clinicalManagementImplications: 'Provide empathetic pre-conception counselling advising against pregnancy, arrange safe non-oestrogen contraception (progestin-only LARC such as levonorgestrel IUD or etonogestrel implant; note bosentan reduces hormonal contraceptive efficacy via CYP3A4 induction and is teratogenic!), and discuss adoption/surrogacy.',
    examinationPearl: 'mWHO Class IV (Pregnancy CONTRAINDICATED): PAH (any cause/Eisenmenger), LVEF <30% / NYHA III-IV, prior PPCM with LVEF <50%, severe MS, symptomatic severe AS, Marfan aorta >45 mm / BAV >50 mm / vEDS, severe coarctation. Peak PAH maternal mortality occurs in the FIRST 2 WEEKS POSTPARTUM!',
    commonExaminationTrap: 'Assuming bioprosthetic valves or repaired ASDs are mWHO Class IV, or failing to remember that bosentan (ERA) is teratogenic AND induces CYP3A4 reducing oral contraceptive efficacy.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'III', levelOfEvidence: 'C' },
      { id: 'esc-2020-achd', recommendationClass: 'I', levelOfEvidence: 'C' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1995',
    batchId: 'phase-7a-batch-40',
    title: 'Managing ibrutinib-induced atrial fibrillation, drug interactions, and bleeding risk in CLL',
    category: 'Cardio-oncology',
    subcategory: 'BTK inhibitor cardiotoxicity',
    learningObjective: 'Manage Bruton tyrosine kinase (BTK) inhibitor-associated atrial fibrillation safely by avoiding warfarin and CYP3A4/P-gp inhibitors (verapamil, diltiazem, amiodarone) and considering switching to a selective 2nd-generation BTK inhibitor.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '71-year-old man',
    medicalHistory: 'Chronic lymphocytic leukaemia (CLL) treated with ibrutinib (first-generation BTK inhibitor) for 8 months. Hypertension, CHA2DS2-VA score 3. Platelets 125 x 10^9/L.',
    clinicalExamination: 'New irregular palpitations, HR 116 bpm irregularly irregular, BP 156/92 mmHg (new worsening hypertension on ibrutinib), mild ecchymoses on forearms.',
    clinicalVignette: 'A 71-year-old man with chronic lymphocytic leukaemia taking ibrutinib for 8 months develops new-onset persistent atrial fibrillation (HR 116 bpm, CHA2DS2-VA score 3) and worsening hypertension (156/92 mmHg). His platelet count is 125 x 10^9/L with normal renal function (CrCl 72 mL/min). Under ESC 2022 Cardio-Oncology guidelines, which rate-control, anticoagulation, and oncology-coordination strategy is SAFEST?',
    investigations: [
      { label: '12-lead ECG & BP', value: 'New-onset AF at 116 bpm (CHA2DS2-VA 3); new HTN 156/92 mmHg on ibrutinib', abnormal: true },
      { label: 'Blood counts & Renal function', value: 'Platelets 125 x 10^9/L (>50), CrCl 72 mL/min, Hb 132 g/L', abnormal: false }
    ],
    options: [
      'Start oral verapamil 240 mg daily plus warfarin targeting INR 2.5-3.0 while continuing full-dose ibrutinib',
      'Start oral diltiazem 240 mg daily plus oral amiodarone plus aspirin 75 mg daily',
      'Withhold all anticoagulation permanently because ibrutinib patients never experience cardioembolic stroke',
      'Start digoxin 250 mcg daily plus dronedarone 400 mg twice daily',
      'Use a beta-blocker (e.g. bisoprolol/metoprolol) for rate control, prefer a DOAC (apixaban/edoxaban) over warfarin (avoiding warfarin intracranial bleed risk and avoiding CYP3A4/P-gp inhibitors verapamil, diltiazem, and amiodarone that spike ibrutinib levels), and liaise with haematology to consider switching to a more selective second-generation BTK inhibitor (acalabrutinib or zanubrutinib)'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'First-generation Bruton tyrosine kinase (BTK) inhibitor IBRUTINIB causes off-target C-terminal Src kinase (CSK) and TEC-family inhibition, provoking atrial fibrillation in ~10-16% of patients, new/worsening hypertension in ~30-50%, rare ventricular arrhythmias/SCD, AND intrinsic platelet aggregation dysfunction (increasing bleeding even at normal platelet counts!). Managing ibrutinib-AF requires navigating THREE classic cardio-oncology pharmacology traps (ESC 2022 Cardio-Oncology guidelines): (1) Rate control: choose BETA-BLOCKERS first-line — strictly AVOID verapamil, diltiazem, amiodarone, dronedarone, and digoxin because verapamil/diltiazem/amiodarone are potent CYP3A4/P-gp inhibitors that massively increase ibrutinib plasma concentrations and toxicity (and ibrutinib inhibits P-gp, raising digoxin toxicity!); (2) Anticoagulation: at CHA2DS2-VA >=2 and platelets >50, prefer a DOAC (apixaban/edoxaban) over warfarin (warfarin caused fatal subdural/intracranial haemorrhages in early ibrutinib trials and is avoided!) and avoid concomitant antiplatelets; (3) Haematology MDT: consider switching to a selective 2nd-generation BTK inhibitor (acalabrutinib [ELEVATE-RR] or zanubrutinib [ALPINE]), which have markedly lower AF (~5-9% vs 16%) and hypertension rates with equal or superior CLL efficacy!',
    incorrectOptionExplanations: {
      '0': 'Verapamil is a strong CYP3A4/P-gp inhibitor that dangerously elevates ibrutinib levels, AND warfarin is specifically avoided with ibrutinib due to high subdural/intracranial haemorrhage rates.',
      '1': 'BOTH diltiazem and amiodarone inhibit CYP3A4/P-gp (spiking ibrutinib toxicity), and aspirin is ineffective for AF stroke prevention while compounding ibrutinib platelet-dysfunction bleeding.',
      '2': 'CHA2DS2-VA 3 carries substantial ischaemic stroke risk; DOAC therapy is recommended when platelets >50 and bleeding risk is manageable.',
      '3': 'Ibrutinib inhibits P-gp causing digoxin toxicity, and dronedarone inhibits CYP3A4/P-gp.'
    },
    pathophysiology: 'Ibrutinib inhibits off-target cardiac C-terminal Src kinase (CSK) promoting atrial fibrosis/inflammation (AF) and blocks platelet TEC kinase impairing collagen-mediated platelet aggregation, while depending heavily on hepatic CYP3A4 metabolism.',
    clinicalReasoning: 'Ibrutinib + new AF + HTN -> Rate control: BETA-BLOCKER (NEVER verapamil, diltiazem, amiodarone, or digoxin due to CYP3A4/P-gp interactions!) -> OAC: DOAC preferred (AVOID warfarin!) -> Haematology MDT: switch to 2nd-gen BTKi (acalabrutinib/zanubrutinib) for lower AF/HTN toxicity.',
    clinicalManagementImplications: 'Treat new ibrutinib-induced hypertension promptly (e.g. ACEi/ARB or amlodipine), check baseline QTc, avoid concomitant NSAIDs/antiplatelets, and coordinate BTKi switching with haematology.',
    examinationPearl: 'Ibrutinib (1st-gen BTKi) cardio-oncology triad: AF (~15%), HTN, bleeding (platelet dysfunction). Rx: Beta-blocker (AVOID verapamil, diltiazem, amiodarone, digoxin — CYP3A4/P-gp interactions!) + DOAC (AVOID warfarin!) + consider switching to 2nd-gen BTKi (acalabrutinib/zanubrutinib).',
    commonExaminationTrap: 'Prescribing diltiazem, verapamil, amiodarone, or warfarin to a patient on ibrutinib for atrial fibrillation.',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'I', levelOfEvidence: 'C' },
      { id: 'esc-2024-af', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1996',
    batchId: 'phase-7a-batch-40',
    title: 'Updated ESC 2023 infective endocarditis antibiotic prophylaxis indications and penicillin-allergy regimen',
    category: 'Infective endocarditis',
    subcategory: 'Endocarditis prevention and dental prophylaxis',
    learningObjective: 'Identify high-risk cardiac lesions warranting dental IE antibiotic prophylaxis (including TAVI and prior IE) and recognise the ESC 2023 removal of clindamycin for penicillin-allergic patients.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '76-year-old woman',
    medicalHistory: 'Underwent transfemoral TAVI 2 years ago for severe aortic stenosis. Severe IgE-mediated anaphylactic penicillin allergy. Scheduled for invasive molar tooth extraction with gingival manipulation.',
    clinicalExamination: 'Asymptomatic, well-functioning TAVI prosthesis, good oral hygiene.',
    clinicalVignette: 'A 76-year-old woman with a transfemoral TAVI prosthesis and a documented history of severe anaphylaxis to amoxicillin is scheduled for a surgical molar extraction involving gingival manipulation and root perforation. According to the ESC 2023 Infective Endocarditis guidelines, what is the correct antibiotic prophylaxis recommendation?',
    investigations: [
      { label: 'Cardiac prosthesis', value: 'Transfemoral TAVI bioprosthesis (HIGH-RISK IE category)', abnormal: true },
      { label: 'Allergy profile', value: 'Severe IgE-mediated anaphylaxis to penicillin/amoxicillin', abnormal: true }
    ],
    options: [
      'Antibiotic prophylaxis IS Class I indicated for invasive high-risk dental procedures in patients with TAVI/prosthetic valves — administer a single dose of oral azithromycin 500 mg (or clarithromycin 500 mg or doxycycline 100 mg) 30-60 minutes before the procedure, AVOIDING clindamycin (removed in ESC 2023 due to C. difficile adverse events)',
      'No antibiotic prophylaxis is indicated because transcatheter (TAVI) valves are excluded from high-risk endocarditis criteria',
      'Administer oral clindamycin 600 mg 1 hour prior because clindamycin remains the Class I preferred agent for penicillin anaphylaxis in ESC 2023',
      'Administer oral cefalexin 2 g 1 hour prior despite severe IgE-mediated penicillin anaphylaxis',
      'Prescribe a 14-day course of oral amoxicillin starting 7 days before the dental extraction'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'ESC 2023 Infective Endocarditis guidelines explicitly EXPANDED/CLARIFIED the HIGH-RISK category warranting Class I Level B antibiotic prophylaxis prior to invasive high-risk dental procedures (extractions, oral surgery, gingival/periapical manipulation): (1) prior infective endocarditis, (2) ANY surgically implanted prosthetic valve OR transcatheter valve (TAVI / transcatheter MV/TV repair material), (3) unrepaired cyanotic CHD or CHD repaired with prosthetic material (lifelong if residual shunt/valvular regurgitation, first 6 months if complete repair), and (4) ventricular assist devices (LVADs — newly added Class I in ESC 2023!). Standard prophylaxis is amoxicillin 2 g PO 30-60 min pre-procedure. Crucially, a major 2023 guideline change (aligning with AHA 2021) REMOVED CLINDAMYCIN completely from endocarditis prophylaxis (Class III / not recommended) due to severe/fatal Clostridioides difficile colitis! In severe IgE-mediated penicillin anaphylaxis (where cephalosporins like cefalexin are also avoided), give oral azithromycin 500 mg, clarithromycin 500 mg, or doxycycline 100 mg 30-60 minutes prior.',
    incorrectOptionExplanations: {
      '1': 'TAVI prostheses carry endocarditis risk at least as high as surgical prostheses and are explicitly included in the Class I high-risk prophylaxis group.',
      '2': 'Clindamycin was formally REMOVED from IE prophylaxis in both AHA 2021 and ESC 2023 guidelines because of high rates of severe Clostridioides difficile infection.',
      '3': 'Cephalosporins (cefalexin/cefazolin) are used in non-severe non-anaphylactic penicillin allergy, NOT in severe IgE-mediated anaphylaxis.',
      '4': 'Amoxicillin is strictly contraindicated in penicillin anaphylaxis, and prophylaxis is a SINGLE pre-procedure dose (not 14 days).'
    },
    pathophysiology: 'Invasive dental manipulation induces transient viridans-group streptococcal bacteraemia that adheres to fibrin-platelet thrombi on prosthetic/TAVI struts; a single peak bactericidal/bacteriostatic antibiotic dose at the time of instrumentation blocks bacterial adherence.',
    clinicalReasoning: 'Check 2 gates: (1) High-risk cardiac condition? YES (TAVI = prosthetic valve, Class I!). (2) High-risk dental procedure? YES (extraction). (3) Severe penicillin anaphylaxis -> AVOID amoxicillin, AVOID cephalosporins, AND AVOID CLINDAMYCIN (removed ESC 2023 for C. diff!) -> Azithromycin 500 mg / clarithromycin 500 mg / doxycycline 100 mg single dose 30-60 min pre-procedure.',
    clinicalManagementImplications: 'Reinforce daily oral hygiene and twice-yearly dental check-ups (even more important than procedural prophylaxis because daily brushing/chewing causes far more cumulative transient bacteraemia) and note routine prophylaxis is NOT recommended for uncomplicated GI/GU endoscopy.',
    examinationPearl: 'ESC 2023 IE Dental Prophylaxis High-Risk Group (Class I): Prosthetic valve (SAVR/TAVI/TEER), prior IE, cyanotic/prosthetic CHD, LVAD (NEW!). Non-allergic = Amoxicillin 2 g. Penicillin anaphylaxis = Azithromycin / Clarithromycin / Doxycycline — CLINDAMYCIN IS REMOVED (C. diff)!',
    commonExaminationTrap: 'Prescribing oral clindamycin 600 mg for penicillin-allergic IE prophylaxis (obsolete pre-2021/2023 recommendation removed for C. difficile risk) or excluding TAVI from high-risk valves.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1997',
    batchId: 'phase-7a-batch-40',
    title: 'Reperfusion selection in acute high-risk (massive) pulmonary embolism with absolute thrombolysis contraindication',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Acute high-risk pulmonary embolism',
    learningObjective: 'Distinguish first-line systemic thrombolysis in high-risk PE from urgent mechanical catheter-directed thrombectomy or surgical embolectomy (+ VA-ECMO bridge) when systemic thrombolysis is contraindicated.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '58-year-old man',
    medicalHistory: 'Underwent craniotomy and resection of a benign meningioma 9 days ago. Developed sudden syncope and shock on the neurosurgical ward.',
    clinicalExamination: 'BP 76/48 mmHg on noradrenaline, HR 132 bpm, SpO2 84% on 15 L/min non-rebreather, distended neck veins, clear lung fields.',
    clinicalVignette: 'Nine days after an elective craniotomy for meningioma resection, a 58-year-old man abruptly develops obstructive cardiogenic shock (BP 76/48 mmHg on noradrenaline, HR 132 bpm, SpO2 84%, lactate 5.8 mmol/L). Urgent CT pulmonary angiography confirms a massive saddle pulmonary embolus occluding both main pulmonary arteries with severe RV dilatation (RV/LV ratio 1.8) and septal bowing into the left ventricle. What is the most appropriate immediate reperfusion strategy?',
    investigations: [
      { label: 'CTPA & Bedside echo', value: 'Massive saddle PE, RV/LV ratio 1.8, severe RV failure/McConnell sign, underfilled LV', abnormal: true },
      { label: 'Absolute bleeding contraindication', value: 'Recent intracranial craniotomy 9 days ago (absolute contraindication to systemic thrombolysis)', abnormal: true }
    ],
    options: [
      'Administer full-dose systemic intravenous alteplase 100 mg over 2 hours immediately despite craniotomy 9 days ago',
      'Activate the Pulmonary Embolism Response Team (PERT) immediately for urgent mechanical catheter-directed large-bore aspiration thrombectomy OR surgical pulmonary embolectomy (with VA-ECMO haemodynamic rescue if refractory shock/arrest develops) alongside cautious IV unfractionated heparin and noradrenaline (avoiding aggressive fluid boluses)',
      'Treat with oral apixaban monotherapy alone and avoid any reperfusion procedure',
      'Insert an inferior vena cava (IVC) filter alone as primary reperfusion therapy for massive saddle PE',
      'Administer 4 litres of rapid intravenous crystalloid boluses to stretch the right ventricle'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Acute high-risk (massive) pulmonary embolism — defined by haemodynamic instability (cardiac arrest, obstructive shock, or persistent hypotension SBP <90 mmHg) — carries >30-50% mortality without rapid RV unloading. Normally, SYSTEMIC THROMBOLYSIS (e.g. IV alteplase 100 mg/2h) is Class I first-line reperfusion; HOWEVER, recent intracranial surgery (craniotomy 9 days ago), prior haemorrhagic stroke, active bleeding, or ischaemic stroke <3-6 months is an ABSOLUTE CONTRAINDICATION to systemic thrombolysis! When systemic thrombolysis is contraindicated (or fails), ESC PE guidelines mandate URGENT SURGICAL PULMONARY EMBOLECTOMY (Class I) OR PERCUTANEOUS CATHETER-DIRECTED MECHANICAL ASPIRATION THROMBECTOMY (Class IIa — avoiding thrombolytic infusion altogether via large-bore aspiration catheters such as FlowTriever/Indigo!) coordinated via a multidisciplinary PERT, using VA-ECMO as a bridge in refractory shock/cardiac arrest. Crucially, during acute RV failure resuscitation, use NORADRENALINE (to preserve systemic BP and RCA perfusion of the struggling RV) and AVOID aggressive IV fluid boluses (>500 mL), because overfilling an already massively distended RV worsens RV free-wall ischaemia and shifts the septum leftward, crushing LV preload!',
    incorrectOptionExplanations: {
      '0': 'Systemic thrombolysis 9 days post-craniotomy carries a catastrophic risk of fatal intracranial haemorrhage.',
      '2': 'Oral anticoagulation alone does not acutely debulk an obstructing saddle thrombus in cardiogenic shock.',
      '3': 'An IVC filter prevents future emboli from the legs (reserved for absolute anticoagulation contraindication) and does NOT relieve the lethal existing pulmonary artery obstruction.',
      '4': 'Rapid 4-litre fluid loading in acute massive PE massively overdistends the failing RV, increases RV wall tension/ischaemia, bows the interventricular septum into the LV, and precipitates cardiac arrest!'
    },
    pathophysiology: 'Acute saddle thrombus abruptly elevates PVR, causing acute RV dilatation, tricuspid regurgitation, leftward septal shift reducing LV filling, and systemic hypotension reducing right coronary perfusion (spiral of acute RV ischaemia and shock).',
    clinicalReasoning: 'High-risk (shock) saddle PE -> Normally systemic lysis (Class I) -> Check bleeding contraindications -> Craniotomy 9 days ago = ABSOLUTE contraindication to systemic lysis -> Immediate PERT activation -> Mechanical catheter-directed aspiration thrombectomy (no lytic!) OR surgical embolectomy (+ VA-ECMO bridge if crashing) + noradrenaline + AVOID excessive fluids!',
    clinicalManagementImplications: 'Avoid intubation if feasible (positive-pressure ventilation raises intrathoracic pressure, crashes RV venous return, and frequently triggers peri-intubation arrest in massive PE); if intubation is unavoidable, pre-load vasopressors and keep PEEP low.',
    examinationPearl: 'High-risk (massive) PE with shock: First-line = Systemic thrombolysis (Class I). If systemic lysis CONTRAINDICATED (e.g. recent craniotomy/ICH) or FAILS -> Mechanical catheter aspiration thrombectomy OR Surgical embolectomy (+ VA-ECMO rescue). Resuscitation rule: Noradrenaline YES; aggressive fluid boluses NO (overdistends RV -> arrest)!',
    commonExaminationTrap: 'Giving systemic alteplase 9 days after craniotomy, or ordering rapid 3-4 L saline boluses for hypotension in massive PE.',
    guidelineIds: [
      { id: 'scai-2022-shock-classification', recommendationClass: 'I', levelOfEvidence: 'C' },
      { id: 'ishlt-2023-mcs-guidelines', recommendationClass: 'IIa', levelOfEvidence: 'C' }
    ],
    relatedModuleLinks: ['ct', 'haemodynamics', 'qbank']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1998',
    batchId: 'phase-7a-batch-40',
    title: 'Life-threatening pharmacodynamic interaction between organic nitrates and PDE5 inhibitors',
    category: 'Cardiovascular pharmacology',
    subcategory: 'Nitrate and vasodilator drug interactions',
    learningObjective: 'Enforce the strict 24-hour (sildenafil/vardenafil) and 48-hour (tadalafil) contraindication to organic nitrates to prevent catastrophic cGMP-mediated vasodilatory shock.',
    difficulty: 'Foundation',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '61-year-old man',
    medicalHistory: 'Chronic coronary syndrome and erectile dysfunction. Took oral tadalafil 20 mg 28 hours ago.',
    clinicalExamination: 'Ongoing central chest pain, BP 122/76 mmHg, HR 86 bpm, ECG shows 1.5 mm lateral ST depression.',
    clinicalVignette: 'A 61-year-old man presents to the emergency department with acute NSTE-ACS chest pain. Before administering sublingual or intravenous nitroglycerin, direct questioning reveals that he took oral tadalafil 20 mg exactly 28 hours ago. His BP is 122/76 mmHg. Which pharmacological safety rule applies?',
    investigations: [
      { label: 'Recent medication exposure', value: 'Oral tadalafil 20 mg taken 28 hours ago (plasma half-life ~17.5 hours)', abnormal: true },
      { label: 'ECG & Vitals', value: '1.5 mm lateral ST depression, BP 122/76 mmHg, HR 86 bpm', abnormal: true }
    ],
    options: [
      'Sublingual and intravenous nitroglycerin are completely safe after 24 hours for ALL PDE5 inhibitors including tadalafil',
      'Administer intravenous nitroglycerin immediately because IV nitrates do not interact with oral PDE5 inhibitors',
      'Organic nitrates (sublingual, oral, transdermal, or IV nitroglycerin/isosorbide) are STRICTLY CONTRAINDICATED (Class III harm) for at least 48 hours after tadalafil (and 24 hours after sildenafil/vardenafil) because synergistic nitric oxide-cGMP accumulation precipitates severe refractory vasodilatory shock',
      'Administer oral nicorandil 20 mg instead because nicorandil has no nitric oxide donor moiety',
      'Switch to riociguat immediately to counteract tadalafil vasodilatation'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Organic nitrates (glyceryl trinitrate, isosorbide mononitrate/dinitrate, and nicorandil — which contains a nitrate moiety!) release nitric oxide, stimulating soluble guanylate cyclase to synthesise cyclic GMP (cGMP), while phosphodiesterase-5 (PDE5) inhibitors (sildenafil, vardenafil, tadalafil) block cGMP breakdown. Co-administration produces explosive synergistic intracellular cGMP accumulation, causing profound, refractory systemic vasodilatory shock, coronary hypoperfusion, and cardiac arrest (Class III HARM in ESC 2023 ACS & ACC/AHA 2025 ACS guidelines)! Because tadalafil has a long elimination half-life (~17.5 hours, vs ~4 hours for sildenafil/vardenafil), nitrates are strictly contraindicated within 24 HOURS of sildenafil/vardenafil AND within 48 HOURS of tadalafil! Because he took tadalafil 28 hours ago, ALL nitrates (and nicorandil) remain strictly contraindicated for another 20 hours; manage ischaemic pain with beta-blockers, oxygen if hypoxic, morphine if needed, and urgent ACS antithrombotics/angiography.',
    incorrectOptionExplanations: {
      '0': 'The 24-hour window applies to short-acting sildenafil and vardenafil ONLY; long-acting TADALAFIL requires a full 48-HOUR washout before any nitrate!',
      '1': 'ALL routes of organic nitrates (sublingual, spray, IV, oral, patch) carry the exact same lethal cGMP synergy with PDE5 inhibitors.',
      '3': 'Nicorandil has a dual mechanism — potassium-channel opener PLUS an organic nitrate moiety — and is likewise strictly contraindicated with PDE5 inhibitors!',
      '4': 'Riociguat directly stimulates soluble guanylate cyclase and is ALSO strictly contraindicated (Class III harm) alongside PDE5 inhibitors (causing profound refractory hypotension).'
    },
    pathophysiology: 'Organic nitrates massively stimulate cGMP synthesis via NO-sGC activation while PDE5 inhibitors block cGMP hydrolysis, locking vascular smooth muscle myosin light-chain phosphatase active and causing profound vasoplegic collapse.',
    clinicalReasoning: 'Acute chest pain -> ALWAYS ask about PDE5 inhibitor use BEFORE giving GTN! Sildenafil/vardenafil = NO nitrates for 24 HOURS; Tadalafil = NO nitrates for 48 HOURS (28h < 48h -> STRICTLY CONTRAINDICATED!). Also remember: NO nicorandil and NO riociguat with PDE5i!',
    clinicalManagementImplications: 'Manage ischaemic chest pain with IV/oral beta-blocker (if no shock/HF), cautious IV opioid analgesia if refractory, loading aspirin + anticoagulation, and early invasive coronary angiography.',
    examinationPearl: 'PDE5 inhibitor + Nitrate contraindication (Class III HARM): Sildenafil / Vardenafil = NO nitrates for 24 hours; Tadalafil (half-life 17.5h) = NO nitrates for 48 HOURS! Nicorandil (contains nitrate group) and Riociguat (sGC stimulator) are ALSO contraindicated with PDE5i!',
    commonExaminationTrap: 'Assuming 24 hours is safe after tadalafil (it requires 48 hours!) or substituting nicorandil without realising nicorandil is a nitrate donor.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'III', levelOfEvidence: 'C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'III', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1999',
    batchId: 'phase-7a-batch-40',
    title: 'Calculating pulmonary-to-systemic shunt ratio (Qp:Qs) from an invasive oximetry run',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Intracardiac shunt quantification and Fick principle',
    learningObjective: 'Calculate mixed venous oxygen saturation (Flamm formula) and pulmonary-to-systemic flow ratio (Qp:Qs) from cardiac catheterisation oximetry runs to localise and grade left-to-right shunts.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 90,
    patientDemographics: '37-year-old man',
    medicalHistory: 'Suspected intracardiac left-to-right shunt undergoing diagnostic right heart catheterisation with full oximetry run.',
    clinicalExamination: 'Wide fixed splitting of S2, soft systolic pulmonary flow murmur.',
    clinicalVignette: 'During right heart catheterisation for a suspected atrial septal defect, an oximetry saturation run yields the following blood oxygen saturations: superior vena cava (SVC) 70%, inferior vena cava (IVC) 74%, right atrium (RA) 84%, right ventricle (RV) 85%, pulmonary artery (PA) 85%, and systemic aorta / pulmonary vein (SaO2 = SPVO2) 99%. Using the Flamm formula for mixed venous saturation [MVO2 = (3 x SVC + IVC) / 4], what is the calculated Qp:Qs ratio and anatomic level of the step-up?',
    investigations: [
      { label: 'Venous & Right-heart O2 saturations', value: 'SVC 70%, IVC 74% -> MVO2 = (3x70 + 74)/4 = 71%; RA 84%, RV 85%, PA 85%', abnormal: true },
      { label: 'Arterial / Pulmonary venous saturation', value: 'Aorta (SaO2) 99%, Pulmonary vein (SPVO2) 99%', abnormal: false }
    ],
    options: [
      'Qp:Qs = 1.0:1 (no significant shunt)',
      'Qp:Qs = 1.3:1 at the ventricular level (small restrictive VSD)',
      'Qp:Qs = 3.5:1 at the great-vessel level (patent ductus arteriosus)',
      'Qp:Qs = 2.0:1 (haemodynamically significant left-to-right shunt >=1.5:1) with an oxygen step-up at the RIGHT ATRIAL level (consistent with ASD or anomalous pulmonary venous drainage)',
      'Qp:Qs = 0.5:1 indicating severe Eisenmenger right-to-left shunting'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'By the Fick principle, because oxygen consumption (VO2) and haemoglobin cancel out when taking the ratio of pulmonary blood flow (Qp) to systemic blood flow (Qs): Qp / Qs = (SaO2 - MVO2) / (SPVO2 - SPAO2). First compute mixed venous saturation (MVO2) using the Flamm formula weighting SVC 3:1 over IVC: MVO2 = [(3 x 70) + 74] / 4 = (210 + 74) / 4 = 284 / 4 = 71%. Next substitute into the shunt equation: Qp:Qs = (99 - 71) / (99 - 85) = 28 / 14 = 2.0:1! A Qp:Qs >=1.5:1 indicates a haemodynamically significant left-to-right shunt. Finally, the significant oxygen saturation step-up (>7-8%) occurs between the venae cavae (MVO2 71%) and the RIGHT ATRIUM (84%, staying flat at 85% in RV and PA), localising the left-to-right shunt to the ATRIAL level (secundum/primum/sinus venosus ASD, partial anomalous pulmonary venous return, or Gerbode LV-to-RA defect).',
    incorrectOptionExplanations: {
      '0': 'Qp:Qs 1.0:1 occurs only when PA saturation equals mixed venous saturation (no shunt); here PA saturation jumped 14% above MVO2.',
      '1': 'Here the step-up occurred already at the RIGHT ATRIUM (71% -> 84%), NOT between RA and RV (where saturation was virtually unchanged at 84% -> 85%), and the calculated ratio is 2.0:1, not 1.3:1.',
      '2': 'A PDA step-up occurs between RV and PA (not in the RA), and (99 - 71) / (99 - 85) equals 2.0, not 3.5.',
      '4': 'Qp:Qs <1.0 indicates net right-to-left shunting with systemic arterial desaturation (<95%), whereas here SaO2 is 99% and Qp:Qs is 2.0:1 (net left-to-right).'
    },
    pathophysiology: 'Oxygenated left atrial blood (99%) shunting across an atrial septal defect mixes directly into deoxygenated right atrial blood (71%), doubling total pulmonary blood flow relative to systemic output (Qp:Qs = 2.0:1).',
    clinicalReasoning: 'Step 1: Flamm MVO2 = (3 x SVC + IVC)/4 = (210 + 74)/4 = 71%. Step 2: Qp:Qs = (SaO2 - MVO2)/(SPVO2 - SPAO2) = (99 - 71)/(99 - 85) = 28/14 = 2.0:1 (>=1.5 significant!). Step 3: Step-up occurs at RA (71 -> 84%) = atrial-level shunt (ASD/PAPVR).',
    clinicalManagementImplications: 'Confirm normal pulmonary vascular resistance (<3 WU) and defect anatomy by TOE/CMR to proceed with Class I percutaneous or surgical closure.',
    examinationPearl: 'Oximetry Shunt Formula: Flamm MVO2 = (3xSVC + IVC)/4; Qp:Qs = (SaO2 - MVO2) / (SPVO2 - SPAO2). Significant left-to-right shunt >=1.5:1. Step-up thresholds: SVC->RA >=7% (ASD/PAPVR), RA->RV >=5% (VSD), RV->PA >=5% (PDA).',
    commonExaminationTrap: 'Inverting the numerator and denominator of the Qp:Qs formula (getting 0.5 instead of 2.0) or using a simple average of SVC and IVC instead of the 3:1 Flamm formula.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['haemodynamics', 'calculators', 'qbank']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-2000',
    batchId: 'phase-7a-batch-40',
    title: 'Brockenbrough-Braunwald-Morrow sign differentiating dynamic obstructive HCM from fixed valvular AS',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Left-heart pressure waveforms and outflow obstruction',
    learningObjective: 'Interpret the Brockenbrough-Braunwald-Morrow sign (post-PVC fall in aortic pulse pressure despite rising LV systolic pressure) as pathognomonic of dynamic subaortic obstruction (obstructive HCM) versus fixed valvular aortic stenosis.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '55-year-old man',
    medicalHistory: 'Systolic murmur and exertional presyncope undergoing simultaneous dual-catheter left ventricular and ascending aortic pressure recording to assess outflow tract obstruction.',
    clinicalExamination: 'Bisferiens ("spike-and-dome") carotid arterial pulse, harsh systolic murmur louder on standing.',
    clinicalVignette: 'During simultaneous high-fidelity left ventricular and ascending aortic pressure catheterisation in a 55-year-old man, baseline sinus beats show LV pressure 160/16 mmHg and aortic pressure 120/70 mmHg (pulse pressure 50 mmHg, peak gradient 40 mmHg). Immediately following a single premature ventricular contraction (PVC) and compensatory pause, the post-extrasystolic sinus beat demonstrates LV systolic pressure surging to 215 mmHg while ascending aortic pressure drops to 102/68 mmHg (pulse pressure NARROWING from 50 mmHg to 34 mmHg, peak gradient surging from 40 to 113 mmHg) with a classic "spike-and-dome" aortic contour. What is this haemodynamic phenomenon and its definitive diagnostic meaning?',
    investigations: [
      { label: 'Baseline beat (LV vs Aorta)', value: 'LV 160/16 mmHg, Aorta 120/70 mmHg (aortic pulse pressure 50 mmHg, gradient 40 mmHg)', abnormal: true },
      { label: 'Post-PVC beat (LV vs Aorta)', value: 'LV 215/18 mmHg, Aorta 102/68 mmHg (aortic pulse pressure FELL to 34 mmHg; gradient jumped to 113 mmHg; spike-and-dome contour)', abnormal: true }
    ],
    options: [
      'Fixed severe calcific valvular aortic stenosis because post-PVC augmentation always narrows aortic pulse pressure in valvular AS',
      'Kussmaul sign diagnostic of chronic calcific constrictive pericarditis',
      'Fixed discrete subaortic fibrous membrane',
      'Severe acute aortic regurgitation with wide bisferiens pulse pressure',
      'Positive Brockenbrough-Braunwald-Morrow sign — pathognomonic of DYNAMIC subaortic left ventricular outflow tract obstruction (obstructive hypertrophic cardiomyopathy), whereas fixed valvular aortic stenosis causes post-PVC aortic pulse pressure to WIDEN'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Following a premature ventricular contraction (PVC) and its compensatory pause, two physiological changes occur on the next sinus beat: (1) increased diastolic filling (Frank-Starling preload) and (2) markedly augmented post-extrasystolic potentiation of LV contractility (increased sarcoplasmic reticulum Ca2+ release). In FIXED VALVULAR AORTIC STENOSIS (or a fixed subaortic membrane), the rigid valve orifice cannot narrow further, so the stronger post-PVC beat drives MORE stroke volume into the aorta, INCREASING BOTH LV systolic pressure AND AORTIC PULSE PRESSURE (aortic pulse pressure widens!). In DYNAMIC OBSTRUCTIVE HYPERTROPHIC CARDIOMYOPATHY, however, post-extrasystolic hypercontractility violently pulls the anterior mitral leaflet against the hypertrophied septum (worsening SAM), acutely choking the LVOT mid-systole ("spike-and-dome" aortic tracing) so that even though LV systolic pressure surges (160 -> 215 mmHg), forward stroke volume FALLS and AORTIC PULSE PRESSURE PARADOXICALLY NARROWS (50 -> 34 mmHg)! This paradoxical post-PVC drop in aortic pulse pressure is the classic BROCKENBROUGH-BRAUNWALD-MORROW SIGN.',
    incorrectOptionExplanations: {
      '0': 'In fixed valvular aortic stenosis, post-PVC potentiation increases forward stroke volume and WIDENS (increases) aortic pulse pressure — the exact opposite of the Brockenbrough-Braunwald-Morrow sign!',
      '1': 'Kussmaul sign is an inspiratory rise in JVP/right atrial pressure in constrictive pericarditis or RV infarction.',
      '2': 'A fixed discrete subaortic fibrous membrane behaves mechanically like fixed valvular AS (widening post-PVC pulse pressure), NOT dynamic SAM.',
      '3': 'Aortic regurgitation produces a wide collapsing pulse pressure that widens further after a compensatory pause, not a narrowing aortic pulse pressure with a 113 mmHg LV-aortic systolic gradient.'
    },
    pathophysiology: 'Post-extrasystolic potentiation dramatically amplifies sarcomeric contractility in obstructive HCM, intensifying drag/Venturi forces on the anterior mitral leaflet (SAM) mid-systole to obstruct outflow (spike-and-dome waveform) and cut forward pulse pressure.',
    clinicalReasoning: 'Post-PVC beat on simultaneous LV-Ao tracing -> LV systolic pressure UP + Gradient UP + Aortic PULSE PRESSURE DOWN (narrows) + spike-and-dome contour = Positive Brockenbrough-Braunwald-Morrow sign = DYNAMIC LVOT obstruction (obstructive HCM)! (Fixed AS -> post-PVC aortic pulse pressure WIDENS.)',
    clinicalManagementImplications: 'Avoid positive inotropes (digoxin, dobutamine) and preload/afterload-reducing vasodilators (nitrates, DHP-CCBs) that mimic this hypercontractile dynamic worsening; treat symptomatic obstructive HCM with beta-blockers/verapamil, mavacamten/disopyramide, or septal reduction therapy.',
    examinationPearl: 'Brockenbrough-Braunwald-Morrow sign (post-PVC beat): Obstructive HCM (dynamic LVOT) = LV pressure UP, Gradient UP, Aortic Pulse Pressure FALLS (narrows!) + spike-and-dome contour. Fixed Valvular AS = LV pressure UP, Aortic Pulse Pressure RISES (widens!).',
    commonExaminationTrap: 'Reversing the post-PVC aortic pulse pressure direction between obstructive HCM (falls/narrows) and fixed valvular aortic stenosis (rises/widens).',
    guidelineIds: [
      { id: 'aha-acc-2024-hcm', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['haemodynamics', 'echo', 'qbank']
  })
];
