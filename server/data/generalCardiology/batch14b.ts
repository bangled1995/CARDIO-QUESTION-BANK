/**
 * Phase 7A General Cardiology Question Bank — Batch 14B (GC-0664 to GC-0675)
 * Categories: Electrophysiology and cardiac devices (2), Valvular heart disease (3),
 * Echocardiography principles (3), Advanced cardiac imaging (2), Interventional cardiology (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_14B: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0664',
    batchId: 'phase-7a-batch-14',
    title: 'BLOCK-HF / physiologic pacing: CRT or conduction system pacing for AV block with LVEF 36–50% and high RV pacing burden',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Pacing-induced cardiomyopathy and physiologic pacing',
    learningObjective: 'Apply the 2021 ESC Pacing/CRT Guidelines (Class I, Level A — BLOCK-HF) and 2023 HRS Physiologic Pacing Guidelines: in patients with HFrEF (LVEF ≤40% in ESC; ≤50% in ACC/HRS) who have a pacing indication for high-grade AV block expecting >20–40% ventricular pacing, implant cardiac resynchronisation therapy (CRT) or conduction system pacing (LBBAP/HBP) rather than conventional RV apical pacing.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '70-year-old man with Mobitz type II second-degree AV block, LVEF 38%, and narrow baseline QRS (104 ms).',
    medicalHistory: 'Ischaemic cardiomyopathy (LVEF 38%, NYHA II) on GDMT; presented with presyncope and persistent 2:1 Mobitz II AV block.',
    clinicalExamination: 'BP 122/68 mmHg, HR 38 bpm, clear lungs, no peripheral oedema.',
    clinicalVignette:
      'A 70-year-old man with ischaemic heart failure (LVEF 38%, NYHA class II) on optimal GDMT presents with presyncope and persistent 2:1 Mobitz type II AV block with a ventricular rate of 38 bpm and narrow conducted QRS (104 ms). He is expected to require >80% ventricular pacing. Under the 2021 ESC Pacing/CRT and 2023 HRS Physiologic Pacing Guidelines, what is the most appropriate permanent pacing strategy?',
    investigations: [
      { label: 'ECG & Rhythm', value: 'Persistent 2:1 Mobitz type II AV block, ventricular rate 38 bpm, narrow conducted QRS 104 ms', abnormal: true },
      { label: 'Echocardiogram', value: 'LVEF 38% (≤40%), mild global hypokinesia', abnormal: true },
    ],
    options: [
      'Implant a standard dual-chamber (DDD) RV apical pacemaker because his baseline intrinsic QRS is narrow (<130 ms)',
      'Implant a single-chamber leadless RV pacemaker (VVI) to minimize infection risk',
      'Implant cardiac resynchronisation therapy (CRT-P or CRT-D, Class I Level A per BLOCK-HF) — or conduction system pacing (left bundle branch area pacing, Class IIa) — rather than conventional RV apical pacing to prevent pacing-induced LV deterioration',
      'Defer pacing permanently and start oral theophylline',
      'Implant a subcutaneous ICD alone because LVEF is 38%',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Even when baseline QRS is narrow (<120 ms), a patient with high-grade AV block requiring predominant ventricular pacing (>40–80%) WILL have a wide, dyssynchronous paced QRS if given conventional RV apical pacing—which precipitates progressive LV dysfunction and heart failure hospitalisations! In the BLOCK-HF trial, biventricular CRT reduced death, urgent HF visits, and ≥15% LVESVi enlargement by 26% compared with RV pacing in AV block patients with LVEF ≤50%. Accordingly, the 2021 ESC Pacing Guidelines give a Class I, Level A recommendation for CRT over RV pacing in patients with HFrEF (LVEF <40%, regardless of NYHA class or baseline QRS!) who have an indication for ventricular pacing for high-degree AV block—and the 2023 HRS Physiologic Pacing Guidelines extend this to LVEF 36–50% with substantial pacing (>20–40%) using CRT or Left Bundle Branch Area Pacing (LBBAP)!',
    incorrectOptionExplanations: {
      '0': 'Baseline narrow QRS is irrelevant when 2:1 Mobitz II AV block mandates >80% ventricular pacing; conventional RV apical pacing causes severe iatrogenic dyssynchrony and worsens HFrEF (Class III/avoided when LVEF <40%).',
      '1': 'Single-chamber RV VVI pacing causes BOTH AV dyssynchrony AND interventricular dyssynchrony, severely worsening LVEF 38%.',
      '3': 'Mobitz II AV block is infra-Hisian and carries high risk of sudden asystole; permanent pacing is Class I mandatory.',
      '4': 'Subcutaneous ICD provides zero bradycardia pacing and cannot treat 2:1 AV block.',
    },
    pathophysiology:
      'Right ventricular apical pacing bypasses the His-Purkinje system, creating an LBBB-like electrical activation delay that induces septum-to-lateral mechanical dyssynchrony and pacing-induced cardiomyopathy.',
    clinicalReasoning:
      'High-grade AV block (2:1 Mobitz II, >80% pacing expected) + LVEF 38% (<40%) -> CRT (Class I, BLOCK-HF) or physiologic LBBAP, REGARDLESS of narrow intrinsic QRS (104 ms)!',
    clinicalManagementImplications:
      'Remember the ESC vs ACC/HRS LVEF cutoff nuance: ESC 2021 sets Class I CRT for AV block at LVEF <40% (and Class IIa for LVEF >40% with LBBAP/HBP when pacing >20–40%), while 2023 HRS/ACC extends physiologic pacing (CRT or CSP) up to LVEF 36–50%!',
    examinationPearl:
      'AV Block + Reduced LVEF = BLOCK-HF Rule! Even if intrinsic QRS is NARROW (104 ms), high-grade AV block + LVEF <40% (ESC Class I) [or ≤50% ACC/HRS] -> Implant CRT (or LBBAP), NEVER conventional RV apical pacing!',
    commonExaminationTrap:
      'Choosing a standard DDD RV apical pacemaker because the intrinsic QRS is narrow (<130 ms) while overlooking that AV block will require >80% ventricular pacing in LVEF 38%.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'hrs-2023-physiologic-pacing', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0665',
    batchId: 'phase-7a-batch-14',
    title: 'MRI safety in patients with CIEDs (MR-conditional vs legacy non-MR-conditional systems and abandoned leads)',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Cardiac implantable electronic devices (CIED) MRI safety',
    learningObjective: 'Apply the 2017 HRS and 2021 ESC CIED MRI consensus: MR-conditional systems can undergo MRI following manufacturer programming, legacy non-MR-conditional intact systems CAN safely undergo 1.5T MRI under a structured institutional protocol (MagnaSafe/Class IIa), whereas abandoned/fractured epicardial leads carry high heating risk and require specialist risk-benefit review.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '73-year-old man with a 2012 legacy (non-MR-conditional) dual-chamber pacemaker requiring urgent 1.5T brain/spine MRI for suspected spinal cord compression.',
    medicalHistory: 'Complete heart block (pacemaker-dependent); intact dual-chamber transvenous generator and leads implanted 11 years ago; no abandoned leads, normal impedances/thresholds.',
    clinicalExamination: 'BP 126/74 mmHg, HR 65 bpm (paced), progressive lower extremity weakness.',
    clinicalVignette:
      'A 73-year-old pacemaker-dependent man with an intact legacy (non-MR-conditional) dual-chamber transvenous pacemaker implanted in 2012 presents with acute progressive leg weakness and suspected thoracic spinal cord compression requiring urgent 1.5T MRI. Interrogation confirms normal battery voltage, normal lead impedances, and no abandoned or epicardial leads. Under the 2017 HRS CIED-MRI consensus and 2021 ESC Pacing Guidelines, how should MRI imaging be managed?',
    investigations: [
      { label: 'Device Interrogation', value: 'Intact legacy non-MR-conditional transvenous DDD pacemaker; pacemaker-dependent; normal impedances/thresholds; NO abandoned or epicardial leads', abnormal: false },
    ],
    options: [
      '1.5T MRI CAN be performed safely under a standardized institutional protocol (Class IIa — MagnaSafe): reprogram to asynchronous pacing mode (DOO/VOO) since he is pacemaker-dependent, maintain continuous ECG/pulse oximetry monitoring with resuscitation/EP support available, and re-interrogate/restore original settings immediately post-scan',
      'MRI is strictly and absolutely contraindicated forever in all non-MR-conditional pacemakers; extract the entire device before scanning',
      'Perform MRI without reprogramming the pacemaker because magnet mode automatically prevents oversensing',
      'Reprogram the pacemaker to ODO (pacing completely off) during the MRI scan to prevent lead heating',
      'Proceed directly to a 3.0T MRI without cardiology supervision because thoracic imaging avoids the generator',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Based on the landmark MagnaSafe Registry (1,500 non-thoracic 1.5T MRIs with zero deaths or lead failures) and Johns Hopkins thoracic MRI series, both the 2017 HRS Expert Consensus (Class IIa) and 2021 ESC Pacing Guidelines (Class IIa) confirm that patients with INTACT legacy non-MR-conditional transvenous pacemakers or ICDs CAN safely undergo 1.5T MRI when clinically indicated (no abandoned leads, no fractured/epicardial leads, generator implanted >6 weeks prior), using a structured checklist: (1) Program PACEMAKER-DEPENDENT patients to ASYNCHRONOUS mode (DOO/VOO) so RF electromagnetic interference cannot cause pacing inhibition/asystole (for ICDs, disable tachyarrhythmia therapies!), (2) Continuous ECG/SpO2 monitoring with external defibrillator/EP-trained staff present, and (3) Full interrogation and restoration of baseline programming immediately post-MRI!',
    incorrectOptionExplanations: {
      '1': 'Extracting an intact 11-year-old pacemaker solely to obtain a 1.5T MRI carries far greater morbidity/mortality risk than performing a protocolized 1.5T MRI (Class IIa).',
      '2': 'Leaving a pacemaker in demand mode (DDD) during MRI risks RF oversensing and lethal asystole in a pacemaker-dependent patient.',
      '3': 'Turning pacing OFF (ODO) in a pacemaker-dependent patient with complete heart block causes immediate cardiac arrest (ODO/inhibiting mode is only for NON-dependent patients!).',
      '4': 'Legacy non-MR-conditional safety protocols are validated primarily at 1.5T (not unsupervised 3.0T) and always require formal cardiology/EP programming and monitoring.',
    },
    pathophysiology:
      'Time-varying radiofrequency and gradient magnetic fields can induce oversensing (inhibiting demand pacing) or inappropriate ICD shocks; asynchronous DOO/VOO mode guarantees continuous ventricular capture throughout the scan.',
    clinicalReasoning:
      'Intact legacy non-MR-conditional DDD pacemaker (no abandoned/epicardial leads) + Pacemaker-dependent + Urgent 1.5T MRI -> SAFE under protocol (Class IIa): Program ASYNCHRONOUS (DOO/VOO) + monitor + re-interrogate post-MRI!',
    clinicalManagementImplications:
      'Remember the two highest-risk MRI exclusions requiring extreme caution/alternative imaging: ABANDONED/CAPPED leads (uncoupled tips act as RF heating antennas!) and EPICARDIAL leads.',
    examinationPearl:
      'CIED MRI Programming Rules (HRS 2017 / ESC 2021): Intact legacy non-MR-conditional device -> 1.5T MRI SAFE under protocol (Class IIa)! Pacemaker-DEPENDENT -> ASYNCHRONOUS (DOO/VOO)! Non-dependent -> ODO/inhibiting or asynchronous! ICD -> Turn TACHY therapies OFF! Watch out for ABANDONED or EPICARDIAL leads!',
    commonExaminationTrap:
      'Claiming legacy non-MR-conditional pacemakers are an absolute contraindication to 1.5T MRI, or programming ODO (pacing off) in a pacemaker-dependent patient.',
    guidelineIds: [
      { id: 'hrs-2017-cied-mri-consensus', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0666',
    batchId: 'phase-7a-batch-14',
    title: 'ESC/EACTS 2025 VHD update: SAVR vs TAVI age threshold lowered to 70 years for tricuspid severe aortic stenosis',
    category: 'Valvular heart disease',
    subcategory: 'Aortic stenosis intervention selection (SAVR vs TAVI)',
    learningObjective: 'Apply the 2025 ESC/EACTS Valvular Heart Disease Guidelines update on mode of intervention in tricuspid severe aortic stenosis: TAVI is Class I preferred in patients aged ≥70 years (lowered from ≥75 years in 2021!) with suitable transfemoral anatomy, whereas SAVR is Class I preferred in patients <70 years at low surgical risk.',
    difficulty: 'Advanced',
    questionType: 'ESC versus ACC/AHA recommendation comparison',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '72-year-old active man with symptomatic severe tricuspid calcific aortic stenosis and low surgical risk.',
    medicalHistory: 'STS-PROM 1.9%, tricuspid heavily calcified aortic valve (AVA 0.72 cm², mean gradient 48 mmHg), normal coronary arteries, ideal 8 mm non-calcified iliofemoral access on TAVI CT.',
    clinicalExamination: 'BP 128/74 mmHg, HR 72 bpm, harsh crescendo-decrescendo systolic murmur with soft A2.',
    clinicalVignette:
      'A 72-year-old active man presents with exertional dyspnoea (NYHA II) due to severe tricuspid calcific aortic stenosis (AVA 0.72 cm², mean gradient 48 mmHg, LVEF 62%). His STS-PROM score is 1.9% (low surgical risk), coronary angiography is normal, and pre-procedural gated CT confirms a tricuspid aortic valve with favourable coronary heights (15 mm) and wide non-tortuous transfemoral access. Comparing the 2025 ESC/EACTS VHD Guidelines with the 2020 ACC/AHA VHD Guidelines, what is the current guideline recommendation?',
    investigations: [
      { label: 'Echo & Risk', value: 'Tricuspid severe AS (AVA 0.72 cm², mean gradient 48 mmHg, LVEF 62%), STS-PROM 1.9%', abnormal: true },
      { label: 'Gated TAVI CT', value: 'Tricuspid annulus, coronary heights 15 mm, 8 mm non-calcified iliofemoral arteries', abnormal: false },
    ],
    options: [
      'Both 2025 ESC/EACTS and 2020 ACC/AHA strictly mandate surgical AVR until age ≥80 years in low-risk patients',
      'Under the 2025 ESC/EACTS VHD Guidelines (lowering the age cutoff from 75 to 70 years based on DEDICATE/NOTION/PARTNER 3/Evolut Low Risk), transfemoral TAVI is now Class I recommended for tricuspid severe AS in patients aged ≥70 years (and within the 65–80 shared-decision TAVI/SAVR window in 2020 ACC/AHA)',
      'Balloon aortic valvuloplasty alone is Class I definitive therapy at age 72',
      'Bicuspid aortic stenosis at age 55 has the exact same Class I TAVI indication as tricuspid AS at age 72',
      'Mechanical SAVR is Class I preferred over bioprosthetic/TAVI valves in all patients aged 70–75 years',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'A major landmark update in the 2025 ESC/EACTS Valvular Heart Disease Guidelines is lowering the age threshold for Class I transfemoral TAVI in tricuspid severe aortic stenosis from ≥75 years (in 2021) down to ≥70 years (Class I, Level A), supported by longer-term durability data from PARTNER 3, Evolut Low Risk, NOTION (10-year), and DEDICATE-DZHK6! For patients <70 years at low surgical risk (or with bicuspid anatomy/concomitant surgical disease), SAVR remains Class I preferred. By comparison, the 2020 ACC/AHA VHD Guidelines recommend SAVR for <65 years, TAVI for >80 years, and Heart Team shared decision-making between SAVR and TAVI for ages 65–80 years.',
    incorrectOptionExplanations: {
      '0': 'Neither guideline restricts TAVI to ≥80 years; 2025 ESC/EACTS recommends transfemoral TAVI at ≥70 years (Class I) for tricuspid AS, and 2020 ACC/AHA includes 65–80 years as a shared-decision zone.',
      '2': 'Balloon aortic valvuloplasty has high 6-month restenosis and is only a palliative or bridge procedure, never definitive therapy.',
      '3': 'Bicuspid aortic stenosis (especially younger patients <70 years with calcified raphe/aortopathy) generally favours SAVR over TAVI due to higher paravalvular leak, pacemaker, and annular rupture risks.',
      '4': 'Mechanical valves are generally favoured in younger patients (<50–60 years) with long life expectancy; bioprosthetic valves or TAVI are preferred above age 65–70.',
    },
    pathophysiology:
      'Transfemoral TAVI avoids sternotomy and cardiopulmonary bypass with equivalent or lower 5-year mortality/stroke in older adults, while lifetime management (valve-in-valve feasibility, coronary re-access, pacemaker risk) guides younger (<70) surgical preference.',
    clinicalReasoning:
      'Age 72 + Tricuspid severe AS + Ideal transfemoral TAVI anatomy -> 2025 ESC/EACTS Class I Transfemoral TAVI (age threshold lowered from 75 -> 70 years!) & 2020 ACC/AHA 65–80 shared-decision TAVI/SAVR!',
    clinicalManagementImplications:
      'Always evaluate lifetime management on TAVI CT: annular dimensions, calcium distribution, membranous septum length (pacemaker risk), coronary ostial height, and sinus of Valsalva width for future valve-in-valve feasibility.',
    examinationPearl:
      '2025 ESC/EACTS VHD Headline Update: Tricuspid Severe AS TAVI Age Cutoff DROPPED from ≥75 (2021) to ≥70 YEARS (Class I, Level A)! (<70 + low risk -> SAVR Class I; 2020 ACC/AHA = <65 SAVR, 65–80 Shared Decision, >80 TAVI!)',
    commonExaminationTrap:
      'Citing the outdated superseded 2021 ESC cutoff of ≥75 years instead of the updated 2025 ESC/EACTS ≥70 years threshold.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['ct', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0667',
    batchId: 'phase-7a-batch-14',
    title: 'Mitral transcatheter edge-to-edge repair (M-TEER / COAPT criteria) in ventricular secondary mitral regurgitation',
    category: 'Valvular heart disease',
    subcategory: 'Secondary mitral regurgitation and M-TEER selection',
    learningObjective: 'Distinguish COAPT-like "disproportionate" severe ventricular secondary MR (severe MR EROA ≥0.3–0.4 cm², LVEF 20–50%, LVESD ≤70 mm, persistent symptoms despite maximal GDMT + CRT) benefitting strongly from M-TEER (Class I in 2025 ESC/EACTS) from MITRA-FR-like end-stage massively dilated LV with moderate MR.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 80,
    patientDemographics: '68-year-old man with HFrEF (LVEF 32%), severe ventricular secondary MR (EROA 0.42 cm²), and persistent NYHA III symptoms despite 6 months of maximal GDMT + CRT-D.',
    medicalHistory: 'Ischaemic cardiomyopathy; on maximally tolerated sacubitril/valsartan, carvedilol, spironolactone, dapagliflozin, and CRT-D for 6 months; LVESD 58 mm, PASP 52 mmHg, no severe RV failure.',
    clinicalExamination: 'BP 110/68 mmHg, HR 66 bpm, grade 3/6 apical pansystolic murmur, mild bibasal crackles.',
    clinicalVignette:
      'A 68-year-old man with ischaemic HFrEF (LVEF 32%) remains in NYHA class III with 2 recent HF hospitalisations despite 6 months of maximally tolerated quadruple GDMT and a well-functioning CRT-D. Echocardiography shows severe ventricular secondary mitral regurgitation (EROA 0.42 cm², regurgitant volume 64 mL), LVESD 58 mm (≤70 mm), PASP 52 mmHg (<70 mmHg), preserved RV systolic function, and favourable central A2-P2 mitral leaflet anatomy. Under the 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines, what is the most appropriate next intervention?',
    investigations: [
      { label: 'Echocardiogram (on GDMT+CRT)', value: 'LVEF 32%, LVESD 58 mm (≤70 mm), Severe secondary MR (EROA 0.42 cm², RVol 64 mL), PASP 52 mmHg, central A2-P2 jet', abnormal: true },
    ],
    options: [
      'Refer for mitral transcatheter edge-to-edge repair (M-TEER) because he meets all COAPT/RESHAPE-HF2 criteria (persistent symptomatic severe ventricular secondary MR despite maximal GDMT + CRT, LVEF 20–50%, LVESD ≤70 mm, PASP <70 mmHg, suitable leaflet anatomy) to reduce HF hospitalisations and improve survival',
      'Perform isolated surgical mechanical mitral valve replacement as first-line therapy',
      'Defer all valve intervention because MITRA-FR proved M-TEER has zero benefit in any secondary MR',
      'Discontinue sacubitril/valsartan so LV preload increases and closes the mitral leaflets',
      'Implant an intra-aortic balloon pump permanently as destination therapy',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'This patient exemplifies the COAPT (and RESHAPE-HF2) responder profile: truly SEVERE ventricular secondary MR (EROA 0.42 cm², RVol 64 mL) out of proportion to a moderately (not end-stage) dilated LV (LVESD 58 mm ≤70 mm, LVEF 32% within 20–50%), no severe pulmonary hypertension (PASP <70 mmHg) or severe RV failure, and persistent NYHA II–IV symptoms despite optimized quadruple GDMT + CRT. In COAPT (and 5-year follow-up), M-TEER dramatically reduced HF hospitalisations (HR 0.53) and all-cause mortality (HR 0.62, NNT ~6) — earning a Class I (2025 ESC/EACTS) / Class IIa (2020 ACC/AHA) recommendation for M-TEER in COAPT-eligible symptomatic ventricular secondary MR!',
    incorrectOptionExplanations: {
      '1': 'Isolated mitral valve surgery for ventricular secondary MR without a concomitant CABG indication has high operative mortality and no proven survival benefit over GDMT/M-TEER.',
      '2': 'MITRA-FR enrolled patients with less severe MR (mean EROA 0.31 cm²), much larger end-stage LVs, and non-optimized GDMT; COAPT and RESHAPE-HF2 proved major clinical benefit when strict selection criteria and optimized GDMT are applied.',
      '3': 'Stopping ARNI worsens LV remodelling and secondary MR.',
      '4': 'IABP is strictly temporary acute support, never destination therapy.',
    },
    pathophysiology:
      'Approximating the tethered A2-P2 mitral scallops with a transcatheter clip immediately reduces systolic regurgitant volume, unloading LA pressure and interrupting the vicious cycle of LV volume overload.',
    clinicalReasoning:
      'Maximal GDMT + CRT failed -> Severe ventricular SMR (EROA 0.42) + LVEF 32% (20–50%) + LVESD 58 mm (≤70 mm) + PASP 52 (<70 mmHg) -> Exact COAPT profile -> M-TEER!',
    clinicalManagementImplications:
      'Always optimize quadruple GDMT AND CRT (if indicated) FIRST before re-evaluating secondary MR severity, because ~30–40% of severe SMR patients regress significantly with medical therapy + CRT alone.',
    examinationPearl:
      'COAPT M-TEER Eligibility Checklist: (1) Maximal GDMT + CRT first! (2) Severe ventricular SMR (EROA ≥0.3–0.4 cm²)! (3) LVEF 20–50%! (4) LVESD ≤70 mm! (5) PASP <70 mmHg & no severe RV failure! (6) Suitable central A2-P2 anatomy!',
    commonExaminationTrap:
      'Referring for M-TEER before optimizing quadruple GDMT/CRT, or sending isolated ventricular SMR straight to surgical MVR.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0668',
    batchId: 'phase-7a-batch-14',
    title: 'Severe primary tricuspid regurgitation and isolated tricuspid intervention timing before irreversible RV failure',
    category: 'Valvular heart disease',
    subcategory: 'Tricuspid regurgitation and TRI-SCORE risk stratification',
    learningObjective: 'Recognize that severe tricuspid regurgitation requires timely referral for surgical repair/replacement (or transcatheter T-TEER/TTVR in high-risk inoperable patients per TRILUMINATE/TRISCEND II) BEFORE irreversible RV dysfunction, renal/hepatic failure (high TRI-SCORE) occurs, and repair concomitant moderate TR with annular dilatation (≥40 mm / >21 mm/m²) during left-sided valve surgery.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '64-year-old woman undergoing surgical mitral valve repair for severe degenerative MR who also has moderate secondary TR with annular dilatation.',
    medicalHistory: 'Severe primary P2 flail MR; persistent AF; TTE shows moderate tricuspid regurgitation with tricuspid annulus diameter of 43 mm (24 mm/m²), preserved RV function, normal liver/renal function.',
    clinicalExamination: 'BP 122/74 mmHg, HR 74 bpm (AF), holosystolic apical murmur, mild JVP elevation.',
    clinicalVignette:
      'A 64-year-old woman with severe degenerative mitral regurgitation (P2 flail) is scheduled for surgical mitral valve repair. Preoperative echocardiography reveals moderate secondary tricuspid regurgitation (vena contracta 5 mm) with a dilated tricuspid annulus measuring 43 mm (24 mm/m²) in the apical 4-chamber view and preserved RV systolic function (TAPSE 19 mm). Under the 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines, what should be done regarding the tricuspid valve during mitral surgery?',
    investigations: [
      { label: 'Pre-op Echocardiogram', value: 'Severe primary P2 flail MR + Moderate secondary TR with tricuspid annulus 43 mm (≥40 mm / 24 mm/m² >21 mm/m²); TAPSE 19 mm', abnormal: true },
    ],
    options: [
      'Leave the tricuspid valve untouched because moderate secondary TR always resolves completely after mitral valve repair',
      'Perform concomitant surgical tricuspid annuloplasty (Class IIa) at the time of left-sided mitral surgery because tricuspid annular dilatation (≥40 mm or >21 mm/m²) predicts progressive late severe TR and redo isolated tricuspid surgery carries very high mortality',
      'Perform concomitant mechanical tricuspid valve replacement as standard over annuloplasty',
      'Cancel mitral valve repair and treat both valves with diuretics alone',
      'Implant a transcatheter tricuspid valve first and defer mitral surgery for 2 years',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Historically, leaving moderate TR with a dilated tricuspid annulus untouched during left-sided valve surgery led to late progressive severe TR and right heart failure, where redo isolated tricuspid surgery carries ~10–15% perioperative mortality. The CTSN randomized trial confirmed that adding concomitant tricuspid annuloplasty during mitral surgery significantly reduced progression to severe TR (albeit with a higher pacemaker rate). Accordingly, both the 2025 ESC/EACTS and 2020 ACC/AHA VHD Guidelines recommend concomitant tricuspid repair (Class I for severe TR; Class IIa for mild-to-moderate secondary TR WITH tricuspid annular dilatation ≥40 mm or >21 mm/m² by 2D echo, or prior signs of right heart failure)!',
    incorrectOptionExplanations: {
      '0': 'Once the tricuspid annulus dilates ≥40 mm (>21 mm/m²), structural annular remodelling frequently persists and progresses to severe TR even after successful mitral repair.',
      '2': 'Annuloplasty ring repair is strongly preferred over valve replacement (especially mechanical TVR, which carries high thrombosis risk in the low-pressure right heart).',
      '3': 'Symptomatic severe primary MR requires timely surgical repair (Class I).',
      '4': 'Left-sided severe primary MR is the primary surgical pathology and must be corrected first/concomitantly.',
    },
    pathophysiology:
      'Left atrial hypertension and atrial fibrillation dilate the anterior/posterior free-wall segments of the fibrous tricuspid annulus (≥40 mm), causing progressive leaflet malcoaptation even after left-sided haemodynamics improve.',
    clinicalReasoning:
      'Undergoing left-sided mitral surgery + Moderate secondary TR + Tricuspid annulus 43 mm (≥40 mm / >21 mm/m²) -> Concomitant tricuspid annuloplasty (Class IIa)!',
    clinicalManagementImplications:
      'For isolated severe symptomatic TR in inoperable/high-risk patients without severe pre-capillary PH or irreversible end-organ failure, transcatheter T-TEER (TRILUMINATE) or TTVR (TRISCEND II) is now recognized to significantly improve quality of life and TR severity.',
    examinationPearl:
      'Concomitant Tricuspid Repair Cutoffs during Left-Sided Valve Surgery: Severe TR = Class I! Mild-to-Moderate TR + Annulus ≥40 mm (or >21 mm/m²) = Class IIa concomitant annuloplasty! (Avoid redo isolated TV surgery later!)',
    commonExaminationTrap:
      'Ignoring a 43 mm dilated tricuspid annulus during mitral valve repair under the false belief that mitral repair alone always cures secondary TR.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0669',
    batchId: 'phase-7a-batch-14',
    title: 'ASE 2025 diastolic function update: interpreting elevated LA reservoir strain and E/e\' in preserved LVEF',
    category: 'Echocardiography principles',
    subcategory: 'Diastolic function assessment (ASE 2025 update)',
    learningObjective: 'Apply the 2025 ASE Diastolic Function Guidelines core parameters for diagnosing elevated LV filling pressures in preserved LVEF: reduced e\' velocities (septal <7 cm/s or lateral <10 cm/s), elevated average E/e\' (>14), elevated TR velocity (>2.8 m/s), dilated LA volume index (>34 mL/m²), and reduced LA reservoir strain (<18%) / pulmonary vein S/D <1 as key tie-breakers.',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 80,
    patientDemographics: '71-year-old woman with exertional dyspnoea, LVEF 62%, and borderline mitral inflow parameters.',
    medicalHistory: 'Hypertension, type 2 diabetes; resting TTE performed in sinus rhythm; TR jet envelope is incomplete/unmeasurable.',
    clinicalExamination: 'BP 138/80 mmHg, HR 72 bpm, mild exertional dyspnoea, clear lungs.',
    clinicalVignette:
      'A 71-year-old woman with hypertension and exertional dyspnoea undergoes resting transthoracic echocardiography in sinus rhythm. LVEF is 62%, mitral E velocity is 84 cm/s, A velocity is 78 cm/s (E/A 1.08), septal e\' is 5.2 cm/s, lateral e\' is 6.8 cm/s (average E/e\' = 14.0), and LAVI is 39 mL/m². No measurable tricuspid regurgitation jet is obtainable. Speckle-tracking echocardiography measures a left atrial reservoir strain (LASr) of 14% (reduced <18%) and pulmonary vein Doppler shows S/D ratio of 0.72 (<1.0). Under the 2025 ASE Diastolic Function Guidelines, what is the diastolic interpretation?',
    investigations: [
      { label: 'Mitral & Tissue Doppler', value: 'E/A 1.08 (E 84 cm/s), septal e\' 5.2, lateral e\' 6.8 (avg E/e\' 14.0), LAVI 39 mL/m², TR jet unmeasurable', abnormal: true },
      { label: 'Tie-Breaker Parameters', value: 'LA reservoir strain (LASr) = 14% (<18%); Pulmonary vein S/D ratio = 0.72 (<1.0)', abnormal: true },
    ],
    options: [
      'Normal diastolic function with normal LV filling pressures because E/A is between 0.8 and 2.0',
      'Indeterminate forever — diastolic grading is impossible whenever the TR jet is absent',
      'Elevated LV filling pressures (Grade II / pseudonormal diastolic dysfunction) — confirmed by reduced e\', dilated LAVI (>34 mL/m²), borderline/high average E/e\', and concordant supplementary markers (reduced LA reservoir strain <18% and pulmonary vein S/D <1.0)',
      'Constrictive pericarditis — because lateral e\' (6.8 cm/s) exceeds septal e\' (5.2 cm/s)',
      'Restrictive Grade III diastolic dysfunction — because E/A exceeds 2.0',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'A classic diagnostic challenge is a preserved-LVEF patient with E/A 0.8–2.0 (pseudonormal zone) and a missing TR velocity jet! Under the 2025 ASE Diastolic Function Guidelines, when core parameters are incomplete or equivocal (here: reduced septal/lateral e\', dilated LAVI 39 mL/m², average E/e\' 14.0, missing TR velocity), supplementary parameters—specifically LEFT ATRIAL RESERVOIR STRAIN (LASr <18% strongly indicates elevated LAP/PAWP >12–15 mmHg!) and PULMONARY VEIN S/D ratio <1.0 (or Ar − A duration >30 ms, IVRT ≤70 ms)—reliably adjudicate ELEVATED LV FILLING PRESSURES (Grade II diastolic dysfunction) instead of leaving the study indeterminate!',
    incorrectOptionExplanations: {
      '0': 'An E/A ratio of 1.08 with severely reduced e\' velocities (5.2 and 6.8 cm/s) represents PSEUDONORMALISATION (Grade II), not normal relaxation.',
      '1': 'The 2025 ASE update specifically incorporates LA reservoir strain (<18%) and pulmonary vein flow (S/D <1) to resolve cases where TR velocity is absent.',
      '3': 'Lateral e\' > septal e\' (6.8 > 5.2) is the NORMAL physiological relationship (myocardial relaxation is faster laterally); annulus reversus in constriction is SEPTAL e\' > LATERAL e\' (with preserved/high septal e\' ≥8–9 cm/s!).',
      '4': 'Grade III (restrictive filling) requires E/A ≥2.0 (here E/A is 1.08).',
    },
    pathophysiology:
      'Elevated left atrial pressure reduces atrial compliance and passive systolic filling (lowering LA reservoir strain <18% and blunting pulmonary venous systolic S-wave so S/D <1) while driving high early mitral E velocity despite sluggish myocardial relaxation (low e\').',
    clinicalReasoning:
      'Low e\' (5.2/6.8) + LAVI 39 (>34) + Avg E/e\' 14 + Missing TR jet -> Use 2025 ASE tie-breakers: LA reservoir strain 14% (<18%) + PV S/D 0.72 (<1.0) -> Elevated LV filling pressures (Grade II diastolic dysfunction)!',
    clinicalManagementImplications:
      'Remember that in preserved LVEF without AF/MR/MS, LA reservoir strain <18% has strong diagnostic accuracy for elevated PAWP and correlates closely with HFpEF prognosis.',
    examinationPearl:
      '2025 ASE Diastolic Function Tie-Breakers (when TR jet is missing!): LA Reservoir Strain (LASr) <18% + Pulmonary Vein S/D <1.0 (or Ar−A >30 ms) -> Confirms ELEVATED LV Filling Pressures (Grade II)! Remember: Normal = Lateral e\' > Septal e\'; Constriction = Septal e\' > Lateral e\' (annulus reversus)!',
    commonExaminationTrap:
      'Calling a pseudonormal E/A of 1.08 "normal diastolic function" or labelling the study indeterminate without applying LA reservoir strain (<18%) and pulmonary vein S/D (<1).',
    guidelineIds: [
      { id: 'ase-2025-diastolic-function', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0670',
    batchId: 'phase-7a-batch-14',
    title: 'Prosthetic aortic valve evaluation (ASE 2024): distinguishing patient-prosthesis mismatch (PPM) from prosthetic obstruction',
    category: 'Echocardiography principles',
    subcategory: 'Prosthetic valve Doppler haemodynamics (ASE 2024)',
    learningObjective: 'Distinguish true prosthetic aortic valve stenosis/thrombosis (elevated mean gradient + LOW Doppler Velocity Index <0.25 + prolonged Acceleration Time ≥100 ms + rounded jet contour) from Patient-Prosthesis Mismatch (PPM: elevated gradient with normal leaflet opening, normal DVI ≥0.30, normal AT <80–100 ms, and small EOA matching manufacturer reference for BSA).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 85,
    patientDemographics: '66-year-old man with a 19 mm bioprosthetic surgical AVR (BSA 2.1 m²) showing high transprosthetic gradients unchanged since post-op baseline.',
    medicalHistory: 'SAVR 2 years ago with a 19 mm stented bioprosthesis; immediate post-op echo showed mean gradient 26 mmHg; now mean gradient 28 mmHg.',
    clinicalExamination: 'BP 132/76 mmHg, HR 70 bpm, normal S1/S2, grade 2/6 systolic ejection murmur, asymptomatic.',
    clinicalVignette:
      'A 66-year-old asymptomatic man (BSA 2.1 m²) with a 19 mm surgical aortic bioprosthesis undergoes routine 2-year transthoracic echocardiography. Peak aortic velocity is 3.4 m/s, mean gradient is 28 mmHg (unchanged from 26 mmHg on his immediate postoperative baseline study), Doppler Velocity Index (DVI = VTI_LVOT / VTI_PrAV) is 0.34, acceleration time (AT) is 72 ms (AT/ET ratio 0.25) with a crisp early-peaking triangular CW Doppler envelope, calculated EOA is 1.25 cm² (indexed EOA = 0.60 cm²/m², matching the normal manufacturer reference EOA of 1.2 ± 0.2 cm² for this 19 mm valve), and leaflets appear thin and freely mobile. Under the 2024 ASE Prosthetic Valve Guidelines, what is the diagnosis?',
    investigations: [
      { label: 'Prosthetic Doppler', value: 'Vmax 3.4 m/s, Mean gradient 28 mmHg (baseline 26 mmHg), DVI 0.34 (>0.25), AT 72 ms (<100 ms), AT/ET 0.25 (<0.32)', abnormal: true },
      { label: 'Valve Area & Morphology', value: 'EOA 1.25 cm² (matches 19 mm reference), indexed EOA 0.60 cm²/m² (<0.65); thin mobile cusps', abnormal: true },
    ],
    options: [
      'Severe structural bioprosthetic valve degeneration requiring emergency redo SAVR',
      'Acute prosthetic valve leaflet thrombosis; initiate immediate intravenous alteplase',
      'Severe Patient-Prosthesis Mismatch (PPM: indexed EOA ≤0.65 cm²/m² in non-obese / normal leaflet mobility, unchanged from post-op baseline, normal DVI 0.34 ≥0.25, fast triangular AT 72 ms <100 ms) WITHOUT intrinsic prosthetic valve obstruction',
      'High-output flow state from severe anaemia without PPM because indexed EOA is 0.60 cm²/m²',
      'Paravalvular prosthetic dehiscence causing pressure recovery artifact',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Under the 2024 ASE Prosthetic Valve Guidelines, distinguishing intrinsic prosthetic stenosis/thrombosis from PATIENT-PROSTHESIS MISMATCH (PPM) relies on 4 pillars: (1) Comparison with post-op baseline (here unchanged: 26 -> 28 mmHg; true obstruction rises ≥10 mmHg over time), (2) Leaflet mobility/thickness (thin, normal opening here), (3) Doppler Velocity Index (DVI = VTI_LVOT/VTI_PrAV: normal ≥0.30 here at 0.34; intrinsic stenosis has DVI <0.25!), and (4) CW jet contour & Acceleration Time (triangular early-peaking with AT 72 ms <100 ms and AT/ET <0.32 here; true stenosis has a rounded late-peaking contour with AT ≥100 ms and AT/ET ≥0.37!). Because calculated EOA (1.25 cm²) matches the expected normal EOA of a 19 mm prosthesis yet indexed EOA is 0.60 cm²/m² (≤0.65 cm²/m²), this is classic SEVERE PPM (normal valve function, valve too small for BSA 2.1 m²)!',
    incorrectOptionExplanations: {
      '0': 'Thin freely mobile leaflets, unchanged gradient from baseline, normal DVI (0.34), and normal AT (72 ms) rule out structural valve deterioration.',
      '1': 'Bioprosthetic thrombosis causes a NEW rise in mean gradient (>10 mmHg), thickened/immobile cusps, DVI <0.25, and prolonged AT ≥100 ms — and is treated first with VKA anticoagulation, not routine alteplase.',
      '3': 'High-flow states have normal indexed EOA (>0.85 cm²/m²); an indexed EOA of 0.60 cm²/m² in a small 19 mm prosthesis for BSA 2.1 m² defines severe PPM.',
      '4': 'Paravalvular dehiscence presents with rocking prosthesis and significant paravalvular regurgitation, not isolated stable PPM.',
    },
    pathophysiology:
      'In PPM, an intrinsically normal small prosthesis provides an orifice area insufficient for the patient\'s body surface area, generating persistently elevated transprosthetic velocity from Day 1 without leaflet obstruction.',
    clinicalReasoning:
      'Small 19 mm AVR + large BSA 2.1 m² -> High gradient UNCHANGED from baseline + Normal DVI (0.34) + Fast triangular AT (72 ms <100 ms) + EOA matches reference + iEOA 0.60 (≤0.65) = Severe PPM (NO intrinsic stenosis)!',
    clinicalManagementImplications:
      'Note BMI adjustment in ASE 2024: for obese patients (BMI ≥30 kg/m²), lower iEOA cutoffs are used (moderate PPM ≤0.70, severe PPM ≤0.55 cm²/m²) to avoid overdiagnosing PPM.',
    examinationPearl:
      'Prosthetic Aortic Valve Obstruction vs PPM (ASE 2024): OBSTRUCTION = Gradient rise ≥10 mmHg + DVI <0.25 + Rounded jet + AT ≥100 ms (AT/ET ≥0.37)! PPM = Elevated from Day 1 + Normal DVI (≥0.30) + Triangular jet + AT <80–100 ms + iEOA ≤0.65 (severe) / ≤0.85 (moderate)!',
    commonExaminationTrap:
      'Diagnosing prosthetic valve stenosis or thrombosis from an elevated gradient (28 mmHg) alone without checking baseline echo, DVI (0.34), and acceleration time (72 ms).',
    guidelineIds: [
      { id: 'ase-2024-prosthetic-valves', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0671',
    batchId: 'phase-7a-batch-14',
    title: 'Mitral regurgitation PISA quantification: aliasing velocity setting and eccentric/non-holosystolic pitfalls',
    category: 'Echocardiography principles',
    subcategory: 'Quantitative Doppler assessment of valvular regurgitation',
    learningObjective: 'Perform PISA EROA calculation accurately (EROA = [2π × r² × Va] / Vmax_MR), shift the colour baseline IN THE DIRECTION of the regurgitant jet (downward in apical views) to 30–40 cm/s, and recognize why single-frame peak PISA OVERESTIMATES mid-to-late systolic MR (e.g., MVP) and underestimates/distorts eccentric wall-impinging jets.',
    difficulty: 'Foundation',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 85,
    patientDemographics: '60-year-old man with holosystolic central primary mitral regurgitation undergoing quantitative TTE.',
    medicalHistory: 'Central degenerative mitral regurgitation, sinus rhythm, normal LV size.',
    clinicalExamination: 'BP 124/74 mmHg, HR 68 bpm, grade 3/6 apical holosystolic murmur.',
    clinicalVignette:
      'A 60-year-old man with central holosystolic primary mitral regurgitation undergoes transthoracic echocardiography. From the apical 4-chamber view, the colour Doppler baseline is shifted downward (in the direction of the MR jet) to an aliasing velocity (Va) of 40 cm/s, yielding a hemispheric PISA radius (r) of 1.0 cm. Continuous-wave Doppler across the mitral valve shows a peak MR velocity (Vmax) of 500 cm/s (5.0 m/s) and MR VTI of 140 cm. Using the PISA formula (EROA = [2π × r² × Va] / Vmax; RVol = EROA × VTI_MR), what are his EROA, regurgitant volume, and severity grade?',
    investigations: [
      { label: 'PISA Measurements', value: 'Holosystolic central MR; Va = 40 cm/s, PISA radius r = 1.0 cm, Vmax_MR = 500 cm/s, VTI_MR = 140 cm', abnormal: true },
    ],
    options: [
      'EROA = 0.25 cm², RVol = 35 mL (Mild-to-moderate MR)',
      'EROA = 0.50 cm², RVol = 70 mL (Severe primary MR — EROA ≥0.40 cm² and RVol ≥60 mL)',
      'EROA = 0.80 cm², RVol = 112 mL (Torrential MR)',
      'EROA = 0.16 cm², RVol = 22 mL (Mild MR)',
      'PISA cannot be calculated because the baseline was shifted downward instead of upward',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Step-by-step PISA calculation:\n1. Instantaneous regurgitant flow rate (Q) = 2 × π × r² × Va = 2 × 3.1416 × (1.0 cm)² × 40 cm/s = 6.283 × 40 = 251.3 mL/s.\n2. Effective Regurgitant Orifice Area (EROA) = Q / Vmax_MR = 251.3 / 500 = 0.50 cm²! (Notice the handy board-exam shortcut when Va = 40 cm/s and Vmax = 500 cm/s: EROA ≈ r² / 2 = 1.0² / 2 = 0.50 cm²!)\n3. Regurgitant Volume (RVol) = EROA × VTI_MR = 0.50 cm² × 140 cm = 70 mL!\nUnder the 2017 ASE Native Regurgitation Guidelines, primary MR severity thresholds are EROA ≥0.40 cm² and RVol ≥60 mL (and RF ≥50%) — confirming SEVERE primary mitral regurgitation!',
    incorrectOptionExplanations: {
      '0': '0.25 cm² would correspond to a PISA radius of ~0.7 cm (not 1.0 cm; remember r is SQUARED!).',
      '2': '0.80 cm² would require a PISA radius of ~1.26 cm or lower peak velocity.',
      '3': '0.16 cm² mistakenly omits π or 2 from the hemisphere surface area formula (2πr²).',
      '4': 'In apical views, MR flows AWAY from the transducer (downward on the colour bar); shifting the colour baseline DOWNWARD (toward the jet direction) to 30–40 cm/s is the exact correct technique to enlarge and define the PISA hemisphere!',
    },
    pathophysiology:
      'By conservation of mass, blood accelerating through a hemispheric isovelocity shell (area 2πr² × velocity Va) equals the instantaneous flow traversing the regurgitant orifice (EROA × peak jet velocity Vmax).',
    clinicalReasoning:
      'Flow = 2π(1.0)²(40) = 251 mL/s -> EROA = 251 / 500 = 0.50 cm² (≥0.40) -> RVol = 0.50 × 140 = 70 mL (≥60) -> Severe Primary MR!',
    clinicalManagementImplications:
      'Critical pitfall: if MR is ONLY mid-to-late systolic (classic in mitral valve prolapse!), single-frame peak PISA EROA severely OVERESTIMATES true regurgitant volume — always integrate systolic flow duration (or use volumetric Doppler / CMR regurgitant volume) instead of peak EROA alone!',
    examinationPearl:
      'PISA Exam Shortcut: When Va = 40 cm/s & Vmax_MR = 500 cm/s -> EROA ≈ r² / 2! (So r = 1.0 cm -> EROA = 0.50 cm²; r = 0.9 cm -> EROA = 0.40 cm²!) Always shift baseline IN DIRECTION of jet! Single-frame PISA OVERESTIMATES late-systolic MVP MR!',
    commonExaminationTrap:
      'Forgetting to square the PISA radius (r²), shifting the colour baseline in the wrong direction, or trusting peak PISA EROA in late-systolic MVP.',
    guidelineIds: [
      { id: 'ase-2017-native-regurgitation', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0672',
    batchId: 'phase-7a-batch-14',
    title: 'Cardiac MRI 2018 updated Lake Louise Criteria for acute myocarditis (T1-based + T2-based criteria)',
    category: 'Advanced cardiac imaging',
    subcategory: 'Cardiac MRI tissue characterisation in myocarditis',
    learningObjective: 'Apply the 2018 Updated Lake Louise Criteria for CMR diagnosis of acute non-ischaemic myocardial inflammation: requires AT LEAST ONE T2-based criterion (myocardial oedema on T2 mapping or T2-weighted imaging) AND AT LEAST ONE T1-based criterion (non-ischaemic myocardial injury: elevated native T1, elevated ECV, or non-ischaemic subepicardial/mid-wall LGE).',
    difficulty: 'Advanced',
    questionType: 'Cardiac MRI interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 80,
    patientDemographics: '29-year-old man presenting 5 days after a viral febrile illness with chest pain, troponin 1,800 ng/L, and normal coronaries.',
    medicalHistory: 'No cardiovascular risk factors; CCTA shows completely normal coronary arteries; undergoing 1.5T CMR on Day 3 of admission.',
    clinicalExamination: 'BP 120/74 mmHg, HR 78 bpm, normal heart sounds, clear lungs.',
    clinicalVignette:
      'A 29-year-old man presents with acute chest pain 5 days after an upper respiratory viral illness, with hs-cTnI of 1,800 ng/L and completely normal coronary arteries on CCTA. He undergoes 1.5T cardiac MRI on Day 3. Which combination of CMR findings satisfies BOTH main diagnostic pillars of the 2018 Updated Lake Louise Criteria for acute myocarditis?',
    investigations: [
      { label: 'Clinical Context', value: 'Post-viral chest pain, hs-cTnI 1,800 ng/L, normal coronary arteries on CCTA', abnormal: true },
    ],
    options: [
      'Subendocardial LGE strictly confined to the LAD territory with normal T2 mapping and normal native T1',
      'Pericardial effusion alone with normal myocardial T1, normal T2, and absent LGE',
      'Global LV systolic dysfunction (LVEF 48%) alone without any tissue characterisation abnormality',
      'At least ONE T2-based marker of acute myocardial oedema (regional/global elevated T2 mapping time OR high T2-weighted signal intensity) PLUS at least ONE T1-based marker of non-ischaemic myocardial injury (elevated native T1, elevated ECV, OR patchy subepicardial/mid-wall non-ischaemic LGE)',
      'Low native T1 (<880 ms) and shortened T2* (<15 ms) in the interventricular septum',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'The 2018 Updated Lake Louise Criteria replaced the older early-gadolinium-enhancement (EGE) requirement with modern quantitative parametric mapping, establishing a "2-out-of-2" main diagnostic rule for high-specificity acute myocarditis: (1) T2-BASED CRITERION (acute oedema: elevated T2 mapping time OR regional/global hyperintensity on T2-weighted STIR imaging) PLUS (2) T1-BASED CRITERION (non-ischaemic myocardial injury: elevated native T1, elevated ECV, OR non-ischaemic subepicardial/mid-wall LGE—classically lateral/inferolateral wall!). Supportive criteria (not mandatory) include pericardial inflammation/effusion and regional/global LV systolic dysfunction.',
    incorrectOptionExplanations: {
      '0': 'Subendocardial LGE confined to a single coronary territory (LAD) with normal T2 indicates prior/chronic ischaemic myocardial infarction, not acute myocarditis.',
      '1': 'Isolated pericardial effusion without myocardial T1/T2 abnormality is only a supportive criterion and diagnoses pericarditis rather than myocarditis.',
      '2': 'LV systolic dysfunction alone is a non-specific supportive feature and cannot establish myocardial inflammation.',
      '4': 'Low native T1 and shortened T2* (<20 ms) indicate myocardial iron overload (haemochromatosis/thalassaemia), not acute myocarditis.',
    },
    pathophysiology:
      'Acute viral/immune-mediated myocyte injury increases free intracellular/interstitial water (prolonging T2 and native T1 relaxation times) and disrupts sarcolemmal integrity, allowing gadolinium accumulation in non-ischaemic subepicardial/mid-wall zones.',
    clinicalReasoning:
      '2018 Updated Lake Louise Criteria = 1 T2-based marker (Oedema: high T2 map or T2-STIR) + 1 T1-based marker (Non-ischaemic injury: high native T1, high ECV, or subepicardial/mid-wall LGE)!',
    clinicalManagementImplications:
      'Perform CMR ideally within the first 1–2 weeks of symptom onset because T2 myocardial oedema resolves over 2–4 weeks, reducing sensitivity if CMR is delayed.',
    examinationPearl:
      '2018 Updated Lake Louise Criteria ("1 T2 + 1 T1"): T2 pillar = Oedema (↑T2 map or ↑T2-STIR) + T1 pillar = Non-ischaemic Injury (↑native T1, ↑ECV, or subepicardial/mid-wall LGE)! Supportive = Pericardial effusion/LGE or LV wall motion abnormality!',
    commonExaminationTrap:
      'Citing subendocardial territory-specific LGE (ischaemic MI!) or isolated pericardial effusion as diagnostic of acute myocarditis.',
    guidelineIds: [
      { id: 'lake-louise-2018-myocarditis-cmr', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0673',
    batchId: 'phase-7a-batch-14',
    title: 'Gadolinium-based contrast agents (GBCA) in advanced CKD: Group II macrocyclic agents and NSF safety (ACR/NKF 2021)',
    category: 'Advanced cardiac imaging',
    subcategory: 'CMR contrast safety and renal impairment',
    learningObjective: 'Apply the 2021 ACR/NKF consensus on gadolinium-based contrast agents in kidney disease: Group II macrocyclic agents (e.g., gadobutrol, gadoterate meglumine, gadoteridol) carry an extremely low (<0.07%) risk of nephrogenic systemic fibrosis (NSF) even in eGFR <30 mL/min/1.73m² or dialysis, so clinically essential CMR should NOT be withheld and routine post-CMR dialysis is NOT indicated solely for Group II GBCAs.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 80,
    patientDemographics: '62-year-old man with Stage 4 CKD (eGFR 22 mL/min/1.73m²) needing LGE cardiac MRI to guide VT ablation and cardiac sarcoidosis diagnosis.',
    medicalHistory: 'Diabetic nephropathy (eGFR 22 mL/min/1.73m², not on dialysis), recurrent monomorphic VT, LVEF 40%.',
    clinicalExamination: 'BP 128/74 mmHg, HR 68 bpm, euvolaemic.',
    clinicalVignette:
      'A 62-year-old man with Stage 4 CKD (eGFR 22 mL/min/1.73m², not on dialysis) presents with recurrent sustained monomorphic VT and suspected cardiac sarcoidosis. Late gadolinium enhancement (LGE) cardiac MRI is strongly indicated to map myocardial scar before VT ablation and confirm tissue involvement. Under the 2021 ACR/NKF Consensus on Gadolinium-Based Contrast Media in Kidney Disease, what is the most appropriate approach?',
    investigations: [
      { label: 'Renal Function', value: 'eGFR 22 mL/min/1.73m² (Stage 4 CKD, non-dialysis)', abnormal: true },
    ],
    options: [
      'Administer a standard diagnostic dose of a Group II macrocyclic GBCA (e.g., gadobutrol, gadoterate meglumine, or gadoteridol) because Group II agents carry virtually zero (<0.07%) risk of nephrogenic systemic fibrosis (NSF) even at eGFR <30 mL/min/1.73m² — avoid Group I linear agents (gadodiamide, gadopentetate) and do NOT initiate prophylactic haemodialysis solely for GBCA clearance',
      'Withhold all gadolinium contrast strictly forever in any patient with eGFR <30 mL/min/1.73m² regardless of agent class',
      'Administer a Group I linear agent (gadodiamide) followed by 3 sessions of emergency haemodialysis',
      'Pre-medicate with N-acetylcysteine and sodium bicarbonate to prevent gadolinium-induced acute tubular necrosis',
      'Give double-dose gadolinium (0.2 mmol/kg) because reduced renal clearance decreases myocardial signal',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Virtually all historical cases of nephrogenic systemic fibrosis (NSF) were caused by unstable Group I LINEAR gadolinium agents (gadodiamide, gadopentetate dimeglumine, gadoversetamide) releasing free Gd³⁺ ions in severe kidney failure. Under the 2021 ACR/NKF Consensus, Group II MACROCYCLIC agents (gadobutrol, gadoterate meglumine, gadoteridol, plus high-stability linear gadobenate) bind Gd³⁺ tightly inside a molecular cage with an observed NSF risk of <0.07% (approaching zero) across thousands of Stage 4–5 CKD and dialysis patients! Therefore, clinically necessary contrast-enhanced CMR should NOT be denied at eGFR <30 mL/min/1.73m² when using the lowest diagnostic dose of a Group II agent, and initiating haemodialysis solely to clear a Group II GBCA is NOT recommended (the vascular access/dialysis risks far exceed NSF risk).',
    incorrectOptionExplanations: {
      '1': 'Withholding clinically essential Group II GBCA-enhanced CMR in Stage 4 CKD deprives patients of critical diagnostic information based on obsolete Group I NSF fears.',
      '2': 'Group I linear agents (gadodiamide) are strictly contraindicated in eGFR <30 / AKI / dialysis due to high NSF risk, and starting emergency dialysis in a non-dialysis patient carries significant harm.',
      '3': 'N-acetylcysteine and sodium bicarbonate have no role in GBCA administration (and failed even for iodinated contrast in PRESERVE).',
      '4': 'Always use the LOWEST effective diagnostic dose (typically 0.1 mmol/kg) of a Group II agent, never double dose unnecessarily.',
    },
    pathophysiology:
      'Macrocyclic chelators enclose the gadolinium ion within a rigid ring structure with orders-of-magnitude slower kinetic dissociation, preventing transmetallation and release of toxic free Gd³⁺ into dermis/tissues despite prolonged renal half-life.',
    clinicalReasoning:
      'Stage 4 CKD (eGFR 22) + clinically essential LGE CMR -> Use lowest diagnostic dose of a GROUP II MACROCYCLIC GBCA (gadobutrol/gadoterate/gadoteridol); NEVER Group I linear; NO prophylactic dialysis!',
    clinicalManagementImplications:
      'If a patient is ALREADY on maintenance haemodialysis, performing CMR reasonably close to a regularly scheduled dialysis session is practical, though not strictly required for Group II agents.',
    examinationPearl:
      'ACR/NKF 2021 GBCA Kidney Rule: Group I Linear (gadodiamide) = CONTRAINDICATED if eGFR <30! Group II Macrocyclic (gadobutrol, gadoterate, gadoteridol) = SAFE (<0.07% NSF risk) even in eGFR <30 or dialysis — do NOT withhold needed CMR and do NOT initiate dialysis for Group II GBCAs!',
    commonExaminationTrap:
      'Refusing a clinically essential LGE cardiac MRI at eGFR 22 mL/min/1.73m² or ordering prophylactic haemodialysis after a Group II macrocyclic agent.',
    guidelineIds: [
      { id: 'acr-nkf-2021-gbca-kidney', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'scmr-2020-standardized-protocols', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0674',
    batchId: 'phase-7a-batch-14',
    title: 'Intravascular imaging (IVUS/OCT) guidance in complex PCI (left main, bifurcations, long lesions): 2024 ESC CCS Class I',
    category: 'Interventional cardiology',
    subcategory: 'Intracoronary imaging (IVUS and OCT) in complex PCI',
    learningObjective: 'Apply the 2024 ESC CCS Guidelines Class I, Level A upgrade for intravascular imaging guidance (IVUS or OCT) during PCI of anatomically complex lesions (left main, true bifurcations, long lesions), knowing target left main minimal stent area (MSA) cutoffs and key optical vs ultrasound trade-offs.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '68-year-old man undergoing PCI of an ostial-to-distal left main coronary artery stenosis with Stage 4 CKD.',
    medicalHistory: 'Stable angina, ostial and distal left main stenosis (SYNTAX 20), eGFR 24 mL/min/1.73m².',
    clinicalExamination: 'BP 126/74 mmHg, HR 66 bpm, undergoing radial PCI.',
    clinicalVignette:
      'A 68-year-old man with stable angina and Stage 4 CKD (eGFR 24 mL/min/1.73m²) undergoes PCI of an ostial-to-distal left main coronary artery lesion (SYNTAX score 20). Under the 2024 ESC Chronic Coronary Syndromes Guidelines (informed by RENOVATE-COMPLEX-PCI, OCTOBER, ILUMIEN IV, and OCCUPI), what is the recommendation regarding intracoronary imaging, and WHICH imaging modality is preferred for this specific ostial left main + Stage 4 CKD anatomy?',
    investigations: [
      { label: 'Lesion & Renal Profile', value: 'Ostial-to-distal left main stenosis (SYNTAX 20); eGFR 24 mL/min/1.73m²', abnormal: true },
    ],
    options: [
      'Intracoronary imaging is Class III in left main PCI because it prolongs procedure time',
      'Optical coherence tomography (OCT) is mandatory over IVUS for ostial left main lesions with Stage 4 CKD because OCT requires zero contrast flush and sees behind blood at the aorto-ostium',
      'Intravascular imaging guidance is now Class I, Level A recommended in complex lesions (left main, true bifurcations, long lesions); IVUS is specifically preferred over OCT here because IVUS requires NO iodinated contrast flush (protecting eGFR 24) and accurately images aorto-ostial left main lesions where blood clearance for OCT is poor',
      'Perform angiography-guided stenting alone and check FFR after stenting instead of imaging',
      'Target a distal left main minimal stent area (MSA) of 3.0 mm² on IVUS',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'The 2024 ESC Chronic Coronary Syndromes Guidelines upgraded intravascular imaging (IVUS or OCT) to CLASS I, LEVEL A for anatomically complex PCI (left main stem, true bifurcations, long lesions) after RENOVATE-COMPLEX-PCI, OCTOBER, and network meta-analyses demonstrated significant reductions in target-vessel failure, stent thrombosis, and cardiac death! Between IVUS and OCT, IVUS is strongly preferred in TWO classic exam scenarios—both present here: (1) Aorto-ostial left main lesions (OCT cannot achieve complete blood clearance when the guide catheter is disengaged at the ostium, whereas ultrasound penetrates blood effortlessly!), and (2) Advanced CKD (eGFR 24 — IVUS requires ZERO additional contrast, whereas OCT requires high-pressure iodinated contrast flushing!). Remember the Kang IVUS MSA targets ("5-6-7-8 rule"): LCx ostium >5 mm², LAD ostium >6 mm², polygon of confluence >7 mm², distal/body Left Main >8 mm²!',
    incorrectOptionExplanations: {
      '0': 'Intracoronary imaging is Class I, Level A in left main/complex PCI and reduces cardiac mortality and stent thrombosis.',
      '1': 'That is completely backwards: OCT requires blood clearance via contrast flush (hazardous in Stage 4 CKD and technically poor at the aorto-ostium), whereas IVUS needs NO contrast and excels in ostial left main lesions!',
      '3': 'Angiography alone frequently misses stent underexpansion and malapposition in left main disease.',
      '4': '3.0 mm² is critically underexpanded for a left main stent (target distal LM MSA is >8 mm² by the classic 5-6-7-8 rule!).',
    },
    pathophysiology:
      'Ultrasound (IVUS) penetrates red blood cells without contrast flushing and has deeper tissue penetration (4–8 mm) for large-vessel EEM sizing, whereas near-infrared light (OCT) has 10× higher spatial resolution (10–20 µm) for calcium thickness, thin-cap fibroatheroma, and stent edge dissections.',
    clinicalReasoning:
      'Ostial-to-distal Left Main PCI + Stage 4 CKD (eGFR 24) -> Intracoronary imaging Class I, Level A (2024 ESC CCS) -> Choose IVUS over OCT (zero contrast + images aorto-ostium cleanly; aim LM MSA >8 mm²)!',
    clinicalManagementImplications:
      'Conversely, OCT shines for evaluating stent thrombosis/restenosis mechanism, superficial calcium thickness/arc (>180° arc, >0.5 mm thickness, >5 mm length = Fujino rule for calcium modification), and micro-dissections in non-ostial vessels with preserved renal function.',
    examinationPearl:
      'IVUS vs OCT Exam Contrast: 2024 ESC CCS = Class I, Level A imaging for Left Main / Complex PCI! Pick IVUS for: Aorto-OSTIAL Left Main, Large vessels, Advanced CKD (ZERO contrast)! Pick OCT for: Stent failure mechanism, subtle edge dissections, calcium thickness (10× sharper resolution)! Kang Left Main IVUS MSA Rule = "5-6-7-8" (LCx >5, LAD >6, POC >7, LM >8 mm²)!',
    commonExaminationTrap:
      'Choosing OCT over IVUS in an aorto-ostial left main lesion with Stage 4 CKD.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'eapci-2018-intracoronary-imaging-p1', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
      { id: 'eapci-2019-intracoronary-imaging-p2', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['angio'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0675',
    batchId: 'phase-7a-batch-14',
    title: 'Coronary perforation during PCI (Ellis Type III): immediate prolonged balloon tamponade and covered stent',
    category: 'Interventional cardiology',
    subcategory: 'Acute PCI complications and bailout management',
    learningObjective: 'Manage an acute Ellis Type III coronary perforation (active free contrast extravasation into the pericardium causing tamponade) immediately by inflating a 1:1 semi-compliant balloon at the perforation site to arrest bleeding, calling for bedside echo/pericardiocentesis, deploying a covered stent (ping-pong dual-guide if needed), and avoiding premature protamine reversal while wires/balloons remain in the coronary.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '75-year-old woman undergoing high-pressure post-dilatation of a heavily calcified proximal LAD lesion developing sudden hypotension and free pericardial contrast jet.',
    medicalHistory: 'Severe calcific proximal LAD stenosis; post-dilated with a 3.5 mm non-compliant balloon at 22 atm.',
    clinicalExamination: 'BP abruptly drops from 134/78 to 68/42 mmHg, HR 118 bpm, fluoroscopy shows a large jet of contrast streaming freely into the pericardial space.',
    clinicalVignette:
      'During PCI of a heavily calcified proximal LAD in a 75-year-old woman, high-pressure post-dilatation with a 3.5 mm non-compliant balloon causes an Ellis Type III coronary perforation with a brisk jet of contrast streaming freely into the pericardial space. Within 45 seconds, her blood pressure falls to 68/42 mmHg with sinus tachycardia at 118 bpm and blunted cardiac border motion on fluoroscopy. What is the IMMEDIATE FIRST coronary intervention on the table?',
    investigations: [
      { label: 'Coronary Angiogram', value: 'Ellis Type III proximal LAD perforation with brisk free extravasation into pericardial space', abnormal: true },
      { label: 'Haemodynamics', value: 'BP 68/42 mmHg, HR 118 bpm, acute cardiac tamponade developing', abnormal: true },
    ],
    options: [
      'Immediately inflate a 1:1 sized balloon (e.g., the balloon already on the wire) at low pressure (4–6 atm) DIRECTLY across the perforation site for prolonged tamponade to halt bleeding while simultaneously preparing emergent pericardiocentesis and a covered stent (using a second "ping-pong" guide catheter to minimize leak during delivery)',
      'Immediately pull all guidewires and catheters out of the LAD and administer 100 mg IV protamine first',
      'Administer intravenous tenecteplase to clear pericardial blood clots',
      'Perform urgent rotational atherectomy across the perforated segment',
      'Observe conservatively for 30 minutes because Ellis Type III perforations usually seal spontaneously without intervention',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'An Ellis Type III perforation (frank contrast streaming through a ≥1 mm tear into the pericardium) is a catastrophic, immediately life-threatening PCI emergency causing tamponade within seconds to minutes. The SINGLE MOST IMPORTANT IMMEDIATE FIRST STEP (within seconds!) is to inflate a 1:1 balloon at low pressure (4–8 atm) directly across the perforation site to physically seal the hole and halt haemopericardium accumulation! Simultaneously, the team calls for bedside echo and emergent pericardiocentesis (autotransfusing pericardial blood if needed) and prepares a PTFE/polyurethane COVERED STENT—ideally delivered via a second ("ping-pong") guide catheter so the sealing balloon stays inflated until the exact moment the covered stent crosses! NEVER remove the guidewire or give full protamine while catheters/wires/fresh stents sit in the LAD, or catastrophic total LAD thrombosis will kill the patient (only reverse heparin AFTER the perforation is sealed or if bleeding persists refractory to covered stenting and coils/fat).',
    incorrectOptionExplanations: {
      '1': 'Pulling the wire sacrifices coronary access needed to seal the tear, and immediate protamine with a fresh stent/wires in situ causes lethal acute stent/coronary thrombosis.',
      '2': 'Thrombolysis causes fatal uncontrolled exsanguination into the pericardium.',
      '3': 'Rotational atherectomy would shred the perforated arterial wall further.',
      '4': 'Ellis Type III perforations carry >20–40% mortality if not immediately sealed by balloon tamponade and covered stenting; they do NOT self-seal safely.',
    },
    pathophysiology:
      'High-pressure rupture of a calcified arterial adventitia creates a direct systolic conduit from systemic aortic pressure into the non-compliant pericardial sac, causing rapid tamponade and obstructive shock.',
    clinicalReasoning:
      'Ellis Type III proximal LAD perforation + acute tamponade -> Step 1: Immediate 1:1 low-pressure BALLOON TAMPONADE across perforation -> Simultaneous Pericardiocentesis + Covered Stent (ping-pong guide)! Do NOT pull wire or give premature protamine!',
    clinicalManagementImplications:
      'In contrast to large proximal Ellis III perforations (covered stent), distal guidewire exit perforations in tiny terminal branches are treated by balloon tamponade proximal to the bleed followed by microcatheter delivery of fat embolisation, coils, or thrombin.',
    examinationPearl:
      'Ellis Type III Coronary Perforation Algorithm: (1) Immediate 1:1 low-pressure BALLOON INFLATION over tear! (2) Emergent Pericardiocentesis for tamponade! (3) COVERED STENT (ping-pong dual guide!) for proximal vessel [vs Coils/Fat for distal wire perforation]! (4) Hold off on Protamine until sealed/refractory!',
    commonExaminationTrap:
      'Giving IV protamine immediately while wires/fresh stents are in the LAD or pulling out the guidewire before sealing the perforation.',
    guidelineIds: [
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-eacts-2018-myocardial-revasc', recommendationClass: 'Consensus', levelOfEvidence: 'Expert Opinion' },
    ],
    relatedModuleLinks: ['angio', 'haemodynamics'],
  }),
];
