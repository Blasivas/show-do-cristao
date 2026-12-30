import { app, ipcMain, type IpcMainInvokeEvent } from 'electron';
import fs from 'node:fs/promises';
import path from 'node:path';
import { writeAtomic } from './writeAtomic';

export function registerGameIpc(isTrustedUrl: (url: string) => boolean) {
  const file = path.join(app.getPath('userData'), 'partida.json');
  let pending = Promise.resolve();

  // Uma leitura após recarregar a janela deve aguardar a última resposta.
  function enqueue<T>(event: IpcMainInvokeEvent, operation: () => Promise<T>) {
    if (!event.senderFrame || !isTrustedUrl(event.senderFrame.url)) throw new Error('Origem não autorizada.');
    const result = pending.then(operation);
    pending = result.then(() => {}, () => {});
    return result;
  }

  ipcMain.handle('game:read', event => enqueue(event, async () => {
    try {
      return await fs.readFile(file, 'utf8');
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null;
      throw error;
    }
  }));
  ipcMain.handle('game:write', (event, content: unknown) => enqueue(event, async () => {
    if (content === null) return fs.rm(file, { force: true });
    if (typeof content !== 'string') throw new Error('Partida inválida.');
    await writeAtomic(file, content);
  }));

  return () => pending;
}
