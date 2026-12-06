/**
 * Phase 7A General Cardiology Question Bank — Batch 13A (GC-0601 to GC-0613)
 * Categories: Acute coronary syndromes (4), Chronic coronary syndromes (3),
 * Heart failure (2), Cardiomyopathies (3), Arrhythmias (1).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_13A: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0601',
    batchId: 'phase-7a-batch-13',
    title: 'Pharmacoinvasive fibrinolysis strategy in STEMI when primary PCI delay exceeds 120 minutes',
    category: 'Acute coronary syndromes',
    subcategory: 'STEMI reperfusion timing and pharmacoinvasive PCI',
    learningObjective: 'Apply the 2023 ESC ACS 120-minute STEMI reperfusion rule: administer fibrin-specific fibrinolysis within 10 minutes of diagnosis when anticipated primary PCI delay >120 minutes, transfer immediately to a PCI centre, perform rescue PCI if <50% ST resolution at 60–90 min, or routine angiography/PCI within 2–24 hours after successful lysis.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '59-year-old man presenting to a remote rural hospital 90 minutes after onset of severe anterior STEMI.',
    medicalHistory: 'Smoker, hypertension; no prior stroke, no recent surgery, no bleeding disorder; BP 136/82 mmHg.',
    clinicalExamination: 'BP 136/82 mmHg, HR 86 bpm, Killip class I, 4 mm anterior ST elevation V1–V4.',
    clinicalVignette:
      'A 59-year-old man arrives at a rural emergency department 90 minutes after onset of crushing chest pain with 4 mm ST-segment elevation in V1–V4. He has no contraindications to fibrinolysis. Due to severe weather, ambulance transfer to the nearest 24/7 primary PCI centre will require an estimated 170 minutes from STEMI diagnosis to wire crossing. Under the 2023 ESC ACS guidelines, what is the optimal reperfusion strategy?',
    investigations: [
      { label: 'STEMI Logistics', value: 'Symptom onset 90 min ago; anterior STEMI V1–V4; estimated diagnosis-to-PCI wire crossing 170 min (>120 min)', abnormal: true },
    ],
    options: [
      'Administer immediate weight-adjusted fibrin-specific fibrinolysis (tenecteplase, alteplase, or reteplase) within 10 minutes alongside aspirin, clopidogrel (NOT prasugrel/ticagrelor acutely), and enoxaparin/UFH, then transfer IMMEDIATELY to a PCI-capable centre for rescue PCI if <50% ST-segment resolution at 60–90 minutes or routine angiography/PCI within 2–24 hours if lysis succeeds (pharmacoinvasive strategy, Class I)',
      'Withhold fibrinolysis and wait 170 minutes for primary PCI because primary PCI is superior regardless of transfer delay',
      'Administer fibrinolysis plus prasugrel 60 mg loading dose immediately and discharge locally if ST elevation resolves',
      'Give sublingual nitroglycerin and fondaparinux monotherapy without reperfusion until weather clears tomorrow',
      'Administer streptokinase and defer transfer for 7 days unless recurrent chest pain develops',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Under the 2023 ESC ACS Guidelines (Class I, Level A), if anticipated time from STEMI diagnosis to primary PCI wire crossing exceeds 120 minutes, immediate fibrin-specific fibrinolysis (tenecteplase [half-dose if age ≥75 years per STREAM!], alteplase, or reteplase) must be given within 10 minutes (provided onset <12 h and no contraindications), paired with aspirin, CLOPIDOGREL (300 mg if ≤75 y; 75 mg if >75 y — potent P2Y12 inhibitors prasugrel/ticagrelor are NOT given concurrently with fibrinolysis!), and anticoagulation (enoxaparin preferred over UFH). Immediately transfer ALL lysed patients to a PCI centre for: (1) Rescue PCI immediately if <50% ST-segment resolution at 60–90 minutes or instability, or (2) Routine pharmacoinvasive angiography/PCI within 2–24 hours after successful lysis!',
    incorrectOptionExplanations: {
      '1': 'When primary PCI delay exceeds 120 minutes in an early presenter (<2–3 hours), mortality rises steeply; immediate pharmacoinvasive fibrinolysis is Class I.',
      '2': 'Prasugrel and ticagrelor are NOT co-administered acutely with fibrinolysis (excess ICH), and routine transfer for 2–24 h angiography is mandatory even after successful lysis.',
      '3': 'Fondaparinux alone does not reperfuse an occluded STEMI artery and is Class III in primary PCI.',
      '4': 'Fibrin-specific agents (tenecteplase/alteplase) are Class I preferred over streptokinase, and routine transfer for 2–24 h angiography (not 7-day wait) is Class I.',
    },
    pathophysiology:
      'Within the first 2–3 hours of transmural coronary occlusion, fresh fibrin-rich thrombus is highly lysable and maximal myocardium remains salvageable; subsequent 2–24 h PCI stabilizes the underlying ruptured plaque.',
    clinicalReasoning:
      'Anterior STEMI (90 min onset) + PCI wire crossing delay 170 min (>120 min) + no lysis contraindications -> Immediate fibrin-specific lysis (tenecteplase + ASA + clopidogrel + enoxaparin) + immediate transfer -> rescue PCI if <50% ST resolution at 60–90 min OR routine PCI at 2–24 h!',
    clinicalManagementImplications:
      'Remember STREAM dose adjustment: halve the tenecteplase dose in patients aged ≥75 years (and omit the 300 mg clopidogrel loading dose and 30 mg IV enoxaparin bolus in ≥75 years) to prevent intracranial haemorrhage!',
    examinationPearl:
      'STEMI Pharmacoinvasive Rules (2023 ESC): PCI delay >120 min -> Fibrin-specific lysis within 10 min + ASA + Clopidogrel (NEVER prasugrel/ticagrelor with lysis!) + Enoxaparin -> Immediate transfer -> Rescue PCI if <50% ST resolution at 60–90 min, or Routine PCI 2–24 h! Age ≥75 y -> HALF-DOSE Tenecteplase!',
    commonExaminationTrap:
      'Loading prasugrel or ticagrelor concurrently with tenecteplase, or waiting >120 minutes for transfer PCI in an early anterior STEMI.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['ecg', 'angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0602',
    batchId: 'phase-7a-batch-13',
    title: 'MINOCA diagnostic algorithm: cardiac MRI to distinguish MI, Takotsubo, and myocarditis',
    category: 'Acute coronary syndromes',
    subcategory: 'Myocardial infarction with non-obstructive coronary arteries (MINOCA)',
    learningObjective: 'Treat MINOCA as a working diagnosis (not a final diagnosis) requiring systematic exclusion of missed obstructive plaque/SCAD, Takotsubo syndrome, and acute myocarditis—specifically prioritizing early cardiac MRI (Class I, Level B in 2023 ESC ACS) alongside IVUS/OCT or spasm testing when indicated.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '53-year-old woman presenting with NSTEMI (hs-cTnI 1,420 ng/L) and non-obstructive (<30% stenosis) coronary arteries on invasive angiography.',
    medicalHistory: 'Hypertension; no viral prodrome; left ventriculogram shows mild inferolateral hypokinesia (LVEF 52%) without apical ballooning.',
    clinicalExamination: 'BP 126/74 mmHg, HR 72 bpm, pain-free.',
    clinicalVignette:
      'A 53-year-old woman presents with acute ischaemic chest pain, transient inferior T-wave inversions, and a rise-and-fall in hs-cTnI peaking at 1,420 ng/L. Urgent coronary angiography shows only mild non-obstructive luminal irregularities (<30% stenosis) with normal TIMI 3 flow and no visible dissection. Transthoracic echocardiography reveals mild inferolateral hypokinesia (LVEF 52%) without Takotsubo apical ballooning. Under the 2023 ESC ACS guidelines, what is the SINGLE MOST VALUABLE non-invasive next investigation to establish the true underlying cause of this working diagnosis of MINOCA?',
    investigations: [
      { label: 'Angiography & Biomarkers', value: 'hs-cTnI 1,420 ng/L (rise/fall), non-obstructive coronaries (<30%), mild inferolateral hypokinesia', abnormal: true },
    ],
    options: [
      'Discharge home with reassurance that non-obstructive coronary arteries carry a benign prognosis requiring no further work-up',
      'Order a routine exercise treadmill ECG in 6 weeks',
      'Perform urgent right heart catheterisation with nitric oxide challenge',
      'Measure serum D-dimer and repeat transthoracic echocardiography in 1 year',
      'Perform early cardiac MRI (ideally within 1–2 weeks of presentation, Class I, Level B) with LGE and T1/T2 mapping to differentiate true ischaemic subendocardial/transmural infarction (MINOCA from plaque disruption, coronary embolism, or spasm) from non-ischaemic mimics such as acute myocarditis or Takotsubo syndrome (which reclassifies >70–85% of cases and dictates completely different secondary therapy)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'MINOCA (Myocardial Infarction with Non-Obstructive Coronary Arteries — MI criteria + <50% epicardial stenosis + no obvious non-cardiac cause like sepsis/PE) is a WORKING DIAGNOSIS, NOT a final diagnosis! In up to 70–85% of working-MINOCA presentations, EARLY CARDIAC MRI (within 1–2 weeks while myocardial oedema is still visible — Class I, Level B in 2023 ESC ACS!) definitively separates: (1) Subendocardial/transmural LGE = true ischaemic MI (plaque erosion/rupture, spasm, embolism, microvascular dysfunction -> secondary prevention/vasodilators), (2) Subepicardial/mid-wall LGE + oedema = acute myocarditis (exercise restriction, no unnecessary DAPT/statin), and (3) Transmural oedema WITHOUT LGE = Takotsubo syndrome! If true ischaemic MINOCA is confirmed, intracoronary OCT/IVUS and acetylcholine spasm testing refine exact mechanism.',
    incorrectOptionExplanations: {
      '0': 'MINOCA carries a significant ~3–5% 1-year mortality and recurrent MACE rate and MUST be investigated to identify the specific underlying aetiology.',
      '1': 'Exercise ECG cannot distinguish myocarditis, Takotsubo, coronary embolism, or plaque erosion.',
      '2': 'Right heart catheterisation does not evaluate myocardial tissue characterization in MINOCA.',
      '3': 'Wait-and-see echo misses transient myocardial oedema on CMR, which resolves within 2–4 weeks.',
    },
    pathophysiology:
      'Late gadolinium enhancement localization (subendocardial/transmural ischaemic vs subepicardial/mid-wall myocarditic vs absent LGE with oedema in Takotsubo) directly identifies the cellular mechanism of acute myocardial injury.',
    clinicalReasoning:
      'Working diagnosis of MINOCA (troponin rise/fall + <50% coronary stenosis) -> 2023 ESC ACS Class I, Level B -> Early Cardiac MRI (within 1–2 weeks) to distinguish true ischaemic MI vs myocarditis vs Takotsubo!',
    clinicalManagementImplications:
      'Tailor downstream therapy strictly to the CMR/intracoronary diagnosis (e.g., calcium-channel blocker + nitrate for vasospasm, anticoagulation for coronary embolism, avoiding DAPT/statins if isolated viral myocarditis).',
    examinationPearl:
      'MINOCA Golden Rule (2023 ESC ACS Class I, Level B): MINOCA is a WORKING DIAGNOSIS! Perform EARLY Cardiac MRI (within 1–2 weeks) to separate: Subendocardial LGE = True Ischaemic MI; Subepicardial/Mid-Wall LGE = Myocarditis; Oedema without LGE = Takotsubo!',
    commonExaminationTrap:
      'Reassuring a MINOCA patient that "your coronaries are clean, nothing else is needed" or delaying CMR by 3 months after oedema has resolved.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0603',
    batchId: 'phase-7a-batch-13',
    title: 'Post-MI Dressler/pericarditis versus early post-MI peri-infarction pericarditis: avoiding NSAIDs/steroids early post-MI',
    category: 'Acute coronary syndromes',
    subcategory: 'Early post-MI pericarditis pharmacotherapy',
    learningObjective: 'Treat early post-MI peri-infarction pericarditis (within days 1–4 of transmural MI) with HIGH-DOSE ASPIRIN plus colchicine, STRICTLY AVOIDING non-aspirin NSAIDs (ibuprofen/indomethacin/diclofenac) and corticosteroids due to impaired infarct scar healing and increased risk of fatal myocardial free-wall rupture.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '62-year-old man on day 3 after a large anterior STEMI developing pleuritic chest pain relieved by sitting forward.',
    medicalHistory: 'Late-presenting anterior STEMI (treated with proximal LAD PCI); already on aspirin 75 mg and ticagrelor 90 mg BD.',
    clinicalExamination: 'Temp 37.6°C, BP 120/74 mmHg, HR 86 bpm, audible pericardial friction rub, stable ECG without new re-elevation, small 5 mm effusion.',
    clinicalVignette:
      'Three days after a large transmural anterior STEMI, a 62-year-old man develops sharp positional pleuritic chest pain with a pericardial friction rub and a 5 mm non-tamponading pericardial effusion. Repeat ECG shows no re-infarction/stent thrombosis and serial troponin continues falling. Which anti-inflammatory therapy is PREFERRED for early post-MI pericarditis, and which agents are STRICTLY CONTRAINDICATED?',
    investigations: [
      { label: 'Post-MI Day 3 Findings', value: 'Falling troponin, no recurrent ST re-elevation, friction rub, 5 mm pericardial effusion', abnormal: true },
    ],
    options: [
      'High-dose ibuprofen 800 mg three times daily plus oral prednisolone 40 mg daily',
      'High-dose ASPIRIN (e.g., 500–1,000 mg every 6–8 hours with PPI gastroprotection, tapered over 1–2 weeks) PLUS colchicine (for 3 months), STRICTLY AVOIDING non-aspirin NSAIDs (ibuprofen, indomethacin, COX-2 inhibitors) and systemic corticosteroids because they impair infarct scar healing, promote ventricular aneurysm/thinning, and increase fatal LV free-wall rupture (Class III)',
      'Intramuscular ketorolac 30 mg every 6 hours for 7 days',
      'Stop aspirin and ticagrelor immediately to prevent haemorrhagic effusion',
      'Perform immediate surgical pericardiectomy',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In early peri-infarction (epistenocardiac) pericarditis (typically days 1–4 after large transmural MI), non-aspirin NSAIDs (ibuprofen, indomethacin, diclofenac, COX-2 inhibitors) AND systemic corticosteroids are STRICTLY CONTRAINDICATED (Class III) because they inhibit fibroblast collagen deposition in the fresh necrotic myocardium, cause infarct expansion/scar thinning, and dramatically increase fatal LV free-wall rupture (and ibuprofen also competitively blocks aspirin’s irreversible COX-1 antiplatelet binding!). High-dose ASPIRIN (with PPI gastroprotection) is the Class I drug of choice (often combined with colchicine, or paracetamol/acetaminophen for mild symptoms), while continuing essential post-stent P2Y12 therapy.',
    incorrectOptionExplanations: {
      '0': 'Both ibuprofen and corticosteroids impair infarct scar healing and increase fatal myocardial rupture in early post-MI pericarditis (Class III).',
      '2': 'Ketorolac is a potent non-aspirin NSAID that increases post-MI rupture, GI bleeding, and thrombotic risk.',
      '3': 'Stopping DAPT on day 3 after a proximal LAD stent causes lethal acute stent thrombosis! (Only therapeutic anticoagulation is stopped/reassessed if haemorrhagic tamponade develops).',
      '4': 'Early epistenocardiac pericarditis is self-limiting and responds to high-dose aspirin + colchicine without surgery.',
    },
    pathophysiology:
      'Transmural myocardial necrosis irritates the overlying visceral pericardium; non-aspirin NSAIDs and steroids suppress macrophage/fibroblast-mediated scar maturation during the vulnerable first 2 weeks post-MI, predisposing to free-wall rupture.',
    clinicalReasoning:
      'Day 3 post-transmural anterior STEMI + pleuritic rub + falling troponin -> Early post-MI pericarditis -> High-dose ASPIRIN (+ PPI + colchicine); STRICTLY AVOID ibuprofen/NSAIDs and corticosteroids (rupture risk, Class III)!',
    clinicalManagementImplications:
      'Always first exclude acute stent thrombosis/re-infarction (serial ECGs/troponin) and free-wall rupture/haemopericardium (bedside echocardiography) before attributing day 3 post-MI chest pain to benign pericarditis.',
    examinationPearl:
      'Early Post-MI Pericarditis Rule: Drug of Choice = High-Dose ASPIRIN (+ PPI + Colchicine)! STRICTLY AVOID Non-Aspirin NSAIDs (ibuprofen/indomethacin) and Corticosteroids (Class III — impair infarct healing & cause LV free-wall rupture)! Never stop post-stent DAPT!',
    commonExaminationTrap:
      'Prescribing ibuprofen or prednisolone for early post-MI pericarditis as if it were idiopathic viral pericarditis.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2023-acs', recommendationClass: 'Class III', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0604',
    batchId: 'phase-7a-batch-13',
    title: 'Type 2 myocardial infarction versus acute non-ischaemic myocardial injury (Fourth Universal Definition of MI)',
    category: 'Acute coronary syndromes',
    subcategory: 'Fourth Universal Definition of Myocardial Infarction classification',
    learningObjective: 'Distinguish Type 1 MI (plaque rupture/erosion), Type 2 MI (oxygen supply–demand mismatch WITH acute ischaemic symptoms/ECG/imaging evidence), and Acute Non-Ischaemic Myocardial Injury (elevated/dynamic troponin WITHOUT clinical evidence of myocardial ischaemia).',
    difficulty: 'Foundation',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 70,
    patientDemographics: '78-year-old woman admitted with acute upper gastrointestinal bleeding (haemoglobin 6.4 g/dL) and tachycardia (HR 126 bpm).',
    medicalHistory: 'Known stable moderate coronary calcification; develops central ischaemic chest tightness and 2 mm horizontal ST depression in V4–V6 while severely anaemic and hypotensive.',
    clinicalExamination: 'BP 88/54 mmHg, HR 126 bpm, pale, melena on rectal exam; symptoms and ST depression resolve promptly after packed RBC transfusion and fluid resuscitation.',
    clinicalVignette:
      'A 78-year-old woman with acute upper GI bleeding (haemoglobin 6.4 g/dL, BP 88/54 mmHg, HR 126 bpm) develops central ischaemic chest pain and 2 mm horizontal ST-segment depression across leads V4–V6, with hs-cTnT rising from 18 to 146 ng/L. After packed red blood cell transfusion and endoscopic ulcer haemostasis, her chest pain and ST depression completely resolve. Under the Fourth Universal Definition of Myocardial Infarction, how is this event classified and what is the primary acute treatment?',
    investigations: [
      { label: 'Labs & ECG', value: 'Hb 6.4 g/dL, BP 88/54, HR 126; transient 2 mm STD V4–V6 + chest pain; hs-cTnT 18 -> 146 ng/L', abnormal: true },
    ],
    options: [
      'Type 1 myocardial infarction requiring immediate dual antiplatelet loading and therapeutic heparin infusion',
      'Type 3 myocardial infarction',
      'Type 2 myocardial infarction (myocardial oxygen supply–demand mismatch from severe acute anaemia, hypotension, and tachycardia WITH overt ischaemic symptoms and dynamic ECG ST depression); primary acute management is reversing the underlying trigger (RBC transfusion, haemostasis, volume/rate control) rather than empirical full antithrombotic ACS loading during active GI haemorrhage',
      'Type 4a periprocedural myocardial infarction',
      'Chronic myocardial injury with no acute ischaemic component',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Under the Fourth Universal Definition of MI (2018): (1) Acute Myocardial Injury = rise/fall in cTn >99th percentile URL WITHOUT overt myocardial ischaemia; (2) Type 1 MI = atherothrombotic plaque rupture/erosion; (3) Type 2 MI = acute myocardial injury WITH clinical evidence of acute myocardial ischaemia (ischaemic pain, new ischaemic ECG changes, new RWMA) driven by an acute OXYGEN SUPPLY–DEMAND MISMATCH (severe anaemia, tachyarrhythmia, shock, severe hypoxia, hypertensive crisis, coronary spasm/dissection)! Here, acute severe GI haemorrhage (Hb 6.4 g/dL, BP 88/54, HR 126) provoked classic supply–demand ischaemia (chest pain + 2 mm STD + dynamic hs-cTnT rise) = Type 2 MI! Immediate management MUST reverse the supply–demand trigger (blood transfusion, endoscopic haemostasis) while AVOIDING routine potent DAPT/anticoagulation during active major GI bleeding.',
    incorrectOptionExplanations: {
      '0': 'Giving potent DAPT + heparin during active GI bleeding (Hb 6.4 g/dL) in supply–demand Type 2 MI causes lethal exsanguination.',
      '1': 'Type 3 MI refers to cardiac death with suspected ischaemia before blood biomarkers could be obtained.',
      '3': 'Type 4a MI is PCI-related periprocedural MI (cTn >5× URL + ischaemic evidence).',
      '4': 'Chronic myocardial injury exhibits stable (<20% change) elevated troponin without acute ischaemia; here hs-cTnT rose sharply (18 -> 146) WITH acute chest pain and ST depression.',
    },
    pathophysiology:
      'Acute severe anaemia and hypotension reduce myocardial oxygen delivery while reflex tachycardia increases myocardial oxygen demand and shortens diastolic coronary filling time, causing subendocardial necrosis across fixed moderate coronary stenosis without acute plaque rupture.',
    clinicalReasoning:
      'Acute GI bleed (Hb 6.4, BP 88/54, HR 126) + ischaemic pain + 2 mm STD + dynamic hs-cTnT rise (18 -> 146) -> Type 2 MI (supply–demand mismatch WITH ischaemia) -> Reverse underlying trigger (transfusion/haemostasis); do NOT give routine ACS antithrombotics!',
    clinicalManagementImplications:
      'Once haemostatically stabilized after discharge, evaluate underlying CAD risk and optimize chronic preventive therapy appropriately, as Type 2 MI still carries high long-term CV and non-CV mortality.',
    examinationPearl:
      'Fourth Universal Definition of MI Quick Key: Rise/Fall cTn >99th URL WITHOUT ischaemia = Acute Myocardial Injury! WITH ischaemia: Type 1 = Plaque rupture/erosion; Type 2 = Supply–Demand mismatch (anaemia, shock, sepsis, tachyarrhythmia); Type 3 = Cardiac death before cTn; Type 4a = PCI (>5× URL); Type 4b = Stent thrombosis; Type 5 = CABG (>10× URL)!',
    commonExaminationTrap:
      'Loading ticagrelor and fondaparinux in a bleeding patient with Type 2 MI, or mislabelling supply–demand MI with ST depression as mere "non-ischaemic myocardial injury".',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0605',
    batchId: 'phase-7a-batch-13',
    title: 'Epicardial vasospastic (Prinzmetal) angina: calcium-channel blockers, nitrates, and strict avoidance of non-selective beta-blockers',
    category: 'Chronic coronary syndromes',
    subcategory: 'Coronary vasospasm (Prinzmetal angina) pharmacology',
    learningObjective: 'Diagnose epicardial vasospastic angina (nocturnal/early-morning rest angina with transient ST elevation resolving with sublingual GTN and unobstructed coronaries) and prescribe calcium-channel blockers + long-acting nitrates + smoking cessation while strictly avoiding non-selective beta-blockers (propranolol) and high-dose aspirin.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 70,
    patientDemographics: '49-year-old heavy smoker presenting with recurrent 4:00 AM episodes of severe substernal chest pain lasting 10 minutes.',
    medicalHistory: 'Pain occurs exclusively at rest in the early morning, never on exertion, and resolves within 2 minutes of sublingual nitroglycerin; coronary angiography shows unobstructed epicardial vessels with >90% focal RCA spasm induced by intracoronary acetylcholine.',
    clinicalExamination: 'BP 122/74 mmHg, HR 68 bpm, normal physical exam between episodes.',
    clinicalVignette:
      'A 49-year-old heavy smoker experiences recurrent early-morning (4:00 AM) rest angina lasting 10 minutes accompanied by transient 3 mm ST-segment elevation in leads II, III, and aVF on Holter monitoring that resolves completely within 2 minutes of sublingual nitroglycerin. Coronary angiography shows unobstructed coronary arteries, and intracoronary acetylcholine provocation confirms focal >90% proximal RCA vasospasm reproducing his angina and inferior ST elevation. Under the 2024 ESC CCS guidelines, what is the cornerstone pharmacological regimen and key drug class to AVOID?',
    investigations: [
      { label: 'Holter & ACh Provocation', value: 'Transient 3 mm inferior STE at 4 AM; unobstructed coronaries with >90% RCA spasm on ACh', abnormal: true },
    ],
    options: [
      'High-dose non-selective propranolol 80 mg twice daily plus aspirin 300 mg daily',
      'Strict smoking cessation PLUS high-dose calcium-channel blocker (dihydropyridine e.g., amlodipine/nifedipine and/or non-dihydropyridine e.g., diltiazem/verapamil — often combining both classes if refractory) and long-acting nitrates (with a nitrate-free daytime interval), STRICTLY AVOIDING non-selective beta-blockers (propranolol) which leave coronary α-adrenergic vasoconstriction unopposed and worsen spasm (Class III)',
      'Immediate prophylactic drug-eluting stent implantation in the proximal RCA',
      'Ivabradine 7.5 mg twice daily monotherapy',
      'Sumatriptan 50 mg at the onset of chest pain',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Epicardial vasospastic (Prinzmetal) angina is classically triggered by smoking (dominant risk factor!), early-morning parasympathetic/circadian tone, hyperventilation, cocaine, or triptans/ergotamines. First-line Class I management (2024 ESC CCS Guidelines) is: (1) ABSOLUTE SMOKING CESSATION, (2) CALCIUM-CHANNEL BLOCKERS (diltiazem, verapamil, or amlodipine/nifedipine — often combining DHP + non-DHP in refractory spasm), and (3) LONG-ACTING NITRATES (timed to cover nocturnal/early-morning hours with a nitrate-free window to prevent tolerance) or nicorandil. Non-selective beta-blockers (propranolol, nadolol) are Class III contraindicated because blocking β2-mediated coronary vasodilation leaves α1-adrenergic vasoconstriction unopposed and precipitates severe refractory spasm/arrhythmias! Triptans (sumatriptan) and high-dose aspirin (blocks endothelial prostacyclin) also aggravate spasm.',
    incorrectOptionExplanations: {
      '0': 'Non-selective beta-blockers (propranolol) worsen coronary vasospasm via unopposed α-adrenergic constriction (Class III), and high-dose aspirin inhibits vasodilatory prostacyclin.',
      '2': 'Stenting focal spasm without fixed obstructive atherosclerosis fails because spasm simply migrates proximal or distal to the stent edges.',
      '3': 'Ivabradine slows sinus rate without dilating epicardial coronary smooth muscle.',
      '4': 'Sumatriptan (5-HT1B/1D agonist) directly induces severe coronary vasospasm and is strictly contraindicated!',
    },
    pathophysiology:
      'Vascular smooth muscle Rho-kinase hyperreactivity and endothelial nitric oxide deficiency cause intense focal or diffuse epicardial coronary constriction responsive to L-type calcium-channel blockade and exogenous nitric oxide donors.',
    clinicalReasoning:
      'Smoker + 4 AM rest angina + transient inferior STE + >90% RCA spasm on ACh -> Epicardial Vasospastic Angina -> Smoking cessation + CCB (diltiazem/amlodipine, or dual CCB) + Long-acting Nitrates; AVOID non-selective beta-blockers (propranolol) & triptans!',
    clinicalManagementImplications:
      'If life-threatening polymorphic VT/VF or cardiac arrest complicates refractory vasospastic angina despite maximal CCB + nitrate therapy, evaluate for ICD implantation alongside maximal vasodilator therapy.',
    examinationPearl:
      'Vasospastic (Prinzmetal) Angina Essentials (2024 ESC CCS): #1 Risk Factor = SMOKING! First-Line Rx = Smoking Cessation + Calcium-Channel Blockers (Class I) + Long-Acting Nitrates (Class IIa)! STRICTLY AVOID: Non-selective Beta-blockers (Propranolol), Triptans (Sumatriptan), Cocaine, High-Dose Aspirin!',
    commonExaminationTrap:
      'Prescribing a non-selective beta-blocker (or stenting the spastic segment) in Prinzmetal vasospastic angina.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'eapci-2020-inoca-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0606',
    batchId: 'phase-7a-batch-13',
    title: 'Ranolazine mechanism (late INa inhibition), QT prolongation effect, and haemodynamic neutrality in chronic angina',
    category: 'Chronic coronary syndromes',
    subcategory: 'Add-on antianginal therapy in bradycardic/hypotensive patients',
    learningObjective: 'Select ranolazine (or trimetazidine) for persistent angina in patients limited by bradycardia and hypotension, recognizing ranolazine’s mechanism (late inward sodium current INa inhibition reducing intracellular Ca²⁺ overload), modest QTc prolongation (avoid with strong CYP3A4 inhibitors/QT-prolonging drugs), and mild HbA1c-lowering bonus.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '71-year-old man with persistent CCS class II angina, resting HR 52 bpm, and BP 102/62 mmHg.',
    medicalHistory: 'Multivessel diffuse small-vessel CAD unsuitable for further PCI; taking bisoprolol 5 mg and ramipril 5 mg; normal QTc (410 ms), normal renal/hepatic function, type 2 diabetes.',
    clinicalExamination: 'BP 102/62 mmHg, HR 52 bpm regular, clear lungs.',
    clinicalVignette:
      'A 71-year-old man with diffuse small-vessel CAD unsuitable for further revascularisation continues to have exertional angina (CCS class II) while taking bisoprolol 5 mg and ramipril 5 mg. His resting BP is 102/62 mmHg, resting sinus HR is 52 bpm, and baseline QTc is 410 ms. Adding amlodipine or long-acting nitrates previously caused symptomatic orthostatic hypotension, and increasing bisoprolol causes symptomatic bradycardia. Which antianginal agent improves angina without lowering heart rate or blood pressure, and what is its cellular mechanism?',
    investigations: [
      { label: 'Haemodynamics & ECG', value: 'BP 102/62 mmHg, HR 52 bpm (bradycardic + low-normal BP), QTc 410 ms', abnormal: true },
    ],
    options: [
      'Ranolazine (375–750 mg twice daily), which selectively inhibits the pathological late inward sodium current (late INa) in ischaemic myocytes—reducing intracellular calcium overload and diastolic wall tension—with ZERO clinically meaningful reduction in heart rate or blood pressure (while monitoring QTc and avoiding strong CYP3A4 inhibitors)',
      'Ivabradine 7.5 mg twice daily to lower his heart rate from 52 to 38 bpm',
      'Diltiazem 360 mg daily added to bisoprolol',
      'Isosorbide mononitrate 120 mg daily plus sublingual nifedipine',
      'Digoxin 250 µg daily to augment myocardial oxygen consumption',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In patients with persistent angina who are ALREADY bradycardic (HR 52 bpm) and hypotensive/low-normal BP (102/62 mmHg), hemodynamic-lowering drugs (up-titrating beta-blockers, ivabradine [requires HR ≥70 bpm!], diltiazem/verapamil [severe AV block/bradycardia with BB!], or nitrates/DHP-CCBs [hypotension]) are poorly tolerated or unsafe. RANOLAZINE (Class IIa in 2024 ESC CCS & 2023 AHA/ACC CCD) is uniquely HAEMODYNAMICALLY NEUTRAL (no drop in HR or BP!): it inhibits the pathological ischaemic late sodium current (late INa), preventing Na⁺/Ca²⁺-exchanger-mediated intracellular Ca²⁺ overload, improving diastolic relaxation and subendocardial microvascular perfusion (plus modestly lowering HbA1c by ~0.5%!). Monitor QTc (mild IKr inhibition) and avoid strong CYP3A4 inhibitors (ketoconazole, clarithromycin) or severe hepatic/renal failure (eGFR <30).',
    incorrectOptionExplanations: {
      '1': 'Ivabradine is ONLY indicated when resting sinus HR ≥70 bpm; giving it at HR 52 bpm causes severe symptomatic bradycardia.',
      '2': 'Combining non-dihydropyridine CCB (diltiazem/verapamil) with a beta-blocker at HR 52 bpm risks complete heart block and severe hypotension.',
      '3': 'High-dose nitrates and nifedipine worsen his symptomatic hypotension (BP 102/62 mmHg).',
      '4': 'Digoxin increases myocardial oxygen demand and is NOT an antianginal agent.',
    },
    pathophysiology:
      'Myocardial ischaemia activates persistent late inward Na⁺ channels (late INa), driving reverse-mode Na⁺/Ca²⁺ exchange, cytosolic Ca²⁺ overload, impaired diastolic relaxation, and extravascular compression of subendocardial capillaries; ranolazine selectively blocks late INa.',
    clinicalReasoning:
      'Persistent angina + HR 52 bpm (cannot use BB/ivabradine/diltiazem) + BP 102/62 mmHg (cannot use nitrates/DHP-CCB) + normal QTc (410 ms) -> Ranolazine (haemodynamically neutral late INa blocker, 2024 ESC CCS Class IIa; trimetazidine is also haemodynamically neutral)!',
    clinicalManagementImplications:
      'Check baseline ECG QTc and concomitant CYP3A4 inhibitors (avoid combining with simvastatin >20 mg or strong CYP3A4 inhibitors); trimetazidine (metabolic shift from fatty acid to glucose oxidation; avoid in Parkinsonism) is another haemodynamically neutral option.',
    examinationPearl:
      'Antianginal Tailoring ("Diamond Approach" — 2024 ESC CCS): Low BP + Low HR -> Ranolazine (inhibits late INa, mild ↑QTc, bonus ↓HbA1c!) or Trimetazidine (avoid in Parkinsonism)! High HR (≥70, sinus) + Low BP -> Ivabradine! NEVER combine Diltiazem/Verapamil + Beta-blocker in bradycardia!',
    commonExaminationTrap:
      'Adding ivabradine when resting HR is 52 bpm or combining diltiazem with bisoprolol in a bradycardic patient.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0607',
    batchId: 'phase-7a-batch-13',
    title: 'Perioperative beta-blocker and statin management before non-cardiac surgery (2022 ESC / 2024 AHA-ACC)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Preoperative cardiovascular risk management before non-cardiac surgery',
    learningObjective: 'Apply 2022 ESC and 2024 AHA/ACC Perioperative guidelines: CONTINUE chronic beta-blockers and statins perioperatively (Class I), NEVER initiate high-dose beta-blockers on the day of surgery (POISE trial increased stroke and mortality — Class III), and avoid routine preoperative prophylactic coronary revascularisation in stable CAD (CARP trial).',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '68-year-old man with hypertension and diabetes (beta-blocker-naive) scheduled for elective hemicolectomy tomorrow morning.',
    medicalHistory: 'No angina, good functional capacity (>4 METs — climbs two flights of stairs effortlessly), taking atorvastatin 40 mg, metformin, and amlodipine; NOT on a beta-blocker.',
    clinicalExamination: 'BP 132/78 mmHg, HR 72 bpm, normal resting 12-lead ECG.',
    clinicalVignette:
      'A 68-year-old beta-blocker-naive man with hypertension, diabetes, and good functional capacity (climbs two flights of stairs effortlessly, >4 METs) is scheduled for elective laparoscopic hemicolectomy tomorrow morning. He currently takes atorvastatin 40 mg and amlodipine 5 mg daily. Based on the POISE trial and the 2022 ESC / 2024 AHA/ACC Perioperative Cardiovascular Management guidelines, which perioperative medication decision is CORRECT?',
    investigations: [
      { label: 'Preoperative Assessment', value: 'Good functional capacity (>4 METs), beta-blocker-naive, normal ECG, elective intermediate-risk surgery tomorrow', abnormal: false },
    ],
    options: [
      'Initiate high-dose metoprolol succinate 100 mg tonight and 100 mg on the morning of surgery to prevent perioperative MI',
      'Stop his chronic atorvastatin 48 hours before surgery to prevent postoperative rhabdomyolysis',
      'Cancel surgery and perform prophylactic coronary angiography and stenting before hemicolectomy',
      'Administer oral clonidine 0.2 mg preoperatively because POISE-2 proved clonidine lowers perioperative mortality',
      'CONTINUE his chronic atorvastatin perioperatively (Class I) and DO NOT initiate a new beta-blocker on the day of/evening before surgery (Class III, Level A — POISE proved acute high-dose perioperative beta-blocker initiation increases stroke, hypotension, bradycardia, and all-cause mortality despite lowering non-fatal MI)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Landmark perioperative trials shaped three Class I / Class III rules shared by the 2022 ESC and 2024 AHA/ACC Perioperative Guidelines: (1) CONTINUE chronic beta-blockers and chronic statins perioperatively (Class I — abrupt withdrawal triggers rebound tachycardia/plaque destabilization!); (2) NEVER start a new beta-blocker on the day of surgery or without ≥1–2 weeks of careful HR/BP titration (Class III, Level A — POISE trial showed acute perioperative metoprolol lowered non-fatal MI at the cost of SIGNIFICANTLY HIGHER STROKE [HR 2.17] and ALL-CAUSE MORTALITY [HR 1.33] due to hypotension/bradycardia!); (3) Routine prophylactic coronary revascularisation in stable CAD before non-cardiac surgery does NOT improve survival (CARP trial -> Class III); and (4) Routine clonidine (POISE-2) caused hypotension and non-fatal cardiac arrest (Class III)!',
    incorrectOptionExplanations: {
      '0': 'Acute initiation of high-dose beta-blocker immediately before surgery is strictly Class III (POISE increased stroke and all-cause mortality).',
      '1': 'Chronic statins MUST be continued perioperatively (Class I); withdrawing statins increases perioperative MI and mortality.',
      '2': 'Routine preoperative angiography/PCI in an asymptomatic patient with >4 METs functional capacity is Class III (CARP trial).',
      '3': 'POISE-2 proved perioperative clonidine did NOT prevent MI/death and significantly increased severe hypotension and non-fatal cardiac arrest (Class III).',
    },
    pathophysiology:
      'Un-titrated acute perioperative beta-blockade compounds anaesthetic vasodilation and surgical blood loss, blunting compensatory tachycardia and driving watershed cerebral hypoperfusion (ischaemic stroke) and mortality.',
    clinicalReasoning:
      'Beta-blocker-naive patient + surgery tomorrow + >4 METs + on chronic atorvastatin -> CONTINUE atorvastatin (Class I) + DO NOT start acute beta-blocker on day of surgery (POISE -> Class III)!',
    clinicalManagementImplications:
      'Note that SGLT2 inhibitors should generally be held 3–4 days before major surgery (to prevent euglycaemic diabetic ketoacidosis), whereas chronic beta-blockers and statins are continued uninterrupted.',
    examinationPearl:
      'Perioperative Cardiology "Class I vs Class III" Quartet (2022 ESC / 2024 AHA-ACC): CONTINUE chronic Beta-blockers & Statins = Class I! START Beta-blocker on day of surgery (POISE) = CLASS III (↑Stroke & Death)! Preop Clonidine (POISE-2) = CLASS III! Routine Prophylactic PCI in stable CAD (CARP) = CLASS III! Hold SGLT2i 3–4 days pre-op (euglycaemic DKA)!',
    commonExaminationTrap:
      'Starting metoprolol on the morning of surgery for "cardioprotection" or stopping chronic statin therapy before surgery.',
    guidelineIds: [
      { id: 'esc-2022-noncardiac-surgery', recommendationClass: 'Class III', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2024-perioperative', recommendationClass: 'Class III', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0608',
    batchId: 'phase-7a-batch-13',
    title: 'Acetazolamide and thiazide sequential nephron blockade in diuretic-resistant acute decompensated HF (ADVOR / CLOROTIC)',
    category: 'Heart failure',
    subcategory: 'Diuretic resistance and decongestion in acute heart failure',
    learningObjective: 'Recognize loop-diuretic resistance in acute decompensated HF (inadequate spot urine sodium <50–70 mEq/L at 2 hours or urine output <100–150 mL/h) and apply sequential nephron blockade (IV acetazolamide per ADVOR or thiazide/metolazone per CLOROTIC) while avoiding routine ultrafiltration/dopamine.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '75-year-old man admitted with severe acute decompensated heart failure and massive fluid overload.',
    medicalHistory: 'Chronic HFrEF taking oral furosemide 120 mg daily at home; eGFR 44 mL/min/1.73 m², serum bicarbonate 28 mmol/L, K+ 4.0 mmol/L.',
    clinicalExamination: 'BP 118/72 mmHg, HR 82 bpm, JVP to the earlobe, ascites, severe bilateral pitting oedema to the thighs.',
    clinicalVignette:
      'A 75-year-old man with chronic HFrEF (home oral furosemide 120 mg/day) is admitted with severe volume overload. Two hours after receiving intravenous furosemide 120 mg bolus, his spot urinary sodium concentration is only 32 mmol/L (<50–70 mmol/L) and hourly urine output is 60 mL/h (<100 mL/h), confirming loop diuretic resistance. His serum bicarbonate is 28 mmol/L, serum potassium is 4.0 mmol/L, and eGFR is 44 mL/min/1.73 m². Under the 2021/2023 ESC Heart Failure guidance (informed by ADVOR and CLOROTIC), what is the most evidence-based strategy to overcome diuretic resistance and accelerate decongestion?',
    investigations: [
      { label: 'Diuretic Response (2 h post-IV Furosemide)', value: 'Spot urine Na+ 32 mmol/L (<50–70), urine output 60 mL/h (<100), HCO3- 28 mmol/L, eGFR 44', abnormal: true },
    ],
    options: [
      'Double the intravenous loop diuretic dose (if not already at ceiling) AND add sequential nephron blockade—such as intravenous acetazolamide 500 mg once daily (proximal tubule carbonic anhydrase inhibitor; ADVOR trial increased complete 3-day decongestion by 46% with particular efficacy when HCO3- ≥27 mmol/L) or a thiazide/thiazide-like diuretic (hydrochlorothiazide/metolazone; CLOROTIC) with close potassium/renal monitoring',
      'Start low-dose "renal-dose" dopamine 2 µg/kg/min infusion (ROSE-AHF proved major decongestion benefit)',
      'Switch immediately to oral furosemide 20 mg daily because intravenous loop diuretics worsen kidney function',
      'Proceed immediately to routine upfront continuous venovenous ultrafiltration (CARRESS-HF proved ultrafiltration beats stepped pharmacologic diuresis)',
      'Restrict sodium intake while stopping all diuretics because creatinine may rise transiently during decongestion',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Under ESC Heart Failure decongestion protocols, early assessment of diuretic response at 2 hours (spot urine Na+ <50–70 mEq/L) or 6 hours (urine output <100–150 mL/h) rapidly identifies loop-diuretic resistance! Management steps: (1) Double IV loop diuretic bolus up to ceiling dose (start at 1–2× home daily oral dose in IV form), and (2) Add SEQUENTIAL NEPHRON BLOCKADE: IV acetazolamide 500 mg OD × 3 days (ADVOR trial: 42.2% vs 30.5% complete decongestion at 72 h, RR 1.46, especially potent with elevated serum bicarbonate ≥27 mmol/L and minimal hypokalaemia!) OR a thiazide/thiazide-like diuretic (hydrochlorothiazide in CLOROTIC / metolazone, watching closely for severe hypokalaemia/hyponatraemia!). Note: low-dose dopamine failed in ROSE-AHF, and routine upfront ultrafiltration caused MORE worsening renal function and adverse events than stepped pharmacologic therapy in CARRESS-HF!',
    incorrectOptionExplanations: {
      '1': 'ROSE-AHF proved low-dose dopamine (and nesiritide) failed to improve urine output, decongestion, or renal function while causing tachycardia/arrhythmias.',
      '2': 'Gut wall oedema impairs oral furosemide bioavailability in ADHF; IV loop diuretic escalation plus sequential nephron blockade is required.',
      '3': 'CARRESS-HF showed upfront ultrafiltration was INFERIOR to stepped pharmacologic diuretic therapy (higher creatinine rise and serious adverse events); ultrafiltration is a last-resort bailout for refractory oliguric congestion.',
      '4': 'Residual congestion at discharge is one of the strongest predictors of HF readmission/mortality; mild transient creatinine rise during effective decongestion ("pseudo-worsening renal function") does NOT warrant stopping diuretics!',
    },
    pathophysiology:
      'Chronic loop diuretic exposure induces compensatory proximal-tubule and distal-convoluted-tubule hypertrophy/avid Na+ reabsorption; blocking the proximal tubule (acetazolamide) or distal convoluted tubule (thiazide/metolazone) restores massive natriuresis.',
    clinicalReasoning:
      'ADHF + spot urine Na+ 32 (<50–70) + UO 60 mL/h (<100) + HCO3- 28 -> Loop diuretic resistance -> Double IV loop diuretic + Sequential Nephron Blockade (IV Acetazolamide [ADVOR] or Thiazide/Metolazone [CLOROTIC]); avoid routine dopamine (ROSE-AHF) & upfront UF (CARRESS-HF)!',
    clinicalManagementImplications:
      'Also remember that early in-hospital initiation of an SGLT2 inhibitor (EMPULSE trial) further augments natriuresis/decongestion and lowers 90-day clinical events safely!',
    examinationPearl:
      'ADHF Diuretic Resistance Protocol (ESC): Check 2-hour spot Urine Na+ (<50–70 = poor response) & Urine Output (<100–150 mL/h)! Fix = Double IV Loop + Sequential Nephron Blockade: IV Acetazolamide 500 mg OD (ADVOR — great when HCO3- ≥27!) OR Thiazide/Metolazone (CLOROTIC — watch K+!) + early SGLT2i (EMPULSE)! Renal-dose Dopamine (ROSE-AHF) & Upfront Ultrafiltration (CARRESS-HF) FAILED!',
    commonExaminationTrap:
      'Ordering low-dose dopamine or stopping diuretics prematurely because serum creatinine rose slightly from 1.4 to 1.6 mg/dL during active decongestion.',
    guidelineIds: [
      { id: 'esc-2021-hf', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0609',
    batchId: 'phase-7a-batch-13',
    title: 'Sacubitril/valsartan (ARNI) 36-hour ACE inhibitor washout rule and neprilysin BNP vs NT-proBNP assay effect',
    category: 'Heart failure',
    subcategory: 'ARNI pharmacology, angioedema prevention, and natriuretic peptide monitoring',
    learningObjective: 'Enforce the mandatory 36-hour washout when transitioning from an ACE inhibitor (not an ARB) to sacubitril/valsartan to prevent fatal bradykinin angioedema, and monitor NT-proBNP (NOT BNP) on ARNI because neprilysin inhibition directly elevates BNP.',
    difficulty: 'Foundation',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 70,
    patientDemographics: '64-year-old man with HFrEF (LVEF 31%) transitioning from ramipril 10 mg daily to sacubitril/valsartan.',
    medicalHistory: 'No prior history of angioedema; stable on ramipril, carvedilol, spironolactone, and dapagliflozin.',
    clinicalExamination: 'BP 122/74 mmHg, HR 64 bpm, euvolaemic.',
    clinicalVignette:
      'A 64-year-old man with HFrEF (LVEF 31%) currently taking ramipril 10 mg daily is being switched to sacubitril/valsartan (ARNI) to reduce cardiovascular death and HF hospitalization (PARADIGM-HF). Which two critical pharmacological rules MUST be followed during this transition and subsequent biomarker follow-up?',
    investigations: [
      { label: 'Medication Transition', value: 'Switching ACE inhibitor (ramipril 10 mg) -> Sacubitril/Valsartan (ARNI); LVEF 31%', abnormal: false },
    ],
    options: [
      'Overlap ramipril and sacubitril/valsartan for 48 hours to avoid rebound hypertension, and monitor serial BNP rather than NT-proBNP',
      'Enforce a STRICT ≥36-hour washout period after the last dose of ramipril (ACE inhibitor) BEFORE the first dose of sacubitril/valsartan to prevent life-threatening bradykinin-mediated angioedema (no washout is needed when switching from an ARB!), AND use NT-proBNP (NOT BNP) to track heart failure severity because neprilysin degrades active BNP (so ARNI pharmacologically raises BNP even as heart failure improves) while NT-proBNP is NOT a neprilysin substrate',
      'Enforce a 36-hour washout ONLY when switching from an ARB (valsartan/losartan), never from an ACE inhibitor',
      'Stop beta-blocker and SGLT2 inhibitor permanently when starting sacubitril/valsartan',
      'Expect NT-proBNP to double artificially on sacubitril/valsartan because neprilysin degrades NT-proBNP',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Two classic high-yield ARNI (sacubitril/valsartan) board rules: (1) BOTH ACE and neprilysin degrade bradykinin! Co-administering an ACE inhibitor with sacubitril (neprilysin inhibitor) causes massive bradykinin accumulation and life-threatening airway angioedema—so a STRICT ≥36-HOUR WASHOUT after the last ACE inhibitor dose is MANDATORY (whereas switching from an ARB requires ZERO washout, because ARBs do not inhibit bradykinin breakdown; and ANY prior history of angioedema is an absolute contraindication to ARNI!). (2) Neprilysin enzymatically clears active BNP (so BNP levels RISE pharmacologically on ARNI), whereas inert NT-proBNP is NOT cleaved by neprilysin and faithfully falls as LV wall stress improves—therefore ALWAYS monitor NT-proBNP (not BNP) on ARNI!',
    incorrectOptionExplanations: {
      '0': 'Overlapping ACEi and ARNI causes severe/fatal angioedema, and BNP rises artificially due to neprilysin inhibition.',
      '2': 'Exact opposite: washout (≥36 h) is mandatory for ACE INHIBITORS (bradykinin overlap), NOT for ARBs!',
      '3': 'All four HFrEF pillars (ARNI + BB + MRA + SGLT2i) act synergistically and are continued together.',
      '4': 'NT-proBNP is NOT degraded by neprilysin; NT-proBNP falls cleanly with ARNI response, whereas BNP rises.',
    },
    pathophysiology:
      'Dual inhibition of ACE and neprilysin abolishes both primary bradykinin degradation pathways (triggering angioedema); neprilysin cleaves biologically active BNP (1–32) but spares N-terminal proBNP.',
    clinicalReasoning:
      'Ramipril (ACEi) -> Sacubitril/Valsartan: Mandatory ≥36-hour washout (prevents bradykinin angioedema; zero washout for ARB!) + monitor NT-proBNP (NOT BNP, which rises on neprilysin inhibition)!',
    clinicalManagementImplications:
      'Always ask specifically about any prior ACE-inhibitor-related or hereditary angioedema before prescribing sacubitril/valsartan (absolute contraindication).',
    examinationPearl:
      'Sacubitril/Valsartan (ARNI) Twin Board Rules: (1) ACEi -> ARNI = MANDATORY ≥36-Hour Washout (ARB -> ARNI = NO washout; Prior angioedema = CONTRAINDICATED)! (2) Biomarker on ARNI = Measure NT-proBNP (falls accurately), NOT BNP (rises pharmacologically because neprilysin degrades BNP)!',
    commonExaminationTrap:
      'Thinking ARBs need a 36-hour washout or confusing which natriuretic peptide (BNP vs NT-proBNP) is artificially elevated by sacubitril.',
    guidelineIds: [
      { id: 'esc-2021-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0610',
    batchId: 'phase-7a-batch-13',
    title: 'Cardiac iron overload (haemochromatosis / thalassaemia): CMR T2* <20 ms and <10 ms chelation thresholds',
    category: 'Cardiomyopathies',
    subcategory: 'Iron overload cardiomyopathy and CMR T2* quantification',
    learningObjective: 'Interpret cardiac MRI T2* relaxation time thresholds for myocardial iron overload (normal >20 ms; myocardial iron deposition <20 ms; severe iron overload with high imminent heart failure risk <10 ms) to trigger intensive iron chelation before irreversible LV dysfunction occurs.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Cardiac MRI interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '26-year-old man with transfusion-dependent beta-thalassaemia major undergoing routine cardiac MRI surveillance.',
    medicalHistory: 'Monthly red cell transfusions; inconsistent adherence to oral deferasirox; asymptomatic (NYHA I) with preserved LVEF 58%.',
    clinicalExamination: 'BP 112/68 mmHg, HR 74 bpm, bronze skin pigmentation, no clinical heart failure signs.',
    clinicalVignette:
      'An asymptomatic 26-year-old man with transfusion-dependent beta-thalassaemia major and suboptimal chelation adherence undergoes routine 1.5 T cardiac MRI. His LVEF is still preserved at 58%, but mid-septal myocardial T2* relaxation time measures 7.8 ms (normal >20 ms). What does a cardiac T2* of 7.8 ms signify and what urgent management change is required?',
    investigations: [
      { label: 'Cardiac MRI (1.5 T)', value: 'Preserved LVEF 58%, mid-septal myocardial T2* = 7.8 ms (severely reduced <10 ms)', abnormal: true },
    ],
    options: [
      'Normal myocardial iron content because LVEF is preserved at 58%; continue current regimen with 3-year follow-up',
      'Mild hepatic-only iron deposition without cardiac risk',
      'Pathognomonic for cardiac amyloidosis requiring immediate tafamidis',
      'Severe myocardial iron overload (T2* <10 ms, conferring a ~40–50% 1-year risk of acute decompensated heart failure and arrhythmias even while resting LVEF still appears normal at 58%); immediately escalate to intensive combined iron chelation therapy (e.g., parenteral deferoxamine + oral deferiprone) with close serial CMR T2* monitoring',
      'Artefact because iron overload increases T2* above 40 ms',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Cardiac MRI T2* (1.5 T mid-ventricular septal measurement) is the non-invasive gold standard for quantifying myocardial iron deposition, because ferritin and liver iron correlate poorly with cardiac iron AND LVEF remains deceptively normal until catastrophic late heart failure! Paramagnetic haemosiderin/ferritin shortens T2* relaxation time: >20 ms = normal (no significant cardiac iron); 10–20 ms = mild-to-moderate cardiac iron overload; <10 ms = SEVERE myocardial iron overload carrying a ~47% risk of developing overt heart failure within 12 months! Immediate intensive combination iron chelation (e.g., continuous/parenteral deferoxamine PLUS oral deferiprone, which penetrates cardiomyocytes rapidly) dramatically reverses cardiac iron and saves lives!',
    incorrectOptionExplanations: {
      '0': 'Preserved LVEF 58% gives false reassurance—T2* <10 ms predicts imminent heart failure within 1 year if chelation is not urgently intensified.',
      '1': 'Mid-septal T2* directly measures MYOCARDIAL (not hepatic) iron deposition.',
      '2': 'Cardiac amyloidosis increases native T1 and ECV without lowering T2* below 10 ms.',
      '4': 'Paramagnetic iron creates local magnetic field inhomogeneity that SHORTENS T2* (<20 ms abnormal, <10 ms severe), NOT prolongs it.',
    },
    pathophysiology:
      'Labile non-transferrin-bound iron enters cardiomyocytes via L-type calcium channels, generating Fenton-reaction free radicals that cause mitochondrial dysfunction, dilated/restrictive cardiomyopathy, and malignant arrhythmias while creating strong magnetic susceptibility dephasing (short T2*).',
    clinicalReasoning:
      'Thalassaemia major + preserved LVEF 58% + CMR T2* 7.8 ms (<10 ms) -> SEVERE cardiac iron overload (high 1-yr HF risk!) -> Immediate intensive combination chelation (deferoxamine + deferiprone)!',
    clinicalManagementImplications:
      'Remember that iron overload lowers BOTH T2* (<20 ms) AND native T1, whereas Anderson–Fabry lowers native T1 with NORMAL T2* (>20 ms)!',
    examinationPearl:
      'Cardiac MRI T2* Iron Overload Cut-offs (1.5 T): >20 ms = Normal; 10–20 ms = Mild–Moderate Cardiac Iron; <10 ms = SEVERE Cardiac Iron (~47% 1-year HF risk even if LVEF is still normal!) -> Urgent Intensive Combination Chelation (Deferoxamine + Deferiprone)!',
    commonExaminationTrap:
      'Being falsely reassured by preserved LVEF (58%) or serum ferritin when myocardial T2* is <10 ms.',
    guidelineIds: [
      { id: 'scmr-eacvi-2017-mapping-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0611',
    batchId: 'phase-7a-batch-13',
    title: 'AL (light-chain) cardiac amyloidosis urgency: rapid haematologic daratumumab–CyBorD therapy and beta-blocker/digoxin caution',
    category: 'Cardiomyopathies',
    subcategory: 'Immunoglobulin light-chain (AL) cardiac amyloidosis',
    learningObjective: 'Recognize AL cardiac amyloidosis as a haematologic-cardiology emergency requiring immediate clone-directed chemotherapy (daratumumab + CyBorD — ANDROMEDA trial) and avoid standard HFrEF neurohormonal vasodilators/digoxin/non-DHP CCBs that cause severe hypotension and toxicity.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '62-year-old woman with rapidly progressive biventricular heart failure, periorbital purpura ("raccoon eyes"), macroglossia, and nephrotic-range proteinuria.',
    medicalHistory: 'Markedly elevated lambda serum free light chains (dFLC 480 mg/L), NT-proBNP 9,400 pg/mL, hs-cTnT 94 ng/L; fat-pad biopsy shows apple-green birefringence on Congo red staining typed as AL-lambda.',
    clinicalExamination: 'BP 94/60 mmHg (drops to 74/48 standing), HR 98 bpm, macroglossia, periorbital ecchymoses, elevated JVP, peripheral oedema.',
    clinicalVignette:
      'A 62-year-old woman with macroglossia, periorbital purpura, and nephrotic proteinuria is diagnosed with Mayo Stage IIIb AL-lambda cardiac amyloidosis (dFLC 480 mg/L, NT-proBNP 9,400 pg/mL, LVEF 50%, concentric 15 mm LV walls, severe restrictive filling). Standing BP is 74/48 mmHg with HR 98 bpm. What is the most urgent life-saving definitive treatment, and which cardiac medications should be avoided or used with extreme caution?',
    investigations: [
      { label: 'AL Amyloidosis Profile', value: 'AL-lambda biopsy-confirmed, dFLC 480 mg/L, NT-proBNP 9,400 pg/mL, hs-cTnT 94 ng/L, orthostatic BP 74/48', abnormal: true },
    ],
    options: [
      'Initiate tafamidis 61 mg daily as definitive therapy for AL cardiac amyloidosis',
      'Start high-dose carvedilol, sacubitril/valsartan, verapamil, and digoxin to aggressively treat restrictive heart failure',
      'Immediate haematology initiation of clone-directed plasma cell therapy—specifically daratumumab plus CyBorD (cyclophosphamide, bortezomib, dexamethasone; ANDROMEDA trial) to halt toxic circulating free light-chain production urgently—paired with cautious loop diuretic/MRA decongestion (and midodrine for orthostasis) while generally AVOIDING non-dihydropyridine CCBs (bind amyloid fibrils -> profound block/hypotension), high-dose ACEi/ARNI/beta-blockers (blunt fixed-stroke-volume compensatory tachycardia/worsen orthostasis), and routine digoxin (binds amyloid fibrils -> toxicity)',
      'Defer chemotherapy for 6 months while attempting high-dose colchicine and ibuprofen',
      'Implant a dual-chamber pacemaker to lower heart rate from 98 to 50 bpm',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'AL cardiac amyloidosis is a TRUE MEDICAL EMERGENCY: circulating toxic immunoglobulin free light chains directly poison cardiomyocytes (explaining the sky-high NT-proBNP and troponin!), and untreated Mayo Stage IIIb AL amyloidosis has a median survival of only 3–6 months! Immediate haematology initiation of clone-directed anti-plasma-cell therapy—Daratumumab + CyBorD (ANDROMEDA trial: vastly superior deep haematologic and cardiac organ responses)—is the single most critical intervention (tafamidis ONLY stabilizes transthyretin in ATTR, NEVER AL!). Cardiac supportive care relies on cautious loop diuretics (torasemide/bumetanide/furosemide) + MRA +/- SGLT2i and midodrine for autonomic orthostasis, while AVOIDING: (1) Non-DHP CCBs (verapamil/diltiazem bind amyloid fibrils -> severe heart block/shock), (2) Digoxin (binds amyloid fibrils -> toxicity at normal serum levels), and (3) Aggressive vasodilators/beta-blockers (fixed small restrictive LV stroke volume depends on heart rate to maintain cardiac output; lowering HR or BP precipitates shock)!',
    incorrectOptionExplanations: {
      '0': 'Tafamidis is a transthyretin tetramer stabilizer exclusively for ATTR amyloidosis and has ZERO efficacy in AL (light-chain) amyloidosis!',
      '1': 'Verapamil, digoxin, aggressive beta-blockers, and ARNI/ACEi are poorly tolerated or dangerous in hypotensive restrictive AL cardiac amyloidosis.',
      '3': 'Delaying plasma-cell-directed chemotherapy for 6 months in Mayo Stage IIIb AL amyloidosis is almost uniformly fatal.',
      '4': 'Restrictive hearts with fixed tiny stroke volumes rely on mild tachycardia (~90–100 bpm) to maintain cardiac output; slowing HR to 50 bpm worsens low-output shock.',
    },
    pathophysiology:
      'Clonal bone marrow plasma cells secrete misfolded immunoglobulin light chains that exert direct proteotoxic oxidative stress on cardiomyocytes and infiltrate myocardial/autonomic nerves, causing fixed low stroke volume and autonomic orthostasis.',
    clinicalReasoning:
      'Macroglossia + periorbital purpura + nephrotic syndrome + biopsy-proven AL-lambda + Mayo IIIb -> Haematologic emergency -> Immediate Daratumumab + CyBorD (ANDROMEDA) + cautious diuretics/midodrine; NEVER tafamidis, NEVER verapamil/diltiazem, avoid digoxin & aggressive vasodilators/BB!',
    clinicalManagementImplications:
      'Remember that AL amyloidosis patients with atrial fibrillation carry an EXTREME cardioembolic stroke risk regardless of CHA2DS2-VA score (even in sinus rhythm with atrial mechanical standstill!) and warrant anticoagulation if bleeding risk permits.',
    examinationPearl:
      'AL vs ATTR Cardiac Amyloidosis Board Clues: Macroglossia + Periorbital Purpura + Nephrotic Proteinuria = AL (EMERGENCY -> Daratumumab + CyBorD [ANDROMEDA], NOT Tafamidis!)! Drugs to AVOID in Cardiac Amyloidosis: Verapamil/Diltiazem (bind fibrils!), Digoxin (toxicity!), Aggressive ACEi/ARNI/Beta-blockers (fixed stroke volume + orthostasis)!',
    commonExaminationTrap:
      'Prescribing tafamidis for AL amyloidosis or giving verapamil/carvedilol to a hypotensive restrictive amyloidosis patient.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0612',
    batchId: 'phase-7a-batch-13',
    title: 'Differentiating physiological athlete’s heart from hypertrophic cardiomyopathy ("grey zone" 13–15 mm LVH)',
    category: 'Cardiomyopathies',
    subcategory: 'Athlete’s heart versus hypertrophic cardiomyopathy grey zone',
    learningObjective: 'Distinguish physiological athletic LV hypertrophy (symmetrical wall thickness ≤15 mm, enlarged LV cavity >54–55 mm, supernormal diastolic e\' >10–12 cm/s, normal GLS, NO LGE on CMR, regression on detraining) from pathological HCM (asymmetric LVH, small cavity <45 mm, abnormal diastolic e\' <9 cm/s, deep inferolateral TWI, LGE on CMR).',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '23-year-old elite male Olympic rower presenting for pre-participation cardiac screening.',
    medicalHistory: 'Trains 25 hours/week; asymptomatic, no family history of SCD or cardiomyopathy; maximal septal wall thickness 14 mm ("grey zone" 13–15 mm).',
    clinicalExamination: 'BP 114/64 mmHg, HR 44 bpm, athletic build, soft physiological flow murmur.',
    clinicalVignette:
      'An asymptomatic 23-year-old elite male Olympic rower undergoes pre-participation screening echocardiography demonstrating concentric symmetrical LV wall thickness of 14 mm ("grey zone" 13–15 mm). Which cluster of multimodal findings MOST STRONGLY confirms benign physiological athlete’s heart rather than hypertrophic cardiomyopathy?',
    investigations: [
      { label: 'Screening Echo', value: 'Symmetrical LV wall thickness 14 mm ("grey zone" 13–15 mm) in a 23-year-old elite rower', abnormal: false },
    ],
    options: [
      'Small non-dilated LV cavity (LVEDD 42 mm), lateral e\' 6 cm/s, biatrial enlargement, and patchy septal LGE on CMR',
      'Deep symmetrical T-wave inversions in leads I, aVL, and V4–V6 with asymmetric 18 mm apical hypertrophy',
      'Dilated LV cavity (LVEDD 59 mm), supernormal diastolic relaxation (lateral e\' 16 cm/s, E/e\' 5), normal global longitudinal strain (-21%), high peak VO2 (>120% predicted) on CPET, absence of LGE on cardiac MRI, and wall thickness regression following a 3-month detraining period',
      'Dynamic resting LVOT gradient of 42 mmHg with systolic anterior motion of the mitral valve',
      'Pathogenic MYH7 sarcomeric variant with non-sustained VT on 48-hour Holter',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In elite endurance/combined athletes (especially rowers, cyclists, and Black male athletes), physiological LV hypertrophy can enter the "grey zone" (13–15 mm, rarely up to 16 mm). Features decisively favouring PHYSIOLOGICAL ATHLETE’S HEART over HCM (2020 ESC Sports Cardiology Guidelines) are: (1) ENLARGED LV cavity (LVEDD >54–55 mm — HCM classically has a small/normal cavity <45–50 mm!), (2) Symmetrical homogeneous hypertrophy, (3) NORMAL/SUPERNORMAL diastolic function (tissue Doppler e\' >10–12 cm/s, normal E/A & E/e\' — HCM almost always impairs early diastolic relaxation e\'!), (4) Normal GLS and normal/absent CMR LGE (except tiny benign RV insertion-point hinge fibrosis), (5) High peak VO2 (>50 mL/kg/min or >120% predicted), and (6) Wall thickness regression by ≥2 mm after 3 months of detraining!',
    incorrectOptionExplanations: {
      '0': 'Small LV cavity (<45 mm), impaired tissue Doppler e\' (6 cm/s), and mid-wall septal LGE are classic hallmarks of pathological HCM.',
      '1': 'Lateral/inferolateral T-wave inversions (I, aVL, V5–V6) are ALWAYS pathological (never normal athletic ECG variants) and strongly indicate cardiomyopathy.',
      '3': 'SAM and a 42 mmHg resting LVOT gradient confirm obstructive HCM, never physiological athletic remodelling.',
      '4': 'A pathogenic MYH7 sarcomeric mutation and NSVT confirm genetic HCM.',
    },
    pathophysiology:
      'Combined volume and pressure loading in elite rowing induces balanced eccentric–concentric physiological hypertrophy with preserved capillary density, normal extracellular matrix (no fibrosis/LGE), and enhanced diastolic elastic recoil.',
    clinicalReasoning:
      'Elite rower + grey-zone 14 mm symmetrical LVH -> Dilated LV cavity (59 mm) + supernormal e\' (16 cm/s) + normal GLS (-21%) + NO LGE + high VO2 + detraining regression -> Physiological Athlete’s Heart!',
    clinicalManagementImplications:
      'Remember International Athlete ECG Criteria: sinus bradycardia, 1st-degree/Mobitz I AV block, early repolarization, voltage LVH alone, and anterior TWI V1–V4 preceded by convex J-point/ST elevation in Black athletes are normal—whereas LATERAL/INFEROLATERAL TWI (V5–V6, I, aVL), ST depression, pathological Q waves, or LBBB are ALWAYS abnormal and require cardiomyopathy work-up!',
    examinationPearl:
      'Athlete’s Heart vs HCM ("Grey Zone" 13–15 mm): Athlete = Dilated LV cavity (>54 mm) + Supernormal e\' (>11 cm/s) + Normal GLS + NO LGE + Regresses with 3-mo detraining! HCM = Small LV cavity (<45 mm) + Impaired e\' (<9 cm/s) + Asymmetric + LGE present + Lateral TWI (V5–V6, I, aVL)!',
    commonExaminationTrap:
      'Diagnosing HCM in an elite rower solely on 14 mm wall thickness despite a dilated LV cavity (59 mm), supernormal e\' (16 cm/s), and zero LGE.',
    guidelineIds: [
      { id: 'esc-2020-sports-cardiology', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0613',
    batchId: 'phase-7a-batch-13',
    title: 'Catecholaminergic polymorphic ventricular tachycardia (CPVT): bidirectional VT, nadolol + flecainide, and LCSD',
    category: 'Arrhythmias',
    subcategory: 'Inherited channelopathies — CPVT (RYR2 / CASQ2)',
    learningObjective: 'Recognize CPVT (normal resting ECG/QTc, exercise- or emotion-induced bidirectional/polymorphic VT due to RYR2/CASQ2 mutations) and treat first-line with non-selective beta-blocker (nadolol) + flecainide (RYR2 channel blocker) +/- left cardiac sympathetic denervation while understanding why ICD shocks can trigger fatal catecholamine storm.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '16-year-old boy presenting after syncope while sprinting during a school track race.',
    medicalHistory: 'Completely normal resting 12-lead ECG (QTc 405 ms) and normal echocardiogram; genetic testing confirms a pathogenic RYR2 variant.',
    clinicalExamination: 'BP 114/68 mmHg, HR 64 bpm, normal cardiovascular examination.',
    clinicalVignette:
      'A 16-year-old boy collapses while sprinting during a race. Resting 12-lead ECG (QTc 405 ms) and echocardiogram are completely normal. During an exercise stress test, at a sinus heart rate of 135 bpm, isolated PVCs appear, progressing rapidly to couplets and non-sustained BIDIRECTIONAL VENTRICULAR TACHYCARDIA (alternating 180° beat-to-beat QRS axis) that resolves upon stopping exercise. Genetic testing identifies a pathogenic RYR2 variant (CPVT). Despite maximal tolerated nadolol 80 mg daily, follow-up exercise testing still reproduces polymorphic couplets and non-sustained bidirectional VT. Under the 2022 ESC VA/SCD guidelines, what is the preferred Class IIa/I add-on pharmacotherapy BEFORE or alongside considering left cardiac sympathetic denervation?',
    investigations: [
      { label: 'Exercise ECG & Genetics', value: 'Normal resting ECG/QTc 405 ms; exercise-induced bidirectional VT at HR 135 bpm; pathogenic RYR2', abnormal: true },
    ],
    options: [
      'Oral flecainide added on top of non-selective beta-blocker (nadolol) — Class IIa/I recommended in CPVT because flecainide directly inhibits cardiac ryanodine receptor (RyR2)-mediated diastolic sarcoplasmic reticulum calcium leak and dramatically suppresses exercise-induced ventricular arrhythmias (with left cardiac sympathetic denervation [LCSD] if still refractory, and avoiding unnecessary/painful ICD shocks unless aborted arrest or refractory syncope)',
      'Stop nadolol and switch to oral digoxin monotherapy',
      'Start intravenous epinephrine stress infusion to desensitize beta-receptors',
      'Prescribe sotalol monotherapy without beta-blocker or exercise restriction',
      'Perform immediate radiofrequency ablation of the sinus node',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Catecholaminergic Polymorphic Ventricular Tachycardia (CPVT — autosomal dominant RYR2 or recessive CASQ2 mutations) classically presents with a completely NORMAL resting ECG/QTc and exercise/emotion-triggered BIDIRECTIONAL or polymorphic VT in children/young adults! Management staircase under the 2022 ESC VA/SCD Guidelines: (1) Competitive/strenuous exercise restriction + NON-SELECTIVE BETA-BLOCKER (NADOLOL or propranolol — Class I, superior to metoprolol); (2) Add FLECAINIDE (Class IIa) when breakthrough exercise-induced PVCs/VT/syncope persist on beta-blocker — flecainide directly blocks open RyR2 channels and suppresses sarcoplasmic reticulum Ca²⁺ leak/delayed afterdepolarizations!; (3) Left Cardiac Sympathetic Denervation (LCSD — Class IIa) if refractory or beta-blocker intolerant; and (4) ICD ONLY for aborted cardiac arrest or syncope/VT refractory to nadolol + flecainide (because painful ICD shocks unleash massive adrenaline surges that can trigger lethal CPVT electrical storm!).',
    incorrectOptionExplanations: {
      '1': 'Digoxin increases intracellular calcium loading and ALSO causes bidirectional VT—it is harmful in CPVT!',
      '2': 'Epinephrine/catecholamines directly trigger lethal polymorphic VT/VF in CPVT and are strictly avoided.',
      '3': 'Non-selective beta-blockers (nadolol/propranolol) plus flecainide—not sotalol—are the proven therapies in CPVT, and competitive sports must be restricted.',
      '4': 'Sinus node ablation does not prevent adrenergic triggered delayed afterdepolarizations in ventricular myocardium.',
    },
    pathophysiology:
      'Gain-of-function RYR2 mutations cause spontaneous diastolic sarcoplasmic reticulum Ca²⁺ leak during β-adrenergic stimulation, activating inward Na⁺/Ca²⁺ exchange current and delayed afterdepolarizations (DADs) that manifest as alternating-axis bidirectional VT.',
    clinicalReasoning:
      '16M + exercise syncope + normal resting ECG/QTc + exercise-induced bidirectional VT + RYR2 -> CPVT -> Breakthrough on nadolol -> Add FLECAINIDE (blocks RyR2 Ca²⁺ leak, 2022 ESC Class IIa) + exercise restriction (+/- LCSD)!',
    clinicalManagementImplications:
      'Remember the two classic exam causes of BIDIRECTIONAL VT: (1) CPVT (exercise/emotion in young structurally normal heart) and (2) Digoxin toxicity (plus Andersen–Tawil syndrome [LQT7])!',
    examinationPearl:
      'CPVT (RYR2 / CASQ2) Stepwise Ladder (2022 ESC): Normal resting ECG + Exercise Bidirectional VT -> (1) Nadolol/Propranolol (Class I) + Avoid competitive sports; (2) Add FLECAINIDE (direct RyR2 blocker, Class IIa)! (3) LCSD (Class IIa); (4) ICD cautiously (shocks trigger adrenergic storm)!',
    commonExaminationTrap:
      'Forgetting flecainide as the unique Class IIa RyR2-blocking add-on therapy in CPVT, or rushing immediately to ICD without maximizing nadolol + flecainide.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg'],
  }),
];
