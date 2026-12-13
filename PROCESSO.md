# Processo: como fiz, passo a passo

Experimento "Lista fechada × pedido aberto", tema 11 (visão de vocabulário aberto), CIN0055 2026.2. Autor: vjmm.

Este arquivo conta o caminho do começo ao fim. Cada etapa aponta para a prova: um commit, um arquivo ou uma conversa da pasta [`conversas/`](conversas/).

**Sobre o histórico do git:** o projeto nasceu fora do git. O código foi feito numa pasta local e enviado ao GitHub de uma vez só em 11/11/2026, no commit `98fc781` ("Add Files"). Os commits seguintes, de 09/12/2026, são o trabalho depois do teste com a turma.

**Sobre as conversas:**
- As conversas do OpenCode (setembro e outubro) e do Claude Code (dezembro) foram exportadas e estão em `conversas/`.
- O brainstorming de ideias (etapa 2) e a primeira versão da página (etapa 3) **não têm conversa guardada**. O `IDEIAS.md` diz que as ideias saíram "com um assistente de IA (Claude)", mas não há outra conversa com o Claude além da de dezembro. Essas duas etapas só têm como prova o resultado no repositório.

---

## Etapa 0. A skill de futurização (setembro de 2026, movimento 2)

- **O que eu queria:** fazer a atividade da skill de futurização: SKILL.md, ESTUDO.md, TESTE.md e DUVIDAS.md.
- **O que pedi à IA, e a qual:** no OpenCode, com um modelo gratuito (`muse-spark-1.3-contributor-free`), colei o enunciado e pedi que fizesse a atividade e me perguntasse as dúvidas ([conversa de 09/09](conversas/2026-09-09-opencode-skill-futurizacao.md)).
- **O que ela produziu:** um questionário de 10 perguntas e uma primeira versão dos arquivos, numa pasta de rascunho.
- **O que aceitei:** quase tudo foi delegado. Respondi "escolha o que achar melhor" na maioria das perguntas.
- **O que recusei ou mudei:** nada, nessa conversa. Era uma tentativa inicial. A skill que entreguei foi refeita em 12/10 (etapa 1).
- **Prova:** só a conversa. Os arquivos ficaram fora deste repositório.

## Etapa 1. Tema, documento de tendência, skill e apresentação (12 e 13/10/2026)

- **O que eu queria:** saber o que precisava entregar e entregar o documento de tendência do tema 11 até 12/10 às 23h59, mais a apresentação de 13/10.
- **O que pedi à IA, e a qual:** no OpenCode, com o modelo `gpt-6-luna` ([conversa de 12–13/10](conversas/2026-10-12-opencode-tema-documento-apresentacao.md)), pedi:
  - que lesse a página do curso e me dissesse o que fazer;
  - que lesse o histórico do grupo de WhatsApp da turma, para achar orientações do professor;
  - que montasse o documento, a skill e o roteiro da apresentação.
- **O que ela produziu:**
  - o documento de tendência "visão de vocabulário aberto" (mapa de futuro, horizonte 2031);
  - a skill `futurizacao-vjmm` (SKILL, ESTUDO, TESTE, DUVIDAS);
  - uma descrição dos slides e a minha fala em cada slide.
- **O que aceitei, e por quê:** a estrutura do mapa (disrupções-raiz, efeitos de segunda e terceira ordem) e a proposta de experimento da seção 10 do mapa, que virou a pergunta deste projeto.
- **O que recusei ou mudei, e por quê:**
  - Pedi que a IA tirasse do texto as partes que falavam de a skill ter sido feita com atraso ou sem a validação do professor. Eram justificativas, não conteúdo.
  - Pedi também dois arquivos separados para a apresentação (descrição dos slides e fala), com no máximo 10 slides.
- **Como conferi:** a IA comparou o plano com as mensagens do professor no grupo. Eu li os arquivos antes de entregar.
- **Onde travei:** a página do curso mostra pouco conteúdo para leitores automáticos (é um iframe dentro de outro). A IA acabou se apoiando no histórico do grupo.
- **Prova:** a conversa. Os arquivos do movimento 2 ficaram fora deste repositório. O documento foi entregue em 12/10 e apresentado em 13/10, segundo o registro na página do curso.

## Etapa 2. Ideias para o experimento (outubro e novembro de 2026)

- **O que eu queria:** três ideias de experimento que saíssem do meu mapa.
- **O que pedi à IA, e a qual:** a um assistente de IA (o `IDEIAS.md` diz "Claude"), a partir do texto do mapa e da página do tema. Não há conversa guardada.
- **O que ela produziu:** 9 ideias candidatas, cruzando as três disrupções-raiz com as cinco perguntas do confronto. Seis foram descartadas, e as três que ficaram estão em [`IDEIAS.md`](IDEIAS.md).
- **O que aceitei, e por quê:** a ideia 1, "Lista fechada × pedido aberto". Ela é a mais ligada à seção 10 do mapa e roda em qualquer celular, sem servidor.
- **O que recusei, e por quê:** as seis descartadas estão no `IDEIAS.md`, cada uma com o motivo. Exemplos: um teste com pessoa com deficiência visual, que não pode ser simulado; e o SAM 2, pesado demais para o celular.
- **Prova:** [`IDEIAS.md`](IDEIAS.md), commit `98fc781`. A conversa não foi exportada.

## Etapa 3. A primeira versão do experimento (até 11/11/2026)

- **O que eu queria:** uma página única onde a pessoa tira uma foto e pede a mesma coisa a um detector de classes fixas (A) e a um de vocabulário aberto (B), com 8 tarefas curtas.
- **O que pedi à IA, e a qual:** não há conversa guardada desta etapa.
- **O que ela produziu:**
  - [`index.html`](index.html): COCO-SSD como A e OWLv2 como B, os dois rodando no navegador com TensorFlow.js e Transformers.js;
  - o [`README.md`](README.md) com as previsões;
  - um esqueleto do `REGISTRO.md`.
- **O que aceitei, e por quê:**
  - Rodar tudo no navegador. Assim, não preciso de servidor, nem de chave, nem de enviar fotos para fora do aparelho.
  - As 8 tarefas, que saem direto das perguntas do mapa.
- **Como conferi:** usei a página publicada no Netlify (https://experimento-12-11.netlify.app/) antes do teste.
- **Prova:** commit `98fc781` (11/11/2026, 23h56), um envio único.

## Etapa 4. Teste com a turma (12/11/2026)

- **O que eu queria:** ver como a turma usa o experimento.
- **O que aconteceu:** teste remoto pelo Meet, com cerca de 6 a 7 pessoas, incluindo o professor. Cada pessoa usou o próprio aparelho.
- **Como registrei:** a página não grava resultados, por decisão de privacidade. O registro vem da minha observação e da conversa no fim. Não há gravação nem conversa com IA dessa etapa.
- **Prova:** [`REGISTRO.md`](REGISTRO.md), escrito depois, a partir do meu relato.

## Etapa 5. Retomar o projeto e escrever o REGISTRO (09/12/2026)

- **O que eu queria:** entender o que faltava para a entrega final e escrever o `REGISTRO.md`.
- **O que pedi à IA, e a qual:** ao Claude Code (Claude Opus, app desktop), pedi que lesse a página do curso com o meu login (vjmm) e me desse uma visão geral ([conversa de 09–10/12](conversas/2026-12-09-claude-code-entrega-final.md), início).
- **O que ela produziu:**
  - um resumo do que eu já tinha entregado e do que faltava;
  - a descoberta de que o código estava no GitHub mas não na minha pasta local;
  - um roteiro de perguntas sobre o teste.
- **O que aceitei:** respondi às perguntas, e a IA escreveu o `REGISTRO.md` com as minhas observações: a "pessoa com camisa verde" do professor, inglês melhor que português, "fruta amarela" marcando a parede branca, ninguém travou na interface.
- **O que recusei, e por quê:** a IA sugeriu duas mudanças, e recusei as duas.
  - Subir o limite de confiança padrão do B. Isso esconderia os erros, que são o resultado do experimento.
  - Traduzir os pedidos para o inglês por baixo dos panos. Isso apagaria a diferença entre os idiomas, que a turma percebeu sozinha.
  - As duas recusas viraram a seção "O que decidi não mudar" do `REGISTRO.md`.
- **Como conferi:** li o REGISTRO e corrigi o que a IA tinha entendido errado do meu relato. O professor não "pediu algo que não funcionou": ele foi testando, e os resultados melhoraram até o fim.

## Etapa 6. Tentativa com um modelo grande na nuvem: Gemini (09/12/2026)

- **O que eu queria:** um sistema mais forte que o B, gratuito e sem treinar modelo.
- **O que pedi à IA:** que acrescentasse um sistema C com o Gemini (API gratuita do Google), chamado por uma função no Netlify, deixando tudo pronto para eu colocar a chave depois.
- **O que ela produziu:** o painel C no `index.html` e uma função do Netlify que guarda a chave do lado do servidor (commit `d2e8c03`).
- **Onde travei:** três erros seguidos, cada um com uma correção:

  | Erro | Causa | Correção |
  |---|---|---|
  | 503 | a chave estava no Netlify, mas faltava um novo deploy | fazer o deploy |
  | 504 | a função comum do Netlify corta em 10 s | mover para Edge Function (`498781a`) |
  | 500 | o Gemini levou mais de 30 s e respondeu "high demand" | menos raciocínio, modelo reserva e corte antes do limite (`e0557d6`, `fae78d7`) |

  Mesmo assim, o teste com a foto da feira passou do limite (cerca de 34 s).
- **O que a IA recusou, e eu insisti:** colei a minha chave do Gemini no chat e pedi que a IA testasse localmente com ela, "obrigatoriamente". A IA recusou usar a chave e recomendou que eu a apagasse e criasse outra. Acabei não insistindo nesse caminho.
- **O que eu recusei:** a IA propôs um servidor local de teste, com `.gitignore` e `.env.example`. Recusei e preferi testar direto no deploy. Hoje vejo que isso deixou cada tentativa mais lenta.
- **Como saí:** desisti do Gemini. Pedi outra opção que não dependesse de servidor.
- **Prova:** commits `d2e8c03` a `fae78d7`; a conversa de 09/12, das 15h40 às 19h25 (horário de Brasília; no arquivo exportado as horas estão em UTC, 3 horas a mais).

## Etapa 7. Grounding DINO no navegador (09/12/2026)

- **O que eu queria:** um modelo de vocabulário aberto maior que o OWLv2, rodando no aparelho, para comparar com o B.
- **O que pedi à IA:** que acrescentasse o Grounding DINO e testasse localmente.
- **O que ela produziu:** um painel novo com `onnx-community/grounding-dino-tiny-ONNX` via Transformers.js, baixado só quando a pessoa clica no botão (cerca de 200 MB).
- **Onde travou:** o caminho mais simples da biblioteca (`pipeline`) dava erro ("Gather indices out of bounds") com todos os formatos do modelo. A IA trocou por uma chamada direta ao processador e ao modelo, e funcionou na versão 3.8 da biblioteca.
- **Como conferi:** a IA abriu a página num navegador local e testou com uma foto de feira livre:

  | Pedido | Resultado | Tempo |
  |---|---|---|
  | "person" | 10 pessoas | cerca de 15 s |
  | "pessoa" | 2 | |
  | "woman in a pink shirt" | a mulher de rosa (38%) e a de branco (35%) | |

  Eu também testei "fruit over the metal". O modelo marcou as frutas e a balança separadamente, não a fruta *em cima* do metal. Perguntei se era para ele se comportar assim. A explicação foi que o Grounding DINO acha as palavras da frase, mas não entende a relação entre elas. Esse resultado entrou no REGISTRO.
- **O que decidi:** gostei do Grounding DINO e pedi para remover tudo do Gemini. O Grounding DINO passou a ser o sistema C. A tentativa com o Gemini ficou registrada em uma linha no REGISTRO (seção "O que decidi não mudar").
- **Prova:** commit `744f3b5` ("Remove o Gemini; Grounding DINO vira o sistema C; REGISTRO completo"). O Grounding DINO não tem commit próprio: ele entrou junto com a remoção do Gemini.

## Etapa 8. Apresentação e entrega final (10/12/2026)

- **O que eu queria:** apresentar e montar tudo o que a página da entrega final pede.
- **Apresentação final (10/12):** apresentei sem slides, mostrando o experimento funcionando. A pasta [`apresentacao/`](apresentacao/) tem uma sequência de prints do que mostrei.
- **O que pedi à IA:** ao mesmo Claude Code, pedi que lesse o recado e a página da entrega final, me perguntasse as dúvidas e preparasse tudo.
- **O que ela produziu:**
  - a exportação das conversas, sem chaves, e-mails e nomes de colegas;
  - os prints, rodando o experimento num Chrome automatizado;
  - este `PROCESSO.md`, o `RELATORIO-COMPLETO.md`, o `HANDOFF.md` e a pasta `divulgacao/`.
- **O que decidi:**
  - **A foto da feira usada nos testes não entra na divulgação.** Ela tem várias pessoas, e não sei de onde veio. Para a divulgação, a IA usou fotos de domínio público ou CC0 do Wikimedia Commons, listadas em [`divulgacao/imagens/LEGENDAS.md`](divulgacao/imagens/LEGENDAS.md).
  - O texto de divulgação é assinado com o meu nome.
  - Os testes também usaram um cartão-postal antigo de domínio público, com pessoas. Ele ficou fora da divulgação, porque só podem aparecer pessoas que autorizaram.
- **Como conferi:** procurei chaves e e-mails em todos os arquivos (ver "O que não foi para a IA") e rodei os três sistemas de novo nos prints.

---

## Ferramentas e custo

| Ferramenta | Modelo | Para quê | Custo |
|---|---|---|---|
| OpenCode | `muse-spark-1.3-contributor-free` (gratuito) | skill, tentativa de setembro | R$ 0 |
| OpenCode | `gpt-6-luna` | documento, skill e roteiro de outubro | o OpenCode registra custo 0; não confirmei se isso vem de uma assinatura |
| Claude Code (app desktop) | Claude Opus | REGISTRO, Gemini, Grounding DINO, entrega final | dentro do Claude Pro |
| API do Gemini | plano gratuito do Google AI Studio | tentativa do sistema C, abandonada | R$ 0 |
| Netlify | plano gratuito | hospedagem e deploy automático pelo GitHub | R$ 0 |
| Modelos | COCO-SSD, OWLv2, Grounding DINO | baixados pelo navegador | R$ 0 |

- **Gasto com o projeto:** a assinatura do Claude Pro (US$ 20 por mês), que eu já usava para outras coisas.
- **Cota:** a API do Gemini não chegou a acabar, mas ficou sobrecarregada ("high demand") e lenta demais para o limite do Netlify. No Claude Code a conversa ficou longa e foi resumida automaticamente duas vezes. Não lembro se bati no limite de uso do Claude Pro.

## O que não foi para a IA

- **Dados de quem testou:** não existem. A página não grava resultados, e o REGISTRO não cita ninguém pelo nome além do professor.
- **Fotos:** as fotos das pessoas da turma ficaram nos aparelhos delas. A foto de feira usada nos testes de 09/12 foi enviada ao Claude Code e, durante a tentativa com o Gemini, ao servidor do Google.
- **O que mandei e não devia:**
  - **Colei a minha chave da API do Gemini no chat do Claude Code.** A IA não usou a chave e recomendou apagá-la. A chave foi removida das conversas exportadas e não está em nenhum arquivo do repositório. Depois apaguei a chave no Google AI Studio e a variável `GEMINI_API_KEY` no Netlify.
  - **Mandei o histórico do grupo de WhatsApp da turma ao OpenCode** em outubro, com nomes e mensagens de colegas, para achar orientações do professor. Na exportação, o conteúdo dessa leitura foi omitido.
- **Login:** dei à IA o meu login do curso (vjmm), que não tem senha. Nenhuma senha foi enviada.
- **Na exportação:** troquei o meu e-mail, os nomes de colegas e as páginas logadas do curso por marcações como `[e-mail removido]`.

## Desafios

- **O mais difícil:** fazer um modelo grande funcionar de graça e dentro dos limites de uma hospedagem gratuita. O Gemini passou dos 30 s e esbarrou em sobrecarga. Gastei uma tarde nisso antes de mudar de caminho.
- **O que eu faria diferente:**
  - Começaria o projeto já no git, com commits pequenos, em vez de um envio único.
  - Aceitaria o servidor local de teste. Testar cada mudança só pelo deploy deixou o ciclo lento.
  - Faria o registro do teste no mesmo dia (12/11), não quase um mês depois. Sem anotações, o REGISTRO dependeu da minha memória.
  - Não colaria uma chave de API no chat.

## O que ainda não sei sobre o projeto

- **O C é melhor que o B na maioria das tarefas?** Não sei. O C nunca foi testado pela turma: ele entrou depois do teste. Os números do C vêm de poucas fotos testadas por mim e pela IA.
- **Quanto os resultados dependem do aparelho?** Não testei em celulares fracos. Não sei quanto tempo o C leva num celular, nem se os 200 MB cabem na memória de todos.
- **Por que o `pipeline` do Transformers.js quebra com o Grounding DINO?** Não entendi. Contornamos o problema sem descobrir a causa.
- **Quanto confio na resposta à pergunta?** Moderadamente. A conclusão ("um modelo maior ajuda a achar, mas não a entender") é coerente com o que a turma viu no B e com o que vi no C. Mas o grupo foi pequeno (6 a 7 pessoas), sem medição, e a página não guarda os resultados. É uma pista, não uma prova.
