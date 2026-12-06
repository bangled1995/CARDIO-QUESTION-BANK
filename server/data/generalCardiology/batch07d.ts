/**
 * Phase 7A General Cardiology Question Bank — Batch 7D (GC-0339 to GC-0350)
 * Categories: Adult congenital heart disease (2), Pericardial diseases and myocarditis (1),
 * Aortic and peripheral vascular diseases (2), Cardiovascular disease in pregnancy (1),
 * Cardio-oncology (1), Infective endocarditis (1), Cardiac emergencies and critical care (1),
 * Cardiovascular pharmacology (1), Haemodynamics and cardiac catheterisation (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_07D: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0339',
    batchId: 'phase-7a-batch-07',
    title: 'Late adult complications after arterial switch (Jatene) repair of d-transposition of the great arteries',
    category: 'Adult congenital heart disease',
    subcategory: 'Conotruncal ACHD — d-TGA post arterial switch operation',
    learningObjective: 'Recognise the three signature late adult complications of the arterial switch (Jatene) operation with Lecompte manoeuvre for d-TGA: neoaortic root dilatation with aortic regurgitation, supravalvular/branch pulmonary artery stenosis, and ostial reimplanted coronary artery stenosis.',
    difficulty: 'Advanced',
    questionType: 'Complication recognition',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '29-year-old man born with dextro-transposition of the great arteries (d-TGA) who underwent a neonatal arterial switch (Jatene) operation with Lecompte manoeuvre.',
    medicalHistory: 'Asymptomatic throughout childhood; recently noticed exertional chest tightness and reduced exercise tolerance on hill running.',
    clinicalExamination: 'BP 132/56 mmHg (wide pulse pressure), HR 72 bpm, early diastolic decrescendo murmur along the left sternal border plus a harsh systolic ejection murmur radiating to both axillae.',
    clinicalVignette:
      'A 29-year-old man who underwent a neonatal arterial switch (Jatene) operation with Lecompte manoeuvre for d-TGA presents with new exertional angina and dyspnoea. Physical examination reveals a wide pulse pressure (132/56 mmHg), an early diastolic decrescendo murmur, and bilateral systolic murmurs radiating to the axillae. Which triad of anatomical complications is specifically characteristic of late adult follow-up after the arterial switch operation — and what key investigation must be performed before clearing him for vigorous exercise?',
    investigations: [
      { label: 'Transthoracic Echocardiogram', value: 'Dilated neoaortic root (48 mm) with moderate-to-severe neoaortic regurgitation; accelerated flow in right and left branch pulmonary arteries (peak velocity 3.6 m/s)', abnormal: true },
      { label: 'Resting ECG', value: 'Sinus rhythm, mild nonspecific lateral T-wave flattening', abnormal: true },
    ],
    options: [
      'Systemic right ventricular failure, intra-atrial baffle leak, and sinus node dysfunction (classic atrial switch complications)',
      'Subaortic fibrous membrane, coarctation recoarctation, and bicuspid mitral cleft',
      'Tricuspid atresia, Fontan conduit thrombosis, and protein-losing enteropathy',
      'NEOAORTIC ROOT DILATATION / NEOAORTIC REGURGITATION (native pulmonary root exposed to systemic pressure), SUPRAVALVULAR / BRANCH PULMONARY ARTERY STENOSIS (stretched across the ascending aorta by the Lecompte manoeuvre), and OSTIAL CORONARY ARTERY STENOSIS/KINKING at the reimplantation buttons — mandating dedicated CORONARY CT ANGIOGRAPHY (or invasive coronary angiography) to exclude ostial coronary ischaemia!',
      'Isolated Ebstein-like tricuspid leaflet apical displacement with accessory-pathway WPW syndrome',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Contrasting the old ATRIAL switch (Mustard/Senning) vs the modern ARTERIAL switch (Jatene) for d-TGA is a top ACHD board classic! Whereas Mustard/Senning leaves a systemic RV (causing systemic RV failure, tricuspid regurgitation, baffle leaks/obstruction, and sinus node dysfunction/atrial flutter), the modern ARTERIAL SWITCH (Jatene) restores the LV to the systemic circulation — with THREE signature late anatomical complications: (1) NEOAORTIC ROOT DILATATION & REGURGITATION (the native pulmonary valve and root were not designed for lifelong systemic arterial pressure; surgical replacement considered when neoaortic root >=55 mm, Class IIa); (2) SUPRAVALVULAR / BRANCH PULMONARY ARTERY STENOSIS (the Lecompte manoeuvre drapes the pulmonary bifurcation anteriorly across the ascending aorta, stretching the RPA and LPA -> systolic murmurs radiating to both axillae!); (3) OSTIAL CORONARY ARTERY STENOSIS, KINKING, OR COMPRESSION at the neonatal coronary button transfer sites (can cause silent ischaemia, exertional angina, or sudden death -> Class I/IIa coronary CT angiography or invasive angiography in symptomatic adults or at least once in adulthood)!',
    incorrectOptionExplanations: {
      '0': 'Systemic RV failure, intra-atrial baffle obstruction/leak, and sinus node dysfunction are the classic late complications of the ATRIAL switch (Mustard/Senning), NOT the arterial switch (Jatene).',
      '1': 'Subaortic membrane and recoarctation are complications of left-sided obstructive lesions (Shone complex/CoA), not d-TGA arterial switch.',
      '2': 'Fontan conduit thrombosis and PLE occur after single-ventricle Fontan palliation, not biventricular arterial switch repair.',
      '4': 'Ebstein anomaly with accessory pathways is a congenital right-sided tricuspid malformation unrelated to Jatene repair.',
    },
    pathophysiology:
      'In the Jatene procedure, the native pulmonary valve becomes the systemic neoaortic valve (predisposing to root dilatation/AR), the coronary ostia are surgically excised and reimplanted (risking ostial kinking/fibrosis), and the Lecompte manoeuvre stretches the branch PAs anterior to the aorta.',
    clinicalReasoning:
      'd-TGA adult follow-up dichotomy: Mustard/Senning (atrial switch) = Systemic RV + TR + Baffle stenosis/leak + SND/IART. Jatene (arterial switch) = Neoaortic root dilatation/AR + Branch PA stenosis (Lecompte) + Reimplanted ostial coronary stenosis!',
    clinicalManagementImplications:
      'Evaluate exertional angina in any arterial switch adult urgently with ECG-gated CT coronary angiography (or invasive angiography) plus CMR to quantify branch PA flow split, RV pressure load, and neoaortic root/AR severity.',
    examinationPearl:
      'd-TGA Arterial Switch (Jatene + Lecompte) late adult triad: (1) NEOAORTIC root dilatation/AR; (2) Branch PA stenosis (Lecompte stretch -> bilateral axillary murmurs); (3) OSTIAL CORONARY button stenosis -> evaluate with Coronary CTA!',
    commonExaminationTrap:
      'Confusing arterial switch (Jatene) complications with atrial switch (Mustard/Senning) systemic RV / baffle complications.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C-EO' },
    ],
    relatedModuleLinks: ['ct', 'cmr', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0340',
    batchId: 'phase-7a-batch-07',
    title: 'Late adult Fontan circulation complications — protein-losing enteropathy, plastic bronchitis, and Fontan-associated liver disease',
    category: 'Adult congenital heart disease',
    subcategory: 'Single-ventricle ACHD — failing Fontan and extracardiac lymphatic/hepatic sequelae',
    learningObjective: 'Recognise the signature extracardiac complications of chronically elevated central venous pressure and low cardiac output in adult Fontan palliation: protein-losing enteropathy (elevated stool alpha-1 antitrypsin, hypoalbuminaemia, lymphopenia), plastic bronchitis, and Fontan-associated liver disease (FALD / cirrhosis / HCC risk).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '31-year-old woman with tricuspid atresia palliated with an extracardiac total cavopulmonary connection (Fontan) at age 4 years.',
    medicalHistory: 'Stable Fontan circulation until 6 months ago; now presents with progressive bilateral leg oedema, ascites, chronic watery diarrhoea, and recurrent respiratory infections.',
    clinicalExamination: 'BP 102/66 mmHg, HR 82 bpm, SpO2 94% on room air, anasarca with pitting oedema to the thighs, shifting dullness (ascites), clear lung fields.',
    clinicalVignette:
      'A 31-year-old woman with tricuspid atresia and an extracardiac Fontan conduit presents with worsening ascites, peripheral oedema, and chronic diarrhoea. Laboratory tests show serum albumin 19 g/L (normal 35–50), total protein 41 g/L, severe lymphopenia (0.4 x 10^9/L), hypogammaglobulinaemia, and normal urinalysis (zero proteinuria). Spot faecal alpha-1 antitrypsin level is markedly elevated at 280 mg/dL (normal <54 mg/dL). What is the diagnosis, what haemodynamic mechanism drives it, and what essential first diagnostic step is required?',
    investigations: [
      { label: 'Serum Proteins & CBC', value: 'Albumin 19 g/L, IgG 2.8 g/L, lymphocytes 0.4 x 10^9/L; urine protein:creatinine ratio normal', abnormal: true },
      { label: 'Stool Alpha-1 Antitrypsin', value: '280 mg/dL (markedly elevated; normal <54 mg/dL)', abnormal: true },
    ],
    options: [
      'Nephrotic syndrome secondary to cyanotic glomerulopathy; initiate high-dose oral corticosteroids alone',
      'Coeliac sprue unrelated to her Fontan circulation; prescribe a gluten-free diet without cardiac evaluation',
      'Acute bacterial gastroenteritis; administer empirical intravenous ciprofloxacin and discharge',
      'Acute pulmonary embolism; administer systemic thrombolysis immediately',
      'FONTAN-ASSOCIATED PROTEIN-LOSING ENTEROPATHY (PLE), driven by chronically elevated systemic central venous pressure (Fontan pressure) causing intestinal lymphatic congestion and enteric protein/lymphocyte leakage — mandating comprehensive HAEMODYNAMIC CATHETERISATION (to exclude remediable pathway/conduit stenosis, AV valve regurgitation, arrhythmias, or elevated PVR), diuretics, pulmonary vasodilators/oral enteric budesonide as indicated, plus longitudinal surveillance for Fontan-associated liver disease (FALD)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'In a Fontan circulation, systemic venous blood flows PASSIVELY through the pulmonary vascular bed without a subpulmonary ventricular pump — obligating chronically elevated central venous pressure (CVP ~12–18 mmHg) and chronically low cardiac output! This unique physiology produces three hallmark late systemic complications: (1) PROTEIN-LOSING ENTEROPATHY (PLE, ~5–15% of Fontan adults) — elevated CVP impairs thoracic duct/mesenteric lymphatic drainage, causing enteric leakage of albumin, immunoglobulins, clotting factors, and lymphocytes -> anasarca/ascites, chronic diarrhoea, hypoalbuminaemia, hypogammaglobulinaemia, lymphopenia, normal urine protein, and the diagnostic gold standard: ELEVATED FAECAL ALPHA-1 ANTITRYPSIN (alpha-1-AT is not digested or reabsorbed in the gut)! (2) PLASTIC BRONCHITIS (expectoration of rubbery branching fibrin/mucin bronchial casts from pulmonary lymphatic leak); (3) FONTAN-ASSOCIATED LIVER DISEASE (FALD — universal hepatic venous congestion progressing to bridging fibrosis, cirrhosis, and hepatocellular carcinoma -> requires regular liver imaging/AFP surveillance!). Any patient with new PLE requires urgent CARDIAC CATHETERISATION to find and fix any reversible haemodynamic obstruction (pathway stenosis, pulmonary artery stenosis, collaterals, arrhythmia, AV valve regurgitation), plus spironolactone/diuretics, pulmonary vasodilators (sildenafil/bosentan if elevated PVR), high-protein/MCT diet, oral enteric budesonide, or lymphatic embolisation/heart transplant evaluation.',
    incorrectOptionExplanations: {
      '0': 'Urinalysis has ZERO proteinuria — ruling out nephrotic syndrome immediately; the protein loss is enteric (proven by high stool alpha-1 antitrypsin).',
      '1': 'Severe hypoalbuminaemia + lymphopenia + elevated faecal alpha-1 antitrypsin in a Fontan patient is classic lymphatic PLE, never coincidental coeliac disease.',
      '2': 'Six months of anasarca, severe hypoalbuminaemia, and lymphopenia is chronic Fontan PLE, not acute bacterial gastroenteritis.',
      '3': 'While Fontan patients are prothrombotic (often requiring anticoagulation for arrhythmias/thrombus), acute PE does not cause a 6-month syndrome of stool alpha-1 antitrypsin protein loss.',
    },
    pathophysiology:
      'Passive cavopulmonary flow requires elevated central venous pressure, which raises hepatic sinusoidal pressure (FALD) and impedes thoracic duct lymphatic return, causing intestinal lymphangiectasia and enteric protein/lymphocyte weeping (PLE).',
    clinicalReasoning:
      'Fontan adult + anasarca/diarrhoea + low albumin + low lymphocytes + zero proteinuria + HIGH STOOL ALPHA-1 ANTITRYPSIN = Protein-Losing Enteropathy (PLE) -> urgent haemodynamic catheterisation to rule out fixable Fontan pathway obstruction + FALD surveillance.',
    clinicalManagementImplications:
      'Refer immediately to a specialist ACHD/transplant centre for complete haemodynamic catheterisation, arrhythmia/pathway optimisation, and lifelong hepatology surveillance for FALD and HCC.',
    examinationPearl:
      'Adult Fontan triad of late extracardiac complications: (1) Protein-losing enteropathy (PLE -> hypoalbuminaemia + lymphopenia + HIGH STOOL ALPHA-1 ANTITRYPSIN -> catheterise first to find fixable obstruction!); (2) Plastic bronchitis (branching bronchial casts); (3) Fontan-associated liver disease (FALD -> cirrhosis/HCC surveillance)!',
    commonExaminationTrap:
      'Treating PLE empirically with diuretics alone without performing cardiac catheterisation to exclude a treatable Fontan conduit or pulmonary artery stenosis.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C-EO' },
    ],
    relatedModuleLinks: ['haemodynamics', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0341',
    batchId: 'phase-7a-batch-07',
    title: 'Post-cardiac injury syndrome (post-pericardiotomy / Dressler syndrome) diagnosis and anti-inflammatory therapy',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Post-cardiac injury syndromes — post-pericardiotomy and Dressler syndrome',
    learningObjective: 'Diagnose post-cardiac injury syndrome (pleuritic chest pain, fever, pericardial/pleural effusions, elevated CRP 2–8 weeks after cardiac surgery, MI, or catheter ablation) and treat first-line with aspirin/NSAID plus colchicine (and recognise colchicine prophylaxis per COPPS).',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '64-year-old man presenting 4 weeks after uncomplicated surgical aortic valve replacement and single-vessel CABG.',
    medicalHistory: 'Discharged smoothly on aspirin 75 mg, atorvastatin 80 mg, and bisoprolol 2.5 mg; no diabetes or renal failure.',
    clinicalExamination: 'Temp 38.1°C, BP 124/76 mmHg, HR 88 bpm, sharp pleuritic retrosternal chest pain relieved by sitting forward, audible pericardial friction rub, stony dullness at the left lung base.',
    clinicalVignette:
      'A 64-year-old man presents 4 weeks after surgical aortic valve replacement and CABG with fever (38.1°C), sharp pleuritic chest pain relieved by leaning forward, and mild dyspnoea. Sternotomy wound is clean and well healed; three sets of blood cultures are negative. CRP is 138 mg/L, troponin is normal, chest X-ray shows a new moderate left pleural effusion, and TTE shows a new 1.2 cm circumferential pericardial effusion without tamponade and normal prosthetic valve function. What is the diagnosis and Class I first-line treatment under the 2025 ESC Myocarditis and Pericardial Disease Guidelines?',
    investigations: [
      { label: 'Inflammatory Markers & Cultures', value: 'CRP 138 mg/L; ESR 72 mm/h; hs-cTnI normal; 3 sets of blood cultures negative', abnormal: true },
      { label: 'TTE & Chest X-ray', value: 'New 1.2 cm pericardial effusion (no tamponade), normal AVR, moderate left pleural effusion', abnormal: true },
    ],
    options: [
      'Post-cardiac injury syndrome (post-pericardiotomy syndrome) — initiate high-dose ANTI-INFLAMMATORY THERAPY with ASPIRIN (e.g. 750–1000 mg every 8 hours with PPI gastroprotection — preferred in post-CABG/coronary patients) PLUS weight-adjusted COLCHICINE (0.5 mg twice daily if >=70 kg, or 0.5 mg once daily if <70 kg) for 3 months, tapering aspirin only after symptoms and CRP completely normalise',
      'Presumed prosthetic valve endocarditis — start 6 weeks of intravenous vancomycin, gentamicin, and rifampicin immediately',
      'Start high-dose oral prednisolone 1 mg/kg/day as first-line monotherapy for 4 weeks without colchicine',
      'Initiate therapeutic enoxaparin for acute saphenous vein graft occlusion',
      'Perform immediate surgical pericardiectomy to prevent chronic constriction',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Post-cardiac injury syndrome (PCIS — encompassing post-pericardiotomy syndrome after cardiac surgery, Dressler syndrome after MI, and post-traumatic/post-ablation pericarditis) is an immune-mediated pericardial/pleural inflammatory reaction typically presenting 2–8 weeks (occasionally up to months) after myocardial/pericardial injury. Diagnostic criteria require >=2 of 5 features: (1) Fever without alternative cause; (2) Pericarditic or pleuritic chest pain; (3) Pericardial or pleural friction rub; (4) Evidence of pericardial effusion; (5) Pleural effusion with elevated CRP. Under the 2025 ESC Guidelines: First-line therapy (Class I) is HIGH-DOSE ASPIRIN (preferred over other NSAIDs in patients requiring antiplatelet therapy such as post-CABG/post-MI!) OR ibuprofen + PPI gastroprotection PLUS weight-adjusted COLCHICINE for 3 months (halves recurrence rate!). Moreover, perioperative colchicine (COPPS / COPPS-2 trials) reduces post-pericardiotomy syndrome incidence by ~50%. Corticosteroids (low-to-moderate dose, e.g. prednisone 0.2–0.5 mg/kg/d) are strictly SECOND-LINE (only for NSAID contraindication/failure) because early high-dose steroids promote chronic steroid-dependent recurrence!',
    incorrectOptionExplanations: {
      '1': 'Three negative blood cultures, clean sternotomy, normal prosthetic valve without vegetations, pleuritic rub, and paired pleural + pericardial effusions at 4 weeks point squarely to immune-mediated PCIS, not PVE.',
      '2': 'First-line high-dose corticosteroids (1 mg/kg) are strongly discouraged in pericarditis/PCIS because they impair viral/inflammatory clearance and markedly INCREASE relapse rates!',
      '3': 'Troponin is normal and pain is classic pleuritic/positional; full-dose anticoagulation in active pericardial inflammation risks catastrophic haemorrhagic cardiac tamponade!',
      '4': 'Pericardiectomy is reserved for chronic end-stage calcific constrictive pericarditis failing medical therapy, never acute uncomplicated PCIS.',
    },
    pathophysiology:
      'Surgical or ischaemic pericardial/myocardial injury exposes cryptic self-antigens, triggering an autoimmune/autoinflammatory serositis affecting both the pericardium and pleura 2–8 weeks later.',
    clinicalReasoning:
      '2–8 weeks post-cardiac surgery + fever + pleuritic rub + pericardial/pleural effusion + high CRP + negative cultures = Post-cardiac injury syndrome -> High-dose Aspirin (post-CABG/MI) + Colchicine 3 months + PPI; avoid early high-dose steroids and full anticoagulation.',
    clinicalManagementImplications:
      'Use CRP and symptom resolution to guide gradual aspirin tapering, continue colchicine for a full 3 months, and restrict strenuous exercise until complete clinical and biochemical remission.',
    examinationPearl:
      'Post-cardiac injury syndrome (post-pericardiotomy / Dressler): 2–8 weeks post-surgery/MI + fever + pleuritic pain + pleural & pericardial effusions + high CRP -> First-line = HIGH-DOSE ASPIRIN (preferred post-CABG/MI!) + COLCHICINE (3 months)! Avoid early steroids (increase relapse) and avoid anticoagulation (tamponade risk)!',
    commonExaminationTrap:
      'Giving first-line high-dose steroids (drives recurrences) or prescribing therapeutic anticoagulation in active post-pericardiotomy pericardial effusion.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0342',
    batchId: 'phase-7a-batch-07',
    title: 'Acute Type A intramural haematoma (IMH) and penetrating atherosclerotic ulcer (PAU) emergency management',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Acute aortic syndromes — intramural haematoma and penetrating ulcer',
    learningObjective: 'Manage acute Stanford Type A (ascending) intramural haematoma (IMH) identically to classic Type A aortic dissection with emergency open surgical repair (Class I) alongside immediate IV anti-impulse beta-blockade, distinguishing it from uncomplicated Type B IMH managed medically.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '69-year-old man presenting with sudden-onset tearing retrosternal chest pain radiating to the interscapular back.',
    medicalHistory: 'Poorly controlled hypertension (non-adherent to medication), 35 pack-year smoking history.',
    clinicalExamination: 'BP 194/106 mmHg in both arms, HR 102 bpm regular, alert, no focal neurology, normal peripheral pulses.',
    clinicalVignette:
      'A 69-year-old man presents 90 minutes after sudden tearing chest and back pain (BP 194/106 mmHg, HR 102 bpm). Urgent ECG-gated non-contrast and contrast CT aortography reveals a 9 mm crescentic, high-attenuation (65 HU on non-contrast phase) wall thickening of the ASCENDING AORTA extending from the sinotubular junction to the aortic arch (maximum ascending diameter 48 mm) WITHOUT an identifiable intimal flap or false-lumen contrast entry, accompanied by a trace pericardial effusion. Under the 2024 ESC PAAD and 2022 ACC/AHA Aortic Guidelines, what is the diagnosis and Class I management?',
    investigations: [
      { label: 'Non-Contrast CT Aorta', value: 'Crescentic hyperdense (65 HU) ascending aortic wall thickening (9 mm)', abnormal: true },
      { label: 'Contrast CT Aortogram', value: 'Stanford Type A ascending intramural haematoma (max aortic diameter 48 mm), no intimal flap, trace pericardial effusion', abnormal: true },
    ],
    options: [
      'Manage conservatively with oral antihypertensives and outpatient CT surveillance in 3 months because there is no intimal flap',
      'Diagnose ACUTE STANFORD TYPE A INTRAMURAL HAEMATOMA (IMH): immediately initiate intravenous anti-impulse therapy (IV beta-blocker first — esmolol/labetalol — targeting HR <=60 bpm and SBP 100–120 mmHg, plus IV opioid analgesia) AND transfer emergently for OPEN SURGICAL ASCENDING AORTIC REPAIR (Class I — identical urgency to classic Type A aortic dissection given high risk of progression, rupture, and tamponade!)',
      'Perform immediate thoracic endovascular aortic repair (TEVAR) across the ascending aorta and aortic root',
      'Administer intravenous heparin and dual antiplatelet therapy while awaiting serial troponins',
      'Perform diagnostic pericardiocentesis in the emergency department before initiating beta-blockade',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Acute aortic syndrome (AAS) comprises three interrelated life-threatening entities: classic aortic dissection, INTRAMURAL HAEMATOMA (IMH — haemorrhage within the aortic media from vasa vasorum rupture or micro-intimal tear WITHOUT a visible false lumen flap, classically seen as a CRESCENTIC HYPERDENSE RING on NON-CONTRAST CT!), and PENETRATING ATHEROSCLEROTIC ULCER (PAU). Crucially, Stanford classification governs surgical urgency across ALL three: ACUTE TYPE A IMH (involving the ascending aorta) carries a 30–40% risk of early progression to classic Type A dissection, free rupture, or fatal haemopericardium/tamponade! Therefore, BOTH the 2024 ESC PAAD and 2022 ACC/AHA Aortic Guidelines designate EMERGENCY OPEN SURGICAL REPAIR as CLASS I for acute Type A IMH (especially with wall thickness >=10 mm, ascending diameter >=45–50 mm, pericardial effusion, or ulcer-like projection), paired with immediate IV anti-impulse therapy (IV beta-blocker FIRST to blunt dP/dt -> HR <=60 bpm, then IV nicardipine/clevidipine if needed -> SBP 100–120 mmHg). Conversely, uncomplicated Type B (descending) IMH is managed with initial aggressive anti-impulse medical therapy + close serial imaging (escalating to TEVAR if high-risk features/progression occur).',
    incorrectOptionExplanations: {
      '0': 'Absence of an intimal flap does NOT make ascending (Type A) IMH benign — medical-only management carries ~35–40% early mortality from sudden rupture or tamponade!',
      '2': 'Open surgical repair (not TEVAR) is the Class I standard for Type A ascending IMH; TEVAR is reserved for complicated/high-risk Type B descending IMH/PAU.',
      '3': 'Anticoagulation and antiplatelets in acute Type A IMH catastrophically worsen intramural haemorrhage and pericardial rupture!',
      '4': 'Pericardiocentesis in Type A aortic syndrome is contraindicated unless in extremis/peri-arrest (raising BP abruptly precipitates fatal free aortic rupture into the pericardium!).',
    },
    pathophysiology:
      'Rupture of medial vasa vasorum or microscopic intimal disruption creates an expanding haematoma inside the ascending aortic media that weakens the adventitia and rapidly progresses to overt dissection or pericardial rupture.',
    clinicalReasoning:
      'Non-contrast CT crescentic hyperdense ascending aortic wall + no flap = Type A IMH -> treat with EXACT SAME emergency urgency as Type A dissection: IV beta-blocker first (HR <=60, SBP 100–120) + Emergency Open Surgery (Class I)!',
    clinicalManagementImplications:
      'Always acquire a NON-CONTRAST CT phase before contrast injection in suspected acute aortic syndrome — contrast alone can easily miss subtle crescentic IMH!',
    examinationPearl:
      'Acute Type A Intramural Haematoma (crescentic hyperdensity on NON-CONTRAST CT, no flap) = EMERGENCY OPEN SURGERY (Class I) + IV beta-blocker FIRST (HR <=60, SBP 100–120)! Never anticoagulate and never delay surgery because there is no intimal flap!',
    commonExaminationTrap:
      'Treating Type A IMH medically because no intimal flap is visible, or omitting the non-contrast CT phase during acute aortic imaging.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2022-aortic', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0343',
    batchId: 'phase-7a-batch-07',
    title: 'Chronic limb-threatening ischaemia (CLTI) — WIfI staging and BEST-CLI single-segment great saphenous vein bypass',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Lower-extremity PAD — chronic limb-threatening ischaemia revascularisation',
    learningObjective: 'Identify chronic limb-threatening ischaemia (rest pain/non-healing ulcer/gangrene >=2 weeks, ABI <0.4 / toe pressure <30 mmHg), stage limb risk with WIfI, initiate GDMT, and apply BEST-CLI evidence favouring single-segment great saphenous vein (SSGSV) surgical bypass in suitable surgical candidates with an adequate vein conduit.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '68-year-old man with diabetes and a non-healing ischaemic great-toe ulcer plus nocturnal foot rest pain relieved by dangling his leg off the bed.',
    medicalHistory: 'Type 2 diabetes mellitus, hypertension, former smoker, stable CAD (LVEF 55%, good functional status — low perioperative surgical risk).',
    clinicalExamination: 'BP 134/78 mmHg, absent right popliteal/pedal pulses, dependent rubor, 2 cm dry necrotic ulcer on the right great toe without spreading cellulitis.',
    clinicalVignette:
      'A 68-year-old low-surgical-risk man presents with 4 weeks of nocturnal right foot rest pain and a 2 cm ischaemic great-toe ulcer (WIfI Stage 3 — high amputation risk). Right ABI is 0.34, absolute toe pressure is 22 mmHg (<30 mmHg), and CT angiography shows long-segment (22 cm) femoropopliteal occlusion with tibial outflow. Venous duplex confirms an excellent-quality, single-segment great saphenous vein (SSGSV, >=3.5 mm diameter) in the ipsilateral leg. Based on the 2024 ACC/AHA PAD Guidelines, 2024 ESC PAAD Guidelines, and the BEST-CLI trial, what revascularisation strategy is preferred?',
    investigations: [
      { label: 'Haemodynamic Perfusion', value: 'Right ABI 0.34; ankle pressure 48 mmHg; toe pressure 22 mmHg (<30 mmHg — severe CLTI)', abnormal: true },
      { label: 'Vascular & Vein Mapping', value: '22 cm femoropopliteal occlusion; adequate ipsilateral single-segment great saphenous vein (SSGSV >=3.5 mm)', abnormal: true },
    ],
    options: [
      'Manage with supervised walking exercise therapy alone for 6 months before considering revascularisation',
      'Perform primary below-knee amputation immediately because toe pressure is <30 mmHg',
      'Perform urgent revascularisation alongside intensive GDMT (high-intensity statin, antiplatelet ± low-dose rivaroxaban 2.5 mg BD post-revasc, wound care), and — because he is a good surgical candidate WITH an adequate SINGLE-SEGMENT GREAT SAPHENOUS VEIN (SSGSV) conduit — favour SURGICAL BYPASS WITH SSGSV over endovascular therapy first (BEST-CLI Cohort 1: 32% lower composite of major adverse limb events or all-cause death, HR 0.68!)',
      'Perform prosthetic PTFE surgical bypass as first choice regardless of saphenous vein availability',
      'Initiate cilostazol 100 mg twice daily and defer revascularisation until the ulcer heals spontaneously',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Chronic limb-threatening ischaemia (CLTI — formerly "critical limb ischaemia") is defined by ischaemic rest pain, non-healing ulceration, or gangrene persisting >=2 weeks combined with objective severe hypoperfusion (typically ABI <0.40, ankle pressure <50–70 mmHg, toe pressure <30–50 mmHg, or TcPO2 <30 mmHg). Unlike intermittent claudication (where supervised exercise is first-line), CLTI requires URGENT LIMB-SALVAGE REVASCULARISATION (Class I) alongside WIfI staging (Wound, Ischaemia, foot Infection) and aggressive GDMT (statin, antithrombotic therapy — e.g. aspirin + rivaroxaban 2.5 mg BD per VOYAGER PAD after revascularisation — smoking cessation, glycaemic/wound care). The landmark BEST-CLI randomised trial (NEJM 2022) compared open surgical bypass vs endovascular therapy across two cohorts: in Cohort 1 (surgical candidates WITH an adequate SINGLE-SEGMENT GREAT SAPHENOUS VEIN [SSGSV], n=1,434), SSGSV surgical bypass was SIGNIFICANTLY SUPERIOR to endovascular therapy (primary outcome of MALE or death 42.6% vs 57.4%, HR 0.68, p<0.001 — driven by fewer major reinterventions and fewer above-ankle amputations!). Conversely, in Cohort 2 (NO adequate SSGSV conduit — prosthetic/alternative conduit), endovascular therapy and surgery had similar outcomes (favouring endovascular-first in high-risk/no-vein patients).',
    incorrectOptionExplanations: {
      '0': 'Supervised exercise therapy is first-line for INTERMITTENT CLAUDICATION, NOT CLTI with tissue loss/ulceration (delaying revascularisation in CLTI leads to limb loss and amputation!).',
      '1': 'The patient has a reconstructible arterial anatomy and viable forefoot — limb-salvage revascularisation is mandatory before considering major amputation.',
      '3': 'Prosthetic/alternative conduits (BEST-CLI Cohort 2) showed NO superiority over endovascular therapy and far inferior patency compared with autogenous SSGSV.',
      '4': 'Cilostazol improves walking distance in intermittent claudication (and is contraindicated in any heart failure) — it does NOT heal CLTI ischaemic gangrene/ulcers.',
    },
    pathophysiology:
      'Severe multilevel arterial occlusion drops distal perfusion pressure below the critical threshold required for basal skin/tissue viability (<30 mmHg toe pressure), causing ischaemic rest pain and non-healing necrosis unless direct inline arterial flow is restored.',
    clinicalReasoning:
      'CLTI (rest pain/ulcer/gangrene + toe pressure <30 mmHg) = Urgent revascularisation + WIfI staging + GDMT. BEST-CLI rule: Good surgical candidate + adequate SSGSV -> SSGSV Surgical Bypass superior (HR 0.68)! No adequate SSGSV or high surgical risk -> Endovascular-first!',
    clinicalManagementImplications:
      'Always perform pre-revascularisation venous duplex mapping of the great saphenous vein in CLTI patients, involve a multidisciplinary limb-salvage team, and add rivaroxaban 2.5 mg twice daily + aspirin (VOYAGER PAD) post-revascularisation if bleeding risk permits.',
    examinationPearl:
      'CLTI (WIfI staging, toe pressure <30 mmHg) = URGENT revascularisation (NEVER exercise-only!). BEST-CLI trial: Adequate single-segment great saphenous vein (SSGSV) + good surgical candidate -> SSGSV SURGICAL BYPASS beats endovascular (HR 0.68)! No adequate vein -> similar outcomes (endovascular-first)!',
    commonExaminationTrap:
      'Treating CLTI like claudication with exercise/cilostazol, or assuming endovascular-first is always superior even when an excellent single-segment great saphenous vein is available.',
    guidelineIds: [
      { id: 'acc-aha-2024-pad', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2024-paad', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-compass'],
    relatedModuleLinks: ['guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0344',
    batchId: 'phase-7a-batch-07',
    title: 'Pregnancy-associated spontaneous coronary artery dissection (P-SCAD) — recognition, conservative preference, and future pregnancy counselling',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Pregnancy-associated ACS — spontaneous coronary artery dissection (P-SCAD)',
    learningObjective: 'Recognise pregnancy-associated SCAD (P-SCAD) as the leading cause of pregnancy-associated MI (especially early postpartum, with high rates of left main/multivessel involvement), favour conservative medical management when clinically stable with TIMI 3 flow (vs urgent revascularisation if left main/shock/ongoing ischaemia), and counsel strongly against subsequent pregnancy.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '34-year-old previously healthy woman presenting 10 days postpartum with severe acute central chest pain and anterior ST-segment elevation.',
    medicalHistory: 'Uncomplicated vaginal delivery of her second child 10 days ago; zero traditional atherosclerotic risk factors (non-smoker, normotensive, normal lipids, normal BMI).',
    clinicalExamination: 'BP 112/68 mmHg, HR 86 bpm, chest pain now subsided (1/10) after IV morphine/GTN, lungs clear, no cardiogenic shock.',
    clinicalVignette:
      'A 34-year-old woman with zero traditional CAD risk factors presents 10 days postpartum with anterior STEMI. By the time she reaches the catheterisation laboratory, her chest pain has largely resolved and she is haemodynamically stable (BP 112/68 mmHg, HR 86 bpm). Coronary angiography demonstrates a long, smooth tubular tapering narrowing (Type 2 spontaneous coronary artery dissection) of the mid-to-distal LAD with brisk TIMI 3 distal flow and completely normal left main, LCx, and RCA. Under the 2025 ESC Pregnancy and 2023 ESC ACS Guidelines, what is the optimal management and long-term reproductive counselling?',
    investigations: [
      { label: 'ECG', value: 'Anterior ST-segment elevation in V2–V4 now resolving with chest pain subsidence', abnormal: true },
      { label: 'Coronary Angiography', value: 'Smooth long tubular narrowing of mid-distal LAD (Type 2 SCAD) with TIMI 3 flow; normal left main and other vessels', abnormal: true },
    ],
    options: [
      'Administer intravenous tenecteplase thrombolysis to dissolve the intramural haematoma',
      'Perform aggressive high-pressure balloon angioplasty and deploy three overlapping drug-eluting stents across the entire mid-distal LAD',
      'Reassure her that pregnancy-associated SCAD has <2% recurrence risk and advise that another pregnancy is completely safe after 6 months',
      'Choose CONSERVATIVE MEDICAL MANAGEMENT (avoiding PCI — because haemodynamically stable non-left-main SCAD with TIMI 3 flow heals spontaneously in >80–90% of cases, whereas PCI carries high rates of iatrogenic haematoma propagation and technical failure!), monitor inpatient for 3–5 days, start beta-blocker + low-dose aspirin (with strict avoidance of teratogenic/lactation-unsafe drugs as appropriate), screen for fibromuscular dysplasia (head-to-pelvis CTA/MRA), and COUNSEL STRONGLY AGAINST SUBSEQUENT PREGNANCY (high P-SCAD recurrence risk!)',
      'Perform immediate emergency CABG using a LIMA graft to the mid-distal LAD',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Spontaneous coronary artery dissection (SCAD) is the SINGLE MOST COMMON CAUSE of pregnancy-associated myocardial infarction (accounting for >40% of pregnancy-related MI!), peaking most frequently in the THIRD TRIMESTER and EARLY POSTPARTUM period (first 1–4 weeks — hormonal progesterone/oestrogen weakening of arterial media plus haemodynamic shear stress). Compared with non-pregnancy SCAD, P-SCAD tends to be more severe (higher rates of STEMI, left main/proximal LAD, and multivessel dissection). Management rules under 2025 ESC Pregnancy & 2023 ESC ACS Guidelines: (1) If HAEMODYNAMICALLY STABLE, non-left-main vessel, pain resolving, and TIMI 3 flow -> CONSERVATIVE MEDICAL MANAGEMENT IS PREFERRED! Why? PCI in fragile dissected arteries has a ~30–50% technical complication rate (wire into false lumen, longitudinal intramural haematoma propagation, stent malapposition once haematoma resorbs), whereas >80–90% of SCAD lesions heal spontaneously on follow-up! (Reserve urgent PCI/CABG strictly for LEFT MAIN dissection, ongoing refractory ischaemia/TIMI 0–1 flow, ventricular arrhythmia, or cardiogenic shock.) (2) NEVER give systemic thrombolysis (propagates intramural haematoma and causes fatal rupture/tamponade!). (3) Treat with beta-blocker (reduces recurrence in observational data) + aspirin, keep inpatient ~3–5 days (early extension risk), screen brain-to-pelvis for fibromuscular dysplasia (FMD), and COUNSEL AGAINST FUTURE PREGNANCY (mWHO high risk — recurrent P-SCAD risk ~15–30%!).',
    incorrectOptionExplanations: {
      '0': 'Systemic thrombolysis is CONTRAINDICATED in SCAD — it worsens intramural medial haemorrhage, extends the dissection, and risks coronary rupture/tamponade!',
      '1': 'Stenting a stable mid-distal SCAD lesion with TIMI 3 flow causes high rates of iatrogenic dissection propagation ("toothpaste effect" pushing haematoma proximally into the left main!) and late stent malapposition.',
      '2': 'Recurrence of P-SCAD in subsequent pregnancies is high (~15–30%) and potentially fatal; guidelines explicitly advise AGAINST subsequent pregnancy (and avoid oestrogen-containing contraception!).',
      '4': 'Emergency CABG is reserved for unstable left main/multivessel SCAD with refractory ischaemia or failed PCI (and late graft occlusion rates are high once the native vessel heals spontaneously!).',
    },
    pathophysiology:
      'Pregnancy-induced hormonal remodelling (oestrogen/progesterone-mediated mucopolysaccharide accumulation and elastic fibre fragmentation) plus parturition haemodynamic surges cause spontaneous medial haemorrhage/dissection compressing the true coronary lumen.',
    clinicalReasoning:
      'P-SCAD triage: Stable + non-LM + TIMI 3 flow -> CONSERVATIVE medical therapy (beta-blocker, inpatient observation, FMD screen, counsel AGAINST future pregnancy); Unstable / LM / shock / TIMI 0–1 ongoing ischaemia -> Revascularisation (PCI/CABG). NEVER give thrombolysis!',
    clinicalManagementImplications:
      'Arrange multidisciplinary Cardio-Obstetrics follow-up, provide safe non-oestrogen contraception (progestin IUD/subdermal implant), avoid ergometrine/bromocriptine (coronary vasospasm!), and screen for extracoronary FMD.',
    examinationPearl:
      'Pregnancy-associated SCAD (P-SCAD) = #1 cause of pregnancy MI (peaks early postpartum)! Stable non-LM with TIMI 3 flow -> CONSERVATIVE therapy (heals spontaneously >80–90%; PCI propagates haematoma!). NEVER give thrombolysis! Screen for FMD and counsel AGAINST subsequent pregnancy!',
    commonExaminationTrap:
      'Routine stenting of a stable mid-distal SCAD with TIMI 3 flow, or reassuring the patient that a future pregnancy is low risk.',
    guidelineIds: [
      { id: 'esc-2025-pregnancy', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2023-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-2020-pregnancy-statement', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['angiography', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0345',
    batchId: 'phase-7a-batch-07',
    title: 'VEGF tyrosine kinase inhibitor-induced hypertension — first-line antihypertensives and CYP3A4 avoidance of diltiazem/verapamil',
    category: 'Cardio-oncology',
    subcategory: 'Cancer therapy-related cardiovascular toxicity — VEGF inhibitor hypertension',
    learningObjective: 'Treat VEGF signalling pathway inhibitor (sunitinib, sorafenib, lenvatinib, bevacizumab)-induced hypertension promptly with ACEi/ARB and/or dihydropyridine CCB (amlodipine), while strictly AVOIDING non-dihydropyridine CCBs (diltiazem/verapamil) due to dangerous CYP3A4 drug-drug interactions.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '63-year-old man with metastatic renal cell carcinoma who started oral sunitinib (a VEGF receptor tyrosine kinase inhibitor) 12 days ago.',
    medicalHistory: 'Baseline BP 126/76 mmHg prior to cancer therapy; normal baseline LVEF 62% and eGFR 74 mL/min/1.73 m^2.',
    clinicalExamination: 'Home and clinic BP 164/98 mmHg, HR 78 bpm, asymptomatic (no headache, chest pain, or visual change), trace urine protein (+1).',
    clinicalVignette:
      'A 63-year-old man with metastatic renal cell carcinoma develops rapid new-onset hypertension (BP 164/98 mmHg, up from 126/76 mmHg) and trace proteinuria 12 days after starting sunitinib (a VEGF tyrosine kinase inhibitor). He is completely asymptomatic with preserved LVEF. Under the 2022 ESC Cardio-Oncology Guidelines, which antihypertensive strategy is recommended — and which drug class MUST BE STRICTLY AVOIDED?',
    investigations: [
      { label: 'Blood Pressure', value: '164/98 mmHg (baseline 126/76 mmHg 12 days earlier; rapid VEGF-TKI pressor rise)', abnormal: true },
      { label: 'Urinalysis & Renal', value: 'Urine dipstick 1+ protein; creatinine stable at 94 micromol/L', abnormal: true },
    ],
    options: [
      'Permanently discontinue sunitinib immediately because hypertension proves treatment failure',
      'Start diltiazem 240 mg daily as first-line monotherapy to lower BP and heart rate simultaneously',
      'Start verapamil 240 mg daily because non-dihydropyridine CCBs are preferred with oral VEGF tyrosine kinase inhibitors',
      'Withhold antihypertensive treatment unless BP exceeds 180/110 mmHg because VEGF-induced hypertension is purely benign',
      'Continue sunitinib (interrupting ONLY if severe refractory BP >=180/110 mmHg or hypertensive emergency), initiate FIRST-LINE ACE inhibitor / ARB (especially given proteinuria) and/or DIHYDROPYRIDINE CCB (amlodipine) targeting BP <140/90 mmHg (ideally <130/80 mmHg), and STRICTLY AVOID NON-DIHYDROPYRIDINE CCBs (diltiazem and verapamil — potent CYP3A4 inhibitors that dangerously elevate sunitinib toxicity and QTc prolongation!)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Vascular endothelial growth factor (VEGF) signalling pathway inhibitors (monoclonal antibody bevacizumab and oral TKIs sunitinib, sorafenib, pazopanib, axitinib, lenvatinib, cabozantinib) cause rapid, dose-dependent HYPERTENSION in 30–80% of patients (often within days to weeks!) via reduced nitric oxide/prostacyclin, increased endothelin-1, and microvascular rarefaction — and paradoxically, hypertension is often a pharmacodynamic biomarker of ON-TARGET anti-tumour efficacy! Under the 2022 ESC Cardio-Oncology Guidelines: (1) DO NOT routinely stop effective cancer therapy for Stage 1–2 hypertension — treat BP proactively (initiate therapy at >=140/90 mmHg, targeting <140/90 or <130/80 mmHg) and temporarily hold VEGF-TKI ONLY if BP >=180/110 mmHg or hypertensive emergency/PRES occurs; (2) FIRST-LINE DRUGS (Class I) are ACEi / ARB (dual benefit against VEGF-induced glomerular proteinuria!) and DIHYDROPYRIDINE CCBs (amlodipine — potent vasodilator counteracting microvascular constriction), combined early if BP >=160/100 mmHg; (3) CLASS III CONTRAINDICATION / STRICT AVOIDANCE: NON-DIHYDROPYRIDINE CCBs (DILTIAZEM and VERAPAMIL) are strong CYP3A4 inhibitors that dramatically increase serum concentrations of CYP3A4-metabolised VEGF-TKIs (sunitinib, sorafenib, axitinib, pazopanib), precipitating severe haematological, hepatic, cardiac, and QTc toxicity!',
    incorrectOptionExplanations: {
      '0': 'VEGF-TKI hypertension is actually a biomarker of target engagement — permanently stopping life-prolonging oncology therapy for treatable BP 164/98 mmHg is harmful (hold temporarily only if >=180/110 mmHg).',
      '1': 'Diltiazem is a potent CYP3A4 inhibitor that dangerously raises sunitinib plasma levels and toxicity (Class III contraindicated with CYP3A4-metabolised VEGF-TKIs!).',
      '2': 'Verapamil is likewise a strong CYP3A4 inhibitor (and negative inotrope) — strictly contraindicated with sunitinib and similar VEGF-TKIs!',
      '3': 'Uncontrolled BP 164/98 mmHg on VEGF inhibitors risks malignant hypertension, posterior reversible encephalopathy syndrome (PRES), heart failure, and aortic dissection; treatment threshold is >=140/90 mmHg (Class I).',
    },
    pathophysiology:
      'VEGF blockade suppresses endothelial nitric oxide synthase (eNOS), upregulates endothelin-1, induces capillary rarefaction, and damages glomerular podocytes (causing proteinuria and rapid salt-sensitive hypertension).',
    clinicalReasoning:
      'VEGF-TKI (sunitinib/lenvatinib/axitinib) HTN >=140/90 -> Treat promptly with ACEi/ARB + Amlodipine (keep oncology drug running unless >=180/110!). NEVER give diltiazem or verapamil (CYP3A4 inhibition -> massive TKI toxicity!).',
    clinicalManagementImplications:
      'Instruct patients starting VEGF inhibitors to perform daily home BP monitoring during Cycle 1 and monitor urine protein:creatinine ratio, LVEF, and QTc.',
    examinationPearl:
      'VEGF-TKI hypertension (sunitinib/sorafenib/lenvatinib — 2022 ESC Cardio-Oncology): First-line = ACEi/ARB (helps proteinuria!) + AMLODIPINE. Hold TKI ONLY if >=180/110 mmHg! STRICTLY AVOID DILTIAZEM & VERAPAMIL (strong CYP3A4 inhibitors -> toxic TKI levels)!',
    commonExaminationTrap:
      'Prescribing diltiazem or verapamil alongside a CYP3A4-metabolised VEGF-TKI, or unnecessarily stopping sunitinib permanently at BP 164/98 mmHg.',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2024-htn', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0346',
    batchId: 'phase-7a-batch-07',
    title: 'Blood culture-negative infective endocarditis (BCNIE) — Coxiella burnetii / Bartonella serology and valve 16S rRNA PCR',
    category: 'Infective endocarditis',
    subcategory: 'Microbiological diagnostics — blood culture-negative infective endocarditis',
    learningObjective: 'Systematically investigate blood culture-negative infective endocarditis (BCNIE) by distinguishing prior antibiotic exposure from fastidious/intracellular pathogens (Coxiella burnetii, Bartonella henselae/quintana, Brucella, Tropheryma whipplei) using targeted serology, blood PCR, and excised valve 16S rRNA PCR (2023 Duke-ISCVID / ESC IE Guidelines).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '58-year-old sheep farmer with a bioprosthetic aortic valve presenting with 3 months of low-grade fever, night sweats, hepatosplenomegaly, and an 11 mm aortic valve vegetation.',
    medicalHistory: 'Bioprosthetic AVR 4 years ago; lives on a rural livestock farm (sheep/goats); received NO prior antibiotics before admission.',
    clinicalExamination: 'Temp 37.9°C, BP 122/68 mmHg, HR 86 bpm, mild splenomegaly, new early diastolic murmur, normal dentition.',
    clinicalVignette:
      'A 58-year-old sheep farmer with a bioprosthetic aortic valve presents with 3 months of subacute fever, night sweats, and weight loss without prior antibiotic exposure. TOE confirms an 11 mm mobile bioprosthetic aortic vegetation with moderate paravalvular regurgitation, yet three sets of properly collected aerobic and anaerobic blood cultures remain completely negative at 7 days. Under the 2023 ESC Infective Endocarditis Guidelines and 2023 Duke-ISCVID criteria, what is the most likely zoonotic pathogen and the definitive diagnostic test?',
    investigations: [
      { label: 'TOE', value: '11 mm mobile vegetation on bioprosthetic aortic valve with moderate regurgitation', abnormal: true },
      { label: 'Blood Cultures (3 sets, 7 days)', value: 'No growth (zero prior antibiotic exposure)', abnormal: true },
      { label: 'Labs', value: 'Mild anaemia, elevated transaminases, CRP 84 mg/L, rheumatoid factor positive', abnormal: true },
    ],
    options: [
      'COXIELLA BURNETII (Q fever endocarditis — classic livestock/sheep exposure on a prosthetic/damaged valve); perform targeted SEROLOGY (anti-Phase I IgG titre >1:800 — a MAJOR Duke-ISCVID microbiological criterion!) plus specific blood/valve PCR (and screen systematically for Bartonella, Brucella, Legionella, Mycoplasma, and Tropheryma whipplei, plus 16S rRNA PCR if valve tissue is excised!)',
      'Streptococcus gallolyticus (S. bovis); repeat routine blood cultures for 21 days because it cannot grow in standard culture bottles',
      'Staphylococcus aureus; exclude infective endocarditis completely because negative blood cultures rule out true IE',
      'Non-bacterial thrombotic (Libman-Sacks) endocarditis; start immediate high-dose cyclophosphamide without infectious testing',
      'Candida albicans; initiate oral fluconazole monotherapy without serology or surgical evaluation',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Blood culture-negative infective endocarditis (BCNIE) accounts for up to 10–30% of all IE cases! The #1 cause overall is PRIOR ANTIBIOTIC ADMINISTRATION before blood cultures; when NO prior antibiotics were given, the primary culprits are OBLIGATE INTRACELLULAR / FASTIDIOUS BACTERIA that cannot grow in standard automated blood culture bottles! The top two zoonotic/fastidious agents worldwide are: (1) COXIELLA BURNETII (Q fever — exposure to parturient sheep, goats, cattle, or unpasteurised milk; predilection for prosthetic or structurally abnormal valves; chronic subacute fever, hepatosplenomegaly, elevated LFTs, positive rheumatoid factor -> diagnosed by anti-Phase I IgG titre >1:800 [MAJOR criterion in 2023 Duke-ISCVID!] and blood/valve PCR -> treated with DOXYCYCLINE + HYDROXYCHLOROQUINE for >=18–24 months!); (2) BARTONELLA species (B. quintana in homelessness/body lice; B. henselae in cat exposure -> serology IgG >=1:800 and PCR); plus Brucella, Tropheryma whipplei, Legionella, Mycoplasma, and fungi. The 2023 Duke-ISCVID criteria explicitly added serology/PCR for C. burnetii and Bartonella AND excised valve 16S/18S rRNA sequencing PCR as major microbiological/pathological tools!',
    incorrectOptionExplanations: {
      '1': 'Streptococcus gallolyticus (associated with colonic neoplasia!) grows readily in standard blood culture bottles within 24–48 hours — it does NOT cause true BCNIE without prior antibiotics.',
      '2': 'Staphylococcus aureus grows rapidly in standard cultures, and negative blood cultures NEVER rule out IE (BCNIE represents 10–30% of true IE!).',
      '3': 'Assuming non-bacterial thrombotic endocarditis without excluding Q fever/Bartonella in a febrile sheep farmer with a prosthetic valve would be fatal if immunosuppressed.',
      '4': 'Candida endocarditis is rare without IV drug use/central lines/immunosuppression, typically grows on blood culture or fungal markers, and requires surgical excision + amphotericin/echinocandin, never oral fluconazole monotherapy.',
    },
    pathophysiology:
      'Coxiella burnetii is an obligate intracellular bacterium surviving inside macrophage phagolysosomes that cannot replicate in cell-free standard blood culture broth; chronic infection triggers high anti-Phase I IgG titres and immune-complex vasculitis.',
    clinicalReasoning:
      'BCNIE diagnostic algorithm (2023 ESC / Duke-ISCVID): Check prior antibiotics -> If none, test serology + PCR for Coxiella burnetii (sheep/goats, Phase I IgG >1:800 = MAJOR criterion -> doxycycline + hydroxychloroquine >=18–24 m) and Bartonella (cats/homelessness) -> if surgery, send valve for 16S rRNA PCR!',
    clinicalManagementImplications:
      'Confirm Coxiella burnetii via Phase I/II serology and PCR, treat with prolonged doxycycline plus hydroxychloroquine (alkalinises phagolysosomes to make doxycycline bactericidal), and evaluate for prosthetic valve surgery.',
    examinationPearl:
      'BCNIE without prior antibiotics -> Think COXIELLA BURNETII (sheep/goats -> anti-Phase I IgG >1:800 = MAJOR Duke-ISCVID criterion -> treat with DOXYCYCLINE + HYDROXYCHLOROQUINE >=18–24 months!) and BARTONELLA (cats/homelessness)! Always send excised BCNIE valves for 16S rRNA PCR!',
    commonExaminationTrap:
      'Assuming negative blood cultures exclude infective endocarditis, or failing to test Coxiella burnetii Phase I IgG serology in a livestock farmer with prosthetic valve vegetations.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'duke-iscvid-2023-ie-criteria', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0347',
    batchId: 'phase-7a-batch-07',
    title: 'Electrical storm management — non-selective beta-blocker (propranolol), IV amiodarone, deep sedation, stellate ganglion block, and catheter ablation',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Malignant arrhythmias — ventricular tachycardia electrical storm',
    learningObjective: 'Manage refractory ventricular tachycardia electrical storm (>=3 sustained VT/VF episodes or ICD therapies in 24 hours) using a non-selective beta-blocker (propranolol superior to metoprolol), IV amiodarone, electrolyte correction, ICD reprogramming, deep sedation/intubation, stellate ganglion block, and urgent catheter ablation (2022 ESC VA/SCD Guidelines).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '66-year-old man with ischaemic cardiomyopathy (LVEF 28%) and a dual-chamber ICD presenting after 7 appropriate ICD shocks for recurrent monomorphic VT within 4 hours.',
    medicalHistory: 'Prior anterior STEMI 6 years ago; chronic bisoprolol 5 mg, sacubitril/valsartan, dapagliflozin, eplerenone; no active angina or acute STEMI on ECG.',
    clinicalExamination: 'Agitated and terrified, BP 108/68 mmHg between episodes, HR 98 bpm, SpO2 97%, K+ 3.6 mmol/L, Mg2+ 0.72 mmol/L, normal baseline QTc 440 ms.',
    clinicalVignette:
      'A 66-year-old man with ischaemic cardiomyopathy (LVEF 28%) and an ICD is admitted to the CCU in VT electrical storm (7 appropriate ICD shocks in 4 hours for recurrent monomorphic VT at 195 bpm). Serum K+ is 3.6 mmol/L and Mg2+ is 0.72 mmol/L; acute coronary occlusion is excluded. He has received an IV amiodarone bolus + infusion and IV potassium/magnesium repletion (targeting K+ >4.0–4.5 mmol/L, Mg2+ >1.0 mmol/L), yet remains intensely anxious and continues having recurrent VT episodes every 15 minutes despite IV metoprolol. Under the 2022 ESC Ventricular Arrhythmias and SCD Guidelines, what is the next optimal escalation bundle?',
    investigations: [
      { label: 'ICD Interrogation', value: '7 appropriate shocks + 12 ATP bursts in 4 h for monomorphic VT at 195 bpm', abnormal: true },
      { label: 'Electrolytes & QTc', value: 'K+ 3.6 mmol/L, Mg2+ 0.72 mmol/L; baseline QTc 440 ms', abnormal: true },
    ],
    options: [
      'Disable ICD therapies permanently and observe without sedation or antiarrhythmic escalation',
      'Switch from selective beta-1 blockade (metoprolol) to a NON-SELECTIVE BETA-BLOCKER (oral/NG PROPRANOLOL — superior to metoprolol in RCT for electrical storm via central/beta-2 anti-adrenergic suppression!), initiate DEEP SEDATION / INTUBATION (e.g. propofol/fentanyl — Class I/IIa to extinguish the catecholamine surge!), optimise ICD programming (longer detection + ATP), consider percutaneous LEFT STELLATE GANGLION BLOCK (autonomic neuromodulation) if refractory, and refer for URGENT CATHETER ABLATION of the ischaemic VT scar substrate (Class I)!',
      'Administer intravenous verapamil plus intravenous flecainide to terminate the ischaemic scar-related VT',
      'Administer intravenous isoproterenol infusion to overdrive-suppress the monomorphic scar VT',
      'Place an immediate prophylactic intra-aortic balloon pump and defer catheter ablation indefinitely',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'ELECTRICAL STORM is defined as >=3 separate sustained VT/VF episodes or appropriate ICD therapies within 24 hours (separated by >=5 minutes) — a life-threatening emergency driven by a vicious positive-feedback cycle of recurrent painful shocks -> massive sympathetic catecholamine surge -> more VT/VF! Under the 2022 ESC VA/SCD Guidelines, comprehensive escalation includes: (1) NON-SELECTIVE BETA-BLOCKADE (PROPRANOLOL) + IV AMIODARONE (Class I, Level B) — importantly, a landmark RCT (Chatzidou et al., JACC 2018) proved oral PROPRANOLOL (160 mg/day) + IV amiodarone was SIGNIFICANTLY SUPERIOR to IV metoprolol + IV amiodarone in terminating electrical storm because propranolol blocks BOTH cardiac beta-1 AND beta-2 receptors AND crosses the blood-brain barrier for central sympatholysis! (2) Mild-to-DEEP SEDATION / GENERAL ANAESTHESIA (Class I/IIa) rapidly breaks the sympathetic terror-shock spiral; (3) Aggressive K+ (>4.0–4.5 mmol/L) & Mg2+ (>1.0 mmol/L) repletion + ICD reprogramming (prolong detection, maximise painless ATP); (4) Percutaneous LEFT STELLATE GANGLION BLOCK (Class IIb) for refractory autonomic storm; (5) URGENT CATHETER ABLATION (Class I, Level B) for electrical storm due to scar-related monomorphic VT refractory to AADs!',
    incorrectOptionExplanations: {
      '0': 'Turning off ICD detection without replacing it with continuous defibrillation surveillance and aggressive anti-sympathetic/ablation therapy risks untreated fatal VT/VF.',
      '2': 'Flecainide (Class IC) is CLASS III CONTRAINDICATED in ischaemic structural heart disease (CAST — lethal proarrhythmia!), and verapamil causes catastrophic hypotension/cardiogenic shock in scar VT with LVEF 28%!',
      '3': 'Isoproterenol (beta-agonist) is used for PAUSE-DEPENDENT torsades de pointes or Brugada syndrome electrical storm — in ischaemic scar-related monomorphic VT it pours fuel on the sympathetic fire!',
      '4': 'IABP does not abolish scar-mediated re-entrant VT and should not delay definitive catheter ablation (VA-ECMO may support unstable VT ablation if haemodynamically intolerant).',
    },
    pathophysiology:
      'Repetitive ICD shocks provoke extreme sympathetic activation that shortens myocardial refractoriness and enhances triggered/re-entrant activity around ischaemic scar borders; lipophilic non-selective beta-blockade (propranolol), deep sedation, and stellate ganglion block break this adrenergic loop.',
    clinicalReasoning:
      'Electrical storm bundle (2022 ESC VA/SCD): (1) PROPRANOLOL (non-selective > metoprolol!) + IV Amiodarone; (2) K+/Mg2+ high-normal + ICD ATP reprogramming; (3) DEEP SEDATION / intubation; (4) Left Stellate Ganglion Block if refractory; (5) URGENT CATHETER ABLATION (Class I) for monomorphic scar VT!',
    clinicalManagementImplications:
      'Differentiate the VT mechanism immediately: monomorphic scar VT -> propranolol + amiodarone + sedation + ablation; polymorphic VT with long QT (torsades) -> IV MgSO4 + isoproterenol/overdrive pacing (NO amiodarone!); Brugada VF storm -> isoproterenol + quinidine!',
    examinationPearl:
      'Ischaemic VT Electrical Storm (2022 ESC): Non-selective PROPRANOLOL beats metoprolol (blocks beta-1 + beta-2 + central CNS)! Combine with IV amiodarone + DEEP SEDATION + Left Stellate Ganglion Block + URGENT CATHETER ABLATION (Class I)! (Contrast: Brugada/Torsades storm -> Isoproterenol!)',
    commonExaminationTrap:
      'Using flecainide/verapamil in ischaemic cardiomyopathy VT, or forgetting that propranolol is superior to metoprolol in electrical storm.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'cases', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0348',
    batchId: 'phase-7a-batch-07',
    title: 'Specific reversal agents for life-threatening DOAC haemorrhage — idarucizumab vs andexanet alfa vs 4-factor PCC',
    category: 'Cardiovascular pharmacology',
    subcategory: 'Anticoagulation reversal — direct thrombin vs factor Xa inhibitors',
    learningObjective: 'Select the exact mechanism-specific reversal agent for life-threatening DOAC haemorrhage: idarucizumab (5 g IV) for dabigatran, and andexanet alfa or 4-factor prothrombin complex concentrate (4F-PCC) for factor Xa inhibitors (apixaban, rivaroxaban, edoxaban).',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '77-year-old man on dabigatran 150 mg twice daily for atrial fibrillation presenting with acute spontaneous intracerebral haemorrhage.',
    medicalHistory: 'Non-valvular AF (CHA2DS2-VA 4); took his morning dabigatran 150 mg dose 3 hours prior to arrival; eGFR 52 mL/min/1.73 m^2.',
    clinicalExamination: 'BP 178/94 mmHg, HR 86 bpm, GCS 13/15, new left hemiparesis.',
    clinicalVignette:
      'A 77-year-old man taking dabigatran 150 mg twice daily (last dose 3 hours ago) presents with an acute 28 mL right basal ganglia intracerebral haemorrhage on head CT. Coagulation testing reveals a markedly prolonged thrombin time (>120 s) and prolonged aPTT (64 s). Under the 2021 EHRA NOAC Guide and 2024 ESC AF Guidelines, what is the specific first-line reversal agent?',
    investigations: [
      { label: 'Non-Contrast Head CT', value: '28 mL acute right basal ganglia intracerebral haemorrhage', abnormal: true },
      { label: 'Coagulation Screen', value: 'Thrombin time >120 s (markedly prolonged — exquisitely sensitive to dabigatran); aPTT 64 s', abnormal: true },
    ],
    options: [
      'Intravenous vitamin K 10 mg plus fresh frozen plasma (FFP) 4 units',
      'Intravenous protamine sulphate 50 mg slow push',
      'Intravenous IDARUCIZUMAB 5 g (two consecutive 2.5 g boluses — humanised monoclonal antibody fragment that binds dabigatran with ~350-fold higher affinity than thrombin, achieving immediate, complete, sustained reversal within minutes in RE-VERSE AD!)',
      'Intravenous andexanet alfa bolus followed by 2-hour infusion',
      'Oral tranexamic acid 1 g monotherapy without anticoagulation reversal',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Life-threatening or critical-organ (e.g. intracerebral) haemorrhage on a DOAC demands immediate, drug-specific reversal matched to the exact coagulation target: (1) DABIGATRAN (direct thrombin [Factor IIa] inhibitor -> sensitively detected by prolonged THROMBIN TIME / diluted thrombin time): First-line specific reversal is IV IDARUCIZUMAB 5 g (two 2.5 g vials, RE-VERSE AD trial — achieves >98% immediate complete reversal within minutes without prothrombotic rebound!). If idarucizumab is unavailable, 4-factor PCC (or aPCC) plus haemodialysis (dabigatran is ~60% dialysable due to low protein binding!) can be used. (2) FACTOR Xa INHIBITORS (apixaban, rivaroxaban, edoxaban -> assessed by anti-Xa assay; NOT dialysable due to high protein binding!): Specific reversal is IV ANDEXANET ALFA (recombinant decoy Factor Xa molecule — proven superior haemostatic efficacy vs usual care in ANNEXA-I for ICH, though with higher thrombotic risk!) OR, if unavailable/not indicated (e.g. edoxaban or urgent surgery), 4-FACTOR PROTHROMBIN COMPLEX CONCENTRATE (4F-PCC 25–50 IU/kg). (3) Vitamin K + 4F-PCC reverses WARFARIN ONLY; protamine reverses HEPARIN ONLY!',
    incorrectOptionExplanations: {
      '0': 'Vitamin K and FFP reverse vitamin K antagonists (warfarin), NOT direct thrombin inhibitors (dabigatran) — and FFP is even inferior to 4F-PCC for warfarin ICH!',
      '1': 'Protamine sulphate neutralises unfractionated heparin (and partially LMWH), NOT dabigatran or factor Xa inhibitors.',
      '3': 'Andexanet alfa is a recombinant decoy Factor Xa molecule that specifically reverses FACTOR Xa INHIBITORS (apixaban/rivaroxaban) — it has ZERO effect on the direct thrombin (IIa) inhibitor dabigatran!',
      '4': 'Tranexamic acid does not reverse dabigatran-mediated thrombin inhibition and is wholly inadequate alone for acute ICH.',
    },
    pathophysiology:
      'Idarucizumab is a monoclonal Fab fragment binding free and thrombin-bound dabigatran with ~350x greater affinity than thrombin, instantaneously restoring endogenous fibrin generation.',
    clinicalReasoning:
      'Match anticoagulant to specific antidote: Dabigatran (IIa; high Thrombin Time; dialysable) -> IDARUCIZUMAB 5 g IV. Apixaban/Rivaroxaban (Xa; anti-Xa assay; NOT dialysable) -> ANDEXANET ALFA or 4F-PCC. Warfarin -> 4F-PCC + IV Vitamin K. Heparin -> Protamine.',
    clinicalManagementImplications:
      'Administer idarucizumab 5 g immediately alongside acute ICH blood pressure lowering (target SBP ~140 mmHg) and neurosurgical review; consider activated charcoal only if last DOAC dose was within 2 hours.',
    examinationPearl:
      'DOAC reversal exam matrix: Dabigatran (direct IIa -> prolonged Thrombin Time) = IDARUCIZUMAB 5 g IV (RE-VERSE AD). Apixaban/Rivaroxaban (direct Xa) = ANDEXANET ALFA (ANNEXA-I) or 4F-PCC. (Bonus: Dabigatran IS dialysable; Xa inhibitors are NOT!)',
    commonExaminationTrap:
      'Giving andexanet alfa for dabigatran, or giving vitamin K / FFP for a DOAC intracerebral bleed.',
    guidelineIds: [
      { id: 'ehra-2021-noac-guide', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-re-ly'],
    relatedModuleLinks: ['qbank', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0349',
    batchId: 'phase-7a-batch-07',
    title: 'Coronary catheterisation pressure damping and ventricularisation waveforms signalling ostial stenosis or catheter wedging',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Coronary catheterisation safety — pressure damping and ventricularisation',
    learningObjective: 'Recognise coronary pressure damping (blunted systolic and diastolic pressures) and ventricularisation (steep drop in diastolic pressure with loss of dicrotic notch mimicking an LV pressure trace) as emergency warnings of ostial left main/RCA stenosis or catheter wedging — mandating immediate catheter withdrawal without contrast injection.',
    difficulty: 'Advanced',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '67-year-old man undergoing diagnostic coronary angiography for progressive exertional angina and a strongly positive exercise ECG (3 mm ST depression in stage 1).',
    medicalHistory: 'Hypertension, hyperlipidaemia, diabetes mellitus; normal resting ECG.',
    clinicalExamination: 'BP 138/78 mmHg in ascending aorta, HR 74 bpm prior to left coronary engagement.',
    clinicalVignette:
      'During diagnostic coronary angiography, the ascending aortic pressure is 138/78 mmHg with a sharp dicrotic notch. Immediately upon engaging the left main coronary ostium with a 6-French JL4 catheter, the catheter-tip pressure trace abruptly changes: systolic pressure drops to 112 mmHg, the dicrotic notch disappears, diastolic pressure plunges down to 14 mmHg with a steep upward diastolic slope mimicking a left ventricular pressure curve ("ventricularisation"), and the patient develops subtle ST depression on the monitor. What does this waveform signify and what is the MANDATORY immediate action?',
    investigations: [
      { label: 'Pre-Engagement Aortic Pressure', value: '138/78 mmHg with crisp dicrotic notch', abnormal: false },
      { label: 'Catheter-Tip Waveform on LM Engagement', value: '112/14 mmHg, loss of dicrotic notch, steep diastolic dip ("ventricularisation")', abnormal: true },
    ],
    options: [
      'Normal deep seating of the catheter confirming coaxial engagement — proceed immediately with a brisk 10 mL power-injector contrast cine run',
      'Air bubble in the pressure manifold — flush the catheter forcefully with 20 mL saline while keeping the tip engaged in the left main ostium',
      'Catheter has accidentally crossed the aortic valve into the left ventricle — advance a coronary guidewire through the catheter',
      'CRITICAL OSTIAL LEFT MAIN STENOSIS (or catheter-tip wedging against the ostial wall / coronary spasm) obstructing coronary inflow — IMMEDIATELY DISENGAGE / WITHDRAW THE CATHETER into the ascending aorta WITHOUT injecting contrast (injecting into a wedged/ventricularised catheter causes catastrophic iatrogenic left main dissection or ventricular fibrillation!), restore normal aortic waveform, and perform a cautious non-selective cusp/ostial angiogram (or switch to a smaller/side-hole catheter after nitroglycerin)',
      'Acute systemic anaphylaxis to local lidocaine — leave the catheter engaged and give intravenous adrenaline 1 mg',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Continuous haemodynamic pressure monitoring at the catheter tip is the single most critical safety check during coronary angiography! Two ominous abnormal waveforms MUST trigger instantaneous catheter pull-back: (1) DAMPING: Both systolic AND diastolic pressures fall abruptly with a flattened, blunted waveform (catheter tip wedged against the vessel wall, conus branch, or tight ostial lesion); (2) VENTRICULARISATION: Systolic pressure falls slightly/moderately while DIASTOLIC PRESSURE PLUNGES dramatically (e.g. 78 -> 14 mmHg), the dicrotic notch vanishes, and the trace resembles a left ventricular pressure curve — reflecting severe restriction of systolic/diastolic coronary inflow (typically critical OSTIAL LEFT MAIN or OSTIAL RCA stenosis, or deep catheter wedging)! Injecting contrast or flushing forcefully into a damped or ventricularised catheter is one of the deadliest cath-lab errors: it causes high-pressure hydraulic IATROGENIC LEFT MAIN DISSECTION, myocardial ischaemia, and refractory VENTRICULAR FIBRILLATION! The mandatory immediate reflex is: DO NOT INJECT -> IMMEDIATELY WITHDRAW/DISENGAGE the catheter back into the aortic sinus, verify normal aortic pressure recovery, give nitroglycerin if spasm is possible, and image cautiously from a non-selective cusp position (or use a smaller 5F/side-hole guide if intervention is needed).',
    incorrectOptionExplanations: {
      '0': 'Power-injecting contrast into a ventricularised left main ostium causes catastrophic hydraulic left main coronary dissection and VF arrest!',
      '1': 'An air bubble causes a mildly under-/over-damped flat trace without plunging diastolic pressure to 14 mmHg AND NEVER justifies forceful flushing into a wedged left main (which risks air embolism and dissection!).',
      '2': 'Although the waveform mimics an LV curve ("ventricularisation"), systolic pressure is usually lower than true LV pressure and fluoroscopy confirms the catheter is seated in the left main ostium — advancing a wire blindly risks perforating/dissecting a critical ostial stenosis.',
      '4': 'Abrupt isolated loss of diastolic pressure on catheter engagement is a classic mechanical coronary ostial wedging phenomenon, not lidocaine anaphylaxis.',
    },
    pathophysiology:
      'When a catheter obstructs a critically narrowed left main ostium, distal coronary diastolic pressure falls toward low intramural/LV diastolic pressure while systolic myocardial compression briefly elevates pressure — generating a ventricularised trace and acute global LV ischaemia.',
    clinicalReasoning:
      'Catheter engagement -> sudden drop in diastolic pressure + loss of dicrotic notch ("ventricularisation") or blunted systolic+diastolic trace ("damping") -> CRITICAL OSTIAL STENOSIS / WEDGING -> NEVER INJECT -> PULL BACK IMMEDIATELY!',
    clinicalManagementImplications:
      'Never perform a coronary injection without first confirming a clean, un-damped aortic pressure waveform at the catheter tip; if ostial left main disease is confirmed on non-selective cusp injection, avoid repeated deep intubation.',
    examinationPearl:
      'Cath-lab survival rule: Pressure DAMPING (flat low systolic + diastolic) or VENTRICULARISATION (loss of dicrotic notch + plunging diastolic pressure) on LM/RCA engagement = Critical ostial stenosis or wedging -> NEVER INJECT! IMMEDIATELY PULL BACK THE CATHETER to prevent iatrogenic LM dissection and VF!',
    commonExaminationTrap:
      'Injecting contrast "just to see why it damped" or flushing forcefully into a ventricularised left main catheter.',
    guidelineIds: [
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level C-EO' },
    ],
    relatedModuleLinks: ['haemodynamics', 'angiography'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0350',
    batchId: 'phase-7a-batch-07',
    title: 'Fick cardiac output calculation and why thermodilution underestimates cardiac output in severe tricuspid regurgitation',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Invasive cardiac output measurement — Fick equation vs thermodilution pitfalls',
    learningObjective: 'Calculate cardiac output accurately using the Fick equation (CO = VO2 / [13.6 x Hb x (SaO2 - SvO2)]) and explain why cold-saline thermodilution systematically underestimates true cardiac output in severe tricuspid regurgitation (and overestimates it in left-to-right intracardiac shunts), making the Fick method mandatory in severe TR.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '70-year-old woman with severe functional tricuspid regurgitation and pulmonary hypertension undergoing right heart catheterisation.',
    medicalHistory: 'Long-standing persistent atrial fibrillation, severe TR with hepatic venous systolic flow reversal on TTE; haemodynamically stable.',
    clinicalExamination: 'BP 116/70 mmHg, HR 78 bpm irregularly irregular, huge v-waves in the JVP, pulsatile hepatomegaly, BSA 1.80 m^2.',
    clinicalVignette:
      'A 70-year-old woman with severe tricuspid regurgitation (TR) undergoes right heart catheterisation for pulmonary hypertension assessment. Measured oxygen consumption (VO2) is 245 mL/min, haemoglobin is 12.0 g/dL, arterial oxygen saturation (SaO2) is 96% (0.96), and mixed venous pulmonary artery saturation (SvO2) is 66% (0.66). Meanwhile, triplicate cold-saline thermodilution gives a cardiac output of 3.2 L/min. What is her true Fick cardiac output (using 1.36 mL O2/g Hb), and why does thermodilution disagree with Fick in severe TR?',
    investigations: [
      { label: 'Direct Fick Inputs', value: 'VO2 = 245 mL/min; Hb = 12.0 g/dL; SaO2 = 96%; SvO2 = 66% (delta O2 sat = 0.30)', abnormal: true },
      { label: 'Thermodilution CO', value: '3.2 L/min (triplicate mean in presence of severe TR)', abnormal: true },
    ],
    options: [
      'Fick CO = 2.5 L/min; thermodilution overestimates cardiac output in severe tricuspid regurgitation',
      'Fick CO = 3.2 L/min; thermodilution and Fick are always identical in severe tricuspid regurgitation',
      'Fick CO = 7.8 L/min; thermodilution is the preferred gold standard over Fick specifically in severe tricuspid regurgitation',
      'Fick CO = 1.8 L/min; severe tricuspid regurgitation invalidates the Fick equation because mixed venous blood is oxygenated',
      'Fick CO = 5.0 L/min (245 / [13.6 x 12.0 x (0.96 - 0.66)] = 245 / 48.96 = 5.00 L/min); in SEVERE TRICUSPID REGURGITATION, cold-saline THERMODILUTION SYSTEMATICALLY UNDERESTIMATES true cardiac output (here 3.2 vs 5.0 L/min!) because regurgitant back-and-forth sloshing across the tricuspid valve prolongs the indicator washout curve (inflating the area under the temperature-time curve in the denominator of the Stewart-Hamilton equation!), making the FICK METHOD preferred in severe TR!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Let\'s calculate the exact Fick cardiac output step by step: (1) Oxygen carrying capacity per dL = 1.36 mL O2/g Hb x 12.0 g/dL = 16.32 mL O2/dL = 163.2 mL O2/L (hence the universal shortcut factor 13.6 x Hb in g/dL for L/min!); (2) Arteriovenous oxygen content difference (CaO2 - CvO2) = 13.6 x 12.0 x (0.96 - 0.66) = 163.2 x 0.30 = 48.96 mL O2/L (ignoring negligible dissolved O2); (3) Fick CO = VO2 / (CaO2 - CvO2) = 245 / 48.96 = 5.00 L/min! Why did thermodilution read only 3.2 L/min? By the Stewart-Hamilton equation, Thermodilution CO is INVERSELY proportional to the area under the pulmonary artery temperature-vs-time curve (CO ∝ 1 / AUC). In SEVERE TRICUSPID REGURGITATION, the injected cold saline bolus sloshes repeatedly back and forth between the RV and RA, warming and stretching out the downslope of the temperature curve -> INCREASING the AUC denominator -> SYSTEMATICALLY UNDERESTIMATING true cardiac output (and falsely inflating calculated PVR = [mPAP - PAWP] / CO!). (Bonus pitfall: In intracardiac left-to-right shunts like ASD/VSD, early recirculation or indicator dilution also invalidates thermodilution -> ALWAYS use the Fick method in severe TR and shunts!)',
    incorrectOptionExplanations: {
      '0': 'Arithmetic error (245 / 48.96 = 5.0 L/min, not 2.5 L/min), and thermodilution UNDERESTIMATES (not overestimates) CO in severe TR.',
      '1': 'Thermodilution deviates markedly from Fick in severe TR due to bidirectional indicator regurgitation across the tricuspid valve.',
      '2': 'Arithmetic error (5.0 L/min, not 7.8 L/min), and FICK (especially direct Fick) — NOT thermodilution — is preferred in severe TR (and low-output states)!',
      '3': 'Severe TR does NOT oxygenate mixed venous blood (that happens in a left-to-right shunt!); the Fick equation remains accurate in severe TR.',
    },
    pathophysiology:
      'In the Stewart-Hamilton thermodilution equation (CO ∝ 1 / integral of delta-T dt), severe tricuspid regurgitation causes prolonged bidirectional recirculation of cold saline between the RA and RV, lengthening the washout tail and inflating the denominator so CO is falsely low.',
    clinicalReasoning:
      'Fick CO formula = VO2 / [13.6 x Hb x (SaO2 - SvO2)] = 245 / (13.6 x 12 x 0.30) = 245 / 48.96 = 5.0 L/min. In severe TR -> thermodilution UNDERESTIMATES CO (and overestimates PVR!) -> trust Fick!',
    clinicalManagementImplications:
      'Use direct (or carefully indexed) Fick cardiac output when calculating pulmonary vascular resistance (PVR) or aortic valve area (Gorlin) in any patient with severe TR or intracardiac shunting to avoid misclassifying operability or PH severity.',
    examinationPearl:
      'Fick shortcut: CO (L/min) = VO2 (mL/min) / [13.6 x Hb (g/dL) x (SaO2 - SvO2)]! Thermodilution trap: In SEVERE TRICUSPID REGURGITATION, thermodilution UNDERESTIMATES true CO (and falsely inflates PVR!) because cold saline sloshes across the TV -> ALWAYS use FICK in severe TR and shunts!',
    commonExaminationTrap:
      'Forgetting the factor of 10 conversion (1.36 mL/dL -> 13.6 mL/L) in the Fick denominator, or thinking thermodilution overestimates CO in severe TR.',
    guidelineIds: [
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'ers-2017-exercise-haemodynamics', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['haemodynamics', 'calculators', 'guidelines'],
  }),
];
