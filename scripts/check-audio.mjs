import assert from 'node:assert/strict';
import { setTimeout as delay } from 'node:timers/promises';

// Derivação somente na janela de testes, depois do volume geral. Não usa o microfone.
export async function monitorAudio(ui) {
  await ui.run(() => {
    const state = window.__audioTest = { levels: [], tones: [], files: [] };
    const connect = AudioNode.prototype.connect;
    AudioNode.prototype.connect = function (target, ...args) {
      if (target === this.context.destination && this instanceof GainNode) {
        const monitor = this.context.createScriptProcessor(1024, 1, 1);
        monitor.onaudioprocess = event => {
          const data = event.inputBuffer.getChannelData(0);
          let peak = 0;
          for (const sample of data) peak = Math.max(peak, Math.abs(sample));
          state.levels.push(peak);
        };
        connect.call(this, monitor);
        connect.call(monitor, target);
        state.monitor = monitor;
      }
      return connect.call(this, target, ...args);
    };
    const startTone = OscillatorNode.prototype.start;
    OscillatorNode.prototype.start = function (...args) {
      state.tones.push([Math.round(this.frequency.value), this.context.currentTime]);
      return startTone.apply(this, args);
    };
    const startBuffer = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...args) {
      state.files.push(Number(this.buffer.duration.toFixed(2)));
      return startBuffer.apply(this, args);
    };
  });
  return {
    reset: () => ui.run(() => { window.__audioTest.levels.length = 0; }),
    peak: () => ui.run(() => Math.max(0, ...window.__audioTest.levels)),
    files: () => ui.run(() => window.__audioTest.files),
    tones: () => ui.run(() => window.__audioTest.tones),
  };
}

export async function checkAudioPanel({ ui, click, reloadMenu, waitUi, screenshot, setMenuTheme }) {
  await reloadMenu();
  const monitor = await monitorAudio(ui);
  const preview = async (name, wait = 400) => {
    await ui.run(name => {
      const selector = document.querySelector('[aria-label="Efeito sonoro"]');
      selector.value = name;
      selector.dispatchEvent(new Event('change', { bubbles: true }));
    }, name);
    await monitor.reset();
    await click('[data-sound-test]');
    await delay(wait);
    const peak = await monitor.peak();
    assert.ok(peak > 0.001 && peak < 1, `Pico inválido em ${name}: ${peak}. ${await ui.run(() => document.querySelector('[data-sound-panel] [role="alert"]')?.textContent ?? '')}`);
    console.log(`  ${name} · pico ${peak.toFixed(4)}`);
    return peak;
  };
  const slider = () => ui.run(() => document.querySelector('#sound-volume').valueAsNumber);
  for (const dark of [false, true]) {
    await setMenuTheme(dark);
    await click('[data-sound-control]');
    assert.equal(await slider(), 50);
    await screenshot(dark ? 'som-noturno' : 'som-claro', '10');
    if (dark) break;
    await click('[aria-label="Fechar controles de som"]');
  }

  for (const name of ['sand', 'tick', 'bell', 'wrong', 'steal', 'roll', 'victory']) {
    await preview(name, name === 'roll' ? 1150 : 550);
  }
  assert.ok((await monitor.files()).includes(1.08));
  assert.ok((await monitor.files()).includes(5));
  await click('[aria-label="Silenciar"]');
  await delay(200);
  await monitor.reset();
  await delay(280);
  assert.equal(await monitor.peak(), 0, 'Mudo deve interromper a comemoração em curso.');
  assert.equal(await ui.run(() => document.querySelector('[data-sound-test]').disabled), true);
  await click('[aria-label="Ativar som"]');
  const half = await preview('correct', 800);
  await ui.run(() => {
    const range = document.querySelector('#sound-volume');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(range, '25');
    range.dispatchEvent(new Event('input', { bubbles: true }));
  });
  assert.equal(await slider(), 25);
  const quarter = await preview('correct', 800);
  assert.ok(quarter / half > 0.45 && quarter / half < 0.55, 'Reduzir o volume à metade deve reduzir a amplitude à metade.');
  await click('[aria-label="Silenciar"]');
  await ui.run(() => { window.__beforeAudioReload = true; });
  await reloadMenu();
  await waitUi(() => !window.__beforeAudioReload && !!document.querySelector('[data-sound-control]'), 'volume persistido');
  await click('[data-sound-control]');
  assert.equal(await slider(), 25);
  await click('[aria-label="Ativar som"]');
  await click('[aria-label="Fechar controles de som"]');
  await setMenuTheme(false);
}
