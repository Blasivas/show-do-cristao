import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getAudioLevel, getAudioSettings, loadAudioSettings, setVolume, subscribeAudio, toggleMute } from './audioSettings';

const storage = { getItem: vi.fn(), setItem: vi.fn() };

beforeEach(() => {
  vi.resetAllMocks();
  vi.stubGlobal('localStorage', storage);
  setVolume(50);
});

afterEach(() => vi.unstubAllGlobals());

describe('volume e mudo da gincana', () => {
  it.each([null, 'inválido', '{}', '{"volume":110,"muted":true}', '{"volume":-10,"muted":false}', '{"volume":10,"muted":"sim"}'])(
    'adota 50%% com a preferência ausente ou inválida %s', content => {
      storage.getItem.mockReturnValue(content);
      expect(loadAudioSettings()).toEqual({ volume: 50, muted: false });
    },
  );

  it('preserva o volume escolhido ao silenciar e restaurar o som', () => {
    setVolume(73);
    toggleMute();
    expect(getAudioLevel()).toBe(0);
    storage.getItem.mockReturnValue(storage.setItem.mock.lastCall?.[1]);
    expect(loadAudioSettings()).toEqual({ volume: 73, muted: true });
    toggleMute();
    expect(getAudioLevel()).toBe(0.73);
  });

  it('limita o volume e permite reativar o som a partir de zero', () => {
    setVolume(200);
    expect(getAudioLevel()).toBe(1);
    setVolume(-5);
    expect(getAudioLevel()).toBe(0);
    toggleMute();
    expect(getAudioLevel()).toBe(0.5);
    setVolume(NaN);
    expect(getAudioSettings().volume).toBe(50);
  });

  it('sincroniza o painel com o volume da sessão mesmo quando não pode gravar', () => {
    storage.setItem.mockImplementation(() => { throw new Error('Indisponível'); });
    const update = vi.fn();
    const unsubscribe = subscribeAudio(update);
    toggleMute();
    setVolume(16);
    expect(getAudioLevel()).toBe(0.16);
    unsubscribe();
    setVolume(17);
    expect(update).toHaveBeenCalledTimes(2);
  });
});
