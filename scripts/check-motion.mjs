// Executado dentro da janela. Mede o movimento real, sem pausar ou avançar o relógio.
export async function checkMotion(resume, previewPodium) {
  const find = selector => document.querySelector(selector);
  async function wait(label, condition) {
    const start = performance.now();
    while (!condition()) {
      if (performance.now() - start > 3500) throw new Error(`Não foi possível observar ${label}.`);
      await new Promise(requestAnimationFrame);
    }
  }
  const ready = selector => wait(selector, () => !find('[data-book-transition]') && find(selector)?.matches(':enabled'));
  async function rotation(trigger, selector, field) {
    await ready(trigger);
    find(trigger).click();
    const angles = new Set();
    await wait(`a rotação de ${selector} ao clicar em ${trigger}`, () => {
      const layer = find(selector);
      const angle = Math.abs(Number(layer?.dataset[field]));
      const face = layer?.querySelector(field === 'bookAngle' ? '#cover-flipper' : '[data-turn-segment]');
      if (face && angle > 8 && angle < 172) angles.add(getComputedStyle(face).transform);
      return angles.size >= 2;
    });
    await wait(`o fim de ${selector}`, () => !find(selector));
  }
  await wait('a janela com movimento completo', () => !document.hidden && !matchMedia('(prefers-reduced-motion: reduce)').matches);
  await ready('[data-menu-target="config"]');
  await document.fonts.ready;
  // O evento show pode anteceder o fim da maximização da janela no Windows.
  await new Promise(resolve => setTimeout(resolve, 350));
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  const button = label => [...document.querySelectorAll('button')].find(element => element.textContent.trim() === label);
  if (resume) {
    await rotation('[data-menu-target="board"]', '[data-book-transition="opening"]', 'bookAngle');
    await ready('[data-game-board] [data-book-primary]');
    button('Encerrar Gincana').click();
    await ready('[role="dialog"] button');
    await rotation('[role="dialog"] button:last-child:not([title])', '[data-page-turn="next"]', 'turnAngle');
    await ready('[data-reveal]');
    if (find('[data-place]') || find('[data-champions]')) throw new Error('O resultado foi revelado antes da hora.');
    if (previewPodium) return;
    for (let i = 0; i < 2 && find('[data-reveal]'); i++) {
      find('[data-reveal]').click();
      await wait('a revelação da posição', () => find('[data-champions]') || find('[data-place]'));
      if (!find('[data-champions]')) await new Promise(resolve => setTimeout(resolve, 550));
    }
    await wait('a comemoração', () => find('[data-champions]') && document.getAnimations().some(a => a.animationName === 'cup-victory' && a.playState === 'running'));
    await wait('o fim da comemoração da taça', () => !document.getAnimations().some(a => a.animationName === 'cup-victory' && a.playState === 'running'));
    button('Voltar ao Menu').click();
    await ready('[data-menu-target="config"]');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) throw new Error('A janela perdeu as animações.');
    return;
  }
  await rotation('[data-menu-target="questions"]', '[data-book-transition="opening"]', 'bookAngle');
  await rotation('[aria-label="Próxima folha"]', '[data-page-turn="next"]', 'turnAngle');
  await rotation('[aria-label="Folha anterior"]', '[data-page-turn="prev"]', 'turnAngle');
  await rotation('[aria-label="Voltar ao menu inicial"]', '[data-book-transition="closing"]', 'bookAngle');
  await rotation('[data-menu-target="config"]', '[data-book-transition="opening"]', 'bookAngle');
  await rotation('[data-book-primary]', '[data-game-start-turn] [data-page-turn="next"]', 'turnAngle');
  await ready('[data-question-number="1"]');
  find('[data-question-number="1"]').click();
  await wait('a abertura da pergunta', () => document.getAnimations().some(animation => {
    const progress = animation.effect.getComputedTiming().progress;
    return animation.id === 'question-paper-open' && progress > 0 && progress < 1;
  }));
  await wait('o fim da abertura da pergunta', () => !find('[data-question-opening]'));
  find('ol[aria-label="Alternativas"] button').click();
  await wait('a seleção da alternativa', () => button('Confirmar resposta')?.matches(':enabled'));
  button('Confirmar resposta').click();
  await wait('o resultado da pergunta', () => find('footer [role="status"]'));
  button('Revelar resposta')?.click();
  await wait('a conclusão da rodada', () => !button('Revelar resposta'));
  if (!await window.showDoCristao.game.read()) throw new Error('A partida de teste não foi salva.');
}
