/**
 * Phase 7A General Cardiology Question Bank — Batch 10A (GC-0451 to GC-0463)
 * Categories: Acute coronary syndromes (4), Chronic coronary syndromes (3),
 * Heart failure (2), Cardiomyopathies (4).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_10A: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0451',
    batchId: 'phase-7a-batch-10',
    title: 'Right ventricular myocardial infarction complicating inferior STEMI — preload dependence and nitrate avoidance',
    category: 'Acute coronary syndromes',
    subcategory: 'Inferior STEMI with RV involvement — haemodynamic resuscitation',
    learningObjective: 'Diagnose right ventricular infarction (inferior STEMI + ST elevation >=1 mm in V4R + hypotension + elevated JVP + clear lung fields), strictly avoid nitrates/opioids/diuretics that collapse RV preload, and restore perfusion with cautious IV crystalloid boluses and immediate primary PCI of the proximal RCA.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '62-year-old man presenting with 2 hours of severe epigastric/chest pain and profound dizziness.',
    medicalHistory: 'Hypertension, smoker; no prior heart failure.',
    clinicalExamination: 'BP 78/48 mmHg, HR 58 bpm, JVP elevated to angle of jaw with Kussmaul sign, completely clear lung fields bilaterally.',
    clinicalVignette:
      'A 62-year-old man arrives with inferior STEMI (ST elevation in II, III, aVF with III > II), BP 78/48 mmHg, HR 58 bpm, marked jugular venous distension, and clear lungs. Right-sided lead V4R shows 2 mm ST-segment elevation. While mobilising the cath lab for immediate primary PCI, which immediate bedside intervention is MOST appropriate?',
    investigations: [
      { label: 'ECG + Right Precordial Leads', value: 'Inferior STEMI (III > II) + 2 mm ST elevation in V4R (proximal RCA occlusion)', abnormal: true },
      { label: 'Haemodynamics', value: 'BP 78/48 mmHg, elevated JVP, clear lungs (preload-dependent RV shock)', abnormal: true },
    ],
    options: [
      'Administer cautious IV isotonic saline boluses (250–500 mL) to optimise RV preload, strictly AVOID nitrates and diuretics, maintain AV synchrony, and proceed immediately to primary PCI of the proximal RCA',
      'Start high-dose intravenous glyceryl trinitrate infusion plus IV furosemide 80 mg to lower the elevated JVP',
      'Administer intravenous metoprolol 15 mg immediately to reduce myocardial oxygen demand',
      'Defer coronary angiography for 24 hours until RV wall motion recovers spontaneously',
      'Perform immediate needle pericardiocentesis before coronary angiography',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Classic triad of right ventricular myocardial infarction (complicating ~30–50% of inferior STEMIs due to proximal RCA occlusion proximal to the RV marginal branch): hypotension, elevated JVP (with Kussmaul sign), and CLEAR lung fields, confirmed by >=1 mm ST elevation in V4R. The ischaemic, stiff RV depends critically on high right-sided filling pressure (preload) and atrial kick to drive blood through the pulmonary circuit into the LV. Venodilators (nitrates, morphine) or diuretics plummet RV preload and trigger catastrophic cardiovascular collapse. Give cautious IV crystalloid boluses (avoiding over-distension that shifts the septum into the LV), maintain AV synchrony (pace/atropine if high-grade AV block develops), and perform immediate primary PCI.',
    incorrectOptionExplanations: {
      '1': 'Nitrates and diuretics precipitously drop RV preload and cause profound refractory shock in RV infarction.',
      '2': 'IV beta-blockers worsen hypotension and bradycardia/AV block in acute proximal RCA occlusion.',
      '3': 'Immediate primary PCI to reopen the proximal RCA is the definitive life-saving therapy.',
      '4': 'Elevated JVP with clear lungs and V4R ST elevation represents RV infarction, not cardiac tamponade.',
    },
    pathophysiology:
      'Proximal RCA occlusion impairs RV free-wall systolic contraction, reducing transpulmonary delivery to the LV; passive venous return driven by elevated RA pressure maintains LV preload.',
    clinicalReasoning:
      'Inferior STEMI (III > II) + V4R STE + hypotension + high JVP + clear lungs = RV infarction -> cautious IV fluids + STRICTLY AVOID nitrates/diuretics + immediate primary PCI.',
    clinicalManagementImplications:
      'Record V4R routinely in all inferior STEMIs before administering sublingual or IV nitrates.',
    examinationPearl:
      'RV Infarction triad: Hypotension + high JVP + CLEAR lungs + V4R STE >=1 mm -> cautious IV crystalloid + NO nitrates/diuretics + immediate primary PCI (maintain AV synchrony!).',
    commonExaminationTrap:
      'Treating high JVP with furosemide or chest pain with sublingual GTN in proximal RCA/RV infarction.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'angiography'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0452',
    batchId: 'phase-7a-batch-10',
    title: 'Complete revascularisation of non-culprit lesions in STEMI without cardiogenic shock — COMPLETE trial',
    category: 'Acute coronary syndromes',
    subcategory: 'Multivessel STEMI revascularisation strategy',
    learningObjective: 'Apply the COMPLETE trial and 2023 ESC / 2025 ACC/AHA ACS Class I, Level A recommendation for complete revascularisation of significant non-culprit lesions (during index procedure or within 45 days) in haemodynamically stable STEMI patients — contrasting with culprit-only index PCI in cardiogenic shock (CULPRIT-SHOCK).',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '60-year-old haemodynamically stable man undergoing primary PCI for anterior STEMI with severe non-culprit RCA disease.',
    medicalHistory: 'No cardiogenic shock (Killip I); successful TIMI 3 primary PCI of occluded proximal LAD; angiogram also shows an 85% discrete stenosis in the mid-RCA (3.2 mm vessel).',
    clinicalExamination: 'BP 132/78 mmHg, HR 72 bpm, pain-free post-LAD stenting.',
    clinicalVignette:
      'A 60-year-old haemodynamically stable man (Killip class I, no shock) completes successful primary PCI of the culprit proximal LAD for anterior STEMI. Angiography also demonstrates an 85% discrete stenosis in a large 3.2 mm mid-RCA. Based on the COMPLETE trial and the 2023 ESC / 2025 ACC/AHA ACS guidelines, what is the Class I, Level A recommendation for this significant non-culprit lesion?',
    investigations: [
      { label: 'Coronary Angiogram', value: 'Culprit proximal LAD stented (TIMI 3); severe 85% non-culprit mid-RCA lesion; Killip I', abnormal: true },
    ],
    options: [
      'Leave the 85% mid-RCA lesion strictly untreated unless recurrent STEMI occurs',
      'Perform routine surgical CABG within 24 hours for isolated single-vessel residual mid-RCA disease',
      'Perform complete revascularisation of the significant non-culprit mid-RCA lesion (either during the index procedure or as a staged PCI within 45 days) — proven in COMPLETE to reduce cardiovascular death or myocardial infarction by 26% (HR 0.74)',
      'Apply CULPRIT-SHOCK criteria and prohibit staged non-culprit PCI even in stable Killip I STEMI',
      'Administer systemic fibrinolysis to dissolve the stable mid-RCA plaque',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In the landmark COMPLETE RCT (NEJM 2019, n=4,041 haemodynamically stable STEMI patients with multivessel CAD), complete revascularisation of significant non-culprit lesions (>=70% visually or 50–69% with FFR <=0.80), performed either during the index hospitalisation or staged within 45 days, significantly reduced the co-primary hard endpoint of cardiovascular death or myocardial infarction by 26% (7.8% vs 10.5%, HR 0.74, p=0.004) compared with culprit-only PCI. Both the 2023 ESC ACS and 2025 ACC/AHA ACS guidelines assign complete revascularisation in stable STEMI a Class I, Level A recommendation. (Conversely, in AMI-cardiogenic shock, CULPRIT-SHOCK proved index culprit-only PCI is Class I over immediate multivessel PCI.)',
    incorrectOptionExplanations: {
      '0': 'Leaving severe non-culprit plaques un-revascularised in stable STEMI significantly increases subsequent MI and CV death (COMPLETE).',
      '1': 'Emergent CABG is unnecessary for an uncomplicated discrete mid-RCA lesion suitable for PCI.',
      '3': 'CULPRIT-SHOCK applies strictly to immediate index multivessel PCI in cardiogenic shock, NOT stable Killip I STEMI (and even shock survivors can undergo staged PCI later).',
      '4': 'Fibrinolysis has no role after successful primary PCI.',
    },
    pathophysiology:
      'In acute STEMI, systemic plaque inflammation destabilises vulnerable non-culprit thin-cap fibroatheromas; complete revascularisation seals high-risk non-culprit lesions and prevents recurrent MI.',
    clinicalReasoning:
      'Stable STEMI (Killip I, NO shock) + 85% non-culprit RCA -> COMPLETE trial -> Class I, Level A complete revascularisation (index or staged within 45 days).',
    clinicalManagementImplications:
      'Plan index or staged PCI of the mid-RCA within 45 days alongside high-intensity statin and DAPT.',
    examinationPearl:
      'Multivessel STEMI contrast: Stable STEMI (NO shock) -> COMPLETE trial = Class I complete revascularisation (index or staged <=45 d, cuts CV death/MI 26%); Cardiogenic shock -> CULPRIT-SHOCK = Class I index culprit-only PCI!',
    commonExaminationTrap:
      'Applying the CULPRIT-SHOCK culprit-only rule to a haemodynamically stable STEMI patient.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-complete', 'trial-culprit-shock'],
    relatedModuleLinks: ['angiography', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0453',
    batchId: 'phase-7a-batch-10',
    title: 'ESC 0 h/1 h high-sensitivity troponin algorithm for suspected NSTE-ACS — rule-out versus observe zone',
    category: 'Acute coronary syndromes',
    subcategory: 'High-sensitivity cardiac troponin rapid diagnostic pathways',
    learningObjective: 'Apply the 2023 ESC ACS Class I 0 h/1 h hs-cTn algorithm accurately, recognising that very early presenters (<3 hours from pain onset) cannot rely on a single 0 h rule-out sample and that "Observe" zone patients require 3-hour repeat hs-cTn and echocardiography.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '55-year-old man presenting to the ED 45 minutes after onset of intermittent retrosternal chest tightness.',
    medicalHistory: 'Hypertension, hyperlipidaemia; chest pain resolved 15 minutes ago; normal 12-lead ECG.',
    clinicalExamination: 'BP 134/80 mmHg, HR 72 bpm, pain-free, normal physical exam.',
    clinicalVignette:
      'A 55-year-old man presents 45 minutes after onset of acute retrosternal chest pain (now resolved) with a completely normal 12-lead ECG. His initial 0-hour high-sensitivity cardiac troponin T (hs-cTnT) is very low at 4 ng/L (<5 ng/L single-sample cut-off). Under the 2023 ESC ACS 0 h/1 h algorithm, can acute myocardial infarction be safely ruled out on this single 0-hour draw alone?',
    investigations: [
      { label: 'Symptom Timing & 0 h hs-cTnT', value: 'Pain onset ONLY 45 minutes ago (<3 hours!); 0 h hs-cTnT 4 ng/L; ECG normal', abnormal: true },
    ],
    options: [
      'Yes — any hs-cTnT below 5 ng/L rules out MI immediately regardless of how recently chest pain started',
      'No — immediately load prasugrel 60 mg and activate emergency primary PCI based on 45-minute history alone',
      'No — discharge home with oral NSAIDs because the 12-lead ECG is normal',
      'No — single-sample 0-hour rule-out is ONLY valid when chest pain onset was >3 hours earlier; because he presented at 45 minutes (<3 h), a mandatory 1-hour repeat hs-cTnT (and serial ECGs) MUST be obtained before rule-out',
      'Yes — substitute CK-MB at 45 minutes because CK-MB rises faster than high-sensitivity troponin',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Under the 2023 ESC ACS guidelines (Class I, Level B), the single-draw 0-hour rule-out ("very low" hs-cTn below the limit of detection, e.g., hs-cTnT <5 ng/L) is STRICTLY validated ONLY when chest pain onset occurred >3 hours before blood sampling ("early presenters" <3 h may not yet have detectable troponin release!). Because this man presented just 45 minutes after symptom onset, a mandatory repeat 1-hour hs-cTnT draw (plus serial ECGs and clinical risk assessment) is required before safe rule-out. (Similarly, CK-MB is obsolete and less sensitive than hs-cTn.)',
    incorrectOptionExplanations: {
      '0': 'Single-sample rule-out fails in very early presenters (<3 hours from onset) due to biological troponin release kinetics.',
      '1': 'With a normal ECG, resolved pain, and low 0 h troponin, immediate primary PCI and prasugrel pre-loading are unindicated.',
      '2': 'A normal initial ECG and 45-minute troponin do not exclude evolving NSTEMI.',
      '4': 'CK-MB is inferior to hs-cTn in both early sensitivity and specificity and is not recommended for routine ACS diagnosis.',
    },
    pathophysiology:
      'Cytosolic troponin release into peripheral venous blood requires ~1–3 hours after cardiomyocyte ischaemic injury to cross analytical detection limits reliably.',
    clinicalReasoning:
      'Pain onset 45 min (<3 h) + very low 0 h hs-cTnT (4 ng/L) -> CANNOT use single-sample rule-out -> obtain mandatory 1-hour repeat hs-cTnT + serial ECGs.',
    clinicalManagementImplications:
      'Always document exact time of symptom onset before applying the 0 h single-sample rule-out pathway.',
    examinationPearl:
      '2023 ESC 0 h/1 h hs-cTn rule: Single-sample 0 h rule-out (very low hs-cTn) requires symptom onset >3 HOURS ago! Presenters <3 h MUST have a mandatory 1-hour repeat hs-cTn!',
    commonExaminationTrap:
      'Discharging an early presenter (<3 h from pain onset) on a single very-low 0-hour high-sensitivity troponin.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2021-chest-pain', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0454',
    batchId: 'phase-7a-batch-10',
    title: 'Triple versus dual antithrombotic therapy in ACS patients with atrial fibrillation — AUGUSTUS trial',
    category: 'Acute coronary syndromes',
    subcategory: 'Antithrombotic management — AF undergoing PCI for ACS',
    learningObjective: 'Apply the AUGUSTUS trial and 2023 ESC ACS / 2024 ESC AF guidelines recommending short triple therapy (<=1 week in-hospital, up to 1 month only if very high stent thrombosis risk) followed by DOAC (apixaban preferred over VKA in AUGUSTUS) plus P2Y12 inhibitor (clopidogrel) up to 12 months, then DOAC monotherapy.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '71-year-old man with persistent atrial fibrillation (CHA2DS2-VA = 4) undergoing uncomplicated PCI of the mid-LCx for NSTEMI.',
    medicalHistory: 'Normal renal function (eGFR 72), no prior major bleed, no complex bifurcation/left main stenting.',
    clinicalExamination: 'BP 126/74 mmHg, HR 70 bpm irregularly irregular, stable post-PCI.',
    clinicalVignette:
      'A 71-year-old man with atrial fibrillation (CHA2DS2-VA = 4, eGFR 72) undergoes uncomplicated single-stent PCI of the mid-LCx for NSTEMI. Based on the 2x2 factorial AUGUSTUS trial and the 2023 ESC ACS / 2024 ESC AF guidelines, what is the default Class I antithrombotic regimen at hospital discharge (after <=1 week of periprocedural triple therapy)?',
    investigations: [
      { label: 'Clinical Risk Profile', value: 'AF (CHA2DS2-VA 4) + uncomplicated mid-LCx DES for NSTEMI; eGFR 72 mL/min/1.73 m²', abnormal: true },
    ],
    options: [
      'Full-dose warfarin plus aspirin plus ticagrelor (triple therapy) for 12 full months',
      'Aspirin plus clopidogrel only (stopping oral anticoagulation completely for 12 months)',
      'Apixaban 5 mg twice daily plus prasugrel 10 mg daily for 12 months',
      'Half-dose apixaban 2.5 mg twice daily plus aspirin monotherapy',
      'Full stroke-prevention DOAC (e.g., apixaban 5 mg twice daily) PLUS clopidogrel 75 mg daily (dropping aspirin at discharge / after <=1 week of triple therapy) for up to 12 months, then DOAC monotherapy indefinitely',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'In the landmark 2x2 factorial AUGUSTUS trial (NEJM 2019, n=4,614 AF patients with ACS/PCI), (1) apixaban significantly reduced major/CRNM bleeding (10.5% vs 14.7%, HR 0.69) and death/hospitalisation compared with warfarin, AND (2) dropping aspirin (dual therapy: OAC + P2Y12 inhibitor, predominantly clopidogrel) significantly reduced major/CRNM bleeding (9.0% vs 16.1%, HR 0.53) without a significant increase in death or ischaemic events. Accordingly, the 2023 ESC ACS and 2024 ESC AF guidelines recommend default triple therapy for ONLY <=1 week (in-hospital, extended to 1 month only if high stent-thrombosis risk outweighs bleeding), followed by DOAC + clopidogrel dual therapy for up to 12 months (6 months if high bleeding risk), then OAC monotherapy indefinitely — while avoiding prasugrel/ticagrelor as part of triple therapy.',
    incorrectOptionExplanations: {
      '0': '12 months of VKA + aspirin + ticagrelor carries prohibitive fatal/intracranial bleeding risk; ticagrelor/prasugrel are avoided in triple therapy.',
      '1': 'DAPT without OAC provides inadequate stroke prevention in AF (ACTIVE-W).',
      '2': 'Prasugrel combined with OAC causes excessive major bleeding; clopidogrel is the default P2Y12 inhibitor with OAC.',
      '3': 'Unindicated off-label dose reduction of apixaban increases ischaemic stroke risk, and aspirin alone is inferior to clopidogrel for stent protection.',
    },
    pathophysiology:
      'Stent thrombosis is primarily platelet-driven (requiring P2Y12 blockade) whereas AF thromboembolism is fibrin/stasis-driven (requiring full-dose OAC); adding long-term aspirin nearly doubles major bleeding without clear net ischaemic benefit.',
    clinicalReasoning:
      'AF + uncomplicated NSTEMI PCI -> AUGUSTUS (2023 ESC ACS Class I) -> <=1 week triple therapy in hospital -> discharge on full-dose DOAC (apixaban 5 mg BD) + clopidogrel 75 mg OD (drop aspirin!) + PPI -> DOAC monotherapy at 12 mo.',
    clinicalManagementImplications:
      'Co-prescribe a PPI (pantoprazole/rabeprazole) for gastroprotection and document clear calendar dates to stop clopidogrel at 12 months.',
    examinationPearl:
      'AF + ACS/PCI (AUGUSTUS): Default = <=1 week triple therapy -> DOAC (full AF dose!) + CLOPIDOGREL (drop aspirin!) for up to 12 mo (6 mo if HBR) -> DOAC monotherapy forever! Avoid prasugrel/ticagrelor in triple therapy!',
    commonExaminationTrap:
      'Continuing triple therapy for 6–12 months or arbitrarily halving the DOAC dose without meeting formal dose-reduction criteria.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-augustus'],
    relatedModuleLinks: ['angiography', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0455',
    batchId: 'phase-7a-batch-10',
    title: 'ISCHEMIA trial — initial conservative versus invasive strategy in stable moderate-to-severe ischaemia (excluding left main)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Revascularisation versus optimal medical therapy in stable CAD',
    learningObjective: 'Interpret the ISCHEMIA trial accurately: in stable CCS patients with moderate-to-severe ischaemia (after CCTA excludes left main >=50% stenosis, LVEF <35%, and unacceptable angina), an initial invasive strategy did NOT reduce CV death/MI over 3.2 years (or 5.7-year all-cause mortality in ISCHEMIA-EXTEND) but significantly improved angina-related quality of life in symptomatic patients.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '65-year-old man with mild stable exertional angina (CCS class I) and moderate anterior ischaemia on stress imaging.',
    medicalHistory: 'Blinded CCTA confirmed significant mid-LAD and OM1 stenoses with NO left main stenosis (<50%); LVEF 60%; eGFR 80; well controlled on aspirin, rosuvastatin 40 mg, bisoprolol, and amlodipine.',
    clinicalExamination: 'BP 122/72 mmHg, HR 60 bpm, comfortable.',
    clinicalVignette:
      'A 65-year-old man with mild infrequent exertional angina (CCS class I, minimal impact on daily life), LVEF 60%, and moderate inducible ischaemia on stress imaging has a coronary CT angiogram confirming 2-vessel CAD (mid-LAD and OM1) and EXCLUDING left main disease. Based on the ISCHEMIA trial (and ISCHEMIA-EXTEND) and 2024 ESC CCS / 2023 AHA/ACC CCD guidelines, what should you advise regarding upfront routine invasive angiography/revascularisation versus continuing optimal medical therapy?',
    investigations: [
      { label: 'CCTA & Echo', value: 'Mid-LAD & OM1 stenosis; LEFT MAIN EXCLUDED (<50%); LVEF 60%; mild angina (CCS I)', abnormal: true },
    ],
    options: [
      'Upfront routine PCI reduces 5-year all-cause mortality by 40% whenever moderate ischaemia is present on stress testing',
      'An initial conservative strategy of optimal guideline-directed medical therapy alone is safe and appropriate here — in ISCHEMIA, routine early invasive revascularisation did NOT reduce overall CV death/MI (or 5.7-year all-cause mortality in ISCHEMIA-EXTEND) once left main disease, LVEF <35%, and refractory angina were excluded, though invasive therapy significantly improves angina symptoms if angina becomes frequent/limiting',
      'CCTA should never be performed before deciding on conservative management because left main disease does not affect prognosis',
      'Stop statin and aspirin therapy if conservative management is selected',
      'Routine invasive revascularisation is contraindicated even if refractory CCS class III angina develops',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In the landmark ISCHEMIA trial (NEJM 2020, n=5,179 stable CAD patients with moderate-to-severe ischaemia after blinded CCTA excluded >=50% left main stenosis, and excluding LVEF <35%, recent ACS, or unacceptable angina), an initial invasive strategy did NOT reduce the primary composite of CV death, MI, or hospitalisation for UA/HF/resuscitated arrest (HR 0.93, p=0.34), nor all-cause mortality at 5.7-year follow-up in ISCHEMIA-EXTEND (though fewer spontaneous MIs occurred at the expense of early procedural MIs, and lower CV mortality was offset by non-CV mortality). Importantly, the invasive strategy produced substantial, durable relief of angina frequency and quality of life in patients with frequent baseline angina. Thus, in minimally symptomatic stable CCS without LM disease or LVEF <=35%, initial OMT is safe and guideline-endorsed, reserving revascularisation for refractory symptoms.',
    incorrectOptionExplanations: {
      '0': 'Neither COURAGE nor ISCHEMIA demonstrated an overall survival advantage for routine upfront PCI in stable CAD without LM disease or LV dysfunction.',
      '2': 'Excluding left main stem >=50% stenosis (via CCTA) was a crucial safety prerequisite in ISCHEMIA because LM disease carries an established prognostic surgical/revascularisation indication.',
      '3': 'Optimal medical therapy (statins, antiplatelets, risk-factor control) is the cornerstone of conservative management.',
      '4': 'Revascularisation is Class I indicated for angina refractory to optimal medical therapy (as confirmed by ISCHEMIA QoL and ORBITA-2).',
    },
    pathophysiology:
      'Aggressive lipid lowering, antithrombotic therapy, and risk-factor modification stabilise diffuse atherosclerotic plaques systemically, whereas focal stenting treats only individual stenoses and carries upfront periprocedural MI risk.',
    clinicalReasoning:
      'Stable CCS + moderate ischaemia + LM excluded + LVEF 60% + mild CCS I angina -> ISCHEMIA trial -> initial OMT is safe (no mortality/MACE penalty); escalate to invasive PCI/CABG if angina becomes refractory.',
    clinicalManagementImplications:
      'Optimise LDL-C (<1.4 mmol/L), BP (120–129 mmHg), antiplatelet, and anti-anginal therapy with structured symptom follow-up.',
    examinationPearl:
      'ISCHEMIA trial key exclusions to remember: Left main >=50% (excluded by CCTA!), LVEF <35%, recent ACS, unacceptable angina! In eligible stable CAD: routine invasive strategy = NO overall death/MI reduction, YES major angina/QoL relief!',
    commonExaminationTrap:
      'Applying ISCHEMIA to a patient with left main stenosis or LVEF <=35%, or claiming invasive PCI prolongs survival in asymptomatic/mildly symptomatic 2-vessel CCS.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-ischemia', 'trial-courage', 'trial-orbita-2'],
    relatedModuleLinks: ['ct', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0456',
    batchId: 'phase-7a-batch-10',
    title: 'Choice of CABG over PCI in diabetic multivessel CAD — FREEDOM trial',
    category: 'Chronic coronary syndromes',
    subcategory: 'Multivessel revascularisation in diabetes mellitus',
    learningObjective: 'Apply the FREEDOM trial and 2024 ESC CCS / 2021 ACC/AHA/SCAI Revascularisation Class I, Level A recommendation favouring CABG (with LIMA-to-LAD) over PCI in diabetic patients with multivessel CAD involving the LAD who are acceptable surgical candidates.',
    difficulty: 'Foundation',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '61-year-old man with type 2 diabetes mellitus and refractory CCS class III angina from diffuse three-vessel CAD.',
    medicalHistory: 'HbA1c 7.8%, eGFR 74 mL/min/1.73 m², LVEF 52%, STS surgical risk score 1.4%, SYNTAX score 28 (diffuse LAD, LCx, and RCA disease).',
    clinicalExamination: 'BP 128/76 mmHg, HR 64 bpm, unremarkable exam.',
    clinicalVignette:
      'A 61-year-old man with type 2 diabetes mellitus, low surgical risk (STS 1.4%), LVEF 52%, and refractory CCS class III angina has diffuse three-vessel coronary artery disease involving the proximal LAD (SYNTAX score 28). Based on the FREEDOM trial and 2024 ESC CCS / ACC/AHA Revascularisation guidelines, which revascularisation modality confers superior survival and freedom from MI?',
    investigations: [
      { label: 'Coronary Anatomy & Surgical Risk', value: 'Diffuse 3-vessel CAD including proximal LAD; SYNTAX 28; Type 2 DM; STS score 1.4%', abnormal: true },
    ],
    options: [
      'Multivessel PCI with drug-eluting stents reduces all-cause mortality compared with CABG in diabetes',
      'Coronary artery bypass grafting (CABG, including LIMA-to-LAD) — Class I, Level A over PCI in diabetic patients with multivessel CAD involving the LAD, reducing all-cause mortality and myocardial infarction in FREEDOM (with modestly higher periprocedural stroke)',
      'Balloon angioplasty without stenting to avoid in-stent restenosis',
      'Hybrid transcatheter aortic valve implantation',
      'Both PCI and CABG have identical 5-year mortality and MI rates in diffuse diabetic 3-vessel CAD',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In the landmark FREEDOM trial (NEJM 2012, n=1,900 diabetic patients with multivessel CAD), CABG significantly outperformed drug-eluting stent PCI for the 5-year composite of all-cause death, non-fatal MI, or stroke (18.7% vs 26.6%, p=0.005), driven by marked reductions in BOTH all-cause mortality (10.9% vs 16.3%, p=0.049) and MI (6.0% vs 13.9%, p<0.001) — a survival advantage sustained at 8-year follow-up (FREEDOM Follow-On), albeit with a higher rate of stroke (5.2% vs 2.4%). Both ESC and ACC/AHA guidelines give CABG a Class I, Level A preference over PCI in surgical-candidate diabetic patients with multivessel CAD involving the LAD.',
    incorrectOptionExplanations: {
      '0': 'FREEDOM demonstrated the exact opposite: CABG significantly lowered all-cause mortality and MI compared with DES PCI in diabetic multivessel CAD.',
      '2': 'Plain old balloon angioplasty has unacceptably high restenosis and recoil rates.',
      '3': 'The patient has coronary artery disease, not aortic stenosis.',
      '4': 'In diabetes with 3-vessel CAD, CABG delivers substantially lower 5- and 8-year mortality and MI than PCI.',
    },
    pathophysiology:
      'Diabetic atherosclerosis is diffuse, rapidly progressive, and lipid-rich; bypass grafts (especially LIMA-to-LAD) provide surgical collateralisation distal to entire vulnerable proximal vessel segments, whereas focal stents leave adjacent diabetic segments prone to new plaque rupture.',
    clinicalReasoning:
      'Type 2 DM + diffuse 3-vessel CAD (SYNTAX 28) + low surgical risk -> FREEDOM trial -> Class I, Level A CABG (with LIMA-to-LAD) over PCI.',
    clinicalManagementImplications:
      'Convene the Heart Team and recommend CABG (preferring arterial conduits including LIMA-to-LAD) alongside SGLT2 inhibitor/GLP-1 RA and intensive LDL-C control.',
    examinationPearl:
      'FREEDOM trial (Diabetes + multivessel CAD): CABG beats DES PCI for all-cause mortality (10.9% vs 16.3%) and MI (6.0% vs 13.9%), with higher stroke (5.2% vs 2.4%) -> Class I, Level A!',
    commonExaminationTrap:
      'Selecting multivessel PCI over CABG in a low-surgical-risk diabetic patient with diffuse 3-vessel CAD.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-freedom', 'trial-syntax'],
    relatedModuleLinks: ['angiography', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0457',
    batchId: 'phase-7a-batch-10',
    title: 'Physiology-guided PCI (FFR / iFR) — FAME, FAME 2, DEFINE-FLAIR, and iFR-SWEDEHEART',
    category: 'Chronic coronary syndromes',
    subcategory: 'Invasive coronary physiology — FFR <=0.80 and iFR <=0.89 thresholds',
    learningObjective: 'Apply validated invasive physiology cut-offs (FFR <=0.80 with hyperaemia; iFR/RFR <=0.89 resting non-hyperaemic) proving that deferring PCI in functionally non-significant stenoses (FFR >0.80 / iFR >0.89) is safe while stenting FFR <=0.80 lesions reduces urgent revascularisation.',
    difficulty: 'Advanced',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '64-year-old man with chronic exertional angina and an intermediate 60% mid-LAD stenosis on angiography without prior non-invasive stress imaging.',
    medicalHistory: 'Hypertension, hyperlipidaemia; LVEF 60%; single intermediate mid-LAD stenosis.',
    clinicalExamination: 'BP 126/74 mmHg, HR 64 bpm.',
    clinicalVignette:
      'A 64-year-old man with chronic coronary syndrome undergoes coronary angiography showing a visually intermediate 60% mid-LAD stenosis without prior documented ischaemia. Pressure-wire physiological assessment yields a resting instantaneous wave-free ratio (iFR) of 0.94 and a hyperaemic fractional flow reserve (FFR) with IV adenosine of 0.87. Based on FAME, FAME 2, DEFINE-FLAIR, and iFR-SWEDEHEART, what is the Class I management?',
    investigations: [
      { label: 'Coronary Physiology', value: 'Mid-LAD 60% visual stenosis; resting iFR 0.94 (>0.89); hyperaemic FFR 0.87 (>0.80)', abnormal: false },
    ],
    options: [
      'Proceed immediately with DES implantation because any >50% visual LAD stenosis causes ischaemia',
      'Defer PCI and treat with optimal guideline-directed medical therapy — because both iFR (0.94 > 0.89) and FFR (0.87 > 0.80) exclude flow-limiting epicardial ischaemia, and deferring PCI in FFR >0.80 / iFR >0.89 lesions avoids unnecessary stent risk with excellent outcomes',
      'Repeat FFR with high-dose atropine because adenosine invalidates FFR',
      'Refer for urgent LIMA-to-LAD CABG given the 60% visual appearance',
      'iFR is invalid in the LAD and can only be measured in the right coronary artery',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Visual angiographic estimation of intermediate (40–90%) coronary stenoses correlates poorly with functional ischaemia. Landmark trials (DEFER, FAME, FAME 2, DEFINE-FLAIR, and iFR-SWEDEHEART) established that invasive pressure-wire assessment (FFR <=0.80 during maximal hyperaemia, or non-hyperaemic resting iFR <=0.89) identifies flow-limiting lesions accurately (Class I, Level A in 2024 ESC CCS / 2021 ACC/AHA/SCAI Revascularisation). When FFR is >0.80 (0.87) and iFR is >0.89 (0.94), the lesion is NOT flow-limiting; deferring PCI in favour of OMT produces low annual event rates and avoids stent thrombosis, restenosis, and prolonged DAPT.',
    incorrectOptionExplanations: {
      '0': 'Roughly 40–60% of 50–70% visual stenoses are functionally non-significant (FFR >0.80) and gain no benefit from stenting.',
      '2': 'Adenosine (IV or IC) is the gold-standard vasodilator used to induce maximal hyperaemia for FFR; atropine is not used.',
      '3': 'Bypassing a functionally non-significant LAD stenosis (FFR 0.87) leads to competitive native flow and high early graft failure.',
      '4': 'iFR is validated across all major epicardial territories including the LAD (DEFINE-FLAIR, iFR-SWEDEHEART).',
    },
    pathophysiology:
      'Myocardial ischaemia depends on trans-stenotic pressure loss across the vessel bed rather than 2D luminal diameter percentage alone; preserved distal-to-aortic pressure ratio (FFR >0.80, iFR >0.89) confirms unobstructed hyperaemic flow.',
    clinicalReasoning:
      'Intermediate 60% LAD stenosis + iFR 0.94 (>0.89) + FFR 0.87 (>0.80) = functionally NON-significant -> DEFER PCI + treat with OMT (and evaluate for microvascular/vasospastic causes if angina persists).',
    clinicalManagementImplications:
      'Defer stenting, optimise secondary prevention and anti-anginal medications, and consider coronary function testing (CFR/IMR/ACh) if typical angina persists.',
    examinationPearl:
      'Invasive physiology ischaemia thresholds (Class I): FFR <=0.80 (hyperaemic); iFR/RFR <=0.89 (resting non-hyperaemic; non-inferior to FFR in DEFINE-FLAIR & iFR-SWEDEHEART). Above threshold -> DEFER PCI!',
    commonExaminationTrap:
      'Stenting an intermediate visual stenosis despite negative physiology (FFR 0.87 / iFR 0.94) or reversing the FFR (0.80) and iFR (0.89) cut-offs.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-fame', 'trial-fame-2', 'trial-define-flair', 'trial-ifr-swedeheart'],
    relatedModuleLinks: ['angiography', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0458',
    batchId: 'phase-7a-batch-10',
    title: 'Intravenous iron repletion (ferric carboxymaltose / ferric derisomaltose) in iron-deficient HFrEF/HFmrEF',
    category: 'Heart failure',
    subcategory: 'Comorbidity management — iron deficiency in heart failure',
    learningObjective: 'Apply the 2023 ESC HF Focused Update criteria for iron deficiency in HF (ferritin <100 ng/mL, OR ferritin 100–299 ng/mL with TSAT <20% — EVEN WITHOUT ANAEMIA) and prescribe IV iron (ferric carboxymaltose or ferric derisomaltose, Class I for symptoms/QoL and Class IIa for HF hospitalisation reduction) rather than ineffective oral iron.',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '67-year-old man with stable HFrEF (LVEF 32%, NYHA II–III) on four-pillar GDMT complaining of persistent fatigue and reduced walking distance.',
    medicalHistory: 'Haemoglobin 13.4 g/dL (non-anaemic), serum ferritin 64 ng/mL, transferrin saturation (TSAT) 15%.',
    clinicalExamination: 'BP 116/72 mmHg, HR 64 bpm, euvolaemic.',
    clinicalVignette:
      'A 67-year-old man with HFrEF (LVEF 32%, NYHA class II–III) on full four-pillar GDMT reports persistent exertional fatigue. Laboratory tests show haemoglobin 13.4 g/dL (normal, NO anaemia), serum ferritin 64 ng/mL, and transferrin saturation (TSAT) 15%. Under the 2023 ESC Heart Failure Focused Update, what is the recommended management of his iron status?',
    investigations: [
      { label: 'Iron Studies & FBC', value: 'Hb 13.4 g/dL (normal); Ferritin 64 ng/mL (<100); TSAT 15% (<20%)', abnormal: true },
    ],
    options: [
      'No iron therapy is indicated because his haemoglobin is normal (13.4 g/dL)',
      'Prescribe oral ferrous sulphate 200 mg three times daily for 6 months',
      'Administer erythropoietin-stimulating agent (darbepoetin alfa) to raise haemoglobin above 15 g/dL',
      'Administer intravenous iron supplementation (ferric carboxymaltose or ferric derisomaltose — Class I, Level A to improve symptoms and quality of life, and Class IIa to reduce HF hospitalisations, regardless of anaemia) while investigating any reversible cause of iron deficiency',
      'Transfuse 2 units of packed red blood cells',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Iron is essential for skeletal and cardiac mitochondrial oxidative phosphorylation independent of haemoglobin synthesis. In heart failure, iron deficiency is defined as serum ferritin <100 ng/mL, OR ferritin 100–299 ng/mL with TSAT <20% — REGARDLESS of anaemia. Because chronic inflammation elevates hepcidin and blocks gut iron absorption, oral iron failed to improve exercise capacity in IRONOUT HF. Under the 2023 ESC HF Focused Update, IV iron (ferric carboxymaltose or ferric derisomaltose) is Class I, Level A to alleviate symptoms and improve quality of life and Class IIa, Level A to reduce HF hospitalisations in symptomatic HFrEF/HFmrEF.',
    incorrectOptionExplanations: {
      '0': 'IV iron improves symptoms, 6-minute walk distance, and HF hospitalisations in iron-deficient HFrEF EVEN WHEN HAEMOGLOBIN IS COMPLETELY NORMAL.',
      '1': 'Oral iron is poorly absorbed in HF (hepcidin-mediated gut blockade) and failed to improve peak VO2 in IRONOUT HF.',
      '2': 'Erythropoietin-stimulating agents (darbepoetin in RED-HF) did NOT reduce mortality/HF events and significantly increased thromboembolic strokes (Class III Harm).',
      '4': 'Red blood cell transfusion is unindicated at Hb 13.4 g/dL and risks volume overload.',
    },
    pathophysiology:
      'Systemic HF inflammation upregulates hepatic hepcidin, blocking ferroportin-mediated duodenal iron absorption and trapping iron in macrophages, starving cardiomyocyte mitochondria of iron cofactors.',
    clinicalReasoning:
      'HFrEF + Ferritin 64 (<100) + TSAT 15% (<20%) despite normal Hb 13.4 -> iron deficiency -> IV ferric carboxymaltose or ferric derisomaltose (2023 ESC Class I QoL / Class IIa HF hospitalisation; NOT oral iron, NOT ESA!).',
    clinicalManagementImplications:
      'Administer IV ferric carboxymaltose or ferric derisomaltose, recheck FBC/iron profile in 3–6 months, and screen for occult GI blood loss if appropriate.',
    examinationPearl:
      'HF Iron Deficiency definition: Ferritin <100 ng/mL OR Ferritin 100–299 + TSAT <20% (EVEN WITHOUT ANAEMIA!). Treat with IV iron (FCM/FDI — Class I QoL, IIa HFH); oral iron fails (IRONOUT HF); ESA is Class III HARM (RED-HF)!',
    commonExaminationTrap:
      'Withholding IV iron because haemoglobin is normal, or prescribing oral ferrous sulphate instead of IV iron.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-R' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0459',
    batchId: 'phase-7a-batch-10',
    title: 'Ivabradine and vericiguat second-line options in worsening HFrEF — SHIFT and VICTORIA trials',
    category: 'Heart failure',
    subcategory: 'Adjunctive HFrEF pharmacotherapy beyond the four pillars',
    learningObjective: 'Distinguish exact eligibility criteria for second-line HFrEF agents: ivabradine requires SINUS RHYTHM with resting HR >=70 bpm despite maximally tolerated beta-blocker (SHIFT), whereas vericiguat (soluble guanylate cyclase stimulator) is indicated after recent worsening HF decompensation in LVEF <45% regardless of sinus rhythm vs AF (VICTORIA).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '66-year-old man with HFrEF (LVEF 29%) in persistent atrial fibrillation (resting HR 76 bpm) recently discharged after IV diuretic hospitalisation.',
    medicalHistory: 'Already on maximally tolerated sacubitril/valsartan, bisoprolol 10 mg, spironolactone 25 mg, dapagliflozin 10 mg; BP 112/68 mmHg, eGFR 48 mL/min/1.73 m², NT-proBNP 3,400 pg/mL.',
    clinicalExamination: 'BP 112/68 mmHg, HR 76 bpm irregularly irregular (AF), euvolaemic.',
    clinicalVignette:
      'A 66-year-old man with HFrEF (LVEF 29%) in PERSISTENT ATRIAL FIBRILLATION (resting HR 76 bpm) was discharged 3 weeks ago after an acute worsening HF hospitalisation despite maximally tolerated four-pillar GDMT (BP 112/68 mmHg, eGFR 48). Considering SHIFT (ivabradine) versus VICTORIA (vericiguat), which adjunctive oral agent is guideline-appropriate here — and why is the other inappropriate?',
    investigations: [
      { label: 'Rhythm & Status', value: 'Persistent AF (HR 76 bpm); LVEF 29%; recent HF hospitalisation 3 wk ago; BP 112/68 mmHg', abnormal: true },
    ],
    options: [
      'Ivabradine 7.5 mg twice daily is preferred because If-channel blockade slows AV nodal conduction in atrial fibrillation',
      'Both ivabradine and vericiguat are contraindicated whenever eGFR is below 60 mL/min/1.73 m²',
      'Vericiguat (soluble guanylate cyclase stimulator, Class IIb per VICTORIA for recent worsening HFrEF with LVEF <45% regardless of AF) is eligible, whereas ivabradine is INEFFECTIVE and NOT indicated because ivabradine selectively inhibits the sinoatrial node If current and ONLY works in SINUS RHYTHM (HR >=70 bpm)',
      'Replace sacubitril/valsartan with vericiguat because co-administration is contraindicated',
      'Start diltiazem 240 mg daily to slow his ventricular rate in HFrEF',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Ivabradine selectively blocks the funny current (If) in the SINOATRIAL NODE — it has NO effect on the AV node and therefore CANNOT lower heart rate in atrial fibrillation (SHIFT required strict sinus rhythm with HR >=70 bpm despite maximal beta-blocker). Conversely, in VICTORIA (NEJM 2020), the oral soluble guanylate cyclase (sGC) stimulator vericiguat reduced the primary composite of CV death or first HF hospitalisation by 10% (HR 0.90, absolute risk reduction 4.2/100 patient-years) in high-risk HFrEF (LVEF <45%) with a recent worsening HF event (hospitalisation <6 mo or IV diuretics <3 mo), working equally in sinus rhythm or AF and down to eGFR 15 mL/min/1.73 m² (avoid co-administration with PDE-5 inhibitors or long-acting nitrates due to hypotension).',
    incorrectOptionExplanations: {
      '0': 'Ivabradine acts exclusively on sinoatrial node If channels and has zero AV nodal rate-controlling effect in AF (and slightly increases AF incidence).',
      '1': 'Vericiguat was studied and approved down to eGFR 15 mL/min/1.73 m² in VICTORIA.',
      '3': 'Vericiguat is ADDED ON TOP OF four-pillar GDMT including ARNI (contraindicated with PDE-5 inhibitors/long-acting nitrates, NOT ARNI).',
      '4': 'Non-dihydropyridine CCBs (diltiazem/verapamil) are negative inotropes and Class III contraindicated in HFrEF.',
    },
    pathophysiology:
      'Oxidative stress impairs nitric oxide–sGC–cGMP signalling in failing myocardium; vericiguat directly stimulates sGC independently of NO to restore myocardial/vascular cGMP, whereas ivabradine exclusively slows SA-node phase 4 diastolic depolarisation.',
    clinicalReasoning:
      'HFrEF (LVEF 29%) + recent worsening HF + PERSISTENT AF -> ivabradine is useless in AF (SA node only!) -> vericiguat (VICTORIA, Class IIb) is the eligible add-on!',
    clinicalManagementImplications:
      'Confirm no concurrent PDE-5 inhibitor or long-acting nitrate, initiate vericiguat 2.5 mg daily titrating to 10 mg, and optimise AF rate/rhythm strategy.',
    examinationPearl:
      'SHIFT (Ivabradine): ONLY works in SINUS RHYTHM (SA node If channel, HR >=70 bpm despite max BB)! VICTORIA (Vericiguat): Recent worsening HFrEF (<45%) in SR OR AF (down to eGFR 15; avoid PDE-5i/long-acting nitrates)!',
    commonExaminationTrap:
      'Prescribing ivabradine to a patient in atrial fibrillation, or prescribing diltiazem in HFrEF.',
    guidelineIds: [
      { id: 'esc-2021-hf', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-victoria', 'trial-shift'],
    relatedModuleLinks: ['trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0460',
    batchId: 'phase-7a-batch-10',
    title: 'Anderson-Fabry cardiomyopathy — X-linked alpha-galactosidase A deficiency, low native T1 on CMR, and enzyme/chaperone therapy',
    category: 'Cardiomyopathies',
    subcategory: 'Infiltrative/storage HCM phenocopies — Fabry disease',
    learningObjective: 'Recognise Anderson-Fabry disease (unexplained concentric LVH with short PR interval, angiokeratomas/acroparesthesias/proteinuria, uniquely LOW myocardial native T1 on CMR with basal inferolateral LGE), diagnose via alpha-galactosidase A assay (males) and GLA genetic sequencing (mandatory in females), and treat with enzyme replacement or migalastat.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '46-year-old man with unexplained concentric LV hypertrophy (16 mm), mild proteinuria, tinnitus, and childhood burning hand/foot pain.',
    medicalHistory: 'Mother died of stroke at age 58; resting ECG shows voltage LVH with a SHORT PR interval (108 ms) without delta waves.',
    clinicalExamination: 'BP 126/74 mmHg, HR 62 bpm, tiny dark-red macular angiokeratomas in the bathing-trunk distribution.',
    clinicalVignette:
      'A 46-year-old man with unexplained concentric LVH (16 mm), mild albuminuria, bathing-trunk angiokeratomas, and a short PR interval (108 ms, no delta wave) undergoes cardiac MRI. CMR reveals markedly REDUCED global myocardial native T1 relaxation time (880 ms at 1.5 T; normal ~950–1,030 ms) alongside focal mid-wall late gadolinium enhancement in the basal inferolateral wall. Which underlying diagnosis and confirmatory diagnostic approach are correct?',
    investigations: [
      { label: 'Cardiac MRI', value: 'Concentric LVH 16 mm; LOW native T1 (880 ms at 1.5 T); focal basal inferolateral mid-wall LGE', abnormal: true },
      { label: 'ECG & Urine', value: 'LVH + short PR (108 ms, no delta wave); urine ACR 18 mg/mmol', abnormal: true },
    ],
    options: [
      'Cardiac amyloidosis — confirm with Tc-99m PYP scan because amyloid causes markedly low native T1',
      'Sarcomeric MYBPC3 hypertrophic cardiomyopathy — native T1 is always below 900 ms in sarcomeric HCM',
      'Hypertensive heart disease alone — initiate hydrochlorothiazide and discharge',
      'Anderson-Fabry disease (X-linked lysosomal alpha-galactosidase A deficiency causing glycosphingolipid accumulation, uniquely lowering myocardial native T1 with characteristic basal inferolateral LGE) — confirm with leukocyte alpha-galactosidase A enzyme activity plus GLA gene sequencing (and note genetic testing is mandatory in female relatives because enzyme activity can be normal in heterozygous women!)',
      'Danon disease (LAMP2) — treat with enzyme replacement therapy using recombinant alpha-galactosidase A',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Anderson-Fabry disease is an X-linked lysosomal storage disorder caused by GLA mutations leading to alpha-galactosidase A deficiency and intracellular accumulation of glycosphingolipids (Gb3). Classic red flags in an HCM phenocopy: concentric LVH, short PR interval (early accelerated conduction without pre-excitation, progressing later to AV block), acroparesthesias, angiokeratomas, cornea verticillata, hypohidrosis, proteinuria/CKD, and cryptogenic stroke. On CMR, intracellular lipid (Gb3) uniquely LOWERS myocardial native T1 (virtually the only LVH phenocopy with LOW native T1 — whereas amyloidosis and sarcomeric HCM ELEVATE native T1!), with hallmark basal inferolateral mid-wall LGE (where pseudonormalisation of T1 occurs as fibrosis replaces lipid). In males, enzyme activity is very low (<5%); in heterozygous females, random X-inactivation can produce normal enzyme levels, making GLA genetic testing mandatory. Early diagnosis enables disease-modifying enzyme replacement therapy (agalsidase alfa/beta) or oral chaperone therapy (migalastat for amenable mutations).',
    incorrectOptionExplanations: {
      '0': 'Cardiac amyloidosis causes markedly ELEVATED (high) native T1 and high ECV (>40%), NEVER low native T1.',
      '1': 'Sarcomeric HCM displays normal or mildly elevated native T1 (due to fibrosis), not low T1.',
      '2': 'Normotensive patient with angiokeratomas, short PR, proteinuria, and low native T1 points unmistakably to Fabry disease.',
      '4': 'Danon disease causes extreme LVH with true WPW pre-excitation and skeletal myopathy/cognitive impairment and does NOT respond to alpha-galactosidase A replacement.',
    },
    pathophysiology:
      'Intracellular lysosomal sphingolipid (Gb3) accumulation shortens myocardial longitudinal relaxation time (low native T1) and triggers secondary chronic inflammation and focal basal inferolateral replacement fibrosis.',
    clinicalReasoning:
      'Concentric LVH + angiokeratomas + proteinuria + short PR + LOW native T1 on CMR + basal inferolateral LGE = Anderson-Fabry disease -> enzyme assay + GLA genetics (mandatory in women!) -> ERT or migalastat.',
    clinicalManagementImplications:
      'Confirm GLA mutation, assess renal/neurological involvement, initiate ERT or migalastat before advanced myocardial fibrosis develops, and perform X-linked family cascade screening.',
    examinationPearl:
      'CMR Native T1 discriminator for LVH: LOW native T1 (+ basal inferolateral LGE + short PR) = ANDERSON-FABRY DISEASE (only other cause of low T1 is iron overload)! HIGH native T1 + high ECV = Amyloidosis! Remember: GLA genetics is MANDATORY in women!',
    commonExaminationTrap:
      'Relying on alpha-galactosidase A enzyme activity alone to exclude Fabry disease in female relatives, or confusing low native T1 (Fabry) with high native T1 (amyloidosis).',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'scmr-eacvi-2017-mapping-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0461',
    batchId: 'phase-7a-batch-10',
    title: 'Arrhythmogenic right ventricular cardiomyopathy (ARVC) — exercise restriction, epsilon waves, and desmosomal genetics',
    category: 'Cardiomyopathies',
    subcategory: 'Arrhythmogenic cardiomyopathy — diagnosis and exercise restriction',
    learningObjective: 'Recognise ARVC (T-wave inversions V1–V3 beyond age 14, epsilon waves, LBBB-morphology VT, fibrofatty RV replacement, PKP2/DSP/DSG2 mutations) and enforce Class I restriction from high-intensity/endurance competitive sports because exercise accelerates desmosomal mechanical breakdown and sudden arrhythmic death.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '26-year-old competitive endurance cyclist presenting with exertional presyncope and sustained LBBB-morphology VT (superior axis).',
    medicalHistory: 'No coronary risk factors; baseline ECG shows deep T-wave inversions in V1–V4 and a distinct terminal notch (epsilon wave) in V1–V2.',
    clinicalExamination: 'BP 118/72 mmHg, HR 58 bpm, normal physical exam.',
    clinicalVignette:
      'A 26-year-old competitive endurance cyclist is diagnosed with definite arrhythmogenic right ventricular cardiomyopathy (ARVC) due to a pathogenic PKP2 (plakophilin-2) desmosomal mutation after presenting with sustained LBBB-morphology VT (superior axis), T-wave inversions V1–V4, epsilon waves, and RV regional dyskinesia with RVEF 36% on CMR. Alongside ICD implantation and beta-blocker therapy, what is the Class I lifestyle prescription regarding his competitive cycling?',
    investigations: [
      { label: 'ECG & CMR', value: 'TWI V1–V4, epsilon wave V1–V2, sustained LBBB-VT; CMR RVEF 36% with RV free-wall dyskinesia', abnormal: true },
      { label: 'Genetics', value: 'Pathogenic PKP2 (plakophilin-2) desmosomal mutation', abnormal: true },
    ],
    options: [
      'Continue unlimited competitive endurance cycling once the ICD is implanted because the ICD halts structural RV progression',
      'Switch from cycling to competitive marathon running as a safer alternative',
      'Abstain strictly from high-intensity and competitive endurance sports (Class I / III Harm — limiting activity to low-to-moderate recreational exercise only) because vigorous endurance exercise dramatically accelerates mechanical desmosomal disruption, RV dilatation/failure, and life-threatening ventricular arrhythmias (even in genotype-positive phenotype-negative carriers!)',
      'Stop beta-blockers so exercise heart rate can peak naturally',
      'Perform prophylactic tricuspid valve replacement to allow safe return to elite racing',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In ARVC (most commonly caused by desmosomal gene mutations such as PKP2, DSG2, DSC2, JUP, or DSP), high-intensity endurance exercise markedly elevates RV wall stress (disproportionately more than LV stress), accelerating cell-to-cell desmosomal detachment, cardiomyocyte apoptosis, fibrofatty replacement, RV failure, and malignant VT/VF — an ICD rescues from individual arrests but NEVER stops structural progression or prevents painful/lethal electrical storm. Consequently, the 2023 ESC Cardiomyopathy and 2020 ESC Sports Cardiology guidelines assign a Class III (NOT recommended / strict restriction) against high-intensity and competitive sports in ARVC (and even recommend limiting vigorous endurance exercise in genotype-positive, phenotype-negative desmosomal mutation carriers!).',
    incorrectOptionExplanations: {
      '0': 'An ICD treats ventricular arrhythmias once they occur, but ongoing endurance training accelerates RV failure and provokes recurrent ICD shocks/VT storm.',
      '1': 'Marathon running imposes extreme sustained RV wall stress and is equally hazardous in ARVC.',
      '3': 'Beta-blockers (e.g., metoprolol, bisoprolol, or sotalol/flecanide-beta-blocker combinations under EP guidance) are a cornerstone antiarrhythmic therapy in ARVC.',
      '4': 'Tricuspid valve surgery has no role in preventing desmosomal RV myocyte injury.',
    },
    pathophysiology:
      'Endurance exercise elevates pulmonary arterial pressures and RV systolic wall tension disproportionately, shearing weakened mutant desmosomal intercalated discs and driving accelerated fibrofatty RV scarring.',
    clinicalReasoning:
      'PKP2-positive ARVC + sustained LBBB-VT + RVEF 36% -> secondary-prevention ICD + beta-blocker + STRICT RESTRICTION from high-intensity/competitive endurance sports (2023 ESC Cardiomyopathies / 2020 ESC Sports).',
    clinicalManagementImplications:
      'Implant secondary-prevention ICD, start beta-blocker, counsel strictly against competitive/vigorous endurance sports, and offer cascade PKP2 genetic screening + exercise counselling for relatives.',
    examinationPearl:
      'ARVC (PKP2/desmosomal): Classic ECG = TWI V1–V3 + epsilon wave + LBBB-morphology VT! High-intensity endurance exercise directly accelerates RV failure and VT/VF -> STRICTLY RESTRICTED (even in genotype-positive, phenotype-negative carriers)!',
    commonExaminationTrap:
      'Allowing return to competitive endurance sport after ICD implantation in ARVC.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
      { id: 'esc-2020-sports-cardiology', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0462',
    batchId: 'phase-7a-batch-10',
    title: 'Takotsubo (stress) cardiomyopathy — LVOT obstruction recognition and avoidance of inotropes',
    category: 'Cardiomyopathies',
    subcategory: 'Takotsubo syndrome — acute haemodynamic management of shock with LVOTO',
    learningObjective: 'Recognise that ~15–25% of acute Takotsubo cardiomyopathy patients with cardiogenic shock have severe dynamic LVOT obstruction (hyperkinetic basal segments + SAM + MR), in whom catecholamine inotropes (dobutamine/adrenaline) worsen shock and short-acting beta-blockers (esmolol) + cautious fluids + pure alpha-agonist (phenylephrine) are required.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '70-year-old woman presenting with acute chest pain, anterior ST elevation, and sudden hypotension (BP 78/48 mmHg) after her husband\'s unexpected death.',
    medicalHistory: 'Emergency coronary angiogram showed completely normal coronary arteries; left ventriculography showed classic apical ballooning with hypercontractile basal segments.',
    clinicalExamination: 'BP 78/48 mmHg, HR 116 bpm, new loud grade 3/6 harsh systolic murmur at left sternal edge.',
    clinicalVignette:
      'A 70-year-old woman develops acute hypotension (BP 78/48 mmHg, HR 116 bpm) and a new grade 3/6 systolic murmur 6 hours after admission for classic apical-ballooning Takotsubo cardiomyopathy (normal coronaries). Urgent bedside TTE reveals hyperkinetic basal segments, systolic anterior motion (SAM) of the mitral leaflet, moderate-to-severe MR, and a dynamic resting LVOT gradient of 82 mmHg. What is the MOST appropriate immediate haemodynamic intervention?',
    investigations: [
      { label: 'Bedside TTE', value: 'Apical akinesia + basal hyperkinesia + SAM + dynamic LVOT gradient 82 mmHg', abnormal: true },
      { label: 'Coronary Angiogram', value: 'Unobstructed epicardial coronary arteries', abnormal: false },
    ],
    options: [
      'Start high-dose intravenous dobutamine and adrenaline infusions immediately to boost LV contractility',
      'Insert an intra-aortic balloon pump (IABP) to reduce LV afterload aggressively',
      'Administer intravenous furosemide 80 mg and intravenous nitroglycerin',
      'Discontinue all catecholamine inotropes, administer cautious IV fluid boluses (if no severe pulmonary oedema), consider short-acting IV beta-blocker (esmolol) to reduce basal hypercontractility/SAM and prolong diastolic filling, and use a pure vasoconstrictor (phenylephrine) if vasopressor support is needed (with mechanical circulatory support like VA-ECMO/Impella if refractory)',
      'Perform urgent emergency surgical mitral valve replacement',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Before administering inotropes or IABP to a hypotensive Takotsubo patient, urgent bedside TTE MUST check for dynamic LVOT obstruction (present in ~15–25% of Takotsubo cases due to hypercontractile basal myocardium pulling the anterior mitral leaflet into the LVOT via SAM). In Takotsubo WITH LVOTO (gradient 82 mmHg), catecholamines (dobutamine, adrenaline, noradrenaline) and afterload-reducing IABP/nitrates/diuretics CATASTROPHICALLY WORSEN basal hyperkinesia and LVOT obstruction! Management mirrors obstructive HCM shock: STOP inotropes/diuretics, restore preload cautiously with IV fluids, blunt basal hypercontractility with ultra-short-acting IV beta-blocker (esmolol) if tolerated, increase afterload with pure alpha-1 agonist phenylephrine, and consider MCS (Impella/VA-ECMO) if shock persists.',
    incorrectOptionExplanations: {
      '0': 'Beta-adrenergic catecholamines (dobutamine/adrenaline) worsen basal hyperkinesia, SAM, and LVOT obstruction, and directly drive Takotsubo catecholamine toxicity.',
      '1': 'IABP reduces systolic afterload, which paradoxically worsens dynamic LVOT obstruction and SAM.',
      '2': 'Diuretics and nitrates drop preload/afterload and severely worsen dynamic LVOTO.',
      '4': 'Takotsubo apical ballooning and SAM-related MR typically recover completely within days to weeks once acute haemodynamics are managed properly.',
    },
    pathophysiology:
      'Compensatory basal hypercontractility in apical Takotsubo generates Venturi/drag forces that draw the mitral leaflet into the LVOT (SAM), obstructing cardiac output and worsening secondary MR.',
    clinicalReasoning:
      'Takotsubo + shock + new systolic murmur -> urgent bedside TTE -> LVOT gradient 82 mmHg + SAM -> AVOID dobutamine/IABP/diuretics -> cautious fluids + esmolol + phenylephrine (+/- MCS).',
    clinicalManagementImplications:
      'Always perform immediate bedside echo in hypotensive Takotsubo before starting inotropes, and screen for apical LV thrombus requiring anticoagulation if apical akinesia persists.',
    examinationPearl:
      'Hypotensive Takotsubo rule: ALWAYS echo FIRST for LVOTO/SAM! If LVOTO present: STOP catecholamines & IABP/diuretics -> give cautious fluids + short-acting beta-blocker (esmolol) + pure alpha-agonist (phenylephrine)!',
    commonExaminationTrap:
      'Starting dobutamine or placing an IABP in Takotsubo cardiogenic shock without checking bedside TTE for dynamic LVOT obstruction.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-2017-cardiogenic-shock-statement', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo', 'haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0463',
    batchId: 'phase-7a-batch-10',
    title: 'Cardiac sarcoidosis — FDG-PET/CMR diagnosis, AV block in young adults, and immunosuppression/ICD management',
    category: 'Cardiomyopathies',
    subcategory: 'Inflammatory infiltrative cardiomyopathy — cardiac sarcoidosis',
    learningObjective: 'Suspect cardiac sarcoidosis in adults <60 years presenting with unexplained Mobitz II/complete AV block or ventricular arrhythmias, use CMR (patchy non-ischaemic LGE) plus dietary-prepared 18F-FDG PET (active inflammation) for diagnosis/monitoring, and treat active inflammation with corticosteroids/steroid-sparing immunosuppression plus ICD when pacing is indicated.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '44-year-old man presenting with syncope and unexplained complete heart block without coronary disease.',
    medicalHistory: 'History of mild bilateral hilar lymphadenopathy noted incidentally 2 years ago; normal coronary arteries.',
    clinicalExamination: 'BP 116/70 mmHg, HR 38 bpm (junctional escape), otherwise normal.',
    clinicalVignette:
      'A 44-year-old man with prior bilateral hilar lymphadenopathy presents with syncope and new complete AV block (unobstructed coronaries). Cardiac MRI shows patchy mid-wall/subepicardial LGE in the basal interventricular septum (LVEF 48%), and a fasting high-fat/low-carbohydrate 18F-FDG PET scan demonstrates intense focal basal septal FDG uptake with matching perfusion defect and avid mediastinal lymph nodes (biopsy confirms non-caseating granulomas). Under the 2022 ESC VA/SCD and 2023 ESC Cardiomyopathy guidelines, what is the optimal combined medical and device strategy?',
    investigations: [
      { label: 'CMR & 18F-FDG PET', value: 'Basal septal LGE (LVEF 48%) + intense focal FDG uptake (active cardiac sarcoidosis)', abnormal: true },
      { label: 'Biopsy & ECG', value: 'Mediastinal lymph node non-caseating granulomas; complete AV block', abnormal: true },
    ],
    options: [
      'Implant a dual-chamber pacemaker only and withhold immunosuppression because LVEF is 48%',
      'Start high-dose amiodarone monotherapy and observe without device therapy',
      'Perform immediate catheter ablation of the basal septum before treating active inflammation',
      'Implant a leadless RV pacemaker and prescribe NSAIDs for 2 weeks',
      'Initiate systemic corticosteroid therapy (often with steroid-sparing methotrexate/azathioprine) to suppress active granulomatous myocardial inflammation (monitored by repeat FDG-PET) AND implant an ICD (Class IIa — dual-chamber ICD or CRT-D given high pacing burden, rather than a pacemaker alone!) because any cardiac sarcoidosis patient with a pacing indication for high-grade AV block carries elevated sudden arrhythmic death risk',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Unexplained second-degree Mobitz II or complete AV block in an adult under 60 years is a classic hallmark of cardiac sarcoidosis (accounting for up to ~25–30% of idiopathic young-adult AV block!). Diagnosis integrates CMR (patchy basal septal/subepicardial LGE) and 18F-FDG PET after a strict prolonged high-fat/zero-carbohydrate fast (suppressing physiological myocyte glucose uptake so focal inflammatory granulomas light up). Active FDG-avid myocardial inflammation mandates prompt immunosuppression (prednisolone ~30–40 mg/day, tapering with methotrexate/azathioprine) to halt progression and occasionally recover AV conduction. Critically, under both 2022 ESC VA/SCD and HRS guidelines, cardiac sarcoidosis patients who have an indication for permanent pacing (high-grade AV block) should receive an ICD (dual-chamber ICD or CRT-D if >40% pacing/LV dysfunction) rather than a pacemaker alone (Class IIa) because septal granulomas carry a very high risk of subsequent malignant VT/VF even when LVEF >35%!',
    incorrectOptionExplanations: {
      '0': 'Implanting a simple pacemaker alone leaves the patient unprotected against the high risk of sudden ventricular fibrillation/VT in cardiac sarcoidosis, and active FDG-avid inflammation requires immunosuppression.',
      '1': 'Amiodarone treats neither complete AV block nor active granulomatous inflammation.',
      '2': 'Catheter ablation during active FDG-avid inflammation has high recurrence and is deferred until immunosuppression cools active myocarditis unless electrical storm is refractory.',
      '3': 'NSAIDs do not treat sarcoid granulomas, and a leadless pacemaker provides neither AV synchrony nor defibrillation.',
    },
    pathophysiology:
      'Non-caseating epithelioid granulomas preferentially infiltrate the basal interventricular septum, simultaneously disrupting the His-Purkinje system (AV block) and forming fibrotic re-entry circuits (VT/VF).',
    clinicalReasoning:
      'Age 44 + unexplained complete AV block + basal septal LGE + active FDG-PET uptake + granulomas = active cardiac sarcoidosis -> Immunosuppression (steroids +/- MTX) + ICD/CRT-D (NEVER pacemaker alone!).',
    clinicalManagementImplications:
      'Initiate corticosteroid therapy, implant a transvenous ICD (or CRT-D given expected high RV pacing), exclude latent TB before immunosuppression, and repeat FDG-PET at 3–6 months to assess inflammatory response.',
    examinationPearl:
      'Cardiac Sarcoidosis pearls: (1) Always suspect in unexplained high-grade AV block age <60; (2) Active inflammation = focal FDG-PET (after strict high-fat/no-carb prep) + basal septal LGE; (3) Treat with steroids (+/- MTX); (4) Pacing indication in cardiac sarcoidosis -> IMPLANT AN ICD/CRT-D (Class IIa), NOT a simple pacemaker!',
    commonExaminationTrap:
      'Implanting a standard dual-chamber pacemaker instead of an ICD/CRT-D in cardiac sarcoidosis with complete heart block and LVEF 48%.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['cmr', 'ecg', 'guidelines'],
  }),
];
