import { compileOntologyUnits, f4, type OntologyDiseaseUnit } from './ontologyCompiler';

const U09B_UNITS: OntologyDiseaseUnit[] = [
  {
    code: 'pd_10',
    bucketId: 'peritoneal_dialysis',
    topic: 'Peritoneal dialysis',
    syndromeTitle: 'Automated Peritoneal Dialysis (APD) Cyclers — Tidal PD for Drain Pain, NIPD Sodium Retention & CCPD Middle-Molecule Clearance',
    guidelineIds: ['ispd_pd_prescribing_2020'],
    pathophysiology:
      'APD modalities encompass NIPD (nocturnal cycles, dry day), CCPD (nocturnal cycles + wet long day dwell), and Tidal PD (leaving a constant 15–50% intraperitoneal reserve volume during intermediate drains).',
    kdigoRec:
      'Tailor APD fill volumes, cycle frequency, and tidal reserve percentages to avert mechanical drain pain and sodium sieving hypernatraemia.',
    euroUsRec:
      'ISPD 2020 cautions that short-dwell glucose NIPD removes free water disproportionately via aquaporin-1 while leaving sodium behind, risking thirst and hypertension unless sodium balance and wet-day icodextrin are addressed.',
    trialEvidence:
      'Comparative APD vs CAPD kinetic studies show short glucose APD cycles achieve ~30–40% less peritoneal sodium removal per litre of ultrafiltrate than CAPD or icodextrin.',
    facets: [
      f4(
        'diag',
        'Severe End-of-Drain Pelvic Pain Resolved by Tidal Peritoneal Dialysis',
        'on standard CCPD wakes at the end of every nocturnal drain phase with sharp suprapubic/rectal pain as the cycler applies negative suction to an empty pelvis, resolving immediately upon fresh inflow.',
        [
          ['Effluent WBC', '6/µL (sterile)', '<100/µL', 'Normal'],
          ['Timing of pain', 'Final 150 mL of each cycler drain', 'Mechanical suction', 'High'],
        ],
        'Which APD programming adjustment specifically abolishes end-of-drain pelvic suction pain without surgery?',
        'Switch to Tidal Peritoneal Dialysis (e.g. 75–85% tidal exchange leaving a 300–500 mL intraperitoneal sump cushion until the final morning complete drain)',
        'Tidal PD leaves a small fluid cushion floating the catheter tip off pelvic visceral peritoneum during intermediate nocturnal cycles; always programme periodic complete drains to prevent "overfill" intra-abdominal hypertension.',
        'pd_diag',
        'Use 75–85% Tidal PD to eliminate end-of-drain pelvic suction pain, ensuring safety limits prevent progressive intraperitoneal overfill.'
      ),
      f4(
        'mech',
        'Paradoxical Sodium Retention & Thirst on Short-Cycle Glucose NIPD',
        'is switched from 4-exchange CAPD to 6 rapid 60-minute nocturnal 2.27% glucose APD cycles (dry day); despite 1,100 mL nightly ultrafiltration, thirst intensifies, serum sodium rises to 145 mmol/L, and blood pressure worsens.',
        [
          ['Nocturnal UF', '1,100 mL across 6 × 60-min cycles', 'Adequate water', 'Normal'],
          ['Serum sodium', '145 mmol/L (intense thirst)', '135–142', 'High'],
          ['24h peritoneal Na+ removal', '55 mmol/day (markedly reduced)', '130–180 mmol/day', 'Low'],
        ],
        'What transport mechanism explains poor sodium removal despite brisk water ultrafiltration on rapid-cycle glucose APD?',
        '60-minute hypertonic glucose cycles terminate at peak aquaporin-1 sodium sieving before slower small-pore diffusive/convective sodium equilibration can occur, removing free water while trapping sodium systematically',
        'Short glucose dwells harvest electrolyte-free water via AQP1, raising plasma Na+ and stimulating thirst so the patient drinks back the removed water; lengthen dwells and add daytime icodextrin.',
        'pd_mech',
        'Very short (<60–75 min) glucose APD cycles cause sodium sieving with poor peritoneal Na+ removal, driving thirst and hypertension.'
      ),
      f4(
        'guide',
        'Middle-Molecule & Phosphate Clearance Deficit on Dry-Day NIPD After Loss of RKF',
        'with average peritoneal transport loses all residual urine output while on dry-day NIPD (9 hours nocturnal cycling, 15 hours empty peritoneal cavity) and develops hyperphosphataemia (2.42 mmol/L) and rising beta-2-microglobulin.',
        [
          ['Residual urine output', '0 mL/day', 'Anuric', 'Critical'],
          ['Serum phosphate', '2.42 mmol/L', '1.10–1.70', 'High'],
        ],
        'Why must dry-day NIPD be converted to wet-day CCPD once residual kidney function is lost?',
        'Phosphate (hydrated shell) and middle molecules diffuse slowly and depend primarily on TOTAL daily peritoneal contact hours (24h vs 9h) rather than rapid nocturnal fluid turnover',
        'Rapid nocturnal cycles clear urea reasonably in fast transporters, but phosphate and middle-molecule clearance are time-dependent—leaving the abdomen dry for 15 hours/day halves middle-molecule/phosphate removal.',
        'pd_guide',
        'Once anuric, avoid dry-day NIPD: phosphate and middle-molecule clearance require 24-hour peritoneal dwell contact (CCPD).'
      ),
      f4(
        'comp',
        'Intraperitoneal Overfill ("Increased Intraperitoneal Volume" / IIPV) Hazard on Tidal APD',
        'on 70% Tidal APD with partial constipation experiences progressive abdominal tightness, orthopnoea, and genital oedema by 05:00 because actual ultrafiltration exceeded the cycler’s estimated UF while intermediate drains remained incomplete.',
        [
          ['End-night intraperitoneal volume', '3,900 mL (prescribed fill 2,000 mL)', '≤2,500 mL', 'Critical'],
        ],
        'What potentially serious complication caused this 3.9 L intraperitoneal accumulation on Tidal PD?',
        'Increased Intraperitoneal Volume (IIPV / overfill) from undrained ultrafiltrate stacking across consecutive partial tidal drains — preventable by programming mandatory complete drains every 2–3 cycles and strict cycler IIPV volume caps',
        'FDA safety alerts highlight severe hydrothorax, hernia rupture, and pericardial/respiratory compromise when Tidal APD stacks unmeasured ultrafiltrate without periodic full drains.',
        'pd_comp',
        'Prevent Tidal APD overfill (IIPV) by programming complete intermediate drains every 2–3 cycles and strict maximum volume alarms.'
      ),
    ],
  },
  {
    code: 'pd_11',
    bucketId: 'peritoneal_dialysis',
    topic: 'Peritoneal dialysis',
    syndromeTitle: 'Surgical PD Catheter Insertion, Pre-Operative Marking, Omental Wrap & Embedded ("Moncrief-Popovich") Catheters',
    guidelineIds: ['ispd_pd_prescribing_2020', 'ispd_peritonitis_2022'],
    pathophysiology:
      'Catheter survival depends on placing the deep cuff within rectus abdominis muscle, directing the subcutaneous tunnel laterally/downward away from beltlines and skin folds, and placing the coiled/straight tip deep in the pelvic cul-de-sac.',
    kdigoRec:
      'Administer a single dose of prophylactic intravenous antibiotic (cefazolin or vancomycin) immediately prior to Tenckhoff catheter insertion (ISPD Grade 1A).',
    euroUsRec:
      'ISPD Creating & Maintaining Optimal PD Access guidelines recommend pre-operative exit-site marking with the patient SITTING AND STANDING, bowel preparation, bladder emptying, and advanced laparoscopic Adjuncts (omentopexy/rectus sheath tunnelling) in high-risk abdomens.',
    trialEvidence:
      'Gadallah and Strippoli RCTs/meta-analyses confirmed single-dose pre-insertion IV cefazolin or vancomycin reduces early (<30-day) post-operative peritonitis by >50–70%.',
    facets: [
      f4(
        'diag',
        'Pre-Operative Exit-Site Beltline Marking & Superficial Cuff Extrusion',
        'had a Tenckhoff catheter marked only while lying flat on the operating table; when seated, the exit site lies directly inside an abdominal pannus crease, and the superficial Dacron cuff was placed just 0.5 cm beneath the skin epidermis, now eroding outward.',
        [
          ['Superficial cuff depth', '0.5 cm from exit-site epidermis', '2.0–4.0 cm ideal', 'Critical'],
          ['Seated exit-site location', 'Buried in moist beltline pannus fold', 'Above/below beltline', 'High'],
        ],
        'What two surgical errors occurred, and what complication does superficial cuff extrusion cause?',
        'Failure to mark the exit site in sitting/standing postures (avoiding beltline/folds) AND placing the superficial cuff <2 cm from the exit site, causing cuff extrusion and chronic refractory pericatheter sinus infection (managed by aseptic cuff shaving if tunnel intact)',
        'ISPD guidelines require marking seated/standing skin creases and positioning the superficial cuff 2–4 cm from the exit wound to prevent mechanical extrusion.',
        'pd_diag',
        'Mark PD exit sites with the patient sitting/standing (avoiding beltlines/folds) and position the superficial cuff 2–4 cm inside the exit.'
      ),
      f4(
        'mech',
        'Early Post-Insertion Outflow Failure from Omental Wrap vs Intraluminal Fibrin',
        '14 days after percutaneous Seldinger Tenckhoff insertion has normal inflow, immediate sharp drop in outflow after 150 mL despite catheter tip sitting cleanly in the deep true pelvis on AXR, failure to respond to laxatives, and failure of intraluminal tPA/heparin.',
        [
          ['AXR tip position', 'Deep true pelvis (no migration)', 'Pelvic', 'Normal'],
          ['Response to laxatives & tPA', 'None (immediate suction block)', 'Resolved if clot/stool', 'Critical'],
        ],
        'What anatomical cause accounts for persistent one-way outflow block despite ideal pelvic tip location, and what is the definitive fix?',
        'Vascularised greater omentum wrapping around and plugging catheter side-holes during drainage — definitively resolved and prevented from recurring by laparoscopic omentopexy (tacking omentum to upper abdomen) or partial omentectomy',
        'Greater omentum acts as the "policeman of the abdomen", wrapping foreign bodies and sucking into catheter side-ports on outflow even when tip position looks perfect on X-ray.',
        'pd_mech',
        'Persistent one-way outflow block with a pelvic tip unresponsive to laxatives/tPA = omental wrap; treat with laparoscopic omentopexy.'
      ),
      f4(
        'guide',
        'Mandatory Peri-Operative Prophylaxis & Preparation Before Tenckhoff Placement (ISPD 1A)',
        'is scheduled tomorrow morning for elective laparoscopic Tenckhoff catheter insertion.',
        [
          ['Pre-op checklist', 'Bladder emptying + bowel prep + antibiotic', 'Required', 'Normal'],
        ],
        'Which three pre-operative steps are core ISPD safety standards prior to peritoneal entry?',
        'Confirm complete bladder emptying (or temporary Foley catheter to prevent bladder perforation), pre-operative laxative bowel evacuation, and single-dose prophylactic IV cefazolin (or vancomycin) within 60 minutes of incision',
        'Pre-insertion single-dose IV antibiotic is one of the strongest Grade 1A evidence interventions in PD, slashing early post-operative peritonitis.',
        'pd_guide',
        'Before Tenckhoff insertion: empty bladder, evacuate bowel with laxatives, and give single-dose IV cefazolin/vancomycin prophylaxis (ISPD 1A).'
      ),
      f4(
        'comp',
        'Colonic/Enteric Perforation During Wet-Start Catheter Flushing',
        'undergoes blind trocar PD catheter insertion and upon test-flushing 500 mL saline experiences immediate watery diarrhoea and feculent odour returning from the catheter lumen.',
        [
          ['Immediate test-flush sign', 'Profuse watery rectal diarrhoea during saline instillation', 'Absent', 'Critical'],
        ],
        'What iatrogenic complication has occurred and how is it managed?',
        'Transmural bowel perforation by the catheter into the intestinal lumen — cease instillation immediately, initiate broad-spectrum IV Gram-negative/anaerobic antibiotics, obtain urgent surgical consultation, and suspend PD',
        'Watery diarrhoea immediately upon test-instilling dialysate is pathognomonic of intraluminal enteric catheter placement.',
        'pd_comp',
        'Immediate watery diarrhoea upon flushing a newly placed PD catheter is pathognomonic of intraluminal bowel perforation.'
      ),
    ],
  },
  {
    code: 'pd_12',
    bucketId: 'peritoneal_dialysis',
    topic: 'Peritoneal dialysis',
    syndromeTitle: 'Eosinophilic Peritonitis, Tuberculosis Peritonitis & Rare Zoonotic/Environmental Pathogens (Pasteurella, Capnocytophaga)',
    guidelineIds: ['ispd_peritonitis_2022'],
    pathophysiology:
      'Cloudy PD effluent Differential includes infectious peritonitis (bacterial, mycobacterial, fungal, pet-associated Pasteurella) and sterile chemical/allergic reactions (early post-insertion eosinophilic peritonitis, icodextrin hypersensitivity, haemoperitoneum, chyle, malignancy).',
    kdigoRec:
      'Always examine the WBC DIFFERENTIAL (PMNs vs eosinophils vs lymphocytes/monocytes) on cloudy PD effluent rather than relying on total leukocyte count alone.',
    euroUsRec:
      'ISPD 2022 highlights lymphocytic-predominant refractory peritonitis as classic for Mycobacterium tuberculosis (treatable WITHOUT mandatory routine catheter removal unless refractory) and domestic cat/dog contact in Pasteurella multocida peritonitis.',
    trialEvidence:
      'ISPD case registries show >70% of tuberculous PD peritonitis episodes can complete anti-tuberculous cure with Tenckhoff preservation when diagnosed early.',
    facets: [
      f4(
        'diag',
        'Idiopathic Post-Insertion Sterile Eosinophilic Peritonitis',
        'develops mildly cloudy PD effluent 10 days after uncomplicated Tenckhoff insertion while completely afebrile and pain-free; effluent WBC is 420/µL with 62% eosinophils, 18% macrophages, 20% neutrophils, and negative Gram stain/cultures.',
        [
          ['Timing', 'Day 10 post-catheter insertion', 'Early break-in', 'Normal'],
          ['Effluent differential', '62% eosinophils (>10% threshold)', '<10%', 'High'],
          ['Symptoms & culture', 'Asymptomatic / sterile', 'Sterile', 'Normal'],
        ],
        'What is the diagnosis and appropriate management once fungal/parasitic infection is excluded?',
        'Benign sterile post-insertion eosinophilic peritonitis (hypersensitivity to catheter silicone, sterilants, or intraperitoneal air) — avoid prolonged unnecessary antibiotics as it resolves spontaneously within 2–6 weeks',
        'Eosinophilic peritonitis (>100 WBC/µL with >10% eosinophils) occurs early after catheter insertion or with icodextrin/vancomycin allergy; asymptomatic sterile cases require reassurance rather than antibiotics.',
        'pd_diag',
        'Painless cloudy effluent within weeks of catheter insertion showing >10% eosinophils and negative cultures = benign self-limiting eosinophilic peritonitis.'
      ),
      f4(
        'mech',
        'Domestic Cat Tubing Puncture & Pasteurella multocida Peritonitis',
        'on nocturnal APD owns two indoor kittens observed chewing near the cycler patient-extension line and presents with hyperacute febrile abdominal pain within 12 hours; effluent Gram stain shows tiny Gram-negative coccobacilli.',
        [
          ['Exposure', 'Domestic cat contact with APD tubing', 'Zoonotic', 'High'],
          ['Effluent Gram stain', 'Small Gram-negative coccobacilli (oxacillin-resistant, penicillin/cephalosporin-susceptible)', 'Sterile', 'Critical'],
        ],
        'Which zoonotic organism is classic for cat-punctured APD lines and how is recurrence prevented?',
        'Pasteurella multocida (feline oral flora entering via microscopic claw/tooth punctures in APD tubing) — susceptible to 14 days of cephalosporin/ampicillin/ceftazidime, coupled with strictly excluding pets from the PD room during setup and cycling',
        'Cats are attracted to warm, moving APD cycler lines; Pasteurella multocida causes fulminant early peritonitis prevented only by banning pets from the dialysis room.',
        'pd_mech',
        'Cat exposure to APD cycler tubing classically causes fulminant Pasteurella multocida Gram-negative coccobacillary peritonitis; exclude pets from the PD room.'
      ),
      f4(
        'guide',
        'Mycobacterium tuberculosis Peritonitis — Lymphocytic/Culture-Negative Clue & Catheter Preservation (ISPD 2022)',
        'originally from a high-TB-prevalence region develops insidious fever, weight loss, night sweats, and cloudy PD effluent (WBC 580/µL; initial PMN predominance shifting to 68% lymphocytes) unresponsive to 5 days of vancomycin + ceftazidime with sterile routine cultures.',
        [
          ['Effluent differential', '68% lymphocytes (sterile routine culture)', 'PMN in bacterial', 'High'],
          ['Effluent Mycobacterial PCR / AFB culture', 'Mycobacterium tuberculosis complex positive', 'Negative', 'Critical'],
        ],
        'How does ISPD 2022 guide quadruple anti-tuberculous dosing and Tenckhoff catheter management in tuberculous PD peritonitis?',
        'Initiate systemic rifampicin, isoniazid (with pyridoxine), pyrazinamide, and renal-adjusted ethambutol/fluoroquinolone (avoiding optic-toxic full-dose ethambutol accumulation); catheter removal is NOT routinely mandatory if clinical improvement occurs on anti-TB therapy',
        'Unlike fungal peritonitis, ISPD 2022 notes many TB peritonitis patients retain functional PD catheters on 12–18 months of systemic anti-TB therapy (strictly adjusting ethambutol/pyrazinamide for ESKD to avoid optic neuritis).',
        'pd_guide',
        'Suspect TB peritonitis in subacute lymphocytic/culture-negative peritonitis; adjust ethambutol strictly for ESKD and preserve catheter if clinically responding.'
      ),
      f4(
        'comp',
        'Icodextrin Cutaneous Exfoliative Rash & Sterile Chemical Peritonitis',
        'starts daytime 7.5% icodextrin and 12 days later develops a generalised maculopapular/exfoliative palmar-plantar rash accompanied by mild cloudy sterile effluent (WBC 260/µL, 45% monocytes, 30% eosinophils).',
        [
          ['Onset after icodextrin start', '12 days', '1–3 weeks classic', 'High'],
          ['Cutaneous exam', 'Exfoliative maculopapular rash on palms/trunk', 'Absent', 'High'],
        ],
        'What is the cause and definitive management?',
        'Icodextrin hypersensitivity reaction (dextran-cross-reactive rash in ~5–10% and occasional sterile chemical peritonitis) — discontinue icodextrin permanently, after which rash and sterile leukocytosis resolve rapidly',
        'Exfoliative rash within 1–3 weeks of initiating icodextrin occurs in up to 5–10% of patients and occasionally causes sterile chemical peritonitis; re-exposure reproduces the reaction.',
        'pd_comp',
        'Exfoliative rash +/- sterile monocyte/eosinophil cloudy effluent 1–3 weeks after starting icodextrin = icodextrin hypersensitivity; stop icodextrin.'
      ),
    ],
  },
  {
    code: 'pd_13',
    bucketId: 'peritoneal_dialysis',
    topic: 'Peritoneal dialysis',
    syndromeTitle: 'Electrolyte & Acid-Base Nuances on PD — Lactate vs Bicarbonate Buffers, Hypercalcaemia on 1.75 mmol/L Ca2+ Bags & Hyponatraemia',
    guidelineIds: ['ispd_pd_prescribing_2020', 'kdigo_mbd_2017'],
    pathophysiology:
      'Standard PD solutions buffer metabolic acidosis via hepatic conversion of absorbed lactate (35–40 mmol/L) or direct bicarbonate/lactate twin bags, while 1.25 mmol/L vs 1.75 mmol/L ionised calcium dialysate governs transperitoneal calcium flux.',
    kdigoRec:
      'KDIGO 2017 CKD-MBD recommends physiological 1.25 mmol/L (2.5 mEq/L) calcium PD dialysate for most patients to avoid positive calcium loading, adynamic bone disease, and vascular calcification.',
    euroUsRec:
      'Prefer pure bicarbonate-buffered twin-bag PD solutions over pure lactate solutions in severe hepatic failure or shock where impaired hepatic Cori-cycle lactate metabolism risks hyperlactataemia.',
    trialEvidence:
      'Metabolic balance studies show 1.75 mmol/L Ca2+ PD solutions produce net positive calcium uptake (~150–300 mg/day) unless large hypertonic ultrafiltration removes calcium convectively.',
    facets: [
      f4(
        'diag',
        'Translational Pseudohyponatraemia vs True Osmotic Hyponatraemia on Icodextrin PD',
        'on daytime icodextrin has serum sodium 129 mmol/L, normal serum glucose (5.2 mmol/L), measured serum osmolality 294 mOsm/kg (normal), and zero neurological symptoms.',
        [
          ['Serum sodium', '129 mmol/L', '135–145', 'Low'],
          ['Measured serum osmolality', '294 mOsm/kg (osmolar gap +22)', '280–295', 'Normal'],
          ['Serum glucose', '5.2 mmol/L', '4.0–7.8', 'Normal'],
        ],
        'Why is serum sodium mildly reduced (129 mmol/L) alongside normal serum osmolality in asymptomatic icodextrin users?',
        'Circulating maltose and icodextrin oligosaccharides (~2–4 mmol/L osmotically active solutes in plasma) draw intracellular water into the extracellular space ("translocational iso-osmolar hyponatraemia"), typically lowering Na+ by 2–4 mmol/L without cerebral oedema',
        'Absorbed icodextrin metabolites act identically to mild mannitol/hyperglycaemia in extracellular fluid, shifting water outward and lowering plasma Na+ by 2–5 mmol/L at normal tonicity; distinguish from severe true hypotonic fluid overload or K+/solute depletion.',
        'pd_diag',
        'Icodextrin metabolites cause a benign 2–4 mmol/L translocational drop in serum Na+ with normal plasma osmolality; check measured osmolality before over-treating.'
      ),
      f4(
        'mech',
        'Calcium Mass Balance — 1.75 mmol/L vs 1.25 mmol/L Calcium PD Solutions',
        'on CAPD taking calcium acetate phosphate binders with 1.75 mmol/L Ca2+ PD bags develops corrected calcium 2.76 mmol/L and suppressed intact PTH of 5.8 pmol/L (<1× ULN).',
        [
          ['Corrected calcium', '2.76 mmol/L', '2.20–2.60', 'High'],
          ['Intact PTH', '5.8 pmol/L (oversuppressed)', '2–9× ULN (~15–65 pmol/L)', 'Low'],
          ['PD dialysate Ca2+', '1.75 mmol/L', '1.25 mmol/L standard', 'High'],
        ],
        'What dual prescription change reverses adynamic bone turnover and vascular calcium loading here?',
        'Switch PD dialysate from 1.75 mmol/L to physiological 1.25 mmol/L ionised calcium AND switch from calcium-based phosphate binders to non-calcium binders (sevelamer or lanthanum)',
        '1.75 mmol/L Ca2+ exceeds normal plasma ionised Ca2+ (1.15–1.30 mmol/L), driving continuous inward diffusive calcium loading that suppresses PTH into adynamic bone territory.',
        'pd_mech',
        'Use 1.25 mmol/L Ca2+ PD bags and non-calcium binders in hypercalcaemic or low-PTH (<2× ULN) PD patients to prevent adynamic bone and arterial calcification.'
      ),
      f4(
        'guide',
        'Metabolic Alkalosis on High-Lactate (40 mmol/L) CAPD Regimens',
        'with low dietary protein intake (anorexia, nPCR 0.68 g/kg/day) on 4 × 2 L 40 mmol/L lactate-buffered CAPD has persistent pre-clinic venous bicarbonate 32 mmol/L and pH 7.47.',
        [
          ['Serum bicarbonate', '32 mmol/L', '22–28', 'High'],
          ['nPCR', '0.68 g/kg/day (low endogenous acid generation)', '1.0–1.2', 'Low'],
        ],
        'Why do malnourished PD patients frequently develop mild metabolic alkalosis on 40 mmol/L buffer bags, and how is it corrected?',
        'Low dietary protein catabolism generates very little non-volatile H+ acid (~20–30 mmol/day) while 40 mmol/L lactate bags deliver excess base equivalents; switch to lower-buffer (35 mmol/L lactate or 25/10 bicarbonate/lactate) bags and address nutritional protein intake',
        'Unlike HD patients who become acidotic between sessions, continuous buffer absorption on CAPD combined with low dietary protein acid load produces metabolic alkalosis (~25% of CAPD patients), promoting vascular calcification and hypoventilation.',
        'pd_guide',
        'Mild metabolic alkalosis (HCO3- >30 mmol/L) on CAPD signals low dietary protein acid production + high-buffer (40 mmol/L) bags; step down to 35 mmol/L buffer and improve nutrition.'
      ),
      f4(
        'comp',
        'Pure Bicarbonate vs Pure Lactate PD Solutions in Severe Hepatic Dysfunction',
        'with Child-Pugh C cirrhosis and acute-on-chronic hepatic encephalopathy on PD develops rising serum lactate (6.4 mmol/L) and worsening metabolic acidosis (HCO3- 15 mmol/L) while using 40 mmol/L D/L-lactate-buffered PD fluid.',
        [
          ['Serum lactate', '6.4 mmol/L', '0.5–2.0', 'High'],
          ['Serum bicarbonate', '15 mmol/L', '22–28', 'Low'],
        ],
        'Why is switching to a pure bicarbonate-buffered twin-bag PD solution indicated here?',
        'Failing hepatocytes cannot convert absorbed intraperitoneal lactate into equimolar bicarbonate via gluconeogenesis/oxidation, causing unbuffered lactate accumulation and persistent acidaemia',
        'Pure bicarbonate twin-bag solutions supply direct HCO3- without requiring intact hepatic lactate metabolism.',
        'pd_comp',
        'Use pure bicarbonate-buffered twin-bag PD solutions in decompensated liver failure or lactic acidosis where hepatic lactate-to-bicarbonate conversion fails.'
      ),
    ],
  },
  {
    code: 'pd_14',
    bucketId: 'peritoneal_dialysis',
    topic: 'Peritoneal dialysis',
    syndromeTitle: 'Preserving Residual Kidney Function (RKF) on PD — ACEi/ARB Renoprotection, Loop Diuretics (Medcalf RCT) & Nephrotoxin Avoidance',
    guidelineIds: ['ispd_pd_prescribing_2020', 'kdigo_bp_2021'],
    pathophysiology:
      'Every 1 mL/min (~10 L/week) of preserved native glomerular filtration on PD lowers relative mortality risk by ~12–40% in CANUSA/NECOSAD re-analyses, whereas peritoneal clearance expansion alone does not.',
    kdigoRec:
      'Protect RKF aggressively on PD by prescribing ACEi or ARB therapy in hypertensive/proteinuric PD patients, using high-dose oral loop diuretics for volume control, and avoiding aminoglycosides/NSAIDs/radiocontrast hypovolaemia.',
    euroUsRec:
      'ISPD 2020 recommends ACEi/ARB for RKF preservation on PD (two positive RCTs: Li et al. ramipril, Suzuki et al. valsartan) and oral furosemide 250 mg/day to increase urine and sodium output without hastening GFR decline.',
    trialEvidence:
      'CANUSA reanalysis (Bargman et al., JASN) proved survival on PD was driven entirely by residual renal GFR and urine volume rather than peritoneal clearance; Li (ramipril) and Suzuki (valsartan) RCTs slowed RKF loss on PD.',
    facets: [
      f4(
        'diag',
        'CANUSA Reanalysis — Residual Renal vs Peritoneal Clearance Determinants of Survival',
        'reviews prognostic factors in an incident CAPD cohort where two patients share identical total weekly Kt/V of 2.0, but Patient A derives 0.7 from residual kidneys + 1.3 peritoneal while Patient B is anuric (0.0 renal + 2.0 peritoneal).',
        [
          ['Patient A', 'Total Kt/V 2.0 (0.7 renal + 1.3 peritoneal)', 'Preserved RKF', 'Normal'],
          ['Patient B', 'Total Kt/V 2.0 (0.0 renal + 2.0 peritoneal)', 'Anuric', 'High'],
        ],
        'What pivotal insight did the landmark CANUSA reanalysis establish comparing renal versus peritoneal clearance?',
        'Peritoneal and renal clearances are NOT physiologically equivalent: each 250 mL/day of urine volume reduced mortality by 36% and each 5 L/week/1.73 m² of residual GFR reduced mortality by 12%, whereas peritoneal clearance differences had no independent survival effect',
        'Bargman’s CANUSA reanalysis overturned the "1 L peritoneal = 1 L renal" dogma by demonstrating native tubular secretion, volume control, and endocrine function drive survival.',
        'pd_diag',
        'CANUSA reanalysis proved residual kidney function and urine volume—not extra peritoneal clearance—independently predict PD survival.'
      ),
      f4(
        'mech',
        'RAAS Blockade (Ramipril / Valsartan RCTs) Slowing Anuria on Peritoneal Dialysis',
        'initiates CAPD with residual GFR 5.8 mL/min/1.73 m², blood pressure 148/88 mmHg, and serum potassium 4.1 mmol/L; an intern proposes stopping ramipril "because the patient is now on dialysis".',
        [
          ['Residual GFR', '5.8 mL/min/1.73 m² (urine 1,100 mL/d)', 'Preserved', 'Normal'],
          ['Serum potassium', '4.1 mmol/L', '3.5–5.0', 'Normal'],
        ],
        'Why does ISPD 2020 recommend continuing or initiating an ACE inhibitor or ARB in hypertensive PD patients with residual function?',
        'Randomised trials (Li ramipril RCT; Suzuki valsartan RCT) showed RAAS blockade slows residual GFR decline and delays progression to complete anuria on PD via antifibrotic/intraglomerular protection, with low hyperkalaemia risk on K+-free PD fluid',
        'Stopping ACEi/ARB upon starting PD discards proven preservation of residual diuresis and left ventricular regression.',
        'pd_mech',
        'Continue or initiate ACEi/ARB in hypertensive PD patients to slow RKF loss and delay anuria (Li & Suzuki RCTs).'
      ),
      f4(
        'guide',
        'High-Dose Oral Furosemide Effect on Urine Volume vs GFR Slope on PD (Medcalf RCT)',
        'on CAPD with 700 mL/day residual urine and mild ankle oedema wishes to avoid hypertonic 3.86% glucose exchanges; oral furosemide 250 mg daily is started.',
        [
          ['Intervention', 'Oral furosemide 250 mg once daily', 'High-dose loop diuretic', 'Normal'],
        ],
        'What exact physiological effects were demonstrated in the Medcalf randomised trial of high-dose furosemide (250 mg/d) in incident PD patients?',
        'Significantly increased 24-hour urine volume (+350–400 mL/day) and urinary sodium excretion (sparing toxic hypertonic glucose bags), WITHOUT accelerating or slowing the rate of GFR solute-clearance decline',
        'Exam trap: furosemide on PD preserves URINE VOLUME and NATRIURESIS (protecting the peritoneal membrane from 3.86% glucose), whereas ACEi/ARBs and biocompatible low-GDP fluids preserve actual GFR/delay anuria.',
        'pd_guide',
        'High-dose furosemide on PD boosts urine volume and Na+ excretion (sparing hypertonic glucose) without altering underlying GFR decline rate; ACEi/ARBs slow GFR loss.'
      ),
      f4(
        'comp',
        'Measuring Residual Renal Function Accurately in Advanced CKD / PD',
        'undergoes quarterly timed 24-hour urine collection on CAPD: urinary urea clearance is 3.2 mL/min and urinary creatinine clearance is 6.4 mL/min.',
        [
          ['Urinary urea clearance', '3.2 mL/min (underestimates GFR via tubular reabsorption)', 'Low', 'Normal'],
          ['Urinary creatinine clearance', '6.4 mL/min (overestimates GFR via OCT2/MATE tubular secretion)', 'High', 'Normal'],
        ],
        'How is residual renal GFR most accurately calculated from a 24-hour urine collection on Peritoneal Dialysis?',
        'Calculate the arithmetic mean (average) of 24-hour urinary urea clearance and urinary creatinine clearance: (3.2 + 6.4) / 2 = 4.8 mL/min',
        'In ESKD, proximal creatinine secretion overestimates true inulin GFR by ~30–50% while passive urea reabsorption underestimates GFR by ~30–40%; averaging the two cancels opposite tubular errors.',
        'pd_comp',
        'Measure residual GFR on PD as the arithmetic mean of 24-hour urinary urea and creatinine clearances.'
      ),
    ],
  },
  {
    code: 'pd_15',
    bucketId: 'peritoneal_dialysis',
    topic: 'Peritoneal dialysis',
    syndromeTitle: 'PD in Planned & Emergent Surgery, Colonoscopy/Endoscopy Prophylaxis & Gynaecological Procedures (ISPD 2022)',
    guidelineIds: ['ispd_peritonitis_2022'],
    pathophysiology:
      'Colonic polypectomy, hysteroscopy, cholecystectomy, and dental bacteraemia transiently translocate mucosal bacteria across the peritoneum; draining the peritoneal cavity dry before mucosal instrumentation removes the nutrient glucose pool that impairs peritoneal macrophage phagocytosis.',
    kdigoRec:
      'Coordinate peri-procedural antibiotic prophylaxis and empty-abdomen ("dry cavity") protocols between gastroenterology, gynaecology, surgery, and the PD team.',
    euroUsRec:
      'ISPD 2022 gives specific strong recommendations to drain PD fluid completely AND administer single-dose antibiotic prophylaxis before colonoscopy and invasive gynaecological procedures.',
    trialEvidence:
      'Observational cohorts show 6–8% post-colonoscopy peritonitis rates without antibiotic prophylaxis vs <0.5–1% when pre-procedure ampicillin/aminoglycoside or cefazolin/metronidazole prophylaxis + dry abdomen are used.',
    facets: [
      f4(
        'diag',
        'Preventing Post-Colonoscopy Enteric Peritonitis on Peritoneal Dialysis (ISPD 2022)',
        'on CAPD is scheduled for diagnostic colonoscopy with potential polypectomy for occult iron-deficiency anaemia.',
        [
          ['Planned procedure', 'Colonoscopy +/- polypectomy', 'Enteric translocation risk', 'High'],
        ],
        'What dual pre-procedure protocol is recommended by ISPD 2022 to prevent post-colonoscopy peritonitis?',
        'Drain ALL peritoneal dialysate completely ("dry abdomen") prior to colonoscopy AND administer prophylactic intravenous antibiotic cover (e.g. ampicillin + aminoglycoside +/- metronidazole, or cephalosporin/metronidazole)',
        'Leaving acidic/glucose dialysate in situ paralyzes resident peritoneal macrophage killing of translocated E. coli/Klebsiella during colonic insufflation and biopsy; draining dry + IV prophylaxis cuts peritonitis >80%.',
        'pd_diag',
        'Before colonoscopy or invasive gynaecological procedures in PD patients: drain the abdomen completely dry AND give IV antibiotic prophylaxis (ISPD 2022).'
      ),
      f4(
        'mech',
        'Why Glucose-Containing PD Fluid Impairs Peritoneal Host Defence During Mucosal Procedures',
        'undergoes hysteroscopy and endometrial biopsy WITHOUT draining her 2 L 2.27% glucose CAPD dwell and presents 24 hours later with Streptococcus agalactiae peritonitis.',
        [
          ['In-situ fluid during procedure', '2 L hypertonic glucose dialysate', 'Should be drained dry', 'Critical'],
        ],
        'How does instilled peritoneal dialysate weaken local innate peritoneal immunity against transient bacterial translocation?',
        'Two litres of fluid dilutes opsonic IgG/complement by 100-fold and physically separates macrophages from bacteria, while hyperosmolality and low pH/GDPs inhibit neutrophil/macrophage phagocytosis',
        'Normal peritoneal cavity holds <50 mL of opsonin-rich fluid; 2 L of dialysate dilutes opsonins below bactericidal levels, explaining why draining dry before mucosal procedures is protective.',
        'pd_mech',
        'Instilled PD fluid dilutes intraperitoneal IgG/complement 100-fold, crippling macrophage bacterial clearance unless drained dry pre-procedure.'
      ),
      f4(
        'guide',
        'Management of Wet Contamination ("Touch Contamination" / Disconnected Transfer Set)',
        'accidentally drops the uncapped transfer set onto clothing WHILE the twist-clamp is OPEN, noticing a few drops of dialysate leak out ("wet contamination"), and phones the PD unit immediately before infusing fresh fluid.',
        [
          ['Event type', 'Wet contamination (fluid leaked from open clamp / infused after touch break)', 'High peritonitis risk', 'Critical'],
        ],
        'How does ISPD 2022 distinguish "dry contamination" from "wet contamination" management?',
        'Wet contamination (open clamp or infusion after sterile break) requires an aseptic transfer-set Titanium/extension change PLUS a short prophylactic antibiotic course (e.g. single IP cefazolin/vancomycin dose or 2-day oral course), whereas closed-clamp "dry contamination" requires transfer-set change ONLY without antibiotics',
        'If the clamp remained tightly closed and no fluid moved ("dry contamination"), bacteria cannot enter the lumen so changing the sterile transfer set suffices; open-clamp "wet contamination" requires set change + prophylactic antibiotics.',
        'pd_guide',
        'Closed-clamp "dry contamination" = sterile transfer-set exchange only; open-clamp/infused "wet contamination" = transfer-set exchange + prophylactic antibiotics.'
      ),
      f4(
        'comp',
        'Elective Laparoscopic Cholecystectomy Without Permanent Loss of Peritoneal Dialysis',
        'with symptomatic biliary colic (uncomplicated cholelithiasis, no acute gangrenous cholecystitis) on APD with residual Kru 3.5 mL/min undergoes elective laparoscopic cholecystectomy with careful airtight port-site fascial closure.',
        [
          ['Residual Kru', '3.5 mL/min', 'Preserved RKF', 'Normal'],
          ['Surgery', 'Clean-contaminated laparoscopic cholecystectomy', 'Uncomplicated', 'Normal'],
        ],
        'How can this patient bridge the immediate post-operative period without requiring a central venous HD catheter?',
        'Drain dry pre-operatively, close port-site fascia watertight, pause PD for 48–72 hours (safe with Kru 3.5 mL/min + potassium monitoring), then resume low-volume (750–1,000 mL) strict supine nocturnal APD incrementing over 2 weeks',
        'Preserved RKF allows a safe 2–5 day PD holiday post-laparoscopy, followed by low-pressure supine NIPD during fascial healing without exposing veins to an HD line.',
        'pd_comp',
        'After uncomplicated laparoscopic cholecystectomy or hernia repair, watertight fascial closure + brief PD pause (if RKF allows) + supine low-volume APD avoids HD catheters.'
      ),
    ],
  },
  {
    code: 'pd_16',
    bucketId: 'peritoneal_dialysis',
    topic: 'Peritoneal dialysis',
    syndromeTitle: 'PD Technique Survival, PDOPPS Benchmarks, Burnout Prevention & Planned Timely Transition to Haemodialysis or Transplant',
    guidelineIds: ['ispd_pd_prescribing_2020', 'ispd_peritonitis_2022'],
    pathophysiology:
      'Infectious peritonitis (#1 cause globally) and ultrafiltration/catheter mechanical failure (#2) account for >60% of permanent PD technique failure, compounded by patient/caregiver burnout ("PD fatigue") and unplanned crash transfers via central catheters.',
    kdigoRec:
      'Audit centre-level peritonitis rates continuously (ISPD 2022 target: ≤0.40 episodes per patient-year at risk, and >80% of patients peritonitis-free per year) and plan timely AVF creation when membrane/RKF exhaustion approaches.',
    euroUsRec:
      'ISPD and ERA/ERBP endorse community-assisted PD, respite care, and integrated "PD First → Planned AVF HD / Kidney Transplant" lifecycle planning rather than viewing modalities competitively.',
    trialEvidence:
      'PDOPPS international cohorts show units enforcing standardised nurse-led retraining after hospitalisations/peritonitis and exit-site antibiotic prophylaxis achieve peritonitis rates <0.25–0.30 episodes/patient-year.',
    facets: [
      f4(
        'diag',
        'ISPD 2022 Centre Peritonitis Rate Benchmark & Calculation',
        'audits a PD programme caring for 80 patients over 12 months (total 75 patient-years at risk after accounting for transplants/transfers), recording 27 episodes of PD-related peritonitis.',
        [
          ['Patient-years at risk', '75 patient-years', 'Denominator', 'Normal'],
          ['Total peritonitis episodes', '27 episodes (0.36 episodes/patient-year)', '≤0.40 ISPD benchmark', 'Normal'],
        ],
        'What is the maximum acceptable centre peritonitis rate set by the updated ISPD 2022 guidelines (tightened from 0.50 in 2016)?',
        'No more than 0.40 episodes per patient-year at risk (with >80% of patients free of peritonitis per year and <15% culture-negative episodes)',
        'ISPD progressive quality improvement tightened the global ceiling from 0.50 (2016) to ≤0.40 episodes/patient-year in 2022; at 0.36, this unit meets the ceiling though high-performing centres achieve <0.25.',
        'pd_diag',
        'ISPD 2022 quality benchmarks: peritonitis rate ≤0.40 episodes/patient-year, >80% peritonitis-free/year, and <15% culture-negative.'
      ),
      f4(
        'mech',
        'Targeted PD Retraining Triggers to Prevent Recurrent Touch Contamination',
        'aged 73 returns home after a 3-week stroke rehabilitation admission with mild left-hand apraxia and develops coagulase-negative staphylococcal peritonitis within 10 days of resuming self-care CAPD.',
        [
          ['Precipitant', 'Recent prolonged hospitalisation + subtle dexterity decline', 'High risk', 'High'],
        ],
        'Which structured nursing intervention does ISPD 2022 recommend to prevent post-hospitalisation technique failure?',
        'Mandatory reassessment of exchange competency and formal hands-on retraining after prolonged hospitalisation, acute illness/dexterity change, peritonitis episode, or catheter/product change (transitioning to Assisted PD if dexterity is impaired)',
        'PDOPPS identified recent hospitalisation and declining visual/manual dexterity as prime triggers for touch-contamination spikes; proactive retraining or Assisted PD preserves home dialysis.',
        'pd_mech',
        'Retrain PD technique after every peritonitis episode, prolonged hospitalisation, product switch, or cognitive/dexterity change.'
      ),
      f4(
        'guide',
        'Pre-Operative PD Management on the Day of Deceased-Donor Kidney Transplantation',
        'on nocturnal APD is called into the transplant centre at 02:00 for an ABO-compatible deceased-donor kidney offer; serum potassium is 4.4 mmol/L and abdomen currently holds 2.0 L icodextrin.',
        [
          ['Pre-op K+', '4.4 mmol/L', '3.5–5.0', 'Normal'],
          ['Abdominal state', '2.0 L daytime dwell in situ', 'Must drain pre-OR', 'High'],
        ],
        'How should the PD abdomen and Tenckhoff catheter be managed immediately before and during kidney transplantation?',
        'Send an effluent cell count to exclude subclinical peritonitis, drain the peritoneal cavity completely dry before anaesthesia, and leave the uninfected Tenckhoff catheter in situ at transplant surgery (in case of delayed graft function) for elective removal 4–12 weeks post-engraftment',
        'Extraperitoneal iliac-fossa kidney transplantation does not breach the peritoneum; keeping a clean Tenckhoff in situ avoids central HD catheters if DGF occurs, provided subclinical peritonitis is excluded pre-op and removed once graft function stabilises.',
        'pd_guide',
        'Before kidney transplant: check effluent WBC, drain abdomen dry, and retain clean Tenckhoff briefly in case of DGF (remove 1–3 months post-transplant once graft is stable).'
      ),
      f4(
        'comp',
        'Anticipating Planned PD-to-HD Transition to Avoid "Crash" Central Venous Catheters',
        'after 6 years on PD is now completely anuric with fast membrane transport (D/P Cr 0.87), requiring daily 3.86% glucose + icodextrin just to maintain borderline volume control, and has had two peritonitis episodes in the past year.',
        [
          ['PD trajectory', 'Anuric + progressive membrane exhaustion + recurrent peritonitis', 'High transfer risk', 'High'],
        ],
        'What proactive multidisciplinary action prevents the high mortality associated with unplanned PD technique failure?',
        'Create a native arteriovenous fistula proactively while the patient remains stable on PD ("timely planned transition") so matured autogenous access is ready before overt UFF or refractory peritonitis forces catheter-HD',
        'Patients crashing off PD onto emergency tunnelled HD catheters suffer a 2–3× spike in 90-day mortality; pre-emptive AVF creation in failing long-vintage PD enables safe elective transition.',
        'pd_comp',
        'When anuric long-vintage PD shows waning ultrafiltration or recurrent peritonitis, form a pre-emptive native AVF early to avoid emergency catheter-HD transfer.'
      ),
    ],
  },
  {
    code: 'pd_17',
    bucketId: 'peritoneal_dialysis',
    topic: 'Peritoneal dialysis',
    syndromeTitle: 'Drug Dosing & Intraperitoneal Pharmacokinetics on Peritoneal Dialysis — Vancomycin, Aminoglycosides & Heparin Non-Absorption',
    guidelineIds: ['ispd_peritonitis_2022'],
    pathophysiology:
      'Bidirectional peritoneal permeability differs dramatically from native kidneys: instilling drugs intraperitoneally during active peritonitis yields high systemic absorption (70–90% for vancomycin/aminoglycosides across inflamed capillaries), whereas systemic IV drugs achieve variable, often sub-therapeutic dialysate levels.',
    kdigoRec:
      'Dose antimicrobials for PD peritonitis intraperitoneally (intermittent ≥6-hour dwell or continuous in every bag) rather than relying on systemic IV administration alone.',
    euroUsRec:
      'ISPD 2022 cautions against prolonged (>2–3 weeks) or repeated IP aminoglycoside courses in patients with residual kidney function when non-ototoxic/non-nephrotoxic susceptibility-confirmed alternatives (ceftazidime, cefepime, oral ciprofloxacin) exist.',
    trialEvidence:
      'ISPD pharmacokinetic studies confirm intermittent IP vancomycin (15–30 mg/kg every 5–7 days in ≥6h dwell) maintains serum troughs >15 mg/L that continuously back-diffuse into fresh PD exchanges.',
    facets: [
      f4(
        'diag',
        'Intraperitoneal Heparin Molecular Size & Systemic Coagulation Safety',
        'with fibrin strands threatening Tenckhoff occlusion has a recent gastrointestinal angiodysplasia bleed; nursing staff ask whether adding unfractionated heparin 500 U/L into PD bags will prolong systemic APTT and re-trigger GI bleeding.',
        [
          ['Unfractionated heparin MW', '12,000–15,000 Da (highly negatively charged)', 'Macromolecule', 'Normal'],
          ['Systemic APTT change', 'Zero change', 'Unchanged', 'Normal'],
        ],
        'Why is intraperitoneal unfractionated heparin completely safe even in PD patients with active systemic bleeding risk?',
        'Unfractionated heparin (12–15 kDa polyanion) does NOT cross the peritoneal membrane into systemic circulation in clinically measurable amounts, inhibiting thrombin/fibrin conversion strictly inside the peritoneal cavity without altering systemic APTT',
        'IP heparin binds intraperitoneal antithrombin to block fibrin clot formation locally with <1% systemic absorption; only avoid in documented heparin-induced thrombocytopenia (HIT).',
        'pd_diag',
        'Intraperitoneal unfractionated heparin (500–1,000 U/L) is not systemically absorbed and does NOT prolong APTT or increase systemic bleeding (avoid only in HIT).'
      ),
    ],
  },
];

export const U09B_BLUEPRINTS = compileOntologyUnits(U09B_UNITS);
