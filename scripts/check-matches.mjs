import assert from 'node:assert/strict';
import { setTimeout as delay } from 'node:timers/promises';

// Exercita o build pela interface. Os resultados esperados não dependem do motor do jogo.
export async function checkCompleteMatches({
  ui, main, defaults, test, button, click, waitUi, menuReady, configReady, screenshot,
  setMenuTheme, openManager, returnToMenu, leavePodium, writeBank,
}) {
  const saved = async () => JSON.parse(await ui.run(() => window.showDoCristao.game.read()));
  const choose = index => click(`ol[aria-label="Alternativas"] li:nth-child(${index + 1}) button`);
  async function start(count) {
    await waitUi(() => document.querySelector('[data-book-primary]')?.matches(':enabled'), 'banco pronto');
    await click('[data-book-primary]');
    await waitUi(n => document.querySelectorAll('[data-question-number]:enabled').length === n, 'mural zerado', count);
    assert.equal(await saved(), null);
  }

  async function measureHeap(count) {
    await ui.send('HeapProfiler.collectGarbage');
    const { usedSize } = await ui.send('Runtime.getHeapUsage');
    console.log(`  Após ${count} equipes, heap JS do renderer após coleta: ${(usedSize / 1048576).toFixed(2)} MiB`);
    assert.equal(await ui.run(() => document.querySelectorAll('[data-game-board], [data-question-content], [data-celebration]').length), 0);
  }

  // Bloqueia a sessão de teste inteira e registra inclusive tentativas silenciosas.
  await main.run(() => {
    const state = globalThis.__sdc51;
    state.requests = [];
    state.electron.session.defaultSession.webRequest.onBeforeRequest(
      { urls: ['http://*/*', 'https://*/*', 'ws://*/*', 'wss://*/*'] },
      (details, callback) => { state.requests.push(details.url); callback({ cancel: true }); },
    );
  });
  await ui.run(() => { window.__beforeOffline = true; });
  await ui.send('Page.reload', { ignoreCache: true });
  await waitUi(() => !window.__beforeOffline && !!document.querySelector('#bible-stage'), 'capa sem rede');
  await menuReady();
  await setMenuTheme(false);
  await button('INICIAR GINCANA');
  assert.equal(defaults.length, 20);
  for (const count of [2, 3, 4]) {
    await test(`Partida completa offline com ${count} equipes, 20 respostas e conferência do pódio`, async () => {
      await configReady();
      await setMenuTheme(count === 3);
      await button(`${count} Equipes`);
      const names = await ui.run(() => [...document.querySelectorAll('[data-team-id] input')].map(el => el.value));
      assert.equal(names.length, count);
      const teams = names.map(name => ({ name, score: 0, correct: 0, steals: 0 }));
      await start(20);
      await button('Ver placar');
      await button('Mostrar placar');
      assert.deepEqual(await ui.run(() => [...document.querySelectorAll('dd')].map(el => parseInt(el.textContent))), Array(count).fill(0));
      await button('Ocultar placar');

      const history = [];
      for (const [i, question] of defaults.entries()) {
        const number = i + 1;
        const team = teams[i % count];
        const next = teams[(i + 1) % count];
        const points = { facil: 10, medio: 20, dificil: 30 }[question.dificuldade];
        const right = 'ABCD'.indexOf(question.correta);
        const move = ['direta', 'roubo', 'duplo erro', 'direta', 'sem roubo'][i % 5];
        const play = { number, result: move === 'direta' ? 'correct' : 'wrong' };
        await click(`[data-question-number="${number}"]`);
        assert.deepEqual(await ui.run(() => [
          document.querySelector('#active-question-title').textContent,
          document.querySelector('section[aria-labelledby="active-question-title"] strong').textContent,
          document.querySelector('[data-question-content] p').textContent,
        ]), [`Pergunta ${number}`, team.name, question.pergunta]);
        await choose(move === 'direta' ? right : (right + 1) % 4);
        if (i === 0) {
          await main.run(() => {
            const state = globalThis.__sdc51;
            state.writes = 0;
            state.originalRename = state.fs.rename;
            state.fs.rename = (...args) => {
              if (String(args[1]).endsWith('partida.json')) state.writes++;
              return state.originalRename(...args);
            };
          });
          await ui.run(() => {
            const confirm = document.querySelector('footer button');
            for (let j = 0; j < 10; j++) confirm.click();
          });
          await saved(); // A fila de leitura aguarda as gravações anteriores.
          assert.equal(await main.run(() => {
            const state = globalThis.__sdc51;
            state.fs.rename = state.originalRename;
            return state.writes;
          }), 1, 'Cliques repetidos na confirmação devem gerar uma única gravação.');
        } else await button('Confirmar resposta');
        if (move === 'direta') {
          team.correct++;
          team.score += points;
        } else if (move === 'sem roubo') {
          await button('Revelar resposta');
        } else {
          assert.deepEqual((await saved()).history, history);
          await button('Dar chance de roubo');
          assert.equal(await ui.run(() => document.querySelector('section[aria-labelledby="active-question-title"] strong').textContent), next.name);
          assert.equal(await ui.run(() => document.querySelectorAll('ol[aria-label="Alternativas"] button:enabled').length), 3);
          await choose(move === 'roubo' ? right : (right + 2) % 4);
          await button('Confirmar resposta');
          play.steal = move === 'roubo' ? 'correct' : 'wrong';
          if (move === 'roubo') {
            next.score += points / 2;
            next.steals++;
          }
        }
        assert.equal(await ui.run(() => document.querySelector('ol[aria-label="Alternativas"] .lucide-check')?.closest('button').firstElementChild.textContent), question.correta);
        history.push(play);
        assert.deepEqual((await saved()).history, history);
        await button('Voltar ao mural');
        assert.equal(await ui.run(() => document.querySelectorAll('[data-question-number]:disabled').length), number);
      }
      await waitUi(() => document.querySelector('[role="dialog"]')?.textContent.includes('Todas as perguntas'), 'oferta de encerramento');
      await button('Sim, Encerrar');
      await waitUi(() => !!document.querySelector('[data-reveal]'), 'início do pódio');
      assert.equal(await saved(), null);
      assert.deepEqual(await main.run(() => globalThis.__sdc51.requests), []);
      const scores = teams.map(t => t.score).sort((a, b) => b - a);
      for (let i = 0; i < new Set(scores).size; i++) {
        await click('[data-reveal]');
        await delay(500);
      }
      const rows = await ui.run(() => [...document.querySelectorAll('[data-place]')].map(row => {
        const [correct, steals] = row.querySelector('p').textContent.match(/\d+/g).map(Number);
        return { name: row.querySelector('h3').textContent, score: parseInt(row.lastElementChild.textContent),
          correct, steals, place: Number(row.dataset.place) };
      }));
      const expected = teams.sort((a, b) => b.score - a.score).map(team => ({ ...team, place: scores.indexOf(team.score) + 1 }));
      assert.deepEqual(rows, expected);
      assert.deepEqual(await ui.run(() => [...document.querySelectorAll('[data-champions] li')].map(el => el.textContent)),
        expected.filter(team => team.place === 1).map(team => team.name));
      console.log('  Placar na ordem de saída:', names.map(name => teams.find(t => t.name === name).score).join(' / '));
      await screenshot('podio-' + count, '11');
      await button('Nova Gincana');
      await configReady();
      await measureHeap(count);
      if (count === 4) await returnToMenu();
    });
  }

  for (const size of [100, 500]) {
    await test(`Banco de ${size} perguntas com enunciado e alternativas extensos sem rede`, async () => {
      const data = Array.from({ length: size }, (_, i) => ({ ...defaults[0], pergunta: 'Item ' + (i + 1) }));
      const long = {
        ...defaults[0], pergunta: 'Enunciado extenso '.repeat(180).trim(),
        alternativas: [...'ABCD'].map(letter => letter.repeat(900)),
      };
      data[0] = data[size - 1] = long;
      await writeBank(data);
      await setMenuTheme(size === 500);
      await openManager();
      const fits = await ui.run(() => [...document.querySelectorAll('article')].every(article => {
        const rect = article.getBoundingClientRect();
        const edit = article.querySelector('button[title^="Editar"]').getBoundingClientRect();
        return edit.top >= rect.top - 1 && article.scrollHeight <= article.clientHeight + 1;
      }));
      await screenshot('cadastro-' + size, '11');
      assert.ok(fits, 'O enunciado não pode cobrir as ações de edição.');
      await returnToMenu();
      await button('INICIAR GINCANA');
      await configReady();
      const before = performance.now();
      await start(size);
      console.log(`  Início até mural de ${size} itens (movimento reduzido): ${Math.round(performance.now() - before)} ms`);
      const last = `[data-question-number="${size}"]`;
      await ui.run(selector => document.querySelector(selector).scrollIntoView({ block: 'nearest' }), last);
      await click(last);
      assert.equal(await ui.run(() => document.querySelector('[data-question-content] p').textContent), long.pergunta);
      assert.deepEqual(await ui.run(() => [...document.querySelectorAll('ol[aria-label="Alternativas"] button')].map(b => b.children[1].textContent)), long.alternativas);
      await ui.run(() => document.querySelector('ol[aria-label="Alternativas"] button').scrollIntoView());
      await screenshot('pergunta-' + size, '11');
      assert.equal(await ui.run(() => {
        const content = document.querySelector('[data-question-content]');
        return content.scrollHeight > content.clientHeight && content.scrollWidth <= content.clientWidth + 1
          && document.documentElement.scrollWidth <= innerWidth && document.querySelector('footer button').getBoundingClientRect().bottom <= innerHeight;
      }), true, 'Alternativas sem espaços devem quebrar dentro da folha.');
      await choose(1);
      await button('Confirmar resposta');
      assert.deepEqual((await saved()).history, [{ number: size, result: 'correct' }]);
      await button('Voltar ao mural');
      assert.ok(await ui.run(selector => document.querySelector(selector).disabled, last));
      await button('Encerrar Gincana');
      await button('Sim, Encerrar');
      await leavePodium();
    });
  }
  await writeBank(defaults);
  assert.deepEqual(await main.run(() => {
    const state = globalThis.__sdc51;
    state.electron.session.defaultSession.webRequest.onBeforeRequest(null);
    return state.requests;
  }), []);
}
