import { podiumFixture } from './podium-fixture.mjs';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// A revisão e o teste usam a mesma janela do build, sem porta de depuração aberta.
const checkOnly = process.argv.includes('--check');

const previewPodium = !checkOnly && process.argv.includes('--podium');

if (!process.versions.electron) {
  const { default: electron } = await import('electron');
  const script = fileURLToPath(import.meta.url);
  const root = path.dirname(path.dirname(script));
  await fs.access(path.join(root, 'dist-electron/main.js'));
  const profile = await fs.mkdtemp(path.join(os.tmpdir(), 'sdc-animacoes-'));
  const env = { ...process.env };
  delete env.ELECTRON_RUN_AS_NODE;
  delete env.VITE_DEV_SERVER_URL;
  const child = spawn(electron, [script, `--user-data-dir=${profile}`, ...process.argv.slice(2).filter(a => ['--check', '--podium'].includes(a))],
    { cwd: root, env, stdio: ['ignore', 'inherit', 'inherit', 'ipc'], windowsHide: true });
  let passed = false;
  child.on('message', message => { if (message === 'verified') passed = true; });
  const [code] = await once(child, 'exit');
  process.exitCode = passed && code === 0 ? 0 : 1;
  if (checkOnly) await fs.rm(profile, { recursive: true, force: true, maxRetries: 8, retryDelay: 100 });
} else {
  const { app } = await import('electron');
  if (!app.commandLine.getSwitchValue('user-data-dir')) throw new Error('A revisão exige um perfil temporário.');
  const timeout = setTimeout(() => {
    console.error('A janela de revisão não concluiu a verificação das animações.');
    app.exit(1);
  }, 30000);
  app.once('browser-window-created', (_, win) => {
    win.once('show', async () => {
      try {
        const contents = win.webContents;
        contents.debugger.attach('1.3');
        await contents.debugger.sendCommand('Emulation.setEmulatedMedia', {
          features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }],
        });
        // A sessão fica conectada até fechar a janela, inclusive após recarregar a capa.
        const verify = resume => contents.executeJavaScript(`(${checkMotion.toString()})(${resume}, ${previewPodium})`);
        await verify(false);
        if (previewPodium) {
          const questions = JSON.parse(await fs.readFile(new URL('../src/data/perguntas.json', import.meta.url), 'utf8'));
          const demo = JSON.stringify(podiumFixture(questions));
          await contents.executeJavaScript(`window.showDoCristao.game.write(${JSON.stringify(demo)})`);
        }
        const loaded = once(contents, 'did-finish-load');
        contents.reload();
        await loaded;
        await verify(true);
        clearTimeout(timeout);
        process.send('verified');
        console.log('✓ Animações conferidas na janela de revisão. Capa, folhas, início, pergunta, retomada e virada para o pódio passaram.');
        if (checkOnly) win.close();
        else win.focus();
      } catch (error) {
        console.error('Falha na revisão das animações.', error);
        app.exit(1);
      }
    });
  });
  await import('../dist-electron/main.js');
}

// Executado dentro da janela. Mede o movimento real, sem pausar ou avançar o relógio.
async function checkMotion(resume, previewPodium) {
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
