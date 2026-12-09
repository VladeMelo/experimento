# Registro do teste: tema 11 (vjmm)

Teste com a turma em 12/11/2026, remoto, pelo Meet, com cerca de 6 a 7 pessoas, entre elas o professor. Cada pessoa usou o experimento no próprio aparelho, a partir do link https://experimento-12-11.netlify.app/. A página não grava os resultados, então este registro vem da minha observação durante o teste e da conversa no final.

**O que eu já esperava e se confirmou** (previsto no README antes do teste): o modelo B errou em oclusão (T5), em descrição relacional (T3) e em pedido ambíguo (T4). Acertou em parte dos casos, mas sem consistência. A turma constatou que pedir em inglês funciona melhor que em português (T7).

## O que a turma fez que eu não esperava

- A maioria das pessoas conseguiu tirar algum resultado interessante do sistema B. Eu esperava mais frustração, por ser um modelo pequeno rodando no navegador.
- O professor testou pedidos que juntam um objeto e um atributo, como "pessoa com camisa verde", em português, numa foto em que havia uma pessoa de camisa verde. O sistema B não marcou a pessoa. <!-- [confirmar: ele tentou em inglês depois? funcionou?] -->
- No começo os testes do professor não batiam com o que ele pedia. Até o fim da sessão os resultados dele melhoraram. <!-- [confirmar: o que ele mudou no jeito de pedir? inglês, frase mais curta, outra foto?] -->
- Em pedidos válidos, o sistema B marcou regiões que não eram o objeto. Com "fruta amarela", por exemplo, marcou várias frutas amarelas e também partes da parede branca. Eu esperava que ele "inventasse" objetos só no T6, quando o objeto não está na foto. Mas isso aconteceu também quando o objeto estava lá.
- Ninguém travou na interface: carregar o modelo, enviar a foto e escolher as tarefas funcionou sem pedir ajuda.
- Na conversa final ninguém levantou uma objeção ou fala específica que eu tenha registrado.

## O que eu mudei por causa disso

- **Acrescentei um terceiro sistema, C, com um modelo multimodal grande (Gemini) rodando na nuvem.** Motivo: o pedido "pessoa com camisa verde" do professor falhou no B, assim como outros pedidos que juntam objeto e atributo. O B é um modelo pequeno, que cabe no navegador. Eu queria saber se o problema é do *vocabulário aberto* em si ou do *tamanho do modelo*. Com C, a mesma foto e o mesmo pedido podem ser comparados entre um modelo pequeno e local e um modelo grande e remoto. <!-- [depois de testar: C achou a pessoa de camisa verde? em português?] -->
- Como C envia a foto ao Google, a página passou a dizer isso de forma explícita, perto do botão e no topo. O README deixou de afirmar que "as fotos não saem do aparelho" para todos os sistemas.

## O que decidi não mudar, e por quê

<!-- RASCUNHO: confirmar se estes motivos são os seus. -->

- **Não substituí o B pelo C.** O B continua lá, igual. Ele é a versão privada e gratuita da tecnologia, e os erros dele são parte do resultado: mostram o que o "vocabulário aberto" entrega hoje com um modelo que cabe no aparelho de cada um.
- **Não subi o limite de confiança do B**, mesmo com a parede branca marcada como "fruta amarela". Esconder as caixas falsas faria o B parecer mais confiável do que é. Ver o erro é o que permite discutir "quem corrige o erro", que é a minha pergunta.
- **Não traduzi automaticamente os pedidos para o inglês.** A diferença entre português e inglês, que a turma percebeu sozinha, é uma evidência de que o "aberto" ainda tem idioma. Traduzir por baixo dos panos apagaria essa evidência.
- **Não mexi na interface nem nas tarefas.** Ninguém travou para usar, então não havia observação que justificasse mudar.

## A pergunta sobre o futuro ficou mais clara, mais confusa ou mudou?

<!-- RASCUNHO: uma linha, a decidir no fim. -->
