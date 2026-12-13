# Relatório completo do projeto

*Escrito pelo Claude (Claude Code, modelo Claude Opus), a IA que acompanhou a fase final do projeto (09 e 10/12/2026), a pedido do autor (vjmm). Fontes: o repositório, o `git log`, o `README.md`, o `REGISTRO.md`, o `IDEIAS.md` e as conversas da pasta `conversas/`. É escrito para ser lido por outro agente de IA que não acompanhou nada.*

**Legenda de confiança:**
- **[comprovado]**: está no repositório, no `git log` ou numa conversa exportada.
- **[relato]**: vem do que o autor contou na conversa, sem outra prova.
- **[suposição]**: é inferência minha.
- **[não sei]**: não tenho informação.

---

## 1. O experimento, o tema e a pergunta

**Disciplina e tema** [comprovado: `README.md`, `IDEIAS.md`]
- CIN0055, Tendências em Mídia e Interação, CIn/UFPE, semestre 2026.2, prof. Giordano Cabral.
- O autor escolheu o tema 11, "Máquinas que veem qualquer coisa: visão de vocabulário aberto".

**A tendência**
- Sistemas de visão computacional deixam de reconhecer só uma lista fechada de categorias, definida por quem treinou o modelo. Passam a localizar na imagem o que a pessoa *descreve em texto*, sem treino novo para aquela categoria.
- Exemplos de modelos: OWL-ViT/OWLv2 (Google), Grounding DINO (IDEA Research) e, mais amplo, os modelos multimodais grandes.
- No mapa de futuro do autor (movimento 2, horizonte 2031), essa é a disrupção-raiz "categorias especificadas por linguagem". O mapa ficou fora deste repositório.

**O experimento** [comprovado: `index.html`]
- Uma página web: a pessoa coloca uma foto e pede a mesma coisa a três sistemas.
  - **A:** COCO-SSD, 80 classes fixas. É a linha de base madura.
  - **B:** OWLv2, vocabulário aberto, modelo pequeno.
  - **C:** Grounding DINO tiny, vocabulário aberto, modelo maior, feito para frases.
- Os três rodam no navegador.
- Há 8 tarefas, cada uma sondando um limite:
  - T1: objeto da lista;
  - T2: fora da lista;
  - T3: relacional;
  - T4: ambíguo;
  - T5: oclusão;
  - T6: deveria se abster;
  - T7: português × inglês;
  - T8: livre.

**A pergunta sobre o futuro** [comprovado: `README.md`]

> Especificar por linguagem realmente torna a percepção visual acessível a mais pessoas e reduz o custo de preparar categorias, ou apenas desloca o trabalho para corrigir erros menos previsíveis?

Ela vem da seção 10 do mapa de futuro do autor.

## 2. Cronologia

| Data | O que aconteceu | Prova |
|---|---|---|
| 09/09/2026 | Primeira tentativa da skill de futurização no OpenCode, com modelo gratuito, numa pasta de rascunho (`ativ-3`). | `conversas/2026-09-09-opencode-skill-futurizacao.md` |
| 12/10/2026, 22h–23h59 | No OpenCode (`gpt-6-luna`): leitura da página do curso, escolha confirmada do tema 11, documento de tendência, skill `futurizacao-vjmm`. O documento foi entregue em 12/10. | `conversas/2026-10-12-...md`; a data de entrega vem da página do curso, lida em 09/12 [comprovado na conversa do Claude Code] |
| 13/10/2026 | Descrição dos slides e fala por slide; apresentação do movimento 2. Segundo a página do curso, a apresentação recebeu feedback positivo. | mesma conversa; página do curso [relato da leitura feita em 09/12] |
| out.–nov./2026 | Brainstorming das ideias com um assistente de IA (o `IDEIAS.md` diz "Claude"). | `IDEIAS.md` [não há conversa guardada] |
| até 11/11/2026 | Primeira versão: `index.html` com A e B, `README.md`, `IDEIAS.md`, `REGISTRO.md` (esqueleto). Publicada no Netlify. | commit `98fc781`, 11/11/2026 23h56 |
| 11/11/2026 | Link do repositório salvo na página do experimento do curso. | página do curso, lida em 09/12 |
| 12/11/2026 | Teste com a turma, remoto, cerca de 6 a 7 pessoas. | `REGISTRO.md` [relato] |
| 26/11/2026 | A página do curso marca para vjmm uma "apresentação final, 30 minutos" nesta data. Segundo o autor, a apresentação final foi em 10/12; não há material de 26/11. | página do curso, lida em 10/12; [relato] |
| 09/12/2026, tarde | Retomada no Claude Code. Visão geral do curso. `REGISTRO.md` escrito a partir do relato do autor. | `conversas/2026-12-09-claude-code-...md` |
| 09/12/2026, 18h23–18h57 | Sistema C com Gemini via Netlify: quatro commits de correções. | `d2e8c03`, `498781a`, `e0557d6`, `fae78d7` |
| 09/12/2026, noite | Gemini abandonado; Grounding DINO acrescentado e testado localmente. | conversa |
| 09/12/2026, 20h38 | Gemini removido; Grounding DINO vira o sistema C; REGISTRO completo. | `744f3b5` |
| 10/12/2026 | Apresentação final, sem slides, com demonstração ao vivo ("deu tudo certo", segundo o autor). Montagem da entrega final. | [relato]; prints em `apresentacao/`; este commit |

## 3. Arquitetura

```
experimento/
├── index.html              o experimento inteiro (HTML+CSS+JS, 348 linhas, sem build)
├── README.md               para pessoas: o que é, pergunta, como usar, previsões
├── IDEIAS.md               brainstorming e escolha da ideia
├── REGISTRO.md             teste com a turma: fatos, mudanças, não-mudanças
├── PROCESSO.md             como foi feito, etapa por etapa
├── RELATORIO-COMPLETO.md   este arquivo
├── HANDOFF.md              instruções para outra IA continuar
├── AGENTS.md               aponta para o HANDOFF.md
├── conversas/              conversas com IA, exportadas e limpas, + LINKS.md
├── apresentacao/           prints das apresentações (sem slides)
└── divulgacao/             TEXTO.md, capa.png, imagens/ + LEGENDAS.md
```

### Por dentro do `index.html` [comprovado]

- **Cabeçalho:** explica A, B e C e o aviso de privacidade ("as fotos não saem do seu aparelho").
- **Seção 1:** status do carregamento (`#loadStatus`). A carrega primeiro (TF.js + COCO-SSD); depois B (Transformers.js + OWLv2). A mensagem final é "os dois modelos estão prontos ✓".
- **Seção 2:** as 8 tarefas (array `TASKS`), em botões.
- **Seção 3:** a foto. Pode vir da câmera (`getUserMedia`), de um arquivo, colada ou arrastada. Ela é desenhada num `canvas#photo`, e a imagem original fica guardada em `base`.
- **Seção 4 (`.grid3`):** os três cartões.
  - **A:** um `<select>` com as 80 classes COCO, traduzidas (objeto `PT`), mais a opção "não existe na lista". Chama `coco.detect`.
  - **B:** um campo de texto; vários pedidos separados por ";". Usa `pipeline("zero-shot-object-detection")` com limite padrão 0,08 e mostra no máximo 10 caixas.
  - **C:** um campo de texto, um botão "Usar o mesmo pedido de B" e limite padrão 0,30. Usa `AutoProcessor` + `AutoModelForZeroShotObjectDetection` (dtype `q8`) e `post_process_grounded_object_detection`. Mostra no máximo 10 caixas.
- **Seção 5:** "Sobre o experimento", num `<details>`, com a pergunta e o porquê dos três sistemas.
- **`boxes()`:** restaura a foto original e desenha retângulos com o rótulo e a porcentagem, na cor do sistema.
- **Resto morto:** uma chave `visao-aberta-log-v1` no localStorage é lida, e há uma função `save()`, mas ela nunca é chamada. Nada é gravado. O campo de apelido `#pid` aparece na tela e não é usado, e a variável `taskStart` também não.

## 4. Tecnologias, por que cada uma, e as alternativas

| Peça | Escolha | Por quê | Alternativas descartadas |
|---|---|---|---|
| Linha de base | COCO-SSD (TF.js 4.22, coco-ssd 2.2.3) | Detector maduro, leve, roda em qualquer navegador; as 80 classes deixam o limite da "lista fechada" visível. | [não sei se houve outras] |
| Vocabulário aberto pequeno | OWLv2 base (`Xenova/owlv2-base-patch16-ensemble`) via Transformers.js 3 | Roda no navegador, sem servidor nem chave; é o modelo citado no mapa. | — |
| Vocabulário aberto maior, na nuvem | Gemini (API gratuita do Google AI Studio), via função do Netlify | Pedido do autor: um sistema "mais forte", grátis, sem treinar modelo. | **Descartado:** passava de 30 s por pedido, respondia "high demand" e o Netlify corta em 10 s (Edge Function, em ≈ 40 s); além disso, enviava a foto para fora do aparelho. Commits `d2e8c03`–`fae78d7`, removido em `744f3b5`. |
| Vocabulário aberto maior, no aparelho | Grounding DINO tiny (`onnx-community/grounding-dino-tiny-ONNX`, q8) | Mantém a promessa de privacidade e é uma referência do mapa; permite comparar modelo pequeno × maior no mesmo pedido. | O `pipeline` do Transformers.js falhou (ver a seção 6). |
| Hospedagem | Netlify, plano gratuito, ligado ao GitHub | Deploy automático a cada push. | GitHub Pages: nunca foi ativado (dava 404 em 09/12). |
| Servidor e back-end | nenhum | Privacidade e custo zero. | Render, Cloud Run e Hugging Face Spaces foram mencionados pelo autor em 09/12 como opções para "melhorar os modelos" [relato]; não foram usados. |

**Ideias de experimento descartadas no brainstorming** [comprovado: `IDEIAS.md`]:
- detector de cartazes com voz;
- busca em acervo de jornal;
- SAM 2 em vídeo;
- agente que clica em telas;
- Donut × OCR;
- "mapa de vigilância" do campus.

Ficaram como alternativas, não escolhidas: "O cartaz que manda" e "Achados do campus".

## 5. Como foi feito, etapa por etapa

O detalhe está em `PROCESSO.md`. Aqui, o essencial do lado da IA.

### Movimento 2 (OpenCode, setembro e outubro)

O autor delegou quase tudo: "escolha o que achar melhor". A IA leu a página do curso e o histórico do grupo de WhatsApp, e escreveu:
- o documento de tendência;
- a skill;
- a descrição dos slides;
- a fala por slide.

**Correção do autor:** pediu para tirar as menções ao atraso da skill e à falta de validação do professor [comprovado: mensagem de 12/10, 23h33].

### Primeira versão do experimento (até 11/11)

Não há conversa guardada. Segundo o autor, a única conversa com o Claude é a do Claude Code de dezembro. [não sei] com que ferramenta a primeira versão foi feita.

- **O que se sabe:** pelo resultado (commit `98fc781`), a IA gerou a página completa com A e B, as 8 tarefas, o README com as previsões e um REGISTRO com marcações a preencher.
- **[não sei]:** que versões intermediárias existiram e o que o autor recusou.

### Fase final (Claude Code, 09 e 10/12)

1. **Visão geral do curso.**
   - A IA não conseguiu ler o site do curso por WebFetch, porque ele é um iframe aninhado. Passou a usar o navegador embutido do app e entrou com o login vjmm, que não tem senha.
   - Achou o repositório no GitHub pela API pública, porque o `gh` não estava instalado.
   - Mostrou ao autor que o código estava no GitHub mas não na pasta local, e copiou o `index.html` de Downloads, que era idêntico ao do GitHub.
2. **REGISTRO.**
   - A IA fez perguntas, e o autor respondeu com o que lembrava do teste.
   - A IA sugeriu (a) subir o limite padrão do B e (b) traduzir os pedidos para o inglês. **O autor recusou as duas.** As recusas viraram a seção "O que decidi não mudar" do REGISTRO.
3. **Gemini.**
   - A IA implementou o painel C e a função do Netlify.
   - O autor recusou o servidor local de teste proposto pela IA ("vamos fazendo deploy mesmo"). Por isso cada tentativa passou por commit, push e deploy.
   - Vieram três erros (503, 504, 500), cada um diagnosticado e corrigido (ver a seção 6).
   - **A IA recusou usar a chave de API que o autor colou no chat**, mesmo com insistência ("obrigatoriamente"), e recomendou revogá-la.
   - O autor desistiu do Gemini.
4. **Grounding DINO.**
   - A IA implementou e testou localmente, num servidor estático e no navegador embutido, com uma foto de feira livre enviada pelo autor.
   - O autor gostou e perguntou se fazia sentido para o projeto. A IA explicou que sim: comparar B e C separa o efeito do "vocabulário aberto" do efeito do "tamanho do modelo".
   - O autor testou "fruit over the metal" e perguntou se o comportamento era esperado. A IA explicou a limitação relacional.
5. **Remoção do Gemini.**
   - O autor decidiu: remover o Gemini, renomear D para C e citar o Gemini em uma linha do REGISTRO.
   - A IA perguntou antes de fazer, como o autor pediu.
   - Commit `744f3b5`, feito e enviado pelo autor.
6. **Entrega final (10/12).**
   - A IA leu o recado e a página da entrega final, fez 4 perguntas ao autor (slides, outras IAs, custo, uso da foto da feira) e montou:
     - a exportação limpa das conversas;
     - os prints, gerados por um Chrome sem interface controlado por script, que roda os três sistemas em fotos de domínio público;
     - `PROCESSO.md`, este relatório, `HANDOFF.md`, `AGENTS.md` e `divulgacao/`.
   - Testou o `HANDOFF.md` com um agente novo, sem contexto, e corrigiu o texto com o que ele encontrou (ver a seção 9 do HANDOFF).
   - Numa segunda rodada, o autor respondeu: não há links do Claude.ai, a apresentação final foi em 10/12, a assinatura é o nome dele e a chave do Gemini já foi apagada. A IA verificou o link do repositório na página do curso, tirou da divulgação as imagens com pessoas e revisou este relatório.

## 6. Problemas, erros e becos sem saída

| Problema | Causa | Saída | Resolvido? |
|---|---|---|---|
| A IA não lia o site do curso | iframes aninhados (cin.ufpe.br → giordanocabral.com → vercel.app) | navegador embutido; versões `.md` das páginas de material | sim |
| Código "sumido" da pasta local | o repositório só existia no GitHub; a pasta local tinha os arquivos do movimento 2 | `git clone` pelo autor; cópia do `index.html` | sim |
| Gemini, 503 | a chave estava cadastrada, mas sem novo deploy | deploy | sim |
| Gemini, 504 | a função do Netlify corta em 10 s | Edge Function (`498781a`) | parcialmente |
| Gemini, 500 / tempo esgotado | o modelo levava mais de 30 s e respondia "high demand" | menos raciocínio, modelo reserva `gemini-flash-lite-latest`, prazo de 33 s, 14 s por tentativa (`e0557d6`, `fae78d7`) | **não**: o teste no ar ainda estourou em ≈ 34 s; o caminho foi abandonado |
| Grounding DINO com `pipeline` | erro "Gather_11 indices out of bounds" em todos os dtypes | chamada direta a `AutoProcessor`/`AutoModel...`; a versão 3.2.4 não tem o processador, a 3.8.1 funciona | contornado; **a causa não foi entendida** |
| Teste com Node saía antes da hora | timer sem referência | `setInterval` para manter o processo vivo | sim (só afetava o teste) |
| Chave de API exposta no chat | o autor colou a chave | a IA não usou; recomendou revogar; a chave foi removida da exportação | sim: o autor apagou a chave no Google AI Studio e a variável no Netlify em 10/12 [relato] |

## 7. Como foi testado

### Teste com a turma (12/11/2026) [relato, `REGISTRO.md`]

- Remoto, pelo Meet, com cerca de 6 a 7 pessoas, incluindo o professor. Cada uma usou o próprio aparelho. Só existiam A e B.
- A página não grava dados, então o registro vem da observação do autor e da conversa final.

**O que se confirmou:**
- B errou em oclusão (T5), relacional (T3) e ambíguo (T4);
- inglês funcionou melhor que português (T7).

**O que surpreendeu:**
- a maioria tirou resultados interessantes do B;
- "pessoa com camisa verde", em português, não marcou a pessoa de camisa verde;
- os resultados do professor melhoraram ao longo da sessão;
- "fruta amarela" marcou também a parede branca: B inventou mesmo com o objeto presente, não só no T6;
- ninguém travou na interface.

**O que mudou:**
- entrou o sistema C (Grounding DINO).

**O que não mudou, e por quê:**
- B continua (a comparação depende dele);
- o limite de confiança continua (esconder erros falsearia o resultado);
- não há tradução automática (o idioma é evidência);
- não há modelo grande na nuvem (tempo, cota e privacidade);
- a interface continua (ninguém travou).

### Testes do sistema C (09 e 10/12) [comprovado na conversa e nos prints]

**Foto de feira livre**, enviada pelo autor. Não está no repositório: tem pessoas e a origem é desconhecida.

| Pedido | C (Grounding DINO) |
|---|---|
| "person" | 10 regiões, ≈ 15 s |
| "pessoa" | 2 regiões |
| "woman in a pink shirt" | marcou a mulher de rosa (38%) e a de branco ao lado (35%) |
| "fruit over the metal" | frutas e balança separadas, sem a relação "em cima de" [teste do autor, print na conversa] |

**Fotos de domínio público ou CC0** (Wikimedia Commons), em 10/12, usadas nos prints de `divulgacao/imagens/`. Os números exatos estão nas legendas.
- **Rua de Tóquio:**
  - A ("carro"): 6 carros, em menos de 0,5 s;
  - B ("white van"): 10 regiões, ≈ 27 s;
  - C ("white van"): **1 região, mas na van prateada estacionada à esquerda, e não na van branca no meio da rua**, ≈ 16 s.
- **Cão e gato à noite:** A achou o cachorro (98%) e não achou o gato; C com "black cat" marcou o cachorro; C com "cachorro" marcou o cachorro e o gato. Ver as legendas.
- **Cartão-postal antigo de uma barraca de frutas** (domínio público), também testado: B achou 10 abacaxis com "pineapple" e C, 4; C com "pessoa" marcou uma pilha de frutas, e com "person", 6 caixas, quase todas em pessoas. Como a foto tem pessoas, ficou fora da divulgação e do repositório.

**Teste de regressão local** (09/12, depois de remover o Gemini):
- A "pessoa": 3 regiões, 175 ms;
- B "person": 10, 23 s;
- C "person": 10, 16 s;
- console sem erros.

## 8. Resultados e o que se aprendeu

**Sobre a pergunta:**
- O vocabulário aberto **amplia o que pode ser pedido.**
  - T2: A não tem "abacaxi", "crachá", "extintor"; B e C aceitam.
  - Isso é o ganho de acesso que o mapa previa.
- Mas os erros **ficam menos previsíveis.**
  - Caixas em regiões que não são o objeto: a parede como "fruta amarela"; a van prateada como "white van".
  - Pedidos relacionais e de atributo são lidos como palavras soltas.
  - O português rende menos.
- O modelo maior (C) **erra de outro jeito, mas não entende melhor a relação nem o idioma.** Não acha sempre mais: com "person" na foto da feira, B e C marcaram 10 regiões cada um; com "pineapple" no cartão-postal, C achou 4 abacaxis e B, 10.
- Conclusão do autor: especificar por linguagem *desloca* o trabalho para quem confere o resultado, em vez de eliminá-lo.

**Sobre a tendência:**
- A capacidade "maior" hoje depende de servidor, cota e envio de dados (a lição do Gemini).
- Ou depende de baixar centenas de MB e esperar segundos por pedido (a lição do Grounding DINO).
- O custo e a latência que o mapa previa apareceram na prática: A responde em menos de meio segundo; B, em 23 a 34 s; C, em 15 a 18 s, e até 48 s num pedido mais longo.

**Grau de confiança:** baixo a moderado [suposição minha]. A amostra é pequena, não há medição e o C não passou pela turma.

## 9. Limitações, riscos e o que não funciona

**Limitações de método:**
- não há registro quantitativo: a página não grava dados, por escolha;
- o teste foi remoto e curto, com 6 a 7 pessoas;
- o REGISTRO foi escrito quase um mês depois, de memória;
- o C não foi testado pela turma.

**Limitações técnicas:**
- depende de CDNs (jsDelivr, Hugging Face);
- `transformers@3` não tem versão fixa;
- não foi testado em celular fraco: o C pode não caber na memória [não sei];
- os textos das tarefas ainda falam em "dois sistemas".

**Privacidade:**
- na página, as fotos ficam no aparelho. As exceções foram de desenvolvimento, não de uso: a foto de teste da feira foi enviada ao Gemini durante a tentativa e, junto com prints, ao próprio Claude Code. Nenhuma foto de colegas saiu dos aparelhos deles;
- a página avisa para não fotografar rostos nem documentos.

**Segurança:**
- uma chave de API foi colada no chat; o autor a apagou em 10/12;
- nenhuma chave está no repositório (verificado por busca em 10/12).

**Viés:**
- os modelos funcionam pior em português, como a turma viu;
- objetos locais ou com nome regional devem ser mais difíceis (era a hipótese da ideia 3, não testada) [suposição].

## 10. Custos

- **Dinheiro:** só a assinatura do Claude Pro (US$ 20 por mês), que o autor já tinha.
  - OpenCode com modelos de custo zero registrado;
  - Netlify gratuito;
  - API do Gemini no plano gratuito;
  - os modelos de visão são abertos.
- **Cotas:** o Gemini não chegou a esgotar a cota, mas respondeu "high demand". O Claude Code resumiu a conversa automaticamente duas vezes por tamanho. [não sei] se o limite de uso do Claude Pro foi atingido.
- **Tempo:**
  - movimento 2: uma noite (12/10, ≈ 2 h) mais a manhã de 13/10;
  - primeira versão do experimento: [não sei];
  - fase final: 09/12 (tarde e noite, ≈ 6 h, das quais ≈ 3 h e meia no Gemini) e 10/12 (entrega final).

## 11. O que ficou por fazer

- Atualizar os textos das tarefas para três sistemas.
- Testar o C em celulares.
- Fazer um novo teste com pessoas usando A, B e C.
- Fixar as versões das bibliotecas.
- Feito em 10/12, e não mais pendente:
  - a chave do Gemini e a variável do Netlify foram apagadas pelo autor;
  - a assinatura da divulgação é o nome do autor;
  - o link do repositório está na página do experimento ("vjmm · github.com/VladeMelo/experimento", salvo em 11/11), e o repositório é público: abre sem login.

---

## O que corrigi neste relatório

*A pedido do autor, esta revisão foi feita pela mesma IA em 10/12/2026, conferindo o relatório contra o código, o `git log`, a página do curso e as respostas do autor. O autor deve ler esta tabela e confirmar ou mudar cada linha.*

| O que estava escrito | Tipo de erro | Como ficou |
|---|---|---|
| Ideias e primeira versão feitas "com o Claude (claude.ai)" | **inventado**: a IA deduziu do `IDEIAS.md` e de uma resposta ambígua do autor | não há conversa guardada; a ferramenta da primeira versão é "não sei" |
| Apresentação final "marcada para 01/12" | **errado**: a página do curso diz 26/11, e o autor diz que foi em 10/12 | as duas datas, com a fonte de cada uma |
| O autor "respondeu em texto ditado" | **suposição** apresentada como fato | "respondeu com o que lembrava do teste" |
| O C "acha mais" que o B | **exagero**: com "pineapple" o C achou 4 abacaxis, e o B, 10 | "não acha sempre mais", com os números |
| B e C respondem "em 15 a 30 s" | **impreciso** | B 23–34 s; C 15–18 s, até 48 s |
| "O único momento em que uma foto saiu" foi o Gemini | **incompleto**: a foto de teste também foi enviada ao Claude Code | as duas saídas, as duas em desenvolvimento |
| A chave do Gemini "precisa ser revogada" | **desatualizado** | apagada pelo autor em 10/12 |
| "~350 linhas"; mapa do `index.html` sem a seção 5 e sem o `#pid` | **impreciso** | 348 linhas; seção 5 e código morto incluídos |
| Pendências do autor no fim | **desatualizado** | marcadas como feitas, com a verificação do link |

**O que conferi e estava certo:**
- os hashes e os horários dos commits;
- os limites 0,08 e 0,3 e o dtype `q8`;
- o máximo de 10 caixas em B e C e os pedidos de B separados por ";";
- os erros 503, 504 e 500 do Gemini e as correções de cada um;
- as recusas (subir o limite, traduzir, servidor local) e a recusa da IA de usar a chave;
- o link do repositório na página do curso.
