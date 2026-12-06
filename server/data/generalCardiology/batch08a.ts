/**
 * Phase 7A General Cardiology Question Bank — Batch 8A (GC-0351 to GC-0363)
 * Categories: Acute coronary syndromes (4), Chronic coronary syndromes (3),
 * Heart failure (4), Cardiomyopathies (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_08A: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0351',
    batchId: 'phase-7a-batch-08',
    title: 'Wellens syndrome (Type A and Type B precordial T-wave patterns) signalling critical proximal LAD stenosis',
    category: 'Acute coronary syndromes',
    subcategory: 'High-risk NSTE-ACS ECG equivalents — Wellens syndrome',
    learningObjective: 'Recognise Wellens syndrome (deeply inverted or biphasic T waves in leads V2–V3 during a pain-free interval with minimal/normal troponin) as a high-specificity marker of critical proximal LAD stenosis, strictly avoiding exercise stress testing and proceeding to early invasive coronary angiography.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '59-year-old man presenting to the emergency department after two brief episodes of severe retrosternal chest tightness at home that resolved completely before arrival.',
    medicalHistory: 'Hypertension, hyperlipidaemia, 25 pack-year smoking history; currently completely pain-free.',
    clinicalExamination: 'BP 136/80 mmHg, HR 68 bpm, comfortable and pain-free, clear chest, normal heart sounds.',
    clinicalVignette:
      'A 59-year-old man presents completely pain-free after two episodes of crushing central chest pain 2 hours earlier. His resting 12-lead ECG (recorded while pain-free) shows normal sinus rhythm, preserved precordial R-wave progression without pathological Q waves, minimal (<1 mm) ST elevation, and striking biphasic (initially positive then steeply negative) T waves in leads V2–V3 (Wellens Type A pattern). Initial high-sensitivity troponin I is only mildly elevated at 28 ng/L (99th percentile 19 ng/L). What does this ECG signify and what is the most appropriate immediate management?',
    investigations: [
      { label: 'Pain-Free 12-Lead ECG', value: 'Biphasic (positive-negative) T waves in V2–V3, preserved R waves, no pathological Q waves (Wellens Type A)', abnormal: true },
      { label: 'Initial hs-cTnI', value: '28 ng/L (mildly elevated; 99th percentile 19 ng/L)', abnormal: true },
    ],
    options: [
      'Wellens syndrome indicating a critical (>85–90%) PROXIMAL LAD coronary artery stenosis with spontaneous transient reperfusion — strictly AVOID exercise or pharmacological stress testing (high risk of precipitating massive anterior STEMI/cardiac arrest!), initiate ACS antithrombotic/anti-ischaemic therapy, and proceed to EARLY INVASIVE CORONARY ANGIOGRAPHY (within 24 hours)',
      'Benign juvenile T-wave persistence — discharge immediately with an outpatient exercise treadmill test in 2 weeks',
      'Perform an immediate symptom-limited Bruce protocol exercise ECG to confirm inducible anterior ischaemia before considering angiography',
      'Administer immediate intravenous tenecteplase fibrinolysis because biphasic T waves in V2–V3 are a STEMI thrombolysis indication',
      'Diagnose acute pericarditis and discharge on ibuprofen plus colchicine without coronary evaluation',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'WELLENS SYNDROME is a classic life-saving ECG diagnosis representing transient severe occlusion and spontaneous reperfusion of a CRITICAL PROXIMAL LEFT ANTERIOR DESCENDING (LAD) CORONARY ARTERY STENOSIS! Crucially, the diagnostic T-wave abnormalities are typically captured DURING THE PAIN-FREE INTERVAL (and paradoxically often "pseudonormalise" into upright T waves when chest pain recurs!). Two morphologies exist: Type A (~25% — biphasic positive-then-negative T waves in V2–V3) and Type B (~75% — deeply symmetric, sharply inverted T waves in V2–V3, often extending V1–V4). Key accompanying criteria: history of recent angina, isoelectric or minimal (<1 mm) ST elevation, preserved precordial R waves (no Q waves), and normal or only mildly elevated troponin. Without revascularisation, ~75% of Wellens patients develop extensive anterior wall MI within days to weeks! Therefore: (1) NEVER perform an exercise or dobutamine stress test (precipitates total proximal LAD occlusion, massive anterior STEMI, and VF arrest!); (2) Admit on telemetry, treat as high-risk NSTE-ACS, and perform EARLY INVASIVE CORONARY ANGIOGRAPHY + revascularisation.',
    incorrectOptionExplanations: {
      '1': 'Discharging or ordering an outpatient treadmill test in Wellens syndrome is a potentially fatal error (~75% risk of impending massive anterior MI).',
      '2': 'Exercise stress testing in critical proximal LAD Wellens syndrome is strictly contraindicated and notorious for provoking sudden anterior STEMI/VF on the treadmill.',
      '3': 'Fibrinolysis is indicated ONLY for STEMI when primary PCI is unavailable within 120 minutes, NEVER for NSTE-ACS / Wellens T-wave inversions (increases bleeding/ICH without benefit!).',
      '4': 'Pericarditis causes diffuse concave ST elevation and PR depression across multiple territories, not focal biphasic V2–V3 T waves following crescendo angina.',
    },
    pathophysiology:
      'Transient critical proximal LAD plaque rupture/thrombosis causes severe anterior transmural ischaemia followed by spontaneous partial lysis/reperfusion; post-ischaemic myocardial stunning and repolarisation oedema manifest as deep/biphasic anterior T-wave inversions while pain-free.',
    clinicalReasoning:
      'Recent angina + pain-free ECG showing biphasic (Type A) or deeply symmetric inverted (Type B) T waves in V2–V3 + preserved R waves + mild/normal troponin = Wellens syndrome (critical proximal LAD) -> NO stress test -> Early invasive angiography!',
    clinicalManagementImplications:
      'Recognise Wellens ECG patterns immediately in triage, monitor continuously for "pseudonormalisation" (which signals re-occlusion and recurrent ischaemia!), and expedite invasive coronary angiography.',
    examinationPearl:
      'Wellens Syndrome (V2–V3 biphasic [Type A] or deep symmetric inverted [Type B] T waves recorded PAIN-FREE) = Critical PROXIMAL LAD stenosis! NEVER stress test -> high risk of massive anterior STEMI/VF! Admit & proceed to early coronary angiography!',
    commonExaminationTrap:
      'Being falsely reassured by pain resolution and mild troponin elevation and ordering an exercise stress test.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['ecg', 'angiography', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0352',
    batchId: 'phase-7a-batch-08',
    title: 'Post-myocardial infarction mechanical complications — bedside differentiation of ventricular septal rupture, papillary muscle rupture, and free-wall rupture',
    category: 'Acute coronary syndromes',
    subcategory: 'STEMI mechanical complications — VSR vs PMR vs LV free-wall rupture',
    learningObjective: 'Differentiate acute post-MI ventricular septal rupture (new harsh holosystolic parasternal murmur + thrill + right-heart O2 saturation step-up >=7%), posteromedial papillary muscle rupture (acute pulmonary oedema + giant V waves on PAWP without O2 step-up), and LV free-wall rupture (sudden PEA + haemopericardium/tamponade), and initiate emergency stabilisation and surgical/Heart Team repair.',
    difficulty: 'Advanced',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '72-year-old woman presenting late (36 hours after symptom onset) with an inferior STEMI who deteriorates acutely on hospital day 4.',
    medicalHistory: 'Delayed presentation inferior STEMI (right coronary artery occlusion, late PCI performed at 38 h); hypertension, no prior MI.',
    clinicalExamination: 'BP 78/46 mmHg, HR 122 bpm, SpO2 88% on 10 L/min O2, cold mottled extremities, elevated JVP (14 cm H2O), NEW loud harsh grade 4/6 pansystolic murmur loudest at the LEFT LOWER STERNAL BORDER with a palpable parasternal thrill, bilateral basal crackles.',
    clinicalVignette:
      'Four days after a late-presenting inferior STEMI (RCA occlusion), a 72-year-old woman develops abrupt cardiogenic shock (BP 78/46 mmHg, HR 122 bpm) with a NEW loud harsh grade 4/6 pansystolic murmur and palpable thrill at the left lower sternal border. Bedside pulmonary artery catheterisation reveals right atrial oxygen saturation (SraO2) = 58% and pulmonary artery oxygen saturation (SpaO2) = 81% (an oxygen saturation step-up of +23% between RA and PA!), with PAWP 22 mmHg. What is the mechanical complication and the primary physiological goal of immediate preoperative stabilisation?',
    investigations: [
      { label: 'Clinical Findings', value: 'New grade 4/6 harsh LLSB holosystolic murmur + palpable thrill on day 4 post-inferior STEMI', abnormal: true },
      { label: 'RHC Oximetry Run', value: 'RA O2 sat 58% -> RV/PA O2 sat 81% (+23% left-to-right shunt O2 step-up!)', abnormal: true },
    ],
    options: [
      'Complete rupture of the anterolateral papillary muscle causing acute severe mitral regurgitation without intracardiac shunting',
      'ACUTE POST-INFARCTION VENTRICULAR SEPTAL RUPTURE (VSR — confirmed by new harsh LLSB pansystolic murmur + thrill + massive RA-to-RV/PA O2 saturation step-up of +23% from left-to-right shunting); initiate emergency AFTERLOAD REDUCTION (vasodilators if BP permits + mechanical circulatory support such as IABP or VA-ECMO to reduce LV-to-RV shunt fraction!) and urgent Heart Team surgical/percutaneous repair',
      'Acute left ventricular free-wall rupture presenting with isolated pericardial tamponade and electromechanical dissociation',
      'Isolated acute right ventricular infarction requiring aggressive rapid 4-litre intravenous fluid boluses and high-dose phenylephrine',
      'Acute fibrinous Dressler pericarditis causing a loud pericardial friction rub',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Late-presenting transmural STEMI (peak window days 3–7 during necrotic macrophage softening) carries three lethal mechanical complications that EVERY cardiologist must differentiate instantaneously at the bedside: (1) VENTRICULAR SEPTAL RUPTURE (VSR): New loud harsh pansystolic murmur + PALPABLE THRILL at the left lower sternal border + biventricular shock + diagnostic O2 SATURATION STEP-UP (>=7% jump from RA to RV/PA on right heart catheterisation — here 58% -> 81%!) and colour-Doppler septal defect on TTE; (2) ACUTE PAPILLARY MUSCLE RUPTURE (most commonly the POSTEROMEDIAL papillary muscle because it has SINGLE blood supply from the PDA [RCA/LCx], whereas anterolateral has dual LAD+LCx supply!): abrupt flash pulmonary oedema, soft/absent apical murmur (rapid LA-LV pressure equalisation!), NO O2 step-up, and GIANT V WAVES on PAWP trace; (3) LV FREE-WALL RUPTURE: sudden catastrophic electromechanical dissociation (PEA arrest) with acute haemopericardium/tamponade! Immediate haemodynamic physiology for BOTH VSR and acute PMR is AFTERLOAD REDUCTION (careful IV vasodilator if BP tolerates + IABP / VA-ECMO / Impella bridge): lowering systemic vascular resistance decreases the LV-to-RV shunt (in VSR) or regurgitant fraction (in PMR) and boosts forward systemic cardiac output! Pure alpha-vasoconstrictors (phenylephrine) WORSEN both VSR shunting and acute MR!',
    incorrectOptionExplanations: {
      '0': 'Papillary muscle rupture causes giant PAWP V waves and flash pulmonary oedema WITHOUT an RA-to-PA oxygen saturation step-up (and involves the single-supply posteromedial papillary muscle far more often than anterolateral!).',
      '2': 'LV free-wall rupture presents with abrupt PEA arrest and haemopericardial tamponade, NOT a loud thrill murmur with a +23% RA-to-PA O2 step-up.',
      '3': 'Giving aggressive fluids + pure alpha-vasoconstrictor (phenylephrine) in VSR massively spikes systemic afterload, driving even more LV blood across the septal rupture into the RV and worsening cardiogenic shock!',
      '4': 'A pericardial friction rub does not produce a palpable thrill, shock, or a +23% intracardiac oxygen saturation step-up.',
    },
    pathophysiology:
      'Transmural septal necrosis creates an acquired left-to-right ventricular shunt whose volume is governed by the ratio of systemic vascular resistance (SVR) to pulmonary vascular resistance (PVR); lowering SVR reduces shunt flow and improves systemic perfusion.',
    clinicalReasoning:
      'Day 3–7 post-MI shock triad: (1) Harsh LLSB murmur + thrill + RA->PA O2 step-up >=7% = VSR; (2) Flash pulmonary oedema + giant PAWP V wave + NO O2 step-up (inferior MI -> posteromedial PM single blood supply) = PMR; (3) Sudden PEA + haemopericardium = Free-wall rupture. Reduce afterload (IABP/MCS) + urgent Heart Team repair!',
    clinicalManagementImplications:
      'Confirm immediately with bedside TTE/colour Doppler, avoid pure vasoconstrictors, stabilise with IABP/MCS and afterload reduction, and involve cardiac surgery urgently (balancing immediate repair in refractory shock vs brief stabilisation in selected VSR cases).',
    examinationPearl:
      'Post-MI mechanical triad (days 3–7): VSR = harsh LLSB murmur + thrill + RA->PA O2 step-up (>=7%); PMR = posteromedial (single PDA supply!) + flash oedema + giant PAWP V waves (no O2 step-up); Free-wall rupture = sudden PEA + tamponade. Avoid phenylephrine in VSR/PMR — reduce afterload (IABP/MCS)!',
    commonExaminationTrap:
      'Confusing VSR with papillary muscle rupture despite the diagnostic +23% RA-to-PA O2 step-up, or administering pure alpha-vasopressors that worsen left-to-right shunting.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C-LD' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo', 'cases'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0353',
    batchId: 'phase-7a-batch-08',
    title: 'Avoidance of routine upstream P2Y12 inhibitor pre-treatment in NSTE-ACS planned for early invasive angiography (ACCOAST / DUBIUS / 2023 ESC ACS)',
    category: 'Acute coronary syndromes',
    subcategory: 'NSTE-ACS antithrombotic timing — P2Y12 pre-treatment contraindication',
    learningObjective: 'Withhold routine upstream P2Y12 receptor inhibitor pre-treatment (prasugrel, ticagrelor, clopidogrel) in NSTE-ACS patients scheduled for an early invasive strategy (<24 hours) until coronary anatomy is defined on angiography (Class III in 2023 ESC ACS Guidelines, based on ACCOAST, ISAR-REACT 5, and DUBIUS).',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '66-year-old man admitted with high-risk NSTEMI (dynamic lateral ST depression, hs-cTnT 420 ng/L) scheduled for coronary angiography in 8 hours.',
    medicalHistory: 'Type 2 diabetes mellitus, hypertension, prior smoking; no bleeding history; already received aspirin 300 mg orally and IV unfractionated heparin.',
    clinicalExamination: 'BP 134/78 mmHg, HR 78 bpm, pain-free on IV nitrates, lungs clear.',
    clinicalVignette:
      'A 66-year-old diabetic man is admitted with high-risk NSTEMI (hs-cTnT 420 ng/L, dynamic ST depression in V4–V6, GRACE score 148). He has already received oral aspirin 300 mg and anticoagulation (fondaparinux/UFH) and is booked for early invasive coronary angiography in 8 hours. Coronary anatomy is not yet known (significant risk of three-vessel or left main disease requiring CABG). Under the 2023 ESC ACS Guidelines, what is the recommendation regarding routine UPSTREAM pre-treatment with a P2Y12 inhibitor (prasugrel or ticagrelor) prior to angiography?',
    investigations: [
      { label: 'ECG & Biomarker', value: '1.5 mm ST depression V4–V6; hs-cTnT 420 ng/L (GRACE score 148)', abnormal: true },
      { label: 'Cath Lab Schedule', value: 'Early invasive angiography confirmed within 8 hours (<24 h)', abnormal: false },
    ],
    options: [
      'Routine upstream loading with prasugrel 60 mg in the emergency department is Class I recommended before coronary angiography',
      'Routine upstream loading with ticagrelor 180 mg in the emergency department is Class I recommended whenever angiography is planned within 24 hours',
      'Routine upstream P2Y12 inhibitor pre-treatment is NOT RECOMMENDED (CLASS III, Level A in 2023 ESC ACS Guidelines) in NSTE-ACS patients whose coronary anatomy is unknown and in whom an early invasive strategy (<24 hours) is planned — defer P2Y12 loading until AFTER diagnostic angiography confirms PCI (at which point prasugrel or ticagrelor is given immediately), avoiding excess bleeding (ACCOAST) and surgical CABG delays!',
      'Withhold aspirin as well until after coronary angiography is completed',
      'Administer upstream intravenous abciximab (GP IIb/IIIa inhibitor) routinely in the emergency department before angiography',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'One of the highest-yield modern guideline updates in the 2020/2023 ESC ACS Guidelines is the CLASS III (Level A) recommendation AGAINST routine upstream P2Y12 receptor inhibitor pre-treatment in NSTE-ACS patients with unknown coronary anatomy scheduled for early invasive angiography (<24 hours)! Three pivotal trials drove this shift: (1) ACCOAST (prasugrel pre-treatment vs cath-lab loading in NSTEMI -> ZERO reduction in ischaemic events, ~2-fold INCREASE in TIMI major bleeding!); (2) ISAR-REACT 5 (cath-lab-only prasugrel beat upstream ticagrelor on MACE without extra bleeding!); (3) DUBIUS (upstream ticagrelor vs downstream cath-lab loading stopped early for futility!). Moreover, ~10–15% of NSTEMI patients have left main/3-vessel CAD requiring urgent CABG (where upstream P2Y12 forces a 3–7 day surgical washout delay and surgical haemorrhage!), and ~10–20% have non-ACS mimics (aortic dissection, Takotsubo, myocarditis) where potent P2Y12 loading causes sheer harm! Note the nuance: Aspirin + anticoagulation ARE given immediately, and P2Y12 pre-treatment MAY ONLY be considered (Class IIb) if invasive angiography is delayed >24 hours and bleeding risk is low.',
    incorrectOptionExplanations: {
      '0': 'Upstream prasugrel before knowing coronary anatomy in NSTEMI is explicitly CLASS III (HARM — ACCOAST trial doubled major bleeding with zero ischaemic benefit)!',
      '1': 'Under 2023 ESC ACS Guidelines, routine upstream ticagrelor before early (<24 h) NSTEMI angiography is ALSO Class III (DUBIUS & ISAR-REACT 5)!',
      '3': 'Aspirin (Class I) and parenteral anticoagulation (Class I) MUST be given immediately upon NSTE-ACS diagnosis — only the P2Y12 inhibitor is deferred until angiography.',
      '4': 'Routine upstream GP IIb/IIIa inhibitors before angiography are Class III (excess major bleeding without ischaemic benefit).',
    },
    pathophysiology:
      'Oral P2Y12 loading achieves strong platelet inhibition within 30–60 minutes in the cath lab once PCI is chosen; giving it hours beforehand provides no reduction in early ischaemic events while doubling procedural/CABG bleeding risk.',
    clinicalReasoning:
      'NSTE-ACS + early angiography (<24 h) -> Aspirin + Anticoagulation NOW; DEFER P2Y12 inhibitor (Class III against routine upstream pre-treatment — ACCOAST/DUBIUS/ISAR-REACT 5) until anatomy confirms PCI! (If angiography delayed >24 h -> Class IIb consider pre-treatment with ticagrelor/clopidogrel, NEVER prasugrel!).',
    clinicalManagementImplications:
      'Load with prasugrel 60 mg (preferred over ticagrelor in PCI-treated ACS per ISAR-REACT 5 / 2023 ESC Class IIa, unless prior stroke/TIA) or ticagrelor 180 mg immediately in the cath lab once PCI is confirmed.',
    examinationPearl:
      '2023 ESC ACS NSTE-ACS rule: Routine upstream P2Y12 pre-treatment before early (<24 h) angiography is CLASS III (Level A — ACCOAST, DUBIUS, ISAR-REACT 5)! Give aspirin + anticoagulant now; wait for coronary anatomy to load P2Y12 (avoids bleeding & CABG delay)!',
    commonExaminationTrap:
      'Habitually loading every NSTEMI patient in the emergency department with ticagrelor or prasugrel despite planned angiography within 24 hours.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class III', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-isar-react-5'],
    relatedModuleLinks: ['angiography', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0354',
    batchId: 'phase-7a-batch-08',
    title: 'Early post-infarction (epistenocardiac) pericarditis — high-dose aspirin preference and strict avoidance of non-aspirin NSAIDs and corticosteroids',
    category: 'Acute coronary syndromes',
    subcategory: 'Post-MI complications — early epistenocardiac pericarditis therapy',
    learningObjective: 'Distinguish early post-MI fibrinous (epistenocardiac) pericarditis (days 1–4) from late Dressler syndrome and treat strictly with high-dose aspirin (plus colchicine if refractory) while avoiding non-aspirin NSAIDs (ibuprofen, indomethacin) and corticosteroids that impair infarct scar healing and promote LV free-wall rupture.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '61-year-old man on hospital day 3 after a large late-presenting anterior STEMI who develops sharp pleuritic retrosternal pain worse lying supine.',
    medicalHistory: 'Late anterior STEMI (reperfused at 14 hours; peak hs-cTnI 42,000 ng/L; LVEF 38%); on aspirin 75 mg, ticagrelor 90 mg BD, atorvastatin 80 mg, bisoprolol, ramipril.',
    clinicalExamination: 'BP 118/74 mmHg, HR 82 bpm, afebrile (37.3°C), crisp scratchy triphasic pericardial friction rub along the left sternal border; pain improves markedly on leaning forward.',
    clinicalVignette:
      'On day 3 after a large late-presenting anterior STEMI (LVEF 38%), a 61-year-old man develops sharp pleuritic chest pain relieved by sitting forward and a loud triphasic pericardial friction rub. Repeat ECG shows no new ST re-elevation or reciprocal ischaemia, hs-cTnI is trending smoothly downward, and TTE shows an anterior akinetic zone with a trace 4 mm pericardial effusion and no tamponade. Which anti-inflammatory regimen is specifically preferred — and which agents MUST BE STRICTLY AVOIDED in early post-MI pericarditis?',
    investigations: [
      { label: 'Serial ECG & Troponin', value: 'Evolving anterior Q waves without new ST re-elevation; troponin trending steadily downward', abnormal: false },
      { label: 'Bedside TTE', value: 'Anterior akinesis, LVEF 38%, trace 4 mm pericardial effusion, no tamponade or pseudoaneurysm', abnormal: true },
    ],
    options: [
      'Start high-dose oral indomethacin 50 mg three times daily for rapid relief of post-MI pericardial pain',
      'Start oral prednisolone 40 mg daily for 14 days to suppress myocardial and pericardial inflammation',
      'Start high-dose ibuprofen 800 mg three times daily while stopping aspirin to avoid GI toxicity',
      'Treat early post-MI (epistenocardiac) pericarditis with HIGH-DOSE ASPIRIN (e.g. 500–1000 mg every 6–8 hours with PPI gastroprotection, plus colchicine if persistent/recurrent) and STRICTLY AVOID NON-ASPIRIN NSAIDs (ibuprofen, indomethacin, ketorolac) AND CORTICOSTEROIDS (Class III HARM — both impair early necrotic infarct collagen scar healing, promote ventricular aneurysm/thinning, increase LV FREE-WALL RUPTURE and re-infarction, and ibuprofen competitively blocks aspirin\'s COX-1 antiplatelet effect!)',
      'Initiate therapeutic intravenous unfractionated heparin immediately for presumed recurrent stent thrombosis',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Early post-infarction ("epistenocardiac") fibrinous pericarditis occurs in ~2–5% of large transmural MIs within days 1–4 due to direct contiguous extension of transmural myocardial necrosis to the overlying epicardial pericardium (contrast with late immune-mediated Dressler syndrome at 2–8 weeks!). Treatment carries a critical board pharmacology/safety rule (Class I vs Class III in both ESC and ACC/AHA STEMI/Pericarditis guidelines): (1) HIGH-DOSE ASPIRIN (typically 500–650–1000 mg every 6–8 h with PPI protection, tapered rapidly once pain resolves; add colchicine if refractory) is the DRUG OF CHOICE (and acetaminophen/paracetamol may be used adjunctively for mild pain); (2) NON-ASPIRIN NSAIDs (ibuprofen, indomethacin, naproxen, COX-2 inhibitors) AND CORTICOSTEROIDS are CLASS III (HARM) in early post-MI pericarditis because they impair fibroblast infiltration and collagen scar formation in the fresh necrotic myocardium -> causing infarct expansion, LV thinning/aneurysm, RECURRENT MI, and FATAL LV FREE-WALL RUPTURE! Additionally, ibuprofen sterically blocks aspirin\'s irreversible acetylation of platelet COX-1! (3) Avoid unnecessary full-dose anticoagulation unless a compelling indication (e.g. LV thrombus/mechanical valve) exists, given haemorrhagic tamponade risk.',
    incorrectOptionExplanations: {
      '0': 'Indomethacin (and other non-aspirin NSAIDs) impairs post-MI scar healing, increases coronary vasoconstriction, and markedly raises risk of LV free-wall rupture and death (Class III HARM!).',
      '1': 'Corticosteroids in acute/early MI impair myocardial scar healing and increase LV aneurysm and free-wall rupture risk (Class III HARM!).',
      '2': 'Stopping aspirin in a fresh coronary stent risks catastrophic acute stent thrombosis, AND ibuprofen both impairs infarct healing and competitively blocks aspirin\'s antiplatelet effect!',
      '4': 'There is no new ischaemic ST re-elevation or troponin re-rise — adding unnecessary therapeutic IV heparin in active post-MI pericarditis risks haemorrhagic cardiac tamponade.',
    },
    pathophysiology:
      'During the first 1–2 weeks after transmural MI, necrotic myocardium depends on macrophage-mediated inflammation and collagen deposition to form a durable tensile scar; non-aspirin NSAIDs and glucocorticoids blunt scar maturation and invite catastrophic myocardial rupture.',
    clinicalReasoning:
      'Day 1–4 post-large transmural MI + pleuritic rub + falling troponin = Early epistenocardiac pericarditis -> HIGH-DOSE ASPIRIN (+ PPI; ± colchicine). STRICTLY AVOID non-aspirin NSAIDs (ibuprofen/indomethacin) and corticosteroids (Class III HARM — free-wall rupture!).',
    clinicalManagementImplications:
      'Always exclude stent re-occlusion (serial ECG/troponin) and contained free-wall rupture/pseudoaneurysm (bedside TTE) before diagnosing benign early post-MI pericarditis, and co-prescribe a PPI while on high-dose aspirin + P2Y12 inhibitor.',
    examinationPearl:
      'Early post-MI pericarditis (days 1–4): Give HIGH-DOSE ASPIRIN (+ PPI) ONLY! Non-aspirin NSAIDs (ibuprofen/indomethacin) and corticosteroids are CLASS III (HARM) — they impair fresh infarct scar healing and cause LV FREE-WALL RUPTURE!',
    commonExaminationTrap:
      'Prescribing standard ibuprofen or prednisolone for early post-MI pericarditis as if it were idiopathic viral pericarditis.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-acs', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['qbank', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0355',
    batchId: 'phase-7a-batch-08',
    title: 'Organic nitrate tolerance pathophysiology and mandatory asymmetric nitrate-free interval dosing',
    category: 'Chronic coronary syndromes',
    subcategory: 'Anti-anginal pharmacology — organic nitrate tolerance',
    learningObjective: 'Prevent organic nitrate tolerance (loss of venodilatory/anti-anginal efficacy via mitochondrial ALDH-2 inactivation and reactive oxygen species) by prescribing an asymmetric dosing schedule with a mandatory 10–12 hour nitrate-free interval.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 75,
    patientDemographics: '67-year-old man with chronic stable angina whose anginal frequency initially improved on transdermal nitroglycerin patches but has completely returned to baseline after 3 weeks.',
    medicalHistory: 'Chronic coronary syndrome with diffuse distal CAD managed medically; already on maximally tolerated bisoprolol 10 mg and amlodipine 10 mg.',
    clinicalExamination: 'BP 126/74 mmHg, HR 58 bpm; a 10 mg/24 h transdermal nitroglycerin patch is observed continuously adhered to his chest wall.',
    clinicalVignette:
      'A 67-year-old man with chronic exertional angina was started on transdermal glyceryl trinitrate (nitroglycerin) patches 3 weeks ago. For the first 2 days his angina disappeared, but over the past 2 weeks his exertional chest pain has returned to its original frequency. On questioning, he applies a fresh patch every morning immediately after removing the old one (24 hours/day continuous exposure). What explains the rapid loss of efficacy and how should his nitrate therapy be corrected?',
    investigations: [
      { label: 'Medication Review', value: 'Continuous 24-hour/day transdermal nitroglycerin patch wear (0-hour nitrate-free interval)', abnormal: true },
      { label: 'Heart Rate & BP', value: 'HR 58 bpm, BP 126/74 mmHg on bisoprolol 10 mg + amlodipine 10 mg', abnormal: false },
    ],
    options: [
      'Double the transdermal patch dose to 20 mg/24 h worn continuously to overcome hepatic enzyme induction',
      'Switch to isosorbide dinitrate administered strictly every 6 hours around the clock (06:00, 12:00, 18:00, 00:00)',
      'Add sildenafil 50 mg daily to potentiate the failing nitric oxide pathway',
      'Discontinue bisoprolol because beta-blockers pharmacologically antagonise organic nitrates',
      'Diagnose ORGANIC NITRATE TOLERANCE (caused by continuous 24-hour nitrate exposure inducing oxidative inactivation of mitochondrial aldehyde dehydrogenase-2 [ALDH-2], superoxide generation, and counter-regulatory neurohormonal activation) — correct by enforcing a mandatory 10–12 HOUR NITRATE-FREE INTERVAL daily (e.g. remove patch at bedtime for 10–12 h, OR switch to once-daily modified-release isosorbide mononitrate / eccentric twice-daily dosing at 08:00 and 15:00!)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Continuous 24-hour exposure to organic nitrates (transdermal patches worn continuously, continuous IV GTN infusions, or symmetric q6h/q8h oral schedules) rapidly induces NITRATE TOLERANCE within 24–48 hours — completely abolishing anti-anginal and haemodynamic efficacy! The primary cellular mechanisms are: (1) Oxidative inactivation of mitochondrial aldehyde dehydrogenase-2 (ALDH-2), the key enzyme required to bioactivate nitroglycerin into nitric oxide; (2) Vascular endothelial superoxide production and eNOS uncoupling (causing paradoxical endothelial dysfunction); and (3) Compensatory RAAS/sympathetic pseudotolerance with plasma volume expansion. The universal clinical prevention (Class I in ESC & ACC/AHA CCS guidelines) is scheduling an ASYMMETRIC DAILY NITRATE-FREE (OR NITRATE-LOW) INTERVAL OF 10–12 HOURS (usually overnight during sleep when myocardial oxygen demand is lowest): e.g. patch ON for 12–14 h / OFF for 10–12 h, eccentric oral ISMN at 08:00 and 15:00, or once-daily extended-release ISMN! (Note: Beta-blockers/CCBs cover overnight/early-morning rebound angina during the nitrate-free window.)',
    incorrectOptionExplanations: {
      '0': 'Escalating the continuous 24-hour patch dose worsens ALDH-2 oxidative inactivation and vascular superoxide generation without restoring efficacy.',
      '1': 'Symmetric around-the-clock q6h dosing provides ZERO nitrate-free interval and causes the exact same rapid nitrate tolerance.',
      '2': 'Co-administering a PDE5 inhibitor (sildenafil/tadalafil) with ANY organic nitrate is ABSOLUTELY CONTRAINDICATED (Class III — catastrophic refractory hypotension and shock!).',
      '3': 'Beta-blockers are synergistic with nitrates (blunting reflex tachycardia and preventing rebound angina during the overnight nitrate-free period) and should NEVER be stopped for nitrate tolerance.',
    },
    pathophysiology:
      'Continuous nitrate exposure depletes active mitochondrial ALDH-2 via thiol oxidation and increases vascular superoxide anions that scavenge nitric oxide, eliminating cGMP-mediated venodilatation within 24–48 hours.',
    clinicalReasoning:
      '24-hour continuous nitrate wear + rapid efficacy loss after 48 h = Nitrate tolerance -> Mandate a 10–12 hour daily nitrate-free window (patch OFF overnight, or eccentric 08:00/15:00 ISMN, or once-daily MR ISMN).',
    clinicalManagementImplications:
      'Educate every patient prescribed transdermal GTN patches or oral ISMN on exact patch-off times, keep sublingual GTN available for breakthrough angina, and ensure concurrent PDE5 inhibitor prohibition is clearly documented.',
    examinationPearl:
      'Organic nitrate tolerance develops within 24–48 h of continuous exposure (oxidative inactivation of mitochondrial ALDH-2)! Prevention = Mandatory 10–12 hour NITRATE-FREE INTERVAL daily (patch OFF overnight or eccentric 08:00 & 15:00 ISMN)!',
    commonExaminationTrap:
      'Increasing the continuous patch dose or switching to symmetric q6h/q8h oral dosing instead of creating a 10–12 hour nitrate-free interval.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' },
    ],
    relatedModuleLinks: ['qbank', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0356',
    batchId: 'phase-7a-batch-08',
    title: 'High-risk exercise ECG stress test termination criteria — exertional hypotension, early deep ST depression, and Duke Treadmill Score',
    category: 'Chronic coronary syndromes',
    subcategory: 'Non-invasive ischaemia testing — high-risk exercise ECG markers',
    learningObjective: 'Recognise high-risk exercise ECG stress test markers (exertional systolic BP drop >=10 mmHg below baseline with ischaemia, >=2 mm ST depression in Stage 1/low workload, >=1 mm ST elevation in non-Q-wave leads, sustained VT, and high-risk Duke Treadmill Score <=-11) as indicators of left main / severe multivessel CAD requiring immediate termination and invasive coronary angiography.',
    difficulty: 'Advanced',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '64-year-old man undergoing a Bruce protocol exercise treadmill ECG for progressive exertional chest heaviness.',
    medicalHistory: 'Type 2 diabetes mellitus, hypertension, hyperlipidaemia; normal resting ECG and LVEF 60%.',
    clinicalExamination: 'Baseline resting BP 138/82 mmHg, HR 72 bpm prior to treadmill start.',
    clinicalVignette:
      'During Stage 1 (at 3.0 minutes, 4.6 METs) of a Bruce protocol exercise treadmill test, a 64-year-old man develops limiting angina (angina index 2), 2.5 mm horizontal ST-segment depression in leads II, III, aVF, and V3–V6 alongside 1.5 mm ST elevation in lead aVR, and his systolic blood pressure DROPS from 138 mmHg at baseline to 116 mmHg (-22 mmHg drop). What is his calculated Duke Treadmill Score (DTS = Exercise min - [5 x max ST mm] - [4 x angina index]), what coronary anatomy does this high-risk pattern strongly predict, and what is the immediate next step?',
    investigations: [
      { label: 'Exercise Duration & Symptoms', value: '3.0 minutes (Bruce Stage 1); test-limiting angina (angina index = 2)', abnormal: true },
      { label: 'Peak ECG & BP Response', value: '2.5 mm horizontal ST depression in 7 leads + 1.5 mm ST elevation in aVR; SBP fell 138 -> 116 mmHg (-22 mmHg)', abnormal: true },
    ],
    options: [
      'Duke Treadmill Score = -17.5 (3.0 - [5 x 2.5] - [4 x 2] = -17.5; HIGH RISK <=-11, annual mortality >=3–5%), combined with exertional hypotension (>=10 mmHg SBP fall) and aVR ST elevation — strongly predicting LEFT MAIN or SEVERE THREE-VESSEL CAD; TERMINATE the treadmill test immediately and refer for INVASIVE CORONARY ANGIOGRAPHY (Class I)!',
      'Duke Treadmill Score = +5.0 (low risk); continue exercise to reach >=85% maximum predicted heart rate before stopping',
      'Duke Treadmill Score = -4.0 (intermediate risk); discharge on oral aspirin and repeat the treadmill test in 12 months',
      'Normal physiological peripheral vasodilatation during Bruce Stage 1; reassure and defer coronary imaging',
      'Perform immediate dipyridamole myocardial perfusion SPECT before deciding whether coronary angiography is warranted',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The DUKE TREADMILL SCORE (DTS) quantifies prognosis on Bruce protocol exercise testing: DTS = Exercise Duration (minutes) - (5 x Max ST deviation in mm) - (4 x Angina Index [0 = none, 1 = non-limiting, 2 = exercise-limiting]). Here: DTS = 3.0 - (5 x 2.5) - (4 x 2) = 3.0 - 12.5 - 8.0 = -17.5! Risk tiers: Low risk >=+5 (<0.5%/yr mortality), Moderate risk -10 to +4 (~1–2%/yr), HIGH RISK <=-11 (>=3–5%/yr mortality!). Equally critical are ABSOLUTE EXERCISE TEST TERMINATION CRITERIA & HIGH-RISK CORONARY MARKERS: (1) EXERTIONAL HYPOTENSION (drop in SBP >=10 mmHg below baseline with other evidence of ischaemia — reflecting massive global LV ischaemic stunning unable to augment cardiac output -> classic hallmark of LEFT MAIN or SEVERE 3-VESSEL CAD!); (2) ST elevation >=1.0 mm in leads without pre-existing Q waves (including aVR ST elevation with diffuse ST depression); (3) >=2 mm downsloping/horizontal ST depression at low workload (<5 METs / Stage 1) persisting >5 min into recovery; (4) Sustained VT or moderate-to-severe angina. Any of these demands IMMEDIATE TEST TERMINATION and referral for INVASIVE CORONARY ANGIOGRAPHY (Class I) to exclude left main/severe multivessel disease!',
    incorrectOptionExplanations: {
      '1': 'Arithmetic and clinical error: DTS is -17.5 (severe high risk), and forcing a patient with exertional hypotension and diffuse ST depression to continue risks cardiac arrest on the treadmill!',
      '2': 'DTS = 3.0 - 12.5 - 8.0 = -17.5 (far worse than -11 high-risk threshold); outpatient delay is unsafe.',
      '3': 'A 22 mmHg DROP in systolic BP during exercise with angina and diffuse ST depression is NEVER normal physiological vasodilatation — it is acute ischaemic LV pump failure from critical left main/3-vessel CAD!',
      '4': 'Performing another non-invasive stress test after an overwhelmingly high-risk positive exercise test with exertional hypotension is redundant, delays definitive anatomical definition, and exposes the patient to extra risk.',
    },
    pathophysiology:
      'Critical left main or severe proximal three-vessel stenosis impairs global subendocardial perfusion at low heart rates, causing acute ischaemic LV systolic failure so cardiac output cannot rise to match skeletal muscle vasodilatation — causing paradoxical exertional hypotension.',
    clinicalReasoning:
      'Calculate DTS = min - (5 x ST mm) - (4 x angina index) = 3 - 12.5 - 8 = -17.5 (<= -11 High Risk) + Exertional SBP drop >=10 mmHg + diffuse ST depression / aVR ST elevation = Left Main / Severe 3-Vessel CAD -> STOP TEST IMMEDIATELY -> Invasive Coronary Angiography!',
    clinicalManagementImplications:
      'Keep the patient monitored in supine recovery until angina, BP, and ST changes completely normalise, initiate optimal ACS/CCS medical therapy, and arrange prompt invasive coronary angiography.',
    examinationPearl:
      'Duke Treadmill Score = Minutes - (5 x ST mm) - (4 x Angina Index [0/1/2]); High risk <=-11! Absolute stop & Left Main/3VD red flags = EXERTIONAL SBP DROP >=10 mmHg below baseline, >=2 mm ST depression in Stage 1, aVR ST elevation, or sustained VT -> Invasive Angiography!',
    commonExaminationTrap:
      'Forgetting the Angina Index weighting (4 x 2 = 8 for test-limiting angina) or pushing a patient with exertional hypotension to reach 85% target heart rate.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'calculators', 'angiography'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0357',
    batchId: 'phase-7a-batch-08',
    title: 'Revascularisation strategy in unprotected left main coronary artery disease — SYNTAX score stratification, diabetes, EXCEL, and NOBLE',
    category: 'Chronic coronary syndromes',
    subcategory: 'Coronary revascularisation — left main CAD (CABG vs PCI)',
    learningObjective: 'Select CABG versus PCI for unprotected left main coronary artery disease using Heart Team assessment, anatomical complexity (SYNTAX score <=22 vs 23–32 vs >=33), distal bifurcation involvement, and diabetes mellitus, integrating EXCEL, NOBLE, and SYNTAX evidence (2024 ESC CCS / 2021 ACC/AHA/SCAI Guidelines).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '65-year-old man with type 2 diabetes mellitus, preserved LVEF (58%), and limiting CCS Class III angina undergoing Heart Team evaluation.',
    medicalHistory: 'Type 2 diabetes (HbA1c 7.9%), hypertension, normal renal function, STS surgical mortality risk 1.2% (low surgical risk).',
    clinicalExamination: 'BP 130/76 mmHg, HR 66 bpm, good physical robustness, bilateral patent internal mammary arteries and radial/saphenous conduits.',
    clinicalVignette:
      'A 65-year-old low-surgical-risk man (STS 1.2%) with type 2 diabetes and preserved LVEF (58%) undergoes angiography for severe angina, revealing a heavily calcified 80% DISTAL LEFT MAIN trifurcation stenosis PLUS diffuse stenoses in the proximal LAD, obtuse marginal, and distal RCA (calculated SYNTAX score = 38). Under the 2024 ESC CCS Guidelines and 2021 ACC/AHA/SCAI Revascularisation Guidelines (incorporating SYNTAX, FREEDOM, EXCEL, and NOBLE), what is the Class I revascularisation recommendation?',
    investigations: [
      { label: 'Coronary Angiography', value: '80% calcified distal left main bifurcation/trifurcation + severe 3-vessel CAD; SYNTAX score = 38 (high >=33)', abnormal: true },
      { label: 'Surgical Risk & Comorbidities', value: 'STS predicted mortality 1.2% (low); Type 2 diabetes mellitus; LVEF 58%', abnormal: false },
    ],
    options: [
      'Medical therapy alone without revascularisation because ISCHEMIA proved revascularisation never improves survival in left main disease',
      'CORONARY ARTERY BYPASS GRAFTING (CABG — Class I, Level A in BOTH ESC and ACC/AHA guidelines!), because in unprotected left main disease with HIGH ANATOMICAL COMPLEXITY (SYNTAX score >=33) and concomitant multivessel disease/diabetes in a low-surgical-risk patient, CABG provides superior survival, fewer myocardial infarctions, and far lower repeat revascularisation than PCI (whereas PCI is Class I/IIa ONLY for low-to-intermediate complexity SYNTAX <=22 [or <=32 if surgical risk/equivalence], as in EXCEL/NOBLE!)',
      'Left main PCI with drug-eluting stents is Class I preferred over CABG specifically when SYNTAX score is >=33',
      'Balloon angioplasty alone without stenting to preserve future bypass options',
      'Hybrid transcatheter left main stenting followed by medical therapy for the LAD and RCA lesions',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Unprotected LEFT MAIN coronary artery disease (>=50% stenosis) is a classic prognostic revascularisation indication (explicitly EXCLUDED from the ISCHEMIA trial!) where CABG vs PCI selection is strictly guided by the HEART TEAM, ANATOMICAL COMPLEXITY (SYNTAX score), surgical risk, and diabetes! Key guideline tiers (2024 ESC CCS & 2021 ACC/AHA/SCAI): (1) CABG IS CLASS I (Level A) across ALL SYNTAX scores in suitable surgical candidates with unprotected left main disease — and is DECISIVELY SUPERIOR TO PCI (PCI is Class III / not recommended!) when SYNTAX score is HIGH (>=33), or when complex distal left main bifurcation coexists with extensive multivessel CAD/diabetes (SYNTAX 10-yr & FREEDOM)! (2) PCI is an acceptable alternative (Class I in 2024 ESC for low SYNTAX <=22 with ostial/shaft or simple bifurcation; Class IIa in 2021 ACC/AHA when PCI can achieve comparable revascularisation; Class IIa/IIb in intermediate SYNTAX 23–32) — based on EXCEL (5-yr death/MI/stroke similar in SYNTAX <=32, though higher all-cause death signal and higher repeat revasc with PCI) and NOBLE (5-yr MACCE significantly lower with CABG due to fewer non-procedural MIs and repeat revascularisations, with identical 5-yr mortality!).',
    incorrectOptionExplanations: {
      '0': 'CRITICAL EXAM FACT: Patients with >=50% UNPROTECTED LEFT MAIN STENOSIS were strictly EXCLUDED from the ISCHEMIA trial via mandatory baseline CCTA! Left main CAD still carries a Class I survival indication for revascularisation!',
      '2': 'When SYNTAX score is >=33 (high complexity) in a low-surgical-risk patient, left main PCI is CLASS III (NOT recommended — inferior survival and massive repeat revascularisation/MI rates compared with CABG)!',
      '3': 'Plain old balloon angioplasty of an unprotected calcified left main carries catastrophic acute recoil/closure mortality.',
      '4': 'Leaving severe diffuse multivessel CAD unaddressed in a low-risk diabetic patient with SYNTAX 38 forfeits the proven survival benefit of complete surgical revascularisation with LIMA-LAD grafting.',
    },
    pathophysiology:
      'The left main supplies ~75–85% of left ventricular myocardium; LIMA-to-LAD surgical grafting bypasses extensive diffuse proximal/distal atherosclerotic segments (protecting against future plaque rupture across the entire proximal vessel), whereas complex multi-stent PCI in high SYNTAX/diabetic disease leaves vulnerable non-stented plaque and higher restenosis/MI risk.',
    clinicalReasoning:
      'Unprotected Left Main CAD (EXCLUDED from ISCHEMIA!): Always Heart Team! Low surgical risk + HIGH SYNTAX (>=33) + diffuse 3VD/diabetes = CABG Class I (PCI Class III!). Low SYNTAX (<=22, ostial/shaft) = CABG or PCI both reasonable (EXCEL/NOBLE).',
    clinicalManagementImplications:
      'Convene formal Heart Team discussion, calculate SYNTAX and STS/EuroSCORE II scores, and ensure LIMA-to-LAD arterial grafting plus secondary prevention GDMT.',
    examinationPearl:
      'Unprotected Left Main CAD was EXCLUDED from ISCHEMIA! CABG is Class I across ALL SYNTAX scores and MANDATORY over PCI when SYNTAX >=33 (especially with diabetes/3VD)! PCI is a reasonable alternative ONLY for low complexity (SYNTAX <=22, ostial/shaft) or prohibitive surgical risk (EXCEL/NOBLE)!',
    commonExaminationTrap:
      'Misapplying the ISCHEMIA trial to unprotected left main disease (which ISCHEMIA specifically excluded via CCTA!) or recommending PCI when SYNTAX score is 38.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-syntax', 'trial-excel', 'trial-noble', 'trial-freedom', 'trial-ischemia'],
    relatedModuleLinks: ['angiography', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0358',
    batchId: 'phase-7a-batch-08',
    title: 'Intensive early GDMT initiation and rapid up-titration after acute heart failure hospitalisation (STRONG-HF)',
    category: 'Heart failure',
    subcategory: 'Acute heart failure transition of care — STRONG-HF rapid GDMT titration',
    learningObjective: 'Implement the STRONG-HF intensive strategy (starting and rapidly up-titrating foundational GDMT to target doses before and within 2 weeks after acute HF discharge with close clinical, BP, renal, potassium, and NT-proBNP monitoring), now Class I in the 2023 ESC Heart Failure Focused Update.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '64-year-old man recovering from hospitalisation for acute decompensated heart failure (LVEF 32%), now clinically euvolaemic and approaching discharge.',
    medicalHistory: 'Newly diagnosed non-ischaemic dilated cardiomyopathy (LVEF 32%); BP 118/72 mmHg, HR 78 bpm, eGFR 68 mL/min/1.73 m^2, K+ 4.2 mmol/L, NT-proBNP falling from 5,400 to 1,950 pg/mL.',
    clinicalExamination: 'Clear lungs, JVP normal, no peripheral oedema, ambulatory on the ward without orthostasis.',
    clinicalVignette:
      'A 64-year-old man stabilised after acute decompensated HFrEF (LVEF 32%, BP 118/72 mmHg, HR 78 bpm, K+ 4.2 mmol/L, eGFR 68) is ready for discharge on oral furosemide plus low-dose initiation of ARNI, beta-blocker, MRA, and SGLT2 inhibitor. Based on the STRONG-HF randomised trial and the 2023 ESC Heart Failure Focused Update, which post-discharge titration strategy provides the greatest proven reduction in 180-day all-cause death or heart failure readmission?',
    investigations: [
      { label: 'Pre-Discharge Status', value: 'Euvolaemic; BP 118/72 mmHg; HR 78 bpm; eGFR 68; K+ 4.2 mmol/L', abnormal: false },
      { label: 'Biomarker Trajectory', value: 'NT-proBNP decreased from 5,400 to 1,950 pg/mL (>50% reduction)', abnormal: true },
    ],
    options: [
      'Defer initiating beta-blocker, ARNI, and MRA until a routine outpatient cardiology clinic visit 3 months after discharge to avoid hypotension',
      'Titrate only one drug class every 3–6 months over a 2-year period without early laboratory reassessment',
      'Adopt the STRONG-HF INTENSIVE RAPID UP-TITRATION STRATEGY (CLASS I, Level B in 2023 ESC HF Update): initiate all four foundational GDMT pillars prior to discharge, rapidly up-titrate to 100% target (or maximally tolerated) doses WITHIN 2–6 WEEKS post-discharge, coupled with frequent early follow-up visits (at 1, 2, 3, and 6 weeks) checking symptoms, congestion, BP, HR, renal function, potassium, and NT-proBNP — proven in STRONG-HF to cut 180-day all-cause death or HF readmission by 34% (15.2% vs 23.3%, p=0.0021)!',
      'Discharge exclusively on high-dose oral loop diuretics and add GDMT only if he is readmitted within 6 months',
      'Discontinue all diuretics permanently prior to discharge regardless of NT-proBNP trajectory',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'The first 30–90 days after an acute heart failure hospitalisation represent the "vulnerable phase" with ~20–30% mortality/readmission risk — historically worsened by slow, inert outpatient GDMT titration! The landmark STRONG-HF trial (Lancet 2022, n=1,078 acute HF patients across the LVEF spectrum!) was STOPPED EARLY BY THE DSMB FOR OVERWHELMING EFFICACY: patients randomised to high-intensity care (starting RAASi/ARNI + beta-blocker + MRA at half-target pre-discharge, rapidly up-titrating to 100% target doses within 2 weeks post-discharge alongside mandatory safety visits at weeks 1, 2, 3, and 6 monitoring BP, HR, K+, creatinine, and NT-proBNP!) achieved a dramatic 8.1% ABSOLUTE RISK REDUCTION (34% relative reduction; NNT = 12!) in 180-day all-cause death or HF readmission (15.2% vs 23.3%, p=0.0021) AND major quality-of-life gains — with NO excess fatal adverse events! Accordingly, the 2023 ESC Heart Failure Focused Update elevated intensive pre-discharge initiation and rapid post-discharge GDMT up-titration with close early follow-up (first 6 weeks) to CLASS I, Level B!',
    incorrectOptionExplanations: {
      '0': 'Deferring GDMT until 3 months post-discharge leaves patients completely unprotected during the highest-mortality vulnerable phase and directly contradicts STRONG-HF (Class I).',
      '1': 'Slow sequential titration over 1–2 years represents legacy "usual care" that suffered a 23.3% 180-day death/HF readmission rate in the STRONG-HF control arm.',
      '3': 'Loop diuretics relieve congestion ONLY and do NOT reduce mortality; withholding foundational GDMT is substandard care.',
      '4': 'Prematurely discontinuing diuretics in a patient whose NT-proBNP is still 1,950 pg/mL risks rapid rebound congestion (STRONG-HF explicitly adjusted diuretics upward if NT-proBNP rose >10%!).',
    },
    pathophysiology:
      'Acute HF hospitalisation triggers intense maladaptive sympathetic and RAAS neurohormonal surges; early simultaneous multi-pathway blockade (ARNI + BB + MRA + SGLT2i) rapidly reverses remodelling and prevents early vulnerable-phase decompensation and sudden death.',
    clinicalReasoning:
      'Stabilised pre-discharge acute HF -> STRONG-HF protocol (2023 ESC Class I, Level B): Start quadruple GDMT before discharge -> rapidly up-titrate to target within 2–6 weeks -> structured visits at weeks 1, 2, 3, 6 checking clinical status, BP, HR, eGFR, K+, and NT-proBNP (NNT = 12 at 180 days!).',
    clinicalManagementImplications:
      'Embed dedicated post-discharge HF titration clinics within 1–2 weeks of every AHF discharge, and pause beta-blocker/RAASi up-titration temporarily only if explicit safety thresholds are breached (e.g. SBP <95 mmHg, HR <55 bpm, K+ >5.0, eGFR <30, or rising NT-proBNP/congestion).',
    examinationPearl:
      'STRONG-HF trial (stopped early; Class I in 2023 ESC HF Update!): Pre-discharge GDMT initiation + rapid up-titration to target within 2–6 weeks with close follow-up (weeks 1, 2, 3, 6 checking labs + NT-proBNP) cut 180-day death/HF readmission from 23.3% to 15.2% (ARR 8.1%, NNT = 12)!',
    commonExaminationTrap:
      'Waiting 2–3 months after acute HF discharge before starting or up-titrating foundational quadruple therapy.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-2024-hfref-ecdp', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-strong-hf'],
    relatedModuleLinks: ['guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0359',
    batchId: 'phase-7a-batch-08',
    title: 'Vericiguat (soluble guanylate cyclase stimulator) in worsening HFrEF after recent decompensation (VICTORIA trial)',
    category: 'Heart failure',
    subcategory: 'Worsening HFrEF — second-line soluble guanylate cyclase stimulation',
    learningObjective: 'Identify the evidence-based indication, mechanism, haemodynamic/NT-proBNP nuances, and contraindications (PDE5 inhibitors) of vericiguat in patients with worsening HFrEF (LVEF <45%) despite foundational quadruple GDMT (VICTORIA trial).',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '69-year-old man with ischaemic HFrEF (LVEF 28%, NYHA Class III) discharged 3 weeks ago after an acute heart failure admission despite maximally tolerated quadruple GDMT.',
    medicalHistory: 'Already taking sacubitril/valsartan 97/103 mg BD, carvedilol 25 mg BD, eplerenone 50 mg OD, dapagliflozin 10 mg OD, and furosemide 80 mg OD; sinus rhythm HR 64 bpm, QRS 104 ms (not CRT-eligible).',
    clinicalExamination: 'BP 108/68 mmHg, HR 64 bpm, mild exertional dyspnoea, minimal ankle oedema, eGFR 44 mL/min/1.73 m^2, K+ 4.6 mmol/L, NT-proBNP 3,400 pg/mL.',
    clinicalVignette:
      'A 69-year-old man with HFrEF (LVEF 28%, NYHA Class III, QRS 104 ms, HR 64 bpm) had a heart failure hospitalisation 3 weeks ago despite maximally tolerated quadruple therapy (sacubitril/valsartan, carvedilol, eplerenone, dapagliflozin). His BP is 108/68 mmHg, eGFR 44 mL/min/1.73 m^2, K+ 4.6 mmol/L, and NT-proBNP 3,400 pg/mL. Under the 2021 ESC and 2022 AHA/ACC/HFSA Heart Failure Guidelines, which additional oral agent is specifically supported by the VICTORIA trial for recent worsening HFrEF?',
    investigations: [
      { label: 'Current Regimen & Rhythm', value: 'Full quadruple GDMT (ARNI + BB + MRA + SGLT2i); sinus rhythm HR 64 bpm, QRS 104 ms', abnormal: false },
      { label: 'Worsening HF Event & Labs', value: 'HF hospitalisation 3 weeks ago; LVEF 28%; NT-proBNP 3,400 pg/mL; SBP 108 mmHg; eGFR 44', abnormal: true },
    ],
    options: [
      'Ivabradine 7.5 mg twice daily (requires resting sinus HR >=70 bpm)',
      'Sildenafil 50 mg three times daily to boost cGMP in HFrEF',
      'Cardiac resynchronisation therapy (CRT-D) despite QRS duration 104 ms',
      'VERICIGUAT (oral soluble guanylate cyclase [sGC] stimulator, started at 2.5 mg daily and titrated to 10 mg daily — Class IIb in ESC & ACC/AHA guidelines based on the VICTORIA trial: reduced composite CV death or HF hospitalisation [HR 0.90, ARR 4.2/100 patient-years!] in patients with LVEF <45% and recent worsening HF event [HF admission within 6 months or outpatient IV diuretics within 3 months], usable down to eGFR 15 mL/min/1.73 m^2 while avoiding concomitant PDE5 inhibitors or long-acting nitrates!)',
      'Diltiazem 180 mg daily to improve diastolic ventricular filling',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'When an HFrEF patient experiences a WORSENING HEART FAILURE EVENT (recent HF hospitalisation within 6 months or outpatient IV diuretic therapy within 3 months) DESPITE maximally tolerated foundational quadruple therapy, additional targeted therapies are considered! In the landmark VICTORIA trial (NEJM 2020, n=5,050 high-risk worsening HFrEF patients with LVEF <45%), VERICIGUAT — an oral SOLUBLE GUANYLATE CYCLASE (sGC) STIMULATOR that directly stimulates sGC AND sensitises it to endogenous nitric oxide to restore depleted myocardial/vascular cGMP — significantly reduced the primary composite endpoint of CV death or first HF hospitalisation (HR 0.90, p=0.02; absolute risk reduction 4.2 events per 100 patient-years, NNT = 24!). High-yield clinical/exam details of vericiguat: (1) Class IIb indication in both ESC 2021 and AHA/ACC/HFSA 2022 HF guidelines for worsening HFrEF despite quadruple therapy; (2) Works down to eGFR 15 mL/min/1.73 m^2 and has NO potassium elevation; (3) Subgroup caveat: greatest benefit in VICTORIA was seen when baseline NT-proBNP was <8,000 pg/mL (especially <4,000 pg/mL); (4) CONTRAINDICATED with PDE5 inhibitors (sildenafil/tadalafil) or other sGC stimulators (riociguat) due to severe hypotension, and avoid in pregnancy (teratogenic)!',
    incorrectOptionExplanations: {
      '0': 'Ivabradine requires resting sinus heart rate >=70 bpm (ESC/ACC) on maximally tolerated beta-blocker — this patient\'s HR is already 64 bpm!',
      '1': 'PDE5 inhibitors (sildenafil) have NO proven benefit in HFrEF without Group 1 PAH and are contraindicated with sGC stimulators/nitrates.',
      '2': 'CRT is CLASS III (HARM — EchoCRT trial!) when QRS duration is <130 ms (here QRS is narrow at 104 ms)!',
      '4': 'Non-dihydropyridine CCBs (diltiazem/verapamil) are negatively inotropic and CLASS III CONTRAINDICATED in HFrEF (LVEF 28%)!',
    },
    pathophysiology:
      'Oxidative stress and endothelial dysfunction in worsening HFrEF impair NO-sGC-cGMP signalling, causing myocardial stiffness, microvascular dysfunction, and hypertrophy; vericiguat directly stimulates sGC independently of NO to restore protective cGMP levels.',
    clinicalReasoning:
      'Worsening HFrEF (recent HF admission/IV diuretics, LVEF <45%) despite quadruple GDMT + HR <70 + narrow QRS (<130 ms) + SBP >=100 + NT-proBNP <8,000 -> Add VERICIGUAT (VICTORIA trial, Class IIb; sGC stimulator; safe down to eGFR 15; NO PDE5i!).',
    clinicalManagementImplications:
      'Initiate vericiguat at 2.5 mg once daily with food, doubling every 2 weeks to 5 mg -> 10 mg as BP tolerates (SBP >=100 mmHg), and verify no concomitant PDE5 inhibitor use.',
    examinationPearl:
      'Vericiguat (VICTORIA trial, Class IIb): Oral sGC stimulator for WORSENING HFrEF (LVEF <45% + recent HF admission/IV diuretics) despite quadruple GDMT! Safe down to eGFR 15, no K+ rise, best when NT-proBNP <8,000 pg/mL, CONTRAINDICATED with PDE5 inhibitors!',
    commonExaminationTrap:
      'Prescribing ivabradine when sinus HR is already 64 bpm (<70 bpm), or implanting CRT when QRS is narrow (<130 ms).',
    guidelineIds: [
      { id: 'esc-2021-hf', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B-R' },
      { id: 'acc-2024-hfref-ecdp', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-victoria'],
    relatedModuleLinks: ['guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0360',
    batchId: 'phase-7a-batch-08',
    title: 'Intravenous iron repletion (ferric carboxymaltose / ferric derisomaltose) for iron deficiency in HFrEF/HFmrEF — 2023 ESC HF Update',
    category: 'Heart failure',
    subcategory: 'Heart failure comorbidities — iron deficiency diagnosis and IV iron repletion',
    learningObjective: 'Diagnose iron deficiency in heart failure using heart-failure-specific cut-offs (ferritin <100 ng/mL OR ferritin 100–299 ng/mL with transferrin saturation <20%, even without anaemia), prescribe intravenous iron (ferric carboxymaltose or ferric derisomaltose — Class I for symptoms/QoL and Class IIa for HF hospitalisation reduction in 2023 ESC HF Update), and explain why oral iron is ineffective (IRONOUT-HF).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '66-year-old woman with symptomatic HFrEF (LVEF 35%, NYHA Class II–III) on stable quadruple GDMT presenting with persistent exertional fatigue.',
    medicalHistory: 'Ischaemic cardiomyopathy (LVEF 35%), no GI bleeding; full blood count shows normal haemoglobin 12.6 g/dL (non-anaemic).',
    clinicalExamination: 'BP 116/70 mmHg, HR 66 bpm, euvolaemic, clear chest, 6-minute walk distance reduced at 310 metres.',
    clinicalVignette:
      'A 66-year-old woman with symptomatic HFrEF (LVEF 35%, NYHA Class II–III) on optimised quadruple GDMT has a normal haemoglobin of 12.6 g/dL, serum ferritin of 165 ng/mL, and transferrin saturation (TSAT) of 14%. Under the 2023 ESC Heart Failure Focused Update (incorporating AFFIRM-AHF, IRONMAN, and meta-analyses), does she qualify for iron deficiency treatment, and what is the Class I / Class IIa therapy?',
    investigations: [
      { label: 'Full Blood Count', value: 'Haemoglobin 12.6 g/dL (non-anaemic)', abnormal: false },
      { label: 'Iron Studies', value: 'Serum ferritin 165 ng/mL; Transferrin saturation (TSAT) 14% (<20%)', abnormal: true },
    ],
    options: [
      'She does NOT have iron deficiency because her haemoglobin is normal (12.6 g/dL) and ferritin is >100 ng/mL; no iron therapy is indicated',
      'Prescribe oral ferrous sulphate 200 mg three times daily for 6 months because oral iron is equally effective to intravenous iron in HFrEF',
      'Initiate subcutaneous erythropoiesis-stimulating agent (darbepoetin alfa) to raise haemoglobin above 14 g/dL',
      'Transfuse 2 units of packed red blood cells to augment myocardial oxygen delivery',
      'YES — she meets the exact Heart Failure diagnostic definition of FUNCTIONAL IRON DEFICIENCY (ferritin 100–299 ng/mL WITH TSAT <20% — or ferritin <100 ng/mL regardless of TSAT — EVEN WITHOUT ANAEMIA!): administer INTRAVENOUS IRON (ferric carboxymaltose OR ferric derisomaltose — CLASS I, Level A in 2023 ESC HF Update to alleviate HF symptoms and improve quality of life, and CLASS IIa, Level A to reduce risk of HF hospitalisation!), while avoiding oral iron (ineffective due to hepcidin-blocked gut absorption — IRONOUT-HF) and ESAs (Class III HARM — RED-HF)!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Iron is an essential cofactor for cardiomyocyte and skeletal muscle mitochondrial oxidative phosphorylation — so IRON DEFICIENCY impairs exercise capacity and survival in heart failure EVEN IN THE COMPLETE ABSENCE OF ANAEMIA! Because chronic inflammation in HF elevates ferritin (an acute-phase reactant), HF uses SPECIFIC IRON DEFICIENCY CUT-OFFS: (1) Serum ferritin <100 ng/mL (absolute iron deficiency), OR (2) Serum ferritin 100–299 ng/mL WITH Transferrin Saturation (TSAT) <20% (functional iron deficiency — as seen here: ferritin 165, TSAT 14%!). Under the 2023 ESC Heart Failure Focused Update (incorporating FAIR-HF, CONFIRM-HF, AFFIRM-AHF, IRONMAN, and HEART-FID meta-analysis): (1) INTRAVENOUS IRON supplementation with ferric carboxymaltose OR ferric derisomaltose is CLASS I (Level A) in symptomatic HFrEF and HFmrEF with iron deficiency to alleviate symptoms and improve quality of life, AND CLASS IIa (Level A) to reduce HF hospitalisations! (2) ORAL IRON (IRONOUT-HF RCT) is INEFFECTIVE because elevated hepcidin blocks duodenal ferroportin absorption (and causes GI intolerance); (3) Erythropoiesis-stimulating agents (darbepoetin alfa — RED-HF RCT) are CLASS III (HARM — increased thromboembolic stroke with zero mortality/HF benefit)! Always also evaluate appropriate GI/malignancy causes of iron deficiency!',
    incorrectOptionExplanations: {
      '0': 'Iron deficiency in HF is defined independently of anaemia (ferritin <100 OR ferritin 100–299 with TSAT <20%); waiting for anaemia misses ~40–50% of symptomatic iron-deficient HF patients!',
      '1': 'The IRONOUT-HF trial proved high-dose oral iron fails to replete iron stores or improve peak VO2 in HFrEF because HF-driven hepcidin elevation blocks intestinal iron absorption.',
      '2': 'Erythropoiesis-stimulating agents (darbepoetin — RED-HF trial) are CLASS III (HARM) in HF: they do NOT reduce death/HF hospitalisation and significantly INCREASE thromboembolic stroke!',
      '3': 'Blood transfusion in a non-anaemic patient (Hb 12.6 g/dL) risks acute volume overload (TACO) and provides zero clinical benefit.',
    },
    pathophysiology:
      'Chronic HF inflammation increases hepatic hepcidin, blocking intestinal iron uptake and trapping iron inside reticuloendothelial macrophages; intravenous iron bypasses hepcidin to restore cardiomyocyte and skeletal muscle mitochondrial iron-sulphur enzymes.',
    clinicalReasoning:
      'HF Iron Deficiency cut-offs (independent of Hb!): Ferritin <100 ng/mL OR (Ferritin 100–299 ng/mL + TSAT <20%) -> IV Ferric Carboxymaltose or Ferric Derisomaltose (2023 ESC Class I for symptoms/QoL, Class IIa for HF hospitalisation!). NO oral iron (IRONOUT-HF), NO ESAs (RED-HF Class III)!',
    clinicalManagementImplications:
      'Screen all HF patients periodically with FBC, ferritin, and TSAT; administer weight/Hb-dosed IV iron (checking for post-infusion hypophosphataemia if repeated ferric carboxymaltose), and investigate underlying GI blood loss when clinically indicated.',
    examinationPearl:
      'HF Iron Deficiency (even with NORMAL Hb!): Ferritin <100 OR Ferritin 100–299 + TSAT <20%! Treat with IV ferric carboxymaltose or ferric derisomaltose (2023 ESC Class I QoL/symptoms, Class IIa HF hospitalisation). Oral iron FAILS (IRONOUT-HF — hepcidin block); ESAs = CLASS III HARM (RED-HF)!',
    commonExaminationTrap:
      'Dismissing iron deficiency because haemoglobin is normal (12.6 g/dL) and ferritin is >100 ng/mL, or prescribing oral ferrous sulphate.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
    ],
    relatedModuleLinks: ['guidelines', 'qbank'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0361',
    batchId: 'phase-7a-batch-08',
    title: 'Sacubitril/valsartan (ARNI) — mandatory 36-hour ACEi washout, PIONEER-HF in-hospital initiation, and BNP versus NT-proBNP assay interpretation',
    category: 'Heart failure',
    subcategory: 'HFrEF pharmacotherapy — ARNI safety rules and natriuretic peptide kinetics',
    learningObjective: 'Apply essential clinical pharmacology rules for sacubitril/valsartan (ARNI): mandatory 36-hour washout after an ACE inhibitor (not required after an ARB) to prevent bradykinin angioedema, safe de novo in-hospital initiation after stabilisation (PIONEER-HF), and tracking response with NT-proBNP rather than BNP (because neprilysin inhibition degrades BNP directly).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '62-year-old man with HFrEF (LVEF 30%) switched 4 weeks ago from enalapril 10 mg twice daily to sacubitril/valsartan 49/51 mg twice daily.',
    medicalHistory: 'Switching protocol was performed safely with a 36-hour enalapril washout; patient now feels noticeably less breathless (improved from NYHA III to II), has lost 2 kg of excess fluid, and is clinically euvolaemic.',
    clinicalExamination: 'BP 114/70 mmHg, HR 64 bpm, clear lungs, JVP normal, no peripheral oedema.',
    clinicalVignette:
      'A 62-year-old man with HFrEF (LVEF 30%) was transitioned from enalapril to sacubitril/valsartan 4 weeks ago (after a 36-hour ACEi washout) and feels markedly better (NYHA II, euvolaemic). A junior clinician mistakenly orders BOTH BNP and NT-proBNP at follow-up: BNP has RISEN from 420 to 610 pg/mL, whereas NT-proBNP has FALLEN sharply from 2,850 to 1,120 pg/mL. What explains this discordant biomarker pattern, and why was the 36-hour washout strictly mandatory when switching from enalapril (unlike switching from losartan)?',
    investigations: [
      { label: 'Follow-Up BNP (4 weeks on ARNI)', value: '610 pg/mL (increased from 420 pg/mL despite clear clinical improvement!)', abnormal: true },
      { label: 'Follow-Up NT-proBNP (4 weeks on ARNI)', value: '1,120 pg/mL (fell 61% from 2,850 pg/mL — mirrors true haemodynamic improvement)', abnormal: false },
    ],
    options: [
      'Active BNP is a direct physiological SUBSTRATE of neprilysin (so sacubitril directly blocks BNP degradation, causing an expected pharmacodynamic RISE in plasma BNP!), whereas NT-proBNP is NOT degraded by neprilysin and therefore accurately tracks true reductions in LV wall stress — AND the 36-hour washout after an ACE inhibitor is strictly mandatory (Class III co-administration!) because dual ACE + neprilysin inhibition blocks BOTH major bradykinin degradation pathways, risking life-threatening ANGIOEDEMA (whereas an ARB does not inhibit ACE, so no 36-hour washout is needed when switching from an ARB!)',
      'The rising BNP proves covert acute heart failure decompensation; immediately stop sacubitril/valsartan and restart enalapril the same evening',
      'NT-proBNP is directly degraded by neprilysin, making BNP the sole reliable biomarker during sacubitril/valsartan therapy',
      'A 36-hour washout is equally mandatory when switching from either an ARB (valsartan/losartan) or an ACE inhibitor because ARBs inhibit bradykinin breakdown',
      'Sacubitril/valsartan cannot be initiated de novo during an index acute heart failure hospitalisation and must always follow 6 months of ACE inhibitor therapy',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Sacubitril/valsartan (ARNI) combines an ARB (valsartan) with a NEPRILYSIN INHIBITOR (sacubitril) — producing THREE high-yield clinical pharmacology board rules: (1) NATRIURETIC PEPTIDE DISCORDANCE: Neprilysin enzymatically degrades biologically active natriuretic peptides (ANP, BNP, CNP), so blocking neprilysin with sacubitril DELIBERATELY RAISES plasma BNP levels! In contrast, the inactive cleavage fragment NT-proBNP is NOT a substrate for neprilysin — therefore, NT-proBNP (NOT BNP!) must be used to monitor therapeutic response and prognosis in patients taking sacubitril/valsartan! (2) MANDATORY 36-HOUR ACEi WASHOUT: Both ACE and neprilysin degrade bradykinin; overlapping an ACE inhibitor with sacubitril causes massive bradykinin accumulation and life-threatening airway ANGIOEDEMA (Class III contraindication -> strictly enforce a 36-hour washout after stopping an ACEi, and NEVER give ARNI to anyone with prior ACEi/hereditary angioedema!). Switching from an ARB (e.g. losartan/candesartan/valsartan) requires NO 36-hour washout (start ARNI at the next scheduled dose!). (3) DE NOVO HOSPITAL INITIATION: The PIONEER-HF trial (NEJM 2019) proved safe, superior NT-proBNP reduction and fewer HF rehospitalisations with in-hospital ARNI initiation (even in ACEi-naive patients!) once haemodynamically stabilised.',
    incorrectOptionExplanations: {
      '1': 'Stopping sacubitril/valsartan over a pharmacologically expected BNP rise in a thriving patient is a classic clinical error — AND restarting enalapril the same evening violates the mandatory 36-hour washout (angioedema risk!).',
      '2': 'The exact opposite is true: active BNP IS degraded by neprilysin (rises on ARNI), whereas NT-proBNP is NOT degraded by neprilysin (falls reliably with LV unloading)!',
      '3': 'ARBs block the AT1 receptor without inhibiting ACE or bradykinin degradation; therefore, NO 36-hour washout is required when transitioning from an ARB to sacubitril/valsartan.',
      '4': 'PIONEER-HF (and 2022 AHA/ACC/HFSA + 2021 ESC guidelines) confirmed that de novo in-hospital ARNI initiation in stabilised ADHF without prior ACEi exposure is safe and superior to enalapril!',
    },
    pathophysiology:
      'Neprilysin (neutral endopeptidase) cleaves active BNP and bradykinin, but not NT-proBNP; inhibiting neprilysin augments beneficial BNP/cGMP signalling (raising measured BNP) while concurrent ACE inhibition would abolish both bradykinin clearance routes.',
    clinicalReasoning:
      'ARNI 3 golden rules: (1) Monitor with NT-proBNP (NOT BNP — neprilysin inhibition elevates BNP!); (2) Strict 36-h washout after ACEi (NOT needed after ARB!) to prevent bradykinin angioedema; (3) Can start de novo in stabilised hospitalised HFrEF (PIONEER-HF)!',
    clinicalManagementImplications:
      'Always order NT-proBNP (not BNP) for longitudinal monitoring on ARNI, verify a full 36-hour gap when switching to or from any ACE inhibitor, and up-titrate toward 97/103 mg twice daily.',
    examinationPearl:
      'Sacubitril/valsartan (ARNI) board triad: (1) BNP RISES (substrate of neprilysin!) while NT-proBNP FALLS accurately -> ALWAYS track NT-proBNP! (2) 36-hour washout mandatory after ACEi (bradykinin angioedema!), NOT needed after ARB! (3) Safe de novo in-hospital start (PIONEER-HF)!',
    commonExaminationTrap:
      'Misinterpreting a rising BNP on sacubitril/valsartan as worsening heart failure, or imposing an unnecessary 36-hour washout when switching from an ARB.',
    guidelineIds: [
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2021-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-pioneer-hf'],
    relatedModuleLinks: ['guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0362',
    batchId: 'phase-7a-batch-08',
    title: 'Cardiac myosin inhibitors (mavacamten / aficamten) in symptomatic obstructive HCM — mechanism, LVEF <50% interruption rule, and CYP interactions',
    category: 'Cardiomyopathies',
    subcategory: 'Hypertrophic cardiomyopathy — cardiac myosin inhibitor therapy',
    learningObjective: 'Prescribe cardiac myosin inhibitors (mavacamten per EXPLORER-HCM/VALOR-HCM; aficamten per SEQUOIA-HCM) as second-line therapy in symptomatic obstructive HCM refractory to beta-blockers/verapamil, strictly enforcing serial echocardiographic LVEF monitoring (interrupting therapy immediately if LVEF <50%) and CYP2C19/CYP3A4 interaction screening.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '54-year-old woman with symptomatic obstructive hypertrophic cardiomyopathy (NYHA Class III) despite maximally tolerated metoprolol succinate 200 mg daily.',
    medicalHistory: 'Asymmetric septal hypertrophy (21 mm), systolic anterior motion (SAM) of the mitral valve, Valsalva LVOT gradient 82 mmHg, LVEF 68%, normal coronary arteries; prefers non-surgical medical escalation before septal reduction therapy.',
    clinicalExamination: 'BP 124/74 mmHg, HR 58 bpm, loud grade 3/6 crescendo-decrescendo systolic murmur at left sternal border increasing sharply with Valsalva.',
    clinicalVignette:
      'A 54-year-old woman with symptomatic obstructive HCM (NYHA Class III, resting LVOT gradient 58 mmHg, Valsalva gradient 82 mmHg, LVEF 68%) remains severely limited despite maximally tolerated metoprolol (HR 58 bpm). She is started on oral MAVACAMTEN (a selective allosteric cardiac myosin ATPase inhibitor) per the 2023 ESC Cardiomyopathies and 2024 AHA/ACC HCM Guidelines. At her scheduled 12-week echocardiographic safety check, her Valsalva LVOT gradient has dropped to 18 mmHg, and her LVEF has declined from 68% to 46% (asymptomatic). What is the mandatory management action?',
    investigations: [
      { label: 'Baseline Echo (Pre-Mavacamten)', value: 'Septum 21 mm, SAM, Valsalva LVOT gradient 82 mmHg, LVEF 68%', abnormal: true },
      { label: 'Week 12 Safety Echo', value: 'Valsalva LVOT gradient 18 mmHg; LVEF dropped to 46% (<50% safety threshold!)', abnormal: true },
    ],
    options: [
      'Continue mavacamten at the exact same dose because LVEF 46% is asymptomatic and her LVOT gradient improved',
      'TEMPORARILY INTERRUPT MAVACAMTEN IMMEDIATELY (mandatory REMS/safety rule whenever LVEF drops <50% — even if completely asymptomatic!), repeat TTE in 4 weeks, and resume at a lower dose ONLY once LVEF recovers >=50% (also verify no newly started strong CYP2C19/CYP3A4 inhibitors such as omeprazole, clarithromycin, or fluconazole that raise mavacamten levels!)',
      'Double the mavacamten dose to abolish the remaining 18 mmHg Valsalva gradient completely',
      'Add oral disopyramide plus high-dose verapamil alongside continued full-dose mavacamten',
      'Stop metoprolol permanently and start oral digoxin and furosemide to raise LVEF back above 60%',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Cardiac myosin inhibitors — MAVACAMTEN (EXPLORER-HCM & VALOR-HCM; Class I in 2024 AHA/ACC HCM and Class IIa in 2023 ESC Cardiomyopathies for symptomatic oHCM refractory to first-line beta-blocker/CCB!) and next-generation AFICAMTEN (SEQUOIA-HCM, shorter half-life ~3.4 days!) — directly inhibit cardiac beta-myosin heavy-chain ATPase, reducing excessive hypercontractile actin-myosin cross-bridge formation, lowering LVOT gradients dramatically, improving peak VO2/NYHA class, and deferring septal reduction therapy in >80% of VALOR-HCM patients! Because their on-target mechanism attenuates myocardial contractility, excessive myosin inhibition can cause REVERSIBLE LV SYSTOLIC DYSFUNCTION (occurring in ~5–10% of patients)! Therefore, strict mandatory echocardiographic LVEF surveillance (REMS programme) applies: (1) NEVER initiate mavacamten if baseline LVEF <55%; (2) INTERRUPT MAVACAMTEN IMMEDIATELY if LVEF falls <50% at ANY visit (even if completely asymptomatic!), repeat TTE in 4 weeks, and restart at a reduced dose only after LVEF recovers >=50% (permanently discontinue if LVEF <50% recurs at the lowest dose!); (3) Mavacamten is metabolised primarily by CYP2C19 (and CYP3A4) — moderate-to-strong CYP2C19 inhibitors (omeprazole/esomeprazole, fluconazole!) or strong CYP3A4 inhibitors (clarithromycin, ketoconazole) dangerously elevate plasma levels and trigger LVEF drop! Also strictly CONTRAINDICATED in pregnancy (teratogenic).',
    incorrectOptionExplanations: {
      '0': 'Continuing mavacamten when LVEF <50% violates the mandatory safety/REMS interruption threshold and risks rapid progression to overt symptomatic HFrEF and cardiogenic shock!',
      '2': 'Escalating mavacamten when LVEF is already 46% will induce severe heart failure!',
      '3': 'Combining disopyramide + verapamil + mavacamten creates extreme compounded negative inotropy and severe systolic HF.',
      '4': 'Digoxin (positive inotrope!) and aggressive loop diuretics (preload depletion!) are classic WORSENERS of dynamic LVOT obstruction in HCM!',
    },
    pathophysiology:
      'Sarcomeric HCM mutations cause hypercontractile excessive actin-myosin cross-bridging and impaired relaxation; allosteric cardiac myosin ATPase inhibition shifts myosin heads into the energy-saving super-relaxed state, reducing SAM/LVOT gradient — but excessive dosing depresses LVEF <50%.',
    clinicalReasoning:
      'Symptomatic oHCM refractory to BB/CCB -> Cardiac myosin inhibitor (Mavacamten: EXPLORER-HCM / VALOR-HCM; Aficamten: SEQUOIA-HCM). Mandatory safety rule: Do NOT start if LVEF <55%; INTERRUPT IMMEDIATELY if LVEF <50% -> re-echo 4 wk -> restart lower dose once LVEF >=50%! Check CYP2C19/CYP3A4 inhibitors!',
    clinicalManagementImplications:
      'Perform baseline CYP2C19 genotyping where recommended (EU), screen every concomitant medication (swap omeprazole to pantoprazole/famotidine), and adhere strictly to scheduled Valsalva LVOT + LVEF echo checks.',
    examinationPearl:
      'Mavacamten (EXPLORER-HCM / VALOR-HCM) & Aficamten (SEQUOIA-HCM) in symptomatic oHCM: Block myosin ATPase cross-bridges! Mandatory safety rules: Do NOT start if LVEF <55%; INTERRUPT IMMEDIATELY if LVEF <50% (even asymptomatic!); avoid CYP2C19/CYP3A4 inhibitors (e.g. omeprazole!) & pregnancy!',
    commonExaminationTrap:
      'Continuing mavacamten at LVEF 46% because the patient feels well, or co-prescribing omeprazole (CYP2C19 inhibitor) without recognising the interaction.',
    guidelineIds: [
      { id: 'aha-acc-2024-hcm', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-explorer-hcm', 'trial-valor-hcm', 'trial-sequoia-hcm'],
    relatedModuleLinks: ['echo', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0363',
    batchId: 'phase-7a-batch-08',
    title: 'Arrhythmogenic right ventricular cardiomyopathy (ARVC) — ECG/CMR diagnosis and mandatory Class I restriction from high-intensity endurance athletics',
    category: 'Cardiomyopathies',
    subcategory: 'Arrhythmogenic cardiomyopathy — desmosomal disease and exercise restriction',
    learningObjective: 'Diagnose arrhythmogenic right ventricular cardiomyopathy (ARVC — PKP2/desmosomal mutations, T-wave inversions V1–V3, epsilon waves, LBBB-morphology VT, RV fibrofatty dyskinesia/LGE) and enforce Class I restriction from high-intensity/competitive endurance exercise because mechanical RV wall stress accelerates fibrofatty replacement and SCD.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '26-year-old competitive marathon runner presenting after an episode of exertional presyncope during a 20 km training run.',
    medicalHistory: 'No prior cardiac diagnosis; paternal uncle died suddenly at age 34 while playing football.',
    clinicalExamination: 'BP 118/70 mmHg, HR 52 bpm, athletic habitus, normal cardiac auscultation.',
    clinicalVignette:
      'A 26-year-old competitive marathon runner presents after exertional presyncope. His resting 12-lead ECG shows sinus bradycardia, deep T-wave inversions in leads V1–V4 (in the absence of complete RBBB), terminal QRS activation delay (65 ms) with a distinct small positive deflection at the end of the QRS in V1–V2 (epsilon wave). Cardiac MRI reveals severe RV dilatation (RVEDVi 124 mL/m^2), RVEF 36%, regional RV free-wall dyskinesia, and extensive RV/subepicardial LV late gadolinium enhancement. Holter captures 1,400 PVCs/24 h and a 9-beat run of non-sustained VT with LBBB/superior-axis morphology. Genetic testing confirms a pathogenic PKP2 (plakophilin-2) variant. Alongside beta-blocker therapy and SCD/ICD risk stratification, what is the Class I exercise recommendation under the 2023 ESC Cardiomyopathies and 2020 ESC Sports Cardiology Guidelines?',
    investigations: [
      { label: '12-Lead ECG', value: 'T-wave inversion V1–V4 (no RBBB), prolonged terminal activation duration 65 ms, epsilon wave in V1–V2', abnormal: true },
      { label: 'Cardiac MRI & Genetics', value: 'RVEDVi 124 mL/m^2, RVEF 36%, regional RV dyskinesia + LGE; pathogenic PKP2 mutation', abnormal: true },
    ],
    options: [
      'Approve continued competitive marathon training once an ICD is implanted because the ICD prevents structural disease progression',
      'Encourage high-intensity interval running (>=6 hours/week) to stimulate physiological RV reverse remodelling',
      'MANDATE RESTRICTION FROM HIGH-INTENSITY AND COMPETITIVE ENDURANCE EXERCISE (CLASS I, Level B in 2023 ESC Cardiomyopathies & 2020 ESC Sports Cardiology Guidelines — permitting only low-to-moderate recreational exercise <=150 min/week!), because strenuous endurance exercise disproportionately elevates RV wall stress, directly accelerating desmosomal detachment, fibrofatty replacement, RV failure, ventricular arrhythmias, and sudden death — EVEN IN GENE-POSITIVE PHENOTYPE-NEGATIVE CARRIERS AND EVEN AFTER ICD IMPLANTATION!',
      'Perform immediate prophylactic endomyocardial biopsy as the sole requirement before clearing him to race',
      'Initiate flecainide monotherapy without a beta-blocker and clear him for marathon competition',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Arrhythmogenic right ventricular cardiomyopathy (ARVC — caused primarily by pathogenic mutations in cardiac DESMOSOMAL proteins such as PKP2 [plakophilin-2], DSP [desmoplakin], DSG2, DSC2, JUP!) is uniquely different from most other cardiomyopathies regarding exercise: whereas recent guidelines have moderately liberalised shared decision-making in selected low-risk HCM/DCM athletes, HIGH-INTENSITY AND COMPETITIVE ENDURANCE EXERCISE REMAINS STRICTLY CONTRAINDICATED (CLASS III / restriction is CLASS I, Level B!) IN ARVC! Why? During vigorous endurance exercise, RV wall stress rises disproportionately (~3–4x more than LV wall stress!), mechanically shearing defective desmosomal cell-cell junctions -> triggering accelerated cardiomyocyte apoptosis, fibrofatty replacement, rapid progression to RV/biventricular failure, earlier onset of lethal VT/VF, and dramatically higher ICD shock rates! Crucially, an ICD treats arrhythmias AFTER they occur but DOES NOT HALT exercise-accelerated structural destruction! Classic ECG hallmarks: T-wave inversions V1–V3 (or beyond) without complete RBBB, prolonged terminal activation duration (>=55 ms in V1–V3), epsilon wave (small low-amplitude deflection between end of QRS and onset of T wave in V1–V3), and LBBB-morphology VT (originating from the RV!).',
    incorrectOptionExplanations: {
      '0': 'An ICD does NOT protect defective PKP2 desmosomes from exercise-induced mechanical destruction — competitive endurance athletics in ARVC accelerates RV failure and triggers lethal electrical storms even with an ICD!',
      '1': 'High-intensity endurance training is directly pathogenic in ARVC and accelerates disease penetrance and ventricular arrhythmias in a dose-dependent manner.',
      '3': 'Task Force/Padua diagnosis is already definitively established by CMR, ECG, Holter, and PKP2 genetics — routine biopsy is unnecessary (low sensitivity due to patchy epicardial involvement and perforation risk) and never clears an ARVC athlete for marathons.',
      '4': 'Flecainide is NEVER monotherapy in ARVC (beta-blocker is foundational first-line; flecainide may only be added ON TOP of a beta-blocker for refractory arrhythmias in ICD patients without severe systolic dysfunction).',
    },
    pathophysiology:
      'Pathogenic PKP2 mutations weaken intercalated disc desmosomes; endurance exercise produces massive surges in RV systolic pressure and wall tension that mechanically tear cell-cell junctions, accelerating fibrofatty replacement and scar-mediated re-entrant VT.',
    clinicalReasoning:
      'Young athlete + V1–V4 TWI + epsilon wave + RV dyskinesia/LGE + LBBB-VT + PKP2 = Definite ARVC -> Beta-blocker + 5-year ARVC SCD risk calculator for ICD + CLASS I RESTRICTION from high-intensity/competitive endurance exercise (even with ICD & even in gene+/phenotype- carriers)!',
    clinicalManagementImplications:
      'Perform cascade genetic screening of all first-degree relatives (restricting PKP2+ carriers from high-intensity endurance sports too!), calculate individualised ARVC SCD risk for ICD candidacy, and prescribe beta-blocker therapy.',
    examinationPearl:
      'ARVC (PKP2 desmosome; V1–V3 TWI, epsilon wave, LBBB-VT): Unlike selected HCM cases, HIGH-INTENSITY / COMPETITIVE ENDURANCE EXERCISE IS STRICTLY CONTRAINDICATED (Class I restriction) — even after ICD implantation and even in genotype+/phenotype- carriers — because RV wall stress accelerates fibrofatty destruction!',
    commonExaminationTrap:
      'Assuming an ICD allows an ARVC patient to return safely to competitive marathon running.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2020-sports-cardiology', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'cmr', 'guidelines'],
  }),
];
