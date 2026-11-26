// FLOATY presale page logic — demo build.
// All state on this page is presentational: the token is not minted yet and
// the presale is not live. When going live, replace PRESALE_WALLET and CA
// below (and the matching placeholders in index.html) with the real values.

const PRESALE_CLOSE = new Date('2026-11-30T23:59:00+08:00'); // 23:59 WITA
const RATE_PER_SOL = 25_000_000;   // FLOATY per 1 SOL
const MIN_SOL = 0.05;
const MAX_SOL = 10;

const PRESALE_WALLET = 'PRESALE WALLET — TO BE ANNOUNCED (DEMO)';
const CONTRACT_ADDRESS = 'CA: Coming soon (demo)';

// Bonus multiplier for a given SOL amount (total received = base * multiplier).
function bonusMultiplier(sol) {
  if (sol >= 2) return 3;     // +200%
  if (sol >= 1) return 2;     // +100%
  if (sol >= 0.5) return 1.5; // +50%
  return 1;
}

function fmt(n) {
  return Math.round(n).toLocaleString('en-US');
}

/* ---------- countdown ---------- */
function pad(n) { return String(n).padStart(2, '0'); }
function tickCountdown() {
  const diff = PRESALE_CLOSE - new Date();
  const el = (id) => document.getElementById(id);
  if (diff <= 0) {
    el('cd-days').textContent = '00'; el('cd-hours').textContent = '00';
    el('cd-mins').textContent = '00'; el('cd-secs').textContent = '00';
    return;
  }
  const d = Math.floor(diff / 86400000);
  const h = Math.floor(diff / 3600000) % 24;
  const m = Math.floor(diff / 60000) % 60;
  const s = Math.floor(diff / 1000) % 60;
  el('cd-days').textContent = pad(d);
  el('cd-hours').textContent = pad(h);
  el('cd-mins').textContent = pad(m);
  el('cd-secs').textContent = pad(s);
}
tickCountdown();
setInterval(tickCountdown, 1000);

/* ---------- calculator ---------- */
const solInput = document.getElementById('solInput');
const calcMsg = document.getElementById('calcMsg');
const calcBase = document.getElementById('calcBase');
const calcBonus = document.getElementById('calcBonus');
const calcTotal = document.getElementById('calcTotal');

function recalc() {
  const sol = parseFloat(solInput.value);
  if (isNaN(sol) || sol <= 0) {
    calcMsg.textContent = 'Enter an amount to see what you would receive.';
    calcBase.textContent = '0';
    calcBonus.textContent = '—';
    calcTotal.textContent = '0 $FLOATY';
    return;
  }
  const mult = bonusMultiplier(sol);
  const base = sol * RATE_PER_SOL;
  const total = base * mult;
  calcBase.textContent = fmt(base);
  calcBonus.textContent = mult === 1 ? 'No bonus' : '+' + Math.round((mult - 1) * 100) + '%';
  calcTotal.textContent = fmt(total) + ' $FLOATY';
  if (sol < MIN_SOL) {
    calcMsg.textContent = 'Below the 0.05 SOL minimum — this send would not qualify when live.';
  } else if (sol > MAX_SOL) {
    calcMsg.textContent = 'Above the 10 SOL per-transaction maximum — split it into smaller sends.';
  } else {
    calcMsg.textContent = '';
  }
}
solInput.addEventListener('input', recalc);
recalc();

/* ---------- copy buttons ---------- */
function wireCopy(btnId, text) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text);
      const old = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(() => { btn.textContent = old; }, 1400);
    } catch {
      btn.textContent = 'Copy failed';
      setTimeout(() => { btn.textContent = 'Copy'; }, 1400);
    }
  });
}
wireCopy('copyCaBtn', CONTRACT_ADDRESS);
wireCopy('copyAddrBtn', PRESALE_WALLET);
