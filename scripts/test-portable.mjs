import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import pkg from '../package.json' with { type: 'json' };
import { Protocol, freePorts, waitFor } from './electron-protocol.mjs';
import { checkMotion } from './check-motion.mjs';
import { monitorAudio } from './check-audio.mjs';

const name = `ShowDoCristao-Portable-${pkg.version}.exe`;
const source = path.resolve('release', name);
const read = async file => JSON.parse(await fs.readFile(file, 'utf8'));

// Testa uma cópia do lançador, sem apontar --user-data-dir para um perfil artificial.
// A extração e a seleção da pasta Dados precisam funcionar como no duplo clique.
async function launch(folder, verify) {
  const [port] = await freePorts();
  const env = { ...process.env };
  delete env.ELECTRON_RUN_AS_NODE;
  delete env.VITE_DEV_SERVER_URL;
  const child = spawn(path.join(folder, name), [
    '--remote-debugging-address=127.0.0.1', '--remote-debugging-port=' + port,
  ], { cwd: os.tmpdir(), env, windowsHide: true, stdio: 'ignore' });
  const sockets = [];
  let ui;
  try {
    let target;
    await waitFor(async () => {
      const response = await fetch(`http://127.0.0.1:${port}/json/list`, { signal: AbortSignal.timeout(1000) });
      target = (await response.json()).find(page => page.type === 'page' && page.url.endsWith('/app.asar/dist/index.html'));
      return target?.webSocketDebuggerUrl;
    }, 'extração e abertura do portátil', 90000);
    ui = await Protocol.connect(target.webSocketDebuggerUrl, sockets);
    await ui.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
    await ui.send('Network.enable');
    await ui.send('Network.setBlockedURLs', { urls: ['http://*', 'https://*', 'ws://*', 'wss://*'] });
    await waitFor(() => ui.run(() => !!document.querySelector('#bible-stage') && !!window.showDoCristao), 'capa da Bíblia');
    await verify(ui, path.join(folder, 'Dados'));
  } finally {
    if (ui) await ui.run(() => { setTimeout(() => window.close(), 50); }).catch(() => {});
    for (const socket of sockets) socket.close();
    await waitFor(() => child.exitCode !== null, 'fechamento do lançador portátil', 20000);
    assert.equal(child.exitCode, 0);
  }
}

await fs.access(source);
const root = await fs.mkdtemp(path.join(os.tmpdir(), 'sdc-portatil-'));
const first = path.join(root, 'Preparação em casa');
const second = path.join(root, 'Gincana na igreja');
try {
  await fs.mkdir(first);
  await fs.copyFile(source, path.join(first, name));
  const defaults = await read('src/data/perguntas.json');
  const custom = 'Pergunta exclusiva da cópia de teste';
  await launch(first, async (ui, data) => {
    const audio = await monitorAudio(ui);
    assert.equal(await ui.run(() => document.documentElement.classList.contains('light')), true);
    await ui.run(checkMotion, false, false);
    await waitFor(async () => (await audio.peak()) > 0.001, 'sinal de áudio na versão portátil');
    const bank = path.join(data, 'perguntas', 'perguntas.json');
    assert.deepEqual(await read(bank), defaults);
    assert.equal((await read(path.join(data, 'partida.json'))).history.length, 1);
    await ui.run(() => {
      document.querySelector('header:not([data-book-screen-header]) [role="switch"]').click();
      document.querySelector('header:not([data-book-screen-header]) [data-sound-control]').click();
    });
    await ui.run(() => document.querySelector('[aria-label="Silenciar"]').click());
    const edited = structuredClone(defaults);
    edited[0].pergunta = custom;
    const backup = await ui.run(json => window.showDoCristao.questions.replace(json), JSON.stringify(edited));
    assert.equal(path.dirname(backup), path.dirname(bank));
    assert.deepEqual(await read(backup), defaults);
    assert.deepEqual(await read(bank), edited);
    console.log('✓ Capa, viradas, áudio, banco padrão, edição, backup e gravação da partida ao lado do executável.');
  });

  await fs.cp(first, second, { recursive: true });
  await launch(second, async (ui, data) => {
    assert.equal(await ui.run(() => document.documentElement.classList.contains('dark')), true);
    assert.equal(await ui.run(() => document.querySelector('[data-sound-control]').title), 'Som desligado');
    const saved = JSON.parse(await ui.run(() => window.showDoCristao.game.read()));
    assert.deepEqual(saved, await read(path.join(data, 'partida.json')));
    assert.equal(saved.questions[0].pergunta, defaults[0].pergunta);
    const bank = await ui.run(() => window.showDoCristao.questions.readOrCreate('[]'));
    assert.equal(JSON.parse(bank.content)[0].pergunta, custom);
    await ui.run(checkMotion, true, false);
    assert.equal(await ui.run(() => window.showDoCristao.game.read()), null);
    await assert.rejects(fs.access(path.join(data, 'partida.json')), { code: 'ENOENT' });
    assert.equal((await read(path.join(first, 'Dados', 'partida.json'))).history.length, 1);
    console.log('✓ Cópia em novo caminho com acentos e espaços, tema, mudo, perguntas, retomada, pódio e isolamento das pastas.');
  });
} finally {
  assert.equal(path.dirname(root), path.resolve(os.tmpdir()));
  assert.ok(path.basename(root).startsWith('sdc-portatil-'));
  await fs.rm(root, { recursive: true, force: true, maxRetries: 8 });
}
