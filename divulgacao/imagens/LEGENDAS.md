# Legendas das imagens

**Origem das imagens:**
- **Prints:** gerados em 10/12/2026 com o próprio experimento (versão final), rodando num Chrome sem interface, controlado por script pelo Claude Code. As caixas e as porcentagens são as que os modelos marcaram de fato.
- **Fotos de teste:** duas fotos CC0 (domínio público) do Wikimedia Commons, sem pessoas identificáveis.
  - "Cars parked on bicycle lanes in Shibuya-ku": uma rua de Tóquio.
  - "Cat and dog in a village in Georgia": um cão e um gato, à noite.
- **Esquemas (01, 02 e 17):** feitos em HTML pelo Claude Code e convertidos em imagem com o Chrome. Nenhuma imagem foi gerada por IA de imagem.

**Tempos e porcentagens:** os tempos são de um notebook comum (Windows, Chrome). A porcentagem em cada caixa é a confiança do modelo, não a chance de acerto.

| Arquivo | O que mostra | De onde vem |
|---|---|---|
| `01-como-funciona.png` | Esquema: a mesma foto e o mesmo pedido vão para A, B e C, que marcam caixas na foto. | esquema em HTML |
| `02-as-8-tarefas.png` | As 8 tarefas do experimento, em linguagem simples. | esquema em HTML |
| `03-rua-A-carro.png` | A, classe "carro": 6 carros em 0,4 s. | print; foto da rua de Tóquio |
| `04-rua-B-van-branca.png` | B, pedido "white van": 10 caixas, espalhadas por vários carros, com baixa confiança. | print; mesma foto |
| `05-rua-C-van-branca.png` | C, pedido "white van": 1 caixa, na van **prateada** estacionada, e não na van branca no meio da rua. | print; mesma foto |
| `06-rua-B-caminhao-azul.png` | B, pedido "blue truck": 10 caixas espalhadas. | print; mesma foto |
| `07-rua-C-caminhao-azul.png` | C, pedido "blue truck": acertou o caminhão azul (67%) e marcou também um carro escuro como "blue" (34%). | print; mesma foto |
| `08-rua-C-algo-para-sentar.png` | C, pedido vago "something to sit on": marcou uma van (31%), em 48 s. | print; mesma foto |
| `09-caogato-A-cachorro.png` | A, classe "cachorro": acertou (98%) em 0,2 s. | print; foto do cão e do gato |
| `10-caogato-C-dog.png` | C, pedido "dog": acertou (95%). | print; mesma foto |
| `11-caogato-C-cachorro-pt.png` | C, o mesmo pedido em português, "cachorro": marcou o cachorro (49%) **e o gato** (36%). | print; mesma foto |
| `12-caogato-A-gato.png` | A, classe "gato", com o gato preto no escuro: não marcou nada. | print; mesma foto |
| `13-caogato-B-gato-preto.png` | B, pedido "black cat": duas caixas no gato (37% e uma menor) e uma no cachorro (12%). | print; mesma foto |
| `14-caogato-C-gato-preto.png` | C, pedido "black cat": marcou **só o cachorro** (58%) e não o gato. | print; mesma foto |
| `15-caogato-B-abster.png` | B, pedido de algo que não está na foto, "bicycle": não marcou nada. É o comportamento certo. | print; mesma foto |
| `16-caogato-C-abster.png` | C, o mesmo pedido "bicycle": também não marcou nada. | print; mesma foto |
| `17-resumo-acertos-e-erros.png` | Tabela-resumo: o que A, B e C acertaram e erraram nesses pedidos, e o tempo de cada um. | esquema em HTML, com os números destes prints |

**A capa** (`../capa.png`, 1920 × 1000) junta os prints 14, 05 e 07 com o título do experimento. Foi montada em HTML pelo Claude Code.

**Por que não há fotos com pessoas:** os testes também usaram um cartão-postal antigo de domínio público, com pessoas numa barraca de frutas. Ele foi deixado de fora, porque a regra da divulgação é que só aparecem pessoas que autorizaram.
