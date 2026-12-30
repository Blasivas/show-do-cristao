import { describe, expect, it } from 'vitest';
import { createGame, getAvailableQuestions, getCurrentTeam, getScores, resolveQuestion, undoLastPlay } from './engine';
import { restoreGame, serializeGame } from './savedGame';
import type { GameConfig, Question } from '@/types/game';

const config: GameConfig = {
  teams: [{ id: 'equipe-2', name: 'Amarela' }, { id: 'equipe-1', name: 'Verde' }],
  timerSeconds: null,
  allowSteal: true,
};
const questions: Question[] = [
  { id: 'q2', text: 'Primeira', options: ['a', 'b', 'c', 'd'], correctIndex: 3, difficulty: 'facil' },
  { id: 'q1', text: 'Segunda', options: ['e', 'f', 'g', 'h'], correctIndex: 0, difficulty: 'dificil' },
];
const first = resolveQuestion(createGame(config, questions), 'q1', 'wrong', 'correct');
const saved = serializeGame(first);

describe('retomada da gincana', () => {
  it('preserva o número do mural, a ordem das equipes, as regras e os pontos do roubo', () => {
    const restored = restoreGame(saved);
    expect(restored.config).toEqual(config);
    expect(getAvailableQuestions(restored).map(q => q.text)).toEqual(['Primeira']);
    expect(getCurrentTeam(restored)).toEqual(config.teams[1]);
    expect(getScores(restored)).toEqual({ 'equipe-2': 0, 'equipe-1': 15 });
    expect(restored.questions[1].options).toEqual(questions[1].options);
  });

  it('retoma o mural esgotado e permite desfazer até a primeira pergunta', () => {
    const complete = restoreGame(serializeGame(resolveQuestion(first, 'q2', 'correct')));
    expect(getAvailableQuestions(complete)).toHaveLength(0);
    expect(getScores(complete)['equipe-1']).toBe(25);
    const empty = restoreGame(serializeGame(undoLastPlay(undoLastPlay(complete))));
    expect(getAvailableQuestions(empty)).toHaveLength(2);
    expect(getCurrentTeam(empty)).toEqual(config.teams[0]);
    expect(getScores(empty)['equipe-1']).toBe(0);
  });

  it.each([
    ['versão desconhecida', { version: 2 }],
    ['equipe repetida', { config: { ...config, teams: [config.teams[0], config.teams[0]] } }],
    ['tempo inválido', { config: { ...config, timerSeconds: -1 } }],
    ['roubo desativado', { config: { ...config, allowSteal: false } }],
    ['perguntas ausentes', { questions: [] }],
    ['pergunta inexistente', { history: [{ number: 3, result: 'correct' }] }],
    ['pergunta repetida', { history: Array(2).fill({ number: 1, result: 'wrong' }) }],
    ['resultado inválido', { history: [{ number: 1, result: 'yes' }] }],
    ['roubo após acerto', { history: [{ number: 1, result: 'correct', steal: 'wrong' }] }],
  ])('recusa %s', (_, patch) => {
    expect(() => restoreGame(JSON.stringify({ ...JSON.parse(saved), ...patch }))).toThrow();
  });
});
