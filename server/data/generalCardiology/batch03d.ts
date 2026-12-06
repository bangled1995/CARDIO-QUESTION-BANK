/**
 * Phase 7A General Cardiology Question Bank — Batch 3D (GC-0139 to GC-0150)
 * Categories: Adult Congenital Heart Disease (2), Pericardial Diseases & Myocarditis (2),
 * Aortic & Peripheral Vascular Diseases (1), Cardiovascular Disease in Pregnancy (1),
 * Cardio-Oncology (1), Infective Endocarditis (1), Cardiac Emergencies & Critical Care (1),
 * Cardiovascular Pharmacology (1), Haemodynamics & Cardiac Catheterisation (2).
 * Strictly protected server-side unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_03D: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0139',
    batchId: 'phase-7a-batch-03',
    title: 'Pulmonary valve replacement timing criteria in asymptomatic repaired Tetralogy of Fallot',
    category: 'Adult congenital heart disease',
    subcategory: 'Repaired Tetralogy of Fallot — chronic pulmonary regurgitation surveillance',
    learningObjective: 'Apply CMR volumetric thresholds (RVEDVi >=160 mL/m^2, RVESVi >=80 mL/m^2) and haemodynamic criteria for timely pulmonary valve replacement in asymptomatic adults with repaired Tetralogy of Fallot.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '29-year-old man attending adult congenital heart disease clinic 28 years after transannular patch repair of Tetralogy of Fallot.',
    medicalHistory: 'Repaired in infancy with a transannular right ventricular outflow tract patch. Currently reports normal NYHA class I exercise tolerance and plays recreational tennis without syncope or palpitations.',
    clinicalExamination: 'BP 120/74 mmHg, HR 68 bpm regular, wide split S2 with absent P2, grade 3/6 soft early diastolic decrescendo murmur along the left upper sternal border, no peripheral oedema.',
    clinicalVignette:
      'A 29-year-old asymptomatic man with repaired Tetralogy of Fallot (transannular patch in infancy) undergoes routine ACHD surveillance. His 12-lead ECG shows right bundle branch block with a QRS duration of 172 ms (increased from 158 ms 3 years ago). Cardiac MRI demonstrates severe free pulmonary regurgitation (regurgitant fraction 48%), indexed right ventricular end-diastolic volume (RVEDVi) of 168 mL/m^2, indexed RV end-systolic volume (RVESVi) of 86 mL/m^2, RV ejection fraction 46%, LV ejection fraction 58%, and no residual VSD or significant RVOT obstruction. Cardiopulmonary exercise testing shows a progressive decline in peak VO2 to 68% predicted. What is the most appropriate management recommendation under the 2020 ESC ACHD Guidelines?',
    investigations: [
      { label: 'Cardiac MRI volumetric quantification', value: 'PR fraction 48% (severe); RVEDVi 168 mL/m^2, RVESVi 86 mL/m^2, RVEF 46%, LVEF 58%', abnormal: true },
      { label: '12-lead ECG & CPET', value: 'RBBB with QRS 172 ms; progressive objective fall in peak VO2 to 68% predicted', abnormal: true },
    ],
    options: [
      'Defer pulmonary valve replacement indefinitely until overt right heart failure or NYHA class III symptoms develop',
      'Implant a prophylactic primary-prevention ICD immediately without addressing the severe pulmonary regurgitation',
      'Initiate high-dose sildenafil and bosentan to reverse right ventricular dilatation pharmacologically',
      'Refer for pulmonary valve replacement (surgical or transcatheter depending on RVOT anatomy, Class IIa in 2020 ESC ACHD Guidelines) because asymptomatic severe PR has crossed key CMR volumetric thresholds (RVEDVi >=160 mL/m^2 and RVESVi >=80 mL/m^2) alongside progressive objective decline in exercise capacity',
      'Perform immediate radiofrequency ablation of the right bundle branch to narrow the QRS complex below 120 ms',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In adults with repaired Tetralogy of Fallot (rTOF) and severe chronic pulmonary regurgitation (PR), pulmonary valve replacement (PVR) is Class I for symptomatic patients. In ASYMPTOMATIC patients, deferring intervention until overt RV failure risks irreversible RV remodelling and sudden cardiac death. Under the 2020 ESC ACHD Guidelines, PVR should be considered (Class IIa, Level C) in asymptomatic severe PR when >=1 objective remodelling/haemodynamic threshold is met: progressive RV dilatation to RVEDVi >=160 mL/m^2 OR RVESVi >=80 mL/m^2 (the strongest predictor of post-PVR RV normalisation), progressive objective decline in exercise capacity, progressive tricuspid regurgitation (at least moderate), RVOT obstruction with RVSP >80 mmHg, or progressive RV systolic dysfunction. Prior to PVR, programmed ventricular stimulation or arrhythmic risk assessment (particularly when QRS >=180 ms or NSVT/LV dysfunction is present) is also evaluated.',
    incorrectOptionExplanations: {
      '0': 'Waiting for overt right heart failure or NYHA III symptoms misses the window for complete RV reverse remodelling once RVESVi rises well above 80–90 mL/m^2.',
      '1': 'Treating the underlying severe haemodynamic volume load with PVR is the primary intervention; prophylactic ICD without sustained VT, aborted arrest, or multiple high-risk EP/scar markers is not first-line.',
      '2': 'Pulmonary vasodilators do not correct anatomical free transannular pulmonary valve regurgitation.',
      '4': 'Catheter ablation cannot reverse surgical RBBB caused by infundibular patch repair and would risk complete heart block.',
    },
    pathophysiology:
      'Chronic severe pulmonary regurgitation imposes sustained right ventricular diastolic volume overload, leading to progressive RV dilatation, eccentric hypertrophy, tricuspid annular stretching, electromechanical dyssynchrony (QRS widening), and macro-reentrant ventricular tachycardia around surgical ventriculotomy/VSD patch scars.',
    clinicalReasoning:
      'Memorise the 2020 ESC ACHD rTOF CMR PVR cut-offs: RVEDVi >=160 mL/m^2 and RVESVi >=80 mL/m^2 (the "160 / 80 rule") plus progressive fall in CPET exercise capacity, moderate+ TR, or RV dysfunction — intervene BEFORE irreversible RV failure sets in.',
    clinicalManagementImplications:
      'Assess RVOT dimensions and coronary artery proximity (to rule out coronary compression during balloon testing) on CT/CMR to choose between surgical PVR and transcatheter pulmonary valve implantation (TPVI).',
    examinationPearl:
      'Asymptomatic repaired Tetralogy of Fallot + severe PR -> PVR triggers (Class IIa, ESC ACHD): CMR RVEDVi >=160 mL/m^2 OR RVESVi >=80 mL/m^2 ("160 / 80 rule"), declining exercise capacity, moderate+ TR, or RV dysfunction!',
    commonExaminationTrap:
      'Waiting until symptoms appear in rTOF when CMR RV volumes have already crossed RVEDVi >=160 mL/m^2 and RVESVi >=80 mL/m^2.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['cmr', 'echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0140',
    batchId: 'phase-7a-batch-03',
    title: 'Haemodynamic operability thresholds and PVR boundaries for secundum ASD closure',
    category: 'Adult congenital heart disease',
    subcategory: 'Atrial septal defect — pulmonary vascular resistance thresholds for closure',
    learningObjective: 'Distinguish safe secundum ASD closure (PVR <3 Wood units) from high-PVR pulmonary arterial hypertension (PVR >=5 Wood units) where closure is contraindicated without targeted PAH therapy reassessment.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '44-year-old woman referred with a large newly discovered ostium secundum atrial septal defect and exertional dyspnoea.',
    medicalHistory: 'Progressive dyspnoea on climbing one flight of stairs and mild exertional cyanosis over the past 18 months. No prior cardiac surgery.',
    clinicalExamination: 'BP 112/70 mmHg, HR 82 bpm, fixed splitting of S2 with loud P2, mild digital clubbing, resting SpO2 91% (dropping to 84% on 6-minute walk test).',
    clinicalVignette:
      'A 44-year-old woman presents with progressive dyspnoea and exertional desaturation (SpO2 91% at rest, 84% walking). Transoesophageal echocardiography shows a 26 mm ostium secundum ASD with adequate rims, right ventricular dilatation, and bidirectional shunting. Right heart catheterisation demonstrates mPAP 54 mmHg, PAWP 9 mmHg, net Qp:Qs 1.15, and a pulmonary vascular resistance (PVR) of 7.6 Wood units. What is the most appropriate management strategy under the 2020 ESC ACHD Guidelines?',
    investigations: [
      { label: 'Transoesophageal echocardiography', value: '26 mm secundum ASD with adequate rims, RV dilatation, bidirectional flow across defect', abnormal: true },
      { label: 'Right heart catheterisation', value: 'mPAP 54 mmHg, PAWP 9 mmHg, Qp:Qs 1.15, PVR 7.6 Wood units', abnormal: true },
    ],
    options: [
      'Proceed immediately to percutaneous transcatheter ASD occluder device closure because the anatomical rims are favourable',
      'Perform urgent open surgical patch closure of the ASD to prevent further pulmonary arterial remodelling',
      'Perform acute nitric oxide vasoreactivity testing and close the ASD immediately if mPAP falls by 5 mmHg',
      'Prescribe high-dose oral beta-blockers and loop diuretics without PAH-targeted vasodilator therapy',
      'Withhold ASD closure (Class III contraindicated when PVR >=5 Wood units / Eisenmenger physiology) because closing the defect eliminates the right-to-left "pop-off" valve and precipitates fatal RV failure; initiate targeted PAH medical therapy and re-evaluate haemodynamics (only considering fenestrated closure if PVR falls <5 WU with significant net left-to-right shunt Qp:Qs >1.5)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Under the 2020 ESC ACHD Guidelines, haemodynamic PVR cut-offs govern ASD closure safety: (1) PVR <3 Wood units + RV volume overload (Qp:Qs >1.5) -> Class I closure (transcatheter device preferred for secundum ASD); (2) PVR 3–5 Wood units + significant left-to-right shunt (Qp:Qs >1.5) -> Class IIa closure; (3) PVR >=5 Wood units -> Defect closure is CONTRAINDICATED (Class III) when Eisenmenger physiology or desaturation is present, because the ASD serves as an essential pressure-relief ("pop-off") conduit maintaining systemic LV output during elevated pulmonary pressure. Closing a defect with PVR 7.6 WU precipitates acute lethal right ventricular failure and low cardiac output. Management starts with targeted PAH therapy ("treat-and-repair" strategy may ONLY be cautiously reconsidered if PVR drops strictly <5 WU AND net left-to-right Qp:Qs >1.5 is restored).',
    incorrectOptionExplanations: {
      '0': 'Adequate anatomical rims never override haemodynamic contraindications; closing an ASD at PVR 7.6 WU with bidirectional shunting and desaturation can be fatal.',
      '1': 'Surgical patch closure carries even higher perioperative mortality than device closure in severe PAH/Eisenmenger physiology and is Class III contraindicated.',
      '2': 'Acute vasoreactivity testing does not authorise closing an ASD with baseline PVR 7.6 WU and exertional desaturation.',
      '3': 'Beta-blockers impair compensatory RV chronotropy/inotropy in severe PAH, and targeted PAH therapy (endothelin receptor antagonists, PDE-5 inhibitors) is required.',
    },
    pathophysiology:
      'Long-standing high pulmonary blood flow induces irreversible plexiform pulmonary arteriopathy; once PVR exceeds 5 Wood units and shunt flow reverses (bidirectional/Eisenmenger), obliterating the interatrial communication acutely raises RV afterload while starving LV preload.',
    clinicalReasoning:
      'Memorise the 2020 ESC ACHD ASD PVR traffic lights: Green (<3 WU + RV overload -> Class I close); Amber (3–5 WU + Qp:Qs >1.5 -> Class IIa close); Red (>=5 WU / Eisenmenger -> Class III DO NOT CLOSE; treat PAH first and re-cath!).',
    clinicalManagementImplications:
      'Refer immediately to a combined ACHD–Pulmonary Hypertension expert centre for targeted PAH therapy, iron-deficiency screening, pregnancy counselling (mWHO class IV contraindicated), and careful avoidance of air embolism on IV lines.',
    examinationPearl:
      'Secundum ASD PVR rules (2020 ESC ACHD): <3 WU = Class I close; 3–5 WU (Qp:Qs >1.5) = Class IIa close; >=5 WU / Eisenmenger / desaturation = Class III DO NOT CLOSE (removes RV pop-off valve -> fatal RV failure)!',
    commonExaminationTrap:
      'Closing a secundum ASD because the TOE rims look favourable while ignoring a PVR >=5 Wood units and bidirectional shunting/desaturation.',
    guidelineIds: [
      { id: 'esc-2020-achd', recommendationClass: 'Class III', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-2018-achd', recommendationClass: 'Class III', levelOfEvidence: 'Level C-LD' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0141',
    batchId: 'phase-7a-batch-03',
    title: 'Targeted anti-IL-1 therapy in colchicine-resistant, corticosteroid-dependent recurrent pericarditis',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Recurrent pericarditis — autoinflammatory phenotype and IL-1 blockade',
    learningObjective: 'Identify the inflammatory phenotype of colchicine-resistant, corticosteroid-dependent recurrent pericarditis and select Class I anti-IL-1 agents (anakinra or rilonacept) to achieve steroid-free remission.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '46-year-old woman presenting with her fourth flare of acute pleuritic chest pain within 14 months.',
    medicalHistory: 'Idiopathic acute pericarditis 14 months ago initially treated with ibuprofen and colchicine. Each time oral prednisolone is tapered below 15 mg daily despite continuous colchicine 0.5 mg twice daily and high-dose NSAIDs, she develops recurrent chest pain, fever, and elevated CRP. Tuberculosis and autoimmune disease excluded.',
    clinicalExamination: 'Temp 37.9°C, BP 124/76 mmHg, HR 96 bpm, audible triphasic pericardial friction rub, no pulsus paradoxus.',
    clinicalVignette:
      'A 46-year-old woman experiences her fourth flare of idiopathic recurrent pericarditis whenever oral prednisolone is tapered below 15 mg/day, despite full-dose ibuprofen and continuous weight-adjusted colchicine 0.5 mg twice daily. During flares she develops fever, sharp positional chest pain, hs-CRP of 92 mg/L, and bright circumferential pericardial oedema (T2-STIR) and intense late gadolinium enhancement on cardiac MRI, without constrictive haemodynamics. Infectious (including tuberculosis) and neoplastic causes have been thoroughly excluded. What is the most appropriate next evidence-based therapeutic escalation under the 2025 ESC Guidelines for Myocarditis and Pericarditis?',
    investigations: [
      { label: 'Inflammatory markers', value: 'hs-CRP 92 mg/L, WBC 12.8 x 10^9/L, negative IGRA/TB workup and ANA/dsDNA', abnormal: true },
      { label: 'Cardiac MRI', value: 'Bright circumferential pericardial T2-STIR oedema and marked pericardial LGE; no constrictive physiology', abnormal: true },
    ],
    options: [
      'Initiate targeted anti-interleukin-1 (anti-IL-1) therapy (anakinra or rilonacept, Class I in 2025 ESC Myo-Peri Guidelines) to rapidly resolve inflammation, prevent recurrences, and enable complete corticosteroid tapering',
      'Increase oral prednisolone permanently to 60 mg daily (1 mg/kg/day) for 12 months without adding a steroid-sparing agent',
      'Perform urgent radical surgical pericardiectomy immediately during active pericardial inflammation before trialling biologics',
      'Discontinue colchicine and substitute oral anticoagulation with apixaban to prevent fibrinous pericardial organisation',
      'Start empirical quadruple anti-tuberculous chemotherapy despite a negative IGRA and low epidemiological risk',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Patients with colchicine-resistant, corticosteroid-dependent recurrent pericarditis who exhibit an autoinflammatory phenotype (elevated hs-CRP, fever, pericardial oedema/LGE on CMR) respond dramatically to interleukin-1 (IL-1alpha/beta) blockade. Both randomised trials — AIRTRIP (anakinra) and RHAPSODY (rilonacept) — demonstrated rapid pain/CRP normalisation, >90% relative reduction in pericarditis recurrences, and successful withdrawal of corticosteroids. Accordingly, the 2025 ESC Guidelines for Myocarditis and Pericarditis recommend anti-IL-1 agents (anakinra or rilonacept) as Class I, Level A therapy for corticosteroid-dependent, colchicine-resistant recurrent pericarditis with elevated inflammatory markers (after screening for latent TB/hepatitis), preferring them over chronic high-dose steroids or upfront pericardiectomy.',
    incorrectOptionExplanations: {
      '1': 'High-dose prolonged corticosteroids (>0.5 mg/kg/day) are paradoxically associated with HIGHER recurrence rates and severe Cushingoid/metabolic toxicity; low-dose steroids are only a second-line bridge and must be tapered off once anti-IL-1 therapy is established.',
      '2': 'Surgical pericardiectomy is reserved as a last resort for refractory chronic constrictive pericarditis or truly medical-therapy-refractory cases — not before anti-IL-1 biologic therapy in active reversible inflammatory pericarditis.',
      '3': 'Anticoagulation offers no anti-inflammatory benefit in pericarditis and increases the risk of haemorrhagic pericardial effusion and tamponade.',
      '4': 'Empirical TB therapy is reserved for high-endemicity settings or proven/probable tuberculous pericarditis, not IGRA-negative idiopathic autoinflammatory recurrent pericarditis.',
    },
    pathophysiology:
      'NLRP3 inflammasome activation within pericardial mesothelial cells and macrophages drives excessive IL-1alpha and IL-1beta release, sustaining an autoinflammatory loop that persists when corticosteroids are withdrawn but is directly interrupted by IL-1 receptor antagonists (anakinra) or IL-1 traps (rilonacept).',
    clinicalReasoning:
      'Follow the 2025 ESC recurrent pericarditis ladder: Step 1 = High-dose NSAID/aspirin + Colchicine (3–6+ months) + exercise restriction -> Step 2 = Low-dose corticosteroid (0.2–0.5 mg/kg/day) with very slow taper -> Step 3 (steroid-dependent/colchicine-resistant with high CRP/CMR inflammation) = Anti-IL-1 agent (anakinra or rilonacept, Class I) -> Step 4 = Pericardiectomy only as last resort.',
    clinicalManagementImplications:
      'Screen for latent tuberculosis (IGRA/CXR) and hepatitis B/C prior to initiating anakinra or rilonacept, continue anti-IL-1 therapy for >=6–12 months before slow gradual tapering, and maintain exercise restriction until CRP and symptoms completely normalise.',
    examinationPearl:
      'Colchicine-resistant, steroid-dependent recurrent pericarditis + high CRP/CMR pericardial LGE -> Anti-IL-1 therapy (anakinra [AIRTRIP] or rilonacept [RHAPSODY], Class I in 2025 ESC Myo-Peri Guidelines)!',
    commonExaminationTrap:
      'Escalating to chronic high-dose corticosteroids (which worsens recurrence risk) or rushing to surgical pericardiectomy before using Class I anti-IL-1 blockade.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['cmr', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0142',
    batchId: 'phase-7a-batch-03',
    title: 'Exercise restriction and return-to-play clearance after acute lymphocytic myocarditis',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Acute myocarditis — sports restriction and CMR-guided return-to-play',
    learningObjective: 'Apply 2025 ESC Myo-Peri and 2020 ESC Sports Cardiology return-to-play criteria requiring structured exercise abstinence followed by biomarker, ventricular function, Holter/exercise arrhythmia, and CMR reassessment.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '24-year-old semi-professional marathon runner recovering from uncomplicated acute viral myocarditis diagnosed 3 weeks ago.',
    medicalHistory: 'Presented 3 weeks ago with chest pain 5 days after viral gastroenteritis, peak hs-cTnI 4,800 ng/L, unobstructed coronary arteries on CTCA, LVEF 56%, and Lake Louise positive acute myocarditis on cardiac MRI (subepicardial inferolateral T2 oedema + LGE). Now completely pain-free.',
    clinicalExamination: 'BP 114/68 mmHg, HR 56 bpm regular, normal cardiac examination.',
    clinicalVignette:
      'A 24-year-old competitive distance runner diagnosed with uncomplicated acute lymphocytic myocarditis 3 weeks ago (confirmed by updated 2018 Lake Louise CMR criteria: inferolateral subepicardial T2 oedema and non-ischaemic LGE, preserved LVEF 56%, no ventricular arrhythmia during admission) attends follow-up feeling completely well. His resting ECG has normalised and his hs-cTnI is now <5 ng/L. He asks whether he can resume competitive marathon training next week. What is the most appropriate evidence-based recommendation under the 2025 ESC Myocarditis/Pericarditis and 2020 ESC Sports Cardiology Guidelines?',
    investigations: [
      { label: 'Index Cardiac MRI (3 weeks ago)', value: 'Updated Lake Louise positive: subepicardial inferolateral T2 oedema + LGE; LVEF 56%', abnormal: true },
      { label: 'Current 3-week check', value: 'Asymptomatic, normal resting ECG, hs-cTnI <5 ng/L', abnormal: false },
    ],
    options: [
      'Clear him immediately to resume full marathon training because symptoms and troponin have normalised at 3 weeks',
      'Advise strict abstinence from moderate-to-high-intensity and competitive exercise during the acute healing phase (typically 3–6 months, or individualised early re-evaluation only after complete inflammation resolution), followed by comprehensive return-to-play assessment including cardiac biomarkers, echocardiography, 24-h Holter and maximal exercise stress ECG (confirming absence of complex arrhythmias), and repeat cardiac MRI confirming resolution of myocardial oedema before gradual resumption of competitive sport',
      'Permanently disqualify him from all recreational and competitive physical activity for life regardless of repeat CMR findings',
      'Perform immediate prophylactic ICD implantation so he can safely resume competitive marathon running within 4 weeks',
      'Start high-dose oral corticosteroids and cyclophosphamide to accelerate scar clearance for early athletic return',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Active myocarditis is a leading cause of sudden cardiac death in young athletes because vigorous exertion increases viral replication, myocardial wall stress, adrenergic surge, and lethal ventricular arrhythmias even when LVEF is preserved and resting chest pain has resolved. Under the 2020 ESC Sports Cardiology Guidelines (and updated individualised risk stratification in the 2025 ESC Myocarditis/Pericarditis Guidelines), competitive and moderate-to-vigorous leisure-time exercise MUST be restricted during active myocardial inflammation (historically 3–6 months; individualised guided by complete clinical/imaging remission). Before returning to competitive sport, the athlete MUST undergo full reassessment: (1) normal serum troponin and inflammatory markers, (2) normal LV systolic function on echo/CMR, (3) absence of frequent or complex ventricular arrhythmias on BOTH ambulatory Holter monitoring AND maximal exercise testing, and (4) repeat cardiac MRI confirming resolution of active myocardial oedema (T2) and evaluating residual LGE scar extent/location (extensive or septal LGE warrants heightened caution and shared decision-making).',
    incorrectOptionExplanations: {
      '0': 'Normal troponin and symptom resolution at 3 weeks do NOT exclude ongoing subclinical myocardial inflammation/oedema on CMR; premature vigorous exercise risks sudden arrhythmic death.',
      '2': 'Lifelong disqualification is NOT automatic after uncomplicated myocarditis when oedema resolves, LVEF is normal, and comprehensive Holter/exercise testing shows no inducible arrhythmias.',
      '3': 'Prophylactic ICD implantation is not indicated for uncomplicated acute myocarditis with preserved LVEF and no sustained ventricular arrhythmias, and does not substitute for exercise abstinence during active inflammation.',
      '4': 'Immunosuppression is NOT indicated in uncomplicated viral/lymphocytic myocarditis with preserved LVEF (and may worsen active viral replication); it is reserved for biopsy-proven giant-cell, eosinophilic, sarcoid, or virus-negative fulminant/immune-mediated myocarditis.',
    },
    pathophysiology:
      'Strenuous physical exertion during myocardial inflammation accelerates myocyte necrosis, increases catecholamine-driven triggered activity across inflamed epicardial borders, and can provoke fatal ventricular fibrillation despite preserved global LVEF.',
    clinicalReasoning:
      'Remember the 4-pillar return-to-play clearance checklist after acute myocarditis: (1) Abstain from moderate/vigorous sport during active healing (typically 3–6 months, guided by remission) -> (2) Normal troponin/CRP -> (3) Normal LV function -> (4) Clean Holter + maximal exercise test (no complex VA) + repeat CMR confirming resolution of active T2 oedema.',
    clinicalManagementImplications:
      'Schedule a 3-to-6-month reassessment bundle (repeat CMR with T1/T2 mapping + LGE, 24–48 h Holter, maximal exercise ECG, hs-cTn) and counsel on alarm symptoms (palpitations, presyncope) during graded return to training.',
    examinationPearl:
      'Acute myocarditis in athletes: NEVER clear at 3 weeks just because troponin normalised! Restrict moderate-to-vigorous sport (typically 3–6 months) until repeat CMR shows oedema resolution + normal LVEF + clean Holter & maximal exercise test!',
    commonExaminationTrap:
      'Clearing an athlete early solely on normalised resting troponin/symptoms without repeat CMR oedema resolution and maximal exercise arrhythmia testing.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2020-sports-cardiology', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'lake-louise-2018-myocarditis-cmr', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['cmr', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0143',
    batchId: 'phase-7a-batch-03',
    title: 'Emergency management of complicated acute Stanford Type B aortic dissection',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Acute aortic syndromes — complicated vs uncomplicated Type B dissection',
    learningObjective: 'Distinguish complicated from uncomplicated acute Type B aortic dissection, initiate immediate beta-blocker-first anti-impulse therapy, and direct complicated malperfusion cases to urgent TEVAR.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '63-year-old man presenting with sudden tearing interscapular back pain followed by severe abdominal pain and a cold, pale left leg.',
    medicalHistory: 'Long-standing poorly controlled hypertension, active 40-pack-year smoker.',
    clinicalExamination: 'BP 194/106 mmHg in right arm, HR 104 bpm, severe epigastric tenderness out of proportion to examination, absent left femoral and pedal pulses with sensory paraesthesia in the left foot.',
    clinicalVignette:
      'A 63-year-old man arrives with sudden-onset tearing interscapular pain, progressive abdominal pain, and acute left lower limb ischaemia. CT aortography confirms an acute Stanford Type B aortic dissection originating immediately distal to the left subclavian artery (ascending aorta completely spared), with true lumen collapse causing severe dynamic compression of the superior mesenteric artery and left common iliac artery. Serum lactate has risen to 4.6 mmol/L, BP is 194/106 mmHg, and HR is 104 bpm. What is the most appropriate immediate management under the 2024 ESC PAAD and 2022 ACC/AHA Aortic Disease Guidelines?',
    investigations: [
      { label: 'CT aortography', value: 'Acute Type B aortic dissection distal to left subclavian; severe true lumen collapse compromising SMA and left iliac perfusion (ascending aorta normal)', abnormal: true },
      { label: 'Haemodynamics & biochemistry', value: 'BP 194/106 mmHg, HR 104 bpm, serum lactate 4.6 mmol/L', abnormal: true },
    ],
    options: [
      'Initiate intravenous sodium nitroprusside monotherapy first to rapidly lower blood pressure before giving any beta-blocker, then manage conservatively on the ward',
      'Proceed to immediate median sternotomy and ascending aortic root replacement because all acute aortic dissections require open sternotomy',
      'Initiate immediate IV anti-impulse therapy — starting with an IV beta-blocker (esmolol or labetalol) to reduce HR <60 bpm first, then adding IV vasodilator (nicardipine/clevidipine) if needed to target SBP 100–120 mmHg plus IV opioid analgesia — and perform urgent thoracic endovascular aortic repair (TEVAR, Class I) to cover the primary entry tear and restore true lumen perfusion',
      'Administer intravenous unfractionated heparin and systemic alteplase to dissolve false lumen thrombus obstructing the SMA',
      'Manage exclusively with oral antihypertensives and defer endovascular intervention for 14 days to allow the intimal flap to mature',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'This patient has a COMPLICATED acute Stanford Type B aortic dissection (defined by visceral/renal/limb malperfusion, aortic rupture/haemothorax, refractory pain, refractory hypertension, or rapid aortic expansion). Management combines two urgent Class I priorities under both 2024 ESC PAAD and 2022 ACC/AHA Aortic Disease Guidelines: (1) Immediate IV anti-impulse therapy — ALWAYS administer an IV beta-blocker FIRST (esmolol or labetalol) to lower heart rate (<60 bpm) and shear stress (dP/dt), followed by an IV vasodilator (nicardipine or clevidipine) ONLY if SBP remains >120 mmHg (target SBP 100–120 mmHg), plus IV opioids to blunt sympathetic surge; and (2) Urgent Thoracic Endovascular Aortic Repair (TEVAR, Class I, Level B) as first-line intervention to seal the proximal entry tear, expand the true lumen, and reverse dynamic SMA and left iliac malperfusion (with adjunctive branch stenting/fenestration if static malperfusion persists).',
    incorrectOptionExplanations: {
      '0': 'Giving a pure vasodilator (nitroprusside/nicardipine) BEFORE beta-blockade triggers reflex tachycardia and increases aortic wall shear stress (dP/dt), risking dissection propagation and rupture; moreover, visceral/limb malperfusion cannot be managed conservatively.',
      '1': 'Open sternotomy and ascending aortic repair is the Class I emergency treatment for Type A dissection; uncomplicated or complicated Type B dissections spare the ascending aorta and are treated medically (uncomplicated) or with TEVAR (complicated).',
      '3': 'Anticoagulation and thrombolysis are strictly contraindicated in acute aortic dissection and can cause fatal aortic rupture.',
      '4': 'Waiting 14 days for subacute flap maturation applies to selected high-risk UNCOMPLICATED Type B dissections — NEVER to acute visceral/limb malperfusion with rising lactate, which requires immediate emergency TEVAR.',
    },
    pathophysiology:
      'High systolic pressure and rapid ejection velocity (dP/dt) drive blood through the proximal intimal entry tear into the false lumen, pressurising it and collapsing the true lumen across branch ostia (dynamic malperfusion) causing bowel and limb necrosis.',
    clinicalReasoning:
      'Always separate Acute Type B into Uncomplicated (IV beta-blocker first -> HR <60, SBP 100–120; consider subacute TEVAR if high-risk anatomical features) vs Complicated (malperfusion, rupture, refractory pain/HTN -> IV beta-blocker first + URGENT Class I TEVAR!).',
    clinicalManagementImplications:
      'Monitor arterial pressure in the right radial artery (avoiding left radial if left subclavian is compromised or covered during TEVAR), track serial lactate/urine output, and confirm post-TEVAR distal branch reperfusion.',
    examinationPearl:
      'Acute Type B dissection: ALWAYS IV beta-blocker FIRST (HR <60 -> lower dP/dt) BEFORE vasodilators (SBP 100–120); Complicated (malperfusion/rupture/refractory pain) = URGENT TEVAR (Class I)!',
    commonExaminationTrap:
      'Administering a vasodilator before beta-blockade (reflex tachycardia increases dP/dt) or delaying TEVAR in complicated malperfusion.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2022-aortic', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0144',
    batchId: 'phase-7a-batch-03',
    title: 'First-trimester anticoagulation strategy for a pregnant woman with a mechanical mitral valve',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Mechanical prosthetic valves in pregnancy — anticoagulation regimen selection',
    learningObjective: 'Balance maternal valve thrombosis risk against fetal embryopathy in pregnant women with mechanical valves based on daily warfarin dose (<=5 mg vs >5 mg), strict anti-Xa monitoring, and absolute DOAC contraindication.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '31-year-old woman at 6 weeks gestation with a bileaflet mechanical mitral valve prosthesis implanted 4 years ago for rheumatic mitral stenosis.',
    medicalHistory: 'Maintains stable therapeutic INR (2.8–3.2; target 3.0) on a low daily warfarin dose of 3.5 mg/day. No prior thromboembolism or bleeding. Normal prosthetic valve function on baseline echocardiography.',
    clinicalExamination: 'BP 112/70 mmHg, HR 78 bpm regular, crisp mechanical S1 closing click, no murmurs, normal cardiopulmonary examination.',
    clinicalVignette:
      'A 31-year-old woman with a bileaflet mechanical mitral valve prosthesis presents at 6 weeks gestation after a positive home pregnancy test. Pre-conception she has maintained a stable therapeutic INR of 3.0 on warfarin 3.5 mg daily. She is terrified of both fetal warfarin embryopathy and maternal valve thrombosis, and asks whether she should switch to apixaban, standard fixed-dose enoxaparin, or continue low-dose warfarin during the first trimester (weeks 6–12). Under the 2025 ESC Guidelines for Cardiovascular Disease in Pregnancy and the 2020 AHA Pregnancy Statement, which counselling and management strategy is most accurate?',
    investigations: [
      { label: 'Pre-pregnancy anticoagulation', value: 'Therapeutic INR 3.0 consistently achieved on warfarin 3.5 mg daily (<=5 mg/day)', abnormal: false },
      { label: 'Baseline TTE & obstetric dating', value: 'Normally functioning mechanical mitral prosthesis (mean gradient 4 mmHg); viable 6-week intrauterine gestation', abnormal: false },
    ],
    options: [
      'Immediately switch warfarin to oral apixaban 5 mg twice daily throughout pregnancy to eliminate both fetal embryopathy and valve thrombosis',
      'Switch to fixed weight-based subcutaneous enoxaparin 1 mg/kg twice daily without anti-Xa level monitoring throughout all three trimesters',
      'Discontinue all anticoagulation during weeks 6–12 and prescribe low-dose aspirin 75 mg daily until the second trimester',
      'Counsel that DOACs are strictly contraindicated (Class III); because her therapeutic warfarin requirement is <=5 mg/day (low embryopathy risk <2% and lowest maternal valve thrombosis risk), continuing low-dose VKA throughout the first trimester with weekly/fortnightly INR checks is preferred (Class IIa) — or, after shared decision-making, switching to strict twice-daily LMWH ONLY with weekly peak (and trough) anti-Xa monitoring (target peak 1.0–1.2 U/mL for mitral mechanical valve) — followed by VKA in weeks 13–36 and planned switch to UFH/LMWH at 36 weeks before delivery',
      'Continue oral warfarin through spontaneous vaginal delivery at 40 weeks without switching to heparin at 36 weeks',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Pregnancy with a mechanical heart valve is modified WHO (mWHO) Class III high risk and requires dedicated Pregnancy Heart Team oversight. Vitamin K antagonists (warfarin) provide the LOWEST rate of catastrophic maternal prosthetic valve thrombosis (~2–4% vs ~8–10% with LMWH), and warfarin embryopathy (weeks 6–12) is strongly dose-dependent (<2% when daily warfarin dose is <=5 mg/day vs significantly higher when >5 mg/day). Accordingly, under 2025 ESC Pregnancy Guidelines and AHA/ACC recommendations: (1) If therapeutic warfarin dose is <=5 mg/day -> continuing low-dose VKA throughout the first trimester is preferred (Class IIa) after shared counselling, whereas if >5 mg/day -> switching to strict twice-daily anti-Xa-monitored LMWH during weeks 6–12 is preferred (Class IIa); (2) If LMWH is ever used, fixed-dose weight-based dosing WITHOUT frequent anti-Xa monitoring (peak 4–6 h target 1.0–1.2 U/mL for mitral/high-risk valves plus pre-dose trough >=0.6 U/mL) is Class III contraindicated; (3) DOACs are ALWAYS Class III contraindicated for mechanical valves; (4) Switch from VKA to IV UFH or anti-Xa-monitored LMWH at 36 weeks to avoid fetal intracranial haemorrhage during vaginal delivery (if labour starts on VKA -> caesarean section!).',
    incorrectOptionExplanations: {
      '0': 'DOACs (apixaban, dabigatran, rivaroxaban) are strictly Class III contraindicated in ALL mechanical heart valves (RE-ALIGN, PROACT Xa) and also cross the placenta with inadequate fetal safety data.',
      '1': 'Pregnancy dramatically increases GFR and volume of distribution; fixed-dose LMWH without weekly peak/trough anti-Xa titration leads to subtherapeutic levels and fatal mechanical valve thrombosis (Class III).',
      '2': 'Stopping anticoagulation for 6 weeks in a hypercoagulable pregnant woman with a mechanical mitral valve causes devastating, often fatal valve thrombosis.',
      '4': 'Warfarin crosses the placenta and anticoagulates the fetus; attempting vaginal delivery while on warfarin risks fatal fetal intracranial haemorrhage (must switch to heparin at 36 weeks, or perform caesarean delivery if labour occurs on VKA).',
    },
    pathophysiology:
      'Pregnancy induces a marked prothrombotic state (elevated fibrinogen, Factors VII/VIII/X, venous stasis) while renal hyperfiltration accelerates LMWH clearance, creating a narrow therapeutic window between maternal mechanical valve thrombosis and placental/fetal haemorrhage or warfarin embryopathy.',
    clinicalReasoning:
      'Master the 4 non-negotiable rules for mechanical valves in pregnancy: (1) NEVER DOACs (Class III); (2) NEVER unmonitored LMWH (Class III — need weekly peak + trough anti-Xa); (3) Weeks 6–12: warfarin <=5 mg/day -> continue low-dose VKA (Class IIa); warfarin >5 mg/day -> strict anti-Xa-monitored BID LMWH (Class IIa); (4) Week 36 -> switch VKA to heparin before delivery (and if labour starts on VKA -> C-section!).',
    clinicalManagementImplications:
      'Refer immediately to a specialist Pregnancy Heart Team (cardiology, maternal-fetal medicine, obstetric anaesthesia), document informed shared decision-making, and monitor INR every 1–2 weeks (or weekly anti-Xa if on LMWH).',
    examinationPearl:
      'Mechanical valve in pregnancy (weeks 6–12): Warfarin <=5 mg/day -> continue VKA (Class IIa, lowest thrombosis & <2% embryopathy); >5 mg/day -> BID LMWH with weekly peak+trough anti-Xa; NEVER DOACs or unmonitored LMWH; switch to heparin at 36 weeks!',
    commonExaminationTrap:
      'Prescribing fixed unmonitored weight-based enoxaparin or switching to a DOAC in a pregnant woman with a mechanical mitral valve.',
    guidelineIds: [
      { id: 'esc-2025-pregnancy', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-2020-pregnancy-statement', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['guidelines', 'echo'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0145',
    batchId: 'phase-7a-batch-03',
    title: 'Immediate management of fulminant immune checkpoint inhibitor myocarditis with conduction block',
    category: 'Cardio-oncology',
    subcategory: 'Immune checkpoint inhibitor cardiotoxicity — ICI myocarditis triad',
    learningObjective: 'Recognise the high-fatality overlap triad of immune checkpoint inhibitor (ICI) myocarditis, myositis, and myasthenia gravis, and immediately interrupt ICI therapy while starting high-dose IV methylprednisolone within 24 hours.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '67-year-old man receiving dual immune checkpoint inhibitor therapy (nivolumab plus ipilimumab) for metastatic melanoma.',
    medicalHistory: 'Completed second cycle of nivolumab + ipilimumab 11 days ago (day 32 from ICI initiation). Developed 3 days of bilateral ptosis, proximal thigh weakness, mild dyspnoea, and presyncope.',
    clinicalExamination: 'BP 108/66 mmHg, HR 44 bpm, bilateral asymmetric ptosis, proximal hip flexor weakness (3/5), regular bradycardia, clear lung fields.',
    clinicalVignette:
      'A 67-year-old man receiving nivolumab plus ipilimumab for metastatic melanoma presents 32 days after therapy initiation with new bilateral ptosis, proximal muscle weakness, and presyncope. His 12-lead ECG reveals new Mobitz type II second-degree AV block with intermittent complete heart block (ventricular rate 44 bpm) and widening QRS. Laboratory testing shows hs-cTnT 1,140 ng/L, markedly elevated creatine kinase (CK 4,200 U/L), and elevated transaminases. Transthoracic echocardiography shows preserved LVEF (55%) with mild global longitudinal strain reduction (-15%). Urgent coronary CT angiography excludes obstructive coronary disease. What is the most appropriate immediate management under the 2022 ESC Cardio-Oncology Guidelines?',
    investigations: [
      { label: 'ECG & cardiac biomarkers', value: 'New Mobitz II / intermittent complete AV block (HR 44 bpm); hs-cTnT 1,140 ng/L; CK 4,200 U/L', abnormal: true },
      { label: 'TTE & coronary CT', value: 'Preserved LVEF 55%, reduced GLS -15%; unobstructed coronary arteries', abnormal: true },
    ],
    options: [
      'Continue nivolumab and ipilimumab at half dose and observe on a general oncology ward because LVEF is still preserved at 55%',
      'Delay corticosteroids for 72 hours until endomyocardial biopsy and cardiac MRI pathology results are finalised',
      'Administer low-dose oral prednisolone 20 mg daily as an outpatient and repeat troponin in 2 weeks',
      'Initiate intravenous amiodarone and high-dose beta-blockers without immunosuppression',
      'Immediately interrupt ICI therapy, admit to CCU/ICU with continuous telemetry and temporary transvenous pacing readiness, and administer high-dose intravenous methylprednisolone (500–1,000 mg daily for 3–5 days) within 24 hours (Class I), adding second-line immunosuppression (e.g., abatacept, mycophenolate, or IVIG/plasmapheresis for overlapping myasthenia) if steroid-refractory or fulminant',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Immune checkpoint inhibitor (ICI) myocarditis is rare (~0.5–1%) yet carries the HIGHEST case fatality rate (~30–50%) of any ICI immune-related adverse event, classically presenting early (median ~30–34 days after starting dual CTLA-4/PD-1 blockade) and frequently overlapping with the lethal "3M syndrome" (Myocarditis + Myositis [high CK] + Myasthenia gravis [ptosis/bulbar/respiratory weakness]). Crucially, LVEF is NORMAL (>=50%) in ~50% of ICI myocarditis cases, so normal LVEF NEVER excludes fulminant disease! Under the 2022 ESC Cardio-Oncology Guidelines, as soon as ICI myocarditis is suspected (especially with conduction block, arrhythmias, or 3M overlap), clinicians MUST immediately: (1) Interrupt ICI therapy (Class I), (2) Admit to CCU/ICU with pacing/ventilatory readiness, and (3) Administer high-dose IV methylprednisolone 500–1,000 mg/day for 3–5 days IMMEDIATELY (within 24 hours, Class I, Level C) — NEVER delaying steroids for CMR or biopsy! Steroid-refractory or fulminant cases require early escalation to second-line immunomodulators (e.g., abatacept, mycophenolate mofetil, tocilizumab, ruxolitinib, plus IVIG/plasmapheresis for concurrent myasthenia crisis).',
    incorrectOptionExplanations: {
      '0': 'Preserved LVEF occurs in ~50% of ICI myocarditis cases (including fatal conduction block cases); continuing ICI therapy or observing on a non-monitored ward is life-threatening.',
      '1': 'Initiating high-dose IV methylprednisolone within 24 hours dramatically lowers MACE and mortality; NEVER delay pulse IV steroids while waiting for CMR or endomyocardial biopsy.',
      '2': 'Low-dose oral prednisolone 20 mg is completely inadequate for ICI myocarditis with AV block and 3M syndrome.',
      '3': 'Amiodarone and beta-blockers will dangerously worsen Mobitz II / complete heart block without treating the underlying T-cell-mediated myocardial destruction.',
    },
    pathophysiology:
      'CTLA-4 and PD-1/PD-L1 blockade unleashes autoreactive CD4+/CD8+ T lymphocytes targeting shared cardiac/skeletal muscle epitopes (e.g., alpha-myosin), causing patchy necrotising lymphocytic infiltration of the myocardium and His-Purkinje conduction system.',
    clinicalReasoning:
      'Recognise the ICI "3M Triad" instantly: Dual ICI (ipilimumab+nivolumab) within first 1–2 months + elevated troponin + high CK (myositis) + ptosis/diplopia (myasthenia) + conduction block (even with NORMAL LVEF!) -> STOP ICI + CCU/pacing + PULSE IV methylprednisolone 500–1,000 mg/day IMMEDIATELY (do not wait for CMR/biopsy!).',
    clinicalManagementImplications:
      'Monitor serial forced vital capacity (FVC) for myasthenic respiratory failure, prepare temporary pacing for complete heart block, switch to slow oral steroid taper only after troponin drops >50% and electrical stability returns, and permanently discontinue ICI after severe/fulminant myocarditis.',
    examinationPearl:
      'ICI Myocarditis ("3M syndrome": Myocarditis + Myositis [high CK] + Myasthenia [ptosis]): LVEF is normal in ~50%! STOP ICI + CCU + IMMEDIATE IV methylprednisolone 500–1,000 mg/day within 24 h (NEVER wait for CMR/biopsy)!',
    commonExaminationTrap:
      'Being falsely reassured by a normal LVEF of 55% or delaying pulse IV methylprednisolone until CMR or biopsy confirmation is obtained.',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['guidelines', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0146',
    batchId: 'phase-7a-batch-03',
    title: 'Eligibility criteria for partial oral antibiotic step-down in stabilised left-sided infective endocarditis',
    category: 'Infective endocarditis',
    subcategory: 'Antimicrobial management — POET partial oral antibiotic switch',
    learningObjective: 'Apply POET trial and 2023 ESC Infective Endocarditis eligibility criteria to safely transition clinically stabilised left-sided infective endocarditis patients from IV to dual oral antibiotic therapy.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '59-year-old man completing day 14 of intravenous antibiotic therapy for native mitral valve infective endocarditis.',
    medicalHistory: 'Streptococcus mitis native mitral valve endocarditis (penicillin-sensitive) treated with IV benzylpenicillin plus gentamicin for 14 days. No history of IV drug use, normal gastrointestinal absorption, reliable family support.',
    clinicalExamination: 'Afebrile for 10 days (36.6°C), BP 124/76 mmHg, HR 68 bpm, mild unchanged grade 2/6 mitral regurgitation murmur, no peripheral embolic stigmata or heart failure.',
    clinicalVignette:
      'A 59-year-old man with penicillin-susceptible Streptococcus mitis native mitral valve infective endocarditis has received 14 days of appropriate intravenous antibiotics. He has been afebrile for 10 days, blood cultures cleared on day 2, CRP has fallen from 168 mg/L to 14 mg/L (<25% of peak), WBC is normal (7.2 x 10^9/L), and repeat transoesophageal echocardiography (TOE) yesterday shows a shrinking 5 mm vegetation with only mild mitral regurgitation and NO abscess, pseudoaneurysm, leaflet perforation, or surgical indication. He has normal oral absorption and good adherence. Which antimicrobial strategy is supported by the POET randomised trial and the 2023 ESC Infective Endocarditis Guidelines?',
    investigations: [
      { label: 'Microbiology & inflammatory response', value: 'S. mitis (penicillin-sensitive); sterile blood cultures since day 2; CRP fallen 168 -> 14 mg/L; WBC 7.2 x 10^9/L; afebrile x10 days', abnormal: false },
      { label: 'Repeat TOE (day 13)', value: '5 mm shrinking mitral vegetation, mild MR, zero paravalvular abscess or surgical indication', abnormal: false },
    ],
    options: [
      'Transition to a targeted dual-agent oral antibiotic regimen (two active oral antibiotics from different classes, e.g., amoxicillin plus rifampicin or moxifloxacin per POET protocol) to complete the remaining 2 weeks of therapy as an outpatient with structured close clinical follow-up (Class IIa in 2023 ESC IE Guidelines)',
      'Stop all antibiotics today because 14 days of intravenous therapy is sufficient for all left-sided streptococcal endocarditis regardless of combination',
      'Mandatory inpatient continuation of intravenous benzylpenicillin for the full 42 days because oral step-down is strictly contraindicated in all left-sided endocarditis',
      'Switch to single-agent oral azithromycin monotherapy to finish the remaining 14 days',
      'Refer immediately for surgical mitral valve replacement to shorten total antibiotic duration',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'The landmark POET randomised controlled trial (n = 400; confirmed at 5-year follow-up) established that in carefully selected, clinically STABILISED patients with left-sided infective endocarditis caused by Streptococci, Enterococcus faecalis, Staphylococcus aureus (MSSA), or coagulase-negative staphylococci, switching to a targeted DUAL-AGENT oral antibiotic regimen (two active drugs from different pharmacological classes to guarantee bioavailability and prevent resistance) after >=10 days of appropriate IV therapy (or >=7 days post-valve surgery) is non-inferior to continued IV treatment for all-cause mortality, unplanned cardiac surgery, embolic events, or bacteraemia relapse. Under the 2023 ESC Infective Endocarditis Guidelines (Class IIa, Level A), mandatory pre-switch stability criteria include: (1) >=10 days IV therapy, (2) afebrile >=2 days, (3) falling CRP (<25% peak or <20 mg/L) and WBC <15 x 10^9/L, (4) repeat TOE excluding abscess/complications requiring surgery, (5) reliable GI absorption and adherence (no active IVDU/malabsorption), and (6) Endocarditis Team oversight with frequent outpatient review.',
    incorrectOptionExplanations: {
      '1': 'While an uncomplicated 2-week IV penicillin + gentamicin course exists for highly penicillin-sensitive native-valve viridans streptococci (MIC <=0.125 mg/L), stopping abruptly when 4-week therapy is planned or without verifying exact MIC/renal criteria is inappropriate compared with structured completion; moreover, POET-eligible transition completes full duration safely.',
      '2': 'Outpatient parenteral (OPAT) or POET-guided partial oral antibiotic therapy is explicitly endorsed (Class IIa) in the 2023 ESC IE Guidelines for stabilised patients, avoiding prolonged unnecessary inpatient catheter days.',
      '3': 'POET strictly requires TWO active oral antimicrobial agents from different classes (never single-agent macrolide monotherapy) to ensure reliable systemic bactericidal exposure.',
      '4': 'Surgery is NOT indicated for a shrinking 5 mm vegetation with mild MR, sterile blood cultures, and no heart failure, abscess, or recurrent emboli.',
    },
    pathophysiology:
      'Once initial IV bactericidal therapy achieves blood culture sterilisation, vegetation stabilisation, and systemic inflammatory control without deep paravalvular abscess, high-bioavailability dual oral antibiotic combinations maintain effective bactericidal concentrations inside the residual fibrin-platelet matrix.',
    clinicalReasoning:
      'Verify all 6 POET step-down gates before switching left-sided IE to oral therapy: (1) Eligible bug (Strep, E. faecalis, MSSA, CoNS — NOT MRSA/fungi/Gram-negatives), (2) >=10 days IV, (3) Afebrile + CRP <25% peak/<20 mg/L + WBC <15, (4) Repeat TOE rules out abscess/surgical need, (5) Intact GI absorption & reliable adherence, (6) ALWAYS TWO active oral antibiotics from different classes.',
    clinicalManagementImplications:
      'Discuss at the Endocarditis Team meeting, confirm antimicrobial susceptibility for both chosen oral agents, and arrange 2–3x/week outpatient clinical/laboratory follow-up until completion.',
    examinationPearl:
      'POET trial (2023 ESC IE Class IIa): Stabilised left-sided IE (>=10 d IV, afebrile, falling CRP, clean repeat TOE excluding abscess; Strep/E. faecalis/MSSA/CoNS) -> switch to TWO active oral antibiotics from different classes!',
    commonExaminationTrap:
      'Using single-agent oral therapy, skipping the pre-switch repeat TOE to exclude occult abscess, or assuming oral step-down is always contraindicated in left-sided IE.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-poet'],
    relatedModuleLinks: ['echo', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0147',
    batchId: 'phase-7a-batch-03',
    title: 'Temporary mechanical circulatory support evidence in acute STEMI cardiogenic shock',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Cardiogenic shock — DanGer Shock, ECLS-SHOCK, and IABP-SHOCK II synthesis',
    learningObjective: 'Synthesise randomised trial evidence across IABP-SHOCK II, ECLS-SHOCK, and DanGer Shock to select temporary mechanical circulatory support appropriately in STEMI-related cardiogenic shock.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 105,
    patientDemographics: '64-year-old man presenting with an acute anterior STEMI complicated by SCAI Stage C/D cardiogenic shock without out-of-hospital cardiac arrest.',
    medicalHistory: 'Hypertension; presented directly to the cath lab 90 minutes after chest pain onset. Awake and coherent (GCS 15, no coma/OHCA). Undergoing emergency primary PCI of a proximal LAD occlusion.',
    clinicalExamination: 'BP 82/52 mmHg despite norepinephrine infusion, HR 116 bpm, cool mottled extremities, bilateral pulmonary rales, SpO2 94% on high-flow oxygen.',
    clinicalVignette:
      'A 64-year-old non-comatose man (no prior cardiac arrest) presents with acute anterior STEMI and SCAI Stage C/D cardiogenic shock: SBP 82 mmHg on norepinephrine, arterial lactate 4.8 mmol/L, cardiac index 1.7 L/min/m^2, and bedside TTE showing LVEF 25% with normal right ventricular function and no mechanical complication. He is in the catheterisation laboratory for emergency primary PCI of a proximal LAD occlusion. Based on contemporary randomised cardiogenic shock trials (IABP-SHOCK II, ECLS-SHOCK, and DanGer Shock), which temporary mechanical circulatory support (tMCS) statement is most accurate?',
    investigations: [
      { label: 'Haemodynamics & biochemistry', value: 'SBP 82/52 mmHg on norepinephrine, arterial lactate 4.8 mmol/L, CI 1.7 L/min/m^2 (SCAI Stage C/D)', abnormal: true },
      { label: 'Bedside TTE & clinical status', value: 'LVEF 25%, preserved RV function, no VSR/MR; alert GCS 15 (no OHCA/coma)', abnormal: true },
    ],
    options: [
      'Routine intra-aortic balloon pump (IABP) insertion is Class I recommended because IABP-SHOCK II proved a 12% absolute mortality reduction in STEMI cardiogenic shock',
      'Routine upfront use of a microaxial transvalvular left ventricular unloading pump (Impella CP) in carefully selected non-comatose STEMI cardiogenic shock patients reduced 180-day all-cause mortality in DanGer Shock (45.8% vs 58.5%, HR 0.74; NNT ~8), albeit with higher bleeding, limb ischaemia, and renal replacement therapy — whereas BOTH routine IABP (IABP-SHOCK II) and routine upfront VA-ECMO (ECLS-SHOCK) failed to reduce mortality',
      'Routine upfront VA-ECMO is Class I recommended for all STEMI cardiogenic shock patients because ECLS-SHOCK demonstrated superior 30-day survival with lower bleeding than medical therapy',
      'Perform immediate multivessel ad-hoc PCI of all non-culprit chronic lesions simultaneously with culprit PCI because CULPRIT-SHOCK proved superior survival for immediate multivessel PCI',
      'Routine IABP plus upfront VA-ECMO without culprit coronary revascularisation improves 180-day survival compared with culprit-only PCI',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Three landmark randomised trials define modern tMCS selection in infarct-related cardiogenic shock: (1) IABP-SHOCK II (n = 600): routine IABP did NOT reduce 30-day or long-term mortality -> Class III for routine use in AMI-CS without mechanical complications; (2) ECLS-SHOCK (n = 420): routine early VA-ECMO did NOT reduce 30-day all-cause mortality (47.8% vs 49.0%, p = 0.81) while significantly increasing moderate-to-severe bleeding and peripheral vascular complications; (3) DanGer Shock (n = 355): strictly in SELECTED non-comatose STEMI cardiogenic shock patients (lactate >=2.5 mmol/L, LVEF <45%, excluding OHCA coma and isolated RV failure), routine microaxial flow pump (Impella CP) PLUS standard care significantly reduced 180-day all-cause mortality (45.8% vs 58.5%; HR 0.74, p = 0.04; ARR 12.7%, NNT ~8), at the cost of increased severe bleeding, limb ischaemia, haemolysis, and renal replacement therapy — requiring meticulous vascular access/sheath management and Shock Team governance.',
    incorrectOptionExplanations: {
      '0': 'IABP-SHOCK II was completely neutral for 30-day, 1-year, and 6-year mortality; routine IABP in AMI-CS without mechanical complication (VSR/papillary muscle rupture) is Class III NOT recommended.',
      '2': 'ECLS-SHOCK was neutral for 30-day mortality (47.8% vs 49.0%) and showed significantly MORE bleeding and limb ischaemia with routine early VA-ECMO.',
      '3': 'CULPRIT-SHOCK proved the EXACT OPPOSITE: culprit-lesion-only PCI (with staged non-culprit revascularisation) significantly reduced 30-day death or renal replacement therapy compared with immediate multivessel PCI (45.9% vs 55.4%).',
      '4': 'Emergency culprit-artery revascularisation (SHOCK trial, Class I) remains the foundational mortality-reducing intervention in AMI-CS.',
    },
    pathophysiology:
      'Unlike VA-ECMO (which increases retrograde aortic afterload and LV end-diastolic pressure unless vented), a transvalvular microaxial flow pump directly unloads the left ventricle — lowering LV end-diastolic pressure/wall stress and myocardial oxygen demand while augmenting systemic perfusion.',
    clinicalReasoning:
      'Contrast the 4 big AMI-CS RCTs cleanly: (1) CULPRIT-SHOCK -> Culprit-only PCI first (Class I); (2) IABP-SHOCK II -> Routine IABP neutral (Class III unless VSR/MR); (3) ECLS-SHOCK -> Routine VA-ECMO neutral + more bleeding/limb ischaemia; (4) DanGer Shock -> Impella CP improved 180-day survival ONLY in selected non-comatose STEMI-CS (no OHCA coma, LV-predominant shock), with higher bleeding/RRT/limb ischaemia trade-off!',
    clinicalManagementImplications:
      'Activate the multidisciplinary Shock Team, perform culprit-only primary PCI, use ultrasound/fluoroscopy-guided large-bore femoral access with distal perfusion assessment if deploying Impella CP, and monitor closely for haemolysis, bleeding, and AKI.',
    examinationPearl:
      'AMI-CS trials: CULPRIT-SHOCK = culprit-only PCI; IABP-SHOCK II = neutral (Class III routine); ECLS-SHOCK = routine VA-ECMO neutral; DanGer Shock = Impella CP cut 180-day mortality (45.8% vs 58.5%) in selected non-comatose STEMI-CS (higher bleeding/limb ischaemia/RRT)!',
    commonExaminationTrap:
      'Confusing ECLS-SHOCK (neutral) with DanGer Shock (positive in selected non-comatose STEMI-CS) or choosing immediate multivessel PCI over CULPRIT-SHOCK culprit-only PCI.',
    guidelineIds: [
      { id: 'scai-2022-shock-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ishlt-2023-mcs-guidelines', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-danger-shock', 'study-iabp-shock-ii-2012', 'study-ecls-shock-2023', 'trial-culprit-shock'],
    relatedModuleLinks: ['haemodynamics', 'angiography', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0148',
    batchId: 'phase-7a-batch-03',
    title: 'DOAC renal dose-reduction criteria and hazards of inappropriate off-label underdosing in AF',
    category: 'Cardiovascular pharmacology',
    subcategory: 'Direct oral anticoagulants — pharmacokinetic dose-reduction rules',
    learningObjective: 'Apply exact trial-validated DOAC dose-reduction criteria (specifically the apixaban 2-of-3 rule) and recognise that inappropriate off-label underdosing increases stroke without reliably eliminating bleeding risk.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '77-year-old woman with newly diagnosed persistent non-valvular atrial fibrillation attending anticoagulation clinic.',
    medicalHistory: 'Hypertension, type 2 diabetes, moderate CKD (CHA2DS2-VA score 4). No history of major bleeding, no mechanical valve, no moderate-to-severe mitral stenosis.',
    clinicalExamination: 'Weight 66 kg, BP 132/76 mmHg, HR 78 bpm irregularly irregular, normal cardiopulmonary examination.',
    clinicalVignette:
      'A 77-year-old woman (weight 66 kg) with persistent non-valvular atrial fibrillation (CHA2DS2-VA score 4) requires oral anticoagulation. Her serum creatinine is 142 umol/L (1.61 mg/dL) and Cockcroft-Gault creatinine clearance (CrCl) is 38 mL/min. A junior colleague suggests prescribing reduced-dose apixaban 2.5 mg twice daily "to be safe because her creatinine is above 133 umol/L and she is nearly 80". Under the EHRA Practical Guide on NOACs, ARISTOTLE, and the 2024 ESC AF Guidelines, what is the correct apixaban dosing decision?',
    investigations: [
      { label: 'Renal function & anthropometrics', value: 'Age 77 years, weight 66 kg, serum creatinine 142 umol/L (1.61 mg/dL), Cockcroft-Gault CrCl 38 mL/min', abnormal: true },
      { label: 'Stroke risk & valve status', value: 'Non-valvular AF, CHA2DS2-VA score 4, no major bleeding history', abnormal: true },
    ],
    options: [
      'Prescribe reduced-dose apixaban 2.5 mg twice daily because meeting ANY ONE criterion (creatinine >=133 umol/L) mandates dose reduction',
      'Avoid all DOACs when CrCl is below 50 mL/min and prescribe warfarin exclusively',
      'Prescribe standard-dose apixaban 5 mg twice daily because apixaban dose reduction to 2.5 mg twice daily requires AT LEAST TWO of three criteria (age >=80 years, weight <=60 kg, serum creatinine >=133 umol/L [1.5 mg/dL]) or severe renal impairment CrCl 15–29 mL/min; she meets only ONE criterion, and off-label underdosing significantly increases ischaemic stroke risk (Class III to underdose without meeting formal criteria)',
      'Prescribe dabigatran 150 mg twice daily because dabigatran has the lowest renal excretion among all DOACs',
      'Prescribe rivaroxaban 20 mg once daily taken on an empty stomach regardless of CrCl 38 mL/min',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Apixaban dose reduction from 5 mg twice daily to 2.5 mg twice daily in AF (ARISTOTLE / EHRA Practical Guide / 2024 ESC AF Guidelines) requires AT LEAST TWO of the following three "ABC" criteria: (1) Age >=80 years, (2) Body weight <=60 kg, or (3) Serum creatinine >=133 umol/L (1.5 mg/dL) — OR standalone severe renal impairment with CrCl 15–29 mL/min (per EMA/EHRA label). This patient (age 77, weight 66 kg, Cr 142 umol/L, CrCl 38 mL/min) meets ONLY ONE criterion (creatinine >=133 umol/L) and therefore MUST receive full standard-dose apixaban 5 mg twice daily! Inappropriate off-label DOAC underdosing ("defensive underdosing") is explicitly contraindicated (Class III in 2024 ESC AF Guidelines) because observational and trial data show it substantially increases ischaemic stroke and mortality without meaningful safety benefit.',
    incorrectOptionExplanations: {
      '0': 'Apixaban requires AT LEAST TWO of the three criteria (age >=80, weight <=60 kg, Cr >=133 umol/L) when CrCl is >=30 mL/min; meeting only one criterion warrants full 5 mg BID.',
      '1': 'Apixaban, rivaroxaban (15 mg OD for CrCl 15–49 mL/min), and edoxaban (30 mg OD for CrCl 15–50 mL/min) are all safe, effective, and preferred over warfarin down to CrCl 15–30 mL/min (avoid dabigatran below CrCl 30 mL/min).',
      '3': 'Dabigatran has the HIGHEST renal excretion (~80%) of all DOACs (apixaban has the lowest at ~27%) and requires caution/dose reduction (110 mg BID) in moderate CKD and is contraindicated below CrCl 30 mL/min.',
      '4': 'At CrCl 38 mL/min (15–49 mL/min), rivaroxaban MUST be dose-reduced to 15 mg once daily AND MUST always be taken WITH FOOD to ensure full bioavailability.',
    },
    pathophysiology:
      'Apixaban has only ~27% renal elimination (predominantly hepatic CYP3A4/biliary clearance), so isolated moderate CKD (CrCl 30–50 mL/min) without advanced age or low body mass does not cause excessive drug accumulation — whereas halving the dose produces subtherapeutic trough anti-Xa protection against left atrial appendage thrombosis.',
    clinicalReasoning:
      'Contrast all 4 DOAC renal reduction rules cleanly using Cockcroft-Gault CrCl: (1) Apixaban 2.5 mg BID = >=2 of [Age >=80, Wt <=60 kg, Cr >=133 umol/L] OR CrCl 15–29; (2) Rivaroxaban 15 mg OD (WITH FOOD!) = CrCl 15–49; (3) Edoxaban 30 mg OD = CrCl 15–50 OR Wt <=60 kg OR strong P-gp inhibitor; (4) Dabigatran 110 mg BID = Age >=80 / verapamil / high bleed risk, AVOID CrCl <30!',
    clinicalManagementImplications:
      'Always calculate Cockcroft-Gault CrCl (the formula used in all pivotal DOAC trials, NOT eGFR alone), verify concomitant P-gp/CYP3A4 drug interactions, and schedule renal re-checks every ~4–6 months when CrCl is 38 mL/min (EHRA rule: re-check interval in months = CrCl / 10).',
    examinationPearl:
      'Apixaban 2.5 mg BID requires >=2 of [Age >=80, Weight <=60 kg, Cr >=133 umol/L] (or CrCl 15–29)! Meeting ONLY 1 criterion -> GIVE FULL 5 mg BID; off-label underdosing is Class III (increases stroke)!',
    commonExaminationTrap:
      'Inappropriately reducing apixaban to 2.5 mg BID when a patient meets only ONE of the three ARISTOTLE criteria (such as Cr 142 umol/L alone).',
    guidelineIds: [
      { id: 'ehra-2021-noac-guide', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2024-af', recommendationClass: 'Class III', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-aristotle'],
    relatedModuleLinks: ['guidelines', 'calculators', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0149',
    batchId: 'phase-7a-batch-03',
    title: 'Invasive simultaneous LV-RV haemodynamic differentiation of constrictive pericarditis from restriction',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Right and left heart catheterisation — ventricular interdependence and systolic area index',
    learningObjective: 'Differentiate constrictive pericarditis from restrictive cardiomyopathy on simultaneous LV/RV pressure tracings using respiratory ventricular discordance and the systolic area index (>1.1).',
    difficulty: 'Advanced',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '60-year-old man with refractory ascites, peripheral oedema, and elevated jugular venous pressure 4 years after tuberculous pericarditis.',
    medicalHistory: 'Treated for tuberculous pericarditis 4 years ago. Now has marked hepatic congestion and pleural effusions despite high-dose loop diuretics. Echocardiography was technically challenging due to obesity and COPD.',
    clinicalExamination: 'BP 112/74 mmHg, HR 82 bpm, JVP elevated to angle of jaw with Kussmaul sign and sharp diastolic collapse, early diastolic pericardial knock, hepatomegaly and ascites.',
    clinicalVignette:
      'A 60-year-old man with prior tuberculous pericarditis and refractory right heart failure undergoes simultaneous high-fidelity left and right ventricular cardiac catheterisation to distinguish constrictive pericarditis from restrictive cardiomyopathy. Right atrial pressure is 18 mmHg with prominent X and steep Y descents (W-shaped waveform). Simultaneous LV and RV diastolic pressures equalise at 18 mmHg with a "dip-and-plateau" (square-root) morphology. During deep inspiration, peak RV systolic pressure RISES from 38 to 44 mmHg while peak LV systolic pressure FALLS from 118 to 104 mmHg (opposite directional change), and the ratio of RV-to-LV systolic pressure-time area in inspiration versus expiration (Systolic Area Index) is 1.28. Which haemodynamic diagnosis and definitive management are indicated?',
    investigations: [
      { label: 'Simultaneous LV/RV catheterisation', value: 'RAP 18 mmHg (steep Y descent); LVEDP = RVEDP = 18 mmHg (dip-and-plateau); inspiratory RV systolic RISE with simultaneous LV systolic FALL (discordance); Systolic Area Index 1.28', abnormal: true },
      { label: 'PA systolic pressure', value: 'PASP 40 mmHg (<50 mmHg), RVEDP/RVSP ratio 0.45 (>0.33)', abnormal: true },
    ],
    options: [
      'Restrictive cardiomyopathy (cardiac amyloidosis) because LV and RV systolic pressures move in opposite directions during inspiration',
      'Cardiac tamponade because a deep prominent Y descent is the classic hallmark of acute pericardial tamponade',
      'Primary pulmonary arterial hypertension because PASP of 40 mmHg explains ventricular interdependence',
      'Constrictive pericarditis confirmed by respiratory ventricular interdependence (discordant inspiratory RV pressure rise with simultaneous LV pressure fall) and Systolic Area Index >1.1 (97% sensitivity, 100% specificity per Talreja et al.); evaluate pericardial inflammation/calcification on CT/CMR and refer for definitive surgical pericardiectomy if chronic non-inflammatory constriction is confirmed',
      'Right ventricular myocardial infarction because the square-root sign is exclusively pathognomonic for acute RV ischaemia',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Traditional static haemodynamic signs (equalised diastolic pressures, dip-and-plateau square-root sign, RVEDP/RVSP >1/3) overlap substantially between constrictive pericarditis and restrictive cardiomyopathy (RCM). The SINGLE MOST SPECIFIC invasive haemodynamic discriminator (validated by Talreja et al., JACC 2008) is DYNAMIC RESPIRATORY VENTRICULAR INTERDEPENDENCE on simultaneous LV and RV pressure tracings: in CONSTRICTIVE PERICARDITIS, the rigid pericardial shell isolates the heart from intrathoracic pressure swings and fixes total cardiac volume, so inspiration drops pulmonary venous pressure relative to the encased LA (reducing LV filling/systolic pressure) while shifting the interventricular septum leftward (increasing RV filling/systolic pressure) -> DISCORDANT LV and RV peak systolic pressures and a Systolic Area Index (ratio of RV/LV systolic area in inspiration vs expiration) >1.1 (97% sensitivity, 100% specificity!). In restrictive cardiomyopathy, LV and RV systolic pressures fall CONCORDANTLY in parallel during inspiration (SAI <=1.1). Chronic fibrotic/calcific tuberculous constriction requires complete surgical pericardiectomy (Class I).',
    incorrectOptionExplanations: {
      '0': 'Restrictive cardiomyopathy shows CONCORDANT respiratory changes (both LV and RV systolic pressures fall together during inspiration, SAI <=1.1), typically with LVEDP > RVEDP by >5 mmHg and PASP >50 mmHg.',
      '1': 'Cardiac tamponade produces a BLUNTED or ABSENT Y descent (because elevated pericardial pressure prevents rapid passive early diastolic emptying), whereas constriction produces a steep, prominent Y descent ("M" or "W" wave).',
      '2': 'Mild PASP 40 mmHg is typical of constriction (restrictive cardiomyopathy usually has PASP >50 mmHg); PAH does not cause equalised LVEDP=RVEDP=18 mmHg with discordant SAI 1.28.',
      '4': 'The dip-and-plateau sign can be seen in constriction, restriction, and RV MI, so it is NOT exclusively pathognomonic for RV ischaemia.',
    },
    pathophysiology:
      'A rigid, non-compliant pericardium uncouples intracardiac chambers from negative inspiratory intrathoracic pressure and fixes total biventricular volume, forcing exaggerated beat-to-beat septal shift (ventricular interdependence) during respiration.',
    clinicalReasoning:
      'Distinguish Constriction vs Restriction vs Tamponade instantly on haemodynamics: (1) Constriction = Steep Y descent + DISCORDANT inspiratory LV fall / RV rise + Systolic Area Index >1.1 (Talreja); (2) Restriction = CONCORDANT LV/RV respiratory change + LVEDP > RVEDP by >5 mmHg + PASP >50 mmHg; (3) Tamponade = BLUNTED/ABSENT Y descent + pulsus paradoxus.',
    clinicalManagementImplications:
      'Perform cardiac CT (to map pericardial calcification for the surgeon) and CMR (to exclude transient reversible inflammatory constriction that might respond to NSAIDs/colchicine/steroids) before proceeding to complete phrenic-to-phrenic surgical pericardiectomy.',
    examinationPearl:
      'Invasive constriction vs restriction gold standard: DISCORDANT inspiratory LV fall / RV rise + Systolic Area Index >1.1 (Talreja: 97% sens / 100% spec) = Constriction (steep Y descent); Tamponade = ABSENT Y descent!',
    commonExaminationTrap:
      'Confusing concordant (restriction) with discordant (constriction) respiratory LV/RV systolic pressure changes, or attributing a steep Y descent to cardiac tamponade.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['study-talreja-2008-constriction-sai'],
    relatedModuleLinks: ['haemodynamics', 'cmr', 'guidelines', 'trials'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0150',
    batchId: 'phase-7a-batch-03',
    title: 'Calculating cardiac power output (CPO) and pulmonary artery pulsatility index (PAPi) in shock',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Invasive cardiogenic shock haemodynamics — CPO and PAPi interpretation',
    learningObjective: 'Calculate and interpret Cardiac Power Output (CPO) and Pulmonary Artery Pulsatility Index (PAPi) from pulmonary artery catheter data to phenotype biventricular vs isolated LV/RV cardiogenic shock.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 105,
    patientDemographics: '68-year-old man in the cardiac ICU 12 hours after late-presenting inferior-posterior STEMI complicated by persistent shock despite successful RCA PCI.',
    medicalHistory: 'Presented 14 hours after chest pain onset with proximal RCA occlusion; underwent primary PCI with TIMI 3 flow restored. Now requiring norepinephrine and milrinone with oliguria and rising lactate.',
    clinicalExamination: 'BP 86/54 mmHg (MAP 65 mmHg), HR 102 bpm, markedly distended neck veins to the earlobes, clear lung fields, cool extremities, urine output 15 mL/h.',
    clinicalVignette:
      'A 68-year-old man remains in refractory shock 12 hours after late-presenting proximal RCA STEMI and PCI. A pulmonary artery catheter is inserted to guide escalation of therapy and records the following invasive measurements: MAP 65 mmHg, thermodilution cardiac output (CO) 3.4 L/min (BSA 1.9 m^2), right atrial pressure (RAP) 20 mmHg, pulmonary artery systolic pressure (PASP) 32 mmHg, pulmonary artery diastolic pressure (PADP) 20 mmHg, and pulmonary artery wedge pressure (PAWP) 16 mmHg. Calculate his Cardiac Power Output (CPO) and Pulmonary Artery Pulsatility Index (PAPi), and identify the predominant shock phenotype.',
    investigations: [
      { label: 'Pulmonary artery catheter pressures', value: 'MAP 65 mmHg, RAP 20 mmHg, PASP 32 mmHg, PADP 20 mmHg, PAWP 16 mmHg', abnormal: true },
      { label: 'Cardiac output & organ perfusion', value: 'CO 3.4 L/min (CI 1.79 L/min/m^2); arterial lactate 4.2 mmol/L; urine output 15 mL/h', abnormal: true },
    ],
    options: [
      'CPO is 1.15 W (normal) and PAPi is 2.60 (normal), indicating vasodilatory distributive shock responsive solely to higher-dose norepinephrine',
      'CPO is 0.49 W (severely reduced) and PAPi is 1.60 (preserved), indicating isolated left ventricular failure best treated with isolated left-sided Impella CP without RV support',
      'CPO is 0.85 W (preserved) and PAPi is 0.60 (reduced), indicating compensated right ventricular overload requiring aggressive intravenous fluid loading to RAP >25 mmHg',
      'CPO is 0.49 W and PAPi is 1.20 (normal), indicating normovolaemic cardiogenic shock best managed by initiating oral beta-blockers',
      'CPO = (MAP x CO) / 451 = (65 x 3.4) / 451 = 0.49 W (<0.60 W, severe cardiogenic shock) and PAPi = (PASP - PADP) / RAP = (32 - 20) / 20 = 0.60 (<0.9–1.0, severe RV failure) with RAP/PAWP ratio 1.25 (>0.86); this defines severe biventricular/RV-predominant cardiogenic shock requiring RV-targeted decompression/inotropy and consideration of RV/biventricular mechanical circulatory support rather than isolated LV unloading alone',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Complete pulmonary artery catheter phenotyping is central to SCAI cardiogenic shock management: (1) Cardiac Power Output: CPO = (MAP x CO) / 451 = (65 x 3.4) / 451 = 221 / 451 = 0.49 Watts. A CPO <0.60 W is the strongest invasive haemodynamic predictor of in-hospital mortality in cardiogenic shock (SHOCK trial registry); (2) Pulmonary Artery Pulsatility Index: PAPi = (PASP - PADP) / RAP = (32 - 20) / 20 = 12 / 20 = 0.60. A PAPi <0.9–1.0 (in AMI-CS, <0.9 carries high sensitivity/specificity for severe RV failure) combined with RAP 20 mmHg and RAP/PAWP ratio 20/16 = 1.25 (>0.86) confirms SEVERE RIGHT VENTRICULAR FAILURE within a biventricular shock state! Crucially, deploying an isolated left-sided pump (e.g., Impella CP alone) without supporting a failing RV (PAPi 0.60) risks persistent suction alarms and inadequate LV preload; conversely, adding more IV fluids when RAP is already 20 mmHg worsens RV overdistension and ventricular interdependence. Management targets RV unloading/decongestion (diuretics/CVVH), inotropes (dobutamine/milrinone + vasopressor), pulmonary vasodilators (inhaled NO/epoprostenol if PVR elevated), and early Shock Team evaluation for RV-specific or biventricular MCS (Impella RP, ProtekDuo, or VA-ECMO).',
    incorrectOptionExplanations: {
      '0': 'Both calculations are wrong: CPO = (65 x 3.4)/451 = 0.49 W (NOT 1.15 W) and PAPi = (32 - 20)/20 = 0.60 (NOT 2.60); this is severe cardiogenic shock with profound RV failure, not pure distributive shock.',
      '1': 'PAPi is (32 - 20)/20 = 0.60 (severely low, NOT 1.60); placing an isolated left-sided Impella CP into severe RV failure (PAPi 0.60, RAP/PAWP 1.25) fails because the failing RV cannot fill the LV pump.',
      '2': 'CPO is 0.49 W (severely depressed, not 0.85 W), and giving more IV fluids when RAP is already 20 mmHg overdistends the RV, shifts the septum leftward, and worsens cardiogenic shock.',
      '3': 'PAPi is 0.60 (not 1.20), and beta-blockers are strictly contraindicated in acute cardiogenic shock.',
    },
    pathophysiology:
      'CPO integrates systemic perfusion pressure (MAP) and forward flow (CO) into hydraulic cardiac work (watts), while PAPi indexes right ventricular contractile pulse pressure generation (PASP - PADP) against right ventricular filling load (RAP).',
    clinicalReasoning:
      'Memorise the 3 essential ICU shock formulas from a PAC: (1) CPO = (MAP x CO) / 451 -> <0.60 W = severe cardiogenic shock; (2) PAPi = (PASP - PADP) / RAP -> <0.9–1.0 = severe RV failure; (3) RAP / PAWP -> >0.86 = RV-predominant/biventricular failure (do NOT over-fill RAP 20 mmHg, and do NOT rely on isolated LV support alone!).',
    clinicalManagementImplications:
      'Review PAC numbers early within a Shock Team protocol so biventricular or right-sided MCS (e.g., VA-ECMO or RV assist device) is deployed before irreversible multiorgan failure (SCAI Stage E) ensues.',
    examinationPearl:
      'Shock PAC formulas: CPO = (MAP x CO)/451 (<0.6 W = severe shock); PAPi = (PASP - PADP)/RAP (<0.9 = severe RV failure); RAP/PAWP >0.86 = RV failure! Never fluid-overload RAP 20 mmHg or use isolated LV Impella without RV support!',
    commonExaminationTrap:
      'Dividing by PASP instead of RAP in PAPi, giving more fluid boluses at RAP 20 mmHg, or deploying isolated left-sided MCS in severe RV failure (PAPi 0.60).',
    guidelineIds: [
      { id: 'scai-2022-shock-classification', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-2017-cardiogenic-shock-statement', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['haemodynamics', 'calculators', 'guidelines'],
  }),
];
