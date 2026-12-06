import type { CardiologyTrialRecord } from '../types/cardiology.ts';

type Publication = Omit<CardiologyTrialRecord, 'publicationYear' | 'verificationStatus' | 'dateLastVerified' | 'officialUrl'>;
const publications: Publication[] = [
  {
    id: 'lpa-horizon-2026', name: 'Lp(a)HORIZON', fullTitle: 'Pelacarsen and Cardiovascular Outcomes in Patients with High Lipoprotein(a)',
    journal: 'NEJM', doi: '10.1056/NEJMoa2610159', categories: ['Preventive cardiology and dyslipidaemia'],
    studyPopulation: 'Adults with established cardiovascular disease and Lp(a) of at least 70 mg/dL.',
    intervention: 'Pelacarsen', comparator: 'Placebo',
    primaryOutcome: 'Cardiovascular death, nonfatal myocardial infarction or stroke, or urgent coronary revascularisation.',
    mainResults: 'Primary events occurred in 12.3% versus 12.1% (HR 1.02, 95% CI 0.90–1.15, P=0.76), despite substantial Lp(a) lowering.',
    clinicalImplications: 'The trial did not establish a cardiovascular outcome benefit for this regimen.',
    importantLimitations: 'The population had established cardiovascular disease. The result does not establish the effect of other Lp(a)-lowering treatments.',
  },
  {
    id: 'lpa-horizon-extended-2026', name: 'Lp(a)HORIZON extended analyses', fullTitle: 'Extended Analyses of Pelacarsen and Cardiovascular Outcomes in Patients with High Lipoprotein(a)',
    journal: 'NEJM Evidence', doi: '10.1056/EVIDe2600401', categories: ['Preventive cardiology and dyslipidaemia'],
    studyPopulation: 'Participants in Lp(a)HORIZON, including three-month landmark subsets.',
    intervention: 'Pelacarsen', comparator: 'Placebo',
    primaryOutcome: 'Secondary and landmark analyses of cardiovascular events by Lp(a) change or achieved level.',
    mainResults: 'The extended analyses did not identify an association between pelacarsen and lower event risk in the reported landmark groups.',
    clinicalImplications: 'Interpret these results alongside the neutral primary trial.',
    importantLimitations: 'Secondary analyses from the same trial are not independent confirmation. Achieved biomarker levels are post-randomisation measures.',
  },
  {
    id: 'librexia-acs-2026', name: 'LIBREXIA ACS', fullTitle: 'Milvexian with Antiplatelet Therapy after Acute Coronary Syndrome Event',
    journal: 'NEJM', doi: '10.1056/NEJMoa2608717', categories: ['Acute coronary syndromes', 'Cardiovascular pharmacology'],
    studyPopulation: 'Patients with a recent acute coronary syndrome receiving standard antiplatelet therapy.',
    intervention: 'Milvexian added within seven days of the acute event', comparator: 'Placebo plus standard antiplatelet therapy',
    primaryOutcome: 'Cardiovascular death, myocardial infarction or ischaemic stroke.',
    mainResults: 'At median 12.2 months, primary events occurred in 5.4% versus 5.1% (HR 1.05, 95% CI 0.91–1.21, P=0.50).',
    clinicalImplications: 'Adding milvexian to this post-ACS antiplatelet regimen did not improve the primary outcome.',
    importantLimitations: 'The result applies to the tested drug, timing and antiplatelet background.',
  },
  {
    id: 'acacia-hcm-2026', name: 'ACACIA-HCM', fullTitle: 'Aficamten for Symptomatic Nonobstructive Hypertrophic Cardiomyopathy',
    journal: 'NEJM', doi: '10.1056/NEJMoa2603021', categories: ['Cardiomyopathies'],
    studyPopulation: 'Adults with symptomatic nonobstructive hypertrophic cardiomyopathy.',
    intervention: 'Aficamten', comparator: 'Placebo',
    primaryOutcome: 'Change in peak oxygen uptake and KCCQ clinical summary score at 36 weeks.',
    mainResults: 'Between-group change favoured aficamten by 0.67 mL/kg/min for peak oxygen uptake (95% CI 0.22–1.11) and by 3.0 points for KCCQ-CSS (95% CI 0.5–5.5).',
    clinicalImplications: 'Exercise capacity and patient-reported health status improved at 36 weeks versus placebo.',
    importantLimitations: 'The endpoints do not establish a mortality benefit, and applicability depends on phenotype and treatment eligibility.',
  },
  {
    id: 'cardio-ttransform-2026', name: 'CARDIO-TTRansform', fullTitle: 'Eplontersen for Transthyretin Amyloid Cardiomyopathy',
    journal: 'NEJM', doi: '10.1056/NEJMoa2608510', categories: ['Heart failure', 'Cardiomyopathies'],
    studyPopulation: 'Patients with transthyretin amyloid cardiomyopathy.',
    intervention: 'Eplontersen', comparator: 'Placebo',
    primaryOutcome: 'Cardiovascular death and recurrent cardiovascular clinical events.',
    mainResults: 'The primary endpoint was not significantly reduced (rate ratio 0.89, 95% CI 0.73–1.09, P=0.28).',
    clinicalImplications: 'The overall trial did not establish a cardiovascular event reduction with eplontersen in this population.',
    importantLimitations: 'Subgroup observations by background stabiliser use are interpreted in the context of the neutral primary result.',
  },
];

export const RECENT_TRIALS: readonly CardiologyTrialRecord[] = publications.map((publication) => ({
  ...publication, publicationYear: 2026, officialUrl: 'https://doi.org/' + publication.doi, verificationStatus: 'verified', dateLastVerified: '2026-12-06',
}));
