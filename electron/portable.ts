import { randomUUID } from 'node:crypto';
import { mkdirSync, unlinkSync, writeFileSync } from 'node:fs';
import path from 'node:path';

// O lançador extrai o Electron em %TEMP%. Apenas o diretório do .exe externo acompanha a cópia.
export function preparePortableData(directory: string) {
  const data = path.join(directory, 'Dados');
  const session = path.join(data, 'Perfil');
  const questions = path.join(data, 'perguntas');
  for (const folder of [data, session, questions]) {
    mkdirSync(folder, { recursive: true });
    // Uma pasta já existente também pode estar protegida contra gravação.
    const probe = path.join(folder, `.teste-${randomUUID()}.tmp`);
    writeFileSync(probe, '', { flag: 'wx' });
    unlinkSync(probe);
  }
  return { data, session };
}
