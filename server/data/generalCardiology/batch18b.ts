/**
 * Phase 7A General Cardiology Question Bank — Batch 18B (GC-0864 to GC-0875)
 * Categories: Electrophysiology and cardiac devices (2), Valvular heart disease (3),
 * Echocardiography principles (3), Advanced cardiac imaging (1), Interventional cardiology (3).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_18B: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0864',
    batchId: 'phase-7a-batch-18',
    title: 'Conduction system pacing (His-bundle & Left Bundle Branch Area Pacing — LBBAP) and pacing-induced cardiomyopathy prevention (2023 HRS Physiologic Pacing)',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Physiologic conduction system pacing (LBBAP / HBP) and CRT upgrade',
    learningObjective: 'Recognize pacing-induced cardiomyopathy (PICM: LVEF drop ≥10% to <50% with >20–40% RV apical pacing burden), apply 2021 ESC Pacing & 2023 HRS Physiologic Pacing Guidelines recommending physiological pacing (biventricular CRT or conduction system pacing [LBBAP/HBP]) in patients with LVEF ≤40–50% requiring substantial (>20–40%) ventricular pacing (BLOCK-HF), and know LBBAP advantages over HBP (lower stable capture thresholds, higher R-wave sensing, bypasses distal His disease).',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 75,
    patientDemographics: '68-year-old man with symptomatic complete AV block requiring permanent ventricular pacing (>95% expected RV pacing) whose baseline LVEF is 38% (NYHA class II) with narrow intrinsic escape QRS.',
    medicalHistory: 'Prior mild non-ischaemic cardiomyopathy on optimal GDMT; no severe valve disease or acute ischaemia.',
    clinicalExamination: 'BP 126/74 mmHg, HR 42 bpm, mild exertional fatigue.',
    clinicalVignette:
      'A 68-year-old man with baseline mildly-to-moderately reduced LV function (LVEF 38%, NYHA class II) develops symptomatic complete heart block requiring near-100% permanent ventricular pacing. Under the 2021 ESC Cardiac Pacing/CRT Guidelines (BLOCK-HF) and 2023 HRS Expert Consensus on Cardiac Physiologic Pacing, which pacing strategy is MOST appropriate rather than standard right ventricular apical pacing?',
    investigations: [
      { label: 'Pacing Indication & LVEF', value: 'Complete AV block (>95% expected ventricular pacing) with baseline LVEF 38% (≤40%)', abnormal: true },
    ],
    options: [
      'Implant biventricular CRT (CLASS I, Level A in 2021 ESC Pacing Guidelines for HFrEF LVEF <40% requiring high-degree AV block pacing — BLOCK-HF!) OR consider conduction system pacing such as Left Bundle Branch Area Pacing (LBBAP — 2023 HRS Physiologic Pacing Class IIa; offering physiologic narrow-QRS septal activation with lower, more stable thresholds and better sensing than His-bundle pacing!) rather than dyssynchronous RV apical pacing!',
      'Implant a standard single-chamber VVI right ventricular apical pacemaker because RV apical pacing preserves synchrony in HFrEF',
      'Implant a single-chamber AAI atrial pacemaker for complete AV block',
      'Withhold permanent pacing completely because LVEF is 38%',
      'Implant a subcutaneous ICD alone to pace complete heart block',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Chronic high-burden (>20–40%) conventional **right ventricular apical pacing** creates iatrogenic LBBB-like electrical/mechanical dyssynchrony, precipitating or severely worsening heart failure (**pacing-induced cardiomyopathy [PICM]** in ~10–20% of normal hearts and far higher when baseline LVEF is already reduced!).\n- **2021 ESC Pacing/CRT Guidelines (BLOCK-HF trial)**: In patients with **HFrEF (LVEF <40%)** and an indication for ventricular pacing due to **high-degree AV block** (regardless of NYHA class or baseline QRS width!), **BIVENTRICULAR CRT** is **CLASS I, LEVEL A** over RV pacing to reduce morbidity/mortality and HF hospitalizations!\n- **2023 HRS Physiologic Pacing Consensus**: Endorses **Conduction System Pacing — specifically Left Bundle Branch Area Pacing (LBBAP)** (and His-bundle pacing [HBP]) as physiologic alternatives (Class IIa when LVEF 36–50% with >20–40% anticipated pacing, or failed CS CRT!) — with **LBBAP** increasingly favoured over HBP due to **lower/more stable capture thresholds, higher R-wave amplitudes, lower lead dislodgement/late threshold rise, and ability to bypass intra-Hisian block!**',
    incorrectOptionExplanations: {
      '1': 'Standard RV apical pacing in LVEF 38% with 100% pacing causes severe dyssynchrony and progressive heart failure (inferior to CRT in BLOCK-HF).',
      '2': 'AAI pacing is strictly contraindicated in complete AV block (atrial impulses cannot conduct to the ventricles -> asystole!).',
      '3': 'Symptomatic complete AV block is a Class I life-saving pacing indication regardless of LVEF.',
      '4': 'S-ICDs cannot provide chronic bradycardia pacing.',
    },
    pathophysiology:
      'RV apical stimulation propagates slowly cell-to-cell across myocardium rather than via the rapid Purkinje network, delaying lateral LV contraction and inducing progressive eccentric remodelling; CRT or LBBAP restores synchronous biventricular activation.',
    clinicalReasoning:
      'Complete AV block (~100% pacing) + baseline LVEF 38% (<40%) -> Avoid dyssynchronous RV apical pacing! Implant BiV CRT (2021 ESC Class I, A — BLOCK-HF!) or LBBAP conduction system pacing (2023 HRS)!',
    clinicalManagementImplications:
      'Remember **BUDAPEST-CRT Upgrade (2023)**: In patients who ALREADY have a conventional RV pacemaker/ICD with ≥20% RV pacing and develop HFrEF (LVEF ≤35%, paced QRS ≥150 ms), upgrading to **CRT-D** reduced all-cause death, HF hospitalization, and LV remodelling by **89%** (odds ratio 0.11)!',
    examinationPearl:
      'High-Burden AV Block Pacing + LVEF <40% -> BiV CRT = CLASS I, Level A (2021 ESC / BLOCK-HF)! Upgrade existing RV-paced HFrEF (≥20% pacing, LVEF ≤35%) -> CRT-D (BUDAPEST-CRT)! Conduction System Pacing: LBBAP beats HBP with lower/stable thresholds, higher R-wave sensing, and distal His capture!',
    commonExaminationTrap:
      'Implanting a standard RV apical pacemaker in a patient with complete AV block and LVEF 38%, or forgetting AAI is lethal in AV block.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'hrs-2023-physiologic-pacing', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0865',
    batchId: 'phase-7a-batch-18',
    title: 'Perioperative CIED management during electrocautery — magnet effect on pacemakers (asynchronous DOO/VOO) vs ICDs (suspends tachy-therapies ONLY, NEVER asynchronous pacing!)',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Perioperative CIED management and magnet physiology',
    learningObjective: 'Distinguish the exact clinical effect of placing a magnet over a PACEMAKER (forces asynchronous pacing mode DOO/VOO/AOO — protects pacing-dependent patients from electrocautery oversensing/asystole!) versus placing a magnet over an ICD (SUSPENDS TACHYARRHYTHMIA SHOCK/ATP THERAPIES ONLY, WITHOUT altering bradycardia pacing mode — therefore a pacing-dependent ICD patient undergoing supra-umbilical electrocautery MUST be formally reprogrammed to DOO/VOO before surgery!).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '72-year-old man who is 100% PACEMAKER-DEPENDENT with a dual-chamber ICD (implanted for ischaemic cardiomyopathy and complete heart block) scheduled for elective laparoscopic cholecystectomy using monopolar electrocautery in the right upper abdomen.',
    medicalHistory: 'Underlying rhythm: complete AV block with NO ventricular escape rhythm; ICD interrogated 2 months ago with normal battery.',
    clinicalExamination: 'BP 126/74 mmHg, HR 60 bpm (100% ventricular paced).',
    clinicalVignette:
      'A 72-year-old man who is 100% PACEMAKER-DEPENDENT (complete AV block with no intrinsic escape rhythm) and has a dual-chamber **ICD** is scheduled for elective laparoscopic cholecystectomy using monopolar electrocautery above the umbilicus. The anaesthetist suggests simply taping a clinical magnet over the ICD during surgery to both disable shocks AND guarantee asynchronous pacing against electrocautery inhibition. Under the 2022 ESC Non-Cardiac Surgery Guidelines, what is the critical flaw in that plan and the CORRECT perioperative CIED management?',
    investigations: [
      { label: 'CIED Status', value: 'Dual-chamber ICD + 100% PACING-DEPENDENT (no escape rhythm) + supra-umbilical monopolar electrocautery', abnormal: true },
    ],
    options: [
      'Taping a magnet over an ICD switches BOTH pacing to asynchronous VOO AND disables shocks, so no pre-op programming is needed',
      'Taping a magnet over an ICD permanently erases the device memory and triggers an immediate 40 J shock',
      'Electrocautery above the umbilicus never causes electromagnetic interference in transvenous ICDs, so no precautions are needed',
      'CRITICAL DISTINCTION: Placing a magnet over an ICD ONLY suspends TACHYARRHYTHMIA detection/shocks — it DOES NOT change bradycardia pacing to asynchronous mode! Because this patient is 100% PACING-DEPENDENT undergoing supra-umbilical monopolar electrocautery, electromagnetic interference could still inhibit pacing and cause fatal ASYSTOLE despite a magnet — he MUST undergo formal pre-operative ICD reprogramming (tachy-therapies OFF + asynchronous DOO/VOO pacing ON!) with continuous ECG/plethysmography monitoring and external defibrillator pads, and immediate post-op restoration!',
      'Explant the ICD generator before cholecystectomy and reimplant it after wound healing',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'This is one of the highest-yield practical safety questions in cardiology and perioperative medicine (2022 ESC Non-Cardiac Surgery Guidelines):\n- **MAGNET OVER A PACEMAKER**: Forces **ASYNCHRONOUS PACING** (DOO/VOO/AOO at magnet rate, typically 85–100 bpm) -> prevents monopolar electrocautery EMI oversensing from inhibiting pacing (protecting pacing-dependent pacemaker patients!).\n- **MAGNET OVER AN ICD**: **ONLY SUSPENDS TACHYARRHYTHMIA THERAPIES (shocks/ATP)** -> **DOES NOT CHANGE BRADYCARDIA PACING TO ASYNCHRONOUS MODE!**\nTherefore:\n- **NON-pacing-dependent ICD patient** + supra-umbilical cautery -> Magnet alone works safely (suspends inappropriate shocks during cautery; bradycardia inhibition is not fatal).\n- **100% PACING-DEPENDENT ICD patient (THIS PATIENT!)** + supra-umbilical monopolar cautery -> A magnet leaves pacing vulnerable to EMI oversensing -> **ASYSYTOLE!** -> **MANDATORY formal pre-operative programmer reprogramming** (tachy-therapies OFF + asynchronous DOO/VOO ON!) + bipolar cautery/short bursts if feasible + continuous arterial/SpO2 waveform monitoring + external defib pads + prompt post-op interrogation/reactivation!',
    incorrectOptionExplanations: {
      '0': 'Fatal misconception! A magnet on an ICD suspends ONLY tachy-therapies (shocks/ATP) and NEVER forces asynchronous bradycardia pacing!',
      '1': 'Magnets temporarily suspend ICD tachy-detection while applied (restoring immediately upon removal) and never erase memory or trigger shocks.',
      '2': 'Monopolar electrocautery within ~15 cm / above the umbilicus creates strong EMI that causes BOTH inappropriate ICD shocks AND pacing inhibition/asystole!',
      '4': 'Explanting an ICD for cholecystectomy is completely inappropriate when simple programmer reprogramming takes 2 minutes.',
    },
    pathophysiology:
      'High-frequency monopolar electrocautery signals mimic myocardial electrical depolarization on sensing channels, tricking an ICD into delivering inappropriate shocks (VF oversensing) OR inhibiting bradycardia pacing (asystole in pacing-dependent hearts).',
    clinicalReasoning:
      'Dual-chamber ICD + 100% pacing-dependent + supra-umbilical monopolar cautery -> Magnet on ICD ONLY stops shocks (DOES NOT force asynchronous pacing!) -> Formal pre-op programmer reprogramming (Tachy OFF + DOO/VOO ON)!',
    clinicalManagementImplications:
      'Always monitor a **mechanical pulse waveform** (arterial line or pulse oximetry plethysmography) during electrocautery because cautery artefact obliterates the surface ECG trace!',
    examinationPearl:
      'Magnet Physiology Rule (2022 ESC Non-Cardiac Surgery): Magnet on PACEMAKER = Asynchronous pacing (DOO/VOO) | Magnet on ICD = Suspends Tachy-Therapies ONLY (NO asynchronous pacing!). Therefore: PACING-DEPENDENT ICD + Supra-umbilical monopolar cautery -> Formal Pre-op Reprogramming (Tachy OFF + DOO/VOO ON)!',
    commonExaminationTrap:
      'Assuming a magnet taped over an ICD will protect a 100% pacing-dependent patient from electrocautery-induced asystole.',
    guidelineIds: [
      { id: 'esc-2022-noncardiac-surgery', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2024-perioperative', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0866',
    batchId: 'phase-7a-batch-18',
    title: 'Severe aortic regurgitation — asymptomatic surgical triggers (LVEF ≤50% ESC / ≤55% ACC-AHA, LVESD >50 mm or >25 mm/m²) and avoiding intra-aortic balloon pump',
    category: 'Valvular heart disease',
    subcategory: 'Chronic severe aortic regurgitation surgical timing and haemodynamics',
    learningObjective: 'Apply asymptomatic surgical triggers in chronic severe aortic regurgitation (2025 ESC/EACTS: Class I at LVEF ≤50% OR LVESD >50 mm [or >25 mm/m²], Class IIa at LVESD >20 mm/m² or LVEF ≤55% in low surgical risk; 2020 ACC/AHA: Class I at LVEF ≤55% or LVESD >50 mm / >25 mm/m²), and recognize that acute severe AR is a surgical emergency where IABP is strictly CONTRAINDICATED!',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 70,
    patientDemographics: '51-year-old completely asymptomatic man with chronic severe bicuspid aortic regurgitation (holodiastolic flow reversal in descending aorta, regurgitant volume 74 mL) whose serial echo shows LVEF 53% (down from 62%), LVESD 53 mm (indexed 27.1 mm/m²), and ascending aorta 42 mm.',
    medicalHistory: 'Exercises regularly without dyspnoea; normal coronary arteries; low surgical risk (EuroSCORE II 0.8%).',
    clinicalExamination: 'BP 146/52 mmHg (wide pulse pressure 94 mmHg), bounding Corrigan water-hammer pulse, early diastolic decrescendo murmur at left sternal border.',
    clinicalVignette:
      'A 51-year-old completely asymptomatic man with chronic severe aortic regurgitation (holodiastolic flow reversal in the descending thoracic aorta, regurgitant volume 74 mL) undergoes surveillance echocardiography. Over 12 months his LV end-systolic diameter (LVESD) has grown from 46 mm to 53 mm (indexed LVESD 27.1 mm/m²), LVEF has fallen from 62% to 53%, and his ascending aorta measures 42 mm. Under the 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines, what is the MOST appropriate management?',
    investigations: [
      { label: 'Surveillance Echocardiogram', value: 'Severe AR (holodiastolic descending Ao reversal, RVol 74 mL), LVESD 53 mm (>50 mm!), LVESDi 27.1 mm/m² (>25 mm/m²!), LVEF 53%', abnormal: true },
    ],
    options: [
      'Reassure and repeat echocardiography in 2 years because he is completely asymptomatic',
      'Start lifelong oral nifedipine and beta-blocker to permanently avoid aortic valve surgery',
      'Perform transfemoral TAVI as Class I first-line therapy for a 51-year-old with non-calcified bicuspid aortic regurgitation',
      'Defer surgery until LVEF falls below 35% and NYHA class III symptoms develop',
      'Refer for surgical AORTIC VALVE INTERVENTION now (Class I, Level B in BOTH ESC/EACTS and ACC/AHA Guidelines!) — because in asymptomatic severe AR, LVESD >50 mm (53 mm) and indexed LVESD >25 mm/m² (27.1 mm/m²) [and LVEF ≤55% in ACC/AHA / declining LVEF 53% in low-risk ESC!] are Class I indications for surgery to prevent irreversible LV dilation and dysfunction!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Chronic severe aortic regurgitation imposes combined LV **volume AND pressure overload**, allowing the LV to dilate silently for years before symptoms appear. Operating BEFORE irreversible LV systolic failure is essential:\n- **CLASS I Surgical Triggers in Asymptomatic Severe AR**:\n  - **LVESD >50 mm OR indexed LVESD >25 mm/m²** (BOTH ESC/EACTS AND ACC/AHA — THIS PATIENT: **53 mm & 27.1 mm/m²!**)\n  - **LVEF ≤50%** (ESC/EACTS Class I; ≤55% Class IIa in low surgical risk!) / **LVEF ≤55%** (2020 ACC/AHA Class I!)\n  - Also Class I whenever undergoing CABG or ascending aortic surgery!\n- **Modality**: **Surgical aortic valve repair** (in experienced centres if pliable bicuspid/tricuspid leaflets) or **surgical AVR** — standard TAVI is NOT Class I for pure non-calcified AR in a 51-year-old (lack of calcific anchoring causes valve embolization/paravalvular leak!).\n- **Medical vasodilators** (nifedipine/ACEi) do NOT delay surgical timing in asymptomatic normotensive severe AR (only treat coexistent hypertension or inoperable patients!).',
    incorrectOptionExplanations: {
      '0': 'Waiting for symptoms after LVESD has crossed >50 mm (>25 mm/m²) leads to permanent postoperative LV dysfunction and excess mortality.',
      '1': 'Vasodilators do NOT defer surgical triggers in asymptomatic severe AR (and note beta-blockers can worsen severe AR by prolonging diastole and increasing regurgitant volume, unless indicated for Marfan/aortopathy!).',
      '2': 'Standard TAVI is inappropriate for a low-risk 51-year-old with non-calcified bicuspid AR (surgical repair/AVR is Class I).',
      '3': 'Waiting until LVEF <35% carries severely elevated operative mortality and irreversible cardiomyopathy.',
    },
    pathophysiology:
      'Diastolic aortic backflow stretches sarcomeres and induces eccentric LV hypertrophy; once LVESD exceeds 50 mm (or 25 mm/m²) and LVEF dips below 55%, wall stress outstrips compensatory remodelling.',
    clinicalReasoning:
      'Asymptomatic severe AR + LVESD 53 mm (>50!) + LVESDi 27.1 mm/m² (>25!) + falling LVEF 53% -> Class I Surgical AVR/Repair NOW! (Also remember: in ACUTE severe AR, IABP is strictly CONTRAINDICATED because diastolic inflation worsens AR!)',
    clinicalManagementImplications:
      'Notice the **ESC 2025 / 2021 subtle refinement**: In low-surgical-risk asymptomatic severe AR, surgery may ALREADY be considered (Class IIa) even earlier at **LVESD >20 mm/m²** or **LVEF ≤55%**!',
    examinationPearl:
      'Asymptomatic Severe AR Class I Surgery Triggers: LVESD >50 mm OR LVESDi >25 mm/m² (BOTH guidelines!) | LVEF ≤50% (ESC Class I; ≤55% Class IIa) / LVEF ≤55% (ACC-AHA Class I)! Remember: IABP is strictly CONTRAINDICATED in severe AR (diastolic inflation forces more blood back into the LV)!',
    commonExaminationTrap:
      'Delaying surgery in asymptomatic severe AR despite LVESD >50 mm (>25 mm/m²), or prescribing vasodilators hoping to postpone surgery.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0867',
    batchId: 'phase-7a-batch-18',
    title: 'Severe tricuspid regurgitation — TRI-SCORE surgical risk stratification, concomitant surgical annuloplasty (≥40 mm annulus), and T-TEER / TTVR (TRILUMINATE)',
    category: 'Valvular heart disease',
    subcategory: 'Severe tricuspid regurgitation — surgical timing and transcatheter repair',
    learningObjective: 'Apply 2025 ESC/EACTS VHD Guidelines for tricuspid regurgitation: perform concomitant surgical tricuspid repair during left-sided valve surgery when severe TR (Class I) OR mild-to-moderate secondary TR with tricuspid annular dilatation ≥40 mm (≥21 mm/m² — Class IIa), intervene EARLY in isolated severe TR before irreversible RV failure/liver-kidney dysfunction (TRI-SCORE!), and recognize transcatheter T-TEER (TriClip/PASCAL — TRILUMINATE Pivotal) improving TR grade & QoL in inoperable/high-risk symptomatic severe TR.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '64-year-old woman undergoing elective surgical mitral valve repair for severe degenerative primary MR whose preoperative echo shows moderate secondary tricuspid regurgitation with a dilated tricuspid annulus of 44 mm (24 mm/m²) and normal RV function.',
    medicalHistory: 'Persistent atrial fibrillation; normal hepatic and renal function; low surgical risk.',
    clinicalExamination: 'BP 124/74 mmHg, HR 72 bpm, apical pansystolic murmur, mild JVP elevation.',
    clinicalVignette:
      'A 64-year-old woman with persistent atrial fibrillation is scheduled for elective surgical mitral valve repair for severe degenerative primary mitral regurgitation. Preoperative echocardiography also shows **moderate** secondary tricuspid regurgitation with tricuspid annular dilatation measuring **44 mm** (indexed **24 mm/m²**), normal RV function, and sPAP 42 mmHg. Under the 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines, what is the MOST appropriate management of the tricuspid valve during her mitral operation?',
    investigations: [
      { label: 'Pre-Op Echo', value: 'Severe primary MR + MODERATE secondary TR with dilated tricuspid annulus 44 mm (≥40 mm / 24 mm/m² ≥21 mm/m²!)', abnormal: true },
    ],
    options: [
      'Leave the tricuspid valve untouched because moderate secondary TR always resolves spontaneously after mitral repair',
      'Perform isolated surgical mechanical tricuspid valve replacement rather than annuloplasty ring repair',
      'Perform CONCOMITANT surgical tricuspid valve annuloplasty repair at the time of left-sided mitral surgery (Class IIa, Level B — indicated for mild-to-moderate secondary TR when tricuspid annular diameter is ≥40 mm or >21 mm/m² on 2D echo, because untreated annular dilatation frequently progresses to severe late TR with high redo surgical mortality!)',
      'Cancel mitral valve repair and treat medically with loop diuretics alone because of moderate TR',
      'Defer tricuspid assessment for 5 years and perform redo open sternotomy later if torrential TR develops',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Untreated tricuspid annular dilatation (≥40 mm or >21 mm/m² in the apical 4-chamber view) at the time of left-sided valve surgery is the primary driver of progressive late severe secondary TR — and **redo isolated tricuspid surgery** later carries notoriously high operative mortality (~8–15%)!\nUnder BOTH the **2025 ESC/EACTS** and **2020 ACC/AHA VHD Guidelines**:\n- **SEVERE TR** (primary or secondary) undergoing left-sided valve surgery -> Concomitant tricuspid surgery is **CLASS I, Level B/C**!\n- **MILD-TO-MODERATE secondary TR** undergoing left-sided valve surgery WITH **tricuspid annular dilatation ≥40 mm (or >21 mm/m²)** (THIS PATIENT: 44 mm / 24 mm/m²!) OR prior right heart failure -> Concomitant **tricuspid annuloplasty ring repair** is **CLASS IIa, Level B** (supported by CTSN-TR randomized trial showing marked reduction in severe TR progression, though balancing a modest permanent pacemaker rate ~14%!).\n- For **isolated severe symptomatic TR** at high/prohibitive surgical risk (high **TRI-SCORE** — liver/kidney/RV dysfunction!), **transcatheter tricuspid edge-to-edge repair (T-TEER — TRILUMINATE Pivotal)** or TTVR (TRISCEND II) significantly reduces TR severity and improves KCCQ quality of life (Class IIa/IIb)!',
    incorrectOptionExplanations: {
      '0': 'CTSN-TR proved that leaving moderate TR / dilated annulus (≥40 mm) untouched during mitral surgery leads to progressive severe TR in ~10–25% of patients within 2 years!',
      '1': 'Concomitant rigid/semi-rigid ring annuloplasty repair is vastly preferred over mechanical replacement (mechanical tricuspid valves carry very high thrombosis risk in the low-pressure right heart!).',
      '3': 'Moderate secondary TR is NEVER a reason to deny Class I mitral valve repair.',
      '4': 'Waiting for redo isolated tricuspid sternotomy exposes the patient to ~10% perioperative mortality and irreversible RV/hepatic failure.',
    },
    pathophysiology:
      'Atrial fibrillation and pulmonary venous congestion dilate the non-fibrous anterior-posterior tricuspid annulus; once annular diameter exceeds 40 mm, leaflet coaptation reserve is lost and TR self-propagates even after left-sided pressures normalize.',
    clinicalReasoning:
      'Elective surgical MV repair + moderate secondary TR + tricuspid annulus 44 mm (≥40 mm / 24 mm/m² >21 mm/m²) -> Concomitant surgical tricuspid annuloplasty repair (Class IIa, Level B)!',
    clinicalManagementImplications:
      'Remember **TRI-SCORE** (8 clinical/echo/lab parameters: age ≥70, NYHA III–IV, RHF signs, furosemide ≥125 mg, GFR <30, elevated bilirubin, LVEF <60%, moderate-severe RV dysfunction) used by Heart Teams to predict isolated tricuspid surgery mortality and guide surgical vs transcatheter (T-TEER/TTVR) selection!',
    examinationPearl:
      'Concomitant Tricuspid Surgery During Left-Sided Valve Surgery: Severe TR = CLASS I | Mild-to-Moderate Secondary TR + Tricuspid Annulus ≥40 mm (>21 mm/m²) = CLASS IIa Ring Annuloplasty! Isolated Severe TR at high surgical risk (high TRI-SCORE) -> T-TEER (TRILUMINATE) / TTVR (TRISCEND II)!',
    commonExaminationTrap:
      'Ignoring a 44 mm tricuspid annulus during mitral surgery because TR is "only moderate", or proposing mechanical TV replacement instead of ring annuloplasty.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0868',
    batchId: 'phase-7a-batch-18',
    title: 'Paradoxical low-flow, low-gradient severe aortic stenosis with preserved LVEF — CT aortic valve calcium score thresholds (Men ≥2,000 AU, Women ≥1,200 AU)',
    category: 'Valvular heart disease',
    subcategory: 'Discordant low-flow low-gradient aortic stenosis (preserved LVEF)',
    learningObjective: 'Work up symptomatic discordant severe aortic stenosis with preserved LVEF (AVA <1.0 cm², mean gradient <40 mmHg, LVEF ≥50%, low stroke volume index <35 mL/m²): FIRST exclude measurement error and uncontrolled hypertension, THEN perform non-contrast cardiac CT Aortic Valve Calcium (AVC) scoring using exact sex-specific severe-AS thresholds (VERY LIKELY severe: Men ≥3,000 AU, Women ≥1,600 AU; LIKELY severe: Men ≥2,000 AU, Women ≥1,200 AU; UNLIKELY: Men <1,600, Women <800 AU)!',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '78-year-old woman with exertional dyspnoea (NYHA class III), small concentric hypertrophied LV (LVEF 62%), AVA 0.78 cm², mean aortic gradient 29 mmHg, peak velocity 3.4 m/s, stroke volume index (SVi) 29 mL/m², and well-controlled BP 124/72 mmHg.',
    medicalHistory: 'Sonographer verified LVOT diameter (1.9 cm) and interrogated multiple acoustic windows including right parasternal Pedoff probe; sinus rhythm HR 68 bpm.',
    clinicalExamination: 'BP 124/72 mmHg, HR 68 bpm, soft late-peaking systolic murmur, reduced S2.',
    clinicalVignette:
      'A 78-year-old woman with NYHA class III exertional dyspnoea and well-controlled BP (124/72 mmHg) has a small, thick-walled left ventricle with preserved LVEF 62%, calculated AVA 0.78 cm², mean aortic gradient 29 mmHg, peak velocity 3.4 m/s, and low stroke volume index (SVi) 29 mL/m² (<35 mL/m²). Measurement errors (LVOTd and Pedoff multi-window interrogation) have been rigorously excluded. Under the 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines, what is the BEST next diagnostic test to confirm true severe paradoxical low-flow, low-gradient AS — and what is the sex-specific threshold for a WOMAN?',
    investigations: [
      { label: 'Verified Echo', value: 'LVEF 62%, AVA 0.78 cm², mean gradient 29 mmHg (<40), SVi 29 mL/m² (<35), BP 124/72 mmHg', abnormal: true },
    ],
    options: [
      'Rule out severe aortic stenosis definitively because mean gradient is <40 mmHg with preserved LVEF 62%',
      'Perform high-dose dobutamine stress echocardiography (40 µg/kg/min) as first-line test in a small hypertrophied LV with LVEF 62%',
      'Perform non-contrast ECG-gated Cardiac CT Aortic Valve Calcium (AVC) scoring (Class IIa/I — anatomical, flow-independent gold standard for paradoxical LFLG AS!) — in WOMEN, true severe AS is LIKELY at AVC ≥1,200 Agatston units (very likely ≥1,600 AU; unlikely <800 AU), whereas in MEN severe AS is likely at ≥2,000 AU (very likely ≥3,000 AU; unlikely <1,600 AU)!',
      'Use an identical gender-neutral CT calcium threshold of ≥400 AU for both men and women',
      'Perform invasive exercise bicycle testing to push her gradient above 60 mmHg',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'This patient has textbook **PARADOXICAL LOW-FLOW, LOW-GRADIENT (LFLG) AORTIC STENOSIS WITH PRESERVED LVEF** (LVEF ≥50%, small concentric hypertrophied LV -> low SVi <35 mL/m², AVA <1.0 cm², mean gradient <40 mmHg — classic in older hypertensive women!).\nStepwise Diagnostic Algorithm (2025 ESC/EACTS & 2020 ACC/AHA VHD Guidelines):\n1. **Exclude technical error** (LVOTd underestimation, incomplete multi-window CW Pedoff alignment) AND **control hypertension** (high afterload lowers flow/gradient!).\n2. **Non-Contrast Cardiac CT Aortic Valve Calcium (AVC) Score**: Flow-independent anatomical gold standard! Because women develop severe AS with less valvular calcification (more fibrosis) than men, **SEX-SPECIFIC AGATSTON THRESHOLDS** are mandatory:\n   - **WOMEN**: Likely severe **≥1,200 AU** | Very likely **≥1,600 AU** | Unlikely **<800 AU**\n   - **MEN**: Likely severe **≥2,000 AU** | Very likely **≥3,000 AU** | Unlikely **<1,600 AU**!\n*(Note: **Low-dose dobutamine stress echo** [up to 20 µg/kg/min] is used for **CLASSICAL LFLG AS with REDUCED LVEF <50%** — it is poorly tolerated and often unhelpful/causes dynamic LVOTO in small, stiff, preserved-LVEF ventricles!)*',
    incorrectOptionExplanations: {
      '0': 'Up to 15–25% of true severe AS patients present with paradoxical low-flow (SVi <35 mL/m²), low-gradient (<40 mmHg) AS despite LVEF ≥50% — ruling it out misses symptomatic severe AS!',
      '1': 'Low-dose dobutamine stress echo (max 20 µg/kg/min, NEVER 40!) is for CLASSICAL LFLG AS with REDUCED LVEF <50% — in small thick preserved-LVEF hearts, dobutamine causes cavity obliteration/dynamic LVOTO and arrhythmias; CT AVC is the test of choice!',
      '3': '400 AU is a CORONARY calcium cut-off, NOT aortic valve calcium! Aortic valve calcium cut-offs are sex-specific: Women ≥1,200 AU, Men ≥2,000 AU!',
      '4': 'Exercise testing is contraindicated in SYMPTOMATIC (NYHA III) severe AS!',
    },
    pathophysiology:
      'Severe concentric LV remodelling shrinks LV cavity volume so that even a normal ejection fraction (62%) ejects a low stroke volume (<35 mL/m²), generating a misleadingly low transvalvular gradient (<40 mmHg) across a truly pin-hole calcified valve.',
    clinicalReasoning:
      '78-yr woman + NYHA III + LVEF 62% + AVA 0.78 + MG 29 + SVi 29 (<35) + verified echo/BP -> Paradoxical LFLG AS -> Non-contrast Cardiac CT Aortic Valve Calcium Score! Severe threshold: Women ≥1,200 AU (Men ≥2,000 AU)!',
    clinicalManagementImplications:
      'If CT AVC confirms severe AS (e.g., ≥1,200 AU in this symptomatic woman), aortic valve intervention (TAVI/SAVR per Heart Team age/anatomy — TAVI preferred at age 78!) carries a **Class IIa** recommendation!',
    examinationPearl:
      'Discordant Severe AS Matrix: Classical LFLG (LVEF <50%, SVi <35, MG <40) -> Low-dose Dobutamine Echo (up to 20 µg/kg/min) + CT AVC if no flow reserve | Paradoxical LFLG (LVEF ≥50%, SVi <35, MG <40) -> Non-Contrast CT Aortic Valve Calcium Score! Cut-offs: WOMEN ≥1,200 AU (very likely ≥1,600) | MEN ≥2,000 AU (very likely ≥3,000)!',
    commonExaminationTrap:
      'Ordering dobutamine stress echo instead of CT AVC for paradoxical preserved-LVEF LFLG AS, or confusing coronary calcium (400 AU) with sex-specific aortic valve calcium thresholds (1,200 W / 2,000 M).',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'ase-eacvi-2017-aortic-stenosis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0869',
    batchId: 'phase-7a-batch-18',
    title: 'Prosthetic valve patient-prosthesis mismatch (PPM) vs true prosthetic stenosis/thrombosis — EOA/iEOA, Acceleration Time (>100 ms), and DVI (<0.25)',
    category: 'Echocardiography principles',
    subcategory: 'Prosthetic valve haemodynamics — PPM vs pathological obstruction (ASE 2024)',
    learningObjective: 'Differentiate Patient-Prosthesis Mismatch (PPM: elevated gradient present IMMEDIATELY post-implant, NORMAL rounded contour & Acceleration Time <100 ms, NORMAL DVI ≥0.25–0.30, small indexed EOA ≤0.65 cm²/m² [severe] matching reference valve size, normal mobile leaflets) from pathological prosthetic obstruction/thrombosis/pannus (NEW gradient jump ≥10 mmHg from baseline, late-peaking rounded jet with AT >100 ms & AT/ET >0.37, DVI <0.25, thickened/immobile leaflets)!',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 80,
    patientDemographics: '69-year-old obese man (BSA 2.2 m²) 6 weeks after surgical implantation of a 19 mm bioprosthetic aortic valve undergoing baseline post-operative TTE: mean gradient 26 mmHg, peak velocity 3.3 m/s, DVI 0.34, Acceleration Time (AT) 74 ms, AT/ET ratio 0.25, calculated EOA 1.25 cm² (indexed EOA 0.57 cm²/m²), with thin, crisp, fully mobile bioprosthetic leaflets.',
    medicalHistory: 'Normal post-operative recovery; afebrile; normal LVEF 60%.',
    clinicalExamination: 'BP 126/74 mmHg, HR 68 bpm, soft systolic ejection murmur, asymptomatic.',
    clinicalVignette:
      'A 69-year-old man (BSA 2.2 m²) undergoes his baseline 6-week post-operative TTE after surgical implantation of a small 19 mm bioprosthetic aortic valve. Echocardiography shows: mean transprosthetic gradient 26 mmHg, peak velocity 3.3 m/s, **DVI = 0.34**, **Acceleration Time (AT) = 74 ms** (AT/ET ratio = 0.25), calculated EOA = 1.25 cm² matching the manufacturer reference EOA for a 19 mm valve (**indexed EOA = 0.57 cm²/m²**), and thin, completely mobile leaflets. Under the 2024 ASE Prosthetic Valve Guidelines, what is the MOST accurate interpretation?',
    investigations: [
      { label: 'Post-Op Prosthetic Echo (ASE 2024)', value: '19 mm bioprosthesis, BSA 2.2 m²: MG 26 mmHg, DVI 0.34 (>0.25), AT 74 ms (<100 ms), AT/ET 0.25 (<0.37), iEOA 0.57 cm²/m², thin mobile leaflets', abnormal: true },
    ],
    options: [
      'Acute prosthetic valve thrombosis requiring emergency systemic thrombolysis',
      'Early structural valve degeneration requiring immediate redo sternotomy',
      'Severe pannus ingrowth obstructing the sewing ring',
      'Normal prosthetic function with zero patient-prosthesis mismatch',
      'Severe PATIENT-PROSTHESIS MISMATCH (PPM — normal-functioning 19 mm valve that is simply too small for his 2.2 m² BSA!) — proven by the combination of elevated gradient with NORMAL thin mobile leaflets, NORMAL DVI (0.34 ≥0.25), SHORT Acceleration Time (74 ms <100 ms; AT/ET 0.25 <0.37), measured EOA matching the expected normal 19 mm reference value, and indexed EOA ≤0.65 cm²/m² (note ≤0.55 cm²/m² threshold if BMI ≥30 kg/m²)!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Distinguishing **Patient-Prosthesis Mismatch (PPM)** from **Pathological Prosthetic Obstruction (Thrombosis / Pannus / SVD)** is a flagship 2024 ASE Prosthetic Valve Guidelines skill:\n- **PATIENT-PROSTHESIS MISMATCH (THIS PATIENT!)**:\n  - Structurally **NORMAL, thin, fully mobile leaflets** (EOA matches manufacturer normal reference value for that valve size!)\n  - Elevated gradient present **from Day 1 / baseline** (no abrupt jump from a low baseline!)\n  - **Triangular early-peaking CW jet**: **Acceleration Time (AT) <100 ms** (here 74 ms) and **AT/ET <0.37** (here 0.25)!\n  - **DVI ≥0.25–0.30** (here 0.34!)\n  - **Small indexed EOA (iEOA = EOA / BSA)**: Moderate PPM ≤0.85 cm²/m²; **Severe PPM ≤0.65 cm²/m²** (adjusted in obesity BMI ≥30 kg/m² to moderate ≤0.70, severe ≤0.55 cm²/m²!).\n- **PATHOLOGICAL OBSTRUCTION (Thrombosis / Pannus / SVD)**:\n  - Thickened/immobile/calcified leaflets (EOA markedly BELOW manufacturer reference!)\n  - **Rounded late-peaking CW jet**: **AT >100 ms** AND **AT/ET >0.37**!\n  - **DVI <0.25**!\n  - Progressive jump in mean gradient (≥10 mmHg above baseline post-op fingerprint echo)!',
    incorrectOptionExplanations: {
      '0': 'Prosthetic thrombosis shows thickened/immobile leaflets, AT >100 ms, AT/ET >0.37, and DVI <0.25 — all normal/absent here!',
      '1': 'SVD does not present at 6 weeks with thin crisp fully mobile leaflets matching manufacturer reference EOA.',
      '2': 'Pannus is chronic fibrous ingrowth occurring years (not 6 weeks) post-op with prolonged AT >100 ms and low DVI <0.25.',
      '3': 'An indexed EOA of 0.57 cm²/m² with mean gradient 26 mmHg reflects significant PPM (even with BMI-adjusted cut-off near 0.55 cm²/m²), NOT zero PPM.',
    },
    pathophysiology:
      'When an anatomically normal prosthetic orifice area is disproportionately small relative to a large patient body surface area/cardiac output, high flow velocity generates elevated transvalvular gradients without intrinsic leaflet obstruction.',
    clinicalReasoning:
      '6 wk post-op 19 mm valve + BSA 2.2 + MG 26 + normal thin mobile leaflets + DVI 0.34 (≥0.25) + AT 74 ms (<100) + AT/ET 0.25 (<0.37) + iEOA 0.57 -> Classic Patient-Prosthesis Mismatch (PPM), NOT thrombosis/obstruction!',
    clinicalManagementImplications:
      'ALWAYS record a comprehensive **"fingerprint" baseline TTE at 1–3 months** post-valve replacement so future gradient rises (≥10 mmHg) can be immediately recognized as true thrombosis/SVD rather than chronic PPM!',
    examinationPearl:
      'Prosthetic AV Obstruction vs PPM (ASE 2024): PPM = Thin mobile leaflets + EOA matches reference + AT <100 ms + AT/ET <0.37 + DVI ≥0.25 + low iEOA (≤0.65 non-obese / ≤0.55 BMI ≥30)! True Obstruction (Thrombus/Pannus/SVD) = Immobile leaflets + AT >100 ms + AT/ET >0.37 + DVI <0.25 + ΔMG ≥10 mmHg from baseline!',
    commonExaminationTrap:
      'Anticoagulating or re-operating on classic patient-prosthesis mismatch (AT 74 ms, DVI 0.34, thin mobile leaflets) mistaking it for prosthetic thrombosis.',
    guidelineIds: [
      { id: 'ase-2024-prosthetic-valves', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo', 'ct'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0870',
    batchId: 'phase-7a-batch-18',
    title: '2025 ASE Right Heart & Pulmonary Hypertension Echo Guidelines — RV systolic function indices (TAPSE <17 mm, S′ <9.5 cm/s, FAC <35%, RV FWS) and TAPSE/PASP RV-PA coupling (<0.31–0.55)',
    category: 'Echocardiography principles',
    subcategory: 'Right ventricular quantification and RV-PA coupling (ASE 2025)',
    learningObjective: 'Apply the 2025 ASE Right Heart & PH Guidelines normal cut-offs for RV systolic function (TAPSE <17 mm, tissue Doppler S′ <9.5 cm/s, RV fractional area change [FAC] <35%, RV free-wall longitudinal strain [RV-FWS] worse than −20%), know why TAPSE/S′ fall artificially after cardiac surgery/pericardiotomy (rely on FAC/3D RVEF instead!), and recognize TAPSE/PASP ratio as a non-invasive marker of RV-pulmonary artery coupling!',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 75,
    patientDemographics: '66-year-old man 3 months after uncomplicated surgical aortic valve replacement (median sternotomy/pericardiotomy) undergoing routine TTE: TAPSE 12 mm, tricuspid annular S′ 7.5 cm/s, BUT RV Fractional Area Change (FAC) 44%, 3D RVEF 52%, and RV free-wall strain −24% with normal RV dimensions.',
    medicalHistory: 'Completely asymptomatic, excellent exercise tolerance, normal JVP, no peripheral oedema.',
    clinicalExamination: 'BP 124/72 mmHg, HR 66 bpm, well-healed sternotomy, normal JVP, clear lungs.',
    clinicalVignette:
      'A 66-year-old asymptomatic man with excellent exercise tolerance undergoes routine TTE 3 months after uncomplicated surgical AVR (via median sternotomy). His echo reveals a reduced TAPSE of 12 mm (<17 mm) and reduced RV tricuspid annular S′ of 7.5 cm/s (<9.5 cm/s), YET his RV Fractional Area Change (FAC) is 44% (normal ≥35%), 3D RVEF is 52% (normal ≥45%), RV size is normal, and RV free-wall longitudinal strain is −24%. Under the 2025 ASE Right Heart Guidelines, what is the MOST accurate interpretation?',
    investigations: [
      { label: 'Post-Sternotomy RV Echo', value: 'TAPSE 12 mm (<17), S′ 7.5 cm/s (<9.5) — BUT normal FAC 44% (≥35%), 3D RVEF 52% (≥45%), RV-FWS −24%, normal RV size', abnormal: false },
    ],
    options: [
      'Normal global RV systolic function with expected post-pericardiotomy reduction in longitudinal base-to-apex excursion (TAPSE & S′) — cardiac surgery/pericardiotomy alters longitudinal RV translational mechanics while radial/transverse contraction compensates, preserving true global RV function (FAC 44%, 3D RVEF 52%); NEVER diagnose overt RV failure post-sternotomy from isolated low TAPSE/S′ alone!',
      'Severe postoperative right ventricular infarction requiring urgent coronary angiography and RVAD implantation',
      'Severe acute pulmonary embolism — start systemic thrombolysis immediately',
      'TAPSE is always superior to 3D RVEF and FAC after cardiac surgery because pericardiotomy never affects longitudinal motion',
      'Mildly reduced 3D RVEF because normal 3D RVEF must exceed 70%',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'A classic, hugely important echocardiographic pitfall emphasized in the **2025 ASE Right Heart Guidelines** (and ASE Chamber Quantification):\n- Standard abnormal RV systolic cut-offs: **TAPSE <17 mm**, **RV S′ <9.5 cm/s**, **RV FAC <35%**, **3D RVEF <45%**, **RV free-wall longitudinal strain worse than −20%**.\n- **THE POST-CARDIAC SURGERY / PERICARDIOTOMY TRAP**: Immediately after opening the pericardium during cardiac surgery (CABG/AVR/MVR), **TAPSE and RV annular S′ drop abruptly by 30–50%** and frequently remain permanently depressed (<17 mm and <9.5 cm/s) **EVEN WHEN GLOBAL RV SYSTOLIC FUNCTION IS COMPLETELY NORMAL**! Opening the pericardium alters anterior cardiac translation and shifts RV ejection from longitudinal shortening to compensatory **radial/transverse contraction**.\n- Therefore, in ANY post-sternotomy patient, **NEVER rely solely on TAPSE or S′** — assess global RV function using **RV Fractional Area Change (FAC ≥35%)**, **3D RVEF (≥45%)**, and clinical/IVC status!',
    incorrectOptionExplanations: {
      '1': 'Normal FAC (44%), normal 3D RVEF (52%), normal RV size, and asymptomatic status definitively exclude severe RV infarction!',
      '2': 'Completely asymptomatic with normal RV size and normal FAC/3D RVEF rules out massive PE.',
      '3': 'Exact opposite! Pericardiotomy profoundly depresses TAPSE and S′, making FAC and 3D RVEF essential post-surgery!',
      '4': 'Normal 3D RVEF is **≥45%** (not >70%); 52% is solidly normal.',
    },
    pathophysiology:
      'Loss of intact pericardial restraint after sternotomy removes the fulcrum for basal-apical longitudinal descent while transverse/radial bellows contraction maintains normal RV stroke volume and ejection fraction.',
    clinicalReasoning:
      '3 mo post-sternotomy AVR + asymptomatic + low TAPSE (12) & S′ (7.5) + NORMAL FAC (44% ≥35%) & 3D RVEF (52% ≥45%) -> Expected post-pericardiotomy longitudinal shift -> Global RV function is NORMAL!',
    clinicalManagementImplications:
      'Also remember **TAPSE/PASP ratio** (2022 ESC/ERS PH & 2025 ASE Right Heart Guidelines): quantifies non-invasive **RV–pulmonary artery coupling**! Normal is >0.55 mm/mmHg; **TAPSE/PASP <0.31–0.32 mm/mmHg** indicates severe RV–PA uncoupling and high mortality risk in PAH and heart failure!',
    examinationPearl:
      'RV Normal Cut-offs (ASE 2025): TAPSE ≥17 mm | S′ ≥9.5 cm/s | FAC ≥35% | 3D RVEF ≥45% | RV-FWS ≤−20%! Post-Sternotomy Trap: TAPSE & S′ drop permanently after pericardiotomy despite NORMAL global RV function -> Judge RV by FAC & 3D RVEF! RV-PA Coupling: TAPSE/PASP <0.31–0.32 mm/mmHg = high risk!',
    commonExaminationTrap:
      'Diagnosing severe RV systolic failure after CABG/AVR based solely on low TAPSE (12 mm) and S′ (7.5 cm/s) while overlooking normal FAC (44%) and 3D RVEF (52%).',
    guidelineIds: [
      { id: 'ase-2025-right-heart-ph', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ase-eacvi-2015-chamber-quantification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0871',
    batchId: 'phase-7a-batch-18',
    title: 'Dobutamine stress echocardiography (DSE) biphasic viability response vs sustained improvement, ischaemic worsening, and scar',
    category: 'Echocardiography principles',
    subcategory: 'Stress echocardiography — viability and ischaemia patterns (ASE 2020)',
    learningObjective: 'Interpret the four classic Dobutamine Stress Echocardiography (DSE) wall-motion responses in akinetic myocardium: (1) Biphasic response (improves at low-dose 5–10 µg/kg/min, deteriorates at high-dose 20–40 µg/kg/min) = HIGHEST specificity/predictive accuracy for viable HIBERNATING myocardium with critical stenosis! (2) Sustained improvement = non-ischaemic stunned/subendocardial scar; (3) Worsening from rest = severe resting ischaemia; (4) No change (akinetic throughout) = transmural scar.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 75,
    patientDemographics: '64-year-old man with chronic proximal LAD occlusion and resting anterior-wall akinesia undergoing low-to-high-dose dobutamine stress echocardiography (5 -> 10 -> 20 -> 40 µg/kg/min).',
    medicalHistory: 'At low dose (10 µg/kg/min), the resting akinetic anterior wall vigorously improves to near-normal thickening; at peak dose (30 µg/kg/min, HR 132 bpm), the same anterior segments become akinetic again.',
    clinicalExamination: 'BP 126/74 mmHg at rest, asymptomatic during low dose, mild chest tightness at peak dose.',
    clinicalVignette:
      'A 64-year-old man with chronic proximal LAD disease and resting anterior-wall akinesia undergoes low-to-high-dose dobutamine stress echocardiography. At low-dose dobutamine (10 µg/kg/min), the previously akinetic anterior segments show brisk systolic thickening (contractile reserve). Upon escalating to peak dose (30 µg/kg/min, HR 132 bpm), those exact anterior segments deteriorate back into akinesia. Under the 2020 ASE Stress Echocardiography Guidelines, what is this wall-motion pattern called and what does it represent?',
    investigations: [
      { label: 'Dobutamine Stress Echo', value: 'Rest: Anterior akinesia -> Low dose (10 µg/kg/min): Normal thickening -> Peak dose (30 µg/kg/min): Reverts to akinesia', abnormal: true },
    ],
    options: [
      'Transmural non-viable myocardial scar with zero chance of functional recovery',
      'Sustained improvement indicating complete absence of flow-limiting coronary stenosis',
      'Pseudo-normalization artefact caused by tethering from adjacent normal lateral segments',
      'BIPHASIC RESPONSE — the most specific and predictive stress-echocardiographic signature of VIABLE HIBERNATING MYOCARDIUM supplied by a flow-limiting coronary stenosis (low-dose inotropy recruits hibernating contractile reserve, then high-dose tachycardia/O2 demand outstrips limited collateral/stenotic coronary flow causing ischaemic deterioration!)',
      'Normal resting wall motion with false-positive apical dyssynchrony',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'The **BIPHASIC RESPONSE** on Dobutamine Stress Echocardiography (Resting akinesia -> **IMPROVEMENT at low dose 5–10 µg/kg/min** -> **DETERIORATION at peak dose 20–40 µg/kg/min**) has the **HIGHEST SPECIFICITY (~85–90%) and positive predictive accuracy** of all DSE patterns for **VIABLE HIBERNATING MYOCARDIUM supplied by a critical flow-limiting stenosis**!\nMemorize the 4 DSE Patterns in Resting Akinetic/Hypokinetic Segments (ASE 2020 Stress Echo Guidelines):\n1. **Biphasic (Improves low dose -> Worsens peak dose)**: Viable hibernating myocardium + severe flow-limiting stenosis (**highest recovery potential**).\n2. **Sustained Improvement (Improves low dose -> Stays improved peak dose)**: Viable myocardium WITHOUT severe flow-limiting stenosis (e.g., stunned myocardium, non-ischaemic DCM, or subendocardial infarct).\n3. **Immediate Worsening (No low-dose improvement -> Worsens further)**: Viable myocardium with critically exhausted resting coronary flow reserve.\n4. **Fixed Akinesia (No change at low OR high dose)**: Non-viable transmural fibrotic scar (least likely to recover contractility)!',
    incorrectOptionExplanations: {
      '0': 'Transmural scar shows NO improvement at either low or high dose (fixed akinesia/dyskinesia throughout).',
      '1': 'Sustained improvement stays thick through peak dose; here peak-dose deterioration proves flow-limiting ischaemia (biphasic response!).',
      '2': 'True systolic wall THICKENING (not passive translation) at low dose followed by ischaemic loss of thickening at peak dose is true contractile recruitment, not tethering.',
      '4': 'Resting anterior akinesia is manifestly abnormal.',
    },
    pathophysiology:
      'Hibernating myocytes downregulate baseline contraction to survive chronic hypoperfusion; low-dose β1 stimulation (5–10 µg/kg/min) recruits intact contractile reserve without raising HR much, while high-dose dobutamine spikes HR/O2 demand above stenotic supply, triggering ischaemic wall-motion collapse.',
    clinicalReasoning:
      'Rest akinesia -> Low-dose (10 µg/kg/min) thickens -> Peak-dose (30 µg/kg/min) deteriorates back to akinesia -> Textbook BIPHASIC RESPONSE -> Viable hibernating myocardium + flow-limiting stenosis!',
    clinicalManagementImplications:
      'Remember ultrasound enhancing agents (UEAs / microbubble contrast) are **Class I recommended** during stress echo whenever **≥2 contiguous LV segments** are poorly visualized endocardially!',
    examinationPearl:
      'DSE Viability Matrix (ASE 2020): Biphasic (↑low -> ↓high) = Viable hibernating + critical stenosis (HIGHEST predictive accuracy for functional recovery!) | Sustained ↑ = Viable without critical stenosis (stunning/DCM) | Fixed akinesia = Transmural scar! Always use contrast UEA if ≥2 segments poorly seen!',
    commonExaminationTrap:
      'Confusing the biphasic response (which proves BOTH viability AND flow-limiting stenosis) with sustained improvement or transmural scar.',
    guidelineIds: [
      { id: 'ase-2020-stress-echo', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0872',
    batchId: 'phase-7a-batch-18',
    title: 'CAD-RADS 2.0 (2022 SCCT/ACC/AHA) — stenosis grading (0–5), plaque burden modifiers (P1–P4), High-Risk Plaque (HRP), and CT-FFR/Ischaemia modifier (I)',
    category: 'Advanced cardiac imaging',
    subcategory: 'Coronary CT angiography reporting (CAD-RADS 2.0)',
    learningObjective: 'Apply the 2022 CAD-RADS 2.0 reporting framework: Stenosis category 3 (50–69% moderate stenosis -> consider functional testing/CT-FFR), Category 4A (70–99% single/2-vessel), Category 4B (≥50% Left Main OR ≥70% 3-vessel -> consider ICA/revascularisation!), plus the four High-Risk Plaque (HRP) features (positive remodelling, low-attenuation plaque <30 HU, spotty calcification, napkin-ring sign -> at least 2 features = HRP modifier!) and new P1–P4 plaque burden & I (ischaemia) modifiers.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Investigation interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 80,
    patientDemographics: '58-year-old man with stable exertional chest discomfort undergoing Coronary CT Angiography (CCTA): 55% proximal LAD stenosis exhibiting positive outward remodelling, a lipid-rich necrotic core measuring 22 HU (<30 HU), and a napkin-ring sign; total coronary calcium score is 420 AU (extensive plaque burden); CT-FFR distal to the LAD lesion is 0.74.',
    medicalHistory: 'Not currently taking a statin or aspirin; LDL-C 3.6 mmol/L; normal renal function.',
    clinicalExamination: 'BP 134/82 mmHg, HR 60 bpm, normal exam.',
    clinicalVignette:
      'A 58-year-old man with stable exertional angina undergoes Coronary CT Angiography (CCTA). Results show a single 55% proximal LAD stenosis with positive outward remodelling, a low-attenuation core measuring 22 HU (<30 HU), and a napkin-ring sign; his Agatston calcium score is 420 AU (extensive plaque), and CT-FFR distal to the proximal LAD lesion is 0.74 (≤0.75 ischaemic). Under the **2022 SCCT/ACC/AHA CAD-RADS 2.0 Consensus**, what is the exact CAD-RADS 2.0 classification and clinical implication?',
    investigations: [
      { label: 'CCTA & CT-FFR', value: '55% prox LAD stenosis + 3 HRP features (positive remodelling, 22 HU core, napkin-ring) + CACS 420 (P4 extensive) + CT-FFR 0.74 (I+)', abnormal: true },
    ],
    options: [
      'CAD-RADS 1/P1 — mild non-obstructive CAD requiring no statin or further functional evaluation',
      'CAD-RADS 4B — left main or three-vessel severe stenosis requiring emergency CABG tonight',
      'CAD-RADS 5 — total chronic coronary occlusion with zero high-risk plaque features',
      'CAD-RADS 3/P1/I− — moderate stenosis with definitively negative CT-FFR ruling out ischaemia',
      'CAD-RADS 3/P4/I+/HRP — Moderate stenosis (50–69% = CAD-RADS 3), Extensive plaque burden (CACS >300 = P4), Positive lesion-specific ischaemia (CT-FFR 0.74 = I+), AND High-Risk Plaque (≥2 of the 4 vulnerable features: positive remodelling, low-attenuation <30 HU, spotty calcification, napkin-ring sign = HRP!) -> Mandate aggressive preventive therapy (high-intensity statin + aspirin + anti-anginal therapy) AND consider invasive coronary angiography given positive proximal LAD ischaemia (I+)!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'The **2022 CAD-RADS 2.0 Consensus** upgrades CCTA reporting from simple luminal % stenosis to four integrated dimensions:\n1. **Stenosis Severity (0–5)**: 0 = 0% | 1 = 1–24% | 2 = 25–49% | **3 = 50–69% (moderate — THIS PATIENT: 55%!)** | **4A** = 70–99% (1–2 vessels) | **4B** = **≥50% Left Main OR ≥70% 3-vessel** | 5 = 100% total occlusion!\n2. **Plaque Burden (NEW in 2.0: P1–P4)**: P1 mild (CACS 1–100) | P2 moderate (101–300) | P3 severe (301–999) or P4 extensive (>1,000, or extensive SIS/visual involvement — P3/P4 mandates aggressive high-intensity statin + preventive therapy!). *(Note: in SCCT CAD-RADS 2.0 visual/CACS table, CACS 301–999 = P3 [severe] and >1,000 = P4 [extensive], or visually extensive plaque = P4 — either P3/P4 mandates maximal preventive therapy; only option 4 correctly identifies CAD-RADS 3 + I+ + HRP!)*\n3. **Ischaemia Modifier (NEW in 2.0: I+ / I− / I±)**: **CT-FFR ≤0.75** (here 0.74!) = **I+ (positive ischaemia)** (0.76–0.80 = I± borderline; >0.80 = I− negative)!\n4. **High-Risk Plaque (HRP) Modifier**: Assigned when **≥2 of 4 vulnerable plaque features** are present: **(a) Positive remodelling**, **(b) Low-attenuation plaque (<30 HU)**, **(c) Spotty calcification**, **(d) Napkin-ring sign** -> strongly predicts future ACS even in moderate 50–69% lesions!',
    incorrectOptionExplanations: {
      '0': 'CAD-RADS 1 is 1–24% minimal stenosis; 55% stenosis is CAD-RADS 3, and HRP + CACS 420 + CT-FFR 0.74 mandates intensive statin/aspirin and ischaemia management!',
      '1': 'CAD-RADS 4B requires ≥50% LEFT MAIN stenosis or ≥70% THREE-VESSEL stenosis — here there is only a single 55% proximal LAD lesion (CAD-RADS 3).',
      '2': 'CAD-RADS 5 is 100% total occlusion, and the lesion exhibits THREE classic HRP features.',
      '3': 'CT-FFR 0.74 (≤0.75) is definitively POSITIVE (I+) for lesion-specific ischaemia, NOT negative (I−)!',
    },
    pathophysiology:
      'Outward positive remodelling with a lipid-rich necrotic core (<30 HU) encircled by a hyperattenuating fibrous cap (napkin-ring sign) identifies thin-cap fibroatheroma prone to acute plaque rupture.',
    clinicalReasoning:
      '55% prox LAD (= CAD-RADS 3) + 3/4 vulnerable features (= HRP) + CACS 420 (= severe/extensive plaque) + CT-FFR 0.74 (≤0.75 = I+) -> CAD-RADS 3 / P / I+ / HRP -> Intensive statin/preventive therapy + anti-anginals + consider ICA!',
    clinicalManagementImplications:
      'Memorize the 4 High-Risk Plaque (HRP) signs on CCTA (need ≥2 for HRP modifier): **Positive remodelling + Low-attenuation (<30 HU) + Spotty calcification + Napkin-ring sign**!',
    examinationPearl:
      'CAD-RADS 2.0 Quick Map: 3 = 50–69% | 4A = 70–99% (1–2V) | 4B = ≥50% LM or ≥70% 3V | 5 = 100% CTO! New in 2.0: P1–P4 plaque burden + I+/I−/I± (CT-FFR ≤0.75 = I+, >0.80 = I−)! HRP (≥2 of 4): Positive remodelling, <30 HU core, Spotty calcium, Napkin-ring sign!',
    commonExaminationTrap:
      'Forgetting the 4 High-Risk Plaque features or mistaking CAD-RADS 4B (≥50% LM or ≥70% 3V) for a single 55% LAD lesion (CAD-RADS 3).',
    guidelineIds: [
      { id: 'scct-acc-aha-2022-cadrads2', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'scct-2021-plaque-cac-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct', 'angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0873',
    batchId: 'phase-7a-batch-18',
    title: 'Coronary perforation during PCI (Ellis Type III free extravasation) — immediate prolonged balloon tamponade, covered stent, pericardiocentesis, and delayed protamine rule',
    category: 'Interventional cardiology',
    subcategory: 'Acute cath-lab emergencies — Ellis Type III coronary perforation',
    learningObjective: 'Manage life-threatening Ellis Type III coronary artery perforation (frank contrast jet extravasating into pericardial space -> rapid cardiac tamponade!) immediately: (1) INSTANT prolonged 1:1 balloon tamponade proximal/at perforation site (maintaining wire access!), (2) notify team + IV fluids/pressors + urgent echo-guided pericardiocentesis if tamponade, (3) deliver a polytetrafluoroethylene (PTFE) COVERED STENT via ping-pong dual-guide technique if persistent, and (4) NEVER reverse heparin with protamine while balloons/wires/stents are still inside the coronary tree unless life-threatening refractory bleeding!',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 75,
    patientDemographics: '73-year-old woman undergoing high-pressure post-dilatation (22 atm) of a calcified mid-LAD stent who suddenly develops chest pain, hypotension (BP 76/48 mmHg), and a brisk Ellis Type III contrast jet streaming freely from the mid-LAD into the pericardial space.',
    medicalHistory: 'Guidewire remains positioned distally in the LAD; ACT is 290 seconds; bedside TTE shows rapidly accumulating haemopericardium with RV collapse.',
    clinicalExamination: 'BP 76/48 mmHg, HR 122 bpm, diaphoretic, rapidly worsening tamponade.',
    clinicalVignette:
      'During high-pressure post-dilatation of a heavily calcified mid-LAD stent in a 73-year-old woman, angiography suddenly reveals a brisk Ellis Type III coronary perforation streaming contrast freely into the pericardial space. Her BP drops to 76/48 mmHg and bedside echo confirms rapidly accumulating cardiac tamponade. Your coronary guidewire is STILL in the distal LAD and ACT is 290 seconds. What is the IMMEDIATE first-second step and definitive cath-lab rescue sequence?',
    investigations: [
      { label: 'Emergency Angiogram & TTE', value: 'Ellis Type III free-jet mid-LAD perforation + acute haemopericardium tamponade (BP 76/48); wire still in distal LAD', abnormal: true },
    ],
    options: [
      'Pull out the coronary guidewire and guide catheter immediately and give IV protamine 100 mg before doing anything else',
      'Administer intracoronary adenosine and nitroglycerin to dilate the perforated segment',
      'Observe conservatively for 30 minutes because Ellis Type III perforations always seal spontaneously without tamponade',
      'IMMEDIATELY inflate a 1:1 sized semi-compliant balloon at low pressure (6–8 atm) directly across the mid-LAD perforation site (NEVER lose wire position!) for prolonged tamponade (5–15 min) to stop bleeding INSTANTLY, simultaneously perform echo-guided pericardiocentesis (autotransfusing pericardial blood if needed) for tamponade, prepare a PTFE-COVERED STENT (ideally via dual-guide "ping-pong" technique to minimize un-occluded bleed time!) if extravasation persists, and DELAY protamine reversal until after covered-stent/equipment removal to avoid catastrophic intracoronary thrombosis!',
      'Deploy a second drug-eluting stent over the perforation because open-cell DES struts seal Ellis Type III jets',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'An **Ellis Type III coronary perforation** (≥1 mm frank contrast jet streaming into the pericardial cavity or cardiac chamber) causes lethal cardiac tamponade within minutes and requires disciplined reflexive cath-lab choreography:\n1. **SECOND ZERO — PROLONGED BALLOON TAMPONADE**: **IMMEDIATELY** advance and inflate a 1:1 balloon at low pressure (4–8 atm) over the perforation site while **PRESERVING WIRE POSITION** -> halts bleeding instantaneously and buys time!\n2. **RELIEVE TAMPONADE**: Simultaneous echo/fluoro-guided **pericardiocentesis** with pigtail drain (and autotransfusion via femoral sheath if massive).\n3. **SEAL LARGE-VESSEL PERFORATION**: If extravasation persists after 10–15 min balloon tamponade -> deploy a **PTFE/polyurethane COVERED STENT** (using the **dual-guide "ping-pong" technique** — keeping the first tamponading balloon inflated while a second guide catheter delivers the covered stent right up to the site, minimizing bleed time!). *(Contrast: **Distal wire-tip perforation** in tiny <1.5 mm branches -> seal with **microcatheter fat/coils/thrombin/microspheres embolization**, NOT a covered stent!)*\n4. **PROTAMINE CAUTION**: Avoid premature protamine reversal while guidewires/balloons/catheters remain inside the coronary artery (triggers instant massive thrombosis of the entire coronary tree!) — reserve protamine ONLY after equipment removal or for refractory life-threatening bleeding!',
    incorrectOptionExplanations: {
      '0': 'Pulling the wire loses access to tamponade or stent the perforation, and immediate protamine with intravascular hardware causes fatal coronary/catheter thrombosis!',
      '1': 'Adenosine and nitroglycerin worsen hypotension and bleeding — strictly useless/harmful in perforation.',
      '2': 'Ellis Type III perforation carries ~20–40% mortality if untreated and causes fatal tamponade within minutes — NEVER observe passively!',
      '4': 'Standard open-cell drug-eluting stents allow blood to pour straight through the struts — ONLY a **covered stent** seals a large-vessel Ellis Type III perforation!',
    },
    pathophysiology:
      'High-pressure oversizing against eccentric calcific spikes tears the adventitia/external elastic lamina, ejecting arterial-pressure blood directly into the low-pressure pericardial sac.',
    clinicalReasoning:
      'Mid-LAD Ellis Type III jet + tamponade + wire in place -> (1) IMMEDIATE 1:1 low-pressure balloon tamponade (keep wire!) -> (2) Urgent pericardiocentesis -> (3) Covered stent (ping-pong technique) if persistent -> (4) Delay protamine until hardware out!',
    clinicalManagementImplications:
      'Remember **Ellis Classification**: Type I = extraluminal crater (no extravasation) | Type II = pericardial/myocardial blush (no jet) | **Type III** = frank ≥1 mm jet extravasation (highest tamponade/mortality!) | **Type III-CS (cavity spilling)** = drains into LV/RV/CS (benign, rarely causes tamponade!).',
    examinationPearl:
      'Ellis Type III Coronary Perforation Rescue: (1) IMMEDIATE 1:1 Balloon Tamponade (NEVER pull the wire!) | (2) Pericardiocentesis if tamponade | (3) Large vessel = Covered Stent (ping-pong dual guide); Distal small-branch wire perf = Coils/Fat embolization via microcatheter! | (4) Hold protamine until hardware removed unless desperate!',
    commonExaminationTrap:
      'Pulling the guidewire and giving immediate protamine (loses tamponade access + thromboses the vessel) or deploying a regular DES instead of a covered stent.',
    guidelineIds: [
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['angio', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0874',
    batchId: 'phase-7a-batch-18',
    title: 'No-reflow phenomenon during primary PCI — microvascular obstruction pathophysiology and targeted intracoronary vasodilators (adenosine, nicardipine/verapamil, nitroprusside, GP IIb/IIIa) via distal microcatheter',
    category: 'Interventional cardiology',
    subcategory: 'Coronary no-reflow phenomenon during primary PCI',
    learningObjective: 'Recognize coronary no-reflow (TIMI 0–1 flow after stenting despite a widely patent epicardial vessel without dissection/thrombus — caused by distal atherothrombotic microembolization, microvascular spasm, endothelial oedema, and neutrophil plugging), EXCLUDE mechanical epicardial causes first (dissection/thrombus/spasm), and administer targeted intracoronary microvascular vasodilators (adenosine, nicardipine/verapamil, nitroprusside, or epinephrine) delivered DISTALLY via a microcatheter/aspiration catheter!',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 75,
    patientDemographics: '62-year-old man undergoing primary PCI for a high-thrombus-burden late-presenting RCA STEMI (8 hours pain-to-balloon); immediately after post-dilating a 4.0 mm stent, flow abruptly drops from TIMI 3 to TIMI 0–1 with worsening chest pain and recurrent ST-segment elevation.',
    medicalHistory: 'No proximal/distal edge dissection or epicardial thrombus seen on IVUS/angiography; BP 116/72 mmHg, HR 78 bpm; ACT 310 seconds.',
    clinicalExamination: 'BP 116/72 mmHg, HR 78 bpm, recurrent severe chest pain and inferior ST elevation.',
    clinicalVignette:
      'A 62-year-old man undergoes primary PCI for an 8-hour-old thrombus-rich inferior STEMI. Immediately after post-dilating a well-expanded 4.0 mm mid-RCA stent, epicardial flow abruptly stalls to TIMI 1 with recurrent severe chest pain and ST re-elevation. Angiography and IVUS confirm a widely patent stent with ZERO edge dissection, ZERO epicardial spasm, and ZERO residual luminal thrombus (ACT 310 seconds; BP 116/72 mmHg, HR 78 bpm). What is the diagnosis and MOST effective immediate intracoronary intervention?',
    investigations: [
      { label: 'Post-Stent Angiogram & IVUS', value: 'Abrupt TIMI 1 flow with patent expanded stent, NO dissection, NO thrombus, ACT 310 s (Coronary No-Reflow)', abnormal: true },
    ],
    options: [
      'Coronary no-reflow (acute microvascular obstruction/spasm/microembolization) — advance a distal microcatheter (or dual-lumen catheter) into the distal RCA to deliver microvascular vasodilators directly to the distal arteriolar bed (intracoronary ADENOSINE, NICARDIPINE/VERAPAMIL, or NITROPRUSSIDE — and consider bailout GP IIb/IIIa inhibitor if heavy residual thrombus!), avoiding futile repeated high-pressure balloon inflations or unnecessary extra stents!',
      'Deploy two additional overlapping drug-eluting stents across the normal distal RCA',
      'Perform repeated 24 atm post-dilatations inside the mid-RCA stent to force blood distally',
      'Administer intravenous protamine immediately to reverse heparin',
      'Administer intracoronary nitroglycerin via the guiding catheter ONLY because nitroglycerin is the strongest distal microvascular (<200 µm) vasodilator',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Abrupt drop to **TIMI 0–1 flow** immediately after stenting/post-dilatation (especially in late-presenting thrombus-rich STEMI or degenerated saphenous vein grafts!) despite a confirmed patent epicardial vessel without dissection/thrombus is **CORONARY NO-REFLOW (Microvascular Obstruction)**!\nCritical Management Rules:\n1. **Rule out mechanical mimics FIRST** (edge dissection, acute stent thrombosis, air embolism, epicardial spasm, low ACT!).\n2. **Deliver Drugs DISTALLY via a Microcatheter**: Injecting drugs through the proximal guide catheter fails when forward flow is TIMI 0–1 (the drug simply washes back into the aorta!). Advance a **microcatheter** into the distal vessel so the drug reaches the occluded microvascular bed directly!\n3. **Targeted Microvascular (<200 µm arteriolar) Vasodilators**:\n   - **Intracoronary Adenosine** (60–200 µg boluses — watch transient AV block in RCA!)\n   - **Intracoronary Nicardipine (100–200 µg) or Verapamil (100–200 µg)** (watch bradycardia/hypotension!)\n   - **Intracoronary Sodium Nitroprusside** (50–200 µg — direct NO donor effective in microvessels; watch BP!)\n   - **Intracoronary Epinephrine** (50–200 µg — rescue in refractory hypotensive no-reflow!)\n   - **Bailout GP IIb/IIIa inhibitor** (tirofiban/eptifibatide) if high thrombus microembolization!\n4. **WHY NITROGLYCERIN ALONE FAILS**: Nitroglycerin requires enzymatic conversion inside large epicardial vessels (>200 µm) and has **MINIMAL vasodilatory effect on <100–200 µm resistance arterioles** — hence it treats epicardial spasm, NOT microvascular no-reflow!',
    incorrectOptionExplanations: {
      '1': 'Extra stents do not open occluded distal microvessels and only worsen distal embolization and stent thrombosis risk.',
      '2': 'Repeated high-pressure balloon inflations crush more plaque/thrombus distally and catastrophically WORSEN no-reflow!',
      '3': 'Reversing heparin (protamine) during active STEMI PCI triggers massive lethal acute stent thrombosis!',
      '4': 'Nitroglycerin dilates large epicardial conductance arteries (>200 µm) and has virtually ZERO activity on distal microvascular resistance arterioles (<200 µm) — AND injecting proximally into a TIMI 0–1 vessel fails to reach the distal bed!',
    },
    pathophysiology:
      'Mechanical crushing of lipid/thrombus-rich plaque showers microemboli into distal capillaries while ischaemia-reperfusion induces endothelial swelling, neutrophil plugging, and severe arteriolar microvascular spasm.',
    clinicalReasoning:
      'Late thrombus-rich RCA STEMI -> Post-dilatation -> Abrupt TIMI 1 flow + IVUS patent stent/no dissection -> Coronary No-Reflow -> Distal MICROCATHETER delivery of IC Adenosine / Nicardipine / Nitroprusside (± bailout GP IIb/IIIa)! (GTN alone fails in <200 µm microvessels!)',
    clinicalManagementImplications:
      'Remember **SVG PCI**: Embolic protection devices (distal filter wires) and avoiding aggressive high-pressure post-dilatation (direct stenting!) are classic strategies to prevent devastating SVG no-reflow!',
    examinationPearl:
      'Coronary No-Reflow (TIMI 0–1, Patent Epicardial Vessel on IVUS): Deliver IC Adenosine, Nicardipine/Verapamil, or Nitroprusside (or IC Epinephrine if hypotensive) DISTALLY via a MICROCATHETER! Why NOT nitroglycerin alone? GTN only dilates >200 µm epicardial vessels (useless on <200 µm microvessels)! Never re-balloon aggressively!',
    commonExaminationTrap:
      'Injecting nitroglycerin proximally down the guiding catheter (neither reaches the distal bed nor dilates <200 µm microvessels!) or repeating high-pressure post-dilatation.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0875',
    batchId: 'phase-7a-batch-18',
    title: 'TAVI coronary obstruction risk — low coronary ostia (<10–12 mm), narrow sinus of Valsalva (<30 mm), valve-in-valve VTC <4 mm, and BASILICA leaflet laceration',
    category: 'Interventional cardiology',
    subcategory: 'Pre-TAVI CT planning and coronary obstruction prevention',
    learningObjective: 'Identify high-risk pre-TAVI CT anatomical predictors of catastrophic acute coronary artery obstruction (low coronary ostial height <10–12 mm, narrow sinus of Valsalva <30 mm, long bulky calcified leaflets, and in Valve-in-Valve TAVI a Virtual Transcatheter-to-Coronary [VTC] distance <4 mm or externally mounted surgical leaflets like Mitroflow/Trifecta!), and know preventive techniques (coronary wire/chimney stent protection or BASILICA electrosurgical leaflet laceration).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Risk stratification',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '81-year-old woman with severe degeneration of a 21 mm externally-mounted stented surgical bioprosthesis (Trifecta) referred for Valve-in-Valve TAVI; pre-TAVI CT shows left main coronary ostial height 7.5 mm, narrow sinus of Valsalva 26 mm, and Virtual Transcatheter-to-Coronary (VTC) distance 2.8 mm.',
    medicalHistory: 'High surgical risk for redo sternotomy (STS 9.2%); normal proximal coronary arteries.',
    clinicalExamination: 'BP 118/72 mmHg, HR 72 bpm, harsh systolic murmur, NYHA III.',
    clinicalVignette:
      'An 81-year-old high-surgical-risk woman (STS 9.2%) with a degenerated 21 mm surgical bioprosthetic aortic valve (externally mounted leaflets) is evaluated for Valve-in-Valve (ViV) TAVI. Pre-procedural ECG-gated CT reveals: left main coronary ostial height = 7.5 mm (<10 mm), narrow sinus of Valsalva diameter = 26 mm (<30 mm), and a Virtual Transcatheter-to-Coronary (VTC) distance of **2.8 mm** (<4.0 mm). What major procedural complication is she at EXTREME risk for, and which specialized preventive strategy should the Heart Team plan?',
    investigations: [
      { label: 'Pre-ViV TAVI Cardiac CT', value: 'Externally-mounted 21 mm bioprosthesis, LM height 7.5 mm (<10), SoV 26 mm (<30), VTC distance 2.8 mm (<4.0 mm!)', abnormal: true },
    ],
    options: [
      'Isolated right bundle branch block requiring no coronary precautions',
      'Paravalvular leak only — oversize the TAVI valve by 25% to expand the surgical sewing ring',
      'Minimal risk — perform standard unprotected Valve-in-Valve TAVI without coronary protection because surgical stents shield the coronary ostia',
      'Zero risk of coronary obstruction unless VTC exceeds 10 mm',
      'EXTREME risk of catastrophic ACUTE LEFT MAIN CORONARY OBSTRUCTION (carrying ~40–50% mortality!) — driven by externally mounted surgical leaflets pinned open against the narrow sinus/low LM ostium with VTC <4.0 mm (2.8 mm)! Prevent proactively using **BASILICA** (Bioprosthetic or Native Aortic Scallop Intentional Laceration to prevent Iatrogenic Coronary Artery obstruction — electrosurgically splitting the left coronary leaflet before ViV deployment!) OR upfront coronary protection / chimney stenting (or consider redo surgery if feasible)!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Acute coronary artery obstruction during TAVI (~0.7% native TAVI, jumping 4–6× higher to **~2.5–3.5% in Valve-in-Valve TAVI!**) carries **~40–50% acute mortality** and is **PREVENTABLE ONLY BY PRE-PROCEDURAL CT RECOGNITION** (2019 SCCT TAVI CT & 2020 EACVI/SCCT Structural CT Guidelines)!\nClassic Pre-TAVI CT Red Flags:\n1. **Low coronary ostial height**: **<10–12 mm** above the annular plane (here **7.5 mm!**)\n2. **Narrow Sinus of Valsalva (SoV)**: **<30 mm** (here **26 mm!**)\n3. **Valve-in-Valve Virtual Transcatheter-to-Coronary (VTC) distance <4.0 mm** (here **2.8 mm — EXTREME RISK!**) — especially with **stentless** surgical valves or **externally mounted leaflet** bioprostheses (Mitroflow, Trifecta) where deploying the TAVI pushes the tall surgical leaflet into a solid cylinder covering the coronary ostium!\n4. **Preventive Interventions**: **BASILICA** (electrosurgical catheter laceration splitting the offending leaflet right in front of the coronary ostium so blood flows freely through the split!) OR upfront coronary wire/balloon/snorkel-chimney stent protection (or redo SAVR if operable)!',
    incorrectOptionExplanations: {
      '0': 'This CT profile screams catastrophic left main coronary occlusion, not benign RBBB.',
      '1': 'Oversizing inside a narrow 26 mm root with 2.8 mm VTC guarantees lethal left main occlusion and risks catastrophic annular/root rupture!',
      '2': 'Stented bioprostheses with externally mounted leaflets (Trifecta/Mitroflow) carry the HIGHEST (not lowest!) risk of ViV coronary obstruction because their tall leaflets extend outside the posts right up to the sinotubular junction/coronary ostia!',
      '3': 'Risk increases as VTC gets SMALLER (<4 mm = high risk; >6 mm = low risk), NOT larger!',
    },
    pathophysiology:
      'Expanding a transcatheter valve pushes native calcified leaflets or tall surgical bioprosthetic leaflets outward into a cylindrical "covered wall"; if the sinus is narrow (<30 mm), coronary ostium low (<10 mm), and VTC <4 mm, the displaced leaflet seals off the left main ostium completely.',
    clinicalReasoning:
      'ViV TAVI (externally mounted bioprosthesis) + LM height 7.5 mm (<10) + SoV 26 mm (<30) + VTC 2.8 mm (<4 mm!) -> Extreme risk of fatal acute LM obstruction -> Plan BASILICA leaflet laceration (or chimney coronary protection / redo SAVR)!',
    clinicalManagementImplications:
      'Remember the second pre-TAVI CT life-saver: **Annular / LVOT heavy asymmetric calcification** -> avoid aggressive balloon-expandable oversizing (>20%) to prevent fatal **annular rupture** (favour self-expanding valve instead)!',
    examinationPearl:
      'Pre-TAVI CT Coronary Obstruction Red Flags (SCCT 2019): Coronary height <10–12 mm + Sinus of Valsalva <30 mm + ViV VTC distance <4 mm (especially externally-mounted Trifecta/Mitroflow or stentless surgical valves!) -> Prevent with BASILICA leaflet laceration or coronary chimney protection!',
    commonExaminationTrap:
      'Performing unprotected ViV TAVI with VTC 2.8 mm (<4 mm) or thinking larger VTC increases risk (smaller VTC <4 mm = extreme risk!).',
    guidelineIds: [
      { id: 'scct-2019-tavi-ct-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'eacvi-scct-2020-structural-ct', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct', 'angio'],
  }),
];
