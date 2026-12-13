# Lista fechada × pedido aberto

Experimento do movimento 3 de CIN0055 (Tendências em Mídia e Interação, CIn/UFPE, 2026.2).
Tema 11: **Máquinas que veem qualquer coisa: visão de vocabulário aberto**. Autor: vjmm.

**Abrir o experimento:** https://experimento-12-11.netlify.app/

## O que é

Uma página web onde você tira (ou cola) uma foto e pede a mesma coisa a três sistemas de visão. O **A (classes fixas, COCO-SSD)** só reconhece 80 categorias pré-definidas. O **B (vocabulário aberto, OWLv2)** recebe uma descrição em texto livre, como "crachá azul" ou "o copo da esquerda", e roda no próprio aparelho. O **C (vocabulário aberto, Grounding DINO)** é um modelo maior, feito para achar objetos a partir de frases, e também roda no próprio aparelho. Os três marcam na foto onde acharam o objeto. São oito tarefas curtas que testam os limites de cada um: objeto da lista, fora da lista, descrição relacional, pedido ambíguo, oclusão, caso em que deveria se abster, português × inglês e livre.

O sistema C foi acrescentado depois do teste com a turma (ver `REGISTRO.md`).

## A pergunta sobre o futuro

> Especificar por linguagem realmente torna a percepção visual acessível a mais pessoas e reduz o custo de preparar categorias, ou apenas desloca o trabalho para corrigir erros menos previsíveis?

Ela vem da seção 10 do meu mapa de futuro (horizonte 2031).

## A tecnologia emergente, e por que não dá com tecnologia madura

**Detecção de vocabulário aberto**: o OWLv2 (Google, sucessor do OWL-ViT, que adapta o CLIP para detecção) localiza na imagem o que foi *descrito em texto*, sem ter sido treinado para aquela categoria. Com tecnologia madura (o sistema A), só se acha o que alguém colocou numa lista fechada: "crachá" ou "o copo mais perto da câmera" não têm como ser pedidos. O A está no experimento como **linha de base** para a comparação.

O **Grounding DINO** (sistema C) é da mesma família: localiza objetos a partir de frases ("grounding"), com um modelo maior que o OWLv2. Ele permite perguntar se um modelo mais capaz elimina os erros do vocabulário aberto ou só reduz parte deles.

Os três modelos são baixados do Hugging Face / CDN e rodam no navegador de cada pessoa, sem servidor e sem API. As fotos não saem do aparelho.

## Como usar

1. Abra o link num navegador recente (Chrome, Edge ou Safari), de preferência com Wi-Fi. Na primeira vez, o modelo B leva de 1 a 2 minutos para baixar.
2. Espere aparecer "os dois modelos estão prontos ✓".
3. Escolha uma tarefa (T1 a T8) e leia o que ela pede.
4. Coloque uma foto: **Abrir câmera → Tirar foto**, **Enviar imagem**, ou cole com **Ctrl+V**.
5. Em **A**, escolha a classe mais próxima e clique em *Procurar com A*. Em **B**, escreva o pedido e clique em *Procurar com B*. Em **C**, escreva o pedido (ou use *Usar o mesmo pedido de B*) e clique em *Procurar com C*; na primeira vez o modelo C (≈ 200 MB) é baixado, e cada busca leva alguns segundos.
6. Compare onde cada um marcou e passe para a próxima tarefa.

Não fotografe rostos de outras pessoas nem documentos reais.

## O que eu espero que aconteça

(Escrito antes do teste com a turma, quando só existiam A e B.)

- **T1** (objeto da lista): A acerta, rápido. B também acerta, mas demora mais.
- **T2** (fora da lista): A não tem como pedir; B acha. É o ganho de acesso.
- **T3** (relacional) e **T4** (ambíguo): B aceita a frase, mas muitas vezes marca o objeto errado ou todos os parecidos. A interface promete mais do que o modelo entende.
- **T6** (abstenção): B às vezes "inventa" algo parecido em vez de não marcar nada.
- **T7**: B funciona pior em português do que em inglês. O "aberto" ainda tem idioma.
- B é bem mais lento que A: a flexibilidade custa processamento, como o meu mapa previa (custo e latência).

O que mudaria o meu mapa: se B não trouxer ganho claro em T2, ou se os erros de B passarem despercebidos para quem usa.

## Rodar na sua máquina

Não há instalação nem build. Sirva a pasta por HTTP. Abrir o arquivo direto não libera a câmera.

```
npx serve .
```

ou

```
python -m http.server 8000
```

Depois abra o endereço indicado (por exemplo, `http://localhost:8000`) no Chrome ou no Edge. É preciso internet no primeiro uso, porque os modelos são baixados do Hugging Face e do jsDelivr. Nenhuma chave de API é necessária.

## Arquivos

- `index.html`: o experimento (uma página, sem build).
- `IDEIAS.md`: o brainstorming e as três ideias (passo 1).
- `REGISTRO.md`: o registro do teste com a turma (passo 3).
- `PROCESSO.md`: como fiz, passo a passo, com o que pedi à IA, o que aceitei e o que recusei.
- `RELATORIO-COMPLETO.md`: o relatório completo do projeto, escrito pela IA, com as minhas correções no fim.
- `HANDOFF.md` (e `AGENTS.md`): o que outra IA precisa para continuar o projeto.
- `conversas/`: as conversas com IA, exportadas sem chaves nem dados pessoais.
- `apresentacao/`: prints das apresentações (apresentei sem slides).
- `divulgacao/`: texto para o grande público, capa e imagens.

## Créditos técnicos

- COCO-SSD: TensorFlow.js models.
- OWLv2 (Minderer et al., NeurIPS 2023): `Xenova/owlv2-base-patch16-ensemble`, via Transformers.js (Hugging Face).
- Grounding DINO tiny (Liu et al., 2023): `onnx-community/grounding-dino-tiny-ONNX`, via Transformers.js.
