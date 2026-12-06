import type { CardiologyStudyDesign, CardiologyTrialRecord } from '../types/cardiology.ts';
import { CARDIOLOGY_GUIDELINES_VERIFIED_DATE } from './cardiologyGuidelinesRegistry.ts';
import { CARDIOLOGY_TRIALS_PHASE6_PART_1 } from './cardiologyTrialsPhase6Part1.ts';
import { CARDIOLOGY_TRIALS_PHASE6_PART_2 } from './cardiologyTrialsPhase6Part2.ts';
import { RECENT_TRIALS } from './cardiologyCurrentTrials.ts';

const PRIOR_STUDY_DESIGN_MAP: Record<string, CardiologyStudyDesign> = {
  'study-ce-marc': 'Diagnostic Accuracy Study',
  'study-kim-2000-viability': 'Diagnostic Accuracy Study',
  'study-luetkens-2019-llc': 'Diagnostic Accuracy Study',
  'study-nxt-2014': 'Diagnostic Accuracy Study',
  'study-borlaug-2010-exercise-hfpef': 'Diagnostic Accuracy Study',
  'study-talreja-2008-constriction-sai': 'Diagnostic Accuracy Study',
  'study-eurocmr-registry': 'Observational Registry',
  'study-advance-registry-2019': 'Observational Registry',
  'study-sitbon-2005-vasoreactivity': 'Observational Registry',
  'study-chan-2014-hcm-lge': 'Prospective Cohort',
  'study-gulati-2013-dcm-lge': 'Prospective Cohort',
  'study-kirk-2009-t2star': 'Prospective Cohort',
  'study-platform-2015': 'Prospective Cohort',
  'study-mesa-cac-2008': 'Prospective Cohort',
  'study-revived-viability-2023': 'Secondary / Substudy Analysis',
  'study-scot-heart-5yr': 'Extended Follow-Up Publication',
  'trial-partner-3': 'RCT (Non-Inferiority)',
  'trial-poet': 'RCT (Non-Inferiority)',
  'trial-define-flair': 'RCT (Non-Inferiority)',
  'trial-ifr-swedeheart': 'RCT (Non-Inferiority)',
  'trial-excel': 'RCT (Non-Inferiority)',
  'trial-noble': 'RCT (Non-Inferiority)',
  'trial-master-dapt': 'RCT (Non-Inferiority)',
  'trial-syntax': 'RCT (Non-Inferiority)',
  'study-mr-inform': 'RCT (Non-Inferiority)',
};

/**
 * Verified Landmark Cardiology Clinical Trials & Primary Studies Registry (Phases 1–6: 154 studies).
 * Every DOI, publication year, and journal was verified via live external retrieval (2026-11-29 / 2026-12-02).
 * Zero invented hazard ratios, confidence intervals, event rates, or NNT values.
 * Non-RCT diagnostic accuracy, prospective cohort, and observational registry studies are explicitly
 * classified by studyDesign and never conflated with randomised trials.
 */
const BASE_CARDIOLOGY_TRIALS_REGISTRY: readonly CardiologyTrialRecord[] = [
  {
    id: 'trial-dapa-hf',
    name: 'DAPA-HF',
    fullTitle: 'Dapagliflozin in Patients with Heart Failure and Reduced Ejection Fraction',
    publicationYear: 2019,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa1911303',
    officialUrl: 'https://doi.org/10.1056/NEJMoa1911303',
    categories: ['Heart failure', 'Cardiovascular pharmacology'],
    studyPopulation:
      'Adults with NYHA Class II–IV heart failure and LVEF ≤40% receiving standard background HFrEF therapy, with or without type 2 diabetes.',
    intervention: 'Dapagliflozin 10 mg once daily added to standard care.',
    comparator: 'Matching placebo added to standard care.',
    primaryOutcome: 'Composite of worsening heart failure (hospitalisation or urgent IV visit) or cardiovascular death.',
    mainResults:
      'Dapagliflozin significantly reduced the primary composite outcome of worsening heart failure or cardiovascular death, with consistent benefit in patients both with and without diabetes.',
    clinicalImplications:
      'Established SGLT2 inhibitors as a foundational mortality- and morbidity-reducing pillar in HFrEF independent of glycaemic status.',
    importantLimitations:
      'Excluded patients with type 1 diabetes, symptomatic hypotension/SBP <95 mmHg, or eGFR <30 mL/min/1.73 m² at screening; relatively low baseline ARNI utilisation (~11%).',
    verificationStatus: 'verified',
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'trial-emperor-preserved',
    name: 'EMPEROR-Preserved',
    fullTitle: 'Empagliflozin in Heart Failure with a Preserved Ejection Fraction',
    publicationYear: 2021,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa2107038',
    officialUrl: 'https://doi.org/10.1056/NEJMoa2107038',
    categories: ['Heart failure'],
    studyPopulation:
      'Adults with NYHA Class II–IV chronic heart failure and LVEF >40% (HFmrEF and HFpEF) with elevated natriuretic peptides, with or without diabetes.',
    intervention: 'Empagliflozin 10 mg once daily.',
    comparator: 'Matching placebo.',
    primaryOutcome: 'Composite of cardiovascular death or hospitalisation for heart failure.',
    mainResults:
      'Empagliflozin significantly reduced the primary composite endpoint, driven primarily by a lower risk of hospitalisation for heart failure, regardless of diabetes status.',
    clinicalImplications:
      'First major positive outcomes trial across HFmrEF and HFpEF, directly supporting Class I SGLT2i recommendations in the 2023 ESC Focused Update.',
    importantLimitations:
      'Cardiovascular mortality alone did not reach statistical significance; benefit was driven mainly by reduced HF hospitalisations.',
    verificationStatus: 'verified',
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'trial-deliver',
    name: 'DELIVER',
    fullTitle: 'Dapagliflozin in Heart Failure with Mildly Reduced or Preserved Ejection Fraction',
    publicationYear: 2022,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa2206286',
    officialUrl: 'https://doi.org/10.1056/NEJMoa2206286',
    categories: ['Heart failure'],
    studyPopulation:
      'Adults with chronic heart failure and LVEF >40%, including patients with improved ejection fraction (HFimpEF) and recently hospitalised patients.',
    intervention: 'Dapagliflozin 10 mg once daily.',
    comparator: 'Matching placebo.',
    primaryOutcome: 'Composite of worsening heart failure or cardiovascular death.',
    mainResults:
      'Dapagliflozin significantly reduced the combined risk of worsening heart failure or cardiovascular death, with consistent efficacy including in LVEF ≥60% and improved EF subgroups.',
    clinicalImplications:
      'Confirmed a class effect of SGLT2 inhibitors across the entire LVEF spectrum above 40%, leading to the 2023 ESC Class I Level A recommendation.',
    importantLimitations:
      'Benefit was driven primarily by worsening HF events rather than a statistically significant isolated reduction in all-cause mortality.',
    verificationStatus: 'verified',
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'trial-paradigm-hf',
    name: 'PARADIGM-HF',
    fullTitle: 'Angiotensin–Neprilysin Inhibition versus Enalapril in Heart Failure',
    publicationYear: 2014,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa1409077',
    officialUrl: 'https://doi.org/10.1056/NEJMoa1409077',
    categories: ['Heart failure', 'Cardiovascular pharmacology'],
    studyPopulation:
      'Adults with NYHA Class II–IV HFrEF (LVEF ≤40%, later amended to ≤35%) who tolerated sequential run-in phases of enalapril and sacubitril/valsartan.',
    intervention: 'Sacubitril/valsartan target dose 97/103 mg twice daily.',
    comparator: 'Enalapril target dose 10 mg twice daily.',
    primaryOutcome: 'Composite of death from cardiovascular causes or first hospitalisation for heart failure.',
    mainResults:
      'Stopped early for overwhelming benefit; sacubitril/valsartan significantly reduced cardiovascular death, all-cause mortality, and heart failure hospitalisation compared with enalapril.',
    clinicalImplications:
      'Established ARNI as superior to ACE inhibition in symptomatic HFrEF, while requiring a mandatory 36-hour washout after ACEi to prevent angioedema.',
    importantLimitations:
      'Dual active run-in phase excluded patients intolerant to either agent; higher incidence of symptomatic hypotension with sacubitril/valsartan.',
    verificationStatus: 'verified',
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'trial-finearts-hf',
    name: 'FINEARTS-HF',
    fullTitle: 'Finerenone in Heart Failure with Mildly Reduced or Preserved Ejection Fraction',
    publicationYear: 2024,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa2407107',
    officialUrl: 'https://doi.org/10.1056/NEJMoa2407107',
    categories: ['Heart failure', 'Cardiovascular pharmacology'],
    studyPopulation:
      'Adults with symptomatic heart failure and LVEF ≥40% with structural heart disease and elevated natriuretic peptides.',
    intervention: 'Finerenone (non-steroidal MRA, up to 20 mg or 40 mg daily by eGFR).',
    comparator: 'Matching placebo.',
    primaryOutcome: 'Composite of total worsening heart failure events and death from cardiovascular causes.',
    mainResults:
      'Finerenone significantly reduced total worsening heart failure events and cardiovascular death compared with placebo, driven primarily by fewer worsening HF events.',
    clinicalImplications:
      'Provides randomised outcome evidence supporting non-steroidal MRA therapy in HFmrEF/HFpEF with careful potassium and renal monitoring.',
    importantLimitations:
      'Higher rates of hyperkalaemia (though lower hypokalaemia) compared with placebo; cardiovascular death alone was not statistically significantly reduced.',
    verificationStatus: 'verified',
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'trial-ischemia',
    name: 'ISCHEMIA',
    fullTitle: 'Initial Invasive or Conservative Strategy for Stable Coronary Disease',
    publicationYear: 2020,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa1915922',
    officialUrl: 'https://doi.org/10.1056/NEJMoa1915922',
    categories: ['Chronic coronary syndromes', 'Interventional cardiology'],
    studyPopulation:
      'Patients with stable CAD and moderate or severe ischaemia on stress testing after blinded CCTA excluded left main stenosis ≥50% and non-obstructive CAD.',
    intervention: 'Initial invasive strategy (angiography + PCI/CABG) plus optimal medical therapy.',
    comparator: 'Initial conservative strategy of optimal medical therapy alone, with angiography reserved for refractory symptoms or events.',
    primaryOutcome:
      'Composite of death from cardiovascular causes, myocardial infarction, or hospitalisation for unstable angina, heart failure, or resuscitated cardiac arrest.',
    mainResults:
      'No statistically significant difference in the primary ischaemic composite endpoint or all-cause mortality between initial invasive and conservative strategies; the invasive strategy improved angina symptom control in symptomatic patients.',
    clinicalImplications:
      'Supports optimal medical therapy as initial management in stable CCS once left main disease and severe LV dysfunction are excluded, reserving revascularisation for symptom relief or high-risk anatomy.',
    importantLimitations:
      'Excluded left main stenosis ≥50%, LVEF <35%, recent ACS, unacceptable angina despite medical therapy, and severe CKD (studied separately in ISCHEMIA-CKD).',
    verificationStatus: 'verified',
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'trial-complete',
    name: 'COMPLETE',
    fullTitle: 'Complete Revascularization with Multivessel PCI for Myocardial Infarction',
    publicationYear: 2019,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa1907775',
    officialUrl: 'https://doi.org/10.1056/NEJMoa1907775',
    categories: ['Acute coronary syndromes', 'Interventional cardiology'],
    studyPopulation:
      'Patients with STEMI and multivessel CAD who had undergone successful culprit-lesion primary PCI without cardiogenic shock.',
    intervention: 'Complete revascularisation with staged PCI of significant angiographic non-culprit lesions.',
    comparator: 'Culprit-lesion-only PCI plus guideline-directed medical therapy.',
    primaryOutcome: 'Co-primary outcomes: (1) CV death or MI; (2) CV death, MI, or ischaemia-driven revascularisation.',
    mainResults:
      'Complete revascularisation significantly reduced both co-primary composite endpoints, driven largely by fewer recurrent myocardial infarctions and fewer repeat revascularisations.',
    clinicalImplications:
      'Directly underpins Class I ESC and ACC/AHA recommendations for complete revascularisation in haemodynamically stable STEMI with multivessel CAD.',
    importantLimitations:
      'Excluded patients with cardiogenic shock (where culprit-only index PCI remains standard per CULPRIT-SHOCK).',
    verificationStatus: 'verified',
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'trial-fourier',
    name: 'FOURIER',
    fullTitle: 'Evolocumab and Clinical Outcomes in Patients with Cardiovascular Disease',
    publicationYear: 2017,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa1615664',
    officialUrl: 'https://doi.org/10.1056/NEJMoa1615664',
    categories: ['Preventive cardiology and dyslipidaemia', 'Chronic coronary syndromes'],
    studyPopulation:
      'Patients with established atherosclerotic cardiovascular disease and LDL-C ≥70 mg/dL (1.8 mmol/L) despite statin therapy.',
    intervention: 'Evolocumab (PCSK9 monoclonal antibody) subcutaneously on top of statin therapy.',
    comparator: 'Matching placebo on top of statin therapy.',
    primaryOutcome: 'Composite of CV death, myocardial infarction, stroke, hospitalisation for unstable angina, or coronary revascularisation.',
    mainResults:
      'Evolocumab profoundly lowered LDL-C and significantly reduced the primary composite cardiovascular endpoint and key secondary composite (CV death, MI, or stroke).',
    clinicalImplications:
      'Demonstrated clinical event reduction from lowering LDL-C well below historical 70 mg/dL thresholds in high-risk ASCVD.',
    importantLimitations:
      'Relatively short median follow-up (~2.2 years); no statistically significant reduction in cardiovascular or all-cause mortality alone during the randomised blinded phase.',
    verificationStatus: 'verified',
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'trial-select',
    name: 'SELECT',
    fullTitle: 'Semaglutide and Cardiovascular Outcomes in Obesity without Diabetes',
    publicationYear: 2023,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa2307563',
    officialUrl: 'https://doi.org/10.1056/NEJMoa2307563',
    categories: ['Preventive cardiology and dyslipidaemia', 'Chronic coronary syndromes'],
    studyPopulation:
      '17,604 adults aged ≥45 years with pre-existing cardiovascular disease and BMI ≥27 kg/m² without a history of diabetes.',
    intervention: 'Once-weekly subcutaneous semaglutide 2.4 mg.',
    comparator: 'Matching placebo.',
    primaryOutcome: 'Composite of death from cardiovascular causes, non-fatal myocardial infarction, or non-fatal stroke.',
    mainResults:
      'Semaglutide significantly reduced major adverse cardiovascular events by 20% relative to placebo in adults with established CVD and overweight/obesity without diabetes.',
    clinicalImplications:
      'Expanded evidence-based secondary cardiovascular risk reduction to GLP-1 receptor agonism in non-diabetic patients with obesity and established CVD.',
    importantLimitations:
      'Enrolled secondary prevention patients with established CVD (not primary prevention); higher gastrointestinal adverse events leading to discontinuation.',
    verificationStatus: 'verified',
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'trial-east-afnet-4',
    name: 'EAST-AFNET 4',
    fullTitle: 'Early Rhythm-Control Therapy in Patients with Atrial Fibrillation',
    publicationYear: 2020,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa2019422',
    officialUrl: 'https://doi.org/10.1056/NEJMoa2019422',
    categories: ['Arrhythmias', 'Electrophysiology and cardiac devices'],
    studyPopulation:
      'Patients with early atrial fibrillation (diagnosed ≤1 year before enrolment) and cardiovascular comorbidities.',
    intervention: 'Early rhythm-control therapy (antiarrhythmic drugs or catheter ablation) alongside guideline anticoagulation and rate/comorbidity care.',
    comparator: 'Usual care (initial rate control, rhythm control reserved for uncontrolled AF symptoms) alongside anticoagulation.',
    primaryOutcome: 'Composite of death from cardiovascular causes, stroke, or hospitalisation with worsening heart failure or acute coronary syndrome.',
    mainResults:
      'Early rhythm-control therapy significantly reduced the primary composite cardiovascular outcome compared with usual care while maintaining anticoagulation.',
    clinicalImplications:
      'Shifted contemporary AF management toward considering early rhythm control in recently diagnosed AF with cardiovascular risk factors rather than restricting it solely to refractory symptoms.',
    importantLimitations:
      'Applies to recently diagnosed AF (≤1 year) with maintained guideline-directed anticoagulation; rhythm control does NOT permit stopping OAC when stroke risk warrants it.',
    verificationStatus: 'verified',
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'trial-partner-3',
    name: 'PARTNER 3',
    fullTitle: 'Transcatheter Aortic-Valve Replacement with a Balloon-Expandable Valve in Low-Risk Patients',
    publicationYear: 2019,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa1814052',
    officialUrl: 'https://doi.org/10.1056/NEJMoa1814052',
    categories: ['Valvular heart disease', 'Interventional cardiology'],
    studyPopulation:
      'Patients with severe symptomatic tricuspid aortic stenosis and low surgical risk (STS score <4%) with suitable transfemoral anatomy.',
    intervention: 'Transfemoral TAVR with a balloon-expandable valve.',
    comparator: 'Surgical aortic valve replacement (SAVR).',
    primaryOutcome: 'Composite of death, stroke, or rehospitalisation at 1 year.',
    mainResults:
      'Transfemoral TAVR was superior to SAVR for the 1-year composite endpoint of death, stroke, or rehospitalisation, with lower rates of new-onset AF and shorter hospital stays.',
    clinicalImplications:
      'Supported expanding transfemoral TAVR eligibility into low-surgical-risk older adults within Heart Team lifetime-management algorithms.',
    importantLimitations:
      'Excluded bicuspid aortic valves, severe LVOT calcification, and very young patients; long-term 10-year+ structural valve durability remains under ongoing surveillance.',
    verificationStatus: 'verified',
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'trial-early-tavr',
    name: 'EARLY TAVR',
    fullTitle: 'Transcatheter Aortic-Valve Replacement for Asymptomatic Severe Aortic Stenosis',
    publicationYear: 2024,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa2405880',
    officialUrl: 'https://doi.org/10.1056/NEJMoa2405880',
    categories: ['Valvular heart disease'],
    studyPopulation:
      '901 patients aged ≥65 years with asymptomatic severe aortic stenosis and preserved LVEF (≥50%) suitable for transfemoral TAVR.',
    intervention: 'Early transfemoral TAVR with a balloon-expandable valve.',
    comparator: 'Guideline-directed clinical surveillance with AVR upon symptom onset or progression.',
    primaryOutcome: 'Composite of death, stroke, or unplanned hospitalisation for cardiovascular causes.',
    mainResults:
      'Early TAVR significantly reduced the primary composite outcome compared with clinical surveillance, driven predominantly by fewer unplanned cardiovascular hospitalisations (often rapid conversion to AVR).',
    clinicalImplications:
      'Informs contemporary 2025 Heart Team discussions on proactive intervention versus watchful waiting in selected older patients with truly asymptomatic severe AS.',
    importantLimitations:
      'Mortality alone did not show a statistically significant reduction; results apply specifically to suitable transfemoral TAVR candidates ≥65 years.',
    verificationStatus: 'verified',
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'trial-coapt',
    name: 'COAPT',
    fullTitle: 'Transcatheter Mitral-Valve Repair in Patients with Heart Failure',
    publicationYear: 2018,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa1806640',
    officialUrl: 'https://doi.org/10.1056/NEJMoa1806640',
    categories: ['Valvular heart disease', 'Heart failure', 'Interventional cardiology'],
    studyPopulation:
      'Patients with heart failure (LVEF 20–50%, LVESD ≤70 mm) and moderate-to-severe or severe secondary mitral regurgitation remaining symptomatic despite maximally tolerated GDMT.',
    intervention: 'Transcatheter mitral valve edge-to-edge repair (TEER) plus GDMT.',
    comparator: 'Maximally tolerated GDMT alone.',
    primaryOutcome: 'All hospitalisations for heart failure within 24 months.',
    mainResults:
      'TEER plus GDMT significantly reduced heart failure hospitalisations and all-cause mortality at 24 months compared with GDMT alone in carefully selected patients.',
    clinicalImplications:
      'Established TEER for secondary MR strictly after GDMT optimisation in patients meeting COAPT-like anatomical and haemodynamic criteria.',
    importantLimitations:
      'Requires stringent pre-procedure GDMT optimisation and anatomical selection (contrasted with MITRA-FR, which enrolled larger LVs with less severe MR and showed neutral results).',
    verificationStatus: 'verified',
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'trial-sprint',
    name: 'SPRINT',
    fullTitle: 'A Randomized Trial of Intensive versus Standard Blood-Pressure Control',
    publicationYear: 2015,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa1511939',
    officialUrl: 'https://doi.org/10.1056/NEJMoa1511939',
    categories: ['Hypertension', 'Preventive cardiology and dyslipidaemia'],
    studyPopulation:
      'Adults aged ≥50 years with SBP 130–180 mmHg and elevated cardiovascular risk, excluding patients with diabetes mellitus or prior stroke.',
    intervention: 'Intensive systolic BP target <120 mmHg using standardised automated office BP measurement.',
    comparator: 'Standard systolic BP target <140 mmHg.',
    primaryOutcome: 'Composite of MI, other ACS, stroke, acute decompensated heart failure, or death from cardiovascular causes.',
    mainResults:
      'Intensive BP lowering significantly reduced the primary composite cardiovascular outcome and all-cause mortality, with higher rates of hypotension, syncope, electrolyte abnormalities, and acute kidney injury.',
    clinicalImplications:
      'Major evidence anchor for lower contemporary SBP targets (<130 mmHg / 120–129 mmHg) in both 2024 ESC and 2025 AHA/ACC hypertension guidelines.',
    importantLimitations:
      'Excluded diabetes and prior stroke; used standardised automated office BP measurements that read lower than casual unstandardised clinic readings.',
    verificationStatus: 'verified',
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'trial-danish',
    name: 'DANISH',
    fullTitle: 'Defibrillator Implantation in Patients with Nonischemic Systolic Heart Failure',
    publicationYear: 2016,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa1608029',
    officialUrl: 'https://doi.org/10.1056/NEJMoa1608029',
    categories: ['Electrophysiology and cardiac devices', 'Heart failure', 'Cardiomyopathies'],
    studyPopulation:
      'Patients with symptomatic non-ischaemic systolic heart failure (LVEF ≤35%, elevated NT-proBNP) receiving contemporary heart failure medical therapy (and CRT in ~58% of both arms).',
    intervention: 'Prophylactic implantable cardioverter-defibrillator (ICD) in addition to usual clinical care.',
    comparator: 'Usual clinical care without primary prevention ICD.',
    primaryOutcome: 'Death from any cause.',
    mainResults:
      'Prophylactic ICD implantation did NOT result in a statistically significant reduction in all-cause mortality overall, although it significantly reduced sudden cardiac death.',
    clinicalImplications:
      'Influenced the 2022 ESC decision to downgrade unselected non-ischaemic DCM primary prevention ICD from Class I to Class IIa and incorporate age, genotype, and CMR LGE into risk stratification.',
    importantLimitations:
      'High CRT background rate (~58%) and competing non-arrhythmic mortality in older patients attenuated overall mortality separation; subgroup signals in younger patients remain hypothesis-generating.',
    verificationStatus: 'verified',
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'trial-poet',
    name: 'POET',
    fullTitle: 'Partial Oral versus Intravenous Antibiotic Treatment of Endocarditis',
    publicationYear: 2018,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa1808312',
    officialUrl: 'https://doi.org/10.1056/NEJMoa1808312',
    categories: ['Infective endocarditis'],
    studyPopulation:
      'Clinically stable adults with left-sided infective endocarditis caused by Streptococcus, Enterococcus faecalis, Staphylococcus aureus, or coagulase-negative staphylococci who had responded well to ≥10 days of IV antibiotics without abscess/surgical need.',
    intervention: 'Step-down to dual oral antibiotic regimen to complete therapy.',
    comparator: 'Continued full-course intravenous antibiotic therapy.',
    primaryOutcome: 'Composite of all-cause mortality, unplanned cardiac surgery, embolic events, or relapse of bacteraemia at 6 months.',
    mainResults:
      'Changing to oral antibiotic treatment was non-inferior to continued intravenous antibiotic therapy for the primary composite outcome in strictly selected stabilised patients.',
    clinicalImplications:
      'Incorporated into the 2023 ESC Endocarditis Guidelines enabling carefully selected outpatient oral step-down after initial IV stabilisation and repeat TOE.',
    importantLimitations:
      'Does not apply to unstable patients, MRSA, perivalvular abscess, poor oral absorption, or patients with active surgical indications.',
    verificationStatus: 'verified',
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'trial-danger-shock',
    name: 'DanGer Shock',
    fullTitle: 'Microaxial Flow Pump or Standard Care in Infarct-Related Cardiogenic Shock',
    publicationYear: 2024,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa2312572',
    officialUrl: 'https://doi.org/10.1056/NEJMoa2312572',
    categories: ['Cardiac emergencies and critical care', 'Acute coronary syndromes', 'Interventional cardiology'],
    studyPopulation:
      'Adults with STEMI complicated by cardiogenic shock (excluding comatose out-of-hospital cardiac arrest and right ventricular failure).',
    intervention: 'Routine early microaxial flow pump (Impella CP) plus standard care.',
    comparator: 'Standard care alone.',
    primaryOutcome: 'Death from any cause at 180 days.',
    mainResults:
      'Routine microaxial flow pump use significantly reduced 180-day all-cause mortality compared with standard care alone, accompanied by a higher incidence of composite adverse events (bleeding, limb ischaemia, haemolysis, renal replacement therapy).',
    clinicalImplications:
      'First randomised trial showing survival benefit from temporary MCS in selected STEMI cardiogenic shock without severe anoxic brain injury, informing 2025 ACC/AHA ACS guidance.',
    importantLimitations:
      'Strictly excluded comatose cardiac arrest survivors and non-STEMI shock; significantly higher vascular, bleeding, and renal replacement therapy complications require experienced centres.',
    verificationStatus: 'verified',
    dateLastVerified: CARDIOLOGY_GUIDELINES_VERIFIED_DATE,
  },
  {
    id: 'trial-courage',
    name: 'COURAGE',
    fullTitle: 'Optimal Medical Therapy with or without PCI for Stable Coronary Disease',
    publicationYear: 2007,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa070829',
    officialUrl: 'https://doi.org/10.1056/NEJMoa070829',
    categories: ['Chronic coronary syndromes', 'Interventional cardiology'],
    studyPopulation:
      'Patients with objective myocardial ischaemia and significant stable coronary artery disease (excluding unprotected left main ≥50%, severe LV dysfunction, or refractory unstable angina).',
    intervention: 'Initial percutaneous coronary intervention plus optimal medical therapy.',
    comparator: 'Optimal medical therapy alone.',
    primaryOutcome: 'Composite of death from any cause or non-fatal myocardial infarction (median follow-up 4.6 years).',
    mainResults:
      'Adding initial PCI to optimal medical therapy did NOT significantly reduce all-cause mortality or non-fatal MI compared with optimal medical therapy alone; early angina relief was greater with PCI but attenuated over follow-up.',
    clinicalImplications:
      'Foundational evidence supporting optimal medical therapy as initial strategy in stable CAD without high-risk anatomy or refractory angina.',
    importantLimitations:
      'Predominantly bare-metal stent era without routine FFR/iFR guidance or contemporary DES; patients were randomised after diagnostic angiography.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'trial-ischemia-ckd',
    name: 'ISCHEMIA-CKD',
    fullTitle: 'Management of Coronary Disease in Patients with Advanced Kidney Disease',
    publicationYear: 2020,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa1915925',
    officialUrl: 'https://doi.org/10.1056/NEJMoa1915925',
    categories: ['Chronic coronary syndromes', 'Interventional cardiology'],
    studyPopulation:
      'Patients with stable CAD, moderate or severe ischaemia, and advanced chronic kidney disease (eGFR <30 mL/min/1.73 m² or receiving dialysis).',
    intervention: 'Initial invasive strategy (coronary angiography and revascularisation when feasible) plus medical therapy.',
    comparator: 'Initial conservative strategy of medical therapy alone with angiography reserved for failed medical therapy.',
    primaryOutcome: 'Composite of death from any cause or non-fatal myocardial infarction (median follow-up 2.2 years).',
    mainResults:
      'An initial invasive strategy did NOT reduce death or non-fatal MI compared with an initial conservative strategy, and was associated with higher incidence of stroke and death or initiation of dialysis.',
    clinicalImplications:
      'Strongly favours conservative medical management first in stable ischaemic heart disease with advanced CKD/dialysis unless high-risk clinical indications arise.',
    importantLimitations:
      'High proportion of patients in the invasive arm had non-obstructive CAD on angiography and did not undergo revascularisation; excluded left main disease and severe angina.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'trial-fame',
    name: 'FAME',
    fullTitle: 'Fractional Flow Reserve versus Angiography for Guiding Percutaneous Coronary Intervention',
    publicationYear: 2009,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa0807611',
    officialUrl: 'https://doi.org/10.1056/NEJMoa0807611',
    categories: ['Interventional cardiology', 'Chronic coronary syndromes', 'Haemodynamics and cardiac catheterisation'],
    studyPopulation:
      'Patients with multivessel coronary artery disease (≥50% stenosis in ≥2 major epicardial arteries) scheduled for DES implantation.',
    intervention: 'FFR-guided PCI (stenting only lesions with hyperaemic FFR ≤0.80).',
    comparator: 'Angiography-guided PCI (stenting all angiographically indicated lesions).',
    primaryOutcome: 'Composite of death, non-fatal myocardial infarction, or repeat revascularisation at 1 year.',
    mainResults:
      'FFR-guided PCI significantly reduced the 1-year composite of death, MI, or repeat revascularisation while using fewer stents and less contrast medium.',
    clinicalImplications:
      'Established hyperaemic FFR ≤0.80 as a core physiological threshold for guiding multivessel PCI over visual angiography alone.',
    importantLimitations:
      'Excluded left main disease, prior CABG, and very recent STEMI; first-generation DES were commonly used.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'trial-fame-2',
    name: 'FAME 2',
    fullTitle: 'Fractional Flow Reserve–Guided PCI versus Medical Therapy in Stable Coronary Disease',
    publicationYear: 2012,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa1205361',
    officialUrl: 'https://doi.org/10.1056/NEJMoa1205361',
    categories: ['Interventional cardiology', 'Chronic coronary syndromes', 'Haemodynamics and cardiac catheterisation'],
    studyPopulation:
      'Patients with stable CAD and at least one functionally significant stenosis (FFR ≤0.80) eligible for second-generation DES.',
    intervention: 'FFR-guided PCI plus optimal medical therapy.',
    comparator: 'Optimal medical therapy alone (patients with all FFR >0.80 entered a medical-therapy registry).',
    primaryOutcome: 'Composite of death from any cause, non-fatal myocardial infarction, or urgent revascularisation.',
    mainResults:
      'Stopped early because FFR-guided PCI significantly reduced the primary composite endpoint, driven primarily by a markedly lower rate of urgent revascularisation; death and MI individually were not statistically significantly different at initial analysis.',
    clinicalImplications:
      'Demonstrated that haemodynamically significant lesions (FFR ≤0.80) benefit from PCI primarily via reduced urgent revascularisation and angina relief, while FFR >0.80 lesions have favourable prognosis on medical therapy.',
    importantLimitations:
      'Open-label design may have influenced urgent revascularisation decisions; early termination reduced power for hard endpoints (death/MI).',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'trial-define-flair',
    name: 'DEFINE-FLAIR',
    fullTitle: 'Use of the Instantaneous Wave-free Ratio or Fractional Flow Reserve in PCI',
    publicationYear: 2017,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa1700445',
    officialUrl: 'https://doi.org/10.1056/NEJMoa1700445',
    categories: ['Interventional cardiology', 'Haemodynamics and cardiac catheterisation', 'Chronic coronary syndromes'],
    studyPopulation:
      'Patients with coronary artery disease undergoing physiological assessment of angiographically intermediate stenoses (stable CAD and non-culprit ACS).',
    intervention: 'iFR-guided revascularisation (treatment threshold iFR ≤0.89 without hyperaemic vasodilator).',
    comparator: 'FFR-guided revascularisation (treatment threshold hyperaemic FFR ≤0.80).',
    primaryOutcome: 'Composite of death from any cause, non-fatal myocardial infarction, or unplanned revascularisation at 1 year.',
    mainResults:
      'iFR-guided revascularisation was non-inferior to FFR-guided revascularisation for 1-year MACE, with significantly fewer adverse procedural symptoms (adenosine-related) and shorter procedure duration.',
    clinicalImplications:
      'Validated resting wave-free pressure assessment (iFR ≤0.89) as an adenosine-free alternative to hyperaemic FFR ≤0.80 in ESC and ACC/AHA guidelines.',
    importantLimitations:
      'Non-inferiority design focused on 1-year outcomes; subsequent 5-year follow-up analyses prompted careful attention to physiological discordance and long-term outcomes.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'trial-ifr-swedeheart',
    name: 'iFR-SWEDEHEART',
    fullTitle: 'Instantaneous Wave-free Ratio versus Fractional Flow Reserve to Guide PCI',
    publicationYear: 2017,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa1616540',
    officialUrl: 'https://doi.org/10.1056/NEJMoa1616540',
    categories: ['Interventional cardiology', 'Haemodynamics and cardiac catheterisation', 'Chronic coronary syndromes'],
    studyPopulation:
      'Registry-based randomised trial of patients with stable angina or ACS (non-culprit lesions) indicated for physiological lesion evaluation.',
    intervention: 'iFR-guided PCI (threshold ≤0.89).',
    comparator: 'FFR-guided PCI (threshold ≤0.80).',
    primaryOutcome: 'Composite of death from any cause, non-fatal myocardial infarction, or unplanned revascularisation at 12 months.',
    mainResults:
      'iFR was non-inferior to FFR for the 12-month primary composite endpoint, with substantially lower patient-reported chest discomfort during assessment.',
    clinicalImplications:
      'Alongside DEFINE-FLAIR, established non-hyperaemic pressure ratios (iFR) as Class I guideline-supported tools for intermediate lesion assessment.',
    importantLimitations:
      'Open-label registry-based design; discordance between iFR and FFR occurs in roughly 15–20% of borderline lesions and requires clinical integration.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'trial-syntax',
    name: 'SYNTAX',
    fullTitle: 'Percutaneous Coronary Intervention versus Coronary-Artery Bypass Grafting for Severe Coronary Artery Disease',
    publicationYear: 2009,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa0804626',
    officialUrl: 'https://doi.org/10.1056/NEJMoa0804626',
    categories: ['Interventional cardiology', 'Chronic coronary syndromes'],
    studyPopulation:
      'Patients with previously untreated three-vessel disease or left main coronary artery disease deemed eligible for either CABG or PCI by a Heart Team.',
    intervention: 'PCI with first-generation paclitaxel-eluting stents.',
    comparator: 'Coronary artery bypass grafting (CABG).',
    primaryOutcome: 'Major adverse cardiac or cerebrovascular events (death, stroke, MI, or repeat revascularisation) at 12 months.',
    mainResults:
      'PCI did not meet non-inferiority versus CABG at 12 months due to higher rates of repeat revascularisation, whereas stroke was higher with CABG; anatomical complexity stratified by the SYNTAX score separated low vs intermediate/high complexity outcomes.',
    clinicalImplications:
      'Introduced the Heart Team concept and SYNTAX anatomical complexity scoring for selecting CABG versus PCI in multivessel and left main CAD.',
    importantLimitations:
      'Used first-generation paclitaxel-eluting stents without routine intracoronary imaging or physiological lesion guidance.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'trial-freedom',
    name: 'FREEDOM',
    fullTitle: 'Strategies for Multivessel Revascularization in Patients with Diabetes',
    publicationYear: 2012,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa1200350',
    officialUrl: 'https://doi.org/10.1056/NEJMoa1200350',
    categories: ['Interventional cardiology', 'Chronic coronary syndromes'],
    studyPopulation:
      'Patients with diabetes mellitus and angiographically confirmed multivessel coronary artery disease (≥70% stenosis in ≥2 major epicardial vessels, without left main stenosis).',
    intervention: 'Coronary artery bypass grafting (CABG) plus medical therapy.',
    comparator: 'Multivessel PCI with drug-eluting stents plus medical therapy.',
    primaryOutcome: 'Composite of death from any cause, non-fatal myocardial infarction, or non-fatal stroke (median follow-up 3.8 years).',
    mainResults:
      'CABG was superior to PCI in significantly reducing the primary composite outcome, driven by lower rates of all-cause mortality and myocardial infarction, despite a higher rate of stroke with CABG.',
    clinicalImplications:
      'Primary evidence anchor for recommending CABG over PCI in surgical candidates with diabetes mellitus and multivessel CAD (especially involving proximal LAD).',
    importantLimitations:
      'Predominantly first-generation DES; excluded left main disease and patients with high surgical risk.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'trial-excel',
    name: 'EXCEL',
    fullTitle: 'Everolimus-Eluting Stents or Bypass Surgery for Left Main Coronary Artery Disease',
    publicationYear: 2016,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa1610227',
    officialUrl: 'https://doi.org/10.1056/NEJMoa1610227',
    categories: ['Interventional cardiology', 'Chronic coronary syndromes'],
    studyPopulation:
      'Patients with unprotected left main coronary artery disease and low or intermediate anatomical complexity (site-assessed SYNTAX score ≤32) deemed eligible for both PCI and CABG.',
    intervention: 'PCI with fluoropolymer-based cobalt-chromium everolimus-eluting stents.',
    comparator: 'Coronary artery bypass grafting (CABG).',
    primaryOutcome: 'Composite of death from any cause, stroke, or myocardial infarction at 3 years.',
    mainResults:
      'PCI was non-inferior to CABG for the 3-year primary composite endpoint of death, stroke, or MI, with lower early periprocedural adverse events but higher subsequent ischaemia-driven repeat revascularisation.',
    clinicalImplications:
      'Supports PCI as a guideline-recognised Heart Team alternative to CABG in selected left main disease with low-to-intermediate anatomical complexity, while recognising ongoing debate over 5-year MI definitions and all-cause mortality.',
    importantLimitations:
      'Protocol-defined periprocedural MI definition (SCAI-based) differed from Universal Definition of MI; 5-year follow-up showed higher ischaemia-driven revascularisation and modest all-cause mortality difference favouring CABG.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'trial-noble',
    name: 'NOBLE',
    fullTitle: 'Percutaneous coronary angioplasty versus coronary artery bypass grafting in treatment of unprotected left main stenosis (NOBLE): a prospective, randomised, open-label, non-inferiority trial',
    publicationYear: 2016,
    journal: 'The Lancet',
    doi: '10.1016/S0140-6736(16)32052-9',
    officialUrl: 'https://doi.org/10.1016/S0140-6736(16)32052-9',
    categories: ['Interventional cardiology', 'Chronic coronary syndromes'],
    studyPopulation:
      'Patients with unprotected left main coronary artery disease requiring revascularisation without acute STEMI.',
    intervention: 'PCI predominantly using biolimus-eluting stents.',
    comparator: 'Coronary artery bypass grafting (CABG).',
    primaryOutcome: 'MACCE (all-cause mortality, non-procedural myocardial infarction, any repeat coronary revascularisation, or stroke) at 5 years.',
    mainResults:
      'CABG was superior to PCI for 5-year MACCE, driven by higher rates of non-procedural MI and repeat revascularisation with PCI; all-cause mortality was similar between groups.',
    clinicalImplications:
      'Reinforces Heart Team individualisation in left main CAD — CABG achieves lower long-term repeat revascularisation and non-procedural MI, especially with greater complexity.',
    importantLimitations:
      'Primary endpoint excluded periprocedural MI and included repeat revascularisation; first ~10% of PCI patients received first-generation DES.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'trial-culprit-shock',
    name: 'CULPRIT-SHOCK',
    fullTitle: 'PCI Strategies in Patients with Acute Myocardial Infarction and Cardiogenic Shock',
    publicationYear: 2017,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa1710261',
    officialUrl: 'https://doi.org/10.1056/NEJMoa1710261',
    categories: ['Acute coronary syndromes', 'Interventional cardiology', 'Cardiac emergencies and critical care'],
    studyPopulation:
      'Patients with acute myocardial infarction (STEMI or NSTEMI) complicated by cardiogenic shock and multivessel coronary artery disease.',
    intervention: 'Culprit-lesion-only PCI during index procedure (with option for staged non-culprit revascularisation later).',
    comparator: 'Immediate multivessel PCI of all significant lesions during the index procedure.',
    primaryOutcome: 'Composite of death from any cause or severe renal failure leading to renal replacement therapy at 30 days.',
    mainResults:
      'Culprit-lesion-only PCI significantly reduced the 30-day composite of death or renal replacement therapy compared with immediate multivessel PCI, driven mainly by lower 30-day all-cause mortality.',
    clinicalImplications:
      'Direct anchor for Class III (harm) recommendations against routine immediate non-culprit PCI during index procedure in ACS complicated by cardiogenic shock.',
    importantLimitations:
      'Applies to routine immediate multivessel PCI during index cardiogenic shock catheterisation; staged revascularisation after stabilisation remains an option.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'trial-revived-bcis2',
    name: 'REVIVED-BCIS2',
    fullTitle: 'Percutaneous Revascularization for Ischemic Left Ventricular Dysfunction',
    publicationYear: 2022,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa2206606',
    officialUrl: 'https://doi.org/10.1056/NEJMoa2206606',
    categories: ['Heart failure', 'Interventional cardiology', 'Chronic coronary syndromes'],
    studyPopulation:
      'Patients with severe ischaemic LV systolic dysfunction (LVEF ≤35%), extensive CAD amenable to PCI, and demonstrable myocardial viability (predominantly stable without limiting angina).',
    intervention: 'PCI plus optimal medical therapy (including contemporary HFrEF GDMT and device therapy).',
    comparator: 'Optimal medical therapy alone.',
    primaryOutcome: 'Composite of death from any cause or hospitalisation for heart failure (median follow-up 41 months).',
    mainResults:
      'PCI did NOT reduce the primary composite of all-cause mortality or heart failure hospitalisation and did NOT significantly improve LVEF compared with optimal medical therapy alone.',
    clinicalImplications:
      'Demonstrates that routine PCI solely for viability/LV recovery in stable ischaemic HFrEF does not improve survival or HF hospitalisations beyond modern GDMT.',
    importantLimitations:
      'Excluded acute coronary syndromes and severe limiting angina; did not compare PCI against CABG (unlike STICH).',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'trial-orbita',
    name: 'ORBITA',
    fullTitle: 'Percutaneous coronary intervention in stable angina (ORBITA): a double-blind, randomised controlled trial',
    publicationYear: 2018,
    journal: 'The Lancet',
    doi: '10.1016/S0140-6736(17)32714-9',
    officialUrl: 'https://doi.org/10.1016/S0140-6736(17)32714-9',
    categories: ['Chronic coronary syndromes', 'Interventional cardiology'],
    studyPopulation:
      'Patients with stable angina and anatomically severe single-vessel coronary stenosis (≥70%) following an intensive 6-week antianginal optimisation phase.',
    intervention: 'Percutaneous coronary intervention (DES implantation) under double-blind protocol.',
    comparator: 'Placebo (sham) procedure with coronary angiography and physiological assessment alone.',
    primaryOutcome: 'Difference in treadmill exercise time increment between baseline and 6 weeks.',
    mainResults:
      'PCI did NOT produce a statistically significant increase in treadmill exercise time beyond placebo at 6 weeks on top of intensive multi-drug antianginal therapy, although stress-echo ischaemia improved.',
    clinicalImplications:
      'Highlighted the substantial placebo component of unblinded symptom endpoints and reinforced medical therapy optimisation in single-vessel stable angina.',
    importantLimitations:
      'Modest sample size (200 randomised), short 6-week follow-up, single-vessel disease, and high background antianginal therapy.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'trial-orbita-2',
    name: 'ORBITA-2',
    fullTitle: 'A Placebo-Controlled Trial of Percutaneous Coronary Intervention for Stable Angina',
    publicationYear: 2023,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa2310610',
    officialUrl: 'https://doi.org/10.1056/NEJMoa2310610',
    categories: ['Chronic coronary syndromes', 'Interventional cardiology'],
    studyPopulation:
      'Patients with stable angina, at least one severe coronary stenosis with objective evidence of ischaemia, after stopping background antianginal medications.',
    intervention: 'PCI (DES) in a double-blind placebo-controlled design without background antianginal therapy.',
    comparator: 'Placebo (sham) procedure without background antianginal therapy.',
    primaryOutcome: 'Angina symptom score (incorporating daily angina frequency and antianginal units) at 12 weeks.',
    mainResults:
      'PCI significantly lowered the angina symptom score and reduced angina frequency compared with placebo procedure at 12 weeks, though residual symptoms persisted in a proportion of patients.',
    clinicalImplications:
      'Provided definitive placebo-controlled proof that PCI genuinely relieves angina symptoms in patients with ischaemic stenoses when antianginal medications are withheld or not tolerated.',
    importantLimitations:
      'Evaluated PCI as antianginal monotherapy rather than on top of maximal antianginal drugs; 12-week blinded follow-up.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'trial-ivus-xpl',
    name: 'IVUS-XPL',
    fullTitle: 'Effect of Intravascular Ultrasound-Guided vs Angiography-Guided Everolimus-Eluting Stent Implantation: The IVUS-XPL Randomized Clinical Trial',
    publicationYear: 2015,
    journal: 'JAMA',
    doi: '10.1001/jama.2015.15454',
    officialUrl: 'https://doi.org/10.1001/jama.2015.15454',
    categories: ['Interventional cardiology', 'Chronic coronary syndromes'],
    studyPopulation:
      'Patients with long coronary lesions (implanted stent length ≥28 mm) receiving everolimus-eluting stents.',
    intervention: 'IVUS-guided stent implantation and optimisation.',
    comparator: 'Angiography-guided stent implantation.',
    primaryOutcome: 'Composite of cardiac death, target-lesion-related myocardial infarction, or ischaemia-driven target-lesion revascularisation at 1 year.',
    mainResults:
      'IVUS-guided PCI significantly reduced 1-year MACE compared with angiography guidance (sustained at 5-year follow-up), driven largely by lower ischaemia-driven target-lesion revascularisation.',
    clinicalImplications:
      'Key evidence supporting intravascular ultrasound guidance for long complex lesions to achieve optimal stent expansion.',
    importantLimitations:
      'Open-label study conducted in South Korea; benefits depended on meeting predefined IVUS optimisation criteria.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'trial-ultimate',
    name: 'ULTIMATE',
    fullTitle: 'Intravascular Ultrasound Versus Angiography-Guided Drug-Eluting Stent Implantation: The ULTIMATE Trial',
    publicationYear: 2018,
    journal: 'Journal of the American College of Cardiology',
    doi: '10.1016/j.jacc.2018.09.013',
    officialUrl: 'https://doi.org/10.1016/j.jacc.2018.09.013',
    categories: ['Interventional cardiology', 'Chronic coronary syndromes', 'Acute coronary syndromes'],
    studyPopulation:
      'All-comer patients requiring second-generation drug-eluting stent implantation across routine and complex lesions.',
    intervention: 'IVUS-guided DES implantation with predefined optimal stenting criteria (MSA, expansion, plaque burden at edges, absence of large edge dissection).',
    comparator: 'Angiography-guided DES implantation.',
    primaryOutcome: 'Target-vessel failure (cardiac death, target-vessel MI, or clinically driven target-vessel revascularisation) at 12 months.',
    mainResults:
      'IVUS-guided DES implantation significantly reduced 12-month target-vessel failure compared with angiography guidance, especially when predefined IVUS optimisation criteria were achieved.',
    clinicalImplications:
      'Demonstrated broad clinical benefit of systematic IVUS optimisation criteria across an all-comer PCI population.',
    importantLimitations:
      'Only approximately half of IVUS-guided procedures met all three strict optimisation criteria; conducted across experienced Chinese centres.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'trial-ilumien-iv',
    name: 'ILUMIEN IV',
    fullTitle: 'Optical Coherence Tomography-Guided versus Angiography-Guided PCI',
    publicationYear: 2023,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa2305861',
    officialUrl: 'https://doi.org/10.1056/NEJMoa2305861',
    categories: ['Interventional cardiology', 'Chronic coronary syndromes'],
    studyPopulation:
      'Patients with medication-treated diabetes mellitus or complex coronary artery lesions undergoing DES implantation.',
    intervention: 'OCT-guided PCI.',
    comparator: 'Angiography-guided PCI.',
    primaryOutcome: 'Two primary endpoints: post-PCI minimum stent area (imaging) and target-vessel failure at 2 years (clinical).',
    mainResults:
      'OCT guidance achieved a significantly larger minimum stent area and lower definite/probable stent thrombosis, but did NOT reach statistical significance for the 2-year clinical target-vessel failure composite compared with angiography guidance.',
    clinicalImplications:
      'Confirms superior stent expansion and lower stent thrombosis with OCT, while underscoring that clinical TVF reduction depends on lesion complexity and procedural optimisation.',
    importantLimitations:
      'Conducted partly during the COVID-19 pandemic which may have lowered elective repeat revascularisation events.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'trial-october',
    name: 'OCTOBER',
    fullTitle: 'OCT or Angiography Guidance for PCI in Complex Bifurcation Lesions',
    publicationYear: 2023,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa2307770',
    officialUrl: 'https://doi.org/10.1056/NEJMoa2307770',
    categories: ['Interventional cardiology', 'Chronic coronary syndromes'],
    studyPopulation:
      'Patients with complex true coronary bifurcation lesions (including left main bifurcations) scheduled for PCI.',
    intervention: 'Structured stepwise OCT-guided bifurcation PCI.',
    comparator: 'Angiography-guided bifurcation PCI (optional IVUS allowed in left main).',
    primaryOutcome: 'MACE (death from cardiac cause, target-lesion MI, or ischaemia-driven target-lesion revascularisation) at 2 years.',
    mainResults:
      'OCT-guided PCI significantly reduced 2-year MACE compared with angiography-guided PCI in complex bifurcation lesions.',
    clinicalImplications:
      'Directly supports Class I recommendations for intracoronary imaging guidance in complex coronary bifurcation PCI.',
    importantLimitations:
      'Required slightly more contrast volume and procedure time; performed by operators trained in structured bifurcation OCT protocols.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'trial-renovate-complex-pci',
    name: 'RENOVATE-COMPLEX-PCI',
    fullTitle: 'Intravascular Imaging-Guided or Angiography-Guided Complex PCI',
    publicationYear: 2023,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa2216607',
    officialUrl: 'https://doi.org/10.1056/NEJMoa2216607',
    categories: ['Interventional cardiology', 'Chronic coronary syndromes', 'Acute coronary syndromes'],
    studyPopulation:
      'Patients undergoing complex PCI (true bifurcations, CTO, unprotected left main, long lesions ≥38 mm, multivessel PCI, severely calcified lesions, ostial lesions, or in-stent restenosis).',
    intervention: 'Intravascular imaging-guided PCI (IVUS or OCT at operator discretion).',
    comparator: 'Angiography-guided PCI.',
    primaryOutcome: 'Target-vessel failure (cardiac death, target-vessel-related MI, or clinically driven target-vessel revascularisation; median follow-up 2.1 years).',
    mainResults:
      'Intravascular imaging-guided PCI significantly reduced target-vessel failure compared with angiography-guided PCI across complex lesion subsets.',
    clinicalImplications:
      'Major evidence anchor for the 2024 ESC CCS Class I recommendation favouring IVUS or OCT guidance in complex PCI (left main, true bifurcations, long lesions).',
    importantLimitations:
      'Predominantly IVUS (~75% of imaging arm) over OCT; conducted in South Korea with experienced imaging operators.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'trial-master-dapt',
    name: 'MASTER DAPT',
    fullTitle: 'Dual Antiplatelet Therapy after PCI in Patients at High Bleeding Risk',
    publicationYear: 2021,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa2108749',
    officialUrl: 'https://doi.org/10.1056/NEJMoa2108749',
    categories: ['Interventional cardiology', 'Acute coronary syndromes', 'Cardiovascular pharmacology'],
    studyPopulation:
      'Patients at high bleeding risk (HBR) who remained event-free 1 month after implantation of a biodegradable-polymer sirolimus-eluting stent (for ACS or CCS).',
    intervention: 'Abbreviated DAPT (stop DAPT at 1 month, switch to single antiplatelet therapy).',
    comparator: 'Standard DAPT (continue DAPT for at least 2 additional months, or ≥6 months if not on OAC).',
    primaryOutcome: 'Three ranked outcomes at 335 days: net adverse clinical events, major adverse cardiac or cerebral events, and major or clinically relevant non-major bleeding.',
    mainResults:
      '1-month abbreviated DAPT was non-inferior to standard DAPT for both net adverse clinical events and ischaemic MACCE, and was superior in significantly reducing major or clinically relevant non-major bleeding.',
    clinicalImplications:
      'Supports abbreviated 1-month DAPT followed by SAPT in carefully selected HBR patients without recurrent early ischaemic events.',
    importantLimitations:
      'Randomised only patients event-free at 1 month after a specific thin-strut biodegradable-polymer DES; not generalisable to non-HBR high-ischaemic-risk complex ACS.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'trial-twilight',
    name: 'TWILIGHT',
    fullTitle: 'Ticagrelor With or Without Aspirin in High-Risk Patients After PCI',
    publicationYear: 2019,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa1908419',
    officialUrl: 'https://doi.org/10.1056/NEJMoa1908419',
    categories: ['Interventional cardiology', 'Acute coronary syndromes', 'Cardiovascular pharmacology'],
    studyPopulation:
      'High-risk PCI patients (≥1 clinical and ≥1 angiographic high-risk feature, excluding STEMI) who completed 3 months of ticagrelor plus aspirin without major bleeding or ischaemic events.',
    intervention: 'Ticagrelor monotherapy (plus placebo instead of aspirin) for 12 months after initial 3 months of DAPT.',
    comparator: 'Continued ticagrelor plus aspirin (DAPT) for 12 months.',
    primaryOutcome: 'BARC type 2, 3, or 5 bleeding (primary) and composite of all-cause death, non-fatal MI, or non-fatal stroke (key secondary non-inferiority) at 12 months post-randomisation.',
    mainResults:
      'Transitioning to ticagrelor monotherapy after 3 months of DAPT significantly reduced BARC 2, 3, or 5 bleeding without increasing all-cause death, MI, or stroke compared with continued DAPT.',
    clinicalImplications:
      'Major evidence anchor for P2Y12-inhibitor monotherapy (aspirin discontinuation after 3 months) as a bleeding-reduction strategy in event-free post-PCI patients.',
    importantLimitations:
      'Excluded STEMI patients and patients on oral anticoagulation; only randomised patients adherent and event-free at 3 months.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'study-ce-marc',
    name: 'CE-MARC',
    fullTitle: 'Cardiovascular magnetic resonance and single-photon emission computed tomography for diagnosis of coronary heart disease (CE-MARC): a prospective trial [Prospective Diagnostic Accuracy Study]',
    publicationYear: 2012,
    journal: 'The Lancet',
    doi: '10.1016/S0140-6736(11)61335-4',
    officialUrl: 'https://doi.org/10.1016/S0140-6736(11)61335-4',
    categories: ['Advanced cardiac imaging', 'Chronic coronary syndromes'],
    studyPopulation:
      'Prospective diagnostic accuracy study (not an outcome RCT): 752 patients with suspected angina pectoris and ≥1 cardiovascular risk factor referred for invasive coronary angiography.',
    intervention: 'Multiparametric 1.5-T CMR protocol (cine function, adenosine stress/rest perfusion, coronary MRA, and LGE).',
    comparator: 'Gated SPECT myocardial perfusion imaging, with quantitative invasive coronary angiography (≥70% stenosis or ≥50% LMCA) as reference standard.',
    primaryOutcome: 'Diagnostic sensitivity and specificity for significant CAD versus quantitative invasive angiography.',
    mainResults:
      'Multiparametric CMR achieved significantly higher diagnostic sensitivity (86.5% vs 66.5%) and negative predictive value (90.5% vs 79.1%) than SPECT, with comparable specificity (83.4% vs 82.6%) and superior overall diagnostic accuracy (AUC 0.89 vs 0.74).',
    clinicalImplications:
      'Established multiparametric stress CMR as a high-accuracy, radiation-free non-invasive test for suspected stable CAD.',
    importantLimitations:
      'Single-centre UK study using anatomical angiographic stenosis (rather than invasive FFR) as the reference standard.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'study-ce-marc-2',
    name: 'CE-MARC 2',
    fullTitle: 'Effect of Care Guided by Cardiovascular Magnetic Resonance, Myocardial Perfusion Scintigraphy, or NICE Guidelines on Subsequent Unnecessary Angiography Rates: The CE-MARC 2 Randomized Clinical Trial [Randomised Controlled Trial]',
    publicationYear: 2016,
    journal: 'JAMA',
    doi: '10.1001/jama.2016.12680',
    officialUrl: 'https://doi.org/10.1001/jama.2016.12680',
    categories: ['Advanced cardiac imaging', 'Chronic coronary syndromes'],
    studyPopulation:
      'Randomised controlled trial of 1,202 symptomatic patients with suspected coronary heart disease (pretest likelihood 10%–90%) across 6 UK centres.',
    intervention: '3.0-T CMR-guided care pathway or SPECT-guided care pathway.',
    comparator: 'UK NICE 2010 guideline-directed management pathway.',
    primaryOutcome: 'Unnecessary invasive coronary angiography (normal FFR >0.80 or QCA <70% / LMCA <50%) within 12 months.',
    mainResults:
      'CMR-guided care significantly reduced unnecessary angiography compared with NICE guideline-directed care (7.5% vs 28.8%; adjusted OR 0.21), with no statistically significant difference between CMR and SPECT (7.5% vs 7.1%) and no increase in MACE.',
    clinicalImplications:
      'Demonstrated that functional imaging with stress CMR reduces unnecessary invasive catheterisations without compromising safety.',
    importantLimitations:
      'Comparator was the 2010 NICE guideline (before the 2016 NICE shift toward first-line CCTA); 12-month follow-up for primary endpoint.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'study-mr-inform',
    name: 'MR-INFORM',
    fullTitle: 'Magnetic Resonance Perfusion or Fractional Flow Reserve in Coronary Disease [Randomised Controlled Trial]',
    publicationYear: 2019,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa1716734',
    officialUrl: 'https://doi.org/10.1056/NEJMoa1716734',
    categories: ['Advanced cardiac imaging', 'Chronic coronary syndromes', 'Interventional cardiology'],
    studyPopulation:
      'Multicentre randomised non-inferiority trial of 918 patients with typical stable angina and ≥2 cardiovascular risk factors or positive exercise test.',
    intervention: 'Vasodilator stress perfusion CMR-guided revascularisation strategy.',
    comparator: 'Invasive coronary angiography with fractional flow reserve (FFR ≤0.80)-guided revascularisation strategy.',
    primaryOutcome: 'Composite of death from any cause, non-fatal myocardial infarction, or target-vessel revascularisation at 1 year.',
    mainResults:
      'Stress perfusion CMR was non-inferior to invasive FFR for 1-year MACE (3.6% vs 3.7%; risk difference −0.2 percentage points) while significantly reducing index revascularisation rates (35.7% vs 45.0%).',
    clinicalImplications:
      'Supports stress perfusion CMR as an effective non-invasive gatekeeper comparable to invasive FFR for guiding revascularisation in stable angina.',
    importantLimitations:
      'Follow-up limited to 1 year; excluded patients with known left main disease, LVEF <30%, or contraindications to adenosine/MRI.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'study-eurocmr-registry',
    name: 'EuroCMR Registry',
    fullTitle: 'European Cardiovascular Magnetic Resonance (EuroCMR) registry – multi national results from 57 centers in 15 countries [Multicentre Observational Registry]',
    publicationYear: 2013,
    journal: 'Journal of Cardiovascular Magnetic Resonance',
    doi: '10.1186/1532-429X-15-9',
    officialUrl: 'https://doi.org/10.1186/1532-429X-15-9',
    categories: ['Advanced cardiac imaging', 'Cardiomyopathies', 'Chronic coronary syndromes'],
    studyPopulation:
      'Multicentre prospective observational registry (not an RCT) enrolling 27,781 consecutive clinical CMR patients across 57 centres in 15 countries.',
    intervention: 'Routine clinical CMR (risk stratification in suspected CAD, myocarditis/cardiomyopathy workup, viability assessment).',
    comparator: 'Pre-CMR working diagnosis and clinical management plan (observational registry).',
    primaryOutcome: 'Impact on patient management, image quality, and procedural/contrast safety.',
    mainResults:
      'CMR impacted patient management in 61.8% of cases (with a completely new unexpected diagnosis in 8.7%), achieved diagnostic image quality in >98%, and showed low severe complication rates (0.026%, all related to stress testing).',
    clinicalImplications:
      'Confirmed high real-world clinical utility, safety, and diagnostic impact of CMR across routine European cardiovascular practice.',
    importantLimitations:
      'Observational registry without randomisation or core-lab adjudication; impact on management was clinician-reported.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'study-kim-2000-viability',
    name: 'Kim et al. (2000) CMR Viability',
    fullTitle: 'The Use of Contrast-Enhanced Magnetic Resonance Imaging to Identify Reversible Myocardial Dysfunction [Prospective Observational Cohort]',
    publicationYear: 2000,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJM200011163432003',
    officialUrl: 'https://doi.org/10.1056/NEJM200011163432003',
    categories: ['Advanced cardiac imaging', 'Chronic coronary syndromes', 'Heart failure'],
    studyPopulation:
      'Prospective observational imaging cohort (not an RCT) of 50 patients with chronic CAD and regional ventricular dysfunction scheduled for surgical or percutaneous revascularisation.',
    intervention: 'Pre-revascularisation cine CMR and late gadolinium enhancement (LGE) quantifying transmural scar extent across dysfunctional segments.',
    comparator: 'Repeat cine CMR regional wall motion recovery ~79 days after revascularisation.',
    primaryOutcome: 'Likelihood of segmental contractile improvement stratified by transmural extent of hyperenhancement (0%, 1–25%, 26–50%, 51–75%, >75%).',
    mainResults:
      'Functional recovery declined progressively with increasing LGE transmurality: 78% of dysfunctional segments with 0% LGE improved versus only 2% (1/58) of segments with >75% transmural hyperenhancement (and 10% for 51–75%).',
    clinicalImplications:
      'Foundational study linking LGE scar transmurality (<50% vs >50–75%) to likelihood of regional contractile recovery; must be integrated with contemporary outcome trials (STICH, REVIVED-BCIS2).',
    importantLimitations:
      'Small single-centre observational study (n=50) evaluating regional wall motion recovery rather than mortality or heart failure clinical endpoints.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'study-revived-viability-2023',
    name: 'REVIVED-BCIS2 Viability Substudy',
    fullTitle: 'Viability and Outcomes With Revascularization or Medical Therapy in Ischemic Ventricular Dysfunction: A Prespecified Secondary Analysis of the REVIVED-BCIS2 Trial [Prespecified Secondary Analysis of RCT]',
    publicationYear: 2023,
    journal: 'JAMA Cardiology',
    doi: '10.1001/jamacardio.2023.3803',
    officialUrl: 'https://doi.org/10.1001/jamacardio.2023.3803',
    categories: ['Advanced cardiac imaging', 'Heart failure', 'Interventional cardiology'],
    studyPopulation:
      'Prespecified core-lab secondary analysis of 610 patients from the REVIVED-BCIS2 RCT with LVEF ≤35%, extensive CAD, and blinded viability assessment (predominantly LGE-CMR).',
    intervention: 'PCI plus optimal medical therapy stratified by extent of viable and non-viable (scar) myocardium.',
    comparator: 'Optimal medical therapy alone.',
    primaryOutcome: 'All-cause death or heart failure hospitalisation and interaction between viability/scar burden and PCI effect.',
    mainResults:
      'Extent of viable myocardium showed NO interaction with PCI benefit and did not predict death/HF hospitalisation; conversely, greater non-viable scar burden independently predicted worse clinical outcomes (HR 1.18 per 10% scar increase) and lower LV functional recovery regardless of treatment arm.',
    clinicalImplications:
      'Proves that viability testing alone does not identify stable ischaemic HFrEF patients who benefit from PCI over modern GDMT, while CMR scar burden remains a strong prognostic marker.',
    importantLimitations:
      'Secondary analysis of a PCI (not CABG) trial excluding limiting angina and recent ACS; viability assessment combined CMR (~71%) and dobutamine stress echo.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'study-chan-2014-hcm-lge',
    name: 'Chan et al. (2014) HCM LGE',
    fullTitle: 'Prognostic Value of Quantitative Contrast-Enhanced Cardiovascular Magnetic Resonance for the Evaluation of Sudden Death Risk in Patients With Hypertrophic Cardiomyopathy [Multicentre Prospective Observational Cohort]',
    publicationYear: 2014,
    journal: 'Circulation',
    doi: '10.1161/CIRCULATIONAHA.113.007094',
    officialUrl: 'https://doi.org/10.1161/CIRCULATIONAHA.113.007094',
    categories: ['Cardiomyopathies', 'Advanced cardiac imaging', 'Arrhythmias'],
    studyPopulation:
      'Multicentre prospective observational cohort (not an RCT) of 1,293 adults with hypertrophic cardiomyopathy evaluated with quantitative LGE-CMR across 7 referral centres (median follow-up 3.3 years).',
    intervention: 'Quantitative LGE burden (% of LV myocardial mass) measured by CMR.',
    comparator: 'Patients with absent or low LGE burden and conventional SCD risk factors.',
    primaryOutcome: 'Sudden cardiac death events (SCD or appropriate ICD discharge for VT/VF).',
    mainResults:
      'LGE extent was continuously associated with SCD risk (adjusted HR 1.46 per 10% increase in LGE); extensive LGE ≥15% of LV mass conferred an ~2-fold higher SCD risk even in patients otherwise judged low risk, whereas absence of LGE predicted low event rates.',
    clinicalImplications:
      'Major evidence basis supporting quantitative LGE ≥15% as an SCD risk modifier in contemporary AHA/ACC and ESC HCM guidelines.',
    importantLimitations:
      'Observational referral-centre cohort; LGE quantification methods vary across cores (e.g. 5-SD vs 6-SD vs FWHM) and must be integrated with full clinical SCD risk models.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'study-gulati-2013-dcm-lge',
    name: 'Gulati et al. (2013) DCM Midwall LGE',
    fullTitle: 'Association of Fibrosis With Mortality and Sudden Cardiac Death in Patients With Nonischemic Dilated Cardiomyopathy [Prospective Observational Cohort]',
    publicationYear: 2013,
    journal: 'JAMA',
    doi: '10.1001/jama.2013.1363',
    officialUrl: 'https://doi.org/10.1001/jama.2013.1363',
    categories: ['Cardiomyopathies', 'Advanced cardiac imaging', 'Heart failure', 'Arrhythmias'],
    studyPopulation:
      'Prospective observational cohort (not an RCT) of 472 consecutive patients with non-ischaemic dilated cardiomyopathy undergoing LGE-CMR at Royal Brompton Hospital (median follow-up 5.3 years).',
    intervention: 'Detection and quantification of midwall replacement fibrosis on LGE-CMR.',
    comparator: 'DCM patients without midwall LGE, adjusted for LVEF and clinical covariates.',
    primaryOutcome: 'All-cause mortality and arrhythmic composite (SCD or aborted SCD).',
    mainResults:
      'Midwall LGE was present in 30.1% of DCM patients and independently predicted all-cause mortality (adjusted HR 2.43) and the arrhythmic SCD/aborted-SCD composite (adjusted HR 4.61), adding prognostic reclassification beyond LVEF alone.',
    clinicalImplications:
      'Demonstrates the high arrhythmic risk associated with midwall myocardial fibrosis in DCM and supports integrating LGE into modern multiparametric SCD/ICD decision-making.',
    importantLimitations:
      'Single-centre UK prospective cohort; observational design cannot by itself establish RCT-level ICD survival benefit in all LGE-positive DCM patients.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'study-kirk-2009-t2star',
    name: 'Kirk et al. (2009) Cardiac T2*',
    fullTitle: 'Cardiac T2* Magnetic Resonance for Prediction of Cardiac Complications in Thalassemia Major [Prospective Observational Cohort]',
    publicationYear: 2009,
    journal: 'Circulation',
    doi: '10.1161/CIRCULATIONAHA.109.874487',
    officialUrl: 'https://doi.org/10.1161/CIRCULATIONAHA.109.874487',
    categories: ['Advanced cardiac imaging', 'Cardiomyopathies', 'Heart failure'],
    studyPopulation:
      'Multicentre prospective observational cohort (not an RCT) of 652 patients with transfusion-dependent thalassaemia major undergoing 1.5-T myocardial T2* CMR across 21 UK centres.',
    intervention: '1.5-T interventricular septal myocardial T2* measurement.',
    comparator: 'Conventional serum ferritin and liver iron measurements.',
    primaryOutcome: 'Development of heart failure or cardiac arrhythmia within 1 year of the T2* scan.',
    mainResults:
      '98% of heart failure events occurred in patients with 1.5-T cardiac T2* <10 ms (relative risk 160 vs T2* >10 ms), and 83% of arrhythmias occurred with T2* <20 ms; myocardial T2* strongly outperformed serum ferritin and liver T2* for predicting cardiac events.',
    clinicalImplications:
      'Established the clinically validated 1.5-T myocardial T2* cut-offs (<20 ms iron loading; <10 ms severe high-risk siderosis) in thalassaemia major.',
    importantLimitations:
      'Validated strictly at 1.5 Tesla in thalassaemia major; thresholds cannot be extrapolated directly to 3-T scanners or used in isolation without haematology correlation.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'study-luetkens-2019-llc',
    name: 'Luetkens et al. (2019) Updated LLC Validation',
    fullTitle: 'Diagnostic Performance of the 2018 Updated Lake Louise Criteria for Acute Myocarditis [Prospective Diagnostic Validation Study]',
    publicationYear: 2019,
    journal: 'Radiology: Cardiothoracic Imaging',
    doi: '10.1148/ryct.2019190010',
    officialUrl: 'https://doi.org/10.1148/ryct.2019190010',
    categories: ['Pericardial diseases and myocarditis', 'Advanced cardiac imaging'],
    studyPopulation:
      'Prospective diagnostic validation study (not an RCT) evaluating patients with clinically suspected acute myocarditis and healthy controls undergoing multiparametric 1.5-T CMR including T1/T2 mapping, ECV, T2W, and LGE.',
    intervention: '2018 Updated Lake Louise Criteria (combining T2-based and T1-based mapping/LGE criteria).',
    comparator: 'Original 2009 Lake Louise Criteria.',
    primaryOutcome: 'Diagnostic sensitivity, specificity, and area under the ROC curve (AUC) for acute myocarditis.',
    mainResults:
      'The 2018 Updated Lake Louise Criteria demonstrated significantly higher diagnostic sensitivity (87.5% vs 72.5%) while maintaining high specificity (96.2%) compared with the original 2009 criteria.',
    clinicalImplications:
      'Validated the additive diagnostic value of quantitative T1 and T2 parametric mapping in suspected acute myocarditis when local scanner-specific normal ranges are established.',
    importantLimitations:
      'Single-centre cohort using clinical reference criteria rather than universal endomyocardial biopsy; performance depends on acute scan timing and local mapping reference ranges.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'study-scot-heart-5yr',
    name: 'SCOT-HEART (5-Year)',
    fullTitle: 'Coronary CT Angiography and 5-Year Risk of Myocardial Infarction [Randomised Controlled Trial]',
    publicationYear: 2018,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa1805971',
    officialUrl: 'https://doi.org/10.1056/NEJMoa1805971',
    categories: ['Advanced cardiac imaging', 'Chronic coronary syndromes', 'Preventive cardiology and dyslipidaemia'],
    studyPopulation:
      'Multicentre open-label randomised controlled trial of 4,146 patients with stable chest pain referred to rapid-access cardiology clinics across 12 UK centres.',
    intervention: 'Standard care plus coronary CT angiography (CCTA).',
    comparator: 'Standard care alone (predominantly exercise ECG stress testing).',
    primaryOutcome: 'Death from coronary heart disease or non-fatal myocardial infarction at 5 years.',
    mainResults:
      'Adding CCTA to standard care significantly reduced 5-year CHD death or non-fatal MI (2.3% vs 3.9%; HR 0.59, 95% CI 0.41–0.84; P=0.004) without increasing overall 5-year invasive angiography or revascularisation rates, driven primarily by greater targeted preventive therapy (statins and antiplatelets) for visualised non-obstructive and obstructive plaque.',
    clinicalImplications:
      'Cornerstone evidence demonstrating that anatomical plaque detection on CCTA improves hard clinical outcomes through targeted preventive pharmacotherapy.',
    importantLimitations:
      'Open-label design; standard-care arm relied heavily on exercise ECG rather than modern stress imaging; predominantly white UK cohort.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'study-promise-2015',
    name: 'PROMISE',
    fullTitle: 'Outcomes of Anatomical versus Functional Testing for Coronary Artery Disease [Randomised Controlled Trial]',
    publicationYear: 2015,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa1415516',
    officialUrl: 'https://doi.org/10.1056/NEJMoa1415516',
    categories: ['Advanced cardiac imaging', 'Chronic coronary syndromes'],
    studyPopulation:
      'Pragmatic multicentre randomised controlled trial of 10,003 symptomatic outpatients with suspected stable CAD requiring non-invasive testing across 193 North American sites.',
    intervention: 'Initial anatomical testing strategy with coronary CT angiography (CCTA).',
    comparator: 'Initial functional stress testing strategy (exercise ECG, nuclear stress MPI, or stress echocardiography).',
    primaryOutcome: 'Composite of death, myocardial infarction, hospitalisation for unstable angina, or major procedural complication over median 25 months.',
    mainResults:
      'Anatomical CCTA did not reduce the primary clinical outcome compared with functional testing (3.3% vs 3.0%; adjusted HR 1.04; P=0.75); CCTA resulted in fewer invasive angiograms showing no obstructive CAD (3.4% vs 4.3%) though slightly higher 90-day catheterisation rates (12.2% vs 8.1%).',
    clinicalImplications:
      'Demonstrates comparable hard clinical outcomes between initial CCTA and functional stress testing in low-to-intermediate risk stable chest pain while highlighting CCTA superiority in excluding obstructive CAD.',
    importantLimitations:
      'Lower-than-expected event rate (~3% at 2 years); site-directed post-test management without mandated preventive therapy protocols for non-obstructive plaque.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'study-discharge-2022',
    name: 'DISCHARGE',
    fullTitle: 'CT or Invasive Coronary Angiography in Stable Chest Pain [Randomised Controlled Trial]',
    publicationYear: 2022,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa2200963',
    officialUrl: 'https://doi.org/10.1056/NEJMoa2200963',
    categories: ['Advanced cardiac imaging', 'Chronic coronary syndromes', 'Interventional cardiology'],
    studyPopulation:
      'Pragmatic European multicentre randomised trial of 3,561 patients with stable chest pain and intermediate pretest probability of CAD (10%–60%) referred for invasive coronary angiography across 26 centres.',
    intervention: 'Initial coronary CT angiography (CCTA) gatekeeper strategy.',
    comparator: 'Initial invasive coronary angiography (ICA).',
    primaryOutcome: 'Major adverse cardiovascular events (cardiovascular death, non-fatal MI, or non-fatal stroke) over median 3.5 years; key secondary safety outcome: major procedure-related complications.',
    mainResults:
      'MACE rates were similar between initial CCTA and initial ICA (2.1% vs 3.0%; HR 0.70, 95% CI 0.46–1.07; P=0.10), while major procedure-related complications were significantly lower with CCTA (0.5% vs 1.9%; HR 0.26) and >75% of CCTA patients avoided invasive angiography altogether.',
    clinicalImplications:
      'Supports ESC 2024 CCS Class I recommendation using CCTA as a safe non-invasive gatekeeper to avoid unnecessary invasive angiography in intermediate-probability stable chest pain.',
    importantLimitations:
      'Overall event rate was lower than anticipated, limiting statistical power to prove superiority for MACE; patients with very high pretest probability were excluded.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'study-romicat-ii-2012',
    name: 'ROMICAT-II',
    fullTitle: 'Coronary CT Angiography versus Standard Evaluation in Acute Chest Pain [Randomised Controlled Trial]',
    publicationYear: 2012,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa1201163',
    officialUrl: 'https://doi.org/10.1056/NEJMoa1201163',
    categories: ['Advanced cardiac imaging', 'Acute coronary syndromes'],
    studyPopulation:
      'Multicentre randomised controlled trial of 1,000 emergency department patients aged 40–74 years presenting with acute chest pain suggestive of ACS but without ischaemic ECG changes or positive initial troponin.',
    intervention: 'Early emergency department coronary CT angiography (CCTA).',
    comparator: 'Standard emergency department evaluation.',
    primaryOutcome: 'Hospital length of stay (efficacy) and undetected ACS / MACE at 28 days (safety).',
    mainResults:
      'Early CCTA reduced mean hospital length of stay by 7.6 hours (P<0.001) and increased direct ED discharge rates (47% vs 12%) with zero undetected ACS cases, though cumulative radiation exposure and downstream testing were higher in the CCTA arm.',
    clinicalImplications:
      'Established early CCTA as a rapid, safe rule-out pathway in low-to-intermediate risk acute chest pain when initial ECG and troponins are non-diagnostic.',
    importantLimitations:
      'Conducted prior to widespread adoption of high-sensitivity cardiac troponin (hs-cTn) rapid 0/1-hour algorithms, which have independently shortened ED rule-out times.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'study-platform-2015',
    name: 'PLATFORM',
    fullTitle: 'Clinical Outcomes of Fractional Flow Reserve by Computed Tomographic Angiography-Guided Diagnostic Strategies vs. Usual Care in Patients with Suspected Coronary Artery Disease: The Prospective Longitudinal Trial of FFRCT: Outcome and Resource Impacts Study [Prospective Controlled Cohort Study]',
    publicationYear: 2015,
    journal: 'European Heart Journal',
    doi: '10.1093/eurheartj/ehv444',
    officialUrl: 'https://doi.org/10.1093/eurheartj/ehv444',
    categories: ['Advanced cardiac imaging', 'Chronic coronary syndromes', 'Interventional cardiology'],
    studyPopulation:
      'Prospective consecutive non-randomised multicentre controlled study of 584 patients with new stable chest pain assigned to planned non-invasive testing or planned invasive coronary angiography strata.',
    intervention: 'CCTA with selective CT-FFR guided diagnostic strategy.',
    comparator: 'Usual care (either non-invasive stress testing or direct invasive angiography depending on stratum).',
    primaryOutcome: 'Percentage of planned-ICA patients found to have no obstructive CAD on invasive angiography within 90 days.',
    mainResults:
      'In the planned invasive angiography stratum, CCTA + CT-FFR dramatically reduced ICA showing no obstructive CAD (12% vs 73%; P<0.0001), allowing cancellation of 61% of planned invasive angiograms with zero 90-day clinical events in deferred patients.',
    clinicalImplications:
      'Demonstrates the high gatekeeper utility of combining anatomical CCTA with functional CT-FFR to prevent unnecessary diagnostic catheterisations.',
    importantLimitations:
      'Non-randomised consecutive cohort design rather than RCT; follow-up for primary endpoint was 90 days (extended to 1 year in follow-up report).',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'study-nxt-2014',
    name: 'NXT Trial',
    fullTitle: 'Diagnostic Performance of Noninvasive Fractional Flow Reserve Derived From Coronary Computed Tomography Angiography in Suspected Coronary Artery Disease: The NXT Trial [Prospective Diagnostic Accuracy Study]',
    publicationYear: 2014,
    journal: 'Journal of the American College of Cardiology',
    doi: '10.1016/j.jacc.2013.11.043',
    officialUrl: 'https://doi.org/10.1016/j.jacc.2013.11.043',
    categories: ['Advanced cardiac imaging', 'Chronic coronary syndromes', 'Interventional cardiology'],
    studyPopulation:
      'Prospective multicentre diagnostic validation study (not an RCT) of 254 patients (484 vessels) with suspected stable CAD undergoing CCTA, core-lab CT-FFR, and reference invasive coronary angiography with invasive FFR.',
    intervention: 'Non-invasive computational fluid dynamics CT-FFR (threshold ≤0.80).',
    comparator: 'Anatomical CCTA stenosis (>50%) against invasive pressure-wire FFR ≤0.80 as reference standard.',
    primaryOutcome: 'Per-patient and per-vessel diagnostic accuracy, sensitivity, specificity, and AUC versus invasive FFR.',
    mainResults:
      'Per-patient diagnostic specificity jumped from 34% for anatomical CCTA alone to 79% for CT-FFR (sensitivity 86%, AUC 0.90 vs 0.81; P=0.0008), maintaining strong accuracy even in vessels with intermediate calcification.',
    clinicalImplications:
      'Pivotal diagnostic validation study proving that CT-FFR markedly improves specificity over anatomical CCTA stenosis alone when benchmarked against invasive FFR.',
    importantLimitations:
      '13% of enrolled scans were rejected for CT-FFR analysis due to image quality/artefacts; diagnostic accuracy is lower in the 0.76–0.80 borderline grey zone.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'study-advance-registry-2019',
    name: 'ADVANCE Registry',
    fullTitle: 'Real-World Clinical Utility and Impact on Clinical Decision-Making of Coronary Computed Tomography Angiography-Derived Fractional Flow Reserve: Lessons From the ADVANCE Registry [Prospective International Registry]',
    publicationYear: 2019,
    journal: 'European Heart Journal',
    doi: '10.1093/eurheartj/ehy530',
    officialUrl: 'https://doi.org/10.1093/eurheartj/ehy530',
    categories: ['Advanced cardiac imaging', 'Chronic coronary syndromes'],
    studyPopulation:
      'Prospective international multicentre observational registry (not an RCT) enrolling 5,083 symptomatic patients with ≥30% coronary stenosis on CCTA across 38 sites in Europe, North America, and Japan.',
    intervention: 'Integration of CT-FFR results into Heart Team / clinical management plans.',
    comparator: 'Pre-CT-FFR site management plan based on anatomical CCTA alone (observational reclassification).',
    primaryOutcome: 'Management reclassification rate between CCTA-alone and CCTA + CT-FFR plans, plus 90-day and 1-year clinical safety outcomes.',
    mainResults:
      'CT-FFR reclassified core-lab clinical management in 66.9% of patients; among patients with negative CT-FFR >0.80, there were zero deaths or MIs at 90 days and very low 1-year MACE, supporting safe deferral of invasive angiography.',
    clinicalImplications:
      'Confirms real-world safety of deferring invasive angiography when lesion-specific CT-FFR is >0.80 and clarifies higher ischaemic risk when CT-FFR is ≤0.75.',
    importantLimitations:
      'Observational registry without randomised control arm; clinical decision-making remained at local physician discretion.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'study-conserve-2019',
    name: 'CONSERVE',
    fullTitle: 'Selective Versus Direct Referral for Invasive Coronary Angiography in Patients With Suspected Stable Coronary Artery Disease (CONSERVE Trial) [Randomised Controlled Trial]',
    publicationYear: 2019,
    journal: 'JACC: Cardiovascular Imaging',
    doi: '10.1016/j.jcmg.2018.08.034',
    officialUrl: 'https://doi.org/10.1016/j.jcmg.2018.08.034',
    categories: ['Advanced cardiac imaging', 'Chronic coronary syndromes', 'Interventional cardiology'],
    studyPopulation:
      'International multicentre randomised controlled trial of 1,611 stable patients with suspected CAD and a Class IIa guideline indication for non-emergent invasive coronary angiography.',
    intervention: 'Selective referral strategy (initial CCTA guiding selective ICA).',
    comparator: 'Direct referral strategy to invasive coronary angiography.',
    primaryOutcome: '1-year major adverse cardiovascular events (death, MI, unstable angina, stroke, urgent/emergent revascularisation, or CV hospitalisation) and resource utilisation.',
    mainResults:
      'Initial CCTA reduced invasive coronary angiography by 77% (23% vs 100%) and cut total diagnostic cardiovascular costs by 57% while achieving virtually identical 1-year MACE (4.6% vs 4.6%).',
    clinicalImplications:
      'Reinforces CCTA as a cost-effective gatekeeper that safely avoids invasive angiography in stable suspected CAD.',
    importantLimitations:
      '1-year follow-up duration; open-label pragmatic referral design.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'study-crescent-2016',
    name: 'CRESCENT',
    fullTitle: 'Diagnostic Effectiveness of a Tiered Cardiac CT Strategy (Calcium Scan Followed by Selective CCTA) Versus Functional Testing in Stable Chest Pain [Randomised Controlled Trial]',
    publicationYear: 2016,
    journal: 'European Heart Journal',
    doi: '10.1093/eurheartj/ehw014',
    officialUrl: 'https://doi.org/10.1093/eurheartj/ehw014',
    categories: ['Advanced cardiac imaging', 'Chronic coronary syndromes'],
    studyPopulation:
      'Multicentre pragmatic randomised trial of 350 patients with stable chest pain across 4 Dutch hospitals.',
    intervention: 'Tiered cardiac CT protocol (non-contrast CAC score first; CCTA performed if CAC >0 or pretest probability >10% with high clinical concern; CAC 0 in low-risk patients deferred contrast CCTA).',
    comparator: 'Standard functional testing (exercise ECG or stress imaging).',
    primaryOutcome: 'Absence of anginal symptoms at 1 year, time to diagnosis, downstream testing, and event-free survival.',
    mainResults:
      'Tiered cardiac CT yielded faster diagnosis, higher 1-year event-free survival (96.7% vs 89.8%), less downstream diagnostic testing, and lower cumulative diagnostic costs while sparing 39% of CT-arm patients from contrast CCTA.',
    clinicalImplications:
      'Illustrates the practical efficiency of combining CAC scoring with selective CCTA in low-risk chest pain while recognising that CAC 0 alone does not exclude non-calcified plaque in higher-risk symptomatic patients.',
    importantLimitations:
      'Relatively small sample size (n=350); selective CAC-0 deferral applies only to low pretest probability cohorts and should not replace CCTA in higher-risk angina or ACS.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  {
    id: 'study-mesa-cac-2008',
    name: 'MESA (Detrano et al. CAC Study)',
    fullTitle: 'Coronary Calcium as a Predictor of Coronary Events in Four Racial or Ethnic Groups [Prospective Population Cohort]',
    publicationYear: 2008,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa072100',
    officialUrl: 'https://doi.org/10.1056/NEJMoa072100',
    categories: ['Preventive cardiology and dyslipidaemia', 'Advanced cardiac imaging'],
    studyPopulation:
      'Prospective population-based observational cohort (not an RCT) of 6,722 asymptomatic adults aged 45–84 years across four racial/ethnic groups (White, Black, Hispanic, Chinese) without baseline clinical CVD.',
    intervention: 'Baseline non-contrast cardiac CT Agatston coronary artery calcium (CAC) score.',
    comparator: 'Traditional Framingham cardiovascular risk factors alone.',
    primaryOutcome: 'Major coronary events (MI or CHD death) and any coronary event over median 3.8 years.',
    mainResults:
      'Compared with CAC 0, adjusted hazard ratios for coronary events rose steeply across CAC strata: HR 3.61 for CAC 1–100, HR 7.73 for CAC 101–300, and HR 9.67 for CAC >300 (P<0.001), consistently improving risk discrimination across all four ethnic groups.',
    clinicalImplications:
      'Foundational population evidence underpinning AHA/ACC and ESC primary-prevention CAC risk reclassification and MESA age/sex/ethnicity CAC percentiles.',
    importantLimitations:
      'Observational primary-prevention cohort of asymptomatic individuals; results cannot be extrapolated to rule out acute coronary syndrome in symptomatic emergency patients.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-01',
  },
  // === PHASE 5D: INVASIVE HAEMODYNAMICS, PAC, SHOCK, REMOTE PA MONITORING, EXERCISE & CONSTRICTION STUDIES (+11 -> 69 TOTAL) ===
  {
    id: 'study-escape-2005',
    name: 'ESCAPE',
    fullTitle: 'Evaluation Study of Congestive Heart Failure and Pulmonary Artery Catheterization Effectiveness [Randomised Controlled Trial]',
    publicationYear: 2005,
    journal: 'JAMA',
    doi: '10.1001/jama.294.13.1625',
    officialUrl: 'https://doi.org/10.1001/jama.294.13.1625',
    categories: ['Heart failure', 'Haemodynamics and cardiac catheterisation'],
    studyPopulation:
      'Multicentre randomised controlled trial of 433 hospitalised patients with severe symptomatic recurrent acute decompensated HFrEF (LVEF ≤30%) without cardiogenic shock.',
    intervention: 'Therapy guided by clinical assessment plus pulmonary artery catheter (PAC) haemodynamic monitoring targeting PAWP ≤15 mmHg and RAP ≤8 mmHg.',
    comparator: 'Therapy guided by clinical assessment alone.',
    primaryOutcome: 'Days alive and out of the hospital during the first 6 months.',
    mainResults:
      'PAC-guided therapy did not increase days alive out of hospital (133 vs 135 days; HR 1.00; P=0.99) or reduce 6-month mortality (19% vs 17%), while in-hospital PAC-related adverse events were higher (21.9% vs 11.5%).',
    clinicalImplications:
      'Routine PAC insertion in uncomplicated acute decompensated heart failure does not improve survival; reserve invasive monitoring for refractory shock, uncertain filling/perfusion profile, or MCS/transplant evaluation.',
    importantLimitations:
      'Excluded patients with refractory cardiogenic shock or those in whom clinicians felt a PAC was urgently necessary; did not protocolise modern MCS or GDMT.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-02',
  },
  {
    id: 'study-pac-man-2005',
    name: 'PAC-Man',
    fullTitle: 'Assessment of the Clinical Effectiveness of Pulmonary Artery Catheters in Management of Patients in Intensive Care (PAC-Man) [Randomised Controlled Trial]',
    publicationYear: 2005,
    journal: 'The Lancet',
    doi: '10.1016/S0140-6736(05)67061-4',
    officialUrl: 'https://doi.org/10.1016/S0140-6736(05)67061-4',
    categories: ['Cardiac emergencies and critical care', 'Haemodynamics and cardiac catheterisation'],
    studyPopulation:
      'UK pragmatic multicentre randomised controlled trial of 1,041 general adult ICU patients across 65 hospitals judged by clinicians to require invasive haemodynamic monitoring.',
    intervention: 'Management with pulmonary artery catheter (PAC) insertion.',
    comparator: 'Management without a PAC (alternative cardiac output monitoring permitted in most centres).',
    primaryOutcome: 'Hospital all-cause mortality.',
    mainResults:
      'No difference in hospital mortality between PAC and control groups (68% vs 66%; adjusted HR 1.09, 95% CI 0.94–1.27; P=0.39); non-fatal PAC complications occurred in 9.5% of insertions.',
    clinicalImplications:
      'Demonstrates that haemodynamic monitoring alone does not improve clinical outcomes unless coupled with effective, protocolised therapeutic responses in selected populations.',
    importantLimitations:
      'General ICU population (sepsis, surgical, mixed shock) with no mandated PAC-driven treatment protocol and frequent alternative monitoring in the control arm.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-02',
  },
  {
    id: 'study-shock-1999',
    name: 'SHOCK Trial',
    fullTitle: 'Early Revascularization in Acute Myocardial Infarction Complicated by Cardiogenic Shock [Randomised Controlled Trial]',
    publicationYear: 1999,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJM199908263410901',
    officialUrl: 'https://doi.org/10.1056/NEJM199908263410901',
    categories: ['Acute coronary syndromes', 'Cardiac emergencies and critical care', 'Haemodynamics and cardiac catheterisation'],
    studyPopulation:
      'International multicentre randomised controlled trial of 302 patients with acute myocardial infarction complicated by cardiogenic shock due to predominant LV failure.',
    intervention: 'Emergency early revascularisation (PCI or CABG within 6 hours of randomisation).',
    comparator: 'Initial medical stabilisation (fibrinolysis, IABP, inotropes) with delayed revascularisation permitted ≥54 hours later.',
    primaryOutcome: '30-day all-cause mortality (key secondary: 6-month and 1-year survival).',
    mainResults:
      '30-day mortality did not reach statistical significance (46.7% vs 56.0%; P=0.11), but 6-month mortality was significantly lower with early revascularisation (50.3% vs 63.1%; P=0.027), with sustained 1-year and 6-year survival benefit.',
    clinicalImplications:
      'Foundational RCT establishing emergency coronary revascularisation as the cornerstone Class I survival intervention in AMI-related cardiogenic shock.',
    importantLimitations:
      'Conducted in the pre-drug-eluting stent and pre-modern radial/MCS era; subgroup attenuation seen in patients ≥75 years in the initial report.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-02',
  },
  {
    id: 'study-iabp-shock-ii-2012',
    name: 'IABP-SHOCK II',
    fullTitle: 'Intraaortic Balloon Support for Myocardial Infarction with Cardiogenic Shock [Randomised Controlled Trial]',
    publicationYear: 2012,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa1208410',
    officialUrl: 'https://doi.org/10.1056/NEJMoa1208410',
    categories: ['Cardiac emergencies and critical care', 'Acute coronary syndromes', 'Haemodynamics and cardiac catheterisation'],
    studyPopulation:
      'Multicentre German randomised open-label trial of 600 patients with AMI complicated by cardiogenic shock expected to undergo early revascularisation.',
    intervention: 'Routine intra-aortic balloon pump (IABP) counterpulsation plus optimal medical therapy.',
    comparator: 'No routine IABP (optimal medical therapy alone).',
    primaryOutcome: '30-day all-cause mortality.',
    mainResults:
      'Routine IABP did not reduce 30-day all-cause mortality (39.7% vs 41.3%; RR 0.96, 95% CI 0.79–1.17; P=0.69), nor 1-year or 6-year mortality, with no difference in time to haemodynamic stabilisation.',
    clinicalImplications:
      'Led ESC and ACC/AHA guidelines to downgrade routine IABP use in AMI cardiogenic shock without mechanical complications (ESC Class III).',
    importantLimitations:
      '10% crossover to IABP in control arm; enrolled AMI-CS without mechanical complications (does not apply to post-MI VSR or acute papillary muscle rupture).',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-02',
  },
  {
    id: 'study-ecls-shock-2023',
    name: 'ECLS-SHOCK',
    fullTitle: 'Extracorporeal Life Support in Infarct-Related Cardiogenic Shock [Randomised Controlled Trial]',
    publicationYear: 2023,
    journal: 'New England Journal of Medicine',
    doi: '10.1056/NEJMoa2307227',
    officialUrl: 'https://doi.org/10.1056/NEJMoa2307227',
    categories: ['Cardiac emergencies and critical care', 'Acute coronary syndromes', 'Haemodynamics and cardiac catheterisation'],
    studyPopulation:
      'Multicentre randomised controlled trial of 420 patients across 44 centres in Germany and Slovenia with AMI-related cardiogenic shock planned for early revascularisation.',
    intervention: 'Routine early veno-arterial extracorporeal life support (VA-ECMO / ECLS) plus usual medical care.',
    comparator: 'Usual medical care alone without routine early ECLS.',
    primaryOutcome: '30-day all-cause mortality.',
    mainResults:
      'Routine early ECLS did not reduce 30-day mortality (47.8% vs 49.0%; RR 0.98, 95% CI 0.80–1.19; P=0.81) and significantly increased moderate/severe bleeding (23.4% vs 9.6%; RR 2.44) and peripheral vascular complications (11.0% vs 3.8%; RR 2.86).',
    clinicalImplications:
      'Argues strongly against routine upfront VA-ECMO in unselected AMI cardiogenic shock, highlighting increased LV afterload and major vascular/bleeding morbidity.',
    importantLimitations:
      'High proportion (~78%) suffered pre-randomisation resuscitated cardiac arrest; active LV venting was performed in only a minority (~6%) of ECLS-treated patients.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-02',
  },
  {
    id: 'study-champion-2011',
    name: 'CHAMPION',
    fullTitle: 'Wireless Pulmonary Artery Haemodynamic Monitoring in Chronic Heart Failure [Randomised Controlled Trial]',
    publicationYear: 2011,
    journal: 'The Lancet',
    doi: '10.1016/S0140-6736(11)60101-3',
    officialUrl: 'https://doi.org/10.1016/S0140-6736(11)60101-3',
    categories: ['Heart failure', 'Haemodynamics and cardiac catheterisation'],
    studyPopulation:
      'Single-blind US multicentre randomised controlled trial of 550 NYHA class III heart failure patients (irrespective of LVEF) with a prior HF hospitalisation within 12 months.',
    intervention: 'Implantable wireless pulmonary artery pressure sensor (CardioMEMS) guiding proactive diuretic/vasodilator adjustments.',
    comparator: 'Implanted sensor with PA pressure readings masked from treating clinicians (standard clinical care).',
    primaryOutcome: 'Rate of heart failure-related hospitalisations over 6 months.',
    mainResults:
      'PA pressure-guided management reduced 6-month HF hospitalisations by 28% (0.32 vs 0.44 per patient; HR 0.72; P=0.0002) and by 37% over mean 15-month follow-up, with 98.6% freedom from device/system complications.',
    clinicalImplications:
      'Demonstrated that ambulatory PA pressure elevations precede overt clinical decompensation by days to weeks, enabling pre-emptive decongestive titration.',
    importantLimitations:
      'Conducted before widespread adoption of ARNI and SGLT2 inhibitors; nursing contact was more intensive in the treatment arm.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-02',
  },
  {
    id: 'study-guide-hf-2021',
    name: 'GUIDE-HF',
    fullTitle: 'Haemodynamic-Guided Management of Heart Failure (GUIDE-HF) [Randomised Controlled Trial]',
    publicationYear: 2021,
    journal: 'The Lancet',
    doi: '10.1016/S0140-6736(21)01754-2',
    officialUrl: 'https://doi.org/10.1016/S0140-6736(21)01754-2',
    categories: ['Heart failure', 'Haemodynamics and cardiac catheterisation'],
    studyPopulation:
      'North American multicentre single-blind randomised trial of 1,000 patients across NYHA class II–IV heart failure (any LVEF) with prior HF hospitalisation or elevated natriuretic peptides.',
    intervention: 'Wireless PA pressure-guided management (CardioMEMS) targeting individualised PA diastolic pressure goals.',
    comparator: 'Usual care with masked PA pressure transmissions.',
    primaryOutcome: 'Composite of all-cause mortality and total heart failure events (hospitalisations + urgent IV diuretic visits) at 12 months.',
    mainResults:
      'Overall primary composite endpoint was neutral (HR 0.88, 95% CI 0.74–1.05; P=0.16), whereas a pre-specified pre-COVID-19 impact analysis showed a significant 19% reduction driven by fewer HF hospitalisations (HR 0.81; P=0.049).',
    clinicalImplications:
      'Broadened understanding of ambulatory PA pressure monitoring across NYHA II–IV while underscoring neutral overall statistical significance during pandemic disruption.',
    importantLimitations:
      'Overall trial did not meet its primary endpoint; pre-COVID-19 positive result relies on sensitivity censoring for pandemic disruption.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-02',
  },
  {
    id: 'study-monitor-hf-2023',
    name: 'MONITOR-HF',
    fullTitle: 'Remote Haemodynamic Monitoring of Pulmonary Artery Pressures in Patients With Chronic Heart Failure (MONITOR-HF) [Randomised Controlled Trial]',
    publicationYear: 2023,
    journal: 'The Lancet',
    doi: '10.1016/S0140-6736(23)00923-6',
    officialUrl: 'https://doi.org/10.1016/S0140-6736(23)00923-6',
    categories: ['Heart failure', 'Haemodynamics and cardiac catheterisation'],
    studyPopulation:
      'Open-label European multicentre randomised controlled trial of 348 patients across 25 Dutch centres with chronic NYHA class III heart failure and prior HF hospitalisation on contemporary GDMT.',
    intervention: 'Implantable PA pressure monitoring (CardioMEMS-HF) plus standard care.',
    comparator: 'Standard heart failure care without sensor implantation.',
    primaryOutcome: 'Mean change in Kansas City Cardiomyopathy Questionnaire (KCCQ) overall summary score at 12 months.',
    mainResults:
      'PA pressure-guided care significantly improved 12-month KCCQ score (difference +7.13 points; P=0.013) and reduced total HF hospitalisations by 44% (HR 0.56, 95% CI 0.38–0.84; P=0.0053) on top of modern European GDMT.',
    clinicalImplications:
      'Confirmed clinical quality-of-life and HF hospitalisation benefits of ambulatory PA pressure monitoring in a modern European GDMT healthcare system.',
    importantLimitations:
      'Open-label design without sham sensor implantation in controls (potential placebo effect on patient-reported KCCQ outcome).',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-02',
  },
  {
    id: 'study-borlaug-2010-exercise-hfpef',
    name: 'Borlaug et al. (2010) Exercise HFpEF',
    fullTitle: 'Exercise Hemodynamics Enhances Diagnosis of Early Heart Failure With Preserved Ejection Fraction [Prospective Diagnostic Accuracy Study]',
    publicationYear: 2010,
    journal: 'Circulation: Heart Failure',
    doi: '10.1161/CIRCHEARTFAILURE.109.930701',
    officialUrl: 'https://doi.org/10.1161/CIRCHEARTFAILURE.109.930701',
    categories: ['Heart failure', 'Haemodynamics and cardiac catheterisation'],
    studyPopulation:
      'Prospective single-centre diagnostic cohort (not an RCT) of 55 euvolemic patients with exertional dyspnoea, LVEF >50%, normal resting BNP, and normal resting PAWP (<15 mmHg) undergoing supine exercise right heart catheterisation.',
    intervention: 'Invasive supine bicycle exercise right heart catheterisation measuring peak exercise PAWP (diagnostic threshold ≥25 mmHg).',
    comparator: 'Resting invasive haemodynamics and non-cardiac dyspnoea controls.',
    primaryOutcome: 'Peak exercise PAWP, mPAP, and haemodynamic reclassification of occult early HFpEF.',
    mainResults:
      '58% (32/55) of patients with normal resting PAWP developed marked exercise-induced PAWP elevation (≥25 mmHg; mean 32 ± 6 mmHg vs 13 ± 5 mmHg in non-cardiac dyspnoea, P<0.0001) despite normal resting pressures.',
    clinicalImplications:
      'Foundational diagnostic study establishing supine exercise PAWP ≥25 mmHg as a gold-standard invasive criterion for unmasking occult early HFpEF.',
    importantLimitations:
      'Single-centre referral cohort (Mayo Clinic) using supine cycle ergometry; supine PAWP thresholds cannot be extrapolated directly to upright exercise protocols.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-02',
  },
  {
    id: 'study-talreja-2008-constriction-sai',
    name: 'Talreja et al. (2008) Constrictive SAI',
    fullTitle: 'Constrictive Pericarditis in the Modern Era: Novel Criteria for Diagnosis in the Cardiac Catheterization Laboratory [Prospective Diagnostic Accuracy Study]',
    publicationYear: 2008,
    journal: 'Journal of the American College of Cardiology',
    doi: '10.1016/j.jacc.2007.09.039',
    officialUrl: 'https://doi.org/10.1016/j.jacc.2007.09.039',
    categories: ['Pericardial diseases and myocarditis', 'Haemodynamics and cardiac catheterisation', 'Cardiomyopathies'],
    studyPopulation:
      'Single-centre diagnostic validation study (not an RCT) of 100 consecutive patients undergoing high-fidelity simultaneous RV and LV catheterisation (59 surgically proven constrictive pericarditis vs 41 restrictive myocardial disease).',
    intervention: 'Dynamic respiratory Systolic Area Index (ratio of RV-to-LV systolic pressure-time area in inspiration vs expiration >1.1).',
    comparator: 'Traditional static criteria (LVEDP−RVEDP ≤5 mmHg, RVEDP/RVSP >1/3, dip-and-plateau, PASP <55 mmHg).',
    primaryOutcome: 'Sensitivity, specificity, and predictive accuracy differentiating constrictive pericarditis from restrictive cardiomyopathy.',
    mainResults:
      'Systolic Area Index >1.1 achieved 97% sensitivity and 100% specificity (98% overall predictive accuracy), vastly outperforming static diastolic equalisation criteria whose specificities ranged only 24%–71%.',
    clinicalImplications:
      'Demonstrated that dynamic respiratory ventricular interdependence (RV/LV systolic discordance) is far superior to static diastolic pressure equalisation or square-root sign alone.',
    importantLimitations:
      'Single tertiary referral centre using high-fidelity micromanometer catheters; requires adequate spontaneous respiratory effort and careful integration with echocardiography/CMR.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-02',
  },
  {
    id: 'study-sitbon-2005-vasoreactivity',
    name: 'Sitbon et al. (2005) IPAH Vasoreactivity',
    fullTitle: 'Long-Term Response to Calcium Channel Blockers in Idiopathic Pulmonary Arterial Hypertension [Retrospective Cohort Study]',
    publicationYear: 2005,
    journal: 'Circulation',
    doi: '10.1161/CIRCULATIONAHA.104.488486',
    officialUrl: 'https://doi.org/10.1161/CIRCULATIONAHA.104.488486',
    categories: ['Pulmonary hypertension', 'Haemodynamics and cardiac catheterisation'],
    studyPopulation:
      'Retrospective French national referral cohort (not an RCT) of 557 consecutive patients with idiopathic PAH undergoing acute pulmonary vasodilator testing (inhaled NO or IV epoprostenol).',
    intervention: 'High-dose calcium channel blocker therapy initiated in acute vasoreactivity responders.',
    comparator: 'Acute non-responders and acute responders who failed to sustain long-term clinical/haemodynamic response at 1 year.',
    primaryOutcome: 'Long-term CCB responsiveness (NYHA I/II with near-normal haemodynamics at ≥1 year) and long-term survival.',
    mainResults:
      'Only 12.6% (70/557) were acute responders and just 6.8% (38/557) remained true long-term CCB responders; long-term responders achieved 97% 5-year survival, defining the modern Sitbon acute criteria (mPAP fall ≥10 mmHg to ≤40 mmHg with unchanged/increased CO).',
    clinicalImplications:
      'Established the international ESC/ERS acute vasoreactivity criteria and proved that roughly half of acute responders fail long-term CCB monotherapy, mandating early repeat RHC reassessment.',
    importantLimitations:
      'Retrospective observational single-country referral cohort restricted to idiopathic PAH; results cannot be extrapolated to connective tissue disease, CHD, or Group 2–4 PH.',
    verificationStatus: 'verified',
    dateLastVerified: '2026-12-02',
  },
];

export const CARDIOLOGY_TRIALS_REGISTRY: readonly CardiologyTrialRecord[] = [
  ...RECENT_TRIALS,
  ...BASE_CARDIOLOGY_TRIALS_REGISTRY.map((t) => ({
    ...t,
    studyDesign: t.studyDesign ?? PRIOR_STUDY_DESIGN_MAP[t.id] ?? ('RCT (Superiority)' as CardiologyStudyDesign),
  })),
  ...CARDIOLOGY_TRIALS_PHASE6_PART_1,
  ...CARDIOLOGY_TRIALS_PHASE6_PART_2,
];

export const CARDIOLOGY_TRIAL_BY_ID: Record<string, CardiologyTrialRecord> =
  CARDIOLOGY_TRIALS_REGISTRY.reduce(
    (acc, t) => {
      acc[t.id] = t;
      return acc;
    },
    {} as Record<string, CardiologyTrialRecord>
  );
