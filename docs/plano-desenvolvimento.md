# Show do Cristão — Roteiro de Desenvolvimento Passo a Passo

Este documento serve como o **guia de acompanhamento** de todo o ciclo de desenvolvimento do aplicativo. Cada etapa é independente, possui objetivos claros e critérios de validação para que você possa acompanhar cada linha de evolução.

Cada etapa também traz uma seção **"Pontos a validar"**: são dúvidas e sugestões de melhoria que **ainda não foram decididas**. A ideia é discutir cada uma delas ao chegar na etapa correspondente, testando na própria aplicação, e registrar o resultado no [Registro de Decisões](#-registro-de-decisões).

## Regras de Trabalho

- **Commits e envio ao GitHub (`git commit` / `git push`) só são feitos após autorização explícita do Matheus**, depois que ele validar os arquivos alterados. Ao terminar uma etapa, o assistente apresenta o resumo das mudanças e aguarda a aprovação.
- Antes de alterar código em uma nova etapa, a proposta da etapa e seus "Pontos a validar" são apresentados e discutidos primeiro.

---

## Progresso Geral

- [x] **Etapa 0:** Preparação de Ambiente & Estrutura de Pastas *(Concluído)*
- [x] **Etapa 1:** Configuração do Ecossistema Base (`package.json`, Vite, TypeScript & Tailwind - Paleta IPB) *(Concluído)*
- [x] **Etapa 2:** Integração com o Electron (Janela Desktop Nativa, Segurança & Funcionamento Offline) *(Concluído)*
- [x] **Etapa 2.1:** Migração do Tailwind CSS 3 → 4 *(Concluído)*
- [x] **Etapa 2.2:** Atualização do Vite 6 → 8 *(Concluído)*
- [x] **Etapa 3:** Modelagem de Dados, Motor de Regras & Banco Inicial de Perguntas (com testes unitários) *(Concluído)*
- [x] **Etapa 4:** Armazenamento Local & Gerenciamento de Perguntas (CRUD do Apresentador) *(Concluído)*
- [x] **Etapa 4.1:** Refinamento da Identidade Visual & Design System Bíblia Sagrada *(Concluído com pendência)*
- [x] **Etapa 5:** Estado Global, Navegação & Tela de Configuração da Partida *(Concluído)*
- [x] **Etapa 5.1:** Gravação Segura das Perguntas & Recuperação de Erros *(Concluído tecnicamente em 14/11/2026; aguardando validação do usuário)*
- [x] **Etapa 5.2:** Tema dos Estandartes na Configuração *(Concluído e validado pelo usuário em 14/11/2026)*
- [x] **Etapa 5.3:** Bíblia 3D no Menu Inicial *(Concluído e validado pelo usuário em 14/11/2026)*
- [x] **Etapa 5.4:** Layout Único do Livro Aberto *(Concluído tecnicamente em 14/11/2026; aguardando validação do usuário)*
- [x] **Etapa 5.5:** Virada Realista das Folhas *(Concluído tecnicamente em 20/11/2026; aguardando validação do usuário)*
- [x] **Etapa 5.6:** Abertura Contínua & Encaixe do Livro *(Concluído e validado pelo usuário em 20/11/2026)*
- [x] **Etapa 6:** Mural de Perguntas (Índice Interativo) *(Concluído e validado em 27/11/2026)*
- [x] **Etapa 7:** Tela de Pergunta Ativa, Cronômetro & Controles do Apresentador *(Concluído e validado em 27/11/2026)*
- [x] **Etapa 8:** Pontuação Secreta, Roubo a 50%, Desfazer & Salvamento Automático *(Concluído e validado em 30/12/2026)*
- [x] **Etapa 9:** Tela de Encerramento & Grande Pódio *(Concluído e validado em 30/12/2026)*
- [x] **Etapa 10:** Efeitos Audiovisuais & Ajustes de Projeção *(Concluído e validado em 30/12/2026)*
- [x] **Etapa 11:** Qualidade, lint e testes integrados de ponta a ponta *(Concluído e validado em 30/12/2026)*
- [x] **Etapa 12:** Executável portátil para Windows x64 *(Concluído e validado em 30/12/2026)*
- [ ] **Etapa 13:** Automação com CI/CD (GitHub Actions e/ou GitLab CI/CD) *(Para aprendizado)*

---

## 📌 Registro de Decisões

Decisões já tomadas. Novas decisões devem ser adicionadas aqui conforme o desenvolvimento avança.

| # | Data | Decisão |
|---|---|---|
| D1 | 2026-10-05 | O repositório permanece no **GitHub**. A migração/espelhamento para o GitLab será avaliada apenas na Etapa 13 (CI/CD). |
| D2 | 2026-10-05 | O cronômetro é **apenas indicativo**. Ao chegar a zero, a equipe ainda pode responder. A verificação acontece quando o apresentador confirma a letra (D55). |
| D3 | 2026-10-05 | O cronômetro é **por pergunta**: a contagem reinicia a cada pergunta aberta (ex.: 10 segundos para responder). |
| D4 | 2026-10-05 | A forma de exibir os controles do apresentador foi encaminhada para avaliação na Etapa 7 (D53). |
| D5 | 2026-10-05 | O app será usado em **notebook espelhado em uma TV** (não em projetor). Janela mínima mantida em **1280×720**; o tamanho poderá ser revisto depois. |
| D6 | 2026-10-05 | O app abre em **janela maximizada**; a tela cheia é ativada pelo apresentador com **F11**. |
| D7 | 2026-10-05 | ~~Mantido o **modo navegador** para desenvolvimento rápido (`npm run dev:web`).~~ Substituída pela D18. |
| D8 | 2026-10-05 | **Node.js 22.12+** passa a ser obrigatório: todas as versões suportadas do Electron (42, 43 e 44) exigem essa versão, e o Node 20 está fora de suporte. Electron fixado em `44.4.5`. Ambiente de desenvolvimento atualizado para o Node **24 LTS** (gerenciado pelo nvm-windows). |
| D9 | 2026-10-05 | Migração para o **Tailwind CSS 4** ainda no início do desenvolvimento (menos telas para revisar), usando o plugin `@tailwindcss/vite` no lugar do PostCSS. A configuração do tema passa a ficar no `@theme` do `src/index.css`. |
| D10 | 2026-10-05 | Atualização para o **Vite 8** (Rolldown/Oxc) ainda no início do desenvolvimento. Remove os avisos do `vite-plugin-electron`, a dependência do `esbuild` e acelera os builds. |
| D11 | 2026-10-06 | **Ordem das equipes:** as equipes se revezam a cada pergunta (A, B, A, B…), **independentemente de roubo**. Ex.: A erra a pergunta 1 e B rouba (acertando ou não); a pergunta 2 é de B. |
| D12 | 2026-10-06 | O apresentador **define a ordem das equipes** na tela de configuração; a primeira da lista começa e a ordem se reveza a partir dela. A interação inicialmente prevista por arrastar foi implementada com **botões subir/descer** na Etapa 5. |
| D13 | 2026-10-06 | **Número de equipes configurável, de 2 a 4.** O roubo vale sempre 50%: **5, 10 ou 15 pontos** (sem arredondamento, já que as pontuações são fixas em 10/20/30). |
| D14 | 2026-10-06 | A pergunta tem apenas **enunciado, 4 alternativas, resposta correta e dificuldade**. Sem categoria e sem referência bíblica, para facilitar a criação de perguntas. |
| D15 | 2026-10-06 | As perguntas ficam em um **arquivo JSON separado** (`src/data/perguntas.json`), com chaves em português e a resposta correta como letra (A–D), fácil de editar à mão ou gerar por IA no futuro. As 20 perguntas atuais são dados de teste. |
| D16 | 2026-10-06 | **Roubo sempre pela próxima equipe na ordem.** Ex. com A, B e C: A erra e B pode roubar; a próxima pergunta é de B; se B errar, C pode roubar. |
| D17 | 2026-10-06 | A configuração da partida fica em **uma única tela**: quantidade e nomes das equipes, ordem (botões subir/descer, conforme a Etapa 5), roubo ativo e tempo para responder. |
| D18 | 2026-10-13 | **Só existirá o aplicativo instalado (Electron).** O modo navegador (`npm run dev:web`) foi removido. |
| D19 | 2026-10-13 | **Importar e exportar** perguntas em JSON já na Etapa 4. Ao importar, o apresentador escolhe entre *substituir todas* ou *adicionar às atuais* (cada uma no final do grupo da sua dificuldade, D24). |
| D20 | 2026-10-13 | As perguntas são **salvas automaticamente ao fechar o formulário** com Salvar (não a cada tecla digitada). Excluir, restaurar e importar salvam na hora, após confirmação. |
| D21 | 2026-10-13 | **Não embaralhar** as alternativas: a ordem cadastrada é a ordem exibida. |
| D22 | 2026-10-13 | **A gincana usa todas as perguntas cadastradas**; não há seleção de perguntas por partida. As equipes escolhem pelo número no mural (ex.: "quero a pergunta 5"). |
| D23 | 2026-10-13 | As perguntas ficam em uma **pasta própria** (`%APPDATA%\show-do-cristao\perguntas\`), separada dos arquivos internos do Electron, e o botão se chama **"Abrir pasta das perguntas"**, para o usuário encontrar facilmente o arquivo a editar. |
| D24 | 2026-10-13 | **Ordenação automática por dificuldade:** primeiro todas as fáceis, depois as médias, depois as difíceis. Pergunta nova, ou que mudou de dificuldade, vai para o **final do grupo** da sua dificuldade (ex.: a pergunta 3, fácil, que vira média passa a ser a última média). Arquivos editados à mão ou importados também são organizados. |
| D25 | 2026-10-13 | **Padrão visual do cabeçalho das telas:** textos em branco; botões com fundo verde, texto branco e borda verde-clara (variação `light`); botão principal com fundo branco, texto e borda verde-escuros (variação `highlight`). Filtros seguem o mesmo padrão. O conteúdo das telas (listas, formulários) mantém a paleta verde. |
| D26 | 2026-10-15 | **Identidade Visual: Bíblia Sagrada & Cânon de Escriba.** Descarte do estilo "Tech Bento" e adoção oficial da metáfora de uma Bíblia Sagrada encadernada em couro nobre, com bifólio (duas páginas espelhadas), tipografia clássica serifada, versículos numerados com rubrica carmesim (`§ 1.`), alternativas em medalhões e efeito tridimensional de virada de página com som de folhear papel bíblia. Especificações completas documentadas em `docs/identidade-visual.md`. |
| D27 | 2026-10-17 | **Modo Noturno (Códice Escuro) e Header Compacto em Nível Único.** Introdução do suporte ao Modo Claro (Papel Marfim) / Modo Noturno (Códice Escuro) com switch deslizante de largura fixa; abertura direta no Livro das Perguntas (6 perguntas por folha aberta / 3 por página); cabeçalho simplificado em uma única linha horizontal com botões de ação em ícones (pasta, importação, exportação, restauração), eliminação de barras de rolagem verticais na tela e ajuste do botão "Novo Versículo". |
| D28 | 2026-10-17 | **Diagramação em 4 Versículos por Página (8 por Folha) e Alinhamento Vertical Dinâmico.** Adoção de 4 perguntas por página (totalizando 8 perguntas no bifólio aberto), centralização óptica das letras (A, B, C, D) nos medalhões circulares (`font-sans`, `pt-[1px]`) e distribuição vertical dinâmica: páginas completas distribuem-se de ponta a ponta (`justify-between`) ocupando harmoniosamente toda a altura sem deixar vácuo no rodapé, enquanto páginas parciais agrupam-se no topo (`justify-start`). |
| D29 | 2026-10-17 | **Animação Fluida 3D de Virada de Página Ancorada na Medianiz.** Substituição da rotação do livro inteiro por um giro 3D de alta performance (`will-change: transform, filter, opacity`) aplicado exclusivamente à página ativa (página direita no avanço; página esquerda no retorno), com ponto de giro centrado na costura/medianiz (`transform-origin: left/right center`), sombras dinâmicas de curvatura de papel e sincronização precisa da troca de dados no ápice de 50% (190ms de 380ms), eliminando solavancos e engasgos. |
| D30 | 2026-10-18 | **Distribuição Proporcional dos Versículos por Quadrante (`flex-1`).** Eliminação dos vácuos brancos entre perguntas causados pelo `justify-between` com cards compactos. Quando a página possui 4 versículos, cada `<article>` ocupa exatamente 25% da altura (`flex-1 min-h-0 flex flex-col justify-center py-1`), centralizando verticalmente o cabeçalho, texto e alternativas, posicionando a linha divisória de forma equidistante e simétrica (~10px acima e abaixo) e garantindo preenchimento harmônico sem qualquer barra de rolagem em todas as alturas de tela (de 600px a 1080p). Em páginas parciais (< 4 perguntas), o alinhamento mantém-se no topo (`justify-start space-y-1`). |
| D31 | 2026-10-18 | **Parâmetros da Partida e Identidade das 4 Equipes (Etapa 5).** O tempo do cronômetro é único para todas as perguntas da partida (não proporcional por dificuldade), selecionado na tela de configuração. Não há persistência local dos nomes das equipes entre sessões (inicia com os nomes padrão a cada nova gincana). Identidades visuais oficiais definidas para as 4 equipes: Equipe I (Sarça Verde - verde IPB), Equipe II (Chama Dourada - ouro/âmbar), Equipe III (Vinho Carmesim - rubrica/vermelho nobre) e Equipe IV (Safira Celeste - azul reformado). |
| D32 | 2026-10-18 | **Metáfora da Bíblia Sagrada Unificada em Toda a Aplicação.** A tela inicial (`MainMenu.tsx`) é modelada como a **Capa Fechada da Bíblia**, com encadernação em couro, cantoneiras e títulos dourados, fitilho vermelho, corte de páginas dourado e as opções centrais "INICIAR GINCANA" e "Configurar Perguntas". Ao selecionar uma opção, o livro abre com áudio sintetizado e transição suave. A tela de Configuração (`GameConfig.tsx`) também segue o visual de Bíblia aberta (bifólio com duas páginas sobre encadernação de couro, medianiz e fitilho central), eliminando caixas isoladas e mantendo a atmosfera sacra e clássica em todo o aplicativo. |
| D33 | 2026-10-25 | **Animação 3D Realista de Abertura da Bíblia na Transição do Menu Inicial.** A transição entre o menu inicial (`MainMenu.tsx` - Capa Fechada) e as janelas de Configuração da Gincana (`GameConfig.tsx`) ou Banco de Perguntas (`QuestionManager.tsx`) ocorre mediante uma animação tridimensional física da capa se abrindo em perspectiva 3D (`perspective: 2400px`). Ao acionar "INICIAR GINCANA" ou "Configurar Perguntas", a Bíblia sincroniza um deslocamento horizontal suave (`translateX(50%)`) enquanto a capa gira $-180^\circ$ em torno da lombada (`transform-origin: left center`), acompanhada de projeção de sombra dinâmica (`animate-cover-shadow`), revelação do fitilho de cetim no centro e reprodução do efeito sonoro sintetizado de abertura solene e farfalhar de páginas (`playBookOpenSound()`). As páginas internas do bifólio revelado são folhas limpas em pergaminho/papel sagrado (sem textos preliminares), garantindo que o carregamento da tela de destino ocorra com total naturalidade sem sobreposição ou troca abrupta de texto. |
| D34 | 2026-10-25 | **Animação 3D de Fechamento da Bíblia ao Retornar ao Menu Inicial.** Ao retornar para a tela inicial (`MainMenu.tsx`) a partir de qualquer janela (`GameConfig.tsx` ou `QuestionManager.tsx`), a Bíblia inicia no estado de bifólio aberto e executa a animação tridimensional inversa de fechamento: a capa gira de $-180^\circ$ de volta a $0^\circ$ cobrindo as páginas, a lombada translada de volta ao centro (`translateX(0)`), a sombra de fechamento (`animate-cover-close-shadow`) projeta-se sobre o volume e é disparado o efeito sonoro de fechamento solene (`playBookCloseSound()`) combinando o farfalhar das folhas ao recolher e o impacto aveludado do couro nobre se fechando. O estado prévio é rastreado automaticamente no `GameContext`, garantindo que na primeira abertura do app o livro permaneça fechado e apenas execute o fechamento quando o usuário estiver efetivamente retornando ao menu. |
| D35 | 2026-10-25 | **Unificação do Fundo da Aplicação no Modo Claro e Noturno.** O fundo externo que envolve a Bíblia é rigorosamente padronizado em todas as telas (`MainMenu`, `GameConfig`, `QuestionManager`/`BibleLayout` e `BoardPlaceholder`), garantindo continuidade visual sem quebras de cor: no Modo Claro, adota-se o degradê quente de papel bíblia/marfim (`from-[#fdfbf7] via-[#faf7f0] to-[#f3ebd9]`) tanto com o livro fechado quanto com ele aberto, e as barras superiores adotam acabamento translúcido claro com tipografia e bordas sépia; no Modo Noturno, adota-se o degradê solene de códice escuro/madeira de púlpito (`dark:from-[#18110b] dark:via-[#120a06] dark:to-[#0a0503]`). O `html, body` do `src/index.css` foi atualizado para eliminar fundos pretos residuais no modo claro. |
| D36 | 2026-11-14 | **Uma instância do aplicativo por vez.** Ao abrir o app novamente, a janela existente é trazida para frente e restaurada se estiver minimizada. A medida evita sobrescritas entre duas instâncias com cópias diferentes do banco de perguntas. |
| D37 | 2026-11-14 | **Banco inválido ou inacessível bloqueia o início da gincana.** O app informa o problema e oferece acesso ao cadastro para corrigir, importar ou restaurar. As perguntas padrão só são criadas automaticamente na primeira utilização, quando o arquivo ainda não existe; falhas não substituem silenciosamente o banco pelas perguntas de teste. |
| D38 | 2026-11-14 | **Validação de alternativas consistente entre formulário e JSON.** As quatro alternativas devem ser diferentes, comparadas sem acentos, diferenças entre maiúsculas/minúsculas ou espaços no início e fim. A regra vale na importação e na leitura de arquivos existentes; uma pergunta inválida recusa a importação inteira e informa seu número, preservando o banco atual. |
| D39 | 2026-11-14 | **Paginação do cadastro após alterações.** Editar ou excluir mantém a folha atual enquanto ela existir; se ela deixar de existir, mostra a última folha válida. Substituir todo o banco ou restaurar o padrão volta à primeira folha. |
| D40 | 2026-11-14 | **Estandartes da configuração acompanham o tema.** No modo claro, os cartões das equipes usam fundos suavemente coloridos em verde, âmbar, carmesim e azul, com nomes em tinta escura e campos brancos/marfim. Numeração, legendas, bordas e setas também recebem contraste adequado ao tema; no modo noturno, utilizam a paleta escura. A correção usa variantes próprias da configuração da partida. |
| D41 | 2026-11-14 | **Acabamento da Bíblia no menu inicial.** A capa usa couro marrom escuro com granulação fina e dourado envelhecido, com vincos e relevo discretos. O acabamento é produzido com recursos locais, sem depender de texturas da internet. |
| D42 | 2026-11-14 | **Volume e pose da Bíblia fechada.** O modelo apresenta lombada arredondada, bloco de páginas com corte dourado e contracapa com espessura visível. A posição de repouso fica levemente inclinada, em perspectiva de três quartos, mantendo a leitura do título e o acesso aos botões. |
| D43 | 2026-11-14 | **Movimento suave pelo mouse.** A Bíblia acompanha o ponteiro sobre uma área estável com inclinação discreta de aproximadamente 4–6°, reflexo e sombra correspondentes, e retorna ao repouso ao sair da área. Não há balanço automático contínuo. O movimento é neutralizado durante as transições e diálogos e respeita a redução de movimento e a navegação por teclado. |
| D44 | 2026-11-14 | **Layout compartilhado do livro aberto.** As telas Perguntas e Configuração da gincana usam a mesma estrutura de dimensões, margens, encadernação, sombras, fitilho, medianiz, cabeçalho e rodapé. A barra superior organiza Voltar, título, ações da função e tema nas mesmas posições; as ferramentas de pasta, importação, exportação e restauração pertencem ao cadastro. Filtros e paginação ficam dentro do livro de perguntas. Esta decisão atualiza a organização visual anterior do cabeçalho, preservando quatro perguntas por página e as funções de cada tela. |
| D45 | 2026-11-14 | **Ações principais no mesmo lugar.** Os botões **Nova pergunta** e **Iniciar gincana** ficam no canto superior direito do cabeçalho, com o mesmo estilo e dimensões de controle. O resumo da partida permanece dentro da página de configuração. A navegação atual é mantida; não são acrescentadas abas entre as funções nesta etapa. |
| D46 | 2026-11-20 | **Virada completa de uma folha sobre a lombada.** No cadastro de perguntas, a folha atravessa o centro em aproximadamente 180°, com frente e verso, leve curvatura e sombras que acompanham o papel. O conteúdo da folha em movimento permanece estável e o conteúdo seguinte é revelado por baixo, evitando a troca de texto no meio do giro. No avanço, a folha direita pousa à esquerda; no retorno, ocorre o movimento inverso. Esta decisão atualiza a animação e a troca de conteúdo descritas na D29. |
| D47 | 2026-11-20 | **Ritmo natural e navegação preservada.** A virada começa com duração de aproximadamente 650 ms, com início suave, passagem mais rápida pelo centro e acomodação no final. Setas, atalhos de teclado e seletor de folhas continuam disponíveis, com proteção contra viradas sobrepostas e cancelamento seguro quando filtros, banco ou tela mudarem. A preferência de redução de movimento utiliza paginação sem giro. O efeito funciona nos dois temas, sem novas dependências. |
| D48 | 2026-11-20 | **Abertura coordenada da Bíblia.** Inclinação, abertura da capa, deslocamento e sombras seguem a mesma progressão, com duração inicial de aproximadamente 800 ms, início suave e acomodação no final. O movimento parte da pose visível no momento do clique, e a navegação é concluída quando a animação termina. Esta decisão refina a sequência de abertura descrita na D33, preservando couro, volume e interação pelo mouse. |
| D49 | 2026-11-20 | **Encaixe contínuo no livro de destino.** Ao abrir Perguntas ou Configuração da gincana, o livro se ajusta gradualmente à posição e ao tamanho reais das páginas de destino, com revelação suave do conteúdo. O retorno ao menu acompanha o caminho inverso de fechamento, refinando a D34. Os controles ficam protegidos durante a transição, a redução de movimento continua respeitada e o efeito funciona nos dois temas, sem novas dependências. |
| D50 | 2026-11-27 | **Dificuldade visível no mural.** Cada cartão informa a dificuldade por cor e texto: Fácil, Médio ou Difícil. |
| D51 | 2026-11-27 | **Numeração fixa.** O mural segue a ordem do cadastro (D24). Com o mesmo banco, cada número leva à mesma pergunta em qualquer partida. |
| D52 | 2026-11-27 | **Perguntas respondidas ficam no mural.** Ao retornar após confirmar uma resposta, o cartão fica esmaecido e bloqueado, com o rótulo Respondida. A equipe que acertou e a pontuação ficam ocultas. |
| D53 | 2026-11-27 | **Ações na mesma janela.** O apresentador marca a letra na folha e usa **Confirmar resposta**. Após o erro inicial, a opção de roubo aparece quando habilitada. |
| D54 | 2026-11-27 | **Ampulheta indicativa com segundos restantes.** A contagem é automática, começa ao fim da abertura da folha, para na confirmação e volta ao tempo completo no roubo. |
| D55 | 2026-11-27 | **Verificação automática da resposta.** O aplicativo compara a letra confirmada com o gabarito. O erro aparece em vermelho com um X. O gabarito aparece em verde ao fim da pergunta, com no máximo um roubo. |
| D56 | 2026-11-27 | **Três alternativas disponíveis no roubo.** A letra que a primeira equipe errou fica esmaecida, riscada e bloqueada. As demais mantêm a letra e a ordem. |
| D57 | 2026-12-30 | **Consulta opcional do placar.** O botão discreto no canto do mural pede confirmação antes de mostrar os pontos na tela compartilhada. O histórico permanece interno. |
| D58 | 2026-12-30 | **Desfazer no cabeçalho do mural.** Após confirmação, a última pergunta volta a ficar disponível e a vez e os pontos são restaurados, inclusive em caso de roubo. |
| D59 | 2026-12-30 | **Continuar Gincana na capa.** A partida volta ao mural com as equipes e perguntas originais. Começar outra partida exige confirmação para descartar a anterior. |
| D60 | 2026-12-30 | **Salvar por pergunta concluída.** O aplicativo grava o resultado final, mesmo sem pontos, e atualiza o arquivo ao desfazer. A seleção de letras, o relógio e o roubo em aberto não geram gravações. |
| D61 | 2026-12-30 | **Pódio na Bíblia aberta.** A folha do mural vira para as páginas 5 e 6, com acabamento dourado nos dois temas. |
| D62 | 2026-12-30 | **Revelação manual.** Cada clique anuncia uma colocação, da última até a primeira. |
| D63 | 2026-12-30 | **Empate.** Equipes com os mesmos pontos dividem o lugar e são anunciadas juntas. Todas as líderes são campeãs, sem pergunta extra. |
| D64 | 2026-12-30 | **Estatísticas.** Cada equipe tem pontos, acertos diretos e roubos bem-sucedidos. O histórico por pergunta continua interno. |
| D65 | 2026-12-30 | **Fim das perguntas.** Ao voltar ao mural, oferecer o encerramento com opção de cancelar para corrigir a última jogada. |
| D66 | 2026-12-30 | **Comemoração.** A taça dourada ganha destaque e os confetes usam as cores das equipes campeãs. Os sons da comemoração ficam para a Etapa 10. |
| D67 | 2026-12-30 | **Encerramento antecipado.** O apresentador pode confirmar o fim mesmo com perguntas disponíveis. |
| D68 | 2026-12-30 | **Áudio offline.** Manter a síntese dos efeitos curtos e incluir gravações originais do rufar e da comemoração no build. |
| D69 | 2026-12-30 | **Sem música contínua.** Reservar o áudio para eventos do jogo e manter espaço para a voz do apresentador. |
| D70 | 2026-12-30 | **Ampulheta.** Areia no início, um tique por segundo nos cinco segundos finais e um toque de sino ao zerar. O tempo continua indicativo. |
| D71 | 2026-12-30 | **Respostas.** Sons distintos e curtos para acerto, erro e início de roubo. Marcar uma letra permanece silencioso. |
| D72 | 2026-12-30 | **Comemoração.** Rufar nas posições intermediárias e fanfarra com aplausos por cinco segundos ao revelar a vitória. |
| D73 | 2026-12-30 | **Controle de som.** Alto-falante junto ao tema, início em 50%, preferência de volume e mudo salva e prévia dos efeitos. |
| D74 | 2026-12-30 | **Leitura na TV.** Ajustar tamanhos de texto à resolução e preservar o formato da Bíblia aberta. |
| D75 | 2026-12-30 | **Regressões.** Preservar as animações da Bíblia e testar também os sinais de áudio no Electron. |
| D76 | 2026-12-30 | **Automação.** Ampliar a suíte existente no Electron com conferência visual das capturas. |
| D77 | 2026-12-30 | **Partidas completas.** Simular 20 perguntas com 2, 3 e 4 equipes, verificando as jogadas e o pódio. |
| D78 | 2026-12-30 | **Resistência.** Testar cliques repetidos, interrupções, textos extensos, bancos de 100 e 500 perguntas, falhas de arquivo, partidas consecutivas e funcionamento offline. |
| D79 | 2026-12-30 | **Limpeza.** Remover código e dependências sem uso e revisar desempenho e memória. |
| D80 | 2026-12-30 | **Verificação obrigatória.** Rodar `npm run check` antes de cada entrega e registrar a regra no `AGENTS.md`. |
| D81 | 2026-12-30 | **Relatório.** Registrar os resultados, as falhas encontradas, as correções e as pendências. |
| D82 | 2026-12-30 | **Interface.** Preservar o desenho aprovado e corrigir apenas defeitos. |
| D83 | 2026-12-30 | **Distribuição.** O usuário escolheu somente a versão portátil na Etapa 12. A decisão sobre um instalador fica para depois dos testes de uso. |
| D84 | 2026-12-30 | **Dados portáteis.** Usar a pasta `Dados` ao lado do executável para perguntas, cópias de segurança, partida e preferências. Transportar a pasta com a aplicação fechada. |
| D85 | 2026-12-30 | **Identidade e formato.** Show do Cristão 1.0.0 para Windows x64, ícone próprio de Bíblia marrom com chama dourada, 20 perguntas de exemplo e soma de verificação SHA-256. |

---

## Detalhamento das Etapas

### 🟩 Etapa 0: Preparação de Ambiente & Estrutura de Pastas `[CONCLUÍDO]`
- [x] Download e configuração do Node.js LTS no ambiente do usuário.
- [x] Criação da árvore de pastas base (`electron/`, `src/assets`, `src/components`, `src/pages`, etc.).

---

### 🟩 Etapa 1: Configuração do Ecossistema Base `[CONCLUÍDO]`
**Objetivo:** Criar os arquivos de configuração do projeto React com TypeScript, empacotador rápido (Vite) e biblioteca de estilização moderna (Tailwind CSS) com a identidade visual da Igreja Presbiteriana do Brasil (IPB).
- [x] Criar `package.json` com scripts de desenvolvimento e dependências necessárias.
- [x] Configurar `tsconfig.json` para TypeScript estrito e organizado.
- [x] Configurar `vite.config.ts` para compilação estática compatível com desktop.
- [x] Configurar `tailwind.config.js` (migrado para o `@theme` do `src/index.css` na Etapa 2.1) e `src/index.css` com paleta de cores institucional IPB (Verde escuro, Verde médio, Dourado da sarça, Branco).
- [x] Criar o `index.html` e `src/main.tsx` inicial com demonstração reativa das equipes.
- **Validação:** Compilação do TypeScript e Vite bem-sucedida (`npm run build`).

---

### 🟩 Etapa 2: Integração com o Electron (Janela Nativa) `[CONCLUÍDO]`
**Objetivo:** Permitir que o aplicativo abra em uma janela nativa do Windows em vez do navegador, de forma segura e funcionando **100% offline** (o local do evento pode não ter internet confiável).
- [x] Instalar `electron` (`44.4.5`) e `vite-plugin-electron` para compilar o `electron/main.ts` e o `electron/preload.ts` em TypeScript (saída em `dist-electron/`).
- [x] Criar `electron/main.ts`:
  - Controle do ciclo de vida da janela (abrir, fechar, encerrar o app).
  - Em desenvolvimento, carregar o servidor do Vite; em produção, carregar `dist/index.html`.
  - Remover a barra de menu padrão (`Menu.setApplicationMenu(null)`).
  - Janela mínima de 1280×720, abrindo **maximizada** (decisões D5 e D6).
  - Suporte a Tela Cheia com **F11** (entrar/sair) e **Esc** (sair).
  - Configurações de segurança: `contextIsolation: true`, `nodeIntegration: false`, `sandbox: true` (inclusive no modo de desenvolvimento).
- [x] Criar `electron/preload.ts` (canal seguro de comunicação entre Node e React via `contextBridge`), gerado como `preload.cjs`.
- [x] Empacotar a fonte **Roboto localmente** (`@fontsource/roboto`, apenas o subconjunto latino) e remover o carregamento pelo Google Fonts no `index.html`.
- [x] Aplicar uma Política de Segurança de Conteúdo (CSP) no build de produção.
- [x] Ajustar `tsconfig.json` para tipar também a pasta `electron/`.
- [x] Criar scripts no `package.json`: `dev` (janela do Electron), `dev:web` (somente navegador, removido na Etapa 4), `build` (React + Electron) e `start` (abre o build de produção no Electron).
- [x] Atualizar o Node.js para **22.12+** (decisão D8) e reinstalar as dependências. Instalado o Node **24.21.0 LTS** via nvm-windows.
- **Validação:** Executar `npm run dev` e ver a janela nativa do Windows abrindo maximizada, sem barras de navegador e sem menu, com o rodapé indicando "Rodando na janela nativa (Electron)"; F11 alterna a tela cheia e Esc sai; a fonte continua correta com a internet desligada; `npm run build && npm start` abre a versão de produção.

**Pontos a validar:**
- Revisar o tamanho mínimo da janela quando as telas do jogo estiverem prontas (D5).
- ~~O plugin `vite-plugin-electron` exibe avisos inofensivos no build (`Unknown input options: platform`) por ser voltado ao Vite 8.~~ Resolvido na Etapa 2.2.

---

### 🟩 Etapa 2.1: Migração do Tailwind CSS 3 → 4 `[CONCLUÍDO]`
**Objetivo:** Atualizar o Tailwind enquanto o projeto ainda tem poucas telas, eliminando as vulnerabilidades do Tailwind 3 e alinhando com o `tailwind-merge` 3 (feito para o Tailwind 4) (decisão D9).
- [x] Executar a ferramenta oficial `@tailwindcss/upgrade` e revisar as alterações.
- [x] Mover o tema (paleta IPB, cores das equipes, sombras e fonte) do `tailwind.config.js` para o bloco `@theme` do `src/index.css`.
- [x] Trocar o PostCSS pelo plugin `@tailwindcss/vite` (removidos `postcss.config.js`, `postcss` e `autoprefixer`).
- [x] Usar as variáveis do tema (ex.: `var(--color-ipb-darkest)`) no CSS base no lugar das cores escritas à mão.
- [x] Ajustar as classes renomeadas (`bg-gradient-to-*` → `bg-linear-to-*`, `rounded` → `rounded-sm`).
- [x] Executar `npm audit fix` (0 vulnerabilidades).
- **Validação:** `npm run build` sem erros e a tela de demonstração com o mesmo visual de antes na janela do Electron.

**Pontos a validar:**
- No Tailwind 4 a cor padrão das bordas é `currentColor`. Toda borda nova deve declarar a cor explicitamente (ex.: `border border-ipb-medium/30`).

---

### 🟩 Etapa 2.2: Atualização do Vite 6 → 8 `[CONCLUÍDO]`
**Objetivo:** Atualizar o empacotador enquanto o projeto ainda é pequeno, alinhando com o `vite-plugin-electron` (feito para o Vite 8) e removendo a dependência do `esbuild` (decisão D10).
- [x] Atualizar `vite` para `8.3.1` e `@vitejs/plugin-react` para `6.1.1` (versões fixadas).
- [x] Renomear `rollupOptions` → `rolldownOptions` no `vite.config.ts` (o Vite 8 usa o Rolldown no lugar do Rollup).
- [x] Trocar `__dirname` por `import.meta.dirname` no `vite.config.ts`.
- [x] Posicionar o CSP no início do `<head>`, antes dos scripts, para que ele se aplique a todo o conteúdo da página.
- **Validação:** `npm run build` sem avisos; `npm run dev`, `npm run dev:web` e `npm start` funcionando, com a ponte do preload ativa, a fonte local carregada e sem acesso ao Node no React.

---

### 🟩 Etapa 3: Modelagem de Dados, Motor de Regras & Perguntas Iniciais `[CONCLUÍDO]`
**Objetivo:** Definir as regras de negócio em código TypeScript, de forma **isolada da interface** (funções puras), testável, e criar o catálogo de perguntas bíblicas padrão.
- [x] Criar `src/types/game.ts`:
  - `Question`: `id`, enunciado, 4 alternativas, índice da resposta correta e dificuldade. **Sem** categoria ou referência bíblica (decisão D14).
  - A pontuação (10/20/30) é **derivada da dificuldade**, e não armazenada na pergunta.
  - `GameConfig`: lista de equipes (2 a 4) **na ordem de jogo**, tempo do cronômetro por pergunta e roubo ativo.
  - `GameState`: configuração, perguntas, histórico de jogadas e se a partida foi encerrada. A pontuação, a equipe da vez e as perguntas respondidas são **calculadas a partir do histórico**, o que torna o "desfazer" trivial.
- [x] Criar `src/game/engine.ts` com as regras como **funções puras**: criar partida, equipe da vez, próxima equipe, perguntas disponíveis, registrar resultado (acerto, erro, roubo), desfazer, encerrar, pontuação, ranking e vencedor(es)/empate.
- [x] Criar `src/game/questions.ts`: leitura e validação do arquivo de perguntas, com mensagens de erro em português indicando o número da pergunta com problema.
- [x] Criar `src/data/perguntas.json`, um **arquivo separado e editável**, com **20 perguntas bíblicas** (7 fáceis, 7 médias, 6 difíceis). Formato de cada pergunta:
  ```json
  { "pergunta": "Quem construiu a arca?", "alternativas": ["Moisés", "Noé", "Abraão", "Davi"], "correta": "B", "dificuldade": "facil" }
  ```
- [x] Instalar o **Vitest** (`5.0.2`) e criar 19 testes unitários (acerto = 100%, roubo = 50%, erro = 0, rodízio de equipes com e sem roubo, 3 equipes, validações, desfazer, fim de jogo, ranking e empate, leitura do arquivo de perguntas).
- [x] Criar os scripts `test`, `test:watch` e `typecheck`.
- **Validação:** `npm run typecheck` sem erros e todos os testes passando (`npm test`).

**Pontos a validar:**
- ~~Quem rouba com mais de 2 equipes?~~ Sempre a próxima equipe na ordem (decisão D16).
- ~~Revisar o conteúdo das 20 perguntas padrão.~~ São dados de teste; podem ser substituídos a qualquer momento (decisão D15).

---

### 🟩 Etapa 4: Armazenamento Local & Gerenciamento de Perguntas (Apresentador) `[CONCLUÍDO]`
**Objetivo:** Permitir que o apresentador cadastre, edite, visualize e exclua perguntas antes de começar a gincana, com os dados salvos no computador.
- [x] Criar `electron/questionsIpc.ts` (processo principal), com canais de IPC que só aceitam chamadas da página do próprio app:
  - Ler e gravar o arquivo `perguntas.json` na **pasta das perguntas** (`%APPDATA%\show-do-cristao\perguntas\`, decisão D23), no **mesmo formato** do `src/data/perguntas.json`. A gravação é segura: grava em arquivo temporário e depois substitui.
  - Guardar uma cópia de segurança (`perguntas.backup-<data>.json`) antes de substituir todas as perguntas.
  - Importar e exportar pelas janelas nativas "Abrir" e "Salvar como" do Windows (limite de 5 MB na importação).
  - Abrir a pasta das perguntas no Explorador de Arquivos.
  - Mover automaticamente arquivos gravados no local antigo (raiz da pasta de dados) para a pasta das perguntas.
- [x] Expor essas funções no `electron/preload.ts` (`window.showDoCristao`), sem expor o Node ao React.
- [x] Criar `src/services/questionStorage.ts`: carregar (na primeira abertura cria o arquivo com as perguntas padrão), salvar, substituir com cópia de segurança, importar e exportar.
- [x] Ampliar `src/game/questions.ts`: conversão para o formato do arquivo, leitura de JSON com mensagem amigável, validação do formulário (campos obrigatórios e alternativas repetidas) e adição de perguntas importadas.
- [x] Criar a página `src/pages/QuestionManager.tsx`:
  - Lista com o número da pergunta (o mesmo do mural), etiqueta de dificuldade, enunciado e resposta correta; filtro por dificuldade com contadores.
  - Botões **Nova pergunta**, **Importar** (pergunta se deve *substituir todas* ou *adicionar às atuais*), **Exportar**, **Restaurar padrão** e **Abrir pasta das perguntas**.
  - Editar e excluir (com confirmação) em cada pergunta; avisos rápidos de sucesso ou erro.
  - Se o arquivo tiver erro (ex.: editado à mão), mostra a mensagem com o número da pergunta e oferece **Abrir pasta das perguntas**, **Tentar novamente** ou **Restaurar padrão** (com cópia do arquivo com problema).
- [x] Criar os componentes `QuestionForm` (janela sobreposta), `ConfirmDialog`, `Modal` e `Button`.
  - O formulário salva ao fechar com **Salvar** ou **Salvar e adicionar outra** (decisão D20). **Cancelar** com alterações pede confirmação antes de descartar.
- [x] **Ordenação automática** fáceis → médias → difíceis (decisão D24), aplicada ao salvar, importar, restaurar e ao abrir um arquivo editado à mão. O aviso informa quando a pergunta muda de posição (ex.: "movida da posição 3 para a 14").
- [x] Botão provisório **"Gerenciar perguntas"** na tela de demonstração (será substituído pelo menu da Etapa 5).
- [x] Remover o modo navegador (`npm run dev:web`) (decisão D18).
- [x] 19 novos testes (38 no total): formato do arquivo, formulário, ordenação por dificuldade, armazenamento com o arquivo simulado, arquivo com erro, cópia de segurança, importação e exportação.
- **Validação:** cadastrar, editar e excluir perguntas, fechar e reabrir o app e conferir que tudo foi mantido; editar o `perguntas.json` com erro e ver a mensagem e a restauração; `npm test`, `npm run typecheck` e `npm run build` sem erros.

**Pontos a validar:**
- ~~Importar/Exportar perguntas em JSON~~ Implementado nesta etapa (decisão D19).
- **Gerar perguntas com IA** (ex.: chave de API do Gemini ou outra IA) produzindo um arquivo no mesmo formato, que poderá ser trazido pelo botão Importar. Avaliar em uma etapa futura.
- ~~Escolher quais perguntas entram em cada gincana~~ Não será feito: a gincana usa todas as perguntas cadastradas (decisão D22).
- ~~Embaralhar a ordem das alternativas~~ Não será feito (decisão D21).
- ~~Reordenar as perguntas na lista?~~ A lista é ordenada automaticamente por dificuldade (decisão D24).

---

### 🟩 Etapa 4.1: Refinamento da Identidade Visual & Design System Bíblia Sagrada `[CONCLUÍDO COM PENDÊNCIA]`
**Objetivo:** Consolidar e refinar a experiência visual completa no estilo Bíblia Sagrada (decisão D26) antes de avançar para as telas da partida (Etapa 5), garantindo que todo o design system (fontes, paleta de papel e couro, proporções do bifólio, animações e componentes) sirva de padrão consolidado para o restante do app.
- [x] Criar `docs/identidade-visual.md` com a documentação de layout, tipografia, tokens e metáfora do livro sagrado.
- [x] Implementar o componente `src/components/BibleLayout.tsx` com paginação em bifólio, animação 3D de virada e sintetizador Web Audio API para o folhear de páginas.
- [x] Refatorar `src/pages/QuestionManager.tsx` e componentes de formulário/diálogo para adotarem o estilo Bíblia, descartando o visual Tech Bento.
- [x] Implementar alternador de tema Claro (Papel Marfim) / Noturno (Códice Escuro) com switch deslizante de largura estritamente fixa (`ThemeToggle.tsx`).
- [x] Redesenhar o cabeçalho superior em um único nível sem scroll: botão voltar apenas com ícone, filtro encurtado, botões de ação em ícones limpos e ajuste no botão "Novo Versículo".
- [x] Atualizar a diagramação para 4 versículos por página (8 por folha aberta), centralização óptica das letras das alternativas (A, B, C, D) e preenchimento vertical harmônico (`flex-1 min-h-0` proporcional nos 4 quadrantes quando cheia / `justify-start` quando parcial) sem vácuos brancos entre perguntas nem no rodapé (decisões D28 e D30).
- [x] Refatorar a animação de virada de página para giro 3D com pivô na medianiz (`transform-origin: left/right center`), sombras dinâmicas e sincronização aos 190ms (decisão D29).
- [x] Refinar estética, diagramação, proporções, margens e contraste dos elementos da Bíblia nos modos Claro e Noturno.
- **Validação:** Navegação pelas folhas de perguntas aprovada, 100% sem scrollbars e com distribuição harmônica validada via CDP e testes unitários.

**Pontos em aberto / pendências:**
- **Melhoria da animação ao virar a página:** O refinamento foi implementado e conferido tecnicamente na Etapa 5.5, em 20/11/2026; permanece a validação visual do usuário na aplicação atualizada.

---

### 🟩 Etapa 5: Estado Global, Navegação & Tela de Configuração da Partida `[CONCLUÍDO]`
**Objetivo:** Definir como as telas se comunicam e preparar as regras antes de a gincana começar.
- [x] Criar o estado global do jogo com `useReducer` + Context (`src/contexts/GameContext.tsx`), integrando o motor de regras da Etapa 3.
- [x] Criar a navegação entre telas no estado global (`'menu'` | `'questions'` | `'config'` | `'board'` | `'question-view'` | `'podium'`), 100% compatível com desktop offline sem conflitos de rotas.
- [x] Criar a página inicial `src/pages/MainMenu.tsx` no design da **Capa da Bíblia Fechada** (decisão D32), com textura de couro nobre, cantoneiras douradas, brasão da sarça e os botões **"INICIAR GINCANA"** e **"Configurar Perguntas"**.
- [x] Implementar a **animação 3D de abertura da Bíblia** (decisão D33) com giro de $-180^\circ$ ancorado na lombada, perspectiva tátil e páginas internas limpas em pergaminho sagrado para transição fluida sem sobreposição de textos.
- [x] Implementar a **animação 3D de fechamento da Bíblia** (decisão D34) com som solene de encadernação e folhas (`playBookCloseSound`) ao retornar ao menu inicial de qualquer tela.
- [x] Unificar rigorosamente o fundo da aplicação nos modos Claro e Noturno (decisão D35).
- [x] Criar `src/game/teams.ts` com as identidades visuais oficiais das 4 equipes (Sarça Verde, Chama Dourada, Vinho Carmesim, Safira Celeste) e testes unitários.
- [x] Criar página `src/pages/GameConfig.tsx` no estilo de **Bíblia Aberta (Bifólio)** (decisão D32):
  - Folha I (Página Esquerda): Seleção de 2 a 4 equipes e ordenação de saída com botões subir/descer e estandartes coloridos para cada equipe.
  - Folha II (Página Direita): Seletor de tempo único para a partida (`Sem limite`, `10s`, `15s`, `30s`, `45s`, `60s`), interruptor para Roubo de Pergunta a 50%, resumo de versículos por equipe e botão principal **"INICIAR GINCANA BÍBLICA"**.
  - Layout 100% responsivo para 720p sem barras de rolagem e com suporte a Modo Claro e Modo Noturno.
- [x] Criar componente `src/pages/BoardPlaceholder.tsx` para validação end-to-end do fluxo de início de partida, banner da equipe da vez e diálogo de encerramento.
- **Validação:** Fluxo completo automatizado e verificado no Electron via CDP (Capa Fechada ➔ Abertura 3D ➔ Configuração Bifólio 2/4 equipes ➔ Iniciar Gincana ➔ Encerrar Partida ➔ Fechamento 3D ➔ Capa Fechada ➔ Configurar Perguntas) e 42 testes unitários passando.

**Decisões validadas:**
- Tempo único para todas as perguntas da partida (decisão D31).
- Sem persistência local de nomes entre partidas (decisão D31).
- Identidades visuais aprovadas para as 4 equipes (Sarça Verde, Chama Dourada, Vinho Carmesim, Safira Celeste - D31).
- Design System da Bíblia Sagrada aplicado à Capa Inicial e à Configuração da Partida (decisão D32).

---

### 🟩 Etapa 5.1: Gravação Segura das Perguntas & Recuperação de Erros `[CONCLUÍDO TECNICAMENTE — AGUARDANDO VALIDAÇÃO]`
**Objetivo:** Garantir que o cadastro exibido corresponda ao arquivo salvo e permitir recuperar falhas sem perder o rascunho, antes de construir o mural da Etapa 6.

**Escopo aprovado em 14/11/2026:**
- [x] Executar as operações do banco em fila, com temporários exclusivos e limpeza em caso de erro, para impedir mistura de conteúdo em gravações simultâneas.
- [x] Tratar backup e substituição como uma única operação; preservar o arquivo anterior se a gravação falhar e permitir que as tentativas seguintes funcionem.
- [x] Proteger a criação inicial para que carregamentos simultâneos não disputem o arquivo padrão.
- [x] Permitir uma única instância do app e trazer a janela existente para frente na segunda abertura (D36).
- [x] Atualizar a lista e fechar ou limpar o formulário somente após salvar com sucesso; manter o conteúdo digitado e permitir nova tentativa em caso de erro.
- [x] Mostrar **Salvando…** durante a gravação e impedir ações sobrepostas.
- [x] Após restaurar ou substituir um arquivo inválido, sair do estado de erro e apresentar as perguntas carregadas.
- [x] Bloquear o início da gincana com banco inválido ou inacessível, mostrar o erro e oferecer acesso ao cadastro; manter a criação automática do padrão quando o arquivo ainda não existir (D37).
- [x] Rejeitar alternativas repetidas também nos arquivos JSON, com a mesma normalização do formulário, sem importar parcialmente um arquivo inválido (D38).
- [x] Ajustar a folha atual quando o banco diminuir e voltar à primeira folha após substituição completa ou restauração (D39).
- [x] Acrescentar testes de regressão para concorrência, falhas e recuperação; executar `npm test`, `npm run typecheck` e `npm run build`.
- [x] Criar `scripts/test-electron.mjs` e o comando `npm run test:electron` para conferir os fluxos no Electron de produção com uma pasta de dados temporária, sem acessar as perguntas reais do usuário.
- [x] Registrar a etapa, as decisões aprovadas, os comportamentos e os resultados das verificações no plano e no README.

**Critérios de aceite:**
- Escritas simultâneas resultam em um JSON completo e válido, sem mistura de conteúdo; uma falha não bloqueia a fila.
- Falhar ao salvar preserva o banco anterior e o rascunho; a tentativa seguinte pode concluir normalmente.
- Restaurar recupera o cadastro sem exigir recarregamento manual, e nenhuma folha fica fora do total disponível.
- Uma gincana nunca começa silenciosamente com outro banco quando houver erro de carregamento.

**Pontos validados:**
- Uma instância por vez, restaurando e focando a janela existente (D36).
- Banco inválido ou inacessível impede o início; banco ausente na primeira utilização recebe o padrão automaticamente (D37).
- Alternativas repetidas são rejeitadas em importações e arquivos existentes, com indicação da pergunta (D38).
- Manter a folha atual quando válida, ir à última válida quando necessário e voltar à primeira após substituir/restaurar (D39).

**Validação técnica em 14/11/2026:**
- `npm test`: **72 testes aprovados em 6 arquivos**, incluindo regressões de IPC com sistema de arquivos temporário, concorrência, recuperação após falha, criação inicial, backups, janela única e validação de perguntas.
- `npm run typecheck` e `npm run build`: **aprovados**.
- `npm run test:electron` (após `npm run build`): **14 cenários aprovados no Electron de produção, em 1280×720**, com perfil de dados temporário validado e removido ao terminar. Falhas de leitura/gravação e escolhas de arquivos são simuladas somente no processo de teste.
- Cenários no Electron: primeira utilização; gravações concorrentes; falha de salvamento preservando rascunho, lista e arquivo, seguida de nova tentativa; bloqueio de ações durante **Salvando…**; confirmação de descarte bloqueando o formulário ao fundo e preservando o rascunho ao continuar; restauração de arquivo inválido com backup; exportação e recusa integral de importação com alternativas repetidas; filtro durante virada de página; substituição do banco voltando à primeira folha; exclusão da última pergunta de uma folha ajustando para a última válida; bloqueio da partida com JSON inválido; bloqueio com alternativas repetidas no banco existente; bloqueio após falha de leitura, sem usar o padrão; segunda instância encerrando e restaurando/focando a janela original.
- Capturas para conferência visual em `scratch/etapa-5.1-formulario-erro.png`, `scratch/etapa-5.1-cadastro-restaurado.png` e `scratch/etapa-5.1-configuracao-erro.png` (pasta ignorada pelo Git).

**Entrega:** Implementação e verificações técnicas concluídas, aguardando validação do usuário. Nenhuma nova dependência adicionada; alterações sem commit ou push, conforme solicitado.

**Limites desta etapa:** A construção do mural, a correção da ordenação das equipes e as atualizações de dependências ficam para etapas próprias. A pendência de fluidez da virada de página da Etapa 4.1 continua aberta.

---

### 🟩 Etapa 5.2: Tema dos Estandartes na Configuração `[CONCLUÍDO E VALIDADO]`
**Objetivo:** Fazer os cartões das equipes e seus controles acompanharem os modos Claro e Noturno na configuração da gincana, mantendo a identidade de cada equipe.

**Escopo aprovado em 14/11/2026:**
- [x] Usar fundos claros suavemente coloridos por equipe: verde, âmbar, carmesim e azul (D40).
- [x] Ajustar nomes, campos, numeração de posição, legendas, bordas e setas de reordenação para cada tema.
- [x] Usar variantes próprias da configuração, sem alterar os estilos compartilhados pelo mural provisório.
- [x] Conferir a tela no Electron com quatro equipes nos modos Claro e Noturno, usando dados temporários.
- [x] Executar as verificações apropriadas e registrar os resultados.
- [x] Reabrir a aplicação atualizada para conferência do usuário, na configuração com quatro equipes e modo Claro, usando o perfil temporário de revisão.
- [x] Registrar a decisão aprovada e o ajuste no plano e no README.

**Ponto validado:** Fundos suavemente coloridos por equipe, em vez de cartões neutros com cor apenas nas bordas e identificações (D40).

**Validação técnica em 14/11/2026:**
- `npm test`: **72 testes aprovados em 6 arquivos**; `npm run typecheck` e `npm run build`: **aprovados**.
- `npm run test:electron` após o build: **15 cenários aprovados no Electron de produção em 1280×720**, com dados temporários. O cenário adicional verifica os quatro cartões nos dois temas, contraste mínimo de **4,5:1** nos nomes e identificações e preservação dos nomes e da ordem ao alternar o tema.
- Capturas dos modos Claro e Noturno conferidas: `scratch/etapa-5.2-equipes-claro.png` e `scratch/etapa-5.2-equipes-noturno.png` (pasta ignorada pelo Git).

**Entrega:** Implementação e conferência técnica concluídas, aprovadas pelo usuário na aplicação atualizada em 14/11/2026. Alterações sem commit ou push.

---

### 🟩 Etapa 5.3: Bíblia 3D no Menu Inicial `[CONCLUÍDO E VALIDADO]`
**Objetivo:** Dar volume e textura à Bíblia fechada do menu inicial, com movimento suave pelo mouse, preservando a navegação e o funcionamento offline.

**Escopo aprovado em 14/11/2026:**
- [x] Refinar a capa com couro marrom escuro, granulação fina, vincos discretos e dourado envelhecido (D41).
- [x] Modelar lombada arredondada, contracapa e bloco de páginas com corte dourado, com espessura visível e pose de repouso levemente inclinada (D42).
- [x] Implementar inclinação suave de aproximadamente 4–6° pelo mouse, reflexo e sombra correspondentes, e retorno ao repouso quando o ponteiro sair da área (D43).
- [x] Usar uma área de interação estável e limitar o movimento para manter os botões fáceis de clicar.
- [x] Separar a inclinação do livro das animações existentes de abertura e fechamento, neutralizando a interação durante as transições e diálogos.
- [x] Respeitar a preferência por redução de movimento e a navegação por teclado.
- [x] Produzir textura e volume com SVG local e CSS 3D, sem novas dependências ou recursos externos.
- [x] Conferir o menu e a navegação no Electron nos dois temas, em 1280×720 e 1920×1080, usando dados temporários.
- [x] Executar as verificações apropriadas e registrar seus resultados e capturas.
- [x] Reabrir a aplicação atualizada no menu inicial para conferência do usuário, em modo Claro e com dados temporários.
- [x] Registrar a proposta e as três escolhas aprovadas no plano, no README e no guia de identidade visual.

**Pontos validados:**
- Couro marrom escuro com granulação fina e dourado envelhecido (D41).
- Posição inicial levemente inclinada, mostrando a espessura do livro (D42).
- Movimento discreto pelo mouse sobre a Bíblia, sem balanço automático contínuo (D43).

**Critérios de aceite:**
- A capa fechada apresenta textura e espessura legíveis nos dois temas, com botões visíveis e acessíveis.
- O movimento permanece limitado e retorna ao repouso ao sair da área, sem interferir nos cliques.
- Abertura, fechamento, diálogos e navegação por teclado continuam funcionando; a preferência de redução de movimento é respeitada.
- Textura, áudio e demais recursos do menu funcionam offline.

**Implementação:** `src/pages/MainMenu.tsx` e `src/index.css` modelam o volume e as transições; `src/components/useBibleTilt.ts` controla a inclinação em quadros de animação, com offsets limitados a ±5° sobre a pose de repouso. A granulação de couro usa `src/assets/images/leather-grain.svg`, empacotado com o aplicativo. Nenhuma nova dependência foi adicionada.

**Validação técnica em 14/11/2026:**
- `npm test`: **72 testes aprovados em 6 arquivos**; `npm run typecheck` e `npm run build`: **aprovados**.
- `npm run test:electron` após o build: **19 cenários aprovados no Electron de produção**, com dados temporários. Os quatro cenários adicionais verificam movimento real do mouse nos dois temas em 1280×720 e 1920×1080, cliques reais após inclinar a Bíblia e retorno com fechamento, bloqueio do movimento em diálogo e navegação por teclado, e redução de movimento aplicada em tempo real sem impedir a navegação.
- Conferidas sete capturas: `scratch/etapa-5.3-menu-claro-720.png`, `scratch/etapa-5.3-menu-noturno-720.png`, `scratch/etapa-5.3-menu-claro-1080.png`, `scratch/etapa-5.3-menu-noturno-1080.png`, `scratch/etapa-5.3-menu-inclinado-claro.png`, `scratch/etapa-5.3-menu-inclinado-noturno.png` e `scratch/etapa-5.3-abertura.png` (pasta ignorada pelo Git). A abertura foi conferida também em um quadro intermediário, aos 240 ms.

**Entrega:** Implementação e verificações técnicas concluídas e aprovadas pelo usuário em 14/11/2026, após conferência no menu inicial em modo Claro com dados temporários. A janela de revisão usa emulação temporária de movimento completo para permitir experimentar a inclinação pelo mouse; a emulação termina ao fechar a aplicação, sem alterar a preferência do Windows. Alterações sem commit ou push, conforme solicitado.

**Conferência da preferência de movimento:** Os testes controlam `prefers-reduced-motion` somente na janela temporária do Electron, sem alterar o Windows. A abertura normal do aplicativo segue a preferência do sistema, mantendo o volume estático da Bíblia e desativando o acompanhamento do mouse quando a redução de movimento estiver ativa. Para a revisão interativa do usuário, a janela pode receber uma emulação temporária de movimento completo via CDP; essa emulação termina ao fechar a janela.

**Limites desta etapa:** O ajuste concentra-se na Bíblia do menu inicial. O motor do jogo, o armazenamento e a construção do mural da Etapa 6 seguem seus próprios escopos. A pendência de fluidez da virada de folhas da Etapa 4.1 permanece aberta.

---

### 🟩 Etapa 5.4: Layout Único do Livro Aberto `[CONCLUÍDO TECNICAMENTE — AGUARDANDO VALIDAÇÃO]`
**Objetivo:** Fazer o cadastro de perguntas e a configuração da gincana utilizarem o mesmo livro aberto, com uma estrutura visual compartilhada e ferramentas adequadas a cada função.

**Escopo aprovado em 14/11/2026:**
- [x] Criar `OpenBookLayout` para compartilhar o fundo, a barra superior, as dimensões do livro, a encadernação, as sombras, o fitilho, a medianiz e o rodapé.
- [x] Criar `BookPage` para compartilhar cabeçalhos, margens, corpos e rodapés das páginas, recebendo o conteúdo e a animação apropriados a cada tela.
- [x] Padronizar as ferramentas do cabeçalho com `BookToolbarButton`, incluindo tamanhos, acabamento, foco, rótulos e estados desabilitados.
- [x] Compor Perguntas e Configuração da gincana com a mesma estrutura, mantendo a lógica de cadastro e de partida nos respectivos componentes.
- [x] Organizar o cabeçalho como **Voltar → título → ações da função → ação principal → tema**, mantendo pasta, importação, exportação e restauração no cadastro (D44).
- [x] Posicionar **Nova pergunta** e **Iniciar gincana** no mesmo canto superior direito, com o mesmo estilo; manter o resumo da partida dentro da página de configuração (D45).
- [x] Colocar filtros e paginação dentro do livro de perguntas, com navegação compacta e acesso às folhas disponíveis.
- [x] Preservar oito perguntas por folha aberta, quatro por página, filtros, animação de virada e navegação por teclado.
- [x] Preservar a configuração de duas a quatro equipes, nomes, ordem, tempo, regra de roubo e início da gincana.
- [x] Preservar os fluxos de erro, restauração, validação e bloqueio de ações durante o salvamento da Etapa 5.1.
- [x] Executar testes, tipagem e build; conferir as duas telas nos modos Claro e Noturno em 1280×720 e 1920×1080, incluindo quatro equipes e quatro perguntas por página.
- [x] Reabrir a aplicação atualizada com dados temporários para conferência do usuário.
- [x] Registrar a proposta e os dois pontos aprovados no plano, no README e no guia de identidade visual.

**Pontos validados:**
- Uma estrutura visual compartilhada, com ferramentas específicas para cada função (D44).
- Ações principais **Nova pergunta** e **Iniciar gincana** no canto superior direito, com o mesmo tratamento visual (D45).

**Critérios de aceite:**
- As duas telas apresentam o mesmo quadro de livro, cabeçalho, páginas, margens, fitilho e rodapé nas mesmas resoluções e temas.
- A posição e o acabamento dos controles comuns e das ações principais são consistentes; as ferramentas do cadastro continuam acessíveis.
- Quatro equipes e quatro perguntas por página ficam legíveis e acessíveis em 720p, sem cortes ou barras de rolagem externas.
- A unificação preserva filtros, paginação, início da partida e as proteções de gravação e recuperação de erros já implementadas.

**Implementação:** `src/components/OpenBookLayout.tsx` concentra o quadro e o cabeçalho compartilhados e exporta `BookPage` e `BookToolbarButton`. `BibleLayout` compõe o cadastro com filtros e paginação internos; `GameConfig` compõe as páginas de equipes e parâmetros, com o início da gincana no cabeçalho. As funções mantêm suas próprias regras e estados.

**Validação técnica em 14/11/2026:**
- `npm test`: **72 testes aprovados em 6 arquivos**; `npm run typecheck` e `npm run build`: **aprovados**.
- `npm run test:electron` após o build: **20 cenários aprovados no Electron de produção**, com dados temporários. O novo cenário compara Perguntas e Configuração da gincana nos dois temas em 1280×720 e 1920×1080, verificando geometria comum, ações principais no cabeçalho, quatro perguntas por página, quatro equipes, controles acessíveis e início da partida pelo novo botão. As regressões anteriores continuam aprovadas.
- Conferidas oito capturas: `scratch/etapa-5.4-perguntas-claro-720.png`, `scratch/etapa-5.4-perguntas-noturno-720.png`, `scratch/etapa-5.4-perguntas-claro-1080.png`, `scratch/etapa-5.4-perguntas-noturno-1080.png`, `scratch/etapa-5.4-configuracao-claro-720.png`, `scratch/etapa-5.4-configuracao-noturno-720.png`, `scratch/etapa-5.4-configuracao-claro-1080.png` e `scratch/etapa-5.4-configuracao-noturno-1080.png` (pasta ignorada pelo Git). Não foram observados cortes ou problemas de layout nos dois temas e resoluções.
- Revisão independente de `GameConfig` e do layout compartilhado concluída sem achados acionáveis.

**Entrega:** Implementação e verificações técnicas concluídas; a aplicação atualizada foi reaberta na tela Perguntas em modo Claro, com oito perguntas visíveis no bifólio e dados temporários, para validação visual do usuário. As perguntas reais foram preservadas. Alterações sem commit ou push, conforme solicitado.

**Limites desta etapa:** O trabalho unifica a estrutura visual das duas telas e mantém a navegação atual, sem acrescentar abas. O motor do jogo, o armazenamento e a construção do mural da Etapa 6 seguem seus próprios escopos.

---

### 🟩 Etapa 5.5: Virada Realista das Folhas `[CONCLUÍDO TECNICAMENTE — AGUARDANDO VALIDAÇÃO]`
**Objetivo:** Dar à passagem das folhas do cadastro de perguntas a aparência de papel virando sobre a lombada, com conteúdo contínuo e profundidade durante todo o movimento.

**Escopo aprovado em 20/11/2026:**
- [x] Apresentar a proposta e obter aprovação dos dois pontos recomendados antes de alterar o código.
- [x] Implementar virada completa de aproximadamente 180°, com frente e verso, mantendo o conteúdo da folha em movimento e revelando o conteúdo seguinte por baixo (D46).
- [x] Simular leve curvatura do papel, iluminação e sombra projetada ao longo da virada, com acabamentos próprios dos modos Claro e Noturno.
- [x] Ajustar a duração inicial para aproximadamente 650 ms, com início suave, passagem mais rápida pelo centro e acomodação no final; inverter o movimento ao voltar (D47).
- [x] Preservar setas, teclado, seletor de folhas, quatro perguntas por página e a estrutura visual compartilhada da Etapa 5.4.
- [x] Impedir viradas sobrepostas e cancelar a camada de animação com segurança quando filtros, banco de perguntas ou tela mudarem.
- [x] Manter as cópias usadas na animação sem interação e ocultas para tecnologias assistivas.
- [x] Respeitar a redução de movimento com paginação sem giro, inclusive quando a preferência mudar durante uma virada.
- [x] Executar testes, tipagem e build; verificar avanço, retorno, limites da paginação, cliques rápidos e cancelamentos no Electron com dados temporários.
- [x] Conferir fases intermediárias da animação nos dois temas em 1280×720 e 1920×1080, sem texto espelhado, cortes ou flashes.
- [x] Atualizar a documentação e reabrir a aplicação para conferência do usuário.

**Pontos validados:**
- Virada completa sobre a lombada, com frente e verso, curvatura discreta e sombras acompanhando a folha (D46).
- Movimento natural de aproximadamente 650 ms, invertido no retorno, mantendo os controles atuais e respeitando a redução de movimento (D47).

**Critérios de aceite:**
- A folha ativa atravessa a lombada e pousa no lado oposto; o conteúdo mantém a orientação correta nas duas faces.
- A página abaixo é revelada progressivamente, sem troca visível de texto no meio do movimento.
- A paginação termina na folha solicitada e permanece utilizável após cliques rápidos, mudanças de filtro, alterações no banco e saída da tela.
- O efeito preserva o alinhamento do livro compartilhado, a legibilidade e o uso dos controles nos dois temas e resoluções.
- Com redução de movimento, a troca da folha ocorre sem giro 3D.

**Implementação:** `src/components/PageTurnLayer.tsx` compõe a folha com segmentos articulados, faces de frente e verso, iluminação e sombra projetada. O acabamento mantém a continuidade entre os segmentos durante o giro. A camada visual fica sobre as páginas fixas do `OpenBookLayout`, oculta para tecnologias assistivas e sem interação. `BibleLayout` conserva o índice de origem até concluir o movimento, invalida a virada quando o banco, filtro ou estado de interação muda e respeita a redução de movimento, inclusive durante a animação.

**Validação técnica em 20/11/2026:**
- `npm test`: **72 testes aprovados em 6 arquivos**; `npm run typecheck` e `npm run build`: **aprovados**.
- `npm run test:electron` após o acabamento final: **24 cenários aprovados no Electron de produção**, com dados temporários. A suíte mantém as regressões anteriores e verifica fases intermediárias de avanço e retorno, frente e verso, controles durante a virada, cancelamentos e redução de movimento, inclusive alterada durante a animação.
- Conferidas **16 capturas das fases intermediárias**, em `scratch/etapa-5.5-*.png` (pasta ignorada pelo Git), cobrindo frente e verso no avanço e retorno, nos dois temas e em 1280×720 e 1920×1080. Continuidade dos segmentos e orientação do conteúdo aprovadas na conferência visual.
- Revisão independente da integração concluída sem achados funcionais acionáveis.

**Conferência da preferência de movimento:** O aplicativo segue a preferência de redução de movimento do sistema. Quando ela está ativa, a paginação troca de folha sem giro. Para o usuário conferir o efeito completo, somente a janela temporária de revisão pode receber uma emulação de movimento completo via CDP, sem alterar as configurações do Windows; essa emulação encerra ao fechar a janela.

**Entrega:** Implementação e verificações técnicas concluídas; aplicação atualizada reaberta e com foco na tela Perguntas, no modo Claro e na primeira folha, com oito perguntas visíveis e dados temporários. Avanço e retorno foram conferidos nessa janela e concluíram corretamente. Como a redução de movimento está ativa no Windows, a janela de revisão recebeu emulação temporária de movimento completo para o usuário conferir a animação, sem alterar o sistema. Permanece a validação visual do usuário. Nenhuma nova dependência foi adicionada; alterações sem commit ou push, conforme solicitado.

**Limites desta etapa:** A alteração concentra-se na passagem entre folhas do cadastro de perguntas e trata a pendência de animação da Etapa 4.1. A configuração da gincana mantém suas páginas fixas e o layout compartilhado da Etapa 5.4. O motor do jogo, o armazenamento e a construção do mural da Etapa 6 permanecem em seus próprios escopos.

---

### 🟩 Etapa 5.6: Abertura Contínua & Encaixe do Livro `[CONCLUÍDO E VALIDADO]`
**Objetivo:** Tornar a abertura da Bíblia uma transição contínua entre a capa do menu e o livro das telas de Perguntas e Configuração, com movimento e enquadramento coordenados.

**Escopo aprovado em 20/11/2026:**
- [x] Apresentar a proposta e obter aprovação dos dois pontos recomendados antes de alterar o código.
- [x] Coordenar inclinação, capa, deslocamento e sombras em uma progressão de aproximadamente 800 ms, partindo da pose visível no momento do clique (D48).
- [x] Concluir a navegação quando a animação terminar, preservando o último quadro e evitando uma troca antecipada por temporizador.
- [x] Ajustar gradualmente a posição e o tamanho do livro aos das páginas reais de Perguntas ou Configuração e revelar o conteúdo suavemente (D49).
- [x] Aplicar o caminho inverso ao retornar ao menu, com fechamento coerente com a abertura.
- [x] Preservar o couro, o volume, a inclinação pelo mouse e os controles existentes, protegendo ações durante a transição.
- [x] Respeitar a redução de movimento, inclusive quando a preferência mudar durante a abertura ou o fechamento.
- [x] Tratar redimensionamento, cliques repetidos e limpeza da animação ao sair da tela, sem navegação atrasada.
- [x] Executar testes, tipagem e build; conferir os dois destinos e o retorno nos modos Claro e Noturno, em 1280×720 e 1920×1080, com dados temporários.
- [x] Conferir fases intermediárias e o encaixe final do livro, incluindo abertura após inclinação pelo mouse e preservação das regressões anteriores.
- [x] Atualizar a documentação e reabrir a aplicação para conferência do usuário.

**Pontos validados:**
- Movimento contínuo de aproximadamente 800 ms, sincronizando inclinação, capa, deslocamento e sombras e concluindo a navegação ao terminar a animação (D48).
- Encaixe gradual nas páginas da tela de destino, com revelação suave do conteúdo e fechamento pelo caminho inverso ao voltar ao menu (D49).

**Critérios de aceite:**
- A abertura parte da pose visível da Bíblia e evolui continuamente até o livro de destino, sem salto de orientação, posição ou tamanho.
- Perguntas e Configuração são reveladas com o enquadramento final do livro alinhado às suas páginas reais.
- O último quadro da abertura e do fechamento é preservado antes de concluir a navegação e liberar os controles.
- Cliques repetidos, redimensionamento e mudanças na preferência de movimento não deixam transições ou navegações pendentes.
- O movimento é legível e consistente nos dois temas e resoluções, com alternativa sem giro quando a redução de movimento estiver ativa.

**Implementação:** `src/components/useBookTransition.ts` coordena as animações da capa, do enquadramento, da iluminação e da revelação do conteúdo pelo mesmo relógio. A transição usa as dimensões reais das páginas de destino e acompanha o fim das animações, com tratamento para redimensionamento e redução de movimento. O papel e o fitilho mantêm o alinhamento durante a revelação do conteúdo. `App` mantém o destino montado durante a abertura e o fechamento, protege as camadas com `inert` e restaura o foco ao concluir. `MainMenu` fornece a pose visível no clique, preservando a continuidade da inclinação pelo mouse.

**Validação técnica em 20/11/2026:**
- `npm test`: **72 testes aprovados em 6 arquivos**; `npm run typecheck` e `npm run build`: **aprovados**.
- `npm run test:electron` após o acabamento final: **27 cenários aprovados no Electron de produção**, com dados temporários. Os 24 cenários anteriores continuam aprovados; três novos cenários verificam abertura e fechamento dos dois destinos, continuidade da pose, encaixe das páginas e do fitilho, proteção dos controles, redimensionamento e redução de movimento.
- Conferidas **32 capturas finais da Etapa 5.6**, em `scratch/etapa-5.6-*.png` (pasta ignorada pelo Git), nos dois destinos e temas em 1280×720 e 1920×1080, incluindo início, meio, encaixe e fechamento. O alinhamento final do papel e do fitilho foi aprovado, inclusive após redimensionamento, com diferença do fitilho de até 1 px nas verificações.
- Revisão independente da integração concluída sem achados funcionais acionáveis.

**Conferência da preferência de movimento:** O aplicativo segue a preferência de redução de movimento do sistema e conclui a navegação sem giro quando ela está ativa. Para o usuário conferir a abertura completa, somente a janela temporária de revisão pode receber uma emulação de movimento completo via CDP, sem alterar as configurações do Windows; essa emulação encerra ao fechar a janela.

**Entrega:** Implementação e verificações técnicas concluídas e validadas pelo usuário em 20/11/2026. A aplicação atualizada foi reaberta no menu inicial, em modo Claro, com foco e sem transição pendente, usando dados temporários. Abertura e fechamento dos dois destinos foram conferidos nessa janela e concluíram normalmente, retornando ao menu. Como a redução de movimento está ativa no Windows, a janela de revisão recebeu emulação temporária de movimento completo, encerrada ao fechar a janela, sem alterar o sistema. Nenhuma nova dependência foi adicionada.

**Versionamento autorizado em 20/11/2026:** Após validar a Etapa 5.6, o usuário autorizou o commit consolidado das alterações acumuladas das Etapas 5.1 a 5.6. O envio ao GitHub (`git push`) permanece sem autorização.

**Limites desta etapa:** O trabalho refina a abertura e o fechamento entre o menu e as duas telas de livro aberto. A passagem de folhas da Etapa 5.5, o motor do jogo, o armazenamento e o mural da Etapa 6 mantêm seus próprios escopos. Nenhuma nova dependência foi adicionada; o commit consolidado foi autorizado após a validação, sem push.

---

### 🟩 Etapa 6: Mural de Perguntas (Índice Interativo) `[CONCLUÍDO E VALIDADO]`
**Objetivo:** Permitir que a equipe da vez escolha uma pergunta pelo número.

- [x] Distribuir os números entre as duas folhas em um índice com seções para perguntas fáceis, médias e difíceis e um único título por seção (D50 e D51).
- [x] Virar a folha da configuração com a animação do cadastro e revelar o mural mantendo o mesmo enquadramento da Bíblia.
- [x] Indicar a equipe da vez e quantas perguntas estão disponíveis.
- [x] Esmaecer e desativar as linhas que constam no histórico da partida (D52).
- [x] Manter **Encerrar Gincana** no cabeçalho, com confirmação para retornar ao menu inicial.
- [x] Abrir o enunciado da pergunta selecionada e devolver o foco à linha ao voltar ao mural.
- [x] Animar a folha da pergunta a partir da linha selecionada, com abertura direta quando a redução de movimento estiver ativa.
- [x] Manter o índice rolável para bancos maiores, com o cabeçalho sempre acessível.

**Decisões aprovadas em 27/11/2026**

- Exibir a dificuldade com texto e cor.
- Preservar a associação entre número e pergunta entre partidas com o mesmo banco.
- Marcar apenas o estado Respondida, com o cartão esmaecido e bloqueado.

**Escopo da Etapa 6.** A seleção abre número, dificuldade e enunciado, com retorno ao mural. A marcação no mural deriva do histórico da partida, preenchido ao voltar da folha na Etapa 7.

**Validação em 27/11/2026**

- `npm test` aprovou 73 testes, incluindo a renderização do cartão bloqueado a partir do histórico do jogo. `npm run typecheck` e `npm run build` passaram.
- A suíte do Electron passou com 31 cenários na versão de grade. Após o ajuste visual para índice, os quatro cenários do mural passaram novamente com dados temporários. Eles verificaram o agrupamento por dificuldade, os 20 itens em 1280×720 e 1920×1080 nos dois temas, a rolagem com 55 perguntas, as animações e a manutenção das dimensões do livro da configuração ao mural.
- A janela de revisão foi deixada no índice da gincana, com as 20 perguntas de exemplo em um perfil temporário. O movimento completo foi habilitado nessa janela até o fechamento, preservando a preferência do Windows.
- O usuário aprovou o índice com um título por dificuldade e autorizou o commit da Etapa 6.

---

### 🟩 Etapa 7: Tela da Pergunta Ativa, Cronômetro & Controles do Apresentador `[CONCLUÍDO E VALIDADO]`

- [x] Manter a abertura de papel a partir do mural e exibir número, dificuldade, equipe, enunciado e as quatro alternativas. O texto longo rola dentro da folha, com o tempo e os controles à vista.
- [x] Usar uma ampulheta com areia descendente e segundos restantes (D54). O aviso dos últimos cinco segundos respeita a redução de movimento. Ao chegar a zero, a tela sinaliza **Tempo esgotado** e aguarda o apresentador (D2).
- [x] Permitir marcar a letra e trocar a seleção até clicar em **Confirmar resposta**. O aplicativo confere a letra e mostra o resultado. Na opção **Sem limite**, a ampulheta fica oculta.
- [x] Marcar a alternativa errada com um X vermelho. Após o erro inicial, oferecer um único roubo quando habilitado, ou revelar a resposta se o apresentador encerrar a pergunta. O roubo indica a próxima equipe, reinicia o tempo e desativa a letra que a primeira equipe errou, deixando três opções disponíveis (D56). O gabarito fica destacado em verde após a decisão final (D55).
- [x] Marcar a pergunta como **Respondida** ao voltar ao mural após uma tentativa confirmada, inclusive ao sair durante a oferta ou a tentativa de roubo. Se o apresentador voltar antes da primeira confirmação, a pergunta continua disponível (D52). A Etapa 8 antecipa a gravação para o momento em que o resultado é definido (D60).

**Verificação técnica em 27/11/2026**

- Os 73 testes unitários, a tipagem e o build passaram.
- Os três cenários da Etapa 7 passaram no Electron de produção com perfil temporário. Foram conferidos os dois temas em 1280×720 e 1920×1080, a confirmação após o tempo esgotado, as três opções selecionáveis no roubo, a rolagem de perguntas longas e o bloqueio no mural após acerto, erro ou roubo. Também foi conferido o retorno antes de confirmar, que preserva a pergunta disponível.
- A janela de revisão ficou aberta no mural com a primeira pergunta marcada como **Respondida** e 19 perguntas de exemplo disponíveis.

O usuário aprovou a Etapa 7 em 27/11/2026 após os ajustes do roubo e do mural, e autorizou o commit e o push.

---

### 🟩 Etapa 8: Pontuação Secreta, Roubo a 50%, Desfazer & Salvamento Automático `[CONCLUÍDO E VALIDADO]`
**Objetivo:** Ligar o motor de regras (Etapa 3) à interface, mantendo a pontuação oculta e o jogo protegido contra erros e travamentos.
- [x] Ligar ao motor de jogo o resultado da resposta confirmada (antecipado na Etapa 7).
  - O acerto na primeira tentativa soma 100% dos pontos para a equipe da vez.
  - Um erro vale zero pontos. Após o erro inicial, a próxima equipe na ordem pode tentar o roubo quando a configuração permite.
  - O acerto no roubo credita **50% dos pontos** à equipe que o fez.
- [x] Ocultar os pontos por padrão. **Ver placar** pede confirmação antes de mostrar os totais por equipe na TV. O painel fecha com **Ocultar placar**, Esc ou clique fora (D57).
- [x] Atualizar a lista de perguntas respondidas e alternar a equipe da vez ao retornar ao mural (antecipado na Etapa 7).
- [x] **Desfazer** a última jogada completa mediante confirmação. O comando fica inativo enquanto não houver jogadas (D58).
- [x] Exibir **Continuar Gincana** na capa quando houver uma partida válida. Ao encerrar voluntariamente ou substituir a partida, pedir confirmação e apagar o arquivo anterior (D59).
- [x] Salvar o resultado assim que a pergunta terminar, antes de sair da folha. Se houver possibilidade de roubo, aguardar a tentativa, a revelação do gabarito ou a volta ao mural. Interromper no meio de uma pergunta preserva o último resultado concluído (D60).
- [x] Guardar configuração, cópia das perguntas na ordem do mural e resultados em `%APPDATA%\show-do-cristao\partida.json`. A gravação usa uma fila e substituição atômica. A retomada valida os dados e reaplica as regras do motor para calcular pontos e rodízio. Uma falha de gravação permite tentar novamente.

**Verificação técnica em 30/12/2026**

- Passaram 86 testes unitários, a verificação de tipos, o build e os 36 cenários do Electron com perfil temporário.
- A consulta foi conferida nos dois temas. Depois de um acerto, um erro sem pontos e um roubo, o placar passou de 10 a 5 para 10 a 0 ao desfazer. Também foram testados o cancelamento da substituição, a partida ilegível e a nova tentativa após falha de gravação.
- Em uma verificação adicional, o aplicativo foi fechado na folha de resultado e aberto de novo com o mesmo perfil. A capa abriu o mural com a pergunta 1 bloqueada, 19 perguntas disponíveis e 5 pontos para a Chama Dourada pelo roubo.

**Proteção das animações na revisão da Etapa 8**

Na primeira entrega para revisão, a janela aberta depois dos testes herdou a redução de movimento do Windows e pulou a abertura da Bíblia e a virada de página. O comando `npm run review` agora verifica as animações na própria janela que fica aberta. O comando `npm run test:animations` executa a mesma verificação e fecha a janela. Ambos usam dados temporários e preservam as preferências do sistema. A verificação inclui a abertura ao continuar uma partida salva e está registrada no `AGENTS.md`.

**Validação do usuário**

O usuário aprovou a Etapa 8 em 30/12/2026 após a revisão das animações e autorizou o commit e o push.

---

### 🟩 Etapa 9: Tela de Encerramento & Grande Pódio `[CONCLUÍDO E VALIDADO]`

- [x] Confirmar o encerramento manual ou oferecer a mesma confirmação ao esgotar as perguntas. Cancelar mantém o mural e permite desfazer. Sem respostas, encerrar volta à capa sem premiar equipes.
- [x] Após descartar o arquivo de retomada, virar a folha do mural para o **Grande Resultado**. Se a exclusão falhar, manter a partida aberta para nova tentativa.
- [x] Exibir a taça e a classificação oculta em `src/pages/FinalPodium.tsx`. O apresentador revela uma posição por vez. Proteção contra clique duplo evita pular colocações.
- [x] Calcular estatísticas a partir do histórico e aplicar a mesma posição para pontuações iguais. Duas equipes em primeiro lugar são seguidas pela terceira colocada.
- [x] Celebrar o primeiro lugar com taça animada e confetes dourados e nas cores das campeãs. Com redução de movimento, manter a taça estática e omitir os confetes.
- [x] Fechar o livro para voltar à capa ou reabrir a configuração para uma nova gincana. Sair antes do anúncio final exige confirmação.

**Verificação técnica em 30/12/2026**

- Passaram os 89 testes unitários, a tipagem, o build, a verificação dedicada às animações e os 38 cenários no Electron com dados temporários.
- O pódio foi conferido nos temas claro e noturno em 1280×720 e 1920×1080. A partida com quatro equipes verificou a virada, a ordem dos anúncios, o bloqueio do clique duplo, as estatísticas, a comemoração e as duas saídas.
- A partida com duas equipes verificou o aviso após a última resposta, o cancelamento com correção da jogada, o empate em primeiro lugar e o modo com movimento reduzido.

**Validação do usuário**

O usuário aprovou a Etapa 9 em 30/12/2026 e autorizou o commit e o push. A demonstração com quatro equipes pode ser reaberta após o build com `npm run review -- --podium`.

---

### 🟩 Etapa 10: Efeitos Audiovisuais & Ajustes de Projeção `[CONCLUÍDO E VALIDADO]`

- [x] Reaproveitar o serviço de áudio da Bíblia e encaminhar todos os efeitos pelo mesmo controle de volume. A partida continua se o áudio estiver indisponível.
- [x] Sonorizar a abertura da pergunta, a ampulheta, os resultados e o roubo. A contagem termina com um sino e permite confirmar uma letra depois do zero.
- [x] Tocar um rufar por colocação e uma única fanfarra na vitória, simultânea à comemoração. Os arquivos locais `rufar.wav` e `vitoria.wav` foram preparados a partir dos sons originais gerados com Sound.
- [x] Permitir testar oito efeitos e guardar volume e mudo em `localStorage`. O perfil temporário de revisão tem preferências próprias.
- [x] Ajustar a leitura do mural, da equipe da vez, das perguntas, das alternativas, da ampulheta e do pódio. Manter o tema e as animações aprovadas.
- [x] Verificar o sinal digital após o volume geral na janela de teste do Electron, sem microfone. Medir os níveis, o mudo durante a reprodução e a persistência ao recarregar. Conferir também os disparos nas etapas da partida.

**Verificação técnica em 30/12/2026**

- Passaram 98 testes unitários, a tipagem, o build de produção, a verificação dedicada às animações e os 39 cenários do Electron. As telas foram conferidas em 1280×720 e 1920×1080 nos temas claro e noturno.
- A saída digital dos oito efeitos foi ouvida e medida. A amplitude do acerto caiu pela metade ao passar de 50% para 25% e o mudo interrompeu a comemoração. A preferência foi recuperada após recarregar a janela.
- Na partida, a verificação registrou cinco tiques e um sino, resposta após o tempo esgotado, erro, roubo e acerto. No pódio com quatro colocações, registrou três rufares e uma fanfarra.

**Validação do usuário**

O usuário aprovou a Etapa 10 em 30/12/2026 e autorizou o commit e o push.

**Conferência antes do evento**

Na TV e nas caixas do evento, verificar o volume em relação à voz do apresentador e a legibilidade das alternativas a partir do fundo do auditório. A medição digital não avalia a acústica da sala.

---

### 🟩 Etapa 11: Qualidade e testes integrados `[CONCLUÍDO E VALIDADO]`

O objetivo é identificar regressões antes da geração do instalador. Os sete pontos foram aprovados para implementação em 30/12/2026 e registrados nas decisões D76 a D82.

- [x] Configurar ESLint e reunir lint, Vitest, tipagem, build e testes do Electron em `npm run check`.
- [x] Ampliar os testes de regras, restauração e armazenamento.
- [x] Atualizar Electron para 44.13.3, Vite para 8.4.5 e Vitest para 5.1.2. Verificar as dependências com `npm audit`.
- [x] Jogar 20 perguntas com cada quantidade de equipes e comparar as pontuações e estatísticas com um cálculo independente.
- [x] Exercitar empates, desfazer, encerramento, gravação durante fechamento e retomada após reiniciar o processo.
- [x] Verificar cadastro, edição, exclusão, falhas de arquivo, textos extensos e bancos grandes nos dois temas.
- [x] Revisar o código sem alterar a identidade visual nem a duração das animações.
- [x] Documentar os resultados e limites no [relatório de qualidade](./relatorio-qualidade.md).

**Validação do usuário**

O usuário aprovou a Etapa 11 em 30/12/2026 e autorizou o commit e o push.

---

### 🟩 Etapa 12: Executável portátil para Windows x64 `[CONCLUÍDO E VALIDADO]`

A gincana pode ser preparada em um computador e levada para outro em uma pasta gravável. A decisão D83 substitui a proposta original de gerar um instalador.

- [x] Configurar o `electron-builder` 26.18.0 exclusivamente para o formato portátil x64. A geração local usa `npm run dist` com publicação desativada.
- [x] Criar o ícone original em SVG e ICO com nove tamanhos, de 16 a 256 pixels.
- [x] Gerar `release/ShowDoCristao-Portable-1.0.0.exe` e o arquivo de verificação `.sha256`, sem assinatura digital.
- [x] Preparar `Dados/perguntas`, `Dados/Perfil` e `Dados/partida.json` ao lado do lançador. Verificar a permissão de escrita antes de abrir o jogo. Manter os dados de desenvolvimento separados.
- [x] Adicionar o teste `npm run test:portable` para executar o pacote em duas pastas independentes e verificar a retomada com o banco editado, o áudio, os temas e as animações.
- [x] Documentar a transferência, atualização e verificação de origem no [README](../README.md#como-usar-a-versão-portátil).

#### Verificação da versão portátil

No Windows 10 x64, `npm run check` aprovou o lint, os 106 testes unitários, a tipagem, o build, as animações e 46 cenários no Electron. `npm run test:portable` confirmou a gravação e a retomada ao copiar o pacote entre duas pastas locais com acentos e espaços. A cópia preservou o banco editado, as perguntas originais da partida, o tema e o mudo. A auditoria do npm terminou sem alertas. O teste local não abrangeu uma unidade USB física nem outro computador.

**Validação do usuário**

O usuário aprovou a Etapa 12 em 30/12/2026 e autorizou o commit e o push. Antes do evento, recomenda-se testar o tempo de abertura no computador de destino. Para conferir a transferência, fechar a aplicação após responder uma pergunta, levar o executável junto com `Dados` e escolher **Continuar Gincana** no outro computador.

---

### 🔹 Etapa 13: Automação com CI/CD (GitHub Actions e/ou GitLab CI/CD)
**Objetivo:** Praticar integração contínua (CI) e entrega contínua (CD). O repositório está no **GitHub** (decisão D1); nesta etapa será decidido se a pipeline roda no GitHub Actions, no GitLab (espelhando o repositório) ou em ambos.
- [ ] Criar a pipeline com os estágios:
  - `lint` / `typecheck`: validação estática do código TypeScript.
  - `test`: testes unitários do Vitest.
  - `build`: compilação da aplicação React e Electron.
  - `package`: geração automática do `.exe` portátil e da soma SHA-256 como artefatos de download.
- [ ] Executar a pipeline em um **runner local (Windows)** usando o hardware da própria máquina (GitHub self-hosted runner ou GitLab Runner).
- [ ] Testar a pipeline disparando um `git push`.
- **Validação:** Visualizar a pipeline verde e baixar o `.exe` gerado automaticamente pela esteira de CI/CD.

**Pontos a validar:**
- GitHub Actions (já integrado ao repositório atual) **ou** espelhar para o GitLab e usar GitLab CI/CD?
- Criar *releases* automáticas com o `.exe` anexado ao publicar uma tag de versão?
- Observação: o caminho da pasta local contém espaço e acento (`show do cristão`), o que pode causar problemas em algumas ferramentas de CI/runner; se ocorrer, clonar em um caminho sem acentos.
