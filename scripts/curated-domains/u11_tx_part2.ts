import { compileOntologyUnits, f4, type OntologyDiseaseUnit } from './ontologyCompiler';

const U11_UNITS: OntologyDiseaseUnit[] = [
  {
    code: 'tx_13',
    bucketId: 'kidney_transplantation',
    topic: 'Kidney transplantation',
    syndromeTitle: 'Living Kidney Donor Evaluation — Measured GFR Thresholds, APOL1 High-Risk Genotypes, COL4A Screening, Lifetime ESKD Risk & Post-Donation Pregnancy',
    guidelineIds: ['kdigo_tx_2009', 'erbp_descartes_transplant_2022', 'kdigo_ckd_2024'],
    pathophysiology:
      'Following unilateral donor nephrectomy, adaptive hyperfiltration in the remaining kidney restores GFR to ~65–70% of pre-donation two-kidney baseline within weeks without causing glomerular hypertension in healthy normotensive non-proteinuric donors.',
    kdigoRec:
      'KDIGO 2017 Living Donor Guideline bases eligibility on individualised projected lifetime ESKD risk vs demographic threshold: mGFR ≥90 mL/min/1.73 m² routinely acceptable, mGFR <60 mL/min/1.73 m² ALWAYS excluded, and mGFR 60–89 mL/min/1.73 m² individualised by age/lifetime risk.',
    euroUsRec:
      'Test related donors of recipients with inherited cystic/glomerular disease (COL4A3-5 in persistent microscopic haematuria; PKD1/PKD2 if young <30–40y with equivocal ultrasound) and offer APOL1 genotyping to donors of African ancestry.',
    trialEvidence:
      'Muzaale (JAMA) & Mjøen cohorts showed absolute 15-year post-donation ESKD incidence remains very low (<0.3–0.5%, though ~6–8× matched ultra-healthy non-donors), while Garg et al. (NEJM) showed a 2.4× relative increase in gestational hypertension/pre-eclampsia (from ~5% to ~11%) with excellent maternal/fetal outcomes.',
    facets: [
      f4(
        'diag',
        'KDIGO Living Donor GFR Cut-Offs & Young vs Older Donor Lifetime ESKD Projection',
        'compares two normotensive non-albuminuric living-donor candidates: Candidate A is 24 years old with measured iohexol GFR 76 mL/min/1.73 m², while Candidate B is 67 years old with measured GFR 76 mL/min/1.73 m².',
        [
          ['Candidate A (age 24)', 'mGFR 76 mL/min/1.73 m² (60+ remaining life-years)', '≥90 expected at age 24', 'Low'],
          ['Candidate B (age 67)', 'mGFR 76 mL/min/1.73 m² (physiological senescence)', 'Normal for age 67', 'Normal'],
        ],
        'How does the KDIGO Living Kidney Donor Guideline apply mGFR 60–89 mL/min/1.73 m² differently to these two candidates?',
        'mGFR ≥90 is routinely acceptable and <60 is an absolute exclusion at all ages; in the 60–89 intermediate zone, mGFR 76 in a healthy 67-year-old carries minimal remaining lifetime ESKD risk (usually acceptable), whereas mGFR 76 in a 24-year-old signals subnormal renal reserve over 60+ remaining life-years (generally declined)',
        'KDIGO replaced rigid single-age cut-offs with Grams et al. lifetime ESKD risk projection: young candidates need higher baseline mGFR (≥90) because they face >50–60 years of hyperfiltration exposure.',
        'tx_diag',
        'Living donor mGFR: ≥90 acceptable, <60 excluded, 60–89 individualised by age (acceptable in healthy older donors, concerning in 20–30-year-olds).'
      ),
      f4(
        'mech',
        'Young Related Donor Screening for ADPKD (Age-Stratified Ultrasound Pei Criteria vs PKD1/2 Genotyping)',
        'aged 25 wishes to donate a kidney to her father who has ESKD from autosomal dominant polycystic kidney disease (known familial PKD2 pathogenic variant, milder late-onset phenotype); donor renal ultrasound shows zero cysts bilaterally.',
        [
          ['Donor age', '25 years (<30 years)', 'False-negative US window', 'High'],
          ['Familial mutation', 'Known paternal PKD2 truncating/missense variant', 'Informative', 'High'],
        ],
        'Does a completely normal renal ultrasound at age 25 safely exclude ADPKD (especially PKD2) for living donation?',
        'NO — renal ultrasound has insufficient negative predictive value (<85–90%) to exclude milder PKD2 ADPKD under age 30–40; targeted familial PKD2 DNA testing (or high-resolution MRI <3 total cysts if proband genotype unknown) is mandatory before clearing a <30-year-old related donor',
        'Pei unified ultrasound criteria only definitively exclude ADPKD on a normal scan at age ≥40 years; in PKD2 families under age 30, targeted molecular exclusion of the familial mutation is the gold standard.',
        'tx_mech',
        'A normal renal ultrasound under age 30–40 does NOT exclude ADPKD (especially PKD2) in a related living donor; perform targeted familial PKD1/PKD2 genotyping or MRI.'
      ),
      f4(
        'guide',
        'Persistent Isolated Microscopic Haematuria in a Prospective Related Living Donor',
        'aged 34 evaluating to donate to a brother with ESKD of "uncertain biopsy-unproven cause" has normal mGFR (104 mL/min/1.73 m²), uACR 1.2 mg/mmol, normal CT urogram and cystoscopy, and persistent dysmorphic microscopic haematuria (25 RBC/hpf) on three occasions.',
        [
          ['Urine microscopy', 'Persistent glomerular haematuria (normal cystoscopy/CT)', 'Negative', 'High'],
          ['Family history', 'Brother with ESKD', 'Possible COL4A / IgAN', 'High'],
        ],
        'What evaluation is mandatory before accepting a living donor with persistent unexplained glomerular haematuria?',
        'Perform genetic testing for COL4A3/COL4A4/COL4A5 (Alport spectrum) AND kidney biopsy if genetics are negative — exclude donation if IgA nephropathy, C3G, X-linked/autosomal recessive Alport, or high-risk COL4A variant is found',
        'Persistent dysmorphic haematuria in a first-degree relative of an ESKD patient frequently unmasks heterozygous COL4A3/4/5 Alport disease or familial IgAN, where nephrectomy accelerates proteinuria and ESKD.',
        'tx_guide',
        'Never clear a living donor with persistent unexplained glomerular haematuria without COL4A3/4/5 genetic testing and/or kidney biopsy.'
      ),
      f4(
        'comp',
        'Counselling Female Living Donors of Childbearing Age & APOL1 G1/G2 Testing (APOLLO)',
        'healthy 28-year-old nulliparous woman asks how donating a kidney affects future pregnancies, while a 31-year-old donor of Nigerian ancestry asks about APOL1 high-risk (G1/G1, G2/G2, G1/G2) genotypes.',
        [
          ['Gestational HTN / pre-eclampsia risk', 'Increases from ~5% pre-donation to ~11% post-donation', 'Counselling required', 'High'],
        ],
        'Which accurate counselling statements reflect KDIGO guidelines on post-donation pregnancy and APOL1 two-risk-allele genotypes?',
        'Post-donation pregnancies have normal preterm/neonatal survival rates but an ~2–2.5-fold higher risk of gestational hypertension/pre-eclampsia (~11% vs 5%, requiring obstetric aspirin/BP care); carrying TWO APOL1 risk alleles (G1/G2) raises post-donation CKD risk AND halves allograft survival when transplanted, leading most centres to decline young homozygous/compound-heterozygous APOL1 donors',
        'Garg et al. (NEJM) quantified the pre-eclampsia rise (~11% vs 5%), and APOLLO/observational data show donor (not recipient!) kidney APOL1 two-risk-allele genotype drives shorter allograft survival and donor FSGS risk.',
        'tx_comp',
        'Counsel young female donors on the ~2.4× increased risk of gestational hypertension/pre-eclampsia (~5% → 11%), and note donor (not recipient) 2-risk-allele APOL1 genotype drives graft loss and donor CKD risk.'
      ),
    ],
  },
  {
    code: 'tx_14',
    bucketId: 'kidney_transplantation',
    topic: 'Kidney transplantation',
    syndromeTitle: 'Deceased Donor Organ Allocation — DBD vs DCD Pathophysiology, KDPI, Expanded Criteria, Dual Kidney Transplant & Donor-Derived Infections (HCV NAT+ Cure)',
    guidelineIds: ['kdigo_tx_2009', 'erbp_descartes_transplant_2022'],
    pathophysiology:
      'Donation after Brain Death (DBD) triggers a sympathetic catecholamine/cytokine "autonomic storm" without warm circulatory arrest, whereas controlled Donation after Circulatory Death (Maastricht III DCD) incurs agonal warm ischaemia causing 2× higher Delayed Graft Function (40–50% vs 20%) YET equivalent long-term graft survival to DBD!',
    kdigoRec:
      'Minimise cold ischaemia time (<12–18 hours), consider hypothermic machine perfusion for DCD/high-KDPI kidneys, and utilise HCV-viraemic (NAT+) donor kidneys safely into HCV-negative consenting recipients with immediate post-transplant pan-genotypic DAA cure (THINKER / MYTHIC trials).',
    euroUsRec:
      'Recognise absolute vs relative deceased-donor contraindications (active metastatic melanoma, lung, breast, choriocarcinoma, or glioblastoma vs safe non-metastatic low-grade CNS astrocytoma without ventriculoperitoneal shunt or cured basal/squamous skin cancer).',
    trialEvidence:
      'Summers et al. (Lancet UK Transplant Registry) proved controlled DCD kidneys have higher DGF (~48% vs 24%) yet IDENTICAL 5- and 10-year graft survival to DBD kidneys; THINKER and MYTHIC achieved 100% HCV cure and ~65–70 mL/min eGFR transplanting HCV-NAT+ kidneys into HCV-negative recipients.',
    facets: [
      f4(
        'diag',
        'Controlled Donation After Circulatory Death (DCD) vs Brain Death (DBD) Long-Term Outcomes (Summers Lancet)',
        'aged 56 on HD for 3 years is offered a standard-age Maastricht Category III controlled DCD kidney (14 minutes functional warm ischaemia, 11 hours cold ischaemia) and worries that DCD kidneys fail much earlier than DBD kidneys.',
        [
          ['Expected DGF rate (DCD vs DBD)', '~45–50% vs ~20–25%', 'Higher early ATN', 'High'],
          ['5- & 10-year graft survival', 'Equivalent between controlled DCD and DBD', 'Identical', 'Normal'],
        ],
        'What accurate registry-proven counselling should be given comparing controlled DCD versus DBD kidneys?',
        'Controlled DCD kidneys experience roughly double the rate of transient early Delayed Graft Function (ischaemic ATN needing 1–2 weeks of temporary dialysis), yet achieve equivalent 1-, 5-, and 10-year allograft survival and eGFR compared with standard DBD kidneys',
        'Unlike DBD kidneys exposed to prolonged brain-stem death cytokine storms, DCD kidneys recover completely from transient warm-ischaemic ATN in UK/European registries (Summers et al., Lancet).',
        'tx_diag',
        'Controlled DCD kidneys have ~2× higher Delayed Graft Function than DBD kidneys, YET achieve identical 5- and 10-year graft survival and eGFR.'
      ),
      f4(
        'mech',
        'Transplanting HCV-NAT-Positive Donor Kidneys into HCV-Seronegative Recipients (THINKER / MYTHIC)',
        'aged 64 with diabetic ESKD (facing a 5-year deceased-donor wait and 40% 5-year dialysis mortality) is HCV-seronegative and offered a high-quality kidney (KDPI 22%) from a 29-year-old opioid-overdose donor who is HCV RNA NAT-positive.',
        [
          ['Donor', '29y, HCV NAT+, KDPI 22% (excellent nephron mass)', 'Viraemic', 'High'],
          ['Recipient', 'HCV-seronegative (informed consent + guaranteed early DAA access)', 'Uninfected', 'Normal'],
        ],
        'What outcome did the landmark THINKER and MYTHIC trials demonstrate when HCV-NAT+ kidneys are transplanted into HCV-negative recipients with immediate/early pan-genotypic DAA therapy?',
        'Nearly 100% viral transmission occurs as expected, followed by >98–100% sustained virologic cure (SVR12) using 8–12 weeks of glecaprevir/pibrentasvir or sofosbuvir/velpatasvir started peri-operatively/early, cutting waiting times dramatically and yielding ~65–70 mL/min 1-year eGFR',
        'Before DAAs, HCV+ organs were discarded or restricted to HCV+ recipients; THINKER/MYTHIC transformed organ utilisation, requiring only guaranteed rapid DAA access and informed consent.',
        'tx_mech',
        'HCV-NAT+ donor kidneys can be safely transplanted into informed HCV-negative recipients when immediate/early pan-genotypic DAAs (glecaprevir/pibrentasvir or sofosbuvir/velpatasvir) are guaranteed (>98% cure, THINKER/MYTHIC).'
      ),
      f4(
        'guide',
        'Dual Kidney Transplantation of Marginal High-KDPI Elderly Kidneys (Remuzzi Karpinski Score)',
        'deceased DBD donor aged 77 with history of hypertension dies of intracerebral haemorrhage (terminal eGFR 52 mL/min/1.73 m²); pre-implantation wedge/core biopsy reveals Remuzzi histopathological score of 5 in both kidneys (moderate ~25–30% glomerulosclerosis/IFTA, not severe ≥7).',
        [
          ['Pre-implantation Remuzzi score', '5 out of 12 bilaterally (0–3 single; 4–6 dual; ≥7 discard)', 'Moderate nephron loss', 'High'],
        ],
        'How does the Remuzzi biopsy-guided allocation strategy safely rescue marginal elderly kidneys that would fail if implanted singly?',
        'Implant BOTH kidneys together into a single older age-matched recipient ("Dual Kidney Transplantation" for Remuzzi scores 4–6), doubling transplanted nephron mass to prevent hyperfiltration failure (discarding scores ≥7 and implanting scores 0–3 singly)',
        'Remuzzi et al. (NEJM/JASN) proved dual transplantation of histological score 4–6 kidneys achieves 3-to-5-year graft survival matching single younger ideal kidneys.',
        'tx_guide',
        'Remuzzi pre-implantation biopsy score: 0–3 = single kidney transplant; 4–6 = Dual Kidney Transplant into one recipient (doubles nephron mass); ≥7 = discard.'
      ),
      f4(
        'comp',
        'Absolute Donor Malignancy Contraindications & Rabies/Encephalitis Organ-Safety Trap',
        'evaluates two potential deceased donors: Donor 1 died of "acute viral/autoimmune encephalitis of unknown aetiology", and Donor 2 had a history of cutaneous melanoma excised 4 years ago with a newly found liver lesion.',
        [
          ['Donor 1', 'Undiagnosed fatal acute meningoencephalitis', 'Rabies / West Nile / LCMV / Amoeba risk', 'Critical'],
          ['Donor 2', 'History of invasive/metastatic melanoma', 'High donor-transmitted cancer fatality', 'Critical'],
        ],
        'Why must organs from BOTH donors be strictly declined?',
        'Undiagnosed fatal encephalitis carries catastrophic risk of donor-transmitted rabies, West Nile virus, LCMV, or Balamuthia (nearly 100% fatal under immunosuppression), and invasive/metastatic melanoma carries the highest fatal donor-transmitted malignancy rate (>70% recipient transmission/mortality)',
        'Never accept organs from donors dying of undiagnosed meningoencephalitis or donors with invasive melanoma, active lung/breast/hematologic cancer, or shunted high-grade CNS tumours.',
        'tx_comp',
        'Strictly decline deceased donors dying of undiagnosed encephalitis (fatal rabies/LCMV/West Nile transmission) and donors with invasive/metastatic melanoma.'
      ),
    ],
  },
  {
    code: 'tx_15',
    bucketId: 'kidney_transplantation',
    topic: 'Kidney transplantation',
    syndromeTitle: 'ABO-Incompatible & HLA-Incompatible Transplantation — Paired Kidney Exchange (KPD), Desensitisation & Imlifidase (IdeS)',
    guidelineIds: ['kdigo_tx_2009', 'erbp_descartes_transplant_2022'],
    pathophysiology:
      'In ABO-incompatible (ABOi) living transplantation, anti-A/B isoagglutinins lowered to ≤1:8–1:16 pre-transplant frequently elicit benign graft endothelial "accommodation" (persistent C4d positivity WITHOUT microvascular inflammation or injury!), unlike HLA DSA where C4d signals pathogenic ABMR.',
    kdigoRec:
      'Prioritise Kidney Paired Donation (living-donor paired exchange / non-directed altruistic chains) FIRST over morbid desensitisation whenever an ABO- or HLA-incompatible living donor exists.',
    euroUsRec:
      'ERA DESCARTES 2022 supports imlifidase (Streptococcus pyogenes IgG-degrading cysteine protease IdeS) for ultra-highly sensitised deceased-donor candidates (cPRA ≥98–99%) lacking compatible offers, cleaving all host IgG within 4–6 hours to open a brief crossmatch-negative transplant window.',
    trialEvidence:
      'Montgomery NEJM showed HLA desensitisation (plasmapheresis + low-dose IVIG) doubled survival vs staying on dialysis in the US, whereas UK registry (Manook Lancet) showed equivalent survival to waiting for a compatible deceased-donor kidney—making Kidney Paired Exchange the universal first choice; Jordan NEJM proved imlifidase cleaves IgG completely within hours (with ~35–40% rebound DSA risk at days 7–14).',
    facets: [
      f4(
        'diag',
        'Endothelial "Accommodation" in ABO-Incompatible Allograft Biopsies (Diffuse C4d+ WITHOUT Inflammation)',
        'blood-group O recipient received a blood-group A1 living-donor kidney after immunoadsorption + rituximab (baseline anti-A titre 1:128 reduced to 1:4); at Month 3 protocol biopsy, creatinine is 94 µmol/L, g0, ptc0, i0, t0, yet peritubular capillary C4d staining is DIFFUSELY BRIGHT POSITIVE (C4d3).',
        [
          ['Allograft function', 'Creatinine 94 µmol/L (completely normal)', 'Stable', 'Normal'],
          ['Histology', 'g0, ptc0, i0, t0 (zero microvascular or interstitial inflammation)', 'Uninflamed', 'Normal'],
          ['Peritubular capillary C4d', 'Diffuse bright linear C4d3', 'Expected in ~70–80% of ABOi grafts!', 'Normal'],
        ],
        'How is isolated diffuse C4d positivity WITHOUT microvascular inflammation (g0, ptc0) interpreted in an ABO-incompatible allograft?',
        'Benign endothelial "accommodation" (upregulation of complement regulatory proteins CD55/CD59/Bcl-2 arresting lysis downstream of C4d) — occurs in up to 80% of healthy ABOi grafts and must NOT be treated as ABMR unless accompanied by microvascular inflammation (g + ptc) and graft dysfunction',
        'Crucial Banff rule: in ABO-compatible grafts C4d+ indicates DSA complement activation, whereas in ABO-incompatible grafts C4d positivity is expected benign accommodation and cannot alone define ABMR!',
        'tx_diag',
        'In ABO-incompatible kidney grafts, isolated diffuse C4d positivity without microvascular inflammation (g0, ptc0) represents benign endothelial accommodation—do NOT treat as rejection.'
      ),
      f4(
        'mech',
        'Blood Group A2-to-B / A2-to-O Subtyping Advantage & Kidney Paired Donation Priority',
        'blood-group B recipient has a willing blood-group A living spouse; subtyping reveals the spouse is blood subgroup A2 (rather than A1), and recipient baseline anti-A IgG titre is 1:4.',
        [
          ['Donor ABO subtype', 'Subgroup A2 (~20% of group A; 80% lower endothelial A-antigen density than A1)', 'Low antigenicity', 'Normal'],
          ['Recipient anti-A IgG titre', '1:4 (low)', '≤1:8', 'Normal'],
        ],
        'Why can A2 kidneys often be transplanted across the B or O barrier without intensive desensitisation, and what option comes FIRST when high-titre A1 incompatibility or HLA DSA is present?',
        'Subgroup A2 vascular endothelium expresses far lower density and structurally simpler A-glycoprotein epitopes than A1 (behaving immunologically almost like group O when recipient anti-A IgG is ≤1:8); when high-titre A1 or HLA incompatibility exists, enter a national Kidney Paired Donation (paired exchange) scheme BEFORE attempting desensitisation',
        'National living-donor kidney sharing schemes convert incompatible pairs into compatible low-risk transplants without costly/infectious plasmapheresis + rituximab desensitisation.',
        'tx_mech',
        'Enter incompatible living donor-recipient pairs into Kidney Paired Exchange first; note blood-subgroup A2 donors express minimal endothelial A antigen, allowing low-titre A2→B/O transplantation.'
      ),
      f4(
        'guide',
        'Imlifidase (IdeS) IgG Endopeptidase Desensitisation in Ultra-Sensitised cPRA ≥99% Patients (DESCARTES 2022)',
        'aged 44 with cPRA 99.8% waiting 8 years on HD receives a positive-crossmatch deceased-donor offer and is infused with intravenous imlifidase 4 hours pre-transplant; crossmatch converts completely to negative within 4 hours.',
        [
          ['Mechanism of imlifidase', 'Cleaves ALL human IgG1–4 at the lower hinge into F(ab’)2 and Fc fragments within 4–6h', 'Abolishes CDC & ADCC', 'Normal'],
          ['Critical timing pitfall', 'Also cleaves therapeutic human/rabbit IgG antibodies (rATG, basiliximab, alemtuzumab, IVIG, rituximab)!', 'Drug interaction', 'Critical'],
        ],
        'Which two critical pharmacological rules govern peri-operative antibody administration after imlifidase infusion?',
        '(1) Use equine (horse) ATG immediately OR delay rabbit ATG / basiliximab / alemtuzumab / IVIG / rituximab for ≥4–7 days after imlifidase (because imlifidase cleaves rabbit/chimeric/human IgG drugs, though sparing horse IgG!); (2) Prepare aggressively for rebound memory B-cell DSA surge at Days 5–14',
        'Imlifidase cleaves human AND rabbit IgG (inactivating rATG, basiliximab, rituximab, and IVIG if given within 4–5 days) while sparing equine IgG; rebound DSA occurs in ~35–40% around day 7–14.',
        'tx_guide',
        'Imlifidase cleaves all human AND rabbit IgG within hours: delay rATG, basiliximab, IVIG, and rituximab for ≥4–7 days (equine ATG is spared), and monitor closely for Day 7–14 DSA rebound.'
      ),
      f4(
        'comp',
        'Passenger Lymphocyte Syndrome — Donor-Derived Immune Haemolysis at Days 7–14 in Minor ABO Mismatch (O Donor → A/B Recipient)',
        'blood-group A+ recipient receives a minor-ABO-compatible blood-group O+ deceased-donor kidney (or pancreas-kidney) and on Day 11 develops abrupt intravascular/extravascular haemolysis (Hb falling from 108 to 64 g/L, bilirubin 58 µmol/L, LDH 1,100 U/L, NO schistocytes, strongly positive IgG Direct Antiglobulin Test with eluted anti-A antibody).',
        [
          ['ABO pairing', 'Group O donor → Group A recipient ("minor ABO mismatch")', 'Compatible major crossmatch', 'High'],
          ['DAT & Blood film', 'Strongly positive DAT (anti-A eluate) / spherocytes, NO schistocytes', 'Negative', 'Critical'],
        ],
        'What immune mechanism caused acute Day-11 DAT-positive haemolysis in a group A recipient of a group O organ, and WHICH blood group must be transfused?',
        'Passenger Lymphocyte Syndrome: viable memory B lymphocytes transplanted inside the group O donor organ produce anti-A IgG antibodies attacking recipient A erythrocytes — transfuse strictly DONOR-TYPE (Group O) packed red cells (NOT recipient Group A cells, which will immediately haemolyse!)',
        'Self-limiting over 4–8 weeks as passenger donor B cells die out; critical transfusion rule is giving Group O red cells rather than recipient Group A red cells.',
        'tx_comp',
        'Day 7–14 DAT-positive spherocytic haemolysis in a Group A/B recipient of a Group O organ = Passenger Lymphocyte Syndrome; transfuse Group O (donor-type) red cells!'
      ),
    ],
  },
  {
    code: 'tx_16',
    bucketId: 'kidney_transplantation',
    topic: 'Kidney transplantation',
    syndromeTitle: 'Transplant Renal Artery Stenosis (TRAS), Arteriovenous Biopsy Fistulae & Page Kidney Subcapsular Haematoma',
    guidelineIds: ['kdigo_tx_2009', 'kdigo_bp_2021'],
    pathophysiology:
      'Transplant renal artery stenosis (1–10%, peaking months 3–24) represents a functional solitary-kidney Goldblatt 1-kidney-1-clip physiology causing volume-dependent salt-retaining hypertension, flash pulmonary oedema, and acute reversible GFR collapse upon starting ACEi/ARB.',
    kdigoRec:
      'Screen with colour duplex Doppler ultrasound (peak systolic velocity >200–250 cm/s at anastomosis + distal parvus-tardus waveform with acceleration time >0.08–0.10 s and low distal RI <0.50) whenever resistant hypertension, an iliac bruit, or >30% post-ACEi creatinine jump occurs.',
    euroUsRec:
      'Confirm haemodynamically significant TRAS and treat via percutaneous transluminal angioplasty +/- stenting (using CO2 or minimal iso-osmolar contrast) when resistant hypertension, flash pulmonary oedema, or progressive graft dysfunction is present.',
    trialEvidence:
      'Unlike native atherosclerotic RAS (ASTRAL/CORAL neutral), single-graft TRAS frequently stems from clamp injury, suture stenosis, kinking, or CMV/rejection endarteritis and demonstrates >80–85% technical/clinical blood-pressure and GFR rescue after endovascular angioplasty/stenting.',
    facets: [
      f4(
        'diag',
        'Single-Kidney Goldblatt Haemodynamics & Duplex Doppler Criteria for TRAS',
        'at Month 6 post-transplant develops worsening hypertension (178/102 mmHg on 3 agents), ankle oedema, a new systolic bruit over the right iliac fossa, and a serum creatinine jump from 118 to 235 µmol/L 5 days after starting ramipril 5 mg; colour Doppler shows anastomotic peak systolic velocity (PSV) 320 cm/s with distal intrarenal parvus-tardus waveforms (RI 0.44).',
        [
          ['Anastomotic PSV', '320 cm/s (>200–250 cm/s threshold)', '<180 cm/s', 'Critical'],
          ['Distal intrarenal waveform', 'Damped parvus-tardus (RI 0.44, prolonged acceleration >0.10s)', 'RI 0.60–0.75', 'Critical'],
        ],
        'What is the diagnosis and definitive graft-saving intervention?',
        'Haemodynamically critical Transplant Renal Artery Stenosis (single-kidney Goldblatt model dependent on angiotensin II efferent tone) — withhold ramipril immediately and proceed to percutaneous transluminal renal angioplasty +/- stenting',
        'Unlike native atherosclerotic RAS (CORAL/ASTRAL), symptomatic single-allograft TRAS causing flash oedema, refractory HTN, or ACEi-induced AKI responds dramatically to endovascular angioplasty/stenting.',
        'tx_diag',
        'Iliac bruit + >30% Cr spike on ACEi + anastomotic PSV >250 cm/s + distal parvus-tardus (RI <0.50) = Transplant Renal Artery Stenosis; stop ACEi and perform endovascular angioplasty/stenting.'
      ),
      f4(
        'mech',
        'Post-Biopsy Intrarenal Arteriovenous Fistula (AVF) vs Pseudoaneurysm',
        '4 days after an ultrasound-guided allograft biopsy develops transient visible haematuria, mild creatinine rise (145 µmol/L), and a continuous machinery thrill; colour Doppler shows a focal mosaic "aliasing yin-yang/confetti" jet in the lower pole with a high-velocity, LOW-resistance arterial feeding waveform draining directly into an arterialised pulsatile intrarenal vein.',
        [
          ['Doppler signature', 'Focal turbulent colour mosaic + low-RI high-flow feeding artery + arterialised pulsatile draining vein', 'Absent', 'High'],
        ],
        'How are small asymptomatic vs large haemodynamically significant/bleeding post-biopsy intrarenal AV fistulae managed?',
        'Over 70% of small asymptomatic post-biopsy AVFs thrombose spontaneously under conservative Doppler surveillance; reserve super-selective coaxial microcoil transcatheter embolisation (sparing surrounding nephrons!) ONLY for persistent macroscopic haematuria, enlarging pseudoaneurysm, severe hypertension, or cortical steal graft dysfunction',
        'Avoid unnecessary coil embolisation (which infarcts downstream renal cortex) for small incidental post-biopsy AVFs, while promptly coil-embolising bleeding, enlarging pseudoaneurysms, or high-flow cortical-steal AVFs.',
        'tx_mech',
        'Small asymptomatic post-biopsy intrarenal AVFs (>70%) close spontaneously; use super-selective microcoil embolisation only for persistent haematuria, pseudoaneurysm, or cortical-steal dysfunction.'
      ),
      f4(
        'guide',
        'Acute Post-Biopsy Page Kidney — Subcapsular Haematoma Parenchymal Tamponade',
        '6 hours after allograft biopsy in an aspirin-exposed patient develops severe constant graft ache, abrupt oliguria, blood pressure surging from 128/76 to 188/110 mmHg, creatinine jumping from 115 to 260 µmol/L, and Doppler showing a tight crescentic 3.2 cm subcapsular haematoma flattening the cortex with ABSENT/REVERSED diastolic intrarenal arterial flow despite a patent main renal vein!',
        [
          ['Main renal vein Doppler', 'Patent (excludes renal vein thrombosis!)', 'Patent', 'Normal'],
          ['Intrarenal arterial RI', '1.0 / reversed diastolic flow under tight subcapsular haematoma', '0.60–0.75', 'Critical'],
        ],
        'What is this acute syndrome called, why is it far more dangerous in a transplanted kidney than a native kidney, and how is it treated?',
        'Acute Page Kidney (subcapsular haematoma tamponading renal cortical perfusion under an inelastic fibrotic capsule, triggering intense renin hypertension and acute ischaemic failure in a SOLITARY denervated allograft) — requires urgent surgical capsulotomy/haematoma evacuation to restore diastolic perfusion and save the graft',
        'Notice the classic exam twin: reversed diastolic intrarenal arterial flow occurs in BOTH acute renal vein thrombosis (vein occluded) AND acute Page kidney / severe extrinsic tamponade (vein patent, tight subcapsular haematoma)—urgent surgical decompression rescues the graft!',
        'tx_guide',
        'Tight subcapsular haematoma post-biopsy + severe hypertension + oliguric AKI + reversed diastolic flow with a PATENT renal vein = Acute Page Kidney; perform urgent surgical capsulotomy/evacuation.'
      ),
      f4(
        'comp',
        'Carbon Dioxide (CO2) Digital Subtraction Angiography to Avoid Contrast Nephropathy During TRAS Intervention',
        'with severe allograft dysfunction (eGFR 17 mL/min/1.73 m²) and critical anastomotic TRAS on non-contrast MRA / Doppler is brought to interventional radiology for iliac/transplant angioplasty.',
        [
          ['Allograft eGFR', '17 mL/min/1.73 m² (pelvic extraperitoneal iliac graft)', 'Severe impairment', 'Critical'],
        ],
        'Which intravascular negative-contrast medium allows zero-nephrotoxicity iliac-to-transplant roadmapping below the diaphragm?',
        'Intravascular carbon dioxide (CO2) gas digital subtraction angiography (strictly restricted to sub-diaphragmatic arterial territories to avoid cerebral/coronary gas air-lock), supplemented if needed by ultra-low-volume diluted iso-osmolar iodixanol',
        'CO2 dissolves 20× faster than oxygen in blood and is exhaled harmlessly in a single pass through the lungs with zero renal toxicity, making it ideal for iliac/TRAS angiography below the diaphragm.',
        'tx_comp',
        'Sub-diaphragmatic CO2 angiography enables zero-nephrotoxicity roadmapping for iliac/transplant renal artery angioplasty in low-eGFR grafts.'
      ),
    ],
  },
  {
    code: 'tx_17',
    bucketId: 'kidney_transplantation',
    topic: 'Kidney transplantation',
    syndromeTitle: 'Pregnancy & Contraception in Female & Male Kidney Transplant Recipients — Mycophenolate Teratogenicity, 1-Year Timing & Pre-Eclampsia Surveillance',
    guidelineIds: ['kdigo_tx_2009', 'erbp_descartes_transplant_2022'],
    sexBias: 'F',
    pathophysiology:
      'Successful kidney transplantation restores hypothalamic-pituitary-gonadal pulsatile GnRH/LH secretion and ovulation within weeks-to-months; however, mycophenolate (MMF / enteric-coated mycophenolate sodium) and mTOR inhibitors are potent human teratogens.',
    kdigoRec:
      'Counsel fertile female recipients BEFORE transplantation; advise waiting ≥1 year post-transplant with stable creatinine (<130 µmol/L / <1.5 mg/dL), minimal proteinuria (<0.5 g/day), controlled BP, no rejection in the preceding year, and switching MMF to azathioprine ≥6 weeks BEFORE conception.',
    euroUsRec:
      'MHRA/EMA/AST confirm mycophenolate causes ~45% first-trimester miscarriage and ~23–27% congenital malformations (microtia/external auditory canal atresia, cleft lip/palate, conotruncal cardiac defects), whereas paternal MMF exposure shows NO increased congenital malformation rate in registry cohorts.',
    trialEvidence:
      ' Transplant Pregnancy Registry International (TPRI) & UKOSS show >75% live-birth rates in well-selected recipients on tacrolimus + azathioprine + prednisolone + low-dose aspirin (with ~25–30% pre-eclampsia risk).',
    facets: [
      f4(
        'diag',
        'Optimal Pre-Conception Criteria & Safe Immunosuppression Switch Before Pregnancy (KDIGO / AST)',
        'aged 30 who received a living-donor kidney 15 months ago (creatinine 92 µmol/L, uPCR 12 mg/mmol, BP 118/74 mmHg on amlodipine, zero rejection episodes, negative CMV/BK) maintains tacrolimus, MMF 750 mg BD, and prednisolone 5 mg, and plans pregnancy in 4 months.',
        [
          ['Graft stability', '15m post-tx, Cr 92 µmol/L (<132 ideal), uPCR 12 mg/mmol, zero rejection', 'Optimal', 'Normal'],
          ['Teratogens on chart', 'Mycophenolate mofetil (must stop ≥6 weeks pre-conception)', 'Teratogenic', 'Critical'],
        ],
        'What pre-conception medication modifications and obstetric prophylaxis are required?',
        'Switch mycophenolate mofetil to azathioprine ≥6 weeks BEFORE discontinuing contraception (observing graft stability and DSA after the switch), stop ACEi/ARB if taken, maintain tacrolimus + prednisolone (expecting 25–35% higher tacrolimus dose requirements in pregnancy due to CYP3A4 induction and haemodilution!), and start low-dose aspirin 75–150 mg from 12 weeks',
        'Tacrolimus, azathioprine, and prednisolone are safe throughout pregnancy and breastfeeding; mTOR inhibitors, MMF, valganciclovir, and ACEi/ARBs must be stopped pre-conception.',
        'tx_diag',
        'Before planned transplant pregnancy (≥1y post-tx, Cr <132 µmol/L, no recent rejection, minimal proteinuria): switch MMF to azathioprine ≥6 weeks pre-conception, maintain tacrolimus + azathioprine + prednisolone, and add low-dose aspirin at 12 weeks.'
      ),
      f4(
        'mech',
        'Mycophenolate Embryopathy Triad & Tacrolimus Whole-Blood Trough Pitfall in Pregnancy',
        'pregnant at 24 weeks gestation (switched pre-conception to tacrolimus + azathioprine + prednisolone; albumin 26 g/L, haemoglobin 96 g/L) has whole-blood tacrolimus trough fall from 6.5 to 3.6 µg/L; the registrar plans aggressive doubling of tacrolimus to push whole-blood trough to 8 µg/L.',
        [
          ['Maternal albumin & Hct', 'Albumin 26 g/L & Hct 0.29 (physiological haemodilution)', 'Low', 'Low'],
          ['Whole-blood tacrolimus C0', '3.6 µg/L (unbound active plasma fraction remains normal!)', 'Lower target in pregnancy', 'Low'],
        ],
        'Why does aggressive escalation of tacrolimus purely to chase pre-pregnancy whole-blood troughs cause maternal CNI nephrotoxicity and pre-eclampsia-like toxicity in the 2nd/3rd trimester?',
        'Over 98% of whole-blood tacrolimus is sequestered inside erythrocytes (FKBP12) and bound to plasma albumin; pregnancy anaemia (low Hct) and hypoalbuminaemia lower TOTAL whole-blood tacrolimus while the pharmacologically active UNBOUND plasma fraction stays normal — aggressive dose doubling causes severe unbound CNI toxicity!',
        'Subtle high-yield ESENeph pharmacology pearl ( Zheng/Hebert PK studies): while hepatic CYP3A4 increases modestly, low Hct + low albumin drops total whole-blood tacrolimus despite preserved unbound active drug; maintain gentle permissive troughs (~4–6 µg/L) unless true Hct/albumin-corrected decline occurs.',
        'tx_mech',
        'In 2nd/3rd trimester pregnancy, physiological anaemia and hypoalbuminaemia lower total whole-blood tacrolimus while unbound active tacrolimus remains normal—avoid toxic over-escalation!'
      ),
      f4(
        'guide',
        'Mode of Delivery & Anatomical Safety of Pelvic Iliac-Fossa Allografts During Vaginal Childbirth',
        'at 37 weeks gestation with a stable right iliac-fossa kidney allograft (creatinine 88 µmol/L, normotensive, cephalic fetal presentation, normal growth) is told by a junior doctor that she requires mandatory elective Caesarean section to avoid crushing the pelvic kidney during labour.',
        [
          ['Pelvic anatomy', 'Extraperitoneal iliac-fossa graft sits in the FALSE pelvis ABOVE the true pelvic brim / birth canal', 'Unobstructed', 'Normal'],
        ],
        'What do KDIGO, RCOG, and European transplant-obstetric guidelines recommend regarding mode of delivery?',
        'Vaginal delivery is the PREFERRED standard mode of delivery (an extraperitoneal iliac-fossa graft lies in the false pelvis laterally above the pelvic inlet and does NOT obstruct the birth canal or suffer mechanical labour crush); reserve Caesarean section strictly for standard obstetric indications, informing a transplant surgeon of graft/ureter location if C-section is needed',
        'Ironically, unindicated Caesarean section poses GREATER surgical risk of inadvertent transection of the anterior-medial transplant ureter overlying the bladder dome than normal vaginal delivery!',
        'tx_guide',
        'Vaginal delivery is preferred in kidney transplant recipients (iliac-fossa grafts sit in the false pelvis above the birth canal); reserve Caesarean section for obstetric indications only (with surgical care for the transplant ureter).'
      ),
      f4(
        'comp',
        'Contraceptive Safety & Breastfeeding on Tacrolimus + Azathioprine + Prednisolone',
        'aged 25 is 2 months post-kidney transplant on tacrolimus, MMF, and prednisolone with well-controlled blood pressure (122/76 mmHg, no antiphospholipid/VTE history) requesting highly effective long-acting reversible contraception, and asks whether breastfeeding is allowed later on tacrolimus + azathioprine.',
        [
          ['Contraceptive efficacy goal', '<1% annual failure rate required while on teratogenic MMF', 'LARC preferred', 'Normal'],
        ],
        'Are intrauterine devices (levonorgestrel IUS / copper IUD) safe and effective in immunosuppressed transplant recipients, and is breastfeeding safe on tacrolimus + azathioprine?',
        'YES to both: levonorgestrel IUS, subdermal progestogen implants, and copper IUDs are safe and fully effective (immunosuppression neither reduces IUD efficacy nor increases pelvic inflammatory disease!), and breastfeeding is SAFE and encouraged on tacrolimus, ciclosporin, azathioprine, and prednisolone (<0.5% infant weight-adjusted breastmilk transfer; strictly avoid MMF and mTORi during lactation)',
        'Outdated myths claimed immunosuppression blocked copper IUD endometrial inflammation or caused PID; WHO/CDC Medical Eligibility Criteria classify levonorgestrel IUS and implants as Category 1–2 first-line LARC in stable solid-organ recipients, and TPRI confirms tacrolimus/azathioprine lactation safety.',
        'tx_comp',
        'Levonorgestrel IUS and subdermal implants are safe, highly effective first-line LARC on MMF (no excess PID or loss of efficacy), and breastfeeding is safe on tacrolimus + azathioprine + prednisolone.'
      ),
    ],
  },
  {
    code: 'tx_18',
    bucketId: 'kidney_transplantation',
    topic: 'Kidney transplantation',
    syndromeTitle: 'Combined / Multi-Organ Transplantation — Simultaneous Pancreas-Kidney (SPK) in Type 1 DM, Simultaneous Liver-Kidney (SLK Thresholds) & Primary Hyperoxaluria Type 1 (Lumasiran vs CLKT)',
    guidelineIds: ['kdigo_tx_2009', 'kdigo_dm_2022', 'erbp_descartes_transplant_2022'],
    pathophysiology:
      'Simultaneous Pancreas-Kidney (SPK) restores endogenous beta/alpha-cell euglycaemia and glucagon counter-regulation in insulin-deficient Type 1 diabetes; Simultaneous Liver-Kidney (SLK) addresses irreversible CKD or prolonged HRS-AKI alongside cirrhosis, and historically replaced hepatic AGT enzyme in PH1.',
    kdigoRec:
      'Refer young C-peptide-negative Type 1 diabetic ESKD patients (<50–55y without severe coronary disease) early for SPK or living-donor kidney followed by pancreas-after-kidney; apply UNOS/Eurotransplant SLK sustained-AKI/CKD thresholds so reversible HRS-AKI kidneys are not needlessly consumed.',
    euroUsRec:
      'ERKNet / OxalEurope 2023 guidelines transformed Primary Hyperoxaluria Type 1 (AGXT): RNAi glycolate-oxidase inhibition (lumasiran, ILLUMINATE-A/B/C) lowers hepatic oxalate synthesis by ~65–75%, enabling isolated kidney transplantation in pyridoxine-responsive or lumasiran-controlled patients where mandatory combined liver-kidney transplant was once universal!',
    trialEvidence:
      'Fioretto et al. (NEJM) proved normoglycaemia after pancreas transplantation actually REVERSES established diabetic glomerulopathy mesangial/GBM lesions after 10 years (not at 5 years!); ILLUMINATE-C proved lumasiran dramatically lowers plasma oxalate in PH1 dialysis/transplant patients.',
    facets: [
      f4(
        'diag',
        'Simultaneous Pancreas-Kidney (SPK) Enteric vs Bladder Exocrine Drainage Metabolic Complications',
        'with brittle Type 1 diabetes (undetectable C-peptide, hypoglycaemic unawareness) underwent SPK transplantation using historical/rescue bladder exocrine drainage (pancreaticoduodenocystostomy) rather than modern enteric drainage, and presents with dizziness, postural BP 92/58 mmHg, Na+ 133 mmol/L, K+ 4.8 mmol/L, Cl- 114 mmol/L, and serum bicarbonate 12 mmol/L.',
        [
          ['Serum bicarbonate', '12 mmol/L (severe normal-anion-gap hyperchloraemic acidosis)', '22–29', 'Critical'],
          ['Exocrine pancreatic drainage', 'Bladder exocrine drainage (wastes 1–2 L/d pancreatic NaHCO3- into urine!)', 'Enteric modern standard', 'High'],
        ],
        'Why does bladder-drained pancreas transplantation cause profound normal-anion-gap metabolic acidosis and volume depletion, and why is modern enteric drainage preferred?',
        'Exocrine pancreas secretes 1,000–2,000 mL/day of isotonic fluid containing 90–120 mmol/L sodium bicarbonate directly into the bladder (causing massive urinary NaHCO3- loss, chemical urethritis/cystitis, and reflux pancreatitis), requiring high-dose oral NaHCO3- or surgical enteric conversion (whereas modern enteric drainage reabsorbs pancreatic NaHCO3- physiologically)',
        'Classic ESENeph acid-base + transplant question: bladder-drained SPK causes severe normal-anion-gap hyperchloraemic acidosis + hypovolaemia + chemical haemorrhagic cystitis (and dropping urinary amylase signals pancreatic rejection!).',
        'tx_diag',
        'Bladder-drained SPK causes severe normal-anion-gap hyperchloraemic metabolic acidosis + volume depletion from massive urinary pancreatic NaHCO3- loss (modern SPK uses enteric drainage).'
      ),
      f4(
        'mech',
        'Time-Course for Histological Reversal of Diabetic Nephropathy After Pancreas Transplantation (Fioretto NEJM)',
        'with biopsy-proven diabetic glomerulosclerosis in native kidneys undergoes successful pancreas-alone transplantation restoring sustained HbA1c 36 mmol/mol (5.4%); native kidney biopsies are performed at baseline, 5 years, and 10 years.',
        [
          ['5-year native biopsy', 'Unchanged GBM thickening and mesangial expansion', 'Persistent', 'High'],
          ['10-year native biopsy', 'Marked regression of Kimmelstiel-Wilson mesangial matrix and GBM thickness!', 'Reversed', 'Normal'],
        ],
        'What landmark pathophysiological timeline did Fioretto et al. (NEJM) establish regarding structural regression of human diabetic nephropathy?',
        'Achieving complete normoglycaemia via pancreas transplantation CAN structurally remodel and regress established Kimmelstiel-Wilson mesangial expansion and GBM thickening, but extracellular matrix turnover requires >5 to 10 years (no regression seen at 5 years; dramatic regression at 10 years)',
        'One of nephrology’s most famous histological proof-of-concept studies: human diabetic glomerulosclerosis is reversible, taking a full decade of euglycaemia.',
        'tx_mech',
        'Fioretto et al. (NEJM) proved pancreas-transplant euglycaemia reverses established diabetic glomerulosclerosis on biopsy at 10 years (not yet visible at 5 years).'
      ),
      f4(
        'guide',
        'Simultaneous Liver-Kidney (SLK) Eligibility vs Isolated Liver Transplant in Hepatorenal Syndrome (UNOS / EASL Criteria)',
        'with decompensated alcohol-related cirrhosis (MELD 32) develops acute Type 1 hepatorenal syndrome (HRS-AKI) 9 days ago requiring CRRT for the past 6 days; pre-admission eGFR 3 months ago was 78 mL/min/1.73 m² with normal-sized non-proteinuric kidneys.',
        [
          ['Duration of AKI / dialysis', '9 days AKI / 6 days CRRT (<6 weeks threshold)', 'Short acute HRS-AKI', 'Normal'],
          ['Prior CKD status', 'Absent (baseline eGFR 78 mL/min/1.73 m²)', 'No CKD', 'Normal'],
        ],
        'Should this patient be listed for Simultaneous Liver-Kidney (SLK) transplantation or Isolated Liver Transplantation (with "Safety-Net" kidney priority)?',
        'List for ISOLATED Liver Transplantation (not SLK!), because short-duration HRS-AKI (<4–6 weeks without underlying CKD G3b+ <60 + <30 mL/min) recovers native renal function in >75–85% after liver transplantation; UNOS/European SLK criteria require either CKD (eGFR <60 for ≥90d with current ≤30–35), sustained AKI (dialysis/eGFR ≤25 for ≥6 weeks), or metabolic disease (PH1/aHUS), backed by a post-liver "Safety Net" priority window if native kidneys fail to recover at 60–365 days',
        'Preventing futile allocation of scarce donor kidneys to acute reversible HRS-AKI while providing a 60–365-day post-LT kidney "Safety Net" is the cornerstone of modern SLK policy.',
        'tx_guide',
        'Short-duration HRS-AKI (<6 weeks) without prior CKD requires ISOLATED Liver Transplant (native kidneys recover in ~80%); reserve SLK for sustained AKI ≥6 weeks, established CKD (≤30–35 mL/min), or metabolic liver-kidney disease.'
      ),
      f4(
        'comp',
        'Primary Hyperoxaluria Type 1 (AGXT) — Why Isolated Kidney Transplant Alone Without Oxalate Control Fails Immediately & Lumasiran Paradigm Shift',
        'aged 19 with undiagnosed ESKD (small nephrocalcinotic stone-forming kidneys) receives a standard isolated living-donor kidney without pre-transplant plasma oxalate screening; immediate graft function ceases on Day 4, and allograft biopsy under polarised light shows massive birefringent fan-shaped intratubular calcium oxalate crystals destroying all tubules.',
        [
          ['Polarised light biopsy', 'Massive birefringent fan/rosette intratubular calcium oxalate crystals', 'Absent', 'Critical'],
          ['Genetics', 'Biallelic AGXT deficiency (Primary Hyperoxaluria Type 1)', 'Hepatic overproduction', 'Critical'],
        ],
        'Why did the new kidney fail within 4 days, and how do OxalEurope/ERKNet 2023 guidelines prevent this catastrophe?',
        'Uncontrolled hepatic glyoxylate-to-oxalate overproduction PLUS mobilisation of massive systemic bone oxalate stores floods the newly functioning kidney with hyperoxaluria; historically PH1 required combined/sequential liver-kidney transplant (+ intensive daily peri-op HD + pyridoxine in G170R mutants), whereas modern RNAi glycolate-oxidase knockdown (lumasiran / nedosiran) + intensive peri-op HD lowers plasma oxalate to permit liver-sparing isolated kidney transplantation in selected responsive patients',
        'Never transplant "ESKD with bilateral nephrocalcinosis/childhood stones" without excluding PH1/2/3 via genetics/plasma oxalate!',
        'tx_comp',
        'Never perform unprepared isolated kidney transplant in Primary Hyperoxaluria Type 1 (massive bone/hepatic oxalate surge destroys the graft in days via birefringent crystals); use high-dose pyridoxine (if G170R), RNAi lumasiran (ILLUMINATE-C), intensive peri-op HD, and/or liver-kidney transplant.'
      ),
    ],
  },
  {
    code: 'tx_19',
    bucketId: 'kidney_transplantation',
    topic: 'Kidney transplantation',
    syndromeTitle: 'Urological & Lower Urinary Tract Recipients — Neurogenic Bladder, Augmentation Cystoplasty / Ileal Conduit, Vesicoureteric Reflux & Native Nephrectomy Indications',
    guidelineIds: ['kdigo_tx_2009', 'erbp_descartes_transplant_2022'],
    pathophysiology:
      'High-pressure low-compliance neurogenic or posterior-urethral-valve ("valve bladder") bladders rapidly destroy a transplanted kidney via obstructive/reflux nephropathy unless safe low-pressure storage (<30–40 cmH2O) and clean intermittent self-catheterisation (CISC) or urinary diversion are established PRE-transplant.',
    kdigoRec:
      'Perform formal videourodynamics before transplant listing in any patient with spina bifida, posterior urethral valves, neurogenic bladder, or unexplained reflux nephropathy; reserve pre-transplant native nephrectomy strictly for specific anatomical/infectious/oncological indications.',
    euroUsRec:
      'Recognise metabolic hyperchloraemic acidosis and positive chronic bacteriuria (do NOT treat asymptomatic bacteriuria!) in recipients draining into an ileocystoplasty or Bricker ileal conduit.',
    trialEvidence:
      'Pediatric and adult posterior urethral valve / spina bifida transplant cohorts prove 10-year graft survival EQUALS standard non-urological recipients when compliant CISC/augmentation bladder pressures are secured pre-transplant.',
    facets: [
      f4(
        'diag',
        'Strict Clinical Indications for Pre-Transplant Native Nephrectomy (Especially in ADPKD)',
        'aged 51 with ADPKD (eGFR 11 mL/min/1.73 m²) is evaluated for pre-emptive living-donor kidney transplantation; the right kidney extends 2 cm below the iliac crest preventing pelvic vascular anastomosis space, and the patient has had two infected cyst hospitalizations.',
        [
          ['Physical / CT exam', 'Massive polycystic kidney obliterating iliac-fossa pelvic surgical domain + recurrent cyst sepsis', 'Space-occupying', 'High'],
        ],
        'Should routine bilateral native nephrectomy be performed in all ADPKD transplant candidates, and what are the valid indications here?',
        'Routine prophylactic native nephrectomy is CONTRAINDICATED (destroys residual urine output, endogenous EPO, and causes blood-transfusion HLA sensitisation); perform unilateral/staged native nephrectomy ONLY for specific indications: lack of iliac surgical space for graft placement, recurrent refractory cyst infection/bleeding, Staghorn infected calculi, massive intractable nephrotic protein loss, or suspected RCC',
        'Even in ADPKD, ~75–80% do NOT need native nephrectomy, and native polycystic kidneys shrink voluntarily by ~30–40% in volume within 1–3 years AFTER successful transplantation once uraemic growth stimuli resolve!',
        'tx_diag',
        'Avoid routine pre-transplant native nephrectomy (loses RKF/EPO and sensitises via transfusions); restrict strictly to insufficient pelvic space in giant ADPKD, refractory cyst/staghorn infection, intractable cyst haemorrhage, suspected cancer, or uncontrollable proteinuria.'
      ),
      f4(
        'mech',
        'Videourodynamic Assessment & Clean Intermittent Self-Catheterisation (CISC) Safety in "Valve Bladder"',
        'aged 21 with ESKD secondary to infant posterior urethral valves (ablated at birth) has persistent nocturnal incontinence and post-void residual 280 mL; videourodynamics demonstrate a small, poorly compliant high-pressure hypertonic bladder (detrusor storage pressure 55 cmH2O at 200 mL).',
        [
          ['Detrusor storage pressure', '55 cmH2O (>40 cmH2O damages upper tracts/allograft!)', '<25–30 cmH2O', 'Critical'],
        ],
        'What bladder rehabilitation is mandatory BEFORE implanting a kidney allograft, and is CISC safe under transplant immunosuppression?',
        'Reduce intravesical storage pressure <30 cmH2O BEFORE transplant using antimuscarinics/mirabegron, intradetrusor botulinum toxin, or enterocystoplasty coupled with Clean Intermittent Self-Catheterisation (CISC) — CISC is completely SAFE under immunosuppression (increases harmless asymptomatic bacteriuria, NOT graft loss!)',
        'Implanting a kidney into an unaddressed >40 cmH2O "valve bladder" rapidly destroys the graft via high-pressure hydronephrosis; CISC achieves 10-year graft survival matching normal bladders.',
        'tx_mech',
        'Rehabilitate high-pressure neurogenic/"valve" bladders (<30 cmH2O via antimuscarinics + CISC or augmentation) BEFORE kidney transplant; CISC is safe under immunosuppression.'
      ),
      f4(
        'guide',
        'Metabolic Acidosis & Mucus/Bacteriuria in Ileal Augmentation Cystoplasty / Ileal Conduit Transplant Recipients',
        'with spina bifida and an ileal augmentation cystoplasty received a deceased-donor kidney 8 months ago (creatinine 118 µmol/L, afebrile, asymptomatic); clinic results show Na+ 138, K+ 4.4, Cl- 113, HCO3- 15 mmol/L, mucoid urine, and >10⁵ Klebsiella on routine culture.',
        [
          ['Acid-base profile', 'Hyperchloraemic normal-anion-gap metabolic acidosis (HCO3- 15, Cl- 113)', 'HCO3- 22–29', 'High'],
          ['Urine culture', 'Chronic asymptomatic conduit/ileocystoplasty colonisation', 'Expected >80%', 'Normal'],
        ],
        'Why do ileal urinary diversions cause hyperchloraemic metabolic acidosis, and should the asymptomatic Klebsiella be treated with antibiotics?',
        'Ileal mucosa exposed to urine absorbs ammonium (NH4+) and chloride in exchange for secreted bicarbonate via Cl-/HCO3- antiporters — prescribe chronic oral sodium bicarbonate supplementation and regular bladder washouts/CISC for mucus (prevents struvite stones/perforation), while NEVER treating chronic asymptomatic conduit/cystoplasty bacteriuria!',
        'Note the regional GI mucosal contrast: stomach gastrocystoplasty loses HCl (hypochloraemic alkalosis), ileum/colon cystoplasty absorbs NH4Cl (hyperchloraemic NAGMA), and bladder-drained pancreas loses NaHCO3- (hyperchloraemic NAGMA).',
        'tx_guide',
        'Ileal conduits and ileocystoplasties absorb urinary NH4Cl causing hyperchloraemic normal-anion-gap acidosis (treat with oral NaHCO3-) and harbour benign chronic bacteriuria (do NOT treat unless febrile urosepsis).'
      ),
      f4(
        'comp',
        'Routine Prophylactic Ureteric JJ Stent Placement at Kidney Transplant (PLEIADES / Cochrane Evidence) & Forgotten-Stent Hazard',
        'undergoes extraperitoneal Lich-Gregoir ureteroneocystostomy over a 5-Fr double-J ureteric stent at deceased-donor kidney transplantation; at Month 5, the patient misses urology clinic and presents with dysuria, microscopic haematuria, BK viraemia (42,000 copies/mL), and hydronephrosis.',
        [
          ['Retained JJ stent duration', '5 months (target removal: Weeks 2–6!)', '≤4–6 weeks', 'Critical'],
        ],
        'Why do transplant centres place prophylactic ureteric JJ stents routinely, and what 3 complications follow delayed (>6-week) stent removal?',
        'Prophylactic JJ stenting slashes major early urological complications (urine leak and ureteric stricture) from ~7–9% down to ~1.5% (Cochrane 1A), BUT retaining stents >4–6 weeks increases bacterial UTIs, independently amplifies BK polyomavirus nephropathy ~3–4-fold via urothelial replication injury, and risks calcific stent encrustation/obstruction!',
        'Track every transplant JJ stent on a mandatory removal registry targeting cystoscopic/magnetic extraction at 2–4 (max 6) weeks post-transplant.',
        'tx_comp',
        'Routine transplant ureteric JJ stents cut early leaks/strictures from ~8% to ~1.5%, but must be removed within 2–6 weeks to avoid UTIs, encrustation, and 3× higher BKPyVAN risk.'
      ),
    ],
  },
  {
    code: 'tx_20',
    bucketId: 'kidney_transplantation',
    topic: 'Kidney transplantation',
    syndromeTitle: 'Viral Hepatitis (HBV Reactivation, HCV) & HIV-Positive Kidney Transplantation (HOPE Act / Integrase Inhibitor Drug Interactions)',
    guidelineIds: ['kdigo_tx_2009', 'erbp_descartes_transplant_2022'],
    pathophysiology:
      'Immunosuppression (especially anti-CD20 rituximab, rATG, and high-dose steroids) reactivates covalently closed circular HBV DNA (cccDNA) in hepatocytes even in HBsAg-negative / anti-HBc-positive ("resolved") recipients or organs; in HIV+ recipients, protease-inhibitor cobicistat/ritonavir boosters cause catastrophic tacrolimus toxicity.',
    kdigoRec:
      'Screen ALL donors and recipients for HBsAg, anti-HBc, and anti-HBs; prescribe entecavir or tenofovir alafenamide (TAF, avoiding nephrotoxic TDF!) in HBsAg+ recipients, and give antiviral prophylaxis (or close HBV DNA monitoring) when HBsAg-negative/anti-HBc+ recipients receive rituximab/rATG.',
    euroUsRec:
      'HIV-positive ESKD patients with undetectable HIV RNA (<50 copies/mL), CD4+ count ≥200 cells/µL, and no active opportunistic infection achieve graft and patient survival matching HIV-negative cohorts when switched BEFORE transplant off ritonavir/cobicistat boosters onto unboosted integrase strand transfer inhibitors (bictegravir/dolutegravir).',
    trialEvidence:
      'Stock et al. (NEJM) & Muller et al. (NEJM HIV+ to HIV+ kidney transplantation, Oct 2024 Phase 3 observational trial) confirmed non-inferior safety and survival of HIV+ donor-to-HIV+ recipient kidney transplantation using integrase-based ART.',
    facets: [
      f4(
        'diag',
        'Catastrophic Ritonavir / Cobicistat Boosted Antiretroviral Interaction with Tacrolimus vs Dolutegravir Safety',
        'with well-controlled HIV (CD4 540 cells/µL, HIV RNA <20 copies/mL) maintained on darunavir/cobicistat + TAF/emtricitabine is evaluated for kidney transplant listing.',
        [
          ['Current ART', 'Darunavir boosted with cobicistat (potent irreversible CYP3A4 + P-gp inhibitor)', 'Extreme CNI interaction', 'Critical'],
          ['Target pre-tx switch', 'Unboosted integrase inhibitor (dolutegravir or raltegravir/bictegravir)', 'Zero CYP3A4 inhibition', 'Normal'],
        ],
        'What essential antiretroviral switch should be coordinated with HIV medicine BEFORE kidney transplantation, and what innocent creatinine quirk accompanies dolutegravir/bictegravir?',
        'Switch off ritonavir- or cobicistat-boosted protease/elvitegravir regimens onto an unboosted integrase inhibitor regimen (e.g. dolutegravir or bictegravir; cobicistat/ritonavir spikes tacrolimus exposure 20-to-50-fold requiring 0.5 mg once EVERY 7 days!), noting that dolutegravir/bictegravir benignly inhibit tubular OCT2/MATE1 raising serum creatinine by ~10–15 µmol/L without altering true GFR',
        'Unboosted integrase inhibitors completely eliminate dangerous CNI pharmacokinetic chaos AND markedly lowered the high acute rejection rates seen in early protease-inhibitor HIV transplant cohorts!',
        'tx_diag',
        'Switch HIV+ transplant candidates BEFORE surgery off ritonavir/cobicistat boosters onto unboosted integrase inhibitors (dolutegravir/bictegravir, noting their benign 10–15 µmol/L OCT2 creatinine rise).'
      ),
      f4(
        'mech',
        'Reverse Seroconversion (HBV Reactivation) After Rituximab in HBsAg-Negative, Anti-HBc-Positive Recipients',
        'who is HBsAg-negative, anti-HBc IgG-positive, and anti-HBs-negative receives intravenous rituximab + plasmapheresis for antibody-mediated rejection WITHOUT antiviral prophylaxis, and 5 months later develops jaundice, ALT 1,450 U/L, INR 1.9, reappearance of HBsAg, and HBV DNA 8 × 10⁷ IU/mL.',
        [
          ['Baseline HBV serology', 'HBsAg(-) / anti-HBc(+) ("resolved/occult cccDNA")', 'Reactivation risk', 'High'],
          ['Trigger', 'Anti-CD20 rituximab B-cell depletion (reverses HBsAg within 3–12m)', 'High risk (>10%)', 'Critical'],
        ],
        'What caused fulminant hepatitis here, and which nucleotide/nucleoside analogue protects kidney allograft tubules?',
        'Rituximab-induced HBV reactivation ("reverse seroconversion" from persistent intrahepatic cccDNA) — prevented and treated with oral entecavir or tenofovir alafenamide (TAF), strictly preferring entecavir/TAF over tenofovir disoproxil fumarate (TDF, which causes proximal tubular Fanconi syndrome and ATN in allografts)',
        'Intrahepatic cccDNA is never eradicated after resolved HBV; anti-CD20 rituximab carries high reactivation risk for up to 12–18 months after the last infusion—prophylax with entecavir (renal-dose-adjusted, zero nephrotoxicity) or TAF.',
        'tx_mech',
        'HBsAg-negative / anti-HBc-positive recipients receiving rituximab require antiviral HBV prophylaxis (entecavir or TAF for ≥12–18m post-rituximab; avoid Fanconi-inducing TDF).'
      ),
      f4(
        'guide',
        'Allocating Anti-HBc-Positive (HBsAg-Negative) Donor Kidneys Safely',
        'vaccinated recipient (HBsAg-negative, anti-HBc-negative, protective anti-HBs titre 185 IU/L) is offered a standard deceased-donor kidney from an HBsAg-negative, anti-HBc-positive, HBV-DNA-negative donor.',
        [
          ['Donor HBV status', 'HBsAg(-) / anti-HBc(+) / HBV DNA(-)', 'Minimal non-liver transmission (<1–2%)', 'Normal'],
          ['Recipient immunity', 'Vaccinated with anti-HBs 185 IU/L (≥10–100 IU/L protective)', 'Immune', 'Normal'],
        ],
        'Unlike liver transplantation (>70% de novo HBV from anti-HBc+ livers!), what is the transmission risk from an HBsAg(-)/anti-HBc(+) KIDNEY into a vaccinated anti-HBs(+) recipient?',
        'Extremely low (<0.5–1% because HBV cccDNA resides inside hepatocytes, not renal parenchyma!); transplantation proceeds safely without lifelong entecavir when recipient anti-HBs is ≥10–100 IU/L (using either 6–12m lamivudine/entecavir prophylaxis OR serial HBsAg/HBV-DNA monitoring if recipient is unvaccinated/anti-HBs <10 IU/L)',
        'Key organ-specific exam distinction: anti-HBc+ LIVERS carry massive intrahepatic cccDNA (~75% transmission requiring lifelong NUC), whereas anti-HBc+ KIDNEYS carry negligible virus (<1% risk, completely protected by recipient anti-HBs ≥10 IU/L).',
        'tx_guide',
        'HBsAg(-)/anti-HBc(+) KIDNEYS carry <1% HBV transmission risk (unlike livers!) and can be safely transplanted into vaccinated anti-HBs ≥10 IU/L recipients.'
      ),
      f4(
        'comp',
        'Fibrosing Cholestatic Hepatitis & Cryoglobulinaemic MPGN in Untreated Viral Hepatitis Allografts',
        'historically transplanted with untreated HBsAg+ or HCV+ viraemia under intense rATG + steroid immunosuppression develops rapidly progressive conjugated hyperbilirubinaemia (bilirubin 340 µmol/L), mildly elevated transaminases, massive viral load (>10⁸ IU/mL), and hepatocyte ballooning without inflammation on liver biopsy.',
        [
          ['Liver pathology', 'Periportal fibrosis, cholestasis, hepatocyte ballooning, minimal lymphocytic infiltrate, massive viral antigen load', 'Direct viral cytopathy', 'Critical'],
        ],
        'What rare fulminant viral syndrome is caused by unchecked direct HBV/HCV cytopathic replication under heavy T-cell suppression?',
        'Fibrosing cholestatic hepatitis — an acute, rapidly fatal direct cytopathic viral hepatopathy rescued ONLY by immediate potent direct-acting antiviral therapy (entecavir/TAF for HBV; pan-genotypic DAAs for HCV) alongside immunosuppression reduction',
        'Whereas normal viral hepatitis injury is immune-mediated, fibrosing cholestatic hepatitis under heavy immunosuppression reflects direct cytotoxic viral overload of hepatocytes—now nearly eliminated by universal DAAs and entecavir/TAF.',
        'tx_comp',
        'Rapidly progressive jaundice with massive HBV/HCV viral load and minimal hepatic inflammation post-transplant = fibrosing cholestatic hepatitis; start immediate entecavir/TAF or pan-genotypic DAAs.'
      ),
    ],
  },
  {
    code: 'tx_21',
    bucketId: 'kidney_transplantation',
    topic: 'Kidney transplantation',
    syndromeTitle: 'Neurological & Gastrointestinal Complications in Kidney Transplant Recipients — PRES, JC Virus PML, Cryptococcal Meningitis & MMF Colitis vs CMV',
    guidelineIds: ['kdigo_tx_2009'],
    pathophysiology:
      'Tacrolimus/ciclosporin blood-brain barrier endothelial dysfunction causes Posterior Reversible Encephalopathy Syndrome (PRES); profound cellular immunosuppression reactivates neurotropic JC polyomavirus (PML) or Cryptococcus neoformans; mycophenolic acid acyl-glucuronide causes enterocyte apoptosis mimicking IBD/GVHD.',
    kdigoRec:
      'Perform urgent MRI brain (FLAIR/DWI) + lumbar puncture (measuring CSF opening pressure, cryptococcal antigen CrAg, HSV/VZV/CMV/EBV/JC virus PCR) for any unexplained subacute headache, seizure, or focal CNS deficit in a transplant recipient.',
    euroUsRec:
      'Differentiate CMV enterocolitis, Clostridioides difficile, norovirus/cryptosporidiosis/microsporidiosis, and MMF-induced apoptotic enterocolitis before stopping mycophenolate empirically (which risks dnDSA!).',
    trialEvidence:
      'ACT HIV/transplant cryptococcal studies demonstrate induction liposomal amphotericin B + 5-flucytosine (renal-adjusted, avoiding nephrotoxic deoxycholate amphotericin!) plus serial therapeutic lumbar punctures for CSF opening pressure >25 cmH2O halves mortality.',
    facets: [
      f4(
        'diag',
        'Calcineurin-Inhibitor Posterior Reversible Encephalopathy Syndrome (PRES)',
        'on Day 16 post-transplant (BP 184/108 mmHg, Mg2+ 0.52 mmol/L, tacrolimus trough 16.8 µg/L) develops severe occipital headache, cortical blindness, confusion, and a generalised tonic-clonic seizure; brain MRI FLAIR shows symmetrical parieto-occipital subcortical vasogenic oedema WITHOUT restricted diffusion on ADC.',
        [
          ['MRI Brain FLAIR / DWI', 'Bilateral parieto-occipital vasogenic oedema (normal/elevated ADC, not cytotoxic infarct)', 'Clear', 'Critical'],
          ['Precipitants', 'Acute tacrolimus toxicity + hypertension + hypomagnesaemia', 'Reversible', 'Critical'],
        ],
        'What is the diagnosis and immediate management?',
        'Calcineurin-inhibitor-associated Posterior Reversible Encephalopathy Syndrome (PRES) — temporarily hold/lower tacrolimus, control blood pressure smoothly (~20–25% MAP reduction), replete intravenous magnesium, and administer non-enzyme-inducing antiseizure therapy (levetiracetam, avoiding phenytoin/carbamazepine CYP3A4 induction!)',
        'Critical epilepsy drug rule in transplant: use levetiracetam (non-CYP3A4), NEVER phenytoin, carbamazepine, or phenobarbital, which potently induce CYP3A4 and crash tacrolimus/steroid levels to zero causing acute rejection!',
        'tx_diag',
        'Headache + cortical visual loss + seizures + parieto-occipital FLAIR vasogenic oedema on CNI = PRES; hold/reduce CNI, control BP, replete Mg2+, and use levetiracetam (NEVER CYP3A4-inducing phenytoin/carbamazepine!).'
      ),
      f4(
        'mech',
        'Chronic Watery Diarrhoea Post-Transplant — Norovirus, Tacrolimus Spike Phenomenon & MMF Apoptotic Colitis',
        '2 years post-transplant develops chronic profuse watery non-bloody diarrhoea (6 stools/day for 5 weeks, negative C. difficile and negative mucosal CMV IHC); unexpectedly, 12-hour tacrolimus trough JUMPS from 6.1 to 17.4 µg/L despite zero dose change!',
        [
          ['Paradoxical lab clue', 'Severe diarrhoea causing a 3-fold SURGE (not drop!) in whole-blood tacrolimus trough', '6.1 → 17.4 µg/L', 'Critical'],
        ],
        'Why does acute/chronic infectious or MMF enteritis paradoxically SPIKE blood tacrolimus troughs 2-to-3-fold, and what common viral/histological causes drive chronic post-transplant diarrhoea?',
        'Enterocyte shedding destroys intestinal brush-border P-glycoprotein efflux pumps and enterocyte CYP3A4 enzymes (which normally pump out/metabolise ~70% of oral tacrolimus) while rapid transit delivers tacrolimus distally where P-gp is sparse — drastically INCREASING oral tacrolimus bioavailability! Common culprits after excluding C. diff/CMV/Cryptosporidium are chronic Norovirus (requires stool PCR) and MMF colitis (prominent crypt epithelial cell apoptosis resembling GVHD on biopsy)',
        'Counter-intuitive clinical gem tested every year: whereas vomiting lowers tacrolimus, diarrhoeal enteritis (norovirus, rotavirus, C. diff, MMF) DOUBLES OR TRIPLES tacrolimus levels via loss of intestinal P-gp/CYP3A4!',
        'tx_mech',
        'Diarrhoea in transplant patients PARADOXICALLY SPIKES tacrolimus levels 2–3× by stripping intestinal P-gp efflux and CYP3A4; check trough urgently, send stool PCR for chronic Norovirus/Cryptosporidium, and note crypt apoptosis = MMF colitis.'
      ),
      f4(
        'guide',
        'Cryptococcus neoformans Meningitis — Liposomal Amphotericin + Flucytosine, CSF Pressure & Tacrolimus/Fluconazole Interaction',
        'at Month 14 post-transplant presents with 3 weeks of insidious frontal headache, mild photophobia, no neck stiffness, fever 37.9°C, umbilical skin papules, CSF opening pressure 34 cmH2O, lymphocytic CSF pleocytosis, and strongly positive serum/CSF cryptococcal antigen (CrAg 1:1,024).',
        [
          ['CSF opening pressure', '34 cmH2O (>25 cmH2O causes blindness/herniation)', '10–20 cmH2O', 'Critical'],
          ['Induction antifungal choice', 'Liposomal amphotericin B + renal-adjusted 5-flucytosine × ≥2 weeks → fluconazole consolidation', 'Avoid deoxycholate amphotericin!', 'Normal'],
        ],
        'What three transplant-specific management priorities save life, sight, and allograft in cryptococcal meningitis?',
        '(1) Induce with LIPOSOMAL amphotericin B + renal-adjusted flucytosine (avoiding conventional amphotericin deoxycholate nephrotoxicity); (2) Perform repeated therapeutic lumbar punctures whenever CSF opening pressure is ≥25 cmH2O; (3) Step down immunosuppression GRADUALLY (abrupt cessation triggers lethal CNS Immune Reconstitution Inflammatory Syndrome [IRIS]!), and cut tacrolimus dose by ~50–60% when transitioning to CYP3A4-inhibiting fluconazole consolidation',
        'Abruptly stopping tacrolimus during CNS cryptococcosis triggers devastating CNS IRIS cerebral oedema (more calcineurin-protective anti-cryptococcal synergy is also lost); taper MMF first, drain CSF pressure serially, and halve tacrolimus when starting fluconazole.',
        'tx_guide',
        'Cryptococcal meningitis post-transplant: liposomal amphotericin B + renal-adjusted flucytosine, serial LPs for CSF pressure ≥25 cmH2O, GRADUAL immunosuppression reduction (avoid CNS IRIS!), and 50% tacrolimus cut upon starting fluconazole.'
      ),
      f4(
        'comp',
        'JC Polyomavirus Progressive Multifocal Leukoencephalopathy (PML) vs CNS PTLD on Brain MRI',
        '3 years post-transplant on heavy immunosuppression develops subacute progressive hemiparesis, homonymous hemianopia, and cognitive decline WITHOUT headache or fever; brain MRI shows asymmetric non-enhancing, non-mass-effect subcortical white-matter demyelinating T2/FLAIR hyperintensities respecting U-fibres, with positive CSF JC virus PCR.',
        [
          ['MRI contrast & mass effect', 'Non-enhancing white-matter demyelination WITHOUT mass effect (vs ring-enhancing mass-effect CNS PTLD/Toxoplasma/Nocardia)', 'PML classic', 'Critical'],
          ['CSF PCR', 'JC polyomavirus DNA positive', 'Negative', 'Critical'],
        ],
        'How does MRI distinguish PML from CNS PTLD/Nocardia/Toxoplasmosis, and what is the only disease-halting intervention?',
        'PML produces asymmetric NON-enhancing subcortical white-matter demyelination WITHOUT mass effect or oedema (whereas CNS PTLD, Nocardia, and Toxoplasma form ring-enhancing lesions WITH oedema/mass effect) — prompt substantial reduction/cessation of antimetabolite/CNI immunosuppression to restore anti-JC T-cell immunity is the only intervention capable of arresting progression',
        'Oligodendrocyte lysis by reactivated JC virus has no direct antiviral cure; restoring host T-cell immunity saves patient survival even at the cost of allograft rejection.',
        'tx_comp',
        'Asymmetric non-enhancing white-matter lesions WITHOUT mass effect + CSF JC virus PCR = PML (vs ring-enhancing CNS PTLD/Nocardia/Toxoplasma); reduce immunosuppression urgently to save life.'
      ),
    ],
  },
  {
    code: 'tx_22',
    bucketId: 'kidney_transplantation',
    topic: 'Kidney transplantation',
    syndromeTitle: 'De Novo Post-Transplant Glomerular Diseases — De Novo Membranous Nephropathy, Collapsing APOL1/Viral Glomerulopathy & Monoclonal Gammopathy (PGNMID)',
    guidelineIds: ['kdigo_gd_2021', 'kdigo_tx_2009'],
    pathophysiology:
      'Not all post-transplant glomerular disease is recurrent: de novo Membranous Nephropathy (often PLA2R-NEGATIVE alloimmune podocyte injury allied to DSA/ABMR), donor-APOL1 collapsing glomerulopathy (triggered by CMV/parvovirus B19/COVID-19 interferon surge), and rapidly recurring PGNMID occur distinctly.',
    kdigoRec:
      'Compare allograft biopsy histology and immunofluorescence (IgG subclass IgG1/IgG3 vs IgG4, PLA2R, C4d, kappa/lambda light-chain restriction) directly against native kidney biopsy records before labelling glomerular lesions "recurrent" vs "de novo".',
    euroUsRec:
      'Always perform pronase-digested paraffin immunofluorescence when routine frozen IF appears negative in mysterious early post-transplant proliferative/membranoproliferative glomerulonephritis to unmask monoclonal IgG3-kappa PGNMID.',
    trialEvidence:
      'Batal/Debiec studies showed recurrent MN is typically IgG4-dominant and PLA2R-positive (~70%), whereas de novo post-transplant MN is predominantly IgG1-dominant, PLA2R-negative, and tightly associated with concurrent chronic ABMR.',
    facets: [
      f4(
        'diag',
        'Distinguishing Recurrent Membranous Nephropathy from De Novo Allograft Membranous Nephropathy',
        'whose native ESKD was proven autosomal dominant polycystic kidney disease develops nephrotic proteinuria (uPCR 460 mg/mmol) 4 years post-transplant alongside de novo anti-HLA-DQ DSA; biopsy reveals subepithelial IgG1-dominant spikes, NEGATIVE glomerular PLA2R staining, and peritubular capillaritis (ptc2, C4d+).',
        [
          ['Native disease', 'ADPKD (proves de novo glomerular origin)', 'Non-glomerular', 'Normal'],
          ['IgG subclass & PLA2R', 'IgG1-dominant / PLA2R-negative (with concurrent C4d+ ABMR)', 'IgG4+/PLA2R+ in recurrent primary MN', 'High'],
        ],
        'How does de novo post-transplant membranous nephropathy differ immunopathologically from recurrent primary membranous nephropathy?',
        'Recurrent primary MN occurs early-to-mid post-transplant with IgG4-predominance and ~70–80% PLA2R positivity (responding well to rituximab), whereas de novo MN arises late in non-MN native diseases with IgG1-dominance, negative PLA2R, and strong association with antibody-mediated rejection / HCV',
        'Classic renal-pathology transplant board distinction: IgG4+ PLA2R+ = recurrent primary MN; IgG1+ PLA2R- + ptc/C4d = alloimmune de novo MN.',
        'tx_diag',
        'Recurrent primary MN is IgG4-dominant and PLA2R-positive (~70–80%, rituximab-responsive), whereas de novo post-transplant MN is IgG1-dominant, PLA2R-negative, and linked to ABMR or HCV.'
      ),
      f4(
        'mech',
        'Donor APOL1 Two-Risk-Allele Collapsing Glomerulopathy Triggered by Viral Interferon Surge',
        'recipient of European ancestry (APOL1 G0/G0) receives a deceased-donor kidney from a donor homozygous for APOL1 G1/G1; 6 months post-transplant during primary CMV viraemia, acute AKI (Cr 380 µmol/L) and massive proteinuria (11 g/day) erupt, with biopsy showing glomerular tuft collapse and visceral epithelial hyperplasia ("pseudocrescents").',
        [
          ['Recipient vs Donor APOL1', 'Recipient G0/G0 / Donor kidney G1/G1', 'Kidney-autonomous risk!', 'Critical'],
          ['Second hit', 'High-interferon viral viraemia (CMV / Parvovirus B19 / BK / SARS-CoV-2)', 'APOL1 transcriptional upregulation', 'Critical'],
        ],
        'Why did collapsing FSGS develop in an APOL1 G0/G0 recipient, and what triggered it?',
        'APOL1 nephropathy risk travels with the DONOR KIDNEY podocyte genotype (not circulating recipient APOL1!), where a "second hit" type-I/gamma interferon surge (CMV, Parvovirus B19, HIV, COVID-19, or therapeutic interferon) massively upregulates podocyte APOL1 cation-pore cytotoxicity causing de novo collapsing glomerulopathy',
        'Transplant studies conclusively proved circulating plasma APOL1 is harmless whereas intrinsic DONOR podocyte G1/G2 expression causes collapsing FSGS upon viral interferon induction.',
        'tx_mech',
        'De novo collapsing glomerulopathy in an allograft is driven by DONOR (not recipient) 2-risk-allele APOL1 genotype triggered by a viral interferon surge (CMV, Parvovirus B19, SARS-CoV-2).'
      ),
      f4(
        'guide',
        'Parvovirus B19 Pure Red Cell Aplasia & Collapsing Glomerulopathy Post-Transplant',
        'at Month 2 post-transplant (rATG induction) presents with severe normocytic anaemia (Hb 54 g/L), virtually ZERO reticulocytes (0.1%), normal WBC and platelets, negative anti-EPO antibodies (not on ESA), giant pronormoblasts with intranuclear viral inclusions on bone marrow aspirate, and positive plasma Parvovirus B19 DNA PCR (10⁹ IU/mL).',
        [
          ['Reticulocyte count', '0.1% (isolated pure red cell aplasia; WBC & platelets normal)', '0.5–2.5%', 'Critical'],
          ['Pathogen tropism', 'Erythroid progenitor P-antigen (globoside) receptor', 'Parvovirus B19', 'Critical'],
        ],
        'What is the first-line treatment for Parvovirus B19 pure red cell aplasia in a kidney transplant recipient?',
        'High-dose intravenous immunoglobulin (IVIG 0.4 g/kg/day × 5 days, supplying neutralising anti-Parvovirus B19 IgG present in pooled donor plasma) alongside modest reduction of mycophenolate/immunosuppression (noting serological Parvovirus IgM is often falsely negative in T/B-depleted recipients — always order Parvovirus DNA PCR!)',
        'Pooled human IVIG contains high-titre neutralising anti-B19 antibodies and induces brisk reticulocytosis within 1–2 weeks; always diagnose via plasma PCR rather than IgM serology post-rATG.',
        'tx_guide',
        'Severe post-transplant anaemia with ~0% reticulocytes and normal WBC/platelets = Parvovirus B19 pure red cell aplasia: diagnose by plasma B19 PCR (IgM often false-negative) and treat with IVIG + MMF reduction.'
      ),
      f4(
        'comp',
        'Ultra-Early Recurrence of Monoclonal Proliferative Glomerulonephritis (PGNMID — IgG3-Kappa)',
        'aged 48 with native ESKD from Proliferative Glomerulonephritis with Monoclonal IgG Deposits (PGNMID, undetectable serum/bone-marrow M-spike) develops haematuria and proteinuria (uPCR 240 mg/mmol) just 6 weeks post-living-donor transplant; biopsy reveals endocapillary/membranoproliferative GN staining strictly for monoclonal IgG3 and kappa light chain ONLY.',
        [
          ['Recurrence rate & speed', '>80–90% recurrence, median 3–6 months post-transplant', 'Fastest MGRS recurrence', 'Critical'],
          ['Targeted clone therapy', 'Anti-CD38 (daratumumab) or anti-CD20 (rituximab) / bortezomib clone-directed therapy', 'Clone-directed', 'Normal'],
        ],
        'What hallmark distinguishes PGNMID recurrence in the allograft, and which modern targeted biologic achieves high clinical remission?',
        'PGNMID has the highest and earliest allograft recurrence rate (>80–90% within weeks-to-months) among all MGRS lesions, showing glomerular-restricted non-organized IgG3-kappa deposits despite ~70% lacking a detectable serum/marrow clone — high response rates (>75%) are achieved with anti-CD38 daratumumab (Zand et al.) or clone-directed rituximab/bortezomib',
        'Daratumumab (anti-CD38) rapidly suppresses the occult plasma-cell IgG3-kappa clone driving allograft PGNMID recurrence.',
        'tx_comp',
        'PGNMID (typically monoclonal IgG3-kappa without detectable serum M-spike) recurs in >80–90% of kidney allografts within months and responds strongly to anti-CD38 daratumumab.'
      ),
    ],
  },
  {
    code: 'tx_23',
    bucketId: 'kidney_transplantation',
    topic: 'Kidney transplantation',
    syndromeTitle: 'Cardiovascular, Valvular & Peri-Operative Evaluation of Kidney Transplant Candidates — ISCHEMIA-CKD Impact, Pulmonary Hypertension & Anticoagulation Reversal',
    guidelineIds: ['kdigo_tx_2009', 'erbp_descartes_transplant_2022', 'kdigo_ckd_2024'],
    pathophysiology:
      'Routine repetitive asymptomatic coronary stress-testing and prophylactic coronary revascularisation on the transplant waitlist delay transplantation (increasing waitlist dialysis deaths!) without reducing peri-operative myocardial infarction.',
    kdigoRec:
      'Perform baseline clinical history, ECG, and resting transthoracic echocardiogram (assessing LVEF, severe aortic stenosis, and pulmonary artery systolic pressure), reserving invasive coronary angiography for symptomatic angina, ACS, or left-main equivalents rather than asymptomatic routine annual waitlist re-screening.',
    euroUsRec:
      'ERA DESCARTES & AHA 2022 Scientific Statement align with ISCHEMIA-CKD and CARP: do NOT mandate routine repetitive coronary stress screening in asymptomatic waitlisted patients (studied directly in the ongoing Canadian-Australasian CARSK trial), and repair severe symptomatic aortic stenosis (TAVI/SAVR) or optimise severe AVF-driven pulmonary hypertension BEFORE transplant.',
    trialEvidence:
      'ISCHEMIA-CKD (Bangalore et al., NEJM 2020, including transplant-waitlisted subgroup Herzog JACC) proved an initial invasive coronary angiography + PCI/CABG strategy did NOT reduce death or non-fatal MI vs optimal medical therapy in stable CKD G4–G5D with moderate-to-severe inducible ischaemia.',
    facets: [
      f4(
        'diag',
        'Asymptomatic Transplant Waitlist Coronary Screening Paradigm Shift (ISCHEMIA-CKD & AHA 2022)',
        'aged 59 with diabetic ESKD who is completely asymptomatic with good functional capacity (climbs two flights of stairs, normal LVEF 58% on echo) has mild inferior reversible perfusion defect on routine stress imaging; cardiology asks whether prophylactic PCI with 6 months dual antiplatelet waitlist suspension is required before transplant listing.',
        [
          ['Symptoms & LVEF', 'Asymptomatic, good functional status, LVEF 58% (left main excluded)', 'Stable', 'Normal'],
          ['Impact of stent DAPT hold', '6-month transplant delisting exposes patient to ~8–10% annual dialysis mortality!', 'Harmful delay', 'High'],
        ],
        'What did the ISCHEMIA-CKD transplant-waitlist analysis establish regarding routine prophylactic PCI/CABG in asymptomatic stable ESKD?',
        'Routine prophylactic coronary revascularisation in asymptomatic stable CKD G4–G5D with moderate-to-severe stress ischaemia (once left-main disease/ACS/HFrEF are excluded) does NOT reduce peri-operative or long-term MI or mortality compared with medical therapy, whereas stent-mandated DAPT delays lifesaving transplantation!',
        'ISCHEMIA-CKD revolutionised transplant workup: avoid reflex stenting of asymptomatic non-left-main lesions that locks patients out of kidney offers on dual antiplatelets.',
        'tx_diag',
        'Per ISCHEMIA-CKD, prophylactic PCI in asymptomatic stable transplant candidates does NOT reduce peri-operative MI or death and needlessly delays transplantation via DAPT holds.'
      ),
      f4(
        'mech',
        'Reversible "Uraemic Cardiomyopathy" (LVEF <35%) Restored by Kidney Transplantation',
        'aged 46 on HD for 4 years has non-ischaemic dilated cardiomyopathy (clean coronary angiogram, LVEF 28% despite euvolaemic dry-weight probing and quadruple GDMT); an outside centre declines transplant listing claiming "LVEF <35% requires combined heart-kidney transplant".',
        [
          ['Coronary anatomy', 'Unobstructed (non-ischaemic uraemic/volume cardiomyopathy)', 'No scar on cardiac MRI', 'Normal'],
          ['Expected post-tx LVEF', 'Rises from ~28% to >50% within 6–12 months post-kidney transplant!', 'Reversible', 'Normal'],
        ],
        'What did prospective echocardiographic/CMR transplant studies (Wali et al., JACC) demonstrate when non-ischaemic uraemic HFrEF patients undergo isolated kidney transplantation?',
        'In viable non-ischaemic uraemic cardiomyopathy (confirmed free of transmural scar on CMR/dobutamine echo and without irreversible right-ventricular/inotropic dependence), isolated kidney transplantation normalises LVEF (>50% in ~70% of patients!) and markedly improves survival over remaining on dialysis',
        'Kidney transplantation is the single most potent cure for non-ischaemic uraemic systolic dysfunction; exclude high-flow AVF megafistula shunt and confirm myocardial viability rather than automatically denying listing.',
        'tx_mech',
        'Viable non-ischaemic uraemic HFrEF (LVEF 25–35% without extensive scar) is NOT a contraindication to isolated kidney transplant—engraftment frequently normalises LVEF above 50% (Wali et al.).'
      ),
      f4(
        'guide',
        'Peri-Operative Anticoagulation Reversal When Called for an Urgent Deceased-Donor Kidney Offer',
        'on thrice-weekly HD taking apixaban 2.5 mg BD (last dose 7 hours ago) OR dabigatran / warfarin (INR 2.6) for prior AF/VTE is called in at midnight for an immediate deceased-donor kidney offer.',
        [
          ['Surgical bleed risk', 'Retroperitoneal iliac anastomosis + systemic heparin flush (high bleed risk)', 'Reversal planning', 'High'],
        ],
        'How are warfarin vs dabigatran vs factor Xa inhibitors managed urgently before deceased-donor transplant incision?',
        'Warfarin (INR >1.5): immediate 4-factor prothrombin complex concentrate (4F-PCC, avoids 1.5 L FFP volume overload and avoids HLA sensitisation from donor plasma leukocytes!) + IV vitamin K; Dabigatran: specific monoclonal reversal idarucizumab (or pre-op HD); Apixaban/Rivaroxaban: check anti-Xa / timing (delay incision a few hours if CIT permits; avoid prothrombotic andexanet alfa right before vascular anastomosis as case series link pre-op andexanet to acute graft thrombosis!)',
        'Two high-yield surgical pearls: (1) use 4F-PCC + vitamin K rather than large-volume FFP for warfarin reversal in ESKD; (2) transplant anaesthesia alerts warn against routine pre-anastomosis andexanet alfa due to heparin resistance and hyperacute graft arterial/venous thrombosis.',
        'tx_guide',
        'Reverse pre-transplant warfarin with 4-factor PCC + IV vitamin K (avoids FFP volume overload and sensitisation), and reverse dabigatran with idarucizumab.'
      ),
      f4(
        'comp',
        'Severe Pre-Transplant Pulmonary Hypertension (>50–60 mmHg PASP) & High-Flow AVF Assessment',
        'on HD via a large upper-arm brachiocephalic AVF (Qa 2,400 mL/min) has resting echocardiographic estimated pulmonary artery systolic pressure (ePASP) of 66 mmHg and right ventricular dilatation during pre-transplant workup.',
        [
          ['Echocardiographic ePASP', '66 mmHg (>50 mmHg predicts DGF and peri-op RV failure)', '<35 mmHg', 'Critical'],
          ['AVF flow (Qa)', '2,400 mL/min', 'High-output shunt', 'High'],
        ],
        'What stepwise haemodynamic evaluation is required before clearing this candidate for general anaesthesia and transplantation?',
        'Optimise dry weight via intensive ultrafiltration AND perform right heart catheterisation INCLUDING dynamic manual occlusion of the brachiocephalic AVF — if cardiac output and pulmonary pressures drop markedly on AVF compression, perform surgical AVF flow-reduction prior to transplant listing',
        'Pre-transplant PASP >50–60 mmHg doubles DGF and peri-operative right-ventricular arrest; volume overload + high-flow AVF account for the majority of reversible post-capillary/high-output PH in ESKD.',
        'tx_comp',
        'Evaluate pre-transplant ePASP >50 mmHg after dry-weight optimisation via right heart catheterisation with manual AVF compression to unmask reversible high-output AVF pulmonary hypertension.'
      ),
    ],
  },
  {
    code: 'tx_24',
    bucketId: 'kidney_transplantation',
    topic: 'Kidney transplantation',
    syndromeTitle: 'Non-Invasive Allograft Rejection Biomarkers (dd-cfDNA, Urinary Chemokines CXCL9/CXCL10, Molecular Microscope MMDx) & Protocol Biopsies',
    guidelineIds: ['kdigo_tx_2009', 'erbp_descartes_transplant_2022'],
    pathophysiology:
      'Serum creatinine is a late, insensitive marker requiring >40–50% nephron injury to rise; donor-derived cell-free DNA (dd-cfDNA >0.5–1.0% released from dying donor endothelial cells) and urinary IFN-gamma chemokines (CXCL9/CXCL10) detect subclinical microvascular/T-cell injury early.',
    kdigoRec:
      'Use validated non-invasive biomarkers (DSA surveillance, dd-cfDNA high negative predictive value to avoid unnecessary biopsies, urinary CXCL9/10) as adjuncts complementing—not blindly replacing—gold-standard Banff renal allograft biopsy.',
    euroUsRec:
      'ESOT 2023 Biomarker Consensus supports plasma dd-cfDNA particularly to rule out active ABMR (high NPV >90% when <0.5%) in rising-creatinine or de novo DSA patients, noting early (<14d) surgical/ischaemic DGF, BKPyVAN, and graft pyelonephritis also elevate dd-cfDNA.',
    trialEvidence:
      'DART (Bloom JASN) established >1.0% (and Trifecta/ADMIRAL ≥0.5%) dd-cfDNA correlation with active ABMR/vascular TCMR; CTOT-09/Hricik showed low urinary CXCL9 rules out acute TCMR with >92% NPV.',
    facets: [
      f4(
        'diag',
        'Donor-Derived Cell-Free DNA (dd-cfDNA) — Sensitivity for Active ABMR vs Grade IA Tubulointerstitial TCMR (DART / Trifecta)',
        'at Month 11 post-transplant develops de novo anti-HLA-DQ DSA (4,800 MFI) with stable creatinine (104 µmol/L); plasma dd-cfDNA is elevated at 2.1% (reference <0.5–1.0%).',
        [
          ['Plasma dd-cfDNA', '2.1% (>1.0% strongly predicts active endothelial injury)', '<0.5%', 'Critical'],
          ['Sensitivity nuance', 'Very high for Active ABMR & Grade II vascular TCMR; lower (~50%) for mild Banff IA TCMR!', 'Endothelial release', 'High'],
        ],
        'Why is plasma dd-cfDNA far more sensitive for Active ABMR than for mild Banff IA tubulointerstitial TCMR?',
        'Active ABMR directly injures vascular/glomerular/peritubular endothelium in direct contact with circulating blood (shedding donor DNA directly into plasma), whereas early Banff IA TCMR is confined to the interstitium and tubular epithelium (shedding DNA preferentially into urine rather than blood!)',
        'DART showed median dd-cfDNA was 2.9% in ABMR vs 0.2–0.3% in Banff IA TCMR (indistinguishable from no-rejection controls!), whereas Banff IB/IIA+ TCMR and BKPyVAN do raise plasma dd-cfDNA.',
        'tx_diag',
        'Plasma dd-cfDNA (>0.5–1.0%) is highly sensitive for endothelial Active ABMR and vascular TCMR (high NPV >90% for ABMR when <0.5%), but misses ~50% of isolated Banff IA tubulointerstitial TCMR.'
      ),
      f4(
        'mech',
        'Non-Rejection Confounders Elevating Fraction (%) vs Absolute Donor-Derived Cell-Free DNA',
        '4 years post-transplant develops acute febrile sepsis from community-acquired pneumonia; absolute donor cfDNA copies/mL are normal, yet fractional % dd-cfDNA drops artificially to 0.08%, whereas a recipient of DUAL kidney transplantation has stable baseline % dd-cfDNA of 0.9%.',
        [
          ['Fractional formula', '% dd-cfDNA = Donor cfDNA / (Donor cfDNA + Recipient leukocyte cfDNA)', '<0.5–1.0%', 'Normal'],
        ],
        'How do recipient sepsis leukocytosis, obesity, and dual/repeat grafts distort fractional (%) dd-cfDNA unless absolute donor cfDNA (copies/mL) is co-reported?',
        'Fractional % dd-cfDNA uses RECIPIENT leukocyte cfDNA as its denominator: systemic infection, vigorous exercise, or obesity floods blood with recipient leukocyte DNA (artificially DILUTING % dd-cfDNA false-negatively), whereas leukopenia or dual-kidney nephron mass doubles % dd-cfDNA — combining % dd-cfDNA with absolute donor copies/mL avoids denominator artefacts!',
        'Also remember: never order dd-cfDNA within 14 days of engraftment or <24–48h after an allograft biopsy (reperfusion/needle injury spikes donor DNA), and BKPyVAN/graft pyelonephritis also raise dd-cfDNA.',
        'tx_mech',
        'Systemic sepsis/leukocytosis/obesity floods recipient cfDNA (falsely lowering fractional % dd-cfDNA), whereas dual kidneys, BKPyVAN, graft pyelonephritis, and recent (<48h) biopsy elevate dd-cfDNA.'
      ),
      f4(
        'guide',
        'Subclinical T-Cell Rejection on Protocol Biopsy & Rush Steroid Trial Nuance',
        'high-immunological-risk recipient (cPRA 78%) with completely flat serum creatinine (98 µmol/L) undergoes a scheduled 3-month surveillance ("protocol") biopsy showing Banff IA subclinical TCMR (i2, t2, v0, g0, ptc0, C4d0).',
        [
          ['Clinical status', 'Completely asymptomatic ("subclinical rejection")', 'Normal Cr', 'Normal'],
          ['Histology', 'Banff IA TCMR (i2, t2)', 'Active inflammation', 'High'],
        ],
        'Should asymptomatic Banff IA subclinical TCMR be treated or observed in a tacrolimus-maintained high-risk recipient?',
        'Treat subclinical Banff IA+ TCMR (pulse corticosteroids + optimise maintenance tacrolimus/MMF troughs), because untreated subclinical tubulointerstitial inflammation progresses to chronic IFTA, de novo Class II HLA-DQ DSA formation, and chronic ABMR',
        'Note the classic historical vs modern trial nuance: Rush et al. (1998 ciclosporin era) showed treating subclinical rejection improved outcomes; Rush 2007 (low-risk tacrolimus/MMF) found very low (<5%) subclinical rates making universal low-risk biopsies low-yield, YET whenever Banff IA+ subclinical TCMR IS found (especially in sensitised/DSA+ patients), treating prevents dnDSA and IFTA!',
        'tx_guide',
        'Treat biopsy-proven subclinical Banff IA+ TCMR (steroids + optimise tacrolimus/MMF) to prevent progression to IFTA and de novo HLA-DQ DSA.'
      ),
      f4(
        'comp',
        'Urinary Chemokines CXCL9 & CXCL10 as Non-Invasive T-Cell / Interferon-Gamma Sentinels (CTOT-09)',
        'enrolled in a CNI-tapering trial undergoes serial urine biomarker monitoring; urinary CXCL9 and CXCL10 creatinine-normalised levels surge 4 weeks BEFORE serum creatinine rises.',
        [
          ['Biomarker pathway', 'IFN-gamma-inducible CXCR3 ligands (CXCL9 & CXCL10) secreted by activated tubular/endothelial cells', 'High NPV when low', 'High'],
        ],
        'What causes urinary CXCL9/CXCL10 elevation, and what main non-rejection differential shares this exact signature?',
        'Activated Th1/NK interferon-gamma signalling induces tubular CXCL9/CXCL10 (high >92% NPV for excluding acute rejection when low, rising weeks before creatinine), shared ALSO by BK polyomavirus nephropathy and bacterial urinary tract infection (always exclude UTI and BK PCR alongside CXCL9/10!)',
        'In CTOT-01 and CTOT-09, persistently low urinary CXCL9 safely excluded acute TCMR, while rising CXCL9 predicted imminent rejection upon tacrolimus withdrawal (confounded only by UTI and BKPyVAN).',
        'tx_comp',
        'Low urinary CXCL9/CXCL10 excludes acute TCMR with >90% NPV, while elevated CXCL9/10 signals IFN-gamma allograft inflammation (acute rejection, BKPyVAN, or bacterial UTI).'
      ),
    ],
  },
  {
    code: 'tx_25',
    bucketId: 'kidney_transplantation',
    topic: 'Kidney transplantation',
    syndromeTitle: 'Vaccination Timing, Travel Medicine & Paediatric-to-Adult Transition Allograft Care (KDIGO / AST Infectious Disease Guidelines)',
    guidelineIds: ['kdigo_tx_2009', 'kdigo_ckd_2024'],
    pathophysiology:
      'Live-attenuated viral/bacterial vaccines can cause fatal disseminated vaccine-strain disease (varicella pneumonia/hepatitis, vaccine yellow fever viscerotropic failure, measles encephalitis) under maintenance transplant immunosuppression, whereas inactivated/subunit/mRNA vaccines are safe (best completed ≥2–4 weeks BEFORE transplant!).',
    kdigoRec:
      'Complete ALL live vaccines (MMR, Varicella, Yellow Fever if endemic travel anticipated) at least 4 weeks BEFORE transplantation, and strictly CONTRAINDICATE live-attenuated vaccines post-transplant; delay routine inactivated vaccines for 3–6 months post-transplant until heavy induction wanes (except seasonal inactivated influenza, permissible from Month 1).',
    euroUsRec:
      'Use the recombinant adjuvanted subunit herpes zoster vaccine (Shingrix, RZV — inactivated!) rather than live Zostavax in adult transplant recipients; address ages 16–24 young-adult transition (highest non-adherence graft-loss peak across the entire human lifespan!).',
    trialEvidence:
      'Vink et al. RCT demonstrated recombinant adjuvanted zoster subunit vaccine (RZV / Shingrix) is safe (no excess rejection or dnDSA) and immunogenic in immunosuppressed renal transplant recipients.',
    facets: [
      f4(
        'diag',
        'Live vs Inactivated Vaccine Contraindications Post-Transplant — Yellow Fever, Zoster & Intranasal Influenza',
        'stable 3 years post-kidney transplant on tacrolimus, MMF, and prednisolone plans a safari trip to a Yellow-Fever-endemic region and also requests shingles protection and annual flu vaccination.',
        [
          ['Contraindicated live vaccines', 'Yellow Fever (17D), MMR, Varicella, Live Zostavax, Intranasal LAIV flu, Oral Ty21a typhoid, BCG', 'FATAL risk post-tx', 'Critical'],
          ['Safe inactivated alternatives', 'Recombinant subunit Shingrix (RZV), IM quadrivalent inactivated flu, IM Vi-polysaccharide typhoid', 'Safe', 'Normal'],
        ],
        'Which exact vaccine advice prevents fatal vaccine-strain disease in this transplant recipient?',
        'Strictly CONTRAINDICATE live-attenuated Yellow Fever vaccine (provide a medical waiver + mosquito avoidance or advise changing travel destination, as 17D causes fatal viscerotropic organ failure!), contraindicate intranasal live flu and oral Ty21a typhoid, and administer intramuscular INACTIVATED influenza, IM Vi-capsular typhoid, and INACTIVATED recombinant subunit Shingrix (RZV)',
        'High-yield board trap: oral Ty21a typhoid and intranasal flu are LIVE-attenuated (contraindicated!), whereas IM Vi-polysaccharide typhoid, IM flu, and Shingrix (RZV) are INACTIVATED and safe!',
        'tx_diag',
        'Strictly contraindicate ALL live vaccines post-transplant (Yellow Fever, MMR, Varicella, Zostavax, intranasal flu, oral Ty21a typhoid, BCG); use IM inactivated flu, IM Vi typhoid, and recombinant inactivated Shingrix.'
      ),
      f4(
        'mech',
        'Post-Exposure Varicella-Zoster Prophylaxis in a VZV-Seronegative Kidney Transplant Recipient',
        'VZV-IgG-seronegative kidney transplant recipient has prolonged face-to-face household exposure to a child who breaks out in vesicular chickenpox rash 24 hours later.',
        [
          ['Recipient VZV IgG', 'Negative (susceptible to fatal haemorrhagic disseminated primary varicella)', 'Positive protective', 'Critical'],
          ['Time since exposure', '24 hours (within 96h–10d window)', 'Actionable', 'Critical'],
        ],
        'What urgent post-exposure prophylaxis prevents life-threatening disseminated primary varicella?',
        'Administer passive Varicella-Zoster Immune Globulin (VZIG / VariZIG within 96h up to 10 days of exposure; or standard IVIG if VZIG unavailable) PLUS/OR a 7-day course of renal-adjusted oral valaciclovir/aciclovir starting Days 3–7 post-exposure (NEVER give live varicella vaccine post-exposure to a transplant patient!)',
        'Primary VZV in a seronegative transplant patient causes visceral pneumonitis, hepatitis, DIC, and encephalitis with >20% mortality unless passive VZIG + antiviral prophylaxis are given promptly.',
        'tx_mech',
        'VZV-seronegative transplant recipients exposed to chickenpox/disseminated zoster require urgent VZIG (within 96h–10d) and/or oral valaciclovir prophylaxis—never live VZV vaccine.'
      ),
    ],
  },
];

export const U11_BLUEPRINTS = compileOntologyUnits(U11_UNITS);
