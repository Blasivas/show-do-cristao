import { createContext, useContext, useEffect, useReducer, useRef, useState, type ReactNode } from 'react';
import { restoreGame, serializeGame } from '@/game/savedGame';
import type { AnswerResult, GameConfig, GameState, Question, Team, TeamScore } from '@/types/game';
import {
  createGame,
  getCurrentTeam,
  getNextTeam,
  getAvailableQuestions,
  getAnsweredIds,
  getScores,
  getRanking,
  getWinners,
  isGameOver,
  resolveQuestion,
  undoLastPlay,
  finishGame,
} from '@/game/engine';

export type Screen = 'menu' | 'questions' | 'config' | 'board' | 'question-view' | 'podium';

interface GameContextType {
  screen: Screen;
  previousScreen: Screen | null;
  goToScreen: (screen: Screen) => void;
  gameState: GameState | null;
  startGame: (config: GameConfig, questions: Question[]) => void;
  openQuestion: (number: number) => void;
  activeQuestion: { number: number; question: Question } | null;
  resolveCurrentQuestion: (questionId: string, result: AnswerResult, stealResult?: AnswerResult) => void;
  undo: () => void;
  endGame: () => void;
  resetGame: () => Promise<void>;
  loadFailed: boolean;
  saveFailed: boolean;
  retrySave: () => void;
  currentTeam: Team | null;
  nextTeam: Team | null;
  availableQuestions: Question[];
  scores: Record<string, number>;
  ranking: TeamScore[];
  winners: Team[];
  isGameOver: boolean;
}

type Action =
  | { type: 'SET_SCREEN'; screen: Screen }
  | { type: 'START_GAME'; config: GameConfig; questions: Question[] }
  | { type: 'OPEN_QUESTION'; number: number }
  | { type: 'SET_GAME'; gameState: GameState }
  | { type: 'END_GAME' }
  | { type: 'RESET_GAME' };

interface State {
  screen: Screen;
  previousScreen: Screen | null;
  gameState: GameState | null;
  activeQuestionNumber: number | null;
}

const initialState: State = {
  screen: 'menu',
  previousScreen: null,
  gameState: null,
  activeQuestionNumber: null,
};

function gameReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'SET_SCREEN':
      return {
        ...state,
        previousScreen: state.screen,
        screen: action.screen,
        activeQuestionNumber: null,
      };

    case 'START_GAME':
      return {
        screen: 'board',
        previousScreen: state.screen,
        gameState: createGame(action.config, action.questions),
        activeQuestionNumber: null,
      };

    case 'OPEN_QUESTION': {
      const { gameState } = state;
      if (state.screen !== 'board' || !gameState || gameState.finished || !Number.isInteger(action.number)) return state;
      const question = gameState.questions[action.number - 1];
      if (!question || getAnsweredIds(gameState).has(question.id)) return state;
      return { ...state, screen: 'question-view', previousScreen: state.screen, activeQuestionNumber: action.number };
    }

    case 'SET_GAME':
      return { ...state, gameState: action.gameState };

    case 'END_GAME': {
      if (!state.gameState) return state;
      return {
        screen: 'podium',
        previousScreen: state.screen,
        gameState: finishGame(state.gameState),
        activeQuestionNumber: null,
      };
    }

    case 'RESET_GAME':
      return {
        screen: 'menu',
        previousScreen: state.screen,
        gameState: null,
        activeQuestionNumber: null,
      };

    default:
      return state;
  }
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const lastWrite = useRef(0);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const content = await window.showDoCristao.game.read();
        if (active && content !== null) dispatch({ type: 'SET_GAME', gameState: restoreGame(content) });
      } catch {
        if (active) setLoadFailed(true);
      } finally {
        if (active) setLoading(false);
      }
    }
    void load();
    return () => { active = false; };
  }, []);

  async function save(gameState: GameState) {
    const request = ++lastWrite.current;
    try {
      await window.showDoCristao.game.write(serializeGame(gameState));
      if (request === lastWrite.current) setSaveFailed(false);
    } catch {
      if (request === lastWrite.current) setSaveFailed(true);
    }
  }

  function record(gameState: GameState) {
    dispatch({ type: 'SET_GAME', gameState });
    void save(gameState);
  }

  const goToScreen = (screen: Screen) => dispatch({ type: 'SET_SCREEN', screen });
  const startGame = (config: GameConfig, questions: Question[]) => {
    setLoadFailed(false);
    dispatch({ type: 'START_GAME', config, questions });
  };
  const openQuestion = (number: number) => dispatch({ type: 'OPEN_QUESTION', number });
  const resolveCurrentQuestion = (questionId: string, result: AnswerResult, stealResult?: AnswerResult) => {
    const { gameState, activeQuestionNumber } = state;
    if (state.screen !== 'question-view' || !gameState || !activeQuestionNumber) return;
    if (gameState.questions[activeQuestionNumber - 1]?.id !== questionId || getAnsweredIds(gameState).has(questionId)) return;
    record(resolveQuestion(gameState, questionId, result, stealResult));
  };
  const undo = () => {
    if (state.screen === 'board' && state.gameState?.history.length) record(undoLastPlay(state.gameState));
  };
  const endGame = () => dispatch({ type: 'END_GAME' });
  const resetGame = async () => {
    await window.showDoCristao.game.write(null);
    lastWrite.current++;
    setSaveFailed(false);
    dispatch({ type: 'RESET_GAME' });
  };

  if (loading) return null;

  const currentTeam = state.gameState ? getCurrentTeam(state.gameState) : null;
  const nextTeam = state.gameState ? getNextTeam(state.gameState) : null;
  const availableQuestions = state.gameState ? getAvailableQuestions(state.gameState) : [];
  const scores = state.gameState ? getScores(state.gameState) : {};
  const ranking = state.gameState ? getRanking(state.gameState) : [];
  const winners = state.gameState ? getWinners(state.gameState) : [];
  const gameOver = state.gameState ? isGameOver(state.gameState) : false;
  const number = state.activeQuestionNumber;
  const question = number === null ? undefined : state.gameState?.questions[number - 1];
  const activeQuestion = number !== null && question ? { number, question } : null;

  return (
    <GameContext.Provider
      value={{
        screen: state.screen,
        previousScreen: state.previousScreen,
        goToScreen,
        gameState: state.gameState,
        startGame,
        openQuestion,
        activeQuestion,
        resolveCurrentQuestion,
        undo,
        endGame,
        resetGame,
        loadFailed,
        saveFailed,
        retrySave: () => { if (state.gameState) void save(state.gameState); },
        currentTeam,
        nextTeam,
        availableQuestions,
        scores,
        ranking,
        winners,
        isGameOver: gameOver,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame(): GameContextType {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame deve ser usado dentro de um GameProvider');
  return ctx;
}
