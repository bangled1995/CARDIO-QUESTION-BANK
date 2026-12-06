import React, { useMemo, useState } from 'react';
import { Layers, Search, ShieldAlert } from 'lucide-react';
import {
  CMR_CLINICAL_SEQUENCES,
  CMR_PHYSICS_MODULES,
  type CmrPhysicsTopic,
  type CmrSequenceReference,
} from '../../data/cmrCurriculum';

export const CmrPhysicsSequencesLab: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | CmrPhysicsTopic['category']>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSequenceCode, setSelectedSequenceCode] = useState<string>(CMR_CLINICAL_SEQUENCES[0].code);
  const [compareSequenceCode, setCompareSequenceCode] = useState<string>('LGE_PSIR');

  const filteredTopics = useMemo(() => {
    return CMR_PHYSICS_MODULES.filter((topic) => {
      if (selectedCategory !== 'All' && topic.category !== selectedCategory) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        topic.title.toLowerCase().includes(q) ||
        topic.summary.toLowerCase().includes(q) ||
        topic.clinicalRelevance.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const primarySeq: CmrSequenceReference =
    CMR_CLINICAL_SEQUENCES.find((s) => s.code === selectedSequenceCode) || CMR_CLINICAL_SEQUENCES[0];
  const compareSeq: CmrSequenceReference =
    CMR_CLINICAL_SEQUENCES.find((s) => s.code === compareSequenceCode) || CMR_CLINICAL_SEQUENCES[7];

  return (
    <div className="space-y-8">
      {/* Pulse Sequence Comparison Workbench */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200 pb-4">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
              <Layers className="w-5 h-5 text-sky-700" />
              Clinical CMR Pulse Sequences ({CMR_CLINICAL_SEQUENCES.length} Sequences)
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Compare tissue contrast mechanisms, clinical indications, interpretation pitfalls, and characteristic artefacts side by side.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <label className="text-xs font-medium text-slate-700 flex flex-col gap-1">
              Primary Sequence
              <select
                value={selectedSequenceCode}
                onChange={(e) => setSelectedSequenceCode(e.target.value)}
                className="min-h-11 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
              >
                {CMR_CLINICAL_SEQUENCES.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.shortLabel}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-xs font-medium text-slate-700 flex flex-col gap-1">
              Compare Against
              <select
                value={compareSequenceCode}
                onChange={(e) => setCompareSequenceCode(e.target.value)}
                className="min-h-11 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
              >
                {CMR_CLINICAL_SEQUENCES.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.shortLabel}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
          {[primarySeq, compareSeq].map((seq, idx) => (
            <div
              key={`${seq.code}-${idx}`}
              className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 space-y-3"
            >
              <div className="flex items-start justify-between gap-2 border-b border-slate-200 pb-2.5">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-sky-800">
                    {idx === 0 ? 'Primary Sequence' : 'Comparison Sequence'} · {seq.code}
                  </div>
                  <h4 className="text-base font-semibold text-slate-900 mt-0.5">{seq.name}</h4>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-semibold text-slate-800">What it measures: </span>
                  <span className="text-slate-700">{seq.whatItMeasures}</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-800">Expected appearance: </span>
                  <span className="text-slate-700">{seq.expectedTissueAppearance}</span>
                </div>
                <div>
                  <div className="font-semibold text-slate-800 mb-1">Primary clinical indications</div>
                  <ul className="list-disc pl-5 space-y-0.5 text-slate-700">
                    {seq.primaryClinicalIndications.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="font-semibold text-slate-800 mb-1">Limitations & interpretation errors</div>
                  <ul className="list-disc pl-5 space-y-0.5 text-slate-700">
                    {seq.limitationsAndPitfalls.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="pt-1 border-t border-slate-200">
                  <span className="font-semibold text-amber-900">Characteristic artefacts: </span>
                  <span className="text-slate-700">{seq.characteristicArtefacts.join(' · ')}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Physics & Artefacts Deep Dive */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between border-b border-slate-200 pb-4">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              CMR Physics, ECG Gating, Field Strength & Artefacts
            </h3>
            <p className="text-sm text-slate-600 mt-0.5">
              Core fellowship physics principles grounded in SCMR 2020 and SCMR/EACVI 2017 consensus statements.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter physics topics..."
                className="min-h-11 rounded-lg border border-slate-300 pl-9 pr-3 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
              />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as 'All' | CmrPhysicsTopic['category'])}
              className="min-h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
            >
              <option value="All">All Physics Domains</option>
              <option value="Relaxation & Magnetisation">Relaxation & Magnetisation</option>
              <option value="Contrast & Inversion">Contrast & Inversion</option>
              <option value="Gating & Acquisition">Gating & Acquisition</option>
              <option value="Artefacts & Field Strength">Artefacts & Field Strength</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTopics.map((topic) => (
            <article
              key={topic.id}
              className="rounded-lg border border-slate-200 p-4 flex flex-col justify-between gap-3 bg-white"
            >
              <div className="space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {topic.category}
                </div>
                <h4 className="text-base font-semibold text-slate-900">{topic.title}</h4>
                <p className="text-sm text-slate-700 leading-relaxed">{topic.summary}</p>
                <p className="text-sm text-slate-800 bg-sky-50/70 border-l-2 border-sky-600 px-3 py-2">
                  <span className="font-semibold">Clinical impact: </span>
                  {topic.clinicalRelevance}
                </p>
              </div>
              <div className="rounded-md bg-amber-50/80 border border-amber-200 p-3 text-xs text-amber-950 space-y-1">
                <div className="font-semibold flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-700" />
                  Common Examination & Reporting Pitfalls
                </div>
                <ul className="list-disc pl-4 space-y-0.5">
                  {topic.commonPitfalls.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
