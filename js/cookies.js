// Aviso de cookies e Meta Pixel.
// O Pixel só carrega depois que a visitante clica em "Aceitar". A escolha fica salva no
// navegador (localStorage) e pode ser mudada pelo link "Cookies" no rodapé.
// O ID do Pixel fica no index.html, no atributo data-pixel do aviso (#cookies).
(() => {
  const aviso = document.getElementById("cookies");
  const id = aviso && aviso.dataset.pixel.trim();
  if (!id) return; // sem ID: nada de aviso nem de Pixel

  const CHAVE = "cookies-consentimento";
  const ler = () => { try { return localStorage.getItem(CHAVE); } catch { return null; } };
  const salvar = v => { try { localStorage.setItem(CHAVE, v); } catch {} };

  let carregado = false;
  const carregarPixel = () => {
    if (carregado) return;
    carregado = true;
    // Código oficial do Meta Pixel
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,"script","https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", id);
    fbq("track", "PageView");
  };

  // Clique em qualquer link do WhatsApp vira o evento "Contact" no Gerenciador de Eventos
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest('a[href*="wa.me/"]');
    if (a && carregado && window.fbq) fbq("track", "Contact");
  });

  const mostrar = on => {
    aviso.hidden = !on;
    document.documentElement.classList.toggle("cookies-aberto", on);
  };
  aviso.addEventListener("click", e => {
    const b = e.target.closest("[data-cookies]");
    if (!b) return;
    const escolha = b.dataset.cookies;
    salvar(escolha);
    mostrar(false);
    if (escolha === "aceito") carregarPixel();
    // Quem aceitou e depois recusou: recarrega a página para o Pixel parar
    else if (carregado) location.reload();
  });

  // Link "Cookies" do rodapé e botão da página de privacidade reabrem o aviso
  const link = document.querySelector(".cookies-link");
  if (link) {
    link.hidden = false;
    link.querySelector("button").addEventListener("click", () => mostrar(true));
  }
  document.querySelectorAll("[data-abrir-cookies]").forEach(b => b.addEventListener("click", () => mostrar(true)));

  const escolha = ler();
  if (escolha === "aceito") carregarPixel();
  else if (escolha !== "recusado") mostrar(true);
})();
