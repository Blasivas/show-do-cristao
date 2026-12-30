# Relatório de qualidade do Show do Cristão

**Etapa 11 · 30/12/2026 · Windows · Node.js 24.21.0 · Electron 44.13.3**

## Resultado

A verificação completa passou. Os cenários executados não apontaram impedimentos técnicos para preparar o instalador. O usuário validou a Etapa 11 em 30/12/2026.

| Verificação | Resultado |
|---|---|
| Auditoria do npm | 0 alertas no conjunto final de dependências |
| ESLint | Sem erros ou avisos |
| Vitest | 104 testes aprovados em 9 arquivos, 6 testes novos |
| TypeScript e build | Tipagem e compilação de produção aprovadas |
| Animações no Electron | Movimento intermediário confirmado na capa, nas folhas e na abertura da pergunta. Retomada, transição para o pódio e taça aprovadas |
| Fluxos no Electron | 46 cenários aprovados, incluindo 7 novos |
| Revisão visual | Capturas do cadastro, da confirmação de exclusão e do pódio conferidas, com amostras nos temas claro e noturno |

## Problemas encontrados e correções

| Problema | Correção e evidência |
|---|---|
| A janela podia fechar antes do fim da gravação de uma pergunta. | O encerramento aguarda as filas de perguntas e da partida. Com a substituição do arquivo atrasada em 800 ms, a edição do enunciado e do gabarito sobreviveu ao fechamento e à reabertura. A exclusão posterior preservou as outras 20 perguntas. |
| Dez cliques simultâneos em confirmar provocavam dez gravações da mesma resposta. | A tela bloqueia novos comandos até concluir a mudança de fase. O teste conta as substituições de `partida.json` e exige uma única gravação. |
| No cadastro, uma pergunta extensa cobria os itens seguintes e ocultava ações. | A lista mostra uma linha do enunciado em 720p e até duas em 1080p. O texto integral continua disponível na edição e na partida. A folha permite rolagem interna. |
| Nas confirmações de importação e exclusão havia texto escuro sobre fundo escuro. | As mensagens usam cores claras no tema noturno. O tema claro mantém suas cores. |
| O leitor de perguntas aceitava listas de um elemento no lugar de texto no gabarito e na dificuldade. | O leitor exige texto e informa o número do item inválido. A mensagem de erro ao carregar o banco preserva a causa original para diagnóstico. |
| O motor aceitava identificadores de perguntas duplicados e permitia alterar o histórico de uma partida já encerrada por chamada direta. | A criação recusa identificadores duplicados. Desfazer preserva o resultado encerrado e continua disponível no mural antes do encerramento. |

## Partidas completas sem rede

O teste recarregou a interface com o cache ignorado e bloqueou HTTP, HTTPS e WebSocket na sessão temporária do Electron. Não registrou tentativas de acesso externo durante as partidas e os testes com bancos grandes. A conexão do Windows permaneceu inalterada.

O roteiro usou as 20 perguntas padrão em três partidas consecutivas. Em cada partida houve 8 acertos diretos, 4 roubos certos, 4 roubos errados e 4 erros sem roubo. O teste calculou os resultados independentemente do motor, conferiu a equipe da vez, as três alternativas disponíveis no roubo, o histórico salvo após cada pergunta e o bloqueio no mural.

| Equipes | Sarça Verde | Chama Dourada | Vinho Carmesim | Safira Celeste | Resultado |
|---|---:|---:|---:|---:|---|
| 2 | 95 | 90 | — | — | Sarça Verde |
| 3 | 90 | 45 | 50 | — | Sarça Verde |
| 4 | 40 | 45 | 55 | 45 | Vinho Carmesim, com empate no segundo lugar |

A classificação, os acertos diretos e os roubos do pódio coincidiram com os valores esperados. Cada nova partida começou com o placar zerado e todas as perguntas disponíveis. Outro cenário confirmou a revelação conjunta de equipes empatadas na liderança.

## Resistência e regressões

- **Recuperação.** A suíte fechou a janela durante um roubo e durante a abertura de uma pergunta. Iniciou um novo processo no mesmo perfil e conferiu a retomada pela capa. Apenas a resposta concluída estava gravada. Desfazer devolveu a pergunta ao mural.
- **Arquivos.** Os testes cobrem JSON inválido, acesso negado, falha de escrita, nova tentativa, backup e importação com alternativas repetidas. Os dados reais do usuário ficaram fora dos testes.
- **Carga.** O Electron abriu bancos de 100 e 500 perguntas. Em cada um, o teste abriu a última pergunta, verificou o enunciado de mais de 3 mil caracteres e as quatro alternativas de 900 caracteres sem espaços, confirmou a resposta e conferiu a gravação. Um teste unitário separado restaurou 500 respostas em ordem inversa, com roubos e desfazer.
- **Interface e movimento.** A suíte verifica as telas principais nos dois temas em 1280×720 e 1920×1080, incluindo inclinação, viradas nos dois sentidos e redução de movimento. As partidas longas usam movimento reduzido para acelerar o roteiro. A verificação de movimento completo é independente.
- **Som e tempo.** A suíte mede o sinal digital dos oito efeitos, a redução de amplitude, o mudo e a persistência do volume. O fim da ampulheta mantém a confirmação disponível e o roubo reinicia a contagem.

## Desempenho e manutenção

Nesta execução, o roteiro com movimento reduzido mediu 14 ms para chegar ao mural com 100 itens e 41 ms com 500. O intervalo inclui os comandos da automação e a conferência dos cartões disponíveis. O movimento da animação é verificado separadamente.

A memória JavaScript da interface após a coleta de lixo, já de volta à configuração, foi de 2,91 MiB, 3,13 MiB e 3,26 MiB após as partidas com 2, 3 e 4 equipes. A diferença foi de 0,35 MiB. A cada retorno, o teste verificou a remoção do mural, da pergunta e da comemoração. São três amostras locais. Elas não medem a memória total do Electron nem descartam vazamentos em sessões prolongadas.

Durante a preparação, o `npm audit` apontou 12 pacotes com alertas, incluindo dependências transitivas. A atualização para Electron 44.13.3, Vite 8.4.5, Vitest 5.1.2 e a revisão da árvore de dependências eliminaram os alertas registrados nessa consulta. O ESLint 10.17.0 e o typescript-eslint 8.77.0 ficaram restritos ao desenvolvimento. O projeto usa Node 24 LTS. Para usar as ferramentas de verificação na série 22, é preciso Node 22.18 ou posterior.

O contexto da partida deixou de montar listas e classificações que nenhuma tela consumia. O motor verifica o esgotamento do mural pela contagem de jogadas. A limpeza retirou dois arquivos auxiliares sem importações ativas e as dependências `react-pageflip` e `tailwind-merge`. As animações continuam nos componentes próprios da aplicação.

## Reprodução e limites

Em uma sessão gráfica do Windows, com as dependências instaladas, execute `npm run check` e mantenha a janela de teste visível. O comando interrompe a execução na primeira falha e é obrigatório antes de entregas conforme o [AGENTS.md](../AGENTS.md). As capturas locais ficam em `scratch/`, fora do Git.

A revisão abrangeu o build local do Electron. O instalador e a instalação em outro computador pertencem à Etapa 12. Ainda é recomendável conferir o som nas caixas e a legibilidade na TV do evento. Fechar a janela normalmente também difere de uma queda de energia ou encerramento forçado do sistema.
