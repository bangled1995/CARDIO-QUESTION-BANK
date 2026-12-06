import { compileOntologyUnits, f4, type OntologyDiseaseUnit } from './ontologyCompiler';

const U13_UNITS: OntologyDiseaseUnit[] = [
  {
    code: 'elec_13',
    bucketId: 'electrolytes_acid_base',
    topic: 'Electrolyte disorders',
    syndromeTitle: 'Renal Magnesium Handling — Familial Hypomagnesaemia with Hypercalciuria & Nephrocalcinosis (CLDN16/19), TRPM6, EGF/Cetuximab & Hypermagnesaemia Rescue',
    guidelineIds: ['kdigo_ckd_2024'],
    pathophysiology:
      'Unlike Na+/Ca2+ (~65% proximal), only 15–20% of filtered Mg2+ is reabsorbed proximally while ~65–70% is reabsorbed paracellularly in the thick ascending limb (via claudin-16/19 tight junctions driven by lumen-positive ROMK/NKCC2 voltage) and 5–10% transcellularly in the DCT via apical TRPM6 (regulated by basolateral EGF!).',
    kdigoRec:
      'Calculate Fractional Excretion of Magnesium: FEMg = [(UMg × SCr) / (0.7 × SMg × UCr)] × 100 (multiplying serum Mg by 0.7 because 30% of plasma Mg2+ is albumin-bound!); FEMg >2–4% during hypomagnesaemia proves renal Mg2+ wasting (vs <2% in PPI/GI loss!).',
    euroUsRec:
      'Recognise anti-EGFR monoclonal antibodies (cetuximab, panitumumab), cisplatin, calcineurin inhibitors, aminoglycosides, pentamidine, and amphotericin as major acquired DCT/TAL renal Mg2+-wasters (FEMg >4%), whereas proton-pump inhibitors block INTESTINAL TRPM6/7 (FEMg <1%!).',
    trialEvidence:
      'Biallelic CLDN19 mutations uniquely pair TAL renal Mg2+/Ca2+ wasting + progressive nephrocalcinotic ESKD with severe ocular macular coloboma / high myopia!',
    facets: [
      f4(
        'diag',
        'Fractional Excretion of Magnesium (0.7 Ultrafilterable Factor!) Separating PPI Malabsorption from Cetuximab/Cisplatin Renal Wasting',
        'compares two patients with symptomatic hypomagnesaemia (serum Mg2+ 0.44 mmol/L): Patient A takes long-term omeprazole and has FEMg 0.4%, whereas Patient B receives cetuximab (anti-EGFR mAb) for colorectal cancer and has FEMg 9.2%.',
        [
          ['FEMg formula factor', '0.7 × Serum Mg2+ in denominator (30% albumin-bound!)', 'FEMg >2–4% = renal loss', 'Normal'],
          ['Patient A vs Patient B FEMg', '0.4% (intestinal TRPM6 block) vs 9.2% (renal DCT EGF-TRPM6 block)', 'Distinct', 'High'],
        ],
        'Why is FEMg <1% on omeprazole vs >4% on cetuximab, and why does oral magnesium fail PPI-induced hypomagnesaemia unless the PPI is stopped?',
        'PPIs raise luminal pH inhibiting INTESTINAL TRPM6/7 active Mg2+ channels (healthy kidneys conserve urine Mg2+ to FEMg <1%; stop PPI / switch to famotidine H2-blocker or add oral inulin prebiotic!), whereas cetuximab blocks basolateral EGFR signalling required to traffic TRPM6 to the apical DCT membrane causing severe RENAL Mg2+ wasting (FEMg >4%)',
        'High-dose oral Mg2+ alone poorly overcomes PPI TRPM6 blockade until the PPI is deprescribed (resolves within 1–2 weeks of switching to famotidine).',
        'elec_diag',
        'FEMg (using 0.7 × Serum Mg) is <1–2% in PPI-induced intestinal TRPM6 malabsorption (stop PPI!) vs >4% in renal DCT/TAL Mg2+ wasting (cetuximab EGFR block, cisplatin, CNIs, aminoglycosides).'
      ),
      f4(
        'mech',
        'Familial Hypomagnesaemia with Hypercalciuria & Nephrocalcinosis (FHHNC — Claudin-16 & Ocular Claudin-19)',
        '11-year-old boy (normal K+ and normal HCO3- — NOT alkalotic like Bartter/Gitelman!) presents with seizures (Mg2+ 0.39 mmol/L), massive hypercalciuria, dense bilateral medullary nephrocalcinosis, CKD (eGFR 42 mL/min/1.73 m²), AND bilateral macular colobomata / severe myopia.',
        [
          ['Acid-base & K+', 'Normal HCO3- & normal K+ (distinguishes CLDN16/19 from Bartter/Gitelman!)', 'Non-alkalotic', 'Normal'],
          ['Ocular triad', 'Macular coloboma + severe myopia = CLDN19 (Claudin-19 in TAL tight junctions + retinal pigment epithelium)', 'Pathognomonic', 'Critical'],
        ],
        'What paracellular tight-junction defect causes non-alkalotic hypomagnesaemia, severe nephrocalcinosis, progressive ESKD, and macular coloboma?',
        'Autosomal recessive Familial Hypomagnesaemia with Hypercalciuria and Nephrocalcinosis (FHHNC Type 2: CLDN19; Type 1 without eye defects: CLDN16), abolishing cation-selective paracellular Ca2+/Mg2+ permeability in the thick ascending limb without disrupting NKCC2 NaCl transport',
        'Unlike benign Gitelman syndrome, CLDN16/19 FHHNC frequently progresses to ESKD in adolescence/young adulthood and is completely cured by kidney transplantation.',
        'elec_mech',
        'Hypomagnesaemia + hypercalciuria + severe nephrocalcinosis + progressive CKD WITHOUT metabolic alkalosis = CLDN16/CLDN19 FHHNC (CLDN19 adds macular coloboma/severe myopia).'
      ),
      f4(
        'guide',
        'Life-Threatening Hypermagnesaemia (>3.5–5.0 mmol/L) — Loss of Patellar Reflexes, Heart Block & Immediate Antidote',
        'with CKD G4 (eGFR 19 mL/min/1.73 m²) takes daily magnesium-hydroxide cathartic laxatives (or pre-eclamptic woman on IV MgSO4 developing oliguric AKI) and becomes flushed, hypotensive (82/46 mmHg), somnolent, with ABSENT deep tendon patellar reflexes, respiratory depression, and complete heart block; serum Mg2+ is 5.4 mmol/L.',
        [
          ['Earliest bedside warning sign', 'Loss of patellar deep-tendon reflexes (at Mg2+ ~2.5–3.5 mmol/L, BEFORE respiratory/cardiac arrest at >5 mmol/L!)', 'Present', 'Critical'],
          ['Immediate physiological antagonist', 'Intravenous CALCIUM gluconate / chloride!', 'Antagonises neuromuscular/cardiac Mg2+ block', 'Normal'],
        ],
        'What is the immediate life-saving intravenous antidote while preparing urgent haemodialysis in severe renal hypermagnesaemia?',
        'Administer immediate intravenous calcium (30 mL 10% calcium gluconate or 10 mL 10% calcium chloride) to directly antagonise Mg2+ blockade of presynaptic neuromuscular acetylcholine release and cardiac L-type Ca2+ channels, secure airway/ventilation, stop all Mg2+ sources, and initiate urgent haemodialysis (or IV saline + loop diuretic if GFR intact)',
        'Loss of patellar reflexes (~3.0 mmol/L) precedes respiratory muscle paralysis (~4.5–5.0 mmol/L) and asystole (>6–7 mmol/L); CKD patients must strictly avoid Mg-containing antacids/enemas/laxatives.',
        'elec_guide',
        'Loss of patellar reflexes is the key clinical sentinel of hypermagnesaemia (~3 mmol/L); treat severe cardiorespiratory toxicity immediately with IV calcium gluconate + urgent haemodialysis in AKI/CKD.'
      ),
      f4(
        'comp',
        'Torsades de Pointes Polymorphic VT — Why IV Magnesium Sulfate Works Even When Serum Magnesium Is Normal',
        'taking sotalol and erythromycin in CKD develops pause-dependent polymorphic ventricular tachycardia twisting around the isoelectric baseline (Torsades de Pointes; baseline QTc 545 ms); serum K+ is 3.7 mmol/L and serum Mg2+ is 0.88 mmol/L (normal).',
        [
          ['Rhythm', 'Polymorphic VT with baseline QTc prolongation (Torsades de Pointes)', 'Sinus', 'Critical'],
        ],
        'What is the first-line antiarrhythmic bolus for haemodynamically stable/recurrent Torsades de Pointes regardless of baseline serum Mg2+?',
        'Intravenous Magnesium Sulfate 2 g (8 mmol) over 10–15 minutes (blocks L-type Ca2+ inward current driving early afterdepolarisations even when serum Mg2+ is normal!), alongside stopping QT-prolonging drugs, repleting K+ to 4.5–5.0 mmol/L, and overdrive pacing/isoprenaline if bradycardic pauses persist',
        'Never give class III antiarrhythmics (amiodarone/sotalol) for Torsades—they prolong QTc further!',
        'elec_comp',
        'IV Magnesium Sulfate 2 g is first-line therapy for Torsades de Pointes even when baseline serum Mg2+ is normal (suppresses L-type Ca2+ early afterdepolarisations).'
      ),
    ],
  },
  {
    code: 'elec_14',
    bucketId: 'electrolytes_acid_base',
    topic: 'Electrolyte disorders',
    syndromeTitle: 'Phosphate Homeostasis Disorders — Acute Refeeding Hypophosphataemia, Rhabdomyolysis/TLS Hyperphosphataemia, Pseudohyperphosphataemia (Liposomal Amphotericin / Paraprotein) & Hereditary Rickets (XLH Burosumab)',
    guidelineIds: ['kdigo_mbd_2017'],
    pathophysiology:
      'Severe hypophosphataemia (<0.32 mmol/L / <1.0 mg/dL) depletes erythrocyte 2,3-BPG (left-shifting HbO2 dissociation → tissue hypoxia) AND cellular ATP (causing diaphragmatic ventilator-weaning failure, rhabdomyolysis, myocardial stunning, and spherocytic haemolysis).',
    kdigoRec:
      'Assess tubular phosphate handling via TmP/GFR (renal tubular maximum phosphate reabsorption per GFR): LOW TmP/GFR during hypophosphataemia proves renal proximal NaPi-2a/2c wasting (PTH or FGF23 excess or Fanconi), whereas HIGH TmP/GFR indicates GI malabsorption/phosphate-binder overuse or intracellular refeeding/alkalotic shift.',
    euroUsRec:
      'In X-linked hypophosphataemia (PHEX loss-of-function → excess osteocyte FGF23), targeted anti-FGF23 monoclonal antibody BUROSUMAB (UX023 RCTs) outperforms conventional multiple-daily oral phosphate + calcitriol (which triggers secondary/tertiary hyperparathyroidism and nephrocalcinosis!).',
    trialEvidence:
      'Insogna / Imel NEJM trials proved burosumab normalises fasting serum phosphate, heals rickets/osteomalacia fractures, and avoids nephrocalcinosis in XLH without exogenous phosphate loads.',
    facets: [
      f4(
        'diag',
        'Refeeding Syndrome Severe Hypophosphataemia (<0.30 mmol/L) — Diaphragmatic Failure, Haemolysis & Rhabdomyolysis',
        'severely malnourished anorexia nervosa patient (BMI 13.8 kg/m²) started rapidly on 2,200 kcal/day carbohydrate-rich nasogastric feeding develops acute respiratory muscle weakness on Day 3, rising CK (6,800 U/L), confusion, serum PO4 0.21 mmol/L, K+ 2.7 mmol/L, Mg2+ 0.49 mmol/L, and peripheral oedema.',
        [
          ['Serum phosphate', '0.21 mmol/L (<0.32 mmol/L life-threatening ATP & 2,3-BPG depletion!)', '0.80–1.50', 'Critical'],
        ],
        'What triggered this triad of hypophosphataemia, hypokalaemia, and hypomagnesaemia, and how is it prevented/rescued?',
        'Carbohydrate-stimulated insulin surge driving massive intracellular uptake of PO4, K+, Mg2+, and thiamine for ATP/glycogen synthesis plus insulin-mediated renal Na+ retention — give IV THIAMINE first, slow caloric refeeding to 10 kcal/kg/day initially, and administer cautious intravenous sodium/potassium phosphate (over 6–12h, checking Ca2+ closely!) + K+ + Mg2+',
        'Paradoxically, severe hypophosphataemia (<0.32 mmol/L) CAUSES acute rhabdomyolysis—which can transiently mask the underlying PO4 deficit as lysed muscle leaks intracellular phosphate!',
        'elec_diag',
        'Severe refeeding hypophosphataemia (<0.32 mmol/L) causes ATP/2,3-BPG depletion (diaphragmatic respiratory failure, rhabdomyolysis, haemolysis, cardiomyopathy); prevent with IV thiamine + slow 10 kcal/kg/d feeds + proactive PO4/K+/Mg2+.'
      ),
      f4(
        'mech',
        'X-Linked Hypophosphataemic Rickets (PHEX → FGF23) & Why Conventional Oral Phosphate Causes Tertiary Hyperparathyroidism vs Burosumab',
        '26-year-old with childhood bowed legs, dental abscesses, enthesopathy, pathogenic PHEX variant, normal serum Ca2+ (2.32 mmol/L), low serum PO4 (0.49 mmol/L), low TmP/GFR, inappropriately low-normal 1,25(OH)2D, and high intact FGF23 developed parathyroid hyperplasia and nephrocalcinosis after 15 years of 4×-daily oral phosphate + calcitriol.',
        [
          ['Genetic defect', 'X-linked dominant PHEX loss-of-function → unchecked osteocyte FGF23 transcription', 'XLH', 'High'],
          ['Targeted biologic', 'Subcutaneous Burosumab (human anti-FGF23 IgG1 mAb)', 'Normalises TmP/GFR & 1,25(OH)2D!', 'Normal'],
        ],
        'Why did legacy oral phosphate pulses cause autonomous hyperparathyroidism and nephrocalcinosis in XLH, and how does burosumab solve the root pathophysiology?',
        'Repeated oral phosphate boluses transiently chelate ionised Ca2+ and directly stimulate parathyroid PTH + osteocyte FGF23 (while calcitriol drives hypercalciuric nephrocalcinosis); subcutaneous anti-FGF23 BUROSUMAB neutralises excess FGF23 directly (must STOP all oral phosphate and calcitriol ≥1 week before starting burosumab to avoid hyperphosphataemia!)',
        'Critical prescribing safety rule: co-administering oral phosphate or active vitamin D alongside burosumab is strictly CONTRAINDICATED due to severe hyperphosphataemia and ectopic calcification!',
        'elec_mech',
        'Burosumab (anti-FGF23 mAb) treats PHEX X-linked hypophosphataemia by restoring proximal NaPi-2a/2c and endogenous calcitriol; stop all oral phosphate and calcitriol ≥1 week before starting burosumab!'
      ),
      f4(
        'guide',
        'Acute Respiratory Alkalosis Causing Profound Benign Transcellular Hypophosphataemia Without Total-Body Deficit',
        'anxious 24-year-old presenting with acute panic-induced hyperventilation (arterial pH 7.58, PaCO2 2.6 kPa [19 mmHg], HCO3- 19 mmol/L, normal nutrition) has serum phosphate unexpectedly reported at 0.34 mmol/L with urine phosphate <1 mmol/L.',
        [
          ['Arterial pH & PaCO2', '7.58 & 19 mmHg (acute respiratory alkalosis activates phosphofructokinase!)', '7.40 & 40', 'High'],
        ],
        'Why does acute respiratory alkalosis drop serum phosphate more dramatically than equimolar metabolic alkalosis, and is aggressive IV phosphate required?',
        'CO2 diffuses freely across cell membranes, acutely raising INTRACELLULAR pH and activating rate-limiting glycolytic enzyme phosphofructokinase (PFK), which traps circulating inorganic phosphate inside sugar-phosphates — purely transcellular shift with normal total-body PO4 that resolves spontaneously as breathing calms WITHOUT risky IV phosphate infusion!',
        'Infusing rapid IV phosphate into benign hyperventilatory hypophosphataemia causes severe iatrogenic hypocalcaemic tetany once PaCO2 normalises!',
        'elec_guide',
        'Acute respiratory alkalosis raises intracellular pH, activating phosphofructokinase and shifting PO4 into glycolysis—resolves spontaneously without IV phosphate once hyperventilation settles.'
      ),
      f4(
        'comp',
        'Spurious Pseudohyperphosphataemia — Liposomal Amphotericin B & Multiple Myeloma Paraprotein Assay Interference',
        'with normal kidney function (eGFR 92 mL/min/1.73 m², normal serum Ca2+ 2.38 mmol/L, normal PTH 3.8 pmol/L, no tissue lysis) receiving high-dose LIPOSOMAL amphotericin B (AmBisome; or having IgG Waldenström/myeloma paraprotein) has isolated asymptomatic serum phosphate reported at 3.45 mmol/L!',
        [
          ['Clinical clue', 'Extreme "hyperphosphataemia" (3.45 mmol/L) with NORMAL eGFR, NORMAL Ca2+, and NORMAL PTH!', 'Assay artefact!', 'High'],
        ],
        'What analytical interference causes isolated asymptomatic "hyperphosphataemia" with normal GFR and normal calcium/PTH?',
        'Pseudohyperphosphataemia: acidic phosphomolybdate spectrophotometric reagents precipitate paraproteins (turbidity) or hydrolyse phosphatidylcholine bilayers of circulating liposomal amphotericin B — confirm normal true phosphate via protein-free ultrafiltration and NEVER administer dangerous phosphate binders/dialysis (which precipitate profound true hypophosphataemia!)',
        'Treating pseudohyperphosphataemia on liposomal amphotericin (which actually wastes K+/Mg2+!) causes severe true hypophosphataemia.',
        'elec_comp',
        'Isolated asymptomatic high serum phosphate with normal eGFR, normal Ca2+, and normal PTH in myeloma or liposomal amphotericin B = pseudohyperphosphataemia (phosphomolybdate turbidity/lipid hydrolysis); do NOT treat!'
      ),
    ],
  },
  {
    code: 'elec_15',
    bucketId: 'electrolytes_acid_base',
    topic: 'Acid-base disorders',
    syndromeTitle: 'Respiratory Acid-Base Integration & Chronic Compensation Equations — Acute vs Chronic Respiratory Acidosis/Alkalosis, Salicylate Mixed Disorder & Cirrhosis Hyperventilation',
    guidelineIds: ['kdigo_ckd_2024'],
    pathophysiology:
      'Renal compensation for respiratory disorders takes 3–5 days to reach steady state: per 10 mmHg (1.33 kPa) PaCO2 rise above 40, HCO3- rises by +1 mmol/L ACUTELY (intracellular buffering) vs +3.5–4.0 mmol/L CHRONICALLY; per 10 mmHg PaCO2 fall below 40, HCO3- falls by -2 mmol/L ACUTELY vs -4 to -5 mmol/L CHRONICALLY.',
    kdigoRec:
      'Compare measured HCO3- against acute vs chronic respiratory compensation bounds to detect superimposed metabolic acidosis or metabolic alkalosis instantly.',
    euroUsRec:
      'Recognise classic primary respiratory alkalosis + primary HAGMA pairs: (1) Salicylate toxicity (direct medullary respiratory-centre stimulation + uncoupled oxidative phosphorylation HAGMA!), (2) Early Gram-negative sepsis, and (3) Decompensated cirrhosis + HRS/lactic acidosis.',
    trialEvidence:
      'Chronic respiratory alkalosis uniquely represents the ONLY simple acid-base disorder whose renal compensation can bring arterial pH almost completely back to 7.40 (after 1–2 weeks at high altitude)!',
    facets: [
      f4(
        'diag',
        'Differentiating Pure Acute, Pure Chronic, and Acute-on-Chronic Respiratory Acidosis by Expected ΔHCO3-',
        'COPD patient presents drowsy with arterial pH 7.24, PaCO2 80 mmHg (10.7 kPa; ΔPaCO2 = +40 mmHg above 40), and arterial HCO3- 33 mmol/L (ΔHCO3- = +9 mmol/L above 24).',
        [
          ['Expected pure ACUTE HCO3- (+1 per 10 mmHg)', '24 + 4 = 28 mmol/L', 'Too low', 'Normal'],
          ['Expected pure CHRONIC HCO3- (+3.5–4 per 10 mmHg)', '24 + 14–16 = 38–40 mmol/L', 'Too high', 'Normal'],
        ],
        'Because measured HCO3- (33 mmol/L) sits squarely BETWEEN pure acute (28) and pure chronic (38–40) bounds at PaCO2 80 mmHg, what diagnosis is established?',
        'Acute-on-chronic respiratory acidosis (e.g. baseline chronic PaCO2 ~60 mmHg with baseline HCO3- ~31 mmol/L suffering an acute infective exacerbation jumping PaCO2 to 80 mmHg, OR chronic hypercapnia with superimposed mild metabolic acidosis)',
        'Mastering the 1-4-2-5 rule (Acute Resp Acid +1, Chronic Resp Acid +4; Acute Resp Alk -2, Chronic Resp Alk -5 per 10 mmHg ΔPaCO2) solves every respiratory compensation vignette in seconds!',
        'elec_diag',
        'Respiratory compensation 1-4-2-5 rule per 10 mmHg ΔPaCO2: Acute Resp Acidosis +1, Chronic +3.5–4; Acute Resp Alkalosis -2, Chronic -4 to -5; intermediate HCO3- (33 at PaCO2 80) = acute-on-chronic respiratory acidosis.'
      ),
      f4(
        'mech',
        'Adult Salicylate Poisoning — Primary Respiratory Alkalosis PLUS Primary High-Anion-Gap Metabolic Acidosis',
        '29-year-old presents with tinnitus, tachypnoea (RR 30/min), diaphoresis, normal oxygenation, arterial pH 7.43, PaCO2 21 mmHg (2.8 kPa), Na+ 140, Cl- 102, HCO3- 14 mmol/L (Anion Gap = 24 mmol/L!).',
        [
          ['Winter’s formula check at HCO3- 14', 'Expected PaCO2 = (1.5 × 14) + 8 = 29 ± 2 mmHg (actual 21 mmHg is MUCH LOWER → concurrent Primary Respiratory Alkalosis!)', '27–31 mmHg', 'Critical'],
          ['Anion Gap', '24 mmol/L (Primary HAGMA!)', '8–12', 'Critical'],
        ],
        'What classic toxin produces a near-normal pH (7.43) masking simultaneous Primary Respiratory Alkalosis AND Primary High-Anion-Gap Metabolic Acidosis, and why must intubation sedative apnoea be avoided?',
        'Adult salicylate (aspirin) poisoning (medullary respiratory centre stimulation + uncoupling of mitochondrial oxidative phosphorylation accumulating lactate/ketoacids/salicylate); AVOID routine intubation unless unavoidable because sedative/paralytic apnoea abolishes hyperventilation, crashing pH from 7.43 to <7.05 in 60 seconds and driving non-ionised salicylate straight into the brain (lethal cerebral oedema)!',
        'If intubation becomes strictly unavoidable in salicylate toxicity, give IV sodium bicarbonate bolus FIRST and match high minute ventilation (~20–30 L/min) immediately while starting emergency intermittent haemodialysis!',
        'elec_mech',
        'Tinnitus + near-normal pH + PaCO2 below Winter’s formula + HAGMA = adult salicylate toxicity; avoid apnoeic intubation (crashes pH → lethal CNS salicylate entry) and alkalinise blood/urine with IV NaHCO3- + urgent HD.'
      ),
      f4(
        'guide',
        'Alveolar-Arterial (A-a) Oxygen Gradient Separating Central/Neuromuscular Hypoventilation from Intrinsic Lung Disease',
        'brought in bradypnoeic (RR 7/min) on room air (FiO2 0.21, sea level) has arterial pH 7.18, PaCO2 76 mmHg (10.1 kPa), PaO2 54 mmHg (7.2 kPa), and HCO3- 28 mmol/L; calculated Alveolar PO2 = 150 - (76 / 0.8) = 55 mmHg, giving an A-a O2 gradient of JUST 1 mmHg (completely normal <15 mmHg!).',
        [
          ['Calculated A-a O2 gradient', '55 - 54 = 1 mmHg (normal = Age/4 + 4)', '<15 mmHg', 'Normal'],
        ],
        'What does severe hypoxaemia (PaO2 54 mmHg) with a completely NORMAL A-a oxygen gradient prove?',
        'Pure extrapulmonary alveolar hypoventilation with structurally normal gas-exchanging lungs (e.g. opioid/benzodiazepine/baclofen overdose, brainstem lesion, Guillain-Barré/myasthenia crisis) rather than pneumonia, pulmonary oedema, or PE (all of which widen the A-a gradient >20–30 mmHg)',
        'In advanced CKD, remember oral BACLOFEN accumulation is a notorious mimic of brainstem coma with pure normal-A-a-gradient hypercapnic hypoventilation cured rapidly by urgent haemodialysis!',
        'elec_guide',
        'Hypoxaemia + hypercapnia with a NORMAL A-a oxygen gradient (<15 mmHg) proves pure central/neuromuscular hypoventilation (opioids, renal baclofen toxicity, myasthenia) with normal alveolar-capillary gas exchange.'
      ),
      f4(
        'comp',
        'Acetazolamide Prophylaxis for High-Altitude Acute Mountain Sickness — Physiological Mechanism',
        'nephrologist trekking rapidly to 4,200 metres takes prophylactic low-dose acetazolamide 125 mg BD and develops mild finger paraesthesiae, urine pH 7.8, serum HCO3- 19 mmol/L, Cl- 110 mmol/L, and brisk nocturnal ventilation without headache or pulmonary oedema.',
        [
          ['Induced renal state', 'Mild proximal RTA (bicarbonaturia → mild hyperchloraemic NAGMA)', 'Intended!', 'Normal'],
        ],
        'How does inducing a mild proximal renal tubular acidosis with acetazolamide accelerate high-altitude acclimatisation?',
        'Hypobaric hypoxia initially drives hyperventilatory respiratory alkalosis which brakes medullary chemoreceptors (causing periodic nocturnal apnoea); acetazolamide induces renal bicarbonaturia (lowering plasma/CSF pH), releasing the alkalotic brake on central chemoreceptors to sustain protective ventilation and oxygenation days ahead of slow spontaneous renal compensation!',
        'Elegant physiological application of proximal carbonic anhydrase inhibition.',
        'elec_comp',
        'Acetazolamide prevents acute mountain sickness by inducing proximal bicarbonaturia (mild NAGMA), offsetting hypoxic respiratory alkalosis so central chemoreceptors sustain ventilation.'
      ),
    ],
  },
  {
    code: 'elec_16',
    bucketId: 'electrolytes_acid_base',
    topic: 'Electrolyte disorders',
    syndromeTitle: 'Drug-Induced Electrolyte & Acid-Base Syndromes — Topiramate (Mixed Proximal/Distal RTA + Calcium Phosphate Stones), Ifosfamide, Cisplatin, Amphotericin B & Trimethoprim/Pentamidine',
    guidelineIds: ['kdigo_ckd_2024'],
    pathophysiology:
      'Specific nephrotoxic/neurologic drugs selectively disable single nephron segments: topiramate/zonisamide inhibit CA-II/IV (alkaline urine + hypocitraturia → calcium-phosphate stones!), amphotericin B forms cholesterol membrane pores in collecting ducts (distal RTA + K+/Mg2+ leak + nephrogenic DI), ifosfamide destroys proximal S1–S3 mitochondria (Fanconi), and pentamidine/trimethoprim block apical ENaC.',
    kdigoRec:
      'Audit medication charts systematically in every unexplained electrolyte or acid-base consultation before ordering genetic tubulopathy panels.',
    euroUsRec:
      'Monitor serum bicarbonate, urinary citrate, and nephrolithiasis symptoms in patients prescribed topiramate or acetazolamide (risk of radiolucent/radiopaque brushite/apatite CALCIUM PHOSPHATE stones!).',
    trialEvidence:
      'Clinical toxicology studies establish high-dose isotonic saline + KCl/MgSO4 hydration ("saline loading") significantly attenuates amphotericin B and cisplatin tubulotoxicity.',
    facets: [
      f4(
        'diag',
        'Topiramate-Induced Carbonic Anhydrase Inhibition — Normal-Anion-Gap Acidosis, Hypocitraturia & Calcium Phosphate Stones',
        '33-year-old woman started 8 months ago on topiramate 100 mg BD for migraine prophylaxis presents with right ureteric colic from a 7 mm radiopaque stone, serum Na+ 140, K+ 3.3, Cl- 113, HCO3- 16 mmol/L, persistently alkaline urine pH 7.2, and profoundly low 24-hour urinary citrate (0.3 mmol/day).',
        [
          ['Urine pH & Citrate', 'pH 7.2 (alkaline!) & extreme hypocitraturia (0.3 mmol/d)', 'Promotes CaPO4 precipitation!', 'Critical'],
        ],
        'What exact stone composition and tubular mechanism are caused by topiramate (or acetazolamide)?',
        'Mixed proximal and distal carbonic anhydrase (CA-II/CA-IV) inhibition causing hyperchloraemic NAGMA (stimulating proximal tubular citrate reabsorption → profound hypocitraturia) PLUS alkaline urine pH >7.0 (shifting monohydrogen/dihydrogen phosphate to precipitate CALCIUM PHOSPHATE [apatite/brushite] stones!) — stop/switch topiramate or prescribe cautious potassium citrate monitoring urine pH',
        'Unlike uric acid stones (acidic urine pH <5.5), carbonic anhydrase inhibitors and Distal Type 1 RTA form CALCIUM PHOSPHATE stones because urine pH is persistently >6.5–7.0 alongside hypocitraturia!',
        'elec_diag',
        'Topiramate and acetazolamide inhibit renal carbonic anhydrase, causing NAGMA + extreme hypocitraturia + alkaline urine pH >7.0 → CALCIUM PHOSPHATE nephrolithiasis.'
      ),
      f4(
        'mech',
        'Amphotericin B Deoxycholate — Collecting Duct Sterol Pore Formation ("Back-Leak" Distal RTA + Hypokalaemia + Hypomagnesaemia + Nephrogenic DI)',
        'neutropenic leukaemia patient treated for mucormycosis with amphotericin B develops polyuria (4.5 L/d, Uosm 160 mOsm/kg), serum K+ 2.4 mmol/L, Mg2+ 0.45 mmol/L, Cl- 112 mmol/L, HCO3- 15 mmol/L, urine pH 6.6, and rising creatinine (195 µmol/L).',
        [
          ['Mechanism of distal RTA', 'Membrane ergosterol/cholesterol pores allow secreted luminal H+ ions to back-diffuse into cells AND leak intracellular K+/Mg2+ into urine!', 'Gradient/back-leak Type 1 RTA', 'Critical'],
        ],
        'How does amphotericin B uniquely cause a "proton back-leak" Distal Type 1 RTA with severe hypokalaemia rather than standard H+-ATPase pump failure?',
        'Amphotericin B inserts non-selective ion-permeable pores into cholesterol-rich apical membranes of collecting-duct cells: H+-ATPase pumps still work, but secreted luminal H+ passively back-leaks across the leaky membrane while intracellular K+ and Mg2+ pour out along electrochemical gradients (compounded by AQP2 downregulation and afferent vasoconstriction; mitigated by liposomal formulation + pre-infusion 0.9% NaCl loading + K+/Mg2+ repletion)',
        'Classic unique mechanism: amphotericin B is the textbook "gradient / proton back-leak" Type 1 RTA.',
        'elec_mech',
        'Amphotericin B inserts cholesterol membrane pores in the collecting duct causing "proton back-leak" Distal Type 1 RTA, severe K+/Mg2+ wasting, nephrogenic DI, and afferent vasoconstriction (mitigated by liposomal amphotericin + 0.9% NaCl pre-hydration).'
      ),
      f4(
        'guide',
        'Ifosfamide vs Cyclophosphamide — Chloroacetaldehyde Proximal Tubular Fanconi Syndrome & Persistent Nephrogenic DI',
        '19-year-old sarcoma survivor treated with high cumulative-dose IFOSFAMIDE (plus mesna uroprotection against haemorrhagic cystitis) presents with bone pain, normoglycaemic 3+ glycosuria, aminoaciduria, PO4 0.42 mmol/L, HCO3- 16 mmol/L, urate 85 µmol/L, and polyuria.',
        [
          ['Nephrotoxic metabolite', 'Chloroacetaldehyde (generated heavily from ifosfamide side-chain dechloroethylation; minimal from cyclophosphamide!)', 'Mesna protects bladder acrolein ONLY, NOT proximal tubules!', 'Critical'],
        ],
        'Why does ifosfamide cause severe irreversible proximal Fanconi syndrome (even when mesna prevents haemorrhagic cystitis!) whereas cyclophosphamide causes SIADH without Fanconi?',
        'Both drugs generate bladder-toxic acrolein (neutralised in urine by mesna), BUT ifosfamide undergoes extensive proximal-tubular CYP3A4/2B6 dechloroethylation into mitochondrial-toxic CHLOROACETALDEHYDE (not neutralised by mesna, destroying S1–S3 proximal tubules → Fanconi syndrome + nephrogenic DI), whereas high-dose IV cyclophosphamide potentiates collecting-duct ADH action causing SIADH!',
        'Crystal-clear oncology-nephrology distinction: Ifosfamide = Chloroacetaldehyde proximal Fanconi + NDI (mesna saves bladder only!); Cyclophosphamide = SIADH + acrolein cystitis (zero Fanconi!).',
        'elec_guide',
        'Ifosfamide generates proximal-tubular chloroacetaldehyde causing Fanconi syndrome + nephrogenic DI (mesna prevents acrolein cystitis ONLY, not Fanconi!); high-dose cyclophosphamide causes SIADH without Fanconi.'
      ),
      f4(
        'comp',
        'Aminoglycoside "Bartter-Like" Tubulopathy (CaSR Activation in TAL) vs Cisplatin "Gitelman-Like" Tubulopathy',
        'cystic fibrosis patient completing 14 days of intravenous gentamicin/tobramycin develops normotensive hypokalaemic metabolic alkalosis (K+ 2.6, HCO3- 31 mmol/L), severe hypomagnesaemia (0.43 mmol/L), hypocalcaemia (1.88 mmol/L), and HYPERCALCIURIA with preserved GFR!',
        [
          ['Tubular target of gentamicin', 'Polycationic gentamicin directly agonises basolateral Calcium-Sensing Receptor (CaSR) on thick ascending limb!', 'Acquired Bartter Type 5 mimic!', 'High'],
        ],
        'What specific receptor does polycationic gentamicin activate to produce an acquired Bartter-like syndrome (hypokalaemic alkalosis + hypomagnesaemia + hypercalciuria)?',
        'Polycationic aminoglycosides bind and activate the basolateral Calcium-Sensing Receptor (CaSR) on the thick ascending limb (mimicking Bartter Type 5 / severe hypercalcaemia!), inhibiting ROMK/NKCC2 and abolishing lumen-positive voltage so Na+, K+, Mg2+, and Ca2+ all waste into urine (reversible 2–6 weeks after stopping gentamicin; contrast cisplatin, which causes chronic DCT "Gitelman-like" hypomagnesaemia + HYPOCALCIURIA!)',
        'Superb ESENeph tubular physiology contrast: Gentamicin activates TAL CaSR = Bartter-like (HYPERcalciuria); Cisplatin damages DCT = Gitelman-like (HYPOcalciuria)!',
        'elec_comp',
        'Gentamicin polycations activate basolateral TAL CaSR causing a reversible Bartter-like syndrome (hypokalaemic alkalosis + hypomagnesaemia + HYPERcalciuria), whereas cisplatin causes a chronic Gitelman-like DCT lesion (HYPOcalciuria).'
      ),
    ],
  },
  {
    code: 'elec_17',
    bucketId: 'electrolytes_acid_base',
    topic: 'Electrolyte disorders',
    syndromeTitle: 'Intravenous Fluid Stewardship in Nephrology & Critical Care — 0.9% NaCl Hyperchloraemic Acidosis & Renal Vasoconstriction vs Balanced Crystalloids (SMART, SALT-ED, BaSICS, PLUS) & Albumin Caveats',
    guidelineIds: ['kdigo_aki_2012', 'kdigo_ckd_2024'],
    pathophysiology:
      '0.9% Sodium Chloride contains supraphysiological chloride (154 mmol/L vs plasma 98–106 mmol/L) and strong-ion difference (SID) of ZERO: large infusions induce hyperchloraemic strong-ion acidosis AND deliver high Cl- to the macula densa, triggering tubuloglomerular feedback (adenosine A1 afferent arteriolar vasoconstriction → ~15% drop in renal cortical blood flow on MRI, Chowdhury Ann Surg!).',
    kdigoRec:
      'Prefer balanced isotonic crystalloids (Hartmann’s / Ringer’s Lactate or Plasma-Lyte 148) over 0.9% NaCl for large-volume resuscitation in sepsis/peri-operative care (EXCEPT in traumatic brain injury or hypochloraemic vomiting alkalosis, where 0.9% NaCl is mandatory!), and strictly contraindicate hydroxyethyl starches.',
    euroUsRec:
      'Dispel the myth that Ringer’s Lactate / Plasma-Lyte (containing 4–5 mmol/L K+) is contraindicated in hyperkalaemic ESKD/kidney transplantation — FOUR randomised kidney transplant trials (O’Malley JASN, Weinberg, BEST-Fluids Lancet 2023!) proved balanced crystalloid causes LESS hyperkalaemia and LESS Delayed Graft Function than 0.9% NaCl!',
    trialEvidence:
      'BEST-Fluids (Collins et al., Lancet 2023, 808 deceased-donor kidney transplants) proved Plasma-Lyte 148 significantly reduced Delayed Graft Function (30% vs 40%!) and hyperkalaemia compared with 0.9% NaCl!',
    facets: [
      f4(
        'diag',
        'BEST-Fluids Trial (Lancet 2023) & O’Malley Paradox — Why 0.9% NaCl (0 mmol/L K+!) Causes MORE Hyperkalaemia and Delayed Graft Function Than Balanced Crystalloid (4–5 mmol/L K+) in Kidney Transplantation',
        'undergoing deceased-donor kidney transplantation has pre-op serum K+ 5.1 mmol/L; an anaesthetist insists on infusing 4 L of 0.9% NaCl (0 mmol/L K+) rather than Plasma-Lyte 148 (5 mmol/L K+) or Ringer’s Lactate (4 mmol/L K+) "to avoid potassium".',
        [
          ['O’Malley RCT (terminated early!)', 'Hyperkalaemia ≥6.0 mmol/L occurred in 19% on 0.9% NaCl vs 0% on Ringer’s Lactate!', 'Acidosis transcellular K+ shift!', 'Critical'],
          ['BEST-Fluids (Lancet 2023)', 'Plasma-Lyte cut Delayed Graft Function from 40% (0.9% NaCl) down to 30%!', 'Superior graft perfusion', 'Normal'],
        ],
        'Why does potassium-free 0.9% NaCl cause MORE hyperkalaemia AND 33% higher Delayed Graft Function than potassium-containing Plasma-Lyte/Ringer’s Lactate during kidney transplantation?',
        'Infusing 4 L of 0.9% NaCl (Cl- 154 mmol/L, SID = 0) induces acute hyperchloraemic metabolic acidaemia (shifting vast intracellular K+ stores OUT of skeletal muscle into plasma, vastly dwarfing the tiny 4–5 mmol/L physiological K+ in balanced fluid, which cannot raise a 5.1 mmol/L serum K+ by dilution anyway!) AND triggers macula densa Cl--mediated afferent vasoconstriction worsening DGF (BEST-Fluids, Lancet 2023)',
        'Even in complete anuria, infusing a fluid with K+ 4.0 mmol/L into a patient whose plasma K+ is 5.5 mmol/L DILUTES extracellular K+ unless acidaemia shifts K+ out of cells!',
        'elec_diag',
        'BEST-Fluids (Lancet 2023) & O’Malley RCTs: balanced crystalloid (Plasma-Lyte / Ringer’s Lactate) causes LESS peri-operative hyperkalaemia and significantly LESS Delayed Graft Function (30% vs 40%) than 0.9% NaCl in kidney transplantation!'
      ),
      f4(
        'mech',
        'Macula Densa Tubuloglomerular Feedback — Chloride-Induced Renal Cortical Vasoconstriction',
        'healthy volunteer crossover MRI perfusion study (Chowdhury et al.) compares a 2 L infusion of 0.9% NaCl (Cl- 154 mmol/L) against 2 L of Plasma-Lyte 148 (Cl- 98 mmol/L) over 60 minutes.',
        [
          ['0.9% NaCl MRI effect', 'Immediate fall in renal artery blood velocity and renal cortical perfusion + delayed time to first micturition!', 'Chloride TGF vasoconstriction', 'High'],
        ],
        'What specific nephron sensor mediates acute renal cortical vasoconstriction after high-chloride 0.9% NaCl loading?',
        'Elevated distal tubular chloride delivery activates apical NKCC2 cotransporters on macula densa cells, releasing ATP/adenosine onto afferent arteriolar A1 receptors (tubuloglomerular feedback vasoconstriction) while suppressing renin and inducing interstitial renal oedema under an inelastic capsule',
        'Underpins the lower MAKE30 (Major Adverse Kidney Events at 30 days) observed with balanced crystalloids vs 0.9% NaCl in SMART and SALT-ED.',
        'elec_mech',
        'High-chloride 0.9% NaCl activates macula densa NKCC2 tubuloglomerular feedback, releasing adenosine onto afferent arteriolar A1 receptors to reduce renal cortical blood flow and GFR.'
      ),
      f4(
        'guide',
        'Two Strict Clinical Scenarios Where 0.9% NaCl Is MANDATORY Over Balanced Crystalloids (Traumatic Brain Injury & Hypochloraemic Vomiting Alkalosis)',
        'evaluates two emergency admissions: Patient 1 has severe acute Traumatic Brain Injury with raised intracranial pressure (GCS 6; BaSICS TBI subgroup & SAFE-TBI); Patient 2 has pyloric stenosis vomiting with Cl- 80 mmol/L and HCO3- 41 mmol/L.',
        [
          ['Ringer’s Lactate effective tonicity', '~254 mOsm/kg in vivo (slightly hypotonic vs normal plasma 285–290 mOsm/kg!)', 'Worsens cerebral oedema in TBI!', 'Critical'],
        ],
        'Why are Ringer’s Lactate AND hypotonic 4% albumin strictly avoided in acute Traumatic Brain Injury?',
        'Ringer’s Lactate has a slightly hypotonic effective in-vivo osmolality (~254–273 mOsm/kg, lowering serum Na+ and increasing mortality in the BaSICS TBI subgroup!) and commercial 4% albumin had a hypotonic ~260 mOsm/kg carrier that significantly increased TBI death in SAFE-TBI — use strictly isotonic 0.9% NaCl (308 mOsm/kg) or hypertonic 3% NaCl in acute TBI (and in hypochloraemic alkalosis)!',
        'Balanced crystalloids win in sepsis/DKA/transplant, whereas 0.9% NaCl wins decisively in Traumatic Brain Injury and hypochloraemic metabolic alkalosis!',
        'elec_guide',
        'Prefer 0.9% NaCl over Ringer’s Lactate in acute Traumatic Brain Injury (Ringer’s slight hypotonicity and 4% albumin worsened cerebral oedema/mortality in BaSICS TBI & SAFE-TBI) and in hypochloraemic vomiting alkalosis.'
      ),
      f4(
        'comp',
        'Balanced Crystalloid vs 0.9% NaCl in Severe Diabetic Ketoacidosis Resolution Speed (Clinical Trials)',
        '24-year-old with severe DKA (glucose 34 mmol/L, pH 7.06, HCO3- 5 mmol/L, ketones 7.2 mmol/L, Cl- 98 mmol/L) receives 5 L of 0.9% NaCl over 10 hours; ketones clear to 0.5 mmol/L and anion gap normalises to 10, YET arterial pH remains 7.22 with HCO3- 13 mmol/L and serum Cl- 118 mmol/L!',
        [
          ['Evolution during 0.9% NaCl DKA therapy', 'High-Anion-Gap Ketoacidosis seamlessly converted into Iatrogenic Hyperchloraemic Normal-Anion-Gap Acidosis!', 'Delayed HCO3- recovery', 'High'],
        ],
        'Why did HCO3- stall at 13 mmol/L despite resolved ketonaemia, and how do balanced crystalloids (Plasma-Lyte / Ringer’s Lactate) alter DKA recovery?',
        'As renal tubules excrete sodium/potassium ketoacid anions into urine (losing potential bicarbonate regenerators!) while receiving 154 mmol/L Cl- in 0.9% NaCl, HAGMA converts into hyperchloraemic NAGMA; clinical trials (Self JAMA Netw Open / SCOPE-DKA) show balanced crystalloids resolve DKA acidaemia faster without hyperchloraemic overshoot!',
        'Follow blood beta-hydroxybutyrate and the anion gap—NOT serum HCO3- alone—to time fixed-rate IV insulin step-down, otherwise iatrogenic hyperchloraemic NAGMA tricks clinicians into continuing unnecessary IV insulin!',
        'elec_comp',
        'Large-volume 0.9% NaCl during DKA resuscitation converts resolving ketoacidosis into hyperchloraemic NAGMA (stalling HCO3- recovery); follow blood beta-hydroxybutyrate/AG to stop IV insulin, and use balanced crystalloids to accelerate acidosis resolution.'
      ),
    ],
  },
  {
    code: 'elec_18',
    bucketId: 'electrolytes_acid_base',
    topic: 'Acid-base disorders',
    syndromeTitle: 'Stewart Physicochemical Acid-Base Approach — Strong Ion Difference (SID), Total Weak Non-Volatile Acids (Atot: Albumin/Phosphate) & Contraction/Dilutional Shifts',
    guidelineIds: ['kdigo_ckd_2024'],
    pathophysiology:
      'Stewart’s physicochemical framework defines three independent determinants of plasma [H+] and [HCO3-]: (1) PaCO2, (2) Apparent Strong Ion Difference (SIDa ≈ [Na+ + K+ + Ca2+ + Mg2+] - [Cl- + Lactate-] ≈ +40 mEq/L normal; Narrowed SID → Acidosis, Widened SID → Alkalosis), and (3) Total Weak Non-Volatile Acids (Atot = Albumin + Inorganic Phosphate; Decreased Atot/hypoalbuminaemia → Alkalosis, Increased Atot/hyperphosphataemia → Acidosis).',
    kdigoRec:
      'Integrate Stewart strong-ion concepts with Boston physiological rules + Figge albumin-corrected anion gap when interpreting complex multi-organ ICU acid-base disturbances.',
    euroUsRec:
      'Understand why infusing ANY fluid with SID <24 mEq/L acidifies plasma, SID = 24 mEq/L (e.g. Plasma-Lyte after acetate/gluconate metabolism = SID 50; Ringer’s Lactate after lactate metabolism = SID 28!) is pH-neutral/alkalinising, and SID = 0 (0.9% NaCl OR 5% Dextrose!) lowers plasma SID.',
    trialEvidence:
      'Fencl-Stewart bedside equations prove profound hypoalbuminaemia in cirrhosis/nephrotic ICU patients generates a potent primary hypoalbuminaemic METABOLIC ALKALOSIS that frequently hides coexisting hyperchloraemic or lactic acidosis!',
    facets: [
      f4(
        'diag',
        'Effective In-Vivo Strong Ion Difference (SID) of 0.9% NaCl vs Ringer’s Lactate vs Plasma-Lyte 148',
        'intensivist calculates the effective in-vivo Strong Ion Difference (after complete hepatic metabolism of organic anions lactate, acetate, and gluconate) of three resuscitation crystalloids relative to normal plasma [HCO3-] (~24 mEq/L).',
        [
          ['0.9% NaCl in-vivo SID', '154 Na+ - 154 Cl- = 0 mEq/L (<24 → potent strong-ion ACIDOSIS!)', 'Acidifying', 'High'],
          ['Ringer’s Lactate / Plasma-Lyte in-vivo SID', '~28 mEq/L (RL) & ~50 mEq/L (Plasma-Lyte) AFTER organic anion metabolism!', 'Neutral / alkalinising', 'Normal'],
        ],
        'What is the effective in-vivo SID of 0.9% NaCl vs Ringer’s Lactate vs Plasma-Lyte 148, and what happens if Ringer’s Lactate is infused into fulminant hepatic failure?',
        'In the bag all three have SID = 0, but in vivo healthy metabolism of lactate/acetate widens effective SID to ~28 mEq/L (Ringer’s Lactate — near-neutral to plasma 24) and ~50 mEq/L (Plasma-Lyte — mildly alkalinising), whereas 0.9% NaCl stays SID = 0 (narrowing plasma SID → acidosis); in fulminant liver failure unable to metabolise lactate, unmetabolised D/L-lactate remains a strong anion keeping RL SID near 0 (acetate in Plasma-Lyte is metabolised extrahepatically by muscle!)',
        'Extrahepatic skeletal-muscle metabolism of ACETATE makes acetate-buffered crystalloids advantageous over lactate when hepatic clearance fails!',
        'elec_diag',
        'Effective in-vivo SID: 0.9% NaCl = 0 mEq/L (acidifying), Ringer’s Lactate = ~28 mEq/L (requires hepatic lactate metabolism), Plasma-Lyte = ~50 mEq/L (acetate metabolised extrahepatically by skeletal muscle!).'
      ),
      f4(
        'mech',
        'Hypoalbuminaemic Weak-Acid (Atot) Metabolic Alkalosis Masking Lactic/Hyperchloraemic Acidosis in Cirrhotic Sepsis',
        'decompensated cirrhotic patient with serum albumin 13 g/L has arterial pH 7.40, PaCO2 40 mmHg (5.3 kPa), HCO3- 24 mmol/L, Na+ 135, K+ 4.0, and Cl- 109 mmol/L.',
        [
          ['Na+ minus Cl- difference', '135 - 109 = 26 mEq/L (markedly narrowed from normal ~36–38 mEq/L!)', '36–38 normal', 'Critical'],
          ['Serum albumin (Atot)', '13 g/L (loss of weak acid = +6.75 mEq/L hidden alkalinising offset!)', '40 g/L', 'Low'],
        ],
        'Why do pH (7.40) and HCO3- (24 mmol/L) look completely normal despite severe hyperchloraemia relative to sodium (Na - Cl = 26)?',
        'Under Stewart physics, profound loss of negatively charged weak-acid albumin (low Atot: 13 g/L = ~7 mEq/L metabolic ALKALOSIS) exactly cancels out a simultaneous ~7 mEq/L strong-ion hyperchloraemic/unmeasured-anion METABOLIC ACIDOSIS (narrowed SID: Na - Cl = 26 instead of 36)!',
        'Quick bedside rule: normal [Na+ - Cl-] is ~36–38 mmol/L; whenever [Na+ - Cl-] is <30 mmol/L despite normal HCO3-, low albumin or another alkalosis is hiding strong-ion acidosis!',
        'elec_mech',
        'Under Stewart Atot/SID rules, severe hypoalbuminaemia generates a primary weak-acid metabolic alkalosis (~2.5 mmol/L per 10 g/L albumin drop) that can completely mask a narrowed-SID strong-ion acidosis ([Na+ - Cl-] <30) behind a normal pH and HCO3-.'
      ),
      f4(
        'guide',
        'Uraemic Acidosis Components Across Advancing CKD — Early Normal-Anion-Gap vs Late High-Anion-Gap Acidosis',
        'follows a patient longitudinally from CKD G3b (eGFR 34 mL/min/1.73 m²: HCO3- 18, Cl- 111, corrected AG 11) down to CKD G5 non-dialysis (eGFR 8 mL/min/1.73 m²: HCO3- 14, Cl- 103, corrected AG 23, PO4 2.4 mmol/L).',
        [
          ['CKD G3b–G4 (eGFR 20–40)', 'Predominantly Normal-Anion-Gap Hyperchloraemic Acidosis (impaired nephron-mass NH4+ ammoniagenesis while glomerular anion filtration persists!)', 'NAGMA', 'Normal'],
          ['CKD G5 (eGFR <15)', 'Predominantly High-Anion-Gap Acidosis (glomerular retention of sulfate, phosphate [Atot], urate, and hippurate; AG rarely exceeds 22–25 mmol/L from uraemia alone!)', 'HAGMA', 'High'],
        ],
        'How does the anion-gap phenotype evolve from CKD G3b/G4 to CKD G5, and what if the anion gap in ESKD exceeds >25–28 mmol/L?',
        'Moderate CKD (eGFR 20–40) causes NORMAL-anion-gap hyperchloraemic acidosis (reduced nephron mass cripples total NH4+ excretion while sulfate/phosphate anions are still filtered), transitioning at eGFR <15 mL/min to HIGH-anion-gap uraemic acidosis as sulfate/phosphate/organic anions accumulate — HOWEVER pure uraemic AG rarely exceeds 22–25 mmol/L, so AG >26–30 mmol/L in ESKD mandates searching for concurrent lactic acidosis, ketoacidosis, or toxic alcohol/salicylate!',
        'Classic ESENeph board pearl: pure uraemia almost never pushes the serum anion gap >25 mmol/L (bone carbonate buffers excess H+); AG 32 in an HD patient means LACTATE, KETONES, or TOXINS!',
        'elec_guide',
        'CKD G3b–G4 causes NAGMA (reduced total NH4+ synthesis) shifting at eGFR <15 to HAGMA (retained sulfate/phosphate); pure uraemic AG rarely exceeds 24–25 mmol/L—if AG >26, exclude lactate, ketones, or toxins!'
      ),
      f4(
        'comp',
        'Blood-Gas Pre-Analytical Errors — Excess Liquid Heparin Syringe Dilution, Air Bubbles & Venous vs Arterial Sampling',
        'ward doctor flushes an arterial blood-gas syringe leaving 0.4 mL liquid sodium heparin inside before drawing just 0.6 mL arterial blood with a large air bubble left unexpelled for 30 minutes at room temperature.',
        [
          ['Liquid heparin dilution + air bubble', 'Artificially LOW PaCO2, artificially LOW HCO3-, artificially HIGH PaO2 (equilibrating toward room air 150 mmHg!), and chelated LOW ionised Ca2+!', 'Multiple artefacts', 'Critical'],
        ],
        'How do Peripheral Venous Blood Gases (VBG) validly compare with Arterial Blood Gases (ABG) in haemodynamically stable metabolic disorders (DKA/CKD), and where do VBGs FAIL?',
        'In non-shocked peripheral perfusion, VBG correlates tightly with ABG (venous pH is 0.03–0.04 units lower, PvCO2 is 4–6 mmHg [0.6 kPa] higher, and HCO3- within 1–2 mmol/L — fully valid for tracking DKA/uraemia!), BUT in circulatory/cardiogenic SHOCK severe tissue stagnation causes massive arteriovenous divergence (venous pH 7.05 / PvCO2 75 while arterial pH is 7.34 / PaCO2 28!), requiring an ARTERIAL sample (drawn in dry electrolyte-balanced lithium-heparin without air bubbles!)',
        'Use dry balanced-heparin syringes, expel air bubbles immediately, and remember VBG cannot assess oxygenation or shocked ventilation.',
        'elec_comp',
        'VBG accurately tracks pH (-0.03) and HCO3- in stable DKA/CKD, but diverges massively from ABG during circulatory shock; liquid heparin/air bubbles falsely lower PaCO2, HCO3-, and ionised Ca2+ while raising PaO2.'
      ),
    ],
  },
  {
    code: 'elec_19',
    bucketId: 'electrolytes_acid_base',
    topic: 'Electrolyte disorders',
    syndromeTitle: 'Hyperkalaemic Periodic Paralysis, Gordon Syndrome (Pseudohypoaldosteronism Type II — WNK1/WNK4/KLHL3/CUL3) & Pseudohypoaldosteronism Type I (SCNN1 / NR3C2)',
    guidelineIds: ['ukka_hyperkalaemia_2023'],
    pathophysiology:
      'Gordon syndrome (Familial Hyperkalaemic Hypertension / PHA Type II: WNK1, WNK4, KLHL3, or CUL3 mutations) hyperactivates DCT thiazide-sensitive NCC cotransporters — mirroring the exact inverse of Gitelman syndrome! Conversely, PHA Type I (autosomal recessive systemic SCNN1 ENaC loss vs autosomal dominant renal-limited NR3C2 mineralocorticoid receptor loss) causes life-threatening neonatal salt-wasting HYPOTENSION + hyperkalaemic acidosis with sky-high aldosterone!',
    kdigoRec:
      'Contrast BP and plasma aldosterone across hereditary hyperkalaemic tubulopathies: Gordon PHA-II = HYPERTENSION + LOW renin + variable/low-normal aldosterone (cured dramatically by low-dose THIAZIDES!); PHA-I = HYPOTENSION/salt-wasting + SKY-HIGH renin & aldosterone.',
    euroUsRec:
      'Recognise that calcineurin inhibitors (tacrolimus/ciclosporin) cause acquired "Gordon-like" hyperkalaemic hypertension by inhibiting DCT calcineurin dephosphorylation of NCC (hence low-dose bendroflumethiazide/chlorthalidone reverses tacrolimus hyperkalaemia and hypertension remarkably well!).',
    trialEvidence:
      'Hoorn et al. (Nat Med) proved tacrolimus directly activates DCT NCC phosphorylation, explaining why thiazides specifically reverse post-transplant tacrolimus hypertension + hyperkalaemia.',
    facets: [
      f4(
        'diag',
        'Gordon Syndrome (Pseudohypoaldosteronism Type II — WNK4/KLHL3) — The Exact Mirror Image of Gitelman Syndrome',
        '21-year-old with normal eGFR (98 mL/min/1.73 m²) and strong dominant family history presents with hypertension (164/102 mmHg), chronic hyperkalaemia (K+ 6.1 mmol/L), hyperchloraemic NAGMA (Cl- 113, HCO3- 17 mmol/L), hypercalciuria, suppressed plasma renin (<1 mU/L), and low-normal aldosterone.',
        [
          ['Phenotype ("Reverse Gitelman")', 'Hypertension + Hyperkalaemia + Hyperchloraemic Acidosis + Hypercalciuria + Normal GFR + Suppressed Renin', 'Gordon PHA-II', 'Critical'],
        ],
        'What genetic pathway drives Gordon syndrome, and which single low-dose oral diuretic completely normalises BP, K+, HCO3-, AND hypercalciuria simultaneously?',
        'Mutations in WNK1, WNK4, or the KLHL3-CUL3 ubiquitin-ligase complex fail to degrade WNK kinases, constitutively phosphorylating/activating DCT Na+-Cl- cotransporter (NCC; starving downstream ENaC of Na+ delivery so K+ and H+ cannot be secreted!) — LOW-DOSE THIAZIDE diuretics (bendroflumethiazide/hydrochlorothiazide) directly block overactive NCC and rapidly normalise ALL biochemical abnormalities!',
        'CUL3 mutations produce the earliest, most severe childhood Gordon phenotype, followed by recessive KLHL3, dominant KLHL3, WNK4, and mildest WNK1.',
        'elec_diag',
        'Gordon syndrome (PHA Type II: WNK1/4, KLHL3, CUL3) is the exact mirror image of Gitelman (hypertension + hyperkalaemia + NAGMA + hypercalciuria + normal GFR + low renin) and is dramatically cured by low-dose THIAZIDES!'
      ),
      f4(
        'mech',
        'Tacrolimus-Induced Acquired "Gordon-Like" NCC Hyperactivation — Specific Thiazide Sensitivity',
        'kidney transplant recipient (stable eGFR 66 mL/min/1.73 m² on tacrolimus) develops hypertension (154/94 mmHg), serum K+ 5.7 mmol/L, Cl- 110 mmol/L, and HCO3- 18 mmol/L.',
        [
          ['Mechanism (Hoorn Nat Med)', 'Tacrolimus inhibits calcineurin in DCT cells, preventing dephosphorylation of NCC → constitutive NCC salt reabsorption!', 'Acquired PHA-II', 'High'],
        ],
        'Why is a thiazide-type diuretic (chlorthalidone/indapamide/bendroflumethiazide) pathophysiologically targeted against tacrolimus-induced hyperkalaemic hypertension?',
        'Tacrolimus inhibits DCT calcineurin, leaving WNK/SPAK-phosphorylated NCC chronically active (acquired Gordon syndrome); thiazides directly inhibit overactive NCC, delivering Na+ downstream to ENaC to restore kaliuresis and H+ secretion while lowering blood pressure!',
        'Watch serum uric acid and Mg2+ when combining tacrolimus + thiazide, or use fludrocortisone if normotensive/orthostatic.',
        'elec_mech',
        'Tacrolimus induces an acquired Gordon-like syndrome by preventing calcineurin dephosphorylation of DCT NCC; thiazide diuretics specifically reverse both the hypertension and hyperkalaemia.'
      ),
      f4(
        'guide',
        'Pseudohypoaldosteronism Type I (PHA-I) — Systemic Autosomal Recessive ENaC (SCNN1) vs Renal-Limited Autosomal Dominant MR (NR3C2)',
        '10-day-old neonate presents in hypovolaemic shock with severe hyponatraemia (Na+ 118 mmol/L), life-threatening hyperkalaemia (K+ 8.4 mmol/L), metabolic acidosis (HCO3- 11 mmol/L), normal 17-hydroxyprogesterone (excluding congenital adrenal hyperplasia!), normal cortisol, AND sky-high plasma renin and plasma aldosterone (>15,000 pmol/L), plus salty sweat (sweat Cl- 95 mmol/L, mimicking cystic fibrosis!) and recurrent lower respiratory secretions.',
        [
          ['Sweat Cl- + Lung + Kidney salt loss', 'Systemic autosomal recessive SCNN1A/B/G ENaC loss-of-function (affects kidney, colon, sweat glands, AND airway epithelium!)', 'vs milder renal-only NR3C2 AD-PHA1', 'Critical'],
        ],
        'How does systemic Autosomal Recessive PHA-I (SCNN1 ENaC loss) differ clinically and prognostically from Autosomal Dominant Renal PHA-I (NR3C2 mineralocorticoid receptor loss)?',
        'Autosomal recessive SCNN1A/B/G loss abolishes ENaC across ALL epithelia (kidney, sweat glands → positive sweat Cl- test, salivary glands, colon, and lungs → CF-like chest infections), requiring lifelong massive oral NaCl + K+ binders; whereas autosomal dominant NR3C2 (mineralocorticoid receptor) PHA-I is strictly RENAL-LIMITED (normal sweat test, no lung disease) and typically remits spontaneously by age 2–5 years as proximal salt conservation matures!',
        'Crucial neonatal differential after excluding 21-hydroxylase CAH: sky-high aldosterone + salt-wasting shock + positive sweat test = systemic SCNN1 AR-PHA1.',
        'elec_guide',
        'PHA Type I (neonatal hyponatraemic shock + severe hyperkalaemic acidosis + sky-high aldosterone): AR SCNN1 (ENaC) causes lifelong systemic kidney/lung/high-sweat-Cl- disease, whereas AD NR3C2 (MR) is renal-only with normal sweat Cl- and remits in early childhood.'
      ),
      f4(
        'comp',
        'Heparin-Induced Hypoaldosteronism — Direct Zona Glomerulosa Aldosterone Synthase Suppression',
        'inpatient with diabetic CKD G3b (baseline K+ 4.6 mmol/L, not on ACEi/ARB/NSAID/trimethoprim) starts subcutaneous unfractionated or low-molecular-weight heparin DVT prophylaxis and 5 days later serum K+ rises steadily to 6.1 mmol/L with mild NAGMA (HCO3- 19 mmol/L), normal cortisol, and suppressed plasma aldosterone.',
        [
          ['Adrenal target of UFH & LMWH', 'Selective toxicity to adrenal zona glomerulosa reducing angiotensin-II receptor number/affinity and aldosterone synthase (CYP11B2), sparing zona fasciculata cortisol!', 'Reverses 3–5d after stopping heparin', 'High'],
        ],
        'What under-recognised ward mechanism explains progressive Day 4–7 hyperkalaemia on prophylactic UFH or LMWH in CKD/diabetes?',
        'Both unfractionated and low-molecular-weight heparins directly suppress adrenal zona glomerulosa aldosterone synthesis within 3–5 days (reducing AT1 receptor number and CYP11B2 activity without causing cortisol insufficiency!), which unmasks frank hyperkalaemia whenever underlying CKD, diabetes, or trimethoprim/RAASi limits compensatory K+ excretion',
        'Switching from heparin to fondaparinux or DOAC (where eGFR permits) resolves aldosterone suppression within 3–5 days.',
        'elec_comp',
        'Both UFH and LMWH directly suppress adrenal zona glomerulosa aldosterone synthesis within 3–7 days (sparing cortisol), frequently unmasking hyperkalaemia in inpatient CKD/diabetic cohorts.'
      ),
    ],
  },
  {
    code: 'elec_20',
    bucketId: 'electrolytes_acid_base',
    topic: 'Electrolyte disorders',
    syndromeTitle: 'Tumour Lysis Syndrome (Cairo-Bishop Criteria) — Hyperkalaemia, Hyperphosphataemia, Secondary Hypocalcaemia, Hyperuricaemia & Rasburicase G6PD Methaemoglobinaemia/Haemolysis Trap',
    guidelineIds: ['kdigo_aki_2012', 'ukka_hyperkalaemia_2023'],
    pathophysiology:
      'Massive lysis of high-proliferation lymphoblasts (Burkitt lymphoma, T-ALL, high-WBC AML, or venetoclax in CLL) releases intracellular POTASSIUM (earliest lethal hazard at 6–24h!), PHOSPHATE (lymphoblasts contain 4× normal lymphocyte PO4 → complexes serum Ca2+ into microvascular/tubular CaPO4!), and purine nucleic acids → xanthine → URIC ACID intratubular crystals.',
    kdigoRec:
      'Prevent and treat TLS with aggressive isotonic crystalloid hydration (2.5–3 L/m²/day targeting urine output ≥2 mL/kg/h WITHOUT urinary alkalinisation!), prophylactic allopurinol/febuxostat (blocks NEW uric acid synthesis only) or recombinant urate oxidase RASBURICASE (converts EXISTING insoluble uric acid into 10× more soluble allantoin within 4 hours!) in high-risk TLS.',
    euroUsRec:
      'TWO ABSOLUTE TLS RULES: (1) NEVER alkalinise urine with sodium bicarbonate in the rasburicase era (alkaline urine precipitates CALCIUM PHOSPHATE and XANTHINE crystals in tubules!); (2) NEVER administer IV calcium for asymptomatic TLS hypocalcaemia while serum phosphate is severely elevated (drives metastatic acute nephrocalcinotic AKI — lower PO4 first unless symptomatic tetany/arrhythmia!).',
    trialEvidence:
      'Rasburicase oxidation of uric acid to allantoin releases stoichiometric HYDROGEN PEROXIDE (H2O2), which precipitates catastrophic acute Heinz-body oxidative haemolysis AND methylene-blue-refractory methaemoglobinaemia in G6PD-deficient patients!',
    facets: [
      f4(
        'diag',
        'Rasburicase Contraindication in G6PD Deficiency — Hydrogen Peroxide Haemolysis & Why Methylene Blue Worsens Methaemoglobinaemia!',
        '24-year-old man of Mediterranean/African ancestry with newly diagnosed Burkitt lymphoma (urate 980 µmol/L, PO4 2.9 mmol/L, K+ 5.8 mmol/L, Cr 210 µmol/L) receives intravenous rasburicase without G6PD screening; 8 hours later SpO2 drops to 83% on pulse oximetry ("saturation gap" — arterial PaO2 is 42 kPa [315 mmHg] on 100% O2!), chocolate-brown arterial blood shows methaemoglobin 24%, and Hb plunges by 45 g/L with bite/blister cells.',
        [
          ['Toxic byproduct of rasburicase', 'Uric acid + O2 + H2O → Allantoin + CO2 + H2O2 (hydrogen peroxide oxidises Hb Fe2+ → Fe3+ MetHb and lyses NADPH-depleted G6PD-deficient RBCs!)', 'G6PD contraindication', 'Critical'],
          ['Methylene blue danger in G6PD', 'CONTRAINDICATED! Methylene blue requires NADPH from G6PD to reduce MetHb—in G6PD deficiency it fails AND causes worse oxidative haemolysis!', 'Use ascorbic acid / exchange transfusion', 'Critical'],
        ],
        'Why did rasburicase trigger methaemoglobinaemia + bite-cell haemolysis, and why is standard METHYLENE BLUE strictly contraindicated here?',
        'Rasburicase generates stoichiometric H2O2 that G6PD-deficient erythrocytes (lacking NADPH/glutathione) cannot detoxify; NEVER give methylene blue in G6PD deficiency (methylene blue depends on NADPH-methaemoglobin reductase and acts as an oxidant causing fatal haemolysis when G6PD is absent!) — treat instead with high-flow O2, red-cell transfusion/exchange transfusion, and high-dose IV ascorbic acid (using febuxostat/allopurinol + early KRT for the TLS)',
        'Also remember blood samples on rasburicase MUST be transported immediately on ICE, otherwise rasburicase continues degrading urate ex vivo in the warm blood tube causing a falsely undetectable lab urate!',
        'elec_diag',
        'Rasburicase generates H2O2, causing acute oxidative haemolysis + methaemoglobinaemia in G6PD deficiency (where methylene blue is ALSO contraindicated—use ascorbic acid/exchange transfusion; chill rasburicase urate tubes on ICE!).'
      ),
      f4(
        'mech',
        'Why Urinary Alkalinisation Is Harmfully Obsolete in Tumour Lysis Syndrome & Xanthine Nephropathy',
        'receiving high-dose allopurinol + cytotoxic induction for acute lymphoblastic leukaemia has serum PO4 3.4 mmol/L and serum Ca2+ 1.88 mmol/L; an outdated protocol orders IV sodium bicarbonate targeting urine pH >7.5.',
        [
          ['Solubility shift at urine pH >7.0', 'Uric acid dissolves, BUT Calcium Phosphate AND Allopurinol-accumulated Xanthine (pKa 7.4, less soluble than urate!) precipitate explosively inside renal tubules!', 'Tubular obstruction', 'Critical'],
        ],
        'What dual crystal-precipitation hazard caused international TLS guidelines to abandon urinary alkalinisation?',
        'Raising urine pH >7.0 dramatically decreases calcium-phosphate solubility (precipitating acute phosphate nephropathy when hyperphosphataemia is universal in TLS!) AND fails to solubilise poorly soluble xanthine/hypoxanthine accumulated under allopurinol blockade — high-volume isotonic saline diuresis alone (+ rasburicase/febuxostat) safely clears all purines and phosphate',
        'Similarly, NEVER infuse IV calcium for asymptomatic TLS hypocalcaemia while PO4 is 3.4 mmol/L (Ca × PO4 product precipitates inside kidneys and myocardium; reserve IV Ca2+ strictly for tetany/seizures/arrhythmia and clear PO4 via KRT!).',
        'elec_mech',
        'Never alkalinise urine in Tumour Lysis Syndrome (precipitates intratubular calcium phosphate and xanthine crystals), and withhold IV calcium in asymptomatic TLS hypocalcaemia until hyperphosphataemia is cleared.'
      ),
      f4(
        'guide',
        'Cairo-Bishop Laboratory vs Clinical Tumour Lysis Syndrome Diagnostic Criteria & Early KRT Indications',
        'starting venetoclax ramp-up for bulky high-count CLL develops within 18 hours: K+ 6.4 mmol/L, PO4 2.35 mmol/L, urate 540 µmol/L, corrected Ca2+ 1.72 mmol/L, AND rising serum creatinine from 85 to 175 µmol/L.',
        [
          ['Cairo-Bishop Lab TLS', '≥2 of 4 metabolic criteria within 3 days before to 7 days after therapy (Urate ≥476 µmol/L, K+ ≥6.0, PO4 ≥1.45 adult, Ca ≤1.75 — or 25% change)', 'All 4 met', 'Critical'],
          ['Cairo-Bishop Clinical TLS', 'Laboratory TLS PLUS ≥1 clinical organ complication: Creatinine ≥1.5× ULN, cardiac arrhythmia/sudden death, or seizure', 'Clinical TLS!', 'Critical'],
        ],
        'What converts Laboratory TLS into Clinical TLS under Cairo-Bishop criteria, and which KRT modality best controls ongoing massive intracellular K+/PO4 release?',
        'Laboratory TLS (≥2 electrolyte abnormalities) becomes Clinical TLS once AKI (creatinine ≥1.5× ULN), cardiac arrhythmia, or seizure develops; initiate EARLY KRT at lower electrolyte thresholds than standard AKI — intermittent HD drops K+/urate fastest acutely, followed immediately by continuous high-effluent CRRT (35–40 mL/kg/h) or prolonged daily HD to prevent rapid rebound hyperkalaemia and hyperphosphataemia from ongoing tumour lysis!',
        'Continuous phosphate/potassium release during active cytolysis causes severe post-IHD rebound within 3–4 hours unless extended/continuous KRT follows.',
        'elec_guide',
        'Cairo-Bishop Clinical TLS = ≥2 metabolic criteria (urate ≥476, K+ ≥6.0, PO4 ≥1.45, Ca2+ ≤1.75) PLUS AKI (Cr ≥1.5× ULN), arrhythmia, or seizure; start KRT early using IHD for rapid K+ rescue followed by continuous CRRT to prevent rebound.'
      ),
      f4(
        'comp',
        'Spontaneous Tumour Lysis Syndrome BEFORE Chemotherapy — Normal Serum Urate Trap vs Acute Phosphate/Urate Crystal AKI',
        '48-year-old with undiagnosed massive retroperitoneal high-grade B-cell lymphoma (LDH 3,800 U/L) presents BEFORE any chemotherapy or steroids with oliguric AKI (creatinine 440 µmol/L), PO4 3.1 mmol/L, K+ 6.2 mmol/L, and urate 790 µmol/L (urine uric acid : urine creatinine molar ratio = 1.4!).',
        [
          ['Urine Uric Acid / Creatinine ratio', '>1.0 mg/mg (or >0.6–0.75 molar) distinguishes Acute Uric Acid Nephropathy TLS from all other causes of oliguric AKI (<0.6)!', '>1.0 diagnostic', 'Critical'],
        ],
        'What spot urinary ratio differentiates Spontaneous TLS Acute Uric Acid Nephropathy from other intrinsic AKIs when hyperuricaemia simply reflects low GFR?',
        'Spot urine uric acid-to-creatinine ratio >1.0 (mg/mg; >0.6–0.75 molar) confirms massive overproduction uric acid nephropathy as the PRIMARY cause of AKI (whereas secondary hyperuricaemia from ATN/prerenal AKI has urine urate:Cr <0.6–0.7 because GFR filtration of urate is reduced)',
        'Spontaneous TLS occurs before a single dose of chemotherapy in Burkitt/DLBCL; start immediate isotonic hydration + rasburicase (after G6PD check) + haematology/KRT consult.',
        'elec_comp',
        'Spot urine uric acid-to-creatinine ratio >1.0 (mg/mg) distinguishes primary Spontaneous Tumour Lysis Uric Acid Nephropathy from secondary hyperuricaemia of ordinary AKI.'
      ),
    ],
  },
  {
    code: 'elec_21',
    bucketId: 'electrolytes_acid_base',
    topic: 'Acid-base disorders',
    syndromeTitle: 'Toxic Alcohols & Osmolal Gap Nuances — Ethylene Glycol (Oxalate Monohydrate Needles, Pyridoxine/Thiamine) vs Diethylene Glycol vs Isopropanol ("Ketosis Without Acidosis") & Point-of-Care Lactate Gap',
    guidelineIds: ['kdigo_aki_2012'],
    pathophysiology:
      'Temporal mirror image between Osmolal Gap and Anion Gap in toxic alcohols: early (<2–4h) parent alcohol raises OSMOLAL GAP with normal pH/AG; late (>12–24h) ADH metabolism consumes parent alcohol (NORMAL osmolal gap!) into toxic organic acids (formate in methanol; glycolate → glyoxylate → oxalate in ethylene glycol; 2-hydroxyethoxyacetic acid in diethylene glycol) creating severe HAGMA!',
    kdigoRec:
      'Never exclude late ethylene glycol or methanol poisoning just because the serum osmolal gap is normal (<10 mOsm/kg)! Also note concurrent ethanol ingestion blocks ADH competitively, preserving a normal pH while keeping the osmolal gap high until ethanol clears.',
    euroUsRec:
      'Exploit the diagnostic "LACTATE GAP" in ethylene glycol poisoning: amperometric blood-gas L-lactate electrodes cross-react with GLYCOLATE (reading a falsely sky-high "lactate" >15–25 mmol/L!), whereas central-laboratory enzymatic spectrophotometric lactate reads true L-lactate (~2 mmol/L)!',
    trialEvidence:
      'META trials established fomepizole (4-methylpyrazole, competitive ADH inhibitor with 8,000× higher affinity than ethanol and zero CNS intoxication/hypoglycaemia) as first-line antidote; when AKI or severe acidaemia is present, combine fomepizole + urgent intermittent haemodialysis.',
    facets: [
      f4(
        'diag',
        'Ethylene Glycol "Lactate Gap" — Blood-Gas Amperometric Electrode Glycolate Cross-Reaction vs Central Lab True Lactate',
        'found confused in a garage with envelope/dumbbell urinary crystals, hypocalcaemia (ionised Ca2+ 0.78 mmol/L chelated by oxalate!), cranial nerve VII palsy, AKI (creatinine 310 µmol/L), pH 7.02, HCO3- 5 mmol/L, AG 33 mmol/L, and late osmolal gap now only +8 mOsm/kg; point-of-care blood-gas lactate reads ">20.0 mmol/L", whereas simultaneous central-lab plasma lactate reads 2.3 mmol/L!',
        [
          ['Point-of-care ABG lactate vs Central lab lactate', '>20.0 mmol/L vs 2.3 mmol/L ("Lactate Gap" >17 mmol/L!)', 'Identical in true sepsis', 'Critical'],
          ['Urinary crystals', 'Monohydrate needle/spindle (often misread as hippurate!) + dihydrate octahedral envelope calcium oxalate crystals + Wood’s lamp fluorescein urine glow', 'Ethylene glycol', 'Critical'],
        ],
        'What causes a >15 mmol/L discrepancy ("Lactate Gap") between blood-gas and central-lab lactate assays, and what cofactor adjuncts accompany fomepizole + HD?',
        'Glycolate (major acid metabolite of ethylene glycol) structurally mimics L-lactate on blood-gas L-lactate oxidase electrodes while not reacting in central-lab LDH assays — proving late ethylene glycol poisoning even after the osmolal gap has normalised! Treat immediately with IV fomepizole + urgent intermittent HD + IV thiamine & pyridoxine (shunting glyoxylate harmlessly away from oxalate into alpha-hydroxy-beta-ketoadipate and glycine!)',
        'One of clinical toxicology’s fastest bedside diagnostic shortcuts while gas-chromatography ethylene glycol levels are sent out!',
        'elec_diag',
        'A massive "Lactate Gap" (sky-high blood-gas electrode lactate vs near-normal central-lab lactate) + hypocalcaemia + envelope/needle urinary oxalate crystals = ethylene glycol poisoning (glycolate electrode cross-reaction); give fomepizole + thiamine/pyridoxine + urgent HD.'
      ),
      f4(
        'mech',
        'Isopropyl Alcohol (Rubbing Alcohol / Hand Sanitiser) Ingestion — High Osmolal Gap + Acetonaemia WITHOUT Metabolic Acidosis!',
        'intoxicated patient who drank 500 mL of 70% isopropyl alcohol rubbing solution presents slurred and drowsy with fruity breath odour, measured serum osmolality 348 mOsm/kg (osmolal gap +52 mOsm/kg!), strongly positive 4+ nitroprusside serum/urine ACETONE, normal arterial pH (7.40), normal HCO3- (24 mmol/L), normal Anion Gap (10 mmol/L), and pseudo-elevated Jaffe creatinine (190 µmol/L with normal enzymatic Cr 78 µmol/L!).',
        [
          ['Acid-base & Ketones', 'Normal pH 7.40 + Normal AG 10 + Massive 4+ ACETONE + Osmolal gap +52!', 'Ketosis WITHOUT acidosis!', 'High'],
          ['Fomepizole trap', 'DO NOT give fomepizole in isopropanol! Blocking ADH prolongs CNS coma from parent isopropanol without preventing any toxic acid!', 'Supportive care only', 'Critical'],
        ],
        'Why does isopropyl alcohol produce severe ketonaemia WITHOUT acidosis, cause Jaffe "pseudo-AKI", and CONTRAINDICATE fomepizole?',
        'Alcohol dehydrogenase oxidises secondary alcohol isopropanol into ACETONE (a neutral ketone that cannot oxidise further into a carboxylic acid!), which cross-reacts on alkaline picrate Jaffe assays to mimic high creatinine; fomepizole is NOT indicated because parent isopropanol is a stronger CNS depressant than acetone—manage with supportive airway/hydration care (HD only if refractory hypotension/coma at >400–500 mg/dL)',
        'Classic triad of isopropanol: High Osmolal Gap + Positive Nitroprusside Acetone + NO Acidosis (+ Jaffe pseudo-creatinine rise)!',
        'elec_mech',
        'Isopropanol (rubbing alcohol) is metabolised by ADH to neutral ACETONE, causing High Osmolal Gap + 4+ Ketones WITHOUT metabolic acidosis (+ Jaffe pseudo-creatinine elevation); do NOT give fomepizole!'
      ),
      f4(
        'guide',
        'Correct Osmolality Calculation Formula — Including Ethanol Properly & Detecting Late Normal-Osmolal-Gap Poisoning',
        'presents 22 hours after drinking windscreen-washer fluid with bilateral central scotoma blindness, pH 6.98, HCO3- 4 mmol/L, AG 34 mmol/L, Na+ 140, urea 6.0, glucose 6.0 mmol/L, ethanol 0, and measured serum osmolality 301 mOsm/kg (calculated 2×140 + 6 + 6 = 292; Osmolal Gap = +9 mOsm/kg, "normal <10"!).',
        [
          ['Time post-ingestion', '22 hours (parent methanol already completely oxidised to lethal FORMATE ion!)', 'Zero osmolal gap late!', 'Critical'],
        ],
        'Why did the osmolal gap fall into the normal range (<10 mOsm/kg) while the patient went blind and severely acidotic?',
        'Only uncharged parent methanol contributes 1 mOsm/kg per mmol/L to the osmolal gap; once hepatic ADH oxidises methanol to charged Na+-formate, every mmol of formate is already counted inside 2 × [Na+] in the calculated osmolality (shifting 1-for-1 out of the osmolal gap and INTO the Anion Gap!) — NEVER rule out methanol or ethylene glycol based on a normal osmolal gap!',
        'Also remember small molecular weights amplify early osmolal gaps: 100 mg/dL of tiny methanol (MW 32) adds +31 mOsm/kg, ethanol (MW 46) adds +22 mOsm/kg, whereas larger ethylene glycol (MW 62) adds only +16 mOsm/kg (so even lethal 50 mg/dL ethylene glycol adds just +8 mOsm/kg!).',
        'elec_guide',
        'Never exclude methanol or ethylene glycol because the osmolal gap is <10 mOsm/kg: late presentations have already oxidised parent alcohol into formate/glycolate (normal osmolal gap + huge Anion Gap), and ethylene glycol’s higher MW (62) causes small early osmolal gaps!'
      ),
      f4(
        'comp',
        'Diethylene Glycol Mass-Poisoning / Brake-Fluid Syndrome — Anuric Cortical/Tubular Necrosis + Delayed Cranial/Sensorimotor Polyneuropathy',
        'ingests brake fluid / contaminated pharmaceutical syrup containing DIETHYLENE GLYCOL and develops mild early osmolal gap, HAGMA, transaminitis/pancreatitis, complete anuric AKI by Day 3 (non-oxalate proximal cortical necrosis from 2-hydroxyethoxyacetic acid [HEAA]!), and progressive bilateral facial diplegia, bulbar palsy, and ascending Guillain-Barré-like quadriparesis at Days 7–14!',
        [
          ['Signature delayed triad', 'Anuric AKI (NO oxalate crystals!) + Hepatitis/Pancreatitis + Delayed Day 7–14 Cranial & Ascending Peripheral Demyelinating Neuropathy!', 'Diethylene glycol (HEAA)', 'Critical'],
        ],
        'How does diethylene glycol toxicity differ pathologically from ethylene glycol toxicity?',
        'Diethylene glycol is oxidised by ADH/ALDH to 2-hydroxyethoxyacetic acid (HEAA) WITHOUT generating calcium oxalate crystals, causing devastating proximal tubular/cortical necrosis, hepatopancreatitis, and characteristic delayed bilateral cranial VII/bulbar palsies + sensorimotor demyelinating polyneuropathy — rescued by immediate fomepizole + urgent intermittent haemodialysis',
        'Repeatedly responsible for global paediatric/adult contaminated cough-syrup AKI outbreaks alongside brake-fluid ingestions.',
        'elec_comp',
        'Diethylene glycol (brake fluid / contaminated syrups) causes HAGMA + anuric AKI WITHOUT urinary oxalate crystals + delayed Day 7–14 cranial nerve VII diplegia and Guillain-Barré-like neuropathy (metabolite HEAA; treat with fomepizole + HD).'
      ),
    ],
  },
  {
    code: 'elec_22',
    bucketId: 'electrolytes_acid_base',
    topic: 'Electrolyte disorders',
    syndromeTitle: 'Endocrine-Renal Electrolyte Crosstalk — Primary Adrenal Insufficiency (Addison Crisis), Primary Aldosteronism Hypokalaemia, Ectopic ACTH Cushing Alkalosis & Hypercalcaemia of Thyrotoxicosis/Immobilisation/Vitamin A',
    guidelineIds: ['erbp_ese_hyponatraemia_2014', 'esh_2023_htn'],
    pathophysiology:
      'Primary adrenal insufficiency loses BOTH cortisol (which normally exerts tonic permissive suppression of hypothalamic AVP → severe euvolaemic/hypovolaemic SIADH-like hyponatraemia!) AND aldosterone (causing hyperkalaemia + Type 4 NAGMA + volume shock), whereas Secondary Pituitary ACTH Insufficiency loses ONLY cortisol (intact RAAS preserves aldosterone → severe euvolaemic hyponatraemia with NORMAL potassium and normal BP!).',
    kdigoRec:
      'Always check 09:00 serum cortisol / short Synacthen test before diagnosing idiopathic SIADH, because secondary ACTH deficiency is clinically and biochemically INDISTINGUISHABLE from SIADH!',
    euroUsRec:
      'Recognise Ectopic ACTH syndrome (small-cell lung cancer / bronchial carcinoid) presenting NOT with slow moon facies, but with fulminant hypertension + profound hypokalaemic metabolic alkalosis (K+ <2.2, HCO3- >38 mmol/L!) as extreme cortisol floods saturate renal 11-beta-HSD2!',
    trialEvidence:
      'Giving physiological hydrocortisone replacement in cortisol-deficient hyponatraemia abruptly removes non-osmotic AVP release, unleashing massive free-water diuresis and high ODS overcorrection risk unless Na+ and urine output are tracked q2–4h!',
    facets: [
      f4(
        'diag',
        'Primary Adrenal Insufficiency (Aldosterone + Cortisol Loss) vs Secondary Pituitary ACTH Insufficiency (Isolated Cortisol Loss Mimicking Pure SIADH!)',
        'compares two hyponatraemic patients (serum Na+ 119 mmol/L): Patient 1 has hyperpigmentation, BP 84/52 mmHg, urea 14.5 mmol/L, K+ 6.1 mmol/L, HCO3- 16 mmol/L; Patient 2 (post-immune-checkpoint ipilimumab/nivolumab hypophysitis!) is normotensive (124/76 mmHg), clinically euvolaemic, urea 3.1 mmol/L, urine Na+ 65 mmol/L, urine osmolality 490 mOsm/kg, NORMAL K+ (4.1 mmol/L), and NORMAL HCO3- (24 mmol/L), with 09:00 cortisol 28 nmol/L!',
        [
          ['Patient 1 (Addison primary AI)', 'Cortisol + Aldosterone lost → Hypovolaemia + Hyponatraemia + HYPERKALAEMIA + NAGMA', 'High ACTH', 'Critical'],
          ['Patient 2 (Hypophysitis secondary AI)', 'Cortisol lost / RAAS Aldosterone INTACT → Pure euvolaemic SIADH picture with NORMAL K+!', 'Low ACTH', 'Critical'],
        ],
        'Why does secondary pituitary ACTH insufficiency (e.g. checkpoint-inhibitor hypophysitis or Sheehan syndrome) lack hyperkalaemia while mimicking pure SIADH, and what happens when hydrocortisone starts?',
        'Zona glomerulosa aldosterone is regulated primarily by angiotensin II and K+ (NOT ACTH!), sparing K+ and volume while isolated cortisol deficiency unleashes hypothalamic AVP co-secretion — starting IV/oral hydrocortisone rapidly shuts off AVP, triggering brisk aquaresis that can dangerously overcorrect chronic Na+ >10 mmol/L/24h unless monitored closely with DDAVP/D5W backup!',
        'Immune checkpoint inhibitors (anti-CTLA-4 / anti-PD-1) frequently cause isolated ACTH hypophysitis presenting to nephrology as "SIADH"!',
        'elec_diag',
        'Primary adrenal insufficiency causes hypovolaemic hyponatraemia + hyperkalaemia, whereas secondary ACTH deficiency (e.g. checkpoint-inhibitor hypophysitis) spares RAAS aldosterone—mimicking pure normokalaemic SIADH; starting hydrocortisone triggers rapid aquaresis (watch for Na+ overcorrection!).'
      ),
      f4(
        'mech',
        'Fulminant Ectopic ACTH Syndrome — Renal 11-Beta-HSD2 Saturation Causing Extreme Hypokalaemic Alkalosis',
        '59-year-old heavy smoker with weight loss, hyperglycaemia, proximal myopathy, and a central hilar lung mass presents WITHOUT classic Cushingoid striae/habitus, BP 186/110 mmHg, serum K+ 1.9 mmol/L, serum HCO3- 43 mmol/L, pH 7.56, suppressed renin, SUPPRESSED aldosterone, and 09:00 serum cortisol 2,450 nmol/L (unsuppressed by high-dose dexamethasone).',
        [
          ['Renal protective enzyme overwhelmed', '11-beta-hydroxysteroid dehydrogenase type 2 (11-beta-HSD2) saturated by massive >2,000 nmol/L cortisol!', 'Cortisol binds MR directly', 'Critical'],
        ],
        'Why are both renin AND aldosterone suppressed despite severe mineralocorticoid hypertension and K+ 1.9 mmol/L?',
        'Cortisol has identical intrinsic binding affinity to aldosterone for the distal nephron mineralocorticoid receptor (MR), normally inactivated to cortisone by 11-beta-HSD2; massive ectopic ACTH cortisol (>1,500–2,500 nmol/L) overwhelms 11-beta-HSD2 capacity, flooding MR directly while suppressing endogenous renin and aldosterone — stabilise urgently with high-dose spironolactone/eplerenone + KCl + steroidogenesis blockade (ketoconazole/metyrapone/etomidate) + PJP prophylaxis!',
        'Also remember severe hypercortisolaemia at >1,500 nmol/L carries extreme Pneumocystis jirovecii and opportunistic fungal mortality—start co-trimoxazole PJP prophylaxis immediately!',
        'elec_mech',
        'Ectopic ACTH (SCLC) floods renal 11-beta-HSD2 with massive cortisol that activates mineralocorticoid receptors directly, causing severe hypertension + K+ <2.2 + HCO3- >38 + suppressed renin/aldosterone; treat with spironolactone/eplerenone + metyrapone/ketoconazole + PJP prophylaxis.'
      ),
      f4(
        'guide',
        'Immobilisation Hypercalcaemia in Adolescent Trauma / Spinal Cord Injury & Paget Disease',
        '17-year-old boy with high-baseline adolescent skeletal bone turnover immobilised in ICU 5 weeks after C5 tetraplegic spinal cord trauma develops nausea, polyuria, nephrolithiasis, corrected Ca2+ 3.28 mmol/L, hypercalciuria (14 mmol/day), SUPPRESSED PTH (0.5 pmol/L), suppressed 1,25(OH)2D, normal 25(OH)D, and elevated urinary N-telopeptide bone resorption markers.',
        [
          ['Mechanism', 'Abrupt loss of mechanical weight-bearing uncouples osteocyte sclerostin/RANKL, driving massive osteoclastic resorption exceeding GFR calciuretic capacity!', 'PTH & calcitriol suppressed', 'High'],
        ],
        'Which patient populations develop immobilisation hypercalcaemia, and what targeted therapy reverses it when early mobilisation is impossible?',
        'Occurs in states of HIGH baseline bone turnover abruptly immobilised (adolescents/young adults after spinal cord injury/burns, Paget disease of bone, or CKD/post-transplant hyperparathyroidism) — responds rapidly to isotonic 0.9% NaCl hydration PLUS a single antiresorptive dose of intravenous bisphosphonate (zoledronate/pamidronate if GFR ≥35) or subcutaneous denosumab',
        'Glucocorticoids are ineffective in immobilisation or thyrotoxic hypercalcaemia (unlike sarcoidosis); antiresorptive osteoclast blockade (bisphosphonate/denosumab) is specific.',
        'elec_guide',
        'Immobilisation hypercalcaemia strikes high-turnover skeletons (spinal cord injury in young adults, Paget disease) 3–8 weeks post-bedrest with suppressed PTH & suppressed 1,25(OH)2D; treat with 0.9% NaCl + IV bisphosphonate or denosumab.'
      ),
      f4(
        'comp',
        'Thyrotoxicosis-Induced PTH-Independent Hypercalcaemia & Beta-Blocker Effect',
        '38-year-old woman with untreated severe Graves hyperthyroidism (free T4 68 pmol/L, TSH <0.01 mU/L) has corrected serum calcium 2.88 mmol/L, high-normal serum phosphate (1.44 mmol/L), suppressed PTH (0.6 pmol/L), and low 1,25(OH)2D.',
        [
          ['Mechanism', 'Triiodothyronine (T3) directly stimulates nuclear thyroid receptors on osteoclasts/osteoblasts, accelerating bone remodelling resorption net calcium release!', 'Resolves with euthyroidism', 'High'],
        ],
        'What causes mild-to-moderate PTH-suppressed hypercalcaemia in ~15–20% of severe thyrotoxicosis, and what initial drug decreases both sympathetic symptoms AND hypercalcaemia while carbimazole takes effect?',
        'Direct T3 stimulation of osteoclastic bone resorption (suppressing PTH and raising serum PO4 slightly); non-selective beta-blockade with PROPRANOLOL rapidly blunts both beta-adrenergic symptoms/T4→T3 conversion AND directly reduces thyrotoxic hypercalcaemia alongside hydration and antithyroid carbimazole/methimazole (Note: if PTH is NOT suppressed, diagnose coexisting Primary Hyperparathyroidism!)',
        'Propranolol uniquely lowers serum Ca2+ acutely in thyrotoxic hypercalcaemia while thionamides restore euthyroidism.',
        'elec_comp',
        'Severe hyperthyroidism causes PTH-suppressed hypercalcaemia via direct T3 osteoclast stimulation; propranolol acutely lowers Ca2+ while antithyroid therapy restores euthyroidism (unsuppressed PTH signals coexisting PHPT).'
      ),
    ],
  },
  {
    code: 'elec_23',
    bucketId: 'electrolytes_acid_base',
    topic: 'Acid-base disorders',
    syndromeTitle: 'Lactic Acidosis Subtypes (Cohen-Woods Type A Hypoxic vs Type B Non-Hypoxic) — Warburg Lymphoma Effect, Beta-2 Agonists, Linezolid, Thiamine Beriberi & Cyanide/Metformin',
    guidelineIds: ['kdigo_aki_2012', 'kdigo_ckd_2024'],
    pathophysiology:
      'Normal humans produce ~1,500 mmol/day of lactate cleared 60–70% by the liver (Cori cycle gluconeogenesis/oxidation — paralyzed when arterial pH drops <7.0–7.1!) and 25–30% by the renal cortex; Type A = tissue O2 delivery failure (shock, mesenteric ischaemia, CO/cyanide), whereas Type B = intact global perfusion with accelerated aerobic glycolysis or mitochondrial block.',
    kdigoRec:
      'Differentiate innocuous beta-2-adrenergic aerobic glycolysis hyperlactataemia (salbutamol/adrenaline — benign prognosis!) from mesenteric ischaemia, occult sepsis, Warburg haematological malignancy, linezolid mitochondrial toxicity, or thiamine deficiency.',
    euroUsRec:
      'Recognise the Warburg Effect (aerobic glycolysis in Burkitt/DLBCL/acute leukaemia with extreme hypoglycaemia + lactate >10–15 mmol/L in a haemodynamically warm, normotensive patient — resolved ONLY by urgent cytoreductive chemotherapy, NOT fluid boluses!).',
    trialEvidence:
      'Prolonged (>2–4 weeks) linezolid inhibits human mitochondrial 16S rRNA protein synthesis (homologous to bacterial 23S rRNA!), causing severe reversible Type B lactic acidosis, optic/peripheral neuropathy, and thrombocytopenia even at normal GFR.',
    facets: [
      f4(
        'diag',
        'Type B Warburg-Effect Lactic Acidosis + Asymptomatic/Blunted Hypoglycaemia in Occult High-Grade Lymphoma/Leukaemia',
        '52-year-old haemodynamically warm, normotensive patient (BP 132/78 mmHg, HR 88 bpm, SpO2 99%, negative cultures, normal mesenteric CT angiogram) with night sweats, hepatosplenomegaly, and LDH 4,200 U/L has persistent blood L-lactate 14.8 mmol/L, pH 7.21, HCO3- 9 mmol/L, and recurrent refractory hypoglycaemia (glucose 2.1 mmol/L without neuroglycopenic coma because the brain uses the 14.8 mmol/L lactate as neuronal fuel!).',
        [
          ['Haemodynamic perfusion', 'Completely intact (Type B non-hypoxic lactic acidosis!)', 'Shocked in Type A', 'Normal'],
          ['Metabolic hallmark', 'Severe L-lactic acidosis + refractory tumour glucose consumption ("Warburg effect") where neurons burn lactate, masking neuroglycopenic symptoms!', 'Oncological emergency', 'Critical'],
        ],
        'What is the diagnosis and ONLY definitive treatment capable of clearing this 14.8 mmol/L lactate?',
        'Type B Warburg-effect lactic acidosis from high-grade lymphoma/leukaemia (tumour hexokinase II/HIF-1alpha overexpressing aerobic glycolysis converting massive glucose directly to lactate; note giving IV dextrose alone WITHOUT chemotherapy feeds tumour glycolysis and spikes lactate higher!) — urgent haematological biopsy and immediate cytoreductive chemotherapy/steroids (+ TLS prophylaxis)',
        'Remarkable clinical clue: patients remain wide awake at blood glucose 1.8–2.1 mmol/L because massive circulating L-lactate crosses monocarboxylate transporters to fuel brain ATP directly!',
        'elec_diag',
        'Normotensive warm patient + severe L-lactic acidosis (>10 mmol/L) + refractory "awake" hypoglycaemia + high LDH = Type B Warburg-effect lymphoma/leukaemia; requires urgent chemotherapy (IV dextrose alone feeds tumour lactate generation!).'
      ),
      f4(
        'mech',
        'Linezolid-Induced Mitochondrial 16S Ribosomal Toxicity — Reversible Type B Lactic Acidosis & Optic Neuropathy',
        'on haemodialysis completing Week 4 of oral linezolid 600 mg BD for VRE osteomyelitis develops nausea, painful stocking-glove paraesthesiae, blurred central colour vision, thrombocytopenia (58 ×10⁹/L), pH 7.19, HCO3- 10 mmol/L, AG 24, and L-lactate 11.2 mmol/L with normal BP and negative sepsis workup.',
        [
          ['Duration of linezolid', '28 days (toxicity jumps sharply >14–28 days and in CKD due to accumulated inactive metabolites PNU-142300/142586!)', '≤14d safest', 'Critical'],
        ],
        'What cross-kingdom ribosomal homology causes linezolid lactic acidosis, optic neuropathy, and myelosuppression?',
        'Linezolid binds bacterial 23S rRNA, which shares structural homology with human mitochondrial 16S rRNA — inhibiting Complex I/IV oxidative phosphorylation after >2 weeks (accelerated in CKD where renally cleared linezolid metabolites accumulate!) — discontinue linezolid immediately (+ thiamine cofactor; urgent HD rapidly clears accumulated metabolites and lactate)',
        'Although parent linezolid package labelling claims "no renal dose adjustment", renal accumulation of major metabolites triples thrombocytopenia and mitochondrial lactic acidosis in CKD G4–G5D!',
        'elec_mech',
        'Linezolid (>2 weeks, amplified in CKD) inhibits human mitochondrial 16S rRNA protein synthesis, causing severe Type B lactic acidosis, optic/peripheral neuropathy, and thrombocytopenia; stop linezolid immediately.'
      ),
      f4(
        'guide',
        'Benign Beta-2-Adrenergic Hyperlactataemia During Acute Severe Asthma Salbutamol Therapy vs Septic Shock',
        '22-year-old treated for acute severe asthma with continuous nebulised salbutamol (20 mg over 2 hours) has improving bronchospasm, silent-chest resolved, SpO2 98%, BP 128/74 mmHg, PaCO2 34 mmHg, YET arterial L-lactate rises from 1.4 to 6.8 mmol/L (pH 7.33, HCO3- 17 mmol/L).',
        [
          ['Mechanism', 'Beta-2-adrenoceptor cAMP stimulation of skeletal-muscle glycogenolysis + Na+/K+-ATPase ATP turnover -> pyruvate overload spilling into benign L-lactate!', 'Type B2 drug effect', 'Normal'],
        ],
        'What mistake occurs if clinicians treat salbutamol-induced hyperlactataemia as "septic/respiratory shock" with 3 L IV crystalloid boluses or escalating nebulisers?',
        'Salbutamol (and IV adrenaline) directly stimulates beta-2 skeletal-muscle glycolysis, commonly raising L-lactate to 5–9 mmol/L while airways IMPROVE — misinterpreting rising lactate as "worsening asthma fatigue" leads to MORE salbutamol ("chasing the tail" paradoxical tachypnoea!) or harmful fluid overload; step down beta-2 frequency as clinical bronchospasm resolves!',
        'Paradoxical Kussmaul tachypnoea from salbutamol lactic acidosis can fool clinicians into thinking bronchospasm is worsening—auscultate the chest and check peak flow!',
        'elec_guide',
        'High-dose nebulised salbutamol (or IV adrenaline) causes benign Type B beta-2 glycolytic hyperlactataemia (5–9 mmol/L); do not give unnecessary fluid boluses or escalate salbutamol into paradoxical Kussmaul tachypnoea when bronchospasm has improved.'
      ),
      f4(
        'comp',
        'Shoshin Wet Beriberi (Acute Fulminant Thiamine Deficiency) — Refractory High-Output Shock + Severe Lactic Acidosis Reversed in Hours by IV Thiamine',
        'patient on long-term TPN during a multivitamin shortage (or chronic malnutrition / post-bariatric vomiting / continuous CRRT without micronutrient replacement!) develops vasodilated high-output biventricular shock, jugular venous distension, clear sepsis cultures, pH 7.08, and vasopressor-refractory L-lactate 16.5 mmol/L.',
        [
          ['Enzymatic block', 'Thiamine pyrophosphate (B1) is the obligate cofactor for Pyruvate Dehydrogenase (entry into Krebs cycle!) and alpha-ketoglutarate dehydrogenase', 'Pyruvate shunted 100% to lactate!', 'Critical'],
        ],
        'What diagnostic-therapeutic intervention dramatically reverses shock and clears 16 mmol/L lactate within 4–6 hours in Shoshin beriberi?',
        'Immediate high-dose intravenous THIAMINE (200–500 mg IV TDS), which restores mitochondrial pyruvate dehydrogenase flux within hours — rapidly raising systemic vascular resistance and clearing refractory lactic acidosis (note CRRT continuously strips water-soluble thiamine >4–8 mg/day unless replaced!)',
        'Always administer empiric high-dose IV thiamine in unexplained refractory lactic acidosis on CRRT, TPN, bariatric surgery, or malnutrition.',
        'elec_comp',
        'Fulminant thiamine (B1) deficiency (Shoshin wet beriberi — TPN, bariatric surgery, prolonged CRRT) paralyzes pyruvate dehydrogenase, causing high-output shock + extreme lactic acidosis rapidly reversed within hours by high-dose IV thiamine.'
      ),
    ],
  },
  {
    code: 'elec_24',
    bucketId: 'electrolytes_acid_base',
    topic: 'Acid-base disorders',
    syndromeTitle: 'Dialysis & CRRT Acid-Base Disorders — Regional Citrate Anticoagulation Toxicity (Total/Ionised Calcium Ratio >2.5) vs Citrate Metabolic Alkalosis ("Citrate Overload") & Post-HD Rebound',
    guidelineIds: ['kdigo_aki_2012'],
    pathophysiology:
      'In Regional Citrate Anticoagulation (RCA) on CRRT, 1 mmol of infused trisodium citrate metabolized by healthy liver/muscle Krebs cycles yields 3 mmol of SODIUM BICARBONATE: therefore "Citrate OVERLOAD" (excess citrate delivery with intact liver metabolism) causes METABOLIC ALKALOSIS + normal Ca ratio, whereas "Citrate ACCUMULATION / TOXICITY" (failed hepatic/shock mitochondrial metabolism!) causes HIGH-ANION-GAP ACIDOSIS + falling ionised Ca2+ + RISING Total Ca + Total:Ionised Ca ratio >2.5!',
    kdigoRec:
      'Monitor circuit ionised Ca2+ (0.25–0.35 mmol/L), systemic patient ionised Ca2+ (1.10–1.30 mmol/L), arterial blood gases, AND the daily Total-to-Ionised Serum Calcium Ratio (stop/halve citrate if Total/Ionised Ca ratio >2.5!).',
    euroUsRec:
      'Distinguish benign reversible citrate overload alkalosis (fixed simply by lowering blood/citrate flow or INCREASING dialysate flow so more citrate diffuses into effluent before reaching the patient!) from lethal citrate toxicity in cardiogenic/septic shock or acute liver failure.',
    trialEvidence:
      'RICH JAMA 2020 confirmed RCA achieves significantly longer filter life (~47h vs 26h) with lower bleeding than systemic heparin on CRRT, requiring disciplined Total:Ionised Ca ratio protocol adherence.',
    facets: [
      f4(
        'diag',
        'Distinguishing Benign "Citrate Overload" (Metabolic Alkalosis) from Lethal "Citrate Accumulation/Toxicity" (HAGMA + Total/Ionised Ca Ratio >2.5)',
        'compares two ICU patients on Regional Citrate Anticoagulation CVVHD: Patient 1 (recovering pancreatitis, normal liver/lactate) develops arterial pH 7.53, HCO3- 37 mmol/L, systemic ionised Ca2+ 1.18 mmol/L, total Ca 2.35 mmol/L (Total/iCa ratio = 1.99); Patient 2 (worsening ischaemic hepatitis, lactate 11.4 mmol/L, ALT 3,200 U/L) develops pH 7.16, HCO3- 11 mmol/L, rising AG (26), falling systemic ionised Ca2+ (0.82 mmol/L despite escalating IV CaCl2 infusion!), rising total serum Ca (3.12 mmol/L), and Total/Ionised Ca ratio = 3.80!',
        [
          ['Patient 1 (Citrate Overload)', 'Intact liver converts excess trisodium citrate → 3 NaHCO3- = Metabolic ALKALOSIS + normal Total/iCa ratio (<2.5)', 'Increase Qd / reduce Qb-citrate', 'High'],
          ['Patient 2 (Citrate Toxicity)', 'Shocked/failing liver CANNOT metabolise Ca-citrate complexes = HAGMA + Low iCa + High Total Ca + Total/iCa ratio >2.5 (3.80!)', 'STOP citrate immediately!', 'Critical'],
        ],
        'How are Patient 1 ("Citrate Overload") and Patient 2 ("Citrate Toxicity") managed oppositely on CRRT?',
        'Patient 1 has benign Citrate Overload (intact hepatic conversion of 1 citrate → 3 HCO3-): keep RCA running, INCREASE dialysate flow rate (wash more citrate into effluent!) or decrease blood/citrate rate; Patient 2 has life-threatening Citrate Accumulation/Toxicity (Total/Ionised Ca ratio >2.5 = unmetabolised calcium-citrate complexes accumulating as unmeasured strong anions): STOP citrate anticoagulation IMMEDIATELY, run anticoagulant-free CRRT with high dialysate flow to clear citrate, and bolster IV calcium!',
        'The single highest-yield ICU nephrology calculation on the ESENeph examination!',
        'elec_diag',
        'On RCA-CRRT: Citrate OVERLOAD (intact liver) = Metabolic Alkalosis + normal Total/iCa <2.5 (fix by increasing dialysate flow or lowering blood/citrate rate); Citrate TOXICITY (liver/shock failure) = HAGMA + falling iCa + rising Total Ca + Total/iCa ratio >2.5 (STOP citrate immediately!).'
      ),
      f4(
        'mech',
        'Why Total Serum Calcium Rises While Ionised Calcium Falls During Citrate Accumulation',
        'in cardiogenic shock on RCA-CVVHDF requires hourly upward titration of the post-filter calcium chloride syringe pump to keep systemic ionised Ca2+ near 0.95 mmol/L; laboratory colorimetric TOTAL serum calcium rises steadily from 2.20 to 3.35 mmol/L (Total/iCa ratio = 3.53).',
        [
          ['Total serum Ca composition', 'Ionised free Ca2+ + Albumin-bound Ca + Complexed Ca (Ca-Citrate!)', '2.20–2.60', 'Critical'],
        ],
        'What analytical chemistry explains RISING total serum calcium simultaneous with FALLING free ionised calcium?',
        'Unmetabolised citrate chelates free Ca2+ (lowering ionised Ca2+ and triggering nurses/protocols to infuse MORE post-filter CaCl2!), while colorimetric total-calcium assays measure BOTH free Ca2+ AND circulating calcium-citrate complexes — driving Total Ca skyward and pushing Total/Ionised Ca above the >2.5 diagnostic threshold!',
        'Always calculate Total Calcium (mmol/L) ÷ Ionised Calcium (mmol/L) in same units (both in mmol/L! Normal ratio ~2.0; >2.5 = citrate accumulation).',
        'elec_mech',
        'Total/Ionised Ca ratio (both in mmol/L!) exceeds 2.5 in citrate toxicity because unmetabolised citrate chelates free iCa (prompting escalating IV Ca infusions) while total Ca assays count accumulated Ca-citrate complexes.'
      ),
      f4(
        'guide',
        'CRRT-Induced Hypophosphataemia & Low-Carbonate/Phosphate-Containing Replacement Fluids',
        'after 72 hours of high-dose CVVHDF (35 mL/kg/h using standard phosphate-free dialysate/replacement bags) fails a spontaneous breathing trial due to severe respiratory muscle weakness; serum phosphate has plunged from 1.95 to 0.28 mmol/L and serum K+ is 3.4 mmol/L.',
        [
          ['Incidence on standard CRRT >48h', 'Occurs in >50–65% of prolonged CRRT runs using 0 mmol/L PO4 bags!', 'Preventable!', 'Critical'],
        ],
        'What proactive fluid change prevents iatrogenic ventilator-prolonging hypophosphataemia on continuous KRT?',
        'Switch to commercial PHOSPHATE-CONTAINING CRRT dialysate/replacement solutions (1.0–1.2 mmol/L inorganic phosphate + 4.0 mmol/L K+) as soon as serum phosphate enters the normal range (<1.5 mmol/L), rather than waiting for severe <0.4 mmol/L ATP depletion and hazardous bolus IV phosphate infusions!',
        'Standard CRRT fluids were designed for acute Day-1 hyperphosphataemia and contain ZERO phosphate—continuing 0 mmol/L PO4 bags past 24–48h strips ~40–60 mmol PO4/day, paralysing the diaphragm.',
        'elec_guide',
        'Switch CRRT solutions proactively to commercial phosphate-containing (1.0–1.2 mmol/L PO4) bags once serum PO4 falls <1.5 mmol/L to prevent iatrogenic diaphragmatic ventilator failure.'
      ),
      f4(
        'comp',
        'Severe Acidaemia Correction Paradox — Why Rapid Systemic NaHCO3- Infusions During Cardiopulmonary Arrest / Hypoventilation Can Worsen Intracellular Myocardial & Cerebral Acidosis',
        'intubated on fixed-minute-volume controlled ventilation with severe hypercapnic respiratory failure (PaCO2 78 mmHg) receives two rapid 50 mL boluses of hypertonic 8.4% sodium bicarbonate (100 mmol HCO3-); end-tidal CO2 and PaCO2 surge immediately to 98 mmHg while blood pressure drops.',
        [
          ['Henderson-Hasselbalch mass action', 'Infused HCO3- + H+ -> H2CO3 -> H2O + CO2 (100 mmol NaHCO3- generates ~2.2 LITRES of CO2 gas that MUST be exhaled by lungs!)', 'CO2 crosses cell membranes 100× faster than HCO3-!', 'Critical'],
        ],
        'Why does infusing hypertonic 8.4% NaHCO3- when alveolar ventilation cannot clear the generated CO2 worsen intracellular brain and myocardial acidosis?',
        'Each 100 mmol of 8.4% NaHCO3- reacts with H+ to generate >2.2 L of dissolved CO2; when lungs cannot exhale that CO2 load, lipophilic CO2 diffuses instantaneously across myocardial and blood-brain barriers while polar charged HCO3- stays outside — paradoxically LOWERING intracellular pH and depressing myocardial contractility!',
        'Explains why BICAR-ICU used gentler 4.2% isotonic-leaning infusions paired with active ventilatory CO2 clearance.',
        'elec_comp',
        'Rapid hypertonic 8.4% NaHCO3- generates massive CO2; if alveolar ventilation cannot blow off CO2, lipid-soluble CO2 crosses rapidly into cardiomyocytes and neurons (while polar HCO3- stays extracellular), worsening intracellular acidosis!'
      ),
    ],
  },
  {
    code: 'elec_25',
    bucketId: 'electrolytes_acid_base',
    topic: 'Acid-base disorders',
    syndromeTitle: 'Integrated Osmolality & Urine Electrolyte Synthesis — Calculating Electrolyte-Free Water Clearance',
    guidelineIds: ['erbp_ese_hyponatraemia_2014'],
    pathophysiology:
      'Because urea equilibrates freely across cell membranes (an "ineffective osmole"), true renal impact on serum [Na+] is governed strictly by Electrolyte-Free Water Clearance: EFWC = Urine Volume × (1 - [(UNa + UK) / Serum Na+]).',
    kdigoRec:
      'Apply EFWC rather than classical osmolar free-water clearance whenever predicting directional 24-hour serum sodium trajectory.',
    euroUsRec:
      'ERBP/ESE 2014 uses the Furst ratio [(UNa + UK) / Serum Na+] directly from EFWC: <0.5 = brisk renal free-water excretion (serum Na+ will RISE without fluids); >1.0 = negative EFWC (kidneys are retaining free water; serum Na+ will FALL unless solute/urea/vaptan or hypertonic NaCl is given).',
    trialEvidence:
      'Quantitative EFWC bedside prediction eliminates guesswork in dysnatraemia ward management.',
    facets: [
      f4(
        'diag',
        'Quantitative Prediction of Serum Sodium Trajectory Using Electrolyte-Free Water Clearance',
        'recovering from acute tubular necrosis passes 3.0 L/day of polyuric urine containing UNa 35 mmol/L, UK 15 mmol/L, and Uurea 220 mmol/L (measured Uosm 340 mOsm/kg > plasma 290 mOsm/kg!), while serum Na+ is 140 mmol/L and intravenous fluids are stopped.',
        [
          ['Classical osmolar free-water clearance', 'NEGATIVE (because Uosm 340 > Posm 290 — falsely suggesting water retention!)', 'Misleading due to urea!', 'High'],
          ['Electrolyte-Free Water Clearance', '3.0 L × (1 - [(35 + 15) / 140]) = +1.93 L/day pure electrolyte-free water LOSS!', 'Predicts hypernatraemia!', 'Critical'],
        ],
        'Will serum sodium RISE or FALL over the next 24 hours without oral/IV water intake, and why did classical osmolar clearance mislead?',
        'Serum sodium will RISE sharply into hypernatraemia because (UNa + UK) = 50 mmol/L is far below serum Na+ (140 mmol/L), yielding +1.93 L/day of net electrolyte-free water loss — classical osmolar clearance is fooled by high urinary urea (220 mmol/L), which is an ineffective osmole that does not hold extracellular sodium!',
        'Master equation of clinical dysnatraemia: compare (UNa + UK) directly against Serum Na+, ignoring urinary urea!',
        'elec_diag',
        'Predict serum Na+ trajectory via Electrolyte-Free Water Clearance: when (UNa + UK) < Serum Na+, kidneys excrete free water and serum Na+ RISES—even when high urinary urea makes total Uosm >300 mOsm/kg!'
      ),
    ],
  },
];

export const U13_BLUEPRINTS = compileOntologyUnits(U13_UNITS);
