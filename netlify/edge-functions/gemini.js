// Sistema C: detecção por descrição usando o Gemini (Google), via Edge Function do Netlify.
// Edge Function porque a função comum do plano gratuito corta em 10 s, e o Gemini às vezes demora mais.
// A chave fica só no Netlify (variável de ambiente GEMINI_API_KEY), nunca no index.html.
// Opcional: GEMINI_MODEL para trocar o modelo (padrão: gemini-flash-latest).

const MAX_IMAGE_CHARS = 4_000_000; // ~3 MB de imagem em base64
const MAX_PROMPT = 200;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json; charset=utf-8" } });

function instrucao(pedido) {
  return [
    "Você é um sistema de detecção de objetos.",
    `Encontre na imagem todas as regiões que correspondem a este pedido: "${pedido}".`,
    "Responda só com uma lista JSON. Cada item deve ter:",
    '- "box_2d": [ymin, xmin, ymax, xmax], com coordenadas inteiras normalizadas de 0 a 1000;',
    '- "label": uma descrição curta, em português, do que foi encontrado.',
    "Se nada na imagem corresponder ao pedido, responda exatamente [].",
    "Não marque regiões que não correspondem ao pedido. No máximo 10 itens.",
  ].join("\n");
}

export default async (req) => {
  if (req.method !== "POST") return json({ error: "Use POST." }, 405);

  const key = Netlify.env.get("GEMINI_API_KEY");
  if (!key) return json({ error: "O sistema C ainda não está configurado: falta a chave GEMINI_API_KEY no Netlify." }, 503);

  let body;
  try { body = await req.json(); } catch { return json({ error: "Corpo da requisição inválido." }, 400); }

  const pedido = String(body?.prompt || "").trim().slice(0, MAX_PROMPT);
  const image = String(body?.image || "");
  const m = image.match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/);
  if (!pedido) return json({ error: "Escreva o que você quer achar." }, 400);
  if (!m) return json({ error: "Imagem inválida." }, 400);
  if (image.length > MAX_IMAGE_CHARS) return json({ error: "Imagem grande demais." }, 413);

  // Modelo principal e reserva (usada quando o principal está sobrecarregado ou lento demais).
  const modelos = [...new Set([Netlify.env.get("GEMINI_MODEL") || "gemini-flash-latest", Netlify.env.get("GEMINI_MODEL_RESERVA") || "gemini-flash-lite-latest"])];
  // Pouco "raciocínio" deixa a resposta bem mais rápida. Cada família de modelo aceita um formato diferente;
  // se o modelo recusar um formato, tentamos o próximo (o último é sem configuração nenhuma).
  const pensamentos = [{ thinkingLevel: "low" }, { thinkingBudget: 0 }, null];
  const inicio = Date.now(), PRAZO = 33_000; // a Edge Function do Netlify corta perto de 40 s

  let data = null, model = null, ultimoErro = "", status = 502;
  tentativas:
  for (const mod of modelos) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(mod)}:generateContent`;
    for (const thinkingConfig of pensamentos) {
      const resta = PRAZO - (Date.now() - inicio);
      if (resta < 3000) { ultimoErro = "o Gemini demorou demais para responder. Tente de novo."; status = 504; break tentativas; }
      // O modelo principal tem no máximo 14 s; assim sempre sobra tempo para a reserva.
      const temReserva = mod !== modelos[modelos.length - 1];
      const limite = temReserva ? Math.min(resta, 14_000) : resta;
      const generationConfig = { responseMimeType: "application/json", temperature: 0.2 };
      if (thinkingConfig) generationConfig.thinkingConfig = thinkingConfig;
      let r;
      try {
        r = await fetch(url, {
          method: "POST",
          signal: AbortSignal.timeout(limite),
          headers: { "Content-Type": "application/json", "x-goog-api-key": key },
          body: JSON.stringify({
            contents: [{ parts: [{ inline_data: { mime_type: m[1], data: m[2] } }, { text: instrucao(pedido) }] }],
            generationConfig,
          }),
        });
      } catch (e) {
        const demorou = e?.name === "TimeoutError" || e?.name === "AbortError";
        ultimoErro = demorou ? "o Gemini demorou demais para responder. Tente de novo." : "Não consegui falar com o Gemini: " + (e.message || e);
        status = demorou ? 504 : 502;
        if (demorou && temReserva) continue tentativas; // principal lento demais: tenta a reserva
        break tentativas;
      }
      const d = await r.json().catch(() => null);
      if (r.ok) { data = d; model = mod; break tentativas; }
      const msg = d?.error?.message || `erro ${r.status}`;
      if (r.status === 400 && /thinking/i.test(msg)) continue;          // formato de raciocínio não aceito: tenta o próximo
      if (r.status === 503 || r.status === 429 || r.status === 404) {   // sobrecarregado, sem cota ou modelo inexistente: vai para a reserva
        ultimoErro = r.status === 429 ? "Limite gratuito do Gemini atingido. Espere um pouco e tente de novo. " + msg
                   : r.status === 503 ? "O Gemini está sobrecarregado agora. Tente de novo em instantes."
                   : "Modelo não encontrado: " + mod;
        status = r.status === 429 ? 429 : 503;
        continue tentativas;
      }
      ultimoErro = "O Gemini recusou o pedido: " + msg;
      break tentativas;
    }
  }
  if (!data) return json({ error: ultimoErro || "O Gemini não respondeu." }, status);

  const texto = (data?.candidates?.[0]?.content?.parts || []).map(p => p.text || "").join("").trim();
  let itens;
  try {
    itens = JSON.parse(texto.replace(/^```(?:json)?\s*|\s*```$/g, ""));
  } catch {
    return json({ error: "O Gemini respondeu num formato inesperado.", raw: texto.slice(0, 500) }, 502);
  }
  if (!Array.isArray(itens)) itens = Array.isArray(itens?.items) ? itens.items : [];

  const boxes = itens
    .filter(it => Array.isArray(it?.box_2d) && it.box_2d.length === 4 && it.box_2d.every(Number.isFinite))
    .slice(0, 10)
    .map(it => {
      const [ymin, xmin, ymax, xmax] = it.box_2d.map(v => Math.min(1000, Math.max(0, v)) / 1000);
      return { xmin, ymin, xmax, ymax, label: String(it.label || pedido).slice(0, 60) };
    })
    .filter(b => b.xmax > b.xmin && b.ymax > b.ymin);

  return json({ model, boxes });
};

export const config = { path: "/api/gemini" };
