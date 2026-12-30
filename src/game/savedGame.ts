import { createGame, resolveQuestion } from './engine';
import { parseQuestions, serializeQuestions } from './questions';
import type { AnswerResult, GameState } from '@/types/game';

// Os números pertencem ao mural desta partida, mesmo se o cadastro mudar depois.
export function serializeGame(game: GameState): string {
  const numbers = new Map(game.questions.map((question, index) => [question.id, index + 1]));
  return JSON.stringify({
    version: 1,
    config: game.config,
    questions: serializeQuestions(game.questions),
    history: game.history.map(play => ({
      number: numbers.get(play.questionId),
      result: play.result,
      steal: play.steal?.result,
    })),
  });
}

function isResult(value: unknown): value is AnswerResult {
  return value === 'correct' || value === 'wrong';
}

export function restoreGame(content: string): GameState {
  const { version, config, questions, history } = JSON.parse(content);
  if (version !== 1 || !Array.isArray(history) || !Array.isArray(config?.teams)
    || !config.teams.every((team: unknown) => team && typeof team === 'object'
      && 'id' in team && typeof team.id === 'string' && team.id.trim()
      && 'name' in team && typeof team.name === 'string' && team.name.trim())
    || typeof config.allowSteal !== 'boolean'
    || !(config.timerSeconds === null || (Number.isSafeInteger(config.timerSeconds) && config.timerSeconds > 0))) {
    throw new Error('Formato de partida inválido.');
  }

  // Reaplica as regras do jogo sem confiar em totais ou equipes gravados à parte.
  let game = createGame(config, parseQuestions(questions));
  for (const play of history) {
    if (!Number.isInteger(play?.number) || !game.questions[play.number - 1] || !isResult(play.result)
      || (play.steal !== undefined && !isResult(play.steal))) {
      throw new Error('Jogada inválida.');
    }
    game = resolveQuestion(game, game.questions[play.number - 1].id, play.result, play.steal);
  }
  return game;
}
