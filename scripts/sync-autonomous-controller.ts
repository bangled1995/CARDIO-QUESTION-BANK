/**
 * Synchronises the Persistent Autonomous Development Controller files on disk:
 *  - DEVELOPMENT_STATE.json
 *  - QUESTION_AUTHORING_MANIFEST.json
 *  - DEVELOPMENT_CHECKPOINTS.json
 *  - DEVELOPMENT_CHANGELOG.md
 */

import { syncAutonomousDevelopmentController } from '../server/autonomousControllerService.ts';

const summaryArg = process.argv.find((a) => a.startsWith('--summary='))?.slice('--summary='.length);
const verifyArg = process.argv.find((a) => a.startsWith('--verify='))?.slice('--verify='.length);

const result = syncAutonomousDevelopmentController({
  checkpointSummary: summaryArg,
  verificationSummary: verifyArg,
  appendCheckpoint: true,
});

console.log('=== Persistent Autonomous Development Controller Synchronised ===');
console.log(
  JSON.stringify(
    {
      currentPhase: result.developmentState.currentPhase,
      currentBatch: result.developmentState.currentBatch,
      generalCardiologyAuthored: result.developmentState.questionInventorySummary.generalCardiologyAuthored,
      actualAuthoredTotal: result.developmentState.questionInventorySummary.actualAuthoredTotal,
      completeDraftsTotal: result.developmentState.questionInventorySummary.completeDraftsTotal,
      incompleteTemplatesTotal: result.developmentState.questionInventorySummary.incompleteTemplatesTotal,
      remainingToFinal3050: result.developmentState.questionInventorySummary.remainingToFinalTarget,
      nextExecutableTask: result.developmentState.nextExecutableTask,
    },
    null,
    2
  )
);
