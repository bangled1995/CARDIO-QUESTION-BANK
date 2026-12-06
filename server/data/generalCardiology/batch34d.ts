import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const BATCH_34D_QUESTIONS: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1689',
    batchId: 'phase-7a-batch-34',
    title: 'Cardiac MRI volumetric thresholds for pulmonary valve replacement in asymptomatic repaired Tetralogy of Fallot',
    category: 'Adult congenital heart disease',
    subcategory: 'Repaired Tetralogy of Fallot surveillance',
    learningObjective: 'Apply CMR right ventricular volumetric thresholds (RVEDVi >=160 mL/m2 or RVESVi >=80 mL/m2) to time pulmonary valve replacement before irreversible RV remodelling in asymptomatic repaired Tetralogy of Fallot.',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '31-year-old man',
    medicalHistory: 'Transannular-patch repair of Tetralogy of Fallot at age 14 months; feels well clinically (NYHA Class I) and works full-time.',
    clinicalExamination: 'BP 118/72 mmHg, HR 68 bpm, soft early diastolic decrescendo pulmonary regurgitation murmur at left upper sternal edge, normal JVP.',
    clinicalVignette: 'Serial surveillance cardiac MRI shows severe free pulmonary regurgitation (regurgitant fraction 44%), progressive right ventricular dilatation over 3 years now reaching RVEDVi 168 mL/m2 and RVESVi 86 mL/m2, RVEF 46%, and normal LVEF 58%. Surface 12-lead ECG shows right bundle branch block with QRS duration widening from 152 ms to 176 ms.',
    investigations: [
      { label: 'CMR pulmonary regurgitant fraction', value: '44% (severe chronic PR)', abnormal: true },
      { label: 'CMR RV volumes (indexed)', value: 'RVEDVi 168 mL/m2 (>=160 cutoff); RVESVi 86 mL/m2 (>=80 cutoff)', abnormal: true },
      { label: 'Surface ECG QRS duration', value: 'RBBB with QRS 176 ms (progressively widening)', abnormal: true }
    ],
    options: [
      'Defer pulmonary valve replacement indefinitely until frank right-sided heart failure and ascites develop',
      'Prescribe high-dose oral sildenafil to abolish free pulmonary regurgitation',
      'Perform immediate prophylactic ICD implantation solely for RBBB QRS duration of 176 ms without addressing severe pulmonary regurgitation',
      'Refer for pulmonary valve replacement (transcatheter if RVOT anatomy is suitable, otherwise surgical) because progressive severe RV dilatation exceeding CMR thresholds (RVEDVi >=160 mL/m2 and/or RVESVi >=80 mL/m2) warrants timely PVR to preserve irreversible RV remodelling capacity',
      'Perform urgent surgical tricuspid valve replacement alone without replacing the pulmonary valve'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'In repaired Tetralogy of Fallot (rTOF), transannular patching frequently leaves chronic free pulmonary regurgitation that gradually dilates the right ventricle. Once RV dilatation crosses critical CMR thresholds, postoperative RV reverse remodelling becomes incomplete and ventricular arrhythmia/SCD risk escalates. Per ESC 2020 ACHD guidelines (Class IIa), even in ASYMPTOMATIC patients with severe PR, pulmonary valve replacement (transcatheter if suitable anatomy, or surgical) should be considered when RVEDVi >=160 mL/m2 OR RVESVi >=80 mL/m2, progressive RV systolic dysfunction, progressive >=moderate TR, RVOT obstruction (RVSP >80 mmHg), or declining objective exercise capacity occurs.',
    incorrectOptionExplanations: {
      '0': 'Waiting for overt symptomatic RV failure causes irreversible myocardial fibrosis and incomplete postoperative RV volume normalisation.',
      '1': 'Pulmonary vasodilators do not correct anatomical loss of pulmonary valve leaflets.',
      '2': 'Severe RV volume overload must be corrected with PVR; primary-prevention ICD risk stratification in rTOF integrates multiple factors (LV dysfunction, NSVT, QRS >=180 ms, extensive RV scarring, inducible VT at EPS) rather than isolated RBBB.',
      '4': 'Functional tricuspid regurgitation in rTOF is secondary to RV/annular dilatation driven by severe pulmonary regurgitation.'
    },
    pathophysiology: 'Chronic diastolic regurgitant volume from an incompetent transannular RVOT patch drives eccentric RV hypertrophy, progressive chamber enlargement, QRS prolongation (mechanoelectrical interaction), and eventual systolic failure with macro-reentrant ventricular tachycardia.',
    clinicalReasoning: 'Asymptomatic rTOF + severe PR (RF 44%) + RVEDVi 168 (>=160) AND RVESVi 86 (>=80) + progressive QRS prolongation = textbook CMR-guided indication for pulmonary valve replacement.',
    clinicalManagementImplications: 'Before PVR, assess coronary artery anatomy/proximity to the RVOT (especially if considering transcatheter PVR) and evaluate for inducible VT / intraoperative cryoablation of anatomical VT isthmuses if high arrhythmic risk exists.',
    examinationPearl: 'Asymptomatic rTOF with severe PR -> CMR thresholds for pulmonary valve replacement: RVEDVi >=160 mL/m2 OR RVESVi >=80 mL/m2 (ESC 2020 Class IIa).',
    commonExaminationTrap: 'Waiting until symptomatic right heart failure appears or missing the classic 160 / 80 mL/m2 CMR volumetric thresholds.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['cmr', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1690',
    batchId: 'phase-7a-batch-34',
    title: 'Secondary erythrocytosis and avoiding routine phlebotomy in Eisenmenger syndrome',
    category: 'Adult congenital heart disease',
    subcategory: 'Cyanotic congenital heart disease and Eisenmenger syndrome',
    learningObjective: 'Recognise adaptive secondary erythrocytosis in Eisenmenger syndrome, avoid harmful routine phlebotomy, and correct iron deficiency promptly to prevent microcytic hyperviscosity stroke.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '39-year-old woman',
    medicalHistory: 'Eisenmenger syndrome secondary to an unrepaired large perimembranous VSD; stable WHO Functional Class II on macitentan and sildenafil; completely free of headaches, visual blurring, or hyperviscosity symptoms.',
    clinicalExamination: 'Central cyanosis, digital clubbing, resting SpO2 83% on room air, loud single P2, no peripheral oedema.',
    clinicalVignette: 'Routine outpatient laboratory workup reveals haemoglobin 214 g/L, haematocrit 66%, MCV 74 fL, serum ferritin 12 ug/L, and transferrin saturation 11%. A trainee proposes scheduled weekly therapeutic venesection (phlebotomy) to lower her haematocrit below 55% to prevent stroke.',
    investigations: [
      { label: 'Haemoglobin / haematocrit', value: 'Hb 214 g/L, Hct 66% (adaptive secondary erythrocytosis)', abnormal: true },
      { label: 'Iron studies / MCV', value: 'MCV 74 fL, ferritin 12 ug/L, TSAT 11% (severe iron deficiency)', abnormal: true },
      { label: 'Hyperviscosity symptoms', value: 'Completely absent; well hydrated', abnormal: false }
    ],
    options: [
      'Perform weekly 500 mL phlebotomies without fluid replacement until haematocrit drops below 50%',
      'Initiate lifelong dual antiplatelet therapy plus high-dose warfarin routinely to prevent erythrocytotic stroke',
      'Attempt immediate surgical closure of the VSD to cure central cyanosis',
      'Prescribe hydroxyurea cytoreductive therapy to suppress bone marrow erythropoiesis',
      'STRICTLY AVOID routine prophylactic phlebotomy (which worsens iron deficiency, produces rigid microcytes, impairs oxygen delivery, and paradoxically INCREASES stroke risk), and instead replete iron cautiously while monitoring haemoglobin — reserving isovolumetric phlebotomy ONLY for severe hyperviscosity symptoms with Hct >65% after excluding dehydration and iron deficiency'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'In Eisenmenger syndrome, secondary erythrocytosis is a vital physiological compensation that preserves tissue oxygen transport despite chronic hypoxaemia (SpO2 83%). Routine phlebotomy to target an arbitrary haematocrit is strictly CONTRAINDICATED (ESC 2020 Class III Harm): it depletes iron stores, reduces oxygen-carrying capacity, causes acute hypotension/shunt worsening, and generates rigid, non-deformable microcytic red blood cells that dramatically INCREASE whole-blood viscosity and ischaemic stroke risk! Here, ferritin 12 ug/L and MCV 74 fL reveal severe iron deficiency (often mimicking hyperviscosity symptoms); cautious iron supplementation is indicated, reserving slow isovolumetric phlebotomy ONLY if moderate-to-severe hyperviscosity symptoms persist with Hct >65% AFTER correcting dehydration and iron deficiency.',
    incorrectOptionExplanations: {
      '0': 'Aggressive non-isovolumetric phlebotomy lowers systemic vascular resistance, worsens right-to-left shunting, induces severe iron deficiency, and INCREASES stroke and death.',
      '1': 'Routine empiric anticoagulation or antiplatelet therapy is NOT recommended in Eisenmenger syndrome (high risk of fatal haemoptysis/pulmonary bleeding) unless a specific indication such as AF/flutter or pulmonary artery thrombus exists.',
      '2': 'Closing an Eisenmenger VSD (fixed severe PVR >5–8 WU) is lethal (Class III Harm) because the VSD acts as an essential RV pressure-relief pop-off.',
      '3': 'Cytoreductive therapy treats primary polycythaemia vera, NOT adaptive secondary erythrocytosis.'
    },
    pathophysiology: 'Chronic arterial hypoxaemia stimulates renal erythropoietin to maintain arterial O2 content; iron-deficient microcytes lose membrane deformability in cerebral microvessels, elevating blood viscosity far more than normocytic iron-replete erythrocytes at the same haematocrit.',
    clinicalReasoning: 'Asymptomatic Eisenmenger syndrome + Hct 66% + ferritin 12 / MCV 74 -> NEVER do routine phlebotomy; treat iron deficiency gently (rechecking Hb frequently so Hb does not overshoot excessively), maintain hydration, and use air-trap filters on all IV lines.',
    clinicalManagementImplications: 'Also remember essential Eisenmenger rules: IV air-bubble filters on all infusions (paradoxical air embolism risk), endocarditis prophylaxis, avoid pregnancy (maternal mortality 30–50% — mWHO IV), and treat with PAH-targeted therapy (ERA/PDE5i).',
    examinationPearl: 'Eisenmenger erythrocytosis rule: NEVER do routine phlebotomy (Class III Harm — causes iron-deficient rigid microcytes -> STROKE!). Treat iron deficiency; phlebotomise ONLY isovolumetrically if severe hyperviscosity symptoms persist with Hct >65% when hydrated and iron-replete.',
    commonExaminationTrap: 'Ordering routine venesection for an asymptomatic haematocrit of 66% in an iron-deficient Eisenmenger patient.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class III', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class III', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['haemodynamics', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1691',
    batchId: 'phase-7a-batch-34',
    title: 'Urgent endomyocardial biopsy and combined T-cell immunosuppression in suspected giant cell myocarditis',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Fulminant myocarditis and endomyocardial biopsy',
    learningObjective: 'Recognise the fulminant clinical triad of giant cell myocarditis (rapid HF, refractory VA, new AV block) mandating urgent endomyocardial biopsy and immediate combined T-cell immunosuppression.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '42-year-old woman',
    medicalHistory: 'History of ulcerative colitis; previously completely fit until 10 days ago when she developed rapidly progressive dyspnoea, presyncope, and chest tightness.',
    clinicalExamination: 'BP 86/54 mmHg on dobutamine, alternating complete heart block (ventricular escape 36 bpm) and recurrent polymorphic/monomorphic VT requiring three defibrillator shocks in 12 hours, bilateral lung crackles.',
    clinicalVignette: 'Urgent coronary angiography confirms completely normal epicardial coronary arteries. Transthoracic echocardiography reveals acutely depressed biventricular function (LVEF 22%, TAPSE 10 mm) with thickened oedematous myocardium. High-sensitivity troponin I is 12,400 ng/L.',
    investigations: [
      { label: 'Clinical triad', value: 'Fulminant biventricular shock (LVEF 22%) + refractory VT storm + new complete heart block (<2 weeks)', abnormal: true },
      { label: 'Coronary angiography', value: 'Completely normal epicardial coronary arteries', abnormal: false },
      { label: 'High-sensitivity troponin I', value: '12,400 ng/L; associated autoimmune comorbidity (ulcerative colitis)', abnormal: true }
    ],
    options: [
      'Perform urgent endomyocardial biopsy (Class I indication) alongside early temporary MCS/transplant-centre transfer, because histological confirmation of giant cell myocarditis mandates immediate multi-agent T-cell immunosuppression (calcineurin inhibitor + corticosteroids + mycophenolate/azathioprine or ATG) that dramatically improves transplant-free survival',
      'Manage exclusively with supportive HFrEF pharmacotherapy and defer endomyocardial biopsy because histology never alters myocarditis management',
      'Prescribe high-dose ibuprofen and colchicine alone for suspected benign viral myopericarditis',
      'Wait 6 weeks for outpatient cardiac MRI before considering any immunosuppressive therapy',
      'Initiate single-agent oral beta-blocker monotherapy as definitive treatment for complete heart block and VT storm'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Fulminant heart failure (<2 weeks) coupled with refractory malignant ventricular arrhythmias and/or new high-grade AV block in a young or middle-aged adult (especially with autoimmune comorbidity such as IBD or thymoma) is the textbook presentation of giant cell myocarditis (GCM) or fulminant eosinophilic/sarcoid myocarditis. Per ESC 2025 Myopericardial guidelines and AHA/ACC statements, this is a Class I indication for URGENT endomyocardial biopsy (sensitivity ~80–85% in GCM due to diffuse endomyocardial necrosis with multinucleated giant cells and T-cell infiltrate). Unlike self-limiting viral myocarditis, untreated GCM has >85% mortality/transplant rate within 1 year, whereas immediate multi-agent T-cell immunosuppression (cyclosporine/tacrolimus + pulse methylprednisolone + mycophenolate/azathioprine +/- ATG) plus MCS/transplant bridge significantly improves survival.',
    incorrectOptionExplanations: {
      '1': 'While routine EMB is unnecessary in uncomplicated mild myocarditis, fulminant myocarditis with shock, AV block, and refractory VT is THE classic Class I indication for urgent EMB precisely because GCM/eosinophilic/sarcoid histology radically changes management.',
      '2': 'NSAIDs are actually avoided in acute myocarditis (worsen myocardial inflammation/mortality in experimental models) and are completely futile against fulminant GCM.',
      '3': 'Delaying diagnosis for 6 weeks in fulminant GCM is almost universally fatal.',
      '4': 'Beta-blockers worsen cardiogenic shock and complete heart block and do not halt T-cell-mediated myocardial destruction.'
    },
    pathophysiology: 'Autoimmune CD4+/CD8+ T-lymphocyte-driven necrotising myocarditis forms characteristic multinucleated giant cells without well-formed granulomas, rapidly destroying both working myocardium and the His-Purkinje conduction system.',
    clinicalReasoning: 'Young adult with autoimmune disease + <2 weeks fulminant shock + refractory VT + new complete heart block + normal coronaries = classic GCM -> urgent EMB (Class I) + MCS/transplant centre + combined T-cell immunosuppression.',
    clinicalManagementImplications: 'If clinical instability is extreme while awaiting EMB, start pulse IV methylprednisolone promptly after biopsy (or immediately if biopsy is delayed) and transfer early to a tertiary VA-ECMO/heart transplant hub.',
    examinationPearl: 'Fulminant HF + new AV block + refractory VT (normal coronaries) = Class I URGENT endomyocardial biopsy to diagnose giant cell myocarditis -> immediate multi-agent T-cell immunosuppression (CNI + steroids + MMF/ATG) + MCS/transplant readiness.',
    commonExaminationTrap: 'Assuming all myocarditis is viral and supportive-only, or delaying EMB until an outpatient CMR can be scheduled.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1692',
    batchId: 'phase-7a-batch-34',
    title: 'Prophylactic aortic root surgery thresholds and medical therapy in Marfan syndrome (FBN1)',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Heritable thoracic aortic diseases',
    learningObjective: 'Apply Marfan syndrome prophylactic aortic root surgical thresholds (>=50 mm standard; >=45 mm with high-risk features such as family history of dissection or rapid growth >=3 mm/yr) and beta-blocker/ARB medical therapy.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '33-year-old man',
    medicalHistory: 'Confirmed Marfan syndrome (pathogenic FBN1 variant, ectopia lentis, pectus excavatum); his older brother suffered an acute Type A aortic dissection at age 35. Currently taking irbesartan 300 mg daily.',
    clinicalExamination: 'BP 116/70 mmHg, HR 64 bpm, tall marfanoid habitus, normal heart sounds without aortic regurgitation murmur.',
    clinicalVignette: 'Annual ECG-gated CT aortography demonstrates progressive dilatation of the aortic root at the sinuses of Valsalva from 42 mm last year to 46 mm today (+4 mm growth over 12 months), with a structurally normal trileaflet aortic valve and no aortic regurgitation.',
    investigations: [
      { label: 'Aortic root diameter (sinuses of Valsalva)', value: '46 mm (increased by +4 mm in 12 months from 42 mm)', abnormal: true },
      { label: 'Genotype & family history', value: 'Pathogenic FBN1 Marfan syndrome; brother had Type A dissection at age 35', abnormal: true },
      { label: 'Aortic valve function', value: 'Normal trileaflet cusps, trivial AR', abnormal: false }
    ],
    options: [
      'Continue surveillance until aortic root diameter reaches 55 mm because all thoracic aortic aneurysms share a uniform 55 mm threshold',
      'Refer for prophylactic valve-sparing aortic root replacement (e.g. David reimplantation procedure) now, because Marfan syndrome with high-risk modifiers (family history of dissection AND rapid growth >=3 mm/year) lowers the surgical threshold from >=50 mm to >=45 mm, while optimising beta-blocker plus ARB medical therapy',
      'Stop irbesartan immediately because ARBs accelerate aortic root expansion in Marfan syndrome',
      'Perform urgent endovascular thoracic stent-grafting (TEVAR) of the sinuses of Valsalva as first-line treatment in Marfan syndrome',
      'Clear him for heavy isometric weightlifting once a beta-blocker is added'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'In Marfan syndrome (FBN1), prophylactic elective aortic root surgery is Class I recommended at >=50 mm, and lowered to >=45 mm (Class IIa) when high-risk features are present — specifically family history of aortic dissection at low diameter, rapid aortic growth >=3 mm/year (here +4 mm/yr!), severe aortic or mitral regurgitation, or desire for pregnancy. Because the aortic valve cusps are structurally normal, valve-sparing root replacement (David reimplantation) at an experienced aortic centre avoids lifelong mechanical-valve anticoagulation. Medically, beta-blockers and/or ARBs (losartan/irbesartan, or BOTH combined per ESC 2024 PAAD guidelines) slow root growth.',
    incorrectOptionExplanations: {
      '0': '55 mm is the standard cutoff for sporadic/degenerative non-syndromic ascending aneurysms — NOT Marfan syndrome (50 mm standard, 45 mm with risk factors).',
      '2': 'ARBs (irbesartan in AIMS, losartan in COMPARE) attenuate TGF-beta signalling and slow aortic root expansion; ESC 2024 PAAD recommends beta-blocker AND/OR ARB (often combined) in Marfan syndrome.',
      '3': 'Endovascular stent-grafting (TEVAR) is generally CONTRAINDICATED in heritable connective tissue disorders like Marfan syndrome (high risk of retrograde Type A dissection and landing-zone dilatation) and cannot treat the aortic root/sinuses.',
      '4': 'Heavy isometric straining (weightlifting/Valsalva) spikes systolic aortic pressure dramatically (>250 mmHg) and is strictly contraindicated in Marfan aortopathy.'
    },
    pathophysiology: 'Fibrillin-1 deficiency weakens elastic microfibril integrity in the aortic media and dysregulates latent TGF-beta sequestration, causing cystic medial degeneration, progressive root aneurysm, and high dissection risk well below 55 mm.',
    clinicalReasoning: 'Marfan (FBN1) + root 46 mm (>=45 mm) + TWO high-risk triggers (family dissection history + 4 mm/yr rapid growth >=3 mm/yr) + normal aortic valve = refer for valve-sparing aortic root replacement (David) + optimise BB/ARB.',
    clinicalManagementImplications: 'Avoid fluoroquinolones unless no alternative exists (associated with collagen degradation and aortic dissection risk), monitor distal descending/abdominal aorta lifelong after root repair, and avoid contact/isometric sports.',
    examinationPearl: 'Marfan syndrome root surgery thresholds: >=50 mm standard (Class I), >=45 mm with high-risk features (family history of dissection, growth >=3 mm/yr, severe AR/MR, pregnancy planning). Medical therapy: BB and/or ARB (ESC 2024).',
    commonExaminationTrap: 'Waiting for 55 mm (sporadic aneurysm cutoff) or 50 mm despite both rapid growth (+4 mm/yr) and family history of Type A dissection.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['imaging', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1693',
    batchId: 'phase-7a-batch-34',
    title: 'Early aggressive aortic root surgical thresholds and pan-vascular surveillance in Loeys-Dietz syndrome (TGFBR1/TGFBR2)',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Aggressive heritable aortopathies',
    learningObjective: 'Distinguish Loeys-Dietz syndrome (bifid uvula, hypertelorism, arterial tortuosity, TGFBR1/2 variants) from Marfan syndrome and recognise its much earlier aortic surgical threshold (>=40–45 mm) and head-to-pelvis vascular surveillance.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '25-year-old woman',
    medicalHistory: 'Referred after her father died of an acute Type A aortic dissection at age 38 with an aortic root diameter of only 43 mm; she has normal visual acuity without ectopia lentis.',
    clinicalExamination: 'Widely spaced eyes (ocular hypertelorism), bifid uvula on oropharyngeal inspection, translucent skin with visible subcutaneous veins, mild joint hypermobility; BP 110/68 mmHg.',
    clinicalVignette: 'Genetic sequencing identifies a pathogenic heterozygous TGFBR2 missense variant confirming Loeys-Dietz syndrome (LDS Type 2). ECG-gated CT angiography shows an aortic root diameter of 42 mm with marked tortuosity of both vertebral and internal carotid arteries.',
    investigations: [
      { label: 'Genetic testing', value: 'Pathogenic TGFBR2 variant (Loeys-Dietz syndrome Type 2)', abnormal: true },
      { label: 'Aortic root diameter', value: '42 mm (with family history of dissection at 43 mm)', abnormal: true },
      { label: 'Head-to-pelvis MRA/CTA', value: 'Marked carotid and vertebral arterial tortuosity; no intracranial aneurysm currently', abnormal: true }
    ],
    options: [
      'Apply standard sporadic thoracic aortic aneurysm thresholds and defer surgery until the root reaches 55 mm',
      'Apply standard Marfan syndrome uncomplicated thresholds and wait until 50 mm because she has no ectopia lentis',
      'Refer for early prophylactic valve-sparing aortic root replacement (LDS TGFBR1/TGFBR2 threshold >=40–45 mm — especially >=40 mm with high-risk features such as TGFBR2 female phenotype, severe craniofacial features, or family dissection at 43 mm), maintain lifelong ARB/beta-blocker therapy, and perform periodic head-to-pelvis arterial imaging',
      'Image only the ascending aorta by transthoracic echocardiography because Loeys-Dietz syndrome never affects distal arterial branches',
      'Reassure that absence of ectopia lentis indicates a benign variant with negligible aortic dissection risk'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Loeys-Dietz syndrome (pathogenic variants in TGFBR1, TGFBR2, SMAD3, TGFB2, or TGFB3) is characterised clinically by the classic triad of hypertelorism, bifid uvula/cleft palate, and widespread arterial tortuosity/aneurysms — notably WITHOUT ectopia lentis (unlike Marfan syndrome). Because TGFBR1/TGFBR2 Loeys-Dietz exhibits far more aggressive, early-onset aortic and branch-artery dissections at MUCH SMALLER diameters than Marfan syndrome, ESC 2024 PAAD guidelines recommend prophylactic aortic root replacement at >=45 mm generally and as low as >=40 mm in high-risk TGFBR1/TGFBR2 patients (such as women with TGFBR2, severe craniofacial features, or family history of dissection at <45 mm — here father dissected at 43 mm!), alongside lifelong head-to-pelvis MRA/CTA surveillance because aneurysms/dissections occur throughout the cerebral, carotid, iliac, and mesenteric trees.',
    incorrectOptionExplanations: {
      '0': 'Waiting for 55 mm in TGFBR2 Loeys-Dietz syndrome is frequently fatal; dissections routinely occur between 40 and 45 mm.',
      '1': 'Loeys-Dietz syndrome carries significantly higher dissection risk at smaller diameters than Marfan syndrome; 50 mm is dangerously late.',
      '3': 'Unlike Marfan syndrome (which predominantly affects the aortic root/thoracic aorta), LDS produces pan-arterial aneurysms and tortuosity from the Circle of Willis to the pelvis, making baseline and serial head-to-pelvis CTA/MRA mandatory.',
      '4': 'Absence of ectopia lentis is a classic clinical differentiator of Loeys-Dietz from Marfan syndrome and indicates NO reduction in catastrophic aortic risk.'
    },
    pathophysiology: 'Paradoxical upregulation of downstream TGF-beta/SMAD2/3 signalling despite loss-of-function receptor mutations causes severe elastin fragmentation, collagen disorganisation, and vascular smooth muscle phenotypic switching across the entire arterial tree.',
    clinicalReasoning: 'Hypertelorism + bifid uvula + arterial tortuosity + NO ectopia lentis + TGFBR2 + father dissected at 43 mm + current root 42 mm = Loeys-Dietz Type 2 -> early prophylactic valve-sparing root surgery (>=40 mm high-risk threshold) + ARB/BB + head-to-pelvis imaging.',
    clinicalManagementImplications: 'Also screen closely for cervical spine instability (C1–C2 subluxation — important before intubation!) and provide pre-conception maternal-fetal counselling given high pregnancy-related aortic/uterine rupture risk.',
    examinationPearl: 'Loeys-Dietz syndrome = hypertelorism + bifid uvula + arterial tortuosity (NO ectopia lentis!) + TGFBR1/2/SMAD3 -> earliest aortic surgery threshold (>=40–45 mm) + mandatory head-to-pelvis vascular surveillance!',
    commonExaminationTrap: 'Waiting for the 50 mm Marfan threshold in a TGFBR2 Loeys-Dietz patient whose father dissected at 43 mm, or forgetting head-to-pelvis branch-artery screening.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['imaging', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1694',
    batchId: 'phase-7a-batch-34',
    title: 'First-trimester anticoagulation strategy in pregnancy with a mechanical mitral valve on high-dose warfarin (>5 mg/day)',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Mechanical heart valves in pregnancy',
    learningObjective: 'Balance maternal mechanical valve thrombosis risk against warfarin embryopathy (>5 mg/day) during weeks 6–12 of gestation using anti-Xa-monitored therapeutic LMWH.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 100,
    patientDemographics: '30-year-old woman (5 weeks pregnant)',
    medicalHistory: 'Mechanical bileaflet mitral valve replacement 4 years ago for rheumatic mitral stenosis; target INR 3.0 requires warfarin 9 mg daily. Just discovered she is 5 weeks pregnant (confirmed viable intrauterine pregnancy).',
    clinicalExamination: 'Well, BP 112/68 mmHg, crisp metallic S1 closure click, no murmur or oedema.',
    clinicalVignette: 'The Pregnancy Heart Team reviews anticoagulation options for the critical teratogenic window (gestational weeks 6–12). Her baseline daily warfarin requirement is 9 mg/day (>5 mg/day threshold).',
    investigations: [
      { label: 'Baseline warfarin dose', value: '9 mg/day (>5 mg/day high-teratogenicity threshold)', abnormal: true },
      { label: 'Prosthesis', value: 'Mechanical bileaflet mitral valve (high thrombogenic position, target INR 3.0)', abnormal: true },
      { label: 'Gestational age', value: '5 weeks (immediately entering weeks 6–12 organogenesis window)', abnormal: true }
    ],
    options: [
      'Switch permanently to apixaban 5 mg twice daily throughout pregnancy because DOACs avoid embryopathy and protect mechanical valves',
      'Discontinue all anticoagulation during weeks 6–12 and use aspirin 75 mg daily alone',
      'Switch to weight-based subcutaneous LMWH twice daily WITHOUT anti-Xa monitoring because fixed weight dosing is sufficient in pregnancy',
      'Because her warfarin requirement exceeds 5 mg/day (high risk of warfarin embryopathy in weeks 6–12), switch immediately to therapeutic twice-daily LMWH (or dose-adjusted IV UFH) during weeks 6–12 with MANDATORY strict serial peak (4–6 h: target 1.0–1.2 U/mL for mitral mechanical valve) AND pre-dose trough (>=0.6 U/mL) anti-Xa monitoring, then transition back to warfarin from week 13 to week 36 before switching to UFH/LMWH for planned delivery',
      'Continue warfarin 9 mg/day through week 40 and deliver vaginally on full warfarin anticoagulation'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Pregnancy with a mechanical heart valve is mWHO Class III–IV high risk because maternal valve thrombosis is catastrophic yet warfarin crosses the placenta (causing dose-dependent warfarin embryopathy during weeks 6–12, especially when daily warfarin exceeds 5 mg/day, and fetal intracranial haemorrhage during vaginal delivery). When baseline warfarin exceeds 5 mg/day (here 9 mg/day), both ESC and ACC/AHA guidelines strongly recommend switching from warfarin during weeks 6–12 to twice-daily therapeutic LMWH (or continuous IV UFH) with MANDATORY weekly anti-Xa monitoring (targeting peak 4–6 h anti-Xa 1.0–1.2 U/mL for mechanical mitral valves AND trough >=0.6 U/mL — NEVER fixed unmonitored weight dosing because pregnancy markedly increases renal LMWH clearance!). From week 13 to week 36, switching back to warfarin offers the lowest maternal valve thrombosis risk, followed by transition to UFH/LMWH at ~36 weeks before planned delivery (and caesarean delivery if labour begins while on VKA to protect the anticoagulated fetus from intracranial haemorrhage).',
    incorrectOptionExplanations: {
      '0': 'DOACs (apixaban, rivaroxaban, dabigatran) are strictly CONTRAINDICATED (Class III Harm) for ALL mechanical valves (RE-ALIGN/PROACT Xa) AND in pregnancy.',
      '1': 'Stopping anticoagulation on a mechanical mitral valve rapidly causes fatal prosthetic valve thrombosis.',
      '2': 'Pregnancy increases GFR and volume of distribution dramatically; unmonitored weight-based LMWH frequently produces subtherapeutic trough levels and catastrophic mechanical valve thrombosis (Class III Harm without anti-Xa monitoring!).',
      '4': 'Delivering vaginally while the fetus is anticoagulated on maternal warfarin carries extreme risk of fatal fetal intracranial haemorrhage; if labour starts on VKA, emergent caesarean delivery is mandated.'
    },
    pathophysiology: 'Pregnancy induces a hypercoagulable state (elevated fibrinogen, factors VII/VIII/X, reduced protein S) alongside a 50% rise in GFR that accelerates LMWH clearance, creating a narrow therapeutic window between maternal valve thrombosis and fetal embryopathy/haemorrhage.',
    clinicalReasoning: 'Mechanical mitral valve + warfarin 9 mg/day (>5 mg/day) at 5 weeks -> switch to tightly anti-Xa-monitored BD LMWH (peak 1.0–1.2 + trough >=0.6) for weeks 6–12 -> warfarin weeks 13–36 -> UFH/LMWH at ~36 weeks for delivery.',
    clinicalManagementImplications: 'By contrast, if a patient\'s therapeutic warfarin requirement is <=5 mg/day, continuing low-dose warfarin throughout weeks 6–12 carries very low embryopathy risk (<3%) and lowest maternal valve thrombosis risk after shared decision-making.',
    examinationPearl: 'Mechanical valve in pregnancy: warfarin <=5 mg/day -> may continue through 1st trimester; warfarin >5 mg/day -> switch to BD LMWH in weeks 6–12 ONLY WITH strict peak (1.0–1.2 mitral) & trough (>=0.6) anti-Xa monitoring; NEVER use DOACs or unmonitored LMWH!',
    commonExaminationTrap: 'Prescribing unmonitored weight-based LMWH in pregnancy or allowing vaginal delivery while still on warfarin.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1695',
    batchId: 'phase-7a-batch-34',
    title: 'Permissive cardiotoxicity management for asymptomatic moderate LVEF decline (40–49%) on trastuzumab',
    category: 'Cardio-oncology',
    subcategory: 'HER2-targeted cancer therapy-related cardiac dysfunction',
    learningObjective: 'Manage asymptomatic moderate HER2-targeted CTRCD (LVEF 40–49%) per ESC 2022 Cardio-Oncology guidelines by initiating cardioprotective ACEi/ARB + beta-blocker while continuing curative trastuzumab under close surveillance.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '52-year-old woman',
    medicalHistory: 'HER2-positive early-stage breast cancer completing month 6 of 12 of curative adjuvant trastuzumab therapy; baseline pre-treatment LVEF was 63%.',
    clinicalExamination: 'Completely asymptomatic (NYHA Class I), BP 124/76 mmHg, HR 74 bpm, clear lungs, no peripheral oedema.',
    clinicalVignette: 'Routine 3-monthly surveillance transthoracic echocardiography demonstrates an asymptomatic decline in LVEF from 63% to 46% (a 17-percentage-point drop into the 40–49% range) with GLS worsening from -21% to -15%. NT-proBNP is mildly elevated at 280 pg/mL. She has no ischaemic symptoms or arrhythmia.',
    investigations: [
      { label: 'Surveillance LVEF', value: '46% (asymptomatic drop >=10% from 63% into 40–49% moderate CTRCD range)', abnormal: true },
      { label: 'Global longitudinal strain (GLS)', value: '-15% (relative decline >15% from baseline -21%)', abnormal: true },
      { label: 'Clinical status', value: 'Completely asymptomatic (NYHA Class I), euvolaemic', abnormal: false }
    ],
    options: [
      'Permanently discontinue curative trastuzumab immediately and never re-challenge regardless of LVEF recovery',
      'Observe without starting any cardioprotective drugs because trastuzumab cardiotoxicity always resolves spontaneously without medical therapy',
      'Perform urgent endomyocardial biopsy before initiating an ACE inhibitor or beta-blocker',
      'Switch immediately to high-dose doxorubicin plus cyclophosphamide instead of trastuzumab',
      'Initiate cardioprotective heart failure therapy (ACEi/ARB plus beta-blocker) and CONTINUE curative trastuzumab under close multidisciplinary cardio-oncology and serial echocardiographic surveillance (ESC 2022 Class IIa permissive cardiotoxicity strategy), interrupting trastuzumab only if symptomatic CTRCD or severe LVEF <40% develops'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Early interruption or permanent discontinuation of curative HER2-targeted therapy (trastuzumab) markedly increases breast cancer recurrence and cancer mortality. Prospective studies (SAFE-HEaRt, SCHOLAR) and the ESC 2022 Cardio-Oncology Guidelines therefore endorse a "permissive cardiotoxicity" strategy for ASYMPTOMATIC moderate HER2-targeted CTRCD (LVEF 40–49%): initiate cardioprotective ACEi/ARB and beta-blocker therapy promptly and CONTINUE trastuzumab (Class IIa) with intensified close echocardiographic and clinical monitoring (e.g. every 3–6 weeks). Trastuzumab interruption is reserved for severe asymptomatic CTRCD (LVEF <40%, Class I) or symptomatic moderate-to-severe HF.',
    incorrectOptionExplanations: {
      '0': 'Permanently stopping curative adjuvant trastuzumab for an asymptomatic LVEF of 46% sacrifices major breast cancer survival benefit when >90% of patients safely complete therapy on ACEi + beta-blocker.',
      '1': 'Starting ACEi/ARB + beta-blocker actively promotes LVEF stabilisation/recovery and prevents progression below 40%; passive observation alone risks worsening HF.',
      '2': 'Endomyocardial biopsy is completely unnecessary for routine asymptomatic HER2-targeted CTRCD.',
      '3': 'Anthracyclines (doxorubicin) cause far greater irreversible Type I cardiomyocyte necrosis and are strictly contraindicated when LVEF has already dropped to 46%.'
    },
    pathophysiology: 'Trastuzumab blocks cardiomyocyte ErbB2/HER2 neuregulin-1 survival signalling, impairing myofibrillar repair and oxidative-stress resilience without causing extensive acute myocyte necrosis — making dysfunction typically reversible and manageable with neurohormonal cardioprotection.',
    clinicalReasoning: 'Asymptomatic HER2-targeted CTRCD with LVEF 46% (40–49% moderate band) -> start ACEi/ARB + beta-blocker AND CONTINUE curative trastuzumab with close echo follow-up (hold only if LVEF <40% or overt HF).',
    clinicalManagementImplications: 'If LVEF subsequently drops <40% or HF symptoms emerge, temporarily hold trastuzumab, optimise full quadruple HFrEF GDMT, and re-challenge collaboratively once LVEF recovers >=40–50%.',
    examinationPearl: 'ESC 2022 Cardio-Oncology trastuzumab rule: asymptomatic LVEF 40–49% -> START ACEi/ARB + beta-blocker and CONTINUE trastuzumab with close echo monitoring (SAFE-HEaRt); HOLD trastuzumab if LVEF <40% or symptomatic HF!',
    commonExaminationTrap: 'Reflexively stopping curative trastuzumab at LVEF 46% when the patient is asymptomatic and eligible for cardioprotected continuation.',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['echo', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1696',
    batchId: 'phase-7a-batch-34',
    title: 'Partial oral antibiotic transition in clinically stabilised left-sided infective endocarditis (POET trial)',
    category: 'Infective endocarditis',
    subcategory: 'Antimicrobial duration and outpatient transition',
    learningObjective: 'Apply POET trial eligibility criteria and ESC 2023 Class IIa recommendations for transitioning stabilised left-sided infective endocarditis to dual-agent oral antibiotic therapy after >=10 days of IV treatment.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '65-year-old man',
    medicalHistory: 'Native aortic valve infective endocarditis caused by amoxicillin-susceptible Enterococcus faecalis; has completed 14 days of intravenous ampicillin plus ceftriaxone with rapid clinical improvement.',
    clinicalExamination: 'Afebrile for 10 consecutive days, BP 124/74 mmHg, HR 66 bpm, no signs of heart failure or embolic phenomena, normal oral gastrointestinal absorption.',
    clinicalVignette: 'Repeat blood cultures are sterile, CRP has fallen from 142 to 12 mg/L, white cell count is normal, and a repeat transoesophageal echocardiogram at Day 14 confirms a shrinking 5 mm aortic cusp vegetation with mild aortic regurgitation and NO perivalvular abscess, pseudoaneurysm, or surgical indication. The Endocarditis Team discusses completing the remaining 4 weeks via partial oral antibiotic therapy.',
    investigations: [
      { label: 'Pathogen & IV duration', value: 'Enterococcus faecalis (susceptible); 14 days of IV ampicillin + ceftriaxone completed (>=10 days)', abnormal: false },
      { label: 'Repeat TOE (Day 14)', value: 'Shrinking 5 mm aortic vegetation, mild AR, NO abscess or fistula', abnormal: false },
      { label: 'Clinical & biochemical response', value: 'Afebrile >10 days, sterile cultures, CRP 12 mg/L, normal GI absorption', abnormal: false }
    ],
    options: [
      'Transition to a POET-validated dual-agent high-bioavailability oral antibiotic combination (e.g. oral amoxicillin plus linezolid or moxifloxacin/rifampicin per susceptibility) with close outpatient follow-up to complete the full 6-week course, as POET proved partial oral therapy is non-inferior to prolonged inpatient IV therapy with durable 5-year benefit',
      'Prohibit oral antibiotics in all left-sided infective endocarditis regardless of stabilisation because IV therapy is mandatory for every single day of a 6-week course',
      'Discontinue all antibiotics immediately at Day 14 because repeat blood cultures are negative and CRP is 12 mg/L',
      'Switch to single-agent low-dose oral cephalexin monotherapy without follow-up',
      'Perform urgent surgical aortic valve replacement purely to avoid oral antibiotic therapy'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'In the landmark POET trial (n=400, left-sided native or prosthetic IE caused by Streptococcus spp., Enterococcus faecalis, Staphylococcus aureus [MSSA], or coagulase-negative staphylococci), clinically stable patients who had completed >=10 days of appropriate IV antibiotics, were afebrile >=2 days, had falling CRP/WBC, normal GI absorption, and a repeat TOE excluding perivalvular abscess or surgical indication were safely switched to a dual-agent oral regimen from two distinct bactericidal/high-bioavailability classes. Partial oral therapy was non-inferior at 6 months (9.0% vs 12.1%, p=0.40) and actually demonstrated lower all-cause mortality at 5-year follow-up, earning an ESC 2023 Class IIa recommendation (OPAT/partial oral therapy).',
    incorrectOptionExplanations: {
      '1': 'POET and ESC 2023 explicitly overturned the historic dogma requiring 4–6 weeks of uninterrupted inpatient IV therapy in carefully selected, TOE-verified stable left-sided IE.',
      '2': 'Stopping antibiotics at 2 weeks leads to high microbiological relapse of enterococcal endocarditis; the full 6-week total antimicrobial duration must be completed.',
      '3': 'POET specifically mandates TWO active oral antimicrobial agents with distinct mechanisms and high oral bioavailability (NEVER single-agent low-bioavailability monotherapy) plus close outpatient monitoring.',
      '4': 'A shrinking 5 mm vegetation with mild AR and no abscess has zero surgical indication.'
    },
    pathophysiology: 'Once initial >=10-day IV therapy sterilises the bloodstream and achieves deep biofilm penetration without perivalvular abscess, dual high-bioavailability oral antimicrobials maintain bactericidal serum concentrations above MIC while avoiding prolonged central-line sepsis, thrombosis, and inpatient deconditioning.',
    clinicalReasoning: 'E. faecalis left-sided IE + 14 days IV (>=10 d) + afebrile + falling CRP + repeat TOE ruling out abscess + intact GI absorption = exact POET-eligible patient -> dual-agent oral switch with close outpatient surveillance.',
    clinicalManagementImplications: 'Mandatory safeguards before POET oral switch: repeat TOE confirming no abscess/surgical trigger, reliable patient adherence/GI absorption, exclusion of MRSA/difficult-to-treat non-POET organisms, and structured 1–3x weekly outpatient review.',
    examinationPearl: 'POET trial criteria for oral switch in left-sided IE: >=10 days IV + clinically stable/afebrile + repeat TOE ruling out abscess + eligible organism (Strep, E. faecalis, MSSA, CoNS) -> TWO high-bioavailability oral antibiotics.',
    commonExaminationTrap: 'Skipping the pre-switch repeat TOE to rule out occult abscess, or using single-agent oral monotherapy instead of a POET dual-agent regimen.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' }
    ],
    trialIds: ['trial-poet'],
    relatedModuleLinks: ['trials', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1697',
    batchId: 'phase-7a-batch-34',
    title: 'Microaxial flow pump (Impella CP) survival benefit and patient selection in STEMI cardiogenic shock (DanGer Shock)',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Mechanical circulatory support in cardiogenic shock',
    learningObjective: 'Interpret DanGer Shock demonstrating lower 180-day all-cause mortality with routine microaxial Impella CP unloading in selected STEMI cardiogenic shock without hypoxic coma, while recognising bleeding/limb/renal trade-offs.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '64-year-old man',
    medicalHistory: 'Acute anterior STEMI (3 hours from pain onset) presenting directly to the primary PCI centre; alert and fully conscious (GCS 15, NO out-of-hospital cardiac arrest).',
    clinicalExamination: 'BP 82/52 mmHg on noradrenaline, HR 116 bpm, cool clammy extremities, bibasal pulmonary crackles.',
    clinicalVignette: 'Bedside echocardiography confirms LVEF 24%, no mechanical complication, no severe aortic regurgitation, and no LV thrombus. Arterial lactate is 4.4 mmol/L (SCAI Stage C–D STEMI cardiogenic shock). Coronary angiography reveals acute proximal LAD occlusion. The Shock Team compares temporary mechanical circulatory support options based on IABP-SHOCK II, ECLS-SHOCK, and DanGer Shock.',
    investigations: [
      { label: 'Presentation & neurology', value: 'Anterior STEMI shock (SCAI C–D), LVEF 24%, lactate 4.4 mmol/L, alert GCS 15 (NO hypoxic coma)', abnormal: true },
      { label: 'Echocardiography safety screen', value: 'No LV thrombus, no mechanical VSR, no >=moderate aortic regurgitation', abnormal: false }
    ],
    options: [
      'Routine intra-aortic balloon pump (IABP) is the only MCS device proven to reduce 180-day all-cause mortality in STEMI cardiogenic shock',
      'Early microaxial transvalvular LV unloading (Impella CP) is supported by the DanGer Shock trial, which demonstrated a significant 12.7% absolute reduction in 180-day all-cause mortality (45.8% vs 58.5%, HR 0.74, NNT 8) in selected STEMI cardiogenic shock patients WITHOUT hypoxic coma, at the expense of higher moderate/severe bleeding, limb ischaemia, and renal replacement therapy requiring meticulous vascular and renal care',
      'Routine early VA-ECMO reduced 30-day and 180-day mortality by 25% in the ECLS-SHOCK trial and is first-line over Impella CP',
      'DanGer Shock showed that Impella CP reduced bleeding and renal replacement therapy compared with standard care alone',
      'Microaxial LV unloading is indicated primarily in comatose out-of-hospital cardiac arrest survivors with GCS 3'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'After neutral trials for routine IABP (IABP-SHOCK II) and routine VA-ECMO (ECLS-SHOCK), the landmark DanGer Shock trial (n=355) was the first randomised trial of temporary MCS in AMI cardiogenic shock to prove a significant survival benefit: in carefully selected STEMI cardiogenic shock patients (LVEF <45%, lactate >=2.5 mmol/L, SBP <100 mmHg/vasopressors) EXCLUDING out-of-hospital cardiac arrest patients who remained comatose (GCS <8) after ROSC, routine microaxial flow pump (Impella CP) unloading significantly reduced 180-day all-cause mortality (45.8% vs 58.5%, HR 0.74, p=0.04, NNT ~8). However, the safety trade-off was substantial (higher moderate/severe bleeding, limb ischaemia, sepsis, and RRT), demanding strict patient selection, ultrasound-guided large-bore femoral access, distal limb perfusion monitoring, and Shock Team protocols.',
    incorrectOptionExplanations: {
      '0': 'IABP-SHOCK II was completely neutral for 30-day, 1-year, and 6-year mortality in AMI cardiogenic shock.',
      '2': 'ECLS-SHOCK (n=420) showed NO reduction in 30-day mortality (47.8% vs 49.0%) with routine VA-ECMO and significantly more bleeding and peripheral vascular complications (and VA-ECMO increases LV afterload unlike direct LV unloading with Impella).',
      '3': 'DanGer Shock showed HIGHER (not lower) rates of bleeding (21.8% vs 11.9%), limb ischaemia (5.6% vs 1.1%), and renal replacement therapy (41.9% vs 26.7%) with Impella CP.',
      '4': 'DanGer Shock EXPLICITLY EXCLUDED comatose OHCA patients (GCS <8 after ROSC) precisely because anoxic brain injury drives mortality regardless of cardiac unloading — a key reason ECLS-SHOCK (which enrolled ~78% resuscitated cardiac arrest) was neutral.'
    },
    pathophysiology: 'Unlike VA-ECMO (which retrogradely pressurises the aorta and increases LV wall stress/afterload), a transvalvular microaxial flow pump directly aspirates blood from the LV into the ascending aorta, simultaneously unloading LVEDP/myocardial O2 demand and augmenting systemic/coronary perfusion.',
    clinicalReasoning: 'Alert GCS 15 anterior STEMI + LVEF 24% + lactate 4.4 + vasopressors + no LV thrombus/AR/VSR = exact DanGer Shock target population where Impella CP reduced 180-day mortality (NNT 8) with vigilant bleeding/limb/renal surveillance.',
    clinicalManagementImplications: 'Contraindications to Impella include LV mural thrombus, mechanical aortic valve, moderate-to-severe aortic regurgitation, and severe peripheral arterial disease preventing femoral/axillary access.',
    examinationPearl: 'AMI-CS MCS landmark triad: IABP-SHOCK II = neutral; ECLS-SHOCK (VA-ECMO) = neutral (~78% cardiac arrest); DanGer Shock (Impella CP in STEMI-CS WITHOUT hypoxic coma) = 180-day mortality cut 58.5% -> 45.8% (NNT 8), higher bleeding/limb ischaemia/RRT!',
    commonExaminationTrap: 'Applying DanGer Shock indiscriminately to comatose OHCA patients or forgetting that Impella CP increases bleeding, limb ischaemia, and RRT.',
    guidelineIds: [
      { id: 'scai-2022-shock-classification', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'ishlt-2023-mcs-guidelines', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['trial-danger-shock', 'study-ecls-shock-2023', 'study-iabp-shock-ii-2012'],
    relatedModuleLinks: ['trials', 'haemodynamics', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1698',
    batchId: 'phase-7a-batch-34',
    title: 'Abbreviated DAPT followed by P2Y12 inhibitor monotherapy in ARC-HBR PCI patients (MASTER DAPT and TWILIGHT)',
    category: 'Cardiovascular pharmacology',
    subcategory: 'Antiplatelet de-escalation in high bleeding risk',
    learningObjective: 'Apply ARC-HBR criteria, MASTER DAPT, and TWILIGHT trial evidence to shorten DAPT to 1–3 months followed by P2Y12 inhibitor monotherapy to reduce bleeding without increasing ischaemic events.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '79-year-old woman',
    medicalHistory: 'Uncomplicated single-vessel mid-RCA drug-eluting stent implantation 1 month ago for CCS; baseline haemoglobin 102 g/L, Stage 4 CKD (eGFR 26 mL/min/1.73 m2), and a prior hospitalisation for upper GI bleeding 8 months ago.',
    clinicalExamination: 'Pain-free, BP 126/74 mmHg, no active bleeding, stable haemoglobin 102 g/L on aspirin 75 mg + clopidogrel 75 mg + pantoprazole 40 mg.',
    clinicalVignette: 'At her 1-month post-PCI review, she has had no recurrent ischaemic or bleeding events. You calculate her Academic Research Consortium High Bleeding Risk (ARC-HBR) status (3 major criteria: Hb <110 g/L, eGFR <30, spontaneous bleeding within 12 months; plus minor criterion age >=75) and plan her antiplatelet regimen.',
    investigations: [
      { label: 'ARC-HBR assessment', value: 'High Bleeding Risk (Hb 102 g/L, eGFR 26, prior spontaneous GI bleed within 12 months, age 79)', abnormal: true },
      { label: 'PCI complexity & stability', value: 'Single contemporary bioabsorbable-polymer DES in mid-RCA; event-free at 1 month', abnormal: false }
    ],
    options: [
      'Extend dual antiplatelet therapy with aspirin plus prasugrel 10 mg daily for 36 months to prevent late stent thrombosis',
      'Stop both aspirin and clopidogrel completely at 1 month post-PCI to eliminate bleeding risk',
      'Discontinue aspirin after 1 month of DAPT and transition to single-antiplatelet P2Y12 inhibitor monotherapy (clopidogrel 75 mg daily, with continued PPI gastroprotection), as MASTER DAPT demonstrated non-inferior NACE/MACCE and significantly lower major or clinically relevant non-major bleeding with 1-month abbreviated DAPT in HBR patients',
      'Switch from aspirin plus clopidogrel to aspirin plus full-dose rivaroxaban 20 mg daily',
      'Continue aspirin plus ticagrelor for a mandatory minimum of 12 months because HBR patients cannot stop DAPT before 1 year'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'This patient clearly fulfils ARC-HBR criteria (>=1 major or >=2 minor criteria; major criteria include Hb <110 g/L, eGFR <30, prior spontaneous bleed <=12 months, oral anticoagulation, thrombocytopenia <100, active cancer, prior ICH). In MASTER DAPT (n=4,579 HBR patients treated with contemporary DES), stopping DAPT at 1 month and continuing single antiplatelet therapy (predominantly clopidogrel monotherapy) was non-inferior for net adverse clinical events and MACCE while significantly reducing major or clinically relevant non-major bleeding (6.5% vs 9.4%, p<0.001). Complementarily, TWILIGHT showed 3-month DAPT followed by ticagrelor monotherapy halved BARC 2/3/5 bleeding without increasing death, MI, or stroke. ESC 2023/2024 guidelines strongly endorse abbreviated 1–3 month DAPT -> P2Y12 monotherapy (plus PPI!) in HBR patients.',
    incorrectOptionExplanations: {
      '0': 'Prolonged 36-month DAPT with prasugrel 10 mg (contraindicated/avoided in age >=75 and severe HBR) would cause life-threatening GI haemorrhage.',
      '1': 'Stopping ALL antiplatelet therapy 1 month after coronary stenting risks catastrophic acute stent thrombosis.',
      '3': 'Adding full-dose rivaroxaban 20 mg has no indication here (no AF/VTE) and dramatically increases fatal bleeding.',
      '4': 'Mandatory 12-month DAPT with ticagrelor in an ARC-HBR CCS patient ignores MASTER DAPT and ESC HBR guidelines.'
    },
    pathophysiology: 'Contemporary thin-strut biocompatible/bioabsorbable-polymer drug-eluting stents achieve rapid endothelialisation within 4–12 weeks, markedly lowering late stent thrombosis so that dropping aspirin (which causes direct gastric mucosal COX-1 injury) while retaining P2Y12 blockade preserves ischaemic safety while slashing GI bleeding.',
    clinicalReasoning: 'ARC-HBR (3 major + 1 minor criteria) + uncomplicated contemporary DES for CCS + event-free at 1 month = textbook MASTER DAPT -> stop aspirin at 1 month, continue clopidogrel monotherapy + PPI.',
    clinicalManagementImplications: 'Always prescribe a proton pump inhibitor (pantoprazole/rabeprazole — avoiding omeprazole/esomeprazole CYP2C19 inhibition with clopidogrel) in every HBR patient on DAPT or antiplatelet therapy.',
    examinationPearl: 'ARC-HBR (>=1 major or >=2 minor criteria) + contemporary DES -> shorten DAPT to 1–3 months then P2Y12 monotherapy (MASTER DAPT 1 mo; TWILIGHT 3 mo ticagrelor) + pantoprazole!',
    commonExaminationTrap: 'Insisting on 12 months of potent DAPT in a 79-year-old anaemic Stage 4 CKD patient with recent GI bleeding, or stopping both antiplatelets completely at 1 month.',
    guidelineIds: [
      { id: 'arc-hbr-2019-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2023-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['trial-master-dapt', 'trial-twilight'],
    relatedModuleLinks: ['trials', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1699',
    batchId: 'phase-7a-batch-34',
    title: 'Selective versus routine pulmonary artery catheterisation: contrasting ESCAPE/PAC-MAN with modern cardiogenic shock management',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Invasive haemodynamic monitoring indications',
    learningObjective: 'Distinguish routine PAC in uncomplicated ADHF/ICU (neutral in ESCAPE and PAC-MAN) from targeted PAC in refractory cardiogenic shock (SCAI C–E) to guide MCS and biventricular unloading.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 100,
    patientDemographics: '62-year-old man',
    medicalHistory: 'Admitted with acute decompensated HFrEF (LVEF 25%) responding promptly to IV furosemide with warm extremities, BP 118/72 mmHg, normal lactate (1.1 mmol/L), and brisk diuresis (2.4 L/day); contrasted with the adjacent CCU patient in SCAI Stage D cardiogenic shock on two vasopressors and deteriorating renal function.',
    clinicalExamination: 'Patient A (uncomplicated ADHF): warm, well-perfused, BP 118/72 mmHg, HR 78 bpm. Patient B (SCAI D shock): cold, mottled, BP 80/50 mmHg on noradrenaline + dobutamine, lactate 4.9 mmol/L, oliguric.',
    clinicalVignette: 'During CCU rounds, the team discusses where pulmonary artery catheterisation (Swan-Ganz PAC) is indicated versus not indicated based on the ESCAPE, PAC-MAN, and contemporary SCAI/AHA cardiogenic shock evidence.',
    investigations: [
      { label: 'Patient A (uncomplicated ADHF)', value: 'Warm-and-wet, responsive to IV loop diuretic, BP 118/72, lactate 1.1 mmol/L', abnormal: false },
      { label: 'Patient B (SCAI Stage D shock)', value: 'Refractory hypotension on 2 vasoactives, lactate 4.9 mmol/L, oliguria, unclear RV vs LV contribution', abnormal: true }
    ],
    options: [
      'Routine PAC insertion in Patient A (uncomplicated ADHF) was proven in ESCAPE to reduce 6-month mortality by 30%',
      'PAC is strictly contraindicated in Patient B (SCAI Stage D cardiogenic shock) because PAC-MAN prohibited Swan-Ganz catheters in all critically ill patients',
      'Both ESCAPE and PAC-MAN proved that PAC is harmful in cardiogenic shock patients being considered for MCS',
      'Avoid routine PAC in uncomplicated diuretic-responsive ADHF (Patient A, where ESCAPE showed no survival benefit and higher catheter adverse events — Class III No Benefit), while strongly favouring early targeted PAC in refractory cardiogenic shock (Patient B, SCAI C–E) to obtain exact haemodynamic phenotyping (LV vs RV vs biventricular failure, CPO, PAPi) and guide MCS selection and weaning',
      'Use central venous pressure (CVP) alone in Patient B because CVP reliably predicts left ventricular PAWP and cardiac power output in cardiogenic shock'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'In ESCAPE (n=433 hospitalised severe ADHF patients WITHOUT refractory shock/inotropes requiring PAC) and PAC-MAN (n=1,041 general UK ICU patients), routine PAC placement did NOT improve days alive out of hospital or survival while adding catheter-related complications — earning a Class III (No Benefit) recommendation against ROUTINE PAC in uncomplicated ADHF. Crucially, however, ESCAPE explicitly EXCLUDED cardiogenic shock patients! In contemporary SCAI Stage C–E cardiogenic shock (Patient B), observational Shock-Team registries (CSWG) demonstrate significantly lower mortality when complete PAC haemodynamic profiling (PAWP, RAP, CO/CI, CPO, PAPi, SVR) is obtained early to differentiate LV-dominant, RV-dominant, biventricular, or mixed vasodilatory shock and guide exact MCS selection/escalation.',
    incorrectOptionExplanations: {
      '0': 'ESCAPE was completely neutral for 6-month mortality and days alive out of hospital in uncomplicated ADHF.',
      '1': 'PAC-MAN studied general mixed ICU patients (predominantly sepsis/respiratory failure), NOT modern cardiogenic shock MCS phenotyping; contemporary AHA/SCAI/ISHLT guidance actively encourages targeted PAC in SCAI C–E cardiogenic shock.',
      '2': 'Neither ESCAPE nor PAC-MAN evaluated MCS-guided cardiogenic shock phenotyping; in fact, complete PAC data in modern shock registries is associated with improved survival.',
      '4': 'CVP correlates poorly with PAWP and cannot calculate cardiac output, SVR, CPO, or PAPi in complex biventricular shock.'
    },
    pathophysiology: 'Physical examination misclassifies true haemodynamic shock phenotypes in ~30–40% of complex SCAI C–E patients; direct continuous measurement of RAP, PAP, PAWP, and cardiac output prevents catastrophic errors such as placing an isolated LV Impella in unrecognised severe RV failure.',
    clinicalReasoning: 'Uncomplicated warm-wet ADHF (ESCAPE) -> NO routine PAC (Class III No Benefit); Refractory SCAI D shock on dual vasoactives (excluded from ESCAPE!) -> YES, early complete PAC profiling to phenotype LV/RV/BiV shock and tailor MCS.',
    clinicalManagementImplications: 'Use PAC haemodynamic targets dynamically (reassessing PAWP, RAP, CPO, PAPi, and SvO2) to titrate vasoactives, verify LV/RV unloading, and time MCS weaning rather than leaving a PAC in passively without acting on data.',
    examinationPearl: 'ESCAPE = NO routine PAC in uncomplicated ADHF (Class III No Benefit); SCAI C–E cardiogenic shock = YES early targeted PAC to phenotype LV vs RV vs BiV shock (CPO, PAPi) and guide MCS!',
    commonExaminationTrap: 'Misapplying ESCAPE to withhold PAC in refractory SCAI D cardiogenic shock (which ESCAPE explicitly excluded!).',
    guidelineIds: [
      { id: 'scai-2022-shock-classification', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-2017-cardiogenic-shock-statement', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class III', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['study-escape-2005', 'study-pac-man-2005'],
    relatedModuleLinks: ['haemodynamics', 'trials', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1700',
    batchId: 'phase-7a-batch-34',
    title: 'Calculating Cardiac Power Output (CPO) and Pulmonary Artery Pulsatility Index (PAPi) to diagnose biventricular shock',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Cardiogenic shock haemodynamic indices',
    learningObjective: 'Calculate CPO = (MAP x CO)/451 and PAPi = (PASP - PADP)/RAP from RHC tracings to identify severe biventricular cardiogenic shock requiring biventricular rather than isolated LV mechanical support.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 110,
    patientDemographics: '66-year-old man',
    medicalHistory: 'Inferior-posterior-RV STEMI with delayed reperfusion complicated by persistent SCAI Stage D shock despite noradrenaline and milrinone.',
    clinicalExamination: 'BP 76/52 mmHg (MAP 60 mmHg), HR 112 bpm, markedly distended neck veins, cool mottled extremities, oliguria.',
    clinicalVignette: 'Pulmonary artery catheterisation provides the following invasive haemodynamics: mean arterial pressure (MAP) 60 mmHg, Fick cardiac output (CO) 3.0 L/min, right atrial pressure (RAP) 20 mmHg, pulmonary artery pressure (PAP) 30/18 mmHg (mPAP 22 mmHg), and pulmonary artery wedge pressure (PAWP) 24 mmHg.',
    investigations: [
      { label: 'Systemic MAP & Cardiac Output', value: 'MAP 60 mmHg, CO 3.0 L/min', abnormal: true },
      { label: 'Pulmonary artery pressures & RAP', value: 'PAP 30/18 mmHg (pulse pressure 12 mmHg), RAP 20 mmHg, PAWP 24 mmHg', abnormal: true }
    ],
    options: [
      'CPO = 1.25 W (normal) and PAPi = 3.0 (normal); isolated mild hypovolaemia needing 3 L crystalloid bolus',
      'CPO = 0.40 W (severe shock <0.6 W) and PAPi = 2.4 (preserved RV function); isolated LV failure ideal for standalone LV Impella without RV concern',
      'CPO = 0.85 W and PAPi = 0.60; isolated RV failure with completely normal left ventricular function and low PAWP',
      'CPO = 0.40 W and PAPi = 1.60; isolated vasodilatory septic shock requiring pure vasopressin monotherapy',
      'CPO = 0.40 W (<0.6 W severe global shock) AND PAPi = 0.60 (<0.9–1.0 severe RV failure) with RAP 20 mmHg and PAWP 24 mmHg (RAP/PAWP = 0.83) — confirming severe biventricular cardiogenic shock requiring biventricular MCS (e.g. VA-ECMO with LV vent or BiPella) rather than isolated LV-only support'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Two cornerstone derived indices govern modern Shock Team MCS selection: (1) Cardiac Power Output (CPO) = (MAP x CO) / 451 = (60 x 3.0) / 451 = 180 / 451 = 0.40 Watts (normal >=1.0 W; CPO <0.6 W is the strongest haemodynamic predictor of in-hospital mortality in the SHOCK registry!). (2) Pulmonary Artery Pulsatility Index (PAPi) = (PASP - PADP) / RAP = (30 - 18) / 20 = 12 / 20 = 0.60 (cutoff <0.9–1.0 in AMI/LVAD shock strongly predicts severe RV failure, reinforced here by RAP/PAWP ratio 20/24 = 0.83 >0.63–0.80). Because PAWP is ALSO markedly elevated (24 mmHg) with CPO 0.40 W, the patient has severe BIVENTRICULAR cardiogenic shock: placing an isolated LV-only Impella would fail due to poor RV preload delivery ("suction alarms"), whereas biventricular support (e.g. VA-ECMO + LV unloading vent, or BiPella) is required.',
    incorrectOptionExplanations: {
      '0': 'Both calculations are wrong; RAP 20 and PAWP 24 prove severe biventricular congestion — giving a 3 L fluid bolus would be fatal.',
      '1': 'PAPi is (30 - 18) / 20 = 0.60 (severely abnormal <0.9), NOT 2.4; missing severe RV failure and placing isolated LV Impella causes recurrent suction alarms and persistent shock.',
      '2': 'CPO is 0.40 W (not 0.85 W) and PAWP is severely elevated at 24 mmHg (proving concomitant severe LV failure alongside RV failure).',
      '3': 'PAPi is 0.60 (not 1.60), and low CO (3.0 L/min) with RAP 20 and PAWP 24 defines severe biventricular cardiogenic shock, not vasodilatory sepsis.'
    },
    pathophysiology: 'CPO integrates flow (CO) and pressure (MAP) into total hydraulic cardiac work (Watts), whereas PAPi normalises RV systolic pulse-pressure generation (PASP - PADP) to RV preload (RAP), directly quantifying RV contractile reserve against pulmonary afterload.',
    clinicalReasoning: 'CPO = (60 x 3.0)/451 = 0.40 W (<0.6 W) + PAPi = (30 - 18)/20 = 0.60 (<0.9) + PAWP 24 + RAP 20 (RAP/PAWP 0.83) = severe biventricular shock -> biventricular MCS (VA-ECMO + LV vent or BiPella).',
    clinicalManagementImplications: 'Always calculate BOTH CPO and PAPi before choosing a temporary MCS platform so severe RV failure is detected before deploying an isolated LV unloading pump.',
    examinationPearl: 'Memorise both Shock formulas: CPO = (MAP x CO) / 451 (severe shock <0.6 W) and PAPi = (PASP - PADP) / RAP (severe RV failure <0.9–1.0; RAP/PAWP >0.63–0.80).',
    commonExaminationTrap: 'Using mPAP instead of PA pulse pressure (PASP - PADP) in the PAPi numerator, or deploying isolated LV Impella when PAPi is 0.60.',
    guidelineIds: [
      { id: 'scai-2022-shock-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ishlt-2023-mcs-guidelines', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['study-shock-1999'],
    relatedModuleLinks: ['haemodynamics', 'calculators', 'qbank']
  })
];
