/**
 * Phase 7A General Cardiology Question Bank — Batch 6D (GC-0289 to GC-0300)
 * Categories: Adult Congenital Heart Disease (2), Pericardial Diseases & Myocarditis (2),
 * Aortic & Peripheral Vascular Diseases (1), Cardiovascular Disease in Pregnancy (1),
 * Cardio-oncology (1), Infective Endocarditis (1), Cardiac Emergencies & Critical Care (1),
 * Cardiovascular Pharmacology (1), Haemodynamics & Cardiac Catheterisation (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_06D: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0289',
    batchId: 'phase-7a-batch-06',
    title: 'Superior sinus venosus ASD with PAPVR diagnosis and surgical repair mandate',
    category: 'Adult congenital heart disease',
    subcategory: 'Atrial septal defects — sinus venosus defect and anomalous pulmonary venous return',
    learningObjective: 'Recognise unexplained right ventricular volume overload with negative routine TTE as a classic clue for superior sinus venosus ASD + PAPVR, confirm via CMR/CT/TOE, and mandate surgical repair (percutaneous device closure is contraindicated).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '41-year-old woman with unexplained right ventricular enlargement, fixed splitting of S2, and mild exertional dyspnoea despite a "normal interatrial septum" on routine TTE.',
    medicalHistory: 'No pulmonary disease or thromboembolism; normal resting SpO2 98%.',
    clinicalExamination: 'BP 118/72 mmHg, HR 72 bpm, fixed wide splitting of S2, grade 2/6 pulmonary flow murmur.',
    clinicalVignette:
      'A 41-year-old woman is referred for unexplained right ventricular dilatation and fixed splitting of S2 despite two prior routine transthoracic echocardiograms reporting an "intact fossa ovalis." Cardiac MRI and ECG-gated cardiac CT reveal a 1.9 cm SUPERIOR SINUS VENOSUS atrial septal defect located high at the superior vena cava–right atrial junction, accompanied by PARTIAL ANOMALOUS PULMONARY VENOUS RETURN (PAPVR) of the right upper and middle pulmonary veins draining directly into the superior vena cava (Qp:Qs = 2.4:1, PVR = 1.6 Wood units). What is the most appropriate definitive management?',
    investigations: [
      { label: 'Cardiac MRI & CT', value: '1.9 cm superior sinus venosus defect at SVC-RA junction + PAPVR of right upper/middle pulmonary veins into SVC; Qp:Qs 2.4:1', abnormal: true },
      { label: 'Right heart haemodynamics', value: 'RV volume overload, PVR 1.6 Wood units (<3 WU), normal LV function', abnormal: true },
    ],
    options: [
      'Percutaneous Amplatzer septal occluder device closure via transfemoral catheterisation',
      'Conservative observation alone because Qp:Qs 2.4:1 with RV dilatation does not require repair unless cyanosis develops',
      'Start upfront oral ambrisentan plus tadalafil for idiopathic PAH',
      'Surgical repair (baffle/two-patch repair or Warden procedure) to close the sinus venosus defect AND redirect the anomalous right pulmonary veins back into the left atrium (Class I — standard percutaneous septal occluder closure is unsuitable/contraindicated for sinus venosus, primum, and coronary sinus ASDs)',
      'Percutaneous pulmonary valve replacement',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Whenever an adult presents with UNEXPLAINED RIGHT VENTRICULAR VOLUME OVERLOAD and a seemingly intact central fossa ovalis on standard TTE, ALWAYS suspect a SUPERIOR SINUS VENOSUS DEFECT with PARTIAL ANOMALOUS PULMONARY VENOUS RETURN (PAPVR — present in >85–90% of superior sinus venosus defects, typically the right upper pulmonary vein draining into the SVC/RA junction)! Because the defect sits far superiorly and posteriorly outside the fossa ovalis, routine TTE windows frequently miss it — subcostal bicaval views, TOE, or best of all CARDIAC MRI / CT confirm both the defect and anomalous veins. Under the 2020 ESC ACHD Guidelines, ONLY isolated SECUNDUM ASDs with adequate rims are eligible for standard percutaneous septal occluder device closure; SINUS VENOSUS, PRIMUM, and CORONARY SINUS defects require SURGICAL REPAIR (Class I when RV volume overload is present and PVR <3–5 WU; e.g., two-patch baffle or Warden procedure to re-route anomalous veins to the LA while protecting the nearby sinoatrial node and preventing SVC obstruction — noting specialised covered-stent transcatheter procedures remain highly selected niche options only in specialised centres).',
    incorrectOptionExplanations: {
      '0': 'Standard percutaneous ASD occluders (Amplatzer) require circumferential rims around the fossa ovalis (secundum ASD ONLY); deploying one in a sinus venosus defect fails to seal the defect and obstructs the SVC/anomalous pulmonary veins.',
      '1': 'Significant left-to-right shunt (Qp:Qs 2.4:1) causing RV volume overload with low PVR (1.6 WU) is a Class I indication for timely closure to prevent late AF, right heart failure, and irreversible PAH.',
      '2': 'PVR is normal (1.6 WU); the RV dilatation is caused by a correctable left-to-right shunt, not Group 1 idiopathic PAH.',
      '4': 'The pulmonary valve is normal (the systolic murmur is purely a flow murmur from high Qp across a normal pulmonary valve).',
    },
    pathophysiology:
      'Deficiency of the common wall between the superior vena cava and right upper pulmonary vein creates both an extraseptal interatrial communication and anomalous drainage of oxygenated pulmonary venous blood into the right heart, driving chronic RV volume overload.',
    clinicalReasoning:
      'ASD device vs surgery rule: Secundum ASD (with adequate >=5 mm rims) = Percutaneous device closure first-line (Class I); Primum ASD, Sinus Venosus ASD (+ PAPVR), and Unroofed Coronary Sinus ASD = SURGERY (Class I)! Always think Sinus Venosus + PAPVR when RV is dilated with "normal TTE septum"!',
    clinicalManagementImplications:
      'Refer to a specialised congenital cardiac surgical centre for baffle/Warden repair, with postoperative surveillance for sinus node dysfunction and SVC/pulmonary venous baffle patency.',
    examinationPearl:
      'Unexplained RV dilatation + "normal septum" on routine TTE -> Think Superior Sinus Venosus Defect + PAPVR (confirm by CMR/CT/TOE) -> SURGICAL repair (percutaneous Amplatzer device is strictly for SECUNDUM ASDs only!).',
    commonExaminationTrap:
      'Recommending percutaneous Amplatzer device closure for a sinus venosus ASD with PAPVR.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['cmr', 'echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0290',
    batchId: 'phase-7a-batch-06',
    title: 'Eisenmenger syndrome contraindications to shunt closure and routine phlebotomy',
    category: 'Adult congenital heart disease',
    subcategory: 'Cyanotic ACHD — Eisenmenger syndrome comprehensive management',
    learningObjective: 'Recognise Eisenmenger syndrome (irreversible severe PAH with bidirectional/right-to-left shunt), enforce Class III contraindications against shunt closure, pregnancy, and routine phlebotomy, and manage with targeted PAH therapy (bosentan/ERA, PDE5i) and iron repletion.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '33-year-old woman with an unrepaired large 2.4 cm perimembranous VSD, central cyanosis (SpO2 83%), clubbing, and haemoglobin 20.4 g/dL.',
    medicalHistory: 'Unrepaired VSD since childhood; RHC confirms suprasystemic pulmonary pressures with PVR 14 Wood units and predominant right-to-left shunting; serum ferritin 12 µg/L (iron deficient), MCV 74 fL; no hyperviscosity symptoms.',
    clinicalExamination: 'BP 110/68 mmHg, HR 82 bpm, SpO2 83% on room air, digital clubbing, loud single palpable P2, NO VSD murmur (equalised pressures).',
    clinicalVignette:
      'A 33-year-old woman with Eisenmenger syndrome secondary to an unrepaired large VSD (resting SpO2 83%, PVR 14 Wood units, predominantly right-to-left shunting, WHO FC III) has a haemoglobin of 20.4 g/dL, haematocrit 62%, MCV 74 fL, and low serum ferritin of 12 µg/L. She denies headache, visual blurring, or hyperviscosity symptoms. Under the 2020 ESC ACHD and 2022 ESC/ERS PH Guidelines, which management plan is CORRECT?',
    investigations: [
      { label: 'Haemodynamics & Oximetry', value: 'Large VSD with Eisenmenger physiology: SpO2 83%, PVR 14 WU, bidirectional/R->L shunt', abnormal: true },
      { label: 'Haematology & Iron', value: 'Hb 20.4 g/dL, Hct 62%, MCV 74 fL (microcytic), serum ferritin 12 µg/L (iron deficient)', abnormal: true },
    ],
    options: [
      'Refer immediately for surgical VSD patch closure to eliminate her cyanosis',
      'Perform routine weekly venesection (phlebotomy) to force her haemoglobin down to 14.0 g/dL',
      'Start empirical lifelong high-dose warfarin anticoagulation in all Eisenmenger patients regardless of arrhythmia or thrombosis',
      'Advise that pregnancy is safe (mWHO Class II) if she takes low-dose aspirin',
      'Strictly CONTRAINDICATE VSD closure (Class III — closing the "pop-off" shunt causes acute fatal RV failure) and AVOID routine phlebotomy (which worsens iron deficiency, microcytic rigid RBCs, and stroke risk!); instead, prescribe IRON SUPPLEMENTATION to correct microcytic iron deficiency, initiate targeted PAH therapy (ERA such as bosentan [BREATHE-5, Class I] ± PDE5i), enforce air filters on all IV lines, and counsel strictly against pregnancy (mWHO Class IV)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Eisenmenger syndrome represents the most advanced, irreversible stage of shunt-associated Group 1 PAH (PVR >=5–8 WU with bidirectional/right-to-left shunting and central cyanosis). Master the FIVE IRONCLAD BOARD RULES of Eisenmenger management (2020 ESC ACHD & 2022 ESC/ERS PH): (1) SHUNT CLOSURE IS CLASS III CONTRAINDICATED — the defect acts as a vital right-to-left "pop-off valve" preserving LV preload and cardiac output; closing it triggers immediate fatal RV failure! (2) ROUTINE PHLEBOTOMY IS CLASS III CONTRAINDICATED — secondary erythrocytosis (Hb 18–22 g/dL) is an essential physiological adaptation to chronic hypoxia! Unnecessary venesection depletes iron stores, producing rigid, non-deformable MICROCYTIC red blood cells that paradoxically INCREASE hyperviscosity and ischaemic stroke risk! (Phlebotomy with isovolumetric saline replacement is ONLY performed for severe hyperviscosity symptoms when Hb >20 g/dL AND Hct >65% AFTER excluding dehydration and iron deficiency!); (3) TREAT IRON DEFICIENCY actively (oral/IV iron -> ferritin >30–50 µg/L); (4) TARGETED PAH THERAPY: Bosentan (BREATHE-5 trial — Class I, Level B) ± PDE5i improves exercise capacity and haemodynamics without worsening cyanosis; (5) PREGNANCY IS mWHO CLASS IV CONTRAINDICATED (30–50% maternal mortality!), and ALL intravenous lines MUST have air-bubble filters (paradoxical air embolism)!',
    incorrectOptionExplanations: {
      '0': 'Closing an Eisenmenger VSD (PVR 14 WU) eliminates the RV decompression route and causes immediate fatal right heart failure (Class III).',
      '1': 'She is already IRON DEFICIENT (ferritin 12, MCV 74) and has NO hyperviscosity symptoms — phlebotomy would worsen iron deficiency, microcytic blood viscosity, and stroke risk (Class III)!',
      '2': 'Routine prophylactic OAC is NOT recommended in Eisenmenger syndrome (Class III unless AF, mechanical valve, or documented thrombosis) because cyanotic patients suffer both thrombocytopenia/coagulopathy and fatal pulmonary haemoptysis!',
      '3': 'Eisenmenger syndrome is mWHO Class IV with 30–50% maternal mortality — pregnancy is strictly contraindicated.',
    },
    pathophysiology:
      'Chronic hypoxia triggers erythropoietin-driven compensatory secondary erythrocytosis to sustain tissue oxygen delivery; iron deficiency impairs haemoglobinisation, creating stiff microcytic erythrocytes that sludged in cerebral microvessels despite lower haemoglobin.',
    clinicalReasoning:
      'Eisenmenger DOs vs DON’Ts: DO -> Bosentan/ERA (Class I) ± PDE5i, Replete IRON if ferritin low, Air filters on IV lines, Specialist ACHD anaesthesia. DON’T -> NEVER close shunt (Class III), NEVER do routine phlebotomy (Class III), NEVER get pregnant (mWHO IV), NO routine anticoagulation without AF/thrombus.',
    clinicalManagementImplications:
      'Replete iron carefully (monitoring Hb response), initiate bosentan (Class I — BREATHE-5) with sequential PDE5i if needed, provide reliable safe contraception (avoiding oestrogen-containing pills due to VTE risk), and mandate IV line air filters.',
    examinationPearl:
      'Eisenmenger syndrome: NEVER close the shunt (Class III), NEVER perform routine phlebotomy (worsens iron-deficiency microcytic stroke risk — replete IRON instead!), treat with bosentan (BREATHE-5, Class I) ± PDE5i, and pregnancy is mWHO IV!',
    commonExaminationTrap:
      'Ordering phlebotomy purely because haemoglobin is 20.4 g/dL in an iron-deficient cyanotic Eisenmenger patient with zero hyperviscosity symptoms.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class III', levelOfEvidence: 'Level C' },
      { id: 'esc-ers-2022-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0291',
    batchId: 'phase-7a-batch-06',
    title: 'Effusive-constrictive pericarditis recognition post-pericardiocentesis',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Pericardial syndromes — effusive-constrictive pericarditis physiology',
    learningObjective: 'Diagnose effusive-constrictive pericarditis when right atrial pressure fails to fall by >=50% or below 10 mmHg after complete pericardiocentesis and initiate anti-inflammatory therapy before considering pericardiectomy.',
    difficulty: 'Foundation',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '54-year-old man who presented with subacute inflammatory pericardial effusion and cardiac tamponade undergoing simultaneous haemodynamic monitoring and pericardiocentesis.',
    medicalHistory: 'Recent viral pericarditis 6 weeks ago; elevated CRP 84 mg/L, thickened pericardium with intense late gadolinium enhancement on CMR.',
    clinicalExamination: 'Prior to drainage: BP 92/64 mmHg, JVP 18 cm H2O. After draining 750 mL straw-coloured pericardial fluid completely to 0 mmHg intrapericardial pressure, JVP remains elevated with a newly prominent Kussmaul sign.',
    clinicalVignette:
      'A 54-year-old man with subacute inflammatory pericarditis (CRP 84 mg/L, bright pericardial LGE on CMR) undergoes complete echocardiography-guided pericardiocentesis of a 750 mL effusion for tamponade. Intrapericardial pressure drops completely from 18 mmHg to 0 mmHg, confirming complete drainage. However, simultaneous right atrial catheterisation reveals that mean right atrial pressure falls only slightly from 19 mmHg to 15 mmHg (still >10 mmHg and <50% drop), and the RA pressure waveform dramatically transforms from an absent Y descent (tamponade) into a steep, deep Y descent ("W" waveform) with a new RV dip-and-plateau. What is the diagnosis and appropriate first-line treatment?',
    investigations: [
      { label: 'Pre- & Post-drainage pressures', value: 'Intrapericardial pressure 18 -> 0 mmHg; Mean RAP 19 -> 15 mmHg (failed to fall <10 mmHg or by >=50%)', abnormal: true },
      { label: 'Inflammatory markers & CMR', value: 'CRP 84 mg/L; thickened inflamed pericardium with intense pericardial LGE', abnormal: true },
    ],
    options: [
      'Effusive-constrictive pericarditis (coexisting visceral pericardial inflammation/constriction unmasked once parietal fluid tamponade is drained); treat first-line with intensive anti-inflammatory therapy (high-dose NSAID + colchicine, and corticosteroids or anti-IL-1 if refractory) because inflamed transient effusive-constrictive pericarditis frequently resolves medically without immediate pericardiectomy',
      'Incomplete pericardiocentesis due to loculated fluid; re-insert a large-bore needle immediately despite intrapericardial pressure of 0 mmHg',
      'Iatrogenic right ventricular free-wall puncture; take immediately to emergency sternotomy',
      'Chronic calcific end-stage constriction; immediate radical surgical pericardiectomy today is mandatory because anti-inflammatory drugs never reverse effusive-constrictive pericarditis',
      'Acute pulmonary embolism unmasked by fluid drainage; give systemic alteplase',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Effusive-constrictive pericarditis (ECP) is defined classically by the Sagristà-Sauleda haemodynamic criterion: FAILURE OF RIGHT ATRIAL PRESSURE TO FALL BY >=50% OR TO <10 mmHg AFTER COMPLETE NORMALISATION OF INTRAPERICARDIAL PRESSURE TO ~0 mmHg via pericardiocentesis! Draining the fluid relieves parietal tamponade (blunted Y descent) and immediately unmasks underlying non-compliant VISCERAL pericardial constriction (steep Y descent, dip-and-plateau, Kussmaul sign, septal bounce). Crucially, under the 2025 ESC Myocarditis/Pericarditis Guidelines, when ECP is driven by ACTIVE INFLAMMATION (elevated CRP, subacute onset, bright pericardial LGE on CMR — i.e., transient constrictive physiology), FIRST-LINE MANAGEMENT is a 2–3 month trial of intensive ANTI-INFLAMMATORY THERAPY (NSAID + colchicine, escalating to low-to-moderate dose corticosteroids or anti-IL-1 agents if refractory) — which achieves complete medical resolution in up to 50–70% of non-calcific inflammatory cases, reserving surgical pericardiectomy for chronic persistent (>3–6 months) or calcific constriction!',
    incorrectOptionExplanations: {
      '1': 'Intrapericardial pressure fell cleanly to 0 mmHg, proving complete evacuation of free pericardial fluid.',
      '2': 'Iatrogenic RV puncture causes acute haemorrhagic shock and rising intrapericardial pressure, not 0 mmHg intrapericardial pressure with a crisp W-shaped constrictive RA waveform.',
      '3': 'Active subacute inflammation (CRP 84, intense CMR pericardial LGE) signals REVERSIBLE transient effusive-constrictive pericarditis that should receive an anti-inflammatory trial FIRST before high-risk pericardiectomy.',
      '4': 'Massive PE does not produce classic equalised dip-and-plateau constrictive physiology after pericardiocentesis.',
    },
    pathophysiology:
      'Fibrinous inflammation stiffens the visceral epicardial layer while producing a concomitant pericardial effusion; evacuating the effusion relieves fluid tamponade but leaves the rigid visceral epicardial rind constricting mid-to-late diastolic filling.',
    clinicalReasoning:
      'Recognise the classic cath-lab unmasking of Effusive-Constrictive Pericarditis: Intrapericardial pressure drops to 0 mmHg, YET RAP stays >10 mmHg (fails to fall >=50%) and Y descent suddenly deepens! Check CRP + CMR pericardial LGE -> if inflamed, treat medically with NSAID + colchicine (± steroids) FIRST!',
    clinicalManagementImplications:
      'Rule out tuberculosis/malignancy on drained pericardial fluid, start high-dose ibuprofen/aspirin + colchicine (adding steroids/anakinra if refractory), and repeat echocardiography/CRP at 8–12 weeks before contemplating pericardiectomy.',
    examinationPearl:
      'Effusive-constrictive pericarditis = intrapericardial pressure drops to 0 mmHg after drainage, YET RAP stays >=10 mmHg (<50% drop) and Y descent deepens! If active inflammation (high CRP / CMR LGE) -> anti-inflammatory trial FIRST (NSAID + colchicine) before surgery!',
    commonExaminationTrap:
      'Sending an actively inflamed subacute effusive-constrictive pericarditis patient straight to radical pericardiectomy without an anti-inflammatory trial.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics', 'cmr', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0292',
    batchId: 'phase-7a-batch-06',
    title: 'Tuberculous pericarditis diagnosis and adjunctive corticosteroid evidence (IMPI)',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Infectious pericarditis — tuberculous pericarditis and constriction prevention',
    learningObjective: 'Diagnose tuberculous pericarditis via lymphocytic exudate with markedly elevated pericardial fluid ADA (>=40 U/L) and apply IMPI trial evidence regarding adjunctive corticosteroids in HIV-negative versus HIV-positive patients.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '47-year-old HIV-negative man recently arrived from a high-TB-prevalence region presenting with 6 weeks of night sweats, weight loss, fever, and a large subacute pericardial effusion with fibrinous strands.',
    medicalHistory: 'HIV-negative, no prior malignancy; chest radiograph shows mediastinal lymphadenopathy.',
    clinicalExamination: 'Temp 38.1°C, BP 112/72 mmHg, HR 102 bpm, raised JVP.',
    clinicalVignette:
      'A 47-year-old HIV-negative man from a TB-endemic country presents with 6 weeks of fever, night sweats, weight loss, and a large pericardial effusion with thickened fibrinous strands on echocardiography. Pericardiocentesis yields straw-coloured lymphocytic exudative fluid with markedly elevated adenosine deaminase (ADA) of 72 U/L (diagnostic cut-off >=40 U/L) and positive GeneXpert MTB/RIF for rifampicin-sensitive Mycobacterium tuberculosis. Based on the IMPI randomised trial and 2025 ESC Myocarditis/Pericarditis Guidelines, what is the optimal medical regimen?',
    investigations: [
      { label: 'Pericardial fluid', value: 'Lymphocytic exudate, ADA 72 U/L (>=40 U/L), GeneXpert MTB/RIF positive (rifampicin-sensitive)', abnormal: true },
      { label: 'Serology', value: 'HIV negative', abnormal: false },
    ],
    options: [
      'High-dose ibuprofen and colchicine monotherapy without antituberculous antibiotics',
      'Standard 6-month quadruple antituberculous therapy (isoniazid, rifampicin, pyrazinamide, ethambutol for 2 months followed by isoniazid + rifampicin for 4 months — Class I) PLUS consider adjunctive oral prednisolone taper over 6 weeks (Class IIb in HIV-NEGATIVE patients to reduce progression to constrictive pericarditis and hospitalisations, per the IMPI trial — avoiding steroids in HIV-positive patients due to excess Kaposi sarcoma/malignancy)',
      'Two weeks of intravenous ceftriaxone followed by immediate pericardiectomy',
      'High-dose corticosteroids alone for 3 months before starting antituberculous therapy',
      'Standard quadruple anti-TB therapy with strict prohibition against corticosteroids in HIV-negative patients',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Tuberculosis is the #1 cause of pericardial effusion and constrictive pericarditis worldwide (accounting for >60–70% of cases in endemic regions). High pericardial fluid ADA (>=40 U/L) or unstimulated IFN-gamma strongly supports the diagnosis alongside AFB smear/culture/GeneXpert MTB/RIF. Standard 6-month quadruple anti-TB chemotherapy (2 months RIPE -> 4 months RI) is Class I mandatory. In the landmark IMPI randomised trial (NEJM 2014, 1,400 patients), adjunctive oral prednisolone (6-week taper) did NOT reduce the primary composite of death/tamponade/constriction overall, BUT significantly REDUCED the incidence of CONSTRICTIVE PERICARDITIS by 44% (4.4% vs 7.8%) and hospitalisations — at the cost of increased HIV-associated malignancies (Kaposi sarcoma) specifically in HIV-POSITIVE patients! Therefore, ESC Guidelines state adjunctive corticosteroids may be considered (Class IIb) specifically in HIV-NEGATIVE patients with TB pericarditis to prevent constriction, while AVOIDING routine steroids in HIV-positive patients!',
    incorrectOptionExplanations: {
      '0': 'Treating active tuberculous pericarditis with NSAID/colchicine alone without anti-TB drugs is fatal.',
      '2': 'Ceftriaxone has zero activity against Mycobacterium tuberculosis.',
      '3': 'Giving corticosteroids without concurrent anti-TB chemotherapy causes fulminant disseminated miliary tuberculosis.',
      '4': 'The excess Kaposi sarcoma malignancy signal in IMPI occurred in HIV-positive patients; in HIV-negative patients, adjunctive prednisolone significantly reduced progression to constriction (Class IIb).',
    },
    pathophysiology:
      'Delayed-type Th1 cell-mediated granulomatous hypersensitivity against mycobacterial antigens in the pericardial space drives dense fibrinous exudation and late fibrotic/calcific scarring into chronic constrictive pericarditis.',
    clinicalReasoning:
      'TB Pericarditis board pearls: (1) Pericardial fluid ADA >=40 U/L (lymphocytic exudate) = diagnostic hallmark; (2) 6-month RIPE anti-TB therapy = Class I; (3) IMPI trial steroid nuance: Adjunctive prednisolone cuts constriction by 44% (consider in HIV-NEGATIVE, AVOID in HIV-POSITIVE due to Kaposi sarcoma risk!).',
    clinicalManagementImplications:
      'Start 6-month RIPE antituberculous therapy immediately (plus pyridoxine), consider a 6-week tapering oral prednisolone course given his HIV-negative status and fibrinous effusion, and monitor serially by echocardiography for constrictive progression.',
    examinationPearl:
      'TB pericarditis (lymphocytic exudate, ADA >=40 U/L): 6-month RIPE anti-TB therapy (Class I) + IMPI trial: adjunctive prednisolone reduces constriction by 44% (Class IIb in HIV-NEGATIVE; AVOID in HIV-POSITIVE due to HIV-associated malignancy/Kaposi sarcoma).',
    commonExaminationTrap:
      'Giving routine steroids in HIV-positive TB pericarditis (IMPI malignancy harm) or missing the diagnostic significance of pericardial fluid ADA >=40 U/L.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0293',
    batchId: 'phase-7a-batch-06',
    title: 'Early aggressive aortic root surgical thresholds in Loeys-Dietz syndrome (TGFBR1/2)',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Heritable thoracic aortic diseases — Loeys-Dietz vs Marfan syndrome',
    learningObjective: 'Distinguish Loeys-Dietz syndrome (hypertelorism, bifid uvula, arterial tortuosity, TGFBR1/2 pathogenic variants) from Marfan syndrome and recommend prophylactic valve-sparing aortic root replacement at much smaller diameters (40–45 mm).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '26-year-old man with hypertelorism, a bifid uvula, translucent skin, widespread cervical arterial tortuosity, and a confirmed pathogenic TGFBR2 mutation.',
    medicalHistory: 'No ectopia lentis; mother died suddenly of an acute Type A aortic dissection at age 34 with an aortic root diameter of 44 mm.',
    clinicalExamination: 'BP 112/68 mmHg, HR 62 bpm on losartan + bisoprolol, bifid uvula, mild pectus excavatum.',
    clinicalVignette:
      'A 26-year-old man with a confirmed pathogenic TGFBR2 mutation (Loeys-Dietz syndrome Type 2; clinical findings of hypertelorism, bifid uvula, and marked carotid/vertebral arterial tortuosity) undergoes surveillance ECG-gated CT aortography. His aortic root at the sinuses of Valsalva now measures 43 mm (up from 40 mm 12 months ago, +3 mm/year) with mild aortic regurgitation. His mother died of Type A dissection at age 34 with a 44 mm root. Under the 2024 ESC PAAD and 2022 ACC/AHA Aortic Disease Guidelines, what is the recommended surgical threshold and management?',
    investigations: [
      { label: 'Genetics & Phenotype', value: 'Pathogenic TGFBR2 variant (Loeys-Dietz syndrome), hypertelorism, bifid uvula, marked arterial tortuosity', abnormal: true },
      { label: 'ECG-gated CT Aortogram', value: 'Aortic root diameter 43 mm (+3 mm/year growth); maternal dissection at 44 mm', abnormal: true },
    ],
    options: [
      'Wait until the aortic root reaches >=55 mm, identical to sporadic tricuspid degenerative thoracic aortic aneurysm',
      'Wait until the aortic root reaches >=50 mm, identical to uncomplicated Marfan syndrome without risk factors',
      'Recommend PROPHYLACTIC VALVE-SPARING AORTIC ROOT REPLACEMENT NOW (Class I/IIa threshold >=40–45 mm in Loeys-Dietz syndrome with TGFBR1/TGFBR2 pathogenic variants, especially >=40 mm with high-risk features such as family history of dissection <45 mm, rapid growth >=3 mm/yr, or severe systemic craniofacial/tortuosity features) PLUS head-to-pelvis arterial MRA/CTA surveillance',
      'Perform percutaneous thoracic endovascular aortic repair (TEVAR) across the aortic root',
      'Discontinue losartan and beta-blocker once surgical referral is made because medical therapy has no role in Loeys-Dietz syndrome',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Loeys-Dietz syndrome (LDS — autosomal dominant mutations in TGF-beta pathway genes: TGFBR1, TGFBR2, SMAD3, TGFB2, TGFB3) causes an EXTREMELY AGGRESSIVE heritable pan-arterial aortopathy characterised by arterial tortuosity, craniofacial features (hypertelorism, bifid uvula/cleft palate), translucent skin, ABSENCE of ectopia lentis (unlike Marfan!), and aortic dissections occurring at MUCH SMALLER DIAMETERS and YOUNGER AGES than Marfan syndrome! Both the 2024 ESC PAAD Guidelines and 2022 ACC/AHA Aortic Disease Guidelines recommend prophylactic aortic root replacement (ideally valve-sparing David procedure) at >=45 mm in LDS generally — and as low as >=40 mm (Class IIa/I) in TGFBR1/TGFBR2 carriers with HIGH-RISK FEATURES (family history of dissection, rapid expansion >=3 mm/year, severe craniofacial features/arterial tortuosity, or female sex with small BSA)! Because aneurysms/dissections occur throughout the entire arterial tree (cerebral, cervical, visceral, iliac), lifelong HEAD-TO-PELVIS MRA/CTA imaging is mandatory, alongside beta-blocker + ARB (losartan/irbesartan) therapy.',
    incorrectOptionExplanations: {
      '0': 'Waiting until 55 mm (sporadic aneurysm threshold) is lethal in Loeys-Dietz syndrome, where dissections routinely strike at 40–45 mm.',
      '1': 'The standard Marfan threshold (50 mm without risk factors; 45 mm with risk factors) is too high for high-risk TGFBR1/2 Loeys-Dietz syndrome.',
      '3': 'TEVAR cannot treat the aortic root/coronary ostia and is generally contraindicated (Class III) in connective tissue disorders (Marfan/LDS/vEDS) due to fragile aortic walls causing retrograde dissection and stent-graft failure.',
      '4': 'Beta-blockers and ARBs (losartan) are continued lifelong to blunt aortic wall shear stress and TGF-beta signalling.',
    },
    pathophysiology:
      'Paradoxical hyperactivation of canonical/non-canonical TGF-beta signalling (increased SMAD2/3 phosphorylation) drives aggressive medial elastin fragmentation, collagen disorganisation, and catastrophic dissection at relatively small root diameters.',
    clinicalReasoning:
      'Memorise the descending prophylactic aortic root surgical ladder: (1) Sporadic TAV = >=55 mm (50–52 mm at expert centres); (2) Bicuspid AV = >=55 mm (>=50 mm with risk factors/coarctation); (3) Marfan (FBN1) = >=50 mm (>=45 mm with risk factors); (4) Loeys-Dietz (TGFBR1/2) = >=45 mm (>=40 mm with high-risk features — bifid uvula/hypertelorism/arterial tortuosity + head-to-pelvis imaging)!',
    clinicalManagementImplications:
      'Refer promptly to an experienced aortic surgical centre for prophylactic valve-sparing root replacement (David procedure), maintain losartan + bisoprolol, and perform baseline + serial head-to-pelvis MRA/CTA.',
    examinationPearl:
      'Loeys-Dietz syndrome (TGFBR1/2, bifid uvula, hypertelorism, arterial tortuosity, NO ectopia lentis) -> Prophylactic aortic root surgery at 40–45 mm (lower than Marfan 45–50 mm!) + head-to-pelvis imaging + avoid TEVAR.',
    commonExaminationTrap:
      'Using the 50 mm Marfan or 55 mm sporadic surgical threshold in a TGFBR2 Loeys-Dietz patient with a 43 mm expanding root.',
    guidelineIds: [
      { id: 'acc-aha-2022-aortic', recommendationClass: 'Class I', levelOfEvidence: 'Level C-LD' },
      { id: 'esc-2024-paad', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0294',
    batchId: 'phase-7a-batch-06',
    title: 'Diagnosis and safe anticoagulation of acute pulmonary embolism in pregnancy',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Venous thromboembolism in pregnancy — diagnostic pathway and LMWH therapy',
    learningObjective: 'Manage haemodynamically stable acute pulmonary embolism in pregnancy with therapeutic weight-adjusted low-molecular-weight heparin (LMWH), strictly avoiding DOACs and warfarin for VTE in pregnancy, and applying radiation-minimised imaging pathways.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '30-year-old woman at 26 weeks’ gestation presenting with acute pleuritic right-sided chest pain, dyspnoea, tachycardia, and a swollen tender left calf.',
    medicalHistory: 'Uncomplicated pregnancy at 26 weeks; no renal impairment (eGFR >90), no heparin allergy or HIT.',
    clinicalExamination: 'BP 118/72 mmHg, HR 112 bpm, SpO2 94% on room air, swollen warm tender left calf (3.5 cm asymmetry).',
    clinicalVignette:
      'A 30-year-old woman at 26 weeks’ gestation presents haemodynamically stable (BP 118/72 mmHg, HR 112 bpm, SpO2 94%) with acute pleuritic chest pain and a swollen tender left calf. Bilateral lower-limb venous compression ultrasonography immediately confirms an acute proximal left iliofemoral deep vein thrombosis (DVT). Because acute VTE is already confirmed and she has pleuritic symptoms consistent with concurrent PE, what is the FIRST-LINE diagnostic decision regarding chest radiation AND first-line anticoagulant regimen under the 2019 ESC Acute PE and 2025 ESC Pregnancy CVD Guidelines?',
    investigations: [
      { label: 'Bilateral leg venous CUS', value: 'Confirmed acute proximal left iliofemoral DVT (non-compressible)', abnormal: true },
      { label: 'Haemodynamics', value: 'BP 118/72 mmHg, HR 112 bpm, SpO2 94% (haemodynamically stable)', abnormal: true },
    ],
    options: [
      'Perform immediate high-dose CT pulmonary angiography regardless of the positive DVT ultrasound, then initiate oral apixaban 10 mg twice daily',
      'Start oral warfarin immediately (target INR 2.0–3.0) because warfarin is safe in the second trimester for VTE and preferred over injections',
      'Insert a permanent inferior vena cava filter instead of anticoagulation to protect the fetus from bleeding',
      'Avoid unnecessary chest ionising radiation (positive proximal DVT ultrasound already establishes the mandatory indication for full therapeutic VTE anticoagulation!) and immediately initiate therapeutic weight-adjusted subcutaneous LOW-MOLECULAR-WEIGHT HEPARIN (LMWH — Class I, Level B, dosed by early-pregnancy weight; DOACs are strictly contraindicated in pregnancy and breastfeeding)',
      'Withhold anticoagulation until a negative D-dimer excludes PE completely',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Venous thromboembolism (VTE/PE) is a leading cause of maternal mortality in developed nations. The 2019 ESC Acute PE and 2025 ESC Pregnancy CVD Guidelines establish an elegant radiation-sparing diagnostic pathway: (1) In a pregnant woman with suspected PE and leg symptoms (or positive YEARS criteria), perform BILATERAL LOWER-LIMB COMPRESSION ULTRASOUND (CUS) FIRST! If proximal DVT is confirmed (Class IIa/I), full therapeutic anticoagulation is ALREADY mandated -> NO further chest CTPA or V/Q radiation is required (unless haemodynamically unstable)! (If CUS is negative and CXR is normal, perfusion V/Q scan gives lower maternal breast radiation than CTPA, though modern low-dose CTPA is safe when CXR is abnormal — never withhold needed imaging for fear of fetal radiation, as both V/Q and low-dose CTPA deliver far below the 50 mSv fetal hazard threshold!). (2) FIRST-LINE ANTICOAGULATION (Class I, Level B): Therapeutic fixed weight-adjusted (early-pregnancy body weight) subcutaneous LOW-MOLECULAR-WEIGHT HEPARIN (LMWH — does NOT cross the placenta!). DOACs (apixaban, rivaroxaban, edoxaban, dabigatran) cross the placenta and are STRICTLY CONTRAINDICATED (Class III) throughout pregnancy and breastfeeding; warfarin crosses the placenta (teratogenic/fetal ICH) and is NOT used for pregnancy VTE (reserved only for specific mechanical heart valves!). Continue anticoagulation throughout pregnancy and for at least 6 weeks postpartum (minimum 3 months total), withholding LMWH >=24 hours before neuraxial epidural/spinal anaesthesia!',
    incorrectOptionExplanations: {
      '0': 'Once proximal DVT is confirmed by CUS in a stable pregnant woman, chest CTPA is unnecessary (spares maternal breast radiation), AND DOACs (apixaban) are Class III contraindicated in pregnancy.',
      '1': 'Warfarin crosses the placenta causing fetal anticoagulation/intracranial haemorrhage and embryopathy; LMWH is Class I first-line for VTE in pregnancy.',
      '2': 'IVC filters carry high migration/thrombosis complications in pregnancy and are only used if therapeutic anticoagulation is strictly contraindicated.',
      '4': 'D-dimer rises physiologically in pregnancy, and she ALREADY has a confirmed proximal DVT on ultrasound.',
    },
    pathophysiology:
      'Pregnancy induces Virchow’s triad — hypercoagulability (elevated factors VII/VIII/X/fibrinogen, reduced protein S), venous stasis from gravid uterine compression of the left iliac vein (classically left-sided DVT!), and vascular trauma at delivery.',
    clinicalReasoning:
      'Pregnancy PE exam algorithm: (1) Leg symptoms -> Bilateral venous CUS FIRST (if proximal DVT positive -> treat directly, skip chest radiation!); (2) Drug of choice = Therapeutic weight-adjusted LMWH (Class I; does NOT cross placenta); (3) NEVER give DOACs in pregnancy/breastfeeding (Class III); (4) Stop therapeutic LMWH >=24 hours before epidural/spinal anaesthesia!',
    clinicalManagementImplications:
      'Start therapeutic weight-adjusted LMWH (e.g., enoxaparin 1 mg/kg BD or tinzaparin 175 U/kg OD) immediately, plan delivery with multidisciplinary cardio-obstetrics (>=24 h gap before neuraxial anaesthesia), and continue LMWH (or switch to warfarin — which IS safe in breastfeeding!) for >=6 weeks postpartum.',
    examinationPearl:
      'Pregnant suspected PE + positive leg DVT ultrasound -> SKIP chest CTPA radiation and start therapeutic weight-adjusted LMWH (Class I)! DOACs are Class III contraindicated in pregnancy & breastfeeding; hold therapeutic LMWH >=24 h before epidural!',
    commonExaminationTrap:
      'Prescribing a DOAC in pregnancy or ordering CTPA after proximal DVT is already proven on leg ultrasound.',
    guidelineIds: [
      { id: 'esc-2025-pregnancy', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2019-acute-pe', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0295',
    batchId: 'phase-7a-batch-06',
    title: 'Ibrutinib (BTK inhibitor) atrial fibrillation, hypertension, and bleeding management',
    category: 'Cardio-oncology',
    subcategory: 'Targeted haematological therapies — Bruton tyrosine kinase inhibitor cardiotoxicity',
    learningObjective: 'Manage ibrutinib-induced atrial fibrillation and hypertension under 2022 ESC Cardio-Oncology Guidelines, accounting for BTK platelet-aggregation inhibition, CYP3A4/P-gp drug interactions, and safer transition to second-generation BTK inhibitors (acalabrutinib/zanubrutinib).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '69-year-old man with chronic lymphocytic leukaemia (CLL) taking ibrutinib for 10 months who develops new-onset persistent atrial fibrillation, severe hypertension (166/94 mmHg), and easy skin bruising.',
    medicalHistory: 'CLL in excellent remission on ibrutinib 420 mg daily, hypertension, diabetes (CHA2DS2-VA = 3); platelet count 125 x 10^9/L.',
    clinicalExamination: 'BP 166/94 mmHg, HR 114 bpm irregularly irregular, scattered forearm ecchymoses, clear lungs.',
    clinicalVignette:
      'A 69-year-old man with chronic lymphocytic leukaemia (CLL) in remission on first-generation Bruton tyrosine kinase (BTK) inhibitor ibrutinib develops new-onset atrial fibrillation (ventricular rate 114 bpm, CHA2DS2-VA = 3), worsening hypertension (BP 166/94 mmHg), and mucocutaneous bruising. His platelet count is 125 x 10^9/L and renal function is normal. Under the 2022 ESC Cardio-Oncology Guidelines, which rate-control, anticoagulation, and oncology-coordination strategy is MOST APPROPRIATE?',
    investigations: [
      { label: '12-lead ECG & BP', value: 'New-onset atrial fibrillation at 114 bpm; BP 166/94 mmHg', abnormal: true },
      { label: 'Haematology & Stroke score', value: 'Platelets 125 x 10^9/L, CHA2DS2-VA = 3, taking ibrutinib (CYP3A4 substrate & P-gp inhibitor with antiplatelet effect)', abnormal: true },
    ],
    options: [
      'Prescribe diltiazem for rate control plus dabigatran + aspirin for stroke prevention while continuing ibrutinib indefinitely',
      'Prescribe verapamil plus amiodarone immediately to restore sinus rhythm while continuing ibrutinib',
      'Start warfarin plus clopidogrel because VKAs have the lowest bleeding risk with ibrutinib',
      'Discontinue CLL therapy permanently without consulting haematology because BTK inhibitor AF is universally fatal',
      'Use a BETA-BLOCKER (avoiding CYP3A4/P-gp inhibitors verapamil, diltiazem, and amiodarone, which spike ibrutinib toxicity!), initiate a DOAC (preferring apixaban/edoxaban over warfarin/dabigatran while avoiding concomitant aspirin/antiplatelets due to ibrutinib’s off-target platelet inhibition!), treat hypertension aggressively, and liaise with haematology to consider switching to a more selective second-generation BTK inhibitor (acalabrutinib or zanubrutinib) with much lower AF and cardiac toxicity',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'First-generation BTK inhibitor IBRUTINIB causes three signature cardiovascular toxicities (via off-target inhibition of cardiac C-terminal Src kinase [CSK] and Tec platelet kinases): (1) ATRIAL FIBRILLATION (10–16% incidence, plus ventricular arrhythmias!); (2) New or worsening HYPERTENSION (up to 70–80%); and (3) ANTIPLATELET BLEEDING DIATHESIS (even with normal platelet counts!). Managing ibrutinib-AF requires navigating THREE critical pharmacology traps highlighted in the 2022 ESC Cardio-Oncology Guidelines: (1) RATE CONTROL: Prefer BETA-BLOCKERS — AVOID verapamil, diltiazem, amiodarone, and dronedarone (strong/moderate CYP3A4 inhibitors that massively elevate ibrutinib plasma levels and toxicity!) and avoid digoxin (ibrutinib inhibits P-gp, spiking digoxin toxicity!); (2) ANTICOAGULATION: DOACs (especially apixaban/edoxaban) are preferred over warfarin (excess ICH risk in trials) and over dabigatran (P-gp interaction with ibrutinib!), while STRICTLY AVOIDING unnecessary aspirin/DAPT (compounding BTK antiplatelet bleeding!); (3) ONCOLOGY COLLABORATION: Rather than abruptly stopping effective CLL therapy unilaterally, discuss switching to a selective second-generation BTK inhibitor (acalabrutinib — ELEVATE-RR; or zanubrutinib — ALPINE), which reduces AF incidence by ~60–75% with equal or superior CLL efficacy!',
    incorrectOptionExplanations: {
      '0': 'Diltiazem (CYP3A4 inhibitor) spikes ibrutinib levels, dabigatran interacts with P-gp inhibition by ibrutinib, and adding aspirin compounds BTK antiplatelet bleeding.',
      '1': 'Both verapamil and amiodarone inhibit CYP3A4/P-gp and dangerously increase ibrutinib toxicity.',
      '2': 'Warfarin carries excessive major/intracranial bleeding with ibrutinib, and clopidogrel is contraindicated alongside OAC + BTK antiplatelet effect.',
      '3': 'Oncology therapy should NEVER be stopped unilaterally without haematology collaboration; switching to acalabrutinib/zanubrutinib preserves CLL remission safely.',
    },
    pathophysiology:
      'Ibrutinib off-target inhibition of atrial C-terminal Src kinase (CSK) promotes atrial fibrosis and electrical remodelling (AF), while Tec kinase blockade impairs collagen-mediated platelet aggregation.',
    clinicalReasoning:
      'Ibrutinib-AF 4-point cardio-oncology checklist: (1) Rate control = Beta-blocker (NO diltiazem/verapamil/amiodarone/digoxin — CYP3A4 & P-gp interactions!); (2) OAC = DOAC (apixaban preferred over warfarin/dabigatran; NO added aspirin!); (3) Treat HTN; (4) Liaise with haematology to switch to acalabrutinib/zanubrutinib!',
    clinicalManagementImplications:
      'Start bisoprolol/metoprolol for AF rate control, start apixaban (stopping any non-essential antiplatelets/NSAIDs), optimise antihypertensives (ACEi/ARB + amlodipine), and coordinate with haematology regarding switching from ibrutinib to acalabrutinib or zanubrutinib.',
    examinationPearl:
      'Ibrutinib causes AF + severe HTN + platelet-inhibition bleeding -> Use BETA-BLOCKER (avoid diltiazem/verapamil/amiodarone/digoxin CYP3A4/P-gp interactions!) + DOAC (apixaban preferred; NO aspirin!) + discuss switching to acalabrutinib/zanubrutinib with haematology.',
    commonExaminationTrap:
      'Prescribing diltiazem, verapamil, amiodarone, or digoxin for ibrutinib-induced atrial fibrillation.',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0296',
    batchId: 'phase-7a-batch-06',
    title: 'Staphylococcal prosthetic valve endocarditis antibiotic regimen and rifampicin timing',
    category: 'Infective endocarditis',
    subcategory: 'Prosthetic valve infective endocarditis — biofilm-directed antimicrobial therapy',
    learningObjective: 'Prescribe guideline-directed combination antimicrobial therapy for methicillin-sensitive staphylococcal prosthetic valve endocarditis (antistaphylococcal beta-lactam + gentamicin + delayed rifampicin after 3–5 days of bacteraemia clearance) plus early Heart Team surgical evaluation.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '66-year-old man who underwent mechanical aortic valve replacement 5 months ago presenting with fever, chills, and methicillin-sensitive Staphylococcus aureus (MSSA) prosthetic valve endocarditis.',
    medicalHistory: 'Mechanical AVR 5 months ago (early PVE <12 months), new first-degree AV block (PR lengthened from 170 to 260 ms).',
    clinicalExamination: 'Temp 38.8°C, BP 116/70 mmHg, HR 98 bpm, crisp mechanical click but new early diastolic murmur.',
    clinicalVignette:
      'Five months after mechanical aortic valve replacement, a 66-year-old man develops fever, persistent methicillin-sensitive Staphylococcus aureus (MSSA) bacteraemia, a new PR interval prolongation from 170 ms to 260 ms, and a small perivalvular aortic root abscess with mild paravalvular regurgitation on TOE. According to the 2023 ESC Infective Endocarditis Guidelines, what is the CORRECT antimicrobial regimen (including rifampicin timing) and surgical strategy?',
    investigations: [
      { label: 'Blood cultures & TOE', value: 'MSSA bacteraemia; mechanical aortic valve with perivalvular root abscess and mild PVL', abnormal: true },
      { label: 'Serial ECG', value: 'New PR prolongation from 170 ms to 260 ms (signalling aortic root abscess invading conduction system)', abnormal: true },
    ],
    options: [
      'Start intravenous flucloxacillin/cloxacillin (or cefazolin) for >=6 weeks PLUS intravenous gentamicin for 2 weeks PLUS ADD RIFAMPICIN ONLY AFTER 3–5 DAYS of effective bactericidal therapy (once bacteraemia has cleared, to penetrate prosthetic biofilm while preventing rapid rifampicin resistance) — AND coordinate URGENT SURGICAL DEBRIDEMENT/VALVE REPLACEMENT (Class I for locally uncontrolled infection/aortic root abscess with new AV block)',
      'Treat with intravenous flucloxacillin monotherapy for 2 weeks without rifampicin or surgery',
      'Start high-dose oral rifampicin monotherapy on day 1 before intravenous beta-lactams to immediately sterilise the prosthetic sewing ring',
      'Switch to oral amoxicillin immediately on day 3 per the POET trial because the patient is haemodynamically stable',
      'Add rifampicin only for native valve endocarditis, because rifampicin is contraindicated in prosthetic valve endocarditis',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Staphylococcal PROSTHETIC VALVE ENDOCARDITIS (PVE) carries ~30–50% mortality because staphylococci form dense protective biofilms on the prosthetic sewing ring and aggressively invade the aortic annulus (causing perivalvular abscess — classically heralded by NEW PR PROLONGATION or AV block!). Under the 2023 ESC Infective Endocarditis Guidelines: (1) ANTIMICROBIALS (Class I): Antistaphylococcal beta-lactam (flucloxacillin/oxacillin/cloxacillin — or vancomycin/daptomycin if MRSA) for >=6 weeks + gentamicin (2 weeks) + RIFAMPICIN (for >=6 weeks) to penetrate deep dormant prosthetic-surface biofilms! CRITICAL BOARD PEARL: Rifampicin MUST BE DELAYED FOR 3–5 DAYS until active bacteraemia clears on bactericidal therapy (starting rifampicin on day 1 during high-burden bacteraemia rapidly selects for rpoB-mutant rifampicin resistance and can antagonise early beta-lactam killing, plus remember rifampicin potently induces CYP450, slashing warfarin INR -> monitor INR closely!); (2) SURGERY (Class I — URGENT within 3–5 days): Perivalvular abscess, fistula, pseudoaneurysm, prosthetic dehiscence, or new conduction block = LOCALLY UNCONTROLLED INFECTION requiring urgent surgical debridement and root/valve reconstruction! (Note: Rifampicin is NOT used in native valve staphylococcal IE!).',
    incorrectOptionExplanations: {
      '1': 'Beta-lactam monotherapy for 2 weeks fails to eradicate prosthetic biofilm and leaves an aortic root abscess to rupture or cause complete heart block.',
      '2': 'Starting rifampicin monotherapy or day-1 rifampicin during active high-burden bacteraemia rapidly induces rifampicin resistance.',
      '3': 'POET oral step-down strictly EXCLUDES uncontrolled local infection/abscess and requires >=10 days of IV therapy plus negative blood cultures and stable TOE.',
      '4': 'The exact opposite is true: rifampicin is specifically indicated for PROSTHETIC valve staphylococcal endocarditis (biofilm penetration) and is NOT recommended in uncomplicated native valve IE!',
    },
    pathophysiology:
      'Biofilm-embedded dormant staphylococci on prosthetic sewing rings resist cell-wall beta-lactams; rifampicin penetrates biofilms to inhibit bacterial RNA polymerase, while root abscess extension into the membranous septum compresses the His-AV node (lengthening PR interval).',
    clinicalReasoning:
      'Staphylococcal PVE 3-point rule: (1) New PR prolongation/AV block in aortic IE = AORTIC ROOT ABSCESS -> Urgent Class I surgery; (2) Triple therapy (Beta-lactam/Vanc >=6 wk + Gentamicin 2 wk + Rifampicin >=6 wk); (3) DELAY rifampicin 3–5 days until bacteraemia clears (and watch for warfarin INR plummeting from rifampicin CYP induction!).',
    clinicalManagementImplications:
      'Initiate IV flucloxacillin + gentamicin immediately, add rifampicin at day 3–5 after blood cultures clear (closely monitoring warfarin INR/heparin bridging), perform daily ECGs for AV block, and arrange urgent Endocarditis Team cardiac surgery.',
    examinationPearl:
      'Staphylococcal PVE: >=6 wk beta-lactam (or vanc/dapto) + 2 wk gentamicin + DELAYED rifampicin (start day 3–5 AFTER bacteraemia clears to avoid resistance!). New PR prolongation in aortic IE = perivalvular abscess -> URGENT Class I surgery!',
    commonExaminationTrap:
      'Starting rifampicin on day 1 during active bacteraemia, forgetting rifampicin is for PROSTHETIC (not native) staphylococcal IE, or missing new PR prolongation as a root abscess warning.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'duke-iscvid-2023-ie-criteria', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0297',
    batchId: 'phase-7a-batch-06',
    title: 'Post-cardiac arrest temperature control (TTM2) and >=72-hour neuroprognostication',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Post-resuscitation intensive care — targeted temperature control',
    learningObjective: 'Apply TTM2 trial evidence favouring strict active fever prevention (<=37.5°C for >=72 hours) over mandatory 33°C hypothermia and defer definitive neurological prognostication until at least 72 hours post-ROSC.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '61-year-old man remaining comatose (GCS 4) 6 hours after return of spontaneous circulation (ROSC) following a witnessed ventricular fibrillation out-of-hospital cardiac arrest.',
    medicalHistory: 'Emergency angiography showed acute LAD occlusion successfully treated with primary PCI; intubated on ICU, haemodynamically stable on low-dose norepinephrine.',
    clinicalExamination: 'Comatose (sedated), core temperature 37.9°C, BP 112/68 mmHg, HR 86 bpm.',
    clinicalVignette:
      'Six hours after return of spontaneous circulation (ROSC) and successful primary PCI for an anterior STEMI ventricular fibrillation arrest, a 61-year-old man remains comatose in the cardiac ICU with a rising core temperature of 37.9°C. Two questions arise on ward rounds: (1) What is the optimal temperature target based on the TTM2 randomised trial? (2) When can formal neurological prognostication for withdrawal of life-sustaining therapy be reliably performed?',
    investigations: [
      { label: 'Post-ROSC status', value: '6 hours post-ROSC, comatose on sedation, core temperature 37.9°C (febrile), post-primary PCI', abnormal: true },
    ],
    options: [
      'Rapidly cool to 32°C for 48 hours using ice-cold intravenous saline boluses and perform definitive withdrawal-of-care neuroprognostication at 18 hours post-ROSC',
      'Actively prevent fever by maintaining core temperature strictly <=37.5°C for at least 72 hours (per TTM2 trial, which showed NO survival or neurological advantage of 33°C hypothermia over normothermia/active fever prevention <=37.5°C, with fewer arrhythmias in normothermia) AND defer formal multimodal neuroprognostication until AT LEAST 72 HOURS post-ROSC (after full clearance of sedatives/neuromuscular blockers)',
      'Allow permissive fever up to 39.0°C because mild pyrexia accelerates post-ischaemic cerebral recovery',
      'Declare irreversible brain death immediately at 6 hours because his GCS is 4',
      'Administer prophylactic high-dose intravenous sodium bicarbonate and corticosteroids to all post-ROSC patients',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In the landmark TTM2 randomised trial (NEJM 2021, 1,900 comatose adult OHCA survivors), targeted hypothermia at 33°C for 28 hours did NOT reduce 6-month all-cause mortality (50% vs 48%, RR 1.04) or poor neurological outcome compared with targeted NORMOTHERMIA with strict ACTIVE FEVER PREVENTION (early pharmacological/device cooling whenever temperature reached >=37.8°C, maintaining <=37.5°C for 72 hours), while 33°C hypothermia caused significantly MORE haemodynamically compromising ARRHYTHMIAS (24% vs 16%, p<0.001)! Consequently, current 2022–2023 ESC / ERC-ESICM Post-Resuscitation Guidelines recommend continuous core temperature monitoring and ACTIVE FEVER PREVENTION (<=37.5°C for >=72 hours, Class I) in comatose post-ROSC patients (rapid prehospital cold saline boluses are Class III harmful — pulmonary oedema/re-arrest!). Equally crucial: NEVER perform definitive neuroprognostication before AT LEAST 72 HOURS post-ROSC (and only after complete sedative washout, using a MULTIMODAL bundle: neurological exam, EEG, NSE biomarkers, brain CT/MRI, and SSEP)!',
    incorrectOptionExplanations: {
      '0': 'TTM2 showed no benefit of 33°C over <=37.5°C normothermia (and higher arrhythmias), rapid cold saline boluses cause pulmonary oedema/re-arrest (Class III), and 18 hours is dangerously premature for neuroprognostication.',
      '2': 'Uncontrolled fever (>37.7°C) exacerbates secondary excitotoxic cerebral injury and significantly worsens neurological outcomes.',
      '3': 'GCS 4 at 6 hours under sedation has ZERO predictive value for permanent brain injury — premature withdrawal of care is a major preventable cause of death.',
      '4': 'Routine bicarbonate and corticosteroids are not recommended in uncomplicated post-ROSC care.',
    },
    pathophysiology:
      'Post-cardiac arrest syndrome triggers cerebral ischaemia-reperfusion injury and fever-driven metabolic excitotoxicity; strict fever prevention (<=37.5°C) limits secondary neuronal death without hypothermia-induced bradyarrhythmias, coagulopathy, or electrolyte shifts.',
    clinicalReasoning:
      'Post-OHCA ICU triad: (1) Active fever prevention <=37.5°C for >=72 h (TTM2 — Class I; avoid cold saline boluses); (2) Maintain normoxia (SpO2 94–98%, avoid hyperoxia), normocapnia, and MAP >=65 mmHg; (3) Multimodal neuroprognostication ONLY at >=72 hours post-ROSC off sedation!',
    clinicalManagementImplications:
      'Initiate active surface/antipyretic temperature control targeting <=37.5°C for 72 hours, avoid hyperoxia/hypotension, and wait >=72 hours off sedation before multimodal neurological prognostication.',
    examinationPearl:
      'TTM2 trial: Active fever prevention (<=37.5°C for >=72 hours) is non-inferior to 33°C hypothermia with fewer arrhythmias -> Class I continuous temperature monitoring & fever prevention; NEVER neuroprognosticate before 72 hours post-ROSC!',
    commonExaminationTrap:
      'Using cold saline boluses to force 32–33°C hypothermia or making withdrawal-of-life-support decisions at 24 hours post-ROSC.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cases', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0298',
    batchId: 'phase-7a-batch-06',
    title: 'Clopidogrel CYP2C19 interaction with omeprazole/esomeprazole and safe PPI gastroprotection',
    category: 'Cardiovascular pharmacology',
    subcategory: 'Antiplatelet pharmacokinetics — CYP2C19 prodrug activation and PPI selection',
    learningObjective: 'Recognise clopidogrel’s dependence on hepatic CYP2C19 two-step bioactivation and select pantoprazole (minimal CYP2C19 inhibition) over omeprazole/esomeprazole for Class I DAPT gastroprotection.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '74-year-old woman discharged on aspirin plus clopidogrel (and apixaban for AF) after complex coronary stenting, requiring mandatory proton pump inhibitor (PPI) gastroprotection.',
    medicalHistory: 'Prior peptic ulcer bleeding 3 years ago, persistent AF on apixaban, recent DES PCI for stable CCS (discharged on clopidogrel + apixaban).',
    clinicalExamination: 'BP 128/74 mmHg, HR 68 bpm, asymptomatic.',
    clinicalVignette:
      'A 74-year-old woman with a history of peptic ulcer disease and atrial fibrillation is discharged on clopidogrel 75 mg daily plus apixaban 5 mg twice daily after drug-eluting stent implantation. Under the 2023 ESC ACS and 2024 ESC CCS Guidelines, proton pump inhibitor (PPI) co-therapy is a Class I indication for GI bleeding prevention. Which PPI choice and pharmacological rationale is MOST APPROPRIATE alongside clopidogrel?',
    investigations: [
      { label: 'Antithrombotic regimen', value: 'Clopidogrel 75 mg daily + apixaban 5 mg twice daily; prior peptic ulcer bleed', abnormal: true },
    ],
    options: [
      'Avoid all PPIs completely because every PPI causes fatal stent thrombosis with clopidogrel',
      'Prescribe high-dose omeprazole 40 mg twice daily because omeprazole enhances CYP2C19 activation of clopidogrel',
      'Prescribe PANTOPRAZOLE (or rabeprazole/lansoprazole) — avoiding strong CYP2C19 inhibitors OMEPRAZOLE and ESOMEPRAZOLE, which competitively block hepatic CYP2C19 two-step conversion of the inactive clopidogrel prodrug into its active P2Y12-blocking thiol metabolite',
      'Prescribe cimetidine instead of a PPI because cimetidine has zero CYP450 drug interactions',
      'Switch clopidogrel to prasugrel 10 mg daily combined with full-dose apixaban to bypass CYP2C19',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Clopidogrel is an inactive thienopyridine PRODRUG requiring two-step hepatic bioactivation predominantly via cytochrome P450 2C19 (CYP2C19) to generate its active platelet P2Y12-inhibiting metabolite. Approximately 25–30% of European and up to 50–60% of East Asian individuals carry CYP2C19 loss-of-function alleles (*2, *3), causing high on-treatment platelet reactivity (HTPR) and higher stent thrombosis risk. Similarly, strong CYP2C19 inhibitors — specifically OMEPRAZOLE and ESOMEPRAZOLE — competitively blunt clopidogrel bioactivation by up to 40–50% and carry explicit ESC/AHA/FDA warnings to AVOID co-administration with clopidogrel! Because gastroprotection with a PPI is Class I mandatory in patients on DAPT or OAC + antiplatelet with high GI bleeding risk (COGENT trial proved PPIs slash GI bleeding by >65%!), guidelines specifically recommend PANTOPRAZOLE (or rabeprazole), which has minimal CYP2C19 inhibition! (Conversely, ticagrelor is direct-acting and prasugrel uses esterases/CYP3A4/2B6 -> unaffected by CYP2C19, though prasugrel/ticagrelor are generally avoided in triple/dual therapy with OAC due to excessive bleeding!).',
    incorrectOptionExplanations: {
      '0': 'Omitting PPI gastroprotection in a 74-year-old with prior peptic ulcer bleed on clopidogrel + apixaban risks fatal GI haemorrhage (PPI is Class I!).',
      '1': 'Omeprazole (and esomeprazole) INHIBITS CYP2C19 and diminishes clopidogrel’s antiplatelet effect — the exact opposite of enhancement.',
      '3': 'Cimetidine is a notorious broad pan-CYP450 inhibitor (inhibiting CYP2C19, CYP3A4, CYP2D6) and provides inferior ulcer protection compared with PPIs.',
      '4': 'Prasugrel (and ticagrelor) combined with full-dose oral anticoagulation (apixaban) carries prohibitive major bleeding risk and is generally Class III avoided in OAC+PCI regimens (clopidogrel is the preferred P2Y12 inhibitor with OAC per AUGUSTUS!).',
    },
    pathophysiology:
      'Competitive binding of omeprazole/esomeprazole to the CYP2C19 active site impedes oxidation of clopidogrel to 2-oxo-clopidogrel and its active thiol derivative, leaving ADP-mediated P2Y12 platelet aggregation uninhibited.',
    clinicalReasoning:
      'Clopidogrel + PPI rule: PPI is Class I for DAPT/OAC+antiplatelet GI protection -> Choose PANTOPRAZOLE (safe, weak CYP2C19 effect); AVOID OMEPRAZOLE & ESOMEPRAZOLE (strong CYP2C19 inhibitors)! And in AF + PCI requiring OAC, ALWAYS pair OAC with CLOPIDOGREL (not prasugrel/ticagrelor).',
    clinicalManagementImplications:
      'Prescribe pantoprazole 20–40 mg daily alongside clopidogrel + apixaban, avoid omeprazole/esomeprazole, and discontinue clopidogrel after the guideline-specified period (typically 6–12 months) to continue apixaban monotherapy lifelong.',
    examinationPearl:
      'Clopidogrel requires hepatic CYP2C19 activation -> For Class I PPI gastroprotection with clopidogrel, choose PANTOPRAZOLE and AVOID OMEPRAZOLE/ESOMEPRAZOLE (strong CYP2C19 inhibitors)!',
    commonExaminationTrap:
      'Prescribing omeprazole with clopidogrel, withholding a PPI altogether, or switching to prasugrel alongside apixaban in an AF patient.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-augustus'],
    relatedModuleLinks: ['guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0299',
    batchId: 'phase-7a-batch-06',
    title: 'Invasive peak-to-peak versus Doppler peak instantaneous gradient and pressure recovery',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Aortic stenosis catheterisation — Doppler vs cath gradient discordance',
    learningObjective: 'Explain why Doppler peak instantaneous aortic stenosis gradient always exceeds catheterisation peak-to-peak gradient (temporal offset plus pressure recovery in small ascending aortas), whereas mean gradients closely correlate.',
    difficulty: 'Advanced',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 90,
    patientDemographics: '73-year-old woman with severe calcific aortic stenosis and a small 26 mm sinotubular junction undergoing simultaneous dual-lumen LV-aortic haemodynamic catheterisation to resolve discordant echo findings.',
    medicalHistory: 'Symptomatic calcific AS with small ascending aorta (sinotubular junction diameter 26 mm).',
    clinicalExamination: 'BP 126/74 mmHg, HR 68 bpm, late-peaking harsh systolic murmur.',
    clinicalVignette:
      'A 73-year-old woman with calcific aortic stenosis and a small ascending aorta (sinotubular junction 26 mm) undergoes simultaneous LV and ascending aortic pressure measurement in the catheterisation laboratory. Simultaneous catheterisation shows peak LV pressure 188 mmHg, peak aortic pressure 136 mmHg (peak-to-peak gradient = 52 mmHg), and invasive mean gradient = 42 mmHg. Her transthoracic echocardiogram performed immediately beforehand measured a CW Doppler peak velocity of 4.6 m/s (Doppler peak instantaneous gradient = 85 mmHg) and Doppler mean gradient = 50 mmHg. Why is the Doppler peak instantaneous gradient (85 mmHg) ALWAYS substantially higher than the catheterisation peak-to-peak gradient (52 mmHg)?',
    investigations: [
      { label: 'Invasive LV-Ao cath', value: 'Peak LV 188 mmHg, peak Ao 136 mmHg -> peak-to-peak gradient 52 mmHg; mean gradient 42 mmHg', abnormal: true },
      { label: 'Simultaneous TTE Doppler', value: 'Vmax 4.6 m/s -> peak instantaneous gradient 85 mmHg; mean gradient 50 mmHg; STJ 26 mm', abnormal: true },
    ],
    options: [
      'Continuous-wave Doppler always underestimates true gradients because of the cosine angle error',
      'Catheterisation peak-to-peak gradient is measured at the exact same instant in systole as Doppler peak instantaneous gradient, proving severe technical calibration error',
      'Because simplified Bernoulli uses 2V^2 instead of 4V^2 when aortic pressure exceeds 130 mmHg',
      'Two fundamental physiological principles: (1) Peak LV pressure and peak aortic pressure occur at DIFFERENT times in systole, so invasive "peak-to-peak" is a non-physiological arithmetic difference ALWAYS smaller than true peak instantaneous gradient; AND (2) PRESSURE RECOVERY in a small ascending aorta (<30 mm STJ) converts kinetic energy back into static pressure downstream, lowering the net invasive aortic pressure drop relative to Doppler vena contracta velocity',
      'Catheterisation gradients are always higher than Doppler gradients whenever the ascending aorta is <30 mm',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Comparing echocardiographic Doppler vs cardiac catheterisation aortic stenosis gradients is a classic cardiology fellowship staple! Two distinct physical mechanisms explain why CW Doppler peak instantaneous gradient (85 mmHg) is ALWAYS markedly higher than catheter peak-to-peak gradient (52 mmHg) — and why Doppler mean gradient (50 mmHg) can slightly exceed invasive mean gradient (42 mmHg): (1) TEMPORAL OFFSET: Peak LV systolic pressure occurs EARLIER in systole than peak aortic pressure (which is delayed in severe AS); therefore, subtracting peak Ao from peak LV ("peak-to-peak" gradient) is an artificial non-simultaneous measurement that is ALWAYS mathematically SMALLER than the maximal simultaneous instantaneous pressure gap (Doppler peak instantaneous gradient = 4Vmax^2)! Only MEAN gradients (integrated across all of systole) should be directly compared between echo and cath! (2) PRESSURE RECOVERY: CW Doppler measures maximal kinetic velocity right at the narrowest orifice (vena contracta), whereas a catheter sits downstream in the ascending aorta. When the ascending aorta / sinotubular junction is SMALL (<30 mm), kinetic jet energy converts smoothly back into static pressure ("pressure recovery") with less turbulent energy loss — meaning the true net haemodynamic burden on the LV (invasive gradient / Energy Loss Index) is slightly LOWER than the raw Doppler gradient!',
    incorrectOptionExplanations: {
      '0': 'CW Doppler angle error can underestimate velocity, NOT overestimate it (here Doppler is HIGHER than cath, explained by temporal offset + pressure recovery).',
      '1': 'Peak LV pressure and peak Ao pressure do NOT occur at the same time in systole — that is precisely why peak-to-peak != peak instantaneous!',
      '2': 'The simplified Bernoulli equation is ALWAYS ΔP = 4V^2 (never 2V^2).',
      '4': 'Pressure recovery in a small ascending aorta (<30 mm) makes the CATHETER gradient LOWER than the Doppler gradient (not higher).',
    },
    pathophysiology:
      'By conservation of energy (Bernoulli theorem), narrowing at the aortic valve converts static potential pressure into kinetic velocity (measured by CW Doppler at the vena contracta); in a narrow tubular aorta (<30 mm), laminar deceleration recovers static pressure downstream (measured by the aortic catheter).',
    clinicalReasoning:
      'Echo vs Cath AS gradient rules: (1) NEVER compare Doppler peak instantaneous (4V^2) to cath peak-to-peak (Doppler peak is ALWAYS larger!); compare MEAN-to-MEAN gradients; (2) Small ascending aorta (<30 mm STJ) = significant PRESSURE RECOVERY (Doppler overestimates net invasive gradient -> calculate Energy Loss Index!).',
    clinicalManagementImplications:
      'Use mean gradient (42–50 mmHg) and Energy Loss Index / Gorlin AVA alongside symptoms to confirm true severe AS (mean gradient >=40 mmHg both invasively and on echo) and refer for aortic valve intervention.',
    examinationPearl:
      'Doppler peak instantaneous AS gradient is ALWAYS > cath peak-to-peak gradient (non-simultaneous peaks!). Compare MEAN-to-MEAN gradients; in a small ascending aorta (<30 mm STJ), PRESSURE RECOVERY makes Doppler gradients higher than net invasive gradients.',
    commonExaminationTrap:
      'Comparing Doppler peak instantaneous gradient (85 mmHg) directly against cath peak-to-peak gradient (52 mmHg) and misdiagnosing an echo error.',
    guidelineIds: [
      { id: 'ase-eacvi-2017-aortic-stenosis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo', 'calculators'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0300',
    batchId: 'phase-7a-batch-06',
    title: 'Calculating SVR and PVR on right heart catheterisation to differentiate shock states',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Invasive haemodynamic calculations — SVR, PVR, and shock phenotyping',
    learningObjective: 'Accurately compute systemic vascular resistance (SVR = [MAP - CVP] / CO x 80) and pulmonary vascular resistance (PVR = [mPAP - PAWP] / CO) to classify cardiogenic, distributive, and mixed shock phenotypes.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 100,
    patientDemographics: '68-year-old man in the cardiac ICU with hypotension 4 days after an anterior STEMI and new fever, undergoing pulmonary artery catheterisation to distinguish pure cardiogenic shock from mixed/septic distributive shock.',
    medicalHistory: 'Anterior STEMI (LVEF 34%), indwelling urinary catheter, fever 38.7°C, lactate 3.8 mmol/L.',
    clinicalExamination: 'BP 84/48 mmHg (MAP 60 mmHg), HR 116 bpm, warm forearms despite hypotension.',
    clinicalVignette:
      'A 68-year-old man with an anterior STEMI 4 days ago develops fever (38.7°C) and hypotension (BP 84/48 mmHg, MAP 60 mmHg). Pulmonary artery catheterisation reveals: mean right atrial pressure (CVP) = 12 mmHg, mean pulmonary artery pressure (mPAP) = 32 mmHg, pulmonary capillary wedge pressure (PAWP) = 20 mmHg, and thermodilution cardiac output (CO) = 6.0 L/min. What are his calculated systemic vascular resistance (SVR, in dynes·s·cm^-5) and pulmonary vascular resistance (PVR, in Wood units), and which shock physiology predominates?',
    investigations: [
      { label: 'Pulmonary artery catheter', value: 'MAP 60 mmHg, CVP 12 mmHg, mPAP 32 mmHg, PAWP 20 mmHg, CO 6.0 L/min', abnormal: true },
      { label: 'Perfusion & Temp', value: 'Fever 38.7°C, warm extremities, lactate 3.8 mmol/L', abnormal: true },
    ],
    options: [
      'SVR 1,600 dynes·s·cm^-5 and PVR 5.3 Wood units — classic pure cold cardiogenic shock',
      'SVR 1,280 dynes·s·cm^-5 and PVR 4.0 Wood units — acute right ventricular obstructive shock',
      'SVR 480 dynes·s·cm^-5 and PVR 5.0 Wood units — pure hypovolaemic shock',
      'SVR 960 dynes·s·cm^-5 and PVR 0.5 Wood units — completely normal haemodynamics',
      'SVR = [(60 - 12) / 6.0] x 80 = 640 dynes·s·cm^-5 (markedly LOW; normal 800–1,200) and PVR = (32 - 20) / 6.0 = 2.0 Wood units (160 dynes·s·cm^-5) — indicating vasodilatory DISTRIBUTIVE / MIXED SEPTIC SHOCK superimposed on elevated LV filling pressure (PAWP 20 mmHg), requiring urgent sepsis workup, antibiotics, and vasopressor (norepinephrine) support rather than pure inotropes',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Accurate bedside haemodynamic calculation transforms shock management! Apply the two fundamental hydraulic Ohm’s law equations (1 Wood unit = 80 dynes·s·cm^-5): (1) SYSTEMIC VASCULAR RESISTANCE: SVR = [(MAP - RAP/CVP) / CO] x 80 = [(60 - 12) / 6.0] x 80 = (48 / 6.0) x 80 = 8 Wood units x 80 = 640 dynes·s·cm^-5 (NORMAL is 800–1,200 dynes·s·cm^-5 -> markedly LOW SVR = systemic vasoplegia!). (2) PULMONARY VASCULAR RESISTANCE: PVR = (mPAP - PAWP) / CO = (32 - 20) / 6.0 = 12 / 6.0 = 2.0 Wood units (= 160 dynes·s·cm^-5; normal <=2.0 WU!). Pure classic cardiogenic shock displays LOW CO (<4.0 L/min / CI <2.2), HIGH PAWP (>15–18 mmHg), and HIGH compensatory SVR (>1,400–1,600 dynes·s·cm^-5). Here, HIGH CO (6.0 L/min) + VERY LOW SVR (640 dynes·s·cm^-5) + fever + elevated PAWP (20 mmHg) reveals DISTRIBUTIVE SEPTIC / MIXED VASODILATORY SHOCK (occurring in ~15–20% of post-MI shock ICU patients!), where norepinephrine + source control/broad-spectrum antibiotics (NOT dobutamine alone, which worsens vasodilation!) are life-saving!',
    incorrectOptionExplanations: {
      '0': 'Pure cardiogenic shock exhibits low CO (<4 L/min) and high SVR (>1,400); here CO is 6.0 L/min and SVR is 640 dynes·s·cm^-5.',
      '1': 'Check the arithmetic: (60 - 12)/6 x 80 = 640 (not 1,280), and (32 - 20)/6 = 2.0 WU (not 4.0 WU).',
      '2': 'Hypovolaemic shock displays LOW CVP/PAWP (<5–8 mmHg), LOW CO, and HIGH compensatory SVR — the opposite of CVP 12 / PAWP 20 / CO 6.0 / SVR 640.',
      '3': 'SVR 640 dynes·s·cm^-5 with MAP 60 mmHg and lactate 3.8 mmol/L is severe vasodilatory shock, not normal.',
    },
    pathophysiology:
      'Systemic inflammatory cytokines and inducible nitric oxide synthase (iNOS) activation in sepsis/post-MI SIRS profoundly drop arteriolar smooth muscle tone (SVR 640), causing severe hypotension despite hyperdynamic cardiac output (6.0 L/min).',
    clinicalReasoning:
      'Memorise exact cath formulas: SVR (dynes) = [(MAP - CVP) / CO] x 80 (Normal 800–1,200); PVR (Wood units) = (mPAP - PAWP) / CO (Normal <=2.0 WU; multiply by 80 for dynes). Classic shock table: Cardiogenic = ↓CO, ↑PAWP, ↑SVR; Distributive/Septic = ↑CO, ↓/normal PAWP, ↓↓SVR; Mixed = ↑PAWP + ↓↓SVR!',
    clinicalManagementImplications:
      'Obtain blood/urine cultures immediately, start broad-spectrum IV antibiotics for suspected post-MI sepsis, initiate norepinephrine to restore SVR and MAP >=65 mmHg, and avoid pure inodilators (dobutamine/milrinone) that further worsen vasoplegia.',
    examinationPearl:
      'SVR = [(MAP - CVP) / CO] x 80 (normal 800–1,200 dynes·s·cm^-5); PVR = (mPAP - PAWP) / CO (normal <=2.0 WU). Low SVR (<800) + high CO + fever in a post-MI patient = Mixed/Septic Distributive Shock -> Norepinephrine + antibiotics!',
    commonExaminationTrap:
      'Forgetting to subtract CVP from MAP (or PAWP from mPAP), forgetting the x80 Wood-to-dynes conversion factor, or treating low-SVR mixed septic shock with dobutamine.',
    guidelineIds: [
      { id: 'scai-2022-shock-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-2017-cardiogenic-shock-statement', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['haemodynamics', 'calculators', 'cases'],
  }),
];
