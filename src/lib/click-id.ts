/**
 * Captura do identificador de clique de anúncio (gclid e variantes) e das UTMs.
 * Quando a pessoa clica num anúncio do Google, a URL chega com ?gclid=...
 * Guardamos esse código no navegador (localStorage, 90 dias) para anexar ao
 * lead do formulário. O código vai para o campo GCLID do cartão no Kommo e,
 * quando o cartão avança no funil, é devolvido ao Google Ads como conversão
 * importada, para o Google aprender quais cliques viram lead e matrícula.
 */
const STORAGE_KEY = "luxbar_click_id";
const MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000;

export type ClickIdData = {
  gclid?: string;
  gbraid?: string;
  wbraid?: string;
  utm?: Record<string, string>;
  capturedAt: number;
};

function lerStorage(): ClickIdData | null {
  if (typeof window === "undefined") return null;
  try {
    const bruto = window.localStorage.getItem(STORAGE_KEY);
    if (!bruto) return null;
    const dados = JSON.parse(bruto) as ClickIdData;
    if (!dados || typeof dados.capturedAt !== "number") return null;
    if (Date.now() - dados.capturedAt > MAX_AGE_MS) return null;
    return dados;
  } catch {
    return null;
  }
}

/** Lê a URL atual e, se houver código de clique ou UTM, salva no navegador. */
export function capturarClickId(): void {
  if (typeof window === "undefined") return;
  try {
    const params = new URLSearchParams(window.location.search);
    const gclid = params.get("gclid") ?? undefined;
    const gbraid = params.get("gbraid") ?? undefined;
    const wbraid = params.get("wbraid") ?? undefined;
    const utm: Record<string, string> = {};
    for (const chave of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]) {
      const valor = params.get(chave);
      if (valor) utm[chave] = valor;
    }
    if (!gclid && !gbraid && !wbraid && Object.keys(utm).length === 0) return;
    const atual = lerStorage();
    const dados: ClickIdData = {
      gclid: gclid ?? atual?.gclid,
      gbraid: gbraid ?? atual?.gbraid,
      wbraid: wbraid ?? atual?.wbraid,
      utm: Object.keys(utm).length ? utm : atual?.utm,
      capturedAt: Date.now(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(dados));
  } catch {
    // Navegador sem storage disponível: segue sem capturar.
  }
}

/** Retorna o código de clique guardado, capturando da URL atual antes. */
export function lerClickId(): ClickIdData | null {
  capturarClickId();
  return lerStorage();
}

/** O identificador principal do clique, na ordem gclid, gbraid, wbraid. */
export function clickIdPrincipal(dados: ClickIdData | null): string | undefined {
  return dados?.gclid ?? dados?.gbraid ?? dados?.wbraid ?? undefined;
}
