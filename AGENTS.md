# Instruções para assistentes de código

## Regras do projeto
- **Nunca fazer `git commit` ou `git push` sem autorização explícita do usuário.** Ao concluir uma etapa, apresentar o resumo das mudanças e aguardar a validação.
- Antes de alterar código em uma nova etapa, apresentar a proposta e os "Pontos a validar" e aguardar aprovação.
- O roteiro, as decisões tomadas (D1, D2, …) e os pontos em aberto ficam em `docs/plano-desenvolvimento.md`. Mantê-lo e o `README.md` atualizados a cada etapa.
- Toda a comunicação e a documentação são em português.

## Ambiente
- Node.js 24 LTS via nvm-windows. O Electron exige no mínimo 22.12. Para executar o ESLint e o check na série 22, as dependências de desenvolvimento exigem 22.18 ou posterior.
- Novas dependências: fixar a versão exata e preferir versões publicadas há mais de 7 dias.

## Comandos de verificação
- **Executar `npm run check` antes de cada entrega.** O comando roda o ESLint, os testes unitários, a tipagem no build e as duas verificações do Electron em sequência. Corrigir falhas e repetir a verificação antes de entregar.
- `npm run lint`: ESLint sem avisos
- `npm test`: testes unitários (Vitest)
- `npm run typecheck`: tipagem TypeScript
- `npm run build`: build de produção (React + Electron)
- `npm run test:animations`: após o build, verifica as animações em movimento real no Electron e fecha a janela
- `npm run review`: após o build, verifica as animações e deixa a própria janela testada aberta na capa para o usuário
- `npm run review -- --podium`: para revisar o encerramento, verifica as transições até o pódio e aguarda a revelação manual com quatro equipes de exemplo
- `npm run dev`: janela do Electron; `npm start`: abre o build de produção (só existe o app Electron, sem modo navegador)

## Preservação das animações da Bíblia
- **Não remover, encurtar nem pular as animações aprovadas sem pedido explícito do usuário.** Preservar a inclinação 3D pelo mouse, a abertura e o fechamento da capa, a virada das folhas nos dois sentidos, a virada de Configuração para o mural, a abertura da pergunta, a retomada pela capa, a virada para o pódio e a comemoração.
- Ao alterar interface, navegação ou fluxo de partida, executar `npm run build` e `npm run test:animations`. O teste deve observar movimento intermediário. Chegar à próxima tela não basta. Rodar também `npm run test:electron` para conferir os dois temas e o modo de movimento reduzido.
- **Para mostrar o app ao usuário com animações, usar `npm run review`** e aguardar a mensagem de sucesso. A janela interage sozinha por alguns segundos e volta à capa. Manter essa janela aberta. Não substituí-la por outra iniciada com `npm start` ou `electron .` sem conferir novamente o movimento.
- Neste computador o Windows pode sinalizar `prefers-reduced-motion: reduce`. O modo de revisão ativa o movimento completo só no perfil temporário da janela. Preservar a preferência de acessibilidade no uso normal e não alterar configurações do Windows. Se o teste falhar, investigar e repetir antes de entregar a janela.

## Testes manuais no Electron
- Para não mexer nas perguntas reais do usuário (`%APPDATA%\show-do-cristao\perguntas\perguntas.json`), abrir o app com uma pasta de dados temporária: `node_modules\electron\dist\electron.exe . --user-data-dir=<pasta temporária>`.
- `--remote-debugging-port=<porta>` permite inspecionar e automatizar a janela pelo protocolo de depuração (CDP).

## Observações
- Ao rodar o Electron a partir do Devin Desktop, remover a variável `ELECTRON_RUN_AS_NODE` herdada do ambiente.
- A ferramenta de edição pode corromper emojis (🟩/🔹) em títulos do plano; conferir com `grep` por `\xEF\xBF\xBD` após editar.
