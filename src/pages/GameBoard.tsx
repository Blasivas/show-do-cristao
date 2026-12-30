import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { Flag, Undo2, Eye } from 'lucide-react';
import Button from '@/components/Button';
import Modal from '@/components/Modal';
import ConfirmDialog from '@/components/ConfirmDialog';
import OpenBookLayout from '@/components/OpenBookLayout';
import QuestionBoard from '@/components/QuestionBoard';
import { useGame } from '@/contexts/GameContext';
import { getAnsweredIds } from '@/game/engine';
import { getTeamPresetById } from '@/game/teams';
import QuestionView from './QuestionView';
import PageTurnLayer from '@/components/PageTurnLayer';
import { HonorsPage, StandingsPage } from './FinalPodium';
import { playPageFlipSound } from '@/services/audioService';

type Dialog = 'end' | 'undo' | 'reveal' | 'scores';

export default function GameBoard() {
  const { gameState, currentTeam, nextTeam, activeQuestion, openQuestion, resolveCurrentQuestion,
    goToScreen, clearSavedGame, endGame, screen, isGameOver, undo, scores, saveFailed, retrySave } = useGame();
  const [dialog, setDialog] = useState<Dialog | null>(null);
  const [ending, setEnding] = useState(false);
  const [turning, setTurning] = useState(false);
  const [endFailed, setEndFailed] = useState(false);
  const [openingFrom, setOpeningFrom] = useState<DOMRect | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const lastChosen = useRef<number | null>(null);
  const choosing = useRef(false);
  const restoreFocus = useRef<HTMLElement | null>(null);
  const viewingQuestion = activeQuestion !== null;
  const finishOpening = useCallback(() => setOpeningFrom(null), []);

  useLayoutEffect(() => {
    if (viewingQuestion) return;
    choosing.current = false;
    const number = lastChosen.current;
    const card = number === null ? null : board.current?.querySelector<HTMLButtonElement>(`[data-question-number="${number}"]:not(:disabled)`);
    (card ?? heading.current)?.focus({ preventScroll: true });
  }, [viewingQuestion]);

  useLayoutEffect(() => {
    if (dialog || !restoreFocus.current) return;
    const target = restoreFocus.current;
    restoreFocus.current = null;
    (target.matches(':disabled') ? heading.current : target)?.focus();
  }, [dialog]);

  function openDialog(next: Dialog) {
    restoreFocus.current = next === 'end'
      ? board.current?.querySelector<HTMLButtonElement>('[data-book-primary]') ?? null
      : document.activeElement as HTMLElement;
    setEndFailed(false);
    setDialog(next);
  }

  const closeDialog = () => setDialog(null);

  useLayoutEffect(() => {
    if (screen === 'board' && isGameOver) openDialog('end');
  }, [screen, isGameOver]);

  useLayoutEffect(() => {
    if (!turning) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finish = () => { if (preference.matches || document.hidden) endGame(); };
    preference.addEventListener('change', finish);
    document.addEventListener('visibilitychange', finish);
    finish();
    return () => {
      preference.removeEventListener('change', finish);
      document.removeEventListener('visibilitychange', finish);
    };
  }, [turning, endGame]);

  async function confirmEnd() {
    setEnding(true);
    try {
      await clearSavedGame();
    } catch {
      setEndFailed(true);
      setEnding(false);
      return;
    }
    if (!gameState?.history.length) return endGame();
    closeDialog();
    playPageFlipSound();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.hidden) endGame();
    else setTurning(true);
  }

  if (!gameState || !currentTeam) {
    return (
      <main className="flex h-full flex-col items-center justify-center gap-4">
        <p>Nenhuma partida em andamento.</p>
        <button type="button" className="underline" onClick={() => goToScreen('menu')}>Voltar ao menu inicial</button>
      </main>
    );
  }

  const answeredIds = getAnsweredIds(gameState);
  const remaining = gameState.questions.length - answeredIds.size;
  const teamPreset = getTeamPresetById(currentTeam.id);
  const inactive = Boolean(dialog) || viewingQuestion || turning;
  const inactiveProps = inactive ? { inert: '' } : {};

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-b from-[#fdfbf7] via-[#faf7f0] to-[#f3ebd9] font-serif text-[#2c1d11] dark:from-[#18110b] dark:via-[#120a06] dark:to-[#0a0503] dark:text-[#ede6d8]">
      <div ref={board} data-game-board="true" hidden={viewingQuestion && !openingFrom} aria-hidden={inactive || undefined} {...inactiveProps} className="isolate h-full">
        <OpenBookLayout
          title="Mural da Gincana Bíblica"
          headingRef={heading}
          pagesBusy={turning}
          pagesOverlay={turning && (
            <PageTurnLayer direction="next" onComplete={endGame}
              front={<QuestionBoard side="right" questions={gameState.questions} answeredIds={answeredIds} />}
              back={<HonorsPage />}
            />
          )}
          onBack={() => openDialog('end')}
          actions={
            <Button className="h-8" disabled={!gameState.history.length} onClick={() => openDialog('undo')}>
              <Undo2 aria-hidden="true" className="size-4" /> Desfazer
            </Button>
          }
          primaryAction={{ label: 'Encerrar Gincana', icon: <Flag aria-hidden="true" className="size-4" />, onClick: () => openDialog('end') }}
          toolbar={
            <div className="flex w-full items-center justify-between gap-4">
              <p className="truncate text-[clamp(.95rem,1.15vw,1.25rem)] text-[#513620] dark:text-[#ead9bc]" aria-live="polite">
                {isGameOver ? (remaining === 0 ? 'Todas as perguntas foram respondidas' : 'Partida encerrada') : (
                  <>Vez de escolher{' '}<strong className={teamPreset?.theme.configAccent} title={currentTeam.name}>{currentTeam.name}</strong></>
                )}
              </p>
              <div className="flex shrink-0 items-center gap-4">
                <p className="text-[clamp(.875rem,1vw,1.1rem)] tabular-nums"><strong>{remaining}</strong> de {gameState.questions.length} disponíveis</p>
                <button type="button" onClick={() => openDialog('reveal')}
                  className="inline-flex items-center gap-1.5 border-l border-current/30 py-1 pl-4 text-[11px] hover:underline">
                  <Eye aria-hidden="true" className="size-3.5" /> Ver placar
                </button>
              </div>
            </div>
          }
        >
          {(['left', 'right'] as const).map(side => turning && side === 'right' ? (
            <StandingsPage key={side} count={gameState.config.teams.length} />
          ) : (
            <QuestionBoard key={side} side={side} questions={gameState.questions} answeredIds={answeredIds} finished={gameState.finished} onChoose={(number, card) => {
              if (choosing.current || dialog) return;
              choosing.current = true;
              lastChosen.current = number;
              setOpeningFrom(card.getBoundingClientRect());
              playPageFlipSound();
              openQuestion(number);
            }} />
          ))}
        </OpenBookLayout>
      </div>

      {activeQuestion && (
        <QuestionView
          {...activeQuestion}
          team={currentTeam}
          stealTeam={gameState.config.allowSteal ? nextTeam : null}
          timerSeconds={gameState.config.timerSeconds}
          openingFrom={openingFrom}
          onOpened={finishOpening}
          onResolve={(result, stealResult) => resolveCurrentQuestion(activeQuestion.question.id, result, stealResult)}
          onBack={() => {
            finishOpening();
            goToScreen('board');
          }}
        />
      )}

      {saveFailed && !dialog && (
        <div role="alert" className="absolute left-1/2 top-1 z-50 flex -translate-x-1/2 items-center gap-3 rounded-lg bg-red-950 px-4 py-2 text-sm text-white shadow-lg">
          A partida não foi salva.
          <button type="button" className="underline" onClick={retrySave}>Tentar novamente</button>
        </div>
      )}

      {dialog === 'undo' && (
        <ConfirmDialog
          title="Desfazer a última jogada?"
          message="A pergunta voltará a ficar disponível. O placar e a vez de escolher voltarão ao estado anterior, inclusive se houve roubo."
          onCancel={closeDialog}
          actions={[{ label: 'Sim, desfazer', onClick: () => { undo(); closeDialog(); } }]}
        />
      )}

      {dialog === 'reveal' && (
        <ConfirmDialog
          title="Mostrar o placar?"
          message="Todos que estiverem vendo a tela poderão ver os pontos das equipes."
          onCancel={closeDialog}
          actions={[{ label: 'Mostrar placar', onClick: () => setDialog('scores') }]}
        />
      )}

      {dialog === 'scores' && (
        <Modal title="Placar da gincana" onClose={closeDialog}
          footer={<Button autoFocus onClick={closeDialog}>Ocultar placar</Button>}>
          <dl className="space-y-2.5">
            {gameState.config.teams.map(team => {
              const theme = getTeamPresetById(team.id)?.theme;
              return (
                <div key={team.id} className={`flex items-center justify-between gap-4 rounded-lg border px-5 py-3 ${theme?.configCard}`}>
                  <dt className={`break-all text-lg font-bold ${theme?.configAccent}`}>{team.name}</dt>
                  <dd className="shrink-0 text-2xl font-bold tabular-nums">{scores[team.id]} <span className="text-sm font-normal">pts</span></dd>
                </div>
              );
            })}
          </dl>
        </Modal>
      )}

      {dialog === 'end' && (
        <ConfirmDialog
          title={remaining ? 'Encerrar a Partida' : 'Todas as perguntas foram respondidas'}
          message={endFailed ? 'Não foi possível apagar a partida salva. Tente novamente ou continue jogando.'
            : !gameState.history.length ? 'Nenhuma pergunta foi respondida. Deseja encerrar e voltar ao menu sem exibir o pódio?'
            : <>{remaining > 0 && <p>{remaining === 1 ? 'Ainda há uma pergunta disponível.' : `Ainda há ${remaining} perguntas disponíveis.`}</p>}
              <p>Encerrar a gincana e abrir o pódio? Você decide quando revelar cada posição. Depois de encerrar, não será possível desfazer jogadas ou retomar a partida.</p></>}
          cancelLabel={remaining ? 'Continuar Partida' : 'Voltar ao mural'}
          busy={ending}
          onCancel={closeDialog}
          actions={[{ label: 'Sim, Encerrar', variant: 'danger', onClick: confirmEnd }]}
        />
      )}
    </div>
  );
}
