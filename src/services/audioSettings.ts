export interface AudioSettings {
  volume: number;
  muted: boolean;
}

const KEY = 'show_do_cristao_audio';
const listeners = new Set<() => void>();

export function loadAudioSettings(): AudioSettings {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    if (Number.isInteger(value?.volume) && value.volume >= 0 && value.volume <= 100 && typeof value.muted === 'boolean') {
      return { volume: value.volume, muted: value.muted };
    }
  } catch {
    // A janela continua com a configuração padrão se o armazenamento estiver indisponível.
  }
  return { volume: 50, muted: false };
}

let settings = loadAudioSettings();

export const getAudioSettings = () => settings;
export const getAudioLevel = () => settings.muted ? 0 : settings.volume / 100;

export function subscribeAudio(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

function save(next: AudioSettings) {
  settings = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Mesmo sem persistência, o volume e o mudo funcionam nesta sessão.
  }
  listeners.forEach(listener => listener());
}

export function setVolume(volume: number) {
  if (!Number.isFinite(volume)) return;
  save({ volume: Math.max(0, Math.min(100, Math.round(volume))), muted: false });
}

export function toggleMute() {
  save({ volume: settings.volume || 50, muted: getAudioLevel() > 0 });
}
