# Cardiology Masterclass — Master Autonomous Development Plan (Phases 7A–7G)

## 1. Execution Mode & Governance Posture
- **Mode:** Continuous Autonomous Development (Phases 7A → 7B → 7C → 7D → 7E → 7F → 7G).
- **Production Activation Status:** **DEFERRED** by administrator directive until all educational content and software phases (7A–7G) are complete.
  - `persistenceMode`: `starter_tier_limited_preview`
  - `overallProductionReady`: `false`
  - `scoredLearnerExamsEnabled`: `false`
- **Clinical Governance:** All authored clinical questions remain **unpublished (`published: false`, `workflowStatus: 'Draft'`)** until independently reviewed and approved by a qualified specialist. Automated structural/evidence validation is never misrepresented as independent clinical specialist verification.
- **Database & Application Isolation:**
  - Preserve dedicated Cardiology Firestore DB `ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb`, all 39 `cardio_*` collections, and all 61 `cm_*` browser storage keys.
  - Zero modification or cross-access to Nephrology Masterclass (`server/questionBankStore.ts` untouched).
  - Zero paid billing, zero external Firebase migration, zero client-bundle answer leakage (`src/`, `public/`, `dist/`).

## 2. Final Application Question-Bank Targets (3,050 Total)

| Phase | Question Bank / Modality | Final Target | Baseline Pre-Phase 7A |
|---|---|---:|---:|
| **Phase 7A** | General Cardiology (22-category Option A curriculum) | **2,100** | 0 |
| **Phase 7B** | ECG Masterclass | **300** | 60 |
| **Phase 7C** | Echocardiography Masterclass | **200** | 60 |
| **Phase 7D** | Coronary Angiography and PCI | **100** | 30 |
| **Phase 7D** | Cardiac MRI | **75** | 30 |
| **Phase 7D** | Cardiac CT | **75** | 30 |
| **Phase 7D** | Invasive Haemodynamics | **50** | 30 |
| **Phase 7E** | Integrated Multimodal Clinical Cases | **100** | 60 |
| **Phase 6 (Complete)** | Guidelines and Landmark Trials | **50** | 50 |
| **Total** | **Full Cardiology Masterclass Bank** | **3,050** | **350** |

*Exact current authored counts, complete drafts, incomplete templates, remaining counts, and next checkpoints are dynamically computed from verified disk files into `DEVELOPMENT_STATE.json`, `QUESTION_AUTHORING_MANIFEST.json`, and `DEVELOPMENT_CHECKPOINTS.json`.*

## 3. Phase-by-Phase Execution Architecture
1. **Phase 7A — General Cardiology Question Bank (2,100 Questions; 42 × 50-question batches)**
   - Balanced across all 22 curriculum domains (`Foundation 15% [315]` / `Advanced 50% [1,050]` / `Specialist / Board Examination 35% [735]`) with exact 20% A–E answer balance.
   - Protected server-side modules under `server/data/generalCardiology/batchXX{a..d}.ts`, indexed by `server/data/generalCardiology/index.ts`.
   - Verified against non-superseded ESC, ACC/AHA, and international guideline/trial registries, extended QC, and full cross-bank duplicate detection.
2. **Phase 7B — ECG Masterclass Expansion (60 → 300 Questions)**
   - Expand across normal variants, atrial/SVT/ventricular arrhythmias, acute ischaemia/STEMI-equivalents, conduction, pacing/ICD, channelopathies, electrolytes, drug toxicity, cardiomyopathies, and mimics.
   - Preserve authentic PTB-XL/PhysioNet waveform calibration & attribution; never fabricate authentic recordings; resolve eligible deterministic measurement templates while keeping specialist gates intact.
3. **Phase 7C — Echocardiography Masterclass Expansion (60 → 200 Questions)**
   - Cover standard views, LV/RV/diastolic function, VHD, cardiomyopathies, PH, pericardial disease, IE, masses, ACHD, prosthetics, TOE, stress echo, Doppler haemodynamics, and strain.
   - Never infer quantitative measurements from uncalibrated images; clearly label constructed numerical scenarios.
4. **Phase 7D — Advanced Cardiovascular Imaging & Haemodynamics Expansion (120 → 300 Questions)**
   - Coronary Angiography & PCI (`30 → 100`), Cardiac MRI (`30 → 75`), Cardiac CT (`30 → 75`), Invasive Haemodynamics (`30 → 50`).
   - Preserve and enhance interactive viewers, structured interpretation forms, and deterministic calculation labs.
5. **Phase 7E — Integrated Multimodal Clinical Cases Expansion (60 → 100 Questions)**
   - Progressive clinical disclosure, serial investigations, Heart Team reasoning, and longitudinal follow-up across acute/chronic syndromes; never imply unrelated authentic media come from the same patient.
6. **Phase 7F — Comprehensive Examination & Intelligent Revision System**
   - Enhance existing examination & revision engines (EECC-style & ACC/AHA-style mocks, topic/mixed/custom builder, tutor/exam modes, flagging, bookmarks, incorrect/unanswered revision, adaptive difficulty, spaced repetition, flashcards, daily/weekly challenges, countdown, readiness analytics) working 100% without `GEMINI_API_KEY` and keeping scored production exams fail-closed.
7. **Phase 7G — Final Application Refinement & Optimization**
   - Medical-education UI/UX polish across desktop, tablet, and iPhone Safari, dark mode, accessibility, keyboard navigation, lazy loading/code splitting, bounded media caching, and safe PWA support (strictly excluding protected answers, unpublished drafts, auth tokens, and sensitive exam payloads from service worker cache).

## 4. Persistent Controller Files & Resumption Protocol
- `MASTER_DEVELOPMENT_PLAN.md` — Authoritative roadmap and governance constitution.
- `DEVELOPMENT_STATE.json` — Live machine-readable phase, batch, inventory, defect, blocker, and exact next executable task state.
- `QUESTION_AUTHORING_MANIFEST.json` — Unified 3,050-question cross-bank inventory, category/difficulty/option allocations, QC, evidence, and duplicate metrics.
- `DEVELOPMENT_CHECKPOINTS.json` — Append-only chronological audit trail of verified checkpoints with file counts, checksums, and verification results.
- `DEVELOPMENT_CHANGELOG.md` — Human-readable log of completed autonomous batches and milestones.

**Automatic Resumption Protocol:** At the start of every session, inspect `DEVELOPMENT_STATE.json` and `QUESTION_AUTHORING_MANIFEST.json`, identify `nextExecutableTask`, execute bounded batches (25–50 questions or scoped software milestones), run TypeScript/build/verification checks, run `npx tsx scripts/sync-autonomous-controller.ts`, and proceed immediately to the next incomplete task without waiting for routine confirmation.
