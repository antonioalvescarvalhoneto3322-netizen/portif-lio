/* =========================================================
   Portfólio — Antônio Alves
   1. Tema claro/escuro
   2. Menu mobile
   3. Cabeçalho, barra de progresso e "voltar ao topo"
   4. Link ativo no menu conforme a rolagem
   5. Animação de entrada
   6. Destaque do card de download
   7. Versão mais recente dos instaladores (GitHub Releases)
   8. Ano no rodapé
   ========================================================= */

const root = document.documentElement;

/* ===== 1. Tema claro/escuro ===== */
const themeColor = document.querySelector('meta[name="theme-color"]');
const prefersLight = window.matchMedia("(prefers-color-scheme: light)");

function getSavedTheme() {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
}

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  if (themeColor) themeColor.setAttribute("content", theme === "light" ? "#f6f8fc" : "#0b1020");
}

function setTheme(theme) {
  applyTheme(theme);
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // armazenamento indisponível: apenas não lembra a escolha
  }
}

applyTheme(getSavedTheme() || (prefersLight.matches ? "light" : "dark"));

// Sem escolha salva, acompanha o tema do sistema
prefersLight.addEventListener("change", (e) => {
  if (!getSavedTheme()) applyTheme(e.matches ? "light" : "dark");
});

document.querySelector(".theme-toggle").addEventListener("click", () => {
  setTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light");
});

/* ===== 2. Menu mobile ===== */
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

function setMenu(open) {
  navLinks.classList.toggle("open", open);
  navToggle.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}

navToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));

navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && navLinks.classList.contains("open")) {
    setMenu(false);
    navToggle.focus();
  }
});

document.addEventListener("click", (e) => {
  if (navLinks.classList.contains("open") && !e.target.closest(".nav")) setMenu(false);
});

// Ao voltar para a tela larga, o menu suspenso não deve ficar aberto
window.matchMedia("(min-width: 961px)").addEventListener("change", (e) => {
  if (e.matches) setMenu(false);
});

/* ===== 3. Cabeçalho, barra de progresso e "voltar ao topo" ===== */
const header = document.querySelector(".header");
const progressBar = document.querySelector(".scroll-progress");
const backToTop = document.querySelector(".back-to-top");
let scrollQueued = false;

function updateOnScroll() {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  header.classList.toggle("scrolled", y > 8);
  progressBar.style.setProperty("--progress", max > 0 ? Math.min(y / max, 1).toFixed(4) : 0);
  backToTop.classList.toggle("visible", y > window.innerHeight * 0.8);
  scrollQueued = false;
}

function queueScrollUpdate() {
  if (scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(updateOnScroll);
}

window.addEventListener("scroll", queueScrollUpdate, { passive: true });
window.addEventListener("resize", queueScrollUpdate);
updateOnScroll();

/* ===== 4. Link ativo no menu conforme a rolagem ===== */
// Uma seção pode apontar para outro item do menu com data-nav (ex.: "Outros projetos" -> "Projetos").
const menuLinks = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.dataset.nav || entry.target.id;
      menuLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${id}`));
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);

document.querySelectorAll("main section[id]").forEach((s) => sectionObserver.observe(s));

/* ===== 5. Animação de entrada ===== */
const REVEAL_SELECTOR =
  ".section-header, .about-text, .feature-card, .dl-card, .project-card, .highlight, .contact-card, .hero-stats > div";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const pendingReveal = new Set();
let revealObserver = null;

// Mostra o elemento no estado normal (sem animação pendente) e para de observá-lo
function finishReveal(el) {
  pendingReveal.delete(el);
  if (revealObserver) revealObserver.unobserve(el);
  el.classList.remove("reveal", "visible");
  el.style.removeProperty("--delay");
}

if (!reduceMotion) {
  revealObserver = new IntersectionObserver(
    (entries) => {
      // Itens que entram na tela juntos aparecem em cascata; um item sozinho aparece na hora.
      entries.filter((entry) => entry.isIntersecting).forEach((entry, index) => {
        const el = entry.target;
        pendingReveal.delete(el);
        revealObserver.unobserve(el);
        el.style.setProperty("--delay", `${Math.min(index, 5) * 90}ms`);
        el.classList.add("visible");
        // Depois da entrada, devolve o elemento ao estado normal (libera as animações de hover)
        el.addEventListener("animationend", function done(e) {
          if (e.target !== el) return;
          el.removeEventListener("animationend", done);
          finishReveal(el);
        });
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
    el.classList.add("reveal");
    pendingReveal.add(el);
    revealObserver.observe(el);
  });

  // Rede de segurança: se uma rolagem muito rápida "pular" um elemento,
  // ele é exibido assim que fica inteiro acima da tela.
  let checkQueued = false;
  const revealSkipped = () => {
    checkQueued = false;
    pendingReveal.forEach((el) => {
      if (el.getBoundingClientRect().bottom < 0) finishReveal(el);
    });
    if (!pendingReveal.size) window.removeEventListener("scroll", queueRevealCheck);
  };
  function queueRevealCheck() {
    if (checkQueued) return;
    checkQueued = true;
    requestAnimationFrame(revealSkipped);
  }
  window.addEventListener("scroll", queueRevealCheck, { passive: true });
}

/* ===== 6. Destaque do card de download ===== */
// Os botões "Baixar para..." dos projetos levam à área de Downloads e destacam o card certo.
function highlightDownload(hash) {
  if (!hash || !hash.startsWith("#dl-")) return;
  const card = document.getElementById(hash.slice(1));
  if (!card) return;
  finishReveal(card);
  card.classList.remove("is-highlighted");
  void card.offsetWidth; // reinicia a animação se o mesmo botão for clicado de novo
  card.classList.add("is-highlighted");
  clearTimeout(card.highlightTimer);
  card.highlightTimer = setTimeout(() => card.classList.remove("is-highlighted"), 2600);
}

document.querySelectorAll('a[href^="#dl-"]').forEach((a) =>
  a.addEventListener("click", () => highlightDownload(a.getAttribute("href")))
);
highlightDownload(window.location.hash);

/* ===== 7. Versão mais recente dos instaladores (GitHub Releases) ===== */
// Os cards com data-repo e data-asset mostram versão, tamanho e data da release mais recente.
// Se a API do GitHub não responder, os valores escritos no HTML continuam valendo.
// O resultado fica guardado no navegador por 30 minutos (a API pública permite 60 consultas por hora).
const RELEASE_CACHE_MS = 30 * 60 * 1000;

const formatSize = (bytes) =>
  `${(bytes / 1048576).toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} MB`;
const formatDate = (iso) => new Date(iso).toLocaleDateString("pt-BR");

async function getLatestRelease(repo) {
  const key = `release:${repo}`;
  try {
    const cached = JSON.parse(localStorage.getItem(key) || "null");
    if (cached && Date.now() - cached.at < RELEASE_CACHE_MS) return cached.data;
  } catch {
    // armazenamento indisponível: busca direto
  }

  const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!res.ok) throw new Error(`GitHub respondeu ${res.status}`);
  const json = await res.json();
  const data = {
    tag: json.tag_name,
    published: json.published_at,
    assets: (json.assets || []).map((a) => ({ name: a.name, size: a.size })),
  };

  try {
    localStorage.setItem(key, JSON.stringify({ at: Date.now(), data }));
  } catch {
    // sem cache: tudo bem
  }
  return data;
}

document.querySelectorAll("[data-repo][data-asset]").forEach(async (card) => {
  const { repo, asset: assetName } = card.dataset;
  try {
    const release = await getLatestRelease(repo);
    const asset = release.assets.find((a) => a.name === assetName);

    if (!asset) {
      // A versão mais nova não tem esse arquivo: leva para a lista de versões em vez de um link quebrado.
      const button = card.querySelector(".btn-download");
      if (button) {
        button.href = `https://github.com/${repo}/releases`;
        button.target = "_blank";
        button.rel = "noopener";
        button.lastChild.textContent = " Ver versões no GitHub";
      }
      return;
    }

    const fill = (field, value) => {
      const el = card.querySelector(`[data-release="${field}"]`);
      if (el && value) el.textContent = value;
    };
    fill("version", release.tag);
    fill("size", formatSize(asset.size));
    fill("date", formatDate(release.published));
  } catch {
    // Sem internet ou limite da API atingido: mantém os valores do HTML.
  }
});

/* ===== 8. Ano no rodapé ===== */
document.getElementById("year").textContent = new Date().getFullYear();
