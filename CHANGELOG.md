# Histórico de versões

O histórico detalhado de cada versão está em [`docs/ESPECIFICACAO.md`](docs/ESPECIFICACAO.md). Resumo das versões mais recentes:

## 1.237
- Spruce Review: correção automática mais inteligente — tema reconhecido pelos conteúdos do teste, páginas de modelo, em inglês ou repetidas não contam, blocos detetados com mais rigor (capa, imagem com legenda, vídeo incorporado, tabela, fontes), endereço confirmado com o nome e número do aluno, extensões e ligações verificadas com mais cuidado
- Spruce Review: sem dados para decidir não sugere pontos (fica por rever); o que o professor apaga fica vazio; a nota final passa a inteira, com um só arredondamento

## 1.236
- Spruce Review: temas de Turismo Ambiental e Rural iguais aos do teste oficial (Roteiro de Turismo de Natureza em São Jorge; Turismo Rural e Sustentável nos Açores), com descrição e conteúdos possíveis no enunciado
- Spruce Review independente: cabeçalho da escola (logótipos, ano letivo, professor, disciplina) na app e nos relatórios, com os logótipos dos fundos europeus em baixo

## 1.235
- Spruce Review também fora da conta: webapp em eduspruce.pt/review/app/ (instalável, funciona sem rede) e ficheiro HTML único, com turmas, enunciados, análise automática, correção e relatórios guardados no navegador e cópia de segurança

## 1.234
- A hora da app passa a vir de um relógio online (servidor), em vez do relógio do aparelho — certa mesmo que o computador ou tablet esteja com a hora errada

## 1.233
- iPad: a barra de ações (ex.: «Importar PAA… · Exportar .ics · Opções») já não fica presa no cabeçalho a tapar o título e os ícones, em todos os temas e módulos
- Espelho da rede da escola (eduspruce.github.io) atualizado: estava parado na versão 1.198

## 1.232
- Jornal: novo separador Entrevistas, com guiões editáveis e o guião «À conversa com um(a) aluno/a do PROFIJ»
- Entrevistas: o aluno responde no telemóvel numa ligação privada e cifrada (com QR code) e as respostas chegam sozinhas
- Entrevistas: copiar, guardar em .txt e criar a peça no jornal com um clique

## 1.231
- iPad: a barra de ações (Sumário / Faltas, Lançar Avaliação…) volta ao fundo do ecrã e deixa de tapar o título e os ícones do cabeçalho

## 1.230
- Uma só regra de arredondamento em toda a app: 9,4 dá 9 e 9,5 dá 10; a nota final é sempre inteira (a opção «sempre para cima / sempre para baixo» saiu das Definições)
- Aviso bem visível junto de uma nota em dúvida (por exemplo, 9,45 mostra-se 9,5 mas fica 9); para dar outra nota, escreve-se em «Atribuída»
- Nota do módulo sempre inteira: as notas antigas com décimas ficam como estão, contam arredondadas e aparecem com aviso
- Painéis, cores e sínteses usam a mesma regra (nas turmas 0–20, um 9,5 já não aparece como negativa)

## 1.229
- Nota automática do módulo e da UFCD: uma conta que dá exatamente 9,5 passa sempre a 10 (em casos raros ficava em 9)
- Escala 0–20: a classificação final arredonda a nota exata uma só vez (9,45 fica em 9; antes passava a 9,5 e depois a 10)

## 1.228
- Sumários: fechar a aula com Esc, X ou Cancelar depois de escrever pergunta se quer guardar — o sumário já não se perde
- Avisos com o aspeto da app: os avisos do navegador passam a janelas da app, e os de validação («Indique a data.») aparecem como aviso curto e levam ao campo em falta
- Datas escolhidas no calendário (exportar semanas, adiar reunião, data-limite do Spruce It!) e palavra-passe da cópia escondida enquanto se escreve
- Mensagens de erro técnicas aparecem ao professor em linguagem simples (o administrador continua a ver o detalhe)
- Mais rápida: a página de entrada passa de 78 KB para 22 KB, uma versão nova já não volta a descarregar estilos e bibliotecas que não mudaram, e escrever notas faz muito menos pedidos à base de dados
- Menos trabalho com a app parada ou noutro separador (menos bateria)
- Textos acertados: «Os Meus Módulos» em toda a ajuda, «Guardar» no Spruce Exam, descrições dos estilos sem nomes de outras plataformas, ícone do cadeado em «Não incluído»
- Limpeza: retirados os últimos ficheiros do EduSchedule

## 1.227
- Ecrã de entrada: o botão «Entrar» (e-mail e palavra-passe) faz um só pedido, mesmo com Enter e clique ao mesmo tempo
- Ecrã de entrada: junto à palavra-passe passa a explicar-se como a recuperar, e «Não tem acesso?» refere as duas formas de entrar
- Com o JavaScript desligado, a página explica o que fazer e mostra o contacto de apoio

## 1.226
- MSAI (medidas de suporte e acomodações) por disciplina e por UFCD: cada disciplina do aluno tem as suas medidas (já não são copiadas para as outras disciplinas) e, na pauta das UFCD, cada UFCD tem as suas — a primeira vez, cada UFCD começa com as que o aluno já tinha; os documentos continuam comuns

## 1.225
- Perfis de Aprendizagem nas UFCD: tocar na caixa de uma UFCD abre essa UFCD e mantém o perfil por UFCD (antes voltava aos períodos)
- Horário: dois tempos à mesma hora (ex.: uma UFCD e a Biblioteca) aparecem lado a lado e assinalados a laranja — antes um ficava por cima do outro

## 1.224
- Perfis de Aprendizagem: «Evolução nos Instrumentos» passa a uma barra por instrumento (nome, tipo, data, classificação e risca com a média da turma) e uma frase sobre a tendência — já não aparece o gráfico enorme; nas UFCD sem períodos
- Dicas das abreviaturas também nos gráficos (ex.: radar do perfil: CC, ER, A…) e nos Perfis de Aprendizagem
- Relatórios das UFCD: deixa de aparecer «Até ao … período»
- Barra das UFCD: «são só desta UFCD» e «3 UFCD» (antes «deste UFCD», «3 ufcd»)

## 1.223
- Alunos: as colunas «Repet.» e «ASE» já mostram o texto todo (antes aparecia «N…»)

## 1.222
- Perfis de Aprendizagem nas UFCD: sem períodos — no topo, a classificação de cada UFCD (tocar abre essa UFCD); «Evolução por Período» passa a «Classificação por UFCD» (barras por UFCD com a média da turma); subtítulo com a UFCD; «Compromisso para a próxima UFCD»

## 1.221
- Relatório individual: dados do aluno mais arrumados (nome em destaque e campos em duas colunas, com turma e disciplina/UFCD); nas escolas dos Açores deixa de aparecer o DL 54/2018 (só aparecem as medidas de suporte, se houver)
- Relatórios: a vista «Todas» mostra várias páginas lado a lado, ocupando a largura do ecrã
- Síntese descritiva: as frases mudam de período para período, de UFCD para UFCD e de disciplina para disciplina — a mesma avaliação nunca dá o mesmo texto

## 1.220
- Síntese descritiva das UFCD: fala dos conteúdos programáticos da UFCD (ex.: «demonstrou dificuldades no que toca aos conteúdos programáticos da UFCD», «revelou um bom domínio dos conteúdos programáticos da UFCD»), pela positiva e pela negativa, e já não refere períodos
- Relatório individual: o gráfico mostra o nome completo de cada critério por baixo da barra

## 1.219
- Relatório individual: no gráfico, cada critério tem a sua cor (a mesma da app) e, nas turmas de 0 a 20, os valores e o eixo aparecem em valores (ex.: 9,2 em vez de 46)

## 1.218
- Em toda a app: as abreviaturas mostram uma dica ao passar o rato — critérios das turmas (ex.: ER → Empenho e Responsabilidade · 5 % · critério geral; CC, PO, CO…), períodos (1.º P, 1.º Per.) e siglas (ASE, UFCD, UC, PROFIJ, DT, EE, FCT, PAP, PAF, CNQ, DL 54/2018, n/a…)

## 1.217
- Modelos de critérios: nova coluna «Natureza» para escolher se cada critério ou subdomínio é Específico (testes e trabalhos) ou Geral (ficha da Avaliação Final); ao aplicar o modelo, a natureza passa para a turma
- Editar Turma (PROFIJ): novo campo «Nível de ensino» (Ensino Básico ou Ensino Secundário), que é o que aparece no cabeçalho dos relatórios (antes saía «Ensino Secundário» ou «3.º Ciclo» pelo ciclo da turma)
- Relatório individual: nova secção «Elementos de avaliação» com a classificação de cada teste e trabalho (pontos obtidos) e a classificação de cada critério geral da ficha — também no PDF
- Relatórios e documentos: logótipo do canto superior direito ainda mais pequeno

## 1.216
- Língua Estrangeira (PROFIJ): a mesma relação das UFCD — Produção Oral, Compreensão Oral, Produção Escrita e Compreensão Escrita são critérios específicos (testes orais e escritos) e os subdomínios de Atitudes e Valores são critérios gerais, classificados na ficha da Avaliação Final; as turmas que já tinham o modelo passam a tê-los como gerais
- «Domínios por período» com critérios gerais: passa a «Critérios específicos por período», sem separadores para os gerais e com ligação à ficha
- «Como foi calculado» nas disciplinas com critérios gerais: testes por critério específico, critérios gerais pela ficha e ponderação até à nota de 0 a 20
- PROFIJ: o separador «UFCD» deixa de aparecer nas disciplinas (só existe na pauta das UFCD)

## 1.215
- Modelos de critérios: «UFCDs PROFIJ II» (Saber-saber e Saber-fazer 80 % + Atitudes e Valores 20 %) e «Línguas Estrangeira I - Inglês (PROFIJ II - Tipo 2)» passam a ser modelos base; a versão própria que já existia fica como a versão alterada do modelo base (nada se perde)
- Modelo das línguas PROFIJ II: Atitudes e Valores passa para o fim (Produção Oral, Compreensão Oral, Produção Escrita, Compreensão Escrita e depois Atitudes e Valores)
- Ao aplicar estes modelos, os subdomínios de Atitudes e Valores (Empenho e Responsabilidade, Autonomia, Atitudes e Comportamento, Relações Interpessoais) já ficam como critérios gerais, com a ficha de indicadores

## 1.214
- Modelos de critérios: a lista PROFIJ inclui agora todas as disciplinas das matrizes dos cursos (Nível II Tipo 2 e 3, Nível IV Tipo 4 — ex.: Língua Estrangeira I - Inglês, Desenvolvimento Pessoal e Social, Mundo Atual, Matemática e Realidade) e as disciplinas das suas turmas PROFIJ

## 1.213
- Painel da Turma: no canto de cima aparece a bandeira da língua (Inglês → Reino Unido; também Francês, Espanhol, Alemão e Português) e, nas UFCD e módulos, só o código da unidade em tamanho grande

## 1.212
- Critérios das UFCD e módulos: deixa de aparecer «Classificação final por período» (as unidades não têm períodos)

## 1.211
- Relatórios e documentos: o logótipo da escola (à esquerda) fica maior e o do canto superior direito (ex.: Governo dos Açores) mais pequeno, no ecrã, na impressão e no PDF

## 1.210
- Modelos de critérios: em «Disciplinas a que se aplica» aparecem também as disciplinas PROFIJ, agrupadas por componente (sociocultural, científica, tecnológica — incluindo Componente Tecnológica (UFCD) — e prática)

## 1.209
- Vista Ampla dos instrumentos: os botões «F» (não realizou) e de evidências (câmara) voltam a funcionar — o menu e o painel abrem por cima da vista ampla
- Avaliação Final: a Autoavaliação aparece sozinha com a nota que o aluno propôs (pelo telemóvel ou na ficha do aluno); se só respondeu por critério, mostra a média calculada
- Classificações por UFCD: só leitura (a nota vem da Avaliação Final de cada UFCD; tocar na nota abre-a); médias com vírgula
- Estatística da turma nas UFCD: Aprovados (≥ 9,5) / Não aprovados, fichas dos critérios gerais preenchidas, média por critério com nomes completos, melhores resultados só com aprovados e nomes completos
- «Como foi calculado» nas UFCD: sem períodos, instrumentos só com os critérios específicos, critérios gerais pela ficha (com botão para a abrir), pesos reajustados com nomes completos e aprovado/não aprovado a partir de 9,5
- Relatórios: os critérios do nível de cima (ex.: Saber-saber e Saber-fazer) aparecem a negrito; a síntese das UFCD fala da UFCD pelo nome (ex.: «Nesta UFCD, … dificuldades em Armazém - processos e atividades»)
- Menu lateral: cada UFCD tem a sua cor

## 1.208
- Instrumentos: o separador «Itens e Cotações» passa a vir antes de «Classificações» (a seguir: Análise e Vista Ampla)

## 1.207
- Instrumentos das UFCD: a correção de um teste mostra só os itens, a cotação de cada um e depois as classificações (total e nota do teste), sem linhas nem colunas de critérios; a nota conta para o critério específico
- Instrumentos das UFCD: itens de um teste que estavam ligados a critérios gerais passam para o critério específico da UFCD (os gerais classificam-se só na ficha da Avaliação Final)

## 1.206
- Síntese automática dos critérios gerais: deixou de usar a frase «… revelou nesta UFCD atitudes e valores suficientes»; as sínteses automáticas que a tinham são reescritas ao abrir a ficha

## 1.205
- Classificações por UFCD: vão buscar automaticamente a nota da Avaliação Final de cada UFCD (instrumentos + critérios gerais; a «Atribuída» prevalece); escrever por cima continua a substituir; aprovação a partir de 9,5
- Instrumentos das UFCD: itens ligados a um critério que já não existia na UFCD (aparecia «?» em Domínios e o instrumento não contava na Avaliação Final) passam automaticamente para o critério específico da UFCD

## 1.204
- Ficha dos critérios gerais: síntese descritiva escrita automaticamente a partir das notas, com frases diferentes das dos colegas da turma (nunca saem duas iguais); botão «Escrever de novo» e pode ser alterada à mão
- Avaliação Final e Instrumentos: ao passar o rato, as abreviaturas dos critérios mostram o nome completo (com o peso) e os nomes dos alunos cortados aparecem completos

## 1.203
- Critérios gerais com ficha do aluno: um critério «Geral» (ex.: Empenho e Responsabilidade) tem indicadores, que aparecem indentados por baixo dele nos Critérios; na Avaliação Final abre-se a ficha de cada aluno (botão «Ficha por aluno» ou tocando na nota do critério), cada indicador de 0 a 20, o critério vale a média e há total global e síntese descritiva
- Instrumentos: a grelha mostra os nomes completos dos critérios (em cima e nas colunas da direita) e assinala os critérios gerais, que não contam nos instrumentos
- Relatórios das UFCD e módulos: sem períodos — título com a UFCD, sem «Nota do período», legenda do gráfico e síntese descritiva a falar da UFCD
- Em teste: botão «Terminar teste», que para o tempo e tira «Em teste» do menu; nas UFCD já não aparece o período

## 1.202
- Critérios de Avaliação das UFCD e módulos: a barra de escolha da unidade já não aparece duplicada

## 1.201
- Autoavaliação nas UFCD e módulos: as respostas dadas por período antes da mudança para «por unidade» passam mesmo para a UFCD (também quando a ficha da UFCD já existia vazia); o original fica guardado
- Avaliação Final da UFCD: «Atribuída», «Autoavaliação» e «Observações» passam a ser de cada UFCD, e a autoavaliação mostra a nota que o aluno propôs

## 1.200
- UFCD e módulos: novos subcritérios predefinidos do Saber Ser — Empenho e Responsabilidade 10 %, Autonomia 7 %, Atitudes e Comportamento 8 % e Relações Interpessoais 5 %, com os indicadores revistos

## 1.199
- Minhas Tarefas: botão «Aumentar» na barra de cima, ao lado de «Nova Lista», abre as tarefas em ecrã amplo
- UFCD e módulos: o separador «Avaliação Final» abre a pauta da própria unidade (antes ia para a lista de Módulos), sem períodos e com a nota da unidade

## 1.198
- Direção de Turma › Sínteses Descritivas: o DT dá a cada aluno uma nota de 0 a 10 em 10 parâmetros (aproveitamento, assiduidade, pontualidade, comportamento, participação, empenho, trabalho autónomo, organização, relacionamento, responsabilidade) e a síntese de final de período/semestre é escrita automaticamente, sem repetir frases entre alunos; pode ser alterada à mão, copiada ou exportada em CSV

## 1.197
- Critérios: cada critério é «Específico» (avaliado pelos elementos de avaliação) ou «Geral» (sem elementos de avaliação, classificado só na avaliação final do período ou no fim da UFCD, em «Critérios gerais › Classificar»)
- Critérios e relatórios: os subdomínios aparecem por baixo do nível superior (ex.: Saber Ser 20%) com o peso total
- UFCD: separador «Avaliação Final» da unidade; relatório individual sem períodos, com o nome da UFCD

## 1.196
- UFCD e módulos são estanques: sem separadores de período no Painel e no Perfil de Aprendizagem, sem avaliação intercalar, critérios calculados com todos os instrumentos da unidade
- Critérios: os subdomínios (ex.: Saber Ser) aparecem indentados por baixo do domínio

## 1.195
- Autoavaliação nas UFCD: as respostas e sugestões dadas antes da mudança para «por UFCD» voltam a aparecer (nada foi apagado)

## 1.194
- Autoavaliação: o professor pode reagir a cada sugestão dos alunos com um emoji (👍 ❤️ 💡 ✅ 🤔 🙏), em grande no painel em ecrã inteiro, para dar feedback na hora

## 1.193
- Autoavaliação pelo telemóvel nas UFCD e módulos: é feita por unidade (não por período) e o aluno avalia-se em cada critério e subcritério da unidade, agrupados e com o peso de cada um

## 1.192
- Autoavaliação: papéis dos códigos redesenhados — 10 por folha A4 (2 × 5), QR code maior, número do aluno em destaque, turma e código pessoal em caixas, fundo branco na impressão

## 1.191
- Autoavaliação: «Imprimir» nos papéis dos alunos volta a imprimir os papéis com os códigos (imprimia a página que estava por trás)

## 1.190
- Painel da Turma: o nome completo da disciplina ou da UFCD (código - nome) aparece acima de «A Minha Disciplina»
- Modelos de Domínios: subdomínios com peso próprio dentro de um domínio (ex.: Assiduidade e Participação em Atitudes e Valores)
- Modelos de Domínios: as UFCD aparecem como «Unidades de Formação de Curta Duração (UFCD)» nas disciplinas

## 1.189
- Ensino profissional: um módulo conta como concluído a partir de 9,5 em toda a app (Módulos, Início, fichas e documento de transferência), como já acontecia no Painel da Turma
- Horas do MRA: «25,5» passa a 25 em vez de 255
- Contas autorizadas: com dois administradores, um já não retira as contas que o outro autorizou

## 1.188
- Revisão geral de erros: 49 correções confirmadas em toda a app
- Avaliação: anular «não fez · conta 0» já não apaga notas, a Produção Oral já não apaga notas escritas à mão, ponderações com décimas somam 100% e «Como foi calculado» explica o período aberto
- Sincronização: uma alteração feita enquanto chegam dados de outro aparelho já não se perde, nem a última alteração antes de Terminar Sessão
- Escolas: turmas com o mesmo nome em escolas diferentes deixam de se misturar (Direção de Turma, reuniões, horário, alunos, juntar turmas)
- Reuniões e tarefas repetidas mantêm o dia certo na mudança de hora e nos meses mais curtos; o sorteio «Não repetir» já sorteia o último aluno
- Spruce Exam e Spruce Forms: «Ver os resultados» funciona com respostas curtas, o aluno é avisado se a sessão já fechou e «Parar» sem rede já não perde respostas
- Spruce Live: perguntas de 0 pontos contam bem, cronómetro da Corrida certo e o aluno já não fica preso em «Responder»
- Spruce It!: a Floresta acaba no número de árvores escolhido e «Extrair perguntas» já não troca opções por Verdadeiro/Falso
- Spruce Notes e Jornal Notes: desfazer não mistura os dois módulos, arrastar cartões para fora de colunas funciona e a pesquisa encontra Documentos e Tabelas

## 1.187
- Spruce Review passa a ser a ferramenta do Módulo 03 de TIC: só aparece com turmas de TIC do ensino profissional
- Spruce Review: enunciados por curso (Mecatrónica, Agropecuária, Turismo Ambiental e Rural, Ação Educativa), disponíveis só depois de incluir o texto e os critérios
- Spruce Review: exemplos corretos com conteúdos de cada curso e verificação do tema pelos temas do curso da turma
- Spruce Review: na nova avaliação, o curso é reconhecido pela turma

## 1.186
- Minhas Tarefas: botão «Aumentar» abre as tarefas em grande, no mesmo modo do Jornal Notes (Fechar ou Esc para voltar)

## 1.185
- Seletor de escola no cabeçalho com menu próprio: mais espaço, logótipo de cada escola e navegação por teclado
- Minhas Tarefas: caixa «Adicionar uma tarefa» sem moldura interior e com mais espaço à volta da data, da estrela e do botão Adicionar

## 1.184
- Spruce Review: a apreciação geral é escrita sozinha em texto corrido, diferente para cada aluno e ajustada à nota e ao trabalho
- Spruce Review: botão «Escrever outra» na apreciação geral; as frases já usadas com colegas da mesma avaliação são evitadas
- Spruce Review: a apreciação automática acompanha as mudanças de pontos feitas à mão

## 1.183
- Spruce Review: «Corrigir tudo automaticamente» analisa todos os sites, dá os pontos e escreve os comentários e a apreciação geral
- Spruce Review: escrever o endereço do site já faz a correção automática
- Spruce Review: cada pontuação automática mostra a confiança; menu, tema e adaptação ao telemóvel passam a ter estimativa
- Spruce Review: «por rever» na lista e na ficha, com «Mostrar só o que falta rever» e «Dar tudo como revisto»
- Spruce Review: a página do aluno mostra as capturas das páginas onde cada bloco foi encontrado

## 1.182
- Novo: Spruce Review — avaliação de sites dos alunos com análise automática pelo endereço, capturas de ecrã e exemplos corretos lado a lado
- Spruce Review: rubricas por níveis, banco de comentários, comentários em áudio e anotações sobre capturas
- Spruce Review: importação da turma ou de ficheiro, pautas (CSV e Excel), relatórios individuais e nota de 0 a 20
- Spruce Review: página privada de cada aluno com feedback e autoavaliação, estatísticas, mapa de calor, dupla correção, versões e histórico
- Spruce Review: verificação de acessibilidade, desempenho, ligações partidas, conteúdo de modelo e adequação ao tema; editor de enunciados

## 1.181
- «Orgulhosamente feito nos Açores» no ecrã de entrada, no rodapé do menu lateral e nas páginas de Privacidade, Termos e Licenças

## 1.180
- Segurança: a app passa sempre para HTTPS e não abre dentro de páginas de outros sítios
- Entrada: ajuda «Não tem acesso?», texto corrigido (Google ou e-mail e palavra-passe) e sem o número de versão técnico
- Links que mudam a configuração de ligação pedem confirmação
- Página de erro em português, com atalhos para as páginas dos alunos; eduspruce.pt/formularios, /live e /exam passam a funcionar
- Páginas da app fora dos motores de busca (robots.txt e noindex); security.txt e favicon.ico

## 1.179
- Spruce Forms: títulos dos cartões de «Explorar modelos» de novo em branco e legíveis

## 1.178
- Spruce It!: 13 tipos de pergunta — escolha múltipla com imagens e até 6 opções, verdadeiro/falso, várias certas, resposta escrita, deslizante, ordenar, pino na imagem, sondagem, escala de opinião, nuvem de palavras, resposta aberta, ideias com votação e diapositivos; vídeo, pontos a dobrar e notas do orador
- Spruce It!: modo aula, modo precisão, modo confiança, reações dos alunos, perguntas do público com votos e moderação, vista do orador, música no átrio, marca própria e até 2000 jogadores
- Spruce It!: novo modo Estudo (cartões, aprender, pares e teste), importar diapositivos de PDF e PowerPoint, extrair perguntas de um texto, PDF ou Word
- Spruce It!: relatórios com as respostas escritas, Excel, torneio entre jogos e certificados

## 1.177
- iPad e telemóvel: a barra de ações do fundo deixa de aparecer cortada — os botões que não cabem passam para «Mais»

## 1.176
- Apps: data grande no topo, como no cartão do Início

## 1.175
- Apps: retirado o título repetido «Apps» (já está no topo)

## 1.174
- Spruce It!: «Modos de jogo» e conteúdo centrados (margem esquerda igual à direita)

## 1.173
- Spruce It!: «Modos de jogo» fica com a mesma margem à esquerda que o conteúdo tem à direita

## 1.172
- Spruce It!: o conteúdo alarga para a esquerda até junto de «Modos de jogo», em qualquer largura de ecrã

## 1.171
- Spruce Exam: a barra de atalhos acaba alinhada com o fundo do menu lateral

## 1.170
- Spruce It!: «Modos de jogo» ocupa todo o espaço à esquerda, em duas colunas nos ecrãs largos

## 1.169
- Menu lateral: «Professor» fica realçado como os outros itens
- Spruce It!: a página ocupa toda a largura quando não há espaço para «Como funciona» ao lado
- Spruce It! (alunos): o botão do som fica no canto superior direito
- Spruce Exam: atalhos no fundo do Início
- Spruce Notes: ilustração do Web Clipper corrigida (texto dentro da caixa)
- Ajuda: os manuais em PDF abrem num leitor dentro da app, com páginas, zoom, ecrã inteiro e botão para descarregar

## 1.168
- Spruce It!: logótipo e nome da escola alinhados com o conteúdo da página

## 1.167
- Início: o botão das apps passa para a barra de cima, junto da pesquisa

## 1.166
- JornalNote passa a chamar-se Jornal Notes em toda a app, na ajuda e na extensão
- Spruce Live com o vermelho de «em direto» (ícone e etiqueta nas Apps, boas-vindas); a etiqueta passa a «Só conta se quiser», numa só linha
- Manual de Instruções 1.040

## 1.165
- Novos nomes das SpruceApps: Spruce It! (Joga e aprende), Spruce Live (Pergunta e vê), Spruce Forms (Recolhe e organiza), Spruce Exam (Testa e avalia) e Spruce Notes (Pensa e liga), em toda a app, nas páginas dos alunos, na ajuda e na extensão Spruce Notes Web Clipper
- Ajuda: capturas das SpruceApps refeitas em todos os temas
- Manual de Instruções 1.039 com os nomes novos e capturas refeitas

## 1.164
- Dia de ordenado: quando o dia 20 calha ao fim de semana, o aviso passa para a sexta-feira antes, com «Será hoje…?»

## 1.163
- Dia 20 nas escolas de ensino regular: aviso de dia de ordenado no cartão de hoje e fogo de artifício na primeira entrada do dia («Conseguiste! É dia 20 outra vez!»)

## 1.162
- Spruce It: com «Como funciona» fechado, a página ocupa também o espaço da direita

## 1.161
- Spruce It: a página ocupa o espaço entre «Modos de jogo» e «Como funciona» e cresce em proporção nos ecrãs grandes; indicadores reorganizam-se conforme o espaço

## 1.160
- Provas: tipos de letra iguais aos do resto da app (títulos, números e subtítulos); mês do calendário sem «De» em maiúscula

## 1.159
- Manual de Instruções 1.038: refeito de raiz no tema Spruce, organizado app a app (Apps, Spruce It, Pulso, Formulários, Provas, SpruceNote, Os Meus Módulos, Fechar Ano Letivo, grupos de UFCD), com 10 primeiros passos e muito menos espaço em branco

## 1.158
- Ajuda e manual: textos revistos

## 1.157
- Licenças de terceiros: avisos dos tipos de letra completos

## 1.156
- Spruce It: respostas identificadas por letras (A, B, C, D) e cores próprias da EduSpruce
- SpruceNote: novo texto no quadro de demonstração
- Novo nome para um dos estilos da interface: «Vidro»
- Nova página Licenças de terceiros (eduspruce.pt/licencas.html), com ligação na Privacidade e nos Termos
- Textos da ajuda, do manual e das Novidades revistos

## 1.155
- Pulso › Quizzes: as pastas e os quizzes ficam dentro de um cartão, alinhados com o resto da página

## 1.154
- Pulso: ícone laranja (como na demonstração)
- Pulso: o quiz de exemplo deixa de aparecer em duplicado
- Botão ⋯ dos cartões do Pulso, Spruce It e Formulários volta a mostrar os três pontos

## 1.153
- Tema Spruce: gradiente de fundo mais pronunciado (laranja no canto de cima, azul no de baixo)
- Ecrã do código: o 0 fica centrado na tecla

## 1.152
- Pulso: boas-vindas animadas na primeira entrada, com a grelha de respostas em direto, e botão «Ver exemplo» para voltar a vê-las

## 1.151
- Logótipo do eduspruce.app à escolha em Definições › Aparência (é o «Automático» no tema Spruce)
- Tema Spruce: o selecionado vê-se sempre em seletores, separadores e chips (pastilha azul-marinho)
- Spruce It: novo logótipo, «Como funciona» mais estreito, modos de jogo no espaço livre à esquerda e ícones dos indicadores ao centro
- Início das apps: título branco no tema Spruce

## 1.150
- Novidades: na primeira entrada depois de uma atualização aparece uma janela com tudo o que mudou desde a última vez
- Definições › Changelog: todas as alterações desde a primeira versão, com pesquisa
- Tema Spruce: ícones das apps planos, separadores das Definições com mais espaço e filtro Todas/Regular/PROFIJ legível no menu

## 1.149
- EduSchedule retirado da app (Apps, menu e Módulos Opcionais); os dados guardados não se apagam
- Ecrã do código: a última tecla já não fica presa com aspeto de premida

## 1.148
- Novo tema «Spruce» (Definições › Aparência): a aparência do eduspruce.app — fundo azul-céu, azul-marinho, toque de laranja, títulos em Bricolage e cartões arredondados, com modo claro e escuro

## 1.147
- Provas: o menu do lado pode encolher para só ícones (botão «), como na apresentação, e lembra-se da escolha
- Provas: botões verdes com texto branco legível (verde mais escuro), também na página dos alunos

## 1.146
- Provas: página inicial arrumada só em azul-noite e verde (logótipo, botão de criar, ícones e ilustrações) e cartões da direita sem espaço vazio
- Apps: o Spruce It passa a roxo e o Provas a verde no tema SGE, iguais às apresentações
- «Ver exemplo» com a cor de cada app

## 1.145
- Spruce It: o jogo passa a ter a aparência da apresentação (roxo e amarelo, tema «Recreio» por omissão)
- Spruce It: personagens Cubos (as da apresentação) como personagens comuns e escolhidas por omissão; a apresentação «Como funciona» usa os mesmos Cubos e cores
- Spruce It: página do professor com o roxo e o amarelo do jogo
- Provas: aparência igual à apresentação (azul-noite e verde), no módulo e na página dos alunos

## 1.144
- Formulários: página inicial nova — novo questionário, novo formulário, importação rápida, modelos (questionário, registo, feedback, pesquisa), separadores, favoritos, grelha ou lista e as suas turmas
- Spruce It, Formulários e Provas: boas-vindas animadas na primeira entrada e botão «Ver exemplo» para voltar a vê-las

## 1.143
- Spruce It: apresentação animada «Como funciona» (criar, lançar, jogar ao vivo, pódio e relatório) no espaço livre à direita nos ecrãs largos e no botão «Como funciona»
- Spruce It: ícones dos indicadores centrados

## 1.142
- Spruce It: página inicial nova com indicadores (conjuntos, perguntas, jogos, participações, acerto médio e último jogo)
- Spruce It: conjuntos em grelha com capa (imagem do conjunto ou iniciais) ou em lista, ordenar, favoritos e pastas
- Spruce It: painéis Continuar, Jogos recentes (vencedor e acerto), Atividade das últimas 8 semanas, Modos mais usados e Perguntas a rever
- Spruce It: no ecrã projetado, painel «Ao vivo» com o que acontece no jogo, total da sala, acerto e quem vai à frente

## 1.141
- SpruceNote e JornalNote: pesquisa em todos os quadros (Ctrl+F)
- SpruceNote e JornalNote: modelos de quadro (plano de aula, projeto, visita de estudo, reunião, brainstorm, pesquisa, semana, edição do jornal)
- SpruceNote e JornalNote: setas com etiqueta, tracejado, pontas, cor, curva e inverter sentido; setas passam a poder ser selecionadas e apagadas
- SpruceNote e JornalNote: largar elementos em cima de um quadro move-os para lá; copiar, cortar e colar elementos; enviar para trás; copiar o quadro como texto

## 1.140
- SpruceNote e JornalNote: o quadro de exemplo passa a usar o tipo de letra da app

## 1.139
- Ecrã do código: cartão mais compacto e teclado novo, com letras, onda ao tocar e animações de entrada, erro e sucesso

## 1.138
- SpruceNote e JornalNote: quadro de exemplo animado na primeira entrada, com «Começar a criar» e «Criar quadro de exemplo»
- Botão «Ver exemplo» no canto inferior direito do quadro para voltar a ver a demonstração

## 1.137
- EduSchedule: importação em massa de horários em PDF — todos os PDF de professores e turmas de uma vez, códigos por reconhecer escolhidos na pré-visualização e lembrados
- Ficheiros GPU passam a juntar-se ao horário atual sem apagar nada (por omissão)

## 1.136
- EduSchedule › Horários e Ficheiro: importar horários em PDF (de professores, turmas ou salas), com pré-visualização — coloca as aulas sem apagar nada
- Botões de importar marcados para se distinguirem dos outros

## 1.135
- Coord. PROFIJ › Pontos de Situação: cronograma de cada disciplina e UFCD ao longo do ano, com as interrupções, a FCT e o dia de hoje
- Coord. PROFIJ: «Para Cumprir o Plano» mostra as disciplinas que não acabam no ano e de onde podem vir os tempos — o botão «Ceder» abre a cedência já preenchida
- Pontos de situação: nova coluna com as aulas dadas desde o ponto anterior
- Calendário Escolar: importar o calendário detalhado da escola (Word ou PDF) — períodos, interrupções e datas da FCT das turmas PROFIJ

## 1.134
- Reuniões › Mapa Mensal com a mesma grelha d'O Meu Calendário (vista Mês): barra Hoje ‹ ›, semanas completas de segunda a domingo com os dias dos meses vizinhos e números das semanas; feriados e interrupções letivas do calendário escolar assinalados como n'O Meu Calendário

## 1.133
- Primeira visita a cada página cerca de 20 % mais rápida (o cabeçalho deixou de ser arrumado duas vezes a cada mudança de página)
- Gravar ficou quase duas vezes mais rápido (de ~38 para ~18 ms com muitos dados): várias gravações seguidas contam como uma para a sincronização

## 1.132
- Início em ecrãs mais pequenos (portáteis): a área Complementar passa para onde equilibra a página — por baixo da Principal, com os cartões a pares — em vez de alongar a coluna da direita
- Início em tablets e janelas estreitas: os cartões da Lateral e da Complementar ficam a pares em vez de numa só coluna comprida
- Favoritos: a dica do cabeçalho deixou de ficar cortada

## 1.131
- Dados entre aparelhos corrigidos: o que apaga (ex.: tarefas e jornal de exemplo) já não volta a aparecer, e o nome da escola e as suas outras alterações já não são substituídos pela cópia antiga de outro aparelho (computador ou tablet que ficou aberto ou sem rede)
- Mudar de página ficou cerca de 25 % mais rápido (o cabeçalho deixou de se reorganizar várias vezes seguidas)
- Escrever notas na grelha ficou mais leve: menos trabalho por cada nota e a confirmação «Guardado às…» já não obriga a redesenhar a página
- Análise de resultados: clicar num instrumento abre o próprio instrumento (antes só abria a lista)

## 1.130
- Revisão geral da app (erros, rapidez, segurança): com a EduSpruce aberta e parada, o trabalho em segundo plano desceu para menos de um quinto — menos bateria gasta no iPad e no portátil, e computadores antigos mais soltos
- Sincronização mais leve: em vez de reler o índice dos dados de 3 em 3 segundos, a app pergunta só se alguma coisa mudou e, com o aviso em tempo real ligado, quase não pergunta nada; o que se grava noutro aparelho continua a aparecer sozinho
- Gravar ficou cerca de 40 % mais rápido (nota-se em turmas grandes e em computadores antigos)
- Auditoria: abrir a app já não deixa um registo «Edição» falso nem faz uma gravação a mais na base de dados
- Fechar a ficha lateral no X pára a gravação de áudio que estiver a decorrer (antes só parava ao fechar de outra forma)
- Páginas dos alunos (Provas, Formulários, Pulso, Spruce It, autoavaliação, horários): uma ligação com o código estragado já não deixa a página em branco
- Acessibilidade: separadores e listas de contactos anunciados corretamente pelos leitores de ecrã; a grelha dos domínios percorre-se com o teclado

## 1.129
- Matriz Curricular: grupos de UFCD (A–Z), cada um com o seu professor e as suas UFCD; no horário cada bloco «UFCD» leva a letra do grupo, a matriz conta as aulas de cada UFCD só nos tempos do seu grupo e cada professor vê como suas as aulas do seu grupo (também nas alterações semanais ao horário base)
- Pautas FPCT em Word e PDF: sem o código postal antes da localidade e a assinatura assente na linha
- Pautas e Classificações: caixas centradas por baixo do título de cada coluna
- Assinatura do Coordenador centrada na linha; o fim das páginas deixa de ficar tapado pelo botão das notas

## 1.128
- Provas: depois de publicar as classificações, os alunos podem vê-las durante 30 dias com o mesmo código (mesmo que a prova já tenha fechado)
- Provas: respostas com o código pessoal errado deixam de se perder — aparecem em Atividade e Correção para aceitar ou apagar
- Provas: se a prova já fechou, o aluno é avisado em vez de ver «enviada»
- Provas: textos corrigidos (Correção vazia, mosaico das Apps, etiqueta do formato na página do aluno, enunciados sem maiúsculas a mais) e a Ajuda abre no tópico do Provas

## 1.127
- Horário da turma: arraste um bloco para outro dia ou tempo (se estiver ocupado, trocam de lugar); clique num bloco para mudar a disciplina, mover ou retirar
- O logótipo animado volta a aparecer enquanto a app carrega

## 1.126
- Horário da turma: grupos de UFCD por professor (UFCD A, B, C…) — escolha o seu grupo e marque os blocos; os blocos com a sua letra são as suas aulas de UFCD

## 1.125
- Horário da turma: grupos de UFCD (A–Z) e atribuição de uma UFCD ou de um grupo a cada bloco «UFCD»
- Roda da Sorte: ícone do som novo (altifalante)

## 1.124
- Fechar Ano Letivo: o botão «+ Ano Letivo» passa a fechar o ano — toda a informação fica bloqueada e protegida (só consulta e exportação) e abre logo a construção do novo ano
- PDF muito melhorados: horários em grelha colorida (O Meu Horário e horário da turma), tabelas com larguras automáticas e cabeçalhos certos, assinatura contida
- Horário da turma (PROFIJ): associar as UFCD à pauta diretamente no cartão «Disciplina Nesta Turma»; a sigla UFCD é reconhecida automaticamente
- Início: cartões lado a lado sem espaço vazio — cada cartão fica com a sua altura

## 1.123
- Provas: logótipo e nome da escola alinhados com a coluna do conteúdo

## 1.122
- Início: cartão Próximas Tarefas com estado vazio maior e mais claro («Tudo em dia»)

## 1.121
- Turmas PROFIJ: já não pede a «Disciplina que leciona nesta turma» — basta assinalar as disciplinas e UFCD do referencial
- Corrigido o erro «startsWith» ao usar o teclado na vista Turmas (e noutras vistas)
- Provas, Pulso, Formulários e Spruce It: o nome da app já não aparece repetido no topo e o botão da casa fica alinhado com o conteúdo
- Início: cartão do Jornal da Escola mais claro, com botão direto para importar o PAA

## 1.120
- PROFIJ: «Ano do curso» em vez do ano de escolaridade; disciplinas do referencial de dupla certificação e UFCD do curso ao criar a turma
- N.º de projeto, dados MRA, FCT e PAP só nas escolas profissionais
- Horários: turma conjunta mantém os dois horários; importar horário PROFIJ com nome diferente associa à turma
- Logótipos do canto direito e do rodapé em todos os documentos
- Aulas Previstas com gráficos; cores das turmas iguais em todo o lado
- Vários acertos visuais (calendário anual, planta, sorteio, estatística, apps sem título repetido)

## 1.119
- O Meu Calendário: acerto nas caixas de seleção

## 1.118
- Jornal Escolar: botão Apagar PAA (apaga as atividades importadas)
- Recomeçar do Zero apaga mesmo tudo da base de dados, incluindo os módulos opcionais; os módulos opcionais deixam de aparecer dentro desse cartão
- O Meu Calendário: barra lateral e barra de ferramentas mais coerentes

## 1.117
- Jornal Escolar: quadro das peças com colunas claras e etiquetas e botões compactos

## 1.116
- Cópia no Google Drive: a barra de progresso de 0 a 100% volta a aparecer

## 1.115
- Frase secreta (opcional) em Definições › Conta e Dados › Privacidade e Conta: fecha a chave dos dados com uma frase só sua — nem quem administra a base de dados a consegue ler. A app pede a frase em cada aparelho novo; guarde a chave de recuperação

## 1.114
- Mais rápida, sobretudo no telemóvel: abrir cada vista demora cerca de metade (Alunos, Avaliação e Relatórios eram as mais lentas)
- Cada versão nova descarrega menos um quarto: os ícones dos logótipos saíram do programa principal

## 1.113
- Definições › Segurança: Código de Acesso, Espaço Utilizado e Caixote do Lixo com ilustração no espaço livre à direita (ecrãs largos)
- Corrigido o aviso «Cannot access 'ILU_C' before initialization» ao abrir o Início

## 1.112
- Módulos desligados (Jornal Escolar, Contactos, JornalNote, Coord. PROFIJ) deixam mesmo de aparecer nas Apps e no menu
- Com menos de 7 apps ligadas, o separador Apps desaparece do menu e do Início; volta ao ligar o 7.º módulo
- Definições: o professor deixa de ver o que é técnico (Conta e Acesso, Auditoria, Ferramentas, cópias de reserva, código de acesso, espaço…); o administrador vê tudo
- «Os Meus Módulos»: cada utilizador escolhe os seus módulos, que ficam logo disponíveis
- Administrador: Módulos por Conta — escolher a que módulos cada conta tem acesso (base para vender módulos; precisa do script 0020 no Supabase)

## 1.111
- Ajuda: a animação de cada secção deixa de ter um espaço vazio por baixo
- Corrigido de vez o aviso «Cannot access ILU_C before initialization» no Início

## 1.110
- JornalNote passa a módulo opcional próprio: desligado, não aparece mesmo com o cargo do Jornal Escolar

## 1.109
- Notas Flutuantes desligadas: o botão do canto deixa de aparecer (no tema SGE continuava visível)

## 1.108
- SpruceNote Web Clipper passa a módulo opcional (Definições › Módulos Opcionais › Organização)

## 1.107
- Notas Flutuantes passam a módulo opcional (Definições › Módulos Opcionais › Organização)

## 1.106
- Início: cartão «Ano letivo terminado» com ilustração animada (sol, palmeira e mar), texto centrado e espaçamento corrigido

## 1.105
- Ajuda: índice por baixo da pesquisa numa lista limpa (já não fica cortado em colunas); secções abre/fecha mais claras e compactas; ilustração no topo deixa de tapar o índice
- Modo de Apresentação passa a módulo opcional
- Ficha do aluno: separadores numa grelha arrumada

## 1.104
- Corrigido o aviso «Cannot access ILU_C before initialization» ao abrir o Início (as ilustrações novas passam a aparecer)

## 1.103
- «EduApps» passa a chamar-se «SpruceApps» em toda a app, também nos menus já guardados
- Mais ilustrações: sumários, horários, critérios, definições, ajuda e férias; nos Módulos Opcionais e no topo da Ajuda
- Menu lateral: só fica realçado um item

## 1.102
- Ajuda: cada secção abre e fecha, com Abrir tudo / Fechar tudo
- Início: o ícone das Apps alinhado com o cartão ao lado
- Título das vistas: logótipo centrado e com espaço
- Menu lateral: deixa de ficar mais de um item realçado

## 1.101
- Definições › Módulos Opcionais: passam a aparecer Reuniões, Direção de Turma, Biblioteca e Documentos

## 1.100
- Apps › Personalizar: as setas para subir e descer os grupos passam a ver-se

## 1.099
- Apps: em Personalizar pode mudar a ordem — arrastar os mosaicos (também para outro grupo) ou usar as setas; os grupos sobem e descem; botão Repor ordem

## 1.098
- Tema escuro: a linha «Média da Turma» das grelhas, as datas em atraso, o dia de hoje no calendário e os nomes das disciplinas no Início passam a ler-se bem
- Marcação de Testes: o número do dia e as etiquetas dos testes têm a cor certa logo ao abrir, nos dois temas
- Demonstração: num aparelho novo abre o ano letivo atual e não o do ano passado

## 1.097
- Reuniões, Direção de Turma, Biblioteca e Documentos passam a módulos opcionais, com ícone e cor próprios nas Apps
- Início: em vez da fila de apps, fica só o ícone que abre o painel Apps

## 1.096
- Imagens ilustrativas em toda a app: os ecrãs vazios mostram uma ilustração do assunto (turmas, calendário, avaliação, tarefas, reuniões, documentos, biblioteca, contactos, jornal)

## 1.095
- Dicas ao passar o rato: deixam de ficar presas no ecrã e não repetem o que já está escrito no menu lateral

## 1.094
- Apps: imagens ilustrativas alinhadas à direita, todas com o mesmo tamanho

## 1.093
- Apps: todos os módulos (Jornal Escolar, JornalNote, Contactos, Coord. PROFIJ), novo grupo Escola e Comunicação, cada um com a sua cor; imagens ilustrativas no espaço livre
- Definições › Módulos Opcionais: agrupados, com o ícone de cor de cada módulo
- Logótipo de cor no título de cada módulo e no cabeçalho do SpruceNote/JornalNote
- Provas: quatro cartões com imagens ilustrativas no Início
- Definições › Ferramentas: Diagnóstico dos Dados colapsável, com o número de problemas

## 1.092
- Apps: ocupa a largura toda, com o cabeçalho alinhado como nas outras vistas

## 1.091
- Definições › Ferramentas: imagem ilustrativa no cartão do SpruceNote Web Clipper

## 1.090
- Início: atalho do Web Clipper e barra das apps juntos, com a mesma altura e alinhados (Simples e Geral)

## 1.089
- Início (Geral): barra das apps alinhada com as caixas dos filtros

## 1.088
- Definições › Ferramentas: cartão que explica o SpruceNote Web Clipper, com o estado da instalação
- Início: o atalho do Web Clipper já não se desfaz na vista Geral

## 1.087
- Início: atalho para instalar o SpruceNote Web Clipper ao lado das apps (só no Chrome/Edge de computador; desaparece com a extensão instalada)
- Ajuda e Manual: SpruceNote Web Clipper
- Erros Técnicos: deixam de aparecer bloqueios de código injetado por extensões do navegador

## 1.086
- Privacidade e Termos: explicam agora as páginas dos alunos (Formulários, Provas, Spruce It e Pulso), os avisos, o EduSchedule, os prazos de apagamento e como eliminar a conta
- Textos da app: já não dizem «neste dispositivo» — os dados ficam guardados na sua conta
- Páginas dos alunos: ligação para a Privacidade; no Spruce It já se pode ampliar a página
- Telemóvel: os botões de cada instrumento já não se sobrepõem, as Apps ocupam a largura do ecrã e os dias de O Meu Calendário são mais fáceis de tocar
- Alunos: «assinalar todos» pergunta antes de desfazer a escolha feita aluno a aluno

## 1.085
- Início: barra das apps responsiva — os ícones ajustam o tamanho à largura do cartão e ocupam a largura toda no telemóvel

## 1.084
- Segurança reforçada: a app só corre o seu próprio código e trata como simples texto tudo o que os alunos escrevem nas respostas
- «Guardado» só aparece quando as alterações estão mesmo na base de dados; se a gravação falhar, a app avisa, volta a tentar sozinha e deixa descarregar uma cópia
- Definições › Conta e Dados › Privacidade e Conta: eliminar a conta com todos os dados (RGPD) e, para o administrador, o espaço ocupado na base de dados
- Definições › Ferramentas › Erros Técnicos: o que correr mal fica registado só neste aparelho, para copiar e enviar a quem dá apoio
- A página pública dos horários e os ficheiros guardados abrem sem poder correr código; o reconhecimento de texto (OCR) passa a vir da própria app
- Administrador: é preciso correr uma vez o ficheiro 0019_seguranca_rgpd.sql no Supabase (limite de tentativas nos códigos das salas, limpeza diária, eliminação de conta)

## 1.083
- SpruceNote Web Clipper: extensão do Chrome para guardar imagens, texto, ligações e vídeos de qualquer site no SpruceNote — descarregar
- Os recortes chegam ao quadro escolhido numa coluna «Por Arrumar»; «Abrir» na extensão leva diretamente ao quadro

## 1.082
- Menu lateral: um módulo desligado nunca aparece, em nenhum menu (incluindo os criados por si); liga e desliga com o módulo

## 1.081
- Apps: os módulos desligados deixam de aparecer; um grupo sem módulos ligados desaparece até se ligar um
- Menu lateral: o SpruceNote desligado já não volta a aparecer

## 1.080
- Provas: o ícone do cabeçalho usa a cor da app
- O nome da app ao lado da casa aparece inteiro em todas as EduApps

## 1.079
- O ícone no cabeçalho de cada app (Pulso, Formulários, Provas, Spruce It) usa a cor da app, igual às Apps
- Menu lateral volta aos ícones brancos; sai o ícone repetido no topo

## 1.078
- Cada app usa a sua cor também no ícone do menu lateral e no topo da app

## 1.077
- Tema SGE 100 % coerente: uma só cor de destaque, sem tons de ciano soltos
- Tema SGE: cantos retos em tudo (fichas, janelas, menu lateral, botão de notas)
- Tema SGE: botões, separadores, etiquetas e ligações iguais em toda a app; a época do ano já não muda as cores

## 1.076
- Tema SGE: nas Apps, cada app tem a sua cor de ícone dentro da paleta SGE

## 1.075
- Tema SGE: o EduSchedule passa ao azul-escuro da Organização, como o SpruceNote (cores das apps coerentes por grupo)

## 1.074
- Endereços dos alunos passam a eduspruce.pt/spruceit, eduspruce.pt/pulso, eduspruce.pt/forms e eduspruce.pt/provas

## 1.073
- EduSchedule como a EduSpruce: um horário por escola e por ano letivo
- A escola, o ano letivo e o calendário escolar (início, fim, interrupções e feriados) vêm automaticamente da EduSpruce; turmas, professores, salas e disciplinas acrescentam-se à mão

## 1.072
- EduSchedule vai buscar automaticamente à EduSpruce os dados da escola: nome, ano letivo, turmas, disciplinas, professor, salas, tempos por semana, grelha de tempos e interrupções letivas
- Turmas novas na EduSpruce entram sozinhas no EduSchedule (sem repetir as que apagou)

## 1.071
- EduApps: ícone da casa e nome da app lado a lado, tudo numa linha

## 1.070
- EduApps (Spruce It, Pulso, Formulários, Provas) com uma só linha em cima: casa, nome da app, escola, ano letivo, ações e ícones

## 1.069
- A barra das EduApps já não fica por cima das janelas laterais (ex.: Lançar Jogo)

## 1.068
- Barra das EduApps no tema SGE: botões no azul do cabeçalho (contorno branco, cantos retos) e o botão principal em branco

## 1.067
- Spruce It, Pulso, Formulários e Provas abrem em ecrã inteiro como o EduSchedule: sem o menu nem a barra da EduSpruce, com o ícone da casa para voltar

## 1.066
- Arrastar e-mails (convocatórias e atividades do Outlook ou de outro e-mail) só funciona no Calendário Escolar e em O Meu Calendário, para não chocar com o arrastar de turmas

## 1.065
- EduSchedule em ecrã inteiro, sem a barra da EduSpruce; volta-se à EduSpruce pelo ícone da casa no topo

## 1.064
- EduSchedule (antigo EduTime): horários da escola dentro da EduSpruce — motor de horários, substituições, reuniões, vigilâncias, exames, gestão diária, alunos e cursos, impressão, calendários e exportação para o DBG pleon; abre em Apps › Organização
- O horário fica guardado na sua conta (nunca no aparelho); pode ser desligado em Definições › Módulos Opcionais
- Partilhar o horário com colegas (por e-mail, com papéis) e publicar horários e calendários .ics para consulta sem conta (precisa do script 0018_eduschedule.sql no Supabase)

## 1.063
- Nomes iguais em toda a app: Spruce It (antiga Arena), Formulários e Provas — nos Módulos Opcionais, Ajuda, Banco e registos

## 1.062
- Spruce It: biblioteca com o aspeto novo (cabeçalho, título grande, linhas de conjuntos) nas cores do tema
- Apps: o grupo usa o título que der à secção no menu lateral (ex.: EduApps)
- Menu lateral: Arena passa a Spruce It

## 1.061
- Página dos alunos passa a spruceit.html (arena.html reencaminha)
- Espelho inclui fontes/ e spruceit.html

## 1.060
- Spruce It (antiga Arena): aspeto novo com 4 temas, ecrã próprio sem menu lateral
- Lançar jogo em dois passos
- 6 modos novos com regras no servidor (0017_arena_modos_cume.sql)
- Tipos de letra alojados em fontes/

## 1.059
- Apps: paleta de cores do tema SGE

## 1.058
- Definições › Módulos Opcionais em separador próprio

## 1.057
- Abrir sempre no Início por omissão
- Apps com os ícones do menu lateral

## 1.056
- Início: barra das apps alinhada com o cartão de baixo e ícones maiores

## 1.055
- Apps: mosaicos alinhados à esquerda

## 1.054
- Início: barra com as apps em ícones pequenos, à direita

## 1.053
- Apps: aspeto do tema SGE (painéis com título, mosaicos planos e retos)
- Apps: mosaicos centrados
- Apps: escolha da turma para Avaliação e Sumários

## 1.052
- Página Apps (hub) com mosaicos agrupados Gestão/Recreio/Organização
- Ícones personalizáveis (cor, símbolo, emoji, imagem, nome, estilo)
- Abrir nas Apps ao entrar (opcional); botão Apps no menu lateral

## 1.051
- Botão Mais opções dos cartões da Arena, Pulso e Formulários com ícone de três pontos.

## 1.050
- Provas: Início com as colunas alinhadas em baixo. Módulos renomeados: Formulários, Pulso e Arena (menu, cabeçalhos, definições, modelos CSV e páginas dos alunos).

## 1.049
- Escola: o cartão do logotipo foi reorganizado — pré-visualização de uma página com os três logótipos no sítio certo, três caixas alinhadas com descrição e botões Escolher/Substituir/Remover, arrastar imagem para cada caixa.

## 1.048
- Planta da Sala reformulada: modo Desenhar a Sala com modelos e pincel (secretária do professor, porta, janela, corredores), ajuste automático do tamanho para caberem todos os alunos; distribuição por número, alfabética, aleatória, dificuldades à frente, turma mista e necessidades à frente; lugares fixos; PDF com secretária/porta/janela. Corrige o lugar desalinhado (conflito com o estilo do calendário).

## 1.047
- Horário: linhas compactas, hoje destacado, disciplina por extenso nas suas aulas. Menu lateral: traço dos subníveis visível com o menu aberto em ecrãs até 1100 px. Sorteio: espaçamento do cartão.

## 1.046
- Perfis de Aprendizagem: Imprimir passa a incluir todas as secções, organizadas em A4 (resumo, perfil e evolução lado a lado, domínios em duas colunas), com cabeçalho, rodapé e assinaturas. Evolução nos Instrumentos legível com muitos instrumentos. Botão Ficha com margem.

## 1.045
- Correções: acomodações escritas como texto deixam de aparecer com um número colado; nos Perfis de Aprendizagem, as medidas de apoio aparecem pelo nome em vez de pontos vazios.

## 1.044
- Perfis de Aprendizagem: ao lado do radar, gráfico de linhas com a classificação de cada período, a evolução de cada domínio (nas cores dos domínios) e a média da turma (quando a comparação está visível).

## 1.043
- Modo de apresentação: na janela, cada aluno tem os botões Notas, Foto e Tudo. Notas esconde as classificações, percentagens, níveis e gráficos desse aluno (linhas, cartões e ficha) mantendo o nome visível; Foto esconde só a fotografia; Tudo oculta o aluno. Guardado por aluno.

## 1.042
- Menu lateral: o nome da disciplina (ex.: Inglês) deixa de ficar colado ao nome da turma.

## 1.041
- página publicada leve: código, estilos e dados em app/ com impressão digital no nome (cache pelo service worker)
- GIF da Ajuda, pdf.js e MRA carregados a pedido
- manifesto da app como ficheiro

## 1.040
- «ontem» em vez de «há 1 dias»
- cabeçalho: botões principais ficam visíveis mais tempo
- tema SGE: cantos retos em mais de 100 componentes
- limite de faltas PROFIJ com plural certo

## 1.039
- Provas: Atividade a cada 5 s, só submissões novas
- Provas: instruções do modo exame revistas

## 1.038
- Testar notificações: confirmação, limite de espera e ajuda do sistema

## 1.037
- Manual de Instruções novo (133 páginas, 182 imagens, todos os menus)
- Ajuda revista e alargada (27 assuntos novos ou reescritos; textos de sincronização antigos corrigidos)
- Imagens da Ajuda regeneradas nos 7 estilos (46 ecrãs)
- landing/index.html atualizada para a versão com base de dados

## 1.036
- Avisos push com a app fechada (Web Push + Supabase: 0016_avisos_push.sql e Edge Function eduspruce-avisos)
- Testar com a app fechada e avisos discretos
- Sem avisos repetidos no aparelho com push ligado

## 1.035
- Menus guardados, associáveis a escolas
- Versão só no rodapé do menu lateral
- Primeiros passos escondido na demonstração

## 1.034
- rede.js: navigator.onLine confirmado com pedido real
- Chave de recuperação, cópia em ficheiro e verificação da chave na conta
- Sem sombra na coluna Ficha

## 1.033
- Texto mais claro no pedido do código antigo

## 1.032
- Entrada: não confiar em navigator.onLine; recarregar ao voltar a ligação

## 1.031
- O Meu Calendário
- Provas: Word/PDF, Explorar, áudio, fórmulas, acompanhamento ao vivo, relatórios
- Tema SGE coerente; PROFIJ sem número no ícone

## 1.030
- Módulo Provas (provas.js + provas.html), independente do Forms
- Migração 0015_provas.sql
- Forms: tipos de avaliação digital passam para as Provas

## 1.029
- Ícone do curso no distintivo das turmas profissionais/PROFIJ

## 1.028
- Separadores de Conta e Dados alinhados à esquerda como os outros

## 1.027
- Explicações das Definições numa só linha, a toda a largura

## 1.026
- Desempenho (PCs antigos) e modo leve; modo «Em teste»; modo de apresentação com memória por turma e privacidade instantânea; disciplinas/UFCD; coordenação ≠ docência; demonstração com 3 anos; Forms com V/F, espaços, ligar e modo exame

## 1.025
- Seta da escola no cabeçalho já não tapa o nome

## 1.024
- Almoço do horário com altura fixa

## 1.023
- Secções das turmas de volta no menu lateral

## 1.022
- Menu lateral reposto como na 1.019
- Editor do menu lateral parte do menu original: secções, menus, separadores, ícone Original
- O Meu Calendário e Professor disponíveis em Fora do menu

## 1.021
- Calendário e organização do ano por escola (cópia independente); DT por escola
- Sem intercalar nas escolas profissionais; Apreciação Global por período/semestre
- FCT e momentos da PAP por curso, no calendário
- Planos de recuperação PROFIJ conforme a Portaria 52/2016 art. 37.º
- Almoço no horário; data da versão AAAAMMDDHHMM
- Forms: div por fechar na pergunta de escolha; procura da escola sem navigator.onLine; erros de palavra-passe traduzidos; CSS de cartões, reuniões e cópia no Drive

## 1.020
- Menu lateral em grupos com ícones próprios
- Definições › Menu Lateral: reordenar, mudar nomes e ícones, criar menus e separadores
- O Meu Calendário na Agenda

## 1.019
- Banco por ano letivo (Forms, Arena, Pulso); Forms coerente com Arena e Pulso

## 1.018
- Forms à largura toda

## 1.017
- Ajuda sem legenda do tema nas imagens

## 1.016
- Forms sem botões repetidos; botões do cabeçalho SGE uniformes

## 1.015
- Cabeçalho sem «Mais» quando cabe; logótipos direito e de rodapé nos documentos; melhorias de horário, separadores, gráfico e definições

## 1.014
- Horário semanal PROFIJ: dias antes do ponto de situação preenchidos

## 1.013
- Forms: associação a turmas e momentos de avaliação, com lançamento automático das classificações

## 1.012
- Módulo Forms (formulários e testes online por QR code/código, correção automática, envio para a avaliação)

## 1.011
- Auditoria responsiva (telemóvel e tablet)
- Ajuda atualizada com todos os módulos
- Manual em PDF refeito com capturas
- Assinatura sem fundo; ano do curso gravado

## 1.010
- Planeamento Anual com casas que crescem com o ecrã
- Fotografias dos formandos nas listas da coordenação PROFIJ

## 1.009
- Coord. PROFIJ: sem separador repetido na Legislação

## 1.008
- Assinatura do coordenador nos documentos PROFIJ (Word, PDF e impressões)
- Separadores das fases centrados

## 1.007
- Pautas, FPCT e CFA/CFC responsivas

## 1.006
- PROFIJ: anos de curso por tipo (II-2 2 anos, II-3 1 ano, IV-4 3 anos)
- PAF e classificação final só no ano terminal; cadeado só este ano/todos os anos
- CFC conforme o art. 39.º da Portaria 52/2016; FPCT de todos os anos

## 1.005
- Coord. PROFIJ: Legislação como fase 0, à esquerda e com ícone

## 1.004
- Tab/Shift+Tab de célula em célula em todas as tabelas

## 1.003
- Pautas Oficiais só com os documentos; avaliação da FPCT no separador FPCT; CFC em Avaliação e Conclusão

## 1.002
- Coord. PROFIJ por fases: Criação do Curso / Dia a Dia / Avaliação e Conclusão
- Equipa Pedagógica separada dos Horários Semanais; Pontos de Situação separados da Matriz
- Resumo das recuperações PROFIJ

## 1.001
- Coord. PROFIJ: separadores responsivos (nome curto/completo, faixa deslizante no telemóvel)

## 1.000
- PROFIJ: pré-visualização ao importar a matriz em PDF
- PROFIJ: importar a grelha de avaliação da FPCT (Excel)
- PROFIJ: PAF e PEA em separadores próprios
- Planeamento Anual responsivo

## 0.999
- PROFIJ: importar matriz/ponto de situação em PDF (UFCD automáticas) e referenciais guardados
- PROFIJ: Classificações e Pautas (histórico SGE, CFA, CFC, FPCT, pautas Word/PDF)

## 0.998
- PROFIJ: limites de assiduidade manuais (por componente e por turma), sem valores por defeito

## 0.997
- PROFIJ: assistente Criar Curso Completo (Portaria 52/2016 + UFCD do Catálogo)
- PROFIJ: Planos de Recuperação da Assiduidade e das Aprendizagens; MRA só no profissional

## 0.996
- PROFIJ: Distribuição e Horários (simulação por tempos, contagem global por professor, cedências, substituições, horários semanais, exportações)
- Modo professor a partir da matriz (coluna Eu)
- Nome Língua Estrangeira I - Inglês

## 0.995
- Contactos: barra lateral encolhível
- Painel: ícone dos Perfis de Aprendizagem junto ao dossiê; espaçamento das linhas
- Perfis de Aprendizagem abre no aluno escolhido
- Avaliação Final: botões maiores
- Autoavaliação: papel do QR sem texto a sair

## 0.994
- Oral: limpar pares manuais ao mudar de formação

## 0.993
- Oral: indicador do colega corrigido, pares ligados ao colega, ordem A→B

## 0.992
- Produção Oral: organização individual/pares/grupos, formação equilibrada pela PO e guiões A/B

## 0.991
- Sorteio: painel de pares/grupos responsivo durante a animação

## 0.990
- Calendário: correção das cores dos dias
- Separadores alinhados
- Desempenho: contraste em lotes, cabeçalho e animações
- Autoavaliação: modo geral sem código pessoal
- Arena: 8 modos novos e 24 Bichos (precisa do SQL 0014)
- Anular com limite de memória

## 0.989
- Contactos (listas, cartão, vCard, duplicados)
- Sorteio em ecrã inteiro no tema SGE
- Análise por domínio redesenhada

## 0.988
- Menu alinhado

## 0.987
- EduSpruce Pulso: avaliação em tempo real

## 0.986
- EduSpruce Arena: jogos de perguntas em tempo real

## 0.985
- Análise de resultados, dificuldades, ficha integral e registo de contactos

## 0.984
- E-mail do DT por baixo do nome

## 0.983
- Correção das fotografias órfãs

## 0.982
- Contactos em cartões, com ícone

## 0.981
- Módulo Contactos (e-mails dos docentes)

## 0.980
- Janela Fechar a Aula redesenhada

## 0.979
- Domínios sem notas mostram o painel

## 0.978
- Sorteio indentado no Modo Aula

## 0.977
- Tabela de instrumentos ajustada ao iPad

## 0.976
- Sorteio nos Módulos Opcionais

## 0.975
- Página Sorteio no menu da turma

## 0.974
- Módulo Sorteio (roda da sorte, pares e grupos)

## 0.973
- Correções da revisão de erros

## 0.972
- Cartão do Manual com imagem da capa

## 0.971
- Fotografias uniformes sem cortar a cabeça

## 0.970
- Digitalização de testes como módulo opcional

## 0.969
- Digitalizador de documentos no telemóvel
- Apagar digitalizações
- Fotografias com tamanho uniforme

## 0.968
- Teste de Avaliação Completo
- Momentos de Produção Oral manuais

## 0.967
- Registo de Autoavaliação do departamento
- Sorteio, grupos automáticos, simulador de nota, alerta precoce, lembrete de cópia offline

## 0.966
- Notas flutuantes refeitas
- Quadros ajustam-se ao ecrã
- Autoavaliação como módulo opcional

## 0.965
- Vários acertos de aspeto

## 0.964
- Lista de alunos bloqueada sem aspeto editável

## 0.963
- Cópia de Segurança numa só linha

## 0.962
- App offline exporta todos os dados

## 0.961
- Definições › Dados: exportar app offline para cópias de segurança

## 0.960
- Fotografias inteiras em todas as vistas

## 0.959
- Chamada com fotografias ajustáveis

## 0.958
- Relatório individual com autoavaliação e assinatura digitalizada

## 0.957
- Alunos: tamanho das fotografias ajustável (+/−)

## 0.956
- Barra de topo sem o seletor de turma

## 0.955
- Alunos: cabeçalhos e valores centrados

## 0.954
- Entrada: deteta bloqueadores que alteram os pedidos

## 0.953
- Entrada: diagnóstico mais completo

## 0.952
- Entrada: verificação da conta mais robusta e com diagnóstico

## 0.951
- autorizado(): nova tentativa após renovar a sessão e erro detalhado

## 0.950
- autorizado(): nova tentativa após renovar a sessão e erro detalhado

## 0.949
- Entrada por e-mail e palavra-passe (Supabase signInWithPassword) e definição da palavra-passe de reserva (updateUser)

## 0.948
- Gravação recusada (42501) deixa de ser tratada como conta não autorizada; aviso #essemgrav com o detalhe; abertura só de leitura
- SQL 0007: regras de gravação repostas e histórico que nunca bloqueia

## 0.947
- Regresso do OAuth: cortina por cima do ecrã de entrada até abrir; erros continuam a aparecer no formulário

## 0.946
- Cortina de entrada com saída garantida (login, erro, 12 s) e removida ao terminar sessão

## 0.945
- sw.js v4: navegação com carimbo no endereço e no-store; ao ativar recarrega as janelas
- versao.json + esVerNova() (verificação de versão e recarga única)

## 0.944
- Importar do Outlook: olHub (colar, ICS link/ficheiro, Microsoft Graph Calendars.Read/Mail.Read com ID de aplicação próprio)

## 0.943
- Digitalização de testes (digit.js): captura página a página, envio selado (linhas ef-f-dg-*, só criar/ler), vista em livro, verificação SHA-256
- SQL 0006: a base de dados recusa alterar/apagar páginas digitalizadas

## 0.942
- Autoavaliação v2 (papéis anuais, código pessoal, recusas/duplicados, sugestões)
- Anos letivos sem nomes repetidos + juntar
- Início sem seletor de turma
- Bloqueio: aviso de 1 s + modal
- Tarefas: aumentar
- Entrada: cortina e sessão caducada confirmada antes
- theme-color = cor da barra
- manterPosicao não puxa o scroll; toque só vigiado nos cartões

## 0.941
- Menu só ícones: sessão/tema compactos, tema num só botão
- Recolher menu: só ícone no fundo
- #barmais reaproveitado; sem animação de entrada nos botões da barra

## 0.940
- Correção: ao abrir, a BD manda (base:null, sem subir restos locais); índice protegido
- Cópias automáticas ef-f-bk-* antes de apagar/substituir (30 dias)
- sw.js: rede primeiro na navegação (v3)
- SQL 0005: histórico eduspruce_partes_hist + versão mínima 0.940 (cabeçalho x-es-ver)
- Recuperar cópia do Google Drive (comparar e repor)
- Cópia diária automática ao Drive suspensa

## 0.939
- Início: novo motor de arrasto (rato/toque/teclado) para qualquer área designada; chaves de posição estáveis
- Menu lateral só com ícones em PCs pequenos, escolha do utilizador (S.cfg.menuModo)
- Seletor de datas: escrever a data; rato não bloqueia o campo
- Re-desenho das vistas mantém o scroll (mpFixo)
- Autoavaliação: botões no Painel e na Avaliação; «Perfil de Aprendizagem»

## 0.938
- Ícone de sincronização removido no modo base de dados

## 0.937
- Modo base de dados: sessão Supabase como sessão da app; chave da conta guardada na conta (conta-chave) e entregue a cada aparelho; arranque com lerDados; autoavaliação dos alunos (aluno.html, SQL 0004) cifrada com chave derivada do código

## 0.936
- barx do iPad com fundo do painel, desfoque, botões 44 px em pílula; margem negativa do tema anulada; nffab acima da barra

## 0.935
- Auditoria automática de 29 vistas em 4 formatos; CSS tlm/ipad com especificidade acima do tema; cartões alst; barx flex-start + scroll; cores TIPOS_DIA no calendário de avaliações e cpm-cal

## 0.934
- Arrastar cartões: alvo encontrado mesmo com cartões dentro de invólucros; calendário sem conflito com a classe .aula; anoBadge com cor da turma; botão Perfil no dossiê

## 0.933
- Códigos verificados com o mesmo método em todo o lado
- Janela do código centrada
- Estatística da turma na Avaliação Final
- Chamada maior e responsiva
- Pesquisa e filtros alinhados
- Produção Oral sem instrumentos marcados
- Cor por turma
- Menu da turma fecha fora da turma
- Campos bloqueados não editáveis
- Mover cartões com toque longo
- Fotografia do relatório menor

## 0.932
- Dados só na base de dados (memória + Supabase), migração e limpeza da cópia local
- Entrada imediata sem ecrã de espera; service worker abre a partir da cópia
- Sem animações de entrada
- Contadores a 0 escondidos
- Código de encriptação: layout
- Campos de data uniformes
- Cartão Hoje: padding

## 0.931
- Sem ecrã de sincronizar com a base de dados (dados locais + tempo real)
- Lembrete em vez do assistente ao entrar
- Opção Não Sincronizar
- Estado da cópia fria partilhado entre aparelhos
- Sem botão repetido de ano letivo
- Padding do botão Administrador no ecrã de entrada

## 0.930
- Ícone da app (Mac, iPad, iPhone, Chrome) com o logótipo SGE

## 0.929
- Contas na base de dados: sem tentativas repetidas quando o script SQL falta

## 0.928
- Verificar os Cálculos: lista de todos os testes
- Avisos em Pop-up: cartão redesenhado
- Cópia no Google Drive: progresso real
- Código de Acesso: espaço e linha antes do modo de privacidade

## 0.927
- Google Drive como cópia fria opcional (manual/diária) e apagar dados do Drive
- Contas autorizadas sincronizadas com a base de dados (só o administrador)
- SpruceNote: barra mostra todos os elementos quando cabem
- Mensagem clara quando a entrada na base de dados falha

## 0.926
- Ajuda: animações substituídas por gravações só com dados de demonstração (as anteriores mostravam nomes reais)

## 0.925
- Base de dados: entrada automática, migração automática do Drive, tempo real
- Minhas Tarefas: sem moldura dupla nos campos (SGE)
- Barra lateral: realce de hover controlado pelo rato real
- Reuniões: separadores centrados

## 0.924
- Base de dados EduSpruce (Supabase, UE) como fornecedor de sincronização; versão anterior em /old
- Horário da turma: cores por disciplina bem separadas; estilo SGE
- Gráfico do relatório individual distribuído por toda a largura

## 0.923
- Ajuda com capturas por tema (175 capturas em ajuda/<tema>/)

## 0.922
- Pautas oficiais PROFIJ (FPCT e CFC, final e detalhada) em Word e PDF
- Cálculo da FPCT, CFA e CFC como nos Excel da escola
- Importação do histórico/média detalhada (xlsx)

## 0.921
- Minhas Tarefas (listas, O Meu Dia, Importante, Planeado, passos, lembretes, repetição, notas, listas próprias)

## 0.920
- Catálogo MSAI do SGE (Data de início · Ação · Disciplina) na ficha e no Quadro MSAI
- Importação do TeacherSchedule (xlsx e pdf) para O Meu Horário
- Onde Estou e Como Avançar com patamares, passos e metas

## 0.919
- Tema SGE predefinido
- Sincronização ~1 s e à prova de bloqueadores (início de sessão por redirecionamento automático)
- Efemérides e citações no ecrã do código
- Botão «Mais» no cabeçalho
- Lista de turmas responsiva
- Ícones únicos na barra lateral
- Página de apresentação no estilo SGE

## 0.918
- SpruceNote/JornalNote: comentário, áudio, vídeo, mapa, documento, esboço, tabela, enviar ficheiros, desenho livre
- Menu ••• com os elementos extra
- Lixeira com recuperação (30 dias)

## 0.917
- Momento de Avaliação Completo e por domínio (PO ligada na aula seguinte, revisões na anterior)
- Produção Oral: pares, nomes abreviados, cotação padrão 50
- Notas possíveis por item (lista na grelha, leitura dos critérios de correção)
- Vista Ampla nos instrumentos
- Seletor de datas próprio
- Logótipos SGE, Clássico (escuro), Claro e Automático
- JornalNote separado do SpruceNote
- Política de privacidade atualizada (dados só na nuvem do professor)

## 0.916
- SpruceNote do Jornal (quadros próprios do jornal)
- Logótipo animado configurável
- Zoom e modos de página nos relatórios
- Ecrã do código por tema, responsivo
- Caixote do lixo nas fotografias
- Correções no tema SGE e no gráfico de distribuição
- Página de apresentação em landing/ (também na raiz de eduspruce.app)

## 0.915
- SpruceNote como módulo opcional (S.sn.quadros, migrado de S.jornal.quadros)
- Início em largura total, colunas vazias recolhidas, grid-auto-flow dense
- Apagar ano letivo limpa jornal/cprofij/tarefas/avisos desse ano
- Recomeçar do zero (apagar nuvem + aparelho)
- Aviso de bloqueador de anúncios
- Barra lateral, intercalar por turma, conselho por n.º antigo, Esc nos avisos, vários acertos de interface

## 0.913
- Coord. PROFIJ: Planeamento Inicial (calculado e fixável) e Pontos de Situação datados com aulas dadas reais, desvio e previsão até ao fim.

## 0.912
- «Aumentar» no Planeamento Anual e nos Quadros abre um ecrã próprio ao estilo do Perfil de Aprendizagem (`ecraAmplo`).

## 0.911
- Planeamento Anual: botão «Aumentar» (ecrã inteiro, células à medida do ecrã; Esc para sair).
- Início: seletor Simples/Geral sempre por cima do cartão da escola; lupa da pesquisa corrigida.
- Barra lateral: rodapé alinhado; texto conforme a sincronização.

## 0.910
- Jornal Escolar › Quadros (quadro visual: notas, listas, ligações, imagens, colunas, títulos, cores, setas, quadros dentro de quadros; desfazer/refazer, zoom, dois dedos).
- Atualização ao vivo entre aparelhos: verificação da nuvem a cada 4 s com a app à vista (1 pedido pequeno).
- Conflitos resolvidos automaticamente: `nvJuntar` junta os dois lados (listas por id, objetos campo a campo, valor mais recente nos campos iguais).
- Botão do modo de privacidade no cabeçalho (Ctrl+Shift+L).
- Ordem de reposição pelo administrador (`reposicoes` no `eduspruce-config.json`), cumprida uma vez por conta, com marca na nuvem.
- Coord. PROFIJ: horário da turma em Excel, UFCD em sequência, ligação ao calendário, TIC na Sociocultural.
- Mais animações no perfil «Cheio»; cabeçalho e lista de alunos mais responsivos; seta nos cartões que abrem.

## 0.909
- Coord. PROFIJ › **Matriz e Ponto de Situação**: matriz curricular por componente (horas → aulas de 45 min, dadas pelo horário e calendário, ajuste/valor manual, diferença, tempos por semana, previsão de conclusão), resumo por professor, FPCT (período, horas possíveis vs. exigidas), CSV e impressão com «O Coordenador do PROFIJ».
- Coord. PROFIJ › **Planeamento Anual**: grelha mês × dia (geral, por disciplina ou por professor) com feriados, interrupções, FPCT, última aula e dias já concluídos.
- Importação do **Horário da Turma em PDF** (grelha + legenda sigla → professor + diretor de turma), que cria as disciplinas da matriz.
- **Entrada mais rápida**: ids dos ficheiros do Drive guardados por conta (`es.gids`), verificação da versão do manifesto lançada logo no arranque; se nada mudou na nuvem, a app abre com 1 pedido e sincroniza o resto em segundo plano; fotografias/anexos depois da barra; 12 partes em paralelo; sem esperas na barra.
- **Modo de privacidade**: bloqueio por inatividade (10 min por omissão, configurável), ecrã sem nada visível; com código de acesso, pede o código para voltar.

## 0.908
- Sincronização mais rápida: 0,5 s após cada alteração, até 4 transferências em paralelo (partes e ficheiros), verificação rápida da versão do manifesto (Google Drive) e intervalo de 10 s.
- Avisos, aniversários, novidades e janelas só aparecem depois de a barra de sincronização chegar aos 100 %.
- Corrigido: depois de mudar o código noutro aparelho, a chave lembrada antiga deixa de ser reposta.

## 0.907
- «Esqueci-me do código» também nas janelas que pedem o código de acesso (desbloquear dados de base, mudar e desativar o código).

## 0.906
- Ecrã do código de acesso: o teclado físico deixa de apanhar as teclas escritas em campos e janelas («Esqueci-me do código» funcionava só com o teclado do ecrã).

## 0.905
- «Esqueci-me do código» no ecrã do código de acesso: confirma a identidade com o código de encriptação da sincronização (ou a palavra-passe da conta local), até 5 tentativas, e define um código novo de 4 algarismos; registado na auditoria.

## 0.904
- Módulo opcional Coord. PROFIJ (cargo «Coordenador(a) do PROFIJ»): painel, turmas e formandos (médias por componente, FPCT, PAF, regra ≥ 10), entidades e colocações da FPCT, PAF/PEA com júri e classificações, Conselho dos Cursos, legislação; CSV e .ics.
- Ao entrar, barra de sincronização 0–100 % e a app só abre depois de sincronizar (com opções sem internet, ligação expirada ou erro).

## 0.903
- Sincronização discreta (sem mensagens, só o ícone), sem redesenhar a página enquanto se escreve; 2 s após cada alteração e a cada 30 s.
- Código de encriptação lembrado por aparelho e conta Google (`localStorage.eskeep`), também depois de terminar a sessão; pedido de novo só se mudar noutro aparelho. Assistente fecha sozinho no fim.

## 0.902
- Versão numa linha própria por baixo do nome da plataforma (não fica cortada em ecrãs estreitos).

## 0.901
- Versão discreta junto ao logótipo na barra lateral (toque abre a Ajuda/novidades).

## 0.99
- http → https automático em eduspruce.pt/.app quando o certificado existe; mensagem de erro clara.

## 0.900
- Bloqueio dos dados de base: aviso visível só 5 s (ao bloquear e ao entrar numa vista bloqueada), com indicação de onde desbloquear; desbloqueio apenas em Definições › Dados e Segurança (cadeado da barra e aviso de alteração levam lá).

## 0.98
- Barra lateral fixa: sem deslocamento horizontal no iPad (`#side{overflow-x:hidden}`, ligações legais escondidas na coluna de ícones) e sem «salto» da página nos limites (`overscroll-behavior`).

## 0.97
- Endereço principal passa a eduspruce.pt (textos, páginas legais, guias e manual). No eduspruce.app a app verifica se eduspruce.pt já está no ar; se estiver, sincroniza o que estiver pendente e muda de endereço sozinha.

## 0.96
- iPad mais responsivo: na horizontal o cabeçalho cabe numa só linha (título, escola, turma e botões; barra lateral de 224 px); na vertical, duas linhas baixas. Ações das tabelas só com ícones e numa linha, cartões de indicadores ajustados à largura, separadores que deslizam.

## 0.95
- iPad: menu lateral expansível com os nomes (botão sob o logótipo, toque no logótipo ou deslizar da margem esquerda); fecha ao escolher, tocar fora, Esc ou deslizar.
- iPad: cartão da escola sem texto esmagado, instruções numa linha, margens de 20 px, barra de ações deslizável.

## 0.94
- Mudar o código de encriptação (Definições › Sincronização › Mudar o Código): volta a encriptar todos os ficheiros na nuvem, retoma se for interrompido; os outros aparelhos pedem o código novo.
- Códigos existentes aceites sem as regras de força (só para códigos novos).
- ID da Google com valor de reserva quando a configuração demora; aviso do ecrã de entrada numa coluna.

## 0.93
- Código de encriptação da sincronização só com algarismos (mín. 8, sem repetições/sequências) e teclado numérico no ecrã em todos os aparelhos; palavras-passe antigas com letras continuam aceites ao desbloquear.

## 0.92
- Sincroniza antes de sair: ao esconder/fechar a app, recarregar ou terminar a sessão grava e envia logo as alterações pendentes; aviso do navegador se ainda houver envios; ecrã «A guardar as últimas alterações na nuvem…» ao terminar a sessão.
- Ecrã de arranque com o logótipo animado.

## 0.91
- Acesso controlado pelo administrador: só entram com Google as contas autorizadas (lista em `eduspruce-config.json`, com SHA-256 dos e-mails) e com o perfil definido; sessões revalidadas ao abrir.
- Nuvem obrigatória (`modoNuvem: "obrigatorio"`): só Google (conta local apenas para emergência do administrador), sincronização sempre ligada, limpeza do aparelho ao terminar a sessão.
- Notificações via service worker (`sw.js`) no iPhone/iPad (ecrã principal) e computador; resumo do dia, aulas, sumários, avaliações, reuniões, avisos, número no ícone, silêncio; lembretes para o Calendário (.ics).
- iPhone: Início «Hoje» e Painel da Turma compactos.

## 0.90
- Manual de Instruções completo em PDF (46 páginas, com imagens), disponível em [manual/EduSpruce-Manual.pdf](manual/EduSpruce-Manual.pdf) e para descarregar no topo da Ajuda.
- Ajuda atualizada: novos tópicos (Entrar com Google e assistente, convocatórias por e-mail, instalar, segurança, problemas de ligação) e textos revistos.

## 0.89
- Perfil do professor preenchido com a conta Google (nome, e-mail, fotografia); nome na barra lateral em vez do e-mail, atualizado ao escrever.

## 0.88
- Ligação ao Google Drive bloqueada: a app explica como desligar bloqueadores de publicidade/conteúdos (incluindo no Safari) ou mudar de rede.

## 0.87
- Safari no Mac: início de sessão Google por redirecionamento (sem janela bloqueada).

## 0.86
- Google Drive: corrigido «Failed to fetch» (autorização enviada uma só vez; formato simples quando o navegador ou um filtro bloqueia o pedido).

## 0.85
- Sincronização mais fiável: ficheiros grandes por envio retomável, um ficheiro com erro não pára o resto, tentativas rápidas e mensagens exatas; endereço de regresso normalizado no iPhone/iPad.

## 0.84
- Novo separador Definições › Sincronização, redesenhado.

## 0.83
- Entrar com Microsoft 365 aparece como «em breve» até haver ID da Microsoft.

## 0.82
- Entrar com Google já liga o Google Drive; assistente de 3 passos na primeira vez; noutro aparelho só pede a palavra-passe.
- Sincroniza 6 s depois de cada alteração, a cada minuto e ao voltar à app; renovação silenciosa da ligação Google no computador.
- Corrigido: ficheiros criados noutro aparelho (ex.: turma nova) passam a ser encontrados no Google Drive.

## 0.81
- Google Drive: repetição com o testemunho no endereço quando a autorização se perde pelo caminho; ligação direta para ativar a Drive API quando a ligação está correta mas a Google recusa.

## 0.80
- Google Drive: diagnóstico (ID de cliente e permissões da ligação) quando a Google recusa o acesso.

## 0.79
- Google Drive: corrigido «Method doesn't allow unregistered callers» (ligações antigas sem a permissão do Drive deixam de ser reutilizadas).

## 0.78
- Google Drive: mensagens claras para o erro 403 (API do Drive por ativar / permissão desmarcada) e novo pedido de consentimento quando falta a permissão.

## 0.77
- Ecrã de entrada: versão da app discreta ao lado do nome.

## 0.76
- Entrar com Google: permissões pedidas pelo nome completo, e-mail confirmado em vários serviços da Google e mensagem clara se a permissão do e-mail ficar desmarcada.

## 0.75
- Entrar com Google sempre visível; sem ID de cliente, explica o que falta e liga ao guia.
- Logótipo para descarregar em `docs/logotipo/` (SVG e PNG, claro/escuro, monocromático).

## 0.74
- Política de Privacidade (`privacidade.html`) e Termos de Serviço (`termos.html`) públicos, com ligações no ecrã de entrada, na barra lateral, nas Definições e na Ajuda.

## 0.73
- Ecrã de entrada harmonizado: cartão e apresentação centrados lado a lado, com separador e logótipo junto ao nome.

## 0.72
- Aparência por defeito: tema Claro, estilo Institucional, azul, logótipo Monograma, animações completas.
- Entrar com Google (também no iPhone/iPad); ecrã de entrada sem utilizador/palavra-passe iniciais.
- Novo ecrã de entrada institucional (azul-marinho, abetos, apresentação das funcionalidades).
- Guia de configuração pormenorizado (nov. 2026) para Microsoft Entra e Google Auth Platform, na app e em docs/guias.

## 0.71
- Sincronização em computadores, iPad e iPhone testada de ponta a ponta: IDs centrais em `eduspruce-config.json`, início de sessão por redirecionamento no iPhone/iPad, renovação automática da ligação, ícone de estado na barra, ligar outro dispositivo por link, ETag no manifesto, novas tentativas, bloqueio entre separadores.
- Corrigido: ano letivo por escolher num aparelho novo; auditoria sempre por enviar; perda de alteração quando dois aparelhos sincronizavam ao mesmo tempo.
- Logótipo Monograma predefinido com as cores do tema Institucional.
- Corrigido: sublinhado duplicado nos separadores (Institucional); Primeiros passos legíveis.

## 0.70
- A app passa a chamar-se **EduSpruce** (Sumários, Planeamento, Registos, Unidades, Calendário e Ensino).
- 5 logótipos à escolha em Definições › Aparência: Abeto, Livro, Monograma, Floresta e Ramo; novos ícones da app.
- Os dados guardados não mudam (chaves internas e pasta «EduFlow» do OneDrive mantêm-se).

## 0.69
- Convocatórias/atividades: quem assina (convocante/responsável), ordem de trabalhos a partir do ponto 1, turma, data e hora mais robustas.
- Notas/Ata e caixas de texto crescem para mostrar o texto todo.

## 0.68 — 4 nov 2026
- Arrastar mensagens da lista do Outlook na web para qualquer sítio da app; colar o texto completo no próprio diálogo; botão «Colar E-mail…».

## 0.67 — 4 nov 2026
- Convocatórias e atividades por e-mail (arrastar/colar .msg, .eml, .ics, texto) com marcação no calendário; assinaturas com género; tema SGE mais legível; gráficos sem sobreposições.

## 0.66 — 4 nov 2026
- Segurança: bloqueio de 15 min após 5 tentativas falhadas, palavras-passe e código com Argon2id, perfis de acesso às turmas (Professor / Direção / Administrador).
- Inclui hash-wasm (argon2) — MIT © Dani Biro.

## 0.65 — 4 nov 2026
- Listas de seleção legíveis no Windows; tema SGE com separadores discretos e barra de ações compacta; síntese descritiva justificada e com avanço (ecrã e PDF).

## 0.64 — 4 nov 2026
- Estilo «Vidro» (com controlo de transparência); tema SGE corrigido; avisos do Jornal numa secção própria; módulo Jornal ativado pelo cargo.

## 0.63 — 4 nov 2026
- Jornal Escolar consolidado (PAA .docx, peças, edições, redação, calendário, avisos) e incluído na demonstração.
- Perfis de animação: Sem · Minimalista · Cheio de Animações.

## 0.62 — 4 nov 2026
- Ensino profissional: ficha de correção do Teste Escrito (preparar itens, fichas individuais em PDF) e Teste de Produção Oral com a grelha da Parte D nas línguas.
- App mais responsiva: largura total em ecrãs largos e 4K, ajustes para telemóveis e tablets.

## 0.61 — 4 nov 2026
- Ensino profissional: medidas compensatórias ligadas ao MRA, avaliação só por módulo/UFCD (sem períodos), criação transversal na importação, demonstração com escola profissional.

## 0.60 — 4 nov 2026
- Ensino profissional: avaliação por módulo/UFCD (Saber Estar 30 % + Saber Fazer 70 %), ficha de atitudes com síntese descritiva, pauta do módulo com medidas compensatórias e PDF, importação da «Grelha de Avaliação» (.xlsm).

## 0.59
- Análise automática do enunciado (PDF/Word): itens, cotações e domínios propostos a partir da tabela de cotações.
- «Não realizou»: não imputável (não conta) ou imputável (conta 0).
- Disciplina/UFCD de cada aula quando a turma tem várias; transferidos fora da chamada e dos períodos seguintes.
- Envio por e-mail corrigido (remetente) com endereços e autorização RGPD editáveis no próprio envio.

## 0.58
- Transferências de escola: saída (escola, concelho, data), regresso, histórico; aluno a cinzento depois da saída sem perder notas nem percurso.
- Relatório de Transferência (PDF) completo para o novo professor.

## 0.57
- Cabeçalho redesenhado em grelha: escola alinhada com a coluna principal, adaptação por passos sem sobreposições.
- UFCD/UC escolhidas contam como lecionadas e entram nas turmas da Componente Tecnológica.
- Retirado o cartão «Hoje» (duplicava «O Meu Dia»).
- Cada UFCD/UC aparece como disciplina na barra lateral; avaliação da Componente Tecnológica por unidade, sem períodos.

## 0.56
- Revisão completa: análise estática, 30 testes de cálculo, cópias de segurança verificadas, 15 cenários de dados danificados, todas as secções em 7 estilos × claro/escuro × 4 larguras.
- Segurança: palavras-passe com PBKDF2 (conversão automática), bloqueio de tentativas corrigido, proteção contra HTML malicioso em nomes.
- Contraste WCAG AA, barra de topo numa linha, correções no Modo Aula e no telemóvel.

## 0.55
- Enviar o relatório individual por e-mail (Outlook, Gmail ou app do dispositivo) a partir do e-mail institucional do professor; nada passa por servidores do EduFlow.
- O Meu Horário: tocar numa aula abre o sumário da semana; cotação máxima por item na grelha.
- Cartões das turmas 4 por linha; barras de topo alinhadas e centradas; modo de apresentação corrigido em mais secções; Perfis e Permissões revistos; mais animações.

## 0.46
- Cor fixa por critério; Domínios por Período com gráficos, estatísticas e fichas do melhor aluno e do que precisa de mais apoio.
- Relatórios: exportar PDF único, um por aluno ou ZIP.
- «Avaliação Oral» passa a «Produção Oral»; novo destaque dos separadores.

## 0.45
- «O Meu Dia» no Início: linha do tempo das aulas, reuniões, avaliações, tarefas e aniversários do dia.
- Barra de topo adaptativa e cantos iguais em toda a app.

## 0.44
- Animações subtis em toda a app; efemérides mundiais; notas 0–20 por domínio no secundário/PROFIJ.
- Abrir turma leva ao Painel; barra de topo uniforme; correções do tema escuro e do estilo Institucional.

## 0.43
- Novo logótipo «Turma Ligada», com alternativa «Página com Visto» escolhível na app.
- Primeiros passos num guia que abre na primeira utilização.
- Versão na barra lateral sempre atualizada; correções no tema escuro e na barra de topo.

## 0.42 — EduFlow
- O nome volta a ser EduFlow, com o logótipo do livro e da onda.
- Novidades na app organizadas por versão.
- Manifesto e ícones para instalar como app.

## 0.41 — Interface por dispositivo
- Interfaces próprias para computador, iPad e telemóvel, com deteção automática e mudança ao rodar o ecrã.
- Telemóvel: barra de separadores inferior, tabelas em fichas, gaveta em ecrã inteiro.
- iPad: alvos de toque de 44 px, barra lateral compacta, barra de ações fixa.

## 0.40
- Regimes de classificação: Ensino Básico Regular (%, níveis 1–5, menções) vs Secundário · PROFIJ · Profissional (0–20, sem menções).

## 0.39
- Escalas e arredondamento configuráveis; tabela de conversão % → nível.
- Painel da Turma; evidências (fotografia, áudio, ficheiros); notas flutuantes.
- Perfis de utilizador e permissões; estilos de interface; «Apagar Tudo (100 %)».

## 0.38
- Auditoria geral: arredondamento único, oralidade pendente, validação de classificações, rede de segurança nas vistas.
- Avaliação oral por momentos com cotações globais ou por momento; análise exaustiva dos instrumentos.

## 0.37
- Sincronização cifrada com OneDrive e Google Drive; entrada com Microsoft 365.
- Avaliação por módulos (profissional), MRA integrado, horário semanal, itens em árvore até 4 níveis.## [0.54] — 2026-11-04
### Adicionado
- Ficha de correção dos testes com estatísticas por pergunta e por domínio; pré-visualização de enunciados num modal; «Criar Outra Turma».
### Corrigido
- Verificação dos cálculos; fantasma do arrasto no horário; caixa da chamada esticada; contorno do título; atualização após registar aulas.

## [0.53] — 2026-11-03
### Corrigido
- Botão «Ficha» do aluno não abria.
### Melhorado
- Síntese descritiva minuciosa: domínios, evolução por domínio, balanço anual, plano de estudo e trabalho; sem repetições entre períodos.

## [0.52] — 2026-11-03
### Corrigido
- Botões do «O Meu Dia» não abriam a aula; sobreposição nos modelos de domínios; tabelas que não cabiam (Domínios, Avaliação Final, Dossiê, Como foi calculado).
### Melhorado
- Síntese descritiva em português padrão e linguagem pedagógica; Direção de Turma; Desempenho por Critério; cores dos tipos de instrumento; demonstração com domínios diferenciados.

## [0.51] — 2026-11-03
### Adicionado
- Bloquear o horário; enunciado e critérios de correção nos instrumentos; síntese descritiva automática e personalizada.
- Demonstração com 6 turmas e exemplos de todas as funcionalidades.
### Melhorado
- «Apagar Tudo» com barra de progresso; separadores com sublinhado à largura do texto; cabeçalho adaptável; Intercalar sem colunas partidas.
### Corrigido
- «Invalid Date» na próxima aula.

## [0.50] — 2026-11-03
### Adicionado
- Turma comum às disciplinas (dados pessoais, EE e medidas partilhados) e vista «A Turma Completa» no Painel.
- Dossiê do aluno e registo estruturado de contactos com o EE, com tarefas de acompanhamento.
- «O que mudou desde o último CT?», fotografias por CT e lista de preparação do CT.
- «Como foi calculado» para assiduidade e classificações; pré-visualização do impacto ao apagar instrumentos e mudar ponderações.
- Modo Aula e fecho de aula em 30 segundos.

## [0.49] — 2026-11-03
### Adicionado
- Chamada por confirmar; estados de avaliação (agendado, não realizado, por classificar, incompleta…); última alteração real e sincronização.
- Versão do formato dos dados com migrações controladas e cópia prévia.
- Estilo SGE; arredondamento com simulador; juntar turmas com numeração seguida e n.º original entre parênteses.

## [0.48] — 2026-11-03
### Adicionado
- Painel da Turma: barra da classificação, resultado por domínio, evolução, posição, diferença para a média e resumo da turma.
- Editor de tipos de instrumento em etiquetas (renomear, ordenar, contagem de uso, repor predefinidos).

## [0.47] — 2026-11-03
### Adicionado
- Avaliação Intercalar por momento definido no calendário.
- Distinção entre classificação em branco e zero; confirmação de gravação.
### Alterado
- Cores dos critérios harmonizadas com a cor de destaque do estilo.


