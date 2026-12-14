const app = document.querySelector('#app');
const mode = new URLSearchParams(location.search).get('view') || 'network';

function el(tag, text, cls) {
  const n = document.createElement(tag);
  if (text !== undefined) n.textContent = text;
  if (cls) n.className = cls;
  return n;
}

async function api(route) {
  const r = await fetch(route, { signal: AbortSignal.timeout(10000) });
  const d = await r.json();
  if (!r.ok) throw Error(d.error || 'Data unavailable');
  return d;
}

function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
function load(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }

// Atmosphere Animation Builder
function createAtmosphere(kind) {
  const layer = el('div', undefined, 'atmosphere-layer');
  if (kind === 'rain' || kind === 'thunder') {
    for (let i = 0; i < 24; i++) {
      const drop = el('div', undefined, 'rain-streak');
      drop.style.left = `${Math.random() * 100}%`;
      drop.style.animationDelay = `${Math.random() * 0.8}s`;
      drop.style.animationDuration = `${0.6 + Math.random() * 0.3}s`;
      layer.appendChild(drop);
    }
    if (kind === 'thunder') {
      const flash = el('div', undefined, 'lightning-flash');
      layer.appendChild(flash);
    }
  } else if (kind === 'snow') {
    for (let i = 0; i < 28; i++) {
      const flake = el('div', undefined, 'snow-flake');
      flake.style.left = `${Math.random() * 100}%`;
      flake.style.opacity = `${0.4 + Math.random() * 0.6}`;
      flake.style.transform = `scale(${0.5 + Math.random() * 0.8})`;
      flake.style.animationDelay = `${Math.random() * 4}s`;
      flake.style.animationDuration = `${3 + Math.random() * 2}s`;
      layer.appendChild(flake);
    }
  } else if (kind === 'fog') {
    const fog = el('div', undefined, 'fog-layer');
    layer.appendChild(fog);
  } else if (kind === 'sun') {
    const sun = el('div', undefined, 'sun-glow');
    layer.appendChild(sun);
  } else if (kind === 'halloween') {
    for (let i = 0; i < 20; i++) {
      const ember = el('div', undefined, 'halloween-ember');
      ember.style.left = `${Math.random() * 100}%`;
      ember.style.animationDelay = `${Math.random() * 3}s`;
      ember.style.animationDuration = `${2.5 + Math.random() * 2}s`;
      layer.appendChild(ember);
    }
  } else if (kind === 'autumn') {
    for (let i = 0; i < 16; i++) {
      const leaf = el('div', undefined, 'autumn-leaf');
      leaf.style.left = `${Math.random() * 100}%`;
      leaf.style.animationDelay = `${Math.random() * 4}s`;
      leaf.style.animationDuration = `${3.5 + Math.random() * 2}s`;
      layer.appendChild(leaf);
    }
  } else if (kind === 'spring') {
    for (let i = 0; i < 18; i++) {
      const petal = el('div', undefined, 'spring-petal');
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.animationDelay = `${Math.random() * 4}s`;
      petal.style.animationDuration = `${3 + Math.random() * 2}s`;
      layer.appendChild(petal);
    }
  } else if (kind === 'hearts') {
    for (let i = 0; i < 16; i++) {
      const heart = el('div', '💖', 'valentines-heart');
      heart.style.left = `${Math.random() * 100}%`;
      heart.style.animationDelay = `${Math.random() * 3}s`;
      heart.style.animationDuration = `${3 + Math.random() * 2}s`;
      layer.appendChild(heart);
    }
  } else if (kind === 'fireworks') {
    for (let i = 0; i < 18; i++) {
      const spark = el('div', undefined, 'firework-spark');
      spark.style.left = `${10 + Math.random() * 80}%`;
      spark.style.top = `${10 + Math.random() * 70}%`;
      spark.style.animationDelay = `${Math.random() * 2.5}s`;
      layer.appendChild(spark);
    }
  } else if (kind === 'confetti') {
    const colors = ['#f59e0b', '#ec4899', '#38bdf8', '#35ff6a', '#a855f7', '#ffd100'];
    for (let i = 0; i < 24; i++) {
      const conf = el('div', undefined, 'party-confetti');
      conf.style.left = `${Math.random() * 100}%`;
      conf.style.background = colors[i % colors.length];
      conf.style.animationDelay = `${Math.random() * 3}s`;
      conf.style.animationDuration = `${2.5 + Math.random() * 2}s`;
      layer.appendChild(conf);
    }
  } else if (kind === 'sparkles') {
    for (let i = 0; i < 20; i++) {
      const spark = el('div', '✨', 'sparkle-star');
      spark.style.left = `${Math.random() * 100}%`;
      spark.style.top = `${Math.random() * 100}%`;
      spark.style.animationDelay = `${Math.random() * 2}s`;
      spark.style.animationDuration = `${1.5 + Math.random() * 1.5}s`;
      layer.appendChild(spark);
    }
  }
  return layer;
}

// Calendar Corner Decorations (Cobwebs, Leaves, Lights, Holiday Badges)
function createCornerDecorations(cornerKind) {
  const container = el('div', undefined, 'cal-corner-decorations');
  if (cornerKind === 'cobweb') {
    const tl = el('div', undefined, 'corner-decor corner-tl cobweb-decor');
    tl.innerHTML = `<svg viewBox="0 0 100 100" class="cobweb-svg">
      <path d="M0,0 L100,0 M0,0 L85,45 M0,0 L45,85 M0,0 L0,100" stroke="rgba(249,115,22,0.65)" stroke-width="1.2" fill="none" />
      <path d="M25,0 Q23,12 0,25 M50,0 Q44,24 0,50 M75,0 Q65,37 0,75 M100,0 Q85,50 0,100" stroke="rgba(249,115,22,0.4)" stroke-width="1" fill="none" />
      <path d="M0,0 L70,70" stroke="rgba(249,115,22,0.5)" stroke-width="1" fill="none" />
      <circle cx="70" cy="70" r="3" fill="#f97316" />
      <line x1="70" y1="70" x2="70" y2="88" stroke="rgba(249,115,22,0.7)" stroke-width="0.8" stroke-dasharray="2,2" />
      <g transform="translate(66, 88)">
        <ellipse cx="4" cy="4" rx="3.5" ry="4" fill="#a855f7" />
        <path d="M1,2 Q-3,1 -2,6 M1,4 Q-4,4 -3,9 M7,2 Q11,1 10,6 M7,4 Q12,4 11,9" stroke="#c084fc" stroke-width="0.8" fill="none" />
      </g>
    </svg>`;
    const tr = el('div', undefined, 'corner-decor corner-tr cobweb-decor');
    tr.innerHTML = `<svg viewBox="0 0 100 100" class="cobweb-svg flip-x">
      <path d="M0,0 L100,0 M0,0 L85,45 M0,0 L45,85 M0,0 L0,100" stroke="rgba(249,115,22,0.65)" stroke-width="1.2" fill="none" />
      <path d="M25,0 Q23,12 0,25 M50,0 Q44,24 0,50 M75,0 Q65,37 0,75 M100,0 Q85,50 0,100" stroke="rgba(249,115,22,0.4)" stroke-width="1" fill="none" />
    </svg>`;
    container.append(tl, tr);
  } else if (cornerKind === 'leaves') {
    const tl = el('div', undefined, 'corner-decor corner-tl leaves-decor');
    tl.innerHTML = `<svg viewBox="0 0 80 80" class="leaves-svg">
      <path d="M5,5 Q25,2 35,25 Q15,35 5,5 Z" fill="rgba(245,158,11,0.85)" />
      <path d="M2,18 Q18,25 22,45 Q5,48 2,18 Z" fill="rgba(180,83,9,0.85)" />
      <path d="M22,2 Q38,12 40,32 Q25,32 22,2 Z" fill="rgba(239,68,68,0.75)" />
    </svg>`;
    const tr = el('div', undefined, 'corner-decor corner-tr leaves-decor');
    tr.innerHTML = `<div class="corner-turkey-badge">🦃</div>
      <svg viewBox="0 0 80 80" class="leaves-svg flip-x">
        <path d="M5,5 Q25,2 35,25 Q15,35 5,5 Z" fill="rgba(245,158,11,0.85)" />
        <path d="M2,18 Q18,25 22,45 Q5,48 2,18 Z" fill="rgba(180,83,9,0.85)" />
      </svg>`;
    container.append(tl, tr);
  } else if (cornerKind === 'lights') {
    const lightsBar = el('div', undefined, 'xmas-lights-garland');
    lightsBar.innerHTML = `<svg viewBox="0 0 600 36" preserveAspectRatio="none" class="xmas-lights-svg">
      <path d="M0,6 Q75,22 150,6 Q225,22 300,6 Q375,22 450,6 Q525,22 600,6" stroke="#15803d" stroke-width="2" fill="none" />
      <circle cx="75" cy="18" r="4.5" class="xmas-bulb bulb-red" />
      <circle cx="150" cy="8" r="4.5" class="xmas-bulb bulb-gold" />
      <circle cx="225" cy="18" r="4.5" class="xmas-bulb bulb-blue" />
      <circle cx="300" cy="8" r="4.5" class="xmas-bulb bulb-green" />
      <circle cx="375" cy="18" r="4.5" class="xmas-bulb bulb-red" />
      <circle cx="450" cy="8" r="4.5" class="xmas-bulb bulb-gold" />
      <circle cx="525" cy="18" r="4.5" class="xmas-bulb bulb-blue" />
    </svg>`;
    const bl = el('div', '🧦', 'corner-decor corner-bl stocking-decor');
    const br = el('div', '🎄', 'corner-decor corner-br stocking-decor');
    container.append(lightsBar, bl, br);
  } else if (cornerKind === 'crown' || cornerKind === 'diamonds') {
    const tl = el('div', cornerKind === 'crown' ? '👑' : '💎', 'corner-decor corner-tl bday-decor');
    const tr = el('div', '🎂', 'corner-decor corner-tr bday-decor');
    container.append(tl, tr);
  } else if (cornerKind === 'hearts') {
    const tl = el('div', '💖', 'corner-decor corner-tl bday-decor');
    const tr = el('div', '💝', 'corner-decor corner-tr bday-decor');
    container.append(tl, tr);
  } else if (cornerKind === 'stars' || cornerKind === 'sparkles') {
    const tl = el('div', '✨', 'corner-decor corner-tl bday-decor');
    const tr = el('div', '🎆', 'corner-decor corner-tr bday-decor');
    container.append(tl, tr);
  }
  return container;
}


// Homelab Flight Deck Micro-Telemetry Component
function createFlightDeck() {
  const strip = el('div', undefined, 'flightdeck-strip');
  
  // CPU Temp
  const tempMet = el('div', undefined, 'fd-metric');
  tempMet.title = 'Alarm Pi 4 CPU Temperature';
  const tempVal = el('span', '--°C', 'fd-val');
  const tempBar = el('span', undefined, 'fd-bar');
  const tempFill = el('span', undefined, 'fd-bar-fill');
  tempBar.append(tempFill);
  tempMet.append(el('span', '🌡', 'fd-icon'), tempVal, tempBar);

  // RAM Usage
  const memMet = el('div', undefined, 'fd-metric');
  memMet.title = 'RAM Utilization';
  const memVal = el('span', '--G', 'fd-val');
  const memBar = el('span', undefined, 'fd-bar');
  const memFill = el('span', undefined, 'fd-bar-fill');
  memBar.append(memFill);
  memMet.append(el('span', '🧠', 'fd-icon'), memVal, memBar);

  // Docker
  const dckMet = el('div', undefined, 'fd-metric');
  dckMet.title = 'Docker Container Health';
  const dckVal = el('span', '-- UP', 'fd-val');
  dckMet.append(el('span', '⚡', 'fd-icon'), dckVal);

  // Load
  const loadMet = el('div', undefined, 'fd-metric');
  loadMet.title = '1-minute CPU Load Average';
  const loadVal = el('span', 'L: --', 'fd-val');
  loadMet.append(el('span', '⏱', 'fd-icon'), loadVal);

  strip.append(tempMet, memMet, dckMet, loadMet);

  async function updateVitals() {
    try {
      const v = await api('/api/vitals');
      if (v.cpuTemp !== null) {
        tempVal.textContent = `${v.cpuTemp}°C`;
        const tPct = Math.min(100, Math.max(0, ((v.cpuTemp - 30) / 45) * 100));
        tempFill.style.width = `${tPct}%`;
        tempFill.className = 'fd-bar-fill' + (v.cpuTemp > 68 ? ' alert' : v.cpuTemp > 55 ? ' warn' : '');
      }
      if (v.mem) {
        tempMet.title = `Pi 4 CPU Temp: ${v.cpuTemp}°C`;
        memVal.textContent = `${v.mem.usedGb}/${v.mem.totalGb}G`;
        memFill.style.width = `${v.mem.percent}%`;
        memFill.className = 'fd-bar-fill' + (v.mem.percent > 85 ? ' alert' : v.mem.percent > 70 ? ' warn' : '');
        memMet.title = `RAM: ${v.mem.usedGb}GB of ${v.mem.totalGb}GB (${v.mem.percent}%)`;
      }
      if (v.docker) {
        dckVal.textContent = `${v.docker.running}/${v.docker.total} UP`;
        dckMet.title = `Docker Containers: ${v.docker.running} running out of ${v.docker.total}`;
      }
      if (v.load && v.load.length) {
        loadVal.textContent = `L:${v.load[0].toFixed(2)}`;
        loadMet.title = `Load Average: 1m=${v.load[0]}, 5m=${v.load[1]}, 15m=${v.load[2]}`;
      }
    } catch {}
  }

  updateVitals();
  const iv = setInterval(updateVitals, 5000);
  return { el: strip, stop: () => clearInterval(iv) };
}

// ---------------------------------------------------------------------------
// VIEW 1: TIME & MULTI-CATEGORY HEADLINES WITH REAL IMAGES & HUD
// ---------------------------------------------------------------------------
async function clock() {
  app.replaceChildren();

  // CRT Scanlines Overlay
  const crt = el('div', undefined, 'crt-overlay');
  
  // Ambient Backdrop Image
  const backdrop = el('img', undefined, 'backdrop-img');
  backdrop.src = '/landscapes/clear-night.jpg';
  backdrop.alt = 'ambient scene';
  const overlay = el('div', undefined, 'gradient-overlay');
  app.append(backdrop, overlay, crt);

  const content = el('div', undefined, 'content');
  
  // Header eyebrow
  const eyebrow = el('div', undefined, 'eyebrow');
  eyebrow.append(el('span', 'AMIR OS // HEADLINES WIRE'), el('span', 'LIVE FEED', 'muted'));
  content.append(eyebrow);

  // (Flight deck extracted to dedicated top ticker bar)

  // Big Clock & Date
  const clockRow = el('div', undefined, 'clock-row');
  const clockEl = el('div', '', 'clock');
  const dateEl = el('div', '', 'date');
  clockRow.append(clockEl, dateEl);
  content.append(clockRow);

  function updateClock() {
    const now = new Date();
    clockEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    dateEl.textContent = now.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
  }
  updateClock();
  setInterval(updateClock, 1000);

  // Category Filter Bar (Pills)
  const catBar = el('div', undefined, 'cat-bar');
  const categories = [
    { id: 'all', label: '1:ALL' },
    { id: 'rams', label: '2:RAMS' },
    { id: 'sixers', label: '3:76ERS' },
    { id: 'tech', label: '4:TECH' },
    { id: 'sports', label: '5:SPORTS' },
    { id: 'gaming', label: '6:XBOX' },
    { id: 'movies', label: '7:MOVIES' }
  ];

  let selectedCat = load('headlines-cat') || 'all';
  let allItems = [];
  let items = [];
  let idx = 0;
  let autoTimer = null;
  let autoActive = true;
  let cycleElapsed = 0;

  const pillEls = {};
  for (const c of categories) {
    const pill = el('button', c.label, 'cat-pill' + (c.id === selectedCat ? ' active' : ''));
    pill.onclick = () => {
      selectedCat = c.id;
      save('headlines-cat', selectedCat);
      for (const k in pillEls) pillEls[k].classList.toggle('active', k === selectedCat);
      filterItems();
      updateGameDayBanner();
    };
    pillEls[c.id] = pill;
    catBar.appendChild(pill);
  }
  content.append(catBar);

  // Game Day Alert Matchup Banner
  const gameDayBanner = el('div', undefined, 'gameday-banner');
  gameDayBanner.style.display = 'none';
  content.append(gameDayBanner);

  // Headlines Card with Relevant Thumbnail
  const card = el('div', undefined, 'news-card');
  const thumb = el('img', undefined, 'news-thumb');
  thumb.alt = 'headline thumbnail';
  thumb.src = '/landscapes/clear-night.jpg';

  const body = el('div', undefined, 'news-body');
  const meta = el('div', undefined, 'news-meta');
  const srcBadge = el('span', 'HEADLINES', 'src-badge');
  const freshBadge = el('span', '⚡ FRESH', 'fresh-badge');
  freshBadge.style.display = 'none';
  const timeBadge = el('span', '', 'muted');
  const countBadge = el('span', '', 'muted');
  const peekBtn = el('button', 'PEEK [p]', 'peek-btn');
  meta.append(srcBadge, freshBadge, timeBadge, countBadge, peekBtn);

  const titleLink = el('a', 'Loading multi-source headlines…', 'news-title');
  titleLink.target = '_blank';
  titleLink.rel = 'noopener noreferrer';
  body.append(meta, titleLink);

  card.append(thumb, body);
  content.append(card);

  // 15s Glowing HUD Progress Countdown Bar
  const progressBar = el('div', undefined, 'hud-progress-bar');
  const progressFill = el('div', undefined, 'hud-progress-fill');
  progressBar.append(progressFill);
  content.append(progressBar);

  // Controls Row
  const controls = el('div', undefined, 'controls');
  const prevBtn = el('button', '◀', 'c-btn');
  prevBtn.title = 'Previous story [h or ←]';
  const nextBtn = el('button', '▶', 'c-btn');
  nextBtn.title = 'Next story [l or →]';
  const autoBtn = el('button', 'AUTO: ON', 'c-btn');
  autoBtn.title = 'Toggle Auto-cycle [Space]';
  const reloadBtn = el('button', '⟳', 'c-btn');
  reloadBtn.title = 'Refresh Wire [r]';
  const statusPill = el('span', '15s CYCLE', 'status-pill');
  controls.append(prevBtn, nextBtn, autoBtn, reloadBtn, statusPill);
  content.append(controls);

  // Quick Peek Terminal Drawer
  const peekDrawer = el('div', undefined, 'peek-drawer');
  const peekHeader = el('div', undefined, 'peek-header');
  const peekBadge = el('span', 'AMIR OS // STORY BRIEFING', 'src-badge');
  const peekClose = el('button', '✕ CLOSE [Esc]', 'c-btn');
  peekHeader.append(peekBadge, peekClose);
  const peekTitle = el('div', '', 'peek-title');
  const peekSummary = el('div', '', 'peek-summary');
  const peekFooter = el('div', undefined, 'peek-footer');
  const peekMeta = el('span', '', 'muted');
  const peekLink = el('a', 'OPEN STORY ↗', 'c-btn');
  peekLink.target = '_blank';
  peekLink.rel = 'noopener noreferrer';
  peekFooter.append(peekMeta, peekLink);
  peekDrawer.append(peekHeader, peekTitle, peekSummary, peekFooter);
  app.append(peekDrawer);

  app.append(content);

  function togglePeek() {
    if (peekDrawer.classList.contains('open')) closePeek();
    else openPeek();
  }
  function openPeek() {
    if (!items.length) return;
    const it = items[idx % items.length];
    peekBadge.textContent = `${it.source.toUpperCase()} // BRIEFING`;
    peekBadge.className = 'src-badge cat-' + (it.cat || 'tech');
    peekTitle.textContent = it.title;
    peekSummary.textContent = it.summary || 'No extended summary provided in feed. Click below to view the full original article.';
    peekMeta.textContent = `${it.source} · ${(idx % items.length) + 1}/${items.length}`;
    peekLink.href = it.url;
    peekDrawer.classList.add('open');
  }
  function closePeek() {
    peekDrawer.classList.remove('open');
  }

  peekBtn.onclick = togglePeek;
  peekClose.onclick = closePeek;
  thumb.onclick = togglePeek;
  thumb.style.cursor = 'pointer';

  function filterItems() {
    if (!allItems.length) return;
    if (selectedCat === 'all') items = allItems;
    else items = allItems.filter(x => x.cat === selectedCat);
    if (!items.length) items = allItems;
    idx = 0;
    cycleElapsed = 0;
    renderHeadline();
  }

  function renderHeadline() {
    if (!items.length) return;
    const item = items[idx % items.length];
    titleLink.textContent = item.title;
    titleLink.href = item.url;
    srcBadge.textContent = item.source.toUpperCase();
    srcBadge.className = 'src-badge cat-' + (item.cat || 'tech');
    countBadge.textContent = `${(idx % items.length) + 1}/${items.length}`;
    
    if (item.date) {
      const d = new Date(item.date);
      timeBadge.textContent = !isNaN(d) ? d.toLocaleDateString([], { month: 'short', day: 'numeric' }) : '';
      const ageMs = Date.now() - d.getTime();
      freshBadge.style.display = (ageMs > 0 && ageMs < 3600000) ? 'inline-block' : 'none';
    } else {
      timeBadge.textContent = '';
      freshBadge.style.display = 'none';
    }
    
    // If the article has an image, use it for thumbnail and backdrop
    if (item.image) {
      thumb.src = item.image;
      thumb.style.display = 'block';
      thumb.onerror = () => { thumb.style.display = 'none'; };
      backdrop.src = item.image;
      backdrop.onerror = () => { backdrop.src = '/landscapes/clear-night.jpg'; };
    } else {
      thumb.style.display = 'none';
      backdrop.src = '/landscapes/clear-night.jpg';
    }

    if (peekDrawer.classList.contains('open')) openPeek();
  }

  function startCycle() {
    if (autoTimer) clearInterval(autoTimer);
    cycleElapsed = 0;
    if (autoActive) {
      progressFill.style.opacity = '1';
      autoTimer = setInterval(() => {
        if (!document.hidden && items.length) {
          cycleElapsed += 100;
          const ratio = Math.max(0, 1 - (cycleElapsed / 15000));
          progressFill.style.transform = `scaleX(${ratio})`;
          if (cycleElapsed >= 15000) {
            cycleElapsed = 0;
            idx = (idx + 1) % items.length;
            renderHeadline();
          }
        }
      }, 100);
      autoBtn.textContent = 'AUTO: ON';
      statusPill.textContent = '15s CYCLE';
    } else {
      progressFill.style.opacity = '0.2';
      progressFill.style.transform = 'scaleX(1)';
      autoBtn.textContent = 'AUTO: OFF';
      statusPill.textContent = 'PAUSED';
    }
  }

  function prevHeadline() {
    if (!items.length) return;
    idx = (idx - 1 + items.length) % items.length;
    cycleElapsed = 0;
    renderHeadline();
  }

  function nextHeadline() {
    if (!items.length) return;
    idx = (idx + 1) % items.length;
    cycleElapsed = 0;
    renderHeadline();
  }

  prevBtn.onclick = prevHeadline;
  nextBtn.onclick = nextHeadline;

  autoBtn.onclick = () => {
    autoActive = !autoActive;
    startCycle();
  };

  reloadBtn.onclick = async () => {
    statusPill.textContent = 'RELOADING…';
    await fetchHeadlines();
    statusPill.textContent = autoActive ? '15s CYCLE' : 'PAUSED';
  };

  // Keyboard Hotkeys
  window.addEventListener('keydown', (e) => {
    if (document.activeElement && ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    if (e.code === 'Space') {
      e.preventDefault();
      autoActive = !autoActive;
      startCycle();
    } else if (e.key === 'ArrowLeft' || e.key === 'h') {
      prevHeadline();
    } else if (e.key === 'ArrowRight' || e.key === 'l') {
      nextHeadline();
    } else if (e.key === 'p') {
      togglePeek();
    } else if (e.key === 'Escape') {
      closePeek();
    } else if (e.key === 'r') {
      reloadBtn.click();
    } else if (e.key >= '1' && e.key <= '7') {
      const catObj = categories[Number(e.key) - 1];
      if (catObj && pillEls[catObj.id]) pillEls[catObj.id].click();
    }
  });

  let sportsSchedule = null;
  function updateGameDayBanner() {
    if (!sportsSchedule) return;
    let match = null;
    let icon = '🏈';
    if (selectedCat === 'rams' && sportsSchedule.rams) {
      match = sportsSchedule.rams;
      icon = '🏈';
    } else if (selectedCat === 'sixers' && sportsSchedule.sixers) {
      match = sportsSchedule.sixers;
      icon = '🏀';
    } else if (selectedCat === 'all') {
      if (sportsSchedule.rams?.isToday) { match = sportsSchedule.rams; icon = '🏈'; }
      else if (sportsSchedule.sixers?.isToday) { match = sportsSchedule.sixers; icon = '🏀'; }
    }
    if (match) {
      gameDayBanner.replaceChildren();
      const statusPrefix = match.isToday ? 'GAME DAY TODAY' : (match.isTomorrow ? 'GAME TOMORROW' : 'NEXT UP');
      gameDayBanner.append(
        el('span', `${icon} ${statusPrefix}: ${match.shortName || match.name}`, 'matchup'),
        el('span', match.status || new Date(match.date).toLocaleDateString([], { weekday: 'short', month: 'numeric', day: 'numeric', hour: 'numeric', minute: '2-digit' }), 'match-time')
      );
      gameDayBanner.style.display = 'flex';
    } else {
      gameDayBanner.style.display = 'none';
    }
  }

  async function checkGameDay() {
    try {
      sportsSchedule = await api('/api/gameday');
      const teams = [
        { id: 'rams', data: sportsSchedule.rams, label: 'RAMS' },
        { id: 'sixers', data: sportsSchedule.sixers, label: '76ERS' }
      ];
      for (const t of teams) {
        const pill = pillEls[t.id];
        if (!pill) continue;
        pill.querySelectorAll('.gameday-badge').forEach(b => b.remove());
        if (t.data && (t.data.isToday || t.data.isTomorrow)) {
          pill.classList.add('gameday-pill');
          const badge = el('span', t.data.isToday ? '⚡ TODAY' : '⚡ TMRW', 'gameday-badge');
          pill.appendChild(badge);
          pill.title = `${t.label}: ${t.data.shortName || t.data.name} (${t.data.status || ''})`;
        } else {
          pill.classList.remove('gameday-pill');
          pill.title = '';
        }
      }
      updateGameDayBanner();
    } catch {}
  }

  async function fetchHeadlines() {
    try {
      const d = await api('/api/headlines');
      if (d.items && d.items.length) {
        allItems = d.items;
        filterItems();
        startCycle();
      }
    } catch (e) {
      titleLink.textContent = 'Headlines unavailable: ' + e.message;
    }
  }

  await fetchHeadlines();
  checkGameDay();
  setInterval(() => { if (!document.hidden) fetchHeadlines(); }, 900000);
  setInterval(() => { if (!document.hidden) checkGameDay(); }, 1800000);
}

// ---------------------------------------------------------------------------
// VIEW 2: WEATHER & ANIMATED CONDITION LANDSCAPES & RADAR
// ---------------------------------------------------------------------------
async function weather() {
  app.replaceChildren();

  // CRT Scanlines
  const crt = el('div', undefined, 'crt-overlay');

  // Default to Houston, TX
  let saved = load('weather-location') || {
    name: 'Houston, TX',
    lat: 29.9899,
    lon: -95.5202
  };

  // Restore last known condition to prevent image flickering
  const lastCond = load('weather-last-cond') || {
    image: '/landscapes/clouds-night.jpg',
    anim: 'fog'
  };

  const backdrop = el('img', undefined, 'backdrop-img');
  backdrop.src = lastCond.image;
  backdrop.alt = 'weather condition landscape';
  backdrop.onerror = () => { backdrop.src = '/landscapes/clouds-day.jpg'; };

  const overlay = el('div', undefined, 'gradient-overlay');
  let atmosphere = createAtmosphere(lastCond.anim);

  // Radar Doppler & County Boundaries Layers
  const radarCountiesLayer = el('div', undefined, 'radar-counties-layer');
  const radarLayer = el('div', undefined, 'radar-layer');

  app.append(backdrop, overlay, atmosphere, radarCountiesLayer, radarLayer, crt);

  const content = el('div', undefined, 'content');

  // Eyebrow with city name & radar/city buttons
  const eyebrow = el('div', undefined, 'eyebrow');
  const cityTitle = el('span', `WEATHER // ${saved.name.toUpperCase()}`);
  const eyeControls = el('div', undefined, 'controls');
  const radarToggle = el('button', '🛰 RADAR', 'c-btn radar-btn');
  const searchToggle = el('button', '📍 CITY', 'c-btn');
  eyeControls.append(radarToggle, searchToggle);
  eyebrow.append(cityTitle, eyeControls);
  content.append(eyebrow);

  // (Flight deck extracted to dedicated top ticker bar)

  // Severe Weather Alert Banner
  const severeBanner = el('div', undefined, 'severe-banner');
  severeBanner.style.display = 'none';
  content.append(severeBanner);

  async function checkAlerts() {
    try {
      const a = await api('/api/alerts');
      if (a.alerts && a.alerts.length) {
        severeBanner.replaceChildren();
        severeBanner.append(el('span', '⚠️ ' + a.alerts[0].event + ': ' + (a.alerts[0].headline || a.alerts[0].event)));
        severeBanner.style.display = 'flex';
      } else {
        severeBanner.style.display = 'none';
      }
    } catch {}
  }
  checkAlerts();
  setInterval(() => { if (!document.hidden) checkAlerts(); }, 300000);

  // Hidden search form
  const searchBox = el('div', undefined, 'city-search-box');
  searchBox.style.display = 'none';
  const cityInput = el('input');
  cityInput.placeholder = 'Type city (e.g. Austin, London)…';
  const citySubmit = el('button', 'GO', 'c-btn');
  searchBox.append(cityInput, citySubmit);
  content.append(searchBox);

  const searchResults = el('div', undefined, 'controls');
  searchResults.style.display = 'none';
  searchResults.style.flexWrap = 'wrap';
  content.append(searchResults);

  searchToggle.onclick = () => {
    searchBox.style.display = searchBox.style.display === 'none' ? 'flex' : 'none';
    if (searchBox.style.display === 'flex') cityInput.focus();
    else searchResults.style.display = 'none';
  };

  citySubmit.onclick = async () => {
    const q = cityInput.value.trim();
    if (q.length < 2) return;
    try {
      searchResults.replaceChildren(el('span', 'Searching…', 'muted'));
      searchResults.style.display = 'flex';
      const d = await api('/api/geocode?q=' + encodeURIComponent(q));
      searchResults.replaceChildren();
      if (!d.results?.length) {
        searchResults.append(el('span', 'No cities found', 'muted'));
        return;
      }
      for (const city of d.results.slice(0, 4)) {
        const b = el('button', `${city.name}, ${city.admin1 || city.country}`, 'c-btn');
        b.onclick = () => {
          saved = { lat: city.latitude, lon: city.longitude, name: `${city.name}, ${city.admin1 || city.country}` };
          save('weather-location', saved);
          cityTitle.textContent = `WEATHER // ${saved.name.toUpperCase()}`;
          searchBox.style.display = 'none';
          searchResults.style.display = 'none';
          updateWeather();
        };
        searchResults.append(b);
      }
    } catch (e) {
      searchResults.replaceChildren(el('span', 'Error: ' + e.message, 'muted'));
    }
  };

  // Celestial Solar & Lunar Path Arc
  const celestialBox = el('div', undefined, 'celestial-box');
  celestialBox.innerHTML = `
    <svg class="celestial-svg" viewBox="0 0 90 28">
      <path d="M 5,25 Q 45,3 85,25" fill="none" stroke="rgba(100,180,255,0.3)" stroke-dasharray="2,2" stroke-width="1.2"/>
      <circle id="celestial-orb" cx="45" cy="14" r="3.5" fill="#ffd100" style="filter: drop-shadow(0 0 4px #ffd100); transition: all 0.5s ease;"/>
    </svg>
    <div class="celestial-times"><span id="sunrise-lbl">☼ --:--</span><span id="sunset-lbl">☽ --:--</span></div>
  `;

  // Weather Main Temp & Condition Row with Celestial Arc on right
  const hero = el('div', undefined, 'weather-hero');
  const tempCol = el('div', undefined, 'weather-temp-col');
  const tempEl = el('div', '—°F', 'temp');
  const badgeEl = el('div', 'Loading conditions…', 'condition-badge');
  const feelsEl = el('div', '', 'feels-like');
  const heroInfo = el('div', undefined, 'weather-cond-col');
  heroInfo.append(badgeEl, feelsEl);
  tempCol.append(tempEl, heroInfo);
  hero.append(tempCol, celestialBox);
  content.append(hero);

  // Weather Metrics Row with Wind Compass Arrow
  const metrics = el('div', undefined, 'metrics-row');
  const rhEl = el('span', '💧 --% RH', 'metric-pill');
  
  const windEl = el('span', undefined, 'metric-pill');
  const windArrow = el('span', '↑', 'wind-arrow');
  const windText = el('span', '💨 -- mph');
  windEl.append(windArrow, windText);

  const precipEl = el('span', '🌧 0.00"', 'metric-pill');
  metrics.append(rhEl, windEl, precipEl);
  content.append(metrics);

  // 3-Day Forecast Bar
  const forecastBar = el('div', undefined, 'forecast-bar');
  content.append(forecastBar);

  app.append(content);

  // Radar Loop Management
  let radarActive = false;
  let radarTimer = null;
  let radarFrames = [];
  let radarHost = 'https://tilecache.rainviewer.com';
  let radarIdx = 0;

  async function fetchRadar() {
    try {
      const rd = await api('/api/radar');
      radarHost = rd.host || 'https://tilecache.rainviewer.com';
      radarFrames = rd.frames || [];
    } catch {}
  }

  function startRadarLoop() {
    if (radarTimer) clearInterval(radarTimer);
    if (!radarFrames.length) return;
    // Calculate tile for saved lat/lon at zoom 6
    const n = 64; // 2^6
    const tileX = Math.floor((saved.lon + 180) / 360 * n);
    const latRad = saved.lat * Math.PI / 180;
    const tileY = Math.floor((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2 * n);
    
    // Set US county boundaries overlay tile from Iowa Environmental Mesonet (TMS/XYZ)
    const countiesUrl = `https://mesonet.agron.iastate.edu/c/tile.py/1.0.0/uscounties/6/${tileX}/${tileY}.png`;
    radarCountiesLayer.style.backgroundImage = `url('${countiesUrl}')`;

    const updateFrame = () => {
      const p = radarFrames[radarIdx % radarFrames.length];
      const tileUrl = `${radarHost}${p}/512/6/${tileX}/${tileY}/2/1_1.png`;
      radarLayer.style.backgroundImage = `url('${tileUrl}')`;
      radarIdx = (radarIdx + 1) % radarFrames.length;
    };
    updateFrame();
    radarTimer = setInterval(updateFrame, 900);
  }

  radarToggle.onclick = async () => {
    radarActive = !radarActive;
    radarToggle.classList.toggle('active', radarActive);
    radarLayer.classList.toggle('active', radarActive);
    radarCountiesLayer.classList.toggle('active', radarActive);
    if (radarActive) {
      if (!radarFrames.length) await fetchRadar();
      startRadarLoop();
    } else {
      if (radarTimer) clearInterval(radarTimer);
      radarLayer.style.backgroundImage = 'none';
      radarCountiesLayer.style.backgroundImage = 'none';
    }
  };

  // Compass Cardinal Helper
  function degToCompass(deg) {
    const val = Math.floor((deg / 22.5) + 0.5);
    const arr = ['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW'];
    return arr[val % 16];
  }

  // WMO Condition Mapper
  function mapCondition(code, isDay) {
    if (code === 0) {
      return {
        label: isDay ? 'Clear Skies' : 'Clear Night',
        image: isDay ? '/landscapes/clear-day.jpg' : '/landscapes/clear-night.jpg',
        anim: isDay ? 'sun' : null
      };
    }
    if (code === 1 || code === 2) {
      return {
        label: isDay ? 'Partly Cloudy' : 'Fair Night',
        image: isDay ? '/landscapes/clouds-day.jpg' : '/landscapes/clouds-night.jpg',
        anim: isDay ? 'sun' : null
      };
    }
    if (code === 3) {
      return {
        label: isDay ? 'Overcast Skies' : 'Cloudy Night',
        image: isDay ? '/landscapes/clouds-day.jpg' : '/landscapes/clouds-night.jpg',
        anim: 'fog'
      };
    }
    if (code === 45 || code === 48) {
      return { label: 'Fog / Mist', image: '/landscapes/fog.jpg', anim: 'fog' };
    }
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
      return { label: 'Rain Showers', image: '/landscapes/rain.jpg', anim: 'rain' };
    }
    if (code >= 95) {
      return { label: 'Thunderstorm', image: '/landscapes/thunder.jpg', anim: 'thunder' };
    }
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
      return { label: 'Snowfall', image: '/landscapes/snow.jpg', anim: 'snow' };
    }
    return {
      label: 'Cloudy',
      image: isDay ? '/landscapes/clouds-day.jpg' : '/landscapes/clouds-night.jpg',
      anim: null
    };
  }

  async function updateWeather() {
    try {
      const d = await api(`/api/weather?lat=${saved.lat}&lon=${saved.lon}`);
      const c = d.current;
      const isDay = c.is_day === 1;
      const cond = mapCondition(c.weather_code, isDay);

      // Preload image before switching to ensure zero flicker
      if (!backdrop.src.endsWith(cond.image)) {
        const pre = new Image();
        pre.onload = () => { backdrop.src = cond.image; };
        pre.src = cond.image;
      }
      save('weather-last-cond', { image: cond.image, anim: cond.anim });

      const newAtmosphere = createAtmosphere(cond.anim);
      atmosphere.replaceWith(newAtmosphere);
      atmosphere = newAtmosphere;

      // Update metrics
      tempEl.textContent = `${Math.round(c.temperature_2m)}°F`;
      badgeEl.textContent = cond.label;
      feelsEl.textContent = `Feels like ${Math.round(c.apparent_temperature)}°F`;

      rhEl.textContent = `💧 ${c.relative_humidity_2m}% RH`;
      
      const compass = degToCompass(c.wind_direction_10m || 0);
      windArrow.style.transform = `rotate(${c.wind_direction_10m || 0}deg)`;
      windText.textContent = ` ${compass} ${Math.round(c.wind_speed_10m)} mph`;

      precipEl.textContent = `🌧 ${c.precipitation.toFixed(2)}"`;

      // Update Celestial Arc
      if (d.daily && d.daily.sunrise && d.daily.sunset) {
        const riseDate = new Date(d.daily.sunrise[0]);
        const setDate = new Date(d.daily.sunset[0]);
        const riseEl = document.getElementById('sunrise-lbl');
        const setEl = document.getElementById('sunset-lbl');
        if (riseEl) riseEl.textContent = `☼ ${riseDate.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}`;
        if (setEl) setEl.textContent = `☽ ${setDate.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}`;

        const nowMs = Date.now();
        const isDaytime = nowMs >= riseDate.getTime() && nowMs <= setDate.getTime();
        let progress = 0.5;
        const orb = document.getElementById('celestial-orb');
        if (orb) {
          if (isDaytime) {
            progress = Math.min(1, Math.max(0, (nowMs - riseDate.getTime()) / (setDate.getTime() - riseDate.getTime())));
            orb.setAttribute('fill', '#ffd100');
            orb.style.filter = 'drop-shadow(0 0 5px #ffd100)';
          } else {
            progress = 0.85; // evening/night position
            orb.setAttribute('fill', '#d8e5ff');
            orb.style.filter = 'drop-shadow(0 0 5px #8bb5ff)';
          }
          const t = progress;
          const cx = (1-t)*(1-t)*5 + 2*(1-t)*t*45 + t*t*85;
          const cy = (1-t)*(1-t)*25 + 2*(1-t)*t*3 + t*t*25;
          orb.setAttribute('cx', cx.toFixed(1));
          orb.setAttribute('cy', cy.toFixed(1));
        }
      }

      // Update 3-Day Forecast
      forecastBar.replaceChildren();
      if (d.daily && d.daily.time) {
        d.daily.time.slice(0, 3).forEach((day, i) => {
          const item = el('div', undefined, 'forecast-day');
          const dayName = i === 0 ? 'Today' : new Date(day + 'T12:00').toLocaleDateString([], { weekday: 'short' });
          const high = Math.round(d.daily.temperature_2m_max[i]);
          const low = Math.round(d.daily.temperature_2m_min[i]);
          item.append(el('b', dayName), el('span', `${high}° / ${low}°`));
          forecastBar.append(item);
        });
      }
    } catch (e) {
      badgeEl.textContent = 'Weather error: ' + e.message;
    }
  }

  await updateWeather();
  setInterval(() => { if (!document.hidden) updateWeather(); }, 900000);
}

// ---------------------------------------------------------------------------
// VIEW 3: NETWORK TELEMETRY (PRESERVED)
// ---------------------------------------------------------------------------
async function network() {
  try {
    const d = await api('/api/status');
    app.replaceChildren();
    const content = el('div', undefined, 'content');
    const header = el('div', undefined, 'eyebrow');
    header.append(el('div', 'LAB OBSERVATORY // NETWORK'), el('span', `${d.devices.filter(x => x.reachable).length}/${d.devices.length} reachable`));
    content.append(header);

    // Micro-telemetry Flight Deck
    const flightDeck = createFlightDeck();
    content.append(flightDeck.el);

    const grid = el('div', undefined, 'network');
    for (const dev of d.devices) {
      const b = el('div', undefined, 'device ' + (dev.reachable ? 'online' : ''));
      b.append(el('strong', dev.name), el('span', `${dev.ip} (${dev.latency ? dev.latency + 'ms' : 'down'})`, 'ip'));
      grid.append(b);
    }
    content.append(grid);
    app.append(content);
  } catch (e) {
    app.replaceChildren(el('div', 'Telemetry unavailable: ' + e.message));
  }
}

// ---------------------------------------------------------------------------
// VIEW 4: SEASONAL & OBSIDIAN STUDY CALENDAR
// ---------------------------------------------------------------------------
const SEASONS = {
  halloween: {
    id: 'halloween',
    name: '🎃 HALLOWEEN',
    badge: '🎃 HALLOWEEN',
    image: '/landscapes/clouds-night.jpg',
    anim: 'halloween',
    corner: 'cobweb',
    primaryColor: '#f97316',
    holidays: { '10-31': '🎃 HALLOWEEN' }
  },
  thanksgiving: {
    id: 'thanksgiving',
    name: '🦃 THANKSGIVING',
    badge: '🦃 THANKSGIVING',
    image: '/landscapes/fog.jpg',
    anim: 'autumn',
    corner: 'leaves',
    primaryColor: '#f59e0b',
    holidays: { '11-11': '🎖 VETERANS', '11-26': '🦃 THANKSGIVING', '11-27': '🦃 THANKSGIVING', '11-28': '🦃 THANKSGIVING' }
  },
  christmas: {
    id: 'christmas',
    name: '🎄 CHRISTMAS',
    badge: '🎄 CHRISTMAS',
    image: '/landscapes/snow.jpg',
    anim: 'snow',
    corner: 'lights',
    primaryColor: '#ef4444',
    holidays: { '12-24': '🕯 XMAS EVE', '12-25': '🎅 CHRISTMAS', '12-31': '✨ NEW YEAR EVE' }
  },
  newyear: {
    id: 'newyear',
    name: '🎉 NEW YEAR',
    badge: '🎉 NEW YEAR',
    image: '/landscapes/clear-night.jpg',
    anim: 'fireworks',
    corner: 'sparkles',
    primaryColor: '#ffd100',
    holidays: { '01-01': '🎉 NEW YEAR DAY', '01-02': '✨ 2027' }
  },
  mlk: {
    id: 'mlk',
    name: '🕊️ MLK DAY',
    badge: '🕊️ MLK DAY',
    image: '/landscapes/clouds-day.jpg',
    anim: 'sun',
    corner: 'stars',
    primaryColor: '#38bdf8',
    holidays: { '01-19': '🕊️ MLK DAY', '01-20': '🕊️ MLK DAY' }
  },
  valentines: {
    id: 'valentines',
    name: '💖 VALENTINES',
    badge: '💖 VALENTINES',
    image: '/landscapes/clear-day.jpg',
    anim: 'hearts',
    corner: 'hearts',
    primaryColor: '#ec4899',
    holidays: { '02-14': '💖 VALENTINE' }
  },
  spring: {
    id: 'spring',
    name: '🌸 SPRING',
    badge: '🌸 SPRING',
    image: '/landscapes/clear-day.jpg',
    anim: 'spring',
    corner: 'stars',
    primaryColor: '#34d399',
    holidays: { '03-17': '☘️ ST PATRICK', '04-05': '🐰 EASTER' }
  },
  juneteenth: {
    id: 'juneteenth',
    name: '✊🏾 JUNETEENTH',
    badge: '✊🏾 JUNETEENTH',
    image: '/landscapes/clear-day.jpg',
    anim: 'sun',
    corner: 'stars',
    primaryColor: '#22c55e',
    holidays: { '06-19': '✊🏾 JUNETEENTH' }
  },
  july4: {
    id: 'july4',
    name: '🎆 4TH OF JULY',
    badge: '🎆 4TH OF JULY',
    image: '/landscapes/clear-night.jpg',
    anim: 'fireworks',
    corner: 'stars',
    primaryColor: '#38bdf8',
    holidays: { '07-04': '🎆 4TH OF JULY' }
  },
  amirsBday: {
    id: 'amirsBday',
    name: '👑 AMIR\'S BDAY',
    badge: '👑 AMIR\'S BDAY',
    image: '/landscapes/clear-night.jpg',
    anim: 'confetti',
    corner: 'crown',
    primaryColor: '#eab308',
    holidays: { '07-14': '👑🎂 AMIR\'S BDAY' }
  },
  wifesBday: {
    id: 'wifesBday',
    name: '💎 WIFE\'S BDAY',
    badge: '💎 WIFE\'S BDAY',
    image: '/landscapes/clear-night.jpg',
    anim: 'sparkles',
    corner: 'diamonds',
    primaryColor: '#f43f5e',
    holidays: { '09-09': '💎🎂 WIFE\'S BDAY' }
  },
  autumn: {
    id: 'autumn',
    name: '🍂 AUTUMN',
    badge: '🍂 AUTUMN',
    image: '/landscapes/fog.jpg',
    anim: 'autumn',
    corner: 'leaves',
    primaryColor: '#f59e0b',
    holidays: { '11-11': '🎖 VETERANS' }
  },
  winter: {
    id: 'winter',
    name: '❄️ WINTER',
    badge: '❄️ WINTER',
    image: '/landscapes/snow.jpg',
    anim: 'snow',
    corner: 'lights',
    primaryColor: '#38bdf8',
    holidays: { '01-01': '🎉 NEW YEAR' }
  },
  summer: {
    id: 'summer',
    name: '☀️ SUMMER',
    badge: '☀️ SUMMER',
    image: '/landscapes/clear-day.jpg',
    anim: 'sun',
    corner: 'stars',
    primaryColor: '#35ff6a',
    holidays: { '07-04': '🎆 4TH OF JULY' }
  }
};

function getAutoSeason(d = new Date()) {
  const m = d.getMonth() + 1;
  const day = d.getDate();
  if (m === 7 && day >= 12 && day <= 16) return 'amirsBday';
  if (m === 9 && day >= 7 && day <= 11) return 'wifesBday';
  if (m === 1 && day >= 15 && day <= 22) return 'mlk';
  if ((m === 12 && day >= 29) || (m === 1 && day <= 3)) return 'newyear';
  if (m === 12 && day >= 1 && day <= 28) return 'christmas';
  if (m === 2 && day >= 10 && day <= 18) return 'valentines';
  if (m === 6 && day >= 16 && day <= 22) return 'juneteenth';
  if (m === 7 && day >= 1 && day <= 7) return 'july4';
  if ((m === 10 && day >= 10) || (m === 11 && day <= 3)) return 'halloween';
  if (m === 11) return 'thanksgiving';
  if (m === 12 || m === 1 || m === 2) return 'winter';
  if (m >= 3 && m <= 5) return 'spring';
  return 'summer';
}

async function calendar() {
  app.replaceChildren();

  const crt = el('div', undefined, 'crt-overlay');
  
  let currentSeasonKey = load('cal-season') || getAutoSeason();
  let season = SEASONS[currentSeasonKey] || SEASONS.halloween;

  // Backdrop
  const backdrop = el('img', undefined, 'backdrop-img');
  backdrop.src = season.image;
  backdrop.alt = 'seasonal background';
  const overlay = el('div', undefined, 'gradient-overlay');
  let atmosphere = createAtmosphere(season.anim);
  let cornerDecor = createCornerDecorations(season.corner);

  app.append(backdrop, overlay, atmosphere, cornerDecor, crt);

  // Day Details Drawer (Obsidian Study & Lab Log)
  const drawer = el('div', undefined, 'cal-drawer');
  const dHeader = el('div', undefined, 'cal-drawer-header');
  const dTitle = el('span', 'OBSIDIAN STUDY LOG', 'src-badge');
  const dClose = el('button', '✕ CLOSE [Esc]', 'c-btn');
  dHeader.append(dTitle, dClose);
  const dDate = el('div', '', 'peek-title');
  const dBody = el('div', undefined, 'cal-drawer-body');
  drawer.append(dHeader, dDate, dBody);
  app.append(drawer);

  dClose.onclick = () => drawer.classList.remove('open');

  const content = el('div', undefined, 'content');

  // Eyebrow
  const eyebrow = el('div', undefined, 'eyebrow');
  const eyeLeft = el('span', 'AMIR OS // CALENDAR & STUDY');
  const eyeControls = el('div', undefined, 'controls');
  const seasonBtn = el('button', season.badge, 'c-btn');
  const todayBtn = el('button', 'TODAY', 'c-btn');
  eyeControls.append(seasonBtn, todayBtn);
  eyebrow.append(eyeLeft, eyeControls);
  content.append(eyebrow);

  // (Flight deck extracted to dedicated top ticker bar)

  // Season switcher logic
  const seasonKeys = Object.keys(SEASONS);
  seasonBtn.onclick = () => {
    const curIdx = seasonKeys.indexOf(currentSeasonKey);
    currentSeasonKey = seasonKeys[(curIdx + 1) % seasonKeys.length];
    save('cal-season', currentSeasonKey);
    season = SEASONS[currentSeasonKey];
    seasonBtn.textContent = season.badge;
    backdrop.src = season.image;
    atmosphere.replaceWith(createAtmosphere(season.anim));
    atmosphere = app.querySelector('.atmosphere-layer');
    if (cornerDecor) cornerDecor.replaceWith(createCornerDecorations(season.corner));
    cornerDecor = app.querySelector('.cal-corner-decorations');
    renderGrid();
  };

  // Calendar State
  let viewDate = new Date();
  let studyData = { days: {}, totalStudyMinutes: 0, totalStudyHours: 0, activeStudyDaysCount: 0 };

  // Nav Row
  const navRow = el('div', undefined, 'cal-nav');
  const prevBtn = el('button', '◀', 'c-btn');
  const monthTitle = el('div', '', 'cal-month-title');
  const nextBtn = el('button', '▶', 'c-btn');
  const statsBadge = el('span', '🔥 0 SESSIONS', 'cal-stats-badge');

  const navLeft = el('div', undefined, 'controls');
  navLeft.append(prevBtn, monthTitle, nextBtn);
  navRow.append(navLeft, statsBadge);
  content.append(navRow);

  // Weekday Header
  const weekdaysRow = el('div', undefined, 'cal-weekdays');
  ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'].forEach(w => weekdaysRow.append(el('div', w)));
  content.append(weekdaysRow);

  // Calendar Grid
  const grid = el('div', undefined, 'cal-grid');
  content.append(grid);
  app.append(content);

  prevBtn.onclick = () => {
    viewDate.setMonth(viewDate.getMonth() - 1);
    renderGrid();
  };
  nextBtn.onclick = () => {
    viewDate.setMonth(viewDate.getMonth() + 1);
    renderGrid();
  };
  todayBtn.onclick = () => {
    viewDate = new Date();
    renderGrid();
  };

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') drawer.classList.remove('open');
    else if (e.key === 'ArrowLeft' && !drawer.classList.contains('open')) prevBtn.click();
    else if (e.key === 'ArrowRight' && !drawer.classList.contains('open')) nextBtn.click();
    else if (e.key === 't' && !drawer.classList.contains('open')) todayBtn.click();
  });

  function openDayDrawer(dayStr, dayObj, dayHolidays) {
    drawer.classList.add('open');
    const [y, m, d] = dayStr.split('-').map(Number);
    const dateObj = new Date(y, m - 1, d);
    const dateFmt = dateObj.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    dDate.textContent = `${dateFmt} ${dayHolidays ? '· ' + dayHolidays : ''}`;
    dBody.replaceChildren();

    const vaultParam = encodeURIComponent("Amir's Obsidian Vault");

    if (!dayObj || (!dayObj.studyMinutes && !dayObj.notesCount && (!dayObj.sessions || !dayObj.sessions.length))) {
      const empty = el('div', undefined, 'cal-session-card');
      empty.append(el('div', 'No Obsidian study notes recorded for this date.', 'muted'));
      const createBtn = el('a', undefined, 'obsidian-link-btn');
      createBtn.href = `obsidian://new?vault=${vaultParam}&file=${encodeURIComponent('Daily Notes/' + dayStr)}`;
      createBtn.target = '_top';
      createBtn.innerHTML = `<span>+ Create Daily Note in Obsidian</span> <span class="ext-icon">↗</span>`;
      empty.append(createBtn);
      dBody.append(empty);
      return;
    }

    const sumCard = el('div', undefined, 'cal-session-card');
    sumCard.append(
      el('div', `⏱ Total Study: ${dayObj.studyMinutes}m · 📝 Notes in Vault: ${dayObj.notesCount || 0}`, 'cal-session-meta')
    );
    if (dayObj.dailyNote) {
      const dailyBtn = el('a', undefined, 'obsidian-link-btn');
      dailyBtn.href = `obsidian://open?vault=${vaultParam}&file=${encodeURIComponent(dayObj.dailyNote)}`;
      dailyBtn.target = '_top';
      dailyBtn.innerHTML = `<span>📖 Open Daily Note in Obsidian</span> <span class="ext-icon">↗</span>`;
      sumCard.append(dailyBtn);
    }
    dBody.append(sumCard);

    if (dayObj.sessions && dayObj.sessions.length) {
      for (const s of dayObj.sessions) {
        const sc = el('div', undefined, 'cal-session-card');
        sc.append(
          el('div', s.title, 'cal-session-title'),
          el('div', `Duration: ${s.duration} min ${s.topic ? '· Topic: ' + s.topic : ''}`, 'cal-session-meta')
        );
        if (s.outcome) {
          sc.append(el('div', `Outcome: ${s.outcome}`, 'cal-session-outcome'));
        }
        if (s.file) {
          const sessBtn = el('a', undefined, 'obsidian-link-btn');
          sessBtn.href = `obsidian://open?vault=${vaultParam}&file=${encodeURIComponent(s.file)}`;
          sessBtn.target = '_top';
          sessBtn.innerHTML = `<span>📝 Open Session Note in Obsidian</span> <span class="ext-icon">↗</span>`;
          sc.append(sessBtn);
        }
        dBody.append(sc);
      }
    }

    if (dayObj.notes && dayObj.notes.length) {
      const notesCard = el('div', undefined, 'cal-session-card');
      notesCard.append(el('div', `📂 Vault Notes Recorded (${dayObj.notes.length}):`, 'cal-session-title'));
      const notesGrid = el('div', undefined, 'cal-notes-grid');
      for (const n of dayObj.notes) {
        const nLink = el('a', undefined, 'cal-note-pill');
        nLink.href = `obsidian://open?vault=${vaultParam}&file=${encodeURIComponent(n.path)}`;
        nLink.target = '_top';
        nLink.innerHTML = `<span>📄 ${n.title}</span><span class="cal-note-path">${n.path} ↗</span>`;
        notesGrid.append(nLink);
      }
      notesCard.append(notesGrid);
      dBody.append(notesCard);
    }
  }

  function renderGrid() {
    const yr = viewDate.getFullYear();
    const mo = viewDate.getMonth();
    const today = new Date();
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

    monthTitle.textContent = viewDate.toLocaleDateString([], { month: 'long', year: 'numeric' });

    let monthMinutes = 0;
    let monthSessions = 0;
    const moPrefix = `${yr}-${String(mo + 1).padStart(2, '0')}`;
    for (const [dStr, dData] of Object.entries(studyData.days || {})) {
      if (dStr.startsWith(moPrefix)) {
        monthMinutes += dData.studyMinutes || 0;
        monthSessions += (dData.sessions?.length || (dData.studyMinutes > 0 ? 1 : 0));
      }
    }
    const hrs = (monthMinutes / 60).toFixed(1);
    statsBadge.textContent = `🔥 ${hrs}h STUDY (${monthSessions} SESSIONS)`;

    grid.replaceChildren();

    const firstDayIndex = new Date(yr, mo, 1).getDay();
    const daysInMonth = new Date(yr, mo + 1, 0).getDate();
    const daysInPrevMonth = new Date(yr, mo, 0).getDate();

    for (let i = firstDayIndex - 1; i >= 0; i--) {
      const cell = el('div', undefined, 'cal-cell other-month');
      cell.append(el('span', String(daysInPrevMonth - i), 'cal-day-num'));
      grid.append(cell);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dayStr = `${yr}-${String(mo + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const isToday = dayStr === todayStr;
      const cell = el('div', undefined, 'cal-cell' + (isToday ? ' is-today' : ''));

      const numEl = el('span', String(day), 'cal-day-num');
      cell.append(numEl);

      const indicators = el('div', undefined, 'cal-cell-indicators');

      const moDay = `${String(mo + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const hol = season.holidays[moDay];
      if (hol) {
        indicators.append(el('span', hol, 'holiday-tag'));
      }

      const sDay = studyData.days?.[dayStr];
      if (sDay && sDay.studyMinutes > 0) {
        const sTag = el('span', `${sDay.studyMinutes}m`, 'study-tag' + (sDay.studyMinutes >= 60 ? ' high' : ''));
        indicators.append(sTag);
      } else if (sDay && sDay.notesCount > 0) {
        indicators.append(el('span', '📝', 'note-tag'));
      }

      cell.append(indicators);
      cell.onclick = () => openDayDrawer(dayStr, sDay, hol);
      grid.append(cell);
    }

    const totalCells = firstDayIndex + daysInMonth;
    const remaining = totalCells <= 35 ? (35 - totalCells) : (42 - totalCells);
    for (let i = 1; i <= remaining; i++) {
      const cell = el('div', undefined, 'cal-cell other-month');
      cell.append(el('span', String(i), 'cal-day-num'));
      grid.append(cell);
    }
  }

  async function fetchStudyData() {
    try {
      const d = await api('/api/calendar/study');
      if (d) studyData = d;
      renderGrid();
    } catch {}
  }

  await fetchStudyData();
  setInterval(() => { if (!document.hidden) fetchStudyData(); }, 300000);
}


// ---------------------------------------------------------------------------
// VIEW 5: DUAL-PI MISSION CONTROL TICKER & CONTAINER RESTART
// ---------------------------------------------------------------------------
async function ticker() {
  app.replaceChildren();
  app.classList.add('ticker-mode');

  const crt = el('div', undefined, 'crt-overlay');
  app.append(crt);

  // Main Bar
  const bar = el('div', undefined, 'ticker-bar');

  // Alarm Pi Node
  const alarmNode = el('div', undefined, 'ticker-node ticker-alarm');
  const alarmBadge = el('span', 'ALARM PI', 'ticker-badge');
  alarmBadge.title = 'Alarm Pi 4 · 192.168.0.103 (Media & Homelab)';
  
  const tempMet = el('span', undefined, 'ticker-metric');
  tempMet.title = 'Alarm Pi CPU Temp';
  const tempVal = el('span', '--°C', 't-val');
  tempMet.append(el('span', '🌡', 't-icon'), tempVal);

  const ramMet = el('span', undefined, 'ticker-metric');
  ramMet.title = 'Alarm Pi RAM Utilization';
  const ramVal = el('span', '--G', 't-val');
  const ramBar = el('span', undefined, 'fd-bar');
  const ramFill = el('span', undefined, 'fd-bar-fill');
  ramBar.append(ramFill);
  ramMet.append(el('span', '🧠', 't-icon'), ramVal, ramBar);

  const loadMet = el('span', undefined, 'ticker-metric');
  loadMet.title = 'Alarm Pi 1-min CPU Load Average';
  const loadVal = el('span', 'L:--', 't-val');
  loadMet.append(el('span', '⏱', 't-icon'), loadVal);

  const dockerBtn = el('button', undefined, 'ticker-dck-btn');
  dockerBtn.title = 'Click to open Docker Container Management & Restart drawer';
  const dockerVal = el('span', '-- UP', 't-val');
  dockerBtn.append(el('span', '⚡', 't-icon'), dockerVal, el('span', '▾', 't-arrow'));

  alarmNode.append(alarmBadge, tempMet, ramMet, loadMet, dockerBtn);

  // Separator
  const sep = el('div', '│', 'ticker-sep');

  // TARS Pi Node
  const tarsNode = el('div', undefined, 'ticker-node ticker-tars');
  const tarsBadge = el('span', 'TARS PI', 'ticker-badge tars-badge');
  tarsBadge.title = 'TARS Pi 4 · 192.168.0.104 (Autonomous AI & Face)';

  const tarsStatus = el('span', undefined, 'ticker-metric');
  tarsStatus.title = 'TARS Runtime Reachability';
  const tarsDot = el('span', '●', 't-dot');
  const tarsStatusVal = el('span', 'ONLINE', 't-val');
  tarsStatus.append(tarsDot, tarsStatusVal);

  const tarsUptime = el('span', undefined, 'ticker-metric');
  tarsUptime.title = 'TARS Host Uptime';
  const tarsUptimeVal = el('span', '--', 't-val');
  tarsUptime.append(el('span', '⏱', 't-icon'), tarsUptimeVal);

  const tarsSvc = el('span', undefined, 'ticker-metric');
  tarsSvc.title = 'TARS Monitored Services';
  const tarsSvcVal = el('span', '6/6 SVC', 't-val');
  tarsSvc.append(el('span', '⚡', 't-icon'), tarsSvcVal);

  const tarsAlerts = el('span', undefined, 'ticker-metric');
  tarsAlerts.title = 'TARS Active Alerts';
  const tarsAlertsVal = el('span', '0 ALERTS', 't-val');
  tarsAlerts.append(el('span', '🛡', 't-icon'), tarsAlertsVal);

  const tarsSha = el('span', '#----', 'ticker-tag tars-sha');
  tarsSha.title = 'TARS Deployed Commit SHA';

  tarsNode.append(tarsBadge, tarsStatus, tarsUptime, tarsSvc, tarsAlerts, tarsSha);

  // Live Pulse / Status
  const liveEl = el('div', undefined, 'ticker-live');
  liveEl.append(el('span', '●', 'live-pulse'), el('span', 'LIVE', 'live-text'));

  bar.append(alarmNode, sep, tarsNode, liveEl);
  app.append(bar);

  // Slide-over Docker Drawer
  const drawer = el('div', undefined, 'ticker-drawer');
  const dHeader = el('div', undefined, 'ticker-drawer-header');
  const dTitle = el('div', '⚡ DOCKER CONTAINERS · ALARM PI', 'ticker-drawer-title');
  const dClose = el('button', '✕ CLOSE [Esc]', 'c-btn');
  dHeader.append(dTitle, dClose);

  const dSummary = el('div', undefined, 'ticker-drawer-summary');
  const dList = el('div', undefined, 'ticker-drawer-list');
  drawer.append(dHeader, dSummary, dList);
  app.append(drawer);

  dClose.onclick = () => drawer.classList.remove('open');
  dockerBtn.onclick = () => drawer.classList.toggle('open');

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') drawer.classList.remove('open');
    else if (e.key === 'd' && !e.target.matches('input, textarea')) drawer.classList.toggle('open');
  });

  let cachedContainers = [];

  function formatUptime(seconds) {
    if (!seconds) return '--';
    const d = Math.floor(seconds / 86400);
    const h = Math.floor((seconds % 86400) / 3600);
    if (d > 0) return `${d}d ${h}h`;
    const m = Math.floor((seconds % 3600) / 60);
    return `${h}h ${m}m`;
  }

  function renderContainers(containers) {
    cachedContainers = containers || [];
    dList.replaceChildren();

    const runningCount = cachedContainers.filter(c => c.state === 'running').length;
    dSummary.textContent = `${runningCount} of ${cachedContainers.length} containers running. Click Restart to cycle any container.`;

    for (const c of cachedContainers) {
      const card = el('div', undefined, 't-container-card');
      
      const info = el('div', undefined, 't-container-info');
      const name = el('span', c.name, 't-container-name');
      const isUp = c.state === 'running';
      const statusPill = el('span', c.status || c.state, 't-container-status ' + (isUp ? 'is-up' : 'is-down'));
      info.append(name, statusPill);

      const img = el('div', c.image, 't-container-image');
      info.append(img);

      const action = el('div', undefined, 't-container-actions');
      const restartBtn = el('button', '🔄 RESTART', 'c-btn t-restart-btn');
      
      restartBtn.onclick = async () => {
        restartBtn.disabled = true;
        restartBtn.textContent = 'Restarting...';
        restartBtn.classList.add('busy');
        try {
          const res = await api(`/api/docker/restart?name=${encodeURIComponent(c.name)}`);
          if (res.ok) {
            restartBtn.textContent = '✓ Restarted';
            restartBtn.classList.remove('busy');
            restartBtn.classList.add('success');
            setTimeout(fetchVitals, 2500);
          } else {
            throw Error('Restart failed');
          }
        } catch (err) {
          restartBtn.textContent = '✕ Error';
          restartBtn.classList.remove('busy');
          restartBtn.classList.add('err');
          setTimeout(() => {
            restartBtn.disabled = false;
            restartBtn.textContent = '🔄 RESTART';
            restartBtn.className = 'c-btn t-restart-btn';
          }, 3500);
        }
      };

      action.append(restartBtn);
      card.append(info, action);
      dList.append(card);
    }
  }

  async function fetchVitals() {
    try {
      const v = await api('/api/vitals');
      // Alarm Pi
      if (v.alarm) {
        if (v.alarm.cpuTemp !== null) {
          tempVal.textContent = `${v.alarm.cpuTemp}°C`;
          tempVal.className = 't-val ' + (v.alarm.cpuTemp > 65 ? 'alert' : v.alarm.cpuTemp > 50 ? 'warn' : 'normal');
        }
        if (v.alarm.mem) {
          ramVal.textContent = `${v.alarm.mem.usedGb}/${v.alarm.mem.totalGb}G`;
          ramFill.style.width = `${v.alarm.mem.percent}%`;
          ramFill.className = 'fd-bar-fill' + (v.alarm.mem.percent > 85 ? ' alert' : v.alarm.mem.percent > 70 ? ' warn' : '');
          ramMet.title = `RAM: ${v.alarm.mem.usedGb}GB of ${v.alarm.mem.totalGb}GB (${v.alarm.mem.percent}%)`;
        }
        if (v.alarm.load && v.alarm.load.length) {
          loadVal.textContent = `L:${v.alarm.load[0].toFixed(2)}`;
          loadMet.title = `Alarm Load Avg: 1m=${v.alarm.load[0]}, 5m=${v.alarm.load[1]}, 15m=${v.alarm.load[2]}`;
        }
        if (v.alarm.docker) {
          dockerVal.textContent = `${v.alarm.docker.running}/${v.alarm.docker.total} UP`;
          dockerBtn.className = 'ticker-dck-btn ' + (v.alarm.docker.running === v.alarm.docker.total ? 'all-up' : 'has-down');
        }
        if (v.alarm.containers && (!cachedContainers.length || drawer.classList.contains('open'))) {
          renderContainers(v.alarm.containers);
        }
      }

      // TARS Pi
      if (v.tars) {
        tarsStatusVal.textContent = v.tars.status ? v.tars.status.toUpperCase() : (v.tars.reachable ? 'ONLINE' : 'OFFLINE');
        tarsDot.className = 't-dot ' + (v.tars.reachable ? 'is-online' : 'is-offline');
        tarsUptimeVal.textContent = formatUptime(v.tars.uptime);
        tarsSvcVal.textContent = `${v.tars.servicesUp || 6}/${v.tars.servicesTotal || 6} SVC`;
        tarsAlertsVal.textContent = `${v.tars.alerts || 0} ALERTS`;
        tarsAlertsVal.className = 't-val ' + (v.tars.alerts > 0 ? 'alert' : 'normal');
        if (v.tars.sha) tarsSha.textContent = `#${v.tars.sha}`;
      }
    } catch {}
  }

  await fetchVitals();
  setInterval(() => { if (!document.hidden) fetchVitals(); }, 5000);
}

// Router
if (mode === 'clock') clock();
else if (mode === 'weather') weather();
else if (mode === 'calendar') calendar();
else if (mode === 'ticker') ticker();
else network();

