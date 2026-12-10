// Gera as 4 páginas de serviço (escova, alisamento, mechas e coloração, megahair)
// a partir dos textos abaixo. Cada página sai em <slug>/index.html, na raiz do projeto.
// Uso: node scripts/paginas-servico.mjs        (depois: npm run build, para o CSS)
//
// PRÉVIA: enquanto PREVIA = true as páginas saem com "noindex" e uma faixa avisando
// que ainda não estão publicadas. Trocar para false só quando a Karen aprovar.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PREVIA = false;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://belezanosofa.com.br/";
const APP = "https://belezanosofa.pages.dev/";
const FONE = "5521990158773";
const wa = msg => `https://wa.me/${FONE}?text=${encodeURIComponent(msg)}`;

const ICON_WA = `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" shape-rendering="geometricPrecision" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>`;
const ICON_APP = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>`;
const ICON_SETA = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;

const COBERTURA = "Atendo a domicílio em toda Duque de Caxias (RJ) e, dependendo do endereço, em municípios próximos, como São João de Meriti. Me chame no WhatsApp com seu bairro e o serviço que você quer que eu confirmo o atendimento, o valor e o deslocamento para o seu endereço.";
const HORARIO = "Segunda a sábado, das 8h às 18h. Domingos e feriados, somente com horário agendado.";
const LAVAR = "Recomendo lavar o cabelo antes do atendimento: isso facilita e agiliza o trabalho.";
const FAQ_REGIAO = { q: "Quais regiões você atende?", a: "Toda Duque de Caxias. Municípios próximos, como São João de Meriti, sob confirmação pelo WhatsApp." };
const FAQ_DURACAO = a => ({ q: a, a: "Varia de acordo com o seu cabelo e o procedimento escolhido." });

// Fotos: n = número da foto em img/trabalhos (trabalho-NN.webp)
const DIM = { 1: [539, 722], 2: [544, 726], 3: [544, 723], 4: [541, 727], 5: [900, 1534], 6: [900, 1536], 7: [542, 732], 8: [397, 726], 9: [900, 1600], 10: [900, 1536], 11: [323, 721], 12: [720, 1600] };
const THUMB = { 1: 536, 2: 534, 3: 532, 4: 538, 5: 682, 6: 683, 7: 540, 8: 726, 9: 711, 10: 683, 11: 721, 12: 889 };
const nn = n => String(n).padStart(2, "0");

const paginas = [
  {
    slug: "escova-a-domicilio-duque-de-caxias",
    menu: "Escova e modelagem",
    title: "Escova a domicílio em Duque de Caxias | Beleza no Sofá",
    desc: "Escova a domicílio em Duque de Caxias e região, lisa, com volume ou ondulada. Planos mensais com lavagem e hidratação básica. Agende pelo app ou WhatsApp.",
    h1: "Escova a domicílio em Duque de Caxias e região",
    abertura: "Cabelo pronto sem sair de casa: escova lisa, com volume ou ondulada. Atendimento individual, de segunda a sábado, das 8h às 18h.",
    msg: "Olá, Beleza no Sofá! Quero agendar uma escova a domicílio. Meu bairro é: ",
    appPrimeiro: true,
    foto: { n: 3, alt: "Escova modelada a domicílio em Duque de Caxias: cabelo longo loiro com ondas" },
    incluido: [
      "Lavagem + hidratação básica (somente nos planos mensais)",
      "Escova lisa, com volume ou modelada/ondulada, com finalização",
      "Eu levo secador, escovas, produtos e capa",
    ],
    paraQuem: [
      "Quem quer o cabelo arrumado toda semana sem enfrentar salão",
      "Quem trabalha fora ou tem pouco tempo",
      "Quem quer escova com frequência e valor fixo, nos planos mensais",
    ],
    levo: "Secador, escovas, produtos e capa.",
    separar: "Um cantinho com tomada. Nos planos, também acesso ao chuveiro ou tanque para a lavagem.",
    dica: "Na escova avulsa a lavagem não está incluída: recomendo lavar o cabelo antes, isso facilita e agiliza o atendimento.",
    planos: true,
    orcamento: "Escova avulsa (sem lavagem): o valor é passado pelo WhatsApp, conforme o comprimento, o volume e o endereço.",
    fotos: [
      { n: 11, alt: "Escova a domicílio em Duque de Caxias: cabelo longo escuro escovado com pontas viradas" },
      { n: 12, alt: "Escova lisa a domicílio em Duque de Caxias e região: cabelo escuro escovado" },
      { n: 8, alt: "Escova modelada a domicílio em Duque de Caxias: cabelo escuro com ondas e luzes" },
      { n: 7, alt: "Escova a domicílio em Duque de Caxias: cabelo castanho liso na altura dos ombros" },
    ],
    faq: [
      FAQ_DURACAO("Quanto tempo dura a escova?"),
      { q: "Como funcionam os planos?", a: "São 4, 6 ou 8 escovas no mês, com lavagem e hidratação básica em cada sessão, seguindo as regras do plano." },
      { q: "Como faço para agendar?", a: "Pelo aplicativo de agendamento ou pelo WhatsApp, como preferir." },
      FAQ_REGIAO,
    ],
  },
  {
    slug: "alisamento-a-domicilio-duque-de-caxias",
    menu: "Alisamento e botox",
    title: "Alisamento e botox a domicílio em Duque de Caxias | Beleza no Sofá",
    desc: "Alisamento e botox capilar a domicílio em Duque de Caxias e região, com avaliação do histórico químico e teste de mecha. Orçamento pelo WhatsApp.",
    h1: "Alisamento e botox capilar a domicílio em Duque de Caxias e região",
    abertura: "Fios mais alinhados e com menos frizz, sem sair de casa. Antes de qualquer química, avalio o histórico do seu cabelo para indicar a técnica mais segura para você.",
    msg: "Olá, Beleza no Sofá! Quero um orçamento de alisamento/botox a domicílio. Vou mandar uma foto do meu cabelo. Meu bairro é: ",
    foto: { n: 10, alt: "Alisamento a domicílio em Duque de Caxias: cabelo longo preto alisado e brilhante" },
    incluido: [
      "Avaliação prévia do histórico químico pelo WhatsApp (fotos e relato)",
      "Progressivas com e sem formol e botox capilar, conforme a avaliação",
      "Teste de mecha antes de toda aplicação",
      "Aplicação, escova e finalização no atendimento",
    ],
    paraQuem: [
      "Quem quer reduzir o volume e o frizz",
      "Quem quer praticidade no dia a dia",
      "Quem quer manter o resultado da química com segurança",
    ],
    levo: "Produtos, secador, prancha, escovas e capa.",
    separar: "Um local ventilado, com tomada, e acesso ao chuveiro ou tanque para o enxágue quando a técnica exigir.",
    dica: LAVAR,
    orcamento: "O valor depende do comprimento, do volume, da técnica indicada e do endereço. Envie uma foto atual do seu cabelo pelo WhatsApp que eu monto o orçamento antes de agendar, sem compromisso.",
    fotos: [
      { n: 9, alt: "Alisamento a domicílio em Duque de Caxias: cabelo preto alisado com acabamento reto" },
      { n: 6, alt: "Botox capilar a domicílio em Duque de Caxias e região: cabelo escuro liso com brilho intenso" },
      { n: 5, alt: "Progressiva a domicílio em Duque de Caxias: cabelo preto liso com camadas" },
      { n: 10, alt: "Alisamento a domicílio em Duque de Caxias e região: cabelo longo preto alisado" },
    ],
    faq: [
      { q: "Precisa de teste de mecha?", a: "Sim, sempre. O teste de mecha é feito antes da aplicação completa, para garantir a segurança do seu cabelo." },
      { q: "Posso fazer em cabelo com outra química?", a: "Depende do histórico. Por isso a avaliação prévia por foto é obrigatória antes de agendar." },
      { q: "Tem opção sem formol?", a: "Sim, trabalho com progressivas com e sem formol. A indicação depende da avaliação do seu cabelo." },
      FAQ_DURACAO("Quanto tempo leva o atendimento?"),
      { q: "Como faço para agendar?", a: "Primeiro você me manda uma foto do cabelo pelo WhatsApp para a avaliação. Depois é só marcar o horário pelo WhatsApp ou pelo aplicativo de agendamento." },
      FAQ_REGIAO,
    ],
  },
  {
    slug: "mechas-e-coloracao-a-domicilio-duque-de-caxias",
    menu: "Mechas e coloração",
    title: "Mechas e coloração a domicílio em Duque de Caxias | Beleza no Sofá",
    desc: "Mechas, coloração, retoque de raiz e tonalização a domicílio em Duque de Caxias e região, com avaliação prévia por foto. Agende pelo WhatsApp.",
    h1: "Mechas e coloração a domicílio em Duque de Caxias e região",
    abertura: "Cor nova ou mechas iluminadas sem passar o dia no salão. Você me manda uma foto do seu cabelo e a referência do que quer, e eu avalio a melhor técnica antes de agendar.",
    msg: "Olá, Beleza no Sofá! Quero um orçamento de mechas/coloração a domicílio. Vou mandar uma foto do meu cabelo e a referência. Meu bairro é: ",
    foto: { n: 2, alt: "Mechas a domicílio em Duque de Caxias: cabelo médio com luzes loiras" },
    incluido: [
      "Avaliação prévia por foto pelo WhatsApp",
      "Coloração, retoque de raiz, tonalização e mechas",
      "Teste de mecha antes de toda aplicação",
      "Finalização ao término do serviço",
    ],
    paraQuem: [
      "Quem quer cobrir os brancos ou retocar a raiz com praticidade",
      "Quem quer iluminar o cabelo com mechas sem mudar radicalmente",
      "Quem prefere atendimento individual, em casa, no seu ritmo",
    ],
    levo: "Materiais de aplicação, capa e finalização. A tinta fica a seu critério: você pode comprar a marca do seu gosto ou usar a que eu forneço.",
    separar: "Acesso ao chuveiro ou tanque para o enxágue e um cantinho com boa luz e tomada.",
    dica: LAVAR,
    orcamento: "O valor depende da técnica, do comprimento, da quantidade de produto e do endereço. Mande sua foto e sua referência pelo WhatsApp que eu passo o orçamento antes de agendar.",
    fotos: [
      { n: 1, alt: "Coloração a domicílio em Duque de Caxias: corte chanel com cor vermelho-bordô" },
      { n: 4, alt: "Mechas a domicílio em Duque de Caxias e região: chanel castanho com pontas iluminadas" },
      { n: 8, alt: "Mechas a domicílio em Duque de Caxias: cabelo escuro com luzes e ondas" },
      { n: 2, alt: "Luzes a domicílio em Duque de Caxias e região: cabelo médio loiro com pontas repicadas" },
    ],
    faq: [
      { q: "Você avalia meu cabelo antes?", a: "Sim, por foto pelo WhatsApp, junto com a referência do resultado que você quer." },
      { q: "Faz retoque de raiz?", a: "Sim, faço coloração e retoque de raiz." },
      { q: "Precisa de teste de mecha?", a: "Sim, sempre. O teste de mecha é feito antes da aplicação, para garantir a segurança do seu cabelo." },
      { q: "Eu preciso comprar a tinta?", a: "Fica a seu critério. Se você tem uma marca de preferência, pode comprar a do seu gosto; se preferir, eu forneço." },
      FAQ_DURACAO("Quanto tempo leva o atendimento?"),
      { q: "Como faço para agendar?", a: "Primeiro você me manda uma foto do cabelo e a referência pelo WhatsApp. Depois é só marcar o horário pelo WhatsApp ou pelo aplicativo de agendamento." },
      FAQ_REGIAO,
    ],
  },
  {
    slug: "megahair-a-domicilio-duque-de-caxias",
    menu: "Megahair",
    title: "Megahair a domicílio em Duque de Caxias | Beleza no Sofá",
    desc: "Colocação e manutenção de megahair a domicílio em Duque de Caxias e região, nas técnicas de fita e ponto americano, com avaliação prévia. Chame no WhatsApp.",
    h1: "Megahair a domicílio em Duque de Caxias e região",
    abertura: "Comprimento e volume com acabamento natural, colocados na sua casa. Antes da colocação, fazemos uma avaliação para escolher a técnica, a quantidade e a cor ideais para o seu cabelo.",
    msg: "Olá, Beleza no Sofá! Quero uma avaliação de megahair a domicílio. Meu bairro é: ",
    // Ainda sem foto de megahair: o topo usa a foto da Karen até chegarem fotos reais.
    foto: { src: "img/karen-sobre", w: 1000, h: 1491, alt: "Karen Paz, cabeleireira da Beleza no Sofá, sentada numa poltrona" },
    incluido: [
      "Avaliação prévia (técnica, quantidade, cor e comprimento)",
      "Colocação nas técnicas de fita e ponto americano",
      "Manutenção de megahair já colocado, inclusive por outra profissional",
      "Finalização para integrar o megahair ao cabelo natural",
    ],
    paraQuem: [
      "Quem quer mais comprimento ou volume",
      "Quem está deixando o cabelo crescer e quer disfarçar a transição",
      "Quem já usa megahair e precisa de manutenção em casa",
    ],
    levo: "Os materiais da técnica escolhida e os itens de finalização. Não trabalho com estoque de cabelo: você compra onde preferir e, se quiser, eu indico locais de compra.",
    separar: "Uma cadeira confortável, boa luz e uma tomada.",
    dica: LAVAR,
    orcamento: "O valor depende da técnica, da quantidade e do comprimento. A avaliação pelo WhatsApp é gratuita e define tudo antes de agendar: técnica, quantidade de cabelo e valor final.",
    fotos: [], // aguardando fotos reais de megahair
    faq: [
      { q: "Quais técnicas você trabalha?", a: "Fita e ponto americano, indicadas conforme a avaliação do seu cabelo." },
      { q: "Precisa de avaliação antes?", a: "Sim, sempre. É nela que definimos técnica, quantidade, cor e valor." },
      { q: "Eu preciso comprar o cabelo?", a: "Sim. Não trabalho com estoque de cabelo, então você tem liberdade para comprar onde quiser. Se precisar, eu indico locais de compra." },
      { q: "Você faz manutenção de megahair colocado por outra pessoa?", a: "Sim, faço." },
      { q: "De quanto em quanto tempo é a manutenção?", a: "A cada 2 a 3 meses, no máximo." },
      FAQ_DURACAO("Quanto tempo leva o atendimento?"),
      { q: "Como faço para agendar?", a: "Primeiro fazemos a avaliação pelo WhatsApp. Depois é só marcar o horário pelo WhatsApp ou pelo aplicativo de agendamento." },
      FAQ_REGIAO,
    ],
  },
];

const PLANOS = [4, 6, 8].map(q => ({ q, preco: q * 60 }));
const REGRAS = [
  "Válido por 30 dias; sessões não cumulativas.",
  "Pagamento antecipado via Pix ou cartão.",
  "Plano individual, intransferível e para um único endereço.",
  "Horários definidos no início do mês.",
  "Valores para cabelos curtos e médios, com volume normal.",
  "Reagendamento com 24h; falta sem aviso utiliza a sessão.",
  "Cabelos longos ou volumosos: + R$ 15 por sessão.",
  "Cabelos extralongos ou com megahair: + R$ 25 por sessão.",
  "Valor do deslocamento depende do endereço e é combinado pelo WhatsApp.",
];

const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const lista = itens => `<ul class="lista">${itens.map(i => `<li>${esc(i)}</li>`).join("")}</ul>`;

function fotoTopo(p) {
  const f = p.foto;
  const base = f.src ? `../${f.src}` : `../img/trabalhos/trabalho-${nn(f.n)}`;
  const [w, h] = f.src ? [f.w, f.h] : DIM[f.n];
  const img = f.src
    ? `<picture><source srcset="${base}.webp" type="image/webp"><img src="${base}.jpg" alt="${esc(f.alt)}" width="${w}" height="${h}" fetchpriority="high" class="foto-topo"></picture>`
    : `<img src="${base}.webp" alt="${esc(f.alt)}" width="${w}" height="${h}" fetchpriority="high" class="foto-topo">`;
  return img;
}

function galeria(p) {
  if (!p.fotos.length) {
    return `<div class="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">${Array.from({ length: 4 }, () =>
      `<div class="foto-vazia">Foto real de megahair<br>(aguardando envio)</div>`).join("")}</div>`;
  }
  return `<div class="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">${p.fotos.map(f =>
    `<button type="button" class="work" data-full="../img/trabalhos/trabalho-${nn(f.n)}.webp" aria-label="Ampliar foto: ${esc(f.alt)}"><picture><source srcset="../img/trabalhos/thumb/trabalho-${nn(f.n)}.webp" type="image/webp"><img src="../img/trabalhos/thumb/trabalho-${nn(f.n)}.jpg" alt="${esc(f.alt)}" width="400" height="${THUMB[f.n]}" loading="lazy" decoding="async"></picture></button>`).join("")}</div>`;
}

function botoes(p, onde) {
  const bWa = (cls) => `<a href="${wa(p.msg)}" class="btn ${cls}">${ICON_WA}${p.appPrimeiro ? "Agendar pelo WhatsApp" : "Pedir orçamento no WhatsApp"}</a>`;
  const bApp = (cls) => `<a href="${APP}" class="btn ${cls}">${ICON_APP}Agendar pelo app</a>`;
  const forte = onde === "escuro" ? "bg-goldl text-ink" : "bg-ink text-paper";
  const fraco = onde === "escuro" ? "border border-paper/40 hover:bg-paper/10" : "border border-ink/40 hover:bg-ink/5";
  return p.appPrimeiro ? bApp(`btn-shine ${forte}`) + bWa(fraco) : bWa(`btn-shine ${forte}`) + bApp(fraco);
}

function blocoPreco(p) {
  if (!p.planos) {
    return `<div class="caixa max-w-[760px]"><p class="text-[18px] leading-relaxed">${esc(p.orcamento)}</p><div class="mt-7 flex flex-wrap gap-3">${botoes(p)}</div></div>`;
  }
  const cards = PLANOS.map(({ q, preco }) => `
        <li class="plano-card">
          <h3 class="plano-head"><span class="plano-num">${q}</span>escovas</h3>
          <p class="plano-preco"><small>R$</small>${preco}</p>
          <p class="plano-each">por mês · R$ 60 por escova</p>
          <ul class="plano-lista"><li>Lavagem + hidratação básica</li><li>Válido por 30 dias</li><li>Horários definidos no início do mês</li></ul>
          <a href="${wa(`Olá, Beleza no Sofá! Quero o plano de ${q} escovas por mês. Meu bairro é: `)}" class="btn btn-shine bg-ink text-paper">${ICON_WA}Quero ${q} escovas</a>
        </li>`).join("");
  return `<ul class="grid gap-4 lg:grid-cols-3 lg:gap-5">${cards}
      </ul>
      <div class="plano-regras"><h3>Regras do plano</h3><ul>${REGRAS.map(r => `<li>${esc(r)}</li>`).join("")}</ul></div>
      <p class="mt-8 text-[18px] max-w-[60ch]">${esc(p.orcamento)}</p>`;
}

function jsonld(p) {
  const url = `${SITE}${p.slug}/`;
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: p.h1,
    serviceType: p.menu,
    description: p.desc,
    url,
    areaServed: { "@type": "City", name: "Duque de Caxias", containedInPlace: { "@type": "State", name: "Rio de Janeiro" } },
    provider: { "@type": "HairSalon", "@id": `${SITE}#salao`, name: "Beleza no Sofá", url: SITE, telephone: "+55 21 99015-8773" },
  };
  if (p.planos) {
    service.offers = PLANOS.map(({ q, preco }) => ({ "@type": "Offer", name: `Plano mensal com ${q} escovas`, price: `${preco}.00`, priceCurrency: "BRL" }));
  }
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: p.faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  const trilha = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: SITE },
      { "@type": "ListItem", position: 2, name: p.menu, item: url },
    ],
  };
  return JSON.stringify([service, faq, trilha], null, 2);
}

function pagina(p) {
  const url = `${SITE}${p.slug}/`;
  const ogImg = `${SITE}img/og/${p.slug}.jpg`;
  const outros = paginas.filter(o => o !== p);
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
${PREVIA ? `<meta name="robots" content="noindex">\n` : ""}<link rel="canonical" href="${url}">
<meta name="theme-color" content="#C1BCB9">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:image" content="${ogImg}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(p.h1)}">
<meta property="og:url" content="${url}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">
${jsonld(p)}
</script>
<link rel="icon" type="image/png" href="../img/favicon.png">
<link rel="apple-touch-icon" href="../img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant:wght@500;600&family=Libre+Franklin:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../css/output.css">
</head>
<body>
<a href="#conteudo" class="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-paper p-2">Pular para o conteúdo</a>
<header class="bg-ground relative overflow-hidden pt-20${PREVIA ? " com-previa" : ""}">
  <!-- Menu fixo: fica no topo ao rolar (fundo aparece depois de rolar, js/main.js) -->
  <div class="topo">
  ${PREVIA ? `<p class="faixa-previa">Prévia: esta página ainda não está publicada.</p>` : ""}
  <nav class="max-w-[1280px] mx-auto px-6 lg:px-10 h-20 flex items-center justify-between gap-4 md:gap-9" aria-label="Principal">
    <a href="../" class="logo-gold logo-gold-sm relative block w-[76px] md:w-[88px] mr-auto" aria-label="Beleza no Sofá, página inicial"><img src="../img/logo.png" alt="" width="800" height="666" class="block w-full h-auto"><span class="logo-mask logo-foil" aria-hidden="true"></span></a>
    <div class="nav-drop hidden md:block">
      <a href="../#servicos" class="navlink" aria-haspopup="true">Serviços<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></a>
      <div class="nav-drop-box">
        <div class="nav-drop-panel">
          ${paginas.map(o => `<a href="../${o.slug}/"${o === p ? ' aria-current="page"' : ""}>${esc(o.menu)}</a>`).join("\n          ")}
          <a href="../#servicos" class="todos">Todos os serviços</a>
        </div>
      </div>
    </div>
    <a href="#outros" class="navlink hidden md:inline">Outros serviços</a>
    <a href="#duvidas" class="navlink hidden md:inline">Dúvidas</a>
    <a href="${APP}" class="btn bg-ink text-paper !min-h-[44px] !px-5">Agendar</a>
    <button type="button" class="menu-btn md:hidden -mr-2" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu-celular"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg></button>
  </nav>
  </div>
  <div class="max-w-[1280px] mx-auto px-6 lg:px-10 pt-6 pb-16 lg:pb-24 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
    <div class="lg:col-span-7 enter relative z-[1]">
      <p class="trilha"><a href="../">Início</a><span aria-hidden="true">/</span><span>${esc(p.menu)}</span></p>
      <h1 class="h-display text-[40px] md:text-[56px] lg:text-[64px] mt-5 max-w-[18ch]">${esc(p.h1)}</h1>
      <p class="mt-6 text-[18px] md:text-[20px] max-w-[46ch]">${esc(p.abertura)}</p>
      <div class="mt-9 flex flex-wrap gap-3">${botoes(p)}</div>
    </div>
    <div class="lg:col-span-5">${fotoTopo(p)}</div>
  </div>
</header>

<main id="conteudo" class="relative">
  <!-- O QUE ESTÁ INCLUÍDO + PARA QUEM É -->
  <section class="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-28 grid md:grid-cols-2 gap-14 lg:gap-20">
    <div>
      <h2 class="h-display text-[36px] md:text-[44px]">O que está incluído</h2>
      ${lista(p.incluido)}
    </div>
    <div>
      <h2 class="h-display text-[36px] md:text-[44px]">Para quem é indicado</h2>
      ${lista(p.paraQuem)}
    </div>
  </section>

  <!-- COMO FUNCIONA EM CASA -->
  <section class="bg-stone">
    <div class="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
      <h2 class="h-display text-[36px] md:text-[44px]">Como funciona em casa</h2>
      <div class="mt-10 grid md:grid-cols-2 gap-6">
        <div class="caixa"><h3 class="caixa-titulo">O que eu levo</h3><p>${esc(p.levo)}</p></div>
        <div class="caixa"><h3 class="caixa-titulo">O que você separa</h3><p>${esc(p.separar)}</p></div>
      </div>
      <p class="dica"><span class="star" aria-hidden="true">✦</span>${esc(p.dica)}</p>
    </div>
  </section>

  <!-- PREÇO OU ORÇAMENTO -->
  <section class="${p.planos ? "planos" : ""}">
    <div class="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
      <h2 class="h-display text-[36px] md:text-[44px] mb-10">${p.planos ? "Preço e planos mensais" : "Orçamento"}</h2>
      ${blocoPreco(p)}
    </div>
  </section>

  <!-- FOTOS -->
  <section class="bg-stone">
    <div class="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
      <h2 class="h-display text-[36px] md:text-[44px] mb-10">Trabalhos de ${esc(p.menu.toLowerCase())}</h2>
      ${galeria(p)}
    </div>
  </section>

  <!-- PERGUNTAS FREQUENTES -->
  <section id="duvidas" class="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
    <div class="grid lg:grid-cols-12 gap-10">
      <h2 class="h-display text-[36px] md:text-[44px] lg:col-span-4 max-w-[12ch]">Perguntas frequentes</h2>
      <div class="lg:col-span-8 border-b border-ink/15">
        ${p.faq.map(({ q, a }) => `<details class="faq"><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join("\n        ")}
      </div>
    </div>
  </section>

  <!-- OUTROS SERVIÇOS -->
  <section id="outros" class="max-w-[1280px] mx-auto px-6 lg:px-10 pb-20 lg:pb-28">
    <div class="grid lg:grid-cols-12 gap-10">
      <h2 class="h-display text-[36px] md:text-[44px] lg:col-span-4">Outros serviços</h2>
      <div class="lg:col-span-8 border-b border-ink/15">
        ${outros.map(o => `<a href="../${o.slug}/" class="outro">${esc(o.menu)}${ICON_SETA}</a>`).join("\n        ")}
        <a href="../#servicos" class="outro">Todos os serviços${ICON_SETA}</a>
      </div>
    </div>
  </section>

  <!-- COBERTURA, HORÁRIO E CHAMADA FINAL -->
  <section id="agendar" class="bg-ground">
    <div class="max-w-[880px] mx-auto px-6 lg:px-10 py-20 lg:py-28 text-center">
      <h2 class="h-display text-[36px] md:text-[52px]">Onde e quando eu atendo</h2>
      <p class="mt-6 text-[18px] leading-relaxed">${esc(COBERTURA)}</p>
      <p class="mt-4 text-[16px] text-soft">${esc(HORARIO)}</p>
      <div class="mt-9 flex flex-wrap justify-center gap-3">${botoes(p)}</div>
    </div>
  </section>
</main>

<footer class="bg-paper">
  <div class="max-w-[1280px] mx-auto px-6 lg:px-10 py-10 grid gap-3 text-[15px] text-soft">
    <a href="../" class="logo-gold logo-gold-sm relative block w-[120px] mb-2" aria-label="Beleza no Sofá, página inicial"><img src="../img/logo.png" alt="" width="800" height="666" loading="lazy" class="block w-full h-auto"><span class="logo-mask logo-foil" aria-hidden="true"></span></a>
    <p>Beleza no Sofá: cabeleireira a domicílio em Duque de Caxias (RJ) e região.</p>
    <p>Atendimento de segunda a sábado, das 8h às 18h. Domingos e feriados, somente com horário agendado.</p>
    <p>WhatsApp: <a href="https://wa.me/${FONE}" class="underline underline-offset-2 hover:text-ink">(21) 99015-8773</a> · Instagram: <a href="https://www.instagram.com/beleza.no.sofa/" class="underline underline-offset-2 hover:text-ink">@beleza.no.sofa</a></p>
  </div>
  <div class="max-w-[1280px] mx-auto px-6 lg:px-10 pb-8">
    <p class="border-t border-ink/15 pt-6 text-center text-[14px] text-soft">© 2026 Beleza no Sofá. Todos os direitos reservados. · <a href="../privacidade.html" class="underline underline-offset-2 hover:text-ink">Privacidade</a><span class="cookies-link" hidden> · <button type="button" class="underline underline-offset-2 hover:text-ink">Cookies</button></span></p>
  </div>
</footer>
<div class="mobile-menu md:hidden" id="menu-celular" role="dialog" aria-modal="true" aria-label="Menu">
  <div class="flex justify-end"><button type="button" class="menu-btn menu-close -mr-2" aria-label="Fechar menu"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
  <nav class="mt-6" aria-label="Menu do celular">
    <a class="item" href="../">Início</a>
    <a class="item" href="../#servicos">Serviços</a>
    <div class="menu-sub">
      ${paginas.map(o => `<a href="../${o.slug}/"${o === p ? ' aria-current="page"' : ""}>${esc(o.menu)}</a>`).join("\n      ")}
    </div>
    <a class="item" href="#duvidas">Dúvidas</a>
  </nav>
  <a href="${APP}" class="btn bg-ink text-paper mt-auto w-full">${ICON_APP}Agendar pelo app</a>
  <a href="${wa(p.msg)}" class="btn border border-ink/40 mt-3 w-full">${ICON_WA}Chamar no WhatsApp</a>
</div>

<a href="${wa(p.msg)}" class="wa-float md:hidden" aria-label="Chamar no WhatsApp"><svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" shape-rendering="geometricPrecision" aria-hidden="true">${ICON_WA.match(/<path[^>]*\/>/)[0]}</svg></a>

<dialog class="lightbox" aria-label="Foto ampliada">
  <div class="frame"><img alt=""></div>
  <p class="count" aria-live="polite"></p>
  <button type="button" class="ctl close" aria-label="Fechar"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  <button type="button" class="ctl prev" aria-label="Foto anterior"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
  <button type="button" class="ctl next" aria-label="Próxima foto"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
</dialog>
<div class="cookies" id="cookies" data-pixel="990054927084182" role="region" aria-label="Aviso de cookies" hidden>
  <p>Usamos cookies da Meta (Facebook e Instagram) para medir as visitas e mostrar nossos anúncios a quem tem interesse. Você aceita? <a href="../privacidade.html" class="underline underline-offset-2">Saiba mais</a></p>
  <div class="cookies-acoes">
    <button type="button" class="btn border border-ink/25 text-ink" data-cookies="recusado">Recusar</button>
    <button type="button" class="btn bg-ink text-paper" data-cookies="aceito">Aceitar</button>
  </div>
</div>
<script src="../js/main.js" defer></script>
<script src="../js/cookies.js" defer></script>
</body>
</html>
`;
}

for (const p of paginas) {
  const dir = path.join(root, p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), pagina(p));
  console.log("ok", p.slug + "/index.html");
}
