type ClinicalMedia = {
  title: string;
  observation: string;
  src: string;
  source: string;
  sourceLabel: string;
  kind: 'video' | 'image';
};

const ECHO_SOURCE = 'https://link.springer.com/article/10.1186/1476-7120-5-50';
const ANGIO_SOURCE = 'https://link.springer.com/article/10.1186/1749-8090-5-78';
export const CLINICAL_MEDIA_GROUPS: { title: string; examples: ClinicalMedia[] }[] = [
  {
    title: 'Echo loops',
    examples: [
      {
        title: 'Short-axis echo at rest',
        observation: 'Compare the ventricular size and septal contour here with the peak-exercise loop from the same patient.',
        src: '/clinical-examples/echo-01.mp4',
        source: ECHO_SOURCE,
        sourceLabel: 'Cotrim et al. · Additional file 1',
        kind: 'video',
      },
      {
        title: 'Short-axis echo at peak exercise',
        observation: 'Look for right ventricular enlargement and a change in the left ventricular shape during exercise.',
        src: '/clinical-examples/echo-17.mp4',
        source: ECHO_SOURCE,
        sourceLabel: 'Cotrim et al. · Additional file 2',
        kind: 'video',
      },
      {
        title: 'Left ventricular systolic dysfunction in accidental hypothermia',
        observation: 'Assess inward left ventricular wall motion and cavity size change across the cycle. This single view supports qualitative assessment.',
        src: '/clinical-examples/echo-05.mp4',
        source: 'https://doi.org/10.1186/1752-1947-6-429',
        sourceLabel: 'Mine et al. · Additional file 1',
        kind: 'video',
      },
      {
        title: 'Right-sided valvular disease in carcinoid syndrome',
        observation: 'Inspect the right-sided valve motion. Use the accompanying study for Doppler findings and severity.',
        src: '/clinical-examples/echo-13.mp4',
        source: 'https://link.springer.com/article/10.1186/1476-7120-8-37',
        sourceLabel: 'Aggeli et al. · Additional file 4',
        kind: 'video',
      },
    ],
  },
  {
    title: 'Coronary angiograms',
    examples: [
      {
        title: 'Normal right coronary artery',
        observation: 'Follow the contrast through the right coronary artery and its distal branches.',
        src: '/clinical-examples/angio-01.mp4',
        source: ANGIO_SOURCE,
        sourceLabel: 'Rajab et al. · Additional file 2',
        kind: 'video',
      },
      {
        title: 'Left anterior descending artery dissection',
        observation: 'Follow contrast filling in the left coronary system and compare the LAD with the case report findings.',
        src: '/clinical-examples/angio-04.mp4',
        source: ANGIO_SOURCE,
        sourceLabel: 'Rajab et al. · Additional file 1',
        kind: 'video',
      },
      {
        title: 'Left circumflex occlusion in acute myocardial infarction',
        observation: 'Trace the circumflex and look for interruption of contrast filling. Review the paper for the subsequent intervention.',
        src: '/clinical-examples/angio-06.mp4',
        source: 'https://doi.org/10.1186/1471-2261-12-9',
        sourceLabel: 'Todt et al. · Additional file 1',
        kind: 'video',
      },
      {
        title: 'Coronary artery aneurysm',
        observation: 'Look for the focal contrast-filled enlargement and assess how it relates to the adjacent vessel.',
        src: '/clinical-examples/angio-08.mp4',
        source: 'https://commons.wikimedia.org/wiki/File:A-new-device-to-seal-large-coronary-aneurysms-a-case-report-1752-1947-4-238-S1.ogv',
        sourceLabel: 'Gian et al. · Additional file 1',
        kind: 'video',
      },
    ],
  },
  {
    title: '12-lead ECGs',
    examples: [
      {
        title: 'Atrial fibrillation',
        observation: 'Look for the irregular ventricular rhythm and fibrillatory activity in V1.',
        src: 'https://litfl.com/wp-content/uploads/2018/08/ECG-Atrial-Fibrillation-coarse-flutter-waves-1024x497.jpg',
        source: 'https://litfl.com/atrial-fibrillation-ecg-library/',
        sourceLabel: 'Life in the Fast Lane · ECG Library',
        kind: 'image',
      },
      {
        title: 'Atrial flutter with 2:1 conduction',
        observation: 'Inspect the inferior leads and V1 for organised flutter waves.',
        src: 'https://litfl.com/wp-content/uploads/2018/08/ECG-Atrial-Flutter-with-2-1-Block-1--1024x522.jpg',
        source: 'https://litfl.com/atrial-flutter-ecg-library/',
        sourceLabel: 'Life in the Fast Lane · ECG Library',
        kind: 'image',
      },
    ],
  },
];

export function ClinicalMediaGallery({ group, clips }: { group?: string; clips?: string[] } = {}) {
  const groups = group ? CLINICAL_MEDIA_GROUPS.filter(({ title }) => title === group) : CLINICAL_MEDIA_GROUPS;
  return (
    <section aria-labelledby="clinical-media-heading" className="space-y-5">
      <header>
        <h2 id="clinical-media-heading" className="text-lg font-bold text-[#0B1F3A] dark:text-white">
          Clinical recordings
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Play the loops or open an ECG at full size. The clips are for visual interpretation.
        </p>
      </header>
      {groups.map(({ title, examples }) => (
        <section key={title} aria-label={title} className="space-y-2">
          <h3 className="text-sm font-semibold text-[#0B1F3A] dark:text-white">{title}</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {examples.filter((example) => !clips || clips.includes(example.src)).map((example) => (
              <figure key={example.src} className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0D1B30]">
                {example.kind === 'video' ? (
                  <video
                    aria-label={example.title}
                    className="aspect-video w-full bg-black object-contain"
                    src={example.src}
                    controls
                    playsInline
                    loop
                    muted
                    preload="metadata"
                  />
                ) : (
                  <a href={example.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size ECG: ${example.title}`}>
                    <img src={example.src} alt={`12-lead ECG showing ${example.title.toLowerCase()}`} className="aspect-video w-full bg-white object-contain" loading="lazy" />
                  </a>
                )}
                <figcaption className="space-y-1 p-3 text-sm text-slate-600 dark:text-slate-300">
                  <h4 className="font-semibold text-[#0B1F3A] dark:text-white">{example.title}</h4>
                  <p>{example.observation}</p>
                  <p className="text-xs">
                    <a href={example.source} target="_blank" rel="noopener noreferrer" className="underline">{example.sourceLabel}</a>
                    {example.kind === 'video' && (
                      <> · <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener noreferrer" className="underline">CC BY 2.0</a> · converted to MP4</>
                    )}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
    </section>
  );
}
