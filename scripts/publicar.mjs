// Monta a pasta publicar/ com tudo o que vai para a hospedagem, já com o domínio.
// Uso: npm run publicar -- belezanosofa.com.br
// O index.html do projeto não é alterado: o domínio entra só na cópia em publicar/.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const arg = (process.argv[2] || "").trim().replace(/^https?:\/\//, "").replace(/\/+$/, "");
if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(arg)) {
  console.error("Informe o domínio. Exemplo: npm run publicar -- belezanosofa.com.br");
  process.exit(1);
}
const site = `https://${arg.toLowerCase()}/`;
const out = path.join(root, "publicar");

// Contador de visitas (Cloudflare Web Analytics, sem cookies). O token é público e fica no painel
// do Cloudflare. O script entra só na cópia em publicar/, para não contar os testes locais.
const CONTADOR_TOKEN = "603fd72bda3641d39fb8d44716f195d0";

// Páginas de serviço (geradas por scripts/paginas-servico.mjs), uma pasta por serviço.
// A home e o menu já apontam para elas: enquanto alguma estiver em prévia, nada é publicado,
// para não subir a faixa de "Prévia" nem deixar links quebrados.
const servicos = fs.readdirSync(root, { withFileTypes: true })
  .filter(e => e.isDirectory() && e.name.endsWith("-duque-de-caxias") && fs.existsSync(path.join(root, e.name, "index.html")))
  .map(e => e.name)
  .sort();
const emPrevia = servicos.filter(d => fs.readFileSync(path.join(root, d, "index.html"), "utf8").includes("class=\"faixa-previa\""));
if (emPrevia.length) {
  console.error("Páginas de serviço ainda em prévia: " + emPrevia.join(", "));
  console.error("Troque PREVIA para false em scripts/paginas-servico.mjs e rode: node scripts/paginas-servico.mjs");
  process.exit(1);
}

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, "css"), { recursive: true });

// index.html com endereço oficial, prévia com URL completa e dados do Google completos
let html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const swap = (from, to) => {
  if (!html.includes(from)) throw new Error("Trecho não encontrado no index.html: " + from.slice(0, 60));
  html = html.replace(from, to);
};
swap(`<meta property="og:image" content="img/og-image.jpg">`, `<meta property="og:image" content="${site}img/og-image.jpg">`);
html = html.replace(/<!-- Quando o domínio existir:[\s\S]*?-->\n/, "");
swap(`<meta name="twitter:card" content="summary_large_image">`,
  `<meta name="twitter:card" content="summary_large_image">
<meta property="og:url" content="${site}">
<link rel="canonical" href="${site}">`);
html = html.replace(/(<script type="application\/ld\+json">\n)([\s\S]*?)(\n<\/script>)/, (all, open, json, close) => {
  const data = JSON.parse(json);
  const salon = data.find(item => item["@type"] === "HairSalon");
  salon["@id"] = `${site}#salao`; // as páginas de serviço apontam para este @id como "provider"
  salon.url = site;
  // Serviços com página própria ganham o endereço da página
  const paginaDe = { "Escova Simples e Modelagem": "escova", "Coloração e Mechas": "mechas-e-coloracao", "Colocação e Manutenção de Megahair": "megahair", "Alisamentos": "alisamento" };
  for (const oferta of salon.hasOfferCatalog.itemListElement) {
    const slug = paginaDe[oferta.itemOffered.name];
    if (slug) oferta.itemOffered.url = `${site}${slug}-a-domicilio-duque-de-caxias/`;
  }
  salon.image = `${site}img/og-image.jpg`;
  salon.logo = `${site}img/logo.png`;
  return open + JSON.stringify(data, null, 2) + close;
});
fs.writeFileSync(path.join(out, "index.html"), html);

// robots.txt e sitemap.xml
fs.writeFileSync(path.join(out, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${site}sitemap.xml\n`);
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${site}</loc>
    <lastmod>${today}</lastmod>
  </url>
${servicos.map(d => `  <url>
    <loc>${site}${d}/</loc>
    <lastmod>${today}</lastmod>
  </url>
`).join("")}</urlset>
`);

// Netlify: /index.html leva para / (301). O "!" força o redirecionamento mesmo com o arquivo existindo.
fs.writeFileSync(path.join(out, "_redirects"), "/index.html  /  301!\n");

// llms.txt: resumo do negócio para ferramentas de IA (ChatGPT, Perplexity, Claude...).
// Ao mudar serviços, horários ou contatos no index.html, atualize aqui também.
fs.writeFileSync(path.join(out, "llms.txt"), `# Beleza no Sofá

> Karen Paz, cabeleireira que atende em domicílio em Duque de Caxias (RJ) e região. Os agendamentos são feitos pelo aplicativo de agendamento, em https://belezanosofa.pages.dev (serviço, dia, horário e endereço), ou pelo WhatsApp.

A Karen vai até a casa da cliente e leva secador, escova, produtos e capa. Antes de marcar, a cliente diz o serviço que deseja e manda uma foto do cabelo pelo WhatsApp para uma avaliação prévia. O valor é confirmado antes do agendamento.

## Serviços

- Escova Simples e Modelagem: lisa, com volume ou ondulada.
- Corte Simples: feminino, com finalização.
- Coloração e Mechas: retoque de raiz, tonalização, mechas.
- Cronograma Capilar Personalizado: cronogramas feitos para a necessidade de cada cabelo.
- Colocação e Manutenção de Megahair: técnicas de fita e ponto americano.
- Alisamentos: progressivas com e sem formol e botox.
- Soltura de Cachos: soltura ácida, mantendo a integridade dos cachos.

## Páginas de cada serviço

- [Escova a domicílio em Duque de Caxias](${site}escova-a-domicilio-duque-de-caxias/): escova lisa, com volume ou ondulada; planos mensais com lavagem e hidratação básica.
- [Alisamento e botox capilar a domicílio](${site}alisamento-a-domicilio-duque-de-caxias/): progressivas com e sem formol e botox, com avaliação do histórico químico e teste de mecha.
- [Mechas e coloração a domicílio](${site}mechas-e-coloracao-a-domicilio-duque-de-caxias/): coloração, retoque de raiz, tonalização e mechas, com avaliação por foto e teste de mecha.
- [Megahair a domicílio](${site}megahair-a-domicilio-duque-de-caxias/): colocação e manutenção (fita e ponto americano); a cliente compra o cabelo onde preferir; manutenção a cada 2 a 3 meses no máximo.

## Planos mensais de escovação

Escova em casa o mês inteiro, com horários garantidos. Todos os planos incluem lavagem e hidratação básica (a escova avulsa não inclui lavagem).

- 4 escovas por mês: R$ 240 (R$ 60 por escova).
- 6 escovas por mês: R$ 360 (R$ 60 por escova).
- 8 escovas por mês: R$ 480 (R$ 60 por escova).

Regras do plano:

- Válido por 30 dias; sessões não cumulativas.
- Pagamento antecipado via Pix ou cartão.
- Plano individual, intransferível e para um único endereço.
- Horários definidos no início do mês.
- Valores para cabelos curtos e médios, com volume normal.
- Reagendamento com 24h; falta sem aviso utiliza a sessão.
- Cabelos longos ou volumosos: + R$ 15 por sessão.
- Cabelos extralongos ou com megahair: + R$ 25 por sessão.
- Valor do deslocamento depende do endereço e é combinado pelo WhatsApp.

## Atendimento

- Região: Duque de Caxias (RJ) e região.
- Dias e horários: de segunda a sábado, das 8h às 18h. Domingos e feriados, somente com horário agendado.
- Formas de pagamento: dinheiro, Pix ou cartão.
- Deslocamento: o valor depende do endereço e é combinado pelo WhatsApp, junto com o valor do serviço.
- Teste de mecha: sempre feito antes dos serviços com química (alisamentos, botox, coloração e mechas).

## Contato

- [Site](${site})
- [WhatsApp (21) 99015-8773](https://wa.me/5521990158773)
- [Instagram @beleza.no.sofa](https://www.instagram.com/beleza.no.sofa/)
- [TikTok @belezanosofa](https://www.tiktok.com/@belezanosofa)
- [Perfil no Google](https://share.google/FNXSr7RnwOHSWry5n)
`);

// Página de privacidade, CSS final, JS e imagens
fs.copyFileSync(path.join(root, "privacidade.html"), path.join(out, "privacidade.html"));
fs.copyFileSync(path.join(root, "css", "output.css"), path.join(out, "css", "output.css"));
fs.cpSync(path.join(root, "js"), path.join(out, "js"), { recursive: true });
fs.cpSync(path.join(root, "img"), path.join(out, "img"), { recursive: true });
for (const d of servicos) fs.cpSync(path.join(root, d), path.join(out, d), { recursive: true });

if (CONTADOR_TOKEN) {
  const contador = `<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "${CONTADOR_TOKEN}"}'></script>\n</body>`;
  for (const p of ["index.html", "privacidade.html", ...servicos.map(d => `${d}/index.html`)]) {
    const arquivo = path.join(out, p);
    const pagina = fs.readFileSync(arquivo, "utf8");
    if (!pagina.includes("</body>")) throw new Error("Sem </body> em " + p);
    fs.writeFileSync(arquivo, pagina.replace("</body>", contador));
  }
} else console.warn("Aviso: CONTADOR_TOKEN vazio, páginas sem contador de visitas.");

const count = dir => fs.readdirSync(dir, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? count(path.join(dir, e.name)) : 1), 0);
console.log(`Pasta publicar/ pronta para ${site} (${count(out)} arquivos).`);
console.log("Envie o conteúdo dessa pasta para a hospedagem.");
