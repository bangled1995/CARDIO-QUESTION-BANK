import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';
import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';

export const GENERAL_CARDIOLOGY_BATCH_24D: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1189',
    batchId: 'phase-7a-batch-24',
    title: 'Percutaneous Closure Versus Contraindications in Adult Patent Ductus Arteriosus',
    category: 'Adult congenital heart disease',
    subcategory: 'Patent ductus arteriosus and left-to-right shunts',
    learningObjective: 'Identify haemodynamic indications and contraindications for transcatheter closure of a patent ductus arteriosus in adulthood.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '29-year-old woman',
    medicalHistory: 'Mild exertional dyspnoea over the past year. No cyanosis, no lower-limb desaturation, normal functional status.',
    clinicalExamination: 'BP 134/56 mmHg (wide pulse pressure, bounding radial pulses), HR 76 bpm, SpO2 99% in both right hand and toes. Continuous grade 3/6 "machinery" murmur peaking at S2 audible below the left clavicle.',
    clinicalVignette: 'A 29-year-old woman with a bounding pulse and a continuous subclavicular machinery murmur undergoes echocardiography and right heart catheterisation. Imaging demonstrates a 6 mm patent ductus arteriosus with continuous left-to-right shunting, left ventricular volume overload (LVEDD 61 mm, LVEF 62%), Qp:Qs 2.1:1, mPAP 24 mmHg, and pulmonary vascular resistance 1.6 Wood units. What is the most appropriate definitive management?',
    investigations: [
      { label: 'Pulse Oximetry', value: 'Right hand SpO2 99%, left toe SpO2 99% (no differential cyanosis)', abnormal: false },
      { label: 'Transthoracic Echo', value: '6 mm PDA with continuous high-velocity left-to-right Doppler flow; dilated LV (LVEDD 61 mm), normal LVEF 62%', abnormal: true },
      { label: 'Right Heart Catheterisation', value: 'Qp:Qs 2.1:1, mPAP 24 mmHg, PAWP 11 mmHg, PVR 1.6 Wood units', abnormal: true }
    ],
    options: [
      'Conservative surveillance alone because adult PDAs carry zero risk of LV failure or pulmonary hypertension',
      'Empirical endothelin receptor antagonist therapy to lower PVR from 1.6 to 0.5 Wood units',
      'High-dose oral ibuprofen to induce pharmacological ductal closure in a 29-year-old adult',
      'Percutaneous transcatheter device closure of the patent ductus arteriosus',
      'Open surgical ligation via left thoracotomy as mandatory first-line therapy over device closure'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'In an adult with a haemodynamically significant patent ductus arteriosus causing left ventricular volume overload (LV enlargement, Qp:Qs 2.1:1) and low pulmonary vascular resistance (<3 Wood units, here 1.6 WU), closure is a Class I indication under ESC 2020 and AHA/ACC 2018 ACHD guidelines—and percutaneous transcatheter device closure is the method of choice whenever anatomically feasible because it avoids thoracotomy and calcified ductal surgical risks while achieving >98% complete occlusion.',
    incorrectOptionExplanations: {
      '0': 'Unrepaired haemodynamically significant PDA with LV volume overload leads to progressive LV dilation, heart failure, atrial fibrillation, and pulmonary vascular disease.',
      '1': 'PVR is completely normal (1.6 Wood units); pulmonary vasodilators are neither indicated nor curative.',
      '2': 'Prostaglandin synthesis inhibitors (indomethacin/ibuprofen) only close a PDA in premature neonates and are completely ineffective in adults.',
      '4': 'Surgery is reserved for rare huge aneurysmal or anatomically unsuitable PDAs; percutaneous device closure is strictly preferred in adults (especially as adult PDAs are frequently calcified and friable surgically).'
    },
    pathophysiology: 'Persistent patency of the ductus arteriosus connects the proximal descending thoracic aorta (distal to the left subclavian artery) to the main/left pulmonary artery, creating continuous systolo-diastolic aortic-to-pulmonary shunting, wide pulse pressure, and left atrial/left ventricular volume overload.',
    clinicalReasoning: 'Always check all three PDA clinical phenotypes: (1) Significant L-to-R shunt + LV volume overload + PVR <3 WU -> Class I transcatheter device closure; (2) Tiny "silent" PDA (no murmur, normal LV/PA pressures) -> do NOT close (no endarteritis/haemodynamic benefit); (3) Eisenmenger PDA (severe PVR >5 WU + R-to-L shunt -> DIFFERENTIAL CYANOSIS: pink fingers, blue/clubbed toes!) -> closure is strictly Class III contraindicated!',
    clinicalManagementImplications: 'Confirm complete ductal occlusion without residual shunt or descending aortic/LPA protrusion on post-procedural echo, provide 6 months of IE prophylaxis post-device until endothelialised, and reassure on normal future pregnancy safety once cured.',
    examinationPearl: 'Adult PDA with LV volume overload and PVR <3 WU -> Class I transcatheter device closure; remember PDA Eisenmenger causes DIFFERENTIAL CYANOSIS (blue/clubbed toes, pink fingers) where closure is Class III contraindicated!',
    commonExaminationTrap: 'Recommending surgical thoracotomy first-line (transcatheter device closure is strongly preferred in adults) or prescribing NSAIDs to close an adult PDA.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' }
    ],
    relatedModuleLinks: ['qbank', 'echo', 'haemodynamics', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1190',
    batchId: 'phase-7a-batch-24',
    title: 'Protein-Losing Enteropathy and Failing Fontan Circulation Assessment',
    category: 'Adult congenital heart disease',
    subcategory: 'Single-ventricle Fontan circulation late complications',
    learningObjective: 'Diagnose Fontan-associated protein-losing enteropathy and prioritise haemodynamic evaluation for reversible pathway obstruction alongside multidisciplinary Fontan failure management.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 110,
    patientDemographics: '26-year-old woman',
    medicalHistory: 'Tricuspid atresia palliated in childhood with a lateral-tunnel total cavopulmonary connection (Fontan circulation). Presents with 3 months of progressive peripheral oedema, abdominal bloating, chronic watery diarrhoea, and fatigue.',
    clinicalExamination: 'BP 106/68 mmHg, HR 78 bpm, SpO2 94% on room air. Marked bilateral pitting ankle oedema, shifting abdominal dullness (ascites), and reduced breath sounds at the right lung base.',
    clinicalVignette: 'A 26-year-old woman with a childhood Fontan circulation for tricuspid atresia develops chronic watery diarrhoea, peripheral oedema, ascites, and a right pleural effusion. Blood tests reveal severe hypoalbuminaemia (serum albumin 19 g/L), lymphopenia, and hypogammaglobulinaemia, with normal urine protein-to-creatinine ratio. Spot stool testing shows markedly elevated faecal alpha-1 antitrypsin clearance, confirming Fontan-associated protein-losing enteropathy (PLE). What is the most essential next diagnostic priority?',
    investigations: [
      { label: 'Serum Proteins & FBC', value: 'Albumin 19 g/L (low), total protein 42 g/L, IgG 3.1 g/L (low), absolute lymphocyte count 0.5 x10^9/L', abnormal: true },
      { label: 'Urine & Stool Studies', value: 'Urine protein negative; faecal alpha-1 antitrypsin markedly elevated (>150 mg/dL, diagnostic of PLE)', abnormal: true },
      { label: 'Transthoracic Echo', value: 'Preserved single-ventricle systolic function, mild AV valve regurgitation, limited visualisation of Fontan baffle and branch pulmonary arteries', abnormal: true }
    ],
    options: [
      'Start high-dose oral systemic prednisolone indefinitely without any haemodynamic or anatomical imaging',
      'Perform urgent renal biopsy to exclude minimal-change nephrotic syndrome',
      'Advise a high-long-chain-fat diet and discontinue all diuretics',
      'Schedule routine annual follow-up because Fontan PLE resolves spontaneously without intervention',
      'Perform comprehensive cardiac catheterisation and cross-sectional imaging (CMR/CT) to measure Fontan pathway pressures and identify treatable anatomical obstruction, arrhythmia, collateral burden, or elevated pulmonary vascular resistance'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Fontan-associated protein-losing enteropathy (PLE)—diagnosed by hypoalbuminaemia, lymphopenia, hypogammaglobulinaemia, and elevated faecal alpha-1 antitrypsin in the absence of nephrotic proteinuria—is driven by chronically elevated central venous (Fontan) pressure (>15 mmHg) and low cardiac output impairing intestinal lymphatic drainage. The absolute FIRST management priority under ESC 2020 and AHA/ACC 2018 ACHD guidelines is urgent comprehensive cardiac catheterisation plus CMR/CT imaging to identify and correct ANY reversible haemodynamic lesion (Fontan baffle/pulmonary artery stenosis amenable to stenting, aortopulmonary collaterals, AV valve regurgitation, loss of sinus rhythm/pacing dyssynchrony, or elevated PVR) while initiating supportive medical therapy (enteric-coated budesonide, diuretics/spironolactone, high-protein/MCT diet, pulmonary vasodilators if indicated, and early heart transplant evaluation).',
    incorrectOptionExplanations: {
      '0': 'Treating empirically with chronic systemic steroids without catheterisation misses readily correctable mechanical obstructions (e.g., LPA stenosis or baffle narrowing) that can dramatically resolve PLE once stented.',
      '1': 'Urine protein is completely negative and faecal alpha-1 antitrypsin is markedly elevated, proving enteric protein loss (PLE) rather than renal nephrotic syndrome.',
      '2': 'PLE management requires a high-protein, low-long-chain-fat diet enriched with medium-chain triglycerides (MCTs, which bypass obstructed intestinal lymphatics directly into the portal vein)—NOT a high-long-chain-fat diet.',
      '3': 'Fontan-associated PLE carries a serious long-term mortality (~30-50% at 5-10 years if haemodynamics cannot be improved) and demands immediate specialist ACHD intervention and early transplant assessment.'
    },
    pathophysiology: 'Because the Fontan circulation lacks a subpulmonary ventricle, pulmonary blood flow depends passively on elevated systemic venous pressure; chronic venous hypertension and low cardiac output congest thoracic/mesenteric lymphatics, rupturing protein- and lymphocyte-rich chyle directly into the gut lumen.',
    clinicalReasoning: 'Remember the four classic late Fontan failure complications for specialist exams: (1) Protein-losing enteropathy (low albumin + low IgG + lymphopenia + high faecal alpha-1 antitrypsin); (2) Plastic bronchitis (expectoration of rubbery branching bronchial casts); (3) Fontan-associated liver disease (FALD: congestive cirrhosis and hepatocellular carcinoma screening); (4) Atrial reentrant arrhythmias (poorly tolerated—restore sinus rhythm promptly!). In ALL failing Fontan presentations, ALWAYS catheterise first to exclude a fixable baffle/PA stenosis!',
    clinicalManagementImplications: 'Screen concurrently for Fontan-associated liver disease (liver elastography/MRI/AFP), assess thromboembolic risk (anticoagulation indicated given PLE hypercoagulability/antithrombin III loss), start oral budesonide + spironolactone + MCT diet, and refer early to an ACHD heart transplant team.',
    examinationPearl: 'Fontan patient + oedema/diarrhoea + low albumin + lymphopenia + negative urine protein = Protein-Losing Enteropathy (confirm with elevated faecal alpha-1 antitrypsin) -> FIRST perform cardiac catheterisation + CMR/CT to find and stent any Fontan/PA obstruction!',
    commonExaminationTrap: 'Treating Fontan PLE empirically with steroids without catheterising to exclude treatable Fontan conduit or pulmonary artery stenosis, or mistaking hypoalbuminaemia for nephrotic syndrome.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C-EO' }
    ],
    relatedModuleLinks: ['qbank', 'haemodynamics', 'cmr', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1191',
    batchId: 'phase-7a-batch-24',
    title: 'Urgent Endomyocardial Biopsy and Temporary MCS in Fulminant Myocarditis',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Fulminant myocarditis and endomyocardial biopsy indications',
    learningObjective: 'Identify Class I indications for urgent endomyocardial biopsy and early temporary mechanical circulatory support in fulminant myocarditis.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '32-year-old woman',
    medicalHistory: 'Previously completely healthy; developed a viral upper respiratory prodrome 6 days ago, followed by rapid onset of dyspnoea, chest tightness, and syncope over 24 hours.',
    clinicalExamination: 'BP 78/50 mmHg on noradrenaline and dobutamine, HR 122 bpm with frequent polymorphic PVCs, cool mottled extremities, bilateral crackles.',
    clinicalVignette: 'A previously healthy 32-year-old woman presents 6 days after a viral illness in rapidly progressive cardiogenic shock (SCAI Stage D, lactate 5.9 mmol/L) with newly diagnosed severe biventricular failure (LVEF 16%, thick oedematous LV walls 14 mm, normal LV end-diastolic diameter 46 mm) and recurrent non-sustained ventricular tachycardia plus Mobitz II AV block. Urgent coronary angiography confirms completely normal coronary arteries. What is the most appropriate immediate diagnostic and supportive strategy?',
    investigations: [
      { label: 'Coronary Angiogram', value: 'Completely normal epicardial coronary arteries', abnormal: false },
      { label: 'Transthoracic Echo', value: 'LVEF 16%, severe biventricular dysfunction, thickened oedematous LV walls (14 mm), non-dilated LV (LVEDD 46 mm)', abnormal: true },
      { label: 'Biomarkers & Telemetry', value: 'hs-cTnI 18,400 ng/L, lactate 5.9 mmol/L; intermittent Mobitz II AV block and runs of NSVT', abnormal: true }
    ],
    options: [
      'Initiate early temporary mechanical circulatory support (e.g., VA-ECMO or Impella/BiPELLA as bridge to recovery) and perform urgent endomyocardial biopsy to establish histological subtype (excluding giant cell or eosinophilic myocarditis requiring immediate immunosuppression)',
      'Defer endomyocardial biopsy and discharge on oral ibuprofen and colchicine alone because all viral myocarditis recovers spontaneously',
      'Implant a permanent dual-chamber ICD immediately on day 1 before haemodynamic stabilisation',
      'Delay all mechanical support until a cardiac MRI can be safely performed in 2 weeks',
      'Start empirical high-dose oral NSAIDs (indomethacin) to reduce myocardial oedema'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Fulminant myocarditis (abrupt onset of cardiogenic shock, non-dilated thickened oedematous ventricles, high-grade AV block, and ventricular arrhythmias with normal coronaries) is a Class I indication for BOTH early temporary mechanical circulatory support (VA-ECMO +/- LV unloading with Impella/IABP as a bridge to myocardial recovery, which is remarkably high if patients survive the acute storm) AND urgent endomyocardial biopsy (EMB) per ESC 2025 Myo-Peri guidelines—specifically to distinguish lymphocytic myocarditis from GIANT CELL myocarditis, NECROTISING EOSINOPHILIC myocarditis, or cardiac sarcoidosis, which demand immediate aggressive immunosuppression to prevent rapid death.',
    incorrectOptionExplanations: {
      '1': 'NSAIDs are contraindicated in myocarditis (they impair myocardial healing and increase mortality in experimental models), and fulminant myocarditis in SCAI D shock is rapidly fatal without MCS and histological diagnosis.',
      '2': 'Permanent ICD implantation is deferred during acute active myocarditis because LVEF and conduction frequently recover completely; temporary transvenous pacing and wearable defibrillators/MCS bridge the acute phase.',
      '3': 'Haemodynamically unstable shock patients cannot safely undergo prolonged CMR scanning and require immediate MCS and urgent EMB first (CMR is ideal for haemodynamically STABLE suspected myocarditis!).',
      '4': 'High-dose NSAIDs are harmful in acute myocarditis with systolic dysfunction and shock.'
    },
    pathophysiology: 'Acute fulminant inflammatory infiltration causes profound interstitial myocardial oedema (thickened walls with normal chamber diameter), myocyte necrosis, and conduction-system injury; early biventricular mechanical unloading sustains end-organ perfusion while inflammation subsides or targeted immunosuppression acts.',
    clinicalReasoning: 'Memorise the classic EMB vs CMR triage rule: STABLE suspected myocarditis -> Cardiac MRI (2018 Lake Louise Criteria) first; UNSTABLE / FULMINANT myocarditis (cardiogenic shock, refractory VA, high-grade AV block, or failure to respond within 1-2 weeks) -> URGENT ENDOMYOCARDIAL BIOPSY + early MCS (to catch giant cell and eosinophilic myocarditis immediately!).',
    clinicalManagementImplications: 'Transfer early to an advanced heart failure/MCS hub, perform EMB (ideally >=4-6 samples for histopathology, immunohistochemistry, and viral PCR), consider empiric IV methylprednisolone if giant cell/eosinophilic myocarditis is suspected while awaiting rapid histology, and restrict competitive exercise for 3-6 months post-recovery.',
    examinationPearl: 'Fulminant myocarditis (shock, non-dilated thick oedematous LV, AV block/VT, normal coronaries) -> Early temporary MCS (VA-ECMO +/- unloading) + URGENT Endomyocardial Biopsy (to diagnose Giant Cell or Eosinophilic myocarditis!); NEVER give NSAIDs in acute myocarditis!',
    commonExaminationTrap: 'Waiting for cardiac MRI instead of performing urgent endomyocardial biopsy in fulminant shock myocarditis, or prescribing NSAIDs as if it were uncomplicated acute pericarditis.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ishlt-2023-mcs-guidelines', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['qbank', 'echo', 'haemodynamics', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1192',
    batchId: 'phase-7a-batch-24',
    title: 'Sex-Specific Intervention Thresholds in Asymptomatic Abdominal Aortic Aneurysm',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Abdominal aortic aneurysm surveillance and repair',
    learningObjective: 'Apply ESC 2024 PAAD sex-specific diameter thresholds and medical risk-reduction recommendations for asymptomatic infrarenal abdominal aortic aneurysm.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '71-year-old woman',
    medicalHistory: 'Ex-smoker (40 pack-years), hypertension, and hyperlipidaemia. Asymptomatic infrarenal abdominal aortic aneurysm followed on duplex ultrasound for 3 years; grew from 46 mm to 51 mm over the past 12 months. Good functional capacity.',
    clinicalExamination: 'BP 128/74 mmHg, HR 68 bpm. Non-tender pulsatile central abdominal mass, intact femoral and pedal pulses.',
    clinicalVignette: 'A 71-year-old asymptomatic woman with a known infrarenal abdominal aortic aneurysm undergoes surveillance CT angiography, confirming an infrarenal fusiform AAA measuring 51 mm maximal outer-to-outer diameter (up from 46 mm 12 months ago) with favourable anatomy for endovascular repair (EVAR) and low-to-moderate surgical risk. What is the most appropriate management?',
    investigations: [
      { label: 'CT Angiography (Abdominal Aorta)', value: '51 mm infrarenal fusiform AAA (grew 5 mm in 12 months); favourable 22 mm infrarenal neck for EVAR', abnormal: true },
      { label: 'Cardiopulmonary Fitness', value: 'Independent, LVEF 60%, eGFR 72 mL/min/1.73m2', abnormal: false }
    ],
    options: [
      'Continue ultrasound surveillance every 12 months until the AAA reaches 55 mm because diameter thresholds are identical in men and women',
      'Refer for elective AAA repair (EVAR or open repair after vascular team discussion) because the repair threshold in women is >=50 mm, alongside intensive cardiovascular risk reduction',
      'Prescribe oral doxycycline and beta-blocker monotherapy to shrink the AAA below 40 mm',
      'Withhold statin and antiplatelet therapy because AAA is not associated with atherosclerotic cardiovascular mortality',
      'Perform emergency open surgery tonight despite complete absence of pain or tenderness'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Because women have smaller baseline aortic diameters and experience a 3- to 4-fold higher risk of AAA rupture at any given absolute diameter compared with men, the ESC 2024 PAAD guidelines recommend elective AAA repair at a maximal diameter of >=50 mm in WOMEN (Class I/IIa) and >=55 mm in MEN (Class I)—or earlier if symptomatic or showing rapid expansion (>=10 mm/year or >=5 mm in 6 months). Elective vascular team repair (EVAR vs open repair tailored to anatomy and life expectancy) plus optimal cardiovascular risk modification (smoking cessation, statin, BP control) is indicated.',
    incorrectOptionExplanations: {
      '0': 'Waiting until 55 mm applies to MEN, not women; at 51 mm, an asymptomatic woman already exceeds the 50 mm female elective repair threshold.',
      '2': 'Neither doxycycline (N-TA3CT trial neutral) nor beta-blockers reliably shrink AAAs or substitute for repair once threshold diameter is reached.',
      '3': 'Most patients with AAA die of myocardial infarction or stroke rather than rupture; aggressive statin therapy, smoking cessation, and BP control are mandatory (Class I).',
      '4': 'Emergency repair is indicated for ruptured or acutely symptomatic/tender AAAs; an asymptomatic non-tender 51 mm AAA requires timely ELECTIVE (not emergency overnight) repair.'
    },
    pathophysiology: 'Proteolytic degradation of aortic medial elastin and collagen driven by smoking and inflammation causes progressive dilatation; by Laplace\'s law (wall tension proportional to pressure x radius), rupture risk accelerates steeply above 50 mm in women and 55 mm in men.',
    clinicalReasoning: 'Remember all three elective AAA repair triggers from ESC 2024 PAAD: (1) Asymptomatic MEN >=55 mm; (2) Asymptomatic WOMEN >=50 mm; (3) Rapid growth (>=10 mm/yr or >=5 mm in 6 months) or ANY symptomatic/tender AAA (urgent repair). Also note: fluoroquinolone antibiotics should generally be avoided in AAA patients unless no safe alternative exists due to elevated aneurysm dissection/rupture association.',
    clinicalManagementImplications: 'Ensure permanent smoking cessation (the single strongest modifiable driver of AAA expansion), prescribe statin therapy and BP control (<130/80 mmHg), avoid fluoroquinolones where possible, and schedule lifelong post-EVAR endoleak surveillance if EVAR is chosen.',
    examinationPearl: 'Elective infrarenal AAA repair thresholds (ESC 2024 PAAD): >=55 mm in MEN, >=50 mm in WOMEN, or rapid growth >=10 mm/yr (>=5 mm in 6 mo); ALWAYS treat cardiovascular risk aggressively and avoid fluoroquinolones!',
    commonExaminationTrap: 'Applying the 55 mm male AAA repair cut-off to a 71-year-old woman with a 51 mm AAA.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    relatedModuleLinks: ['qbank', 'ct', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1193',
    batchId: 'phase-7a-batch-24',
    title: 'Prophylactic Aortic Root Surgery Thresholds in Marfan Syndrome',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Heritable thoracic aortic diseases (Marfan syndrome)',
    learningObjective: 'Apply ESC 2024 PAAD risk-stratified surgical thresholds and medical therapy recommendations for aortic root aneurysm in Marfan syndrome.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '28-year-old woman',
    medicalHistory: 'Genetically confirmed Marfan syndrome (pathogenic FBN1 variant) with tall stature, ectopia lentis, and mild mitral valve prolapse. Taking losartan 100 mg daily and bisoprolol 5 mg daily. Her older brother suffered an acute Type A aortic dissection at age 31. She also hopes to conceive within the next 2 years.',
    clinicalExamination: 'BP 112/68 mmHg, HR 58 bpm. Pectus excavatum, arachnodactyly, no diastolic murmur.',
    clinicalVignette: 'A 28-year-old woman with confirmed Marfan syndrome (FBN1 mutation) taking maximally tolerated losartan and bisoprolol attends preconception counselling. Her older brother suffered a Type A aortic dissection at age 31. Surveillance ECG-gated CT and cardiac MRI show an aortic root (sinuses of Valsalva) measuring 46 mm (increased by 2 mm over the past year), with a structurally normal tricuspid aortic valve and no aortic regurgitation. What is the most appropriate management recommendation?',
    investigations: [
      { label: 'ECG-Gated CT Aortography', value: 'Aortic root (sinuses of Valsalva) 46 mm (inner-to-inner/leading-to-leading confirmed on CMR); normal ascending arch and descending aorta', abnormal: true },
      { label: 'Transthoracic Echo', value: 'Tricuspid aortic valve without regurgitation, LVEF 62%, mild non-severe MVP', abnormal: false },
      { label: 'Risk Profile', value: 'FBN1 Marfan syndrome + family history of aortic dissection at age 31 + planned pregnancy', abnormal: true }
    ],
    options: [
      'Advise immediate pregnancy while continuing losartan 100 mg daily throughout gestation',
      'Defer surgery until the aortic root reaches 55 mm because she has no aortic regurgitation',
      'Recommend prophylactic valve-sparing aortic root replacement (David procedure) now because Marfan syndrome with high-risk features (family history of dissection and desired pregnancy) lowers the surgical threshold to >=45 mm (and stop losartan before conception)',
      'Perform percutaneous transfemoral TEVAR across the aortic root',
      'Switch bisoprolol to a calcium channel blocker (verapamil) because CCBs prevent dissection better than beta-blockers in Marfan syndrome'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'In Marfan syndrome (FBN1), prophylactic aortic root replacement (preferring valve-sparing root replacement [VSRR / David procedure] at experienced centres when the cusps are structurally normal) is recommended at >=50 mm without risk factors (Class I), and LOWERED to >=45 mm (Class IIa/I per ESC 2024 PAAD) when high-risk features are present—specifically family history of aortic dissection, rapid growth (>=3 mm/year), severe AR/MR, or DESIRE FOR PREGNANCY (where aortic root >45 mm carries mWHO Class IV prohibitive dissection risk!). Additionally, ARBs (losartan) are strictly teratogenic and must be discontinued prior to conception while maintaining beta-blockade.',
    incorrectOptionExplanations: {
      '0': 'Pregnancy in Marfan syndrome with an unrepaired aortic root >45 mm carries prohibitive risk of fatal Type A dissection (mWHO Class IV), AND losartan is strictly teratogenic (foetal renal dysgenesis/anhydramnios)!',
      '1': 'The 55 mm threshold applies to non-syndromic sporadic/BAV aortopathy—NEVER to Marfan syndrome (>=50 mm standard, >=45 mm with risk factors/pregnancy!).',
      '3': 'Standard TEVAR cannot treat the aortic root (sinuses of Valsalva/coronary ostia) and is generally avoided in heritable connective tissue disorders due to landing-zone dilatation and retrograde dissection.',
      '4': 'Calcium channel blockers have been associated with WORSE aortic outcomes/accelerated expansion in Marfan syndrome models/observational cohorts and are avoided; beta-blockers and ARBs (outside pregnancy) are first-line medical therapy.'
    },
    pathophysiology: 'FBN1 mutations disrupt extracellular fibrillin-1 microfibrils, weakening aortic medial integrity and dysregulating latent TGF-beta signalling, predisposing to classic "pear-shaped" annuloaortic ectasia and premature Type A dissection—accelerated further by oestrogen/haemodynamic stress in pregnancy.',
    clinicalReasoning: 'Compare all heritable aortopathy root thresholds side-by-side: (1) Sporadic tricuspid >=55 mm (or 50-52 mm in low-risk specialist centres); (2) Bicuspid AV >=55 mm (50 mm w/ risk factors, 45 mm w/ SAVR); (3) Marfan (FBN1) >=50 mm (>=45 mm w/ risk factors or desired pregnancy); (4) Loeys-Dietz (TGFBR1/2) >=40-45 mm! Remember: even AFTER successful valve-sparing root replacement in Marfan syndrome, residual risk of Type B descending aortic dissection persists during pregnancy and requires close specialist Cardio-Obstetrics monitoring.',
    clinicalManagementImplications: 'Refer to an experienced aortic centre for valve-sparing root replacement (avoiding lifelong mechanical valve anticoagulation ahead of future pregnancy), discontinue losartan prior to conception while continuing beta-blocker (metoprolol/bisoprolol), and offer pre-implantation genetic counselling (50% autosomal dominant inheritance).',
    examinationPearl: 'Marfan syndrome (FBN1) aortic root surgical thresholds: >=50 mm standard, >=45 mm with risk factors (family Hx dissection, growth >=3 mm/yr, severe AR, or desired pregnancy); prefer valve-sparing root replacement, AVOID CCBs, and STOP ARBs before conception!',
    commonExaminationTrap: 'Allowing pregnancy at 46 mm aortic root in Marfan syndrome, continuing losartan during pregnancy, or applying the 55 mm sporadic threshold.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'ct', 'cmr', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1194',
    batchId: 'phase-7a-batch-24',
    title: 'Management of Decompensated Severe Rheumatic Mitral Stenosis During Pregnancy',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Valvular heart disease in pregnancy',
    learningObjective: 'Manage pregnant patients with severe rheumatic mitral stenosis who develop refractory pulmonary oedema using beta-1-selective blockade, diuretics, and properly timed percutaneous mitral commissurotomy.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '29-year-old woman (24 weeks gestation)',
    medicalHistory: 'Immigrated recently with previously undiagnosed rheumatic mitral stenosis. Admitted at 24 weeks gestation with acute pulmonary oedema and NYHA Class IV orthopnoea. Sinus rhythm at 112 bpm.',
    clinicalExamination: 'BP 110/68 mmHg, HR 112 bpm regular, RR 26/min, SpO2 93% on 4 L/min O2. Loud S1, crisp opening snap, long mid-diastolic rumble at the apex, bilateral pulmonary crackles.',
    clinicalVignette: 'A 29-year-old woman at 24 weeks gestation is admitted with pulmonary oedema due to severe rheumatic mitral stenosis (planimetry MVA 0.85 cm2, mean transmitral gradient 18 mmHg, estimated PASP 64 mmHg). Despite intravenous furosemide and up-titration of oral metoprolol to slow heart rate to 72 bpm, she remains severely symptomatic (NYHA Class III-IV) with persistent resting PASP 58 mmHg. Transoesophageal echocardiography shows favourable pliable valve morphology (Wilkins score 6/16), only trace mitral regurgitation, and no left atrial appendage thrombus. What is the most appropriate next step?',
    investigations: [
      { label: 'Transthoracic & TOE Echo', value: 'Rheumatic MS, MVA 0.85 cm2, mean gradient 18 mmHg, PASP 58 mmHg, Wilkins score 6/16, trace MR, no LAA thrombus', abnormal: true },
      { label: 'Obstetric Ultrasound', value: 'Single live foetus at 24 weeks gestation, normal foetal growth and heart rate', abnormal: false },
      { label: 'ECG', value: 'Sinus rhythm 72 bpm on metoprolol, broad notched P waves (P mitrale)', abnormal: true }
    ],
    options: [
      'Emergency open-heart surgical mitral valve replacement on cardiopulmonary bypass immediately at 24 weeks',
      'Administer oral atenolol 100 mg daily plus high-dose ACE inhibitor to reduce left atrial pressure',
      'Perform immediate elective caesarean delivery at 24 weeks gestation without treating the mitral valve',
      'Perform percutaneous mitral balloon commissurotomy (PMC) now (after 20 weeks gestation) in an experienced centre with abdominal radiation shielding and minimal fluoroscopy/echo guidance',
      'Initiate intravenous nitroprusside and high-dose nifedipine infusion to dilate the stenotic mitral orifice'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Severe rheumatic mitral stenosis (MVA <1.0 cm2) is poorly tolerated in pregnancy because the ~50% expansion in plasma volume and physiological tachycardia drastically shorten diastolic filling time and surge left atrial pressure (mWHO Class IV). Initial medical therapy is beta-1-selective blockade (metoprolol or bisoprolol—NOT atenolol) plus cautious loop diuretics. When NYHA Class III-IV symptoms or PASP >=50 mmHg persist despite optimal medical therapy AND valve anatomy is favourable (Wilkins <=8, no moderate-severe MR, no LA thrombus), percutaneous balloon mitral commissurotomy (PMC) performed AFTER 20 weeks gestation (avoiding first-trimester organogenesis) with pelvic/abdominal shielding and echocardiographic guidance is the definitive Class IIa/I life-saving intervention for both mother and foetus.',
    incorrectOptionExplanations: {
      '0': 'Open cardiac surgery on cardiopulmonary bypass during pregnancy carries ~20-30% foetal mortality and high maternal risk and is strictly a last resort only if PMC is contraindicated/fails and maternal life is threatened.',
      '1': 'ACE inhibitors are strictly teratogenic/foetotoxic (Class III contraindicated in pregnancy), and atenolol is specifically avoided in pregnancy due to foetal intrauterine growth restriction (use metoprolol or bisoprolol).',
      '2': 'Delivering a 24-week pre-viable/extremely premature foetus exposes the neonate to catastrophic prematurity and exposes the mother to lethal peripartum fluid shifts with an uncorrected 0.85 cm2 mitral orifice.',
      '4': 'Arterial vasodilators cannot open a fused rheumatic mitral valve, cause reflex tachycardia (worsening transmitral gradient!), and risk uteroplacental hypoperfusion and cyanide toxicity (nitroprusside).'
    },
    pathophysiology: 'Fixed mitral inflow obstruction depends critically on diastolic filling period (gradient increases exponentially with tachycardia and increased cardiac output); mid-second-trimester plasma volume expansion (24-28 weeks) and labour/immediate postpartum autotransfusion are the two peak windows for fatal pulmonary oedema.',
    clinicalReasoning: 'Remember the complete Pregnancy + Rheumatic MS pathway: (1) Preconception: intervene BEFORE pregnancy if MVA <1.0 cm2 (even if asymptomatic!); (2) During pregnancy: first-line beta-1 blocker (metoprolol/bisoprolol, avoid atenolol) + cautious diuretics + LMWH if AF/LA stasis; (3) Refractory NYHA III-IV or PASP >=50 mmHg + favourable Wilkins <=8 -> PMC ideally AFTER 20 weeks gestation; (4) Delivery: vaginal delivery with early epidural analgesia and assisted second stage (avoiding Valsalva) once haemodynamically stabilised!',
    clinicalManagementImplications: 'Coordinate care through a dedicated Pregnancy Heart Team (cardiology, obstetrics, obstetric anaesthesia), keep fluoroscopy time minimal (<1-2 min) with TOE/TTE guidance during PMC, monitor foetal heart rate, and plan controlled vaginal delivery with epidural anaesthesia once MVA is restored.',
    examinationPearl: 'Refractory severe rheumatic MS in pregnancy (NYHA III-IV or PASP >=50 mmHg despite metoprolol + diuretic) + favourable anatomy -> Percutaneous Mitral Balloon Commissurotomy (PMC) AFTER 20 weeks gestation (avoid atenolol, ACEi, and cardiopulmonary bypass)!',
    commonExaminationTrap: 'Sending a pregnant patient with Wilkins score 6 rheumatic MS straight to cardiopulmonary bypass surgery (20-30% foetal death) or prescribing atenolol instead of metoprolol/bisoprolol.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' }
    ],
    relatedModuleLinks: ['qbank', 'echo', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1195',
    batchId: 'phase-7a-batch-24',
    title: 'Subclinical Anthracycline Cardiotoxicity Detected by Global Longitudinal Strain (ESC 2022)',
    category: 'Cardio-oncology',
    subcategory: 'Anthracycline CTRCD surveillance and cardioprotection',
    learningObjective: 'Classify mild asymptomatic cancer therapy-related cardiac dysfunction using global longitudinal strain and troponin and initiate cardioprotection without prematurely halting curative chemotherapy.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '52-year-old woman',
    medicalHistory: 'Stage IIb triple-negative breast cancer undergoing curative-intent neoadjuvant doxorubicin-cyclophosphamide chemotherapy (just completed 3 of 4 planned cycles, cumulative doxorubicin 180 mg/m2). Baseline echo showed LVEF 62% and GLS -21.0%. Completely asymptomatic.',
    clinicalExamination: 'BP 124/76 mmHg, HR 74 bpm. Clear lungs, no oedema, NYHA Class I.',
    clinicalVignette: 'A 52-year-old asymptomatic woman receiving curative-intent doxorubicin for breast cancer undergoes surveillance echocardiography and biomarkers after cycle 3. Her LVEF remains preserved at 57%, but global longitudinal strain (GLS) has worsened from -21.0% at baseline to -17.0% (a 19% relative decline) and high-sensitivity troponin I has newly risen to 46 ng/L (URL <16 ng/L). According to the 2022 ESC Cardio-Oncology guidelines, how is this classified and managed?',
    investigations: [
      { label: 'Transthoracic Echo (3D & Strain)', value: 'LVEF 57% (baseline 62%), GLS -17.0% (baseline -21.0% -> 19% relative reduction)', abnormal: true },
      { label: 'Cardiac Biomarkers', value: 'hs-cTnI 46 ng/L (baseline 4 ng/L; newly elevated), NT-proBNP 165 ng/L', abnormal: true },
      { label: 'Clinical Status', value: 'Asymptomatic (NYHA Class I), BP 124/76 mmHg, HR 74 bpm', abnormal: false }
    ],
    options: [
      'Normal study because LVEF remains above 50%; no intervention or follow-up needed',
      'Severe CTRCD requiring permanent discontinuation of all breast cancer chemotherapy immediately',
      'Moderate-to-severe CTRCD requiring immediate ICD implantation',
      'Mild asymptomatic CTRCD; immediately switch to high-dose intravenous corticosteroid pulse therapy',
      'Mild asymptomatic CTRCD (LVEF >=50% with >15% relative GLS decline and new troponin rise); initiate cardioprotective ACE inhibitor/ARB and/or beta-blocker and CONTINUE curative anthracycline therapy with close cardio-oncology surveillance'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Under the universal IC-OS / ESC 2022 Cardio-Oncology CTRCD definitions, preserved LVEF (>=50%) accompanied by a NEW >15% relative reduction in GLS from baseline (here [21 - 17] / 21 = 19% relative drop) AND/OR a new rise in cardiac biomarkers (troponin/natriuretic peptides) defines MILD ASYMPTOMATIC CTRCD. Rather than halting potentially curative cancer treatment prematurely, ESC 2022 recommends initiating cardioprotective therapy (ACEi/ARB and/or beta-blocker, Class IIa) while CONTINUING anthracycline therapy under close repeat imaging/biomarker surveillance (whereas moderate asymptomatic CTRCD [LVEF 40-49% with >=10% drop] or severe CTRCD [LVEF <40%] requires interrupting anthracyclines and multidisciplinary oncology-cardiology review).',
    incorrectOptionExplanations: {
      '0': 'A 19% relative decline in GLS (>15% threshold) paired with troponin elevation is an early validated predictor of subsequent overt LVEF drop and heart failure, warranting proactive cardioprotection.',
      '1': 'Permanently stopping curative breast cancer chemotherapy for mild asymptomatic subclinical CTRCD (LVEF still 57%) compromises oncological survival unnecessarily.',
      '2': 'Severe asymptomatic CTRCD requires LVEF <40%, and primary prevention ICD is never indicated for LVEF 57%.',
      '3': 'High-dose corticosteroids are used for immune checkpoint inhibitor (ICI) myocarditis, NOT anthracycline cardiomyocyte oxidative injury.'
    },
    pathophysiology: 'Anthracyclines inhibit cardiac topoisomerase 2-beta and generate reactive oxygen species causing subendocardial longitudinal myofibrillar injury; because subendocardial longitudinal fibres fail earliest, GLS declines weeks before radial/circumferential compensation fails and LVEF drops.',
    clinicalReasoning: 'Master the exact ESC 2022 Asymptomatic CTRCD severity ladder: (1) MILD = LVEF >=50% + >15% relative GLS drop and/or biomarker rise -> start ACEi/ARB and/or beta-blocker, CONTINUE chemo + monitor closely; (2) MODERATE = LVEF drop >=10% to 40-49% (or <10% drop to 40-49% + GLS/biomarker) -> HOLD anthracycline (note contrast with trastuzumab where permissive continuation at 40-49% is allowed!), start HF GDMT, MDT review; (3) SEVERE = LVEF <40% -> STOP anthracycline + full HFrEF GDMT!',
    clinicalManagementImplications: 'Initiate ramipril/candesartan and/or carvedilol/bisoprolol (and consider dexrazoxane or liposomal doxorubicin if high cumulative dose >=250 mg/m2 in high-risk patients), repeat echo + GLS + troponin before cycle 4 and at 3 and 12 months post-chemotherapy.',
    examinationPearl: 'ESC 2022 Mild Asymptomatic Anthracycline CTRCD = LVEF >=50% + >15% RELATIVE GLS drop and/or new troponin rise -> Start ACEi/ARB and/or beta-blocker and CONTINUE curative chemotherapy with close monitoring!',
    commonExaminationTrap: 'Stopping curative anthracycline therapy for a >15% relative GLS drop when LVEF is still 57%, OR calculating absolute GLS drop (4%) instead of relative GLS drop (4/21 = 19%).',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'eacvi-ase-2015-strain-standardization', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'echo', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1196',
    batchId: 'phase-7a-batch-24',
    title: 'Antibiotic Prophylaxis Eligibility and Penicillin-Allergic Regimen in Infective Endocarditis (ESC 2023)',
    category: 'Infective endocarditis',
    subcategory: 'Infective endocarditis prevention and antibiotic prophylaxis',
    learningObjective: 'Identify high-risk patients requiring infective endocarditis prophylaxis for invasive dental procedures and apply the 2023 ESC update removing clindamycin in penicillin allergy.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '64-year-old man',
    medicalHistory: 'Underwent transfemoral TAVI 14 months ago for severe aortic stenosis. History of documented anaphylaxis (angioedema and hypotension) to amoxicillin 10 years ago. Scheduled for a molar dental extraction next week.',
    clinicalExamination: 'BP 126/74 mmHg, HR 68 bpm. Well-functioning TAVI prosthesis, poor dental hygiene around the affected molar.',
    clinicalVignette: 'A 64-year-old man who underwent transfemoral TAVI 14 months ago requires a dental molar extraction. He has a documented history of severe IgE-mediated anaphylaxis to penicillin/amoxicillin. According to the 2023 ESC Infective Endocarditis guidelines, is antibiotic prophylaxis indicated, and what is the preferred prophylactic regimen?',
    investigations: [
      { label: 'Valve History', value: 'Transcatheter aortic bioprosthetic valve (TAVI) implanted 14 months ago', abnormal: true },
      { label: 'Allergy History', value: 'Severe IgE-mediated anaphylaxis (angioedema/hypotension) to amoxicillin', abnormal: true }
    ],
    options: [
      'Prophylaxis IS Class I indicated (transcatheter prosthetic valve undergoing invasive dental extraction); give a single oral dose of azithromycin 500 mg (or clarithromycin 500 mg or doxycycline 100 mg) 30-60 minutes before the procedure, AVOIDING clindamycin',
      'Prophylaxis is NOT indicated because transcatheter valves (TAVI) do not require endocarditis prophylaxis after 6 months',
      'Prophylaxis IS indicated; give oral clindamycin 600 mg as the preferred first-line penicillin-allergic agent under ESC 2023',
      'Prophylaxis IS indicated; give oral cephalexin 2 g despite his history of severe IgE-mediated penicillin anaphylaxis',
      'Prophylaxis is indicated only for colonoscopy and cystoscopy, not for dental extractions'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Under the 2023 ESC Infective Endocarditis guidelines, patients with ANY prosthetic heart valve—explicitly including transcatheter-implanted valves (TAVI) and prosthetic ring repair material—are HIGH-RISK and have a Class I, Level B indication for antibiotic prophylaxis prior to invasive oro-dental procedures (extractions, gingival/periapical manipulation). Crucially, ESC 2023 REMOVED CLINDAMYCIN as an alternative for penicillin-allergic patients (Class III, due to high rates of Clostridioides difficile infection and adverse reactions) and instead recommends azithromycin 500 mg, clarithromycin 500 mg, or doxycycline 100 mg PO 30-60 minutes before the procedure (using cephalexin only for NON-anaphylactic penicillin allergy).',
    incorrectOptionExplanations: {
      '1': 'ALL surgical AND transcatheter prosthetic valves (TAVI, TPVR) carry lifelong high risk for IE and have a lifelong Class I indication for dental prophylaxis (the 6-month limit applies only to completely repaired congenital defects with prosthetic material and no residual shunt).',
      '2': 'A landmark change in ESC 2023 (and AHA 2021) is the explicit REMOVAL of clindamycin (Class III) for dental IE prophylaxis due to disproportionate C. difficile colitis and fatal adverse drug events.',
      '3': 'Cephalosporins (cephalexin/cefazolin) should NOT be given in patients with documented severe IgE-mediated anaphylaxis/angioedema to penicillins (reserved for non-severe, non-anaphylactic reactions).',
      '4': 'Routine antibiotic prophylaxis is NOT recommended (Class III) for uncomplicated gastrointestinal (colonoscopy/OGD) or genitourinary procedures unless active infection is present; invasive oro-dental procedures are the primary indication.'
    },
    pathophysiology: 'Oral viridans group streptococci enter the bloodstream during gingival/periapical manipulation and adhere to fibrin-platelet vegetations on non-endothelialised prosthetic valve frames and leaflets.',
    clinicalReasoning: 'Remember all three 2023 ESC IE Prophylaxis exam updates: (1) High-risk groups = ALL prosthetic valves (including TAVI/homografts/repair rings), prior IE, unrepaired cyanotic CHD / palliative shunts, repaired CHD with prosthetic material <6 mo or lifelong if residual shunt, AND VADs (Class IIa); (2) Procedures = invasive dental procedures ONLY (not routine endoscopy/bronchoscopy; and emphasis on daily oral hygiene/twice-yearly dentist checks!); (3) Drugs = Amoxicillin 2 g PO (first-line); severe penicillin allergy -> Azithromycin/Clarithromycin 500 mg or Doxycycline 100 mg (CLINDAMYCIN REMOVED — Class III!).',
    clinicalManagementImplications: 'Counsel every high-risk valve patient on meticulous twice-daily oral hygiene, regular 6-monthly dental reviews, avoiding body piercings/tattoos, and promptly evaluating any unexplained fever lasting >48 hours with blood cultures BEFORE starting empirical antibiotics.',
    examinationPearl: 'ESC 2023 IE Prophylaxis: TAVI = lifelong high-risk (Class I for dental extraction); CLINDAMYCIN is NO LONGER RECOMMENDED (Class III due to C. diff!) — in severe penicillin anaphylaxis use azithromycin/clarithromycin 500 mg or doxycycline 100 mg PO.',
    commonExaminationTrap: 'Prescribing clindamycin 600 mg for a penicillin-allergic patient (outdated pre-2021/2023 recommendation, now Class III!) or thinking TAVI does not require lifelong dental IE prophylaxis.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1197',
    batchId: 'phase-7a-batch-24',
    title: 'Emergency Management of Pause-Dependent Acquired Torsades de Pointes',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Malignant ventricular arrhythmias and QT emergencies',
    learningObjective: 'Manage recurrent pause-dependent acquired Torsades de Pointes using IV magnesium, electrolyte repletion, culprit drug cessation, and heart-rate acceleration rather than QT-prolonging antiarrhythmics.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '73-year-old woman',
    medicalHistory: 'Atrial fibrillation started on sotalol 160 mg twice daily 1 week ago; also received oral clarithromycin 3 days ago for pneumonia and furosemide for ankle oedema. Admitted after two syncopal episodes.',
    clinicalExamination: 'BP 108/64 mmHg between runs, HR 44 bpm (sinus bradycardia), alert between episodes.',
    clinicalVignette: 'A 73-year-old woman on sotalol, clarithromycin, and furosemide has recurrent self-terminating 10-second runs of polymorphic ventricular tachycardia with twisting QRS axis ("Torsades de Pointes") triggered by classic short-long-short R-on-T pauses. Baseline ECG shows sinus bradycardia at 44 bpm and a markedly prolonged QTc of 610 ms. Serum potassium is 2.9 mmol/L and serum magnesium is normal at 0.85 mmol/L. After stopping sotalol and clarithromycin, what is the most appropriate immediate management?',
    investigations: [
      { label: 'ECG / Telemetry', value: 'Sinus bradycardia 44 bpm, QTc 610 ms, prominent U waves, recurrent short-long-short pause-dependent Torsades de Pointes', abnormal: true },
      { label: 'Electrolytes', value: 'Serum K+ 2.9 mmol/L (low), serum Mg2+ 0.85 mmol/L (normal range), creatinine 118 umol/L', abnormal: true }
    ],
    options: [
      'Administer intravenous amiodarone 300 mg bolus followed by continuous amiodarone infusion',
      'Administer intravenous magnesium sulfate 2 g immediately (despite normal serum Mg2+), aggressively replete potassium to >=4.5 mmol/L, and increase heart rate to 90-110 bpm using temporary transvenous overdrive pacing or cautious IV isoproterenol infusion',
      'Withhold intravenous magnesium because serum magnesium is normal at 0.85 mmol/L, and give IV metoprolol 5 mg to slow heart rate further',
      'Administer intravenous procainamide 10 mg/kg to suppress ventricular ectopy',
      'Give intravenous adenosine 12 mg rapid bolus to terminate polymorphic VT'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Acquired pause-dependent Torsades de Pointes (TdP) requires four immediate targeted actions per ESC 2022 VA-SCD guidelines: (1) Immediate IV magnesium sulfate 2 g over 5-15 min (Class I—stabilises myocardial membranes and suppresses early afterdepolarisations REGARDLESS of normal serum Mg2+!); (2) Aggressive IV potassium repletion targeting K+ 4.5-5.0 mmol/L; (3) Stop all offending QT-prolonging drugs (sotalol, macrolides); (4) Shorten QT duration and eliminate pauses by RAISING HEART RATE to 90-110 bpm via temporary transvenous overdrive pacing (Class I) or cautious IV isoproterenol infusion (only in acquired pause-dependent TdP, NEVER congenital LQTS!). Immediate unsynchronised defibrillation is used if TdP becomes sustained/pulseless.',
    incorrectOptionExplanations: {
      '0': 'Amiodarone further prolongs repolarisation/QT interval and slows heart rate, worsening pause-dependent Torsades de Pointes—NEVER give amiodarone for LQTS-associated TdP!',
      '2': 'IV magnesium is effective even when serum Mg2+ is completely normal; conversely, IV metoprolol worsens bradycardia (44 bpm), lengthening the QT interval and triggering incessant pause-dependent TdP! (Beta-blockers treat CONGENITAL LQTS, whereas ACQUIRED bradycardia-dependent TdP needs HR ACCELERATION!).',
      '3': 'Procainamide is a Class IA antiarrhythmic that blocks IKr, markedly prolonging QTc and precipitating fatal incessant TdP.',
      '4': 'Adenosine acts on the AV node and has no role in ventricular Torsades de Pointes (and by causing transient bradycardic pauses can trigger worse TdP!).'
    },
    pathophysiology: 'Drug-induced hERG (IKr) potassium-channel blockade compounded by hypokalaemia and bradycardia prolongs action potential duration, enabling L-type calcium channel reactivation and early afterdepolarisations (EADs) during long pauses that initiate twisting polymorphic VT.',
    clinicalReasoning: 'Remember the golden distinction between CONGENITAL LQTS vs ACQUIRED TdP: Congenital LQTS (especially LQT1/LQT2) is adrenaline-triggered -> treat with BETA-BLOCKERS (nadolol) and AVOID isoproterenol; ACQUIRED drug/electrolyte TdP is BRADYCARDIA/PAUSE-DEPENDENT -> treat with IV MAGNESIUM (even if Mg normal!) + K+ >4.5 + OVERDRIVE PACING / ISOPROTERENOL (to raise HR to 90-110 bpm) and AVOID beta-blockers, amiodarone, procainamide, and sotalol!',
    clinicalManagementImplications: 'Correct underlying renal impairment (sotalol is renally cleared—major precipitant in elderly women!), monitor continuous ECG until QTc normalises <480 ms, and document sotalol/macrolide avoidance permanently.',
    examinationPearl: 'Acquired pause-dependent Torsades de Pointes (QTc >500 ms + bradycardia): IV Magnesium 2 g (EVEN IF Mg NORMAL!) + K+ >=4.5 mmol/L + stop culprit drugs + RAISE HR to 90-110 bpm (overdrive pacing / IV isoproterenol) — NEVER give amiodarone or beta-blockers!',
    commonExaminationTrap: 'Administering IV amiodarone for polymorphic VT without noticing QTc 610 ms, or withholding IV magnesium because serum magnesium is normal.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' }
    ],
    relatedModuleLinks: ['qbank', 'ecg', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1198',
    batchId: 'phase-7a-batch-24',
    title: 'Targeted Anticoagulation Reversal in Life-Threatening Direct Oral Anticoagulant Bleeding',
    category: 'Cardiovascular pharmacology',
    subcategory: 'Anticoagulant reversal and haemostasis',
    learningObjective: 'Select the specific mechanism-matched reversal agent for life-threatening bleeding associated with direct thrombin versus direct factor Xa inhibitors.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '77-year-old man',
    medicalHistory: 'Non-valvular atrial fibrillation taking dabigatran 150 mg twice daily. Fell down stairs 2 hours ago; last dabigatran dose taken 4 hours ago.',
    clinicalExamination: 'BP 154/86 mmHg, HR 88 bpm, GCS 11/15 with new left hemiparesis.',
    clinicalVignette: 'A 77-year-old man taking dabigatran 150 mg twice daily (last dose 4 hours ago) presents after head trauma with acute subdural haematoma and midline shift requiring urgent neurosurgical evacuation. Coagulation tests show a prolonged diluted thrombin time (dTT) and activated partial thromboplastin time (aPTT 58 seconds), confirming active dabigatran anticoagulation. What is the specific first-line reversal agent?',
    investigations: [
      { label: 'Non-Contrast CT Head', value: 'Acute 18 mm right subdural haematoma with 7 mm midline shift', abnormal: true },
      { label: 'Coagulation Profile', value: 'aPTT 58 s (prolonged), thrombin time >120 s (markedly prolonged), creatinine 112 umol/L', abnormal: true }
    ],
    options: [
      'Intravenous vitamin K 10 mg plus fresh frozen plasma (FFP)',
      'Intravenous protamine sulfate 50 mg slow bolus',
      'Intravenous idarucizumab 5 g (two consecutive 2.5 g boluses/infusions)',
      'Intravenous andexanet alfa bolus followed by 2-hour infusion',
      'Oral activated charcoal alone because dabigatran cannot be reversed pharmacologically'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Idarucizumab is a humanised monoclonal antibody fragment (Fab) that binds free and thrombin-bound dabigatran with ~350-fold higher affinity than thrombin itself, producing immediate, complete, and sustained reversal of dabigatran anticoagulation within minutes (RE-VERSE AD trial; Class I recommendation in ESC 2024 AF and ACC/AHA 2023 AF guidelines for life-threatening bleeding or urgent surgery). Standard fixed dosing is 5 g IV administered as two consecutive 2.5 g vials.',
    incorrectOptionExplanations: {
      '0': 'Vitamin K and fresh frozen plasma reverse vitamin K antagonists (warfarin) only and have ZERO effect on direct thrombin inhibitors like dabigatran.',
      '1': 'Protamine reverses unfractionated heparin (and partially LMWH) and has zero activity against dabigatran or factor Xa inhibitors.',
      '3': 'Andexanet alfa is a recombinant modified factor Xa decoy protein specific for direct FACTOR Xa inhibitors (apixaban and rivaroxaban, ANNEXA-4/ANNEXA-I)—it has zero effect on the direct thrombin inhibitor dabigatran!',
      '4': 'Activated charcoal is only a helpful adjunct if dabigatran was ingested within 2 hours (here 4 hours ago) and NEVER replaces specific immediate reversal with idarucizumab in acute intracranial haemorrhage.'
    },
    pathophysiology: 'Dabigatran directly and reversibly inhibits factor IIa (thrombin), markedly prolonging thrombin time (TT/dTT) and moderately prolonging aPTT; idarucizumab binds dabigatran in a 1:1 stoichiometric complex that is rapidly cleared renally without intrinsic prothrombotic activity.',
    clinicalReasoning: 'Memorise the exact DOAC reversal table for exams: (1) Dabigatran (direct IIa inhibitor; sensitive test = thrombin time/dTT) -> IDARUCIZUMAB 5 g IV (or haemodialysis if unavailable, since dabigatran is ~60% dialysable!); (2) Apixaban / Rivaroxaban (direct Xa inhibitors; sensitive test = anti-Xa assay) -> ANDEXANET ALFA (note ~10% thrombotic risk in ANNEXA-I) OR 4-factor Prothrombin Complex Concentrate (4F-PCC, 25-50 U/kg) when andexanet is unavailable; (3) Warfarin -> 4F-PCC + IV Vitamin K 10 mg (faster and safer than FFP!).',
    clinicalManagementImplications: 'Administer idarucizumab 5 g IV immediately without waiting for quantitative dabigatran levels, coordinate urgent neurosurgical decompression, and note that dabigatran can be safely re-initiated or switched only after multidisciplinary bleeding-vs-thrombosis reassessment.',
    examinationPearl: 'DOAC reversal: Dabigatran (IIa) -> IDARUCIZUMAB 5 g IV (and dialysable!); Apixaban/Rivaroxaban (Xa) -> ANDEXANET ALFA or 4-factor PCC (NOT dialysable!); Warfarin -> 4F-PCC + IV Vitamin K.',
    commonExaminationTrap: 'Selecting andexanet alfa for dabigatran reversal or giving vitamin K/FFP for a DOAC-associated intracranial haemorrhage.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2023-af', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1199',
    batchId: 'phase-7a-batch-24',
    title: 'Pulmonary Artery Pulsatility Index (PAPi) Calculation in Acute Right Ventricular Cardiogenic Shock',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Invasive right ventricular haemodynamic profiling',
    learningObjective: 'Calculate and interpret the Pulmonary Artery Pulsatility Index (PAPi) to diagnose severe right ventricular systolic failure in cardiogenic shock.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 100,
    patientDemographics: '65-year-old man',
    medicalHistory: 'Admitted 10 hours ago with proximal right coronary artery occlusion causing inferior-RV STEMI; underwent primary PCI (TIMI 3 flow restored). Remains hypotensive and oliguric despite noradrenaline and cautious fluid challenges.',
    clinicalExamination: 'BP 84/54 mmHg, HR 102 bpm. Markedly distended neck veins (JVP to earlobes) with positive Kussmaul sign, clear lung fields, cool extremities.',
    clinicalVignette: 'A 65-year-old man with inferior-RV STEMI remains in cardiogenic shock 10 hours post-PCI. A pulmonary artery catheter is inserted to guide vasoactive and mechanical circulatory support. Invasive readings show: right atrial pressure (RAP) 18 mmHg, pulmonary artery pressure 30/18 mmHg (mPAP 22 mmHg), PAWP 12 mmHg, and Fick cardiac index 1.7 L/min/m2. What are his calculated Pulmonary Artery Pulsatility Index (PAPi) and RAP/PAWP ratio, and what do they signify?',
    investigations: [
      { label: 'Pulmonary Artery Pressure', value: 'PASP 30 mmHg, PADP 18 mmHg, mPAP 22 mmHg (PA pulse pressure = 12 mmHg)', abnormal: true },
      { label: 'Filling Pressures', value: 'RAP 18 mmHg, PAWP 12 mmHg', abnormal: true },
      { label: 'Cardiac Index', value: '1.7 L/min/m2 (Fick)', abnormal: true }
    ],
    options: [
      'PAPi = 1.67 and RAP/PAWP = 0.67 -> Isolated left ventricular failure with preserved RV contractility',
      'PAPi = 2.67 and RAP/PAWP = 0.50 -> Normal RV haemodynamics; escalate aggressive intravenous crystalloid boluses',
      'PAPi = 1.22 and RAP/PAWP = 1.00 -> Mild volume depletion requiring 3 L rapid normal saline',
      'PAPi = 0.67 and RAP/PAWP = 1.50 -> Severe predominant right ventricular systolic failure (PAPi <0.90 and RAP/PAWP >0.86), warranting cautious preload optimisation (avoiding further fluid overload at RAP 18 mmHg), inotropes/inhaled pulmonary vasodilators, and evaluation for temporary right ventricular MCS',
      'PAPi = 0.33 -> Severe pre-capillary pulmonary arterial hypertension requiring immediate beta-blocker loading'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Pulmonary Artery Pulsatility Index is calculated as PAPi = (PASP - PADP) / RAP = (30 - 18) / 18 = 12 / 18 = 0.67, and the RAP/PAWP ratio = 18 / 12 = 1.50. In acute myocardial infarction cardiogenic shock, a PAPi <0.90 (and RAP/PAWP >0.86) has high sensitivity and specificity for SEVERE RIGHT VENTRICULAR SYSTOLIC FAILURE requiring RV-directed support (avoiding excessive further volume loading once RAP exceeds ~12-15 mmHg since overdistension shifts the septum leftward and collapses LV filling, maintaining sinus rhythm/AV synchrony, reducing RV afterload with inhaled nitric oxide/epoprostenol, supporting contractility with dobutamine/milrinone + noradrenaline/vasopressin, and considering temporary percutaneous RVAD such as Impella RP or ProtekDuo if refractory).',
    incorrectOptionExplanations: {
      '0': 'This inverts the RAP/PAWP ratio and miscalculates PAPi using PASP/RAP (30/18 = 1.67) instead of PA PULSE pressure (PASP - PADP) / RAP.',
      '1': 'This uses (PASP + PADP)/RAP instead of (PASP - PADP)/RAP; giving aggressive crystalloids at RAP 18 mmHg will fatally worsen ventricular interdependence and cardiogenic shock.',
      '2': 'This uses mPAP/RAP (22/18 = 1.22) rather than PA pulse pressure / RAP; at RAP 18 mmHg, the RV is already severely overfilled, not volume depleted.',
      '4': 'PAPi is 0.67 (not 0.33), mPAP is only 22 mmHg (mild), and beta-blocker loading in acute RV cardiogenic shock is lethal.'
    },
    pathophysiology: 'PA pulse pressure (PASP - PADP) reflects right ventricular systolic stroke work against pulmonary compliance, whereas RAP reflects right ventricular preload/congestion; when the failing ischaemic RV cannot generate forward pulse pressure despite high filling pressure (RAP 18 mmHg), PAPi collapses below 0.90.',
    clinicalReasoning: 'Remember the two critical PAPi cut-offs for board examinations: (1) In acute MI cardiogenic shock, PAPi <0.90 predicts severe RV failure and mortality; (2) In pre-LVAD assessment, PAPi <1.85 predicts severe post-LVAD right ventricular failure! Also remember the "RV preload sweet spot": once RAP reaches >=15-18 mmHg, further saline boluses HURT by bowing the interventricular septum into the LV—switch to decongestion/inotropes/RV unloading instead!',
    clinicalManagementImplications: 'Avoid nitrates and further blind saline boluses at RAP 18 mmHg, preserve AV synchrony (pace atrially/sequentially if bradycardia or heart block develops), maintain systemic MAP with noradrenaline/vasopressin (to preserve RCA perfusion pressure), and activate the shock team early for percutaneous RVAD if lactate rises.',
    examinationPearl: 'PAPi = (PASP - PADP) / RAP. Severe RV failure thresholds: PAPi <0.90 in AMI cardiogenic shock (and RAP/PAWP >0.86); PAPi <1.85 predicts post-LVAD RV failure. STOP fluid boluses once RAP >=15 mmHg!',
    commonExaminationTrap: 'Using mPAP or PASP alone in the numerator instead of (PASP - PADP), or blindly giving more IV fluids to an RV MI patient whose RAP is already 18 mmHg.',
    guidelineIds: [
      { id: 'scai-2022-shock-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-2017-cardiogenic-shock-statement', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
      { id: 'ishlt-2023-mcs-guidelines', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['qbank', 'haemodynamics', 'calculators', 'cases']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1200',
    batchId: 'phase-7a-batch-24',
    title: 'Cardiac Power Output (CPO) Calculation and Prognostication in Cardiogenic Shock',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Invasive cardiogenic shock haemodynamics (SHOCK trial)',
    learningObjective: 'Calculate Cardiac Power Output (CPO) from invasive mean arterial pressure and cardiac output and interpret its strong prognostic threshold in cardiogenic shock.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 95,
    patientDemographics: '64-year-old woman',
    medicalHistory: 'Admitted with acute anterior STEMI complicated by cardiogenic shock (SCAI Stage C-D) despite culprit proximal LAD PCI 3 hours ago. Receiving noradrenaline 0.25 ug/kg/min and dobutamine 5 ug/kg/min.',
    clinicalExamination: 'BP 86/50 mmHg (MAP 62 mmHg), HR 108 bpm, cool extremities, urine output 18 mL/h.',
    clinicalVignette: 'A 64-year-old woman with post-STEMI cardiogenic shock undergoes pulmonary artery catheterisation on noradrenaline and dobutamine. Measured haemodynamics are: arterial blood pressure 86/50 mmHg (mean arterial pressure 62 mmHg), thermodilution cardiac output 3.2 L/min (BSA 1.75 m2, cardiac index 1.83 L/min/m2), PAWP 25 mmHg, and RAP 11 mmHg. What is her Cardiac Power Output (CPO), and what is its prognostic significance according to the SHOCK trial registry and SCAI shock guidelines?',
    investigations: [
      { label: 'Arterial Pressure', value: 'BP 86/50 mmHg, MAP 62 mmHg', abnormal: true },
      { label: 'Cardiac Output & Index', value: 'CO 3.2 L/min, CI 1.83 L/min/m2 (BSA 1.75 m2)', abnormal: true },
      { label: 'Filling Pressures', value: 'PAWP 25 mmHg, RAP 11 mmHg', abnormal: true }
    ],
    options: [
      'CPO = 1.15 W -> Normal cardiac hydraulic power predicting >95% hospital survival',
      'CPO = 0.85 W -> Borderline compensated output with low in-hospital mortality',
      'CPO = 0.62 W -> Above the high-risk 0.60 W cut-off, so vasoactive escalation is unnecessary',
      'CPO = 0.25 W -> Invalid because CPO requires systemic vascular resistance in the denominator',
      'CPO = 0.44 W -> Severely depressed (<0.60 W threshold), representing the single strongest independent haemodynamic predictor of in-hospital mortality in cardiogenic shock and signalling urgent need for multidisciplinary shock team escalation/MCS consideration'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Cardiac Power Output (CPO) integrates both pressure generation (MAP) and blood flow (CO) into total hydraulic pumping power in Watts: CPO = (MAP * CO) / 451 = (62 * 3.2) / 451 = 198.4 / 451 = 0.44 Watts (normal resting CPO is ~0.9-1.0 W). In the landmark SHOCK trial haemodynamic analysis (Fincke et al., JACC 2004), CPO was the SINGLE STRONGEST independent haemodynamic correlate of in-hospital mortality in cardiogenic shock—with CPO <=0.53-0.60 W identifying extreme mortality risk (~55-60%) and serving as a core trigger in modern shock-team algorithms (e.g., National Cardiogenic Shock Initiative) for rapid haemodynamic optimisation and consideration of temporary mechanical circulatory support.',
    incorrectOptionExplanations: {
      '0': '1.15 W is a normal/supra-normal resting CPO and does not match (62 * 3.2) / 451 = 0.44 W.',
      '1': '0.85 W overestimates CPO by nearly double (e.g., forgetting to use MAP and instead using systolic BP or misdividing).',
      '2': '0.62 W reflects dividing by ~320 instead of 451; true CPO is 0.44 W, well below the critical 0.60 W threshold.',
      '3': 'CPO equals (MAP * CO) / 451 (where 451 converts mmHg * L/min into Joules/second = Watts) and does NOT use SVR in the denominator; note Cardiac Power Index (CPI) = (MAP * CI) / 451 = 0.25 W/m2 (also severely depressed <0.33 W/m2!).'
    },
    pathophysiology: 'Hydraulic power equals pressure multiplied by flow; isolated cardiac index or blood pressure alone can mislead (e.g., heavy vasopressors raising MAP while slashing CO, or vasodilators raising CO while collapsing MAP), whereas CPO captures true net mechanical energy delivered by the failing heart to perfuse vital organs.',
    clinicalReasoning: 'Keep the two sister cardiogenic shock formulas crystal clear: (1) CPO = (MAP * CO) / 451 -> critical threshold <0.60 W (and <=0.53 W in SHOCK); (2) Cardiac Power Index (CPI) = (MAP * CI) / 451 -> critical threshold <0.33 W/m2. Pair CPO (<0.60 W = LV hydraulic failure) with PAPi (<0.90 = RV failure) and PAWP (>15-18 mmHg = LV congestion) to phenotype every shock patient completely!',
    clinicalManagementImplications: 'Track serial CPO, PAPi, lactate clearance, and urine output every 1-2 hours; persistent CPO <0.60 W with PAWP 25 mmHg and preserved RV function (PAPi >1.0) in a non-comatose STEMI-CS patient warrants urgent shock team evaluation for temporary LV unloading.',
    examinationPearl: 'Cardiac Power Output formula: CPO (Watts) = (MAP x CO) / 451! CPO <0.60 W (or <=0.53 W in SHOCK) is the single strongest haemodynamic predictor of in-hospital mortality in cardiogenic shock.',
    commonExaminationTrap: 'Confusing Cardiac Power Output (CPO = 0.44 W, using CO) with Cardiac Power Index (CPI = 0.25 W/m2, using CI) or using systolic BP instead of MAP in the formula.',
    guidelineIds: [
      { id: 'scai-2022-shock-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-2017-cardiogenic-shock-statement', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' }
    ],
    trialIds: ['study-shock-1999'],
    relatedModuleLinks: ['qbank', 'haemodynamics', 'calculators', 'trials']
  })
];
