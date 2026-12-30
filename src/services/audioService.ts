import { getAudioLevel, subscribeAudio } from './audioSettings';

// Os arquivos são incluídos no build local pelo Vite.
const files = {
  roll: new URL('../assets/audio/rufar.wav', import.meta.url).href,
  victory: new URL('../assets/audio/vitoria.wav', import.meta.url).href,
};
const samples = new Map<string, Promise<AudioBuffer>>();
let audioCtx: AudioContext | null = null;
let master: GainNode;
let current: GainNode | null = null;
let previewing = false;

function loadSample(context: AudioContext, url: string) {
  const cached = samples.get(url);
  if (cached) return cached;
  const decoding = fetch(url).then(response => {
    if (!response.ok) throw new Error('Efeito sonoro indisponível');
    return response.arrayBuffer();
  }).then(buffer => context.decodeAudioData(buffer));
  samples.set(url, decoding);
  void decoding.catch(() => samples.delete(url));
  return decoding;
}

export function stopEffect(previewOnly = false) {
  const effect = current;
  if (!effect || (previewOnly && !previewing)) return;
  current = null;
  previewing = false;
  effect.gain.cancelScheduledValues(effect.context.currentTime);
  effect.gain.setTargetAtTime(0, effect.context.currentTime, 0.008);
  window.setTimeout(() => effect.disconnect(), 60);
}

subscribeAudio(() => {
  if (!audioCtx) return;
  const level = getAudioLevel();
  master.gain.setTargetAtTime(level, audioCtx.currentTime, 0.008);
  if (!level) stopEffect();
});

function getAudioContext(): AudioContext | null {
  if (!getAudioLevel() || typeof window === 'undefined') return null;
  const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
    master = audioCtx.createGain();
    master.gain.value = getAudioLevel();
    master.connect(audioCtx.destination);
    for (const url of Object.values(files)) void loadSample(audioCtx, url);
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/** Som suave e analógico de folhear página de papel bíblia */
export function playPageFlipSound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const duration = 0.18;
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duration), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (data.length * 0.28));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(850, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + duration);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(master);
    noise.start();
  } catch {
    // áudio silencioso se sem permissão
  }
}

/** Som solene de abertura da Bíblia encadernada (couro nobre + farfalhar de folhas) */
export function playBookOpenSound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // 1. Ressonância grave do couro se abrindo
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(95, now);
    osc.frequency.exponentialRampToValueAtTime(45, now + 0.35);
    oscGain.gain.setValueAtTime(0.12, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc.connect(oscGain);
    oscGain.connect(master);
    osc.start(now);
    osc.stop(now + 0.36);

    // 2. Farfalhar de folhas abrindo em leque
    const duration = 0.32;
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duration), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (data.length * 0.45));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1100, now + 0.05);
    filter.frequency.exponentialRampToValueAtTime(380, now + duration);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.09, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(master);
    noise.start(now + 0.05);
  } catch {
    // silencioso se indisponível
  }
}

/** Som solene de fechamento da Bíblia encadernada (farfalhar das folhas ao fechar + batida surda e aveludada do couro) */
export function playBookCloseSound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // 1. Farfalhar do ar e folhas se recolhendo
    const flutterDuration = 0.28;
    const flutterBuffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * flutterDuration), ctx.sampleRate);
    const flutterData = flutterBuffer.getChannelData(0);
    for (let i = 0; i < flutterData.length; i++) {
      flutterData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (flutterData.length * 0.4));
    }
    const flutterSource = ctx.createBufferSource();
    flutterSource.buffer = flutterBuffer;
    const flutterFilter = ctx.createBiquadFilter();
    flutterFilter.type = 'lowpass';
    flutterFilter.frequency.setValueAtTime(800, now);
    flutterFilter.frequency.exponentialRampToValueAtTime(250, now + flutterDuration);
    const flutterGain = ctx.createGain();
    flutterGain.gain.setValueAtTime(0.06, now);
    flutterGain.gain.exponentialRampToValueAtTime(0.001, now + flutterDuration);
    flutterSource.connect(flutterFilter);
    flutterFilter.connect(flutterGain);
    flutterGain.connect(master);
    flutterSource.start(now);

    // 2. Batida aveludada do couro fechando (impacto surdo)
    const impactTime = now + 0.22;
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(85, impactTime);
    osc.frequency.exponentialRampToValueAtTime(30, impactTime + 0.25);
    oscGain.gain.setValueAtTime(0.16, impactTime);
    oscGain.gain.exponentialRampToValueAtTime(0.001, impactTime + 0.25);
    osc.connect(oscGain);
    oscGain.connect(master);
    osc.start(impactTime);
    osc.stop(impactTime + 0.26);

    // 3. Ruído de contato suave da capa almofadada
    const thudDuration = 0.12;
    const thudBuffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * thudDuration), ctx.sampleRate);
    const thudData = thudBuffer.getChannelData(0);
    for (let i = 0; i < thudData.length; i++) {
      thudData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (thudData.length * 0.25));
    }
    const thudSource = ctx.createBufferSource();
    thudSource.buffer = thudBuffer;
    const thudFilter = ctx.createBiquadFilter();
    thudFilter.type = 'bandpass';
    thudFilter.frequency.setValueAtTime(140, impactTime);
    const thudGain = ctx.createGain();
    thudGain.gain.setValueAtTime(0.08, impactTime);
    thudGain.gain.exponentialRampToValueAtTime(0.001, impactTime + thudDuration);
    thudSource.connect(thudFilter);
    thudFilter.connect(thudGain);
    thudGain.connect(master);
    thudSource.start(impactTime);
  } catch {
    // silencioso se indisponível
  }
}

export type Sound = 'sand' | 'tick' | 'bell' | 'correct' | 'wrong' | 'steal' | 'roll' | 'victory';

/** Cada efeito substitui o anterior com uma rampa curta para evitar estalos. */
export async function playEffect(sound: Sound, { seconds = 5, preview = false } = {}): Promise<boolean> {
  try {
    const ctx = getAudioContext();
    if (!ctx) return false;
    stopEffect();
    const output = ctx.createGain();
    output.connect(master);
    current = output;
    previewing = preview;
    const now = ctx.currentTime;

    if (sound === 'roll' || sound === 'victory') {
      const buffer = await loadSample(ctx, files[sound]);
      if (current !== output) return false;
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      output.gain.value = sound === 'roll' ? 0.57 : 0.68;
      source.connect(output);
      source.start();
      return true;
    }

    function tone(hz: number, endHz: number, length: number, level: number, delay = 0, wave: OscillatorType = 'sine') {
      const start = now + delay;
      const osc = output.context.createOscillator();
      const gain = output.context.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(hz, start);
      osc.frequency.exponentialRampToValueAtTime(endHz, start + length);
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(level, start + Math.min(0.012, length / 8));
      gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
      osc.connect(gain).connect(output);
      osc.start(start);
      osc.stop(start + length);
    }

    switch (sound) {
      case 'sand': {
        const sand = ctx.createBuffer(1, Math.round(ctx.sampleRate * 0.68), ctx.sampleRate);
        const grains = sand.getChannelData(0);
        for (let i = 0; i < grains.length; i++) {
          grains[i] = (Math.random() * 2 - 1) * (Math.random() < 0.05 ? 1 : 0.13);
        }
        const source = ctx.createBufferSource();
        source.buffer = sand;
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 4100;
        output.gain.setValueAtTime(0, now);
        output.gain.linearRampToValueAtTime(0.32, now + 0.08);
        output.gain.linearRampToValueAtTime(0, now + sand.duration);
        source.connect(filter).connect(output);
        source.start();
        break;
      }
      case 'tick': {
        const pitch = seconds % 2 ? 1240 : 940;
        tone(pitch, pitch * 0.64, 0.095, 0.075 + (5 - seconds) * 0.012, 0, 'triangle');
        break;
      }
      case 'bell':
        tone(784, 784, 1.05, 0.13);
        tone(1571, 1571, 0.62, 0.045);
        tone(2090, 2090, 0.36, 0.02);
        break;
      case 'correct':
        tone(660, 660, 0.3, 0.14);
        tone(988, 988, 0.55, 0.16, 0.105);
        break;
      case 'wrong':
        tone(185, 115, 0.43, 0.21, 0, 'triangle');
        tone(193, 120, 0.45, 0.13, 0, 'triangle');
        break;
      case 'steal':
        tone(138, 86, 0.48, 0.22);
        tone(206, 412, 0.54, 0.14, 0.09, 'triangle');
        break;
    }
    return true;
  } catch {
    // A partida continua mesmo em computadores sem saída de áudio.
    return false;
  }
}
