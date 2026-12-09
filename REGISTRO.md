# Registro do teste: tema 11 (vjmm)

Teste com a turma em 12/11/2026, remoto, pelo Meet, com cerca de 6 a 7 pessoas, entre elas o professor. Cada pessoa usou o experimento no próprio aparelho, a partir do link https://experimento-12-11.netlify.app/. A página não grava os resultados, então este registro vem da minha observação durante o teste e da conversa no final.

**O que eu já esperava e se confirmou** (previsto no README antes do teste): o modelo B errou em oclusão (T5), em descrição relacional (T3) e em pedido ambíguo (T4). Acertou em parte dos casos, mas sem consistência. A turma constatou que pedir em inglês funciona melhor que em português (T7).

## O que a turma fez que eu não esperava

- A maioria das pessoas conseguiu tirar algum resultado interessante do sistema B. Eu esperava mais frustração, por ser um modelo pequeno rodando no navegador.
- O professor testou pedidos que juntam um objeto e um atributo, como "pessoa com camisa verde", em português, numa foto em que havia uma pessoa de camisa verde. O sistema B não marcou a pessoa.
- No começo os testes do professor não batiam com o que ele pedia. Até o fim da sessão os resultados dele melhoraram.
- Em pedidos válidos, o sistema B marcou regiões que não eram o objeto. Com "fruta amarela", por exemplo, marcou várias frutas amarelas e também partes da parede branca. Eu esperava que ele "inventasse" objetos só no T6, quando o objeto não está na foto. Mas isso aconteceu também quando o objeto estava lá.
- Ninguém travou na interface: carregar o modelo, enviar a foto e escolher as tarefas funcionou sem pedir ajuda.
- Na conversa final ninguém levantou uma objeção ou fala específica que eu tenha registrado.

## O que eu mudei por causa disso

- **Acrescentei um terceiro sistema, C, com um modelo de vocabulário aberto maior: o Grounding DINO**, que também roda no navegador. Motivo: o pedido "pessoa com camisa verde" do professor falhou no B, assim como outros pedidos que juntam objeto e atributo, e o B marcou regiões erradas (a parede branca em "fruta amarela"). O B é um modelo pequeno. Eu queria saber se o problema é do *vocabulário aberto* em si ou do *tamanho do modelo*. O Grounding DINO é uma das referências do meu mapa de futuro, feito para achar objetos a partir de frases. Com ele, a mesma foto e o mesmo pedido podem ser comparados entre um modelo pequeno (B) e um maior (C), os dois no aparelho.
- O que vi ao testar o C depois da mudança, numa foto de feira livre:
  - "person" marcou dez pessoas, incluindo as do fundo da imagem. É um ganho claro em achar coisas nomeadas.
  - "pessoa", na mesma foto, marcou só duas. O português continua bem pior que o inglês.
  - "woman in a pink shirt" marcou a mulher de rosa, mas também a mulher de branco ao lado, com confiança quase igual.
  - "fruit over the metal" (uma melancia em cima da balança) marcou as frutas e a balança separadamente. O modelo achou as palavras, mas não a relação "em cima de".
- O C só é baixado quando a pessoa clica nele (≈ 200 MB) e cada busca leva cerca de 15 segundos. A página avisa isso perto do botão.

## O que decidi não mudar, e por quê

- **Não substituí o B pelo C.** O B continua lá, igual. Os erros dele são parte do resultado: mostram o que o vocabulário aberto entrega hoje com um modelo pequeno. Sem o B, não daria para ver o que o modelo maior melhora e o que não melhora.
- **Não subi o limite de confiança do B**, mesmo com a parede branca marcada como "fruta amarela". Esconder as caixas falsas faria o B parecer mais confiável do que é. Ver o erro é o que permite discutir quem corrige o erro, que é a minha pergunta.
- **Não traduzi automaticamente os pedidos para o inglês.** A diferença entre português e inglês, que a turma percebeu sozinha, é evidência de que o "aberto" ainda tem idioma. Traduzir por baixo dos panos apagaria essa evidência.
- **Não mantive um modelo grande na nuvem.** Antes do Grounding DINO, tentei um modelo multimodal grande (Gemini), chamado por um servidor. No plano gratuito ele levou mais de 30 segundos por pedido e ficou indisponível por excesso de demanda, além de exigir enviar a foto para fora do aparelho. Isso também é um dado sobre o futuro: a capacidade maior hoje depende de servidor, cota e privacidade.
- **Não mexi na interface nem nas tarefas.** Ninguém travou para usar, então não havia observação que justificasse mudar.

## A pergunta sobre o futuro ficou mais clara, mais confusa ou mudou?

Ficou mais clara: um modelo maior ajuda a *achar* o que foi pedido, mas não a *entender* o pedido (relação, atributo, idioma), então, por enquanto, especificar por linguagem desloca o trabalho para quem confere o resultado, em vez de eliminá-lo.
