import { compileSyndromesToEntities, lab, type CompactClinicalSyndrome } from './entityCompiler';

const U09C_SYNDROMES: CompactClinicalSyndrome[] = [
  {
    code: 'pd_18_eps_pleuro',
    bucketId: 'peritoneal_dialysis',
    topic: 'Peritoneal dialysis',
    title: 'Encapsulating Peritoneal Sclerosis (EPS) & Pleuroperitoneal Leak ("Sweet Hydrothorax")',
    guidelineIds: ['ispd_pd_prescribing_2020', 'ispd_peritonitis_2022'],
    pathophysiology:
      'Long-term exposure to bioincompatible high-glucose/GDP dialysate and recurrent peritonitis triggers mesothelial-to-mesenchymal transition and cocooning peritoneal fibrosis (EPS). Separate congenital diaphragmatic defects cause unidirectional right-sided pleuroperitoneal dialysate tracking.',
    kdigoRec:
      'Monitor long-vintage PD patients (>5 years) closely for progressive ultrafiltration failure, fast solute transport conversion, subacute bowel obstruction, and unexplained weight loss; transition PD early rather than persisting in refractory membrane failure.',
    euroUsRec:
      'ISPD and UKKA EPS guidance emphasise prompt CT abdomen confirmation (peritoneal calcification, bowel tethering, loculated ascites), PD cessation to HD, enteral/parenteral nutritional support, tamoxifen (+/- corticosteroids in active inflammatory phase), and specialist surgical enterolysis.',
    trials:
      'Dutch EPS Registry and Pan-Thames cohorts demonstrate most EPS cases manifest either after severe peritonitis or paradoxically within 12–24 months AFTER stopping PD and transferring to HD or transplantation.',
    generalPearl:
      'EPS classically presents AFTER PD cessation or kidney transplantation in long-vintage PD (>5 years) with fast transport and recurrent peritonitis.',
    items: [
      {
        kind: 'diagnostic',
        qType: 'Investigation interpretation',
        tag: 'CT Features & Post-Cessation Presentation of EPS',
        objective: 'Diagnose encapsulating peritoneal sclerosis using clinical trajectory and contrast CT abdominal signs.',
        stem: 'A 56-year-old man who completed 7 years on APD and transferred to haemodialysis 4 months ago following Staphylococcus aureus peritonitis presents with 6 weeks of progressive colicky abdominal pain, bilious vomiting, early satiety, and a 7 kg weight loss. Abdominal CT demonstrates thickened peritoneal membranes with mural calcification, tethered clustered small-bowel loops, and loculated fluid collections.',
        labs: [
          lab('CRP', '74 mg/L', '<5', 'High'),
          lab('Serum albumin', '25 g/L', '35–50', 'Low'),
          lab('CT abdomen', 'Peritoneal calcification + tethered central small bowel', 'Normal', 'Critical'),
        ],
        best: 'Encapsulating peritoneal sclerosis (EPS) triggered by long PD vintage and recent PD cessation',
        whyBest: 'The triad of long PD exposure (>5 years), intermittent subacute bowel obstruction/malnutrition emerging months after PD withdrawal, and CT peritoneal calcification with tethered bowel loops is diagnostic of EPS.',
        wrongs: [
          ['Acute bacterial peritonitis from a retained cuff', 'Bacterial peritonitis presents acutely with fever and cloudy dialysate rather than months-long fibro-obstructive CT tethering and mural calcification after PD cessation.'],
          ['Superior mesenteric artery ischaemia', 'SMA ischaemia causes acute severe pain out of proportion to exam and pneumatosis/vascular occlusion rather than calcified cocooning peritoneum enclosing tethered loops.'],
          ['Sclerosing mesenteritis unrelated to dialysis', 'Primary idiopathic sclerosing mesenteritis spares visceral peritoneal calcification and occurs independently of long-vintage bioincompatible dialysate exposure.'],
          ['Acute pancreatitis from hypertriglyceridaemia', 'Pancreatitis produces peripancreatic fat stranding and markedly raised amylase/lipase rather than calcified peritoneal cocooning.'],
        ],
        reasoning: 'Stopping PD removes the continuous dialysate "washout" of profibrotic cytokines (TGF-beta, fibrin), accelerating cocooning fibrosis around the small bowel.',
        pearl: 'CT hallmarks of EPS: peritoneal thickening, peritoneal calcification, bowel wall tethering/clustering, and loculated ascites.',
        takeHome: 'Suspect EPS in long-vintage (>5 yr) former or current PD patients developing insidious subacute bowel obstruction and malnutrition.',
      },
      {
        kind: 'guideline',
        qType: 'Guideline application',
        tag: 'EPS Medical, Nutritional & Surgical Management',
        objective: 'Prioritise multidisciplinary nutritional optimisation, PD cessation, anti-inflammatory/antifibrotic therapy, and specialist surgical timing in EPS.',
        stem: 'A 61-year-old woman still receiving CAPD (vintage 6.5 years, D/P creatinine rose from 0.62 to 0.89) is diagnosed with inflammatory-phase encapsulating peritoneal sclerosis with bloody ascites, weight loss, and recurrent sub-acute intestinal obstruction.',
        labs: [
          lab('D/P creatinine 4h', '0.89 (fast shift)', 'Baseline 0.62', 'High'),
          lab('BMI', '18.2 kg/m2 (unintentional -6 kg)', '18.5–24.9', 'Low'),
        ],
        best: 'Discontinue PD permanently (convert to haemodialysis), initiate aggressive nutritional support (enteral/TPN), and consider corticosteroids +/- tamoxifen alongside specialist EPS surgical referral',
        whyBest: 'Ongoing dialysate instillation fuels peritoneal inflammation and worsens bowel obstruction; early conversion to HD, nutritional rehabilitation (pre-op albumin optimisation), and anti-inflammatory steroids/tamoxifen form the ISPD/UKKA standard, reserving elective surgical peritonectomy/enterolysis for specialist centres.',
        wrongs: [
          ['Switch from CAPD to rapid high-volume APD cycler exchanges', 'Continuing peritoneal exchanges in established EPS drives ongoing mesothelial injury and risks catastrophic bowel perforation.'],
          ['Proceed directly to emergency laparoscopic adhesiolysis on day 1', 'Immediate surgery without nutritional optimisation or specialist EPS surgical expertise carries massive enterotomy and mortality rates.'],
          ['Give prophylactic intraperitoneal gentamicin indefinitely', 'EPS in this stage is a fibro-inflammatory cocooning process rather than bacterial infection, and aminoglycosides risk ototoxicity without arresting fibrosis.'],
          ['Add high-dose calcium-based phosphate binders to accelerate healing', 'Oral calcium binders neither treat peritoneal fibrosis nor relieve mechanical small-bowel tethering.'],
        ],
        reasoning: 'Because malnourished EPS patients have extreme operative mortality if perforated during unprepared laparotomy, parenteral nutrition and anti-inflammatory therapy come first alongside immediate cessation of PD.',
        pearl: 'Stop PD, feed the patient (TPN/enteral), give steroids +/- tamoxifen for active inflammation, and refer to a dedicated EPS surgical unit.',
        takeHome: 'Immediate PD cessation, aggressive nutritional support, and specialist EPS surgical referral—not emergency non-specialist laparotomy—maximise EPS survival.',
      },
      {
        kind: 'diagnostic',
        qType: 'Investigation interpretation',
        tag: 'Pleuroperitoneal Leak ("Sweet Hydrothorax") Diagnosis & Confirmation',
        objective: 'Identify a right-sided pleuroperitoneal dialysate leak by pleural fluid glucose gradient and nuclear scintigraphy.',
        stem: 'Three weeks after initiating CAPD with 2.27% glucose exchanges, a 49-year-old man develops progressive exertional dyspnoea and reduced dialysate drain volumes. Chest radiograph reveals a large isolated right-sided pleural effusion without pulmonary oedema, jugular venous distension, or pedal oedema. Pleural fluid analysis shows crystal-clear transudate with low protein and very high glucose.',
        labs: [
          lab('Pleural fluid glucose', '22.4 mmol/L', 'Simultaneous serum glucose 5.4 mmol/L', 'Critical'),
          lab('Pleural fluid LDH', '42 U/L (transudate)', 'Serum LDH 180 U/L', 'Normal'),
          lab('Pleural fluid protein', '8 g/L (acellular)', 'Low protein', 'Low'),
        ],
        best: 'Right-sided pleuroperitoneal dialysate leak confirmed by elevated pleural-to-serum glucose gradient (>2.8 mmol/L) or Tc-99m peritoneal scintigraphy',
        whyBest: 'Dialysate tracks upward via congenital right hemidiaphragmatic defects drawn by negative intrathoracic pressure, producing a classic right-sided "sweet hydrothorax" where pleural glucose exceeds simultaneous serum glucose markedly.',
        wrongs: [
          ['Sympathetic parapneumonic effusion from left lower lobe pneumonia', 'Parapneumonic effusions are exudative with high LDH, neutrophils, and markedly LOW pleural glucose (<3.3 mmol/L).'],
          ['Biventricular congestive heart failure from inadequate ultrafiltration', 'Heart failure causes bilateral effusions with raised JVP, peripheral oedema, and pleural glucose equal to serum glucose.'],
          ['Uraemic pleuritis secondary to inadequate CAPD urea clearance', 'Uraemic pleuritis produces a serosanguinous exudate with normal/equal glucose and often pleuritic chest pain or friction rub.'],
          ['Chylothorax from thoracic duct injury during neck line insertion', 'Chylothorax yields milky triglyceride-rich fluid (>1.24 mmol/L) rather than crystal-clear high-glucose transudate.'],
        ],
        reasoning: 'Because standard dialysate contains 75–214 mmol/L glucose and near-zero protein, pleural-to-serum glucose >1.0–2.8 mmol/L (and absence of bilirubin/elevated WBC) immediately distinguishes PD hydrothorax from all cardiac or infective effusions.',
        pearl: '88% of PD pleuroperitoneal leaks occur on the RIGHT side (left hemidiaphragm is cushioned by heart/pericardium).',
        takeHome: 'Isolated right-sided transudative effusion with pleural glucose much higher than serum glucose on PD = pleuroperitoneal leak; suspend PD and consider VATS diaphragmatic repair or transition to HD.',
      },
    ],
  },
];

export const U09C_BLUEPRINTS = compileSyndromesToEntities(U09C_SYNDROMES);
