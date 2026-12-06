/**
 * Phase 7D — Coronary Angiography & PCI Expansion Batch 03 (Items 29–42 of 70)
 * Topics: ACS & non-atherosclerotic pathology (+2), ACS & cardiogenic shock PCI (+7), PCI result & post-intervention review (+5)
 */

import type { AngioPilotQuestionRecord } from '../../../src/types/angiography.ts';
import { buildAngioExpansionQuestion } from './helpers.ts';

export const ANGIO_EXPANSION_BATCH_03: AngioPilotQuestionRecord[] = [
  buildAngioExpansionQuestion({
    num: 29,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'ACS & non-atherosclerotic pathology',
    subcategory: 'Calcified Nodule ACS',
    difficulty: 'Specialist / Board Examination',
    questionType: 'OCT pathology and PCI strategy',
    diagnosticTitle: 'Eruptive Calcified Nodule as an ACS Culprit on Intracoronary Imaging',
    clinicalVignette:
      'A 78-year-old man on haemodialysis presents with NSTEMI. Angiography shows a heavily calcified, eccentric hazy 85% stenosis at a hinge point in the mid-RCA. OCT reveals a protruding mass with an irregular, disrupted fibrous cap, sharp signal-poor calcific borders with dorsal shadowing, and overlying platelet-rich thrombus. Which ACS culprit pathology is present and what is its prognostic implication after PCI?',
    options: [
      'Eruptive calcified nodule — associated with the highest risk of stent under-expansion, target lesion revascularisation, and recurrent protrusion through stent struts',
      'Superficial plaque erosion — lowest risk of restenosis and requires no lesion preparation',
      'Thin-cap fibroatheroma rupture — easily expands with a single 8 atm semi-compliant balloon',
      'Intramural haematoma (SCAD) — completely resolves with beta-blocker therapy alone',
      'Normal fibrous intimal thickening — benign age-related finding',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Calcified nodules represent ~5% of ACS culprits (typically older patients, CKD/haemodialysis, and high-torsion mid-RCA hinge segments). On OCT they appear as protruding signal-poor/heterogeneous calcific masses with irregular luminal surface and overlying thrombus; they carry higher rates of stent under-expansion, asymmetric recoil, and recurrent nodular protrusion/TLF than plaque rupture or erosion.',
    incorrectOptionExplanations: {
      '0': 'Correct — eruptive calcified nodules cause protruding calcific thrombus at hinge points and carry the highest risk of mechanical stent failure/TLF.',
      '1': 'Plaque erosion shows intact fibrous cap with white thrombus over fibrous/lipid plaque without protruding calcified spicules.',
      '2': 'TCFA rupture displays a signal-poor diffuse lipid pool with a ruptured <65 µm cap rather than sharply delineated protruding calcium.',
      '3': 'Intramural haematoma splits the media without creating a protruding calcified luminal mass.',
      '4': 'Normal intimal thickening is smooth, concentric, and thrombus-free.',
    },
    pathophysiology:
      'Mechanical hinge stress fractures dense calcific sheets into eruptive nodules that break through the overlying intima, triggering luminal thrombosis.',
    clinicalManagementImplications:
      'Dedicated debulking/modification (rotational/orbital atherectomy or IVL) and imaging-guided high-radial-strength DES optimisation are needed, while recognising high long-term surveillance need.',
    examinationPearl:
      'Three OCT ACS culprits: Plaque rupture (~60–65%), Plaque erosion (~25–30%), Calcified nodule (~5%, worst PCI outcomes, CKD/elderly/mid-RCA hinge).',
    commonExaminationTrap:
      'Confusing a heavily protruding calcified nodule with soft red thrombus and attempting aggressive aspiration alone.',
    guidelineIds: ['eapci-2019-intracoronary-imaging-p2', 'esc-2023-acs'],
  }),

  buildAngioExpansionQuestion({
    num: 30,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'ACS & non-atherosclerotic pathology',
    subcategory: 'Coronary Artery Ectasia & Aneurysms',
    difficulty: 'Advanced',
    questionType: 'Angiographic definition and management',
    diagnosticTitle: 'Coronary Artery Aneurysm and Ectasia Presenting with Acute STEMI',
    clinicalVignette:
      'A 62-year-old man with hypertension presents with inferior STEMI. Coronary angiography shows diffuse aneurysmal dilatation (diameter 7.2 mm, >1.5× the normal reference segment) of the entire proximal-to-mid RCA filled with swirling, sluggish TIMI 1 flow and massive thrombus burden, with a focal distal occlusion. What is the defining diameter threshold for a coronary artery aneurysm/ectasia and the key procedural hazard during PCI?',
    options: [
      'Luminal dilatation ≥1.5 times the diameter of an adjacent normal reference segment; major hazards include severe stent malapposition, distal embolisation, and high stent thrombosis risk',
      'Luminal dilatation ≥1.1 times the adjacent segment; routine oversized bare-metal stents are Class I recommended',
      'Luminal dilatation ≥3.0 times the adjacent segment only; anticoagulation is strictly contraindicated',
      'Defined exclusively by Kawasaki disease in childhood; atherosclerosis is never a cause in adults',
      'Treated routinely with high-pressure non-compliant ballooning up to 24 atm inside the aneurysm sac',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Coronary artery aneurysm (focal, <50% of vessel length) and ectasia (diffuse, ≥50% of vessel length) are defined by a vessel diameter ≥1.5 times the adjacent normal coronary segment. Atherosclerosis accounts for ~50% of adult cases. PCI in ectatic vessels carries markedly elevated risks of gross stent malapposition (since DES max out around 5.0–5.5 mm), no-reflow, distal embolisation, and stent thrombosis; prioritising thrombus reduction (aspiration, GP IIb/IIIa bailout) and avoiding stenting inside huge aneurysmal segments whenever flow can be restored safely is crucial.',
    incorrectOptionExplanations: {
      '0': 'Correct — ≥1.5× adjacent reference defines aneurysm/ectasia; gross malapposition and distal embolisation are the primary PCI hazards.',
      '1': 'The diagnostic threshold is ≥1.5× reference diameter, and stenting huge ectatic vessels with BMS carries extreme thrombosis/malapposition risk.',
      '2': 'Giant aneurysms are generally ≥8 mm (or ≥4× reference), whereas standard aneurysms start at ≥1.5×; anticoagulation is often considered in giant aneurysms with sluggish flow.',
      '3': 'Atherosclerosis is the most common aetiology in adults (~50%), ahead of congenital, Kawasaki, and vasculitis.',
      '4': 'Inflating balloons to 24 atm inside a thinned aneurysmal wall risks catastrophic coronary rupture.',
    },
    pathophysiology:
      'Destruction of the tunica media (matrix metalloproteinase activation, atherosclerosis, or vasculitis) causes outward aneurysmal remodelling, sluggish turbulent flow (Virchow’s triad), and spontaneous intraluminal thrombosis.',
    clinicalManagementImplications:
      'When STEMI occurs in a massive ectatic artery without a stentable landing zone, focus on restoring TIMI 3 flow pharmacomechanically and consider oral anticoagulation plus antiplatelet therapy in high-thrombus/giant ectasia.',
    examinationPearl:
      'Coronary aneurysm/ectasia = ≥1.5× adjacent normal segment; diffuse (≥50% vessel length) = ectasia; focal (<50%) = aneurysm.',
    commonExaminationTrap:
      'Deploying a 4.0 mm DES floating freely inside a 7.5 mm ectatic RCA lumen, guaranteeing acute stent thrombosis.',
    guidelineIds: ['esc-2023-acs', 'esc-2024-ccs'],
  }),

  buildAngioExpansionQuestion({
    num: 31,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'ACS & cardiogenic shock PCI',
    subcategory: 'Cardiogenic Shock Revascularisation',
    difficulty: 'Advanced',
    questionType: 'Landmark trial-guided PCI strategy',
    diagnosticTitle: 'Culprit-Only vs Immediate Multivessel PCI in STEMI Cardiogenic Shock (CULPRIT-SHOCK)',
    clinicalVignette:
      'A 70-year-old man presents with acute anterior STEMI complicated by SCAI Stage C cardiogenic shock (BP 78/48 mmHg on norepinephrine, lactate 4.8 mmol/L). Urgent angiography reveals acute TIMI 0 proximal LAD occlusion plus a chronic-appearing 85% proximal RCA stenosis and 75% OM1 stenosis. Based on the CULPRIT-SHOCK trial and ESC 2023 / ACC-AHA 2025 ACS guidelines, what is the recommended immediate revascularisation strategy?',
    options: [
      'Immediate PCI of the culprit proximal LAD lesion ONLY, with staged revascularisation of non-culprit lesions considered later after haemodynamic stabilisation',
      'Immediate single-setting PCI of all three lesions (LAD, RCA, and OM1) during the index shock procedure',
      'Defer LAD PCI and perform emergency three-vessel CABG first',
      'Routine immediate intra-aortic balloon pump insertion followed by immediate multivessel PCI',
      'Systemic fibrinolysis instead of primary PCI because multivessel disease is present',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In the landmark CULPRIT-SHOCK trial, culprit-lesion-only PCI (with option for staged non-culprit PCI) significantly reduced the primary composite of 30-day death or renal replacement therapy (45.9% vs 55.4%, p=0.01) and 30-day all-cause mortality compared with immediate multivessel PCI. Both ESC 2023 and ACC/AHA 2025 guidelines give Class I recommendation to culprit-only index PCI in ACS complicated by cardiogenic shock (and Class III Harm to routine immediate multivessel PCI).',
    incorrectOptionExplanations: {
      '0': 'Correct — culprit-only index PCI with optional staged complete revascularisation is Class I per CULPRIT-SHOCK.',
      '1': 'Immediate multivessel PCI in cardiogenic shock increased 30-day death and renal replacement therapy (Class III Harm).',
      '2': 'Primary PCI of the culprit vessel is faster and preferred over emergency CABG unless anatomy is unsuitable for PCI or mechanical complications exist.',
      '3': 'Routine IABP failed to reduce mortality in IABP-SHOCK II (Class III), and immediate multivessel PCI is harmful.',
      '4': 'Primary PCI is strongly superior to fibrinolysis in STEMI with cardiogenic shock.',
    },
    pathophysiology:
      'Prolonged multivessel PCI during shock exposes a failing myocardium and hypoperfused kidneys to excessive contrast volume, ischaemic balloon inflations, and heightened periprocedural MI.',
    clinicalManagementImplications:
      'Contrast this sharply with HAEMODYNAMICALLY STABLE STEMI with multivessel disease, where complete revascularisation (COMPLETE trial) is Class I recommended!',
    examinationPearl:
      'Stable MVD STEMI = COMPLETE revascularisation (Class I). Shock MVD STEMI = CULPRIT-ONLY index PCI (Class I, CULPRIT-SHOCK).',
    commonExaminationTrap:
      'Applying the COMPLETE trial (stable STEMI) to a cardiogenic shock patient instead of CULPRIT-SHOCK.',
    guidelineIds: ['esc-2023-acs', 'acc-aha-2025-acs'],
    trialReferenceIds: ['trial-culprit-shock'],
  }),

  buildAngioExpansionQuestion({
    num: 32,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'ACS & cardiogenic shock PCI',
    subcategory: 'Stable STEMI Multivessel Revascularisation',
    difficulty: 'Advanced',
    questionType: 'Guideline-directed timing of non-culprit PCI',
    diagnosticTitle: 'Complete Revascularisation in Haemodynamically Stable STEMI (COMPLETE Trial)',
    clinicalVignette:
      'A 63-year-old haemodynamically stable man undergoes uncomplicated primary PCI of an occluded mid-RCA for inferior STEMI (TIMI 3 flow restored). Angiography also reveals a severe 85% proximal LAD stenosis in a 3.25 mm vessel. His renal function is normal and he is pain-free. According to ESC 2023 and ACC/AHA 2025 ACS guidelines, what is the most appropriate management of the non-culprit proximal LAD stenosis?',
    options: [
      'Complete revascularisation of the non-culprit proximal LAD stenosis either during the index procedure or as a staged PCI within 45 days (Class I)',
      'Conservative medical therapy alone unless refractory angina persists at 1 year',
      'Routine physiological deferral without angiography because non-culprit lesions in STEMI never cause recurrent MI',
      'Immediate systemic thrombolysis to dissolve non-culprit plaque',
      'Cancel staged PCI if the patient becomes asymptomatic after RCA stenting',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The COMPLETE trial demonstrated that complete revascularisation of angiographically significant non-culprit lesions (≥70% stenosis, or 50–69% with FFR ≤0.80) in haemodynamically stable STEMI patients significantly reduced cardiovascular death or MI compared with culprit-only PCI, regardless of whether performed during index hospitalisation or staged within 45 days. ESC 2023 ACS guidelines assign Class I (LOE A) to complete revascularisation in stable STEMI (during index PCI or within 45 days).',
    incorrectOptionExplanations: {
      '0': 'Correct — Class I recommendation for complete revascularisation (index or staged within 45 days) in haemodynamically stable STEMI.',
      '1': 'Waiting for refractory angina forfeits the hard-endpoint reduction in CV death/MI proven in COMPLETE.',
      '2': 'Non-culprit vulnerable plaques in STEMI account for a substantial proportion of recurrent MI events.',
      '3': 'Thrombolysis is never used for chronic non-culprit stenoses after successful primary PCI.',
      '4': 'COMPLETE proved benefit in asymptomatic post-culprit-PCI patients as well; symptom resolution does not remove the indication.',
    },
    pathophysiology:
      'Patients with STEMI exhibit pan-coronary vascular inflammation and frequent thin-cap fibroatheromas in non-culprit vessels, predisposing to recurrent plaque rupture if left untreated.',
    clinicalManagementImplications:
      'Notice also ESC 2023 ACS recommends basing non-culprit STEMI PCI on angiographic severity (Class I), as acute STEMI hyperaemia can yield false-negative FFR in non-culprit vessels (FLOWER-MI showed no superiority of FFR over angiography in STEMI).',
    examinationPearl:
      'Stable STEMI + severe non-culprit lesion -> Complete revascularisation (index or ≤45 days, Class I, COMPLETE trial).',
    commonExaminationTrap:
      'Confusing stable STEMI complete revascularisation with cardiogenic shock culprit-only PCI.',
    guidelineIds: ['esc-2023-acs', 'acc-aha-2025-acs'],
  }),

  buildAngioExpansionQuestion({
    num: 33,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'ACS & cardiogenic shock PCI',
    subcategory: 'NSTE-ACS Invasive Timing',
    difficulty: 'Foundation',
    questionType: 'Risk stratification and angiography timing',
    diagnosticTitle: 'Immediate (<2 Hours) vs Early (<24 Hours) Invasive Strategy in NSTE-ACS',
    clinicalVignette:
      'A 66-year-old man presents with NSTEMI (hs-cTnT 420 ng/L, GRACE score 152). Despite intravenous nitroglycerin, dual antiplatelet therapy, and therapeutic heparin, he develops recurrent severe chest pain with new 3 mm transient ST-segment depression in V2–V6 and intermittent non-sustained ventricular tachycardia. According to ESC 2023 ACS guidelines, what is the indicated timing for invasive coronary angiography?',
    options: [
      'Immediate invasive strategy (<2 hours) because refractory angina and life-threatening ventricular arrhythmias are Very High-Risk NSTE-ACS criteria',
      'Early invasive strategy within 24 hours once morning catheterisation lists open',
      'Selective invasive strategy after inpatient stress echocardiography at 72 hours',
      'Delayed angiography after 7 days of medical stabilisation',
      'Outpatient CT coronary angiography in 2 weeks',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'ESC 2023 ACS guidelines mandate an IMMEDIATE invasive strategy (<2 hours, Class I) for Very High-Risk NSTE-ACS: haemodynamic instability/cardiogenic shock, recurrent or refractory chest pain despite medical treatment, life-threatening arrhythmias, mechanical complications of MI, acute heart failure clearly related to NSTE-ACS, or recurrent dynamic ST/T changes (especially intermittent ST elevation).',
    incorrectOptionExplanations: {
      '0': 'Correct — refractory angina + ventricular arrhythmias + dynamic ischaemia place him in Very High-Risk NSTE-ACS (<2 h immediate angiography).',
      '1': 'Early invasive (<24 h) applies to High-Risk NSTE-ACS (confirmed NSTEMI, dynamic ST/T changes, GRACE >140) WITHOUT very-high-risk instability.',
      '2': 'Selective invasive testing applies only to low-risk unstable angina without troponin elevation or high-risk features.',
      '3': 'Delaying 7 days in refractory ischaemia with arrhythmias risks progression to massive infarction or cardiac arrest.',
      '4': 'CCTA is completely inappropriate in unstable NSTEMI with refractory angina.',
    },
    pathophysiology:
      'Refractory ischaemia with dynamic anterior ST depression often reflects critical subtotal left main or proximal LAD occlusion with fluctuating thrombus.',
    clinicalManagementImplications:
      'Do NOT routinely pretreat NSTE-ACS patients with a P2Y12 inhibitor before knowing coronary anatomy if an early invasive strategy (<24 h) is planned (ESC 2023 Class III), to avoid bleeding/CABG delay if urgent surgery is needed.',
    examinationPearl:
      'NSTE-ACS Very High Risk (<2 h) = Shock, Refractory pain, Life-threatening arrhythmia, Mechanical complication, Acute HF, Intermittent ST elevation.',
    commonExaminationTrap:
      'Placing a patient with refractory angina and VT into the routine <24 h bucket solely because the ECG does not show persistent STEMI.',
    guidelineIds: ['esc-2023-acs', 'acc-aha-2025-acs'],
  }),

  buildAngioExpansionQuestion({
    num: 34,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'ACS & cardiogenic shock PCI',
    subcategory: 'Out-of-Hospital Cardiac Arrest (OHCA) Angiography',
    difficulty: 'Advanced',
    questionType: 'Post-arrest angiography timing',
    diagnosticTitle: 'Immediate vs Delayed Angiography After Resuscitated OHCA Without ST Elevation (COACT / TOMAHAWK)',
    clinicalVignette:
      'A 61-year-old man has a witnessed out-of-hospital ventricular fibrillation cardiac arrest and achieves ROSC after 18 minutes. He remains comatose and haemodynamically stable (BP 118/72 mmHg, no vasopressors). His post-ROSC 12-lead ECG shows sinus tachycardia with non-specific T-wave flattening and NO ST-segment elevation, NO new LBBB, and NO posterior STEMI equivalents. Based on COACT, TOMAHAWK, and ESC 2023 ACS guidelines, what is the recommended angiography strategy?',
    options: [
      'Routine immediate coronary angiography is NOT recommended (Class III) over a delayed/selective strategy; prioritise ICU stabilisation, neurological/metabolic evaluation, and delayed angiography if ACS remains likely',
      'Immediate emergency coronary angiography within 60 minutes is Class I mandatory in every resuscitated VF arrest regardless of ECG',
      'Immediate systemic fibrinolysis is Class I recommended prior to CT brain imaging',
      'Routine immediate multivessel PCI of all chronic lesions improves neurological survival',
      'Coronary angiography is permanently contraindicated in comatose survivors',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Both the COACT and TOMAHAWK randomised trials proved that immediate coronary angiography in haemodynamically stable resuscitated OHCA patients WITHOUT ST-segment elevation does not improve 30-day or 90-day survival compared with a delayed/selective strategy (and may delay identification of non-cardiac arrest causes). ESC 2023 ACS guidelines assign Class III (No Benefit) to routine immediate angiography in stable non-ST-elevation OHCA, while keeping Class I immediate angiography for OHCA WITH persistent ST elevation or haemodynamic/electrical instability.',
    incorrectOptionExplanations: {
      '0': 'Correct — COACT and TOMAHAWK led ESC 2023 to recommend AGAINST routine immediate angiography in haemodynamically stable OHCA without ST elevation.',
      '1': 'Immediate angiography is Class I for OHCA with persistent ST-segment elevation (or ongoing shock/electrical storm), NOT routine non-STE stable OHCA.',
      '2': 'Empiric fibrinolysis risks catastrophic intracranial haemorrhage if arrest was secondary to subarachnoid haemorrhage or trauma.',
      '3': 'Immediate multivessel PCI offers no survival advantage in this population.',
      '4': 'Delayed/selective angiography remains appropriate once non-cardiac causes are excluded and neurological prognosis is assessed.',
    },
    pathophysiology:
      'Most post-arrest mortality in comatose OHCA without ST elevation stems from hypoxic-ischaemic brain injury rather than acute occlusive epicardial thrombus.',
    clinicalManagementImplications:
      'Always acquire serial post-ROSC ECGs (and posterior leads) after initial post-defibrillation hyperaemia settles (~10–15 min) to avoid false-positive ST shifts while rapidly identifying true STEMI.',
    examinationPearl:
      'OHCA + STEMI -> Immediate cath (Class I). OHCA + NO STEMI + haemodynamically stable -> Routine immediate cath = Class III (COACT / TOMAHAWK).',
    commonExaminationTrap:
      'Rushing every non-ST-elevation post-ROSC arrest directly to the cath lab before checking for stability, repeat ECG, or non-cardiac causes.',
    guidelineIds: ['esc-2023-acs', 'acc-aha-2025-acs'],
  }),

  buildAngioExpansionQuestion({
    num: 35,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'ACS & cardiogenic shock PCI',
    subcategory: 'Mechanical Circulatory Support in Shock PCI',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Evidence-based MCS selection in STEMI shock',
    diagnosticTitle: 'Microaxial Flow Pump (Impella) vs Routine IABP / VA-ECMO in STEMI Cardiogenic Shock',
    clinicalVignette:
      'A 64-year-old man presents with large anterior STEMI (LVEF 20%, proximal LAD occlusion) in refractory SCAI Stage D cardiogenic shock (BP 76/48 mmHg on high-dose norepinephrine and dobutamine, arterial lactate 5.6 mmol/L, NO out-of-hospital hypoxic brain injury, normal RV function). Which statement accurately reflects contemporary randomised trial evidence (IABP-SHOCK II, ECLS-SHOCK, DanGer Shock) regarding mechanical circulatory support in STEMI cardiogenic shock?',
    options: [
      'Routine IABP (IABP-SHOCK II) and routine VA-ECMO (ECLS-SHOCK) did NOT reduce mortality, whereas in selected STEMI shock patients without anoxic brain injury (DanGer Shock), a microaxial flow pump (Impella CP) reduced 180-day mortality despite higher bleeding/limb ischaemia/RRT rates',
      'Routine IABP is Class I recommended because IABP-SHOCK II showed a 25% mortality reduction',
      'Routine upfront VA-ECMO is Class I recommended in all STEMI shock patients based on ECLS-SHOCK',
      'Microaxial flow pumps carry zero risk of vascular complications, haemolysis, or acute kidney injury',
      'Inotropic escalation with three high-dose catecholamines is proven superior to LV unloading',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'IABP-SHOCK II established that routine IABP does not lower mortality in infarct-related cardiogenic shock (ESC Class III). ECLS-SHOCK similarly showed routine upfront VA-ECMO did not reduce 30-day mortality while increasing moderate/severe bleeding and peripheral vascular complications. By contrast, DanGer Shock (2024) demonstrated a significant reduction in 180-day all-cause mortality (45.8% vs 58.5%, HR 0.74) with a microaxial flow pump (Impella CP) in carefully selected STEMI shock patients without comatose OHCA, at the cost of significantly higher bleeding, limb ischaemia, sepsis, and RRT — reflected in ACC/AHA 2025 ACS (Class IIa) updates.',
    incorrectOptionExplanations: {
      '0': 'Correct — accurately synthesises IABP-SHOCK II (neutral), ECLS-SHOCK (neutral), and DanGer Shock (180-day mortality reduction in selected non-comatose STEMI shock with higher complication risk).',
      '1': 'IABP-SHOCK II was completely neutral for 30-day and long-term mortality (Class III for routine use; IABP reserved for mechanical complications like VSR/papillary muscle rupture).',
      '2': 'ECLS-SHOCK showed no 30-day mortality benefit with routine VA-ECMO.',
      '3': 'DanGer Shock documented substantially higher severe bleeding, limb ischaemia, haemolysis, and renal replacement therapy with Impella CP.',
      '4': 'Escalating high-dose catecholamines increases myocardial oxygen demand and arrhythmias and correlates with higher mortality.',
    },
    pathophysiology:
      'A transvalvular microaxial flow pump directly unloads the LV (reducing LV end-diastolic pressure, wall stress, and myocardial oxygen consumption) while augmenting systemic arterial perfusion, unlike VA-ECMO which increases LV afterload.',
    clinicalManagementImplications:
      'Careful patient selection (excluding prolonged comatose arrest/anoxic brain injury, severe RV failure, LV thrombus, or severe aortic regurgitation) and meticulous large-bore vascular access/anticoagulation management are mandatory.',
    examinationPearl:
      'Shock MCS Trials: IABP-SHOCK II (neutral) | ECLS-SHOCK (neutral) | DanGer Shock (Impella CP positive for 180-day mortality in selected STEMI shock, higher bleeding/RRT).',
    commonExaminationTrap:
      'Selecting routine IABP as Class I for AMI cardiogenic shock without mechanical complications.',
    guidelineIds: ['acc-aha-2025-acs', 'esc-2023-acs'],
  }),

  buildAngioExpansionQuestion({
    num: 36,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'ACS & cardiogenic shock PCI',
    subcategory: 'Reperfusion Timing & Pharmaco-Invasive Strategy',
    difficulty: 'Foundation',
    questionType: 'STEMI reperfusion system-of-care thresholds',
    diagnosticTitle: 'Primary PCI Time Threshold (120 Minutes) and Post-Fibrinolysis Angiography Window',
    clinicalVignette:
      'A 57-year-old man presents to a rural non-PCI hospital 90 minutes after acute anterior STEMI onset. Inter-hospital transfer to the nearest primary PCI centre will take an estimated 155 minutes from STEMI diagnosis to wire crossing. He has no contraindications to fibrinolysis. According to ESC 2023 and ACC/AHA 2025 ACS guidelines, what is the optimal reperfusion strategy and subsequent angiography window?',
    options: [
      'Administer immediate fibrinolysis (within 10 min of diagnosis), transfer immediately to a PCI centre, and perform routine angiography/PCI within 2–24 hours if reperfusion succeeds (or immediate rescue PCI if fibrinolysis fails)',
      'Withhold fibrinolysis and transfer for primary PCI even though expected diagnosis-to-wire time is 155 minutes',
      'Administer fibrinolysis and discharge without angiography if ST segments resolve by >50%',
      'Perform routine immediate PCI within 30 minutes of successful fibrinolysis in all stable patients',
      'Treat with heparin and aspirin alone without fibrinolysis or transfer',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'When expected time from STEMI diagnosis to primary PCI wire crossing exceeds 120 minutes, immediate fibrinolysis (target ≤10 min) followed by immediate transfer to a PCI-capable centre (pharmaco-invasive strategy) is Class I recommended. Perform immediate rescue PCI if ST-segment resolution is <50% at 60–90 minutes or ischaemia/instability persists; if fibrinolysis succeeds, perform routine angiography and PCI of the infarct artery within 2–24 hours (Class I).',
    incorrectOptionExplanations: {
      '0': 'Correct — >120 min expected PCI delay triggers immediate fibrinolysis + transfer + 2–24 h routine angiography (or immediate rescue PCI if failed).',
      '1': 'Delaying reperfusion beyond 120 minutes forfeits early myocardial salvage compared with immediate fibrinolysis.',
      '2': 'Skipping angiography after successful fibrinolysis carries high re-occlusion and recurrent MI rates.',
      '3': 'Routine immediate ("facilitated") PCI <2 h after successful lysis increases bleeding/thrombotic complications compared with the 2–24 h window.',
      '4': 'Reperfusion therapy is mandatory in acute STEMI presenting within 12 hours.',
    },
    pathophysiology:
      'Myocardial necrosis progresses as a transmural wavefront within the first 2–3 hours; fibrin-specific lysis opens the artery early while delayed 2–24 h PCI stabilises the ruptured residual plaque.',
    clinicalManagementImplications:
      'Remember to use clopidogrel (NOT prasugrel or ticagrelor) as the initial P2Y12 inhibitor alongside aspirin and enoxaparin/UFH during fibrinolysis (and half-dose tenecteplase in patients ≥75 years per STREAM).',
    examinationPearl:
      'STEMI time rules: Diagnosis-to-wire ≤120 min -> Primary PCI; >120 min -> Lysis ≤10 min + transfer -> Failed (<50% ST resolution at 60–90 min) = Rescue PCI; Successful = Routine PCI in 2–24 hours.',
    commonExaminationTrap:
      'Giving ticagrelor or prasugrel simultaneously with acute fibrinolytic therapy instead of clopidogrel.',
    guidelineIds: ['esc-2023-acs', 'acc-aha-2025-acs'],
  }),

  buildAngioExpansionQuestion({
    num: 37,
    angioDomain: 'guideline_pci_management',
    angioCurriculumCategory: 'ACS & cardiogenic shock PCI',
    subcategory: 'Late-Presenting Occluded Infarct Artery',
    difficulty: 'Advanced',
    questionType: 'Evidence-based STEMI revascularisation (OAT Trial)',
    diagnosticTitle: 'Routine PCI of a Totally Occluded Infarct Artery >48 Hours After STEMI (OAT Trial)',
    clinicalVignette:
      'A 64-year-old man presents 4 days after an unrecognised inferior myocardial infarction with Q waves in II, III, and aVF. He is completely asymptomatic, haemodynamically stable, free of heart failure or ventricular arrhythmias, and has no inducible ischaemia on stress imaging. Angiography shows an isolated totally occluded (TIMI 0) mid-RCA. Based on the OAT trial and ESC 2023 ACS guidelines, what is the recommendation regarding routine PCI of this occluded artery?',
    options: [
      'Routine PCI of a totally occluded infarct-related artery >48 hours after STEMI onset in asymptomatic stable patients without ongoing ischaemia is NOT recommended (Class III)',
      'Routine PCI is Class I recommended regardless of symptoms to preserve late LV remodelling',
      'Immediate systemic fibrinolysis is Class I indicated at 96 hours post-MI',
      'Emergency CABG is indicated for isolated stable late-presenting single-vessel RCA occlusion',
      'Routine PCI is Class IIa recommended solely to discontinue beta-blockers',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The Occluded Artery Trial (OAT) showed that routine PCI of a persistently occluded infarct-related artery 3–28 days after MI in stable, asymptomatic patients did not reduce death, reinfarction, or NYHA IV heart failure and showed a trend toward excess reinfarction. ESC 2023 ACS guidelines assign Class III (No Benefit) to routine PCI of an occluded IRA >48 hours post-STEMI in asymptomatic patients without recurrent ischaemia or haemodynamic/electrical instability.',
    incorrectOptionExplanations: {
      '0': 'Correct — OAT trial established Class III (No Benefit) for routine PCI of a stable, asymptomatic totally occluded IRA >48 h after STEMI onset.',
      '1': 'OAT disproved the "late open artery hypothesis" for clinical outcomes in stable asymptomatic patients.',
      '2': 'Fibrinolysis >12–24 hours after STEMI onset provides no benefit and causes major bleeding/myocardial rupture risk.',
      '3': 'Isolated late single-vessel RCA occlusion has no surgical survival indication.',
      '4': 'Guideline-directed post-MI medical therapy remains mandatory irrespective of PCI.',
    },
    pathophysiology:
      'Beyond 48 hours of complete transmural occlusion without collateral-sustained ischaemia, myocardial necrosis is largely completed; late PCI exposes patients to distal embolisation and loss of collateralised microvasculature without improving survival.',
    clinicalManagementImplications:
      'Note the important clinical exceptions: if the patient presents 12–48 hours post-onset (Class IIa) OR >48 hours with ongoing angina, haemodynamic instability, or life-threatening arrhythmias, PCI IS indicated (Class I).',
    examinationPearl:
      'STEMI PCI timing: <12 h = Class I; 12–48 h = Class IIa; >48 h + asymptomatic occluded IRA = Class III (OAT trial).',
    commonExaminationTrap:
      'Forgetting that OAT applies specifically to stable, asymptomatic patients with persistent total occlusion >48 h—not patients with ongoing pain or shock.',
    guidelineIds: ['esc-2023-acs', 'acc-aha-2025-acs'],
  }),

  buildAngioExpansionQuestion({
    num: 38,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'PCI result & post-intervention review',
    subcategory: 'Intracoronary Imaging Stent Optimisation Targets',
    difficulty: 'Advanced',
    questionType: 'Post-PCI optimisation criteria',
    diagnosticTitle: 'Optimal Stent Expansion Criteria on IVUS/OCT (ULTIMATE / IVUS-XPL / ILUMIEN IV)',
    clinicalVignette:
      'Following implantation of a 3.5 × 28 mm drug-eluting stent in the proximal LAD (distal reference lumen area 7.8 mm²), post-PCI IVUS shows a minimum stent area (MSA) of 4.6 mm² (59% of distal reference lumen area) with a 3 mm medial-depth distal edge dissection and focal plaque burden of 62% at the proximal stent edge. Which set of parameters represents evidence-based optimal stent deployment targets?',
    options: [
      'MSA >5.0–5.5 mm² (or >80% of average / >90% of distal reference lumen area), absence of major edge dissection (penetrating media / >2–3 mm length / >60° arc), and landing zone plaque burden <50%',
      'MSA ≥3.0 mm² is adequate for all proximal LAD and left main stents regardless of reference diameter',
      'Distal edge dissections extending into the media never require additional stenting if TIMI 2 flow is present',
      'Landing the stent edge directly across a 65% lipid-rich plaque burden reduces edge restenosis',
      'Stent malapposition distance of 1.2 mm over 5 mm length requires no post-dilatation',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Across ULTIMATE, IVUS-XPL, ILUMIEN IV, and EAPCI 2018 consensus, optimal non-LMCA stent expansion targets include absolute MSA >5.5 mm² on IVUS (>4.5 mm² on OCT) and/or relative expansion >80% of mean reference lumen area (>90% of distal reference lumen area), landing in reference segments with plaque burden <50%, and correcting major edge dissections (involving media, >60° arc, or >2 mm longitudinal extent) and extensive malapposition (>0.4 mm axial distance over >1 mm length).',
    incorrectOptionExplanations: {
      '0': 'Correct — combines absolute/relative MSA targets, plaque burden <50% landing zones, and correction of major medial edge dissections.',
      '1': 'An MSA of 3.0 mm² in a proximal LAD (and especially in LMCA where target MSA is >7–8 mm²) predicts high rates of stent thrombosis and restenosis.',
      '2': 'Major medial-penetrating edge dissections with reduced flow are potent triggers of acute stent thrombosis and require additional distal stent coverage.',
      '3': 'Landing stent edges in >50% plaque burden ("geographic miss") is a major predictor of edge restenosis and edge dissection.',
      '4': 'Extensive gross malapposition (1.2 mm over 5 mm) impairs strut endothelialisation and requires high-pressure NC balloon post-dilatation.',
    },
    pathophysiology:
      'Minimum stent area (MSA) is the single strongest independent predictor of both stent thrombosis and in-stent restenosis across all DES generations.',
    clinicalManagementImplications:
      'In this patient, perform high-pressure NC post-dilatation to expand the MSA above 5.5 mm² (>80–90% reference) and cover the major medial distal edge dissection with an additional short DES.',
    examinationPearl:
      'MSA benchmarks: Non-LMCA IVUS >5.5 mm² (OCT >4.5 mm²) or >80% mean ref; Distal LMCA >7–8 mm² (5-6-7-8 rule: LCx ostium >5, LAD ostium >6, Polygon of confluence >7, LMCA body >8 mm²).',
    commonExaminationTrap:
      'Accepting a 4.6 mm² MSA in a large 3.5 mm proximal LAD solely because the angiogram looks "0% residual stenosis".',
    guidelineIds: ['eapci-2018-intracoronary-imaging-p1', 'esc-2024-ccs'],
    trialReferenceIds: ['trial-ultimate', 'trial-ivus-xpl', 'trial-ilumien-iv'],
  }),

  buildAngioExpansionQuestion({
    num: 39,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'PCI result & post-intervention review',
    subcategory: 'Bifurcation Stent Optimisation',
    difficulty: 'Advanced',
    questionType: 'Bifurcation technical optimisation (EBC 2024)',
    diagnosticTitle: 'Proximal Optimisation Technique (POT) Sizing and Balloon Placement',
    clinicalVignette:
      'During provisional single-stent PCI of a proximal LAD (reference diameter 3.75 mm) / mid-LAD (reference diameter 3.0 mm) bifurcation across a large diagonal branch, you size the drug-eluting stent 1:1 to the distal main vessel (3.0 mm). Immediately after stent deployment, you perform the Proximal Optimisation Technique (POT). How should the POT balloon be sized and positioned according to the 18th EBC Consensus (2024)?',
    options: [
      'A short non-compliant balloon sized 1:1 to the proximal main vessel (3.75 mm), with its distal shoulder marker positioned precisely at the carina plane (just proximal to the carina)',
      'A long semi-compliant balloon sized to the distal main vessel (3.0 mm) extending 10 mm distal to the carina',
      'A 4.5 mm oversized balloon inflated distal to the carina to force carinal shift into the side branch',
      'Skip POT completely unless a two-stent DK-Crush technique is performed',
      'Size the initial stent 1:1 to the proximal main vessel (3.75 mm) and avoid post-dilatation',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Murray’s law dictates that the proximal main vessel is larger than the distal main vessel. Therefore, the stent is sized 1:1 to the distal MV (to avoid distal dissection/carina shift), and mandatory POT is immediately performed using a short non-compliant balloon sized 1:1 to the proximal MV with its distal balloon shoulder aligned at the carina—ensuring full proximal strut apposition and opening side-branch strut cells for safe distal rewiring if needed.',
    incorrectOptionExplanations: {
      '0': 'Correct — 1:1 proximal MV short NC balloon with distal marker positioned accurately at the carina plane.',
      '1': 'Inflating a 3.0 mm balloon leaves the proximal stent severely malapposed in a 3.75 mm proximal LAD.',
      '2': 'Inflating an oversized balloon distal to the carina causes severe carina shift, side-branch occlusion, and distal vessel dissection/perforation.',
      '3': 'POT is mandatory in ALL bifurcation PCI—both provisional single-stent and two-stent strategies.',
      '4': 'Sizing the stent to the proximal MV (3.75 mm) causes distal MV dissection and massive carinal shift blocking the side branch.',
    },
    pathophysiology:
      'Proper POT expands the proximal stent segment smoothly to the proximal vessel wall, facilitates distal-cell rewiring into the side branch, and prevents wire passage behind malapposed proximal struts.',
    clinicalManagementImplications:
      'If side-branch kissing balloon inflation (KBI) is subsequently performed, finish with a final re-POT (POT–Side–re-POT) to restore circular proximal stent geometry and prevent elliptical distortion.',
    examinationPearl:
      'Bifurcation golden rule: Size stent to DISTAL MV -> POT with short NC sized to PROXIMAL MV at carina -> if SB treated, rewire DISTAL strut cell -> KBI -> final re-POT.',
    commonExaminationTrap:
      'Positioning the POT balloon too distally across the carina, causing acute carinal shift and side-branch closure.',
    guidelineIds: ['ebc-2024-bifurcation-18th'],
  }),

  buildAngioExpansionQuestion({
    num: 40,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'PCI result & post-intervention review',
    subcategory: 'Post-PCI Physiological Assessment',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Functional optimisation after stenting',
    diagnosticTitle: 'Interpreting Suboptimal Post-PCI FFR Pullback (<0.86) After Angiographically Successful Stenting',
    clinicalVignette:
      'After apparently optimal angiographic stenting of a mid-LAD stenosis, a physiological wire pullback reveals a persistent post-PCI FFR of 0.78. Careful hyperaemic pullback demonstrates a sharp focal 0.11 pressure step-up strictly across the stented mid-LAD segment, with flat pressure gradients proximally and distally. What is the most appropriate next step?',
    options: [
      'Perform intracoronary imaging (IVUS/OCT) to identify focal stent under-expansion, edge dissection, or missed proximal/distal lesion and perform targeted post-dilatation/optimisation',
      'Accept the result because any post-PCI FFR >0.75 guarantees low target vessel failure',
      'Remove the pressure wire and attribute the 0.11 trans-stent gradient entirely to diffuse distal atherosclerosis',
      'Administer intravenous protamine to reverse heparin immediately',
      'Schedule immediate CABG without inspecting stent expansion',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Suboptimal post-PCI FFR (typically <0.86–0.90, and especially <0.80) strongly predicts higher target vessel failure and residual angina (TARGET-FFR / DEFINE-PCI). A focal pressure step-up directly across the stent signals a correctable mechanical issue (stent under-expansion, unrecognised edge dissection, or geographic miss) that should be immediately interrogated with IVUS/OCT and corrected.',
    incorrectOptionExplanations: {
      '0': 'Correct — a sharp trans-stent step-up on pullback pinpoints a correctable mechanical stent issue requiring imaging-guided optimisation.',
      '1': 'Post-PCI FFR ≤0.80 reflects persistent flow-limiting ischaemia and markedly elevated TVF/angina risk.',
      '2': 'Diffuse distal disease creates a gradual linear drift along the entire distal artery, NOT a sharp focal 0.11 step-up inside the stent.',
      '3': 'Reversing heparin mid-procedure while a pressure wire is across an under-expanded stent risks catastrophic acute stent thrombosis.',
      '4': 'Correctable mechanical stent under-expansion is readily resolved percutaneously without surgery.',
    },
    pathophysiology:
      'Even a modest focal luminal constriction inside a stent generates turbulent pressure loss under hyperaemic flow that angiographic luminography frequently misses.',
    clinicalManagementImplications:
      'Conversely, if hyperaemic pullback shows a purely gradual diffuse pressure decline across the entire vessel with zero focal gradient across the stent, further stenting offers no benefit and intensifies medical therapy.',
    examinationPearl:
      'Post-PCI FFR pullback: Sharp focal step-up = fixable stent under-expansion/geographic miss -> IVUS/OCT + NC post-dilatation; Gradual linear slope = diffuse disease -> stop stenting.',
    commonExaminationTrap:
      'Implanting extra stents for a diffuse pressure gradient or ignoring a focal 0.11 trans-stent step-up.',
    guidelineIds: ['esc-2024-ccs', 'eapci-2018-intracoronary-imaging-p1'],
  }),

  buildAngioExpansionQuestion({
    num: 41,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'PCI result & post-intervention review',
    subcategory: 'No-Reflow Phenomenon',
    difficulty: 'Advanced',
    questionType: 'Acute post-stent flow impairment management',
    diagnosticTitle: 'Pharmacological Management of Refractory No-Reflow After SVG or STEMI Stenting',
    clinicalVignette:
      'Immediately after stenting a degenerated 12-year-old saphenous vein graft (SVG) to the obtuse marginal branch, the patient develops severe chest pain, lateral ST elevation, and abrupt drop from TIMI 3 to TIMI 0–1 flow. Contrast hangs in the stented graft with no angiographic dissection, thrombus cutoff, or perforation. Intracoronary nitroglycerin (300 mcg) produces no improvement. What is the most effective next step?',
    options: [
      'Deliver microvascular vasodilators (such as intracoronary adenosine, nitroprusside, verapamil, or nicardipine) directly into the distal vascular bed via a microcatheter or dual-lumen catheter',
      'Repeat high-pressure balloon post-dilatation at 22 atm inside the friable SVG stent',
      'Administer higher doses of epicardial nitroglycerin through the guiding catheter only',
      'Implant a second overlapping stent proximally inside the graft',
      'Administer intravenous protamine immediately',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'No-reflow during SVG PCI or STEMI PCI arises from distal atherothrombotic microembolisation and arteriolar microvascular spasm. Epicardial nitroglycerin does NOT dilate resistance arterioles (<200 µm) and contrast/drug injected at the guide ostium cannot reach the distal bed when flow is TIMI 0–1. Delivering microvascular vasodilators (adenosine, nicardipine/verapamil, sodium nitroprusside, or diluted epinephrine in refractory hypotensive shock) directly into the distal vessel via a microcatheter achieves maximal microvascular penetration.',
    incorrectOptionExplanations: {
      '0': 'Correct — distal microcatheter delivery of arteriolar vasodilators (adenosine, nitroprusside, nicardipine/verapamil) directly treats microvascular obstruction/spasm.',
      '1': 'High-pressure post-dilatation inside a friable degenerated SVG squeezes more necrotic debris distally, severely worsening no-reflow.',
      '2': 'Nitroglycerin acts primarily on large epicardial conductance vessels, not resistance arterioles, and guide injections wash back into the aorta when TIMI flow is 0–1.',
      '3': 'Additional proximal stenting does not open obstructed distal microvasculature.',
      '4': 'Reversing heparin during no-reflow promotes catastrophic graft thrombosis.',
    },
    pathophysiology:
      'Degenerated SVGs contain soft, lipid-rich, friable atherothrombotic debris lacking a robust fibrous cap; stent expansion liberates micro-particles that plug distal arterioles and trigger serotonin/thromboxane-mediated vasospasm.',
    clinicalManagementImplications:
      'Check ACT (>250–300 s), support systemic BP with phenylephrine/norepinephrine if hypotensive (driving coronary perfusion pressure), and consider embolic protection devices proactively during degenerated SVG PCI.',
    examinationPearl:
      'No-reflow checklist: Exclude dissection/thrombus -> Nitroglycerin fails (epicardial only) -> Give adenosine / nitroprusside / nicardipine / verapamil DISTALLY via microcatheter.',
    commonExaminationTrap:
      'Repeatedly injecting nitroglycerin into the guiding catheter while contrast stagnates at the SVG ostium.',
    guidelineIds: ['esc-2023-acs', 'esc-2024-ccs'],
  }),

  buildAngioExpansionQuestion({
    num: 42,
    angioDomain: 'angio_anatomy_interpretation',
    angioCurriculumCategory: 'PCI result & post-intervention review',
    subcategory: 'Longitudinal Stent Deformation',
    difficulty: 'Advanced',
    questionType: 'Post-PCI mechanical complication recognition',
    diagnosticTitle: 'Longitudinal Stent Deformation (Concertina Crushing) at an Ostial Stent Edge',
    clinicalVignette:
      'After deploying an ultra-thin-strut cobalt-chromium DES at the left main ostium, the operator advances a guiding catheter extension and IVUS catheter forcefully into the stent. Repeat fluoroscopy (StentBoost) shows the proximal stent struts compressed into a dense, radiopaque concertina-like ring protruding asymmetrically into the lumen with 3 mm shortening of total stent length. What is this complication and how should it be corrected?',
    options: [
      'Longitudinal stent deformation — carefully recross strictly within the true central lumen (avoiding wire passage behind crushed struts), re-expand sequentially with progressively larger non-compliant balloons, verify with IVUS/OCT, and place a short additional DES if structurally disrupted',
      'Normal elastic recoil of ultra-thin-strut stents — leave untreated and discharge on aspirin alone',
      'Coronary artery spasm — treat with intracoronary nitroglycerin and remove guidewire',
      'Complete stent embolisation — retrieve with a gooseneck snare immediately',
      'Benign stent fracture — no risk of stent thrombosis',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Longitudinal stent deformation (LSD) is mechanical axial compression/shortening of a deployed stent caused by guide catheter deep seating, guide extensions, IVUS/OCT catheters, or entrapped balloons catching on malapposed proximal/ostial struts. Left uncorrected, crushed overlapping metal in the LMCA lumen carries a very high risk of catastrophic stent thrombosis. Management requires maintaining/confirming true central wire position, gentle sequential high-pressure NC re-expansion, IVUS/OCT verification, and a reinforcing stent if needed.',
    incorrectOptionExplanations: {
      '0': 'Correct — longitudinal stent deformation demands meticulous true-lumen balloon re-expansion, IVUS/OCT confirmation, and structural reinforcement if needed.',
      '1': 'Crushed luminal stent struts are highly thrombogenic and must NEVER be left unexpanded in the LMCA.',
      '2': 'Nitroglycerin cannot reshape mechanically crushed metal struts.',
      '3': 'Snaring a partially deployed/embedded LMCA stent risks avulsing the left main coronary artery.',
      '4': 'LSD is a serious mechanical complication carrying substantial stent thrombosis and restenosis risk.',
    },
    pathophysiology:
      'Ultra-thin-strut, open-cell DES designs with fewer longitudinal connectors provide superior deliverability and side-branch access at the trade-off of lower axial compressive strength, particularly at ostial LMCA/RCA sites.',
    clinicalManagementImplications:
      'Prevent LSD by performing POT immediately after deployment before advancing IVUS/secondary gear, and pulling back the guide catheter slightly before withdrawing side-branch/imaging catheters.',
    examinationPearl:
      'Dense radiopaque crumpled metal band at an ostial stent edge after guide/IVUS contact = Longitudinal Stent Deformation -> never wire behind the crushed struts; re-expand and verify on IVUS.',
    commonExaminationTrap:
      'Pulling the guidewire out before realising the stent edge has been axially crushed, making true-lumen recrossing hazardous.',
    guidelineIds: ['eapci-2018-intracoronary-imaging-p1', 'ebc-2024-bifurcation-18th'],
  }),
];
