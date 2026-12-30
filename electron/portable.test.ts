import { afterEach, describe, expect, it } from 'vitest';
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { preparePortableData } from './portable';

describe('pasta de dados do portátil', () => {
  const temporary: string[] = [];
  function directory() {
    const folder = mkdtempSync(path.join(os.tmpdir(), 'Cristão portátil '));
    temporary.push(folder);
    return folder;
  }

  afterEach(() => {
    for (const folder of temporary.splice(0)) rmSync(folder, { recursive: true, force: true });
  });

  it('mantém perguntas, partida e preferências na própria pasta sem deixar arquivos de teste', () => {
    const folder = directory();
    const { data, session } = preparePortableData(folder);
    expect(data).toBe(path.join(folder, 'Dados'));
    expect(session).toBe(path.join(data, 'Perfil'));
    const questions = path.join(data, 'perguntas');
    expect(readdirSync(data).sort()).toEqual(['Perfil', 'perguntas']);
    for (const file of [path.join(questions, 'perguntas.json'), path.join(data, 'partida.json'), path.join(session, 'Preferences')]) {
      writeFileSync(file, 'preservado');
      preparePortableData(folder);
      expect(readFileSync(file, 'utf8')).toBe('preservado');
    }
    expect(readdirSync(questions)).toEqual(['perguntas.json']);
    expect(readdirSync(session)).toEqual(['Preferences']);
  });

  it('interrompe a preparação quando Dados é um arquivo e preserva seu conteúdo', () => {
    const folder = directory();
    const existing = path.join(folder, 'Dados');
    writeFileSync(existing, 'arquivo existente');
    expect(() => preparePortableData(folder)).toThrow();
    expect(readFileSync(existing, 'utf8')).toBe('arquivo existente');
  });
});
