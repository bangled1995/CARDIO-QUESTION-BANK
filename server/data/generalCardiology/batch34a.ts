import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const BATCH_34A_QUESTIONS: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1651',
    batchId: 'phase-7a-batch-34',
    title: 'Post-infarction ventricular septal rupture: bedside diagnosis and acute haemodynamic stabilisation',
    category: 'Acute coronary syndromes',
    subcategory: 'Mechanical complications of myocardial infarction',
    learningObjective: 'Diagnose post-MI ventricular septal rupture via new harsh holosystolic thrill, RV oxygen step-up, and Doppler echocardiography, and initiate urgent afterload reduction/MCS plus Heart Team surgical repair.',
    difficulty: 'Foundation',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '70-year-old man',
    medicalHistory: 'Presented late (36 hours after symptom onset) with an anterior STEMI treated conservatively; now Day 4 in the coronary care unit.',
    clinicalExamination: 'Abrupt deterioration with BP 82/48 mmHg, HR 116 bpm, cool mottled skin, JVP +10 cm, and a brand-new loud grade 4/6 harsh holosystolic murmur maximal at the lower left sternal border accompanied by a palpable parasternal thrill.',
    clinicalVignette: 'Bedside colour Doppler echocardiography demonstrates turbulent high-velocity left-to-right systolic flow crossing a 12 mm defect in the apical interventricular septum with hyperdynamic basal LV segments and acute RV volume overload. Right heart catheterisation confirms a marked oxygen saturation step-up from 58% in the right atrium to 81% in the right ventricle.',
    investigations: [
      { label: 'Bedside echocardiography', value: '12 mm apical muscular interventricular septal defect with left-to-right systolic jet', abnormal: true },
      { label: 'Oximetry run (RA -> RV)', value: 'RA SpO2 58% -> RV SpO2 81% (23% left-to-right oxygen step-up)', abnormal: true },
      { label: 'Haemodynamics', value: 'BP 82/48 mmHg, HR 116 bpm, lactate 4.8 mmol/L', abnormal: true }
    ],
    options: [
      'Post-myocardial infarction ventricular septal rupture requiring urgent afterload reduction / mechanical circulatory support (e.g. IABP or VA-ECMO bridge) and Heart Team surgical or percutaneous closure',
      'Acute posteromedial papillary muscle rupture causing isolated severe eccentric mitral regurgitation',
      'Subacute left ventricular free-wall rupture with cardiac tamponade',
      'Dressler syndrome with haemodynamically insignificant pericardial friction rub',
      'Right ventricular infarction with isolated tricuspid regurgitation and no intracardiac shunt'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'A sudden harsh holosystolic murmur with a palpable thrill at the lower left sternal border 3–5 days after a late-presenting anterior STEMI, confirmed by an oxygen saturation step-up (>7–10%) from RA to RV and Doppler interventricular shunt flow, is diagnostic of post-MI ventricular septal rupture (VSR). Immediate stabilisation reduces LV afterload (IABP and/or vasodilators if BP permits, or VA-ECMO/Impella bridge with caution regarding right-to-left shunting) to decrease the left-to-right shunt fraction while the Heart Team plans urgent surgical repair (or brief MCS-assisted delay to allow necrotic septal fibrosis if stabilised).',
    incorrectOptionExplanations: {
      '1': 'Papillary muscle rupture typically follows inferior/posterior MI, causes severe flash pulmonary oedema with a softer apical systolic murmur (rarely a sternal thrill), shows large V waves on PAWP without an RA-to-RV oxygen step-up.',
      '2': 'Free-wall rupture presents with sudden PEA arrest, electromechanical dissociation, and pericardial tamponade rather than a loud holosystolic murmur with an RV oxygen step-up.',
      '3': 'Dressler syndrome occurs weeks later with pleuritic chest pain and pericardial rub, not acute cardiogenic shock and a 23% intracardiac oxygen step-up.',
      '4': 'Isolated RV infarction with TR does not produce an oxygen saturation step-up between the right atrium and right ventricle.'
    },
    pathophysiology: 'Transmural coagulative necrosis and neutrophilic enzymatic breakdown of the infarcted interventricular septum peak at Days 3–5 in non-reperfused STEMI, allowing high-pressure systolic LV blood to shunt into the low-resistance RV, precipitating biventricular failure and cardiogenic shock.',
    clinicalReasoning: 'Late anterior STEMI + Day 4 shock + harsh lower-left-sternal-border holosystolic murmur with thrill + 23% RA-to-RV oxygen step-up = post-MI VSR.',
    clinicalManagementImplications: 'Avoid aggressive pure alpha-agonist vasoconstriction without unloading, as raising systemic vascular resistance worsens the left-to-right shunt; Heart Team evaluation for IABP/MCS bridge and surgical patch closure is essential.',
    examinationPearl: 'Post-MI VSR vs papillary muscle rupture: VSR = harsh lower-left-sternal-border murmur WITH thrill + RA-to-RV O2 step-up; papillary muscle rupture = soft apical murmur + massive PAWP V wave + NO O2 step-up.',
    commonExaminationTrap: 'Confusing post-MI VSR with acute papillary muscle rupture despite the classic 23% RA-to-RV oxygen step-up and palpable sternal thrill.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['haemodynamics', 'echo', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1652',
    batchId: 'phase-7a-batch-34',
    title: 'De Winter ECG pattern as an acute proximal LAD occlusion STEMI equivalent',
    category: 'Acute coronary syndromes',
    subcategory: 'High-risk STEMI equivalents',
    learningObjective: 'Recognise the de Winter ECG pattern as an acute proximal LAD occlusion STEMI equivalent mandating immediate primary PCI catheterisation laboratory activation.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '52-year-old man',
    medicalHistory: 'Smoker with dyslipidaemia; 50 minutes of severe crushing central chest pain radiating to the jaw with profuse diaphoresis.',
    clinicalExamination: 'BP 118/74 mmHg, HR 92 bpm, pale and diaphoretic, normal heart sounds, clear lungs.',
    clinicalVignette: 'The initial 12-lead ECG shows no classic precordial ST-segment elevation. Instead, leads V1 through V5 display 2.5 mm upsloping ST-segment depression at the J-point continuing seamlessly into tall, prominent, symmetrical peaked T waves, accompanied by 1 mm ST-segment elevation in lead aVR. Serum potassium is 4.1 mmol/L.',
    investigations: [
      { label: '12-lead ECG', value: '2.5 mm upsloping J-point ST depression in V1–V5 leading into tall symmetric T waves + 1 mm ST elevation in aVR', abnormal: true },
      { label: 'Serum potassium', value: '4.1 mmol/L (excludes hyperkalaemia)', abnormal: false },
      { label: 'Point-of-care initial troponin', value: 'Not yet elevated (50 minutes from onset)', abnormal: false }
    ],
    options: [
      'Manage as low-risk NSTEMI with serial 3-hour troponins and plan routine angiography within 24–72 hours',
      'Activate the primary PCI catheterisation laboratory immediately as an acute proximal LAD occlusion STEMI equivalent (de Winter ECG pattern)',
      'Administer intravenous calcium gluconate and insulin-dextrose immediately for severe hyperkalaemia',
      'Perform an outpatient exercise treadmill test once pain settles with sublingual nitroglycerin',
      'Diagnose benign early repolarisation variant because upsloping ST segments exclude transmural ischaemia'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'The de Winter ECG pattern — 1–3 mm upsloping ST-segment depression at the J-point in leads V1–V6 transitioning directly into tall, prominent, symmetrical T waves (often with 0.5–1 mm ST elevation in aVR) — occurs in ~2% of acute proximal LAD occlusions and has near-100% positive predictive value for acute total or subtotal LAD occlusion. ESC 2023 and ACC/AHA 2025 ACS guidelines explicitly recognise de Winter pattern as a STEMI equivalent mandating immediate emergent reperfusion (primary PCI).',
    incorrectOptionExplanations: {
      '0': 'Waiting 24–72 hours for a de Winter pattern results in massive completed anterior myocardial infarction and cardiogenic shock because the proximal LAD is acutely occluded now.',
      '2': 'Serum potassium is completely normal (4.1 mmol/L), excluding hyperkalaemia; delaying PCI to treat non-existent hyperkalaemia is dangerous.',
      '3': 'Stress testing is strictly contraindicated in ongoing acute coronary occlusion.',
      '4': 'Benign early repolarisation shows concave J-point ST ELEVATION with fish-hook notching in asymptomatic young individuals, not upsloping J-point depression with crushing chest pain and aVR ST elevation.'
    },
    pathophysiology: 'Endocardial ATP-sensitive potassium (K-ATP) channel inactivation and delayed subendocardial-to-epicardial action potential repolarisation during acute proximal LAD occlusion produce a persistent hyperacute ST-T injury vector without classic epicardial ST elevation.',
    clinicalReasoning: 'Ongoing crushing chest pain + upsloping precordial J-point ST depression into giant symmetric T waves + aVR elevation + normal K+ = de Winter pattern -> emergent primary PCI immediately.',
    clinicalManagementImplications: 'Do not wait for classic ST elevation to appear or for initial troponin to rise; treat identically to anterior STEMI with immediate cath lab activation.',
    examinationPearl: 'De Winter pattern (upsloping J-point ST depression V1–V6 -> tall symmetric T waves + aVR STE) = acute proximal LAD occlusion STEMI equivalent -> IMMEDIATE primary PCI.',
    commonExaminationTrap: 'Misclassifying de Winter pattern as non-emergent NSTEMI or hyperkalaemia because there is no precordial ST elevation.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['ecg', 'angiography', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1653',
    batchId: 'phase-7a-batch-34',
    title: 'Complete versus culprit-only revascularisation in haemodynamically stable multivessel STEMI (COMPLETE trial)',
    category: 'Acute coronary syndromes',
    subcategory: 'Multivessel STEMI revascularisation strategy',
    learningObjective: 'Apply COMPLETE trial and ESC 2023 / ACC/AHA 2025 recommendations favouring complete revascularisation of angiographically significant non-culprit lesions in stable STEMI.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '61-year-old man',
    medicalHistory: 'Hypertension and dyslipidaemia; presented with acute inferior STEMI and underwent uncomplicated primary PCI to an occluded mid-RCA with TIMI 3 flow restored.',
    clinicalExamination: 'Pain-free post-PCI, BP 128/76 mmHg, HR 68 bpm, Killip Class I, no cardiogenic shock.',
    clinicalVignette: 'Diagnostic angiography during primary PCI also demonstrated a discrete, non-complex 85% stenosis in the proximal left anterior descending artery (vessel diameter 3.25 mm) without thrombus. LVEF on predischarge echocardiography is 52% and renal function is normal.',
    investigations: [
      { label: 'Culprit vessel (mid-RCA)', value: 'Successfully stented with TIMI 3 flow', abnormal: false },
      { label: 'Non-culprit vessel (proximal LAD)', value: 'Discrete 85% stenosis in 3.25 mm vessel (suitable for PCI)', abnormal: true },
      { label: 'Clinical status', value: 'Killip Class I, haemodynamically stable, eGFR 84 mL/min/1.73 m2', abnormal: false }
    ],
    options: [
      'Defer proximal LAD revascularisation permanently unless refractory CCS Class III angina develops on optimal medical therapy',
      'Withhold non-culprit PCI because the COMPLETE trial showed increased 30-day mortality with multivessel STEMI revascularisation',
      'Perform complete revascularisation of the significant non-culprit proximal LAD stenosis either during the index procedure or staged within 45 days (during index admission or early post-discharge) based on angiographic severity per ESC 2023 and COMPLETE trial evidence',
      'Refer immediately for emergency surgical CABG during the acute STEMI phase',
      'Repeat diagnostic angiography only after 12 months of dual antiplatelet therapy'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'In haemodynamically stable STEMI patients with multivessel disease (without cardiogenic shock), the landmark COMPLETE trial (n=4,041) demonstrated that complete revascularisation of non-culprit lesions (>=70% visually or 50–69% with FFR <=0.80) reduced the co-primary endpoint of cardiovascular death or myocardial infarction by 26% compared with culprit-only PCI, regardless of whether staged PCI occurred during index hospitalisation or within 45 days. ESC 2023 ACS guidelines grant a Class I (Level A) recommendation for complete revascularisation (either index or within 45 days), guided primarily by angiographic severity in STEMI.',
    incorrectOptionExplanations: {
      '0': 'Unlike stable CCS (ISCHEMIA), non-culprit plaques in STEMI frequently harbour vulnerable thin-cap fibroatheromas; culprit-only medical therapy significantly increases subsequent MI and cardiovascular death.',
      '1': 'COMPLETE showed clear reduction in CV death/MI with NO increase in stroke, major bleeding, or contrast nephropathy; the harm from immediate multivessel PCI applies to CARDIOGENIC SHOCK (CULPRIT-SHOCK), not Killip Class I STEMI.',
      '3': 'Emergency CABG is unnecessary for a discrete single-vessel proximal LAD lesion amenable to straightforward staged PCI.',
      '4': 'Waiting 12 months exposes the patient to high early reinfarction risk from vulnerable non-culprit lesions.'
    },
    pathophysiology: 'Acute STEMI reflects a pan-coronary inflammatory state in which non-culprit >=70% plaques commonly contain lipid-rich necrotic cores and thin fibrous caps prone to early plaque rupture and recurrent MI.',
    clinicalReasoning: 'Stable Killip I STEMI + discrete 85% proximal LAD non-culprit stenosis = Class I indication for complete revascularisation (index or staged within 45 days) per COMPLETE.',
    clinicalManagementImplications: 'Contrast this directly with cardiogenic shock STEMI (CULPRIT-SHOCK), where immediate non-culprit PCI increases death/RRT and only culprit-lesion PCI is performed acutely.',
    examinationPearl: 'Stable multivessel STEMI = COMPLETE trial -> complete revascularisation (Class I, Level A); Cardiogenic shock multivessel MI = CULPRIT-SHOCK -> culprit-only acutely (Class I, Level B).',
    commonExaminationTrap: 'Conflating stable STEMI (COMPLETE) with cardiogenic shock (CULPRIT-SHOCK) or stable angina (ISCHEMIA).',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    trialIds: ['trial-complete'],
    relatedModuleLinks: ['angiography', 'trials', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1654',
    batchId: 'phase-7a-batch-34',
    title: 'Culprit-lesion-only primary PCI in acute myocardial infarction complicated by cardiogenic shock (CULPRIT-SHOCK)',
    category: 'Acute coronary syndromes',
    subcategory: 'Cardiogenic shock revascularisation',
    learningObjective: 'Apply CULPRIT-SHOCK evidence recommending immediate culprit-lesion-only PCI (rather than immediate multivessel PCI) in AMI complicated by cardiogenic shock.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '68-year-old woman',
    medicalHistory: 'Anterior STEMI presenting 3 hours from onset in SCAI Stage D cardiogenic shock requiring noradrenaline and mechanical ventilation.',
    clinicalExamination: 'BP 78/46 mmHg on high-dose noradrenaline, HR 118 bpm, oliguria, arterial lactate 5.9 mmol/L, bilateral pulmonary crackles.',
    clinicalVignette: 'Emergency coronary angiography identifies an acutely occluded proximal LAD (TIMI 0 culprit) alongside a chronic total occlusion of the mid-RCA and an 80% non-culprit stenosis in a moderate obtuse marginal branch. Primary PCI successfully re-establishes TIMI 3 flow in the proximal LAD.',
    investigations: [
      { label: 'Culprit vessel (proximal LAD)', value: 'Recanalised with TIMI 3 flow after DES implantation', abnormal: false },
      { label: 'Non-culprit vessels', value: 'Mid-RCA chronic total occlusion and 80% OM1 stenosis', abnormal: true },
      { label: 'Shock parameters', value: 'SCAI Stage D shock, lactate 5.9 mmol/L, eGFR 38 mL/min/1.73 m2', abnormal: true }
    ],
    options: [
      'Proceed immediately to recanalise the mid-RCA chronic total occlusion and stent the OM1 during the index cath lab session to maximise myocardial perfusion',
      'Insert a routine intra-aortic balloon pump immediately because IABP-SHOCK II proved a 30-day survival benefit in AMI cardiogenic shock',
      'Initiate immediate veno-arterial ECMO routinely for all AMI cardiogenic shock patients based on ECLS-SHOCK',
      'Conclude the index procedure after culprit proximal LAD PCI and defer non-culprit revascularisation for potential staged assessment once haemodynamically stabilised (CULPRIT-SHOCK strategy)',
      'Administer adjunctive intravenous tenecteplase immediately post-PCI to dissolve distal microvascular thrombus'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'In the landmark CULPRIT-SHOCK trial (n=706), immediate culprit-lesion-only PCI (with the option of staged non-culprit revascularisation after clinical stabilisation) significantly reduced the primary composite endpoint of 30-day all-cause death or severe renal failure requiring renal replacement therapy (45.9% vs 55.4%, p=0.01) — driven chiefly by lower 30-day mortality — compared with immediate multivessel PCI. Accordingly, both ESC 2023 and ACC/AHA 2025 guidelines recommend culprit-lesion-only PCI during the index procedure in AMI cardiogenic shock (Class I) and recommend AGAINST routine immediate multivessel PCI (Class III Harm).',
    incorrectOptionExplanations: {
      '0': 'Immediate multivessel PCI (especially attempting a CTO in shock) prolongs procedure time, increases contrast nephropathy, causes distal embolisation into viable myocardium, and significantly raises 30-day mortality (CULPRIT-SHOCK).',
      '1': 'IABP-SHOCK II proved NO mortality benefit from routine IABP in AMI cardiogenic shock (ESC Class III against routine IABP).',
      '2': 'ECLS-SHOCK showed NO 30-day mortality benefit from routine early VA-ECMO in AMI cardiogenic shock and higher bleeding/vascular complications (whereas DanGer Shock showed benefit of microaxial Impella CP in selected STEMI shock without hypoxic coma).',
      '4': 'Facilitated/adjunctive thrombolysis after primary PCI increases major/intracranial bleeding without benefit.'
    },
    pathophysiology: 'In cardiogenic shock, excess iodinated contrast, prolonged catheter manipulation, and peri-procedural distal microembolisation into non-infarct territories worsen acute kidney injury, inflammatory vasoplegia, and residual ventricular dysfunction.',
    clinicalReasoning: 'AMI + cardiogenic shock + multivessel disease (including RCA CTO + OM1) -> stent culprit proximal LAD ONLY during index session; consider staged revascularisation after shock resolution.',
    clinicalManagementImplications: 'Pair culprit-only PCI with meticulous shock-team haemodynamic management and selective microaxial flow pump consideration (DanGer Shock criteria) where appropriate.',
    examinationPearl: 'CULPRIT-SHOCK: In AMI cardiogenic shock, immediate culprit-only PCI beats immediate multivessel PCI (lower 30-day death/RRT); routine immediate multivessel PCI is Class III Harm.',
    commonExaminationTrap: 'Applying the stable-STEMI COMPLETE trial multivessel strategy to a patient in cardiogenic shock.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['trial-culprit-shock', 'study-iabp-shock-ii-2012', 'study-ecls-shock-2023'],
    relatedModuleLinks: ['angiography', 'trials', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1655',
    batchId: 'phase-7a-batch-34',
    title: 'Placebo-controlled symptom benefit of PCI in stable angina off background antianginals (ORBITA-2)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Symptom-driven revascularisation evidence',
    learningObjective: 'Interpret ORBITA-2 demonstrating superior angina symptom relief from PCI versus sham placebo in ischaemic single- or multivessel stable CAD without background antianginals.',
    difficulty: 'Foundation',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '63-year-old man',
    medicalHistory: 'Daily exertional angina (CCS Class II–III) limiting gardening; developed symptomatic bradycardia on bisoprolol and severe headaches on nitrates and amlodipine.',
    clinicalExamination: 'BP 116/72 mmHg, HR 56 bpm, normal cardiopulmonary exam.',
    clinicalVignette: 'Stress CMR confirms reversible anterior wall ischaemia, and invasive angiography reveals an isolated focal 85% mid-LAD stenosis with FFR 0.71. The patient asks whether PCI genuinely relieves angina beyond a placebo effect if he cannot tolerate multiple antianginal tablets.',
    investigations: [
      { label: 'Invasive angiography / FFR', value: 'Focal 85% mid-LAD stenosis; FFR 0.71 (haemodynamically significant)', abnormal: true },
      { label: 'Stress CMR', value: '3/16 segments inducible anterior ischaemia; LVEF 60%', abnormal: true },
      { label: 'Antianginal tolerance', value: 'Intolerant of beta-blockers (bradycardia) and nitrates/CCBs (severe headache)', abnormal: true }
    ],
    options: [
      'Advise that PCI provides zero true angina relief beyond placebo based on the original ORBITA trial',
      'Advise that PCI is indicated exclusively to prevent myocardial infarction and all-cause death in single-vessel mid-LAD CCS',
      'Advise that revascularisation is contraindicated unless three maximal-dose antianginal classes fail simultaneously',
      'Withhold secondary preventive statin therapy once PCI relieves his angina',
      'Counsel that in patients with objective ischaemia and significant stenosis who have persistent angina or antianginal intolerance, PCI delivers a genuine placebo-controlled reduction in angina symptom score and daily angina frequency (ORBITA-2), though optimal medical preventive therapy remains mandatory'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'In the double-blind, placebo-controlled ORBITA-2 trial (n=301), patients with stable angina, objective ischaemia, and severe stenosis (median FFR 0.63) had antianginal medications discontinued before randomisation to PCI versus sham procedure. At 12 weeks, PCI achieved a highly significant reduction in the primary angina symptom score (odds ratio 2.21, p<0.001) and tripled the likelihood of complete angina freedom (40% vs 15%) compared with placebo. Thus, while PCI in non-left-main stable CCS does not reduce all-cause mortality (ISCHEMIA), it provides genuine, non-placebo symptom relief.',
    incorrectOptionExplanations: {
      '0': 'ORBITA-2 definitively established a genuine, placebo-controlled antianginal benefit of PCI in patients not already maximally suppressed by three background antianginal drugs.',
      '1': 'For single-vessel mid-LAD stable CCS with normal LVEF, ISCHEMIA and COURAGE show PCI does NOT reduce all-cause mortality; its primary goal here is symptom relief alongside guideline preventive therapy.',
      '2': 'ESC 2024 CCS guidelines support PCI for angina relief when antianginal medications are poorly tolerated or inadequate, using shared decision-making rather than requiring failure of three intolerable agents.',
      '3': 'Secondary preventive therapy (statin, antiplatelet, risk factor control) remains mandatory lifelong after PCI.'
    },
    pathophysiology: 'Relieving a flow-limiting focal epicardial stenosis (FFR 0.71) restores hyperaemic coronary flow reserve during exertion, abolishing demand-driven myocardial ischaemia and angina.',
    clinicalReasoning: 'Objective ischaemia + FFR 0.71 + daily angina + antianginal intolerance = textbook symptom-driven indication for PCI supported directly by ORBITA-2.',
    clinicalManagementImplications: 'Set accurate patient expectations: PCI significantly improves angina and quality of life (ORBITA-2) while lifelong preventive pharmacotherapy reduces MI and mortality.',
    examinationPearl: 'ORBITA-2 proved PCI genuinely beats sham placebo for angina relief (off background antianginals), complementing ISCHEMIA (no mortality reduction in non-LM CCS).',
    commonExaminationTrap: 'Claiming PCI is purely a placebo for angina or claiming PCI reduces mortality in single-vessel stable mid-LAD disease.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    trialIds: ['trial-orbita-2', 'trial-orbita', 'trial-ischemia'],
    relatedModuleLinks: ['trials', 'angiography', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1656',
    batchId: 'phase-7a-batch-34',
    title: 'Viability-guided PCI versus optimal medical therapy in ischaemic cardiomyopathy (REVIVED-BCIS2)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Ischaemic left ventricular dysfunction',
    learningObjective: 'Apply REVIVED-BCIS2 trial results showing that adding PCI to optimal heart failure therapy does not reduce death/HF hospitalisation or improve LVEF despite demonstrable viability.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '72-year-old man',
    medicalHistory: 'Ischaemic cardiomyopathy (LVEF 28%, NYHA Class II dyspnoea, NO angina) established on sacubitril/valsartan, bisoprolol, eplerenone, dapagliflozin, and CRT-D.',
    clinicalExamination: 'Euvolaemic, BP 112/68 mmHg, HR 62 bpm, clear lungs, no peripheral oedema.',
    clinicalVignette: 'Coronary angiography reveals extensive multivessel coronary artery disease (BCIS jeopardy score 8, no left main stem stenosis), and cardiac MRI demonstrates extensive hibernating viability across 8 dysfunctional myocardial segments with <25% transmural LGE. The Heart Team deems him high surgical risk for CABG and considers multivessel PCI purely to improve LVEF and survival.',
    investigations: [
      { label: 'LVEF / angina status', value: 'LVEF 28% on full quadruple GDMT + CRT-D; completely free of angina', abnormal: true },
      { label: 'Coronary anatomy', value: 'Extensive proximal LAD, LCx, and RCA disease (no left main stenosis); BCIS jeopardy score 8', abnormal: true },
      { label: 'Cardiac MRI viability', value: '8 viable dysfunctional segments (<25% LGE transmurality)', abnormal: true }
    ],
    options: [
      'Continue guideline-directed optimal heart failure medical and device therapy without routine multivessel PCI, because REVIVED-BCIS2 demonstrated that PCI did not reduce death or HF hospitalisation nor improve LVEF compared with OMT alone even when myocardial viability was present',
      'Perform urgent three-vessel PCI because CMR viability guarantees substantial LVEF recovery and 35% survival improvement after PCI',
      'Discontinue quadruple heart failure GDMT after PCI because restoring epicardial flow eliminates neurohormonal activation',
      'Use CMR viability burden alone to predict superior survival with PCI over OMT based on the REVIVED-BCIS2 CMR substudy',
      'Perform prophylactic PCI to every chronic total occlusion because hibernating myocardium inevitably ruptures without stenting'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'In the landmark REVIVED-BCIS2 trial (n=700, LVEF <=35%, extensive CAD amenable to PCI, demonstrable myocardial viability), adding multivessel PCI to optimal medical and device therapy did NOT reduce the primary composite outcome of all-cause death or heart failure hospitalisation over 3.4 years (37.2% vs 38.0%, HR 0.99, p=0.96) and produced NO incremental improvement in LVEF at 6 or 12 months compared with OMT alone. Moreover, the REVIVED-BCIS2 viability substudy showed scar burden — not viable hibernating myocardium — predicted prognosis and LVEF recovery regardless of PCI.',
    incorrectOptionExplanations: {
      '1': 'REVIVED-BCIS2 directly refuted the assumption that viability-guided multivessel PCI improves survival or LVEF in ischaemic HFrEF on contemporary quadruple GDMT.',
      '2': 'Quadruple GDMT + device therapy is the cornerstone of survival in ischaemic HFrEF and must never be withdrawn.',
      '3': 'The REVIVED-BCIS2 CMR substudy showed that the extent of viable myocardium did NOT interact with PCI benefit, whereas lower LGE scar burden predicted better outcomes in BOTH arms.',
      '4': 'Hibernating myocardium does not rupture; routine CTO PCI in angina-free ischaemic HFrEF has no prognostic benefit.'
    },
    pathophysiology: 'Contemporary quadruple HFrEF medical therapy and CRT profoundly drive reverse remodelling and reduce sudden/pump-failure death, overshadowing focal epicardial stenting in stable angina-free ischaemic cardiomyopathy (whereas surgical CABG showed long-term 10-year mortality benefit in STICHES among younger surgical candidates).',
    clinicalReasoning: 'Angina-free ischaemic HFrEF (LVEF 28%) + non-left-main MVD + high surgical risk + CMR viability -> continue optimal GDMT/CRT-D without routine PCI per REVIVED-BCIS2.',
    clinicalManagementImplications: 'Reserve revascularisation in ischaemic HFrEF for surgical candidates suitable for CABG (STICHES, ESC Class I), left main disease, acute coronary syndromes, or refractory angina.',
    examinationPearl: 'STICHES = CABG reduced 10-year mortality in surgical-candidate ischaemic HFrEF; REVIVED-BCIS2 = PCI + OMT did NOT beat OMT alone for death/HFH or LVEF despite CMR viability!',
    commonExaminationTrap: 'Recommending routine multivessel PCI in an angina-free ischaemic HFrEF patient solely because CMR shows viable hibernating myocardium.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    trialIds: ['trial-revived-bcis2', 'study-revived-viability-2023'],
    relatedModuleLinks: ['trials', 'cmr', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1657',
    batchId: 'phase-7a-batch-34',
    title: 'Invasive coronary function testing endotypes in ANOCA/INOCA (EAPCI consensus and CorMicA)',
    category: 'Chronic coronary syndromes',
    subcategory: 'ANOCA / INOCA and microvascular dysfunction',
    learningObjective: 'Classify structural/endothelium-independent coronary microvascular dysfunction using FFR, CFR, IMR, and acetylcholine testing and tailor stratified antianginal therapy.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '57-year-old woman',
    medicalHistory: 'Hypertension, type 2 diabetes, and 2 years of limiting exertional chest tightness and dyspnoea; stress CMR shows diffuse circumferential subendocardial inducible hypoperfusion.',
    clinicalExamination: 'BP 134/82 mmHg, HR 78 bpm, normal cardiac exam.',
    clinicalVignette: 'Coronary angiography reveals smooth non-obstructive epicardial coronary arteries (<20% plaque). Comprehensive invasive coronary function testing is performed in the LAD using an intracoronary pressure-temperature wire with adenosine hyperaemia followed by graded intracoronary acetylcholine provocation.',
    investigations: [
      { label: 'Fractional flow reserve (FFR)', value: '0.91 (normal >0.80 — excludes epicardial obstruction)', abnormal: false },
      { label: 'Coronary flow reserve (CFR)', value: '1.5 (abnormal <2.0)', abnormal: true },
      { label: 'Index of microcirculatory resistance (IMR)', value: '38 units (abnormal >=25)', abnormal: true },
      { label: 'Intracoronary acetylcholine test (up to 100 ug)', value: 'No >=90% epicardial spasm, no ischaemic ECG shifts, no angina reproduction', abnormal: false }
    ],
    options: [
      'Epicardial vasospastic angina — treat with high-dose non-dihydropyridine calcium-channel blocker and avoid all beta-blockers',
      'Structural/endothelium-independent coronary microvascular dysfunction (microvascular angina) — treat with aggressive risk-factor control (statin + ACEi/ARB) plus beta-blocker first-line and add ranolazine, trimetazidine, or nicorandil if symptoms persist (CorMicA stratified strategy)',
      'Non-cardiac chest pain — discharge from cardiology and discontinue all cardiovascular medications',
      'Occult left main stem stenosis missed by angiography — proceed immediately to provisional LAD stenting',
      'Isolated myocardial bridging — perform urgent surgical unroofing'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Per the EAPCI 2020 INOCA consensus and ESC 2024 CCS guidelines (Class I for invasive coronary function testing in persistent ANOCA), the combination of normal epicardial FFR (>0.80), reduced CFR (<2.0), elevated IMR (>=25), and a negative acetylcholine spasm test defines structural/endothelium-independent coronary microvascular dysfunction (microvascular angina). In the CorMicA trial, endotype-stratified therapy significantly improved angina and quality of life: for classic microvascular angina without spasm, first-line therapy combines vascular-protective statin + ACEi/ARB with a beta-blocker (reducing myocardial oxygen demand) plus calcium-channel blocker, ranolazine, nicorandil, or trimetazidine as needed.',
    incorrectOptionExplanations: {
      '0': 'Acetylcholine testing was completely negative, excluding epicardial vasospastic angina (where beta-blockers would be avoided); in microvascular angina WITHOUT spasm, beta-blockers (especially vasodilating nebivolol/carvedilol) are first-line.',
      '2': 'CFR 1.5 and IMR 38 prove objective pathological microvascular disease associated with impaired quality of life and elevated MACE; dismissing the patient as non-cardiac is harmful.',
      '3': 'FFR of 0.91 definitively excludes flow-limiting epicardial obstruction; stenting provides zero benefit.',
      '4': 'Elevated IMR (38) and impaired CFR (1.5) reflect distal arteriolar remodelling/rarefaction, not systolic epicardial bridging.'
    },
    pathophysiology: 'Arteriolar wall thickening, perivascular fibrosis, capillary rarefaction, and endothelial dysfunction raise minimal hyperaemic microvascular resistance (IMR >=25) and blunt hyperaemic flow augmentation (CFR <2.0), producing subendocardial demand ischaemia during exercise.',
    clinicalReasoning: 'FFR 0.91 (>0.80) + CFR 1.5 (<2.0) + IMR 38 (>=25) + negative ACh = structural microvascular angina -> statin + ACEi + beta-blocker first-line (plus CCB/ranolazine/nicorandil).',
    clinicalManagementImplications: 'Always perform acetylcholine testing alongside adenosine CFR/IMR because ~20–30% of ANOCA patients have mixed microvascular dysfunction plus epicardial spasm, which alters beta-blocker selection.',
    examinationPearl: 'ANOCA endotyping: FFR >0.80 + CFR <2.0 + IMR >=25 + negative ACh = structural microvascular angina (beta-blocker + ACEi + statin + ranolazine); positive ACh >=90% spasm = vasospastic angina (CCB + nitrates, avoid beta-blockers).',
    commonExaminationTrap: 'Dismissing normal epicardial coronaries as non-cardiac pain or avoiding beta-blockers when acetylcholine provocation has excluded coronary spasm.',
    guidelineIds: [
      { id: 'eapci-2020-inoca-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['angiography', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1658',
    batchId: 'phase-7a-batch-34',
    title: 'Non-steroidal mineralocorticoid receptor antagonism (finerenone) in HFmrEF and HFpEF (FINEARTS-HF)',
    category: 'Heart failure',
    subcategory: 'HFmrEF and HFpEF pharmacotherapy',
    learningObjective: 'Apply FINEARTS-HF evidence supporting finerenone to reduce worsening heart failure events and cardiovascular death across LVEF >=40%.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '73-year-old woman',
    medicalHistory: 'HFpEF (LVEF 54%) with two heart failure admissions in the past 9 months, hypertension, and Stage 3a CKD (eGFR 52 mL/min/1.73 m2); currently taking empagliflozin 10 mg, furosemide 40 mg, and candesartan 16 mg.',
    clinicalExamination: 'Euvolaemic, BP 126/74 mmHg, HR 70 bpm, clear lungs.',
    clinicalVignette: 'Despite optimised SGLT2 inhibitor therapy and loop diuretics, she remains NYHA Class II–III with persistently elevated NT-proBNP (1,280 pg/mL). Serum potassium is 4.2 mmol/L. You discuss adding a non-steroidal mineralocorticoid receptor antagonist based on recent Phase 3 trial evidence in HFmrEF/HFpEF.',
    investigations: [
      { label: 'LVEF / NT-proBNP', value: 'LVEF 54%; NT-proBNP 1,280 pg/mL', abnormal: true },
      { label: 'Renal function & potassium', value: 'eGFR 52 mL/min/1.73 m2; K+ 4.2 mmol/L', abnormal: false },
      { label: 'Current therapy', value: 'Empagliflozin 10 mg, furosemide 40 mg, candesartan 16 mg', abnormal: false }
    ],
    options: [
      'Withhold mineralocorticoid receptor blockade because steroidal and non-steroidal MRAs are proven ineffective above LVEF 40%',
      'Stop empagliflozin before starting finerenone because SGLT2 inhibitors abolish the clinical benefit of finerenone',
      'Add finerenone (non-steroidal MRA) with early potassium and eGFR monitoring, as FINEARTS-HF demonstrated a significant reduction in total worsening HF events and cardiovascular death across LVEF >=40% regardless of background SGLT2i use',
      'Initiate digoxin and ivabradine first because both significantly reduce cardiovascular death in HFpEF',
      'Avoid finerenone because an eGFR of 52 mL/min/1.73 m2 is an absolute contraindication'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'In the landmark FINEARTS-HF trial (n=6,001, LVEF >=40%), the selective non-steroidal mineralocorticoid receptor antagonist finerenone significantly reduced the primary composite endpoint of total (first and recurrent) worsening heart failure events and cardiovascular death by 16% (rate ratio 0.84, p=0.007) compared with placebo. Crucially, the benefit was consistent across the entire LVEF >=40% spectrum and additive to background SGLT2 inhibitor therapy (which also lowers hyperkalaemia risk), while avoiding steroidal anti-androgenic adverse effects (gynaecomastia).',
    incorrectOptionExplanations: {
      '0': 'FINEARTS-HF clearly demonstrated statistically significant clinical benefit of finerenone across HFmrEF and HFpEF (LVEF >=40%), expanding evidence beyond TOPCAT.',
      '1': 'SGLT2 inhibitors and finerenone exert complementary cardiorenal benefits and SGLT2i co-therapy actually attenuates MRA-induced hyperkalaemia; empagliflozin must be continued.',
      '3': 'Neither digoxin nor ivabradine reduces cardiovascular death or worsening HF events in HFpEF.',
      '4': 'Finerenone is safe and studied down to eGFR >=25 mL/min/1.73 m2 (starting 10 mg if eGFR 25–60, 20 mg if eGFR >=60, with target 20–40 mg depending on eGFR/K+); eGFR 52 with K+ 4.2 is completely eligible.'
    },
    pathophysiology: 'Non-steroidal bulky MR antagonism by finerenone blocks pro-inflammatory and pro-fibrotic mineralocorticoid receptor co-factor recruitment equally in heart and kidney without cross-reacting with androgen or progesterone receptors.',
    clinicalReasoning: 'Symptomatic HFpEF (LVEF 54%) on SGLT2i + eGFR 52 + K+ 4.2 -> adding finerenone is strongly supported by FINEARTS-HF with serial K+/creatinine surveillance.',
    clinicalManagementImplications: 'Check serum potassium and eGFR at 4 weeks after initiation or dose titration; background SGLT2i therapy helps mitigate hyperkalaemia.',
    examinationPearl: 'FINEARTS-HF established finerenone (non-steroidal MRA) as the second major disease-modifying drug class (alongside SGLT2i: EMPEROR-Preserved/DELIVER) reducing worsening HF events in LVEF >=40%.',
    commonExaminationTrap: 'Stopping empagliflozin when adding finerenone or assuming eGFR 52 excludes finerenone therapy.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['trial-finearts-hf', 'trial-emperor-preserved', 'trial-deliver'],
    relatedModuleLinks: ['trials', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1659',
    batchId: 'phase-7a-batch-34',
    title: 'Implantable pulmonary artery pressure-guided heart failure management (CHAMPION / MONITOR-HF)',
    category: 'Heart failure',
    subcategory: 'Remote haemodynamic monitoring',
    learningObjective: 'Understand the physiological window of pulmonary artery diastolic pressure elevation preceding clinical decompensation and the evidence supporting wireless PA pressure sensors in chronic NYHA Class III HF.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '69-year-old man',
    medicalHistory: 'Chronic HFrEF (LVEF 30%, NYHA Class III) on maximally tolerated quadruple GDMT and CRT-D, yet still admitted three times in the past year with acute decompensated heart failure despite diligent daily home weight logs.',
    clinicalExamination: 'Currently euvolaemic in clinic; BP 108/66 mmHg, HR 66 bpm, clear lungs.',
    clinicalVignette: 'The patient asks why he keeps being hospitalised despite weighing himself every morning, and whether a wireless implantable pulmonary artery pressure sensor (CardioMEMS) offers any incremental benefit over daily home weight monitoring.',
    investigations: [
      { label: 'HF hospitalisations (past 12 months)', value: '3 admissions despite daily weight checks and full GDMT', abnormal: true },
      { label: 'Echocardiography', value: 'LVEF 30%, moderate functional MR, CRT-D in situ', abnormal: true },
      { label: 'Renal function', value: 'eGFR 48 mL/min/1.73 m2', abnormal: true }
    ],
    options: [
      'Body weight increases 2–3 weeks BEFORE intracardiac filling pressures rise, so daily weight monitoring is strictly superior to PA pressure sensing',
      'Wireless PA pressure sensors are contraindicated in patients with an existing CRT-D device',
      'Implantable PA pressure sensors automatically deliver electrical pacing shocks to terminate pulmonary congestion without clinician involvement',
      'Intracardiac and pulmonary artery diastolic pressures rise 1–3 weeks BEFORE weight gain or dyspnoea occur; remote PA pressure-guided diuretic and vasodilator titration significantly reduces HF hospitalisations and improves quality of life (CHAMPION, MONITOR-HF)',
      'PA pressure monitoring is validated exclusively in patients with LVEF >55% and provides no benefit in HFrEF'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Haemodynamic congestion (rising LV end-diastolic and pulmonary artery diastolic pressure) precedes clinical weight gain and overt dyspnoea by 1–3 weeks — and in volume-redistribution decompensation, filling pressures surge with minimal weight change at all. In CHAMPION (US) and MONITOR-HF (European contemporary quadruple-GDMT era, n=348, NYHA III with prior HF hospitalisation), wireless implantable PA pressure monitoring (CardioMEMS) enabled proactive diuretic/vasodilator adjustments that significantly improved KCCQ quality of life and reduced total HF hospitalisations by ~33–44% across both HFrEF and HFpEF.',
    incorrectOptionExplanations: {
      '0': 'The exact opposite is true: haemodynamic filling pressure elevation occurs days to weeks BEFORE body weight increases or symptoms develop, giving a crucial pre-emptive intervention window.',
      '1': 'Implantable wireless PA sensors are passive, battery-free microelectromechanical resonators implanted in a distal pulmonary artery branch and are fully compatible with pacemakers, ICDs, and CRT-D devices.',
      '2': 'The sensor does not deliver pacing or therapy directly; it transmits daily PA pressure waveforms remotely to the heart failure team to guide targeted medication adjustments.',
      '4': 'CHAMPION, GUIDE-HF (pre-COVID analysis), and MONITOR-HF demonstrated benefit across BOTH HFrEF and HFpEF in NYHA Class III patients with prior HF hospitalisation.'
    },
    pathophysiology: 'Sympathetic venoconstriction of splanchnic capacitance vessels and progressive renal sodium retention elevate left atrial and PA diastolic pressure well before interstitial alveolar oedema or external weight gain manifests.',
    clinicalReasoning: 'Recurrent NYHA Class III HF admissions despite full GDMT + CRT-D and daily weight tracking = ideal candidate for remote PA pressure-guided care supported by CHAMPION and MONITOR-HF.',
    clinicalManagementImplications: 'Success of remote PA sensing requires an active heart failure clinic workflow that reviews weekly pressure trends and acts promptly on upward drifts above the individualised target PA diastolic zone.',
    examinationPearl: 'Haemodynamic congestion (rising PA diastolic pressure) precedes clinical symptoms and weight gain by 1–3 weeks — the physiological basis for CHAMPION and MONITOR-HF reducing HF hospitalisations.',
    commonExaminationTrap: 'Assuming daily body weight scales capture early decompensation as sensitively as pulmonary artery diastolic pressure trends.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['study-monitor-hf-2023', 'study-guide-hf-2021', 'study-champion-2011'],
    relatedModuleLinks: ['haemodynamics', 'trials', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1660',
    batchId: 'phase-7a-batch-34',
    title: 'Intravenous versus oral iron replacement in symptomatic HFrEF with functional iron deficiency',
    category: 'Heart failure',
    subcategory: 'Comorbidity management in heart failure',
    learningObjective: 'Diagnose iron deficiency in heart failure (ferritin <100 ng/mL, or 100–299 ng/mL with TSAT <20%) even without anaemia and prescribe intravenous iron rather than ineffective oral iron.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '64-year-old woman',
    medicalHistory: 'Symptomatic HFrEF (LVEF 33%, NYHA Class II–III) on sacubitril/valsartan, carvedilol, spironolactone, and dapagliflozin; persistent fatigue and reduced exercise tolerance.',
    clinicalExamination: 'Euvolaemic, BP 114/70 mmHg, HR 64 bpm, clear chest.',
    clinicalVignette: 'Routine blood tests reveal normal haemoglobin of 128 g/L, serum ferritin of 165 ng/mL, and transferrin saturation (TSAT) of 14%. She has no evidence of gastrointestinal bleeding or active infection.',
    investigations: [
      { label: 'Haemoglobin', value: '128 g/L (non-anaemic)', abnormal: false },
      { label: 'Serum ferritin', value: '165 ng/mL (100–299 ng/mL zone)', abnormal: true },
      { label: 'Transferrin saturation (TSAT)', value: '14% (diagnostic functional iron deficiency <20%)', abnormal: true }
    ],
    options: [
      'Withhold iron therapy completely because haemoglobin is normal at 128 g/L and ferritin is above 100 ng/mL',
      'Prescribe oral ferrous sulfate 200 mg three times daily for 6 months as equally effective first-line therapy',
      'Initiate erythropoietin-stimulating agent (darbepoetin alfa) injections to raise haemoglobin to 150 g/L',
      'Transfuse 2 units of packed red blood cells to improve myocardial oxygen delivery',
      'Administer intravenous iron supplementation (ferric carboxymaltose or ferric derisomaltose) to improve symptoms, exercise capacity, and quality of life and reduce HF hospitalisations, while investigating any occult bleeding source as appropriate'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'In heart failure, iron deficiency is defined independently of anaemia as serum ferritin <100 ng/mL OR ferritin 100–299 ng/mL with transferrin saturation (TSAT) <20% (functional iron deficiency). Iron is an essential cofactor for cardiomyocyte and skeletal muscle mitochondrial oxidative phosphorylation. Per ESC 2023 HF Update (Class I for symptom/QoL improvement; Class IIa for reducing HF hospitalisations, backed by AFFIRM-AHF, IRONMAN, and meta-analyses including HEART-FID), intravenous ferric carboxymaltose or ferric derisomaltose is recommended, whereas oral iron fails to replenish stores or improve peak VO2 (IRONOUT-HF) due to hepcidin-mediated intestinal blockade.',
    incorrectOptionExplanations: {
      '0': 'Iron deficiency impairs mitochondrial energetics and predicts worse HF outcomes even WITHOUT anaemia; ferritin 165 with TSAT 14% clearly fulfils HF iron-deficiency criteria.',
      '1': 'The IRONOUT-HF trial demonstrated that high-dose oral iron minimally increases ferritin/TSAT and does NOT improve exercise capacity (peak VO2) or symptoms in HFrEF because chronic HF inflammation elevates hepcidin and blocks enterocyte ferroportin absorption.',
      '2': 'Erythropoietin-stimulating agents (RED-HF trial) failed to improve outcomes in HFrEF while significantly increasing thromboembolic events and stroke (ESC Class III Harm).',
      '3': 'Blood transfusion is wholly inappropriate for a non-anaemic patient (Hb 128 g/L) and risks acute volume overload.'
    },
    pathophysiology: 'Chronic low-grade heart failure inflammation stimulates hepatic hepcidin release, degrading duodenal ferroportin and trapping iron in macrophages (raising ferritin to 100–299 while starving cardiomyocytes and mitochondria of bioavailable iron, reflected by TSAT <20%).',
    clinicalReasoning: 'Symptomatic HFrEF + Hb 128 + ferritin 165 + TSAT 14% = functional iron deficiency without anaemia -> IV ferric carboxymaltose or ferric derisomaltose (NOT oral iron, NOT ESA).',
    clinicalManagementImplications: 'Also screen appropriately for occult gastrointestinal or menstrual iron loss if clinically indicated, and re-check iron indices every 3–6 months.',
    examinationPearl: 'HF iron deficiency = ferritin <100 OR (ferritin 100–299 + TSAT <20%), EVEN WITH NORMAL Hb! Give IV iron (ferric carboxymaltose/derisomaltose) — oral iron fails (IRONOUT-HF) and ESAs cause stroke/clots (RED-HF, Class III).',
    commonExaminationTrap: 'Excluding iron deficiency because haemoglobin is 128 g/L and ferritin is 165 ng/mL, or prescribing oral ferrous sulfate.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1661',
    batchId: 'phase-7a-batch-34',
    title: 'Cardiac allograft vasculopathy after orthotopic heart transplantation: painless presentation, IVUS diagnosis, and prevention',
    category: 'Heart failure',
    subcategory: 'Heart transplantation complications',
    learningObjective: 'Recognise the diffuse concentric painless pathology of cardiac allograft vasculopathy, its early IVUS detection, and universal statin plus mTOR-inhibitor strategies.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Complication recognition',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 105,
    patientDemographics: '54-year-old man',
    medicalHistory: 'Orthotopic heart transplantation 4 years ago for dilated cardiomyopathy; maintained on tacrolimus, mycophenolate mofetil, and low-dose prednisolone; stopped his statin 18 months ago due to mild calf aches. Presents with new exertional dyspnoea and presyncope, denying any chest pain.',
    clinicalExamination: 'BP 104/68 mmHg, resting HR 96 bpm (denervated allograft), mild bibasal crackles, elevated JVP +4 cm.',
    clinicalVignette: 'Echocardiography reveals a drop in allograft LVEF from 62% to 42% with new restrictive diastolic filling. Standard coronary angiography appears deceptively mild with diffusely tapered small distal vessels and no discrete focal stenosis. However, intravascular ultrasound (IVUS) of the LAD demonstrates diffuse, circumferential concentric fibrointimal hyperplasia with maximal intimal thickness of 0.9 mm (increased by 0.65 mm since year-1 baseline).',
    investigations: [
      { label: 'Allograft LVEF', value: 'Declined from 62% to 42% with restrictive diastolic filling', abnormal: true },
      { label: 'Coronary angiography', value: 'Diffusely attenuated, pruned distal vessels without discrete focal luminal plaques', abnormal: true },
      { label: 'Intravascular ultrasound (IVUS)', value: 'Circumferential concentric intimal hyperplasia (MIT 0.9 mm; delta >=0.5 mm)', abnormal: true }
    ],
    options: [
      'Cardiac allograft vasculopathy (CAV) — resume universal statin therapy (pravastatin/rosuvastatin), transition immunosuppression to include a proliferation signal inhibitor (everolimus or sirolimus) alongside specialist transplant team evaluation for revascularisation or retransplantation',
      'Reassure that absence of chest pain and absence of focal angiographic stenosis exclude coronary allograft disease',
      'Attribute the resting heart rate of 96 bpm and LVEF drop to acute digoxin toxicity alone',
      'Treat exclusively with short-acting sublingual nitroglycerin because CAV is a purely functional vasospastic syndrome',
      'Avoid statins after heart transplantation because all statins are strictly contraindicated with calcineurin inhibitors'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Cardiac allograft vasculopathy (CAV) is the leading cause of late graft failure and mortality after heart transplantation. Unlike focal eccentric native atherosclerosis, CAV is an immune- and non-immune-mediated diffuse, concentric fibrointimal hyperplasia affecting epicardial and intramyocardial arteries, causing vascular pruning that standard angiography markedly underestimates (making IVUS maximal intimal thickness change >=0.5 mm the early diagnostic gold standard). Because the transplanted heart is denervated, CAV typically presents WITHOUT angina (instead manifesting as silent MI, heart failure, arrhythmias, or sudden death). Universal statin therapy (pravastatin/rosuvastatin with lowest CNI interaction) and switching/adding an mTOR proliferation signal inhibitor (everolimus or sirolimus) significantly slow CAV progression.',
    incorrectOptionExplanations: {
      '1': 'Denervated allografts rarely generate classic angina, and diffuse concentric narrowing preserves an apparently smooth lumen on angiography until late pruning occurs; IVUS unmasks severe CAV.',
      '2': 'A resting sinus rate of 90–100 bpm is completely normal in a vagally denervated transplanted heart and does not explain progressive diffuse intimal hyperplasia and LVEF decline.',
      '3': 'CAV is structural concentric intimal smooth-muscle proliferation and fibrosis, not benign vasospasm.',
      '4': 'Universal statin therapy is a Class I post-heart-transplant recommendation (proven to reduce CAV, severe rejection, and mortality), using hydrophilic low-CYP3A4 agents (pravastatin or rosuvastatin) and avoiding high-dose simvastatin/lovastatin with cyclosporine/tacrolimus.'
    },
    pathophysiology: 'Alloimmune endothelial activation (donor-specific HLA antibodies, T-cell injury, CMV infection) combined with metabolic insults triggers diffuse concentric vascular smooth muscle migration and intimal proliferation along the entire coronary tree.',
    clinicalReasoning: '4 years post-transplant + painless LVEF drop + diffusely pruned angiogram + concentric IVUS intimal thickening (>=0.5 mm progression) = CAV -> statin + mTOR inhibitor (everolimus/sirolimus) + transplant team review (also rule out concomitant acute cellular/antibody-mediated rejection).',
    clinicalManagementImplications: 'Avoid diltiazem/simvastatin CYP3A4 toxicity combinations with calcineurin inhibitors, monitor donor-specific antibodies and endomyocardial biopsy to exclude concurrent rejection, and perform annual/biennial CAV surveillance.',
    examinationPearl: 'CAV post-heart transplant: painless (denervated heart!), diffuse concentric hyperplasia missed on plain angio (diagnosed early by IVUS >=0.5 mm thickening), prevented/slowed by universal statins + everolimus/sirolimus.',
    commonExaminationTrap: 'Ruling out ischaemia because a heart transplant recipient has no chest pain or no focal luminal stenosis on angiography.',
    guidelineIds: [
      { id: 'ishlt-2023-mcs-guidelines', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    relatedModuleLinks: ['angiography', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1662',
    batchId: 'phase-7a-batch-34',
    title: 'Cardiac myosin inhibitor (mavacamten) monitoring and LVEF interruption threshold in obstructive HCM',
    category: 'Cardiomyopathies',
    subcategory: 'Hypertrophic cardiomyopathy pharmacotherapy',
    learningObjective: 'Manage mavacamten therapy in symptomatic obstructive HCM using serial echocardiographic LVOT gradient and LVEF safety surveillance (<50% interruption rule).',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '51-year-old man',
    medicalHistory: 'Symptomatic obstructive hypertrophic cardiomyopathy (NYHA Class III dyspnoea despite metoprolol succinate 150 mg daily; baseline Valsalva LVOT gradient 86 mmHg, LVEF 68%). Started oral mavacamten 5 mg daily 8 weeks ago.',
    clinicalExamination: 'Dramatically improved exercise capacity (NYHA Class I), softer systolic murmur, BP 122/76 mmHg, HR 60 bpm, no oedema or crackles.',
    clinicalVignette: 'At his scheduled Week 8 REMS/safety surveillance transthoracic echocardiogram, his Valsalva LVOT gradient has dropped to 14 mmHg, but his LVEF has declined from 68% to 46% without new wall-motion abnormalities or heart failure symptoms.',
    investigations: [
      { label: 'Week 8 LVEF', value: '46% (declined below 50% safety threshold from baseline 68%)', abnormal: true },
      { label: 'Week 8 Valsalva LVOT gradient', value: '14 mmHg (down from 86 mmHg)', abnormal: false },
      { label: 'Clinical status', value: 'Asymptomatic, NYHA Class I, euvolaemic', abnormal: false }
    ],
    options: [
      'Continue mavacamten 5 mg daily unchanged because the patient feels markedly better and LVEF remains above 35%',
      'Temporarily interrupt mavacamten immediately for 4 weeks (because LVEF is <50%), repeat echocardiography in 4 weeks, and restart at a lower dose only once LVEF recovers to >=50%',
      'Increase mavacamten to 10 mg daily to completely abolish the remaining 14 mmHg Valsalva gradient',
      'Refer immediately for emergent surgical septal myectomy while LVEF is 46%',
      'Add disopyramide and verapamil concurrently to boost left ventricular ejection fraction'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Mavacamten is an allosteric cardiac myosin ATPase inhibitor that decreases excessive actin-myosin cross-bridge formation, lowering hypercontractility and dynamic LVOT obstruction (EXPLORER-HCM, VALOR-HCM; ESC 2023 Class IIa / AHA-ACC 2024 Class I for symptomatic obstructive HCM refractory to beta-blocker/CCB). Because excessive myosin inhibition can cause reversible systolic dysfunction, mandatory echocardiographic LVEF monitoring is required: whenever LVEF falls below 50% — even if the patient is completely asymptomatic — mavacamten MUST be temporarily interrupted for 4 weeks and re-evaluated before resuming at a reduced dose once LVEF returns to >=50%.',
    incorrectOptionExplanations: {
      '0': 'Continuing mavacamten when LVEF is <50% risks progressive acute systolic heart failure; the strict interruption threshold is LVEF <50%, NOT <35%.',
      '2': 'Escalating the dose with LVEF 46% and Valsalva gradient already <20 mmHg would precipitate severe systolic failure.',
      '3': 'Mavacamten-induced LVEF reduction is pharmacologically reversible upon drug interruption; emergent septal myectomy is unwarranted.',
      '4': 'Disopyramide and verapamil are negative inotropes that would further depress LVEF and are contraindicated alongside systolic dysfunction (and mavacamten should not be co-administered with disopyramide or combined beta-blocker + verapamil/diltiazem).'
    },
    pathophysiology: 'By stabilising the super-relaxed (SRX) folded state of cardiac beta-myosin heads, mavacamten normalises hyperdynamic sarcomeric force generation; supra-therapeutic exposure (influenced by CYP2C19 poor-metaboliser status or CYP2C19/3A4 inhibitors) overshoots into reversible systolic depression.',
    clinicalReasoning: 'Asymptomatic LVEF 46% (<50% safety floor) on mavacamten = immediate 4-week interruption + repeat echo + dose reduction upon recovery >=50%.',
    clinicalManagementImplications: 'Also screen for CYP2C19/CYP3A4 drug interactions (e.g. omeprazole, fluconazole, clarithromycin) and CYP2C19 genotype where protocolised, and counsel women of childbearing potential regarding teratogenicity.',
    examinationPearl: 'Mavacamten strict safety rule: ALWAYS interrupt mavacamten if LVEF drops <50% (even if asymptomatic!) and never combine with disopyramide or dual BB + non-DHP CCB.',
    commonExaminationTrap: 'Waiting until LVEF drops below 35–40% or symptoms appear before pausing mavacamten.',
    guidelineIds: [
      { id: 'aha-acc-2024-hcm', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' }
    ],
    relatedModuleLinks: ['echo', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1663',
    batchId: 'phase-7a-batch-34',
    title: 'Desmoplakin (DSP) non-dilated left ventricular cardiomyopathy presenting with recurrent myocarditis-like hot phases and ring-like LGE',
    category: 'Cardiomyopathies',
    subcategory: 'High-risk genetic arrhythmogenic cardiomyopathies',
    learningObjective: 'Recognise desmoplakin (DSP) cardiomyopathy from recurrent troponin-positive hot phases, ring-like subepicardial LGE, and cutaneous stigmata, and identify high SCD risk even when LVEF >35%.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 110,
    patientDemographics: '29-year-old woman',
    medicalHistory: 'Two hospitalisations in the past 18 months for acute chest pain and marked troponin elevation diagnosed as "recurrent viral myocarditis" despite negative viral PCR and normal coronaries; sister suffered sudden cardiac arrest at age 32.',
    clinicalExamination: 'Distinctive tightly curled ("woolly") hair and thickened hyperkeratotic skin on the palms and soles; BP 114/72 mmHg, HR 66 bpm, normal heart sounds.',
    clinicalVignette: 'Cardiac MRI shows normal LV cavity size, mildly reduced LVEF of 46%, and extensive circumferential ("ring-like") subepicardial late gadolinium enhancement spanning the lateral, inferior, and septal LV walls. Ambulatory 48-hour Holter monitoring reveals 3,400 PVCs/24 hours and two runs of non-sustained ventricular tachycardia (10 beats at 195 bpm). Genetic panel confirms a pathogenic truncating variant in desmoplakin (DSP).',
    investigations: [
      { label: 'Cardiac MRI', value: 'LVEF 46%, non-dilated LV, extensive circumferential ring-like subepicardial LGE', abnormal: true },
      { label: 'Genetic testing', value: 'Pathogenic truncating DSP (desmoplakin) variant', abnormal: true },
      { label: 'Holter telemetry', value: '3,400 PVCs/24 h and recurrent NSVT (10 beats at 195 bpm)', abnormal: true },
      { label: 'Physical phenotype', value: 'Woolly hair and palmoplantar keratoderma', abnormal: true }
    ],
    options: [
      'Reassure that an LVEF of 46% precludes primary-prevention ICD implantation and clear her for competitive endurance marathons',
      'Diagnose benign idiopathic recurrent viral myocarditis and prescribe colchicine alone without arrhythmia surveillance',
      'Classify as high-risk DSP non-dilated left ventricular cardiomyopathy (NDLVC), counsel strict avoidance of high-intensity endurance sports, initiate beta-blocker/GDMT, perform cascade family screening, and strongly consider primary-prevention ICD implantation despite LVEF >35% given high-risk genotype, ring-like LGE, NSVT, and family history of SCA',
      'Perform routine endomyocardial biopsy to start lifelong cyclophosphamide as curative therapy',
      'Wait until LVEF deteriorates below 30% before discussing ICD therapy or family genetic testing'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'ESC 2023 Cardiomyopathy guidelines formally defined Non-Dilated Left Ventricular Cardiomyopathy (NDLVC) and emphasised genotype-guided SCD stratification: pathogenic variants in high-risk arrhythmogenic genes — specifically LMNA, FLNC, TMEM43, PLN, RBM20, and DSP (desmoplakin) — confer substantial malignant ventricular arrhythmia risk even when LVEF is preserved or mildly reduced (>35%). DSP cardiomyopathy classically manifests with recurrent troponin-releasing inflammatory "hot phases" mimicking acute myocarditis, ring-like subepicardial LGE on CMR, and cutaneous markers (woolly hair / palmoplantar keratoderma). Combined with NSVT, extensive LGE, and family SCA, primary-prevention ICD implantation (Class IIa) plus avoidance of competitive endurance exercise and cascade family testing are critical.',
    incorrectOptionExplanations: {
      '0': 'Applying a rigid LVEF <=35% cutoff to high-risk DSP/FLNC/LMNA NDLVC misses lethal arrhythmias, and high-intensity endurance sports accelerate disease progression and SCD in desmosomal cardiomyopathies.',
      '1': 'Recurrent "myocarditis" with ring-like LGE and a family history of SCA is a classic red flag for desmoplakin cardiomyopathy, not benign viral myopericarditis.',
      '3': 'Although hot phases involve secondary myocardial inflammation, DSP cardiomyopathy is an inherited desmosomal structural disorder where cyclophosphamide is not curative and does not remove arrhythmic risk.',
      '4': 'Waiting for LVEF <30% exposes a 29-year-old with pathogenic DSP, ring-like LGE, NSVT, and sibling SCA to preventable sudden cardiac death.'
    },
    pathophysiology: 'Desmoplakin anchors intermediate filaments (desmin) to cardiac and epidermal desmosomes; truncating mutations cause mechanical cell-cell uncoupling, episodic myocyte necrosis ("hot phases"), fibrofatty subepicardial replacement creating macro-reentrant VT circuits, and epidermal hyperkeratosis/woolly hair.',
    clinicalReasoning: 'Recurrent "myocarditis" hot phases + woolly hair/palmoplantar keratoderma + ring-like subepicardial LGE + pathogenic DSP + NSVT + sibling SCA = high-risk NDLVC -> consider primary-prevention ICD despite LVEF 46%, restrict endurance sports, cascade test family.',
    clinicalManagementImplications: 'Always order genetic testing and detailed family history in any young adult with recurrent troponin-positive "myocarditis" or ring-like subepicardial LGE on CMR.',
    examinationPearl: 'ESC 2023 high-risk NDLVC/DCM genotypes requiring earlier ICD consideration above LVEF 35%: LMNA, FLNC, DSP, RBM20, PLN, TMEM43. DSP clues = myocarditis "hot phases" + ring-like LGE + woolly hair/palmoplantar keratoderma.',
    commonExaminationTrap: 'Denying primary-prevention ICD solely because LVEF is 46% (>35%) in a high-risk DSP patient with ring-like LGE and NSVT.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['cmr', 'guidelines', 'qbank']
  })
];
