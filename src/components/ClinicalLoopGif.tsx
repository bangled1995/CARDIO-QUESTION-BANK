import { useState } from 'react';
import gifSources from './clinicalLoopGifs.json';

export function clinicalLoopGifSource(source: string): string | undefined {
  return (gifSources as Record<string, string>)[source];
}

export function ClinicalLoopGif({ gif, label, className }: { gif: string; label: string; className: string }) {
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [failed, setFailed] = useState(false);

  return (
    <div>
      {playing && !failed ? (
        <img src={gif} alt={label} loading="lazy" className={className} onError={() => setFailed(true)} />
      ) : (
        <div className={`grid place-content-center bg-black p-3 text-center text-white ${className}`}>
          {failed ? 'Animation unavailable' : 'Animation stopped'}
        </div>
      )}
      <button
        type="button"
        aria-label={`${failed ? 'Retry' : playing ? 'Stop' : 'Play'} animation: ${label}`}
        className="m-2 rounded-md border border-slate-400 px-2 py-1 text-xs font-medium"
        onClick={() => {
          if (failed) setFailed(false);
          else setPlaying(!playing);
        }}
      >
        {failed ? 'Retry animation' : playing ? 'Stop animation' : 'Play animation'}
      </button>
    </div>
  );
}
