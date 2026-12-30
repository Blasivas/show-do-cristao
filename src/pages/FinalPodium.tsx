import { useEffect, useRef, useState, type ReactNode } from 'react';
import { playEffect, stopEffect } from '@/services/audioService';
import confetti from 'canvas-confetti';
import clsx from 'clsx';
import { Crown, LockKeyhole, RotateCcw, Sparkles } from 'lucide-react';
import Button from '@/components/Button';
import ConfirmDialog from '@/components/ConfirmDialog';
import GoldenCup from '@/components/GoldenCup';
import OpenBookLayout, { BookPage } from '@/components/OpenBookLayout';
import { useGame } from '@/contexts/GameContext';
import { getPodium } from '@/game/engine';
import { getTeamPresetById } from '@/game/teams';
import type { Team } from '@/types/game';
import './podium.css';

type Standing = ReturnType<typeof getPodium>['standings'][number];

function Celebration({ winners }: { winners: Team[] }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!canvas.current || motion.matches) return;
    const launch = confetti.create(canvas.current, { resize: true, disableForReducedMotion: true });
    const colors = ['#d4a137', '#ffed9a', ...winners.flatMap(team => getTeamPresetById(team.id)?.confetti ?? [])];
    const stop = () => launch.reset();
    motion.addEventListener('change', stop);
    for (const x of [0.04, 0.96]) {
      void launch({ colors, origin: { x, y: 0.72 }, angle: x < 0.5 ? 60 : 120, spread: 65,
        particleCount: 88, startVelocity: 57, ticks: 210, gravity: 0.85, scalar: 1.05 });
    }
    return () => { motion.removeEventListener('change', stop); stop(); };
  }, [winners]);
  return <canvas ref={canvas} data-celebration aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 h-full w-full" />;
}

export function HonorsPage({ winners = [] }: { winners?: Team[] }) {
  const won = winners.length > 0;
  const tied = winners.length > 1;
  return (
    <BookPage side="left" title="Gincana Bíblica" pageNumber={5} footer={<><span>Show do Cristão</span><span>✦</span></>}>
      <div className={clsx('honors flex min-h-0 flex-1 flex-col items-center justify-center text-center', won && 'honors-won')}>
        <div aria-hidden="true" className="honors-frame"><i /><i /><i /><i /></div>
        <p className="relative text-xs font-bold uppercase tracking-[.27em] text-[#855918] dark:text-[#edcb76]">
          {won ? (tied ? 'Vitória compartilhada' : 'Primeiro lugar') : 'Gincana Bíblica'}
        </p>
        <GoldenCup />
        <div key={won ? 'champions' : 'intro'} className={clsx('relative w-full', won && 'podium-entry')} aria-live="polite">
          <h2 className="text-[clamp(1.9rem,4.9vh,3rem)] font-bold leading-tight text-[#811f24] dark:text-[#ffe199]">
            {won ? (tied ? 'Equipes campeãs' : 'Equipe campeã') : 'Grande Resultado'}
          </h2>
          <div className="podium-flourish" aria-hidden="true">✦</div>
          {won ? (
            <ul data-champions className={clsx('flex flex-wrap justify-center gap-x-5 gap-y-1 font-bold leading-tight', tied ? 'text-xl' : 'text-3xl')}>
              {winners.map(team => (
                <li key={team.id} className={clsx('max-w-full break-words', getTeamPresetById(team.id)?.theme.configAccent)}>{team.name}</li>
              ))}
            </ul>
          ) : <p className="text-lg italic text-[#695039] dark:text-[#dfc9a9]">Quem conquistará a taça?</p>}
        </div>
      </div>
    </BookPage>
  );
}

export function StandingsPage({ count, revealed = [], actions }: {
  count: number; revealed?: Standing[]; actions?: ReactNode;
}) {
  return (
    <BookPage side="right" title="Classificação" pageNumber={6}
      footer={<><span>Resultado da gincana</span><span>{count} equipes</span></>}>
      <div className="flex min-h-0 flex-1 flex-col justify-center gap-[clamp(.65rem,2.7vh,2rem)] px-4 py-3">
        <h2 className="text-center text-[clamp(1.6rem,4vh,2.2rem)] font-bold leading-tight text-[#6e291c] dark:text-[#efd492]">
          Classificação final
        </h2>
        <ol aria-live="polite" aria-label="Classificação das equipes" className="flex min-h-0 flex-col gap-[clamp(.4rem,1.25vh,1rem)] overflow-y-auto">
          {Array.from({ length: count - revealed.length }, (_, index) => (
            <li key={index} className="podium-row border-dashed border-[#bfa77b] bg-[#b9924a]/5 text-[#88672f] dark:border-[#745938] dark:text-[#cfb580]">
              <LockKeyhole aria-hidden="true" className="mx-3 size-5" strokeWidth={1.5} />
              <span className="italic">A revelar</span>
              <span className="grow border-b border-dotted border-current opacity-50" />
              <span aria-hidden="true">✦</span>
            </li>
          ))}
          {revealed.map(({ team, score, place, correct, steals }) => {
            const theme = getTeamPresetById(team.id)?.theme;
            return (
              <li key={team.id} data-place={place} className={clsx('podium-row podium-entry', theme?.configCard)}>
                <span className={clsx('podium-medal', place === 1 && 'podium-gold')}>{place}º</span>
                <div className="min-w-0 flex-1">
                  <h3 className={clsx('break-words text-[clamp(1.25rem,1.45vw,1.7rem)] font-bold leading-tight', theme?.configAccent)}>{team.name}</h3>
                  <p className="mt-0.5 text-[clamp(.95rem,1.05vw,1.25rem)] leading-tight">
                    {correct} {correct === 1 ? 'acerto direto' : 'acertos diretos'} · {steals} {steals === 1 ? 'roubo' : 'roubos'}
                  </p>
                </div>
                <span className="shrink-0 text-3xl font-bold tabular-nums">{score} <span className="text-sm">pts</span></span>
              </li>
            );
          })}
        </ol>
        <div className="flex h-11 shrink-0 justify-center gap-3">{actions}</div>
      </div>
    </BookPage>
  );
}

export default function FinalPodium({ onBack, onNewGame }: { onBack: () => void; onNewGame: () => void }) {
  const { gameState } = useGame();
  const [step, setStep] = useState(0);
  const [exit, setExit] = useState(false);
  const revealButton = useRef<HTMLButtonElement>(null);
  const lastClick = useRef(-Infinity);
  const [podium] = useState(() => gameState && getPodium(gameState));
  const [winners] = useState(() => podium?.standings.filter(entry => entry.place === 1).map(entry => entry.team) ?? []);
  useEffect(() => () => stopEffect(), []);
  if (!gameState || !podium) return null;

  const { standings, positions } = podium;
  const done = step === positions.length;
  const revealed = step === 0 ? [] : standings.filter(entry => entry.place >= positions[step - 1]);
  function reveal() {
    const now = performance.now();
    if (now - lastClick.current < 450) return;
    lastClick.current = now;
    void playEffect(step + 1 === positions.length ? 'victory' : 'roll');
    setStep(step + 1);
  }

  return (
    <div data-podium className="h-full">
      <div className="h-full" {...(exit ? { inert: '' } : {})}>
        <OpenBookLayout title="Grande Resultado" onBack={() => done ? onBack() : setExit(true)}
          toolbar={<>
            <span>Gincana encerrada</span>
            <span>{gameState.history.length} de {gameState.questions.length} perguntas respondidas</span>
          </>}>
          <HonorsPage winners={done ? winners : undefined} />
          <StandingsPage count={standings.length} revealed={revealed} actions={done ? (
            <>
              <Button onClick={() => { if (performance.now() - lastClick.current >= 450) onBack(); }}>Voltar ao Menu</Button>
              <Button autoFocus variant="primary" onClick={() => { if (performance.now() - lastClick.current >= 450) onNewGame(); }}><RotateCcw className="size-4" />Nova Gincana</Button>
            </>
          ) : (
            <button type="button" autoFocus ref={revealButton} data-reveal onClick={reveal}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#c5a059] bg-gradient-to-b from-[#92282a] to-[#701519] px-7 text-base font-bold text-[#ffedba] shadow-md hover:brightness-115 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600">
              {step ? <Crown aria-hidden="true" className="size-5" /> : <Sparkles aria-hidden="true" className="size-5" />}
              {step ? 'Revelar próxima posição' : 'Iniciar revelação'}
            </button>
          )} />
        </OpenBookLayout>
      </div>
      {done && !exit && <Celebration winners={winners} />}
      {exit && <ConfirmDialog title="Sair do pódio?" message="A revelação ainda não terminou. Se voltar ao menu, o resultado será fechado."
        onCancel={() => { setExit(false); requestAnimationFrame(() => revealButton.current?.focus()); }}
        actions={[{ label: 'Voltar ao Menu', onClick: () => { setExit(false); onBack(); } }]} />}
    </div>
  );
}
