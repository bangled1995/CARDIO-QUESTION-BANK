import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const BATCH_35D_QUESTIONS: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1739',
    batchId: 'phase-7a-batch-35',
    title: 'Indications and pulmonary vascular resistance limits for percutaneous closure of ostium secundum atrial septal defect',
    category: 'Adult congenital heart disease',
    subcategory: 'Atrial septal defects and left-to-right shunts',
    learningObjective: 'Apply Class I criteria for percutaneous ostium secundum ASD closure (RV volume overload, PVR <3 WU, suitable rims) and recognise the PVR >=5 WU contraindication.',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '36-year-old woman',
    medicalHistory: 'Mild progressive exertional dyspnoea and palpitations; wide fixed splitting of S2 noted on routine examination.',
    clinicalExamination: 'BP 118/72 mmHg, HR 72 bpm, SpO2 98% on room air, grade 2/6 pulmonary flow systolic murmur, fixed widely split S2.',
    clinicalVignette: 'Transoesophageal echocardiography demonstrates an isolated 22 mm central ostium secundum atrial septal defect with generous (>7 mm) circumferential tissue rims, moderate right ventricular dilatation (RV volume overload), and left-to-right shunting (Qp:Qs = 2.3 on CMR). Right heart catheterisation shows mPAP 24 mmHg, PAWP 9 mmHg, and pulmonary vascular resistance of 1.6 Wood units.',
    investigations: [
      { label: 'Transoesophageal echocardiography', value: '22 mm central ostium secundum ASD with adequate rims (>7 mm); moderate RV volume overload', abnormal: true },
      { label: 'CMR shunt & RHC PVR', value: 'Qp:Qs = 2.3 (left-to-right); mPAP 24 mmHg, PVR 1.6 WU (<3 WU)', abnormal: true }
    ],
    options: [
      'Observe conservatively until right-to-left shunt reversal and cyanosis appear',
      'Perform open surgical median sternotomy patch closure as first-line over transcatheter closure despite adequate rims',
      'Withhold ASD closure because a PVR of 1.6 Wood units indicates irreversible Eisenmenger physiology',
      'Perform percutaneous transcatheter ASD device closure (Class I, Level B), which is the first-line treatment for ostium secundum ASD with RV volume overload, Qp:Qs >1.5, PVR <3 WU, and suitable septal rims',
      'Start lifelong macitentan plus tadalafil instead of closing the septal defect'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Per ESC 2020 and AHA/ACC 2018 ACHD guidelines, adults with an atrial septal defect demonstrating right ventricular volume overload (typically Qp:Qs >1.5) and low pulmonary vascular resistance (PVR <3 Wood units; ESC Class I) should undergo defect closure regardless of symptoms to prevent progressive RV failure, atrial arrhythmias, and late pulmonary hypertension. For an ostium secundum ASD with stretched diameter <38 mm and adequate septal rims (>=5 mm, except retro-aortic rim which can be deficient), percutaneous transcatheter device closure is the Class I first-line modality of choice (whereas primum, sinus venosus, and coronary sinus ASDs require surgical repair). Conversely, ASD closure is strictly CONTRAINDICATED (Class III Harm) in Eisenmenger physiology or severe pulmonary vascular disease with PVR >=5 WU unresponsive to PAH therapy.',
    incorrectOptionExplanations: {
      '0': 'Waiting until right-to-left Eisenmenger shunt reversal occurs makes ASD closure permanently contraindicated and lethal.',
      '1': 'Percutaneous transcatheter device closure achieves >98% closure with minimal morbidity and is Class I preferred over open sternotomy for suitable secundum ASDs.',
      '2': 'A PVR of 1.6 Wood units is completely normal (<2–3 WU) and confirms low-resistance hyperdynamic pulmonary flow — ideal for safe closure.',
      '4': 'Pulmonary vasodilators are unnecessary when PVR is normal (1.6 WU) and do not correct the mechanical left-to-right volume shunt.'
    },
    pathophysiology: 'Left-to-right atrial shunting increases pulmonary blood flow >2-fold (Qp:Qs 2.3), driving diastolic RV/RA volume overload, fixed S2 splitting (eliminating respiratory variation in RV filling), and long-term atrial stretch predisposing to AF/flutter.',
    clinicalReasoning: 'Central 22 mm ostium secundum ASD + generous rims + RV volume overload + Qp:Qs 2.3 + PVR 1.6 WU (<3 WU) = textbook Class I indication for percutaneous transcatheter device closure.',
    clinicalManagementImplications: 'In older adults (>60 years) with concomitant LV diastolic dysfunction (HFpEF), perform temporary balloon test occlusion of the ASD while measuring LA/LVEDP before permanent closure to ensure closure will not unmask flash pulmonary oedema.',
    examinationPearl: 'Secundum ASD + RV volume overload + PVR <3 WU + adequate rims = Class I percutaneous device closure! Primum/sinus venosus/coronary sinus ASD = surgery; PVR >=5 WU (Eisenmenger) = Class III HARM to close!',
    commonExaminationTrap: 'Confusing mild hyperdynamic mPAP elevation (24 mmHg with normal PVR 1.6 WU) with Eisenmenger contraindication, or sending a central secundum ASD straight to sternotomy.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['echo', 'haemodynamics', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1740',
    batchId: 'phase-7a-batch-35',
    title: 'Ebstein anomaly: apical tricuspid leaflet displacement, accessory pathways (WPW), and Cone surgical reconstruction',
    category: 'Adult congenital heart disease',
    subcategory: 'Congenital tricuspid valve malformations',
    learningObjective: 'Diagnose Ebstein anomaly from >=8 mm/m2 apical displacement of the septal tricuspid leaflet, recognise its strong association with right-sided accessory pathways (WPW), and select surgical Cone repair.',
    difficulty: 'Advanced',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '28-year-old man',
    medicalHistory: 'Recurrent rapid palpitations and progressive exertional fatigue with mild duskiness on exertion; mother took lithium during the first trimester of pregnancy.',
    clinicalExamination: 'Mildly cyanotic on exercise (SpO2 91%), loud widely split S1 ("sail sound"), grade 3/6 pansystolic murmur louder on inspiration, normal jugular venous pressure paradoxically softened by a huge compliant right atrium.',
    clinicalVignette: 'Chest radiograph shows a massive globular "box-shaped" cardiac silhouette with diminished pulmonary vascular markings. Surface 12-lead ECG reveals tall peaked "Himalayan" P waves, right bundle branch block, and a short PR interval with a right-sided delta wave (Wolff-Parkinson-White pattern). Echocardiography demonstrates failure of delamination of the septal and posterior tricuspid leaflets with apical displacement of the septal tricuspid leaflet hinge point by 18 mm/m2 relative to the anterior mitral leaflet, a large "atrialised" right ventricular chamber, severe tricuspid regurgitation, and a right-to-left shunting PFO.',
    investigations: [
      { label: 'Echocardiography', value: 'Apical displacement of septal tricuspid leaflet by 18 mm/m2 (diagnostic >=8 mm/m2), elongated sail-like anterior leaflet, atrialised RV, severe TR + PFO', abnormal: true },
      { label: '12-lead ECG', value: 'Tall "Himalayan" P waves, RBBB, and right-sided WPW accessory pathway delta wave', abnormal: true },
      { label: 'Chest radiograph', value: 'Huge globular "box-shaped" cardiomegaly with oligaemic lung fields', abnormal: true }
    ],
    options: [
      'Arrhythmogenic right ventricular cardiomyopathy (ARVC)',
      'Carcinoid tricuspid heart disease requiring urgent somatostatin analogue therapy',
      'Isolated congenitally corrected transposition of the great arteries (ccTGA)',
      'Ostium primum atrioventricular septal defect requiring urgent percutaneous device closure',
      'Ebstein anomaly of the tricuspid valve — perform electrophysiology study and catheter ablation of the right-sided accessory pathway(s) (present in ~15–20% of Ebstein patients, often multiple!) alongside specialist ACHD surgical evaluation for Cone tricuspid valve reconstruction and PFO closure'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Ebstein anomaly is caused by failure of embryonic delamination of the septal and posterior tricuspid valve leaflets from the RV myocardium (classically associated with maternal first-trimester lithium exposure), diagnosed on echocardiography by apical displacement of the septal tricuspid leaflet >=8 mm/m2 (here 18 mm/m2) relative to the anterior mitral hinge point. This divides the RV into a thin "atrialised" proximal chamber and a small functional distal RV, producing severe TR, a huge compliant right atrium ("Himalayan" P waves, "box-shaped" CXR), and PFO right-to-left cyanosis. Critically, ~15–20% of Ebstein patients harbour right-sided (frequently multiple!) WPW accessory pathways due to disrupted tricuspid annular insulation — making pre-operative EPS/ablation and specialist ACHD surgical Cone reconstruction (the modern gold-standard repair using native delaminated leaflet tissue to create a 360-degree functional cone valve) the cornerstone of management.',
    incorrectOptionExplanations: {
      '0': 'ARVC causes fibrofatty RV wall thinning, epsilon waves, and VT without 18 mm/m2 apical displacement of the septal tricuspid leaflet or WPW.',
      '1': 'Carcinoid disease causes thick, fibrotic, retracted fixed tricuspid leaflets in normal annular position (no apical leaflet displacement or atrialised RV).',
      '2': 'Although ccTGA can have Ebstein-like left-sided systemic tricuspid malformation, here the lesion is the right-sided tricuspid valve with classic right atrial dilatation, right-sided WPW, and box-shaped CXR.',
      '3': 'Ostium primum ASD has a common AV valve plane (ZERO apical displacement between mitral and tricuspid valves) rather than marked apical displacement.'
    },
    pathophysiology: 'Apical displacement of the functional tricuspid orifice shrinks the effective pumping RV while incorporating the thin atrialised RV into the right atrium; right atrial stretch and disrupted right AV fibrous ring insulation promote both atrial arrhythmias and right-sided accessory pathways.',
    clinicalReasoning: 'Maternal lithium + >=8 mm/m2 septal tricuspid apical displacement + sail sound + Himalayan P waves + box-shaped CXR + right-sided WPW = Ebstein anomaly -> EPS/ablation of accessory pathway(s) + ACHD surgical Cone reconstruction + PFO closure.',
    clinicalManagementImplications: 'If functional RV is extremely small/dysfunctional during surgical repair, a concomitant bidirectional cavopulmonary shunt (1.5-ventricle Glenn repair) unloads the small RV effectively.',
    examinationPearl: 'Ebstein anomaly hallmarks: septal tricuspid leaflet apical displacement >=8 mm/m2 + atrialised RV + Himalayan P waves + "box-shaped" CXR + ~15–20% right-sided WPW accessory pathways -> EPS ablation + Cone repair!',
    commonExaminationTrap: 'Overlooking multiple right-sided WPW accessory pathways prior to surgical Cone repair, or forgetting the >=8 mm/m2 diagnostic echo threshold.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['echo', 'ecg', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1741',
    batchId: 'phase-7a-batch-35',
    title: 'Diagnosis and adjunctive corticosteroid therapy in tuberculous pericarditis (IMPI trial)',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Infectious pericardial disease',
    learningObjective: 'Diagnose tuberculous pericarditis using elevated pericardial fluid adenosine deaminase (ADA >40 U/L) / IFN-gamma and recognise the role of standard RIPE therapy plus adjunctive corticosteroids in HIV-negative patients to reduce progression to constrictive pericarditis.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '39-year-old man (HIV-negative)',
    medicalHistory: 'Recently migrated from a high-TB-endemic region; 6 weeks of night sweats, 7 kg weight loss, low-grade fevers, and progressive dyspnoea.',
    clinicalExamination: 'BP 104/68 mmHg with 16 mmHg pulsus paradoxus, HR 106 bpm, JVP +8 cm, muffled heart sounds.',
    clinicalVignette: 'Urgent pericardiocentesis drains 650 mL of straw-coloured, blood-tinged exudative pericardial fluid with a predominantly lymphocytic cell count (88% lymphocytes), markedly elevated pericardial fluid adenosine deaminase (ADA) of 82 U/L (diagnostic cutoff >40 U/L), and positive unstimulated interferon-gamma. Acid-fast smear is negative (culture pending), and HIV serology is negative.',
    investigations: [
      { label: 'Pericardial fluid analysis', value: 'Lymphocytic exudate (88% lymphocytes), ADA 82 U/L (>40 U/L highly sensitive/specific), elevated unstimulated IFN-gamma', abnormal: true },
      { label: 'HIV serology', value: 'Negative', abnormal: false }
    ],
    options: [
      'Initiate standard 6-month four-drug anti-tuberculous chemotherapy (rifampicin, isoniazid, pyrazinamide, ethambutol) IMMEDIATELY alongside adjunctive tapering oral corticosteroids (e.g. prednisolone) in this HIV-negative patient to significantly reduce progression to constrictive pericarditis (IMPI trial / ESC 2025 Class IIa)',
      'Withhold anti-tuberculous therapy for 6 weeks until liquid mycobacterial culture turns positive because negative AFB smear rules out TB pericarditis',
      'Treat with ibuprofen plus colchicine monotherapy alone and avoid rifampicin',
      'Proceed directly to emergent surgical total pericardiectomy on Day 1 before starting anti-TB drugs',
      'Initiate adjunctive high-dose corticosteroids without anti-tuberculous antibiotics'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Tuberculous pericarditis is the #1 cause of pericarditis and constrictive pericarditis globally in endemic regions. Because pericardial fluid AFB smear sensitivity is low (<20–40%), a lymphocytic exudate with elevated pericardial fluid adenosine deaminase (ADA >40 U/L; sensitivity ~88%, specificity ~83%) and/or elevated unstimulated IFN-gamma or Xpert MTB/RIF establishes probable/definite TB pericarditis warranting immediate standard 4-drug RIPE anti-TB chemotherapy (2 months RIPE + 4 months RI). In the landmark IMPI trial (n=1,400), adjunctive tapering oral prednisolone for 6 weeks significantly reduced the incidence of constrictive pericarditis by 44% (4.4% vs 7.8%) and hospitalisations — though it increased HIV-associated malignancy (Kaposi sarcoma) in HIV-positive patients! Therefore, ESC 2025 guidelines endorse adjunctive corticosteroids specifically in HIV-NEGATIVE TB pericarditis (Class IIa) while avoiding/restricting steroids in HIV-positive patients unless severe tamponade/constriction outweighs risk.',
    incorrectOptionExplanations: {
      '1': 'Pericardial fluid AFB smear is notoriously insensitive (~10–40%); delaying RIPE for 6 weeks while awaiting culture leads to fatal tamponade or dense calcific constriction.',
      '2': 'NSAID/colchicine monotherapy fails to eradicate Mycobacterium tuberculosis (and colchicine alone did NOT prevent constriction in TB pericarditis).',
      '3': 'Surgical pericardiectomy is reserved ONLY if chronic constrictive pericarditis persists after 4–8 weeks of anti-TB chemotherapy despite clinical improvement.',
      '4': 'Giving corticosteroids without active anti-TB drugs causes fulminant disseminated miliary tuberculosis.'
    },
    pathophysiology: 'Mycobacterial cell-wall antigens provoke an intense Th1 granulomatous delayed-type hypersensitivity reaction in the pericardial space (releasing lymphocyte-derived ADA and IFN-gamma) that heals with dense dystrophic pericardial fibrosis and calcification unless blunted by RIPE plus adjunctive steroids.',
    clinicalReasoning: 'TB-endemic origin + B-symptoms + lymphocytic pericardial exudate + ADA 82 U/L (>40) + HIV-negative = TB pericarditis -> start RIPE x 6 months immediately + adjunctive oral prednisolone (IMPI reduced constriction by 44% without HIV Kaposi risk).',
    clinicalManagementImplications: 'Monitor closely by serial echocardiography/CMR for effusive-constrictive physiology; if persistent symptomatic constriction fails to resolve after 6–8 weeks of anti-TB therapy, refer for surgical pericardiectomy.',
    examinationPearl: 'TB pericarditis diagnosis: lymphocytic exudate + ADA >40 U/L (AFB smear is usually negative!). Treatment: 6-month RIPE + adjunctive prednisolone in HIV-NEGATIVE patients (IMPI cut constriction 44%; avoid routine steroids in HIV+ due to Kaposi sarcoma!).',
    commonExaminationTrap: 'Waiting for positive AFB smear/culture before starting RIPE, or forgetting the IMPI trial HIV-negative vs HIV-positive distinction for adjunctive corticosteroids.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1742',
    batchId: 'phase-7a-batch-35',
    title: 'Sex-specific diameter thresholds for elective repair of asymptomatic infrarenal abdominal aortic aneurysm',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Abdominal aortic aneurysm surveillance and repair',
    learningObjective: 'Apply ESC 2024 sex-specific elective repair diameter thresholds for asymptomatic infrarenal AAA (>=55 mm in men, >=50 mm in women) and prioritise smoking cessation as the primary modifier of aneurysm growth.',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '68-year-old woman',
    medicalHistory: 'Current smoker (30 pack-years) with hypertension and hyperlipidaemia; asymptomatic infrarenal abdominal aortic aneurysm detected incidentally on abdominal ultrasound 2 years ago.',
    clinicalExamination: 'BP 134/78 mmHg, non-tender pulsatile mid-abdominal mass, intact bilateral femoral and pedal pulses.',
    clinicalVignette: 'Repeat thin-slice CT angiography confirms an asymptomatic fusiform infrarenal abdominal aortic aneurysm measuring 52 mm in maximal outer-to-outer orthogonal diameter (grown from 46 mm 12 months ago) with favourable anatomy for either endovascular aneurysm repair (EVAR) or open surgical repair.',
    investigations: [
      { label: 'CT aortography maximal diameter', value: '52 mm infrarenal AAA in a woman (grew +6 mm in 12 months)', abnormal: true },
      { label: 'Symptoms & anatomy', value: 'Completely asymptomatic; favourable infrarenal neck for EVAR or open repair', abnormal: false }
    ],
    options: [
      'Defer elective repair until the aneurysm reaches 60 mm because women have lower rupture risk than men at identical diameters',
      'Refer for elective AAA repair (EVAR or open surgical repair based on anatomy, life expectancy, and multidisciplinary discussion) NOW — because ESC 2024 PAAD guidelines set the elective repair threshold at >=50 mm in women (vs >=55 mm in men) given a 3–4-fold higher rupture risk at smaller diameters in women — alongside urgent smoking cessation and statin/BP optimisation',
      'Prescribe oral doxycycline monotherapy to shrink the 52 mm aneurysm back below 40 mm',
      'Recommend immediate emergent night-time laparotomy despite completely asymptomatic non-tender presentation',
      'Advise that smoking cessation has no effect on aneurysm expansion once diameter exceeds 40 mm'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Because women have smaller baseline healthy aortic diameters, an identical 52 mm aneurysm represents greater relative wall-stress expansion and carries a 3- to 4-fold higher rupture risk than in men! Accordingly, ESC 2024 PAAD guidelines recommend elective infrarenal AAA repair at maximal diameter >=55 mm in men (Class I) and >=50 mm in women (Class I/IIa) — OR earlier if rapid expansion (>=10 mm/year or >=5 mm in 6 months) or any aneurysm-related pain/embolisation occurs. Furthermore, smoking is the SINGLE STRONGEST modifiable driver of AAA growth and rupture (~2x faster expansion), making smoking cessation plus intensive statin/BP control mandatory.',
    incorrectOptionExplanations: {
      '0': 'Women have a 3–4x HIGHER (not lower!) rupture risk than men at the same absolute diameter, lowering their elective repair cutoff to >=50 mm.',
      '2': 'Randomised trials (N-TA3CT) proved doxycycline does NOT slow AAA growth or shrink aneurysms.',
      '3': 'A completely asymptomatic, non-tender 52 mm AAA warrants timely ELECTIVE repair after cardiopulmonary/anatomical optimisation, NOT emergent midnight laparotomy.',
      '4': 'Smoking cessation is the #1 medical intervention proven to slow AAA expansion and reduce rupture mortality.'
    },
    pathophysiology: 'Laplace\'s law (wall tension proportional to pressure x radius / wall thickness) accelerates wall stress nonlinearly above 50 mm in women (and 55 mm in men), while tobacco-induced matrix metalloproteinase (MMP-9) activation degrades medial elastin and collagen.',
    clinicalReasoning: 'Woman + 52 mm asymptomatic infrarenal AAA (>=50 mm female cutoff!) + smoker = refer for elective EVAR/open repair + aggressive smoking cessation & cardiovascular secondary prevention.',
    clinicalManagementImplications: 'Compare EVAR (lower 30-day perioperative mortality, requires lifelong endoleak imaging surveillance) versus open repair (higher upfront perioperative stress, superior long-term durability without endoleak re-interventions in younger low-risk patients with >10–15 yr life expectancy).',
    examinationPearl: 'Elective asymptomatic infrarenal AAA repair cutoffs (ESC 2024): >=55 mm in MEN, >=50 mm in WOMEN (or rapid growth >=10 mm/yr, or ANY symptomatic AAA!). #1 risk modifier = SMOKING CESSATION.',
    commonExaminationTrap: 'Waiting for the 55 mm male cutoff in a 68-year-old woman whose AAA is already 52 mm.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    relatedModuleLinks: ['imaging', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1743',
    batchId: 'phase-7a-batch-35',
    title: 'Urgent TEVAR for complicated acute Stanford Type B aortic dissection with renal and lower-limb malperfusion',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Acute Type B aortic dissection management',
    learningObjective: 'Distinguish uncomplicated from complicated acute Stanford Type B aortic dissection and select emergent thoracic endovascular aortic repair (TEVAR) as Class I first-line treatment for complicated malperfusion.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '60-year-old man',
    medicalHistory: 'Hypertension; presented 4 hours ago with sudden tearing interscapular back pain radiating to the flank.',
    clinicalExamination: 'BP 168/94 mmHg despite IV esmolol and nicardipine (persistent severe pain), cold pale pulseless right leg with absent right femoral pulse, rising oliguria (urine output 10 mL/h over 2 hours).',
    clinicalVignette: 'CT aortography demonstrates an acute Stanford Type B aortic dissection originating just distal to the left subclavian artery (ascending aorta completely spared!). The expanding pressurised false lumen severely compresses the true lumen, causing dynamic occlusion of the right renal artery and right common iliac artery with rising serum lactate (4.6 mmol/L) and creatinine.',
    investigations: [
      { label: 'CT aortography', value: 'Acute Stanford Type B dissection (distal to LSA); severe true-lumen collapse with right renal & right iliac malperfusion', abnormal: true },
      { label: 'Clinical & biochemical signs', value: 'Refractory pain, pulseless cold right leg, oliguria, arterial lactate 4.6 mmol/L', abnormal: true }
    ],
    options: [
      'Continue strictly conservative anti-impulse medical therapy alone for 2 weeks because all Type B dissections are treated medically without intervention',
      'Perform emergent open thoracoabdominal descending aortic replacement with cardiopulmonary bypass as first-line ahead of TEVAR',
      'Perform urgent thoracic endovascular aortic repair (TEVAR — ESC 2024 Class I, Level B) covering the proximal primary entry tear to depressurise the false lumen, re-expand the true lumen, and restore renal and lower-limb perfusion (with adjunctive branch stenting/fenestration if static malperfusion persists)',
      'Start therapeutic intravenous unfractionated heparin to recanalise the compressed right iliac artery',
      'Perform emergent median sternotomy ascending aortic replacement despite a completely normal ascending aorta'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'While UNCOMPLICATED acute Stanford Type B aortic dissection is managed initially with anti-impulse medical therapy (IV beta-blocker + BP control, with subacute TEVAR considered in high-risk anatomical features), COMPLICATED acute Type B dissection — defined by aortic rupture/haemothorax, visceral/renal/spinal/limb malperfusion, refractory hypertension, refractory recurrent pain, or rapid expansion — is a vascular emergency carrying high mortality with medical therapy alone. Per ESC 2024 PAAD guidelines, emergent thoracic endovascular aortic repair (TEVAR) is the Class I (Level B) first-line treatment: sealing the proximal primary entry tear immediately halts false-lumen pressurisation, re-expands the collapsed true lumen, restores dynamic renal/iliac perfusion, and achieves dramatically lower mortality and paraplegia than open thoracoabdominal surgery.',
    incorrectOptionExplanations: {
      '0': 'Medical-only management applies to UNCOMPLICATED Type B dissection; ignoring dynamic renal and limb malperfusion (lactate 4.6, pulseless leg, oliguria) leads to bowel/renal necrosis, limb loss, and death.',
      '1': 'Open surgical descending aortic repair carries ~25–35% mortality and high paraplegia rates and is reserved only when TEVAR is anatomically impossible.',
      '3': 'Therapeutic anticoagulation is contraindicated in acute aortic dissection (worsens aortic rupture and false-lumen pressurisation) and does not fix mechanical true-lumen collapse.',
      '4': 'The ascending aorta is completely spared (Type B, not Type A), so ascending aortic sternotomy is inappropriate.'
    },
    pathophysiology: 'High-pressure systolic inflow through the proximal descending entry tear balloons the false lumen across the true lumen, dynamically collapsing branch ostia (renal, mesenteric, iliac); covering the proximal entry tear with a covered TEVAR stent-graft redirects flow exclusively into the true lumen.',
    clinicalReasoning: 'Acute Type B dissection + renal/right-leg malperfusion + refractory pain + lactate 4.6 = COMPLICATED Type B dissection -> Class I emergent TEVAR (plus continued IV anti-impulse therapy).',
    clinicalManagementImplications: 'Also watch for high-risk subacute uncomplicated Type B features (aortic diameter >40 mm, false lumen >22 mm, large entry tear >10 mm, partial false-lumen thrombosis) where elective subacute TEVAR (Days 14–90, INSTEAD-XL) improves 5-year aortic remodelling and survival.',
    examinationPearl: 'Acute Type A dissection = emergent OPEN surgery; Uncomplicated Type B = IV beta-blocker/BP medical therapy; COMPLICATED Type B (rupture, malperfusion, refractory pain/HTN) = Class I emergent TEVAR!',
    commonExaminationTrap: 'Treating complicated Type B dissection (pulseless limb, oliguria, rising lactate) medically because "Type B is medical," or giving heparin for a pulseless leg caused by dissection malperfusion.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['imaging', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1744',
    batchId: 'phase-7a-batch-35',
    title: 'Modified WHO (mWHO) Class IV absolute contraindications to pregnancy in cardiovascular disease',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Preconception mWHO risk stratification',
    learningObjective: 'Identify mWHO Class IV cardiovascular conditions carrying prohibitive maternal mortality (especially pulmonary arterial hypertension / Eisenmenger syndrome) where pregnancy is strictly contraindicated.',
    difficulty: 'Advanced',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '29-year-old woman',
    medicalHistory: 'Eisenmenger syndrome secondary to an unrepaired large atrial-ventricular septal defect (mPAP 68 mmHg, PVR 14 WU, resting SpO2 84%) currently taking macitentan and tadalafil; attends preconception counselling asking whether she can safely conceive.',
    clinicalExamination: 'Central cyanosis, digital clubbing, SpO2 84%, loud single P2.',
    clinicalVignette: 'The Pregnancy Heart Team reviews her modified World Health Organization (mWHO) pregnancy risk classification and contraceptive strategy, contrasting her condition with repaired uncomplicated mild pulmonary stenosis and mild mitral valve prolapse.',
    investigations: [
      { label: 'Cardiovascular diagnosis', value: 'Eisenmenger syndrome / severe PAH (mPAP 68 mmHg, PVR 14 WU, SpO2 84%)', abnormal: true },
      { label: 'Current PAH therapy', value: 'Macitentan (teratogenic ERA!) + tadalafil', abnormal: true }
    ],
    options: [
      'Classify as mWHO Class II (small increased risk) and approve pregnancy after simply switching macitentan to bosentan',
      'Prescribe combined oestrogen-progestin oral contraceptive pills as the safest contraceptive choice in cyanotic Eisenmenger syndrome',
      'Advise that pregnancy actually improves Eisenmenger syndrome because gestational vasodilation lowers pulmonary vascular resistance',
      'Classify as mWHO Class IV (extremely high maternal mortality ~20–50% — pregnancy strictly contraindicated; Class I recommendation to counsel against pregnancy and discuss termination if pregnancy occurs), ensure highly effective non-oestrogen contraception (progestin-only LARC such as levonorgestrel IUD or etonogestrel implant, noting bosentan reduces hormonal levels), and emphasise that endothelin receptor antagonists (macitentan/bosentan/ambrisentan) are potent teratogens',
      'Perform urgent surgical VSD closure first so she can conceive safely 3 months later'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Modified WHO (mWHO) Class IV conditions carry an extremely high risk of maternal death or severe morbidity (>40–100% cardiac event rate; 20–50% maternal mortality in PAH/Eisenmenger!) and represent Class I contraindications to pregnancy. The classic mWHO Class IV list to know cold for board exams includes: (1) Pulmonary arterial hypertension of ANY cause / Eisenmenger syndrome (the highest mortality, especially in the first 2 weeks postpartum!), (2) Severe systemic ventricular dysfunction (LVEF <30% or NYHA III–IV) or prior PPCM with ANY residual LV impairment, (3) Severe symptomatic mitral or aortic stenosis, (4) Severe aortic dilatation (Marfan >45 mm, BAV >50 mm, vascular Ehlers-Danlos), and (5) Severe native recoarctation / Fontan with any complication. Furthermore, oestrogen-containing contraceptives are strictly contraindicated in Eisenmenger/PAH due to high thromboembolic risk (progestin-only LARC is preferred — avoiding vasovagal reaction at IUD insertion in hospital), and ALL endothelin receptor antagonists (bosentan, ambrisentan, macitentan) and riociguat are strictly teratogenic.',
    incorrectOptionExplanations: {
      '0': 'ALL pulmonary arterial hypertension / Eisenmenger cases are mWHO Class IV (prohibitive mortality), AND bosentan is equally teratogenic as macitentan.',
      '1': 'Oestrogen-containing combined oral contraceptives sharply elevate venous and paradoxical arterial thromboembolism risk and are Class III CONTRAINDICATED in Eisenmenger syndrome/PAH/cyanotic CHD/mechanical valves.',
      '2': 'Pregnancy causes catastrophic falls in systemic vascular resistance (worsening right-to-left shunt and hypoxaemia!), 50% plasma volume surge, hypercoagulability, and massive postpartum autotransfusion fluid shifts causing fatal RV failure in the first 2 weeks postpartum!',
      '4': 'Closing an Eisenmenger shunt with PVR 14 WU is lethal (Class III Harm).'
    },
    pathophysiology: 'Fixed extreme PVR (14 WU) cannot dilate to accommodate pregnancy\'s 40–50% increase in cardiac output and plasma volume, while falling systemic vascular resistance amplifies right-to-left cyanotic shunting and postpartum uteroplacental autotransfusion precipitates fatal acute RV collapse.',
    clinicalReasoning: 'Eisenmenger / severe PAH = mWHO Class IV (pregnancy strictly contraindicated; discuss termination if pregnant; teratogenic ERAs; NO oestrogen contraception -> progestin-only LARC).',
    clinicalManagementImplications: 'If a PAH/Eisenmenger patient declines termination and continues pregnancy, manage exclusively at an expert PH-obstetric tertiary centre on pregnancy-compatible PAH drugs (IV/SC prostacyclin + sildenafil; stop ERAs/riociguat immediately!), planned early multidisciplinary delivery, and intensive ICU observation for at least 14 days postpartum (peak mortality window!).',
    examinationPearl: 'mWHO Class IV (pregnancy CONTRAINDICATED): ANY PAH/Eisenmenger, LVEF <30%/NYHA III–IV, prior PPCM without full recovery, severe symptomatic MS/AS, Marfan >45 mm / BAV >50 mm / vEDS. NO oestrogen OCPs in cyanotic/PAH/mechanical-valve women!',
    commonExaminationTrap: 'Prescribing combined oestrogen-progestin OCPs to an Eisenmenger woman, or underestimating the lethal first 2-week postpartum RV-failure window.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1745',
    batchId: 'phase-7a-batch-35',
    title: 'Ibrutinib-associated atrial fibrillation, hypertension, platelet bleeding, and CYP3A4/P-gp drug interactions',
    category: 'Cardio-oncology',
    subcategory: 'Bruton tyrosine kinase inhibitor cardiotoxicity',
    learningObjective: 'Manage ibrutinib-induced atrial fibrillation safely by avoiding CYP3A4/P-gp inhibitors (verapamil, diltiazem, amiodarone), balancing antiplatelet-like bleeding risk during anticoagulation, and considering transition to second-generation BTK inhibitors.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '71-year-old man',
    medicalHistory: 'Chronic lymphocytic leukaemia (CLL) responding well to oral ibrutinib 420 mg daily for 14 months; developed new hypertension (154/88 mmHg) and symptomatic rapid paroxysmal atrial fibrillation (ventricular rate 128 bpm, CHA2DS2-VA score 3).',
    clinicalExamination: 'Irregularly irregular pulse 128 bpm, BP 154/88 mmHg, scattered minor forearm ecchymoses (platelets 115 x 10^9/L), clear lungs, normal LVEF 58%.',
    clinicalVignette: 'A junior clinician proposes starting oral diltiazem 240 mg daily plus oral amiodarone and aspirin + warfarin to manage his ibrutinib-related atrial fibrillation. You intervene based on ESC 2022 Cardio-Oncology guidelines.',
    investigations: [
      { label: 'ECG & CHA2DS2-VA', value: 'Rapid AF 128 bpm; CHA2DS2-VA = 3 (age, hypertension, vascular risk)', abnormal: true },
      { label: 'Platelets & bruising', value: 'Platelets 115 x 10^9/L with cutaneous ecchymoses (ibrutinib GPVI platelet dysfunction)', abnormal: true }
    ],
    options: [
      'Start diltiazem plus amiodarone immediately because neither interacts with ibrutinib metabolism',
      'Add dual antiplatelet therapy (aspirin plus clopidogrel) on top of ibrutinib to prevent AF stroke without anticoagulation',
      'Prescribe dabigatran plus verapamil because ibrutinib has no P-glycoprotein interactions',
      'Start warfarin targeting INR 3.5 alongside high-dose aspirin',
      'Use a beta-blocker (e.g. bisoprolol/metoprolol) as preferred first-line rate control — AVOIDING CYP3A4/P-gp-interacting diltiazem, verapamil, amiodarone, and digoxin — initiate cautious DOAC (preferably apixaban or edoxaban, avoiding concomitant antiplatelets due to ibrutinib-induced platelet dysfunction!) if CHA2DS2-VA >=2 and platelets >50, and collaborate with haematology on switching to a more selective second-generation BTK inhibitor (acalabrutinib or zanubrutinib) with markedly lower AF/hypertension risk'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'First-generation Bruton tyrosine kinase (BTK) inhibitor ibrutinib causes off-target inhibition of cardiac C-terminal Src kinase (CSK), triggering new-onset atrial fibrillation in 10–16% of patients, severe hypertension (>50%), ventricular arrhythmias, AND off-target platelet Tec/BTK inhibition causing aspirin-like qualitative bleeding (even with normal platelet counts!). Critically, ibrutinib is metabolised almost exclusively by CYP3A4 and inhibits P-glycoprotein (P-gp): therefore, CYP3A4 inhibitors (diltiazem, verapamil, amiodarone, dronedarone) dramatically spike toxic ibrutinib levels AND P-gp substrates (digoxin, dabigatran) spike unpredictably! Per ESC 2022 Cardio-Oncology guidelines: (1) prefer beta-blockers for rate control, (2) anticoagulate CHA2DS2-VA >=2 using a DOAC (apixaban/edoxaban preferred over VKA or P-gp-sensitive dabigatran) while strictly avoiding unnecessary concurrent aspirin/NSAIDs, and (3) discuss switching to a more selective second-generation BTK inhibitor (acalabrutinib in ELEVATE-RR or zanubrutinib in ALPINE, both proven to halve AF and cardiac toxicity with non-inferior/superior CLL efficacy).',
    incorrectOptionExplanations: {
      '0': 'Diltiazem, verapamil, and amiodarone are strong/moderate CYP3A4/P-gp inhibitors that markedly elevate plasma ibrutinib concentrations and toxicity (arrhythmias/haemorrhage) and must be avoided!',
      '1': 'Antiplatelets do NOT prevent AF stroke AND stacking aspirin/clopidogrel onto ibrutinib\'s intrinsic platelet dysfunction causes major/intracranial bleeding.',
      '2': 'Ibrutinib inhibits P-gp (spiking dabigatran levels and bleeding) AND verapamil inhibits BOTH CYP3A4 and P-gp — a dangerous double interaction.',
      '3': 'High-INR warfarin + aspirin on top of ibrutinib carries extreme risk of catastrophic intracranial haemorrhage (warfarin was excluded from later ibrutinib trials for fatal subdural bleeds!).'
    },
    pathophysiology: 'Off-target inhibition of atrial cardiomyocyte CSK promotes atrial fibrosis and electrical remodelling (AF), while platelet BTK/Tec blockade impairs collagen-mediated GPVI aggregation, mimicking intrinsic antiplatelet therapy.',
    clinicalReasoning: 'Ibrutinib + rapid AF + HTN + bruising -> Beta-blocker rate control (NO diltiazem/verapamil/amiodarone/digoxin!) + cautious apixaban/edoxaban (NO extra aspirin, NO warfarin!) + discuss haematology switch to acalabrutinib/zanubrutinib.',
    clinicalManagementImplications: 'Also remember that if major bleeding or urgent surgery occurs on ibrutinib, hold ibrutinib 3–7 days peri-procedurally (irreversible covalent platelet inhibition) and transfuse fresh platelets if life-threatening haemorrhage occurs despite normal platelet count.',
    examinationPearl: 'Ibrutinib cardio-oncology triad: AF + Hypertension + Platelet bleeding! AVOID diltiazem/verapamil/amiodarone (CYP3A4!), digoxin/dabigatran (P-gp!), and warfarin/extra aspirin; use beta-blocker + apixaban/edoxaban + consider switch to acalabrutinib/zanubrutinib!',
    commonExaminationTrap: 'Prescribing diltiazem, verapamil, or amiodarone for rate/rhythm control in a patient on ibrutinib (CYP3A4 toxicity!).',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['ecg', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1746',
    batchId: 'phase-7a-batch-35',
    title: '18F-FDG PET/CT as a Major Criterion in suspected prosthetic valve endocarditis and early surgical triggers (ESC 2023)',
    category: 'Infective endocarditis',
    subcategory: 'Prosthetic valve endocarditis imaging and surgery',
    learningObjective: 'Utilise 18F-FDG PET/CT (performed >3 months post-implant) to upgrade equivocal/possible prosthetic valve endocarditis to definite PVE as an ESC 2023 Major Criterion and identify urgent surgical indications.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '69-year-old man',
    medicalHistory: 'Mechanical bileaflet aortic valve replacement 3 years ago; presents with 10 days of fevers (38.6 C), malaise, and two positive blood cultures growing methicillin-susceptible Staphylococcus aureus (MSSA).',
    clinicalExamination: 'Temperature 38.4 C, BP 122/74 mmHg, HR 92 bpm, crisp mechanical click, new first-degree AV block (PR widened from 164 to 238 ms!).',
    clinicalVignette: 'Both transthoracic and transoesophageal echocardiography are heavily degraded by acoustic shadowing from the mechanical aortic valve sewing ring, showing no definite mobile vegetation and equivocal posterior aortic root thickening (currently classified as "Possible" infective endocarditis). He is on IV flucloxacillin + gentamicin + rifampicin.',
    investigations: [
      { label: 'Blood cultures & prosthetic age', value: '2/2 sets MSSA; mechanical AVR implanted 3 years ago (>3 months)', abnormal: true },
      { label: 'TOE & ECG', value: 'Equivocal posterior root thickening obscured by mechanical acoustic shadow; NEW PR prolongation 164 -> 238 ms', abnormal: true }
    ],
    options: [
      'Perform cardiac 18F-FDG PET/CT (with high-fat/low-carbohydrate myocardial-suppression diet) and/or ECG-gated cardiac CT angiography — ESC 2023 Class I Major Criteria in suspected PVE (especially >3 months post-implant) that overcome mechanical acoustic shadowing to detect perivalvular abscess, pseudoaneurysm, and extracardiac septic emboli, and promptly mobilise the Endocarditis Team for early surgery if paravalvular abscess/destruction or MSSA PVE is confirmed',
      'Rule out prosthetic valve endocarditis permanently because transoesophageal echocardiography saw no mobile vegetation',
      'Avoid 18F-FDG PET/CT because prosthetic valve implantation 3 years ago still causes uniform false-positive surgical glue uptake',
      'Treat for 14 days of oral antibiotics only and ignore the new PR prolongation from 164 to 238 ms',
      'Defer cardiac CT or PET/CT until complete heart block or cardiogenic shock develops'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Transoesophageal echocardiography has ~20–30% false-negative/inconclusive rate in prosthetic valve endocarditis (PVE) because metallic sewing rings cast dense acoustic shadows over the periannular aortic root! Meanwhile, new PR prolongation (164 -> 238 ms) in aortic valve endocarditis is a classic ominous red flag for a burrowing aortic root abscess invading the membranous septum/AV node! Per ESC 2023 Endocarditis guidelines (Class I, Level B), BOTH ECG-gated cardiac CT angiography (best anatomical resolution for abscess/pseudoaneurysm/fistula/coronary anatomy before redo surgery) AND 18F-FDG PET/CT (sensitivity ~86%, specificity ~84% for PVE when performed >3 months after valve surgery using carbohydrate-free myocardial suppression, plus whole-body detection of silent splenic/vertebral/mycotic emboli!) are formal MAJOR IMAGING CRITERIA that upgrade "Possible" PVE to "Definite" PVE and guide urgent Endocarditis-Team surgical debridement (especially vital in destructive S. aureus PVE or root abscess!).',
    incorrectOptionExplanations: {
      '1': 'A negative/equivocal TOE in a mechanical aortic prosthesis with MSSA bacteraemia and new PR prolongation NEVER excludes PVE — mechanical shadowing routinely hides posterior aortic root abscesses.',
      '2': 'Non-specific postoperative inflammatory uptake on 18F-FDG PET/CT predominantly confounds scans within the FIRST 3 months post-surgery (though ESC 2023 notes focal intense pattern can still be interpreted cautiously even earlier); at 3 YEARS post-implant, intense focal periannular FDG uptake is highly specific for PVE!',
      '3': 'New PR prolongation (164 -> 238 ms) in aortic PVE is an urgent warning of aortic root abscess invading the AV conduction bundle — ignoring it risks sudden complete heart block, fistula, and death.',
      '4': 'Waiting for complete heart block or cardiogenic shock dramatically multiplies operative mortality.'
    },
    pathophysiology: 'Aortic annulus infection burrows posteriorly into the aorto-mitral curtain and membranous interventricular septum directly adjacent to the His bundle/AV node, causing progressive PR prolongation before frank complete heart block or intracardiac fistula.',
    clinicalReasoning: 'Mechanical AVR (3 yrs old) + MSSA bacteraemia + equivocal shadowed TOE + NEW PR prolongation 164 -> 238 ms -> Class I 18F-FDG PET/CT + ECG-gated cardiac CTA -> confirm aortic root abscess / definite PVE -> urgent Endocarditis Team surgery!',
    clinicalManagementImplications: 'Also note why cardiac CTA is doubly valuable preoperatively in aortic PVE: it maps both the periannular abscess AND epicardial coronary arteries non-invasively without risking catheter-induced vegetation embolisation during invasive angiography.',
    examinationPearl: 'Aortic PVE + shadowed TOE + NEW PR prolongation (root abscess warning!) -> ESC 2023 Class I Major Criteria: ECG-gated Cardiac CTA + 18F-FDG PET/CT (best >3 mo post-op, detects abscess AND silent systemic septic emboli)!',
    commonExaminationTrap: 'Accepting an equivocal mechanical-valve TOE as reassuring despite MSSA bacteraemia and new PR prolongation.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['ct', 'imaging', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1747',
    batchId: 'phase-7a-batch-35',
    title: 'Escalation therapy in refractory ventricular tachycardia electrical storm: non-selective propranolol, deep sedation, stellate ganglion block, and urgent ablation',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Refractory ventricular arrhythmia electrical storm',
    learningObjective: 'Escalate therapy systematically in amiodarone-refractory VT electrical storm using non-selective beta-blockade (propranolol), deep sedation/intubation, percutaneous stellate ganglion blockade, and urgent catheter ablation.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '67-year-old man',
    medicalHistory: 'Prior inferior myocardial infarction (LVEF 30%) with a dual-chamber ICD; admitted in severe electrical storm having received 9 appropriate ICD shocks in 4 hours for recurrent scar-related monomorphic VT (185 bpm).',
    clinicalExamination: 'Awake, terrified and profoundly diaphoretic, BP 102/66 mmHg between episodes, serum K+ 4.4 mmol/L, Mg2+ 1.1 mmol/L, acute coronary ischaemia excluded on angiography.',
    clinicalVignette: 'Despite intravenous loading and continuous infusion of amiodarone plus oral metoprolol tartrate, he suffers three further sustained monomorphic VT episodes requiring ICD shocks within the past hour. Each shock triggers severe pain, agitation, and another rapid sympathetic surge into recurrent VT.',
    investigations: [
      { label: 'ICD interrogation & rhythm', value: '12 appropriate therapies in 5 hours for monomorphic scar VT (185 bpm) refractory to IV amiodarone + metoprolol', abnormal: true },
      { label: 'Reversible triggers excluded', value: 'K+ 4.4 mmol/L, Mg2+ 1.1 mmol/L, no acute coronary occlusion', abnormal: false }
    ],
    options: [
      'Switch from IV amiodarone to IV flecainide bolus to suppress ischaemic scar VT',
      'Break the vicious sympathetic surge cycle immediately: switch beta-1 selective metoprolol to a NON-SELECTIVE beta-blocker (propranolol — proven superior to metoprolol in electrical storm RCTs!), provide deep sedation/analgesia (or intubation/propofol) to abolish shock-induced adrenaline surges, perform urgent percutaneous left/bilateral stellate ganglion block (autonomic modulation), optimise ICD programming (ATP/extended detection), and arrange urgent scar-substrate catheter ablation (with MCS backup if haemodynamically unstable)',
      'Administer intravenous dobutamine and adrenaline to raise blood pressure and overdrive-suppress scar VT',
      'Deactivate all ICD therapies permanently and discharge to the general ward on oral mexiletine alone',
      'Wait 72 hours for IV amiodarone tissue saturation without sedation or sympathetic blockade while allowing ongoing conscious ICD shocks'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Electrical storm (>=3 distinct sustained VT/VF episodes or ICD therapies within 24 hours) is driven by a self-amplifying hyperadrenergic vicious cycle: conscious ICD shocks cause excruciating terror and massive catecholamine release that immediately triggers further VT! ESC 2022 VA/SCD guidelines emphasise aggressive multimodal autonomic suppression: (1) Switch from beta-1 selective metoprolol to NON-SELECTIVE beta-blockade (PROPRANOLOL — blocks both cardiac beta-1 and upregulated myocardial beta-2 receptors; proved superior to metoprolol in a head-to-head electrical storm RCT with faster VT termination and shorter hospital stay!), (2) Deep sedation (e.g. propofol/midazolam/opioids, intubating if refractory) to break pain-driven sympathetic storm, (3) Ultrasound-guided percutaneous left (or bilateral) stellate ganglion block (rapidly terminates refractory storm in ~70–80% as a bridge), (4) Add IV lidocaine/procainamide if needed and verify ICD ATP/high-rate programming (or temporary magnet + external pads while sedating), and (5) Urgent catheter ablation of the monomorphic scar VT substrate (Class I, Level B).',
    incorrectOptionExplanations: {
      '0': 'Class IC sodium-channel blockers (flecainide/propafenone) are strictly CONTRAINDICATED (Class III Harm — CAST trial!) in ischaemic myocardial scar and severely worsen incessant VT/VF.',
      '2': 'Beta-adrenergic catecholamines (dobutamine/adrenaline) pour gasoline on electrical storm and provoke fatal refractory VF.',
      '3': 'Turning off ICD therapy without continuous monitored rhythm control and leaving the patient on oral mexiletine alone on a general ward risks sudden cardiac arrest.',
      '4': 'Allowing conscious painful shocks to continue for 72 hours fuels progressive myocardial stunning, cardiogenic shock, and high mortality.'
    },
    pathophysiology: 'In failing ischaemic myocardium, beta-1 receptors are downregulated while beta-2 receptors remain relatively preserved (~40% of ventricular beta-receptors) and mediate catecholamine-induced arrhythmias via Gs/cAMP; non-selective propranolol and stellate ganglion block simultaneously silence both beta-1 and beta-2 adrenergic drive.',
    clinicalReasoning: 'Ischaemic scar VT storm refractory to IV amiodarone + metoprolol (electrolytes/ischaemia fixed) -> switch to non-selective PROPRANOLOL + deep sedation + percutaneous stellate ganglion block + urgent VT catheter ablation (NEVER flecainide!).',
    clinicalManagementImplications: 'If recurrent VT storm is polymorphic or triggered by bradycardia/QT prolongation (unlike this monomorphic scar VT), use temporary overdrive pacing (HR ~90–100 bpm) and IV magnesium instead of amiodarone!',
    examinationPearl: 'Refractory monomorphic VT electrical storm: non-selective PROPRANOLOL beats metoprolol (blocks upregulated beta-2 receptors!) + deep sedation + percutaneous STELLATE GANGLION BLOCK + urgent VT catheter ablation (NEVER flecainide in scar!).',
    commonExaminationTrap: 'Continuing beta-1 selective metoprolol alone, giving Class IC flecainide in ischaemic scar, or forgetting stellate ganglion block and deep sedation.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['ecg', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1748',
    batchId: 'phase-7a-batch-35',
    title: 'Digoxin toxicity recognition (regularised AF / bidirectional VT / hyperkalaemia) and urgent digoxin-specific Fab antidote',
    category: 'Cardiovascular pharmacology',
    subcategory: 'Cardiac glycoside toxicity and P-gp interactions',
    learningObjective: 'Recognise severe digoxin toxicity precipitated by AKI and P-gp drug interactions, identify hyperkalaemia and malignant arrhythmias as indications for digoxin-specific Fab fragments, and avoid calcium/DC shock pitfalls.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '81-year-old woman',
    medicalHistory: 'Permanent atrial fibrillation taking oral digoxin 250 ug daily and furosemide; started on oral clarithromycin 5 days ago for community pneumonia and developed dehydration with acute kidney injury.',
    clinicalExamination: 'Confused, nauseated, complaining of yellowish-green halos around the ceiling lights (xanthopsia); BP 88/52 mmHg, strikingly REGULAR pulse at 46 bpm despite known permanent atrial fibrillation.',
    clinicalVignette: 'ECG demonstrates absent P waves (underlying AF) with a completely REGULAR junctional escape rhythm at 46 bpm ("regularised AF" from complete AV block + enhanced junctional automaticity) interrupted by frequent multifocal PVCs and a 7-beat run of bidirectional VT. Laboratory testing shows serum potassium of 6.1 mmol/L, eGFR dropped from 58 to 22 mL/min/1.73 m2, and serum digoxin level of 4.6 ng/mL (therapeutic 0.5–0.9 ng/mL).',
    investigations: [
      { label: 'ECG rhythm', value: 'Complete AV block ("regularised AF" at 46 bpm) + runs of bidirectional VT', abnormal: true },
      { label: 'Serum potassium & digoxin level', value: 'K+ 6.1 mmol/L (severe prognostic marker!); serum digoxin 4.6 ng/mL; eGFR 22', abnormal: true },
      { label: 'Precipitants', value: 'Acute kidney injury + clarithromycin (potent P-gp inhibitor raising digoxin levels)', abnormal: true }
    ],
    options: [
      'Perform immediate high-energy 200 J synchronised DC cardioversion to restore sinus rhythm',
      'Initiate urgent haemodialysis as the definitive method to rapidly clear circulating digoxin',
      'Administer intravenous digoxin-specific antibody fragments (DigiFab) IMMEDIATELY (indicated for life-threatening digoxin arrhythmias, severe symptomatic bradycardia/AV block, haemodynamic instability, or digoxin-induced hyperkalaemia >5.0–5.5 mmol/L!), stop digoxin/clarithromycin, and treat hyperkalaemia cautiously with insulin-dextrose while avoiding unnecessary transvenous pacing/DC cardioversion unless refractory',
      'Administer rapid boluses of intravenous calcium chloride as first-line monotherapy before ordering DigiFab',
      'Continue digoxin at 125 ug daily and give oral potassium chloride to suppress ventricular ectopy'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Digoxin toxicity combines increased myocardial automaticity (atrial tachycardia with 2:1 block, bidirectional VT, accelerated junctional rhythm) WITH impaired AV nodal conduction (complete AV block producing eerily "regularised AF"!) plus classic xanthopsia (yellow-green visual halos) and GI symptoms. Here, AKI (digoxin is renally cleared) PLUS clarithromycin (potent P-gp inhibitor — like amiodarone, verapamil, quinidine, and dronedarone!) precipitated severe toxicity (4.6 ng/mL) and acute Na+/K+-ATPase poisoning causing severe HYPERKALAEMIA (6.1 mmol/L — a critical marker of severe cellular toxicity predicting high mortality!). Definitive life-saving treatment is IMMEDIATE intravenous digoxin-specific Fab antibody fragments (DigiFab), which bind free digoxin within minutes, reversing BOTH lethal arrhythmias and hyperkalaemia! Avoid elective DC cardioversion (precipitates refractory VF/asystole in digoxin toxicity!) and remember haemodialysis does NOT clear digoxin (massive volume of distribution ~7 L/kg bound to skeletal muscle!).',
    incorrectOptionExplanations: {
      '0': 'DC cardioversion in severe digoxin toxicity frequently precipitates refractory ventricular fibrillation or intractable asystole and should be avoided unless cardiac arrest occurs (using minimal energy if unavoidable after DigiFab).',
      '1': 'Digoxin has an enormous volume of distribution (~5–8 L/kg, extensively tissue-bound) and is NOT effectively dialysable; DigiFab is the definitive antidote.',
      '3': 'Although the historical "stone heart" fear of IV calcium has been debated clinically, DigiFab — NOT IV calcium monotherapy — is the definitive immediate reversal agent for digoxin-induced hyperkalaemia and malignant arrhythmias (and insulin-dextrose shifts K+ safely while DigiFab takes effect).',
      '4': 'Giving potassium to a patient with serum K+ 6.1 mmol/L would cause immediate hyperkalaemic asystole (potassium repletion is ONLY for hypokalaemic chronic digoxin toxicity, NOT hyperkalaemic Na+/K+-ATPase poisoning!).'
    },
    pathophysiology: 'Digoxin inhibits membrane Na+/K+-ATPase, raising intracellular Na+ -> reversing Na+/Ca2+ exchange -> intracellular Ca2+ overload triggering delayed afterdepolarisations (bidirectional VT / AT with block), while extracellular K+ accumulates when Na+/K+-ATPase fails globally and vagotonic AV nodal blockade produces complete heart block.',
    clinicalReasoning: 'AKI + clarithromycin (P-gp inhibitor) + xanthopsia + "regularised AF" (complete AV block) + bidirectional VT + K+ 6.1 + digoxin 4.6 -> IMMEDIATE IV DigiFab (NO DC shock, NO dialysis, NO K+ supplementation!).',
    clinicalManagementImplications: 'Remember the major drugs requiring an immediate ~50% digoxin dose reduction when co-prescribed: amiodarone, verapamil, diltiazem, dronedarone, quinidine, clarithromycin/erythromycin, and itraconazole (P-gp inhibitors); also check free/total digoxin levels are uninterpretable for days after DigiFab (assays measure inactive Fab-bound digoxin!).',
    examinationPearl: 'Severe digoxin toxicity (regularised AF, AT with 2:1 block, bidirectional VT, K+ >5.0–5.5 mmol/L) -> IMMEDIATE DigiFab! Remember: NOT dialysable (huge Vd), AVOID DC cardioversion (causes VF/asystole), and beware P-gp inhibitors (clarithromycin, amiodarone, verapamil)!',
    commonExaminationTrap: 'Ordering haemodialysis to clear digoxin, administering potassium despite K+ 6.1 mmol/L, or attempting DC cardioversion for "regularised AF."',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['ecg', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1749',
    batchId: 'phase-7a-batch-35',
    title: 'Carabello sign during retrograde left heart catheterisation in critically severe aortic stenosis',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Valvular catheterisation haemodynamics',
    learningObjective: 'Recognise the Carabello sign (abrupt >=5 mmHg drop in peripheral arterial systolic pressure upon crossing the aortic valve with a catheter) as a hallmark of critically severe aortic stenosis requiring prompt catheter withdrawal.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 100,
    patientDemographics: '78-year-old man',
    medicalHistory: 'Symptomatic calcific aortic stenosis with discordant non-invasive echocardiographic acoustic windows undergoing invasive haemodynamic assessment prior to TAVI.',
    clinicalExamination: 'Baseline aortic pressure prior to crossing the valve is 124/66 mmHg, HR 72 bpm.',
    clinicalVignette: 'The operator advances an 8 Fr pigtail catheter retrogradely across the heavily calcified aortic valve into the left ventricle while recording simultaneous femoral arterial sheath pressure and LV pressure. The exact moment the catheter crosses into the LV, the femoral arterial systolic pressure drops abruptly by 14 mmHg (from 124/66 to 110/64 mmHg) while LV peak systolic pressure rises to 196 mmHg. The moment the catheter is subsequently pulled back into the ascending aorta, the femoral arterial pressure immediately rebounds back to 124/66 mmHg.',
    investigations: [
      { label: 'Femoral arterial systolic BP pre-crossing -> LV crossed -> pullback', value: '124/66 -> 110/64 (-14 mmHg abrupt drop!) -> immediately rebounds to 124/66 on pullback', abnormal: true },
      { label: 'Simultaneous LV-to-Ao peak gradient', value: 'LV 196 mmHg vs Ao 110 mmHg (peak-to-peak gradient 86 mmHg)', abnormal: true }
    ],
    options: [
      'Acute iatrogenic aortic root perforation with cardiac tamponade',
      'Catheter-induced ventricular premature beats causing transient hypotension',
      'Peripheral pressure-recovery artefact proving only mild aortic stenosis',
      'Positive Carabello sign — an abrupt >=5 mmHg drop in peripheral arterial systolic pressure (with rebound on pullback) caused by the catheter shaft itself physically occluding a substantial fraction of a critically narrowed aortic valve orifice (<0.6–0.7 cm2), confirming critically severe aortic stenosis and prompting rapid completion of measurements and immediate catheter withdrawal',
      'Dynamic mid-cavitary hypertrophic cardiomyopathy (Brockenbrough-Braunwald-Morrow sign)'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'The Carabello sign is defined during retrograde aortic valve catheterisation as an abrupt drop of >=5 mmHg in peripheral (femoral/aortic) arterial systolic pressure the instant the catheter crosses into the left ventricle — with immediate pressure rebound upon catheter pullback! An 8 Fr catheter has a cross-sectional area of only ~0.06 cm2; for that tiny catheter shaft to acutely drop systemic systolic pressure by 14 mmHg, the native aortic valve orifice must ALREADY be critically small (typically <0.6–0.7 cm2, positive predictive value >90% for critical severe AS!). Clinically, it warns the operator NOT to leave the catheter sitting across the critical valve unnecessarily (risking haemodynamic collapse or ischaemia) — record measurements swiftly and pull back promptly!',
    incorrectOptionExplanations: {
      '0': 'Cardiac tamponade causes progressive hypotension that does NOT instantly rebound to baseline 124/66 mmHg the second the catheter is pulled back into the aorta.',
      '1': 'Sinus rhythm persisted and pressure rebounded instantaneously upon pullback across the aortic valve.',
      '2': 'Pressure recovery occurs in a small ascending aorta (<30 mm) raising distal aortic pressure relative to vena contracta, whereas Carabello sign is a physical drop in systemic pressure proving CRITICAL severe AS.',
      '4': 'Brockenbrough-Braunwald-Morrow sign is a post-PVC DROP in aortic pulse pressure (despite rising LV systolic pressure) diagnostic of dynamic LVOT obstruction in HCM, NOT a catheter-crossing/pullback arterial drop.'
    },
    pathophysiology: 'Because transvalvular pressure gradient varies inversely with the SQUARE of effective orifice area (Gorlin equation), occupying even 0.06 cm2 inside a 0.55 cm2 critical aortic orifice slashes residual flow area by >10%, abruptly curtailing forward stroke volume and systolic arterial pressure.',
    clinicalReasoning: '8 Fr catheter crosses calcified AV -> immediate 14 mmHg femoral SBP drop (>=5 mmHg) -> instant rebound on pullback = Carabello sign -> confirms critical severe AS (<0.6–0.7 cm2) -> complete recording swiftly and withdraw catheter.',
    clinicalManagementImplications: 'Avoid unnecessary retrograde aortic valve crossing altogether whenever non-invasive echocardiography and CT aortic valve calcium scoring already definitively confirm severe AS (crossing carries ~1–3% silent/clinical cerebral microembolism risk!).',
    examinationPearl: 'Contrast two classic cath-lab eponymous signs: Carabello sign = >=5 mmHg arterial SBP drop when crossing AV (rebounds on pullback -> critical AS <0.6–0.7 cm2); Brockenbrough-Braunwald-Morrow sign = post-PVC drop in aortic pulse pressure (dynamic HCM LVOT obstruction)!',
    commonExaminationTrap: 'Confusing the Carabello sign (fixed critical valvular AS upon catheter crossing) with the Brockenbrough-Braunwald-Morrow sign (dynamic post-PVC HCM obstruction).',
    guidelineIds: [
      { id: 'ase-eacvi-2017-aortic-stenosis', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['haemodynamics', 'echo', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1750',
    batchId: 'phase-7a-batch-35',
    title: 'Calculating pulmonary-to-systemic shunt ratio (Qp:Qs) using the Flamm mixed-venous formula during an oximetry run',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Intracardiac shunt oximetry calculations',
    learningObjective: 'Calculate mixed venous saturation via the Flamm formula [MVO2 = (3 x SVC + IVC)/4] and derive Qp:Qs = (SaO2 - MVO2)/(SpvO2 - SpaO2) to quantify left-to-right intracardiac shunting.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 110,
    patientDemographics: '42-year-old woman',
    medicalHistory: 'Unexplained right ventricular enlargement and mild exertional dyspnoea; transthoracic echocardiography had suboptimal subcostal windows, prompting right heart catheterisation with a diagnostic oximetry saturation run.',
    clinicalExamination: 'SpO2 98% on room air, fixed split S2, mild parasternal RV heave.',
    clinicalVignette: 'During room-air right heart catheterisation, the following oxygen saturations are recorded: high superior vena cava (SVC) = 68%, inferior vena cava (IVC) = 76%, high right atrium = 84%, right ventricle = 84%, main pulmonary artery (PA) = 84%, and systemic femoral artery (SaO2, assumed equal to pulmonary venous SpvO2 with no right-to-left shunt) = 98%.',
    investigations: [
      { label: 'Systemic venous saturations', value: 'High SVC = 68%, IVC = 76%', abnormal: false },
      { label: 'Right heart & PA saturations', value: 'RA = 84%, RV = 84%, PA = 84% (clear >=7% step-up at atrial level!)', abnormal: true },
      { label: 'Systemic arterial / PV saturation', value: 'SaO2 = SpvO2 = 98%', abnormal: false }
    ],
    options: [
      'MVO2 = 72% and Qp:Qs = 1.2 (haemodynamically insignificant shunt)',
      'MVO2 = 70% and Qp:Qs = 1.4 (borderline shunt below closure threshold)',
      'MVO2 = 76% and Qp:Qs = 3.5 (severe ventricular-level shunt)',
      'MVO2 = 68% and Qp:Qs = 1.0 (zero left-to-right shunt)',
      'Mixed venous O2 saturation (Flamm formula) = (3 x 68 + 76) / 4 = 70%, giving Qp:Qs = (98 - 70) / (98 - 84) = 28 / 14 = 2.0 (significant >=1.5 atrial-level left-to-right shunt — warranting TOE/CMR to evaluate for ASD or sinus venosus defect with anomalous pulmonary venous drainage)'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Calculating shunt ratio Qp:Qs by Fick oximetry cancels out VO2 and haemoglobin cleanly: Qp:Qs = (SaO2 - MVO2) / (SpvO2 - SpaO2). Because an atrial-level shunt contaminates right atrial blood (84% here!), mixed venous oxygen saturation (MVO2) MUST be calculated upstream from the venae cavae using the validated Flamm formula: MVO2 = (3 x SVC + 1 x IVC) / 4 = (3 x 68% + 76%) / 4 = (204 + 76) / 4 = 280 / 4 = 70%. Substituting into Qp:Qs: numerator (SaO2 - MVO2) = 98 - 70 = 28; denominator (SpvO2 - SpaO2) = 98 - 84 = 14 -> Qp:Qs = 28 / 14 = 2.0! A clear >=7% oxygen step-up at the right atrial level (70% -> 84%) with Qp:Qs = 2.0 (>=1.5 threshold) proves a haemodynamically significant atrial-level left-to-right shunt (e.g. ASD or superior sinus venosus defect with partial anomalous pulmonary venous return — especially likely when TTE windows missed it!).',
    incorrectOptionExplanations: {
      '0': 'Simple averaging (68 + 76)/2 = 72% ignores the Flamm 3:1 SVC:IVC weighting, and even with 72% the ratio would be 26/14 = 1.86, not 1.2.',
      '1': 'Although MVO2 is indeed 70%, (98 - 70) / (98 - 84) = 28 / 14 = 2.0 (NOT 1.4!).',
      '2': 'Using IVC alone (76%) overestimates MVO2 (renal veins drain highly oxygenated blood into the IVC!), and the oxygen step-up occurs at the ATRIAL level (RA 84%), NOT ventricular level (RV stayed 84%).',
      '3': 'A 14% oxygen saturation step-up from mixed venous (70%) to right atrium/PA (84%) proves a large 2:1 left-to-right shunt, not Qp:Qs 1.0.'
    },
    pathophysiology: 'Because the kidneys extract relatively little oxygen, IVC saturation (76%) is higher than SVC saturation (68%), while SVC flow/coronary sinus weighting fits empirical resting venous mixing best via Flamm\'s (3 x SVC + IVC)/4 formula; oxygen-rich left atrial blood (98%) shunting into the RA elevates RA/RV/PA saturation uniformly to 84%.',
    clinicalReasoning: 'Flamm MVO2 = (3 x 68 + 76)/4 = 70% -> step-up at RA (70% -> 84%) -> Qp:Qs = (98 - 70)/(98 - 84) = 28/14 = 2.0 (>=1.5 significant atrial-level left-to-right shunt) -> TOE/CMR to define ASD / sinus venosus + PAPVR anatomy for repair.',
    clinicalManagementImplications: 'Also remember classic diagnostic step-up thresholds during an oximetry run: >=7% SVC-to-RA step-up = atrial level (ASD / PAPVR); >=5% RA-to-RV = ventricular level (VSD); >=5% RV-to-PA = great-artery level (PDA).',
    examinationPearl: 'Memorise Flamm + Qp:Qs formulas: MVO2 = (3 x SVC + IVC) / 4; Qp:Qs = (SaO2 - MVO2) / (SpvO2 - SpaO2). Step-up thresholds: >=7% at RA (ASD/PAPVR), >=5% at RV (VSD), >=5% at PA (PDA)!',
    commonExaminationTrap: 'Averaging SVC and IVC equally instead of using the 3:1 Flamm weighting, or inverting numerator and denominator in Qp:Qs.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['haemodynamics', 'calculators', 'qbank']
  })
];
