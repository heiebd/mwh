/**
 * ============================================================================
 * MONTRA WIFE HAT ($MWH) CONFIG — Update CA and social links before launch!
 * ============================================================================
 */
const COIN_CONFIG = {
  name: "Montra Wife Hat",
  ticker: "$MWH",
  contractAddress: "MWHxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxPUMP",
  links: {
    buy: "https://jup.ag/",
    chart: "https://dexscreener.com/",
    twitter: "https://x.com/",
    telegram: "https://t.me/",
  },
};

const HAT_LEVELS = [
  { min: 0, rank: "Vibe: Fresh Knit", quote: '"Green background, brown beanie, white mark. Keep it simple."' },
  { min: 5, rank: "Vibe: Green Candle 🟢", quote: '"The knit energy is rising fast!"' },
  { min: 15, rank: "Vibe: Beanie Maxi 🧶", quote: '"Zero utility. Maximum knitwear alpha."' },
  { min: 30, rank: "Vibe: Giga Montra Hat 👑", quote: '"Certified mwh.lat Whale. Never take it off."' },
];

function applyCoinConfig() {
  document.querySelectorAll("[data-coin-name]").forEach((el) => {
    el.textContent = COIN_CONFIG.name;
  });
  document.querySelectorAll("[data-coin-ticker]").forEach((el) => {
    el.textContent = COIN_CONFIG.ticker;
  });

  const caEl = document.getElementById("ca-text");
  if (caEl) caEl.textContent = COIN_CONFIG.contractAddress;

  document.querySelectorAll("[data-link]").forEach((el) => {
    const key = el.getAttribute("data-link");
    if (COIN_CONFIG.links[key]) {
      el.setAttribute("href", COIN_CONFIG.links[key]);
    }
  });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function spawnConfetti(originX, originY, count = 18) {
  const container = document.getElementById("confetti-container");
  if (!container) return;

  // Confetti palette directly matching mwh-logo.jpg (Green, Brown, White, Mint)
  const colors = ["#1CA41C", "#6B4226", "#FFFFFF", "#C7F2C4", "#3F2315"];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${originX}px`;
    piece.style.top = `${originY}px`;
    piece.style.backgroundColor = colors[i % colors.length];

    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const distance = 60 + Math.random() * 110;
    piece.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--dy", `${Math.sin(angle) * distance - 30}px`);
    piece.style.setProperty("--rot", `${Math.floor(Math.random() * 540 - 270)}deg`);

    container.appendChild(piece);
    setTimeout(() => piece.remove(), 950);
  }
}

function initCopyContract() {
  const copyBtn = document.getElementById("copy-ca-btn");
  if (!copyBtn) return;

  copyBtn.addEventListener("click", async (e) => {
    try {
      await navigator.clipboard.writeText(COIN_CONFIG.contractAddress);
      showToast(`Copied ${COIN_CONFIG.ticker} Contract! 🟢`);
      const rect = e.currentTarget.getBoundingClientRect();
      spawnConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 20);
    } catch {
      showToast("Copy failed — select and copy manually.");
    }
  });
}

function initHatInteraction() {
  const boopBtn = document.getElementById("boop-btn");
  const countEl = document.getElementById("boop-count");
  const rankEl = document.getElementById("hat-rank");
  const quoteEl = document.getElementById("hat-quote");
  if (!boopBtn || !countEl || !rankEl || !quoteEl) return;

  let taps = Number(localStorage.getItem("mwh_taps") || 0);

  const renderLevel = () => {
    countEl.textContent = String(taps);
    const level = [...HAT_LEVELS].reverse().find((l) => taps >= l.min) || HAT_LEVELS[0];
    rankEl.textContent = level.rank;
    quoteEl.textContent = level.quote;
  };

  renderLevel();

  boopBtn.addEventListener("click", (e) => {
    taps += 1;
    localStorage.setItem("mwh_taps", String(taps));
    renderLevel();

    boopBtn.classList.remove("booped");
    void boopBtn.offsetWidth;
    boopBtn.classList.add("booped");

    const rect = boopBtn.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;
    spawnConfetti(x, y, taps % 10 === 0 ? 24 : 10);
  });
}

function initVibeModes() {
  const img = document.getElementById("mascot-img");
  const buttons = document.querySelectorAll(".vibe-btn");
  if (!img || !buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      img.style.filter = btn.dataset.filter || "none";
    });
  });
}

function initMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("mobile-menu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const isHidden = menu.hasAttribute("hidden");
    if (isHidden) {
      menu.removeAttribute("hidden");
      toggle.setAttribute("aria-expanded", "true");
    } else {
      menu.setAttribute("hidden", "");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.setAttribute("hidden", "");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyCoinConfig();
  initCopyContract();
  initHatInteraction();
  initVibeModes();
  initMobileMenu();
});
