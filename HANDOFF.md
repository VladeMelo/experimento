# HANDOFF: para outra IA continuar este projeto

Leia este arquivo inteiro antes de mexer em qualquer coisa. Você não vai poder falar com o autor (vjmm). O que não estiver aqui nem no repositório está marcado como "a confirmar".

## 1. O que é o projeto

Experimento do movimento 3 da disciplina CIN0055, Tendências em Mídia e Interação (CIn/UFPE, 2026.2), tema 11: **visão de vocabulário aberto**.

É **uma página web única** (`index.html`). A pessoa coloca uma foto e pede a mesma coisa a três sistemas de visão:

| Sistema | Modelo | Como se pede | Quando carrega |
|---|---|---|---|
| **A** | COCO-SSD (TensorFlow.js) | escolhe 1 de 80 classes numa lista | ao abrir a página |
| **B** | OWLv2 `Xenova/owlv2-base-patch16-ensemble` (Transformers.js) | texto livre | ao abrir a página |
| **C** | Grounding DINO tiny `onnx-community/grounding-dino-tiny-ONNX` (Transformers.js, dtype `q8`) | texto livre | só no primeiro clique em "Procurar com C" (≈ 200 MB) |

Há 8 tarefas (T1 a T8): objeto da lista, fora da lista, descrição relacional, pedido ambíguo, oclusão, deveria se abster, português × inglês e livre.

**A pergunta sobre o futuro:**

> Especificar por linguagem realmente torna a percepção visual acessível a mais pessoas e reduz o custo de preparar categorias, ou apenas desloca o trabalho para corrigir erros menos previsíveis?

**Resposta atual do autor** (fim do `REGISTRO.md`): um modelo maior ajuda a *achar*, mas não a *entender* o pedido (relação, atributo, idioma). Por isso o trabalho se desloca para quem confere o resultado.

## 2. O que é cada arquivo

| Caminho | Para que serve |
|---|---|
| `index.html` | O experimento inteiro: HTML, CSS e JS num arquivo só, sem build. As bibliotecas vêm de CDN. |
| `README.md` | Para pessoas: o que é, a pergunta, como usar, o que o autor esperava antes do teste. |
| `IDEIAS.md` | O brainstorming: 9 ideias, 3 selecionadas, a escolhida. |
| `REGISTRO.md` | O teste com a turma (12/11/2026): o que aconteceu, o que mudou, o que não mudou e por quê. |
| `PROCESSO.md` | Como o projeto foi feito, etapa por etapa, com o que foi pedido à IA, aceito e recusado. |
| `RELATORIO-COMPLETO.md` | Relatório longo de tudo, escrito pela IA que acompanhou o projeto. |
| `HANDOFF.md` | Este arquivo. |
| `AGENTS.md` | Aponta para este arquivo (algumas ferramentas leem `AGENTS.md` sozinhas). |
| `conversas/` | As conversas com IA, exportadas e limpas (sem chaves, e-mails nem nomes de colegas). `LINKS.md` lista o que não foi exportado. |
| `apresentacao/` | Prints das apresentações. O autor apresentou sem slides. |
| `divulgacao/` | Texto para o grande público, capa e imagens com legendas. |

### Mapa do `index.html`

- **CSS no `<head>`:** cores por sistema (`--a`, `--b`, `--c`).
- **Cabeçalho e 5 seções:**
  1. status de carregamento (`#loadStatus`);
  2. tarefas (`#tasks`, `#taskBox`);
  3. foto (`#camBtn`, `#file`, colar ou arrastar, `canvas#photo`);
  4. os três cartões (`.grid3`, com `#runA`/`#outA`, `#runB`/`#outB`, `#runC`/`#outC`);
  5. "Sobre o experimento" (um `<details>` com a pergunta e o porquê dos três sistemas).
- **Script:**
  - `TASKS`, `COCO` e `PT` (tradução das classes);
  - `loadModels()` carrega A e depois B (`loadB()`);
  - `loadD()` carrega o C (o nome antigo "D" ficou na função, por histórico);
  - `boxes()` desenha as caixas no canvas sobre a foto original (`base`);
  - os handlers de `#runA`, `#runB` e `#runC`;
  - **código morto** de um registro antigo: o campo `#pid` ("seu apelido ou iniciais"), que aparece na tela e não é usado, além de `log`, `save()` e `taskStart`.

## 3. Decisões que não se deve desfazer

| Decisão | Por quê |
|---|---|
| **Tudo roda no navegador.** Sem servidor, sem API, sem chave. | As fotos não saem do aparelho. Uma tentativa com o Gemini numa função do Netlify falhou (mais de 30 s, "high demand", limite de tempo da hospedagem) e foi removida. Ver `REGISTRO.md`, seção "O que decidi não mudar, e por quê", e `PROCESSO.md`, etapa 6. |
| **A página não grava resultados** (nada em localStorage nem em servidor). | Privacidade de quem testa. O código ainda tem restos de um registro antigo: a variável `log`, lida de `localStorage["visao-aberta-log-v1"]`, e uma função `save()` que nunca é chamada. Não ative isso sem consentimento. |
| **Não subir o limite de confiança padrão do B** (0,08). | Os erros visíveis são o resultado do experimento. Escondê-los faria o B parecer mais confiável do que é. |
| **Não traduzir os pedidos para o inglês automaticamente.** | A diferença entre português e inglês é evidência de que o "aberto" ainda tem idioma. |
| **Manter o B mesmo tendo o C.** | A comparação entre modelo pequeno e modelo maior é o que permite ver o que melhora e o que não melhora. |
| **No C, chamar `AutoProcessor` + `AutoModelForZeroShotObjectDetection` direto, não `pipeline`.** | Com o Grounding DINO, o `pipeline("zero-shot-object-detection")` do Transformers.js dá erro "Gather indices out of bounds" em todos os dtypes. A chamada direta funciona com `@huggingface/transformers@3` (testado com 3.8.1; a 3.2.4 não tem o processador). |
| **O texto do pedido do C é normalizado** para minúsculas, com cada pedido terminado em ponto (`"a cat. a dog."`). | É o formato que o Grounding DINO espera. |
| **O C só baixa quando a pessoa clica.** | São ≈ 200 MB. Baixar ao abrir a página castigaria quem usa dados móveis. |

## 4. Como rodar do zero

Não há instalação nem build.

1. **Usar a versão publicada:** https://experimento-12-11.netlify.app/ (Netlify, deploy automático a cada push na branch `main` do GitHub `VladeMelo/experimento`).
2. **Rodar localmente:** sirva a pasta por HTTP. Abrir o arquivo direto (`file://`) não libera a câmera e pode bloquear downloads. Use um destes comandos:
   ```
   npx serve .
   ```
   ```
   python -m http.server 8000
   ```
   Depois abra `http://localhost:8000` (ou a porta que o `serve` indicar).
3. Espere o status "os dois modelos estão prontos ✓". Na primeira vez leva 1 a 2 minutos, com internet, porque os modelos vêm do Hugging Face e do jsDelivr.
4. Escolha uma tarefa, coloque uma foto (câmera, "Enviar imagem", Ctrl+V ou arrastar) e clique em "Procurar com A/B/C".

**Requisitos:**
- Chrome ou Edge recentes. O C usa WebAssembly; WebGPU não é exigido.
- O README cita também o Safari, mas ninguém testou nele. A confirmar.
- Cerca de 1 GB de memória livre para o C.
- Internet no primeiro uso.

**Teste rápido:** numa foto de rua, A com "carro (car)" deve marcar carros em menos de 1 s. Num notebook comum, B com "car" leva de 20 a 30 s e C, de 15 a 20 s (a página diz "alguns segundos" para o C, o que é otimista).

## 5. Estado atual

**Funciona** (verificado em 09 e 10/12/2026, Chrome no Windows):
- A, B e C carregam e marcam caixas;
- o console fica sem erros, mas mostra avisos: um de possível vazamento de memória na GPU, falta de `content-length` e "dtype not specified" para o B;
- câmera, envio, colar e arrastar funcionam.

**Pela metade:**
- **textos de antes do C**, que ainda falam em dois sistemas:
  - T1 ("aos dois sistemas"), T2 ("Em B, descreva"), T7 ("peça em B") e T8 ("um dos dois"), em `TASKS`;
  - o passo 1 ("baixa sozinha os dois sistemas");
  - o status "os dois modelos estão prontos";
  - no README, "o modelo B leva de 1 a 2 minutos" e a seção "O que eu espero", que foi escrita antes do C e deve ficar assim;
  - quem lê pode achar que o C também foi baixado, mas ele só baixa no primeiro clique;
- a página pede um apelido (`#pid`) que não é usado nem gravado;
- o botão do C fica ativo assim que há uma foto, mesmo antes de A e B carregarem. Não é um defeito, mas não está documentado na página;
- o C nunca foi testado pela turma, porque entrou depois do teste de 12/11.

**Quebrado ou frágil:**
- os modelos dependem de CDNs externas (jsDelivr, Hugging Face). Se uma delas cair, a página não carrega os modelos;
- não testado em celulares fracos: o C pode faltar memória ou demorar muito. A confirmar;
- nenhum teste automatizado.

## 6. Próximos passos, em ordem

1. Uma mudança pequena no `index.html`:
   - fixar `@huggingface/transformers@3.8.1` nos dois `import`;
   - passar `dtype: "q8"` também para o B (hoje ele usa o padrão da biblioteca, que pode mudar);
   - atualizar todos os textos da seção 5;
   - remover `#pid` e o código morto.
   - Para conferir, repita o teste rápido da seção 4.
2. Testar o C num celular Android e num iPhone e anotar tempo e memória. Se não couber, avisar na página.
3. Rodar um novo teste com pessoas usando A, B e C, com as mesmas 8 tarefas, e acrescentar o resultado ao `REGISTRO.md` (sem apagar o teste de 12/11).
4. Se quiser medir, guardar resultados **só com consentimento explícito** e só no aparelho (exportar um arquivo), nunca num servidor sem avisar.
5. Medir o primeiro uso com o cache limpo (download de ≈ 155 MB do B e de ≈ 204 MB do C).

## 7. Armadilhas conhecidas

- **`pipeline` com o Grounding DINO quebra** (ver a seção 3). Não "simplifique" o código do C de volta para `pipeline`.
- **Funções do Netlify cortam em 10 s; Edge Functions, em ≈ 40 s.** Qualquer modelo na nuvem precisa responder antes disso. Foi o que matou a tentativa com o Gemini.
- **A página do curso é um iframe dentro de outro** (cin.ufpe.br → giordanocabral.com → tendencias-midia-interacao.vercel.app). Ferramentas que leem só HTML veem a página vazia. Há versões `.md` das páginas de material, por exemplo `/materiais/entrega-final.md`.
- **O primeiro uso é lento** (download dos modelos). Não confunda com travamento.
- **`@huggingface/transformers@3` sem versão fixa:** em 10/12/2026 o jsDelivr servia a 3.8.1 (cabeçalho `x-jsd-version`), a mesma testada. Uma 3.x nova entra sozinha e pode quebrar o C.
- **O limite de confiança do C (0,3) é diferente do de B (0,08)** porque as escalas dos modelos são diferentes. Não iguale os dois.
- **Fotos de pessoas:** a divulgação só pode mostrar pessoas que autorizaram. A foto de feira usada nos testes de 09/12 **não** está no repositório e não deve entrar.

## 8. Contas e chaves

| Conta | Para quê | Quem tem acesso |
|---|---|---|
| GitHub `VladeMelo/experimento` | o código | o autor |
| Netlify, site `experimento-12-11` | hospedagem, ligada ao GitHub | o autor |
| Hugging Face e jsDelivr | download público dos modelos, sem conta | qualquer um |

- **Nenhuma chave é necessária** para rodar o projeto. Por isso não há `.env.example`.
- Existiu uma variável `GEMINI_API_KEY` no Netlify, da tentativa abandonada. Ela foi apagada pelo autor em 10/12/2026, junto com a chave no Google AI Studio. Nenhuma ação é necessária.

## 9. Teste do handoff

**O teste:** em 10/12/2026, um agente novo do Claude Code, sem nenhum contexto desta conversa, recebeu só o caminho do repositório e o pedido "Leia o HANDOFF.md, rode o projeto e proponha o próximo passo." A instrução foi não alterar arquivos.

**O que ele conseguiu:**
- Subiu `python -m http.server`, abriu a página no navegador e rodou os três sistemas numa foto de dois gatos:
  - A ("gato"): 2 caixas em 0,3 s;
  - B ("cat"): 3 caixas em 25 s;
  - C ("cat; remote control"): os 2 gatos em 19 s, sem os controles remotos que estavam na foto.
- Conferiu contra o `index.html` os limites (0,08 e 0,3), o dtype `q8`, a chamada direta do C, os nomes das funções e os ids. Tudo bateu.
- **Limite do teste:** os modelos vieram do cache do navegador, então o download do zero não foi medido.

**Onde ele se perdeu, e o que corrigi neste arquivo:**
- O mapa dizia "4 seções", mas são 5. Faltavam o `#pid` sem uso e o código morto.
- "REGISTRO.md, parte 3": o REGISTRO não tem partes numeradas. Agora o texto cita o nome da seção.
- A lista de textos de "dois sistemas" estava incompleta, e uma frase sobre o passo 1 estava confusa. Reescrevi as duas.
- O tempo do C no teste rápido estava vago, e o Safari aparecia no README sem teste. Agora há números, e o Safari está marcado como "a confirmar".
- O "a confirmar" sobre a versão do Transformers.js foi respondido: 3.8.1. O agente apontou que o B não fixa o dtype, e isso entrou nas armadilhas e no próximo passo.
- Não estava claro quem apaga a variável do Gemini. Agora diz que é o autor.
- Esta seção estava vazia.

**O próximo passo que ele propôs:** fixar a versão da biblioteca e o dtype do B, atualizar os textos e tirar o código morto. Isso virou o passo 1 da seção 6.
