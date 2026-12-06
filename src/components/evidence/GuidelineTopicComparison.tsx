import { useState } from 'react';
import { CARDIOLOGY_GUIDELINES_REGISTRY } from '../../data/cardiologyGuidelinesRegistry';
import type { CardiologyGuidelineRecord, CardiologyTopic } from '../../types/cardiology';

const regions = ['European', 'American', 'Malaysian', 'Joint International'] as const;
const topics = Array.from(new Set(CARDIOLOGY_GUIDELINES_REGISTRY.flatMap((guideline) => guideline.categories))).sort();

export function GuidelineTopicComparison() {
  const [topic, setTopic] = useState<CardiologyTopic>('Acute coronary syndromes');
  const [selections, setSelections] = useState<Partial<Record<CardiologyGuidelineRecord['region'], string>>>({});
  const [includeOlder, setIncludeOlder] = useState(false);
  const options = CARDIOLOGY_GUIDELINES_REGISTRY
    .filter((guideline) => guideline.categories.includes(topic) && (includeOlder || !(guideline.superseded || guideline.supersededById)))
    .sort((a, b) => Number(Boolean(a.superseded || a.supersededById)) - Number(Boolean(b.superseded || b.supersededById))
      || a.categories.indexOf(topic) - b.categories.indexOf(topic)
      || b.publicationYear - a.publicationYear);

  return (
    <section aria-labelledby="compare-by-topic" className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0D1B30]">
      <div>
        <h2 id="compare-by-topic" className="font-semibold">Compare guidelines by topic</h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">Choose a topic and edition. Compare the population and exceptions before applying the recommendation.</p>
      </div>
      <div className="flex flex-wrap items-end gap-3">
        <label className="text-sm font-medium">
          Clinical topic
          <select
            className="mt-1 block min-h-10 max-w-full rounded-lg border border-slate-300 bg-white p-2 dark:border-slate-700 dark:bg-[#091426]"
            value={topic}
            onChange={(event) => {
              setTopic(event.target.value as CardiologyTopic);
              setSelections({});
            }}
          >
            {topics.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
        <label className="inline-flex min-h-10 items-center gap-2 text-sm">
          <input type="checkbox" checked={includeOlder} onChange={(event) => setIncludeOlder(event.target.checked)} />
          Include superseded editions
        </label>
      </div>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {regions.map((region) => {
          const choices = options.filter((guideline) => guideline.region === region);
          const selected = choices.find((guideline) => guideline.id === selections[region]) ?? choices[0];
          return (
            <div key={region} className="min-w-0 space-y-3 rounded-lg border border-slate-200 p-3 text-sm dark:border-slate-700">
              <h3 className="font-semibold">{region}</h3>
              {selected ? (
                <>
                  <select
                    aria-label={region + ' guideline'}
                    value={selected.id}
                    onChange={(event) => setSelections({ ...selections, [region]: event.target.value })}
                    className="w-full rounded-lg border border-slate-300 bg-white p-2 text-xs dark:border-slate-700 dark:bg-[#091426]"
                  >
                    {choices.map((guideline) => <option key={guideline.id} value={guideline.id}>{guideline.organization} · {guideline.publicationYear} · {guideline.title}{(guideline.superseded || guideline.supersededById) ? ' (superseded)' : ''}</option>)}
                  </select>
                  <p className="font-medium">{selected.documentType} · {selected.publicationYear}</p>
                  <p>{selected.keyRecommendationSummary}</p>
                  <dl className="space-y-2 text-xs">
                    <div><dt className="font-semibold">Population</dt><dd>{selected.applicablePopulation}</dd></div>
                    <div><dt className="font-semibold">Exceptions</dt><dd>{selected.importantExceptions}</dd></div>
                  </dl>
                  <a href={selected.officialUrl} target="_blank" rel="noopener noreferrer" className="inline-block font-medium underline underline-offset-2">Read official document</a>
                </>
              ) : (
                <p className="text-slate-600 dark:text-slate-300">This catalogue has no document for this region and topic.</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
