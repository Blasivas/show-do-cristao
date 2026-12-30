import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Play, Volume1, Volume2, VolumeX, X } from 'lucide-react';
import { getAudioSettings, setVolume, subscribeAudio, toggleMute } from '@/services/audioSettings';
import { playEffect, stopEffect, type Sound } from '@/services/audioService';

const previews: Record<Sound, string> = {
  correct: 'Resposta correta',
  wrong: 'Resposta incorreta',
  steal: 'Chance de roubo',
  sand: 'Areia da ampulheta',
  tick: 'Últimos segundos',
  bell: 'Tempo esgotado',
  roll: 'Rufar de tambores',
  victory: 'Vitória e aplausos',
};

export default function SoundControl() {
  const { volume, muted } = useSyncExternalStore(subscribeAudio, getAudioSettings);
  const silent = muted || volume === 0;
  const Icon = silent ? VolumeX : volume <= 50 ? Volume1 : Volume2;
  const [open, setOpen] = useState(false);
  const [sound, setSound] = useState<Sound>('correct');
  const [error, setError] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const slider = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    slider.current?.focus();
    function outside(event: PointerEvent) {
      if (!container.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener('pointerdown', outside);
    return () => {
      document.removeEventListener('pointerdown', outside);
      stopEffect(true);
    };
  }, [open]);

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  return (
    <div ref={container} className="relative flex shrink-0 items-center font-serif text-sm"
      onKeyDown={event => {
        if (open && event.key === 'Escape') { event.stopPropagation(); close(); }
      }}
      onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}>
      <button ref={trigger} type="button" aria-label="Controles de som" data-sound-control aria-expanded={open}
        title={silent ? 'Som desligado' : `Volume em ${volume}%`} onClick={() => { setOpen(!open); setError(false); }}
        className="grid size-8 place-items-center rounded-lg border border-[#d5c6b0] bg-white/80 text-[#73533e] hover:bg-[#f5ebd7] focus-visible:outline-amber-600 dark:border-[#674b35] dark:bg-[#281b12] dark:text-amber-200 dark:hover:bg-[#3d2919]">
        <Icon aria-hidden="true" className="size-[18px]" />
      </button>
      {open && (
        <section data-sound-panel aria-label="Som da gincana"
          className="absolute -right-10 top-full z-50 mt-2 w-72 space-y-3 rounded-xl border border-[#c5a059]/70 bg-[#fffaf0] p-4 text-left text-[#382212] shadow-xl dark:bg-[#21170f] dark:text-[#f7e8c9]">
          <div className="flex items-center justify-between">
            <strong className="text-base">Som da gincana</strong>
            <button type="button" onClick={close} aria-label="Fechar controles de som" className="rounded p-1 hover:bg-[#c5a059]/20"><X className="size-4" /></button>
          </div>
          <div>
            <label className="flex justify-between" htmlFor="sound-volume">
              Volume <span className="font-bold tabular-nums">{silent ? 'Sem som' : `${volume}%`}</span>
            </label>
            <div className="flex items-center gap-3">
              <button type="button" aria-pressed={silent} aria-label={silent ? 'Ativar som' : 'Silenciar'}
                title={silent ? 'Ativar som' : 'Silenciar'} onClick={toggleMute}
                className="rounded-lg border border-[#c5a059]/60 p-1.5 hover:bg-[#c5a059]/20"><Icon className="size-5" /></button>
              <input ref={slider} id="sound-volume" type="range" min="0" max="100" value={volume}
                onChange={event => setVolume(event.target.valueAsNumber)}
                className="h-8 min-w-0 flex-1 cursor-pointer accent-[#92282a] dark:accent-amber-400" />
            </div>
          </div>
          <div className="space-y-2 border-t border-[#c5a059]/40 pt-3">
            <select aria-label="Efeito sonoro" value={sound} onChange={event => { setSound(event.target.value as Sound); setError(false); }}
              className="w-full rounded-lg border border-[#b89965] bg-[#fffdf7] px-2 py-2 dark:bg-[#302218]">
              {Object.entries(previews).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
            </select>
            <button type="button" disabled={silent} data-sound-test onClick={async () => {
              setError(!await playEffect(sound, { preview: true }));
            }} className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#8b1e1e] py-2 font-bold text-amber-50 hover:brightness-110 disabled:opacity-50">
              <Play aria-hidden="true" className="size-4" />Testar som
            </button>
            {error && <p role="alert">Não foi possível tocar o efeito.</p>}
          </div>
        </section>
      )}
    </div>
  );
}
