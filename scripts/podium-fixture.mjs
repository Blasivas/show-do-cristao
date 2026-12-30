// Partida curta para conferir quatro colocações no perfil temporário do Electron.
export function podiumFixture(questions) {
  const teams = ['Sarça Verde', 'Chama Dourada', 'Vinho Carmesim', 'Safira Celeste']
    .map((name, i) => ({ id: `equipe-${i + 1}`, name }));
  return {
    version: 1,
    config: { teams, timerSeconds: 30, allowSteal: true },
    questions,
    history: [
      { number: 15, result: 'correct' },
      { number: 1, result: 'correct' },
      { number: 2, result: 'wrong', steal: 'correct' },
      { number: 8, result: 'correct' },
      { number: 9, result: 'correct' },
      { number: 3, result: 'wrong', steal: 'correct' },
    ],
  };
}
