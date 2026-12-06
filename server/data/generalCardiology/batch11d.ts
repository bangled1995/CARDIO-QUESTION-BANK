/**
 * Phase 7A General Cardiology Question Bank — Batch 11D (GC-0539 to GC-0550)
 * Categories: Pericardial diseases and myocarditis (3), Aortic and peripheral vascular diseases (1),
 * Cardiovascular disease in pregnancy (1), Cardio-oncology (1), Infective endocarditis (2),
 * Cardiac emergencies and critical care (1), Cardiovascular pharmacology (1),
 * Haemodynamics and cardiac catheterisation (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_11D: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0539',
    batchId: 'phase-7a-batch-11',
    title: 'Cardiac tamponade physiology: pulsus paradoxus, Beck triad, and echocardiographic chamber collapse timing',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Cardiac tamponade haemodynamics and echocardiography',
    learningObjective: 'Identify the sequence and specificity of echocardiographic signs of cardiac tamponade (RA systolic collapse -> RV diastolic collapse -> plethoric IVC -> exaggerated respiratory Doppler inflow variation) and conditions that mask pulsus paradoxus.',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '63-year-old man with lung adenocarcinoma presenting with worsening dyspnoea and dizziness.',
    medicalHistory: 'Stage IV non-small-cell lung cancer; moderate-to-severe chronic aortic regurgitation on a prior echo.',
    clinicalExamination: 'BP 92/64 mmHg, HR 118 bpm, markedly elevated JVP with blunted y-descent, muffled heart sounds, pulsus paradoxus measured at only 6 mmHg.',
    clinicalVignette:
      'A 63-year-old man with lung adenocarcinoma and known chronic severe aortic regurgitation presents with dyspnoea, tachycardia (HR 118 bpm), BP 92/64 mmHg, and markedly elevated JVP with absent y-descent. Pulsus paradoxus is only 6 mmHg (<10 mmHg). Bedside echocardiography reveals a large circumferential 28 mm pericardial effusion with right atrial systolic collapse lasting >1/3 of the cardiac cycle, early diastolic right ventricular free-wall collapse, a plethoric 26 mm non-collapsing IVC, and 38% inspiratory drop in mitral E velocity. Which statement accurately interprets these findings?',
    investigations: [
      { label: 'Bedside TTE', value: '28 mm effusion, prolonged RA systolic collapse, RV diastolic collapse, plethoric IVC, 38% mitral E variation', abnormal: true },
    ],
    options: [
      'Absence of pulsus paradoxus (>10 mmHg) rules out haemodynamically significant cardiac tamponade',
      'Right ventricular diastolic collapse combined with prolonged RA systolic collapse, plethoric IVC, and >25–30% mitral inflow variation confirms cardiac tamponade requiring urgent pericardiocentesis; severe aortic regurgitation classically masks pulsus paradoxus by filling the LV continuously from the aorta during inspiration',
      'Blunted y-descent on JVP excludes tamponade and proves chronic constrictive pericarditis',
      'Initiate aggressive intravenous furosemide 80 mg to reduce the pericardial fluid volume before any drainage',
      'Early diastolic collapse of the right ventricle is a normal finding whenever effusion exceeds 10 mm',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Cardiac tamponade is a clinical-haemodynamic diagnosis corroborated by echocardiography: a plethoric non-collapsing IVC (highest sensitivity ~97%), prolonged RA systolic collapse (>1/3 cardiac cycle), RV early diastolic collapse (highest specificity ~90%), and exaggerated respiratory Doppler variation (>25–30% drop in mitral E / >40–50% rise in tricuspid E on inspiration). Crucially, several classic conditions MASK pulsus paradoxus even in severe tamponade: severe aortic regurgitation (regurgitant aortic flow continuously fills the LV during inspiration), ASD (left-to-right shunting buffers inspiratory RV surge), severe LV hypertrophy/elevated LVEDP, and localized posterior tamponade! Also, tamponade shows a prominent x-descent and BLUNTED/ABSENT y-descent (whereas constriction has a sharp rapid y-descent).',
    incorrectOptionExplanations: {
      '0': 'Severe AR, ASD, severe LVH/high LVEDP, and regional tamponade are classic causes of tamponade WITHOUT pulsus paradoxus.',
      '2': 'Blunted/absent y-descent is a hallmark of TAMPONADE (impaired early diastolic ventricular filling across the entire diastole), whereas constriction shows a prominent rapid y-descent.',
      '3': 'Diuretics and vasodilators drop venous filling pressure below intrapericardial pressure and precipitate lethal cardiovascular collapse in tamponade!',
      '4': 'RV diastolic collapse occurs only when intrapericardial pressure exceeds RV diastolic pressure, signifying true tamponade physiology.',
    },
    pathophysiology:
      'As pericardial pressure rises above intracardiac chamber diastolic pressures, chamber collapse occurs sequentially in the lowest-pressure phase (RA systole -> RV early diastole), restricting filling throughout diastole (blunting the JVP y-descent).',
    clinicalReasoning:
      'Large effusion + hypotension/tachycardia + absent y-descent + RA systolic & RV diastolic collapse + plethoric IVC -> TRUE TAMPONADE despite absent pulsus paradoxus (masked by severe AR) -> urgent echo-guided pericardiocentesis (avoid diuretics!).',
    clinicalManagementImplications:
      'Perform urgent echocardiography- or fluoroscopy-guided pericardiocentesis (send fluid for cytology/microbiology), avoid diuretics and positive-pressure intubation if possible prior to drainage, and create a pericardial window if malignant recurrence occurs.',
    examinationPearl:
      'Tamponade Exam Classics: (1) Highest sensitivity echo sign = Plethoric IVC; Highest specificity = RV diastolic collapse! (2) JVP = Prominent x, ABSENT y-descent! (3) Causes of Tamponade WITHOUT Pulsus Paradoxus: Severe AR, ASD, Severe LVH/high LVEDP, Regional Tamponade! (4) NEVER give diuretics!',
    commonExaminationTrap:
      'Excluding cardiac tamponade because pulsus paradoxus is <10 mmHg in a patient with concurrent severe aortic regurgitation or ASD.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0540',
    batchId: 'phase-7a-batch-11',
    title: 'Giant-cell myocarditis: fulminant presentation, early endomyocardial biopsy, and urgent immunosuppression',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Fulminant and giant-cell myocarditis',
    learningObjective: 'Recognize the red-flag presentation of giant-cell myocarditis (rapidly progressive cardiogenic shock, incessant ventricular tachycardia, and new high-degree AV block in a young/middle-aged adult) requiring urgent endomyocardial biopsy and prompt multi-agent immunosuppression.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '42-year-old woman with ulcerative colitis presenting with rapidly deteriorating heart failure, complete heart block, and recurrent VT over 10 days.',
    medicalHistory: 'Ulcerative colitis in remission; normal coronary angiogram on admission; LVEF fell from 45% to 20% in 72 hours despite GDMT.',
    clinicalExamination: 'BP 86/56 mmHg on norepinephrine, HR 110 bpm with frequent polymorphic/monomorphic VT runs, elevated JVP, cool peripheries.',
    clinicalVignette:
      'A 42-year-old woman with a history of ulcerative colitis presents with rapidly progressive heart failure over 10 days complicated by new complete heart block and incessant ventricular tachycardia refractory to amiodarone. Coronary angiography is normal, and LVEF plummets from 45% to 20% over 72 hours despite inotropic and temporary pacing support. Under the 2025 ESC Myopericardial Disease guidelines, what is the most critical diagnostic procedure to perform urgently to guide life-saving therapy?',
    investigations: [
      { label: 'Clinical Trajectory', value: 'Normal coronaries, rapid LVEF drop 45% -> 20% in 72 h, complete AV block, incessant VT', abnormal: true },
    ],
    options: [
      'Urgent endomyocardial biopsy (EMB) to rapidly diagnose giant-cell myocarditis (or eosinophilic/sarcoid myocarditis) and initiate immediate combined T-cell-directed immunosuppression (pulse IV methylprednisolone + calcineurin inhibitor [ciclosporin/tacrolimus] + mycophenolate/azathioprine) alongside mechanical circulatory support / transplant evaluation',
      'Defer invasive diagnostics and schedule an outpatient cardiac MRI in 4 weeks',
      'Prescribe ibuprofen 600 mg TID plus colchicine 0.5 mg BD and discharge once VT settles',
      'Start high-dose aciclovir and broad-spectrum antibiotics without tissue diagnosis',
      'Implant a dual-chamber pacemaker only and observe for spontaneous viral recovery over 6 months',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The triad of rapidly progressive fulminant heart failure/cardiogenic shock (failing standard therapy within days to weeks) + new high-degree AV block + incessant/refractory ventricular arrhythmias—especially in a young/middle-aged adult with autoimmune history (~20% have IBD, myasthenia, thyroiditis, or thymoma)—is the textbook presentation of GIANT-CELL MYOCARDITIS (GCM). Without early endomyocardial biopsy (Class I in fulminant/arrhythmic/high-grade AV block myocarditis) and aggressive multi-agent T-cell-targeted immunosuppression (high-dose steroids + calcineurin inhibitor + antiproliferative/ATG), median transplant-free survival is <3–6 months, whereas prompt combination immunosuppression dramatically improves transplant-free survival.',
    incorrectOptionExplanations: {
      '1': 'Waiting 4 weeks for CMR in fulminant suspected GCM is fatal; EMB is Class I indicated immediately.',
      '2': 'NSAIDs are actually harmful in acute myocarditis (worsen myocardial inflammation/mortality in animal models) and utterly ineffective in GCM.',
      '3': 'GCM is an aggressive T-cell-mediated autoimmune destruction requiring immunosuppression, not empirical antivirals alone.',
      '4': 'Spontaneous recovery does not occur in untreated GCM; early MCS and transplant listing evaluation are often needed alongside immunosuppression.',
    },
    pathophysiology:
      'Autoreactive CD4+/CD8+ T lymphocytes infiltrate myocardium producing widespread myocyte necrosis with multinucleated giant cells and eosinophils (without well-formed granulomas), destroying both contractile myocardium and the conduction system.',
    clinicalReasoning:
      'Autoimmune history (UC) + rapid LVEF crash (45 -> 20%) + complete heart block + incessant VT + normal coronaries -> suspect Giant-Cell Myocarditis -> URGENT EMB (Class I) -> multi-agent immunosuppression + MCS/transplant hub.',
    clinicalManagementImplications:
      'Transfer promptly to a tertiary advanced heart failure/MCS/transplant centre capable of performing EMB, VA-ECMO/Impella support, and combination immunosuppression.',
    examinationPearl:
      'Giant-Cell Myocarditis Triad: Rapid Fulminant HF + High-Grade AV Block + Incessant VT (often autoimmune history ~20%)! Action: URGENT Endomyocardial Biopsy (Class I) + Multi-Agent Immunosuppression (Steroids + Ciclosporin/Tacrolimus + MMF/AZA) + MCS/Transplant Hub! Remember: NSAIDs are avoided in myocarditis!',
    commonExaminationTrap:
      'Treating suspected fulminant myocarditis with NSAIDs or delaying endomyocardial biopsy while waiting for outpatient CMR.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2021-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['ecg', 'cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0541',
    batchId: 'phase-7a-batch-11',
    title: 'Transient constrictive pericarditis: CMR pericardial LGE guiding medical anti-inflammatory trial before pericardiectomy',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Transient versus chronic calcific constrictive pericarditis',
    learningObjective: 'Identify transient (effusive-constrictive / inflammatory) pericarditis using elevated CRP and intense pericardial late gadolinium enhancement on CMR, warranting a 2–3 month trial of anti-inflammatory therapy rather than immediate radical pericardiectomy.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '52-year-old man presenting 6 weeks after an episode of acute viral pericarditis with new ankle oedema and elevated JVP.',
    medicalHistory: 'Initial pericarditis was treated for only 5 days with low-dose ibuprofen without colchicine.',
    clinicalExamination: 'BP 116/74 mmHg, HR 84 bpm, Kussmaul sign positive, peripheral oedema, haemodynamically stable (NYHA class II).',
    clinicalVignette:
      'Six weeks after an undertreated episode of acute viral pericarditis, a haemodynamically stable 52-year-old man (NYHA class II) develops peripheral oedema and elevated JVP. Echocardiography reveals classic constrictive physiology: ventricular septal bounce, annulus reversus (medial e\' 13 cm/s > lateral e\' 8 cm/s), and expiratory hepatic vein diastolic flow reversal. However, his CRP is markedly elevated at 52 mg/L, chest CT shows NO pericardial calcification, and cardiac MRI demonstrates thickened (5 mm) pericardium with intense circumferential T2 oedema and bright pericardial late gadolinium enhancement. What is the most appropriate management strategy?',
    investigations: [
      { label: 'Echo & Biomarkers', value: 'Septal bounce, annulus reversus (medial e\' 13 > lateral 8 cm/s), CRP 52 mg/L', abnormal: true },
      { label: 'CT & Cardiac MRI', value: 'No pericardial calcification; thickened 5 mm pericardium with intense T2 oedema and bright LGE', abnormal: true },
    ],
    options: [
      'Immediate radical surgical pericardiectomy within 48 hours',
      'Permanent lifelong loop diuretic monotherapy without anti-inflammatory treatment',
      'Empirical 2–3 month trial of full anti-inflammatory therapy (high-dose NSAID + colchicine, adding low-to-moderate dose corticosteroids or anti-IL-1 if needed) alongside gentle diuretics, as subacute non-calcific inflammatory constriction (high CRP + intense CMR pericardial LGE) frequently resolves completely without surgery',
      'Diagnostic pericardiocentesis despite absence of significant effusion',
      'Immediate heart transplantation evaluation for restrictive cardiomyopathy',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Subacute constrictive physiology (<3 months since inciting pericarditis) accompanied by active pericardial inflammation—evidenced by elevated CRP, absence of pericardial calcification on CT, and bright pericardial T2 oedema / late gadolinium enhancement (LGE) on CMR—represents TRANSIENT INFLAMMATORY CONSTRICTIVE PERICARDITIS. Under ESC Pericardial Disease guidelines, haemodynamically stable patients with inflammatory constriction should receive a 2–3 month trial of intensive anti-inflammatory therapy (NSAID + colchicine, with corticosteroids or anti-IL-1 if refractory/contraindicated) before considering surgery; up to 50–80% resolve completely! Radical pericardiectomy is reserved for chronic (>3–6 months), calcific, non-inflammatory, or refractory NYHA III–IV constriction.',
    incorrectOptionExplanations: {
      '0': 'Immediate pericardiectomy carries ~5–10% operative mortality and is unnecessary when active pericardial inflammation is still reversible medically.',
      '1': 'Diuretics relieve congestion but fail to halt pericardial fibrosis, allowing reversible inflammatory constriction to progress into permanent calcific constriction.',
      '3': 'There is no large pericardial effusion to drain; pathophysiology is thickened inflamed pericardium.',
      '4': 'Annulus reversus (medial e\' > lateral e\') and intense pericardial LGE confirm constrictive pericarditis, NOT restrictive cardiomyopathy.',
    },
    pathophysiology:
      'Active fibrinous exudation and cellular oedema temporarily stiffen the pericardial layers; potent anti-inflammatory blockade resolves oedema and prevents organization into permanent collagenous calcific scarring.',
    clinicalReasoning:
      'Subacute (6 weeks) constriction (septal bounce + annulus reversus) + high CRP (52) + NO CT calcium + bright CMR pericardial LGE/T2 oedema -> Transient Inflammatory Constriction -> 2–3 month trial of NSAID + colchicine (+/- steroids/anti-IL-1) BEFORE surgery!',
    clinicalManagementImplications:
      'Repeat CRP and echocardiography (and CMR if needed) after 2–3 months to verify resolution of septal bounce and normalization of filling dynamics.',
    examinationPearl:
      'Transient Constrictive Pericarditis Clues: Subacute (<3 mo) + High CRP + NO CT Calcification + Intense CMR Pericardial LGE/T2 Oedema! Action: 2–3 month Anti-Inflammatory Trial (NSAID + Colchicine +/- Steroids/IL-1i) BEFORE considering pericardiectomy! Remember: Annulus Reversus (Medial e\' > Lateral e\') = Constriction!',
    commonExaminationTrap:
      'Sending a patient with subacute inflammatory constriction and bright CMR pericardial LGE straight to surgical pericardiectomy without a medical anti-inflammatory trial.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo', 'cmr'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0542',
    batchId: 'phase-7a-batch-11',
    title: 'Acute Type A aortic dissection: immediate anti-impulse therapy (beta-blocker FIRST) and emergency open surgery',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Acute aortic syndromes — Stanford Type A dissection',
    learningObjective: 'Manage acute Stanford Type A aortic dissection with immediate IV beta-blocker BEFORE any vasodilator (targeting HR <60 bpm and SBP 100–120 mmHg), IV analgesia, and emergency open surgical repair, strictly avoiding anticoagulation/thrombolysis.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 70,
    patientDemographics: '61-year-old man presenting with sudden tearing interscapular chest pain.',
    medicalHistory: 'Poorly controlled hypertension; unequal radial pulses and a new early diastolic murmur.',
    clinicalExamination: 'BP 194/106 mmHg (right arm), 162/92 mmHg (left arm), HR 104 bpm, new grade 2/4 early diastolic murmur at right sternal border.',
    clinicalVignette:
      'A 61-year-old man presents with abrupt tearing chest pain radiating to his back, a 32 mmHg inter-arm blood pressure differential (194/106 mmHg right arm, HR 104 bpm), and a new aortic regurgitation murmur. Emergency CT aortography confirms an acute Stanford Type A aortic dissection originating in the ascending aorta and extending into the descending thoracic aorta. While mobilizing emergency cardiothoracic surgery, what is the correct immediate pharmacological sequence?',
    investigations: [
      { label: 'CT Aortography', value: 'Intimal flap involving ascending aorta, arch, and descending aorta (Stanford Type A / DeBakey I)', abnormal: true },
    ],
    options: [
      'Intravenous sodium nitroprusside or nicardipine monotherapy first to drop systolic BP rapidly before addressing heart rate',
      'Loading doses of aspirin 300 mg, ticagrelor 180 mg, and intravenous unfractionated heparin',
      'Intravenous analgesia PLUS immediate intravenous beta-blocker FIRST (e.g., esmolol or labetalol) to reduce heart rate (<60 bpm) and aortic wall shear stress (dP/dt), adding a vasodilator (e.g., nicardipine/clevidipine) ONLY AFTER heart rate is controlled to achieve SBP 100–120 mmHg while transferring immediately for emergency open surgical repair',
      'Conservative inpatient medical management alone for 14 days because Type A dissection heals with BP control',
      'Emergency transfemoral TEVAR endovascular stenting of the ascending aorta as standard first-line therapy',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Acute Stanford Type A aortic dissection (involving the ascending aorta) is a surgical emergency with ~1–2% mortality per hour if untreated; immediate open surgical repair is Class I. Crucially, while preparing the operating theatre, anti-impulse therapy MUST begin with an IV BETA-BLOCKER FIRST (esmolol, labetalol, or metoprolol) plus IV opioid analgesia to lower heart rate (<60 bpm) and ventricular ejection velocity (dP/dt). Giving a pure vasodilator (nitroprusside, nicardipine) BEFORE beta-blockade triggers baroreceptor-mediated reflex tachycardia and surges in dP/dt that propagate the dissection flap and risk fatal aortic rupture!',
    incorrectOptionExplanations: {
      '0': 'Pure vasodilators given before beta-blockade induce reflex tachycardia and ↑dP/dt, worsening false-lumen propagation and rupture risk.',
      '1': 'Antiplatelets, heparin, and thrombolysis are catastrophic in acute aortic dissection, driving lethal haemopericardium/rupture and surgical exsanguination.',
      '3': 'Untreated Type A dissection carries ~50% mortality at 48 hours; emergency surgery is mandatory (uncomplicated Type B is managed medically).',
      '4': 'Open surgical ascending aortic repair (not TEVAR) is the Class I standard of care for acute Type A dissection.',
    },
    pathophysiology:
      'Aortic dissection propagation depends primarily on shear stress (dP/dt) and systolic pressure; reducing heart rate and LV contractility first with beta-blockade blunts systolic impulse before vasodilators lower absolute BP.',
    clinicalReasoning:
      'Acute Stanford Type A dissection (BP 194/106, HR 104) -> IV analgesia + IV Beta-Blocker FIRST (HR <60 bpm) -> then vasodilator if SBP still >120 -> IMMEDIATE emergency open cardiac surgery!',
    clinicalManagementImplications:
      'Use the higher-reading arm for arterial BP monitoring, avoid pericardiocentesis if small haemopericardium is stable (draining fully can abruptly spike BP and rupture the aorta—perform only limited drainage if pulseless/moribund en route to OR).',
    examinationPearl:
      'Acute Type A Aortic Dissection Golden Sequence: (1) IV Analgesia + IV BETA-BLOCKER FIRST (esmolol/labetalol -> HR <60 bpm, ↓dP/dt), (2) Vasodilator SECOND only if SBP >120 mmHg (target 100–120), (3) EMERGENCY OPEN SURGERY (Class I)! NEVER vasodilator before beta-blocker!',
    commonExaminationTrap:
      'Starting IV nitroprusside or nicardipine before controlling heart rate with a beta-blocker.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2022-aortic', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ct'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0543',
    batchId: 'phase-7a-batch-11',
    title: 'Peripartum cardiomyopathy (PPCM): bromocriptine BOARD concept, anticoagulation threshold, and subsequent pregnancy risk',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Peripartum cardiomyopathy management and counselling',
    learningObjective: 'Manage peripartum cardiomyopathy with pregnancy/lactation-safe HF therapy, prophylactic/therapeutic anticoagulation when LVEF ≤35%, consideration of bromocriptine (with mandatory anticoagulation), and strict counselling against future pregnancy if LVEF fails to recover (<50%).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '32-year-old woman 3 weeks postpartum presenting with acute dyspnoea, orthopnoea, and LVEF 26%.',
    medicalHistory: 'Delivered healthy twins via Caesarean section 3 weeks ago; no prior heart disease.',
    clinicalExamination: 'BP 108/68 mmHg, HR 106 bpm, S3 gallop, bibasal crackles, elevated JVP.',
    clinicalVignette:
      'A 32-year-old woman presents 3 weeks postpartum with acute decompensated heart failure due to peripartum cardiomyopathy (PPCM). Echocardiography shows a dilated LV (LVEDD 60 mm) with LVEF 26% and no LV thrombus. She is stabilized on intravenous furosemide, and guideline-directed HFrEF therapy (compatible with post-delivery status) is being initiated. Under the 2025 ESC Cardiovascular Disease in Pregnancy guidelines, which statement regarding anticoagulation, bromocriptine, and future pregnancy counselling is most accurate?',
    investigations: [
      { label: 'Transthoracic Echo', value: 'Dilated LV (LVEDD 60 mm), LVEF 26%, mild functional MR, no visible LV thrombus', abnormal: true },
    ],
    options: [
      'ACE inhibitors (such as enalapril/captopril) are strictly contraindicated after delivery even if she is not breastfeeding, and she can safely conceive again in 6 months regardless of LVEF recovery',
      'Initiate standard HFrEF therapy (beta-blocker, enalapril/captopril—which are safe even in lactation—MRA, SGLT2i if not breastfeeding), consider bromocriptine (2.5 mg OD for 1 week or 2.5 mg BD for 2 weeks then OD for 6 weeks if LVEF <25%/shock) ALWAYS accompanied by at least prophylactic anticoagulation (and anticoagulation is strongly advised whenever LVEF ≤35%), and strictly counsel AGAINST future pregnancy if LVEF does not normalize (>50%)',
      'Bromocriptine is strictly contraindicated with heparin and should be combined with ergometrine',
      'Implant a permanent primary prevention ICD today at day 2 of PPCM diagnosis because LVEF rarely recovers in PPCM',
      'Avoid beta-blockers completely in PPCM because they worsen prolactin cleavage',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Peripartum cardiomyopathy (LVEF <45% toward the end of pregnancy or within months postpartum without another cause) has both high thromboembolic risk (postpartum hypercoagulability + low LVEF) and high potential for LVEF recovery (~50–70% recover within 6–12 months). Under ESC Pregnancy guidelines ("BOARD": Bromocriptine, Oral HF drugs, Anticoagulants, vasoRelaxing agents, Diuretics): (1) start GDMT promptly postpartum (enalapril/captopril and metoprolol are safe even during lactation; avoid ARNI/SGLT2i/MRA while breastfeeding or suppress lactation); (2) anticoagulation is strongly recommended when LVEF ≤35% AND is MANDATORY (at least prophylactic dose) whenever bromocriptine is given (to prevent bromocriptine-associated thrombosis); (3) defer permanent ICD for 3–6 months (use wearable defibrillator if needed) because LVEF often recovers; and (4) subsequent pregnancy is strictly contraindicated if LVEF remains <50–55% (very high relapse and mortality risk).',
    incorrectOptionExplanations: {
      '0': 'Enalapril and captopril are safe postpartum (even during breastfeeding), and subsequent pregnancy with persistent LVEF <50% carries ~30–50% relapse and high maternal mortality.',
      '2': 'Anticoagulation MUST accompany bromocriptine (never contraindicated with it), whereas ergometrine causes dangerous coronary/systemic vasospasm.',
      '3': 'Early permanent ICD is avoided in acute PPCM because >50% of patients recover LVEF >35% within 6 months; a wearable cardioverter-defibrillator (WCD) may bridge high-risk LVEF ≤35% patients.',
      '4': 'Beta-blockers (beta-1 selective such as metoprolol/bisoprolol) are cornerstone HFrEF therapy in PPCM.',
    },
    pathophysiology:
      'Oxidative stress triggers cathepsin-D-mediated cleavage of full-length 23-kDa prolactin into an anti-angiogenic, pro-apoptotic 16-kDa prolactin fragment that damages myocardial microvasculature—the biological rationale for dopamine-D2 agonist bromocriptine.',
    clinicalReasoning:
      '3 weeks postpartum + PPCM (LVEF 26%, ≤35%) -> BOARD regimen: postpartum GDMT + anticoagulation (mandatory with LVEF ≤35% or bromocriptine) + consider bromocriptine + defer ICD (bridge WCD if needed) + advise against future pregnancy if LVEF <50%.',
    clinicalManagementImplications:
      'Perform genetic testing (TTN truncating variants are found in ~15% of PPCM), avoid early permanent ICD while awaiting recovery, and arrange reliable non-oestrogen contraception.',
    examinationPearl:
      'PPCM "BOARD" Mnemonic (ESC Pregnancy): Bromocriptine (ALWAYS with anticoagulation!), Oral HF drugs (enalapril/captopril & metoprolol safe in lactation!), Anticoagulation (when LVEF ≤35% or on bromocriptine), vasoRelaxants, Diuretics! Defer permanent ICD (high recovery rate; use WCD)! Subsequent pregnancy CONTRAINDICATED if LVEF fails to recover (<50%)!',
    commonExaminationTrap:
      'Implanting an immediate permanent ICD in newly diagnosed PPCM or prescribing bromocriptine without mandatory anticoagulation.',
    guidelineIds: [
      { id: 'esc-2025-pregnancy', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' },
      { id: 'aha-2020-pregnancy-statement', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0544',
    batchId: 'phase-7a-batch-11',
    title: 'Anthracycline/HER2-targeted CTRCD definitions (2022 ESC Cardio-Oncology): GLS >15% drop and continuation of trastuzumab',
    category: 'Cardio-oncology',
    subcategory: 'Cancer therapy-related cardiac dysfunction (CTRCD) surveillance and management',
    learningObjective: 'Apply the 2022 ESC Cardio-Oncology CTRCD severity definitions (mild asymptomatic: LVEF ≥50% with >15% relative GLS drop and/or biomarker rise; moderate: LVEF 40–49%) and manage mild/moderate asymptomatic HER2-therapy CTRCD by starting ACEi/ARB + beta-blocker while CONTINUING trastuzumab rather than prematurely stopping curative breast cancer therapy.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '51-year-old woman receiving adjuvant trastuzumab for early-stage HER2-positive breast cancer.',
    medicalHistory: 'Completed epirubicin/cyclophosphamide 3 months ago; now at month 6 of adjuvant trastuzumab; completely asymptomatic (NYHA class I).',
    clinicalExamination: 'BP 122/74 mmHg, HR 72 bpm, normal cardiovascular examination.',
    clinicalVignette:
      'A completely asymptomatic 51-year-old woman (NYHA class I) at month 6 of curative-intent adjuvant trastuzumab for HER2-positive breast cancer undergoes surveillance 3D echocardiography. Her LVEF has declined from a baseline of 60% to 46% (a 14 percentage-point fall to 40–49%), with global longitudinal strain worsening from -21% to -16% (24% relative reduction) and mildly elevated NT-proBNP. Under the 2022 ESC Cardio-Oncology guidelines, how is this graded and managed?',
    investigations: [
      { label: 'Surveillance 3D Echo', value: 'LVEF fell 60% -> 46% (Δ -14% to 40–49%), GLS -21% -> -16% (24% relative drop); asymptomatic', abnormal: true },
    ],
    options: [
      'Permanently discontinue all HER2-targeted breast cancer therapy immediately and avoid cardiac medications',
      'Reassure as normal physiological variation without cardiac therapy or closer follow-up',
      'Perform urgent endomyocardial biopsy and start high-dose intravenous methylprednisolone',
      'Moderate asymptomatic CTRCD (LVEF 40–49% with ≥10% fall); initiate cardioprotective HF therapy (ACEi/ARB and beta-blocker, Class I) AND CONTINUE HER2-targeted therapy (Class IIa) with close multidisciplinary cardio-oncology follow-up and repeat echocardiography',
      'Severe CTRCD requiring immediate mechanical circulatory support',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Under the 2022 ESC Cardio-Oncology Guidelines, asymptomatic cancer therapy-related cardiac dysfunction (CTRCD) is graded as: Mild (LVEF ≥50% + >15% relative GLS drop and/or new troponin/NP rise), Moderate (LVEF 40–49% with ≥10% fall, OR <10% fall plus >15% GLS drop/biomarker rise), and Severe (LVEF <40%). Critically, for HER2-targeted therapy (trastuzumab) with MODERATE asymptomatic CTRCD (LVEF 40–49%)—informed by SAFE-HeaRt and SCHOLAR—guidelines recommend starting ACEi/ARB + beta-blocker (Class I) and CONTINUING trastuzumab (Class IIa) under close cardiac monitoring rather than interrupting curative breast cancer therapy! Only when LVEF falls <40% (Severe CTRCD) or symptomatic moderate-to-severe HF develops should trastuzumab be temporarily interrupted.',
    incorrectOptionExplanations: {
      '0': 'Prematurely halting curative adjuvant trastuzumab at asymptomatic LVEF 46% increases breast cancer recurrence and mortality; SAFE-HeaRt showed safe continuation with beta-blocker + ACEi/ARB.',
      '1': 'An LVEF drop from 60% to 46% with 24% relative GLS worsening is definite Moderate asymptomatic CTRCD requiring Class I cardioprotective therapy.',
      '2': 'Steroids and EMB are for ICI myocarditis, not HER2-targeted CTRCD.',
      '4': 'Severe CTRCD is defined as LVEF <40%; she is asymptomatic with LVEF 46%.',
    },
    pathophysiology:
      'HER2 (ErbB2) blockade disrupts neuregulin-1 survival signalling in cardiomyocytes (classically synergistic after anthracycline oxidative stress), causing predominantly reversible contractile dysfunction responsive to neurohormonal blockade.',
    clinicalReasoning:
      'Adjuvant trastuzumab + asymptomatic + LVEF 60% -> 46% (40–49%, ≥10% drop) -> Moderate asymptomatic CTRCD -> start ACEi/ARB + beta-blocker (Class I) AND CONTINUE trastuzumab (Class IIa) with close TTE monitoring (interrupt only if LVEF <40% or symptomatic HF).',
    clinicalManagementImplications:
      'Reassess LVEF/GLS and biomarkers closely (every 4–6 weeks); note that for ANTHRACYCLINES (unlike HER2 therapy), moderate asymptomatic CTRCD (LVEF 40–49%) warrants temporary interruption of anthracycline chemotherapy plus HF therapy.',
    examinationPearl:
      '2022 ESC Cardio-Oncology CTRCD Thresholds: Mild = LVEF ≥50% + >15% relative GLS drop; Moderate = LVEF 40–49%; Severe = LVEF <40%! Crucial Distinction for Moderate Asymptomatic CTRCD (LVEF 40–49%): HER2/Trastuzumab -> Start ACEi/ARB + BB & CONTINUE (Class IIa)! Anthracyclines -> Start ACEi/ARB + BB & INTERRUPT (Class I)!',
    commonExaminationTrap:
      'Stopping curative trastuzumab immediately at asymptomatic LVEF 46% instead of initiating ACEi/ARB + beta-blocker and continuing under close cardio-oncology surveillance.',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0545',
    batchId: 'phase-7a-batch-11',
    title: 'Urgent surgical indications in left-sided infective endocarditis: vegetation >10 mm, heart failure, and uncontrolled infection',
    category: 'Infective endocarditis',
    subcategory: 'Indications and timing of cardiac surgery in infective endocarditis',
    learningObjective: 'Apply the 2023 ESC Infective Endocarditis Class I surgical triggers—specifically acute severe regurgitation with heart failure (emergency/urgent), uncontrolled infection (abscess, persistent bacteraemia >5–7 days, fungal), and embolism prevention (vegetation >10 mm with ≥1 embolic event or severe valve dysfunction/very large >10–15 mm).',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '55-year-old man with Staphylococcus aureus native aortic valve endocarditis on day 4 of intravenous flucloxacillin.',
    medicalHistory: 'No prior cardiac disease; experienced an acute left-arm embolic ischaemic stroke (minor, non-haemorrhagic on brain MRI) 2 days ago.',
    clinicalExamination: 'Temp 38.4°C, BP 118/54 mmHg, HR 102 bpm, early diastolic decrescendo murmur, mild bibasal crackles.',
    clinicalVignette:
      'A 55-year-old man with native aortic valve Staphylococcus aureus endocarditis on day 4 of intravenous flucloxacillin develops a minor non-haemorrhagic ischaemic stroke (no intracranial haemorrhage on brain MRI). Transoesophageal echocardiography shows severe aortic regurgitation, a highly mobile 14 mm aortic vegetation, and a newly formed 9 mm aortic root abscess with new first-degree AV block (PR 240 ms). Under the 2023 ESC Infective Endocarditis guidelines, what is the correct surgical timing?',
    investigations: [
      { label: 'TOE & ECG', value: '14 mm mobile aortic vegetation, severe AR, 9 mm aortic root abscess, new PR 240 ms', abnormal: true },
      { label: 'Brain MRI', value: 'Small acute cortical ischaemic infarct; NO intracranial haemorrhage', abnormal: true },
    ],
    options: [
      'Delay cardiac surgery for at least 6 weeks in ALL patients who have suffered any ischaemic stroke',
      'Treat exclusively with 6 weeks of intravenous vancomycin plus gentamicin because aortic root abscesses resolve with antibiotics',
      'Proceed with URGENT cardiac surgery (within 3–5 days, Class I) without delay—he meets all three Class I surgical domains (aortic root abscess/uncontrolled infection, severe AR with early HF, and >10 mm vegetation after embolism), and a minor NON-HAEMORRHAGIC ischaemic stroke is NOT a contraindication to urgent surgery',
      'Administer intravenous alteplase thrombolysis for the embolic stroke before considering valve surgery',
      'Switch immediately to oral amoxicillin plus rifampicin under POET criteria',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'This patient satisfies ALL THREE Class I surgical indications under the 2023 ESC Endocarditis guidelines: (1) locally uncontrolled infection (aortic root abscess + conduction prolongation -> urgent surgery within 3–5 days), (2) severe AR with heart failure signs, and (3) prevention of recurrent embolism (mobile vegetation >10 mm with prior embolic event). Crucially, after a non-haemorrhagic ischaemic stroke or TIA (without coma or severe cerebral devastation), urgent cardiac surgery should NOT be delayed (Class I, Level B)! Only intracranial HAEMORRHAGE requires delaying surgery (typically ≥4 weeks, Class IIa), whereas systemic thrombolysis in IE stroke is strictly Class III contraindicated due to extreme mycotic-aneurysm haemorrhage risk.',
    incorrectOptionExplanations: {
      '0': 'The 4-week delay rule applies to INTRACRANIAL HAEMORRHAGE, NOT uncomplicated non-haemorrhagic ischaemic stroke where delaying surgery risks fatal recurrent embolism or root rupture.',
      '1': 'Perivalvular aortic root abscesses cannot be sterilized by antibiotics alone and progress rapidly to complete heart block, fistula, or fatal aortic rupture.',
      '3': 'Thrombolysis is strictly contraindicated (Class III) in IE-related stroke because septic emboli and occult mycotic aneurysms cause catastrophic intracranial haemorrhage (mechanical thrombectomy may be considered in selected large-vessel occlusion).',
      '4': 'POET oral step-down strictly excludes uncontrolled infection, abscesses, S. aureus instability, and surgical indications.',
    },
    pathophysiology:
      'Staphylococcus aureus aggressively invades the aortic annulus, eroding into the adjacent membranous septum/AV node (causing PR prolongation/AV block) and shedding septic vegetations into the cerebral circulation.',
    clinicalReasoning:
      'S. aureus aortic IE + 9 mm root abscess + PR 240 ms + 14 mm vegetation + minor NON-HAEMORRHAGIC stroke -> Class I URGENT surgery (3–5 days) WITHOUT delay! (Delay ≥4 weeks ONLY for intracranial haemorrhage; NEVER thrombolyse IE stroke!).',
    clinicalManagementImplications:
      'Monitor continuous telemetry for progression to complete AV block, avoid systemic anticoagulation/thrombolysis, and coordinate with neurosurgery/Endocarditis Team for urgent aortic root debridement and valve replacement.',
    examinationPearl:
      'IE Stroke & Surgery Timing (2023 ESC): Non-Haemorrhagic Ischaemic Stroke + Surgical Indication -> DO NOT DELAY urgent surgery (Class I)! Intracranial HAEMORRHAGE -> Delay surgery ≥4 weeks (Class IIa)! Thrombolysis in IE stroke = CLASS III CONTRAINDICATED! New PR prolongation in Aortic IE = Think AORTIC ROOT ABSCESS!',
    commonExaminationTrap:
      'Delaying urgent surgery for 4 weeks after a minor non-haemorrhagic ischaemic stroke in a patient with an aortic root abscess.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-2015-endocarditis-statement', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0546',
    batchId: 'phase-7a-batch-11',
    title: 'Infective endocarditis antibiotic prophylaxis: high-risk cardiac conditions and dental procedures (2023 ESC)',
    category: 'Infective endocarditis',
    subcategory: 'Antibiotic prophylaxis for infective endocarditis',
    learningObjective: 'Identify the exact high-risk cardiac conditions qualifying for IE antibiotic prophylaxis before invasive dental procedures (prosthetic valves/TAVI, prior IE, unrepaired cyanotic CHD, repaired CHD with residual shunt/prosthetic material <6 months, and—newly upgraded in 2023 ESC—LVADs) while avoiding prophylaxis in native bicuspid aortic valve or non-dental procedures.',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 70,
    patientDemographics: 'Five cardiology clinic patients scheduled for routine dental extractions or colonoscopies.',
    medicalHistory: 'Patients ask whether they require single-dose oral amoxicillin 2 g (or clindamycin/cephalexin/azithromycin if penicillin-allergic) 30–60 minutes before their upcoming procedure.',
    clinicalExamination: 'All patients are afebrile and clinically stable.',
    clinicalVignette:
      'Under the 2023 ESC Infective Endocarditis guidelines, which of the following patients has a Class I indication for single-dose antibiotic prophylaxis (amoxicillin 2 g orally 30–60 minutes prior) before an invasive dental procedure involving manipulation of the gingival/periapical region?',
    investigations: [
      { label: 'Clinical Scenario', value: 'Pre-procedural infective endocarditis prophylaxis triage (2023 ESC guidelines)', abnormal: false },
    ],
    options: [
      'A 48-year-old man with a native bicuspid aortic valve and moderate aortic stenosis undergoing a molar extraction',
      'A 72-year-old woman with a transcatheter aortic valve implantation (TAVI) prosthesis undergoing a screening colonoscopy with polyp biopsy',
      'A 55-year-old woman with mitral valve prolapse and mild mitral regurgitation undergoing dental scaling',
      'A 68-year-old man with a transcatheter aortic valve (TAVI) prosthesis—or a patient with prior infective endocarditis or a surgical/transcatheter prosthetic valve or ventricular assist device (LVAD)—undergoing a molar extraction with gingival manipulation',
      'A 60-year-old man with a repaired secundum ASD closed 3 years ago with an Amplatzer device and no residual shunt undergoing dental extraction',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Under the 2023 ESC Infective Endocarditis Guidelines, Class I antibiotic prophylaxis is recommended ONLY for patients at HIGHEST risk of IE undergoing HIGH-RISK oro-dental procedures (dental extractions, oral surgery, procedures manipulating gingival or periapical tissue). Highest-risk cardiac conditions are: (1) Prior IE, (2) Any prosthetic valve (surgical OR transcatheter TAVI/TPVR/TEER material), (3) Unrepaired cyanotic CHD or CHD repaired with prosthetic material (within 6 months, or lifelong if residual shunt/valvular regurgitation), and (4) Ventricular assist devices (LVADs — newly emphasized as Class I in 2023 ESC!). Native bicuspid valve, native calcific AS, MVP, repaired ASD >6 months without residual shunt, and GI/GU endoscopies (colonoscopy/cystoscopy without active infection) do NOT receive routine prophylaxis.',
    incorrectOptionExplanations: {
      '0': 'Native bicuspid aortic valve without prior IE is intermediate risk; antibiotic prophylaxis is NOT routinely recommended (general oral hygiene is emphasized).',
      '1': 'Routine GI or GU procedures (colonoscopy, gastroscopy, cystoscopy) do NOT require IE antibiotic prophylaxis even in prosthetic valve patients (Class III/not recommended unless active enterococcal infection is present).',
      '2': 'Native mitral valve prolapse does not qualify for IE antibiotic prophylaxis.',
      '4': 'After 6 months post-ASD device closure without residual shunt, endothelialization is complete and IE prophylaxis is no longer needed.',
    },
    pathophysiology:
      'Invasive dental procedures cause transient viridans streptococcal bacteraemia that preferentially adheres to non-endothelialized prosthetic surfaces, prior damaged endocardium, or high-velocity cyanotic jets.',
    clinicalReasoning:
      '2023 ESC IE Prophylaxis = HIGH-RISK cardiac condition (Prosthetic valve/TAVI, Prior IE, Cyanotic/prosthetic CHD <6 mo or residual shunt, LVAD) + HIGH-RISK DENTAL procedure ONLY (never colonoscopy/native BAV/MVP).',
    clinicalManagementImplications:
      'Note that in penicillin-allergic patients, the 2023 ESC guidelines REMOVED clindamycin (due to C. difficile risk) in favour of cephalexin (if non-anaphylactic), azithromycin/clarithromycin, or doxycycline!',
    examinationPearl:
      '2023 ESC IE Prophylaxis High-Yield Updates: (1) Highest-risk = Prior IE, ANY Prosthetic Valve (incl. TAVI!), Cyanotic CHD / <6 mo prosthetic CHD repair, and LVADs (Class I); (2) ONLY for high-risk DENTAL procedures (NOT colonoscopy/cystoscopy/native BAV); (3) Clindamycin REMOVED for penicillin allergy (use azithromycin/clarithromycin/doxycycline/cephalexin)!',
    commonExaminationTrap:
      'Giving IE prophylaxis for colonoscopy in a TAVI patient, giving it for native bicuspid valve, or still prescribing clindamycin for penicillin allergy under 2023 ESC guidelines.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0547',
    batchId: 'phase-7a-batch-11',
    title: 'High-risk (massive) acute pulmonary embolism with shock: systemic thrombolysis and surgical/catheter rescue',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Acute pulmonary embolism risk stratification and reperfusion',
    learningObjective: 'Identify high-risk (massive) acute pulmonary embolism defined by haemodynamic instability (SBP <90 mmHg or ≥40 mmHg drop for >15 min, shock, or cardiac arrest) and initiate immediate unfractionated heparin plus systemic thrombolysis (Class I) — or surgical embolectomy/catheter-directed therapy if thrombolysis is contraindicated or fails.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '64-year-old woman 9 days after craniotomy for a benign meningioma presenting with acute collapse and severe hypotension.',
    medicalHistory: 'Intracranial neurosurgery 9 days ago (absolute contraindication to systemic thrombolysis).',
    clinicalExamination: 'BP 74/46 mmHg on norepinephrine, HR 128 bpm, SpO2 85% on 15 L/min oxygen, distended neck veins, clear lung fields.',
    clinicalVignette:
      'A 64-year-old woman who underwent craniotomy for meningioma resection 9 days ago acutely develops obstructive shock (BP 74/46 mmHg on norepinephrine, HR 128 bpm, SpO2 85%). Bedside echocardiography demonstrates a severely dilated hypokinetic right ventricle (RV/LV ratio 1.5) with McConnell sign and a mobile saddle thrombus visible in the main pulmonary artery bifurcation. Under the 2019 ESC Acute Pulmonary Embolism guidelines, what is the most appropriate immediate definitive reperfusion strategy?',
    investigations: [
      { label: 'Bedside TTE', value: 'Severe RV dilatation (RV/LV 1.5), McConnell sign, D-shaped septum, mobile main PA thrombus', abnormal: true },
      { label: 'Bleeding Risk', value: 'Craniotomy 9 days ago (absolute contraindication to systemic thrombolysis)', abnormal: true },
    ],
    options: [
      'Administer full-dose intravenous alteplase 100 mg over 2 hours immediately',
      'Treat with subcutaneous fondaparinux monotherapy and insert an IVC filter only',
      'Administer 3 litres of rapid intravenous normal saline boluses to force RV forward flow',
      'Initiate cautious haemodynamic support (norepinephrine, avoiding excessive fluid boluses), unfractionated heparin (weighing bleeding risk with neurosurgery), and proceed immediately with SURGICAL PULMONARY EMBOLECTOMY (Class I) or percutaneous catheter-directed mechanical thrombectomy (Class IIa) via the PERT team, because recent craniotomy is an absolute contraindication to systemic thrombolysis',
      'Start oral rivaroxaban 15 mg twice daily and defer reperfusion until day 14 post-craniotomy',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'This patient has high-risk (massive) acute PE with obstructive shock. While systemic thrombolysis is Class I in high-risk PE without contraindications, craniotomy 9 days ago is an ABSOLUTE contraindication to systemic fibrinolysis (extreme risk of fatal intracranial haemorrhage). Under the 2019 ESC Acute PE Guidelines, when systemic thrombolysis is contraindicated or has failed in high-risk PE, SURGICAL PULMONARY EMBOLECTOMY (Class I, Level C) or percutaneous catheter-directed mechanical thrombectomy (Class IIa, Level C, without fibrinolytic infusion) is indicated immediately alongside cautious vasopressor support (norepinephrine) and avoidance of aggressive fluid loading (which overdistends the RV, shifts the septum leftward, and collapses LV filling/coronary perfusion).',
    incorrectOptionExplanations: {
      '0': 'Craniotomy within 3 weeks (and neurosurgery/haemorrhagic stroke) is an absolute contraindication to systemic thrombolysis.',
      '1': 'Anticoagulation/IVC filter alone fails to relieve acute life-threatening obstructive RV shock.',
      '2': 'Large fluid boluses (>500 mL) in acute RV pressure-overload shock worsen RV overdistension, tricuspid regurgitation, and LV compression (ventricular interdependence).',
      '4': 'Oral DOACs are inappropriate for acute obstructive shock requiring immediate mechanical thrombus removal.',
    },
    pathophysiology:
      'Abrupt saddle PA occlusion spikes RV afterload and wall tension, inducing RV ischaemia, leftward septal shift, impaired LV preload, and systemic hypotension—a spiral worsened by aggressive fluid loading and rapidly reversed by mechanical clot removal.',
    clinicalReasoning:
      'High-risk PE with shock + craniotomy 9 days ago (absolute lysis contraindication) -> AVOID systemic thrombolysis & avoid large fluid boluses -> Norepinephrine + PERT immediate surgical embolectomy (Class I) or percutaneous mechanical thrombectomy (Class IIa).',
    clinicalManagementImplications:
      'Activate the Pulmonary Embolism Response Team (PERT) immediately; if cardiac arrest or refractory shock ensues, VA-ECMO can bridge to surgical embolectomy or mechanical thrombectomy.',
    examinationPearl:
      'High-Risk (Massive) PE Reperfusion Rules (2019 ESC): (1) No contraindications -> Systemic Thrombolysis (Class I); (2) Contraindication (e.g., recent craniotomy/ICH) or failed lysis -> Surgical Embolectomy (Class I) or Catheter Mechanical Thrombectomy (Class IIa)! Avoid aggressive fluid boluses (>500 mL) in RV shock!',
    commonExaminationTrap:
      'Administering alteplase 9 days after craniotomy or giving 2–3 L of IV crystalloid in acute RV obstructive shock.',
    guidelineIds: [
      { id: 'esc-2019-acute-pe', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0548',
    batchId: 'phase-7a-batch-11',
    title: 'DOAC renal dosing and major P-gp/CYP3A4 drug interactions (2021 EHRA Practical Guide)',
    category: 'Cardiovascular pharmacology',
    subcategory: 'Direct oral anticoagulant pharmacokinetics and dose reduction',
    learningObjective: 'Apply exact DOAC dose-reduction criteria (especially apixaban 2-of-3 rule: age ≥80, weight ≤60 kg, creatinine ≥1.5 mg/dL [133 µmol/L]) and avoid inappropriate underdosing or contraindicated strong CYP3A4/P-gp inducers (carbamazepine, phenytoin, rifampicin).',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '77-year-old man with non-valvular atrial fibrillation (CHA2DS2-VA = 4) and epilepsy.',
    medicalHistory: 'Weight 78 kg, serum creatinine 106 µmol/L (1.2 mg/dL, CrCl 58 mL/min); takes carbamazepine 400 mg twice daily for focal epilepsy.',
    clinicalExamination: 'BP 126/74 mmHg, HR 72 bpm, normal exam.',
    clinicalVignette:
      'A 77-year-old man (weight 78 kg, creatinine 106 µmol/L [1.2 mg/dL], Cockcroft–Gault CrCl 58 mL/min) with persistent atrial fibrillation (CHA2DS2-VA = 4) takes carbamazepine 400 mg twice daily for long-controlled focal epilepsy. He asks to start apixaban 2.5 mg twice daily to minimize bleeding risk. Under the 2021 EHRA Practical Guide on NOACs and 2024 ESC AF guidelines, which two critical prescribing errors must be avoided here?',
    investigations: [
      { label: 'Renal & Drug Profile', value: 'Age 77, Weight 78 kg, Cr 106 µmol/L (CrCl 58 mL/min); concurrent carbamazepine (strong CYP3A4 + P-gp inducer)', abnormal: true },
    ],
    options: [
      'Carbamazepine dramatically INCREASES apixaban blood levels causing fatal bleeding, so apixaban 2.5 mg BD is mandatory',
      'Apixaban is contraindicated whenever CrCl is below 60 mL/min',
      'Apixaban 2.5 mg BD is appropriate solely because his age exceeds 75 years',
      'Concurrent carbamazepine (a potent CYP3A4 and P-gp INDUCER) drastically REDUCES plasma levels of ALL DOACs (causing stroke/treatment failure, contraindicated/avoided per EHRA—prefer INR-monitored warfarin or switch antiepileptic to levetiracetam/lamotrigine in neurology consultation), AND off-label apixaban underdosing to 2.5 mg BD without meeting ≥2 of the 3 strict criteria (age ≥80, weight ≤60 kg, Cr ≥133 µmol/L) increases stroke without safety benefit',
      'Dabigatran is completely unaffected by P-glycoprotein inducers such as carbamazepine or rifampicin',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'This question tests two classic EHRA NOAC prescribing pearls: (1) Strong P-gp/CYP3A4 INDUCERS—carbamazepine, phenytoin, phenobarbital, rifampicin, and St John’s wort—dramatically lower plasma concentrations of ALL four DOACs (including dabigatran, which is a P-gp substrate even though not CYP3A4-metabolized!), risking catastrophic ischaemic stroke; therefore DOACs should be AVOIDED with carbamazepine (use INR-monitored VKA or transition antiepileptic to non-inducing agents like lamotrigine/lacosamide with neurology). (2) Off-label DOAC underdosing (e.g., apixaban 2.5 mg BD when meeting 0 or only 1 of the 3 ARISTOTLE criteria: age ≥80, weight ≤60 kg, Cr ≥133 µmol/L [1.5 mg/dL], unless CrCl 15–29 mL/min) is explicitly Class III in 2024 ESC AF guidelines because it increases stroke and mortality!',
    incorrectOptionExplanations: {
      '0': 'Carbamazepine is a potent enzyme INDUCER (decreases DOAC levels -> stroke), NOT an inhibitor.',
      '1': 'Apixaban can be used down to CrCl 15 mL/min (reduced dose 2.5 mg BD for CrCl 15–29 mL/min).',
      '2': 'Apixaban dose reduction requires AT LEAST TWO of: age ≥80 (not 75), weight ≤60 kg, Cr ≥133 µmol/L (1.5 mg/dL) — he meets ZERO of three!',
      '4': 'Dabigatran etexilate is strongly dependent on P-gp efflux; potent P-gp inducers (carbamazepine, rifampicin, phenytoin) severely cut dabigatran exposure and are contraindicated.',
    },
    pathophysiology:
      'Activation of nuclear PXR receptors by carbamazepine upregulates intestinal/hepatic P-glycoprotein and CYP3A4, accelerating efflux and clearance of all factor Xa inhibitors and dabigatran.',
    clinicalReasoning:
      'Carbamazepine (strong CYP3A4 + P-gp inducer) -> AVOID ALL DOACs (use warfarin with INR monitoring or switch AED with neurology) + NEVER off-label underdose apixaban (requires ≥2 of: Age ≥80, Wt ≤60 kg, Cr ≥133 µmol/L).',
    clinicalManagementImplications:
      'Remember that CrCl for DOAC dosing should ALWAYS be calculated by Cockcroft–Gault (not eGFR/CKD-EPI) to match pivotal trial cut-offs.',
    examinationPearl:
      'EHRA NOAC Drug Interaction & Dosing Pearls: (1) Strong P-gp/CYP3A4 INDUCERS (Carbamazepine, Phenytoin, Rifampicin, St John’s Wort) -> AVOID ALL DOACs (use Warfarin or switch AED)! (2) Apixaban 2.5 mg BD needs ≥2 of: Age ≥80, Weight ≤60 kg, Cr ≥133 µmol/L (1.5 mg/dL) [or CrCl 15–29]! Off-label underdosing = Class III!',
    commonExaminationTrap:
      'Believing dabigatran is safe with carbamazepine/rifampicin (forgetting P-gp induction) or reducing apixaban to 2.5 mg BD when only one criterion is met.',
    guidelineIds: [
      { id: 'ehra-2021-noac-guide', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2024-af', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0549',
    batchId: 'phase-7a-batch-11',
    title: 'Oximetry run and Qp:Qs shunt calculation in secundum atrial septal defect',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Intracardiac shunt quantification (Fick oximetry run and Qp:Qs)',
    learningObjective: 'Identify an oxygen saturation step-up (≥7–8% from SVC to RA) indicating a left-to-right atrial shunt and calculate the pulmonary-to-systemic flow ratio using Qp:Qs = (SaO2 − MvO2) / (SpvO2 − SpaO2).',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 85,
    patientDemographics: '39-year-old woman with RV volume overload and a secundum ASD undergoing diagnostic right heart catheterisation.',
    medicalHistory: 'Exertional dyspnoea and fixed splitting of S2; PVR is 1.6 WU.',
    clinicalExamination: 'BP 118/72 mmHg, HR 72 bpm, fixed wide split S2, systolic flow murmur at left upper sternal border.',
    clinicalVignette:
      'A 39-year-old woman with a secundum atrial septal defect and RV dilatation undergoes a right heart catheterisation oximetry run. Measured oxygen saturations are: SVC 68%, IVC 72%, mid-right atrium 83%, right ventricle 84%, pulmonary artery (SpaO2) 84%, pulmonary vein (SpvO2) 98%, and femoral artery (SaO2) 98%. Using the standard Flamm formula for mixed venous saturation [MvO2 = (3 × SVC + 1 × IVC) / 4] and the Fick shunt equation, what is her calculated Qp:Qs ratio and management implication (given PVR 1.6 WU)?',
    investigations: [
      { label: 'Oximetry Run', value: 'SVC 68%, IVC 72%, RA 83%, RV 84%, PA 84%, PV 98%, Ao 98%; PVR 1.6 WU', abnormal: true },
    ],
    options: [
      'Qp:Qs = 1.0:1 — no significant shunt; observe without closure',
      'Qp:Qs = 0.5:1 — right-to-left Eisenmenger shunt; closure strictly contraindicated',
      'Qp:Qs = 1.3:1 — trivial shunt below the 1.5:1 closure threshold',
      'Qp:Qs = 3.5:1 — massive shunt requiring emergency open surgical repair regardless of rims',
      'Qp:Qs = 2.0:1 [MvO2 = (3×68 + 72)/4 = 69%; Qp:Qs = (98 − 69) / (98 − 84) = 29 / 14 ≈ 2.07:1], confirming a haemodynamically significant left-to-right atrial shunt (≥1.5:1 with RV volume overload and PVR <3 WU) with a Class I indication for ASD closure (device closure if rims are suitable)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'First compute true pre-shunt mixed venous oxygen saturation (MvO2) using the Flamm formula: MvO2 = (3 × SVC + IVC) / 4 = (3 × 68 + 72) / 4 = (204 + 72) / 4 = 276 / 4 = 69%. Next apply the Fick shunt ratio (haemoglobin and VO2 cancel out): Qp:Qs = (SaO2 − MvO2) / (SpvO2 − SpaO2) = (98 − 69) / (98 − 84) = 29 / 14 = 2.07 ≈ 2.0:1! Notice the classic ≥7–8% oxygen step-up at the right atrial level (69% -> 83%) confirming an ASD. With RV volume overload, Qp:Qs ≥1.5:1, and PVR <3 WU (1.6 WU), ASD closure is Class I indicated under 2020 ESC ACHD guidelines (percutaneous device closure preferred for secundum ASD with adequate rims).',
    incorrectOptionExplanations: {
      '0': 'A 14% O2 saturation step-up from SVC/MvO2 (69%) to RA/PA (84%) proves a large left-to-right shunt.',
      '1': 'SaO2 is 98% and PVR is 1.6 WU (normal), excluding Eisenmenger right-to-left shunting.',
      '2': '29 / 14 equals 2.07, well above the 1.5:1 threshold.',
      '3': 'Device closure (not open surgery) is first-line for secundum ASDs with adequate rims, and Qp:Qs is ~2.1:1, not 3.5:1.',
    },
    pathophysiology:
      'Because right ventricular compliance exceeds LV compliance in adulthood, blood shunts left-to-right across a secundum ASD, increasing oxygenated pulmonary venous admixture in the RA/RV/PA and causing RV volume overload.',
    clinicalReasoning:
      'Flamm MvO2 = (3×68 + 72)/4 = 69% -> Qp:Qs = (98-69)/(98-84) = 29/14 = 2.07:1 (>1.5:1) + RV volume overload + PVR 1.6 (<3 WU) -> Class I ASD closure (transcatheter device if rims adequate).',
    clinicalManagementImplications:
      'Remember ASD closure thresholds by PVR (2020 ESC ACHD): PVR <3 WU = Class I closure; PVR 3–5 WU with Qp:Qs >1.5 = Class IIa; PVR ≥5 WU = Class III (do NOT close unless PVR drops <5 WU on PAH therapy -> fenestrated closure Class IIb).',
    examinationPearl:
      'Fick Shunt Formula: MvO2 = (3×SVC + IVC)/4; Qp:Qs = (SaO2 − MvO2) / (SpvO2 − SpaO2)! Step-up thresholds: SVC->RA ≥7–8% (ASD); RA->RV ≥5% (VSD); RV->PA ≥5% (PDA)! ASD Closure: PVR <3 WU = Class I; PVR ≥5 WU = Class III!',
    commonExaminationTrap:
      'Using PA saturation (84%) instead of Flamm MvO2 (69%) as the numerator mixed venous value in an ASD, which falsely produces Qp:Qs = 1.0.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0550',
    batchId: 'phase-7a-batch-11',
    title: 'Post-extrasystolic Brockenbrough–Braunwald–Morrow sign in hypertrophic obstructive cardiomyopathy',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Invasive left ventricular outflow tract pressure waveforms',
    learningObjective: 'Recognize the Brockenbrough–Braunwald–Morrow sign (post-PVC increase in LV–aortic pressure gradient accompanied by a PARADOXICAL DECREASE in aortic pulse pressure) as pathognomonic for dynamic LVOT obstruction (HOCM) versus fixed valvular aortic stenosis.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 85,
    patientDemographics: '51-year-old man undergoing simultaneous LV and ascending aortic pressure recording for evaluation of a systolic murmur.',
    medicalHistory: 'Asymmetric septal hypertrophy and mild calcific aortic valve thickening causing uncertainty between valvular AS and dynamic HOCM.',
    clinicalExamination: 'BP 126/74 mmHg, HR 68 bpm, bifid ("spike-and-dome") carotid upstroke, harsh systolic murmur.',
    clinicalVignette:
      'During simultaneous left ventricular and ascending aortic pressure catheterisation in a 51-year-old man, a spontaneous premature ventricular contraction (PVC) occurs followed by a compensatory pause. On the beat immediately FOLLOWING the PVC, peak LV systolic pressure increases from 158 to 202 mmHg, the LV–aortic systolic gradient widens from 36 to 98 mmHg, AND the ascending aortic pulse pressure FALLS from 52 mmHg (122/70) to 38 mmHg (104/66) with a prominent "spike-and-dome" contour. What does this haemodynamic phenomenon confirm?',
    investigations: [
      { label: 'Post-PVC LV/Ao Tracings', value: 'LVSP 158 -> 202 mmHg, gradient 36 -> 98 mmHg, Ao pulse pressure FALLS 52 -> 38 mmHg ("spike-and-dome")', abnormal: true },
    ],
    options: [
      'Fixed severe calcific valvular aortic stenosis because aortic pulse pressure always drops after a PVC in valvular AS',
      'The Brockenbrough–Braunwald–Morrow sign, confirming dynamic left ventricular outflow tract obstruction (hypertrophic obstructive cardiomyopathy), because post-extrasystolic potentiation increases contractility and worsens SAM/obstruction so strongly that forward stroke volume and aortic pulse pressure paradoxically FALL',
      'Severe acute aortic regurgitation with wide aortic pulse pressure',
      'Catheter damping artefact caused by wedging the pigtail catheter in the left coronary ostium',
      'Constrictive pericarditis with respiratory ventricular interdependence',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'On the beat following a PVC (compensatory pause), two forces act on the LV: increased preload (Starling mechanism) and post-extrasystolic calcium-mediated potentiation of contractility. In FIXED valvular aortic stenosis, both the transvalvular gradient AND the aortic pulse pressure INCREASE on the post-PVC beat because greater force drives more blood through a fixed orifice. By contrast, in DYNAMIC LVOT obstruction (HOCM), heightened contractility pulls the anterior mitral leaflet even tighter against the hypertrophied septum (worsening SAM), obstructing ejection so severely that while LV systolic pressure and LV–Ao gradient skyrocket, forward stroke volume and AORTIC PULSE PRESSURE PARADOXICALLY FALL (the Brockenbrough–Braunwald–Morrow sign), accompanied by a "spike-and-dome" aortic waveform!',
    incorrectOptionExplanations: {
      '0': 'In fixed valvular AS, the post-PVC beat shows an INCREASE in both gradient AND aortic pulse pressure (pulsus parvus et tardus, never spike-and-dome).',
      '2': 'Severe AR widens aortic pulse pressure and lacks an LV–Ao systolic pressure gradient.',
      '3': 'Catheter damping blunts systolic peaks and elevates diastolic troughs on a single tracing; it does not cause an authentic post-PVC LVSP surge with paradoxical aortic pulse pressure fall.',
      '4': 'Constrictive pericarditis produces respiratory LV/RV discordance and dip-and-plateau diastolic tracings, not post-PVC LVOT gradient surges.',
    },
    pathophysiology:
      'Post-extrasystolic sarcoplasmic reticulum calcium loading augments myocardial contractility, accelerating mid-systolic LV emptying and worsening drag/Venturi-induced SAM across the hypertrophied septum, abruptly truncating late-systolic forward aortic flow.',
    clinicalReasoning:
      'Post-PVC beat: ↑↑LVSP (158 -> 202) + ↑↑gradient (36 -> 98) + PARADOXICAL ↓Aortic Pulse Pressure (52 -> 38) + spike-and-dome -> Brockenbrough–Braunwald–Morrow sign -> Dynamic LVOT obstruction (HOCM)!',
    clinicalManagementImplications:
      'Recognize that the same physiological mechanism explains why positive inotropes (dobutamine, digoxin) worsen HOCM shock whereas beta-blockers, disopyramide, and mavacamten relieve obstruction.',
    examinationPearl:
      'Brockenbrough–Braunwald–Morrow Sign (Post-PVC Beat): Fixed Valvular AS = ↑Gradient + ↑Aortic Pulse Pressure! Dynamic HOCM = ↑↑Gradient + PARADOXICAL ↓Aortic Pulse Pressure + "Spike-and-Dome" Aortic Contour!',
    commonExaminationTrap:
      'Thinking that an increase in LV–aortic gradient alone after a PVC distinguishes HOCM from fixed AS (both increase gradient; it is the FALL in aortic pulse pressure that defines dynamic HOCM!).',
    guidelineIds: [
      { id: 'aha-acc-2024-hcm', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo'],
  }),
];
