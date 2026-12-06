import { compileOntologyUnits, f4, type OntologyDiseaseUnit } from './ontologyCompiler';

const U12_UNITS: OntologyDiseaseUnit[] = [
  {
    code: 'elec_01',
    bucketId: 'electrolytes_acid_base',
    topic: 'Electrolyte disorders',
    syndromeTitle: 'Acute Symptomatic Hyponatraemia & Hypertonic 3% Saline Rescue (ERBP/ESE 2014) vs Osmotic Demyelination Prevention',
    guidelineIds: ['erbp_ese_hyponatraemia_2014'],
    pathophysiology:
      'Acute (<48h) hypotonic hyponatraemia drives astrocyte swelling and uncal herniation before organic osmolyte extrusion completes, whereas rapid overcorrection (>8–10 mmol/L/24h) of chronic (>48h) hyponatraemia shrinks osmolyte-depleted astrocytes causing central pontine osmotic demyelination.',
    kdigoRec:
      'Verify true hypotonicity (measured serum osmolality <275 mOsm/kg) before diagnosing hypotonic hyponatraemia.',
    euroUsRec:
      'ERBP/ESE 2014 recommends an immediate 150 mL intravenous bolus of 3% hypertonic NaCl over 20 minutes (repeatable to achieve a rapid 5 mmol/L rise) for severe cerebral symptoms, strictly capping total 24-hour correction at ≤10 mmol/L (≤8 mmol/L in high-ODS-risk malnutrition/alcoholism/hypokalaemia).',
    trialEvidence:
      'SALSA RCT confirmed rapid intermittent bolus 3% NaCl achieved target early Na+ increments faster with less need for re-lowering than slow continuous 3% NaCl infusion.',
    facets: [
      f4(
        'diag',
        'Immediate Emergency Management of Seizures from Acute Exercise/MDMA Hyponatraemia (ERBP/ESE 2014)',
        'collapses with a generalised tonic-clonic seizure at the finish line of a marathon (or after MDMA ingestion with massive water intake); serum sodium is 113 mmol/L and measured osmolality is 236 mOsm/kg.',
        [
          ['Serum sodium', '113 mmol/L', '135–145', 'Critical'],
          ['Measured serum osmolality', '236 mOsm/kg', '275–295', 'Critical'],
        ],
        'What immediate first-line bolus regimen is recommended by ERBP/ESE 2014 guidelines?',
        'Administer an immediate 150 mL intravenous bolus of 3% hypertonic saline over 20 minutes, rechecking serum Na+ and repeating 150 mL 3% NaCl targeting an initial 5 mmol/L rise in the first hour to arrest cerebral herniation',
        'A rapid 4–6 mmol/L serum Na+ rise reduces brain volume enough to halve intracranial pressure and halt seizures (SALSA & ERBP 2014).',
        'elec_diag',
        'Treat hyponatraemic seizures/coma immediately with a 150 mL IV bolus of 3% hypertonic NaCl over 20 minutes targeting a 5 mmol/L first-hour rise.'
      ),
      f4(
        'mech',
        'Brisk Aquaresis Overcorrection Trap After Volume Repletion or Desmopressin Withdrawal',
        'with chronic thiazide- and hypovolaemia-induced hyponatraemia (initial Na+ 106 mmol/L, K+ 2.7 mmol/L, chronic alcohol excess) receives 0.9% saline + IV KCl; 10 hours later urine output surges to 450 mL/h (urine osmolality 65 mOsm/kg) and serum Na+ has already jumped to 120 mmol/L (+14 mmol/L in 10h!).',
        [
          ['10-hour Na+ jump', '106 → 120 mmol/L (+14 mmol/L; safe ceiling ≤6–8 mmol/L/24h!)', '≤8 mmol/L/24h', 'Critical'],
          ['Urine osmolality', '65 mOsm/kg (abrupt suppression of endogenous ADH)', '>100', 'Low'],
        ],
        'What caused this dangerous Na+ surge and what immediate "rescue brake" prevents osmotic demyelination syndrome (ODS)?',
        'Restoring intravascular volume abruptly turned off baroreceptor ADH (releasing massive free-water aquaresis), compounded by intracellular K+ shift — immediately administer parenteral desmopressin (DDAVP 2 µg) PLUS intravenous 5% dextrose water to re-lower serum Na+ back within +6–8 mmol/L of baseline',
        'Remember also that 1 mmol of retained K+ raises serum Na+ identically to 1 mmol of Na+ (Edelman equation); DDAVP clamp + D5W actively reverses early overcorrection before astrocyte apoptosis.',
        'elec_mech',
        'When chronic hyponatraemia overcorrects (>8–10 mmol/L/24h) via brisk free-water diuresis, clamp aquaresis with IV desmopressin + 5% dextrose to re-lower Na+.'
      ),
      f4(
        'guide',
        'Excluding Pseudohyponatraemia & Hyperglycaemic Translocational Hyponatraemia',
        'with IgG myeloma (total protein 118 g/L) has indirect ion-selective electrode (ISE) serum Na+ 121 mmol/L with normal measured osmolality (288 mOsm/kg), while a DKA patient has serum glucose 45.5 mmol/L and measured Na+ 124 mmol/L.',
        [
          ['Patient 1 direct blood-gas ISE Na+', '139 mmol/L (indirect ISE dilution artefact)', '135–145', 'Normal'],
          ['Patient 2 Katz/Hillier corrected Na+', '~136–139 mmol/L (+1.6 to +2.4 mmol/L per 5.5 mmol/L glucose >5.5)', '135–145', 'Normal'],
        ],
        'How do pseudohyponatraemia and hyperglycaemic translocational hyponatraemia differ in true plasma tonicity?',
        'Pseudohyponatraemia (paraproteinaemia/severe hypertriglyceridaemia on diluted indirect ISE) is ISO-OSMOLAR (288 mOsm/kg; direct whole-blood ABG ISE reads normal 139 mmol/L), whereas hyperglycaemic hyponatraemia is HYPER-OSMOLAR (>315 mOsm/kg, drawing intracellular water outward)',
        'Administering hypertonic saline to either condition is harmful; always verify measured serum osmolality and whole-blood direct ISE.',
        'elec_guide',
        'Indirect-ISE pseudohyponatraemia is iso-osmolar (normal on direct ABG ISE); hyperglycaemic hyponatraemia is hyper-osmolar (~2.0–2.4 mmol/L Na+ drop per 5.5 mmol/L glucose rise).'
      ),
      f4(
        'comp',
        'Delayed Biphasic Presentation of Osmotic Demyelination Syndrome (ODS)',
        'malnourished patient whose chronic Na+ of 104 mmol/L was corrected to 126 mmol/L in 24 hours initially wakes up lucidly on Day 2, then on Day 5 develops progressive dysarthria, dysphagia, spastic quadriparesis, and "locked-in" horizontal gaze palsy.',
        [
          ['Timing post-overcorrection', 'Days 2–6 ("biphasic" neurological deterioration)', 'Delayed', 'Critical'],
          ['Brain MRI DWI/T2', 'Central pontine trident/bat-wing demyelination sparing corticospinal periphery initially', 'Normal', 'Critical'],
        ],
        'What classic clinical course and high-risk triad characterise Osmotic Demyelination Syndrome?',
        'Biphasic course (initial improvement from cerebral oedema resolution followed 2–6 days later by pseudobulbar palsy and locked-in quadriparesis), highest in chronic Na+ ≤105 mmol/L combined with alcoholism, malnutrition, liver cirrhosis, or concurrent hypokalaemia',
        'Brain MRI can be normal in the first week of ODS and turns positive on DWI/T2 by weeks 1–2; prevention (≤6–8 mmol/L/24h limit in high-risk patients) is paramount.',
        'elec_comp',
        'ODS presents biphasically 2–6 days after rapid correction (>8 mmol/L/24h) of chronic hyponatraemia, especially with alcoholism, malnutrition, cirrhosis, or hypokalaemia.'
      ),
    ],
  },
  {
    code: 'elec_02',
    bucketId: 'electrolytes_acid_base',
    topic: 'Electrolyte disorders',
    syndromeTitle: 'SIADH vs Cerebral Salt Wasting, "Tea & Toast" Beer Potomania, Oral Urea & V2-Receptor Antagonists (ERBP/ESE 2014)',
    guidelineIds: ['erbp_ese_hyponatraemia_2014'],
    pathophysiology:
      'In SIADH, non-osmotic AVP inserts collecting-duct V2/AQP2 channels concentrating urine (>100, often >300–500 mOsm/kg); isotonic 0.9% NaCl (308 mOsm/kg) WORSENS hyponatraemia whenever urine osmolality exceeds 308 mOsm/kg ("desalination" phenomenon)!',
    kdigoRec:
      'Always exclude hypothyroidism and secondary/primary adrenal insufficiency (morning cortisol / Synacthen test) AND verify clinical euvolaemia + urine Na+ >30 mmol/L before diagnosing SIADH.',
    euroUsRec:
      'ERBP/ESE 2014 recommends fluid restriction first-line in chronic mild-moderate SIADH (poorly effective if urine osmolality >500 mOsm/kg or Furst ratio [Urine Na + K]/Serum Na >1.0!), with oral urea (15–60 g/day) or loop diuretic + oral NaCl preferred second-line, and cautious vaptan use avoiding overcorrection.',
    trialEvidence:
      'SALT-1/SALT-2 proved tolvaptan raises serum Na+ in SIADH/HF/cirrhosis, though ERBP 2014 cautions against vaptans in severe hyponatraemia (<125 mmol/L) due to unpredictable rapid aquaresis and hepatotoxicity at high ADPKD doses.',
    facets: [
      f4(
        'diag',
        'Why 0.9% Isotonic Saline Worsens Serum Sodium in High-Osmolality SIADH ("Desalination")',
        'with small-cell lung cancer SIADH (serum Na+ 121 mmol/L, serum osmolality 252 mOsm/kg, urine osmolality 616 mOsm/kg, urine Na+ 88 mmol/L) is given 1,000 mL of 0.9% NaCl (154 mmol Na+, 308 mOsm) overnight; morning serum Na+ DROPS to 118 mmol/L.',
        [
          ['Infused 0.9% NaCl', '1.0 L = 308 mOsm total solute', 'Isotonic', 'Normal'],
          ['Urine osmolality fixed', '616 mOsm/kg (excretes all 308 mOsm in just 500 mL urine, retaining 500 mL pure water!)', '>308 mOsm/kg', 'Critical'],
        ],
        'What quantitative renal physiology explains why 1 L of 0.9% saline lowered serum Na+ from 121 to 118 mmol/L?',
        'Because euvolaemic SIADH promptly excretes the infused 308 mOsm NaCl load inside just 0.5 L of 616 mOsm/kg urine, leaving 0.5 L of electrolyte-free water retained systemically ("desalination")',
        '0.9% NaCl ALWAYS worsens SIADH whenever urine osmolality exceeds ~308 mOsm/kg (and Furst ratio [UNa+UK]/SNa >1.0 predicts failure of fluid restriction alone).',
        'elec_diag',
        'Never give 0.9% NaCl in SIADH when urine osmolality >308 mOsm/kg—fixed hypertonic natriuresis excretes the salt in half the volume and retains free water ("desalination").'
      ),
      f4(
        'mech',
        'Low-Solute Intake Hyponatraemia ("Beer Potomania" / "Tea & Toast") & Minimum Obligate Urine Osmolality',
        'elderly widow subsisting on sweet tea and white toast (daily dietary solute ~150 mOsm/day vs normal 600–900 mOsm/day) drinks 4 L of water daily and presents confused with serum Na+ 112 mmol/L, urine osmolality 55 mOsm/kg (maximally dilute!), and urine Na+ <10 mmol/L.',
        [
          ['Urine osmolality', '55 mOsm/kg (<100 mOsm/kg = ADH completely suppressed!)', '50–1,200', 'Low'],
          ['Max daily urine ceiling', '150 mOsm ÷ 50 mOsm/kg = 3.0 L/day maximum water excretion!', 'Exceeded by 4 L intake', 'Critical'],
        ],
        'Why did severe hyponatraemia develop despite maximally suppressed ADH, and why is intravenous saline / solute loading uniquely dangerous here?',
        'Even at maximal urinary dilution (50 mOsm/kg), 150 mOsm/day of dietary urea/electrolytes allows excretion of at most 3 L/day urine (150 ÷ 50); sudden IV 0.9% NaCl supplies abundant solute (308 mOsm/L), instantly unleashing 6+ L of dilute urine (308 ÷ 50) and catastrophic >15 mmol/L Na+ overcorrection!',
        'Beer potomania and tea-and-toast carry the HIGHEST overcorrection/ODS risk on wards—restrict fluids gently and monitor Na+ + hourly urine output closely with preemptive D5W ready.',
        'elec_mech',
        'Urine osmolality <100 mOsm/kg indicates primary polydipsia or low-solute "beer potomania / tea-and-toast" (daily max urine = daily solute ÷ min Uosm); giving IV NaCl triggers explosive aquaresis and ODS!'
      ),
      f4(
        'guide',
        'Second-Line Chronic SIADH Therapy When Fluid Restriction Fails — Oral Urea (ERBP 2014)',
        'with chronic neurosurgical SIADH (serum Na+ 124 mmol/L, urine osmolality 560 mOsm/kg, urine Na+ 105 mmol/L, urine K+ 45 mmol/L; Furst ratio [105+45]/124 = 1.21) fails to improve despite strict 800 mL/day fluid restriction.',
        [
          ['Furst ratio (UNa + UK) / SNa', '1.21 (>1.0 = zero electrolyte-free water excretion!)', '<0.5', 'High'],
        ],
        'Why is fluid restriction predicted to fail when (UNa + UK)/SNa >1.0, and what physiological oral therapy is endorsed by ERBP/ESE 2014?',
        'When urinary (Na+ + K+) exceeds serum Na+, the kidney is actually generating NEGATIVE free water; oral osmotic urea (15–30 g/day) obligates renal electrolyte-free water excretion safely and predictably without vaptan hepatotoxicity or cost',
        'Adding 30 g oral urea (= 500 mOsm non-reabsorbed distal osmotic load) into 500 mOsm/kg urine forces 1,000 mL of additional electrolyte-free water excretion daily!',
        'elec_guide',
        'When Furst ratio (UNa + UK)/SNa >1.0 or Uosm >500 mOsm/kg, fluid restriction fails; ERBP 2014 recommends oral urea (15–60 g/day) or low-dose loop diuretic + oral NaCl.'
      ),
      f4(
        'comp',
        'Distinguishing Subarachnoid Haemorrhage Cerebral Salt Wasting (CSW) from SIADH & Urate Fractional Excretion',
        'Day 5 after aneurysmal subarachnoid haemorrhage develops hyponatraemia (Na+ 123 mmol/L), urine osmolality 480 mOsm/kg, urine Na+ 135 mmol/L, orthostatic hypotension, sunken jugular veins, negative cumulative fluid balance (-2.8 L), haematocrit rise, and persistently elevated FEurate (>11%) EVEN AFTER Na+ normalisation.',
        [
          ['Extracellular volume status', 'Frankly hypovolaemic (negative fluid balance, postural drop)', 'Euvolaemic in SIADH', 'Critical'],
          ['FEurate after Na+ correction', 'Remains >11% in CSW (normalises <10% in SIADH!)', '4–11%', 'High'],
        ],
        'Why would standard SIADH fluid restriction be catastrophic in this subarachnoid haemorrhage patient?',
        'Fluid restriction in hypovolaemic Cerebral Salt Wasting precipitates fatal cerebral vasospasm and delayed cerebral infarction — treat CSW with isotonic/hypertonic NaCl volume restoration (+/- fludrocortisone mineralocorticoid support)',
        'Both SIADH and CSW feature hypouricaemia + FEurate >11% acutely, but true volume depletion + persistent FEurate >11% after Na+ correction distinguishes CSW, where fluid restriction induces cerebral infarction.',
        'elec_comp',
        'In subarachnoid haemorrhage with hypovolaemic hyponatraemia (Cerebral Salt Wasting), NEVER fluid-restrict (triggers cerebral vasospasm/infarction)—restore volume with 0.9%/3% NaCl +/- fludrocortisone.'
      ),
    ],
  },
  {
    code: 'elec_03',
    bucketId: 'electrolytes_acid_base',
    topic: 'Electrolyte disorders',
    syndromeTitle: 'Hypernatraemia & Polyuria-Polydipsia Syndromes — Central (AVP Deficiency) vs Nephrogenic (AVP Resistance: Lithium/AQP2/AVPR2) & Copeptin Testing',
    guidelineIds: ['kdigo_ckd_2024'],
    pathophysiology:
      'Sustained hypernatraemia (>145 mmol/L) NEVER develops if thirst and access to water are intact; polyuria (>3 L/day or >50 mL/kg/day) with urine osmolality <300 mOsm/kg indicates water diuresis (AVP deficiency, AVP resistance, or primary polydipsia), whereas >300 mOsm/kg indicates osmotic solute diuresis (urea/glucose/mannitol).',
    kdigoRec:
      'Calculate daily free-water deficit and correct CHRONIC (>48h) hypernatraemia slowly (≤10 mmol/L per 24h, ~0.5 mmol/L/h) to prevent rebound cerebral oedema, whereas ACUTE (<24h) hypernatraemia (salt poisoning / post-DDAVP omission) can be lowered rapidly with D5W!',
    euroUsRec:
      'Hypertonic-saline-stimulated (or arginine-stimulated) plasma COPEPTIN (equimolar stable C-terminal fragment of pre-pro-AVP, Fenske NEJM 2018) outperforms error-prone indirect water-deprivation tests in distinguishing primary polydipsia from central AVP deficiency.',
    trialEvidence:
      'Bendz/Bockenhauer studies show amiloride specifically blocks ENaC-mediated principal-cell lithium entry, reversing early lithium-induced nephrogenic diabetes insipidus without provoking lithium toxicity (unlike thiazides alone, which raise proximal Li+ reabsorption!).',
    facets: [
      f4(
        'diag',
        'Osmotic Urea Diuresis After Relieving Post-Obstructive AKI / Recovering ICU Tube-Fed Patient vs Diabetes Insipidus',
        'intubated in ICU on high-protein nasogastric enteral nutrition develops serum Na+ 154 mmol/L while passing 4.2 L/day of urine with measured urine osmolality 460 mOsm/kg, urine Na+ 35 mmol/L, urine K+ 25 mmol/L, and urine urea 310 mmol/L (glucose negative).',
        [
          ['Urine volume & osmolality', '4.2 L/day & 460 mOsm/kg (>300 mOsm/kg = solute diuresis!)', '<300 in DI', 'High'],
          ['Electrolyte-free water clearance', 'Positive! (UNa + UK = 60 mmol/L << Serum Na+ 154 mmol/L)', 'Losing free water', 'Critical'],
        ],
        'Why is urine osmolality 460 mOsm/kg STILL causing progressive hypernatraemia, and why will desmopressin fail?',
        'High-protein tube feeding generates a massive non-electrolyte UREA solute diuresis (~1,900 mOsm/day), while urinary (Na+ + K+) = 60 mmol/L is far below plasma Na+ (154 mmol/L), meaning >2.5 L/day of ELECTROLYTE-FREE WATER is being lost despite ADH already acting; treat with enteral free water + moderating protein load (DDAVP is useless)',
        'Urine osmolality >300 mOsm/kg excludes Diabetes Insipidus, YET electrolyte-free water clearance depends ONLY on (UNa + UK) vs SNa—not urinary urea!',
        'elec_diag',
        'Polyuria with Uosm >300 mOsm/kg and (UNa + UK) << Serum Na+ in tube-fed ICU patients = urea osmotic diuresis driving hypernatraemia; replace enteral free water rather than giving DDAVP.'
      ),
      f4(
        'mech',
        'Lithium-Induced Nephrogenic Diabetes Insipidus (AVP Resistance) — Amiloride ENaC Mechanism',
        'with bipolar disorder stabilised exclusively on long-term lithium carbonate develops 5.5 L/day polyuria, nocturia, serum Na+ 146 mmol/L, baseline urine osmolality 115 mOsm/kg, and post-desmopressin urine osmolality 128 mOsm/kg (<10% rise).',
        [
          ['Post-DDAVP urine osmolality', '128 mOsm/kg (<300 mOsm/kg, <9% change = complete AVP resistance)', '>600 in normal', 'High'],
        ],
        'How does lithium downregulate aquaporin-2, and which potassium-sparing diuretic specifically blocks principal-cell lithium uptake while continuing psychiatric lithium?',
        'Lithium enters cortical collecting duct principal cells directly via apical ENaC sodium channels (inhibiting GSK3-beta/adenylyl cyclase AQP2 transcription) — oral AMILORIDE competitively blocks apical ENaC lithium entry, cutting polyuria by 30–50% without triggering lithium toxicity',
        'Caution: adding bendroflumethiazide/HCTZ without halving lithium dose causes volume depletion and proximal tubular Li+ retention, precipitating severe lithium neurotoxicity!',
        'elec_mech',
        'Lithium enters collecting-duct principal cells via apical ENaC to suppress AQP2; amiloride blocks ENaC lithium entry and safely reduces lithium-induced nephrogenic DI.'
      ),
      f4(
        'guide',
        'Hypertonic-Saline-Stimulated Plasma Copeptin Diagnostic Accuracy (Fenske NEJM 2018)',
        'aged 32 passes 7 L/day of hypotonic urine (Uosm 95 mOsm/kg) with normal baseline serum Na+ (139 mmol/L) and normal pituitary MRI; distinguishing partial Central AVP Deficiency from habitual Primary Polydipsia is required.',
        [
          ['Baseline copeptin', '3.8 pmol/L (<21.4 pmol/L excludes nephrogenic AVP resistance!)', 'Variable', 'Normal'],
          ['Hypertonic-saline-stimulated copeptin (at Na+ ≥150)', '2.1 pmol/L (≤4.9 pmol/L = AVP deficiency; >4.9 pmol/L = Primary Polydipsia)', '>4.9 pmol/L', 'Critical'],
        ],
        'What diagnosis is established by a hypertonic-saline-stimulated plasma copeptin ≤4.9 pmol/L (vs baseline unstimulated copeptin ≥21.4 pmol/L)?',
        'Baseline unstimulated copeptin ≥21.4 pmol/L immediately diagnoses Nephrogenic AVP Resistance without stimulation; when <21.4, hypertonic-saline-stimulated copeptin ≤4.9 pmol/L diagnoses Central AVP Deficiency with 97% accuracy (vs >4.9 pmol/L for Primary Polydipsia)',
        'Chronic primary polydipsia washes out the medullary osmotic gradient, blunting the classic water-deprivation test; stimulated copeptin (CT-proAVP) replaced indirect water deprivation as the diagnostic gold standard.',
        'elec_guide',
        'Copeptin diagnostics in polyuria: baseline ≥21.4 pmol/L = Nephrogenic DI; osmotic-stimulated (Na+ ≥150) copeptin ≤4.9 pmol/L = Central DI, whereas >4.9 pmol/L = Primary Polydipsia.'
      ),
      f4(
        'comp',
        'Gestational Vasopressinase Diabetes Insipidus — Placental Cystine Aminopeptidase & Desmopressin Cure',
        'woman at 33 weeks twin gestation (mild transaminitis / pre-eclamptic tendency) develops abrupt 8 L/day thirst and hypotonic polyuria (Uosm 110 mOsm/kg, Na+ 145 mmol/L) COMPLETELY unresponsive to exogenous arginine vasopressin (AVP) injection, yet rapidly concentrated (Uosm 640 mOsm/kg) after intranasal/oral DESMOPRESSIN (dDAVP)!',
        [
          ['Response to native AVP', 'None (degraded instantly in plasma)', 'Cleaved', 'High'],
          ['Response to desmopressin (dDAVP)', 'Complete concentration (Uosm 640 mOsm/kg)', 'Resistant to vasopressinase', 'Normal'],
        ],
        'What enzyme causes third-trimester Gestational Diabetes Insipidus, and why does dDAVP work when native AVP fails?',
        'Placental syncytiotrophoblast vasopressinase (leucyl/cystinyl aminopeptidase, impaired hepatic clearance in pre-eclampsia/acute fatty liver of pregnancy) cleaves the N-terminal Cys-Tyr bond of endogenous AVP, whereas deamination of 1-cysteine in synthetic dDAVP renders dDAVP completely immune to vasopressinase degradation!',
        'Resolves spontaneously 2–4 weeks postpartum once the placenta is delivered and vasopressinase clears; always screen for underlying AFLP/HELLP liver dysfunction!',
        'elec_comp',
        'Third-trimester Gestational DI is caused by placental vasopressinase degrading native AVP (worsened by pre-eclampsia/AFLP); treat specifically with vasopressinase-resistant desmopressin (dDAVP).'
      ),
    ],
  },
  {
    code: 'elec_04',
    bucketId: 'electrolytes_acid_base',
    topic: 'Electrolyte disorders',
    syndromeTitle: 'Acute & Chronic Hyperkalaemia Management (UKKA 2023 / KDIGO) — IV Calcium Myocyte Stabilisation, Insulin-Glucose Hypoglycaemia Prevention, SZC vs Patiromer & Pseudohyperkalaemia',
    guidelineIds: ['ukka_hyperkalaemia_2023', 'kdigo_ckd_2024'],
    pathophysiology:
      'Extracellular hyperkalaemia depolarises resting cardiomyocyte membrane potential (less negative Em), inactivating fast voltage-gated Na+ channels (widening PR/QRS into a sine-wave) while accelerating IKr repolarisation (tall tented T waves).',
    kdigoRec:
      'Preserve life-saving RAASi/MRA therapy in chronic CKD/HFrEF hyperkalaemia using modern oral K+ binders (sodium zirconium cyclosilicate or patiromer) + SGLT2 inhibitors rather than permanently stopping RAAS blockade.',
    euroUsRec:
      'UKKA 2023 Hyperkalaemia Guidelines specify: (1) IV Calcium Chloride 10% 10 mL or Calcium Gluconate 10% 30 mL (= 6.8 mmol Ca2+!) for any hyperkalaemic ECG changes (lasts 30–60 min, does NOT lower K+); (2) 10 units soluble insulin + 25 g glucose (preferring 250 mL 10% glucose; monitor blood glucose for 6 hours as CKD halves insulin clearance!); (3) AVOID sodium polystyrene sulfonate (intestinal necrosis with sorbitol) and never give IV sodium bicarbonate monotherapy unless severe metabolic acidaemia coexists.',
    trialEvidence:
      'DIAMOND (patiromer in HFrEF) and OPAL-HK / HARMONIZE (SZC, onset 1 hour vs patiromer onset ~4–7 hours!) confirmed sustained normokalaemia enabling target-dose RAASi/MRA continuation.',
    facets: [
      f4(
        'diag',
        'Equivalent Elemental Calcium Dosing — 10% Calcium Gluconate vs 10% Calcium Chloride (UKKA 2023)',
        'presents to resuscitation with serum K+ 7.4 mmol/L, loss of P waves, and QRS duration 168 ms; only peripheral intravenous cannula access is immediately available.',
        [
          ['ECG', 'Absent P waves + broad QRS 168 ms (imminent sine-wave arrest)', 'Normal <120 ms', 'Critical'],
          ['10 mL of 10% Ca gluconate', 'Contains only 2.26 mmol Ca2+ (1/3 strength of 10 mL 10% CaCl2 = 6.8 mmol Ca2+!)', '6.8 mmol target', 'Low'],
        ],
        'What exact peripheral intravenous calcium regimen is recommended by UKKA 2023 resuscitation guidelines?',
        'Administer 30 mL of 10% Calcium Gluconate IV over 5–10 minutes via safe peripheral access (delivering the full 6.8 mmol elemental Ca2+ equivalent to 10 mL of 10% Calcium Chloride, which causes severe tissue necrosis if extravasated peripherally), restoring threshold potential within 1–3 minutes WITHOUT lowering serum K+',
        'Historically giving just a single 10 mL ampoule of 10% calcium gluconate under-dosed elemental Ca2+ threefold (2.26 vs 6.8 mmol); UKKA 2023 standardises 30 mL 10% calcium gluconate peripherally (or 10 mL 10% CaCl2 centrally/resus).',
        'elec_diag',
        'UKKA 2023: 30 mL of 10% Calcium Gluconate IV equals 10 mL of 10% Calcium Chloride (6.8 mmol elemental Ca2+); calcium stabilises cardiac excitability for 30–60 min without lowering K+.'
      ),
      f4(
        'mech',
        'Preventing Delayed Post-Insulin Hypoglycaemia in Advanced CKD & Digoxin Toxicity Caveat',
        'with CKD G5 (eGFR 11 mL/min/1.73 m², baseline capillary glucose 5.1 mmol/L, non-diabetic) receives 10 units IV soluble insulin + 25 g IV glucose for K+ 6.8 mmol/L; at Hour 3, the patient becomes diaphoretic and drowsy with capillary glucose 1.9 mmol/L.',
        [
          ['Timing of hypoglycaemia', 'Hours 2–6 post-IV insulin (occurs in ~15–20% of CKD G4–G5!)', 'Delayed', 'Critical'],
        ],
        'Why does hypoglycaemia strike 2–5 hours AFTER insulin-glucose in advanced CKD, and how does UKKA 2023 prevent it?',
        'Proximal tubular peritubular uptake normally clears ~35–50% of systemic insulin, prolonging exogenous insulin half-life well beyond the 60-minute glucose bolus in CKD — UKKA 2023 recommends adding a prophylactic 10% glucose infusion (50 mL/h × 5h = extra 25 g glucose) whenever pre-treatment blood glucose is <7.0 mmol/L alongside hourly glucose checks for 6 hours',
        'Low baseline glucose (<7.0 mmol/L) + CKD without diabetes is the #1 predictor of iatrogenic hyperkalaemia-protocol hypoglycaemia; co-administering nebulised salbutamol 10–20 mg also blunts hypoglycaemia via hepatic glycogenolysis while adding ~0.5–0.9 mmol/L K+ lowering.',
        'elec_mech',
        'In CKD with baseline glucose <7.0 mmol/L, follow IV insulin + 25 g glucose with a 5-hour 10% glucose infusion (and hourly BM checks for 6h) to prevent delayed renal-prolonged insulin hypoglycaemia (UKKA 2023).'
      ),
      f4(
        'guide',
        'Pharmacological Comparison: Sodium Zirconium Cyclosilicate (SZC) vs Patiromer vs SPS',
        'with HFrEF (LVEF 28%) and CKD G4 (eGFR 24 mL/min/1.73 m²) has K+ 6.2 mmol/L without ECG changes (Case A: acute ED lowering adjunct; Case B: chronic outpatient taking levothyroxine, ciprofloxacin, and spironolactone with severe oedema).',
        [
          ['SZC (Lokelma)', 'Inorganic crystal micropore selectively trapping K+/NH4+ for Na+/H+ throughout entire GI tract — onset ~1 hour!', '400 mg Na+ per 5 g', 'Normal'],
          ['Patiromer (Veltassa)', 'Organic polymer exchanging K+ for CALCIUM (sorbitol-containing, zero sodium!) in distal colon — onset ~4–7 hours; separate other oral meds by ≥3 hours!', 'Zero Na+ load', 'Normal'],
        ],
        'How do onset of action, counter-ion exchange, and drug-separation rules distinguish SZC from patiromer?',
        'SZC acts across the entire GI tract starting within ~1 hour (approved by UKKA 2023 at 10 g TDS × up to 72h alongside acute medical therapy, exchanging Na+/H+ — ~400 mg Na+ per 5 g dose), whereas patiromer exchanges K+ for Ca2+ in the colon (onset 4–7h, zero sodium load for oedematous HF, requires ≥3-hour separation from ciprofloxacin/thyroxine/metformin)',
        'Also note: SZC creates benign radiopaque intestinal opacity on abdominal X-rays and raises serum bicarbonate by ~2 mmol/L by trapping colonic ammonium (NH4+)!',
        'elec_guide',
        'SZC exchanges K+/NH4+ for Na+/H+ with ~1h rapid onset (raises HCO3- slightly; radiopaque on AXR), whereas patiromer exchanges K+ for Ca2+ in the colon (4–7h onset, zero sodium, separate oral drugs by ≥3h).'
      ),
      f4(
        'comp',
        'Pseudohyperkalaemia — Severe Leukocytosis/Thrombocytosis Clotting Release & EDTA Contamination',
        'with chronic lymphocytic leukaemia (WBC 210 ×10⁹/L) or essential thrombocythaemia (platelets 1,350 ×10⁹/L) is completely asymptomatic with a normal ECG; routine clotted SST SERUM K+ is 7.6 mmol/L, whereas paired gently drawn lithium-heparin PLASMA (or whole-blood ABG) K+ walked directly to the lab is 4.2 mmol/L.',
        [
          ['Serum K+ (clotted tube)', '7.6 mmol/L (in-vitro platelet/WBC lysis during clot retraction or pneumatic tube shear)', '3.5–5.3', 'Critical'],
          ['Lithium-heparin plasma K+ (walked)', '4.2 mmol/L (true in-vivo extracellular K+!)', '3.5–5.3', 'Normal'],
        ],
        'What two pre-analytical traps cause spurious hyperkalaemia despite normal in-vivo potassium?',
        '(1) Platelet/leukocyte K+ release during in-vitro serum clotting or pneumatic-tube mechanical lysis of fragile CLL lymphocytes (cured by walking an unclotted lithium-heparin plasma/ABG syringe to the lab); (2) Wrong order-of-draw contaminating biochemistry blood with K3-EDTA from purple FBC tubes (unmasked by plunging measured Ca2+ <0.5 mmol/L and undetectable ALP!)',
        'Note "reverse pseudohyperkalaemia" can rarely occur in heparinised CLL tubes stabilised by whole-blood syringe ABG; K-EDTA needle contamination always chelates Ca2+/Zn2+, crashing Ca2+ and alkaline phosphatase.',
        'elec_comp',
        'Serum K+ >0.4 mmol/L higher than paired walked lithium-heparin plasma K+ with normal ECG = pseudohyperkalaemia (thrombocytosis/leukocytosis); plunging Ca2+ and near-zero ALP = K-EDTA tube contamination.'
      ),
    ],
  },
  {
    code: 'elec_05',
    bucketId: 'electrolytes_acid_base',
    topic: 'Electrolyte disorders',
    syndromeTitle: 'Hypokalaemia Differential Diagnosis — Urine K+/Cr Ratio, Transcellular Periodic Paralysis vs Renal Wasting (Liddle, Bartter, Gitelman, Liquorice/AME)',
    guidelineIds: ['kdigo_ckd_2024', 'esh_2023_htn'],
    pathophysiology:
      'Diagnostic branch tree of hypokalaemia (<3.5 mmol/L): (1) Spot urine K+/creatinine <1.5 mmol/mmol (<13 mEq/g) or 24h UK <15–20 mmol/d = extrarenal loss/prior diuretics OR transcellular shift; (2) High renal K+ wasting + HYPERTENSION (primary aldosteronism, renovascular, Cushing/AME/liquorice, Liddle); (3) High renal K+ wasting + NORMOTENSION/LOW BP (acidotic = RTA types 1/2; alkalotic = vomiting, loop/thiazide diuretics, Bartter, Gitelman, hypomagnesaemia).',
    kdigoRec:
      'Always measure and replete serum MAGNESIUM alongside potassium in refractory hypokalaemia, because intracellular Mg2+ normally blocks apical ROMK channels to brake distal K+ secretion!',
    euroUsRec:
      'In thyrotoxic or familial hypokalaemic periodic paralysis (acute intracellular shift, spot urine K+/Cr <1.5 mmol/mmol!), administer cautious low-dose KCl + non-selective beta-blocker (propranolol) to prevent lethal REBOUND hyperkalaemia as K+ shifts back out of muscle!',
    trialEvidence:
      'Genetic channelopathy studies link CACNA1S / SCN4A to familial hypokalaemic periodic paralysis, KCNJ18/thyrotoxicosis to Asian male thyrotoxic periodic paralysis, and 11-beta-HSD2 inhibition by glycyrrhizic acid (liquorice/posaconazole/itraconazole/abiraterone variants) to apparent mineralocorticoid excess.',
    facets: [
      f4(
        'diag',
        'Thyrotoxic Hypokalaemic Periodic Paralysis — Rebound Hyperkalaemia Trap & Propranolol Rescue',
        '27-year-old Filipino man wakes after a high-carbohydrate evening meal unable to lift his arms or legs (symmetric flaccid quadriparesis, intact sensation/cranial nerves), heart rate 118 bpm, serum K+ 1.8 mmol/L, normal serum HCO3- (24 mmol/L), suppressed TSH (<0.01 mU/L), and spot urine K+/creatinine ratio 0.7 mmol/mmol (minimal urinary K+!).',
        [
          ['Spot urine K+/Cr', '0.7 mmol/mmol (<1.5 = pure intracellular Na+/K+-ATPase shift, zero total-body K+ deficit!)', '<1.5', 'Low'],
          ['Aggressive KCl danger', '>90 mmol KCl causes lethal rebound hyperkalaemia (>6.5–7.5 mmol/L) within hours!', 'High risk', 'Critical'],
        ],
        'Why is aggressive high-dose intravenous KCl dangerous here, and what targeted acute therapy reverses the paralysis safely?',
        'Total-body potassium is NORMAL (thyroid hormone + post-carbohydrate insulin hyperstimulate skeletal-muscle beta-2/Na+-K+-ATPase shifting K+ intracellularly, proven by low urine K+/Cr <1.5) — give high-dose oral non-selective PROPRANOLOL (blocks beta-2 Na+-K+-ATPase shift) + cautious low-rate KCl (<10 mmol/h in mannitol/saline, NEVER dextrose!) monitoring closely for rebound hyperkalaemia',
        'Infusing KCl inside 5% dextrose stimulates MORE insulin and worsens paralysis to respiratory arrest, while giving >60–90 mmol total KCl causes fatal rebound hyperkalaemia once muscle channels close!',
        'elec_diag',
        'In thyrotoxic/familial periodic paralysis (normal HCO3-, low urine K+/Cr <1.5 mmol/mmol), total-body K+ is normal: give oral non-selective propranolol + cautious low-dose KCl (NEVER in dextrose!) to avoid fatal rebound hyperkalaemia.'
      ),
      f4(
        'mech',
        'Why Refractory Hypokalaemia Cannot Be Corrected Until Hypomagnesaemia Is Repleted (ROMK Brake)',
        'receiving cisplatin and omeprazole has persistent hypokalaemia (K+ 2.6 mmol/L, spot urine K+/Cr 6.8 mmol/mmol) despite 120 mmol/day IV/oral KCl; serum magnesium is 0.41 mmol/L.',
        [
          ['Serum magnesium', '0.41 mmol/L', '0.70–1.10', 'Critical'],
          ['Urinary K+ wasting', 'High despite K+ 2.6 mmol/L', 'Unbraked ROMK', 'High'],
        ],
        'What molecular mechanism in cortical collecting duct principal cells causes unremitting urinary K+ wasting during hypomagnesaemia?',
        'Intracellular Mg2+ ions normally bind the cytoplasmic pore of apical ROMK (Kir1.1) channels to block outward K+ efflux ("inward rectification"); Mg2+ depletion removes this physical plug, causing continuous unbraked urinary K+ secretion whenever ENaC creates lumen negativity',
        'Every mmol of infused KCl simply spills straight out via open ROMK channels until IV/oral magnesium restores intracellular Mg2+ blockade.',
        'elec_mech',
        'Intracellular Mg2+ physically plugs apical ROMK channels against excessive K+ efflux; always replete Mg2+ first in refractory renal hypokalaemia.'
      ),
      f4(
        'guide',
        'Hypertension + Hypokalaemic Metabolic Alkalosis WITH Suppressed Renin AND Suppressed Aldosterone (Liddle vs Liquorice/AME vs Posaconazole)',
        'presents with severe hypertension (182/108 mmHg), serum K+ 2.7 mmol/L, serum HCO3- 33 mmol/L, SUPPRESSED plasma renin (<2 mU/L), AND SUPPRESSED plasma aldosterone (<50 pmol/L); one patient is a 19-year-old with dominant family history, while another eats 200 g black liquorice daily (or takes high-dose posaconazole/itraconazole).',
        [
          ['Renin & Aldosterone', 'BOTH suppressed (excludes Primary Aldosteronism & Renovascular HTN!)', 'Normal', 'Critical'],
        ],
        'How do urinary cortisol/cortisone ratios and specific potassium-sparing diuretic responses separate Liddle syndrome from Apparent Mineralocorticoid Excess / Liquorice / Azole toxicity?',
        'Liddle syndrome (gain-of-function SCNN1B/G mutation deleting the PY motif so Nedd4-2 cannot ubiquitinate/internalise apical ENaC) has normal cortisol metabolism and responds ONLY to ENaC blockers (amiloride/triamterene — NOT spironolactone, since MR is already empty!), whereas liquorice/AME/posaconazole inhibit 11-beta-HSD2 (elevated urinary free cortisol:cortisone ratio, illicitly activating MR) and respond well to spironolactone/eplerenone + drug/liquorice cessation',
        'Also remember abiraterone (CYP17A1 inhibitor given WITHOUT prednisolone in prostate cancer) accumulates ACTH-driven deoxycorticosterone (DOC), another classic low-renin/low-aldosterone mineralocorticoid hypertension!',
        'elec_guide',
        'Low renin + LOW aldosterone hypokalaemic hypertension: Liddle syndrome responds to amiloride (NOT spironolactone); liquorice/AME/posaconazole inhibit 11-beta-HSD2 (high urinary cortisol:cortisone) and respond to spironolactone/eplerenone.'
      ),
      f4(
        'comp',
        'Non-Reabsorbable Anion Kaliuresis — High-Dose Flucloxacillin / Piperacillin-Tazobactam & Hippurate (Toluene Glue-Sniffing)',
        'treated for 3 weeks with high-dose intravenous flucloxacillin 12 g/day for MSSA osteomyelitis (plus regular paracetamol 4 g/day) develops severe hypokalaemia (K+ 2.4 mmol/L, high urine K+ 65 mmol/L) alongside a high-anion-gap metabolic acidosis (HCO3- 11 mmol/L, AG 24, normal lactate/ketones, elevated urinary 5-oxoproline/pyroglutamate!).',
        [
          ['Dual flucloxacillin hit', '(1) Non-reabsorbable penicillin anion lumen-negativity K+ wasting + (2) Paracetamol + flucloxacillin 5-oxoproline HAGMA!', 'Classic pair', 'Critical'],
        ],
        'What dual renal/metabolic syndrome is uniquely produced by prolonged high-dose flucloxacillin + paracetamol in malnourished/female patients?',
        'Filtered non-reabsorbable beta-lactam anions generate lumen-negative electrical potential in the collecting duct (driving profound K+ and H+ wasting), while flucloxacillin inhibits 5-oxoprolinase in glutathione-depleted chronic paracetamol users causing high-anion-gap pyroglutamic (5-oxoproline) metabolic acidosis!',
        'Stop both flucloxacillin (switch antibiotic class) and paracetamol, replete K+/Mg2+, and consider N-acetylcysteine to replenish hepatic glutathione.',
        'elec_comp',
        'Prolonged high-dose flucloxacillin causes non-reabsorbable-anion renal hypokalaemia AND—when combined with chronic paracetamol—triggers 5-oxoproline (pyroglutamic) high-anion-gap acidosis!'
      ),
    ],
  },
  {
    code: 'elec_06',
    bucketId: 'electrolytes_acid_base',
    topic: 'Electrolyte disorders',
    syndromeTitle: 'Salt-Losing Tubulopathies — Classic/Antenatal Bartter (NKCC2/ROMK/CLCNKB/BSND) vs Gitelman Syndrome (SLC12A3) vs Surreptitious Vomiting/Diuretics',
    guidelineIds: ['kdigo_ckd_2024'],
    pathophysiology:
      'Thick ascending limb defects (Bartter types 1–5 = loop-diuretic mimic) impair paracellular Ca2+/Mg2+ lumen-positive voltage causing HYPERCALCIURIA and nephrocalcinosis, whereas distal convoluted tubule NCC defects (Gitelman SLC12A3 = thiazide mimic) cause severe HYPOMAGNESAEMIA and profound HYPOCALCIURIA.',
    kdigoRec:
      'KDIGO Gitelman Controversy Conference confirms spot molar urine calcium/creatinine ratio <0.2 mmol/mmol (<0.07 mg/mg) + hypomagnesaemia (<0.70 mmol/L) + SLC12A3 genotyping establishes Gitelman syndrome, targeting tolerated K+ ≥3.0 mmol/L and Mg2+ ≥0.6 mmol/L.',
    euroUsRec:
      'ERKNet Bartter Guidelines recommend pharmacologic prostaglandin synthesis inhibition (indomethacin/celecoxib + gastroprotection, monitoring GFR) in symptomatic early childhood Bartter syndrome (where macula densa COX-2 PGE2 hypersecretion drives polyuria), whereas prostaglandins are NORMAL in adult Gitelman syndrome (NSAIDs ineffective/nephrotoxic).',
    trialEvidence:
      'Urine chloride (<15–20 mmol/L in surreptitious vomiting vs >20–40 mmol/L in Bartter/Gitelman/active diuretics) and LC-MS urine diuretic toxicology screens prevent misdiagnosing eating-disorder diuretic/laxative/vomiting abuse as Gitelman syndrome.',
    facets: [
      f4(
        'diag',
        'Spot Urinary Calcium-to-Creatinine Ratio & Serum Magnesium Separating Gitelman from Classic Bartter Syndrome',
        'aged 24 presents with muscle cramps, chondrocalcinosis knee pain (calcium pyrophosphate deposition!), BP 102/64 mmHg, K+ 2.6 mmol/L, HCO3- 31 mmol/L, serum Mg2+ 0.48 mmol/L, high plasma renin/aldosterone, negative urine diuretic screen, and spot molar urine calcium/creatinine ratio 0.08 mmol/mmol (profound hypocalciuria).',
        [
          ['Serum magnesium', '0.48 mmol/L (universal in Gitelman + chondrocalcinosis!)', '0.70–1.10', 'Low'],
          ['Urine Ca/Cr molar ratio', '0.08 mmol/mmol (<0.20 = hypocalciuria; >0.60 in Bartter)', '0.20–0.60', 'Low'],
        ],
        'Which inherited tubulopathy matches adult presentation, chondrocalcinosis, severe hypomagnesaemia, and profound hypocalciuria?',
        'Gitelman syndrome (autosomal recessive loss-of-function SLC12A3 mutation in the DCT thiazide-sensitive Na+-Cl- cotransporter NCC, downregulating apical TRPM6 Mg2+ channels while upregulating proximal Ca2+ reabsorption)',
        'Chondrocalcinosis (pseudogout) in a young normotensive/low-BP adult with hypokalaemia + hypomagnesaemia + hypocalciuria is classic Gitelman syndrome (SLC12A3).',
        'elec_diag',
        'Gitelman syndrome (DCT NCC / SLC12A3 = thiazide mimic): adult onset, chondrocalcinosis, severe hypomagnesaemia (<0.65), and HYPOCALCIURIA (urine Ca/Cr <0.2 mmol/mmol), vs Bartter (TAL = loop mimic): childhood, HYPERCALCIURIA & nephrocalcinosis.'
      ),
      f4(
        'mech',
        'Urine Chloride & Urine Sodium Split Unmasking Surreptitious Vomiting ("Pseudo-Bartter")',
        'aged 22 referred for "suspected Gitelman syndrome" has dental enamel erosion, parotid fullness, BP 98/62 mmHg, serum K+ 2.5 mmol/L, serum Cl- 84 mmol/L, serum HCO3- 38 mmol/L, urine Na+ 58 mmol/L, urine K+ 72 mmol/L, urine pH 7.6, and spot URINE CHLORIDE 6 mmol/L (<15 mmol/L!).',
        [
          ['Urine Na+ & pH', '58 mmol/L & pH 7.6 (obligated by filtered NaHCO3- bicarbonaturia!)', 'Misleadingly high UNa!', 'High'],
          ['Urine Chloride', '6 mmol/L (<15–20 mmol/L vs >30–40 mmol/L in Gitelman/Bartter!)', '>30 mmol/L in tubulopathies', 'Low'],
        ],
        'Why is spot urine Na+ high (58 mmol/L) despite volume depletion in active vomiting, while spot URINE CHLORIDE (<15 mmol/L) reveals the diagnosis?',
        'Active gastric HCl loss surges plasma HCO3- above the proximal tubular reabsorption threshold, spilling NaHCO3- into alkaline urine (making urine Na+ falsely high while driving distal K+ wasting!), whereas urinary Cl- remains avidly conserved (<15 mmol/L) — proving extrarenal gastric Cl- loss rather than Bartter/Gitelman/active diuretics!',
        'Always order spot URINE CHLORIDE (plus urine diuretic toxicology screen!) whenever evaluating unexplained hypokalaemic metabolic alkalosis.',
        'elec_mech',
        'In active vomiting, bicarbonaturia forces high urine Na+ (>40 mmol/L) and alkaline urine, whereas spot URINE CHLORIDE <15 mmol/L proves extrarenal HCl loss (unlike Bartter/Gitelman where urine Cl- is >30 mmol/L).'
      ),
      f4(
        'guide',
        'Bartter Type 4 (BSND Barttin) Sensorineural Deafness & NSAID Prostaglandin Inhibition',
        'infant born after severe maternal polyhydramnios and prematurity has failure to thrive, polyuria, hypokalaemic alkalosis, bilateral medullary nephrocalcinosis, high urinary PGE2, AND congenital profound bilateral sensorineural hearing loss.',
        [
          ['Extrarenal hallmark', 'Congenital sensorineural deafness (BSND barttin beta-subunit of ClC-Ka & ClC-Kb in TAL AND cochlear stria vascularis)', 'Bartter Type 4', 'Critical'],
        ],
        'Which Bartter subtype causes congenital sensorineural deafness, and why are COX inhibitors (indomethacin/celecoxib) effective in antenatal/classic Bartter?',
        'Bartter syndrome Type 4 (BSND encoding barttin, required for basolateral ClC-Ka/ClC-Kb chloride channels in both thick ascending limb and inner-ear stria vascularis); impaired macula densa Cl- sensing triggers massive COX-2 PGE2 hypersecretion worsening fever/polyuria/hypercalciuria, making indomethacin/celecoxib (+ PPI) uniquely effective in Bartter!',
        'Note: Bartter Type 1 = SLC12A1 (NKCC2), Type 2 = KCNJ1 (ROMK — causes transient NEONATAL HYPERKALAEMIA in week 1 before switching to hypokalaemia!), Type 3 = CLCNKB (classic milder, overlaps Gitelman), Type 4 = BSND (deafness), Type 5 = MAGED2 (transient X-linked antenatal!).',
        'elec_guide',
        'Bartter genetics: Type 1 NKCC2, Type 2 ROMK (transient neonatal hyperkalaemia!), Type 3 CLCNKB, Type 4 BSND barttin (sensorineural deafness), Type 5 MAGED2 (transient antenatal); COX inhibitors reduce Bartter PGE2 polyuria.'
      ),
      f4(
        'comp',
        'Sustained-Release Magnesium Chloride/Lactate vs Magnesium Oxide Diarrhoea & QTc Surveillance in Gitelman Syndrome',
        'with genetically confirmed SLC12A3 Gitelman syndrome develops worsening hypokalaemia (2.3 mmol/L) and diarrhoea after being prescribed high-dose poorly absorbed oral magnesium oxide 800 mg TDS, with ECG showing QTc 492 ms.',
        [
          ['Poorly absorbed salt', 'Magnesium oxide (~4% bioavailability → osmotic colonic diarrhoea worsening K+/Mg2+ loss!)', 'Switch organic salt', 'Critical'],
          ['ECG QTc', '492 ms (ventricular arrhythmia risk; avoid QT-prolonging macrolides/ondansetron!)', '<450 ms', 'High'],
        ],
        'How does the KDIGO Gitelman Consensus optimise oral repletion and protect against sudden arrhythmia?',
        'Switch from poorly absorbed laxative magnesium oxide/sulfate to high-bioavailability organic salts (slow-release magnesium chloride, lactate, or aspartate divided 3–4×/day) + KCl (aiming for realistic symptomatic targets Mg2+ ≥0.6 mmol/L and K+ ≥3.0 mmol/L rather than unattainable complete normalisation), strictly avoiding QTc-prolonging drugs; add amiloride/eplerenone only cautiously if refractory (watching for symptomatic hypotension!)',
        'Over-escalating poorly absorbed MgO causes secretory diarrhoea that paradoxically drops serum K+ and Mg2+ further!',
        'elec_comp',
        'In Gitelman syndrome, use organic magnesium chloride/lactate (not laxative MgO), target realistic K+ ≥3.0 & Mg2+ ≥0.6 mmol/L, and monitor ECG QTc closely.'
      ),
    ],
  },
  {
    code: 'elec_07',
    bucketId: 'electrolytes_acid_base',
    topic: 'Electrolyte disorders',
    syndromeTitle: 'Hypercalcaemia Differential — PTH-Dependent (PHPT vs CaSR FHH) vs PTH-Suppressed (PTHrP, Myeloma, Granulomatous Calcitriol, CYP24A1) & Saline/Bisphosphonate/Calcitonin/Denosumab',
    guidelineIds: ['kdigo_mbd_2017', 'kdigo_ckd_2024'],
    pathophysiology:
      'Severe hypercalcaemia (>3.5 mmol/L) causes profound triple hypovolaemia: (1) activation of basolateral CaSR on thick ascending limb inhibits ROMK/NKCC2 ("endogenous furosemide" loop natriuresis!), (2) downregulation of collecting-duct AQP2 ("nephrogenic DI" polyuria), and (3) nausea/vomiting.',
    kdigoRec:
      'Resuscitate severe hypercalcaemia FIRST with vigorous isotonic 0.9% NaCl (200–300 mL/h adjusted to cardiac/renal reserve — NEVER give routine furosemide before full volume repletion!) followed by antiresorptive therapy.',
    euroUsRec:
      'In severe renal failure (eGFR <30 mL/min/1.73 m²) with PTH-independent hypercalcaemia of malignancy where IV zoledronate/pamidronate are nephrotoxic (collapsing FSGS / ATN!), use subcutaneous calcitonin (fast 4–48h bridge before tachyphylaxis) + denosumab (reduced 60 mg dose with close hypocalcaemia vigilance) or corticosteroids (for 1,25(OH)2D granulomatous/lymphoma hypercalcaemia).',
    trialEvidence:
      '24-hour urinary calcium-to-creatinine clearance ratio (CCCR <0.01 in Familial Hypocalciuric Hypercalcaemia from heterozygous CASR loss-of-function vs >0.02 in Primary Hyperparathyroidism) prevents futile parathyroidectomy in FHH!',
    facets: [
      f4(
        'diag',
        'Distinguishing Benign Familial Hypocalciuric Hypercalcaemia (FHH) from Primary Hyperparathyroidism via CCCR (<0.01)',
        'asymptomatic 29-year-old referred for parathyroidectomy has lifelong mild hypercalcaemia (corrected Ca2+ 2.78 mmol/L, PO4 0.82 mmol/L, unsuppressed mid-normal PTH 5.9 pmol/L, normal 25(OH)D 78 nmol/L, normal BMD, father also mildly hypercalcaemic) and 24-hour calcium-to-creatinine clearance ratio (CCCR) of 0.006.',
        [
          ['CCCR = (UCa × SCr) / (SCa × UCr)', '0.006 (<0.01 diagnostic zone for FHH; >0.02 PHPT)', '>0.02', 'Low'],
        ],
        'What diagnosis is indicated by CCCR <0.01 with unsuppressed PTH, and why is subtotal parathyroidectomy contraindicated?',
        'Familial Hypocalciuric Hypercalcaemia (autosomal dominant heterozygous loss-of-function CASR, GNA11, or AP2S1 resetting the parathyroid AND thick ascending limb Ca2+ set-point upward) — benign lifelong condition where subtotal parathyroidectomy FAILS to cure hypercalcaemia and causes unnecessary surgical morbidity!',
        'Always ensure vitamin D repletion and exclude thiazide/lithium therapy before calculating CCCR, then confirm via CASR/GNA11/AP2S1 sequencing when CCCR <0.01–0.02.',
        'elec_diag',
        'Calcium-to-creatinine clearance ratio (CCCR) <0.01 with unsuppressed PTH indicates Familial Hypocalciuric Hypercalcaemia (CASR loss-of-function)—do NOT perform parathyroidectomy!'
      ),
      f4(
        'mech',
        'Granulomatous & Lymphoma 1-Alpha-Hydroxylase Hypercalcaemia vs CYP24A1 Infantile/Adult Hypercalcaemia',
        'presents with hypercalcaemia (corrected Ca2+ 3.18 mmol/L), hyperphosphataemia (1.58 mmol/L), SUPPRESSED PTH (<0.6 pmol/L), negative PTHrP, normal 25(OH)D (64 nmol/L), and markedly ELEVATED 1,25-dihydroxyvitamin D (calcitriol 285 pmol/L) alongside hilar lymphadenopathy / non-caseating interstitial nephritis.',
        [
          ['PTH & PTHrP', 'Both suppressed/undetectable', 'Suppressed', 'Low'],
          ['1,25(OH)2D (calcitriol)', '285 pmol/L (autonomous extrarenal macrophage CYP27B1 OR loss of CYP24A1 degradation!)', '45–155', 'Critical'],
        ],
        'Why is serum phosphate ELEVATED (unlike low phosphate in PHPT/PTHrP), and what specific oral drug rapidly suppresses extrarenal macrophage calcitriol synthesis?',
        'Calcitriol increases BOTH intestinal calcium AND intestinal phosphate absorption while suppressed PTH/PTHrP stops phosphaturia; activated sarcoid/TB/lymphoma macrophages express PTH-independent 1-alpha-hydroxylase (CYP27B1) without FGF23 feedback — rapidly suppressed within 3–5 days by oral glucocorticoids (prednisolone 20–40 mg/day; ketoconazole/hydroxychloroquine are steroid-sparing alternatives)',
        'Note the genetic mimic: biallelic CYP24A1 (24-hydroxylase) loss-of-function mutations ALSO present with high Ca2+, suppressed PTH, high calcitriol, and nephrocalcinosis triggered by normal vitamin D supplements or pregnancy (responds to azole CYP27B1 inhibition + avoiding vitamin D, NOT steroids!).',
        'elec_mech',
        'Suppressed PTH + elevated 1,25(OH)2D + high-normal PO4 indicates extrarenal macrophage CYP27B1 (sarcoidosis, TB, Hodgkin/B-cell lymphoma, silicone granulomas — treat with prednisolone) or genetic CYP24A1 24-hydroxylase deficiency.'
      ),
      f4(
        'guide',
        'Emergency Treatment of Severe Hypercalcaemia (Ca2+ 3.95 mmol/L) Complicated by Acute Kidney Injury (eGFR 16 mL/min/1.73 m²)',
        'with IgA multiple myeloma presents obtunded, clinically dehydrated, corrected Ca2+ 3.95 mmol/L, short QTc (320 ms), creatinine 340 µmol/L (eGFR 16 mL/min/1.73 m²).',
        [
          ['Corrected calcium', '3.95 mmol/L', '2.20–2.60', 'Critical'],
          ['eGFR', '16 mL/min/1.73 m² (zoledronate collapsing FSGS / ATN contraindication <30–35!)', '>60', 'Critical'],
        ],
        'What staged emergency regimen rapidly lowers calcium while avoiding bisphosphonate nephrotoxicity and routine-furosemide volume collapse?',
        'Immediate isotonic 0.9% NaCl resuscitation (restoring GFR calciuresis; reserve loop diuretics ONLY if fluid overload develops!) PLUS subcutaneous salmon calcitonin 4 IU/kg q12h (fast 4–6h onset, safe in AKI, bridges 48h tachyphylaxis) PLUS high-dose dexamethasone + bortezomib (and/or cautious dose-reduced denosumab 60 mg monitoring closely for delayed severe hypocalcaemia; use low-Ca2+ haemodialysis if oliguric/heart failure)',
        'Zoledronic acid causes acute tubular necrosis and pamidronate causes collapsing FSGS at eGFR <30 mL/min/1.73 m²; calcitonin + saline + steroids (+/- cautious denosumab 60 mg or 1.0–1.25 mmol/L Ca2+ HD) is the safe AKI pathway.',
        'elec_guide',
        'In severe hypercalcaemia + AKI (eGFR <30): give 0.9% NaCl first (no routine early furosemide!), bridge with SC calcitonin (fast 4h onset, 48h tachyphylaxis) + steroids/clone therapy or cautious denosumab (avoid zoledronate ATN / pamidronate collapsing FSGS).'
      ),
      f4(
        'comp',
        'Milk-Alkali (Calcium-Alkali) Syndrome Triad — Modern Calcium Carbonate Resurgence',
        'postmenopausal woman taking 6–8 g/day over-the-counter calcium carbonate tablets for dyspepsia and osteoporosis presents with lethargy, corrected Ca2+ 3.45 mmol/L, venous bicarbonate 36 mmol/L, pH 7.49, creatinine 290 µmol/L, normal/low-normal phosphate, SUPPRESSED PTH (0.7 pmol/L), and LOW 1,25(OH)2D.',
        [
          ['Classic triad', 'Hypercalcaemia + Metabolic Alkalosis + Acute Kidney Injury (with suppressed PTH & low calcitriol)', 'Milk-Alkali', 'Critical'],
        ],
        'What vicious self-perpetuating renal tubular loop sustains Calcium-Alkali Syndrome, and why must bisphosphonates be WITHELD?',
        'Hypercalcaemia causes afferent vasoconstriction + TAL CaSR natriuresis (volume depletion), while metabolic alkalosis stimulates TRPV5 distal calcium reabsorption (preventing Ca2+ excretion!) — stop calcium carbonate and infuse 0.9% NaCl ONLY (WITHHOLD bisphosphonates/denosumab, because once saline triggers rapid calciuresis without GI calcium intake, bisphosphonates precipitate profound prolonged hypocalcaemia!)',
        'Third commonest cause of inpatient hypercalcaemia today; stopping CaCO3 + isotonic saline cures it rapidly—giving zoledronate causes severe rebound hypocalcaemia.',
        'elec_comp',
        'Hypercalcaemia + metabolic alkalosis + AKI + suppressed PTH = Calcium-Alkali Syndrome: treat with CaCO3 cessation + 0.9% NaCl ONLY (withhold bisphosphonates to avoid rebound severe hypocalcaemia!).'
      ),
    ],
  },
  {
    code: 'elec_08',
    bucketId: 'electrolytes_acid_base',
    topic: 'Electrolyte disorders',
    syndromeTitle: 'Hypocalcaemia, Hypomagnesaemia & Hypophosphataemia — Hungry Bone Syndrome, Autosomal Dominant Hypocalcaemia (ADH1 CaSR Gain-of-Function), Refeeding & IV Iron FGF23 (Ferric Carboxymaltose)',
    guidelineIds: ['kdigo_mbd_2017'],
    pathophysiology:
      'Severe hypomagnesaemia (<0.4 mmol/L) induces BOTH blunt parathyroid PTH secretion AND target-organ skeletal PTH resistance; ferric carboxymaltose uniquely blocks furin cleavage of intact FGF23 ("6H syndrome" osteomalacia); autosomal dominant hypocalcaemia type 1 (activating CASR) carries extreme nephrocalcinosis sensitivity to calcitriol!',
    kdigoRec:
      'Always check ionised Ca2+ (acidaemia increases free ionised Ca2+; alkalaemia/citrate/hyperventilation decreases ionised Ca2+ precipitating tetany!), serum Mg2+, PO4, PTH, and 25(OH)D in hypocalcaemia.',
    euroUsRec:
      'In Autosomal Dominant Hypocalcaemia Type 1 (ADH1 — gain-of-function CASR mutation mimicking hypoparathyroidism with low Ca2+, high PO4, low PTH, BUT INAPPROPRIATELY HIGH hypercalciuria!), strictly avoid pushing serum Ca2+ into the normal range with calcitriol/calcium unless tetanic, as active vitamin D causes catastrophic hypercalciuria, nephrocalcinosis, and CKD (use thiazides / recombinant PTH/encaleret instead).',
    trialEvidence:
      'PHOSPHARE-IDA RCTs proved intravenous ferric carboxymaltose causes acute/prolonged FGF23-mediated hypophosphataemia (<0.65 mmol/L) in ~50–75% of patients vs <8% with ferric derisomaltose!',
    facets: [
      f4(
        'diag',
        'Ferric Carboxymaltose-Induced FGF23 Hypophosphataemic Osteomalacia (PHOSPHARE-IDA)',
        'with inflammatory bowel disease receiving repeated intravenous ferric carboxymaltose infusions every 3 months develops severe proximal muscle weakness, pseudofractures (Looser zones) on pelvic X-ray, normal serum calcium (2.30 mmol/L), raised ALP, normal 25(OH)D, markedly LOW serum phosphate (0.36 mmol/L), low TmP/GFR (renal phosphate wasting), low 1,25(OH)2D, and elevated intact FGF23.',
        [
          ['Serum phosphate', '0.36 mmol/L (severe renal phosphaturia)', '0.80–1.50', 'Critical'],
          ['Intact FGF23', 'Markedly elevated (carbohydrate shell blocks furin cleavage of iFGF23)', 'Normal', 'Critical'],
        ],
        'What specific intravenous iron formulation caused acquired FGF23-mediated renal phosphate wasting ("6H syndrome"), and how is it managed?',
        'Intravenous ferric carboxymaltose (carbohydrate moiety inhibits osteocyte proteolytic cleavage of intact FGF23, internalising proximal tubular NaPi-2a/2c and suppressing calcitriol in >50% of recipients per PHOSPHARE-IDA) — permanently cease ferric carboxymaltose (switch future iron if needed to ferric derisomaltose/sucrose) and supplement calcitriol + cautious phosphate until osteomalacia heals',
        'Also remember oncogenic tumour-induced osteomalacia (mesenchymal phosphaturic tumour secreting FGF23 — localised via Ga-68 DOTATATE PET/CT and treated by resection or anti-FGF23 burosumab!) shares this exact biochemical profile in iron-naive patients.',
        'elec_diag',
        'Repeated IV ferric carboxymaltose causes intact-FGF23 renal hypophosphataemia and osteomalacia in >50% of recipients (vs <8% with ferric derisomaltose, PHOSPHARE-IDA).'
      ),
      f4(
        'mech',
        'Autosomal Dominant Hypocalcaemia Type 1 (Gain-of-Function CASR) — The Calcitriol Nephrocalcinosis Trap',
        'aged 19 with childhood-onset mild perioral tingling has corrected Ca2+ 1.84 mmol/L, PO4 1.78 mmol/L, low-inappropriate PTH 1.1 pmol/L, AND baseline 24-hour urinary calcium ALREADY elevated at 8.9 mmol/day; starting standard calcitriol + calcium to push serum Ca2+ to 2.25 mmol/L causes bilateral medullary nephrocalcinosis and rising creatinine.',
        [
          ['Serum Ca2+ & PTH', '1.84 mmol/L & 1.1 pmol/L (mimics primary hypoparathyroidism)', 'Low', 'High'],
          ['Distinguishing clue', 'Marked HYPERCALCIURIA despite hypocalcaemia (activated TAL CaSR blocks Ca2+ reabsorption!)', '<2–4 mmol/d in surgical hypoparathyroidism', 'Critical'],
        ],
        'What genetic disorder explains hypocalcaemia + low PTH + baseline hypercalciuria, and how must treatment targets be modified?',
        'Autosomal Dominant Hypocalcaemia Type 1 (ADH1 — heterozygous activating gain-of-function CASR mutation sensing low Ca2+ as "high" in parathyroids AND thick ascending limb) — withhold calcitriol if asymptomatic, or target the LOWEST symptom-free subnormal serum Ca2+ (~1.85–2.00 mmol/L) paired with a thiazide diuretic while strictly monitoring 24h urine calcium to prevent nephrocalcinosis/ESKD!',
        'Pushing serum Ca2+ into the normal 2.20–2.60 mmol/L range in ADH1 triggers massive >15 mmol/day hypercalciuria and irreversible renal failure (investigational calcilytic encaleret directly corrects the mutant CaSR!).',
        'elec_mech',
        'Hypocalcaemia + low PTH + high baseline urinary calcium = Autosomal Dominant Hypocalcaemia Type 1 (gain-of-function CASR); NEVER normalise serum Ca2+ with calcitriol (causes severe nephrocalcinosis—keep Ca2+ just symptom-free ~1.9 mmol/L + thiazide).'
      ),
      f4(
        'guide',
        'Hungry Bone Syndrome vs Post-Surgical Hypoparathyroidism After Parathyroidectomy in ESKD',
        'on haemodialysis with severe osteitis fibrosa cystica (pre-op PTH 195 pmol/L, high bone-specific ALP 480 U/L) undergoes subtotal parathyroidectomy; 24 hours post-op, Chvostek/Trousseau signs and laryngospasm threaten as corrected Ca2+ plunges to 1.58 mmol/L, PO4 drops to 0.52 mmol/L, Mg2+ drops to 0.56 mmol/L, and K+ rises to 6.1 mmol/L.',
        [
          ['Serum PO4 & Mg2+ direction', 'FALLING PO4 (0.52) & FALLING Mg2+ (0.56) into remineralising osteoid!', 'PO4 RISES in pure surgical hypoparathyroidism!', 'Critical'],
          ['Unexpected HD danger', 'Post-parathyroidectomy HYPERKALAEMIA occurs in ~25–50% of HD patients!', 'Check K+ q6h', 'Critical'],
        ],
        'How does serum phosphate distinguish Hungry Bone Syndrome from pure surgical hypoparathyroidism, and what unexpected electrolyte surge occurs in HD patients?',
        'In Hungry Bone Syndrome, unopposed osteoblastic bone remineralisation avidly consumes Ca2+, PO4, AND Mg2+ simultaneously (LOW phosphate + high ALP, whereas pure hypoparathyroidism has HIGH phosphate!); requires massive IV calcium gluconate infusion + high-dose calcitriol (2–4 µg/day started pre-op!) + Mg2+ + high-calcium dialysate, plus strict monitoring for paradoxical post-parathyroidectomy HYPERKALAEMIA on HD!',
        'Never administer IV phosphate during acute Hungry Bone Syndrome unless life-threatening (<0.30 mmol/L), because IV phosphate complexes circulating Ca2+ directly and triggers fatal tetanic arrest!',
        'elec_guide',
        'Hungry Bone Syndrome drops Ca2+, PO4, AND Mg2+ simultaneously (pure hypoparathyroidism raises PO4!); treat with continuous IV calcium + high-dose calcitriol, avoid IV PO4 (precipitates Ca2+!), and watch for post-op hyperkalaemia in HD patients.'
      ),
      f4(
        'comp',
        'Acidaemia-to-Alkalaemia Ionised Calcium Trap — Why Rapid IV Bicarbonate Triggers Tetany in Severe CKD Acidosis',
        'presents with chronic uraemic metabolic acidosis (arterial pH 7.16, HCO3- 9 mmol/L) and total serum calcium 1.65 mmol/L without tetany (ionised Ca2+ 1.02 mmol/L preserved by H+ displacing Ca2+ off albumin!); an intern rapidly infuses 150 mL of 8.4% sodium bicarbonate BEFORE giving calcium, triggering immediate carpopedal spasm, stridor, and generalised seizures.',
        [
          ['Mechanism', 'Rising pH deprotonates negative carboxyl sites on albumin, abruptly snapping free ionised Ca2+ onto albumin!', 'Ionised Ca2+ plunges <0.70 mmol/L', 'Critical'],
        ],
        'What physiological rule prevents fatal hypocalcaemic tetany/seizures when treating combined uraemic acidosis and hypocalcaemia?',
        'Acidaemia protects free ionised Ca2+ by competing with Ca2+ for negatively charged albumin binding sites; ALWAYS correct severe hypocalcaemia with intravenous calcium gluconate BEFORE (and in a separate IV line from!) administering sodium bicarbonate!',
        'Also never mix calcium salts and sodium bicarbonate in the same IV tubing—they precipitate instantly into chalk (CaCO3)!',
        'elec_comp',
        'In combined hypocalcaemia + metabolic acidaemia, ALWAYS infuse IV calcium BEFORE giving sodium bicarbonate (via separate IV lines!), because alkalinisation shifts free ionised Ca2+ onto albumin and triggers fatal tetany/seizures.'
      ),
    ],
  },
  {
    code: 'elec_09',
    bucketId: 'electrolytes_acid_base',
    topic: 'Acid-base disorders',
    syndromeTitle: 'Quantitative Acid-Base Diagnostics — Albumin-Corrected Anion Gap (Figge), Winter’s Formula, Delta-Delta Ratio & Mixed Disorders',
    guidelineIds: ['kdigo_ckd_2024'],
    pathophysiology:
      'Every 10 g/L drop in serum albumin below 40 g/L lowers the baseline unmeasured anion gap by 2.5 mmol/L (Figge equation: Corrected AG = Measured AG + 0.25 × [40 - Albumin g/L]); Winter’s formula predicts physiological respiratory compensation in metabolic acidosis: PaCO2 (mmHg) = (1.5 × HCO3-) + 8 ± 2 [in kPa ≈ (0.2 × HCO3-) + 1.1 ± 0.3].',
    kdigoRec:
      'Always correct the serum anion gap for hypoalbuminaemia in nephrotic, cirrhotic, or critically ill patients so occult high-anion-gap lactic/keto/uraemic acidosis is never missed.',
    euroUsRec:
      'Use the Delta Ratio (ΔAG / ΔHCO3- = [Corrected AG - 12] / [24 - HCO3-]) to uncover triple acid-base disorders: <0.4 pure NAGMA; 0.4–0.8 combined HAGMA + NAGMA; 1.0–2.0 pure HAGMA (lactic acidosis averages ~1.6; DKA ~1.0); >2.0 combined HAGMA + concurrent metabolic alkalosis (or chronic respiratory acidosis compensation).',
    trialEvidence:
      'BICAR-ICU (Jaber Lancet 2018) proved hypertonic 4.2% sodium bicarbonate in severe acidaemia (pH ≤7.20) did NOT reduce overall 28-day mortality, YET significantly reduced BOTH 28-day mortality AND need for KRT in the pre-specified AKI Stage 2–3 subgroup!',
    facets: [
      f4(
        'diag',
        'Unmasking Occult Lactic/Keto High-Anion-Gap Acidosis Hidden by Severe Nephrotic/ICU Hypoalbuminaemia (Figge Equation)',
        'septic nephrotic patient with serum albumin 14 g/L has Na+ 138 mmol/L, Cl- 112 mmol/L, HCO3- 14 mmol/L, pH 7.28; unadjusted anion gap (138 - [112 + 14] = 12 mmol/L) is misread by an automated alert as "normal anion gap".',
        [
          ['Uncorrected AG', '12 mmol/L (deceptively "normal")', '8–12', 'Normal'],
          ['Figge Albumin-Corrected AG', '12 + 0.25 × (40 - 14) = 18.5 mmol/L!', '8–12', 'Critical'],
        ],
        'What is the Figge albumin-corrected anion gap, and what mixed disorder does ΔAG (6.5) vs ΔHCO3- (10) indicate?',
        'Corrected AG = 12 + 0.25 × (40 - 14) = 18.5 mmol/L (unmasking occult HAGMA!) combined with concurrent hyperchloraemic NAGMA (ΔAG/ΔHCO3- = 6.5 / 10 = 0.65, <0.8 due to 0.9% saline chloride load + nephrotic hypoalbuminaemia)',
        'Negatively charged albumin normally accounts for ~75% of the normal 12 mmol/L anion gap; at albumin 14 g/L, the patient’s true baseline AG is only ~5.5 mmol/L!',
        'elec_diag',
        'Correct AG for low albumin via Figge: Corrected AG = Measured AG + 0.25 × (40 - Albumin in g/L); ΔAG/ΔHCO3- <0.8 indicates coexisting HAGMA + hyperchloraemic NAGMA.'
      ),
      f4(
        'mech',
        'Triple Acid-Base Disorder Identification — Winter’s Formula + Delta-Delta >2.0',
        'with type 1 diabetes presents after 3 days of profuse vomiting AND insulin omission alongside opioid sedation: pH 7.41 (completely normal!), PaCO2 48 mmHg (6.4 kPa), Na+ 136, K+ 3.3, Cl- 82, HCO3- 30 mmol/L, albumin 40 g/L, blood beta-hydroxybutyrate 6.8 mmol/L.',
        [
          ['Anion gap', '136 - (82 + 30) = 24 mmol/L (ΔAG = +12!)', '8–12', 'Critical'],
          ['HCO3- & PaCO2', 'HCO3- 30 mmol/L (ELEVATED despite AG 24!) & PaCO2 48 mmHg', '24 / 40', 'Critical'],
        ],
        'Despite a "normal" pH of 7.41, what TRIPLE acid-base disorder is proven by AG 24, HCO3- 30, and PaCO2 48 mmHg?',
        'High-Anion-Gap Diabetic Ketoacidosis (AG 24; adding +12 ΔAG back to HCO3- 30 reveals starting HCO3- was 42!) PLUS Severe Vomiting Metabolic Alkalosis (explaining HCO3- 30 instead of 12!) PLUS Acute Opioid Respiratory Acidosis (or compensation for the alkalosis)',
        'A normal pH NEVER excludes life-threatening DKA! Whenever AG >20 mmol/L, a high-anion-gap metabolic acidosis is ALWAYS present regardless of pH or HCO3-.',
        'elec_mech',
        'Normal pH + normal/high HCO3- + Anion Gap 24 = hidden severe HAGMA (DKA) + Metabolic Alkalosis (ΔAG + HCO3- = ~42 mmol/L!).'
      ),
      f4(
        'guide',
        'Intravenous Sodium Bicarbonate in Severe Acidaemia (pH ≤7.20) with AKI Stage 2–3 — BICAR-ICU Trial',
        'in septic/vasopressor ICU shock has severe metabolic acidaemia (arterial pH 7.13, PaCO2 31 mmHg [4.1 kPa], HCO3- 10 mmol/L, lactate 6.8 mmol/L) AND KDIGO Stage 3 AKI (creatinine 365 µmol/L, oliguria, ionised Ca2+ repleted to 1.15 mmol/L).',
        [
          ['Arterial pH', '7.13 (≤7.20 BICAR-ICU inclusion)', '7.35–7.45', 'Critical'],
          ['AKI stage', 'KDIGO Stage 3 AKI (pre-specified positive BICAR-ICU stratum!)', 'No AKI', 'Critical'],
        ],
        'What evidence-based guidance emerges from the randomised BICAR-ICU trial (Jaber, Lancet 2018) for isotonic/4.2% IV sodium bicarbonate targeting pH >7.30 here?',
        'While overall ICU mortality was neutral across unselected acidaemia, in patients with pH ≤7.20 AND AKI Stage 2–3, targeted 4.2% IV sodium bicarbonate (maintaining pH >7.30 alongside mechanical/ventilatory CO2 clearance and Ca2+ monitoring) significantly reduced 28-day mortality (46% vs 63%) and halved urgent KRT initiation (51% vs 73%)!',
        'Ensure adequate alveolar ventilation (so generated CO2 does not cause paradoxical intracellular acidosis) and check K+ and ionised Ca2+ closely during 4.2% bicarbonate infusion.',
        'elec_guide',
        'BICAR-ICU trial: in critically ill patients with severe metabolic acidaemia (pH ≤7.20) PLUS AKI Stage 2–3, 4.2% IV sodium bicarbonate targeting pH >7.30 significantly reduces both 28-day mortality and KRT requirement.'
      ),
      f4(
        'comp',
        'Negative Serum Anion Gap (<3 mmol/L or Negative) — Bromism, Lithium, Severe Hypercalcaemia/Hypermagnesaemia & IgG vs IgA Paraprotein Charge',
        'elderly patient with bone pain and normal albumin (39 g/L) has Na+ 136 mmol/L, Cl- 111 mmol/L, HCO3- 24 mmol/L — yielding a calculated serum anion gap of JUST 1 mmol/L!',
        [
          ['Calculated Anion Gap', '1 mmol/L (markedly narrowed <3 mmol/L)', '8–12', 'Low'],
          ['Paraprotein isoelectric point', 'IgG myeloma (cationic positively charged at pH 7.4 → retains Cl- → LOW AG) vs IgA myeloma (anionic at pH 7.4 → normal/slightly high AG!)', 'IgG cationic', 'High'],
        ],
        'Which specific paraprotein isotype vs halide interference explains a near-zero or negative serum anion gap?',
        'Cationic IgG paraproteinaemia (positively charged at physiological pH 7.4, obligating Cl- retention and narrowing AG, unlike anionic IgA myeloma!), severe hypercalcaemia/hypermagnesaemia/lithium toxicity, OR bromide/iodide/salicylate halide electrode cross-reactivity (causing spurious hyperchloraemia >125 mmol/L and a NEGATIVE anion gap!)',
        'Classic exam distinction: IgG paraproteins are CATIONIC (isoelectric point >7.4 → LOW anion gap), whereas IgA paraproteins are ANIONIC (isoelectric point <7.4 → do NOT lower the anion gap); bromide (pyridostigmine bromide / bromvalerylurea) reads >3× higher than Cl- on ion electrodes, creating negative AG!',
        'elec_comp',
        'Unexplained very low/negative Anion Gap with normal albumin signals cationic IgG myeloma (IgA is anionic!), severe hypercalcaemia/Mg2+/Li+, or bromide/iodide spurious hyperchloraemia.'
      ),
    ],
  },
  {
    code: 'elec_10',
    bucketId: 'electrolytes_acid_base',
    topic: 'Acid-base disorders',
    syndromeTitle: 'High-Anion-Gap Metabolic Acidoses (GOLDMARK) — D-Lactic Acidosis (Short Bowel), Pyroglutamic Acid (5-Oxoproline), Propylene Glycol (IV Lorazepam) & Starvation/Euglycaemic SGLT2i Ketoacidosis',
    guidelineIds: ['kdigo_ckd_2024', 'kdigo_dm_2022'],
    pathophysiology:
      'Modern GOLDMARK mnemonic replaces outdated MUDPILES: Glycols (ethylene, propylene, diethylene), Oxoproline (5-oxoproline/pyroglutamate), L-lactate, D-lactate, Methanol, Aspirin, Renal failure (uraemia), Ketoacidosis (diabetic, alcoholic, starvation, SGLT2i euglycaemic).',
    kdigoRec:
      'Temporarily withhold SGLT2 inhibitors ("sick-day rules") during fasting, major surgery (stop 3–4 days pre-op), acute gastroenteritis, or ketogenic diets; measure blood BETA-HYDROXYBUTYRATE directly (nitroprusside urine ketone dipsticks detect ONLY acetoacetate and miss reduced beta-hydroxybutyrate!).',
    euroUsRec:
      'Recognise that routine hospital blood-gas L-lactate dehydrogenases are stereospecific for L-lactate and COMPLETELY MISS bacterial D-lactate in short-bowel/Roux-en-Y encephalopathy!',
    trialEvidence:
      'Pharmacovigilance cohorts demonstrate high-dose continuous IV lorazepam/diazepam infusions use 80% propylene glycol diluent, causing hyperosmolar L/D-lactic HAGMA + proximal tubular osmotic AKI.',
    facets: [
      f4(
        'diag',
        'Short-Bowel Syndrome D-Lactic Encephalopathy Missed by Standard Hospital Lactate Assays',
        'with Crohn’s jejunoileal resection (short-bowel syndrome with intact colon) celebrates with a large pasta/cake carbohydrate meal and 4 hours later develops slurred speech, cerebellar ataxia, nystagmus, and confusion ("drunk without alcohol": blood ethanol 0), pH 7.21, HCO3- 9 mmol/L, AG 25 mmol/L, normal ketones, and NORMAL hospital blood L-lactate (1.1 mmol/L).',
        [
          ['Anion gap', '25 mmol/L (unexplained by standard labs)', '8–12', 'Critical'],
          ['Standard hospital L-lactate', '1.1 mmol/L (stereospecific L-LDH misses D-lactate completely!)', '0.5–2.0', 'Normal'],
        ],
        'What causes post-carbohydrate episodic cerebellar encephalopathy with HAGMA and normal hospital lactate in short-bowel patients with an intact colon?',
        'D-lactic acidosis — unabsorbed carbohydrates reach colonic Lactobacillus overgrowth which ferment sugars into D-lactate (neurotoxic to cerebellar pyruvate metabolism and invisible to standard L-lactate assays) — confirm via specific D-lactate assay and treat with carbohydrate restriction, IV bicarbonate/hydration, and poorly absorbed oral rifaximin/metronidazole or oral vancomycin (avoid D-lactate-producing probiotics!)',
        'Note: colonic continuity IS required for D-lactic acidosis (end-ileostomy patients without a colon cannot ferment colonic D-lactate!).',
        'elec_diag',
        'Short-bowel + intact colon + post-carb ataxia/slurred speech + HAGMA + normal standard L-lactate = D-lactic acidosis; confirm with specific D-lactate assay and treat with low-carb diet + oral rifaximin/metronidazole.'
      ),
      f4(
        'mech',
        'Euglycaemic SGLT2-Inhibitor Ketoacidosis & Nitroprusside Urine Dipstick False-Negative Trap',
        'with type 2 diabetes and DKD taking dapagliflozin 10 mg daily undergoes emergency laparotomy while fasting for 36 hours; post-op pH is 7.17, HCO3- 8 mmol/L, AG 26 mmol/L, capillary blood glucose is 7.4 mmol/L ("normal"!), and a bedside nitroprusside urine ketone dipstick is only "+1 trace", while capillary blood beta-hydroxybutyrate is 6.9 mmol/L!',
        [
          ['Blood glucose', '7.4 mmol/L (<11.1 mmol/L = euglycaemic DKA via ongoing urinary glucosuria!)', '4.0–7.8', 'Normal'],
          ['Blood beta-hydroxybutyrate', '6.9 mmol/L (<0.6 normal; >3.0 = severe ketoacidosis)', '<0.6', 'Critical'],
        ],
        'Why was blood glucose near-normal, why was urine nitroprusside misleadingly weak, and how is euglycaemic DKA treated?',
        'SGLT2 blockade dumps glucose continuously into urine (lowering blood glucose and insulin while stimulating alpha-cell glucagon lipolysis!), and high NADH/NAD+ ratios shift acetoacetate into nitroprusside-invisible beta-hydroxybutyrate — stop SGLT2i immediately and infuse fixed-rate IV INSULIN CO-ADMINISTERED WITH 10% DEXTROSE (plus KCl/crystalloid) until blood beta-hydroxybutyrate clears <0.6 mmol/L!',
        'Because blood glucose is only 7.4 mmol/L at presentation, you MUST run IV 10% dextrose simultaneously from minute 1 so therapeutic IV insulin can shut off hepatic ketogenesis without causing hypoglycaemia!',
        'elec_mech',
        'Euglycaemic SGLT2i DKA presents with glucose <11 mmol/L: measure blood beta-hydroxybutyrate (not nitroprusside urine ketones!) and infuse IV insulin PLUS simultaneous IV 10% dextrose until ketosis resolves.'
      ),
      f4(
        'guide',
        'Propylene Glycol Toxicity from High-Dose Intravenous Lorazepam Infusions in ICU',
        'sedated in ICU for alcohol withdrawal / status epilepticus on a high-rate continuous intravenous lorazepam infusion (14 mg/h for 4 days) develops rising serum osmolality (338 mOsm/kg, osmolal gap +34 mOsm/kg), high-anion-gap lactic acidosis (pH 7.22, lactate 7.5 mmol/L), and oliguric AKI (creatinine 280 µmol/L).',
        [
          ['Diluent vehicle of IV lorazepam / diazepam / phenytoin', '80% Propylene Glycol (metabolised by hepatic ADH to L- AND D-lactate + pyruvate!)', 'Absent in midazolam/propofol!', 'Critical'],
          ['Osmolal gap', '+34 mOsm/kg', '<10', 'Critical'],
        ],
        'What iatrogenic ICU vehicle caused combined high osmolal gap, lactic HAGMA, and osmotic proximal tubular AKI?',
        'Propylene glycol toxicity (excipient solvent in high-dose IV lorazepam, diazepam, phenobarbital, IV phenytoin, and IV TMP-SMX) — immediately switch sedation to water-soluble midazolam, propofol, or dexmedetomidine (and perform intermittent HD if severe refractory acidaemia/AKI)',
        'Midazolam is water-soluble and contains ZERO propylene glycol, making it the immediate safe benzodiazepine replacement.',
        'elec_guide',
        'High-dose IV lorazepam/diazepam infusions deliver toxic loads of propylene glycol diluent, causing high osmolal gap + L/D-lactic HAGMA + osmotic AKI; switch immediately to water-soluble midazolam or propofol.'
      ),
      f4(
        'comp',
        'Alcoholic Ketoacidosis (AKA) — Why Infusing Dextrose + Thiamine + Saline Rapidly Resolves Acidosis WITHOUT Exogenous Insulin (Plus Paradoxical Rising Urine Dipstick Ketones!)',
        'chronic heavy drinker after a 4-day binge followed by 48 hours of severe gastritis vomiting/starvation presents tachypnoeic with blood ethanol now 0, blood glucose 3.6 mmol/L, pH 7.19, HCO3- 7 mmol/L, AG 29 mmol/L, blood beta-hydroxybutyrate 8.4 mmol/L, and NEGATIVE urine nitroprusside dipstick (which paradoxically turns 4+ POSITIVE 12 hours into recovery!).',
        [
          ['NADH / NAD+ hepatic redox ratio', 'Extreme elevation (>10:1 beta-hydroxybutyrate : acetoacetate → negative initial nitroprusside!)', 'Shifts back during recovery', 'Critical'],
        ],
        'What is the cornerstone treatment of Alcoholic Ketoacidosis, why is exogenous IV insulin dangerous here, and why do urine dipstick ketones INCREASE as the patient recovers?',
        'Administer parenteral THIAMINE FIRST (preventing Wernicke encephalopathy!) followed immediately by intravenous 5% DEXTROSE in 0.9% NaCl (+ K+/Mg2+/PO4 repletion; endogenous insulin rises promptly with dextrose, whereas exogenous IV insulin causes lethal hypoglycaemia/hypokalaemia/hypophosphataemia!); as hepatic NADH oxidises back to NAD+, silent beta-hydroxybutyrate converts into nitroprusside-reactive acetoacetate, turning urine dipsticks falsely "worse" during true recovery!',
        'Never track ketoacidosis resolution with urine nitroprusside dipsticks—always follow blood beta-hydroxybutyrate and the serum anion gap!',
        'elec_comp',
        'Treat Alcoholic Ketoacidosis with IV thiamine FIRST → IV dextrose + 0.9% NaCl + K+/PO4/Mg2+ (avoid exogenous insulin!); rising urine nitroprusside ketones during recovery merely reflect beta-hydroxybutyrate oxidising into acetoacetate.'
      ),
    ],
  },
  {
    code: 'elec_11',
    bucketId: 'electrolytes_acid_base',
    topic: 'Acid-base disorders',
    syndromeTitle: 'Renal Tubular Acidoses (RTA Types 1, 2 & 4) — Urine Anion Gap, Urine Osmolal Gap, Distal H+-ATPase/AE1 vs Proximal Fanconi vs Hyporeninaemic Hypoaldosteronism',
    guidelineIds: ['kdigo_ckd_2024', 'ukka_hyperkalaemia_2023'],
    pathophysiology:
      'In normal-anion-gap hyperchloraemic acidosis (NAGMA): extrarenal diarrhoea mounts maximal medullary NH4+ excretion (>150–200 mmol/d → strongly NEGATIVE Urine Anion Gap [UNa + UK - UCl < -20] and high Urine Osmolal Gap >150 mOsm/kg), whereas all RTAs fail urinary NH4+ excretion (POSITIVE Urine Anion Gap and low Urine Osmolal Gap <100 mOsm/kg).',
    kdigoRec:
      'Check urine pH, serum K+, Urine Anion Gap (UNa + UK - UCl; use Urine Osmolal Gap instead if urinary Na+ <20 mmol/L or unmeasured urinary hippurate/ketones/bicarbonate exist!), and proximal Fanconi glycosuria/phosphaturia/low-MW proteinuria.',
    euroUsRec:
      'Alkali dosing diverges sharply between Distal Type 1 RTA (only 1–2 mmol/kg/day POTASSIUM CITRATE buffers daily metabolic acid production, completely preventing calcium-phosphate nephrocalcinosis and hypocitraturia!) versus Proximal Type 2 RTA (needs massive 10–15 mmol/kg/day alkali + K+ because infused HCO3- spills straight into urine once plasma passes the lowered 14–16 mmol/L threshold!).',
    trialEvidence:
      'Autoimmune Sjögren syndrome (anti-SSA/Ro) is the #1 adult acquired cause of classic Hypokalaemic Distal Type 1 RTA, whereas drug-induced Fanconi syndrome is dominated by tenofovir disoproxil fumarate (TDF), ifosfamide, cisplatin, deferasirox, sodium valproate, and kappa light-chain myeloma!',
    facets: [
      f4(
        'diag',
        'Urine Anion Gap & Urine pH Separating Diarrhoea from Sjögren Classic Distal Type 1 RTA',
        '36-year-old woman with dry eyes/mouth (anti-Ro/SSA positive) presents with profound hypokalaemic paralysis (K+ 2.0 mmol/L), Na+ 139, Cl- 116, HCO3- 11 mmol/L (normal serum AG 12), bilateral medullary nephrocalcinosis on renal ultrasound, urine pH persistently 6.8 (>5.5 despite severe acidaemia!), and Urine Anion Gap (UNa 45 + UK 35 - UCl 55) = +25 mmol/L.',
        [
          ['Urine pH during HCO3- 11 acidaemia', '6.8 (>5.5 proves failure of alpha-intercalated H+-ATPase acidification!)', '<5.3 in diarrhoea/Type 2/Type 4', 'Critical'],
          ['Urine Anion Gap (UNa + UK - UCl)', '+25 mmol/L (positive = absent urinary NH4Cl!)', '-20 to -50 in diarrhoea', 'Critical'],
        ],
        'What is the complete diagnosis, and what critical sequencing rule governs immediate K+ vs HCO3- replacement at K+ 2.0 mmol/L?',
        'Sjögren-associated Classic Distal Type 1 RTA (causing hypercalciuria + profound hypocitraturia → calcium-phosphate nephrocalcinosis) — in acute K+ 2.0 mmol/L paralysis, ALWAYS replete intravenous POTASSIUM FIRST before giving sodium bicarbonate (giving NaHCO3- first shifts remaining K+ into cells and drives respiratory arrest!); transition chronically to oral potassium citrate (1–2 mmol/kg/day)',
        'Oral potassium citrate treats hypokalaemia, buffers daily acid (~1 mmol/kg/d), AND restores urinary citrate chelation to halt calcium-phosphate stones/nephrocalcinosis!',
        'elec_diag',
        'NAGMA + hypokalaemia + Urine AG >0 + persistent Urine pH >5.5 + nephrocalcinosis = Distal Type 1 RTA (often Sjögren); in severe hypokalaemia, ALWAYS replete K+ BEFORE giving bicarbonate, then maintain on potassium citrate!'
      ),
      f4(
        'mech',
        'Proximal Type 2 RTA & Generalized Fanconi Syndrome — Tenofovir (TDF) vs Light-Chain Myeloma & Why Nephrocalcinosis Is Absent',
        '58-year-old with normal blood glucose (5.0 mmol/L) taking tenofovir disoproxil fumarate (or presenting with fatigue and free kappa light chains 1,450 mg/L) has NAGMA (HCO3- 15 mmol/L, Cl- 112), K+ 3.1 mmol/L, hypophosphataemia (0.48 mmol/L), hypouricaemia (95 µmol/L), normoglycaemic 3+ dipstick glycosuria, generalised aminoaciduria, and FASTING urine pH 5.1 (which jumps to 7.8 as soon as oral NaHCO3- raises serum HCO3- to 18 mmol/L!).',
        [
          ['Fasting steady-state urine pH', '5.1 (<5.5! Intact distal H+-ATPase acidifies urine once serum HCO3- drops below lowered 15 mmol/L proximal threshold!)', '<5.5', 'Normal'],
          ['Fractional HCO3- excretion after NaHCO3- load', '>15% (massive bicarbonaturia + surging kaliuresis!)', '<5%', 'Critical'],
        ],
        'Why can Proximal Type 2 RTA achieve urine pH <5.5 at steady state, why does it cause osteomalacia WITHOUT nephrocalcinosis, and how does alkali therapy worsen K+?',
        'Once plasma HCO3- drops below the lowered proximal reabsorption threshold (~15 mmol/L), all remaining filtered HCO3- is reabsorbed proximally so intact distal collecting ducts acidify urine <5.5; proximal Fanconi spares urinary CITRATE excretion (preventing nephrocalcinosis!) while phosphaturia + impaired proximal 1-alpha-hydroxylase cause RICKETS/OSTEOMALACIA; giving NaHCO3- floods the distal nephron with non-reabsorbable HCO3-, accelerating kaliuresis unless massive K+ citrate (10–15 mmol/kg/d) + phosphate/calcitriol + TDF/myeloma treatment are given!',
        'High-yield board contrast: Type 1 RTA = hypocitraturia → nephrocalcinosis/calcium-phosphate stones; Type 2 Fanconi RTA = abundant urinary citrate + phosphaturia → osteomalacia WITHOUT nephrocalcinosis!',
        'elec_mech',
        'Proximal Type 2 RTA (Fanconi: normoglycaemic glycosuria + phosphaturia + hypouricaemia + low-MW proteinuria from TDF, ifosfamide, or kappa myeloma) acidifies steady-state urine <5.5 and causes osteomalacia WITHOUT nephrocalcinosis.'
      ),
      f4(
        'guide',
        'Hyperkalaemic Type 4 RTA — Diabetic Hyporeninaemic Hypoaldosteronism vs Tacrolimus/Gordon Voltage-Dependent RTA',
        '64-year-old with diabetic CKD G3b (eGFR 39 mL/min/1.73 m²) taking ramipril has K+ 5.9 mmol/L, Cl- 111 mmol/L, HCO3- 17 mmol/L (serum AG 11), and fasting urine pH 5.0 (<5.5!).',
        [
          ['Serum K+ & Urine pH', 'K+ 5.9 mmol/L (HYPERKALAEMIC!) & Urine pH 5.0 (<5.5!)', '<5.5 in classic Type 4 RTA', 'High'],
          ['Core ammoniagenesis defect', 'HYPERKALAEMIA itself inhibits proximal tubular glutaminase NH3 synthesis and TAL NH4+ medullary recycling!', 'Reversible by lowering K+!', 'Critical'],
        ],
        'Why is urine pH appropriately acidic (<5.5) in classic Type 4 RTA, and how does lowering serum K+ alone often correct the metabolic acidosis?',
        'Distal H+-ATPase remains intact in hypoaldosteronism (keeping low-buffer urine pH <5.5), while HYPERKALAEMIA directly suppresses proximal tubular ammoniagenesis (leaving total H+ excretion crippled for lack of NH3 buffer!) — simply lowering K+ (loop/thiazide diuretic, oral SZC/patiromer, dietary K+ moderation, or fludrocortisone if non-hypertensive/non-oedematous) restores renal ammoniagenesis and corrects the acidosis!',
        'Exception to remember: "Voltage-dependent Hyperkalaemic Distal RTA" (obstructive uropathy, sickle cell, lupus, amiloride/trimethoprim) abolishes lumen negativity AND raises urine pH >5.5 alongside hyperkalaemia!',
        'elec_guide',
        'Classic Type 4 RTA features hyperkalaemic NAGMA with acidic urine pH <5.5 because hyperkalaemia suppresses proximal NH3 synthesis; lowering K+ (loop diuretic / K+ binder) restores ammoniagenesis and corrects acidosis! (If hyperkalaemia + urine pH >5.5, suspect obstructive uropathy, sickle cell, or trimethoprim/amiloride voltage defect.)'
      ),
      f4(
        'comp',
        'When the Urine Anion Gap Lies — Toluene Glue-Sniffing Hippurate & Low Urine Na+ (<20 mmol/L) Solved by the Urine Osmolal Gap',
        '21-year-old paint/glue worker presents with quadriparesis (K+ 1.9 mmol/L), HCO3- 12 mmol/L, normal serum AG (rapid tubular secretion of hippurate clears it from blood into urine!), urine pH 5.9, and POSITIVE Urine Anion Gap (+38 mmol/L) — misdiagnosed as "Distal Type 1 RTA", YET measured Urine Osmolal Gap (Measured Uosm - [2×(UNa+UK) + Uurea + Uglucose]) is MASSIVELY ELEVATED at 380 mOsm/kg (representing 190 mmol/L urinary NH4+ hippurate!).',
        [
          ['Deceptive Urine Anion Gap', '+38 mmol/L (falsely positive because NH4+ is excreted paired with unmeasured HIPPURATE instead of Cl-!)', 'False RTA mimic', 'High'],
          ['True Urine Osmolal Gap', '380 mOsm/kg (÷ 2 = ~190 mmol/L abundant intact urinary NH4+!)', '<100 in true RTA', 'Critical'],
        ],
        'Why did the Urine Anion Gap falsely diagnose RTA in toluene (methylbenzene) inhalation, and when MUST the Urine Osmolal Gap replace the Urine Anion Gap?',
        'Hepatic metabolism of inhaled toluene produces hippuric acid rapidly secreted into urine as AMMONIUM HIPPURATE (NH4+ paired with hippurate rather than Cl-, making UCl low and UAG falsely positive despite massive intact renal NH4+ excretion!); ALWAYS use the Urine Osmolal Gap (UOG ÷ 2 estimates true urinary NH4+) whenever unmeasured urinary anions (hippurate, beta-hydroxybutyrate, D-lactate, HCO3- at UpH >6.5) exist OR whenever urine Na+ is <20 mmol/L!',
        'Also note: when severe diarrhoea depletes distal Na+ delivery (<20 mmol/L), distal acidification stalls and UAG becomes unreliable—Urine Osmolal Gap remains accurate.',
        'elec_comp',
        'Toluene glue-sniffing excretes NH4-hippurate (normal/high AG switching to NAGMA + severe hypokalaemia + FALSE-POSITIVE Urine Anion Gap); calculate the Urine Osmolal Gap (>150–400 mOsm/kg proves brisk intact NH4+ excretion, excluding RTA!).'
      ),
    ],
  },
  {
    code: 'elec_12',
    bucketId: 'electrolytes_acid_base',
    topic: 'Acid-base disorders',
    syndromeTitle: 'Metabolic Alkalosis Pathophysiology — Generation vs Maintenance Factors, Chloride-Responsive vs Chloride-Resistant, Post-Hypercapnic & Contraction/Acetazolamide Therapy',
    guidelineIds: ['kdigo_ckd_2024'],
    pathophysiology:
      'Normal kidneys can excrete >500 mmol/day of excess HCO3-, so chronic metabolic alkalosis ONLY persists when a "Maintenance Factor" blocks renal HCO3- excretion: (1) Volume/Chloride depletion (pendrin in beta-intercalated cells requires luminal Cl- to secrete HCO3-!), (2) Hypokalaemia, (3) Mineralocorticoid excess, or (4) Severe GFR reduction.',
    kdigoRec:
      'Classify metabolic alkalosis immediately by spot URINE CHLORIDE (<20 mmol/L = saline/chloride-responsive; >20–30 mmol/L = saline/chloride-resistant) and blood pressure.',
    euroUsRec:
      'In oedematous HFrEF/cardiorenal "contraction alkalosis" driven by intensive loop diuretics (where giving 0.9% NaCl would worsen pulmonary oedema!), prescribe oral/IV ACETAZOLAMIDE (250–500 mg × 1–3 doses, ADVOR-aligned proximal bicarbonaturia!) + KCl repletion.',
    trialEvidence:
      'Pendrin (SLC26A4) apical Cl-/HCO3- exchanger physiology proves CHLORIDE depletion—even independently of volume—prevents cortical collecting duct HCO3- secretion until Cl- (NaCl + KCl) is restored!',
    facets: [
      f4(
        'diag',
        'Beta-Intercalated Cell Pendrin Chloride Requirement — Why Giving Na+/K+ Without Chloride Fails to Correct Vomiting Alkalosis',
        'post-nasogastric-suction surgical patient has pH 7.53, PaCO2 49 mmHg (6.5 kPa), HCO3- 40 mmol/L, Cl- 81 mmol/L, K+ 2.8 mmol/L, and spot urine Cl- <10 mmol/L.',
        [
          ['Spot urine chloride', '<10 mmol/L (chloride-responsive alkalosis)', '>20', 'Low'],
          ['Apical Cl-/HCO3- exchanger', 'Pendrin (SLC26A4) on beta-intercalated cells requires luminal Cl- delivery!', 'Stalled without Cl-', 'Critical'],
        ],
        'What specific intravenous replacement is required to unlock renal bicarbonate excretion and normalise pH?',
        'Infuse isotonic 0.9% SODIUM CHLORIDE plus POTASSIUM CHLORIDE (NOT potassium citrate/acetate!), restoring filtered Cl- delivery to cortical collecting duct beta-intercalated cell pendrin (Cl-/HCO3- exchanger) and turning off aldosterone/angiotensin II so exuberant bicarbonaturia corrects the alkalosis',
        'Giving potassium citrate or sodium lactate supplies K+/volume WITHOUT luminal Cl-, leaving pendrin paralysed and metabolic alkalosis uncorrected!',
        'elec_diag',
        'Chloride-responsive metabolic alkalosis (urine Cl- <20 mmol/L: vomiting, NG suction, remote diuretics, post-hypercapnia, congenital chloridorrhoea/CF sweat) requires CHLORIDE as 0.9% NaCl + KCl so beta-intercalated pendrin can secrete HCO3-.'
      ),
      f4(
        'mech',
        'Post-Hypercapnic Metabolic Alkalosis After Rapid Mechanical Ventilation of Chronic COPD',
        'with severe chronic CO2-retaining COPD (baseline PaCO2 68 mmHg [9.1 kPa], compensatory chronic renal HCO3- 38 mmol/L, Cl- 86 mmol/L due to prior hypercapnic chloriuresis + cor pulmonale diuretics) is intubated and rapidly ventilated down to PaCO2 38 mmHg (5.1 kPa) in 20 minutes; arterial pH shoots to 7.61 and generalised seizures erupt!',
        [
          ['Arterial pH & PaCO2', 'pH 7.61 (severe cerebral vasoconstriction + plummeting ionised Ca2+!) at PaCO2 38 mmHg', '7.35–7.45', 'Critical'],
          ['Spot urine Cl-', '8 mmol/L (persistently Cl--depleted kidney cannot dump the 38 mmol/L HCO3-!)', '>20', 'Low'],
        ],
        'What caused acute life-threatening pH 7.61 seizures upon normalising PaCO2, and how is it both prevented and treated?',
        'Rapidly blowing off chronic hypercapnia leaves behind the elevated compensatory HCO3- (38 mmol/L) causing severe post-hypercapnic alkalaemia (acute cerebral arterial vasoconstriction + drop in free ionised Ca2+), which persists because Cl- depletion prevents renal HCO3- excretion — lower PaCO2 GRADUALLY toward the patient’s chronic baseline (not 38 mmHg!) and restore Cl-/K+ (or give acetazolamide if volume-overloaded)',
        'Severe alkalaemia (pH >7.55–7.60) halves cerebral blood flow via intense hypocapnic/alkalaemic vasoconstriction and suppresses respiratory drive during extubation weaning.',
        'elec_mech',
        'Never rapidly ventilate chronic CO2 retainers down to normal PaCO2 40 mmHg (causes pH >7.60 post-hypercapnic alkalosis seizures!); correct Cl- depletion (or use acetazolamide if congested) so kidneys can excrete retained HCO3-.'
      ),
      f4(
        'guide',
        'Managing Diuretic-Induced "Contraction Alkalosis" in Congested Heart Failure (Acetazolamide + KCl)',
        'with decompensated HFrEF, elevated JVP (+10 cm), bibasal crackles, and pedal oedema receiving IV furosemide 160 mg BD develops serum HCO3- 39 mmol/L, pH 7.52, K+ 3.2 mmol/L, and Cl- 88 mmol/L.',
        [
          ['Volume status', 'Grossly hypervolaemic (0.9% NaCl is CONTRAINDICATED!)', 'Congested', 'Critical'],
        ],
        'How is diuretic-induced metabolic alkalosis corrected when severe fluid overload forbids isotonic saline infusion?',
        'Administer intravenous/oral ACETAZOLAMIDE (250–500 mg daily × 1–3 days, inhibiting proximal carbonic anhydrase to trigger brisk natriuretic bicarbonaturia as validated in ADVOR) PLUS generous POTASSIUM CHLORIDE (and/or spironolactone/amiloride to blunt collecting-duct H+/K+ secretion)',
        'Acetazolamide induces selective urinary NaHCO3- excretion while enhancing loop-diuretic decongestion (ADVOR trial); always replete KCl proactively because bicarbonaturia increases urinary K+ loss!',
        'elec_guide',
        'Treat loop-diuretic metabolic alkalosis in congested heart failure (where 0.9% NaCl is contraindicated) with acetazolamide + KCl +/- spironolactone.'
      ),
      f4(
        'comp',
        'Congenital / Villous Adenoma Secretory Diarrhoea Causing Metabolic ALKALOSIS Instead of Acidosis ("Chloridorrhoea")',
        '69-year-old presents with 2.5 L/day watery rectal mucus discharge from a giant rectal villous adenoma (McKittrick-Wheelock syndrome; or infant with SLC26A3 congenital chloride diarrhoea), profound prerenal AKI (creatinine 420 µmol/L), K+ 2.4 mmol/L, Cl- 78 mmol/L, urine Cl- <5 mmol/L, and paradoxical METABOLIC ALKALOSIS (HCO3- 37 mmol/L, pH 7.51)!',
        [
          ['Stool electrolyte anomaly', 'Stool Cl- >90–120 mmol/L exceeding (Stool Na+ + Stool K+)!', 'Normally Stool HCO3- > Cl-', 'Critical'],
        ],
        'Why do villous adenomas (and congenital SLC26A3 defects / laxative abuse) occasionally present with metabolic ALKALOSIS rather than expected diarrhoeal acidosis?',
        'Ordinary infectious diarrhoea secretes HCO3--rich fluid (causing NAGMA), whereas hypersecretory rectal villous adenomas (McKittrick-Wheelock) and defective ileocolonic Cl-/HCO3- exchange (SLC26A3 congenital chloridorrhoea) pour massive CHLORIDE and K+ into stool while retaining HCO3- — cure via vigorous IV 0.9% NaCl + KCl resuscitation followed by endoscopic/surgical adenoma resection',
        'Distinguishes classic diarrhoeal acidosis from chloride-losing secretory villous adenoma (McKittrick-Wheelock) and chronic stimulant laxative hypokalaemic alkalosis.',
        'elec_comp',
        'While typical diarrhoea loses HCO3- (causing NAGMA), rectal villous adenomas (McKittrick-Wheelock) and congenital SLC26A3 chloridorrhoea secrete massive stool Cl- and K+, causing chloride-responsive metabolic ALKALOSIS + prerenal AKI!'
      ),
    ],
  },
];

export const U12_BLUEPRINTS = compileOntologyUnits(U12_UNITS);
