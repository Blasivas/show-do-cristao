import { checkMotion } from './check-motion.mjs';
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
