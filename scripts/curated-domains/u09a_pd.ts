import { compileOntologyUnits, f4, type OntologyDiseaseUnit } from './ontologyCompiler';

const U09A_UNITS: OntologyDiseaseUnit[] = [
  {
    code: 'pd_01',
    bucketId: 'peritoneal_dialysis',
    topic: 'Peritoneal dialysis',
    syndromeTitle: 'Three-Pore Peritoneal Membrane Physiology — Aquaporin-1 Sodium Sieving, Small/Large Pores & Crystalloid vs Colloid Osmosis',
    guidelineIds: ['ispd_pd_prescribing_2020'],
    pathophysiology:
      'Peritoneal transport occurs across endothelial aquaporin-1 ultrasmall pores (free-water transport), 40–50 Å inter-endothelial small pores (small solutes and crystalloid water), and >250 Å venular large pores (macromolecules).',
    kdigoRec:
      'Match dwell time and osmotic agent (glucose vs icodextrin) to individual peritoneal membrane transport characteristics rather than applying uniform fixed exchanges.',
    euroUsRec:
      'ISPD 2020 emphasises evaluating free-water transport via the 60-minute dialysate sodium dip during a 3.86%/4.25% glucose Peritoneal Equilibration Test (PET).',
    trialEvidence:
      'Rippe three-pore biophysical modelling and AQP1 knockout/polymorphism studies (Morelle et al., NEJM) show AQP1 promoter variants reduce ultrafiltration and survival on PD.',
    facets: [
      f4(
        'diag',
        '60-Minute Sodium Sieving Dip on 3.86% Glucose PET',
        'undergoes a modified 3.86% glucose Peritoneal Equilibration Test; dialysate sodium falls from 134 mmol/L at baseline to 123 mmol/L at 60 minutes (ΔNa 11 mmol/L) with 520 mL net ultrafiltration at 4 hours.',
        [
          ['Baseline dialysate Na+', '134 mmol/L', '132–136', 'Normal'],
          ['60-min dialysate Na+', '123 mmol/L (dip 11 mmol/L)', 'Dip >5 mmol/L intact', 'Low'],
          ['4h net ultrafiltration', '520 mL', '>400 mL on 3.86% PET', 'Normal'],
        ],
        'What intact physiological structure is directly confirmed by an 11 mmol/L dialysate sodium dip at 60 minutes?',
        'Endothelial aquaporin-1 (ultrasmall pore) free-water transport diluting intraperitoneal sodium during peak early crystalloid hypertonicity',
        'During the first 60 minutes of a hypertonic 3.86% glucose dwell, ~40–50% of ultrafiltrate crosses electrolyte-excluding AQP1 water channels, diluting dialysate Na+ by >5 mmol/L.',
        'pd_diag',
        'A 60-minute dialysate sodium dip >5 mmol/L on 3.86% PET confirms intact aquaporin-1 free-water transport.'
      ),
      f4(
        'mech',
        'Colloid Osmosis Mechanism of 7.5% Icodextrin Across Small Pores',
        'with fast peritoneal solute transport (4h D/P creatinine 0.86) loses ultrafiltration during a 12-hour daytime glucose dwell on APD and is switched to 7.5% icodextrin.',
        [
          ['4h D/P creatinine', '0.86 (fast transporter)', '0.50–0.81', 'High'],
          ['Icodextrin osmolality', '282–284 mOsm/kg (iso-osmolar)', '280–295', 'Normal'],
        ],
        'How does iso-osmolar 7.5% icodextrin sustain ultrafiltration for 12–16 hours despite rapid dissipation of crystalloid gradients?',
        'High-molecular-weight glucose polymers (~16.8 kDa) exert sustained colloid oncotic pressure across 40–50 Å small pores where icodextrin reflection coefficient approaches 1.0, absorbed only slowly via lymphatics',
        'Unlike glucose (180 Da) which diffuses rapidly across small pores in fast transporters, icodextrin generates Starling-like colloid osmosis across small pores independent of aquaporin-1.',
        'pd_mech',
        'Icodextrin is iso-osmolar and drives sustained 12–16h ultrafiltration via small-pore colloid osmosis, making it ideal for long dwells and fast transporters.'
      ),
      f4(
        'guide',
        'Spurious Point-of-Care Glucometer Hyperglycaemia with Icodextrin Metabolites',
        'with insulin-treated diabetes using daytime icodextrin is admitted with diaphoresis and tremor; a GDH-PQQ bedside capillary glucometer reads 15.8 mmol/L, so intravenous insulin is proposed.',
        [
          ['GDH-PQQ fingerstick glucose', '15.8 mmol/L', '4.0–7.8', 'High'],
          ['Central lab hexokinase plasma glucose', '2.1 mmol/L', '4.0–7.8', 'Critical'],
        ],
        'What critical patient-safety rule prevents fatal iatrogenic hypoglycaemia in patients prescribed icodextrin?',
        'Systemically absorbed icodextrin is hydrolysed by amylase to maltose, which cross-reacts with GDH-PQQ test strips causing pseudohyperglycaemia; use ONLY glucose-specific (glucose-oxidase or hexokinase) meters',
        'Maltose elevation on icodextrin causes GDH-PQQ strips to overestimate blood glucose by 5–12 mmol/L, masking true neuroglycopenia and triggering lethal insulin administration.',
        'pd_guide',
        'Never use GDH-PQQ glucometers in icodextrin-treated PD patients: absorbed maltose causes dangerous pseudohyperglycaemia.'
      ),
      f4(
        'comp',
        'Icodextrin Effect on Serum Amylase Assay & Pancreatitis Diagnosis',
        'on CAPD with an overnight icodextrin dwell presents with severe epigastric pain radiating to the back; serum amylase is 68 U/L (normal <100 U/L) while serum lipase is 940 U/L (normal <60 U/L).',
        [
          ['Serum amylase', '68 U/L', '30–100', 'Normal'],
          ['Serum lipase', '940 U/L', '<60', 'Critical'],
        ],
        'Why is serum amylase deceptively normal despite acute pancreatitis in a patient using icodextrin?',
        'Circulating icodextrin oligosaccharides competitively bind plasma alpha-amylase in laboratory assays, suppressing measured amylase by ~80–90%; always measure serum lipase to diagnose pancreatitis on icodextrin',
        'Icodextrin metabolites competitively interfere with colorimetric amylase substrates, masking pancreatitis unless serum lipase is requested.',
        'pd_comp',
        'Icodextrin suppresses measured serum amylase by ~90%; rely on serum lipase when evaluating abdominal pain.'
      ),
    ],
  },
  {
    code: 'pd_02',
    bucketId: 'peritoneal_dialysis',
    topic: 'Peritoneal dialysis',
    syndromeTitle: 'Peritoneal Equilibration Test (PET) Interpretation & Modality Tailoring — Fast, Average & Slow Membrane Transporters',
    guidelineIds: ['ispd_pd_prescribing_2020'],
    pathophysiology:
      'Effective peritoneal surface area and neoangiogenesis determine small-solute equilibration speed (4h D/P creatinine and D/D0 glucose), governing whether short APD cycles or long CAPD dwells optimise ultrafiltration and clearance.',
    kdigoRec:
      'Perform baseline PET 4–8 weeks after PD initiation (once early catheter-induced hyperaemia settles) and repeat when clinically unexplained ultrafiltration failure occurs.',
    euroUsRec:
      'ISPD 2020 shifts away from rigid small-solute Kt/V obsession toward goal-directed, person-centred PD prescribing prioritised around symptom control, volume status, and residual kidney function.',
    trialEvidence:
      'ADEMEX and Lo et al. RCTs proved pushing total weekly peritoneal Kt/V from 1.7 to >2.0 yields zero survival benefit, establishing weekly Kt/V ≥1.7 as a floor rather than an escalating target.',
    facets: [
      f4(
        'diag',
        'Interpreting Fast (High) Transporter Kinetics on Standard 4-Hour PET',
        'has ankle oedema on 4 × 2 L glucose CAPD; a 4-hour PET reveals 4h D/P creatinine 0.88, 4h D/D0 glucose 0.14, and net drain volume 1,850 mL (-150 mL net reabsorption).',
        [
          ['4h D/P creatinine', '0.88', '>0.81 = fast transporter', 'High'],
          ['4h D/D0 glucose', '0.14', 'Rapid glucose absorption', 'Low'],
          ['Net 4h UF', '-150 mL', '>400 mL on 3.86%', 'Critical'],
        ],
        'What membrane phenotype is demonstrated and what prescription modification restores ultrafiltration?',
        'Fast (high) peritoneal solute transporter — switch to short-dwell automated peritoneal dialysis (APD) plus icodextrin for the long daytime dwell (or avoid long glucose dwells)',
        'Fast transporters rapidly absorb intraperitoneal glucose, abolishing the crystalloid osmotic gradient within 2 hours so fluid is reabsorbed if glucose dwells last 4–8 hours.',
        'pd_diag',
        'Fast transporters (4h D/P Cr >0.81) rapidly dissipate glucose gradients; treat with short nocturnal APD cycles and long-dwell icodextrin.'
      ),
      f4(
        'mech',
        'Slow (Low) Peritoneal Transporter Clearance vs Ultrafiltration Trade-Off',
        'becomes anuric on nocturnal intermittent PD (NIPD with short 75-minute cycles and a dry day) and develops nausea with weekly Kt/V 1.32 despite brisk nocturnal ultrafiltration; PET shows 4h D/P creatinine 0.44.',
        [
          ['4h D/P creatinine', '0.44', '<0.50 = slow transporter', 'Low'],
          ['Weekly peritoneal Kt/V', '1.32', '≥1.70', 'Low'],
        ],
        'Why do short nocturnal APD cycles fail anuric slow (low) transporters, and how should the prescription be restructured?',
        'Slow diffusion across sparse peritoneal capillaries leaves short 75-minute dwells severely under-equilibrated for urea/creatinine; switch to longer dwells (CAPD with larger 2.5 L fill volumes or CCPD with 1–2 wet daytime exchanges)',
        'Slow transporters retain glucose well (excellent ultrafiltration) but require prolonged dwell contact time and continuous 24-hour fluid presence once residual kidney function is lost.',
        'pd_mech',
        'Anuric slow transporters (D/P Cr <0.50) achieve poor solute clearance on short APD cycles and require continuous 24h long dwells (CAPD or wet-day CCPD).'
      ),
      f4(
        'guide',
        'ISPD 2020 High-Quality Goal-Directed Peritoneal Dialysis Prescribing',
        'aged 79 on assisted 3-exchange CAPD feels energetic, euvolaemic, and appetite-intact with potassium 4.5 mmol/L, bicarbonate 24 mmol/L, and residual urine 650 mL/day, though calculated weekly Kt/V is 1.58.',
        [
          ['Symptom & volume status', 'Asymptomatic, euvolaemic, good appetite', 'Goal met', 'Normal'],
          ['Weekly total Kt/V', '1.58', 'Historical ≥1.70', 'Low'],
        ],
        'How does ISPD 2020 recommend managing this frail, asymptomatic patient with slightly sub-1.7 Kt/V?',
        'Maintain the well-tolerated 3-exchange regimen using shared decision-making rather than forcing intrusive extra exchanges solely to chase a numerical Kt/V threshold in an asymptomatic patient',
        'ISPD 2020 explicitly replaced rigid "adequacy by Kt/V alone" with goal-directed care integrating quality of life, nutrition, volume, and biochemical stability, especially in frail older adults.',
        'pd_guide',
        'ISPD 2020 prioritises holistic patient symptoms, volume, and nutrition over burdensome exchange escalation for isolated mild Kt/V shortfalls.'
      ),
      f4(
        'comp',
        'ADEMEX Landmark Trial — Peritoneal Small-Solute Clearance Ceiling',
        'on anuric CAPD asks whether increasing peritoneal creatinine clearance from 45 L/week to >60 L/week (Kt/V >2.0) by adding high-volume exchanges prolongs survival.',
        [
          ['Control weekly Kt/V (ADEMEX)', '1.62', 'Standard', 'Normal'],
          ['Intervention weekly Kt/V', '2.13', 'Augmented', 'Normal'],
        ],
        'What was the primary finding of the randomised ADEMEX trial in Mexican CAPD patients?',
        'Increasing peritoneal creatinine clearance/Kt/V above standard prescriptions (Kt/V ~1.7) produced identical 2-year patient survival across all subgroups, including diabetics and anuric patients',
        'ADEMEX (965 patients) conclusively refuted the assumption that higher peritoneal small-solute clearance improves survival once minimal adequacy (~1.7 weekly Kt/V) and euvolaemia are achieved.',
        'pd_comp',
        'ADEMEX proved escalating peritoneal Kt/V above ~1.7 does not improve survival; volume control and residual renal clearance matter far more.'
      ),
    ],
  },
  {
    code: 'pd_03',
    bucketId: 'peritoneal_dialysis',
    topic: 'Peritoneal dialysis',
    syndromeTitle: 'ISPD 2022 PD-Related Peritonitis Diagnosis & Empirical Antimicrobial Therapy — WBC >100/µL, >50% PMNs & IP Dosing',
    guidelineIds: ['ispd_peritonitis_2022'],
    pathophysiology:
      'Touch contamination (intraluminal Staphylococcus epidermidis/aureus), periluminal exit-site/tunnel migration (S. aureus, Pseudomonas), or transmural enteric translocation seed the peritoneal cavity.',
    kdigoRec:
      'Obtain PD effluent cell count/differential, Gram stain, and blood-culture-bottle inoculation BEFORE instilling empirical intraperitoneal antibiotics without delaying treatment.',
    euroUsRec:
      'ISPD 2022 defines peritonitis by ≥2 of 3 criteria: (1) clinical abdominal pain/cloudy effluent, (2) after ≥2-hour dwell, effluent WBC >100/µL (or >0.1 ×10⁹/L) AND >50% polymorphonuclear neutrophils, (3) positive effluent culture.',
    trialEvidence:
      'Systematic reviews in ISPD 2022 show intraperitoneal (IP) antibiotic administration achieves superior local bactericidal concentrations and lower treatment failure than intravenous therapy alone.',
    facets: [
      f4(
        'diag',
        'Diagnostic Criteria & Short-Dwell APD Effluent Interpretation (ISPD 2022)',
        'on nocturnal APD presents with mild abdominal discomfort during the daytime dry period; a 45-minute rapid-flush PD bag returns total WBC 75/µL with 78% polymorphonuclear neutrophils.',
        [
          ['Dwell duration before sample', '45 minutes (short rapid flush)', '≥2 hours standard', 'Low'],
          ['Effluent total WBC', '75/µL', '>100/µL after ≥2h dwell', 'Normal'],
          ['Effluent PMN differential', '78% neutrophils', '<50% normal', 'High'],
        ],
        'How should this 45-minute APD effluent result be interpreted under ISPD 2022 guidelines?',
        'In short dwells (<2 hours) or dry-day APD patients, WBC <100/µL can be falsely diluted; >50% neutrophils (78% PMNs) with abdominal pain strongly supports peritonitis and warrants empirical IP antibiotics after culture',
        'Standard >100 WBC/µL requires at least a 2-hour dwell; in rapid APD exchanges, neutrophil percentage (>50% PMN) is a more sensitive indicator of bacterial peritonitis than absolute count.',
        'pd_diag',
        'PD peritonitis requires ≥2 of: clinical features, effluent WBC >100/µL with >50% PMNs (after ≥2h dwell), or positive culture; >50% PMNs indicates peritonitis even if WBC <100 in <2h dwells.'
      ),
      f4(
        'mech',
        'Optimal Microbiological Culture Technique to Minimise Culture-Negative Peritonitis (<15%)',
        'at a PD unit auditing a 29% culture-negative peritonitis rate reviews specimen handling between bedside effluent drainage and the microbiology laboratory.',
        [
          ['Unit culture-negative rate', '29%', '<15% ISPD benchmark', 'High'],
        ],
        'Which bedside/laboratory processing protocol is recommended by ISPD 2022 to achieve >85% pathogen recovery?',
        'Centrifuge 50 mL of PD effluent at 3,000 g for 15 minutes, resuspend the sediment in 3–5 mL sterile saline, and inoculate directly into aerobic and anaerobic blood-culture bottles (or inoculate 5–10 mL effluent bedside into blood-culture bottles)',
        'Swabbing or plating 1 mL of unconcentrated dialysate misses low-inoculum organisms; 50 mL centrifugation + blood-culture bottle inoculation cuts culture-negative rates below 15%.',
        'pd_mech',
        'Keep culture-negative peritonitis <15% by centrifuging 50 mL effluent and inoculating aerobic/anaerobic blood-culture bottles.'
      ),
      f4(
        'guide',
        'Empirical Centre-Specific Intraperitoneal Antibiotic Selection & Antifungal Prophylaxis (ISPD 2022)',
        'presents with cloudy CAPD effluent (WBC 2,400/µL, 89% PMNs), mild abdominal tenderness, and haemodynamic stability; local MRSA prevalence in PD isolates is 22%.',
        [
          ['Effluent WBC', '2,400/µL (89% PMNs)', '<100/µL', 'Critical'],
          ['Local MRSA prevalence', '22%', 'High MRSA centre', 'High'],
        ],
        'Which initial empirical regimen and mandatory co-prescription satisfy ISPD 2022 Class 1 recommendations?',
        'Intraperitoneal vancomycin (Gram-positive/MRSA cover) PLUS intraperitoneal ceftazidime or aminoglycoside (Gram-negative/Pseudomonas cover) in a ≥6-hour dwell, co-prescribed with oral nystatin or fluconazole antifungal prophylaxis',
        'ISPD 2022 gives a 1B recommendation for concomitant oral nystatin or fluconazole during EVERY systemic/IP antibiotic course in PD patients to halve secondary fungal peritonitis.',
        'pd_guide',
        'Empirical IP Gram-positive (vancomycin or cefazolin) + Gram-negative (ceftazidime or gentamicin) cover MUST be paired with oral nystatin or fluconazole prophylaxis.'
      ),
      f4(
        'comp',
        'Culture-Negative Peritonitis Improving Clinically at Day 3 vs Non-Resolving Course',
        'with cloudy effluent (initial WBC 1,650/µL, 84% PMNs) treated empirically with IP vancomycin + ceftazidime has negative routine cultures at Day 3; effluent is now crystal clear with WBC 60/µL.',
        [
          ['Day 3 effluent WBC', '60/µL (clear)', 'Resolving', 'Normal'],
          ['Routine bacterial culture', 'No growth at 72h', 'Culture-negative', 'Normal'],
        ],
        'How should empirical antimicrobials be adjusted at Day 3 for clinically resolving culture-negative peritonitis?',
        'Discontinue Gram-negative coverage (ceftazidime/aminoglycoside) and complete a 14-day course of Gram-positive coverage alone; reserve mycobacterial/fungal/nocardial subcultures for cases failing to improve by Day 3–5',
        'Most rapidly resolving culture-negative episodes represent low-inoculum coagulase-negative staphylococci; stopping aminoglycosides/ceftazidime spares residual renal function and resistance.',
        'pd_comp',
        'In culture-negative peritonitis that clears promptly by Day 3, complete 14 days of Gram-positive cover and stop Gram-negative agents; if not improving, culture for fungi/mycobacteria.'
      ),
    ],
  },
  {
    code: 'pd_04',
    bucketId: 'peritoneal_dialysis',
    topic: 'Peritoneal dialysis',
    syndromeTitle: 'Organism-Specific Peritonitis & Catheter Removal Rules (ISPD 2022) — Fungal, Pseudomonas, Refractory, Relapsing vs Repeat',
    guidelineIds: ['ispd_peritonitis_2022'],
    pathophysiology:
      'Biofilm colonisation of silicone Tenckhoff catheters by fungi, Pseudomonas, mycobacteria, or S. aureus protects sessile organisms from intraperitoneal antibiotics, driving refractory or relapsing peritonitis.',
    kdigoRec:
      'Prioritise saving the patient and the peritoneal membrane over salvaging an infected catheter; delayed removal in refractory or fungal peritonitis causes permanent ultrafiltration failure, adhesions, and death.',
    euroUsRec:
      'ISPD 2022 mandates immediate catheter removal for ALL fungal peritonitis and Day-5 refractory peritonitis, and defines precise 4-week boundaries separating relapsing, recurrent, and repeat episodes.',
    trialEvidence:
      'Observational PD registries show >25% mortality and >50% permanent HD transfer when Tenckhoff removal is delayed beyond 24h in fungal peritonitis or beyond Day 5 in refractory bacterial peritonitis.',
    facets: [
      f4(
        'diag',
        'Distinguishing Relapsing, Recurrent & Repeat Peritonitis (ISPD 2022 Definitions)',
        'completes a 14-day course of IP vancomycin for Staphylococcus epidermidis peritonitis with full resolution, then re-presents 5 weeks after antibiotic completion with cloudy effluent growing identical Staphylococcus epidermidis.',
        [
          ['Interval after completing antibiotics', '5 weeks (35 days)', '>4 weeks', 'High'],
          ['Organism', 'Same species (S. epidermidis)', 'Identical', 'High'],
        ],
        'How is this episode classified under ISPD 2022 nomenclature, and how does management differ from an episode within 4 weeks?',
        'Repeat peritonitis (same organism >4 weeks after therapy completion), reflecting re-infection from persistent touch-contamination technique error rather than catheter biofilm relapse (<4 weeks); retrain aseptic technique and treat without mandatory immediate catheter removal',
        'ISPD 2022 definitions: Relapsing = same organism (or sterile) ≤4 weeks post-therapy (biofilm — remove/exchange catheter); Recurrent = DIFFERENT organism ≤4 weeks; Repeat = SAME organism >4 weeks.',
        'pd_diag',
        'Relapsing (same organism ≤4 wk) = catheter biofilm (remove catheter); Recurrent (different organism ≤4 wk); Repeat (same organism >4 wk) = retrain technique.'
      ),
      f4(
        'mech',
        'Polymicrobial Enteric Peritonitis — Surgical Viscus Perforation vs Diverticular Translocation',
        'aged 71 on CAPD develops acute severe diffuse abdominal pain, hypotension, free subdiaphragmatic air >1 cm increasing from baseline, and faeculent effluent growing Escherichia coli, Klebsiella, Enterococcus faecalis, and Bacteroides fragilis.',
        [
          ['Effluent culture', 'Mixed Gram-negatives + Enterococcus + obligate anaerobe (Bacteroides)', 'Sterile', 'Critical'],
          ['Clinical state', 'Peritonism & haemodynamic shock', 'Septic', 'Critical'],
        ],
        'What underlying catastrophe is indicated when obligate anaerobes (Bacteroides/Clostridium) accompany polymicrobial Gram-negative PD effluent?',
        'Transmural gastrointestinal viscus perforation, ischaemic bowel, or complicated diverticulitis — obtain urgent surgical review/CT, remove PD catheter at laparotomy, and add intravenous metronidazole to broad Gram-negative/enterococcal cover',
        'While pneumoperitoneum up to a few millimetres can occur on CAPD from bag air, polymicrobial Gram-negatives PLUS anaerobes indicate enteric perforation requiring urgent surgical evaluation and metronidazole.',
        'pd_mech',
        'Polymicrobial Gram-negative + anaerobic PD peritonitis signals enteric viscus perforation/ischaemia — urgent surgical review + IV metronidazole.'
      ),
      f4(
        'guide',
        'Fungal Peritonitis & Pseudomonas Peritonitis Treatment Duration (ISPD 2022)',
        'develops cloudy PD effluent two weeks after treating bacterial pneumonia; Gram stain/culture identifies budding yeasts (Candida parapsilosis), while another patient in the clinic grows Pseudomonas aeruginosa.',
        [
          ['Case 1 isolate', 'Candida parapsilosis', 'Sterile', 'Critical'],
          ['Case 2 isolate', 'Pseudomonas aeruginosa', 'Sterile', 'Critical'],
        ],
        'Which paired management rules are mandated by ISPD 2022 for fungal and Pseudomonas PD peritonitis?',
        'Fungal: IMMEDIATE Tenckhoff catheter removal upon identification plus ≥2 weeks systemic echinocandin/triazole; Pseudomonas: 21 days of TWO active anti-pseudomonal antibiotics with different mechanisms (e.g. IP ceftazidime + oral ciprofloxacin or IP aminoglycoside), removing catheter immediately if concomitant tunnel/exit-site infection exists',
        'Attempting medical salvage of fungal peritonitis without immediate catheter removal doubles mortality; Pseudomonas requires 21 days of dual-agent therapy, whereas S. aureus requires 21 days and CoNS/Streptococci 14 days.',
        'pd_guide',
        'Fungal peritonitis = immediate catheter removal + ≥2 wk systemic antifungal; Pseudomonas = 21d dual active antibiotics; S. aureus/Enterococcus = 21d; CoNS/Strep = 14d.'
      ),
      f4(
        'comp',
        'Day-5 Refractory Peritonitis Rule & Simultaneous Catheter Replacement Exception',
        'with Klebsiella pneumoniae peritonitis still has turbid PD effluent (WBC 1,450/µL) and abdominal pain after 5 full days of susceptibility-confirmed IP ceftazidime.',
        [
          ['Day 5 effluent', 'Persistently cloudy (WBC 1,450/µL)', '<100/µL', 'Critical'],
        ],
        'What action is mandated at Day 5, and can simultaneous catheter removal-and-reinsertion be performed?',
        'Diagnose refractory peritonitis and remove the PD catheter promptly to protect the peritoneal membrane; simultaneous reinsertion is CONTRAINDICATED during active unresolved infection (reserved only for resolved relapsing peritonitis once effluent WBC <100/µL)',
        'ISPD 2022 defines refractory peritonitis as failure of effluent to clear after 5 days of appropriate antibiotics; catheter removal is mandatory, and simultaneous exchange is only safe after complete microbiological/cellular resolution of relapsing episodes.',
        'pd_comp',
        'Cloudy effluent after 5 days of appropriate antibiotics = refractory peritonitis: remove catheter and bridge on HD (never simultaneously reinsert into cloudy effluent).'
      ),
    ],
  },
  {
    code: 'pd_05',
    bucketId: 'peritoneal_dialysis',
    topic: 'Peritoneal dialysis',
    syndromeTitle: 'Exit-Site & Subcutaneous Tunnel Infections — Topical Mupirocin/Gentamicin Prophylaxis, Cuff Shaving & Ultrasound Diagnosis',
    guidelineIds: ['ispd_peritonitis_2022'],
    pathophysiology:
      'Bacterial colonisation of the epidermal-catheter sinus tract progresses along the superficial and deep Dacron cuffs into the peritoneal cavity, making S. aureus and Pseudomonas exit-site infections the dominant precursors of catheter-losing peritonitis.',
    kdigoRec:
      'Mandate daily patient application of topical antibiotic cream/ointment (mupirocin or gentamicin) at the PD catheter exit site after routine cleansing.',
    euroUsRec:
      'ISPD Catheter-Related Infection guidelines distinguish simple exit-site erythema without purulence from purulent exit-site infection and occult sonographic tunnel collections (>2 mm hypoechoic cuff halo).',
    trialEvidence:
      'Bernardini et al. RCT compared daily exit-site gentamicin cream vs mupirocin ointment, demonstrating gentamicin markedly reduced BOTH S. aureus AND Pseudomonas exit-site infections and peritonitis.',
    facets: [
      f4(
        'diag',
        'Occult Tunnel Infection Detected by Subcutaneous Tract Ultrasonography',
        'presents with a mildly tender S. aureus purulent exit-site infection that fails to resolve after 10 days of oral flucloxacillin; PD effluent is clear (WBC 12/µL), and high-frequency ultrasound along the subcutaneous catheter tract shows a 4.5 mm hypoechoic fluid collection around the deep cuff.',
        [
          ['Effluent WBC', '12/µL (no peritonitis yet)', '<100/µL', 'Normal'],
          ['Tract ultrasound', '4.5 mm pericatheter sonolucent halo at deep cuff', '<2 mm', 'Critical'],
        ],
        'What is the clinical significance of a >2 mm pericatheter sonolucent zone around the deep cuff?',
        'Confirms occult deep-cuff tunnel abscess holding high risk of imminent S. aureus peritonitis; requires prolonged 21-day targeted therapy and surgical catheter removal/revision if refractory',
        'Physical examination misses >40% of deep tunnel infections; ultrasound showing ≥2 mm hypoechoic fluid rim around the cuff predicts antibiotic failure and secondary peritonitis.',
        'pd_diag',
        'Subcutaneous ultrasound showing a >2 mm hypoechoic pericatheter halo diagnoses occult tunnel infection missed by inspection.'
      ),
      f4(
        'mech',
        'Daily Exit-Site Topical Antibiotic Prophylaxis (Mupirocin vs Gentamicin)',
        'is completing Tenckhoff catheter training prior to starting home CAPD and asks how to prevent exit-site infections.',
        [
          ['Nasal S. aureus screen', 'MSSA carrier', 'Positive', 'High'],
        ],
        'Which daily exit-site prophylactic measure carries an ISPD Grade 1A recommendation?',
        'Daily application of topical mupirocin (targeting S. aureus) or topical gentamicin cream (targeting both S. aureus and Pseudomonas aeruginosa) directly to the catheter exit site after cleansing',
        'Daily topical exit-site mupirocin or gentamicin slashes S. aureus exit-site infection and peritonitis by 60–75%; avoid polyantibiotic ointments containing polyethylene glycol on polyurethane catheters (structural cracking).',
        'pd_mech',
        'Daily exit-site topical mupirocin or gentamicin is an ISPD 1A requirement; never apply polyethylene-glycol/alcohol ointments to polyurethane catheters.'
      ),
      f4(
        'guide',
        'Simultaneous Exit-Site/Tunnel Infection PLUS Peritonitis with Identical Organism',
        'presents with purulent erythema and induration over the subcutaneous catheter tunnel alongside cloudy PD effluent; both exit-site swab and PD effluent grow Pseudomonas aeruginosa.',
        [
          ['Exit-site & effluent culture', 'Pseudomonas aeruginosa in both', 'Sterile', 'Critical'],
        ],
        'What catheter management does ISPD 2022 recommend when peritonitis occurs concurrently with an exit-site or tunnel infection caused by the SAME organism (except CoNS)?',
        'Remove the PD catheter promptly alongside 21 days of dual systemic/IP anti-pseudomonal therapy, because cuff biofilm precludes medical eradication',
        'Concurrent exit-site/tunnel infection + peritonitis with the same S. aureus or Pseudomonas isolate almost universally relapses unless the infected Dacron cuffs and catheter are removed.',
        'pd_guide',
        'Concurrent tunnel/exit-site infection and peritonitis with the same S. aureus or Pseudomonas mandates PD catheter removal.'
      ),
      f4(
        'comp',
        'Non-Tuberculous Mycobacterial (M. fortuitum / M. chelonae) Exit-Site Infection',
        'has a chronic granulating, purulent exit-site lesion for 4 weeks unresponsive to oral cephalexin and ciprofloxacin; routine 48-hour bacterial swabs report "scanty diphtheroids / no pathogen", and Ziehl-Neelsen stain shows acid-fast bacilli.',
        [
          ['Routine 48h swab', 'Negative / misidentified as Corynebacterium', 'Negative', 'High'],
          ['Acid-fast stain', 'Positive rapidly growing mycobacteria', 'Negative', 'Critical'],
        ],
        'Which pathogen group causes culture-elusive granulomatous exit-site infections mistaken for diphtheroids, and how is it managed?',
        'Rapidly growing non-tuberculous mycobacteria (Mycobacterium fortuitum, M. abscessus, M. chelonae) — require susceptibility-guided prolonged dual macrolide/aminoglycoside/fluoroquinolone therapy and usually catheter removal',
        'Rapidly growing NTM can mimic Gram-positive rods ("diphtheroids") on early plates and can be promoted by indiscriminate broad topical gentamicin selection pressure; AFB staining and catheter removal are typically required.',
        'pd_comp',
        'Suspect rapidly growing NTM (M. fortuitum/chelonae) in chronic exit-site infections failing beta-lactams or misread as "diphtheroids".'
      ),
    ],
  },
  {
    code: 'pd_06',
    bucketId: 'peritoneal_dialysis',
    topic: 'Peritoneal dialysis',
    syndromeTitle: 'Ultrafiltration Failure (UFF) Differential & Encapsulating Peritoneal Sclerosis (EPS) — "4×4 Rule", Free-Water Loss & CT Cocoon',
    guidelineIds: ['ispd_pd_prescribing_2020'],
    pathophysiology:
      'ISPD classifies true membrane ultrafiltration failure (<400 mL net UF after a 4-hour 2 L 3.86%/4.25% glucose dwell — the "4×4 rule") into Type I (fast solute transport/neoangiogenesis), Type II (devastating pan-membrane sclerosis), Type III (excessive lymphatic reabsorption), and AQP1 free-water transport defect.',
    kdigoRec:
      'Exclude mechanical catheter malposition, omental wrap, subcutaneous/pleural leaks, and hyperglycaemic loss of osmotic gradient BEFORE diagnosing intrinsic membrane ultrafiltration failure.',
    euroUsRec:
      'ISPD EPS position statements highlight long PD vintage (>5–8 years), recurrent severe S. aureus/fungal/Pseudomonas peritonitis, acquired loss of sodium sieving, and paradoxically triggered presentation AFTER stopping PD or post-transplant.',
    trialEvidence:
      'Multicentre EPS registries support nutritional parenteral support, corticosteroids during the early inflammatory phase, tamoxifen antifibrotic therapy, and referral to specialised surgical enterolysis centres for refractory bowel obstruction.',
    facets: [
      f4(
        'diag',
        'Diagnostic "Rule of 4s" & Stepwise Exclusion of Pseudo-Ultrafiltration Failure',
        'on CAPD reports shrinking drain bags and 3 kg weight gain; a 4-hour 2 L 3.86% glucose PET drains 2,540 mL (+540 mL net UF) in clinic when performed by the PD nurse, yet home overnight bags consistently drain 1,700 mL with asymmetric lower abdominal wall boggy swelling.',
        [
          ['Observed 4h 3.86% PET net UF', '+540 mL (>400 mL excludes intrinsic UFF)', '<400 mL = true UFF', 'Normal'],
          ['Physical exam standing', 'Right pericatheter abdominal wall subcutaneous oedema', 'Absent', 'High'],
        ],
        'Why does a +540 mL net UF on 3.86% PET exclude intrinsic membrane failure, and what is the true diagnosis?',
        'Net UF ≥400 mL on a 4h 3.86%/4.25% glucose dwell confirms intact membrane ultrafiltration; the home deficit is caused by a mechanical pericatheter subcutaneous dialysate leak amplified by upright intra-abdominal pressure',
        'True membrane UFF is defined by <400 mL net UF after 4 hours of 3.86%/4.25% glucose; preserved PET UF points to catheter malposition, constipation, non-adherence, or abdominal wall/pleural leak (confirm via CT peritoneography or MRI).',
        'pd_diag',
        'True membrane UFF requires <400 mL net UF after a 4h 3.86%/4.25% glucose PET; normal PET UF indicates catheter malfunction or anatomic leak.'
      ),
      f4(
        'mech',
        'Acquired Loss of Sodium Sieving Predicting Encapsulating Peritoneal Sclerosis (EPS)',
        'on PD for 9 years develops progressive ultrafiltration failure; serial 3.86% PETs show 4h D/P creatinine rising to 0.89 while the 60-minute dialysate sodium dip shrinks from 10 mmol/L at year 1 to 1.5 mmol/L today.',
        [
          ['PD vintage', '9 years', 'Long-term', 'High'],
          ['60-min ΔNa (sodium dip)', '1.5 mmol/L (abolished)', '>5 mmol/L', 'Critical'],
          ['4h D/P creatinine', '0.89 (uncoupled fast solute / poor water)', '0.50–0.81', 'High'],
        ],
        'What microstructural peritoneal injury explains simultaneous fast small-solute transport AND abolished 60-minute sodium sieving?',
        'Submesothelial interstitial fibrosis (collagen cocooning) physically restricts osmotic water flux to endothelial aquaporin-1 while dense neoangiogenesis accelerates small-solute glucose dissipation — a key warning precursor of EPS',
        'Morelle et al. showed interstitial fibrotic thickening uncouples water from solute transport, abolishing sodium sieving (<5 mmol/L) 1–2 years before overt EPS bowel obstruction.',
        'pd_mech',
        'Loss of the 60-minute sodium dip (<5 mmol/L) alongside rising D/P creatinine on long-vintage PD heralds severe interstitial fibrosis and EPS risk.'
      ),
      f4(
        'guide',
        'Post-Transplant Presentation & CT Features of Encapsulating Peritoneal Sclerosis',
        'who underwent 8 years of CAPD (complicated by two severe S. aureus peritonitis episodes) received a successful kidney transplant 5 months ago on tacrolimus + steroid-withdrawal, and now presents with anorexia, early satiety, 8 kg weight loss, colicky vomiting, CRP 68 mg/L, and blood-stained ascites.',
        [
          ['Timing', '5 months post-transplant / PD cessation', 'Classic post-PD trigger', 'Critical'],
          ['Abdominal CT', 'Tethered central small-bowel loops encased in a calcified thickened peritoneal membrane ("abdominal cocoon")', 'Normal', 'Critical'],
        ],
        'What is the diagnosis and evidence-informed medical/nutritional management?',
        'Post-transplantation encapsulating peritoneal sclerosis (EPS) — institute early parenteral/enteral nutritional support, systemic corticosteroids +/- tamoxifen, and defer non-specialist laparotomy (referring refractory obstruction only to dedicated surgical peritonectomy/enterolysis centres)',
        'Up to 50% of EPS presents AFTER stopping PD or post-transplant (when peritoneal lavage of profibrotic cytokines ceases and CNI profibrotic TGF-beta signalling starts); blind laparotomy in non-specialist hands carries high enterocutaneous fistula mortality.',
        'pd_guide',
        'EPS often manifests months AFTER stopping PD or post-transplant with bloody ascites, weight loss, and CT small-bowel cocooning; prioritise TPN, steroids/tamoxifen, and specialist surgical centres.'
      ),
      f4(
        'comp',
        'Biocompatible Neutral-pH Low-GDP Glucose Solutions (balANZ Trial)',
        'initiating incident CAPD with residual eGFR 8 mL/min/1.73 m² compares twin-bag neutral-pH, low-glucose-degradation-product (low-GDP) bicarbonate/lactate solutions against conventional acidic lactate glucose solutions.',
        [
          ['Conventional solution pH', '5.2–5.5 (high heat-sterilised GDPs)', 'Acidic', 'High'],
          ['Biocompatible twin-bag pH', '7.0–7.4 (low GDPs)', 'Physiological', 'Normal'],
        ],
        'Which clinical benefit was demonstrated by the randomised balANZ trial for neutral-pH low-GDP peritoneal dialysis solutions?',
        'Delayed onset of anuria (slower decline of residual kidney function) and significantly lower rates and severity of PD-related peritonitis, alongside less inflow pain',
        'Heat sterilisation of single-chamber acidic glucose generates toxic aldehydes (3,4-DGE, methylglyoxal) that injure mesothelium and systemic tubules; twin-bag low-GDP fluids in balANZ preserved urine output and cut peritonitis.',
        'pd_comp',
        'Neutral-pH, low-GDP twin-bag PD solutions (balANZ) preserve residual diuresis longer, reduce inflow pain, and lower peritonitis rates.'
      ),
    ],
  },
  {
    code: 'pd_07',
    bucketId: 'peritoneal_dialysis',
    topic: 'Peritoneal dialysis',
    syndromeTitle: 'Non-Infectious Mechanical Complications — Pleuroperitoneal Hydrothorax ("Sweet Hydrothorax"), Hernias, Catheter Tip Migration & Haemoperitoneum',
    guidelineIds: ['ispd_pd_prescribing_2020'],
    pathophysiology:
      'Instilling 2 L intraperitoneal dialysate raises supine intra-abdominal pressure (especially when sitting/coughing), driving fluid through congenital right diaphragmatic tendinous defects, patent processus vaginalis, or umbilical/incisional defects.',
    kdigoRec:
      'Minimise intra-abdominal pressure in hernia-prone or ADPKD patients using supine nocturnal APD with smaller fill volumes and reduced daytime dwell volumes.',
    euroUsRec:
      'ISPD mechanical catheter guidelines establish step-up laxative bowel decompression ("aperients first") for upward Tenckhoff tip migration before fluoroscopic wire manipulation or laparoscopy.',
    trialEvidence:
      'Clinical series show right-sided predominance (>85%) in PD pleuroperitoneal communication because the pericardium and left lobe of liver buttress the left hemidiaphragm.',
    facets: [
      f4(
        'diag',
        'Right-Sided Pleuroperitoneal Leak ("Sweet Hydrothorax") Diagnostic Biochemistry',
        '3 weeks after starting CAPD develops sudden painless dyspnoea, stony-dull percussion over the right hemithorax, and decreased PD drain volumes; diagnostic thoracentesis yields clear straw fluid.',
        [
          ['Pleural fluid protein', '4 g/L (transudate)', '<30 g/L', 'Low'],
          ['Pleural fluid glucose', '21.4 mmol/L', 'Equal to serum (5.6 mmol/L)', 'Critical'],
          ['Simultaneous serum glucose', '5.6 mmol/L', '4.0–7.8', 'Normal'],
        ],
        'What diagnosis is proven by a pleural-minus-serum glucose gradient >3.3–5.5 mmol/L (>50–100 mg/dL)?',
        'Pleuroperitoneal communication ("sweet hydrothorax") across a congenital right diaphragmatic defect — immediately suspend PD (peritoneal rest 2–6 weeks on temporary HD/low-pressure regimen) and consider VATS diaphragmatic repair/pleurodesis if recurrent',
        'Nothing else produces a crystal-clear transudative right pleural effusion with glucose 21.4 mmol/L vs serum 5.6 mmol/L; left hemidiaphragm is protected by the heart.',
        'pd_diag',
        'Acute right transudative pleural effusion on PD with pleural glucose vastly exceeding serum glucose = pleuroperitoneal diaphragmatic leak.'
      ),
      f4(
        'mech',
        'Constipation-Induced Upward Tenckhoff Catheter Tip Migration ("One-Way Outflow Failure")',
        'on CAPD has fast, painless 2 L inflow in 8 minutes, but outflow slows to a trickle after 400 mL; abdominal X-ray shows faecal loading throughout the descending colon and the coiled Tenckhoff tip displaced into the right upper quadrant.',
        [
          ['Inflow', 'Brisk and unobstructed', 'Normal', 'Normal'],
          ['Outflow', 'Early arrest (<400 mL drained)', '2,000+ mL', 'Critical'],
          ['Abdominal X-ray', 'Faecal loading + RUQ tip migration', 'Deep pelvis', 'High'],
        ],
        'What is the mandatory first-line non-invasive intervention that restores pelvic catheter position in >60–70% of cases?',
        'Vigorous aperient/enema bowel evacuation (e.g. senna/polyethylene glycol peristaltic stimulation) to restore colonic peristalsis that sweeps the catheter tip back into the true pelvis',
        'Sigmoid distension pushes the Tenckhoff tip out of the retrovesical/rectouterine pouch into omentum-rich upper quadrants; stimulant laxatives resolve most migrations without surgery.',
        'pd_mech',
        'Fast inflow + poor outflow + RUQ tip migration on AXR: treat constipation aggressively with stimulant aperients before surgical repositioning.'
      ),
      f4(
        'guide',
        'Patent Processus Vaginalis Scrotal/Labial Oedema vs Abdominal Wall Hernia Management',
        'develops massive painless scrotal and penile oedema 10 days after increasing CAPD fill volume from 1.5 L to 2.5 L, without bowel incarceration.',
        [
          ['Abdominal CT peritoneography', 'Contrast tracking via patent processus vaginalis into tunica vaginalis', 'Closed', 'High'],
        ],
        'How can peritoneal dialysis be preserved rather than permanently abandoned after inguinal hernia/patent processus vaginalis repair?',
        'Perform elective surgical hernioplasty/ligation followed by temporary low-volume supine nocturnal APD (dry day) for 2–4 weeks during fascial healing (or short HD bridge) before resuming full-volume PD',
        'Abdominal wall hernias and patent processus vaginalis are NOT contraindications to continuing PD; supine low-volume NIPD keeps intraperitoneal pressure ~50% lower than upright CAPD during wound healing.',
        'pd_guide',
        'Preserve PD after hernia or processus vaginalis repair by using temporary supine low-volume nocturnal APD (dry day) for 2–4 weeks.'
      ),
      f4(
        'comp',
        'Benign Ovulatory / Retrograde Menstrual Haemoperitoneum vs Surgical Catastrophe',
        'aged 29 on CAPD, completely afebrile with a soft non-tender abdomen, notices dramatic bright-pink "rose-wine" PD effluent coinciding exactly with day 14 mid-cycle ovulation (or day 1 menses); effluent WBC is 35/µL.',
        [
          ['Abdominal exam', 'Soft, non-tender, afebrile', 'Benign', 'Normal'],
          ['Effluent WBC', '35/µL (only 2 mL blood turns 2 L dialysate bright red)', '<100/µL', 'Normal'],
        ],
        'What immediate bedside manoeuvre prevents fibrin catheter blockage in benign gynaecological haemoperitoneum?',
        'Perform 1–3 rapid room-temperature PD flushes adding intraperitoneal heparin (500–1,000 U/L) until effluent clears, while reassuring the patient once peritonitis and surgical pathology are excluded',
        'Just 2 mL of blood renders 2 L of dialysate dramatically red; retrograde menstruation or ovulation is the commonest benign cause in premenopausal women—room-temperature flushes + IP heparin prevent intraluminal clot.',
        'pd_comp',
        'Afebrile mid-cycle/menstrual pink effluent requires room-temperature flushes + IP heparin (500 U/L) to prevent fibrin catheter occlusion.'
      ),
    ],
  },
  {
    code: 'pd_08',
    bucketId: 'peritoneal_dialysis',
    topic: 'Peritoneal dialysis',
    syndromeTitle: 'Metabolic Complications of Peritoneal Dialysis — Glucose Absorption Weight Gain, Hypokalaemia, Albumin Losses & Chyloperitoneum',
    guidelineIds: ['ispd_pd_prescribing_2020', 'kdigo_dm_2022'],
    pathophysiology:
      'Patients on glucose-based PD absorb 60–80% of instilled CAPD dextrose (100–200 g glucose = 400–800 kcal/day), driving hyperinsulinaemia, hypertriglyceridaemia, and central adiposity, while continuous potassium-free dialysate exchanges remove K+ and 5–15 g/day peritoneal protein.',
    kdigoRec:
      'Employ glucose-sparing regimens (icodextrin, amino-acid bags, dietary Na+ restriction, loop diuretics) in diabetic and dyslipidaemic PD patients (IMPENDIA/EDOMAX trials).',
    euroUsRec:
      'ISPD highlights that unlike haemodialysis (hyperkalaemia risk), 20–35% of CAPD patients develop HYPOKALAEMIA (<3.5 mmol/L), which independently increases enteric peritonitis and arrhythmic mortality.',
    trialEvidence:
      'IMPENDIA and EDOMAX RCTs showed glucose-sparing PD (icodextrin + amino-acid + low-glucose regimen) reduced HbA1c, VLDL triglycerides, and apolipoprotein B in diabetic PD patients (requiring careful volume vigilance).',
    facets: [
      f4(
        'diag',
        'Dihydropyridine Calcium-Channel Blocker Milky Chyloperitoneum ("Pseudoperitonitis")',
        'on CAPD is started on oral lercanidipine (or manidipine/amlodipine) for hypertension and 5 days later drains opaque "milk-like" white PD effluent despite zero abdominal pain, zero fever, effluent WBC 8/µL, sterile culture, and effluent triglycerides 4.2 mmol/L.',
        [
          ['Effluent appearance', 'Milky white opaque', 'Clear straw', 'High'],
          ['Effluent WBC & culture', '8/µL / sterile', '<100/µL', 'Normal'],
          ['Effluent triglycerides', '4.2 mmol/L (>1.24 mmol/L = chylous)', '<1.2', 'High'],
        ],
        'What benign pharmacological cause explains painless sterile milky triglyceride-rich PD effluent here?',
        'Dihydropyridine calcium-channel blocker (especially lercanidipine/manidipine) splanchnic lymphatic smooth-muscle relaxation causing reversible sterile chyloperitoneum — stop the CCB and avoid unnecessary antibiotics once WBC count confirms <100/µL',
        'Cloudy effluent is not always pus: lipophilic dihydropyridine CCBs impair mesenteric lymphatic contractility, causing painless milky chyloperitoneum (WBC <100/µL, high triglycerides) that clears within 48h of drug cessation (exclude lymphoma/pancreatitis if persistent).',
        'pd_diag',
        'Painless milky-white PD effluent with normal WBC (<100/µL) and high triglycerides soon after starting lercanidipine/CCB = drug-induced sterile chyloperitoneum.'
      ),
      f4(
        'mech',
        'Hypokalaemia on CAPD & Risk of Enteric Bacterial Translocation Peritonitis',
        'on 4 × 2 L CAPD with poor appetite has persistent serum potassium 2.9 mmol/L (potassium-free PD dialysate) and develops recurrent Escherichia coli and Klebsiella peritonitis without touch contamination.',
        [
          ['Serum potassium', '2.9 mmol/L', '3.5–5.0', 'Low'],
          ['PD solution potassium', '0 mmol/L', 'Zero-K+ bags', 'Low'],
        ],
        'How does chronic hypokalaemia on CAPD mechanistically predispose to Gram-negative enteric peritonitis and sudden death?',
        'Potassium-free PD dialysate continuously clears 30–40 mmol/day K+; resulting hypokalaemia induces intestinal smooth-muscle hypomotility/ileus and mucosal barrier dysfunction, promoting transmural Gram-negative bacterial translocation alongside QTc arrhythmia risk',
        'Unlike HD, hypokalaemia affects ~25% of PD patients; PDOPPS confirmed K+ <3.5 mmol/L significantly increases enteric peritonitis and cardiovascular mortality—treat with liberalised K+ diet, oral KCl, or spironolactone.',
        'pd_mech',
        'Standard PD bags contain 0 mmol/L potassium; hypokalaemia (<3.5 mmol/L) causes gut dysmotility, enteric Gram-negative peritonitis, and arrhythmias.'
      ),
      f4(
        'guide',
        'Glucose-Sparing PD Regimens in Diabetic Metabolic Syndrome (IMPENDIA / EDOMAX)',
        'with type 2 diabetes on 4 × 2.27% glucose CAPD experiences a 6 kg fat gain, HbA1c rise from 54 to 76 mmol/mol, and serum triglycerides 5.8 mmol/L.',
        [
          ['Estimated daily PD glucose load', '~160 g/day absorbed', 'High caloric load', 'High'],
          ['HbA1c', '76 mmol/mol', '<53–58', 'High'],
          ['Triglycerides', '5.8 mmol/L', '<1.7', 'High'],
        ],
        'Which multimodal PD prescription change reduces intraperitoneal glucose exposure while safeguarding euvolaemia?',
        'Enforce dietary sodium restriction (<2 g/d) + high-dose loop diuretics (if RKF present) to allow lower-tonicity 1.36% bags, substitute one glucose exchange with 7.5% icodextrin and/or one 1.1% amino-acid bag (with close volume monitoring per IMPENDIA)',
        'IMPENDIA showed substituting icodextrin + 1.1% amino-acid solution lowered HbA1c and triglycerides, while cautioning clinicians to monitor extracellular fluid volume carefully when hypertonic glucose is withdrawn.',
        'pd_guide',
        'Reduce PD glucose toxicity using dietary Na+ restriction, loop diuretics, icodextrin, and 1.1% amino-acid dialysate (taken alongside a carbohydrate meal to prevent uraemia/acidosis).'
      ),
      f4(
        'comp',
        'Peritoneal Protein Losses & Higher Dietary Protein Requirement on PD',
        'with fast peritoneal membrane transport develops hypoalbuminaemia (29 g/L) after two episodes of peritonitis; 24-hour dialysate effluent protein loss is 12.5 g/day.',
        [
          ['24h peritoneal protein loss', '12.5 g/day (doubles during peritonitis)', '5–15 g/day baseline', 'High'],
          ['Serum albumin', '29 g/L', '35–50', 'Low'],
        ],
        'Why do peritoneal dialysis patients lose substantially more intact albumin per week than conventional high-flux HD patients?',
        'Continuous macromolecular convection/diffusion across >250 Å venular large pores removes 5–15 g/day of intact protein (mostly albumin), jumping to 20–30 g/day during acute peritonitis due to prostaglandin-mediated vasodilation',
        'Large-pore protein leak on PD exceeds standard high-flux HD amino-acid loss, requiring 1.0–1.2 g/kg/day dietary protein (higher during peritonitis recovery).',
        'pd_comp',
        'PD removes 5–15 g/day of intact protein across >250 Å large pores (doubling during peritonitis), necessitating ≥1.0–1.2 g/kg/day dietary protein.'
      ),
    ],
  },
  {
    code: 'pd_09',
    bucketId: 'peritoneal_dialysis',
    topic: 'Peritoneal dialysis',
    syndromeTitle: 'Urgent-Start Peritoneal Dialysis, Assisted PD in Frail Older Adults & Special Populations (Cirrhosis Ascites, Cardiorenal HF & ADPKD)',
    guidelineIds: ['ispd_pd_prescribing_2020', 'erbp_era_older_ckd_hdf_2024'],
    trialIds: ['trial_ideal'],
    pathophysiology:
      'Continuous gentle peritoneal ultrafiltration avoids myocardial stunning, disequilibrium, and tunnelled central venous catheter bacteraemia, offering unique haemodynamic advantages in refractory cardiorenal heart failure and cirrhotic ascites.',
    kdigoRec:
      'Offer peritoneal dialysis equitably alongside haemodialysis for late-referred ESKD (urgent-start PD), frail older adults (community nurse/family assisted PD), ADPKD, and severe cardiorenal syndrome.',
    euroUsRec:
      'ISPD and ERA/ERBP confirm ADPKD and prior abdominal surgeries without extensive adhesions are NOT contraindications to PD when laparoscopic adhesiolysis and supine APD volume modulation are utilized.',
    trialEvidence:
      'Urgent-start PD vs urgent tunnelled-catheter HD cohorts demonstrate markedly lower bacteraemia and central venous stenosis with urgent low-volume supine PD started <48h–14 days post-Tenckhoff insertion.',
    facets: [
      f4(
        'diag',
        'Safe Prescription Protocol for Urgent-Start Peritoneal Dialysis (<48 Hours Post-Catheter)',
        'presents late with symptomatic CKD G5 (eGFR 7 mL/min/1.73 m², K+ 5.2 mmol/L, no pulmonary oedema or pericarditis) wishing to avoid central venous HD catheters; a laparoscopic Tenckhoff catheter with purse-string deep-cuff suture is placed today.',
        [
          ['Catheter break-in interval', '24–48 hours (urgent-start)', 'Standard 14 days', 'High'],
          ['Posture during early cycles', 'Strict supine position', 'Supine', 'Normal'],
        ],
        'Which initial PD prescription prevents pericatheter dialysate leakage during the first 14 days of urgent-start PD?',
        'Low fill volumes (750–1,000 mL for a standard adult) delivered strictly in the SUPINE position via automated cycler with a dry abdomen whenever sitting or ambulating',
        'Upright posture triples intraperitoneal hydrostatic pressure; low-volume (≤1 L) strict supine APD with a dry ambulatory period keeps pericatheter leak rates <5–8% while avoiding CVC sepsis.',
        'pd_diag',
        'Urgent-start PD (<14d post-insertion) is safe when performed strictly SUPINE with low fill volumes (750–1,000 mL) and a dry upright abdomen.'
      ),
      f4(
        'mech',
        'Peritoneal Dialysis in Decompensated Cirrhosis with Ascites & ESKD',
        'with Child-Pugh B cirrhosis, tense diuretic-resistant ascites, and ESKD (baseline BP 94/58 mmHg) repeatedly aborts intermittent haemodialysis after 45 minutes due to refractory hypotension.',
        [
          ['Baseline BP', '94/58 mmHg (splanchnic vasodilation)', 'Low', 'Critical'],
          ['Comorbidity', 'Cirrhosis with recurrent large-volume paracentesis', 'Ascites', 'High'],
        ],
        'Why is peritoneal dialysis uniquely advantageous over intermittent haemodialysis in cirrhotic ESKD with ascites?',
        'PD provides continuous slow haemodynamically stable ultrafiltration, controlled drainage of ascitic fluid via the Tenckhoff catheter without repeated paracentesis needles, Intraperitoneal caloric supplementation, and zero systemic anticoagulation requirement',
        'Despite historical fears of protein loss or peritonitis, registries show cirrhotic ESKD patients achieve superior haemodynamic stability, ascites control, and comparable survival on PD versus catheter-HD.',
        'pd_mech',
        'Cirrhosis with ascites is a strong clinical indication—not a contraindication—for PD, controlling ascites without systemic anticoagulation or intradialytic shock.'
      ),
      f4(
        'guide',
        'Peritoneal Dialysis Feasibility in Autosomal Dominant Polycystic Kidney Disease (ADPKD)',
        'with ADPKD (height-adjusted total kidney volume 1,650 mL/m, kidneys palpable to umbilicus, no giant space-occupying hepatic cysts preventing pelvic space) requests home peritoneal dialysis.',
        [
          ['Modality preference', 'Home Peritoneal Dialysis', 'Patient choice', 'Normal'],
          ['htTKV', '1,650 mL/m', 'Enlarged', 'High'],
        ],
        'What is the evidence-based recommendation from KDIGO 2025 ADPKD and ISPD guidelines regarding PD eligibility in ADPKD?',
        'ADPKD is NOT a contraindication to PD (survival and technique survival equal non-ADPKD controls, though abdominal wall hernia risk is higher); use supine nocturnal APD with modest daytime volumes except in extreme organomegaly obliterating peritoneal domain',
        'ERA-EDTA and ANZDATA registries confirm equivalent or superior survival on PD in ADPKD compared with matched non-ADPKD patients, needing only vigilance for inguinal/umbilical hernias.',
        'pd_guide',
        'ADPKD is NOT a contraindication to PD unless massive renohepatic organomegaly obliterates pelvic domain; screen for hernias and favour supine APD.'
      ),
      f4(
        'comp',
        'Peritoneal Ultrafiltration in Diuretic-Refractory Cardiorenal Type 2 Heart Failure',
        'with severe right-predominant biventricular heart failure, CKD G4 (eGFR 18 mL/min/1.73 m²), cardiorenal hepatic congestion, and four hospitalisations in 6 months for diuretic-refractory anasarca starts a single daily nocturnal icodextrin PD exchange.',
        [
          ['Daily icodextrin UF', '600–900 mL/day isotonic sodium-rich removal', 'Continuous', 'Normal'],
        ],
        'Why does a single daily icodextrin peritoneal exchange markedly reduce heart failure hospitalisations in refractory cardiorenal syndrome?',
        'Gentle transperitoneal sodium and water removal (~120–130 mmol Na+ per litre of icodextrin UF, far exceeding hypotonic aquaporin-driven glucose UF or diuretic-resistant urine) decompresses renal venous congestion and restores loop diuretic responsiveness without neurohormonal activation',
        'Because icodextrin drives small-pore colloid osmosis without sodium sieving, every litre of icodextrin ultrafiltrate removes ~130 mmol of sodium, breaking the cardiorenal venous-congestion cycle.',
        'pd_comp',
        'Icodextrin ultrafiltrate removes ~130 mmol Na+/L without sodium sieving, safely relieving refractory cardiorenal congestion.'
      ),
    ],
  },
];

export const U09A_BLUEPRINTS = compileOntologyUnits(U09A_UNITS);
