import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { GameProvider, useGame } from '@/contexts/GameContext';
import MainMenu from '@/pages/MainMenu';
import QuestionManager from '@/pages/QuestionManager';
import GameConfig from '@/pages/GameConfig';
import FinalPodium from '@/pages/FinalPodium';
import GameBoard from '@/pages/GameBoard';
import { useBookTransition, type BookMotion } from '@/components/useBookTransition';
import { playBookOpenSound, playBookCloseSound } from '@/services/audioService';

type BookScreen = BookMotion['target'];

function GameApp() {
  const { screen, goToScreen } = useGame();
  const playing = screen === 'board' || screen === 'question-view';
  const menuScreen = screen === 'menu';
  const openConfigAfterClose = useRef(false);
  const [motion, setMotion] = useState<BookMotion | null>(null);
  const activeMotion = useRef<BookMotion | null>(null);
  const focusAfterMotion = useRef<{ screen: 'menu' | BookScreen; target: BookScreen } | null>(null);

  const openBook = (target: BookScreen, startTransform: string) => {
    if (activeMotion.current || !menuScreen) return;
    const next: BookMotion = { direction: 'opening', target, startTransform };
    activeMotion.current = next;
    playBookOpenSound();
    setMotion(next);
  };

  const closeBook = () => {
    if (activeMotion.current || (screen !== 'questions' && screen !== 'config' && screen !== 'podium')) return;
    const next: BookMotion = { direction: 'closing', target: screen, startTransform: 'rotateX(4deg) rotateY(-10deg)' };
    activeMotion.current = next;
    playBookCloseSound();
    setMotion(next);
  };

  const finishMotion = useCallback(() => {
    const current = activeMotion.current;
    if (!current) return;
    activeMotion.current = null;
    const nextScreen = current.direction === 'opening' ? current.target : 'menu';
    focusAfterMotion.current = { screen: nextScreen, target: current.target };
    goToScreen(nextScreen);
    setMotion(null);
  }, [goToScreen]);

  useBookTransition(motion, finishMotion);

  useLayoutEffect(() => {
    if (motion || !focusAfterMotion.current) return;
    const next = focusAfterMotion.current;
    focusAfterMotion.current = null;
    if (next.screen === 'menu' && openConfigAfterClose.current) {
      openConfigAfterClose.current = false;
      openBook('config', 'rotateX(4deg) rotateY(-10deg)');
      return;
    }
    const selector = next.screen === 'menu'
      ? `[data-menu-target="${next.target === 'podium' ? 'config' : next.target}"]`
      : '[aria-label="Voltar ao menu inicial"]';
    document.querySelector<HTMLButtonElement>(selector)?.focus({ preventScroll: true });
  }, [motion, screen]);

  useLayoutEffect(() => () => { activeMotion.current = null; }, []);

  const destination = motion?.target ?? (screen === 'questions' || screen === 'config' || screen === 'podium' ? screen : null);
  const inactiveProps = motion ? { inert: '' } : {};

  if (playing && !motion) return <GameBoard />;

  return (
    <div data-book-navigation="true" data-book-transition={motion?.direction} aria-busy={Boolean(motion)} className="relative h-full w-full overflow-hidden">
      {destination && (
        <div key={destination} data-book-destination={destination} {...inactiveProps} aria-hidden={motion ? true : undefined} className="absolute inset-0 h-full w-full">
          {destination === 'board' && <GameBoard />}
          {destination === 'questions' && <QuestionManager onBack={closeBook} />}
          {destination === 'config' && <GameConfig onBack={closeBook} />}
          {destination === 'podium' && <FinalPodium onBack={closeBook} onNewGame={() => {
            openConfigAfterClose.current = true;
            closeBook();
          }} />}
        </div>
      )}
      {(menuScreen || motion) && (
        <div key="menu" data-book-menu="true" {...inactiveProps} aria-hidden={motion ? true : undefined} className="absolute inset-0 h-full w-full">
          <MainMenu busy={Boolean(motion)} onOpen={openBook} />
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <GameProvider>
      <GameApp />
    </GameProvider>
  );
}
