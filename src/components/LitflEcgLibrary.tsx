import { useState } from 'react';
import { ClinicalMediaGallery } from './ClinicalMediaGallery';
import diagnosisIndex from './litflEcgDiagnosisIndex.json';

const observations: Record<string, string> = {
  'Brugada syndrome': 'In the right precordial leads, look for a coved ST elevation followed by T-wave inversion in a type 1 pattern.',
  'De Winter T waves and STEMI': 'Look for upsloping ST depression at the J point followed by tall, symmetric precordial T waves.',
  'Hyperkalaemia': 'Compare the T-wave shape, P-wave amplitude and QRS width. Significant hyperkalaemia can occur without the classic ECG sequence.',
  'Wellens Syndrome': 'Look for biphasic or deeply inverted anterior T waves in the appropriate clinical setting, often recorded during a pain-free interval.',
  'AV block: 3rd degree (complete heart block)': 'March out the P waves and QRS complexes separately. Check whether the atrial rhythm is independent of the escape rhythm.',
  'Ventricular fibrillation': 'Look for disorganised electrical activity with no consistent QRS complexes. In live monitoring, correlate with the patient and exclude artefact.',
};

export function LitflEcgLibrary() {
  const [query, setQuery] = useState('');
  const search = query.trim().toLocaleLowerCase();
  const matches = diagnosisIndex.filter(({title}) => title.toLocaleLowerCase().includes(search));
  const visible = search ? matches : matches.filter(({title}) => Object.hasOwn(observations, title));

  return (
    <section aria-labelledby="litfl-ecg-library" className="space-y-4 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
      <h2 id="litfl-ecg-library" className="text-lg font-bold">Life in the Fast Lane ECG Library</h2>
      <p className="text-sm">Search by rhythm or diagnosis. Open a source page to see its tracings and worked interpretation.</p>
      <label className="block text-sm font-medium">
        Search {diagnosisIndex.length} ECG topics
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)}
          placeholder="Try hyperkalaemia or bundle branch block"
          className="mt-1 block w-full rounded-md border border-slate-400 bg-transparent p-2" />
      </label>
      {visible.length ? (
        <ul className="grid gap-2 text-sm sm:grid-cols-2" aria-label={search ? 'Search results' : 'Featured ECG topics'}>
          {visible.map(({ title, url }) => (
            <li key={title + url} className="rounded-md border border-slate-200 p-2 dark:border-slate-800">
              <a href={url} target="_blank" rel="noopener noreferrer" className="font-semibold underline">{title}</a>
              {Object.hasOwn(observations, title) && <p>{observations[title]}</p>}
            </li>
          ))}
        </ul>
      ) : <p role="status" className="text-sm">No ECG topics match this search.</p>}
      <div className="flex flex-wrap gap-4 text-sm underline">
        <a href="https://litfl.com/ecg-library/diagnosis/" target="_blank" rel="noopener noreferrer">Browse the full A–Z index</a>
        <a href="https://litfl.com/top-100/ecg/" target="_blank" rel="noopener noreferrer">Top ECG cases and quizzes</a>
        <a href="https://litfl.com/ecg-library/" target="_blank" rel="noopener noreferrer">All LITFL ECG collections</a>
      </div>
      <ClinicalMediaGallery group="12-lead ECGs" />
    </section>
  );
}
