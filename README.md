# Lista fechada × pedido aberto

Experimento do movimento 3 de CIN0055 (Tendências em Mídia e Interação, CIn/UFPE, 2026.2).
Tema 11: **Máquinas que veem qualquer coisa: visão de vocabulário aberto**. Autor: vjmm.

**Abrir o experimento:** https://experimento-12-11.netlify.app/

## O que é

Uma página web onde você tira (ou cola) uma foto e pede a mesma coisa a três sistemas de visão. O **A (classes fixas, COCO-SSD)** só reconhece 80 categorias pré-definidas. O **B (vocabulário aberto, OWLv2)** recebe uma descrição em texto livre, como "crachá azul" ou "o copo da esquerda", e roda no próprio aparelho. O **C (vocabulário aberto na nuvem, Gemini)** recebe o mesmo tipo de pedido, mas quem responde é um modelo multimodal grande, num servidor do Google. Os três marcam na foto onde acharam o objeto.

O sistema C foi acrescentado depois do teste com a turma (ver `REGISTRO.md`). São oito tarefas curtas que testam os limites de cada um: objeto da lista, fora da lista, descrição relacional, pedido ambíguo, oclusão, caso em que deveria se abster, português × inglês e livre.

## A pergunta sobre o futuro

> Especificar por linguagem realmente torna a percepção visual acessível a mais pessoas e reduz o custo de preparar categorias, ou apenas desloca o trabalho para corrigir erros menos previsíveis?

Ela vem da seção 10 do meu mapa de futuro (horizonte 2031).

## A tecnologia emergente, e por que não dá com tecnologia madura

**Detecção de vocabulário aberto**: o OWLv2 (Google, sucessor do OWL-ViT, que adapta o CLIP para detecção) localiza na imagem o que foi *descrito em texto*, sem ter sido treinado para aquela categoria. Com tecnologia madura (o sistema A), só se acha o que alguém colocou numa lista fechada: "crachá" ou "o copo mais perto da câmera" não têm como ser pedidos. O A está no experimento como **linha de base** para a comparação.

A e B são baixados do Hugging Face / CDN e rodam no navegador de cada pessoa, sem servidor e sem API: para eles, as fotos não saem do aparelho. **C é a exceção:** ao clicar em *Procurar com C*, a foto é enviada à API do Gemini, por uma função do Netlify que guarda a chave. É a mesma tecnologia emergente (detecção a partir de linguagem), em outra escala e com outro custo de privacidade.

## Como usar

1. Abra o link num navegador recente (Chrome, Edge ou Safari), de preferência com Wi-Fi. Na primeira vez, o modelo B leva de 1 a 2 minutos para baixar.
2. Espere aparecer "os dois modelos estão prontos ✓".
3. Escolha uma tarefa (T1 a T8) e leia o que ela pede.
4. Coloque uma foto: **Abrir câmera → Tirar foto**, **Enviar imagem**, ou cole com **Ctrl+V**.
5. Em **A**, escolha a classe mais próxima e clique em *Procurar com A*. Em **B**, escreva o pedido e clique em *Procurar com B*. Em **C**, escreva o pedido (ou use *Usar o mesmo pedido de B*) e clique em *Procurar com C*.
6. Compare onde cada um marcou e passe para a próxima tarefa.

Não fotografe rostos de outras pessoas nem documentos reais.

## O que eu espero que aconteça

- **T1** (objeto da lista): A acerta, rápido. B também acerta, mas demora mais.
- **T2** (fora da lista): A não tem como pedir; B acha. É o ganho de acesso.
- **T3** (relacional) e **T4** (ambíguo): B aceita a frase, mas muitas vezes marca o objeto errado ou todos os parecidos. A interface promete mais do que o modelo entende.
- **T6** (abstenção): B às vezes "inventa" algo parecido em vez de não marcar nada.
- **T7**: B funciona pior em português do que em inglês. O "aberto" ainda tem idioma.
- B é bem mais lento que A: a flexibilidade custa processamento, como o meu mapa previa (custo e latência).

O que mudaria o meu mapa: se B não trouxer ganho claro em T2, ou se os erros de B passarem despercebidos para quem usa.

## Arquivos

- `index.html`: o experimento (uma página, sem build).
- `netlify/edge-functions/gemini.js`: a função (Edge Function do Netlify) que chama o Gemini para o sistema C.
- `IDEIAS.md`: o brainstorming e as três ideias (passo 1).
- `REGISTRO.md`: o registro do teste com a turma (passo 3).

## Publicar (para quem quiser rodar a própria cópia)

A e B funcionam em qualquer hospedagem estática. C precisa de uma Edge Function do Netlify:

1. Publique esta pasta no Netlify ligando o site a este repositório (Netlify → *Add new site* → *Import from Git*). Arrastar a pasta para o Netlify Drop **não** publica a função.
2. Crie uma chave gratuita no Google AI Studio.
3. No Netlify, em *Site configuration → Environment variables*, crie `GEMINI_API_KEY` com a chave. Opcional: `GEMINI_MODEL` para trocar o modelo (padrão: `gemini-flash-latest`) e `GEMINI_MODEL_RESERVA` para o modelo usado quando o principal está sobrecarregado (padrão: `gemini-flash-lite-latest`).
4. Refaça o deploy. Sem a chave, A e B funcionam normalmente e C avisa que não está configurado.

## Créditos técnicos

- COCO-SSD: TensorFlow.js models.
- OWLv2 (Minderer et al., NeurIPS 2023): `Xenova/owlv2-base-patch16-ensemble`, via Transformers.js (Hugging Face).
- Gemini (Google), via Gemini API, com caixas no formato `box_2d` normalizado de 0 a 1000.
